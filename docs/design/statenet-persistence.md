# Statenet persistence in S3

Status: designed, not built (2026-12-28). It builds the **Persistence** role of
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
| **Record** | S3, one bucket | every namespace's state, its change log, its requests and history, and file contents; the truth |
| **Index** | Postgres | what agents and lookups search: parts and their bodies, the catalogue, embeddings, knowledge, lookups (an email to a person, a slug to an org), pending requests by person. Built from the record, and can be rebuilt from it |

The aggregate stays the one writer of people's state. Its `EpochStorage` (state-sync's port: `load`, `save`,
`saveBatch`) gets an S3 implementation in place of `PgEpochStorage`; nothing above the port changes.

### A folder per workspace
Asked for on 2026-12-28: "Let's create a folder, or bucket, for each org." Every workspace, an org's or a person's own,
is a folder of the one bucket, `<workspaceId>/`, holding all of its statenet data: `state/` (its namespaces),
`bytes/` (its file contents) and `batch/`. An org's data is then one prefix to measure, export, copy or delete; the
host's role can be narrowed to a prefix; and a workspace that needs a bucket of its own later (an org that takes its
data with it) moves by copying its folder, with the node mapping that workspace to its bucket. One bucket by default,
since a bucket per org would be a stack and IAM change for each new org, and buckets are capped per account.

### A namespace in its folder
A namespace at `<owner>/apps/<app>` is a set of keys under `<workspaceId>/state/<owner>/apps/<app>/`:
- `head.json`: revision, epoch, serial, applied ids, requests, history, and which snapshot and log segments make the
  state. The only object that is ever overwritten.
- `snap/<revision>.json`: the whole state at a revision. Written once.
- `log/<from>-<to>.json`: the changes after that snapshot, each with its actor. Written once.

A save writes its log segment, then puts `head.json` with `If-Match` on the ETag it last read. The head carries the
epoch: a save under an older epoch is refused (`FencedError`), and the ETag condition refuses a second writer that
raced it. A load reads the head, its snapshot and its segments. When the log since the snapshot passes a size, the save
writes a new snapshot instead. Old snapshots and segments are trimmed to the history the owner keeps; the bucket's
versioning keeps what was overwritten or removed for 30 days.

A batch (a write token's saves across several namespaces of one owner) lands whole: its saves are written first as one
object `<workspaceId>/batch/<owner>/<id>.json`, then each head is moved; a load that finds a committed batch newer than a head rolls
that head forward.

File contents are in the workspace's folder too: `<workspaceId>/bytes/<owner>/<hash>`.

### The index follows the record
After each flush the aggregate writes a journal object (`journal/<node>/<time>.json`: the addresses and revisions it
saved) and hands the saves to the indexer, which updates the Postgres read models and records how far it got. On
start, the indexer reads the journals after that point, so a crash between S3 and Postgres loses nothing.
`statenet-server reindex` rebuilds the whole index from the bucket. The index is a moment behind a save; a search
right after a write may miss it.

The index carries what agents need to find and use things: each part's kind, name, summary, purposes and body, the
apps' screens and components, the owner's businesses and their catalogues, with the embeddings beside them.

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

## Open choices
1. When a write is acknowledged: after its save is in S3 (safe, adds the S3 time), or once two nodes hold it in memory,
   with S3 within a second (fast; a crash of both loses that second).
2. Coordination (the directory of nodes, namespace leases and epochs, owner numbers, authority keys, write-token claims):
   small and changing every few seconds. Stays in Postgres beside the index, or moves to S3 conditional writes.
3. Released part bodies (`part_release`): written once and read by every workspace of the library. Record in S3 with a
   searchable copy of the newest in the index, or index only.

## Rules and Constraints
- S3 is the record of every namespace and file; Postgres holds only what can be rebuilt from it.
- The aggregate is the one writer of a namespace's head; a head moves only with `If-Match` on the ETag it read.
- Snapshot and log objects are written once and never changed.
- Only nodes read the bucket; every read is checked against the path's grants.
- The index never holds `$.server` or secrets; `$.server` stays encrypted in the record.
- No change values, prompts or PII in logs, journals or object keys beyond the owner, workspace and app ids.
