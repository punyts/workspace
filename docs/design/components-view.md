# Components view

Status: built (2026-12-20).

Asked for on 2026-12-20: "Like the statenet and theme tabs, we have a components tab. There is a side toolbar that
let's you switch between atoms, molecules, composed components, etc. This let's a user add and edit composed
components". Then, after Make component (`make-component.md`): "Design and build the components tab".

## Design

The editor's view selector gains **Components**, after Theme. It is a page of Magnetic's (`magnetic-components`), a
board like the Theme view's: a canvas that pans and zooms, holding one layer's cards at a time, and a rail of layers in
its corner.

The rail groups components by where they come from rather than by atoms and molecules, since the library has no such
levels and the owner's components can be any size:

- **Yours**: the owner's components (composed parts, kind `components`), which every app of the owner can use. A card
  says its summary (or that the search finds it by name only), how many parts and exposed paths it has, and the apps
  that use it, with Open.
- **The library's categories**: layout, navigation, forms, data, feedback, overlays, content, conversation and
  graphics. A card is a library component's name, icon and summary; the library's components are read, not edited.

The Yours layer has **New component**: a name, and Make. A new component starts as a column panel holding a text, to
be changed in its tree. The other way to make one is Make component on a screen (`make-component.md`).

**Open** shows the component (the drill), beside the cards' place on the board:

- **Tree**: its node tree as JSON in a code editor, with Save. A tree that does not parse is not sent; one the
  component check refuses is said with the first problem.
- **Details**: summary, category and purposes (one per line), with Save, so the component search finds it by need.
- **Exposes**: the paths an app sets on it, each with its description.
- **Used by**: the apps that use it. **Delete** goes only while no app and no other component uses it.

Every write sends the component's revision as read; one written since is refused (409) and the view reads again.

### Reads and writes

The page reads and writes through its own logic, as the Theme view does (`docs/design/editor-all-stateui.md`):

- `GET /edit/{app}/views/components` answers `{ components: [{ name, revision, tree, exposes, summary?, category?,
  purposes?, usedBy: [app names], usedIn: [component names] }] }`, the owner's components with the apps and
  components that use each. It is a read of the owner's parts, not of the app's own document.
- The library's components come from the editor's `GET /edit/{app}/components`, which the Blocks modal reads.
- `POST /edit/{app}/views/components { action, name, revision?, ... }`: `create` (a name), `details` (summary, category,
  purposes), `tree` (a tree) and `delete`. They go through `ui_composed_write` and `ui_delete`; the route says a taken
  name, a library name and a component in use in the person's words.
- stateui-components' `componentsView.ts` makes the cards (`componentLayers`), the drill (`componentDrill`) and each
  write's request (`componentWrite`) in the browser; they are `embeddedApp`'s functions.

The views script (`statenet/src/edge/http/views.ts`) only tells the page its app and a new stamp when the view shows,
as it does for Theme, and tells the editor to redraw once a write lands, since the screens using a component change.

## Rules and Constraints

- The library's components are not edited or deleted here; their names stay reserved.
- A component is deleted only while nothing uses it (`ui_delete` refuses it otherwise, `in-use`).
- Writes carry the component's revision; the read is the authority on what exists and who uses it.
- No preview of a component is drawn yet: the cards are text. Editing a component's tree on a board, as a screen is
  edited, is later work.

## As built

- stateui-components: `src/shared/views/componentsView.ts` (`componentLayers`, `componentDrill`, `componentWrite`),
  registered in `src/functions/embeddedApp.ts`. Test: `src/shared/views/componentsView.test.ts`.
- statenet: `src/edge/server/viewRoutes.ts` (`components`, `changeComponent`, `NEW_COMPONENT`);
  `src/edge/components/ComponentsPage.ts` (the contract); the page registered in `src/edge/server/startEdge.ts`,
  `src/edge/http/shell.ts` and `src/edge/editor/EditorApp.ts` (`componentsPane`), `src/edge/pages/ownMaps.ts`;
  `src/edge/http/views.ts` (`readComponents`, `componentsChanged`); `shell.view.components` in `src/edge/http/text.ts`.
- magnetic: `scripts/system/editor/components.mjs` (the page and its logic), `editor.mjs` (the view selector and the
  canvas page), `pages.mjs`, the `components.*` texts in `texts.mjs`; `seed/` rebuilt.
- statenet-server: `src/server/viewRoutes.test.ts` ("should make, describe, change and delete the owner's components…").
- A details write needs 3 to 8 purposes (`ui_composed_write`); the tool's message is shown as it is. A refusal is
  kept in `failed`, apart from the write's status, which moves on once the press is spent.
- Checked in the browser on the kestrel app: the rail and counts, a component made and opened, a refused and a good
  details save, a tree saved and a bad one refused, Delete of an unused component, no Delete for one in use, a library
  layer.
