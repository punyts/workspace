# Magnetic hosting: two regions, edge relays, a sandboxed process per user

Status: design, not built. Replaces the single host of [magnetic-hosting.md](magnetic-hosting.md).

## Topology
```
                 Route 53 latency records + health checks: magnetic.ai-minion.com, run.ai-minion.com
                          |                                          |
  us-east-2 (home: the database)                     us-west-2
   ALB, ACM certificate                              ALB, ACM certificate
   Auto Scaling group over its AZs, 1 instance       Auto Scaling group over its AZs, 1 instance
   edge VM                                           edge VM
    ├─ edge process                                   the same
    ├─ user processes (one per user)
    │        │ unix sockets
    └─ local relay ───────────┐            ┌───────── local relay   (VPC peering)
                              v            v
             core VM (RDS's AZ): relay + aggregate ── RDS Postgres
```

| Machine | Where | Size | Disk | Runs |
|---|---|---|---|---|
| edge | one per region, in an Auto Scaling group over the region's AZs | t3.medium | 16 GB gp3 | edge process, local relay, user processes, Chromium |
| core | us-east-2, RDS's AZ | t3.small | 10 GB gp3 | relay, aggregate |

- Ubuntu 24.04, no Docker. A release is `/opt/magnetic/releases/<tag>` with a `current` symlink; every process is a
  systemd unit over it.
- Edge size is provisional until a user process is measured. Each region's edges must carry all users alone.

## Regions and routing
- Route 53 latency alias records point both names at the two ALBs; a region failing its health check drops out.
  Caddy and the Elastic IP are removed.
- Each ALB ends TLS with an ACM certificate in its region for both names; idle timeout above the socket heartbeat.
- A user's edge is the one their first device reached. A device that lands in the other region is tunnelled to the
  user's edge. The page names the user's region in its socket URL (`us-east-2.magnetic.ai-minion.com`), opened with
  a short-lived socket ticket; the host check accepts the regional names.
- us-west-2 gets its own VPC (`10.20.0.0/16`), peered with us-east-2's default VPC (`172.31.0.0/16`). The mesh and
  RDS are reached over the peering only.
- The us-west-2 edge reads Secrets Manager in us-east-2 and Parameter Store in us-east-1; its release comes from S3
  or replicated ECR.

## Edge instances
- Boot from a launch template: install the release named in a parameter, obtain the relay certificate (endpoint: the
  private address), register, then pass the health check.
- Termination lifecycle hook: hand users to another edge, wait for their processes to persist and stop, complete the
  hook. Deregistration delay covers requests in flight.
- Scaling metrics in CloudWatch: users per edge and the users' slice memory. Groups stay at one instance for now.

## User processes
Each user served by an edge gets a process: the owner node for that user's paths, running their instances and
server-lane logic.

**Unit** `magnetic-user@<userId>.service` in `magnetic-users.slice`:
- `MemoryMax`, `CPUQuota`, `TasksMax`, `IOWeight`; the slice has a `MemoryMax` below the VM's.
- `DynamicUser=yes`, `ProtectSystem=strict`, `ProtectHome=yes`, `PrivateTmp=yes`, `PrivateDevices=yes`,
  `NoNewPrivileges=yes`, `SystemCallFilter=@system-service`, `RestrictAddressFamilies=AF_UNIX`, `PrivateNetwork=yes`.
- Release read-only; a size-capped `TemporaryFileSystem` for scratch.
- Reaches two sockets under `/run/magnetic/`: its local relay and its edge.
- A polkit rule lets the edge's account start and stop `magnetic-user@*.service` only.

**Edge services.** Connections, secrets, `ask`, `pdf`, mail, Stripe, the agent, durable jobs and timers stay in the
edge process. The user process requests them over its edge socket; the edge returns results only. Browsers connect
to the edge process, which forwards their changes.

**Identity.** The edge issues each process a short-lived node certificate naming the one owner it may be authority
for. The local relay refuses claims and authority writes for any other owner.

**Lifetime.**
- Start: the user's first device connects, or the edge wakes it.
- Stay: a device is connected, or the user has frequently firing network-driven logic (subscriptions to other
  owners' paths, shared values).
- Wake: rare network events and timers. The edge or local relay holds the listener, starts the process, and the
  process stops after an idle timeout.
- Stop: only after the aggregate reports all its changes `persisted`.

## Relays
- User process → local relay over a Unix socket (mesh protocol). Changes and loads go up to the core relay and the
  aggregate; `durable` and `persisted` come back.
- The local relay merges listeners into one upstream subscription per address, caches, and fans changes out.
- Writes to another owner's path route by the directory to that owner's process; relays dial each other directly
  across regions.
- The local relay is its own unit, independent of edge process restarts.

## Database access
Only edge processes and the aggregate connect to Postgres. The edge claims a user's namespaces (`namespace_owner`,
epoch) and then starts the process; the process gets grants, owner keys and the directory from its relay.

## Deploy
`infra/aws/deploy.mjs`: build the release, update the core VM in place, set the release parameter, then run an
instance refresh per region, one at a time, launching before terminating (maximum healthy 200%).

## Work
1. Unix-socket transport for mesh links.
2. Per-process certificates scoped to one owner, enforced by the local relay.
3. Owner node without a database: claim by the edge; loads, grants and directory through the relay.
4. Edge starts, wakes and stops user processes as systemd units, with the lifetime rules.
5. Effect channel from user process to edge.
6. Pending sign-in state (`OidcSignIn.pending`) in Postgres or a signed cookie; remove ALB/Caddy stickiness.
7. Regional socket host names and socket tickets.
8. Infrastructure: a stack per region (ALB, target group, ACM certificate, launch template, Auto Scaling group,
   security groups), the us-west-2 VPC and peering, the core VM, Route 53 latency records and health checks, edge
   boot from a release parameter, termination hook and draining, scaling metrics, deploy by instance refresh.

Already built: the relay tree, routing between relays, persistence up the tree.

## Rules and Constraints
- A user process is authority only for the owner its certificate names.
- A user process has no network, secrets or database credentials; it reaches only its local relay and its edge.
- Only edge processes and the aggregate connect to Postgres.
- One user is on one edge at a time, all devices included.
- A user process stops only once its changes are persisted.
- The users' slice memory limit is below the VM's.
- Each region's edges carry all users alone.
- An edge instance holds nothing beyond its release and the statenet; any instance can be replaced.
- An edge leaves the load balancer only after its users are handed off.

## Open
- Scope of the user process: all server-lane logic, or custom code only.
- Relay certificates at boot: issued by the core VM on a role-signed request, or the authority key from Secrets
  Manager.
- Core VM recovery: Auto Scaling group of one with a fixed private address, or EC2 auto recovery.
- Core VM is a single point of failure for persistence and process starts; a second aggregate later.
- us-west-2 edge latency to Postgres: measure; if too slow, a cross-region read replica or Aurora Global Database.
- RDS Multi-AZ.
- arm64 (t4g): needs a multi-arch build and Chromium for arm.
- User process memory, to fix the edge size.
