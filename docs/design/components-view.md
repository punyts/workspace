# Components view

Status: built (2026-12-20): the board, the kinds and the app scope; sharing a personal component proposed.

Asked for on 2026-12-20: "Like the statenet and theme tabs, we have a components tab. There is a side toolbar that
let's you switch between atoms, molecules, composed components, etc. This let's a user add and edit composed
components". Then, after Make component (`make-component.md`): "Design and build the components tab".

Then, on 2026-12-20, after the view listed 394 components under Yours (387 of them the shapes org's diagram shapes):
"We are showing the built-ins and then everything else is Yours. But there are components that I create for the app,
for the org, or just for myself. Those should still fall into the same categories but be marked appropriately"; the
app scope stored, not derived from use (owner, 2026-12-20); "For personal it's under the user's owner. For the org or
apps, under the org owner"; and "Personal components linked or copied to an org could pose a conflict. But we want to
be able to share our personal components, so it will have to use the access/revoke pattern"; and "We have our
built-ins which come with the code. We have our stateui composites which go to org 00004, and now these universal
components and shapes, those go in the universal org".

Then, the same day, on the board: "The cards should be on the diagram, not inside a component on the diagram. When we
zoom to a certain level the cards should show the name only, like the screens" (cards as board items, owner,
2026-12-20); "Let's also add a filter and add to the left side toolbar"; "Make the cards all the same size regardless
of content"; "Let's then use the "..." at the top for diagram setting, like number of columns and zoom elevation
before the cards go to just a name"; and "Also, add these controls to the components diagram, all of them actually",
the editor's zoom (−, the zoom, +, Fit).

Then on the cards: "Can we add more information to the cards", "make is visual" (a live preview, owner, 2026-12-20);
"Maybe add the settings you can set for the component that way you can adjust the settings to see how the component
reacts"; "Let's make this checkboxes" and "Could you make the checkboxes a row with wrapping" (the filter); "Also
let's have the side modals close when you click outside of it"; "You are gonna have to put the component in a
container. Currently the live preview is making things messy"; "In the container it should be scaled down. The
container needs to fit below the description"; and "You can have the component on the left side and then if there
are settings, have those controls on the right side".

## Design

The editor's view selector has **Components**, after Theme. It is a page of Magnetic's (`magnetic-components`): a
canvas (`viewport`, keyed `canvas`) that pans and zooms, holding one category's cards as the items of a board, and a
rail at the left.

### Kinds of component and where each lives
| Kind (the card's mark) | Owner | Who may use it |
|---|---|---|
| Built in | none: they ship with the code (stateui-components' root components) | every app |
| Library | the library org (4): StateUI's composites | every app |
| Universal | the universal org (6): the universal components, the diagram shapes and the scene's parts | every app |
| Org | the org's owner, no `app` | every app of the org |
| This app (or the app's name) | the org's owner, `app` set to one app's name | that app only |
| Personal | the person's own owner, no `app` | the person's own apps |

In a person's own workspace the org and app kinds fold into the person's owner: a component there is Personal, or
an app's.

- **The app scope is stored** (owner, 2026-12-20): a component part has `app`, the name of the one app of its owner
  that may use it. `ui_composed_write` takes `app` (`""` makes it the owner's again). Making a component an app's is
  refused while another app uses it, and naming an app the owner does not have is refused (`WritePart.scopeProblem`).
  Assembling or writing any other app leaves the component out, so its use reads as an unknown component
  (`SUI-USES-MISSING`). Renaming the app renames the scope (`partReferences`).
- **The universal org** (owner 6, owner, 2026-12-20) holds what the shapes and scene orgs held; the scene org is
  merged into it.

### The board
- **The rail**, top to bottom: **⋯** (board settings), the nine categories and **Other** (the `puzzle` icon, for
  components with no category), then **Filter** and **New component**. A category's button says its title and count.
- **The cards**: the chosen category's components, built in, the library's, the universal org's and the workspace's,
  each card the same size (300px high) with its name, a mark, its summary, size and users, Open, and below the
  summary a preview. Theirs come first, then universal, library and built in, each by name.
- **Previews**: each card on screen draws its component in a `nodePreview` box at 45%, cut off at the box's edge and
  inert. The page asks for the previews of the cards that fall on a screen of at most 2400 by 1600 at the board's pan
  and zoom, at most 48, again as the board moves; zoomed out to names it asks for none. A shape component draws only
  inside a drawing, so its card has none.
- **Names only**: below a zoom the cards say their short name alone (after the last dot), at a size that stays
  readable as the board zooms out, as the screens board does.
- **⋯ Board settings**: Columns (1 to 8, three at first) and the zoom below which the cards show names only (10% to
  80%, 40% at first). They hold while the page is open.
- **Filter**: a text (name or summary) and a checkbox per group, in a wrapping row: Built in, Library, Universal,
  Yours (org and personal) and This app (this app's and other apps'). Unticked groups are hidden.
- A tool card (settings, Filter, New component) closes on a press on the empty board.
- **New component**: a name and whether it is this app's (the default) or the owner's, in the shown category. It starts
  as a column panel holding a text. Make component on a screen (`make-component.md`) is the other way to make one.
- **The editor's zoom** (−, the zoom, +, Fit, and their keys) drives the board while the view shows, and shows its
  zoom. Fit and the zoom work in the area the editor's corners, the rail and the chat bar leave free (the viewport's
  `inset`).

**Open** shows the component (the drill), with Back to the board:

- **Try it**, for every component: the component on the left, drawn live at full size, and its settings on the
  right. A built-in's settings are its own properties a person sets (true or false as a checkbox, a list as a select,
  a number, a text); a composed component's are its exposed paths, by the type of the value. A change redraws the
  component in the browser; nothing is saved. Settings linked to data show empty.

The workspace's own components also show:

- **Tree**: its node tree as JSON in a code editor, with Save. A tree that does not parse is not sent; one the
  component check refuses is said with the first problem.
- **Details**: summary, category, purposes (one per line) and scope (this app, the owner's, or another app's as it
  is), with Save, so the component search finds it by need.
- **Exposes**: the paths an app sets on it, each with its description.
- **Used by**: the apps that use it. **Delete** goes only while no app and no other component uses it.

Every write sends the component's revision as read; one written since is refused (409) and the view reads again.

### Reads and writes

The page reads and writes through its own logic, as the Theme view does (`docs/design/editor-all-stateui.md`):

- `GET /edit/{app}/views/components` answers `{ app, owner: 'person' | 'org', universal: [{ name, category, summary }],
  components: [{ name, revision, tree, exposes, summary?, category?, purposes?, app?, usedBy, usedIn }] }`: the
  owner's components with who uses each, and the universal org's (read once per server start).
- The built-in and library components come from the editor's `GET /edit/{app}/components`, which the Blocks modal
  reads; each carries its `tier`.
- `POST /edit/{app}/views/components { action, name, revision?, ... }`: `create` (a name, a category, and `scope`
  `owner` or the app), `details` (summary, category, purposes, scope), `tree` and `delete`. They go through
  `ui_composed_write` and `ui_delete`; the route says a taken name, a library name and a component in use in the
  person's words, and a refusal as "The component was refused: …".
- `GET /edit/{app}/views/previews?names=[...]` answers `{ previews: { <name>: node } }`, and `?name=<name>` answers
  `{ name, preview, settings }` for the drill. A built-in is drawn from its example in the component showcase app (read
  once per start); a composed component, the workspace's in the app's scope or the universal org's, from its tree.
  Every composed component inside is resolved, and the node is made inert: no `on`, `@id`, `<-` links, own maps or
  `{{ }}` text.
- stateui-components' `componentsView.ts` makes the cards (`componentCards`: marks, lanes, rows, the filter, the
  board's size), the drill (`componentDrill`), the previews' read (`componentPreviewAsk`), the drawn trial (`componentTrial`) and
  each write's request (`componentWrite`) in the browser; they are
  `embeddedApp`'s functions.

The views script (`statenet/src/edge/http/views.ts`) tells the page its app and a new stamp when the view shows, hands
the editor's zoom to the page's canvas, and tells the editor to redraw once a write lands, since the screens using a
component change.

## Rules and Constraints

- The built-in, library and universal components are not edited or deleted here; their names stay reserved.
- A component is deleted only while nothing uses it (`ui_delete` refuses it otherwise, `in-use`).
- Writes carry the component's revision; the read is the authority on what exists and who uses it.
- An app's component is used by that app alone; the scope is stored on the part, never derived from use.
- A preview reads no data and runs no events: what links to data shows empty. Editing a component's tree on a board,
  as a screen is edited, is later work. The component search and the Blocks modal still list other apps' components.

## As built

- stateui-components: `src/shared/views/componentsView.ts` (`componentCards`, `componentDrill`, `componentPreviewAsk`,
  `componentTrial`, `componentWrite`), registered in `src/functions/embeddedApp.ts`; the `nodePreview` component
  (`components/molecules/node-preview/`). Tests: `src/shared/views/componentsView.test.ts`,
  `test/molecules/node-preview.browser.test.ts`.
- stateui-app: `ComposedPart.app` (`src/core/blueprint/types.ts`).
- statenet: `src/edge/server/componentPreviews.ts` (the previews and settings; test `componentPreviews.test.ts`),
  `src/edge/server/viewRoutes.ts` (`GET previews`, `previewSources`, `components`, `changeComponent`, `NEW_COMPONENT`, the scope and the
  universal list); `src/edge/server/startEdge.ts` (the library's tiers, the cached universal reader);
  `src/edge/components/ComponentsPage.ts` (the contract, with the `canvas` key); `src/edge/http/views.ts`
  (`readComponents`, `componentsCommand`, `componentsChanged`, the zoom); the app scope in
  `src/stateui/application/partSource.ts` (`inScope`), `use-cases/WritePart.ts` (`scopeProblem`),
  `use-cases/WriteComposed.ts` (`app`) and `src/stateui/domain/partReferences.ts`; the universal org in `src/seed.ts`
  (`installedSeedDirsOf`), `seed/6`, `src/stateui/config/seeds.ts`. Tests: `src/seed.test.ts`,
  `src/stateui/config/seeds.test.ts`.
- stateui-mcp: the `nodePreview` example in `showcase/examples/content.json`; the universal org's seed builds (`scripts/buildShapeSeed.mjs`, `scripts/buildSceneSeed.mjs`); tests
  `test/composedTools.test.ts`, `test/shapes.test.ts`, `test/scene.test.ts`, `test/library*.test.ts`.
- magnetic: `scripts/system/editor/components.mjs` (the page and its logic), the `components.*` texts in `texts.mjs`;
  `seed/` rebuilt.
- statenet-server: `src/server/viewRoutes.test.ts` ("…make one for the view's app alone by default"),
  `src/server/startEdge.test.ts`, `src/storage/ownerNumbers.test.ts`.
- Checked in the browser on the kestrel app: the layers and counts with their marks, the 1562 universal graphics
  cards, the filter, names only when zoomed out, five columns from the settings, the editor's zoom and Fit, a component
  made for this app and deleted; the previews on the cards, and the accordion opened with its settings at the right,
  Bordered off redrawing it.

## Sharing a personal component with an org: a grant (proposed)

Copying or linking a personal component into an org would leave two versions to keep apart (owner, 2026-12-20), so a
personal component reaches an org's apps the way a shared dataset does (`magnetic-shared-data.md`):

- **Address:** `<workspace>/component/<name>`, a scope beside `data`. A share is a standing grant from the person's
  workspace to the org's, made and revoked by the person, listed on Shared by me with Stop sharing. An org with
  `grantsInOrg` takes shares only from its members.
- **Use:** an org app names a shared component through `uses.components.<alias> = { owner, component }`, and its nodes
  use `component: "<alias>"`, so its name never meets the org's own. Assembling the app loads the body through the
  grant (`StateGrants.check`) from the person's part, so the org's apps follow the person's latest version; there is
  no copy.
- **Revoked:** the next assembly of an app that uses it finds no grant and reports `SUI-USES-MISSING` with "the share
  ended"; an open app keeps the tree it was assembled with until it is opened again. A deleted component ends the
  same way. A personal write that would break an org app it is shared with lists that app in `appWarnings`.
- **The view:** in an org's app the view reads two owners, the org's and the person's own, with the personal
  components shared with the org marked Shared; a personal card has Share with the org and Stop sharing.
