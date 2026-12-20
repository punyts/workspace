# The shapes showcase board

Status: built

Asked for on 2026-12-13: "Should we put the showcases all together into one showcase. Let's do a diagram like the
magnetic editor that I can zoom in/out, pan, etc". The board needs more than an app document's 2000 nodes; the owner
chose to raise the limit (owner, 2026-12-13).

## Design

One app of the universal org, `shape-showcase-board` ("Shapes"), replaces the eight showcase apps. Its name keeps the
`shape-showcase-` prefix, so statenet's `shapeStarters()` still finds it and its themes.

**The board** (home screen). A `viewport` fills the screen (`grid: true`, zoom 0.05 to 4), as the editor's Statenet
canvas does, over one `drawing` of every shape. The drawing has a column per field (software and process, electrical
and electronic, mechanical, places and planning, clip art, infographics, layouts and work, maps and pastimes), headed
by the field's title, with a frame per notation stacked under it. A frame is a `drawGroup`: a rounded back, the
notation's title and count, and its shapes six to a row, each in a 150 × 132 cell, scaled down to fit it and named
under it. The drawing's size is its viewBox in pixels (8584 × 4996 units today), set by its placement and its node
theme's height, so the viewport pans and zooms it at 1 unit to 1 pixel.

**The header** floats over the board: the title, a select of the diagram schemes (the app's six themes, its value
linked to `$.theme.active.theme`, so it names the active one and a pick switches it), the effect
and clip art colours pickers (`shape-own-colours.md`), whose values every shape links, zoom out, zoom in and fit
(the viewport's commands, `target: "#shapeBoard"`) and a link to the drawing controls. The wheel and a drag pan,
ctrl+wheel and a pinch zoom, as on the editor's canvas.

**Details.** Every shape is `interactive`; a press writes its title, component name and what it is (summary, colour
slot, size, anchors, text slots) into the details card at the bottom right. Shapes on the board are not selected, so
the old selection rules are gone.

**The drawing controls** are the app's second screen, as they were in the software showcase, with a header of the
scheme select and a link back to the board.

**Limits.** The board's document holds 1091 composed shape trees (about 8100 nodes) and about 2600 nodes of its own:
over 10000, so `MAX_NODES` (stateui-app `limits.ts`) is 20000 (owner, 2026-12-14: "Raise the node limit", over
splitting the board in two). Assembled, it is about 2.5 MB, under the runtime's 24 MiB `load`
message: the assembler no longer copies a composed part's `exposes` into the document (they are checked when the part
is written, and nothing at run time reads them), which had made it 3.8 MB.

**Speed.** A style change re-reads the board's drawing. The drawing used to read every property of every shape through
the store, about a second for 8,000 nodes, since the store's path caches hold 20,000 paths. It now walks the map as the
store holds it (`peek`) and reads only the aliases (`aliases`) through the store: a change paints in about 90 ms.

## Rules and Constraints

- The board is built from catalog components and commands only; no component, controller or CSS for the showcase.
- Every notation is in exactly one field (`FIELDS`); the build throws otherwise.
- A key on the board is never a node word; the viewport's id (`shapeBoard`) must not be any shape's key, or `#` targets
  stop resolving.
- The assembled board stays under the 16 MiB document limit and its nodes under `MAX_NODES`; `ui_validate` and the runtime refuse it
  otherwise (the runtime stays on "Loading...").

## As built

- `stateui-app/src/core/limits.ts`: `MAX_NODES` 10000 (`limits.test.ts`); `assemble/assembleApp.ts`: composed trees
  without `exposes` (`assemble.test.ts`).
- `stateui-mcp/scripts/shapes/showcase.mjs`: `SHOWCASE_APP`, `FIELDS`, `boardDrawing`, `shapeShowcase`;
  `showcase.d.mts`; `buildShapeSeed.mjs` builds the one app.
- `stateui-2d/seed`: the board app in place of the eight.
- `state/src/Store.ts`: `aliases` and `peek` (`Links.test.ts`); `stateui-2d/src/drawing/tree.ts`: the `aliases` option
  (`tree.test.ts`); stateui-components `drawing.controller.ts` reads the stored map.
- Tests: stateui-mcp `test/shapes.test.ts` (one app; every shape drawn once; a frame per notation; the board and the
  controls screens), `test/showcase.test.ts` (the board installs and validates); statenet-server
  `src/server/startEdge.test.ts` (the home lists the board).
