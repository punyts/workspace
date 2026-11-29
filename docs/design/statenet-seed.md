# Apps seeded to the statenet

Status: designed (2026-11-29). state-react and ai-minion are out of the workspace; nothing below is built.

Asked for on 2026-11-29: "magnetic and the editor, along with any other applications, should be part of the statenet,
not their own repo." Then: "Whatever is not stateui code for magnetic, scrape and make into stateui code", and
"Archive state-react and ai-minion. The shop/ and example/ should all be seeded to the statenet along with magnetic.
Archive the repos."

## The design

An app is a blueprint in the statenet, at `[owner].components.[app]` ([statenet-direction.md](statenet-direction.md)),
not a repo. A git copy of each seeded owner stays in the statenet repo so that a new statenet starts with it.

### Seeds
- **A seed is one owner's parts** in the data-directory layout stateui-mcp already writes (`PartFolders`: `apps/`,
  `components/`, `data/`, `models/`, … with `names.json`, files under `<app>/files`). Seeds live in
  `statenet/seed/<owner>/`.
- **An edge installs a seed when the owner has no parts.** This is stateui-mcp's showcase install
  (`config/showcase.ts`: copy the parts, move dataset records into their namespaces at revision 1, write `names.json`),
  made general and moved to statenet. The file storage and Postgres storage (stateui-pg) both take it. The showcase
  becomes one seed.
- **A seed is exported, not hand-written.** `seed:export <owner>` writes an owner's parts from a running statenet into
  `statenet/seed/<owner>/`. A change to a seeded app is made in the statenet (by hand or by an agent through
  stateui-mcp) and exported.

| Seed owner | Holds | Comes from |
|---|---|---|
| system | Magnetic's pages: sign-in, Your apps, editor, admin, statenet, inspector | `magnetic/src/pages/PageApps.ts` builds them through the tools today |
| demo | Tide & Timber (`tide-store`, `tide-admin`); Northwind Ops, Lumen, Orchard, Workshop | `shop/build.mjs` builds through the tools; example's `src/document/` is converted to parts |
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

The scripts do four things StateUI cannot express yet. These are built first, in stateui-app and stateui-components:
1. Mounting another app and reading its live state (inspector, screens board).
2. Passing grants and messages to a runtime frame.
3. Navigating between screens and keeping a view per person.
4. A request effect that calls the edge's HTTP routes and writes the answer to state.

Magnetic's server code (routes, sign-in, orgs, SCIM, grants, billing, budgets, the agent, connections, mail, search) is
edge code. It moves into statenet as the edge's services, and the routes the pages call become effects. Its
`src/statenet/` (node, aggregate, `StateWriter`) is statenet's already.

### Order
1. Seeds: the install moved from stateui-mcp to statenet, `seed:export`, the showcase as a seed.
2. shop and example exported to the demo seed. Example's check that every catalog component is placed
   (`example/test/app.browser.test.ts`) moves to stateui-components and runs over the demo seed. The example repo is
   archived and `shop/` removed from the workspace repo.
3. The four StateUI gaps, then Magnetic's scripts rewritten as the system seed, with `src/http/*.ts` scripts deleted.
4. Magnetic's server moved into statenet; the Docker image, `infra/aws/deploy.mjs` and the e2e suite follow it. The
   magnetic repo is archived.

## Decisions
- state-react and ai-minion are taken out of the workspace, not archived on GitHub; their last clones are in
  `../punyts-archive/` (owner, 2026-11-29).
- Apps are seeded blueprints, not repos: shop, example and Magnetic (owner, 2026-11-29).
- Magnetic's browser code is rewritten as StateUI (owner, 2026-11-29).

## Rules and Constraints
- A seed is exported from a statenet, never edited by hand.
- An edge installs a seed only for an owner with no parts; it never overwrites.
- Seeded apps follow the rules of any app: JSON only, no code, texts in locale parts.
