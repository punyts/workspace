# Apps seeded to the statenet, and its edges

Status: designed (2026-11-29). state-react and ai-minion are out of the workspace; nothing below is built.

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
live in stateui-mcp's part repository (`UiPartRepository`, `UiFileStore`), and stateui-pg's workspace tables implement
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
- **A node installs a seed when the owner has nothing.** It never overwrites. The installer is statenet's, over any of
  its storages (files, Postgres).
- **A seed is exported, not hand-written.** `statenet seed export <owner> <dir>` writes an owner's state from a running
  statenet. A change to a seeded app is made in the statenet, by hand or by an agent through the agent edge, and
  exported.
- **Seed owners** are numbers in the reserved range (below 1,000,000,000): system 1, demo 2, showcase 3.

| Seed owner | Holds | Comes from |
|---|---|---|
| system | Magnetic's pages: sign-in, Your apps, editor, admin, statenet, inspector | `magnetic/src/pages/PageApps.ts` builds them through the tools today |
| demo | Tide & Timber (`tide-store`, `tide-admin`); Northwind Ops, Lumen, the desktop, Orchard, Workshop | `shop/build.mjs` builds through the tools; example's `AppDocument`s are imported through the tools |
| showcase | the component showcase | `stateui-mcp/showcase/` |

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
- Parts stored as state at owner paths; `UiPartRepository` and `UiFileStore` become sync clients over the statenet.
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
- The texts become locale parts. `PageApps.ts` and `PageSpec.ts` go; person copies and site drafts are instances over
  the seed's blueprints.
- Done: no browser script left but the host page that mounts the runtime; Magnetic's full e2e passes.

**5. The browser edge in statenet**
- Magnetic's server, without pages, moves into statenet as `@punyts/statenet/edge` (Node only) and the node's
  services; the agent service calls the agent edge.
- The Docker image, `infra/aws/deploy.mjs` and the e2e suite move with it. The magnetic repo leaves the workspace.

## Decisions
- state-react and ai-minion are taken out of the workspace, not archived on GitHub; their last clones are in
  `../punyts-archive/` (owner, 2026-11-29).
- Apps are seeded blueprints, not repos: shop, example and Magnetic (owner, 2026-11-29).
- Magnetic's browser code is rewritten as StateUI (owner, 2026-11-29).
- The edge does not depend on stateui-mcp; stateui-mcp is the agents' edge (owner, 2026-11-29).

## Rules and Constraints
- Edges reach state only through the statenet; no edge owns storage or depends on another edge.
- statenet and its persistence never import stateui-mcp.
- A seed is exported from a statenet, never edited by hand; a node installs a seed only for an owner with nothing.
- Seeded apps follow the rules of any app: JSON only, no code, texts in locale parts.
