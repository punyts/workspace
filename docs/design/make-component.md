# Make component

Status: built (2026-12-20).

Asked for on 2026-12-20: "How would I compose a shared components? 1. we can assemble any number of components here on
a screen and have the option to make that a component 2. Like the statenet and theme tabs, we have a components tab."
Then: "Design and build make component first". The Components view is later work.

## Design

The inspector's Properties tab has a **Make component** button under the selected part's name. It opens a short form:
a name field, **Make** and **Cancel**. Make turns the selected part, with everything inside it, into a component of the
owner's (a composed part, kind `components`, the same as `ui_composed_write` writes). The part on the screen then uses
that component by name. Every app of the owner can use the component, as it can use any of the owner's components.

What goes where (stateui-app's `makeComponent`, in `@punyts/stateui-app/document`):

- **The component's tree** is the part as it is stored, minus what belongs to the place it is used: the part's own
  `placement` and name (`@id`), and everything that reads or acts on the app (links `<-…`, `on`, the names of parts
  inside it, and texts with `{{ }}`).
- **The part on the screen** becomes `{ component: <name> }` with its placement, its name, and the things taken out of
  the tree as overrides at the same paths. Overrides merge over a composed tree, so the screen draws and behaves as
  before: its links read the same paths and its names still reach the same parts.
- **What the component exposes** is every path the screen's part overrides (each link and event) and every text, each
  with a short description from its key (`title text`, `list items`, `save on press`).
- The app's translations need no change: a language's texts are laid over the resolved app, where the component's
  texts are at the same paths as before.
- The component has no summary, category or purposes, so the component search finds it by name only until they are
  given.

The write is one route, `POST /edit/{app}/components { path, name, revision }`. It reads the part from the app's
stored document, makes the component and the part's new node with `makeComponent`, writes the component with
`ui_composed_write`, then the node with `ui_nodes_write` at the revision the editor holds, and answers `{ revision,
component }`. The route does the extraction because it writes both parts and is the authority on both; the page
holds no copy of the stored source of a part that is inside a pattern's expansion.

The inspector's form is the editor page's own logic (`docs/design/editor-all-stateui.md`): a compute of
`propertyInspector`'s `componentMake` makes the request from the app, the selected part and the name the person gave,
and a request effect sends it at the held revision, which the answer moves on. A refusal is said under the form.

## Rules and Constraints

- A screen's root and the app node cannot be made a component: a screen is its root.
- A part that is not in the app's stored document (inside another component's tree) is refused: it has no source of
  its own to take.
- A name the library has, or one the owner already uses for a component, is refused by `ui_composed_write`.
- Making a component is not a step of Undo: Undo cannot unmake a part. The node write that replaced the part empties
  Undo's history, as any write without a step does.
- If the node write is refused after the component was written, the component stays and the screen is unchanged; the
  refusal is said.

## As built

- stateui-app: `src/core/document/makeComponent.ts` (`makeComponent`, `makeable`, `componentMakeRequest`,
  `MAX_MADE_EXPOSES`), exported from `@punyts/stateui-app/document`. Test: `makeComponent.test.ts`.
- stateui-components: `propertyInspector`'s `componentMake` function (`src/functions/propertyInspector.ts`): hidden
  for a root, and the request from the app, the selected part and the name.
- statenet: `POST /components` in `inspectRoute` (`src/edge/server/startEdge.ts`). A refused name is said in plain
  words, not as the tool's message for an agent. `EditorApp.ts`'s `inspect` records gain `makeOpen`, `makeGo` and
  `makeWrite`.
- magnetic: the inspector's `make` section and `MAKE_LOGIC` (`scripts/system/editor/editor.mjs`), the texts in
  `texts.mjs`, the seed rebuilt.
- statenet-server: `src/server/inspectRoutes.test.ts`, "should make a part a component of the owner and use it in the
  place of the part, and refuse a root or a name taken".
- Known limit: parts inside an owner component are not inspected on their own (`/node` answers 404 for them, as for a
  library component's parts). The Components view, where a component is edited, is later work.
