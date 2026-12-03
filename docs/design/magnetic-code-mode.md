# Code mode: an app's parts as JSON in the editor

Status: built 2026-12-03.

Asked for on 2026-12-03: "When looking at a screen, we should be able to switch between preview mode, where you
interact with the GUI, and a code mode, where you see and interact with the JSON configuration for the screen."

On the choices put to the owner: "1. Editable 2. Expanded values visible but read only. 3. All of it": the code is
edited, what the app assembles from elsewhere is shown and not edited, and the mode covers every part an app is made
of, not only screens.

## Design

- **The switch.** The editor's top-right corner gains a Preview / Code control beside the view selector, in every view.
  Code lays a code pane over the area the panels leave (the theme and logic views' place); Preview takes it away. The
  mode is the editor's (`$.data.code.codeMode`), not kept per app.
- **What it shows.** A part picker at the head of the pane lists the app's parts: each screen, the app node when there
  is one, the app's own logic, and each logic module, theme and data model the app uses (`GET /edit/<id>/views/code`).
  Opening Code chooses from the view: the theme shown in Theme, the app's logic in Logic, else the part of the node
  the inspector has selected (its node at the cursor), else the screen worked on. A part's JSON is its stored body less its `@part` record; a screen's is
  `{ title?, params?, root }` (its translations are the Locale view's).
- **Stored and Expanded.** A second control switches between Stored, the JSON that is edited, and Expanded, read only:
  what the app runs, from the assembled app. A screen's Expanded is its assembled screen with the definition of each
  composed component it places; logic's is the assembled logic of the app and its modules; a theme's and a model's are
  the assembled document's. A screen made from a pattern holds ordinary nodes (the pattern is copied in when the screen
  is made, and nothing refers to it afterwards), so its nodes are all Stored and editable.
- **The editor.** A new component, `codeEditor` (stateui-components, forms): a text area over a highlighted copy of its
  text, with line numbers, JSON highlighting, problems marked on their lines, and a `path` that is two way: the JSON
  path at the cursor, and setting it moves the cursor there. Highlighting builds text nodes, never HTML.
- **Saving.** Save sends `{ kind, name, revision, body }` to `POST /edit/<id>/views/code`. The server compares the new
  body with the stored one and writes the difference with the tool the agent uses for that part, so every check the
  agent's writes pass applies: `ui_nodes_write` for a screen or the app node (a `set` per changed value; an object
  whose keys were reordered is set whole; above the tool's 50 operations the difference is taken at coarser levels,
  down to the whole root), `ui_logic_write` for logic (a unit set or removed), `ui_theme_write` for a theme (a token
  set or removed, an overlay added or removed), `ui_model_write` for a model (a field set or removed, the header keys).
  A screen's title and params go through `ui_app_configure`. The revision is the app's for a screen, the app node and
  the app's logic, and the part's own for a module, theme or model. A write made elsewhere first answers 409 and the
  pane says so and keeps the draft; Reload reads the part again. A refused write shows its problems on their lines. JSON
  that does not parse is not sent. What the person types is kept per part until it is saved or reloaded, so switching
  parts loses nothing; a write of the app from elsewhere reads again each part of the app not being edited.
- **Selection follows.** On a screen, the node selected in Preview is where the cursor goes in Code; the node at the
  cursor is selected when the person goes back to Preview.
- **Who.** Anyone with edit on the app; the routes are under `/edit/<id>`, which already requires it.

## Rules and Constraints

- The code pane writes only through the agent's tools; it never writes a part body directly.
- Key order is kept in a screen and the app node: an object whose keys were reordered is set whole. A logic unit,
  theme token or model field is set in place, so reordering them in the text changes nothing.
- A save is one tool call (a screen's title a second, after its nodes): more operations than the tool takes at once
  are refused, so a save is written whole or not at all.
- A stale revision is a conflict only when the part itself changed: the pane sends the body it read (`base`), and a
  revision moved by a write of another part of the app is no conflict.
- Values are never logged; the routes report kinds and counts only.

## As built

- stateui-components: `components/atoms/code-editor/` (`codeEditor`), `src/shared/code/jsonScan.ts` (the
  forgiving JSON scanner: tokens per line and the path of each value). Tests: `src/shared/code/jsonScan.test.ts`,
  `test/atoms/code-editor.browser.test.ts`, the catalog test; an example in `stateui-mcp/showcase/examples/forms.json`.
- statenet: `src/edge/server/codeDiff.ts` (a part's difference as tool operations: `treeOperations`,
  `logicOperations`, `themeOperations`, `modelOperations`), the `code` routes in `src/edge/server/viewRoutes.ts`
  (`MAX_CODE_BYTES` in `startEdge.ts`), the page script `src/edge/http/code.ts` (`/assets/code.js`), its texts in
  `text.ts`, the editor's hearing, pane and `code` record in `src/edge/editor/EditorApp.ts` and its own map in
  `src/edge/pages/ownMaps.ts`; `magneticScreens.current`, `magneticViews.theme` and `magneticShell.selectedPath` for
  the part to open. Test: `src/edge/server/codeDiff.test.ts`.
- stateui-mcp: the switch and `codePanel` in `scripts/system/editor/editor.mjs`, texts in `texts.mjs`; the system
  seed rebuilt.
- stateui-pg: `src/serve/server/viewRoutes.test.ts` ("should list the parts of the app for the Code pane…", "should
  write a screen as edited through the node tool…", "should answer the problems of a refused write…", "should write
  the app's logic by unit, a theme by token and a model by field").
