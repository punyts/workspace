# Record and field write rights for app sessions

Status: designed 2026-12-14, not built. Authorization changes wait for the owner's approval; the open questions at the
end need answers first.

Asked for on 2026-12-14: "Per record, open the spreadsheet editor app on that record, or even per cell. Databases have
columnar data so should we?" To the recommendation of record and field rights plus sheet-level protected ranges instead
of per-cell rights: "Yes, record and field, plus protected ranges".

## Why
A sheet over a dataset, or a workbook record shown in a document, should offer Edit only to people who may change it,
and some columns should be read only for some people. The permission table ([statenet-permissions.md](statenet-permissions.md))
can already say this: a pattern covers its matches and everything below them, so an entry on one record or on one field
of every record is a valid entry. Nothing makes such entries for a dataset, and an app session cannot carry them:
`StateGrants.boundAccess` gives a person exactly one `bound` entry per dataset, on `$.data.<dataset>`, with read and
write or read and request from the dataset's setting, and the session presents one token for it.

The page side (protected ranges, `$.runtime.access`, the sheet honouring write patterns, the viewer's Edit link) is
built in another piece of work. This design is the server's half: making the entries, carrying them in a session,
checking each write against them, and telling the page what it may write.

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
  one reads them back; pages and the runtime never show this form. A dataset name may hold dots, so the reader finds
  the `data.records` steps rather than splitting at the second step (`addressOfEntry` does the latter today and is
  changed to match).
- **Rights** are `write` and `request` on these patterns, and `share` to pass them on, as anywhere in the table. `read`
  stays whole-dataset: this design narrows writes only. A narrower read (a hidden column) is left out.

### The dataset's base right
Entries only add; nothing denies. While everyone using a workspace's apps holds `write` on the whole dataset through
their `bound` entry, a field entry adds nothing. So the dataset's setting ("Changes from people using your apps", R3c)
gains a third choice beside **Saved at once** and **Wait for your approval**: **Only what you allow**. Its `bound` entry
is `read` alone, and a person writes only what their record and field entries give them. Changing the setting revokes
the `bound` entries as it does now. The record and field entries are kept: they are not `bound` entries.

### Who makes the entries, and where
- **The Data page** (the `magnetic-data` app) gets, under each dataset of the workspace, "Who may change what": a list
  of entries with who holds them, what they cover (the whole dataset, a record shown by its title field, a field, a
  field of a record), the right (change, or ask to change), and Remove; and a form to add one. Only the workspace's
  managers see it: the person for their own, an org's owners and admins for the org's, as dataset shares are made now.
- **Subjects** are the table's: a person by email (`owner:<number>`), every member of the org
  (`members:<org>`), a role and above (`members:<org>.<role>`), or a group (`group:<org>.<group>`), including groups
  pushed by SCIM. The org's policy (`grantsInOrg`) is checked when an entry is made.
- **Kind** `data` (a new value of the `kind` column), listed under Shared by me with the other entries, unlike `bound`.
- **Not the agent.** The agent and the stateui tools never make entries; sharing is the owner's, as with dataset shares.
- **A record share from inside an app** (Share on a workbook, by someone who holds `share` on it) is an open question
  below; this design makes entries only from the Data page.

### What a session carries
- **One token per entry; an access carries a list.** state-sync's `Access` replaces `grant` with `grants`, a list of
  tokens, each as today: made from one entry, naming it, with its chain. `checkAccess` checks each and allows a right
  when any token allows it. `revoked { entry }` needs no change: a revoked entry ends the one token made from it, and
  the session's other tokens still hold.
- **Tokens for group and role entries name the person.** A token's subject must be the session's subject. For an
  entry whose subject is an org's members, a role or a group, the edge signs a token whose subject is the person and
  whose `entry` is that entry, as `/paths` tokens name the entry the reader holds an app by. The edge checks the
  membership when it signs. A membership or role change ends the person's dataset sessions in that org's workspaces
  (as an org view's socket is closed now), so the next connection carries what they hold then.
- **`StateGrants.datasetAccess(person, workspace, dataset)`** replaces `boundAccess`: the workspace itself for its own
  instance, as now; otherwise the person's `bound` entry plus every live entry under `$.data.<dataset>` held by any of
  their subjects (`Permissions.holder`), each signed into a token.
- **At most 64 tokens per session and dataset.** Past that the Data page refuses a new entry for that subject and
  dataset and says to use a field or a group instead. A token with its chain is under half a kilobyte, so a hello stays
  small.
- **Renewal.** A session already reconnects before its tokens expire. Making or removing an entry under a dataset
  also tells the dataset's sessions of the people it reaches to reconnect with a fresh access (the hub's `renew`), so a
  new right reaches a running app without a reload, as a changed setting does through `ACCESS_RETRY_MS`.
- **Relays** check a write against the list: they pass it when some `write` or `request` token's pattern covers the
  path or lies below it. A relay holds no state to compare, so it cannot tell which fields a record write changes; the
  authority decides. A subscription is carried by the read token; revoking a field entry never drops it.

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
- **This check lives in state-sync's `Authority`** (`touchedPaths(change, state, depth)` beside `checkAccess`), so
  every authority checks writes the same way, not only datasets.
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
- The hub sends each instance's clients `sync.access` beside `sync.requests`: for each binding of a workspace dataset,
  the patterns the person may change, in the app's binding names. The view host writes the list to `$.runtime.access`
  after load and on each change, as it writes `$.runtime.sync`; `$.runtime` never syncs.
- **Translation.** `$.data.<dataset>` becomes `$.data.<binding>`, `$.data.<dataset>.data.records.<key>` becomes
  `$.data.<binding>.<key>`, and a field keeps its step: `$.data.orders.data.records.*.amount` under the binding `sales`
  is `$.data.sales.*.amount`. A dataset bound under two names appears under both. The owner's own instance gets
  `$.data.<binding>` for each binding. A `$.external` binding is read only and gets nothing.
- **What it lists**: every pattern covered by `write` or by `request`, since both let a person edit; whether a change
  waits shows in `$.runtime.requests` once it is sent. The list holds patterns only: no owner numbers, dataset names,
  entry ids or values.

### Changes by repository
- **state-sync**: `Access.grants`; `checkAccess` over the list; `touchedPaths`; the authority's write check by touched
  paths; relays checking against a list.
- **statenet**: `StateGrants.datasetAccess`, tokens naming the person for group and role entries, kind `data`, the third
  setting, the hub's `renew` and `sync.access`, `addressOfEntry` reading record patterns, the Data page's data
  (`DataApp`) and text; the host writing `$.runtime.access` (after the other session's work on `host.ts` lands).
- **statenet-pg**: the `kind` value and the setting's third value in the baseline (databases are reset).
- **magnetic**: the Data page's "Who may change what" in the seed.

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

## Open questions for the owner
1. **The third dataset setting.** Add "Only what you allow" (people using the apps read the dataset and change only what
   record and field entries give them)? Without a lower base, a field right adds nothing to today's whole-dataset write.
2. **Records people add.** Should whoever adds a record get a record entry on it (write, made by the server, kind
   `created`), so "change what you added" works without the owner granting each record? Recommended: yes, only under
   "Only what you allow" and "Wait for your approval".
3. **Sharing a record from an app.** Should a person holding `share` on a record (a workbook) share it from the app's
   own Share, or are record and field entries made only on the Data page? Recommended: the Data page first.
4. **Mixed changes.** A change that touches a writable field and a request-only field becomes one request for the whole
   change (recommended), rather than saving one part and asking for the other.
5. **Requests in `$.runtime.access`.** List request-only patterns as editable (recommended, so the sheet lets a person
   propose a change), or list only `write` patterns and show request-only cells as read only.
