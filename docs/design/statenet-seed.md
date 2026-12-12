# Apps seeded to the statenet, and its edges

Status: stages 1 to 5 built and verified (2026-12-02); Magnetic's settings are data and Your apps keeps its tab
(2026-12-02). state-react, ai-minion, example and magnetic are out of the workspace.

Asked for on 2026-11-29: "magnetic and the editor, along with any other applications, should be part of the statenet,
not their own repo." Then: "Whatever is not stateui code for magnetic, scrape and make into stateui code", and
"Archive state-react and ai-minion. The shop/ and example/ should all be seeded to the statenet along with magnetic.
Archive the repos."

On the edge, 2026-11-29: "The edge should not need stateui-mcp. The edge is the way the browser or other consumers
access the statenet and run server side logic. The mcp is actually the edge for agents."

## The design

An app is a blueprint in the statenet, at `[owner].components.[app]` ([statenet-direction.md](statenet-direction.md)),
not a repo. A git copy of each seeded owner stays in the statenet repo so that a new statenet starts with it.

### Edges
An edge is how a consumer reaches the statenet. Every edge reads and writes state only through the statenet; none
owns storage, and none depends on another.

| Edge | Consumer | Speaks | Package |
|---|---|---|---|
| Browser edge | browsers and other programs | HTTP (sign-in, files, the runtime's assets) and the sync WebSocket | `@punyts/statenet/edge` |
| Agent edge | agents | MCP: the `ui_*` tools | `@punyts/stateui-mcp` |

Under the edges, the statenet node keeps what every edge shares: the authority (versions, history, requests),
identity (owners, grants, permissions), server-side logic (machines and effects, with the effect adapters for mail,
payments and outside APIs) and persistence. Relays sit between nodes.

### Parts are state
Today an owner's parts (apps, components, themes, models, logic, patterns, data definitions, locales, icons, files)
live in stateui-mcp's part repository (`UiPartRepository`), and stateui-pg's workspace tables implement
it. Instances and dataset records are already state (`<owner>/apps/…`, `<owner>/data/…`). That puts storage under the
agent edge, and makes stateui-pg depend on stateui-mcp.

Parts move into the statenet as state at their owner's paths (`$.components.<app>`, `$.themes.<name>`, …, the owner
tree of [state-definitions-and-instances.md](state-definitions-and-instances.md)), stored by the statenet's
persistence. stateui-mcp reads and writes them as a sync client over the statenet. stateui-pg splits: its state,
directory, epoch and request storage becomes `statenet-pg`, statenet's persistence with no dependency on stateui-mcp;
the catalog and part embeddings (agents' search) stay with stateui-mcp.

### Seeds
- **A seed is one owner's state**, as a snapshot of its namespaces, in `statenet/seed/<owner>/`. Parts being state, a
  seed is the same thing for every owner and every kind.
- **A node installs a seed when the owner has nothing.** It never overwrites a person's or an org's owner. A seed
  owner follows its own seed: what changed in the seed replaces what it holds (see "The library seed"). The installer
  is statenet's, over any of its storages (files, Postgres).
- **A seed owner keeps the hash of its seed.** The batch that installs or updates a seed owner also writes
  `<owner>/seed/installed` (`{ hash }`, `SEED_HASH_PATH`, `seedHashOf`): the hash of the seed's paths, states and kept
  marks. An update whose seed has that hash compares only the seed's kept datasets, so a start loads a few namespaces
  instead of every one of the seed (the library's 2,526 took about 25 s of each start). `seed` is not a key a seed holds,
  so an export leaves the hash out; `PartNamespaces` hosts it as plain state beside the part index.
- **A seed is exported, not hand-written.** `statenet seed export <owner> <dir>` writes an owner's state from a running
  statenet. A change to a seeded app is made in the statenet, by hand or by an agent through the agent edge, and
  exported.
- **Seed owners** are numbers in the reserved range (below 1,000,000,000): system 1, demo 2, showcase 3, library 4, the theme org 5 (docs/design/shared-themes.md).
- **A seed may keep a dataset.** A seed folder's `kept.json` lists datasets (`data/<name>`) the seed only fills: under
  `update` a kept dataset is written while it holds no records, and left as it is once it holds any. Only a dataset can
  be kept; an export keeps the folder's list. The system seed keeps `data/settings`.

| Seed owner | Holds | Comes from |
|---|---|---|
| system | Magnetic's pages: sign-in, the link page, Your apps, editor, admin, statenet, inspector | sign-in, the link page, home and admin: `stateui-mcp/scripts/buildSystemSeed.mjs`, written by `npm run system:build` (`statenet/seed/1`); the rest: `magnetic/src/pages/PageApps.ts` builds them through the tools at start |
| demo | Tide & Timber (`tide-store`, `tide-admin`); Northwind Ops and the Lumen desktop | built through the tools and exported (`statenet/seed/2`) |
| showcase | the component showcase | `stateui-mcp/showcase/`, written by `npm run showcase:build` (`stateui-components/seed`, docs/design/library-seeds.md) |
| library | the pattern library's universal and common bundles, released | `stateui-mcp/scripts/library/`, written by `npm run library:build` (`statenet/seed/4`) |

### Magnetic's code that is not StateUI
About 9,000 lines of browser JavaScript, held as strings in `magnetic/src/http/`, drive the pages by hearing `@id`
reports and writing `$.data`. Each script becomes logic (machines, rules, computes), composed components and effects
in the system seed:

| Script | Lines | What it does | Becomes |
|---|---|---|---|
| `inspect.ts` | 3,000 | the state view and hand editor | the inspector app's logic; record forms as composed components |
| `views.ts` | 2,300 | the editor's views: screens, statenet, logic, theme, locale, side panel | editor logic; the view selector as state |
| `shell.ts` | 1,400 | frames, the board's pan and zoom, keys | `viewport`; keys and navigation as commands |
| `screens.ts` | 900 | the screens board | screens of the edited app under a `viewport` ([magnetic-screens-board.md](magnetic-screens-board.md)) |
| `apps.ts`, `home.ts`, `appPage.ts` | 500 | Your apps, home, a running app | logic of those pages |
| `logicForms`, `computedValue`, `pressActions`, `raised`, `localeFields`, `recordLabel` | 1,500 | fragments shared by the above | computes and rules |
| `text.ts` and the `*Text.ts` files | 4,800 | texts in en/de/fr/es | the pages' locale parts |

The scripts do four things StateUI cannot express yet:
1. Mounting another app and reading its live state (inspector, screens board).
2. Passing grants and messages to a runtime frame.
3. Navigating between screens and keeping a view per person.
4. A request effect that calls the browser edge's HTTP routes and writes the answer to state.

Magnetic's server code (sign-in, orgs, SCIM, grants, requests, connections, mail, search, files, billing, budgets) is
the browser edge and the node's services. Its `src/statenet/` (node, aggregate, `StateWriter`) is the node. The
editor's chat agent is an agent like any other: it reaches the statenet through the agent edge, and the edge's agent
service runs the model and keeps the budgets. Magnetic-only settings (beta places, brand, prices) become the system
owner's data, not code.

### Stages
Each stage is one piece of work built in one pass, reviewed and verified once at its end (CLAUDE.md, "Speed first").
Stage 1 comes first; 2 needs 1; 3 is independent of 1 and 2; 4 needs 2 and 3; 5 needs 4.

**1. Parts are state** (stateui-mcp, stateui-pg → statenet-pg, statenet, magnetic)
- Parts stored as state at owner paths; `UiPartRepository` becomes a sync client over the statenet.
  Where in the owner's tree they go, and how they are versioned, is [statenet-patterns.md](statenet-patterns.md); this
  stage is built on that design. Two builds were scrapped (owner, 2026-11-29): one kept every part at
  `$.parts.<kind>.<id>`; the next wrote part namespaces straight to storage, around the owner's authority. Every part
  write goes to the owner, as a change with a token or on the write token; this stage needs
  [statenet-write-token.md](statenet-write-token.md) built first.
- statenet-pg from stateui-pg's state, directory, epoch and request storage; part tables dropped (no migrations: the
  databases are reset).
- Done: stateui-mcp and Magnetic run with no part storage of their own; stateui-pg has no `@punyts/stateui-mcp` import
  left outside embeddings.

**2. Seeds and the demo owner** (statenet, stateui-mcp, stateui-components)
- statenet's seed install and `seed export`; the showcase exported as a seed.
- Demo seed: shop and example's apps built through the agent edge, then exported.
- stateui-components takes example's check that every catalog component is placed, over the demo seed.
- Done: a fresh statenet lists the demo apps; `shop/` is deleted from this repo and example leaves the workspace
  (clone to `../punyts-archive/`).

**3. The four StateUI gaps** (stateui-app, stateui-components, stateui-mcp guide topics)
- An `appFrame` component that mounts another app by address and links its live state read-only.
- Grants and messages to a runtime frame as commands on that component.
- `navigate` and a kept view per person, as state the runtime owns.
- A `request` effect: method, a browser edge route, body from state, answer and error written to state. The 33
  `fetch` calls in the scripts become it.

**4. Magnetic's pages as the system seed** (the largest stage)
- Page by page, each script deleted as its logic lands: Your apps and home, sign-in, admin, editor shell and views,
  screens board, inspector.
- The texts become locale parts. `PageApps.ts` and `PageSpec.ts` go; admins keep editing every seeded page in
  drafts and publish it whole (owner, 2026-12-01).
- Done: no browser script left but the host page that mounts the runtime; Magnetic's full e2e passes.

**5. The browser edge in statenet** (statenet, statenet-pg, stateui-mcp, magnetic, workspace)
- Magnetic's server, without pages, moves into statenet as `@punyts/statenet/edge` (Node only) and the node's
  services; the agent service runs the StateUI tools in process. Built in three parts, 5a to 5c (below).
- The Docker image, `infra/aws/deploy.mjs` and the e2e suite move with it. The magnetic repo leaves the workspace
  after the final verification of 5c passes, not before.

### The browser edge (stage 5)
Magnetic's server is a tenant of stateui-mcp's HTTP server (`startHttpServer` with `tenant` and `upgrades`) and holds
one set of stateui-mcp services per workspace (parts, live views, the hub, datasets, use cases). Its storage is
Postgres. statenet-pg and stateui-mcp both depend on statenet, so statenet cannot import either: what the edge
declares lives in statenet, what it stores in statenet-pg, and only the composition (the entry point) sees both.

| Magnetic today | Goes to | Part |
|---|---|---|
| OIDC and LinkedIn sign-in, SAML metadata, secrets (`SecretBox`), cookies, SCIM protocol (filter, PATCH, resources), mail (SES), Stripe, the outside-call guard, local TLS, route reporting, identity types | `@punyts/statenet/edge` | 5a |
| stand-in OIDC and SAML providers | `@punyts/statenet/edge/testing` | 5a |
| accounts, sessions, agent tokens, device links, orgs (domains, policies, SSO, SAML, SCIM, sign-in rules, server orgs), permissions, grants, share answers, owner keys, budgets, credits, chats, connections, feedback, beta, admin queries | `@punyts/statenet-pg/edge`, tables in `STATENET_EDGE_MIGRATIONS` | 5a |
| local claims (servers on one database without a mesh) | `@punyts/statenet-pg` | 5a |
| the node: `StatenetNode`, `OwnerNumbers`, `StateNamespaces` (`StateWriter`), the aggregate, write tokens | statenet (node services) with their storage in statenet-pg | 5b |
| the StateUI services per workspace (parts, live and instance views, the hub, stream edge, dataset sessions) | statenet node services, from stateui-mcp; statenet then depends on stateui-app (the logic engine) | 5b |
| routes (sign-in, orgs, SCIM, grants, requests, connections, search, files, billing, budgets, data, views), the token socket, seed pages and person pages, the editor's server | `@punyts/statenet/edge`, behind the `EdgeBackend` it declares, which statenet-pg and stateui-pg implement | 5c |
| the agent service (model, turns, budgets) | the edge's agent service, calling the StateUI tools of `@punyts/statenet/stateui` in process; its browser passed in (`AgentBrowsers`) | 5c |
| search and its embeddings | stateui-pg (`src/search`, the embeddings), passed in by the backend | 5c |
| beta places, brand, prices, org names, privacy contact | the system owner's dataset `1/data/settings`, kept across reseeds ("Settings as data") | after 5 |

Dependencies: statenet never imports statenet-pg, stateui-mcp or stateui-pg. The direction doc keeps the logic
engine in stateui-app "for now" and has the node run logic, so statenet may depend on stateui-app (5b). Postgres code
stays in statenet-pg; StateUI's tables stay in stateui-pg.

Where the rest landed (5c):
- **The use cases and tools without a browser** moved from stateui-mcp to `@punyts/statenet/stateui` (the editor's
  server runs about thirty part and state tools in process, the agent service the rest), with the guide and
  instructions, the HTTP server stack, the seeds, `installStarters` and `copyAppParts`. stateui-mcp keeps the agents'
  transport (its MCP server), the Playwright preview browser, the node client and its own CLI.
- **Routes, pages, texts, the editor's server and the agent service** are `@punyts/statenet/edge` (`startEdge`), over
  one `EdgeBackend` it declares (`src/edge/server/backend.ts`): the stores (`src/edge/stores/`), the node's storage
  pieces, the component library, search and the agent's browsers. statenet-pg implements the stores in
  `@punyts/statenet-pg/edge`; stateui-pg's workspace tables implement the rest.
- **Entry point**: `magnetic serve` (`@punyts/magnetic`: `pgEdgeBackend`, `startPgEdge`, the CLI), not
  statenet-pg: the composer needs StateUI's tables. It was built as stateui-pg's `serve` and moved to its own
  package afterwards (docs/design/statenet-server.md).
- **The agent service** calls the StateUI tools in process; its headless browser is an `AgentBrowsers` the composer
  passes (`chromiumAgentBrowsers()` in stateui-pg over stateui-mcp's `SharedChromium` and `BrowserPreview`), so the
  edge does not import stateui-mcp. **Search** is stateui-pg's (`src/search`), handed to the edge by the backend.
- **Docker** (`docker/Dockerfile`): the same image, one process, entry `node stateui-pg/dist/serve/cli.js`;
  `infra/aws/deploy.mjs` no longer builds magnetic.
- **e2e**: the suite and its Playwright config are the workspace's `e2e/` (`npm run e2e`); Magnetic's CI is the
  workspace's `.github/workflows/ci.yml`.
- **Route tests** are magnetic's `src/**` (they need Postgres and the StateUI tables), over HTTP as before.
- **Neutral names**: the cookies are `statenet_session` and `statenet_signin`, the outside calls' `User-Agent` is
  `statenet`, the mail texts take the service's name (`EDGE_MAIL_SERVICE`), the server's environment is `EDGE_*`
  (was `MAGNETIC_*`), and the report categories are `statenet.edge.*` (was `magnetic.*`), `statenet-pg.budget`,
  `statenet-pg.storage`, `magnetic.lock` and `statenet.preview`, `.index`, `.releases`, `.storage` (was
  `stateui-mcp.*`).
- **What remains of Magnetic**: its README, CHANGELOG, CLAUDE.md, LICENSE and `brand/` (the logo's art; the edge
  holds a copy in `src/edge/http/logo.ts`). The running server needs none of it; the repo leaves the workspace after
  the final verification.

### Settings as data
Magnetic's settings are the system owner's dataset `settings` (`1/data/settings`), model `magnetic-settings`, one
record `site`: the name (the brand texts' `{brand}`, the titles, the privacy page, who a server invite comes from),
the beta's places (0 for everyone), the amounts of agent use to buy, the names the beta and company orgs are made with,
and the operator and privacy contact (both set: `/privacy` shows and feedback is mailed there). The system seed fills
it with defaults (`stateui-mcp/scripts/system/settings.mjs`) and keeps it (`kept.json`), so an admin's changes stay
across new versions. The edge reads it through statenet's `Settings`: the seed's record until the seed owners are
installed, then the dataset's, read again after half a minute since another node may have saved. Admins edit it on
Admin, Settings (`/admin/settings`), which saves the whole record through the data tools. No secret goes there; keys,
passwords and budgets stay in the environment.

## Accepted as built
These were built as recommended and accepted as built (owner, 2026-12-01: "Accept all as built"); any can still
change. New choices made from now on go under a fresh "Proposed, not yet decided" section.

### Stage 4: sign-in and the link page
- **`navigate` leaves for a page of the origin.** A `navigate` whose target starts with `/` (a literal route such as
  `/auth/{id}`, or a state path holding a page path) leaves the app for that page: `{name}` steps are filled from the
  value and its other fields are the query, as a `GET` request effect sends them; `//`, a scheme, a backslash or a
  control character is refused. Only a host that passes a `leave` adapter allows it (stateui-mcp's host for a panel
  mounted with `leave: true`, which Magnetic's seeded pages are); anywhere else the transition fails with a reason.
  This is how a seeded page goes to a provider's sign-in, an org's sign-in or the page a request answered with.
- **A seeded page runs in place, unsynced, with the server's data.** The page mounts the seed's app in the page
  (`inPage`), with no instance: nothing a person does on sign-in is kept. The server writes its data (providers, test
  people, the error, the notice, `next`) once the app is ready, as a write the app's logic runs on (`logic: true` on the
  runtime's `write` message, honoured only in the page, where the host is the app's only writer). The rest is the app's
  own logic: rules show each part while its data is there (whether a node shows is its own state, so the data holds the
  value and a rule sets `hidden`), request effects post to `/signin/dev`, `/signin/link` and `/s/{token}/remix`. A
  rule sets an effect's whole holder (`$.data.signin.dev` to `{ request }`): the server's data carries no holder, and
  logic refuses a write below a missing parent. Since nothing is kept, a page loads again on its first tab.
- **The server answers a request effect with JSON.** A request that asks for JSON (`Accept: application/json`, not
  `text/html`) gets `200 { next }` with the session cookie where a form post gets a `303`, and `{ message }` with the
  status where it got a page. Forms keep working (the e2e fixtures and other pages post them); `readForm` takes a JSON
  object too.
- **`PageApps.ts` and `PageSpec.ts` stay** for the pages not moved yet (Your apps, editor and its views); both go when
  the last of them moves.
- **The theme is built twice for now.** The seed's `magnetic` theme is made by the build from
  `scripts/system/pages.mjs`; `magnetic/src/stateui/theme.ts` still makes the same tokens for the pages `PageApps`
  builds, in the same owner. The logo is copied to `scripts/system/logo.svg`. Both go to the seed alone when the last
  page moves.

### Stage 4: home, admin and editable seeded pages
- **A published edit is the whole page, kept in `magnetic_page`.** Edit copies the seed's page into a draft in the
  pages workspace; Publish stores the draft's page (`parts` `[]`), which the page serves from then on, and drops the
  translations of texts whose English changed. A seed update leaves a published edit as it is and the Pages list says
  the seed is newer; Reset puts the seed's page back. `?page=default` serves the seed's page.
- **`shownWhile` rules stay.** A link cannot negate or test for empty, so a rule derives `hidden` with `onLoad`; a
  node links `<-hidden` where the data already holds the hiding sense (a card's `own`, a share's `answered`).
- **The zoom boards wait for the editor shell.** Your apps' `/orgs`, `/orgs/me` and `/orgs/<id>` boards zoom with
  keys and fit their viewport from the page script; StateUI has no key bindings and logic cannot run a component's
  `fit` (stateui-mcp-kinks.md). They stay a `PageSpec` (APPS) with the editor's.
- **Texts the server composes stay in `text.ts`.** The usage and request lines of Your apps and admin's "$x of $y" are
  written into the page's data in the person's language; a locale part holds texts, not templates.

### Stage 2: seeds and the demo owner
- **The seed format.** `statenet/seed/<owner>/<key>/<name>.json`: one file per namespace, at its address relative to
  the owner (`component/tide-store` is `<owner>/component/tide-store`). Each file is the namespace's state as
  `JSON.stringify(state, null, 2)` with a closing newline, key order kept, LF line ends (`.gitattributes`). A path step
  is letters, digits, `_` and `-` (no `.`), and the key is one a part is kept at (`SEED_KEYS`). A seed holds no
  revisions, epochs or history; installed, each namespace is at revision 1.
- **A seed is relative to its owner**, so one seed installs into any owner as a copy: the seed owners 2 and 3, or a
  person's own space.
- **What a seed holds.** Only part namespaces: an export skips every other key (`system/`, the part index, derived by
  the node at its first read; `instance/`, what people did; anything else) and reports each it skipped, and leaves out
  emptied namespaces. A root `server` or `runtime` key is refused on export and on install. `@version` (set only by a
  release) keeps its version, hash and base but not its revision (see "The library seed").
- **Install is one batch, once.** `installSeed(seed, target)` takes one prefix write token over the seed's addresses,
  answers `present` when any of them was ever written (revision above 0, even when emptied since), and otherwise orders
  a root replace of each and gives the token back: the batch lands whole or not at all (`SeedNotInstalledError`). An
  order that throws discards the token with what it ordered (`HeldToken.discard` in state-sync). stateui-mcp's part
  store answers `present` before it reads the seed when the owner's index lists any part, so a seed costs nothing once
  installed. A seed owner is the exception (`update`, see "The library seed").
- **A seed is checked before it is installed.** stateui-mcp's `installSeed` refuses, as `SeedPartError`, a namespace
  that is not a part, a part whose id is not `starterId("<kind>/<name>")`, a body the part rules refuse, or records
  their models refuse. `installStarters` reports the refusal through the reporter as an error and returns: the owner
  opens without the seed, and the server starts.
- **Export reads a consistent snapshot.** `statenet seed export <owner> <dir> [--data-dir] [--allow-empty]` reads what a
  running statenet saved (file storage, read-only and without its lock): it waits up to 2 seconds while a batch journal
  (`batch.json`) is there, reads again when one appeared during the read, and refuses when the journal stays. Postgres
  is exported through the library in one `REPEATABLE READ` transaction (`PgEpochStorage.snapshot`). An owner that holds
  nothing is refused unless `--allow-empty`. The target is written to `<dir>.tmp` and renamed into place; a drive's
  root, the working folder, the data folder and any folder holding them are refused.
- **Which seeds a new owner gets.** The showcase seed (3) holds only the component showcase; the demo seed (2) holds
  Tide & Timber (`tide-store`, `tide-admin`), Northwind Ops and the Lumen desktop. A Magnetic person's own workspace
  and stateui-mcp's owner get both as one copy (`installStarters`), which keeps the earlier starters and adds Tide &
  Timber. An org's workspace gets none. Magnetic installs a person's starters under the database lock
  `starters:<workspaceId>`, so two servers opening one new workspace install once.
- **Owner numbers.** 1 to 99 are kept for seeds (`SEED_OWNERS`: system 1, demo 2, showcase 3, library 4, themes 5); an edge keeps
  its own owners from 100. Magnetic's `statenet_system_owner` holds demo 2 (`…0002`), showcase 3 (`…0003`), library 4
  (`…0004`), the theme org 5 (`…0005`) and its pages at 100 (`PAGES_WORKSPACE_ID`); the owner sequence starts at 1,000,000,000
  (`RESERVED_OWNERS`). Magnetic installs seeds 2, 3, 4 and 5 into their workspaces at start (when the starter is
  `showcase`), under one database lock, through `installStarters` as seed owners (`seedOwner`, see "The library
  seed"), so owner 3 gets the showcase's files.
- **Starter ids are stable.** Every seeded part has the id `starterId("<kind>/<name>")` (stateui-mcp
  `src/domain/starterId.ts`, a UUID in the version 5 layout), so a starter has the same id in every owner. Magnetic
  refuses a share link to one and refuses to move one to an org (409): kept at its id it would clash with the org's
  own copy, and a new id would break the links that name it. An app made in a workspace has a random version 4 id
  (`isMadeAppId`).
- **The showcase's files stay edge files.** `box.glb` and `landscape.png` (what `drawImage` draws, since it takes
  a file reference or a raster, not a URL) are added to the file store by `installStarters` only right after the seed
  installed, until media are state (statenet-media.md). A start cut short between the install and the files leaves
  them missing.
- **Tide & Timber's payment is a mock.** Its checkout calls `payment.charge` with the amount, currency and order number
  only (no email or name on the card). Every stateui-mcp server, Magnetic's included, registers the procedure
  (`DEMO_PROCEDURES`, `src/config/demoProcedures.ts`): it answers a made-up reference for any amount above zero and
  reads, keeps and logs nothing else. The machine's `paying` state goes back to `idle` with an error after 20 seconds
  without an answer. An unknown call is still queued to the agent with its payload (`logic.call`), as the
  `ui_events_read` contract says. Tide is built through the tools by `npm run demo:build -w @punyts/stateui-mcp`
  (`scripts/buildDemoSeed.mjs`, from `scripts/demo/tide/`), with starter ids and the showcase's fixed time.
- **Left out of the demo seed.** Orchard and Workshop are sections of example's single-document Northwind app and do
  not convert to parts.

### The library seed
Asked for on 2026-11-30 (through the lead agent): export the universal and common bundles as `statenet/seed/4`, keep
the parts' releases, which consumers depend on by range, and make the export repeatable from the repo.
- **A seed keeps a release, without its revision.** `@version` is `{ version, hash, base?, revision }`; `revision`
  names the namespace revision the release was cut from, a fact of the statenet it was made in. `seed export` strips
  only `revision` (`SEED_REVISION_KEY`); `readSeed`, `writeSeed` and `installSeed` refuse a seed that holds one, or a
  `@version` that is not an object. `installSeed` stamps each released part with the revision its namespace lands at
  (1 on a first install), so the installed body is the released body: `ui_version` plans an installed library part as
  unchanged at its version, and a range `^1.0.0` resolves to it. A seed with no releases (2, 3) installs as before.
- **The release is checked on install, by the edge.** statenet cannot hash a part (`partHash` is stateui-app's), so
  `installSeed` takes a `checkRelease` and refuses a seed that holds a release without one; a problem it returns
  throws `SeedReleaseError` before anything is installed. stateui-mcp passes `seedReleaseProblem`: a `@version` that
  `versionProblems` refuses at revision 1, or whose hash is not `partHash` of the part's content, is refused
  (`SeedPartError`, reported). This catches a hand edit only when the hash was not recomputed: anyone can write a
  matching hash, so trust in a seed's releases rests on the commit that changed it, not on the check.
- **The library lives in its seed owner only.** Seed 4 installs at owner 4: Magnetic's `LIBRARY_WORKSPACE_ID`
  (`…0004`, "Library" in `statenet_system_owner`), stateui-mcp's `LIBRARY_OWNER_ID` (the same id). A person's
  workspace and stateui-mcp's own owner get no copy; they are to read it. stateui-mcp installs it through
  `Services.installSeedOwner`, which runs a second local node of the seed owner over the same storage for the install
  (only without a remote statenet), called by `installSeedOwners` when the server starts with the starters.
- **The seed is built from the repo, against the committed seed.** `npm run library:build -w @punyts/stateui-mcp`
  (`scripts/buildLibrarySeed.mjs`) writes every bundle of `scripts/library/` through the tools into a fresh owner. A
  second owner gets the committed `seed/4` installed; each part whose content the bundles changed is written over it
  and published again (`ui_version`, so `planRelease` picks the patch, minor or major version from the released
  body), a new part is released at 1.0.0, and a part the bundles dropped is deleted. That owner is exported with
  `seedOf`, each part with its starter id and the showcase's fixed time (`BUILT_AT`, imported from
  `buildShowcase.mjs`), so the same sources write the same bytes. 311 parts: reference sets, models, lenses, sample
  datasets, logic modules, composed components and screen patterns.
- **A digest beside the seed.** `statenet/seed/4.digest.json` holds a hash of the build's sources
  (`buildLibrarySeed.mjs` and `scripts/library/`, LF line ends) and a hash of the seed's files. stateui-mcp's unit test
  compares both without building; `npm run library:check` builds the seed and compares every file as text
  (`seedFileText`) and the digest, and runs at the end-of-refactor verification. The digest does not cover the tools
  the build runs through (stateui-app, stateui-mcp): a change there that alters a part shows only in
  `library:check`.
- **Left out.** The preview apps and the `library.preview.theme` theme are not written. The bundles' manifest
  (`fits`, `sources`, which parts a bundle holds) has no home in a seed, whose keys are part keys only; it stays in
  the definitions in `scripts/library/`, and the build does not write it anywhere. Reading the library from another
  owner (by address and range) is not wired yet.

### Stage 3
- **`appFrame` beside `embeddedApp`.** `appFrame` asks the page's app host by statenet address (`AppAsk.by:
  "address"`); `embeddedApp` keeps asking by name, because Magnetic and stateui-mcp use it today. Accepted: fold
  `embeddedApp` into `appFrame` in stage 4, when Magnetic's pages stop naming apps.
- **Read-only state as a runtime copy.** `appFrame` copies the branches `reads` names (`data`, `route`, `app`,
  `screens`, `theme`) of the framed app into its exposed runtime property `state`, under `$.runtime`, protected and
  never synced. A copy, not a store link: the framed app has its own store, and a link across stores would let a write
  reach it. A host that runs the framed app in a frame gives no state (`EmbeddedApp.state` absent). Reads follow the
  framed app's links, so `app` and `screens` reads copy its exposed runtime values (a list's `current`) as well as its
  node state; the default reads stay `data` and `route`.
- **The frame is a boundary.** Navigation (`sui-navigate`) and app requests (`ui-app-open`) raised inside a framed or
  embedded app stop at the component's holder, so they never move the page's route or kept views or reach the page's
  app host. Reports name the frame's node path, never the address (an instance's address names a person); a grant
  must have the grant token's form and length.
- **Messages are app events.** The `message` command raises `message.<name>` in the framed app, with a JSON-only
  payload; its root node's `on` entries take it, as with `notify.<name>`. The runtime's `event` message takes the same
  names. Grants go through `EmbeddedApp.grant`, which the host implements (`OpenedApp.grant`).
- **The kept view is the route, in the instance.** `$.route` is already per-person instance state, and node state (a
  viewport's pan and zoom) is saved in the instance already. A screen opts in with `keep: true`; `$.route.kept` holds
  its last params, and a `navigate` naming none (no params, `null` or `{}`) returns to them. `{}` means "return": a
  navigate that wants the defaults names one of them. A view kept per edited app (the screens board of each
  app) is a param of the screen (`app`), so the board returns to the last app; a view per key beyond that is persona
  data and logic. Navigation between apps stays with a `link` href.
- **Request effects run in the browser only.** A request effect calls the browser edge as the person (the page's
  cookies), so `runs: "server"` is refused, and the logic of a Full-mode app on the server never calls a route. The
  route is a path of the page's origin only, and a filled `{name}` step of `.` or `..` is refused; the adapter is
  passed in by the page (`fetchRequests`: no redirects, the answer capped in bytes). An app mounted inside another
  (`embedded`) gets no adapter unless its host passes one, so it never calls as the viewer. A request effect names no
  `$.server` path, with or without `runs`. A runtime in a
  frame has a different origin and gets no adapter: accepted, a `request`/`answer` message pair so its host makes the
  call. Equal requests share a token, so a request that must repeat carries a changing field (a counter or a time).
- **The 3D play and edit code behind the lazy load.** The components bundle grew from 323,941 to 342,419 bytes gzipped;
  `appFrame` adds about 2.65 KB, and most of the rest is the 3D play and edit code (`shared/play`, `shared/model`,
  `scene3d/repeat`) in the eager bundle. Accepted: move `shared/play` and `shared/model` behind the `scene3d` lazy
  load (stateui-3d's runtime chunk); not moved in this stage.
- **stateui-mcp** needs `keep`, request effects and `appFrame` in its guide topics and logic tool; not done here (that
  library is out of this stage's scope for now).

### Stage 1: part writes through the owner's authority
- **A part write is a root replace.** Every create, write and delete of a part replaces its namespace's root (`$`)
  through the owner node, and the part's revision is the namespace revision. A data write is one root replace of the
  dataset (definition and `$.data.records`). A rename takes a write token over the owner's prefix (`<owner>/`) and
  lands the new namespace, the emptied old one, every rewritten part and the index as one batch; the renamed part
  starts again at revision 1 (a new namespace). A release records the namespace revision it was cut from; when the
  history no longer holds that revision (after a rename, or pruned), the next release is major.
- **Saved before it returns.** A part write waits for the authority's save (`flush`) before it returns, so the `part`
  read model and the embeddings queue see it at once. Writes cost one save round trip each.
- **The index is keyed by id.** `<owner>/system/parts` keeps one entry per part id (kind, name, revision); a name
  lookup reads the index, then the part's namespace.
- **The read model in the save.** The `part` table and the change notices (`stateui_part_<schema>`) are kept by stateui-pg's
  `workspaceSaves` hook in the aggregate's save transaction, not by the writer. A server can hear a notice of its own
  write (the in-process aggregate is quiet; a standalone aggregate announces as its node id). The hosted aggregate
  role now has `INSERT`, `UPDATE` and `DELETE` on `part`.
- **Magnetic always runs an owner node.** Without a mesh it runs a local node of its own (`local-<8 hex>`) with its
  ownership in the database (`PgOwnershipStore`), saving through the in-process aggregate; on stop it frees its leases
  at once. Several such servers on one database ask each other through it (`pg_notify` on `statenet_claim_<schema>`, naming
  the asking node): the holder saves the namespace, lets it go and writes the lease in the asker's name for 2 seconds
  under the epoch it held, so only the asker takes it meanwhile; a node may take a record already in its name. A claim
  waits a lease plus 5 seconds (15 seconds), asking again every 250 ms, and the listener connects again when its
  connection is lost (`statenet-pg/src/state/LocalClaims.ts`). A part still held after the wait is the tools'
  `unavailable`. A namespace a device holds a token of is not let go. Part changes are announced and heard between
  such servers as between mesh servers (`announceAs`, `listenToPartChanges`). With a mesh, a part another server
  owns is refused as busy until writes are forwarded.
- **The write-token socket is on the main origin.** `/statenet/tokens` on Magnetic's own HTTP server, through
  stateui-mcp's `upgrades` hook, which runs before the HTTP server's own origin check; `--token-port` and
  `MAGNETIC_TOKEN_PORT` are gone.
- **Instances are `<person>/instance/<appId>`,** so grant patterns that named `$.apps.<app>` name `$.instance.<app>`.
  Instances stay outside the parts' node in stateui-mcp's file mode (stored directly, as before).
- **Stored media and preview errors stay in edge stores** (statenet-pg's `stream` and `stream_chunk`, and Magnetic's
  `preview_error` table in its baseline migration, with the workspace row-level security, read by `magnetic/src/storage/workspace/`;
  stateui-mcp's data folder in stdio mode). They are not state (docs/design/statenet-media.md).
- **Moving an app to an org resumes.** Everything is checked first; a pending move is written (`app_move`); the parts
  are copied as one batch under one write token over `<org>/`; one transaction copies the app's streams and moves chats, links and audit
  and marks the move done; the aggregate moves each instance's namespace after it; the personal app is deleted last.
  A move cut short is finished from its row when tried again.
- **Writes fail loudly.** A part write whose save did not land, or a part another server holds past the wait, throws
  `PartsUnavailableError`, answered as `unavailable`. A rename and `createAll` check each namespace's revision once
  the token is held and give it back empty on a difference; a rename lands the target first and keeps `@version`. Only
  a release sets `@version`. The index refuses every change but its node's derives, is rebuilt from the stored
  namespaces at a node's first read, and no token covers `<owner>/system/`; no write changes a part's `@part`.
- **A file data folder has one process.** stateui-mcp's `<dataDir>/state/` takes a lock (`statenet.lock`), and a batch
  over several namespaces is journaled (`batch.json`) and finished at the next start.
- **DeletePart's usage check is not in the authority's order.** It reads the usage index, then deletes with the
  revision it read; a part that starts using the deleted one between the two (another server's write) is not seen.
  Moving the check into the order needs a usage check the owner node runs on every write; left as it is.
- **An import makes parts again.** `importPeople` creates each part through the owner's parts, so revisions start at
  1; the starters are installed from seeds (stage 2).
- **A dataset's records are checked against a model read first.** The dataset authority's change handler is
  synchronous, so it checks only against a model already read. The part store reads every model a data write names
  before it orders the write (`ModelReads.prepare`); a model written in the same step (a `createAll`, a rename's
  rewrites) is taken from that step's body. A step's records are checked before it is ordered, so a bad record is
  answered `invalid`, not as a fenced token's `unavailable`. A write the handler still meets with an unread model (a
  client's change through sync, a dataset whose authority started before its model was read) is refused with "the
  dataset's model is being read; try again" while the model is read. Any model change empties the cache of models read,
  since a rename names only the new model.
- **The Statenet view is the tree drawn over the namespaces.** The tree keeps its view ids (`$.components.<name>`,
  `$.data.<name>`, …), so the editors that open from it are unchanged, and is drawn over the owner's namespaces as they
  are: `$` is labelled with the owner, each branch with the key its parts are stored at (`<owner>/component`, …), and
  each part carries its address, `@part`, namespace revision, the node that orders it (with the epoch, from
  `namespace_owner` while its lease runs) and whether a held write token covers it. Patterns hang under
  `$.components`: one name is one component. `<owner>/system/parts` is a node of its own with the count of parts it
  lists. The person's instances carry `<person>/instance/<appId>`; the instance of the app being edited marks the nodes
  of its tree that it sets values of and lists its other top-level keys (`$.route`, `$.data`). The write tokens held
  over the owner's namespaces hang from `tokens` (scope, who holds them, until when, fenced, device away), linked to the
  namespaces they cover. The instance's values are read from storage, so a change not yet saved shows at the next
  load. Only the person's own instances are shown.

## Accepted as built: stage 5
Built as recommended for stage 5, accepted as built (owner, 2026-12-02: "Accept all as built"), except the last two,
which the owner decided (Decisions).
- **Stage 5 in three parts**: 5a the edge's protocols and stores, 5b the node services, 5c the routes, agent service
  and entry point; Magnetic stays the composition host until 5c.
- **The stores moved whole into `@punyts/statenet-pg/edge`**, as classes over the database, not behind interfaces in
  statenet yet; 5c adds the interfaces the routes need.
- **The identity types** (`User`, `Identity`, `Profile`, `EMAIL_PROVIDER`) are statenet's, so sign-in needs no store.
- **statenet's new dependencies**: openid-client, jose, @xmldom/xmldom, xml-crypto and @aws-sdk/client-sesv2, under
  the Node-only `./edge` subpath.
- **`@punyts/statenet/edge/testing`** for the stand-in OIDC and SAML providers.
- **The claim channel renamed** `statenet_claim` (report category `statenet.claims`).
- **The schema split**: `STATENET_EDGE_MIGRATIONS` (owner `statenet-edge`) holds the edge's tables, the owner numbers
  and the audit log; Magnetic's baseline keeps its own tables.
- **The development database in the workspace**: `docker/db.compose.yml`, scripts `npm run db` and `npm run db:reset`.
- **5b**: statenet depends on stateui-app for the logic engine.
- **Two subpaths for 5b**: `@punyts/statenet/node` (the server's node, the aggregate, the authority, owner numbers,
  `StateWriter`, write tokens; no StateUI but one type) and `@punyts/statenet/stateui` (the per-workspace StateUI
  services, `createWorkspaceServices`, and what they are built from). The main entry stays browser-safe.
- **Store interfaces in `statenet/node`, implemented in statenet-pg**: `NodeDirectory`, `AuthorityKeys`,
  `OwnerStore`, `NamespaceWorkspaces` and the `PartChangeFeed` function type; statenet-pg's `PgDirectory`,
  `PgAuthorityKeys`, `PgOwnerStore`, `PgNamespaceWorkspaces` and `aggregateStorage`. What stateui-pg adds
  (the part read model and embeddings at each save, the part-change channel) is passed in by the composer
  (`workspaceSaves` as `aggregateStorage`'s `onSave`, `listenToPartChanges` as the feed).
- **The component library injected**: `createWorkspaceServices` takes the `ComponentLibrary`, the icon catalog, the
  core icon names and the component functions, so statenet does not depend on stateui-components; stateui-mcp's
  `createServices` passes them, and `AppAuthorities` hands the logic's library to the instances.
- **What split from stateui-mcp**: the per-workspace half of `createServices` became `createWorkspaceServices`
  (parts, the part index, instances and their views, the hub, datasets, stream edge, library releases, storage);
  stateui-mcp's `Services` extends it with the use cases, live views, the browser and the catalog. `RunPartApp` and
  `RunCommand` moved too, because the instance views run them. `LOCAL_OWNER_ID` and `LIBRARY_OWNER_ID` are
  statenet's now.
- **`statenet_namespace` in the edge migrations** (`STATENET_EDGE_MIGRATIONS`), beside the owner numbers it is read
  with; Magnetic's baseline no longer has it.
- **The report category `statenet.namespaces`** (was `magnetic.statenet`) for the loads, saves, removals and moves
  through the aggregate.
- **stateui-pg depends on statenet, not stateui-mcp**: everything it used moved to `@punyts/statenet/stateui`.
- **The build order**: stateui, stateui-3d, stateui-app and stateui-components now build before statenet and
  statenet-pg (root `workspaces`, `mcp:build`, `edge:build`, the Dockerfile and the CI).
- **5c as built**: the entry point is `magnetic serve`, not statenet-pg (the composer needs StateUI's tables); the
  StateUI tools without a browser, the guide and the instructions moved into `@punyts/statenet/stateui` and the
  agent service runs them in process, its browser passed in as `AgentBrowsers`; Docker runs one process; e2e and CI
  are the workspace repo's; the server's environment prefix is `EDGE_`; the cookies `statenet_session` and
  `statenet_signin`; the report categories `statenet.edge.*`, `statenet-pg.*`, `magnetic.lock`.
- **The agent edge over MCP HTTP** (designed for 5c, not built): stateui-mcp serving its tools over HTTP on loopback,
  the agent service its MCP client, and Docker running two processes. Not built because the agent's preview
  (`BrowserPreview`) works over the workspace's in-process hub (`PreviewHub`); it needs the preview to reach the hub
  over the network (a view URL and the sync socket) first.

## As built

### Stage 2: seeds and the demo owner (2026-11-29, checked 2026-11-30)
- state-sync: `HeldToken.discard`. Tests: `src/Holding.test.ts`.
- statenet: `src/seed.ts` (format, `SEED_KEYS`, `readSeed`, `writeSeed`, `seedOf`, `exportSeed`, `fileSeedSource` with
  its batch-journal snapshot, `installSeed`, `seedNamespaceProblem`, `SEED_OWNERS`), `src/seedCli.ts` and `src/cli.ts`
  (`statenet seed export`, dispatched before the server's options), `seed/2/` (demo, 37 namespaces); the showcase's
  seed is stateui-components' `seed/` (docs/design/library-seeds.md). Tests: `src/seed.test.ts` (the built CLI spawned, refused folders, empty export, key filtering,
  `@version`, the batch wait, a discarded token).
- statenet-pg: `PgEpochStorage.addresses(prefix)` and `snapshot`; `TransactionOptions.isolation`. Tests:
  `src/state/seed.test.ts`.
- stateui-mcp: `src/config/seeds.ts` (`installStarters`, replacing `installShowcase`), `src/config/partsSeed.ts`,
  `src/domain/starterId.ts`, `src/config/demoProcedures.ts`, `StatenetPartRepository.installSeed`;
  `scripts/buildShowcase.mjs` writes `stateui-components/seed`; `scripts/buildDemoSeed.mjs` and `scripts/demo/tide/` write
  Tide & Timber into `statenet/seed/2`; `showcase/starters` removed. Tests: `test/showcase.test.ts` (seeds up to
  date, `landscape.png`, starter ids, refused seeds reported, no read once installed, files only on install, the mock
  payment); `test/browser.integration.test.ts` (paintField into raster state, run with the browser suites).
- stateui-components: `test/seeds.test.ts` places every catalog component in the demo or showcase seed (example's check).
- magnetic: seed owners and pages at 100 in `migrations/0001_baseline.sql`, `DEMO_WORKSPACE_ID`,
  `SHOWCASE_WORKSPACE_ID` and `isMadeAppId` in `src/inspector/constants.ts`, seed install at start and
  `installStarters` under `starters:<workspaceId>` in `startMagnetic.ts`, the starter refusal in
  `orgs/AppAccess.ts`. Tests: `startMagnetic.test.ts` (a new workspace lists the demo apps; the seed owners hold
  their namespaces), `storage/ownerNumbers.test.ts` (the reserved and fixed numbers), `orgs/orgs.test.ts` (a starter
  is not moved).
- The workspace's `.dockerignore` keeps `.env`, `docker/magnetic.env` and `library-data` out of the image.
- `shop/` is deleted from this repo; example left the workspace (`../punyts-archive/example`).

### The library seed (2026-11-30)
- statenet: `SEED_OWNERS.library`, `SEED_REVISION_KEY`, the revision stripped on export, refused on read and stamped
  on install, `checkRelease` and `SeedReleaseError`, `update` and the `updated` result in `src/seed.ts`; `seed/4/`
  (311 namespaces) and `seed/4.digest.json`. Tests: `src/seed.test.ts` ("should install a released part with the
  revision its namespace lands at in its release stamp", "should refuse a seed with a release unless a checkRelease
  passes it", "should update a seed owner's changed namespaces in one batch", export and refusal). The seed hash:
  `SEED_HASH_PATH` and `seedHashOf` in `src/seed.ts`, `PartNamespaces.seedHashAddress`; test "should leave a seed owner
  whose seed is unchanged alone, keeping an edit made in it, until its seed changes".
- stateui-mcp: `scripts/buildLibrarySeed.mjs` (`library:build`, `library:check`), `scripts/library/` (`author.mjs`,
  `lib.mjs`, `universal.mjs`, `common.mjs`, `digest.mjs`), `installSeedOwners`, `LIBRARY_OWNER_ID`, `SEED_OWNER_IDS`
  and `seedOwner` in `src/config/seeds.ts`, `SeedInstallOptions` in `src/domain/starterId.ts`,
  `Services.installSeedOwner` in `createServices.ts`, the `ownership` option of `createStatenetParts`,
  `seedReleaseProblem` and `update` in `StatenetPartRepository.installSeed`, the part index rebuilt as one change in
  `PartNamespaces`. Tests: `test/library.test.ts` (the digest against the sources and the files, starter ids and
  hashes, no hash changed without a version against the last commit, the install at owner 4, unchanged after install,
  an unchanged seed left alone, a changed seed replaced at the next revision, a mismatched hash refused).
- magnetic: `LIBRARY_WORKSPACE_ID`, owner 4 in `migrations/0001_baseline.sql`, seeds 2, 3 and 4 installed as seed
  owners at start in `startMagnetic.ts`. Tests: `startMagnetic.test.ts` (owner 4 holds the library at revision 1, no
  copies in the person's workspace or the other seed owners), `storage/ownerNumbers.test.ts`.

### Stage 4, first pages: sign-in and the link page (2026-11-30)
- stateui-app: `src/core/route/page.ts` (`isPageTarget`, `pageHref`, `pagePathProblem`, `MAX_PAGE_PATH`,
  `LeaveAdapter`); `navigate` to a page in `checkNavigate`, the logic's `navigate` command (`LogicHost.leave`) and
  `mountApp`'s on commands; `pageLeave`; `leave` on `MountOptions`, `BrowserLogicOptions` and `RuntimeOptions`;
  `WriteMessage.logic`, honoured for an app in the page. Tests: `src/core/route/navigate.test.ts` ("navigate to a page
  of the origin"), `src/runtime/validate.test.ts`.
- stateui-mcp: `PanelApp.leave` and `Panel.write(writes, { logic })` in `src/browser/host.ts`; the `requests` guide
  topic names leaving for a page; `scripts/buildSystemSeed.mjs` (`system:build`, `--shots <dir>` for a screenshot of
  each page at full page, 375 px and dark) and `scripts/system/` (`pages.mjs`, `signin.mjs`, `link.mjs`, `texts.mjs`,
  `logo.svg`). Tests: `test/systemSeed.test.ts` (the seed against its sources, starter ids, every text translated).
- statenet: `seed/1/` (the `magnetic` theme, the `magnetic-signin` and `magnetic-link` apps and their models).
- magnetic: the system seed installed at every start (`SYSTEM_SEED` in `startMagnetic.ts`), `src/pages/SeedPages.ts`,
  `src/http/appPage.ts` as the seeded page's host (the hearing, actions, own-state writes and fallback gone),
  `wantsJson`, JSON answers from `redirect`, `/signin/link` and the remix route, `readForm` over JSON; `SIGN_IN`,
  `LINK`, their hearings and texts removed from `PageApps.ts` and `text.ts`. Tests: `src/server/sitePages.test.ts`
  (the pages listed without the seeded ones, sign-in served from the seed with its languages and data, a request
  effect answered with the next page and the session, a used link refused with a message), `src/pages/ownState.test.ts`;
  `e2e/pages.spec.ts` lost the admin's sign-in edit.
- Remaining in this stage: Your apps and home, admin, the editor shell and views, the screens board, the inspector.

### Stage 4, home, admin and editable seeded pages (2026-12-01)
- stateui-mcp: `scripts/system/home.mjs` and `admin.mjs` (English only, `languages: []`) in `SYSTEM_PAGES`; the
  `shownWhile` rule in `pages.mjs`. Tests: `test/systemSeed.test.ts` (every text translated but admin's; sign-in and
  the link page use only `core`'s components).
- magnetic: `src/home/HomeApp.ts` and `src/admin/AdminApp.ts` (each page's data, by state path);
  `src/server/adminRoutes.ts` serves the four admin tabs from the seed, answers request effects with `{ next }` or
  `{ message }`, and lists the seeded pages beside the spec pages; `src/http/adminPage.ts` removed.
  `src/pages/SeedPages.ts` serves each seeded page, or an admin's published edit of it, `?page=default` the seed's,
  and makes drafts, publishes and resets. Tests: `src/server/sitePages.test.ts` (an admin edits sign-in in a draft, publishes it, sees the seed at
  `?page=default`, resets it; a page never opened is refused with a reason), `src/server/admin.test.ts`,
  `src/server/beta.test.ts`, `src/server/reporting.test.ts`.
- Remaining in this stage: the Your apps boards (`/orgs`), the editor shell and views, the screens board, the
  inspector. `PageApps.ts` and `PageSpec.ts` stay for them.

### Stage 4, the apps boards and the editor's pages (2026-12-01)
- stateui-app: the `underscore` key (`src/core/keys/keys.ts`); `node-command` may run at start
  (`DERIVE_COMMANDS` in `src/core/logic/engine.ts`). Tests: `keys.test.ts`, `nodeCommand.test.ts` ("should run a
  node command of an onLoad rule at start").
- stateui-components: the viewport's `center` command; a board is a size container only where its parent does not
  size to its content, and a bare board's columns keep the column token's width. Tests:
  `test/composites/viewport.browser.test.ts` (not run in this step).
- stateui-mcp: `scripts/system/apps.mjs` (`magnetic-apps`: a level bar over a viewport holding a bare board; card
  presses, `mod+plus` and `mod+underscore` navigate; onLoad browser rules set the board's height and centre the
  selected card or fit them all) and `scripts/system/editor/` (the editor, screens, statenet, theme, logic, locale and
  side pages, moved from Magnetic's `PageSpec`s with their `own:` state, `@id`s and texts); `buildSystemSeed.mjs`
  writes a text with no key as it is and a page's own `locales`. Part writes name the acting agent
  (`createServices({ agent })`). Tests: `test/systemSeed.test.ts`, `src/config/statenetParts.test.ts`.
- statenet: `seed/1/` with `magnetic-apps` and the seven editor pages, their models and locales.
- magnetic: `src/apps/AppsBoard.ts` (the board's data); `/orgs…` served by `appPage` from the seed;
  `src/pages/SeedPages.ts` now also serves the editor and its views, keeps a publish's parts, refuses an edit that
  lacks its page's contract, and is the `PageSource` each person's editor is copied from (`PersonPages.ts`);
  `src/pages/contracts.ts` and `ownMaps.ts` hold what the scripts need of each page. Removed: `PageApps.ts`,
  `PageSpec.ts`, `SitePages.ts`, `apps/AppsPage.ts`, `http/apps.ts` (`/assets/apps.js`, `apps.css`),
  `stateui/localize.ts`, `stateui/theme.ts` and the page definitions in `*Page.ts` and `EditorApp.ts` (each keeps
  its contract, hearing table and lists). The page scripts `shell.ts`, `views.ts`, `screens.ts` and `inspect.ts`
  stay for the gaps in [stateui-page-gaps.md](stateui-page-gaps.md). Tests: `src/server/sitePages.test.ts` (each
  editor page served from the seed with its contract, a person's editor copied from the seed and first on their
  board, the Orgs board), `src/pages/own.test.ts`, `src/server/agent.test.ts` (the agent as actor).
- Stage 4 is built: every Magnetic page is an app of the system seed.

### Stage 5a, the edge's protocols and stores (2026-12-02)
- statenet: `src/edge/` (`accounts/identity.ts`, `auth/OidcSignIn.ts`, `auth/samlMetadata.ts`, `auth/secrets.ts`,
  `billing/Stripe.ts`, `connections/guard.ts`, `http/cookies.ts`, `http/localTls.ts`, `http/reporting.ts`,
  `mail/Mailer.ts`, `scim/filter.ts`, `scim/patch.ts`, `scim/schemas.ts`, `index.ts`), `src/edge/testing/`
  (`mockOidcProvider.ts`, `mockSamlProvider.ts`); `package.json` exports `./edge` and `./edge/testing`.
- statenet-pg: `src/edge/` (accounts, admin, agent, auth/SamlSignIn, beta, billing/Credits, connections, feedback,
  grants/OwnerKeys, orgs, permissions, prefs, sharing, storage, `testing.ts` with `edgeTestDatabase`, `index.ts`),
  `edge-migrations/0001_edge.sql`, `STATENET_EDGE_MIGRATIONS` in `src/migrations.ts`, `src/state/LocalClaims.ts`.
- magnetic: the moved files deleted, imports from the packages, `migrations/0001_baseline.sql` down to its own tables,
  `ALL_MIGRATIONS` with the edge set; `docker-compose.yml` gone.
- workspace: `docker/db.compose.yml`, scripts `db` and `db:reset`.
- Tests: statenet `src/edge/auth/samlMetadata.test.ts`, `src/edge/scim/filter.test.ts`, `src/edge/scim/patch.test.ts`,
  `src/edge/http/localTls.test.ts`; statenet-pg `src/edge/accounts/*.test.ts`, `src/edge/agent/Budgets.test.ts`,
  `src/edge/permissions/Permissions.test.ts`, `src/edge/sharing/Grants.test.ts`,
  `src/state/LocalClaims.test.ts`; Magnetic's whole suite against the split schema.
- The moved code carried Magnetic's names (cookies, the sign-in mail's subject, the outside calls' `User-Agent`,
  `MAGNETIC_SECRET_KEY`) until 5c made them neutral. The hosted database needs a reset before the next deploy.

### Stage 5b, the node services (2026-12-02)
- statenet: `src/node/` (`stores.ts` with the store interfaces, `StatenetAuthority.ts`, `StatenetNode.ts` with
  `startStatenetNode` and `namespaceHost`, `aggregate.ts` with `startStatenetAggregate`, `StateWriter.ts`,
  `OwnerNumbers.ts`, `WriteTokenHost.ts`, `index.ts`); `src/stateui/` (the 72 modules moved from stateui-mcp under
  their old layout, `config/workspaceServices.ts` with `createWorkspaceServices`, `config/workspaceNode.ts`,
  `index.ts`); `package.json` exports `./node` and `./stateui` and depends on stateui-app.
- statenet-pg: `src/state/nodeStores.ts` (`PgAuthorityKeys`, `PgOwnerStore`, `PgNamespaceWorkspaces`,
  `aggregateStorage`); `PgDirectory` implements `NodeDirectory` (`view`, `release`); `STATENET_AUTHORITY`; the
  `statenet_namespace` table in `edge-migrations/0001_edge.sql`.
- stateui-mcp: `createServices` over `createWorkspaceServices`; the moved modules and their tests deleted; scripts and
  tests import the moved names from `@punyts/statenet/stateui`.
- stateui-pg: imports from `@punyts/statenet/stateui`; depends on statenet instead of stateui-mcp.
- magnetic: `src/statenet/` down to `StatenetPage.ts`; `startMagnetic` and the CLI compose the node, the aggregate
  and the write tokens from `@punyts/statenet/node` with statenet-pg's stores.
- workspace: the build order in `package.json` and `docker/Dockerfile`.
- Tests: statenet `src/stateui/**/*.test.ts` (22 files moved from stateui-mcp); statenet-pg
  `src/state/nodeStores.test.ts` (the authority key made once under concurrent asks, moved from Magnetic; the
  directory's view and release; namespace workspaces; owner numbers); Magnetic's `statenet.test.ts`,
  `orgs.test.ts`, `workspaceStorage.test.ts` and `reporting.test.ts` over the new pieces.
- 5c took what 5b left: the routes, the agent service and the entry point; `copyAppParts`, the seeds and
  `installStarters`; the component library for `createWorkspaceServices`; the `stateui-mcp.*` categories.

### Stage 5c, the routes, the agent service and the entry point (2026-12-02)
- statenet: `src/edge/server/` (`startEdge.ts`, `backend.ts` with `EdgeBackend` and `AgentBrowsers`, the route
  files), `src/edge/stores/` (the store interfaces), `src/edge/agent/` (the agent service: model, sessions, turns,
  routes, web tools), `src/edge/http/` (pages, shell, texts, the token socket's pieces), `src/edge/pages/`
  (`SeedPages`, `PersonPages`, contracts), the editor, inspector, locale, logic, screens, side, theme, apps, admin,
  home, orgs (`AppAccess`, `Instances`, `Lifecycle`), requests, sharing, grants, workspaces and `statenet` pages,
  `src/edge/testing/` (`MockAgentModel`, `homeOf`); `src/stateui/` gains the use cases and tools without a browser
  (`createWorkspaceTools`, `createAgentTools`, `createBrowserTools`, the guide and instructions), the HTTP server, the
  seeds, `installStarters`, `copyAppParts` and `testing/library.ts`; `scripts/build-host.mjs` builds the host page's
  script; the categories `statenet.edge.*`, `statenet.preview`, `.index`, `.releases`, `.storage`.
- statenet-pg: `src/edge/` implements the store interfaces and takes Magnetic's queries and tables (`AppMoves`,
  `EdgeDirectory`, `Lifecycle`, `PublishedPages`, `StateHeads`, `Orgs`, `Permissions`, ...); the categories
  `statenet-pg.budget` and `statenet-pg.storage`.
- stateui-mcp: keeps its MCP server, the preview browser (`BrowserPreview`, `SharedChromium`), the node client, its
  servers and CLI; `createServices` takes the component library from `componentLibrary.ts`; the scripts import the
  seeds from `@punyts/statenet/stateui`.
- magnetic: `src/` (`backend.ts` with `pgEdgeBackend`, `chromiumAgentBrowsers`, `componentLibrary`,
  `startPgEdge`; `edgeStores.ts`, the workspace tables' stores; `cli.ts`, `options.ts`; `storage/`, `testing/`);
  exports `.` and `./testing`; the bin `magnetic`; `test:browser` with `vitest.browser.config.ts`; the category
  `magnetic.lock`. stateui-pg: `src/search/` (`Search`, `similar`).
- magnetic: everything under `src/`, the e2e suite, its Playwright, Vitest and TypeScript configs, `beta.dev.env` and
  its CI deleted; the package kept README, CHANGELOG, CLAUDE.md, LICENSE and `brand/` (the server came back
  to it afterwards: docs/design/statenet-server.md).
- workspace: `e2e/` (the suite, `fixtures.ts`, `server.mjs`, `shards.mjs`, `playwright.config.ts`, its own
  `tsconfig.json` and `package.json`); `.github/workflows/ci.yml`; `docker/Dockerfile` (entry
  `stateui-pg/dist/serve/cli.js`, magnetic not built), the compose files, `magnetic.local.env`, `beta.dev.env`,
  `check.mjs` and `session.mjs`; `infra/aws/host-deploy.sh` and `deploy.mjs`; root scripts `edge`, `edge:migrate`,
  `edge:build`, `edge:dev`, `edge:live`, `edge:beta`, `edge:beta-full`, `e2e`, `e2e:typecheck` (the `magnetic:*`
  scripts gone); `.claude/launch.json`.
- Environment names changed (the owner sets the hosted values): every server option `MAGNETIC_<X>` is `EDGE_<X>`
  (`EDGE_DATABASE_URL`, `EDGE_SECRET_KEY`, `EDGE_PUBLIC_ORIGIN`, `EDGE_MAIL_FROM`, `EDGE_EMBEDDING`, and the rest:
  `stateui-pg --help` lists them); `EDGE_MAIL_SERVICE` is new (the service's name in the emails, needed with
  `EDGE_MAIL_FROM`; `host-deploy.sh` sets `Magnetic`). The compose and deploy names (`MAGNETIC_IMAGE`,
  `MAGNETIC_ENV_FILE`, `MAGNETIC_HOST_NAME`, `MAGNETIC_RUNTIME_HOST_NAME`, the compose file's
  `MAGNETIC_*_DATABASE_URL`, `MAGNETIC_HTTP_PORT`, `MAGNETIC_HTTPS_PORT`, `MAGNETIC_PUBLIC_PORT_SUFFIX`) are
  unchanged; the e2e suite's `MAGNETIC_E2E_*` are `E2E_*`. SSM parameters and Secrets Manager names did not change:
  `host-deploy.sh` reads them and writes the new names into the env file. The cookies changed, so everyone signs in
  again after the deploy.
- Tests: statenet `src/edge/**/*.test.ts` (the agent, pages, http helpers, inspector, locale, workspaces, the mock
  model; moved from Magnetic), `src/stateui/**` (moved from stateui-mcp: `copyAppParts`, the use cases, the guide,
  `dragTarget`); magnetic `src/**/*.test.ts` (Magnetic's route tests over HTTP, the CLI's options with the
  mail service, `storage/workspace/reporting.test.ts` with the new categories, `server/search.test.ts`), and
  `src/server/*.browser.test.ts` under `test:browser`; the workspace's `npm run e2e:typecheck`.
- Left: the agent edge over MCP HTTP (Proposed, above); `editor.browser.test.ts` failed before the move and still
  does. The settings became data afterwards (below).

### Settings as data, the kept dataset and Your apps' tab (2026-12-02)
- statenet: `src/seed.ts` (`kept.json`, `SEED_KEPT_FILE`, `SeedNamespace.kept`, `ExportSeedOptions.kept`; `installSeed`
  under `update` leaves a kept dataset that holds records); `src/edge/settings/Settings.ts` (`Settings`,
  `SettingsRecord`, `SiteSettings`, `seedSettings`, `settingsProblems`, `SettingsError`); `startEdge.ts` attaches
  it after the seed owners are installed and exposes it (`RunningEdge.settings`); the options `privacy`,
  `payments.topUps` and `agent.budgets.allowanceUsers` and the constants `MAGNETIC_NAME`, `BETA_ORG_NAME` and
  `DEFAULT_TOP_UPS` are gone; `ServerOrg` names its `kind` and `ensureServerOrgs` takes the names; an invite the
  server sent has no `invitedBy` and pages show the setting's name; the texts' `{brand}` (`signin.title`,
  `home.pageTitle`, `feedback.note`, `editor.fallback`) is filled by `textBlock` and the titles; `privacyPage` and
  the shell's title take the name; `adminRoutes.ts` and `AdminApp.ts` serve the Settings tab and `POST
  /admin/settings`. Your apps' tab: `HomeApp.ts` (`keptTab`, `keepTab`, `isTabKey`), `POST /home/tab`
  (kept under the seed's Your apps id, `HOME_APP_ID`).
- statenet-pg: `Orgs` answers `invitedBy` only for a person; `Beta` reads its places each time.
- stateui-mcp: `scripts/system/settings.mjs`, `buildSystemSeed.mjs` (the model, the dataset, kept), `admin.mjs` (the
  Settings tab), `home.mjs` (`tabNow`, `tabKept`, the rule `tab` and the request effect to `/home/tab`).
- stateui-pg: the options `EDGE_OPERATOR`, `EDGE_CONTACT_EMAIL`, `EDGE_TOP_UPS`/`--top-ups` and
  `EDGE_ALLOWANCE_USERS`/`--allowance-users` removed; the seeded beta takes its places and org name from the seed's
  settings. Workspace: `host-deploy.sh`, `deploy.mjs` and `beta.dev.env` drop them; `e2e/server.mjs` saves the
  operator, the contact and the amounts as settings.
- Tests: statenet `src/seed.test.ts` (a kept dataset filled only while empty; `kept.json` read, written and refused
  for a part that is not a dataset), `src/edge/settings/Settings.test.ts`, `src/edge/home/HomeApp.test.ts`; stateui-pg
  `server/admin.test.ts` (the Settings tab saves, refuses, and the privacy page and sign-in title follow),
  `server/sitePages.test.ts` (the kept tab), `beta.test.ts`, `billing.test.ts`, `feedback.test.ts`,
  `publicOrigins.test.ts` and `mail.test.ts` set the settings; e2e `home.spec.ts` ("keeps the tab last shown") and
  `orgs.spec.ts`.
- After a deploy an admin sets the operator and privacy contact on Admin, Settings: until then `/privacy` is not
  there and feedback is not mailed. The seeded pages' own texts and the logo still say Magnetic.

## Decisions
- state-react, ai-minion and example are taken out of the workspace, not archived on GitHub; their last clones are in
  `../punyts-archive/` (owner, 2026-11-29).
- Apps are seeded blueprints, not repos: shop, example and Magnetic (owner, 2026-11-29).
- Magnetic's browser code is rewritten as StateUI (owner, 2026-11-29).
- The edge does not depend on stateui-mcp; stateui-mcp is the agents' edge (owner, 2026-11-29).
- Every seeded page stays editable by admins: drafts, publish and `?page=default` for the seed's page (owner,
  2026-12-01: "Why are we restricting this? It should all be editable").
- Seed owners follow their seed; edits made in them may be lost at a seed change or reset during the refactor (owner,
  2026-12-01: "When the db is reset it gets seeded. When that database is used to test, adding and changing state, it's
  ok to trash that when we do another reset. We are doing rapid refactors and testing."). A seed owner (1 to 4,
  never a person's or an org's workspace) is installed with `update`: at a start after its seed changed, every namespace
  whose state differs from the seed's is replaced under one write token, as one batch. A start with an unchanged seed
  compares only its kept datasets, so an edit made in a seed owner stays until its seed changes or the database is
  reset (owner, 2026-12-06, to cut the edge's start from about 30 s).
- Rules keep `onLoad` (owner, 2026-12-01).
- The agent edge stays in process: the agent's tools run in the edge's process and Docker runs one process; no MCP
  over HTTP (owner, 2026-12-02, accepting the recommendation).
- Magnetic's settings (beta places, brand, prices, org names, privacy contact, the inviter's name) are the system
  owner's dataset `1/data/settings`, which a seed rule keeps across reseeds: the seed fills it only when it is empty
  (owner, 2026-12-02, accepting the recommendation).
- Your apps remembers the last tab shown per person, in the person's instance, as the old page did (owner, 2026-12-02,
  accepting the recommendation).

## Rules and Constraints
- Edges reach state only through the statenet; no edge owns storage or depends on another edge.
- statenet and its persistence never import stateui-mcp.
- statenet never imports statenet-pg or stateui-pg; the edge's Postgres stores live in `@punyts/statenet-pg/edge`.
- `@punyts/statenet/edge` is Node only.
- A seed is exported from a statenet, never edited by hand; a node installs a seed only for an owner with nothing, and
  updates only a seed owner from its own seed.
- Seeded apps follow the rules of any app: JSON only, no code, texts in locale parts.
