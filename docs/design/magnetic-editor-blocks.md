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
- **Pressing a card** closes the modal and starts placing the block. Its drop zones are outlined, and they depend on
  what the block is (owner, 2026-12-13). Asked for on 2026-12-13: "Let's make it so when you choose a block, the modal
  goes away and the drop zones are highlighted. The drop zones depend on the subject".
  - A component goes in a layout section of the screen, as before: pressed, then clicked into place, or dragged.
  - A dataset goes on a part of the screen that shows records: a table, list, chart, record grid, select and the like,
    found by its shape (`recordsProperty`: the first property that takes a list or a keyed map of records). The
    screen's info lists them (`records` of `GET views/screen`). A screen with none takes the dataset on the board.
  - A theme or a logic module goes on the board: one zone over all of it.
  - A screen goes in a gap of the board: before the first card, or after any card.
  - The zones of the board are a layer of the board page (`zone-layer`), which follows it as it pans and zooms. Each
    takes the press that drops the block there. A dataset's zones are drawn in the inspector's overlay over the live
    app.
  - The blank app's hint goes while anything is placed, so the zones under it show.
  - The placing line names what to do. Escape, Cancel or another tool lets go of the block. Placing a block returns
    to the tool it was picked with; placing a component selects it.
- **Dropping a block.**
  - A theme preset becomes a theme of the owner's under a free kebab-case name, made the app's default theme
    (`POST views/blocks {layer: 'themes'}`).
  - A library dataset becomes a dataset of the owner's with the sample's records, and its model is linked from the
    library. It is bound in the app under the name the library's screens read (`sampleCashEntries` as `cashEntries`).
    A second drop finds that binding and binds nothing new (`POST views/blocks {layer: 'data'}`). Dropped on a part,
    that part's records property is linked to the binding, in place of the records it held. A table without columns
    or a chart without series takes them from the model's fields (`fieldsFill`, returned as `fill` when the drop
    names the part's `component`): a column for each field a table shows as it is, up to six, in the model's order;
    a chart's first text or date field as x and up to three number fields as series. A part that names its fields
    keeps them.
  - The live app shows the dataset's records at once: the link waits for the binding's records to reach the app,
    and a node written again keeps what its components hold in their runtime properties (stateui-app's `writeNode`),
    so the table's record list keeps its row template.
  - A screen pattern or a logic module is sent to the agent as a request that names it. A screen's request also says
    where it goes: first, or after the screen whose gap it was dropped in. A screen reads datasets and a module needs
    bindings, which only the agent sets up.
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
- A dataset drops on the parts that show records, a screen in a gap between the screens' cards, a theme or a logic
  module on the whole board (owner, 2026-12-13).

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
  - `src/edge/http/inspect.ts` holds the layers, groups, cards and presses, and places a block in its zones
    (`pickBlock`, `showZones`, `zonesNow`, `partAt`, `commitBlock`); `src/edge/http/shell.ts` styles the zones.
  - `src/edge/inspector/editInfo.ts` `recordsProperty` and `namesNoFields`, and `src/edge/inspector/viewInfo.ts`
    the screen's `records` with each part's `bare`; `src/edge/server/blocks.ts` `fieldsFill` (test: `blocks.test.ts`).
    Tests: `editInfo.test.ts`, `viewInfo.test.ts`.
  - `src/edge/http/text.ts` holds `blocks.*`.
  - `src/edge/editor/EditorApp.ts` and `src/edge/pages/ownMaps.ts` hold the `blocks` records, `libraryPane.open`,
    the placing line's `placingHint` and `notPlacing` (`placingPart.hidden`) and the `placingCancel` hearing.
  - Tests: `src/edge/http/pageScripts.test.ts`, `src/edge/http/libraryRank.test.ts`.
- magnetic: the modal and the stage's `placing` line in `scripts/system/editor/editor.mjs` and their texts in
  `texts.mjs`; the seed is rebuilt, with the
  new `seed/model/magnetic-editor-blocks.json`.
- statenet-server tests:
  - `src/server/blocksRoutes.test.ts` covers the layers' blocks with their icons, a theme preset made the default,
    and a dataset bound once with the columns a table takes from it.
  - `src/server/inspectRoutes.test.ts` covers the modal's tree.
- e2e: `e2e/editor.spec.ts` "The component library" opens and closes the modal, narrows by search and category,
  places and drags components, and checks a tab for each layer, the hint per layer, and a theme pressed made the app's
  theme once it is dropped on the board's zone. The place test checks the placing line shows and goes, and another presses its Cancel. The suite's server
  installs no library, so its screens, data and logic come from the route tests. Helpers are in `e2e/fixtures.ts`
  (`blocks`, `placingLine`, `zone`, `openLibrary`, `closeLibrary`).
