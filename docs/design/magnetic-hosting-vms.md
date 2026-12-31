# Magnetic hosting: two regions, edge relays, a sandboxed process per user

Status: stage 1 (the machines) built, not yet deployed; stage 2 (a process per user) designed. Replaces the single
host of [magnetic-hosting.md](magnetic-hosting.md).

## Topology
```
                 Route 53 latency records (target health): magnetic.ai-minion.com, run.ai-minion.com
                          |                                          |
  us-east-2 (home: the database)                     us-west-2
   ALB, ACM certificate                              ALB, ACM certificate
   Auto Scaling group, 1 edge                        Auto Scaling group, 1 edge
   edge machine                                      the same
    ├─ edge process (pages 4300, runtime 4301, mesh 4310)
    ├─ user processes (stage 2)
    └─ local relay (loopback 4320) ──┐       ┌────── local relay      (VPC peering)
                                     v       v
             core machine: core relay (4320) + aggregate (loopback 4310) ── RDS Postgres
```

| Machine | Where | Size | Disk | Runs |
|---|---|---|---|---|
| edge | an Auto Scaling group per region (`magnetic-edge`) | t3.medium | 16 GB gp3 | edge process, local relay, Chromium; user processes in stage 2 |
| core | us-east-2, the first subnet; EC2 recovery keeps its address | t3.small | 12 GB gp3 | core relay, aggregate, migrate, host tasks |

- Ubuntu 24.04, no Docker. A release is `/opt/magnetic/releases/<tag>` (`punyts/`, `ms-playwright/`, `bin/node`)
  with `/opt/magnetic/current` pointing at it; every process is a systemd unit over it, as the user `magnetic`.
- Logs go to `/var/log/magnetic/*.log` (logrotate) and the CloudWatch agent sends them to `/magnetic` in us-east-2.
- Each region's edges carry all users alone.

## Regions and routing
- Route 53 latency alias records send both names to the two ALBs; a region with no healthy target drops out.
- Each ALB ends TLS with an ACM certificate for both names; port 80 redirects; `run.*` goes to the runtime target group
  (4301), everything else to pages (4300). Health check `GET /healthz`, which the edge answers whatever the Host.
  Idle timeout 300 s, no stickiness: a sign-in in flight is sealed in its cookie with `EDGE_SECRET_KEY`.
- A device that reaches the region without the user's instances is tunnelled to the owner node over the mesh.
- us-west-2 has its own VPC (`10.20.0.0/16`), peered with us-east-2's default VPC (`172.31.0.0/16`). Edges link to
  each other on 4310, local relays to the core relay on 4320, and Postgres on 5432, over the peering only.
- Every machine reads Secrets Manager and `/magnetic/release` in us-east-2, Parameter Store `/magnetic/*` in us-east-1,
  and releases from the bytes bucket in us-east-2. One role, `magnetic-host`, for all of them.

## Edge machines
- The launch template's user data writes `/etc/magnetic/host.env`, downloads the release `/magnetic/release` names and
  runs `edge-start.sh`: host setup, Chromium's libraries, the env files, the relay certificate (`relay-<region>-<id>`,
  loopback), then the units. Node id `edge-<region>-<instance id>`, group `magnetic`.
- Only us-east-2 edges install the seed owners' seeds at start; other regions' edges run with `EDGE_SEEDS=off` and
  read what those installed. A deploy refreshes us-east-2 first.
- An edge stop releases its leases; the deregistration delay (30 s) covers requests in flight.
- Target tracking on 60% CPU between `EdgeCapacity` and `EdgeMaxSize`.

## Core machine
- `core-deploy.sh`, run by the deploy: env files, extensions and roles, migrate as the owner (a transient unit), the
  release switch, the core relay's certificate, then the aggregate and the core relay restart.
- `task.sh` runs host tasks on the current release as node `host-task-<name>` in group `host-task`, through the core
  relay, with `--data` files at `/data`; tasks and deploys take one lock.

## Deploy
`infra/aws/deploy.mjs`: build the image, take the release out of it to `s3://<bytes>/releases/<tag>.tgz`, deploy the
core, set `/magnetic/release`, then an instance refresh per region, home first (minimum healthy 100%, maximum 200%).
The bucket keeps the last 10 releases. `--reset-database` drops the database before migrating.

## Cutover (`infra/aws/stacks.mjs`, the owner's)
1. IAM: the deployer policy allows us-west-2 (`magnetic-deployer-policy.json`).
2. `stacks.mjs home --phase legacy`: the core, ALB, certificate and an empty edge group beside the Docker host.
3. `stacks.mjs west --phase legacy`: the west VPC, peering request, ALB, empty edge group.
4. `stacks.mjs peer`: accept the peering, route both ranges.
5. `stacks.mjs home --phase cutover`: the Docker host, its address, records and ECR permissions go (downtime starts).
6. `deploy.mjs`, then `stacks.mjs home --capacity 1` and `stacks.mjs west --capacity 1`.
7. `stacks.mjs home --phase live` and `stacks.mjs west --phase live`: the latency records (downtime ends).
The ECR repository is kept by the stack; delete it by hand.

## Stage 2: user processes
Each user served by an edge gets a process: the owner node for that user's paths, running their instances and
server-lane logic.
- **Unit** `magnetic-user@<userId>.service` in `magnetic-users.slice`: `MemoryMax`, `CPUQuota`, `TasksMax`; the slice
  below the machine's memory. `DynamicUser`, `ProtectSystem=strict`, `PrivateTmp`, `PrivateDevices`,
  `NoNewPrivileges`, `SystemCallFilter=@system-service`, `RestrictAddressFamilies=AF_UNIX`, `PrivateNetwork`; release
  read-only; reaches `/run/magnetic/` sockets of its local relay and its edge only. A polkit rule lets the edge start
  and stop `magnetic-user@*` only.
- **Edge services**: connections, secrets, `ask`, `pdf`, mail, Stripe, the agent, jobs and timers stay in the edge;
  the process asks for them over its edge socket. Browsers connect to the edge, which forwards their changes.
- **Identity**: a short-lived node certificate naming the one owner the process may be authority for; the local relay
  refuses claims and authority writes for any other.
- **Lifetime**: starts on the user's first device or a wake; stays while a device is connected or frequent
  network-driven logic runs; the edge or local relay holds listeners for rare events and timers and wakes it; stops
  after an idle timeout and only once the aggregate reports its changes `persisted`.
- **Work**: Unix-socket mesh transport; owner-scoped certificates enforced by the local relay; owner node without a
  database (claims by the edge, loads, grants and directory through the relay); process start, wake and stop by the
  edge; the effect channel; a termination lifecycle hook that hands users off; scaling on users per edge.

## Rules and Constraints
- An edge holds nothing beyond its release and the statenet; any edge can be replaced. A deploy replaces edges and
  never changes one in place.
- Only edge processes, the aggregate, migrate and host tasks connect to Postgres; the aggregate alone as
  `magnetic_aggregate`.
- One aggregate: the core is its only machine, and two aggregates never run against one database (hence the cutover's
  downtime).
- Every edge of both regions has the same `EDGE_SECRET_KEY` and the group `magnetic`.
- Only edges in the database's region install seeds; a region is refreshed only after the one before it is healthy.
- Secrets reach machines only through env files (0600 root) that systemd reads; never on a command line or in a log.
- Stage 2: a user process is authority only for the owner its certificate names, has no network, secrets or database
  credentials, and stops only once its changes are persisted. One user is on one edge at a time.

## Open
- us-west-2 edge latency to Postgres: measure; if too slow, a cross-region read replica or Aurora Global Database.
- The core is a single point of failure for persistence; a second aggregate later. RDS Multi-AZ.
- Host tasks with large heaps on the core's 2 GB.
- arm64 (t4g): needs a multi-arch build and Chromium for arm.
- User process memory, to fix the edge size.

## As built (stage 1)
- statenet: `HEALTH_PATH` (`/healthz`) in `stateui/infrastructure/http/HttpServer.ts`, answered before the host check;
  `OidcSignIn` seals a sign-in in flight into its cookie (`secretKey`) and finds an org's provider again by its tag
  (`custom`). Tests: `edge/auth/OidcSignIn.test.ts`; statenet-server `server/publicOrigins.test.ts` (health check),
  `server/providerSignIn.test.ts`.
- `infra/aws/magnetic.yml` (home, phases), `infra/aws/magnetic-west.yml`, `infra/aws/stacks.mjs`, `infra/aws/lib.mjs`,
  `infra/aws/deploy.mjs`, `infra/aws/host-task.mjs`, `infra/aws/hosted.mjs` (through the core).
- `infra/aws/host/`: `common.sh`, `edge-start.sh`, `core-deploy.sh`, `task.sh`, `systemd/*.service` (edge, relay,
  relay certificate, aggregate), `cloudwatch-agent.json`, `logrotate.conf`.
- Removed: `infra/aws/host-deploy.sh`, `docker/magnetic.aws.compose.yml`; Caddy's sticky cookie in `docker/Caddyfile`.
