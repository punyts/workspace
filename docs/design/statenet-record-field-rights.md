# Record and field write rights for app sessions

Status: built 2026-12-14.

Asked for on 2026-12-14: "Per record, open the spreadsheet editor app on that record, or even per cell. Databases have
columnar data so should we?" To the recommendation of record and field rights plus sheet-level protected ranges instead
of per-cell rights: "Yes, record and field, plus protected ranges". To the five recommendations on the open questions:
"yes to all five recommendations, build it".

## Why
A sheet over a dataset, or a workbook record shown in a document, should offer Edit only to people who may change it,
and some columns should be read only for some people. The permission table ([statenet-permissions.md](statenet-permissions.md))
can already say this: a pattern covers its matches and everything below them, so an entry on one record or on one field
of every record is a valid entry. Nothing makes such entries for a dataset, and an app session cannot carry them:
`StateGrants.boundAccess` gives a person exactly one `bound` entry per dataset, on `$.data.<dataset>`, with read and
write or read and request from the dataset's setting, and the session presents one token for it.

The page side (protected ranges, the sheet honouring write patterns, the viewer's Edit link) is built in another piece
of work. This design is the server's half: making the entries, carrying them in a session, checking each write against
them, and telling the page what it may write (`$.runtime.access`).

## The design

### What a right can name
- **A dataset, a record, or a field.** Under a workspace's dataset an entry names the whole dataset, one record by its
  key, one field of every record, or one field of one record. A field is the smallest unit: a value below a field (a
  workbook's `sheets`, a cell in it) is written whole with its field. There are no per-cell rights.
- **Protected ranges are the sheet's, not rights.** A sheet's protected range keeps the sheet from editing those cells;
  it is a guard in the page. Anyone holding `write` on the field can still change those cells through another client.
  What must hold against everyone is a field or record right.
- **Patterns are the paths the authority checks.** A dataset's authority checks a change at its namespace path under
  the address `<owner>/data/<dataset>`, which `addressPath` turns into `$.data.<dataset>.data.records.<key>…` of the
  owner's tree. Entries are stored in that form: `$.data.<dataset>` (the dataset, as today),
  `$.data.<dataset>.data.records.<key>`, `$.data.<dataset>.data.records.*.<field>` and
  `$.data.<dataset>.data.records.<key>.<field>`. One helper builds them (`datasetPattern(dataset, key?, field?)`) and
  one reads them back (`datasetScope`); pages and the runtime never show this form. A dataset name may hold dots, so
  the reader finds the `data.records` steps rather than splitting at the second step, and `addressOfEntry` uses it.
- **Rights** are `write` and `request` on these patterns, and `share` to pass them on, as anywhere in the table. `read`
  stays whole-dataset: this design narrows writes only. A narrower read (a hidden column) is left out.

### The dataset's base right
Entries only add; nothing denies. While everyone using a workspace's apps holds `write` on the whole dataset through
their `bound` entry, a field entry adds nothing. So the dataset's setting ("Changes from people using your apps", R3c)
gains a third choice beside **Saved at once** and **Wait for your approval**: **Only what you allow** (`read`). Its
`bound` entry is `read` alone, and a person writes only what their record and field entries give them. Changing the setting revokes
the `bound` entries as it does now. The record and field entries are kept: they are not `bound` entries.

### Who makes the entries, and where
- **The Data page** (the `magnetic-data` app) gets, under each dataset of the workspace, "Who may change what": a list
  of entries with who holds them, what they cover (the whole dataset, a record by its key, a field of every record, a
  field of a record), the right (change, or ask to change), and Take back; and a form to add one (who, a person's
  email, a record's key, a field of the dataset's model, the right). Only the workspace's
  managers see it: the person for their own, an org's owners and admins for the org's, as dataset shares are made now.
- **Subjects** are the table's: a person by email (`owner:<number>`), every member of the org
  (`members:<org>`), a role and above (`members:<org>.<role>`), or a group (`group:<org>.<group>`), including groups
  pushed by SCIM. The org's policy (`grantsInOrg`) is checked when an entry is made.
- **Kind** `data` (a new value of the `kind` column), listed under Shared by me with the other entries, unlike `bound`.
- **Not the agent.** The agent and the stateui tools never make entries; sharing is the owner's, as with dataset shares.
- **Records people add.** Under **Only what you allow** and **Wait for your approval**, whoever adds a record gets a
  `write` entry on it (kind `created`, made by the server once the record is in the dataset: at once, or when the
  owner approves the request). An agent writing for the owner gets none.
- **Only the Data page makes entries.** A record share from inside an app (Share on a workbook) is not built.

### What a session carries
- **One token per entry; an access carries a list.** state-sync's `Access` replaces `grant` with `grants`, a list of
  tokens, each as today: made from one entry, naming it, with its chain. `checkAccess` checks each and allows a right
  when any token allows it. `revoked { entry }` needs no change: a revoked entry ends the one token made from it, and
  the session's other tokens still hold.
- **Tokens for group and role entries name the person.** A token's subject must be the session's subject. For an
  entry whose subject is an org's members, a role or a group, the edge signs a token whose subject is the person and
  whose `entry` is that entry, as `/paths` tokens name the entry the reader holds an app by. The edge checks the
  membership when it signs. A membership or role change reaches a running session when it next connects (before its
  tokens expire, or when the dataset's rights change).
- **`StateGrants.boundAccess(person, workspace, dataset)`**: the workspace itself for its own instance, as before;
  otherwise the person's `bound` entry plus every live `data` and `created` entry under `$.data.<dataset>` held by
  any of their subjects (`Permissions.holder`), each signed into a token.
- **At most 64 tokens per session and dataset.** Past that the Data page refuses a new entry for that subject and
  dataset, and a session carries the newest 64. A token with its chain is under half a kilobyte, so a hello stays
  small.
- **Renewal.** A session reconnects before its earliest token expires. Making or removing an entry, a `created`
  entry, and a changed setting tell every session of the dataset to reconnect with a fresh access
  (`WorkspaceDatasetAccess.watch`, the hub's `renew`), so a new right reaches a running app without a reload.
- **Relays** check reads only: a subscription is carried by a read token, and revoking a field entry never drops it. A
  write goes on to the authority, which decides.

### How the authority checks a write
- **A write is checked by what it changes, not where it is sent.** `DatasetSession` sends a whole record (`set` at
  `$.data.records.<key>`), a delete of a record, or a whole map (`set` at `$.data.records`). For a session whose access
  is not the owner, the authority compares the change with its current state, in order with every other change, and
  lists the paths it changes, down to the depth of the session's deepest write or request pattern: below that depth a
  value is compared whole. Each changed path must be covered by a `write` token, or the change is refused with `access`
  and a reason naming the first path that is not (a path, never a value). An unchanged field costs nothing, so a page
  that sends a whole record with one edited cell needs write on that cell's field only.
- **A new record** changes each of its fields from absent, so it needs every field it carries: a write on the whole
  dataset, on `records.*.<field>` for each field it holds, or a record entry on its key (a key the person was given in
  advance). The model's required fields therefore decide what a person needs to add a record.
- **Deleting a record** needs a pattern that covers the whole record: the dataset or a record entry. Field entries
  never delete a record. Removing one field of a record needs that field.
- **A whole-map write** is compared record by record and field by field the same way. It is kept for the owner's own
  instance and tools; a person's session sends records.
- **This check lives in state-sync** (`touchedPaths` and `checkChange` beside `checkAccess`, called by the
  `Authority`), so every authority checks writes the same way, not only datasets.
- **Server-lane logic** that runs on the authority after an accepted write writes as the owner and is not checked.
  Browser logic writes as the person: a derived field the browser stores needs the person's write on it, or the app
  computes it instead of storing it.

### With the `request` right
- A change all of whose changed paths are covered by `write` is applied. When some are covered only by `request`, the
  whole change becomes one request, as today: it is not split, so the decider sees what the person did as one change.
  When any changed path is covered by neither, it is refused.
- Mixing is the common case: under **Wait for your approval** the base is `read, request`, and a field entry with
  `write` lets those fields save at once while the rest wait.
- Who decides is unchanged: the owner, or anyone with read and write covering the request's path, read not cut.

### What the page is told: `$.runtime.access`
- The hub sends each instance's clients `sync.access` `{ write, bound }` beside `sync.requests`, on every
  connection of a binding's session and when a client asks: `write` the patterns the person may change, `bound` the
  bindings' paths, both in the app's binding names. The view host writes it to `$.runtime.access` after load and on
  each change, as it writes `$.runtime.sync`, and asks for it on going online; `$.runtime` never syncs. A path under
  `$.data` outside every `bound` binding is the app's own and always writable on the page.
- **Translation.** `$.data.<dataset>` becomes `$.data.<binding>`, `$.data.<dataset>.data.records.<key>` becomes
  `$.data.<binding>.<key>`, and a field keeps its step: `$.data.orders.data.records.*.amount` under the binding `sales`
  is `$.data.sales.*.amount`. A dataset bound under two names appears under both. The owner's own instance gets
  `$.data.<binding>` for each binding. A test run's copy is the person's own and is not listed.
- **What it lists**: every pattern covered by `write` or by `request`, since both let a person edit; whether a change
  waits shows in `$.runtime.requests` once it is sent. The list holds patterns only: no owner numbers, dataset names,
  entry ids or values.

## Rules and Constraints
- A field is the smallest unit of a write right; anything below a field is written whole with it. Protected ranges are
  a guard of the sheet, never a right.
- Entries only add. A record or field right means something only when the dataset's base right is lower than it.
- The dataset's authority decides by comparing a write with its current state; relays pass a write a token reaches and
  decide nothing.
- One token per entry, one format; an access carries a list of them, and revoking an entry ends only its token.
- Refusals name paths, never values. Entries, tokens and `$.runtime.access` hold no values.
- `$.runtime.access` speaks the app's binding names only.
- Only a workspace's managers make record and field entries; the agent never does.
- Pages are StateUI apps (the Data page is `magnetic-data`); no hand-written HTML.
- Every right is an entry of the permission table (statenet-permissions.md); nothing else decides access.

## Decisions
- **Record and field rights, plus protected ranges in the sheet; no per-cell rights** (owner, 2026-12-14: "Yes,
  record and field, plus protected ranges").
- **The third setting, "Only what you allow"**, with a `bound` entry of `read` alone (owner, 2026-12-14).
- **Whoever adds a record gets a `created` write entry on it**, only under "Only what you allow" and "Wait for your
  approval" (owner, 2026-12-14).
- **Record and field entries are made on the Data page only**; no share from inside an app yet (owner, 2026-12-14).
- **A mixed change becomes one request** for the whole change (owner, 2026-12-14).
- **`$.runtime.access` lists request-only patterns as editable**, so a sheet lets a person propose a change
  (owner, 2026-12-14).

## As built
- **state-sync**: `src/authority/Grants.ts` (`Access.grants`, `checkAccess` over the list, `touchedPaths`,
  `checkChange`), `src/authority/Authority.ts` (the write check by touched paths, a mixed change kept as one
  request). Tests: `Grants.test.ts` ("touchedPaths", "record and field rights at the owner node").
- **statenet**: `src/edge/grants/StateGrants.ts` (`datasetPattern`, `datasetScope`, `boundAccess` with every right
  held, `datasetRights`, `giveDatasetRight`, `removeDatasetRight`, `recordCreated`, `datasetAccessFor`,
  `MAX_DATASET_RIGHTS`, tokens signed to the person), `src/edge/stores/permissions.ts` (kinds `data`, `created`),
  `src/edge/stores/apps.ts` (setting `read`), `src/stateui/infrastructure/sync/DatasetSession.ts`
  (`writablePatterns`, `onAccess`, `renew`), `DatasetHub.ts` (`sync.access`, `renew`), `DatasetNamespaces.ts`
  (the `created` hook), `src/stateui/config/workspaceServices.ts` (`DatasetAccess.watch`, `created`),
  `src/edge/server/startEdge.ts`, `src/stateui/browser/host.ts` (`$.runtime.access`), the Data page in
  `src/edge/settings/DataApp.ts`, `src/edge/server/dataRoutes.ts` (`do: give`, `do: remove`) and
  `src/edge/http/dataText.ts`. Test: `DatasetSession.test.ts` ("writablePatterns").
- **statenet-pg**: `edge-migrations/0001_edge.sql` (the kinds in `permission_kind_check`). **stateui-pg**:
  `migrations/0001_workspace.sql` and `src/workspace/WorkspaceApps.ts` (the setting `read`).
- **magnetic**: `scripts/system/data.mjs` and `settingsTexts.mjs` ("Who may change what", the third setting), and the
  seed built from them.
- **statenet-server**: `src/server/recordRights.test.ts` (a field right given and taken back on the Data page, a mixed
  change kept as a request, a field the model lacks refused, `created` entries made once).
