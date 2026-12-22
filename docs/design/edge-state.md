# The edge's tables become state

Status: designed (2026-12-22); not built. To be built before sign-ups open (owner, 2026-12-22); two decisions open below.

Asked for on 2026-12-22, after the last reset of the hosted database before Magnetic gets users. Asked how schema
changes would be made from now on, the owner said: "For migrations, we can do the same things as the seeding, write the
updates to the statenet as if a user is writing them. That will handle the state, which is all we store, right?" Told
that the edge keeps about fifty ordinary tables beside state, they answered: "Oh! We'll need to remove that stuff from
regular tables and put it all in state", then "Design it now".

## Why
- `statenet-direction.md` makes everything state under an owner. The edge's tables (`statenet-pg/edge-migrations`)
  are the exception: people, orgs, permissions, billing, sign-in settings and Magnetic's pages are rows that no sync,
  history, guard or rule reaches.
- With users, every table is a schema to migrate. State has one schema. Once the edge's data is state, a data change is
  a set of writes through the node, made the way the seed install makes them, and a record's shape changes with its
  model and a lens.

## Where each table goes
An owner's data goes under its own owner id. A person's own workspace id is their user id, and an org's id is its
own, so both are already owners. What belongs to no one owner goes under the statenet's system owner (owner 1,
Magnetic).

| Now (table) | Becomes |
|---|---|
| `app_user`, `identity` | `[user].account`: profile, verified emails, identities by provider |
| `session`, `device_link`, `agent_token`, `agent_code`, `agent_request` | `[user].$.server.sessions`, `.devices`, `.agents`: token hashes only, each with `expires` |
| `org`, `org_member`, `org_group`, `org_group_member`, `org_invite`, `org_domain`, `org_policy` | `[org].org`: members, groups, invites, domains, policy |
| `org_sso`, `org_saml`, `org_scim`, `saml_request`, `saml_assertion`, `scim_user`, `scim_group_member` | `[org].$.server.signIn`: the settings, the replay caches (with `expires`), the SCIM directory |
| `permission`, `workspace`, `workspace_stamp`, `app_move`, `dataset_setting` | `[workspace].access`, `[workspace].apps.<app>.settings` |
| `connection`, `connection_oauth`, `owner_key` | `[workspace].connections` and, for the tokens and keys, `$.server.connections` and `$.server.keys` |
| `agent_credit`, `pack_licence` | `[user].$.server.billing`: a ledger of keyed entries, and the licences |
| `chat_entry`, `share_answer`, `feedback`, `preview_error` | under the app's or the person's path, where the UI already shows them |
| `magnetic_page`, `editor_view` | `[1].pages`, `[user].settings.editor` |
| `audit_event` | `[org].$.server.audit` and `[user].$.server.audit`, append-only (below) |
| `part`, `part_release` (stateui-pg) | already designed as state in [statenet-seed.md](statenet-seed.md) ("Parts are state"); this finishes it |

What stays a table:
- **State's own tables:** `state_node`, `state_change`, `namespace_head`, `statenet_namespace`, `namespace_owner`,
  `statenet_node`, `statenet_system_owner`, `pending_request`, `stream`, `stream_chunk`, and the authority keys. State
  is stored in them, so no write can change them.
- **Derived indexes:** `embedding`, `embedding_job`, `known_embedding`, `catalog_embedding`, `knowledge_chunk`. They
  need pgvector, are rebuilt from state, and are never migrated: a change rebuilds them.
- **The lookup table**, below.

## Lookups
The edge finds things by value: a person by email or identity, an org by domain, a session or agent token by its hash,
an invite by its code, a SCIM user by its external id. Today each is an index on its table. State is found by path,
so the node gains declared lookups:

- A lookup is declared once, in code, by name: a path pattern and the field it keys by, unique or not
  (`user-email`: `*.account.emails.*`, keyed by the email, unique).
- Persistence keeps every lookup in one table, `state_lookup (name, key, owner, path)`, written in the same
  transaction as the state write that changes it. A write that would take a unique key another owner holds is refused.
- `lookup(name, key)` answers the owner and path; the edge then reads that owner's state as it reads any other.
- Lookups are the only way the edge reads state by value. Adding one is a code change and a rebuild of that lookup
  from `state_node`, never a schema change.

## Expiry and append-only
- **Expiry.** A record with `expires` (an ISO time) under `$.server` is removed by the node's sweep after that time,
  and a lookup never answers it once expired. Sessions, device links, agent codes and SAML replay caches use it.
- **Append-only.** The audit paths take a guard that refuses any change or remove of an existing entry. Every write
  is also in `state_change`, so an audit entry changed some other way still shows in the history.

## How the edge reads and writes
`EdgeStores` keeps its interfaces (`AccountStore`, `SessionStore`, `OrgStore` and the rest), so routes do not change.
Each store is written once over the node: server writes to the owner's authority (`$.server` writes take no revision
and never reach a client) and lookups. `statenet-pg/src/edge` and `STATENET_EDGE_MIGRATIONS` are deleted. Billing's
ledger relies on the authority applying one owner's writes in order: a credit taken is an entry written with a guard
that refuses a balance below zero.

## Migrations after this
- **A data change** is a named, versioned set of writes made through the node by the system identity, the way the
  seed install makes its writes. It runs at start under the seed lock, records what it has done at
  `[1].$.server.migrations.<name>` so it resumes after a crash and never writes twice, and works in batches of owners.
  Every write is audited as the migration's.
- **A record's shape** changes with its model's version. Old records are read through a lens; a migration rewrites
  them only when the old shape must go.
- **SQL migrations** remain only for state's own tables, the lookup table and the derived indexes, as numbered files.

## Rules and Constraints
- No new edge table. A feature's data is state under its owner; secrets, tokens and keys only under `$.server`.
- The edge reads state by value only through a declared lookup.
- Never log a value, a token or a key; lookups store token hashes, never tokens.
- Store keys are never integer-like; ledger, audit and session entries take generated keys.
- Derived data (embeddings, search) is rebuilt from state and is never the only copy of anything.

## Decisions
- **Built before sign-ups open** (owner, 2026-12-22: "Before sign-ups"). Hosted Magnetic was reset on 2026-12-22 as the
  last reset before users, so the move needs no general data migration.
- **Invites wait for the move** (owner, 2026-12-22: "Invite after the move"). Until it ships, the hosted edge holds at
  most the owner's own account and the geekshake org. The move copies those few rows into state with their ids kept,
  since a person's apps are stored under their user id, then drops the edge tables. Other people are invited to
  geekshake once the move is live.

## Open decisions
- **System data's owner.** Owner 1 (Magnetic) or a statenet owner of its own for what belongs to no one owner (pages,
  migrations, the admin list).
- **Sessions in state.** A session is read on every request. State plus a lookup is assumed fast enough because the
  owner's state is cached on the node; if measuring says otherwise, sessions alone could stay a table.
