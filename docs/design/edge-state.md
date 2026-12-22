# The edge's tables become state

Status: built (2026-12-22), before sign-ups open (owner, 2026-12-22). The old tables are dropped by a later migration,
in the deploy after the carry-over has run on hosted (below).

Asked for on 2026-12-22, after the last reset of the hosted database before Magnetic gets users. Asked how schema
changes would be made from now on, the owner said: "For migrations, we can do the same things as the seeding, write the
updates to the statenet as if a user is writing them. That will handle the state, which is all we store, right?" Told
that the edge keeps about fifty ordinary tables beside state, they answered: "Oh! We'll need to remove that stuff from
regular tables and put it all in state", then "Design it now".

## Why
- `statenet-direction.md` makes everything state under an owner. The edge's tables (`statenet-pg/edge-migrations`)
  were the exception: people, orgs, permissions, billing, sign-in settings and Magnetic's pages were rows that no sync,
  history or rule reached.
- With users, every table is a schema to migrate. State has one schema. With the edge's data in state, a data change is
  a set of writes through the node, made the way the seed install makes them.

## The records
Each owner has one namespace of edge records, `<owner number>/edge`: a person (by their user id, which is their own
workspace id), an org (by its id; its workspace id names the same owner) and the system owner (owner 1,
`SYSTEM_RECORDS`) for what belongs to no one owner. The node hosts these addresses as server namespaces
(`EdgeNamespaces`) and refuses every client change to them; no client syncs them.

`EdgeRecords` (statenet `src/edge/records/records.ts`) is the edge's only way in:
- `read(owner)`: the owner's records, from storage.
- `change(owner, records => { writes, result })`: one owner's change, run through that owner's authority, serialized
  per owner, atomic, and durable when it resolves.
- `find(lookup, key)`: the records a declared lookup keys by that value, with their owner and path.
- `register(kind, id, workspaceId)`, `owners(kind)`, `remove(owner)`: the owner registry.

Where every record lives is listed in `src/edge/records/layout.ts`:
- **A person:** `account`, `identities`, `sessions`, `deviceLinks`, `agentAsks`, `agentTokens`, `credits`,
  `shareAnswers`, `editorViews`, `appMoves`, `spend`.
- **An org:** `org`, `members`, `groups`, `invites`, `domains`, `policy`, `sso`, `saml`, `scim`, `samlRequests`,
  `scimUsers`, `audit`.
- **A workspace owner:** `stamps`, `connections`, `oauthStates`, `packs`, `usage`, `permissions`.
- **The system owner:** `feedback`, `pages`, `samlAssertions`, `admins`, `serverSpend`, the system audit log and
  `carriedOver`.

Keys are never integer-like: text keys are `x` + base64url, token keys `k` + a SHA-256, days `d` + the date, audit
events `e` + time and a random suffix. Tokens are kept only as hashes. Secrets (SSO client secrets, connection secrets)
stay sealed with the server's `SecretBox`, as strings in the records.

The owner registry is the `statenet_owner` table (number, kind `user`/`org`/`system`, id, workspace id, name). It was
a view over `app_user` and `org`; migration 0002 made it a table with the numbers it had.

What stays a table:
- **State's own tables**, `stream` and `stream_chunk`, `pending_request`, `statenet_namespace`, `owner_key` and the
  directory's.
- **`chat_entry`:** the agent's recall embeds its entries by id (stateui-pg's `embedding_job`).
- **stateui-pg's tables**, the parts and `dataset_setting` among them; parts are designed as state in
  [statenet-seed.md](statenet-seed.md).
- **Derived indexes** (embeddings, knowledge), rebuilt from what they index.

## Lookups
The edge finds records by value: a person by email or identity, an org by slug or domain, a session or agent token by
its hash, an invite by its code, a permission by its token's hash. A lookup is declared in code, one list per store
group (`ACCOUNTS_LOOKUPS`, `ORGS_LOOKUPS`, `ACCESS_LOOKUPS`, together `EDGE_LOOKUPS`): a name, a path pattern under
the owner's records, the field it keys by, the fields it carries, an expiry field and whether it is unique.

The aggregate writes each edge namespace's lookup rows to `state_lookup` in the same save as the state
(`writeLookups`). A change that would take a unique key another owner holds is refused before it is written
(`LookupTaken`). Two changes at once can both pass that check; the aggregate then keeps the first save's row and saves
the second's state without it, rather than failing a save, which would hold every later change of that owner. A row past its expiry is never answered and gives up a unique key. Adding a lookup is a code change; its
rows are written the next time each owner's records change.

## Expiry
Records that expire (sessions, device links, agent asks and tokens, SAML requests and assertions, invites) carry their
expiry time. A store treats an expired record as absent and removes expired ones in the changes it already makes; the
lookup ignores them.

## The carry-over
The hosted database held one person (the owner, owner number 1000000001) and one org (geekshake, 1000000000). At start,
before the server's orgs are made, `pgCarryOver` (statenet-pg `src/edge/carryOver.ts`) copies the old tables' rows into
the records, once, when `app_user` still exists and the system records have no `carriedOver`. It copies people,
identities, orgs with their members, groups, invites, domains and policies, permissions, credits, packs, connections,
feedback, share answers, published pages, editor views, stamps and the audit log, with their ids; owners keep their
numbers. Sessions, device links, agent tokens and the agent's request log are not copied: people sign in again, and
spend starts over. Rows of an owner the registry no longer has are left behind and counted. An org's SSO, SAML and SCIM
settings are not carried over, and neither is `requireSso` in its policy.

## Migrations after this
- **A data change** is a set of writes through `EdgeRecords`, at start, recorded in the system records so it never
  writes twice, as the carry-over does.
- **SQL migrations** remain for state's own tables, `state_lookup`, the tables above that stay, and the derived indexes,
  as numbered files.

## Rules and Constraints
- No new edge table. A feature's data is records under its owner, found by value only through a declared lookup.
- Never log a value, a token or a key; records and lookups keep token hashes, never tokens.
- Store keys are never integer-like.
- A store changes one owner per `change`. Work across owners (an org and its permissions, an app's move) is several
  changes in order, each safe to run again.

## Known gaps
- Org changes and their permission changes are separate changes, not one transaction.
- Deleting an org removes its audit log except the `org.deleted` event, and leaves its registry row.
- `refreshDue` (SAML metadata) and `applyRetention` read every org's records; the admin pages read every person's.
- `StateEdgeRecords.change` reads the authority's state, awaits the store's work and the unique check, then writes;
  whether a write to an authority another server took over in that gap fails is not verified.
- A unique key two owners took at once stays with the first; the second owner's record has no lookup row.
- No guard makes the audit log append-only; every change is in `state_change`, which keeps the history.

## Decisions
- **Built before sign-ups open** (owner, 2026-12-22: "Before sign-ups"). Hosted Magnetic was reset on 2026-12-22 as the
  last reset before users, so the move needs no general data migration.
- **Invites wait for the move** (owner, 2026-12-22: "Invite after the move"). Until it ships, the hosted edge holds
  the owner's own account and the geekshake org; the carry-over copies them with their ids kept, since a person's apps
  are stored under their user id. Other people are invited to geekshake once the move is live.

## As built
- statenet `src/edge/records/`: `records.ts` (`EdgeRecords`, `MemoryEdgeRecords`, write helpers), `lookups.ts`
  (declarations, `LookupTaken`), `StateEdgeRecords.ts` (over the node and `EdgeRecordStorage`; `EdgeNamespaces`),
  `layout.ts`, `audit.ts`; `stores/accounts/`, `stores/orgs/`, `stores/access/` (each store of `EdgeStores` over the
  records). `src/edge/server/startEdge.ts` hosts the edge namespaces and runs the backend's `carryOver`;
  `backend.ts` adds `records` and `carryOver` to `EdgeBackend`, and `records` and `numbers` to the store context.
  Tests: `records.test.ts` and each group's `*.test.ts`.
- statenet-pg: `migrations/0002_owners_and_lookups.sql` (the registry table, `state_lookup`, and the tables that moved
  from the edge's migrations); `src/state/edgeRecords.ts` (`PgEdgeRecordStorage`, `writeLookups`, called from
  `PgDirectory`); `src/edge/rows.ts` (`pgWorkspaceRows`, `pgRetentionRows`, `pgAppMoveRows`); `src/edge/carryOver.ts`.
  `edge-migrations/`, `STATENET_EDGE_MIGRATIONS` and the Postgres stores are deleted.
- statenet-server: `src/backend.ts` and `src/edgeStores.ts` compose the records' stores; `ALL_MIGRATIONS` drops the
  edge set; the `import` command is removed. Test: `src/storage/carryOver.test.ts` (the old schema in
  `src/storage/fixtures/0001_edge.sql`, migrated, then started).
