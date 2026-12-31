# Magnetic in two regions: edges with relays, a core relay and aggregate, a sandboxed process per user

Status: design, not built. Replaces the single host of [magnetic-hosting.md](magnetic-hosting.md) once built.

Asked for on 2026-12-29: "Instead I want the edges magnetic 1 and 2 on their own ubuntu VMs, only as large as needed,
including disk space. Put them in separate AZs. Then one more VM to be the relay and aggregator. Sized appropriately.
Our edges should start a process for each connected user (remember that we put a single user with multi devices on
one edge). That process needs to be sandboxed. LXC or what we have today to limit resources and use a virtual fs.
Maybe systemd does most of this? The process remains open if the user has anything that does things based on state
changes from the network (rather than the attached devices)."

Then: "Actually, let's make the magnetic servers both relays, and the 3rd server a relay and aggregate. The client
processes send state updates to the local relay and the local relay sends state changes to the relay/aggregate VM.
It also listens for state that the local client processes are listening to and will relay those to the client
process."

On 2026-12-30: "We need to put the edges behind autoscaling load balancers. One for each AZ. Right now the scale is
just 1 vm for each." Then: "Oh, I was saying AZ and I meant region. We need two regions, each with a LB and edge
server."

## The shape
```
                 Route 53, latency records with health checks: magnetic.ai-minion.com, run.ai-minion.com
                          |                                                   |
  us-east-2 (home region: the database)                  us-west-2                               
   ALB (ACM certificate)                                  ALB (ACM certificate)
   Auto Scaling group over 2a/2b/2c, 1 for now            Auto Scaling group over its AZs, 1 for now
   edge VM                                                edge VM
    ├─ edge process    HTTP, sockets, sign-in,             the same
    │                  secrets, agent, effects
    ├─ user processes  one per signed-in user,
    │                  owner node for that user
    │        │ unix sockets
    └─ local relay ───────────┐            ┌─────────── local relay   (inter-region link)
                              v            v
             core VM (RDS's AZ): relay + aggregate ── RDS Postgres
```

- **Two regions, each with a load balancer and an Auto Scaling group of edges**, Ubuntu 24.04, one instance each for
  now. The group spans its region's AZs, so a lost AZ relaunches the edge in another. A person with several devices
  is on one edge, as now. While each region has one edge, each edge is sized to carry every user alone, since the
  other takes its users when it goes (the instance leases already do the handoff).
- **The home region, us-east-2,** keeps RDS and the **core VM** in RDS's AZ: a relay that both edge relays are linked
  under, and the aggregate, which writes to the database. The edge relays are its children, as relays under relays
  already work ([statenet-relay-chains.md](statenet-relay-chains.md)).
- **No Docker on the VMs.** A release is a folder (`/opt/magnetic/releases/<tag>`, taken from the image the deploy
  already builds, or a tarball in S3) and a `current` symlink; every process is a systemd unit over it.

### Sizes
Measured on the single host: a server 120-410 MB, about 300 MB more with the local embedding model, 840 MB peak
installing every seed on an empty database; the aggregate up to 175 MB; a relay 55 MB. A user process is not measured
yet; the estimate is 50-100 MB (Node and the logic engine).

| VM | Start at | Disk | Why |
|---|---|---|---|
| edge, one per region | t3.medium (4 GB) | 16 GB gp3 | the edge, its relay, Chromium for the agent, and the user processes; shrink once a user process is measured |
| core | t3.small (2 GB) | 10 GB gp3 | relay and aggregate, about 230 MB together |

Without Docker an edge keeps the OS, Node, Chromium, a few releases and logs; the 30 GB disk of today filled with
images, which no longer apply.

## The regions
- **Route 53 latency records** for both names point at the two ALBs, each with a health check, so a device reaches
  the nearer healthy region, and a region that fails its check is taken out of the answers. The `A` records become
  these alias records; Caddy and the Elastic IP go.
- **Each region's ALB** ends TLS with an ACM certificate of its own region for both names; host rules send both
  origins to its edges. The idle timeout is raised above the sockets' heartbeat interval, so a quiet socket is not
  cut.
- **A user's edge** is the one their first device reached. A device that later lands in the other region works: that
  edge tunnels the view to the user's edge, as views are tunnelled today, at the cost of one inter-region round trip
  per change. DNS cannot steer one person's requests to one region, so to save that hop the page names the user's
  region in its socket URL (a regional host name, `us-east-2.magnetic.ai-minion.com`), opened with a short-lived
  socket ticket from the page, so the session cookie stays on its one host. The host check accepts the regional
  names.
- **The network between the regions.** Every default VPC is `172.31.0.0/16`, so the two cannot be peered. The second
  region gets a VPC of its own with a range that does not overlap (`10.20.0.0/16`), peered with us-east-2's VPC. The
  edge relays and the edge process reach the core VM and RDS over the peering; nothing of the database or the mesh
  is public. Inter-region traffic costs about $0.02 a GB.
- **The far edge and the database.** The us-west-2 edge process reaches Postgres across regions, so each of
  its queries costs that round trip (about 50-70 ms from Oregon to Ohio). User processes are not affected:
  their live state is in the process, near the user, and reaches the aggregate through the relays. Sign-in, pages
  and other edge reads in the second region are slower. Measured before deciding more (Open).
- **Secrets and releases.** The second region's edge reads Secrets Manager in us-east-2 and Parameter Store in
  us-east-1, as the host does today. The release comes from S3 or ECR replicated to its region.
- **The home region holds the database**, so losing us-east-2 stops Magnetic, whatever the second region does. The
  second region covers the loss of its edge, an AZ, or the load balancer, and brings the pages and sockets nearer the
  people who use them.

## The scaling groups
- **An edge instance is replaceable.** It boots from a launch template: user data installs the release named in a
  parameter, gets its relay certificate (its endpoint is its private address), registers, and only then passes the
  health check. Nothing on it outlives it except what the statenet holds.
- **Leaving drains first.** A termination lifecycle hook holds an instance while the edge hands its users to other
  edges (their processes stop once persisted and start on the new edge), then completes the hook. The target group's
  deregistration delay covers the requests in flight.
- **Scaling signal:** the edges' user count and the users' slice memory, published as CloudWatch metrics. CPU says
  little here. Each group stays at one instance until the owner raises it. With more than one instance in a region,
  target stickiness keeps a device on one instance and the tunnel covers the rest.

## A process per user
The edge starts a process for each user it serves. The process is that user's owner node: it holds the authority
for the user's own paths and runs their server-lane logic.

### The unit
A systemd template unit, `magnetic-user@<userId>.service`, inside `magnetic-users.slice`:
- **Limits:** `MemoryMax`, `CPUQuota`, `TasksMax`, `IOWeight` per unit; the slice has its own `MemoryMax`, so users
  together cannot starve the edge or the relay.
- **Isolation:** `DynamicUser=yes`, `ProtectSystem=strict`, `ProtectHome=yes`, `PrivateTmp=yes`,
  `PrivateDevices=yes`, `NoNewPrivileges=yes`, `SystemCallFilter=@system-service`,
  `RestrictAddressFamilies=AF_UNIX`.
- **File system:** the release read-only, and a size-capped `TemporaryFileSystem` for scratch. The user's state is in
  the statenet, so the process keeps nothing on disk.
- **No network:** `PrivateNetwork=yes`. The process reaches only two sockets, its local relay's and its edge's,
  under `/run/magnetic/`.
- **Starting it:** a polkit rule lets the edge's account start and stop `magnetic-user@*.service` and nothing else.
  The edge holds no root and no Docker socket.

LXC or a container per user gives no stronger boundary than these namespaces and seccomp, with more to run. If users
ever run arbitrary binaries rather than StateUI logic, the step up is gVisor or Firecracker.

### What the process holds and what it asks for
- It holds the user's instances, their state and their server-lane logic.
- It holds no secrets, no database credentials and no network. What needs them stays in the edge process: connections,
  secrets, `ask`, `pdf`, mail, Stripe, the agent, and the durable jobs and timers (`at`, `every`). The process asks
  the edge for these over its edge socket, as effects, and the edge answers with results only.
- Browsers keep their sockets to the edge process, which passes their changes to the user's process.

### Its identity
When the edge starts a process it issues it a short-lived node certificate that names the one owner it may be the
authority for. The local relay refuses a claim or an authority write from that process for any other owner. This is
what keeps one broken process from taking another user's paths through the mesh.

### Its lifetime
- **Starts** when the user's first device connects, or when the edge wakes it (below).
- **Stays** while a device is connected, or while the user has network-driven logic that changes often: listening to
  other owners' paths, shared values.
- **Is woken** for rare network events and for timers: the edge (or the local relay, for subscriptions) keeps the
  listener, starts the process when it fires, and the process stops after an idle timeout.
- **Stops** only when the aggregate has reported every change it made `persisted`, since an owner node keeps its
  changes until then.

## The relays
- **A user process links to its local relay** over a Unix socket and speaks the mesh protocol on it. Its changes go up
  through the local relay to the core relay and the aggregate, which persists them and sends back `durable` and
  `persisted`. Its loads go the same way (`load` already passes up relays).
- **The local relay merges listeners**: many local processes listening to one address become one subscription
  upstream, with a cache, and arriving changes fan out to the processes that listen.
- **A write to another owner's path** is routed by the directory to that owner's process. A relay dials the target
  relay's endpoint directly, so one region's edge reaches the other's without passing through the core VM.
- **The local relay runs as its own unit**, so restarting the edge process drops neither the subscriptions nor the
  processes' links.

## Who touches the database
Only the edge processes and the aggregate. Claiming a user's namespaces (`namespace_owner`, the epoch) moves from the
owner node to the edge: the edge picks the edge for a user, claims their namespaces, then starts the process with its
certificate. The process gets its grants, owner keys and directory from its relay.

## What changes elsewhere
- **Sign-in state leaves memory.** A pending sign-in (`OidcSignIn.pending`) is kept by the server that began it, which
  is why the pages' origin is sticky. It moves to Postgres or a signed cookie, and the stickiness goes.
- **Mesh ports cross the network.** The relays listen on private addresses over TLS with their certificates; the
  security groups open the mesh port to the edges and the core VM only, over the peering between the regions.
- **The deploy.** `infra/aws/deploy.mjs` builds the release, updates the core VM in place, then sets the release
  parameter and starts an instance refresh of one scaling group at a time, launching the new instance before the old
  one drains (maximum healthy 200%), so a region never goes to zero.

## What has to be built
1. A Unix-socket transport for mesh links.
2. Certificates issued per process, scoped to one owner, checked by the local relay.
3. An owner node with no database: claim by the edge, loads, grants and directory through the relay.
4. The edge starting, waking and stopping user processes as systemd units, and the lifetime rules above.
5. The effect channel from a user process to its edge.
6. Sign-in state out of memory.
7. Regional socket host names and the socket ticket.
8. The infrastructure: a stack per region (its ALB, target group, launch template and scaling group, security
   groups, ACM certificate), the second region's VPC and the peering, the core VM, the Route 53 latency records and
   health checks; the edge's boot from a release parameter; the termination hook and draining; the scaling metrics;
   the deploy by instance refresh.

The relay tree, routing between relays, and persistence up the tree are built.

## Rules and Constraints
- A user process is the authority only for the owner its certificate names; the local relay refuses anything else.
- A user process has no network, no secrets and no database credentials. It reaches its local relay and its edge,
  and nothing else.
- Only the edge processes and the aggregate connect to Postgres; relays never do.
- One user is on one edge at a time, all their devices included.
- A user process stops only once every change it made is persisted.
- The users' slice has a memory limit below the VM's, so users cannot starve the edge or its relay.
- Each region's edges together carry all users alone.
- An edge instance holds nothing the statenet or its release does not; any one can be replaced.
- An edge leaves the load balancer only after its users are handed to other edges.

## Decisions
- Two edge VMs, and a third VM for the relay and aggregate, each only as large as needed (owner, 2026-12-29).
- Each edge runs a relay; the third VM is the relay the edge relays are under, with the aggregate (owner, 2026-12-29).
- A sandboxed process per connected user, kept open while the user has logic driven by changes from the network
  (owner, 2026-12-29).
- Two regions, each with a load balancer and an Auto Scaling group of edges, one instance each for now (owner,
  2026-12-30: "I was saying AZ and I meant region"): us-east-2, the home region with the database, and us-west-2
  (owner, 2026-12-30: "Use us-west-2").

## Open
- **What runs in the user process:** all server-lane logic of the user's instances (this design), or only custom
  code.
- **Relay certificates at boot.** A replaced edge needs its certificate without a person. Either the core VM issues
  it on a request signed by the instance's role, or the edge reads the authority's key from Secrets Manager; the
  first keeps the key off the edges.
- **The core VM's recovery:** a scaling group of one in its AZ (replaced on failure, with a fixed private address
  for the edge relays), or EC2 auto recovery on a plain instance.
- **The far edge's database reads.** Measure the second region's pages and sign-in over the inter-region round
  trip. If too slow: a cross-region read replica for the edge's reads, or Aurora Global Database (a larger cost).
- **RDS Multi-AZ** (about $13 a month more). Without it, an AZ outage in us-east-2 stops Magnetic in both regions.
- **Regional socket hosts or the tunnel only.** The tunnel works alone; the regional host saves a round trip per
  change for a device that landed in the other region.
- **The core VM is a single point of failure.** While it is down nothing persists (changes wait in the owner
  processes), and a new user process cannot start, since its first load has no way up. A second aggregate is the
  later answer.
- **arm64 (t4g, about 20% cheaper)** needs a multi-arch build and Chromium for arm.
- **A user process's memory**, measured, before the edge sizes are fixed.
