# Statenet persistence in S3

Status: built (2026-12-28). It builds the **Persistence** role of
[statenet-direction.md](statenet-direction.md) ("Edges, relays and persistence") and follows
[statenet-media.md](statenet-media.md) ("Byte contents in an object store"), which moved file contents first.

Asked for on 2026-12-28: "Let's change it so all statenet data is persisted in S3 and the DB is only for our RAG
(components, screens, apps, businesses, etc). We can load that with all the info an agent needs. Then we have the
actual statenet data persisted in S3, it's more redundant, it's cheaper, and I'm sure there are more pros. The statenet
data really lives in the statenet. As users use statenet data, the relays, aggregates, and edges hold live data and
share between nodes. This keeps the most used data fresh."

## The design
Three layers, each with one job:

| Layer | Where | Holds |
|---|---|---|
| **Live** | the nodes' memory: edges, relays, the aggregate | the namespaces people are using, shared between nodes as they change |
| **Record** | S3, one bucket | every namespace's state, its change log, its requests and history, released part bodies, owner numbers and keys, and file contents; the truth |
| **Index** | Postgres | what agents and lookups search: parts and their bodies, the catalogue, embeddings, knowledge, lookups (an email to a person, a slug to an org), pending requests by person. Built from the record, and can be rebuilt from it |

The aggregate stays the one writer of people's state. Its `EpochStorage` (state-sync's port: `load`, `save`,
`saveBatch`) is `ObjectEpochStorage` over the record in place of `PgEpochStorage`; nothing above the port changes.

### A folder per workspace
Asked for on 2026-12-28: "Let's create a folder, or bucket, for each org." Every workspace, an org's or a person's own,
is a folder of the one bucket, `<workspaceId>/`, holding all of its statenet data: `state/` (its namespaces),
`bytes/` (its file contents) and `batch/`. An org's data is then one prefix to measure, export, copy or delete; the
host's role can be narrowed to a prefix; and a workspace that needs a bucket of its own later (an org that takes its
data with it) moves by copying its folder, with the node mapping that workspace to its bucket. One bucket by default,
since a bucket per org would be a stack and IAM change for each new org, and buckets are capped per account.

### A namespace in its folder
A namespace at `<owner>/apps/<app>` is one object, `<workspaceId>/state/<owner>/apps/<app>/namespace.json`:
`{ epoch, stored }`, where `stored` is state-sync's `StoredNamespace` (state, revision, serial, the last changes with
their actors, applied ids, requests, undo history up to 100). A save reads the object, refuses an older epoch
(`FencedError`), and puts the object with `If-Match` on the ETag it read (`If-None-Match: *` for a new one), so a
second writer that raced it is refused. The bucket's versioning keeps what was overwritten or removed for 30 days.

A batch (a write token's saves across several namespaces of one owner) lands whole: its saves are written first as one
object `<workspaceId>/batch/<owner>/<id>.json`, then each namespace is put; a load that finds a batch newer than its
namespace rolls it forward. The batch object is written in every workspace folder the batch touches.

The changes of each save are also written once beside it, `log/<epoch>-<from>-<to>.json`, for audit; the epoch in the
key keeps a fenced writer from overwriting its successor's. A writer keeps the last 1,000 namespaces it read or wrote,
so a save usually needs no read first; a reader keeps none.

Which folder an address is in is `statenet_namespace` (the index's address to workspace table); an address with none
there has no record yet.

Beside the namespaces:
- File contents: `<workspaceId>/bytes/<owner>/<hash>`.
- Released part bodies: `<workspaceId>/releases/<kind>/<part id>/<version>.json`; `part_release` keeps the body of each
  part's newest version for search and a null body for the rest.
- Dataset settings: `<workspaceId>/settings/datasets.json`, by the dataset's part id.
- Private keys, sealed with the server's secret: `statenet/keys/<kid>.json`; `owner_key` keeps the public half.
- The owner registry: `statenet/owners/<number>.json` (kind, id, workspace), written once when a number is given.

Chats stay in Postgres: `chat_entry` is what the agent's chat recall searches, so it is index content.

### Saves wait at most a second, people's state only
The aggregate's storage is `WriteBehindStorage` over the record. People's state (`<owner>/instance/…`) is held in
memory and the newest save of each namespace is written within a second; the save is answered at once, since the node
that sent it keeps it and sends it again on each new link until the aggregate says it holds it no longer, so two nodes
hold it however long the record refuses writes. The node asks every second (`RECORDED_CHECK_MS`) which of its
answered saves the aggregate still holds (the coordination ask `held`, answered from `WriteBehindStorage.holds`).
Removing or moving a namespace (`StateWriter`) asks the aggregate to remove it at the epoch the aggregate holds it at,
held saves included, and moves it under that epoch; the index, which lags a takeover, is not asked.
Everything else (parts, datasets, the edge's records) is written through: it is in the record and the index before the
save is answered, so a page that reads the index right after a write finds it.

### The index follows the record
Each write to the record is followed by a journal object (`statenet/journal/<ms>-<node>-<n>.json`: the addresses,
epochs and revisions it wrote) and hands the saves to the index (`PgRecordIndex`), which updates `namespace_head`,
the pending requests and the read models. A save at or below the head's revision and serial is skipped; one at the same
revision with a higher serial (a request decided, nothing else) updates only the requests and the head. On start, the
aggregate reads the journals and takes what the index missed, and again every minute, so a save the index missed
while running (Postgres unreachable for a moment) is taken then. `statenet-server reindex` rebuilds the embeddings from
the record.

The index carries what agents need to find and use things: each part's kind, name, summary, purposes and body, the
apps' screens and components, the owner's businesses and their catalogues, with the embeddings beside them.

### Liveness in the mesh
The directory of nodes and the namespace leases live in the aggregate's memory (`Coordinator`); nodes ask over their
mesh links (`coordinate`, `coordinated`). After an aggregate restart, nodes renew their leases on the next interval;
the epoch in each namespace object keeps a node that lost a namespace from writing it. A restarted aggregate gives
out no namespace for 12 seconds (`recoverMs`, longer than a lease): it adopts the leases the nodes renew, the higher
epoch where two do, so a namespace whose saves are not in the record yet is not given to a second node under the same
epoch. A stopping server ends its leases while its link up is still open, so another takes its namespaces at once.

### Known limits
- Two servers with no relays each coordinate themselves; they keep apart only by the namespace object's `If-Match`.
- `FileObjectStore` (`--record-dir`) makes its conditional puts safe within one process only.

### Who reads the bucket
Only the nodes, through the host's role, which reaches this bucket alone. S3 has no row-level security, so the node
checks every read against the path's grants, as it does now; keys carry the owner and workspace. Postgres keeps
row-level security on the index.

## Why
- **Redundant:** S3 keeps every object in several zones, and versioning undoes any overwrite or removal for 30 days.
- **Cheaper and unbounded:** about $0.023 a GB-month on what is stored, against $0.115 on what RDS allocates; nothing to
  resize, and the database shrinks to the index.
- **The index is disposable:** a bad migration or a lost database is rebuilt from the bucket.
- **It is the direction:** nodes hold the live data, persistence holds the record; splitting packets across providers
  (the direction's **Later**) starts from objects.

What it costs:
- A save takes two S3 requests (about 20 to 100 ms) instead of one Postgres transaction (a few ms), and each request
  is billed (about $5 per million saves).
- There is no transaction across namespaces: batches need the roll-forward above.
- The index lags a save, and `onSave` work that runs inside today's transaction (lookups, embeddings queued with the
  save) moves after it.
- People's state on the hosted system moves once, during a short stop.

## Decisions
- **A write is saved once two nodes hold it** (owner, 2026-12-28). The aggregate acknowledges a save when it and one
  other node (a relay or a standby aggregate) hold it in memory; it reaches S3 within a second. If both crash in that
  second, the second is lost.
- **Released part bodies are record** (owner, 2026-12-28): every release body is kept in the publisher's folder,
  `<workspaceId>/releases/<kind>/<part id>/<version>.json`, and the index keeps a searchable copy of each part's newest
  release for agents.
- **Coordination splits by how often it changes** (the owner asked why it would change every few seconds, then "Build it
  that way"). Owner numbers, authority keys and epochs change rarely and go to S3 (`statenet/owners/`, `statenet/keys/`,
  the epoch in each head). Only liveness changes every few seconds: the directory's heartbeats and the 10-second
  namespace leases, which exist so a dead node's namespaces are handed over. That moves into the mesh, in memory, where
  the nodes are already connected; the head's epoch and `If-Match` keep a node that lost a namespace from writing it.
  Postgres then holds only the index. Built that way.

## Rules and Constraints
- S3 is the record of every namespace and file; Postgres holds only what can be rebuilt from it.
- The aggregate is the one writer of a namespace's object; it moves only with `If-Match` on the ETag it read.
- Only people's state is written behind, and for at most a second.
- Only nodes read the bucket; every read is checked against the path's grants.
- The index never holds `$.server` or secrets; `$.server` stays encrypted in the record.
- No change values, prompts or PII in logs, journals or object keys beyond the owner, workspace and app ids.

## The move
Asked for on 2026-12-28: "Let's not go through the migrations. Let's just move the data that is already in the
database." Migrating (`statenet-server migrate`, `--migrate`) moves it, in three steps:
1. Before the migrations, `moveStateUiToRecord` and `moveToRecord` read the tables as they are and write every
   release body and dataset setting, every namespace of `state_node`, `state_change` and `namespace_head`, every
   sealed private key of `owner_key` and the owner registry to the record. A namespace the record has is skipped, so a
   move that stopped runs again; on a database without those tables (new, or moved) both do nothing.
2. The migrations drop what was moved: statenet-pg 0004 drops the three state tables, `statenet_node`,
   `namespace_owner` and `owner_key.private_key`, and makes `namespace_head` the index; stateui-pg 0007 clears the
   bodies of older releases and drops `dataset_setting`.
3. `indexRecord` builds the index of every namespace the record holds, once (`record_cursor` 'indexed').
The read models (lookups, embeddings) stay in their tables as they were. A failed step fails `migrate`, so no server
starts.

## As built
- state-sync: `src/authority/ObjectStore.ts` (the port, `memoryObjectStore`), `ObjectEpochStorage.ts`,
  `WriteBehindStorage.ts`, `RecordJournal.ts`; tests beside each.
- statenet: `src/media/S3ObjectStore.ts`, `FileObjectStore.ts`; `src/mesh/Coordinator.ts` and the `coordinate`
  messages in `protocol.ts`, `MeshServer.ts`, `MeshUpstream.ts`, `Aggregate.ts`; `src/node/patientNode.ts`.
- statenet-pg: `src/state/nodeStores.ts` (`recordWriter`, `recordReader`, `isPeoplesState`, `PgAuthorityKeys`),
  `recordIndex.ts`, `recordObjects.ts`, `moveToRecord.ts`, `edgeRecords.ts`, `src/edge/grants/OwnerKeys.ts`,
  `migrations/0004_record.sql`; tests `recordIndex.test.ts`, `nodeStores.test.ts`, `moveToRecord.test.ts`,
  `roles.test.ts`.
- stateui-pg: `src/parts/PgReleasedBodies.ts`, `PgDatasetSettings` in `src/workspace/WorkspaceApps.ts`,
  `src/record/moveToRecord.ts`, `migrations/0007_releases_in_the_record.sql`; test `PgReleasedBodies.test.ts`.
- statenet-server: `src/backend.ts`, `src/cli.ts` (`migrateAll`: the move around the migrations; the aggregate over the
  record), `src/options.ts`; tests `src/server/statenet.test.ts`, `options.test.ts`, the route tests (`writeBehind:
  false`).
- workspace: `e2e/server.mjs`, `infra/aws/host/common.sh` (`EDGE_RECORD_BUCKET`, `EDGE_RECORD_REGION`).
