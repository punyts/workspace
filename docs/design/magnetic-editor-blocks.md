# Magnetic editor: the Blocks modal

Status: built (2026-12-13).

Asked for on 2026-12-13:

> I want to update our magnetic editor. We present blocks to users in a modal similar to this (this is just an example
> no need to fit it exactly).

The wireframe showed a modal with category tabs across the top and a grid of cards, each card an image over a name.
Asked what the tabs hold, the owner chose "All business blocks", the layers of [business-blocks.md](business-blocks.md).
Asked what a card's image is, the owner chose "Icon per component". Then: "Yes, build it".

## Design
The rail's Blocks button (A) opens a `modal` in place of the components panel that sat beside the rail. Its open state is
the modal's own (`libraryOpen`, own state on `libraryPane`), so it is no longer one of the editor's panes and stays out
of the free area the canvas fits in.

- **Layers.** A `segmented` across the top shows one tab for each layer the library has parts for: Components, Screens,
  Themes, Data and Logic. Apps, businesses and tests have no library parts yet and are left out.
- **Groups.** A second `segmented` holds the layer's groups: the nine component categories, or the first part of the
  library's names (business, common, industry, personal, science, universal). Themes have one group.
- **Cards.** A `recordGrid` of interactive, draggable cards, each an icon over a name, with two lines of summary under it.
  The icon sits in the card's media slot inside a padded panel, since media runs to the card's edges.
- **Search.** One search box ranks the layer's cards (`rankLibrary`): a component by its name, a library block by its
  title.
- **Icons.** Every component's `*.state.json` names an icon (`icon`, a name of the icon set, checked by the shape table
  and required by stateui-components' catalog test). Layouts have their own icons. Screens, data and logic show one icon
  per layer (`layout-dashboard`, `database`, `git-branch`), themes `palette`. Path data for icons the core set lacks goes
  to the page with the rows that name them, in the panel's `write` message (`$.runtime.icons`).
- **Pressing a card.**
  - A component is placed, as before: pressed, then clicked into place, or dragged. Either way the modal closes first.
  - A theme preset becomes a theme of the owner's under a free kebab-case name, made the app's default theme
    (`POST views/blocks {layer: 'themes'}`).
  - A library dataset becomes a dataset of the owner's with the sample's records, and its model is linked from the
    library. It is bound in the app under the name the library's screens read (`sampleCashEntries` as `cashEntries`).
    A second press finds that binding and binds nothing new (`POST views/blocks {layer: 'data'}`).
  - A screen pattern or a logic module is sent to the agent as a request that names it. A screen reads datasets and a
    module needs bindings, which only the agent sets up.
- Both writes go through the shell's write queue at the revision the page holds. A stale revision gets 409.
- Escape closes the modal before anything else (`shell.escape`). The page handles Escape itself and calls
  `preventDefault`, which stops the dialog's own cancel.
- Asked for on 2026-12-13, after pressing blocks in an app the board could not draw: "What happens when we select a
  block? Right now it looks like nothing happens." While a pressed component waits to be placed, a line over the board
  (the stage's `placing`, above the chat bar and the zoom) says "Click where the <component> goes. Escape cancels."
  with a Cancel button, and the layout sections are outlined. A click outside every layout keeps the component in hand
  and the line says to point inside a layout; a drag let go there still drops it. Placing, Escape, Cancel or another
  tool hides the line.

## Rules and Constraints
- Only the library owner's releases are listed. An images org dataset or a shape is never a block.
- A dataset is never linked: it is written as the owner's own, from the release's records.
- The page script's top-level names share one scope with everything inside `INSPECT_JS`. A clash is a syntax error that
  stops the whole editor, which `src/edge/http/pageScripts.test.ts` catches.

## Decisions
- The tabs are all business-block layers that have library parts (owner, 2026-12-13).
- A card's image is an icon per component (owner, 2026-12-13).

## As built
- stateui-app: `icon` on a component shape (`src/core/shape/types.ts`, `table.ts`), carried in the catalog
  (`src/build/catalog.ts`). Tests: `src/core/shape/shape.test.ts`.
- stateui-components: an `icon` in all 132 `components/*/*/*.state.json`. Test: `test/catalog.test.ts` ("should give
  every component an icon of the icon set that stands for it").
- statenet:
  - `src/edge/server/blocks.ts` lists a layer's blocks (`libraryBlocks`, `themeBlocks`, `bindingOfSample`,
    `freeName`). Test: `src/edge/server/blocks.test.ts`.
  - `src/edge/server/viewRoutes.ts` answers `GET` and `POST views/blocks`.
  - `src/edge/server/startEdge.ts` sends component icons and their path data on `/components`.
  - `src/stateui/browser/host.ts` sends icons with a panel's writes.
  - `src/edge/http/shell.ts` holds the modal's open state and adds `request` and `showBlocks`.
  - `src/edge/http/inspect.ts` holds the layers, groups, cards and presses.
  - `src/edge/http/text.ts` holds `blocks.*`.
  - `src/edge/editor/EditorApp.ts` and `src/edge/pages/ownMaps.ts` hold the `blocks` records, `libraryPane.open`,
    the placing line's `placingHint` and `notPlacing` (`placingPart.hidden`) and the `placingCancel` hearing.
  - Tests: `src/edge/http/pageScripts.test.ts`, `src/edge/http/libraryRank.test.ts`.
- magnetic: the modal and the stage's `placing` line in `scripts/system/editor/editor.mjs` and their texts in
  `texts.mjs`; the seed is rebuilt, with the
  new `seed/model/magnetic-editor-blocks.json`.
- statenet-server tests:
  - `src/server/blocksRoutes.test.ts` covers the layers' blocks with their icons, a theme preset made the default,
    and a dataset bound once.
  - `src/server/inspectRoutes.test.ts` covers the modal's tree.
- e2e: `e2e/editor.spec.ts` "The component library" opens and closes the modal, narrows by search and category,
  places and drags components, and checks a tab for each layer, the hint per layer, and a theme pressed made the app's
  theme. The place test checks the placing line shows and goes, and another presses its Cancel. The suite's server
  installs no library, so its screens, data and logic come from the route tests. Helpers are in `e2e/fixtures.ts`
  (`blocks`, `placingLine`, `openLibrary`, `closeLibrary`).
