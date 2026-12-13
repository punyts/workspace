# Shape showcase tiles and the engineering shape sets

Status: built

Asked for on 2026-12-12: "If you look at the shape showcase in the browser, you'll see there is a lot of top and bottom
whitespace. Is this one svg element with all of the shapes? Let's use stateui to build this, making each shape it's own
component that can be selected. Also, there are a lot of diagraming shapes. Let's build some more shapes that aren't
diagramming; complex shapes, engineering/schematic shapes mechanical and electrical." The owner chose all four new
families: mechanical, fluid power, electronics and complex shapes (owner, 2026-12-12).

## Design

**Tiles.** A notation screen was one `drawing` holding every shape on a sheet of fixed 240 × 200 cells. Shapes are drawn
at most at their own size, so a 40-unit event sat in a cell five times its height. Each notation screen is now a
wrapping row of tiles, one per shape, built from StateUI components: a tile is an interactive `card` titled with the
shape's name, holding a small `drawing` whose viewBox is the shape's own bounds (at least 120 × 80 units, so a tiny
shape is not blown up), with the shape placed at its centre. The tiles wrap to the width (`row` with `wrap`, each tile
`basis: 9rem`, `grow: 1`, `maxWidth: 14rem`); the drawing's height is a node theme value, so every tile has the same
height.

**Selection.** Pressing a tile selects it: the press sets the screen's details card's `_title` to the shape's title, its
`_subtitle` to the component name and its markdown to what the shape is (its summary, colour slot, size and anchors,
and how a drawing places it). A card's `selected` is a boolean, not an expression, so each notation screen has one rule
(`rules.select-<notation>`, `runs: "browser"`) that, when the details subtitle changes, sets every tile's `selected`
to whether the component name is its own; titles are not unique (thinking has four "Idea" notes). The press writes the
screen in the page, so the rule runs in the browser. The details card sits above the tiles and says "Pick a shape"
until one is picked. A tile's key is its shape's last name, with `Shape` after a node word (`componentShape`), since a
node's own keys share its children's object.

**Apps.** A tile costs three nodes (card, drawing, shape) where the sheet cost two, and an app document holds at most
2000 nodes counting the composed shape trees, so the notations are shared among six apps: software and process, electrical and electronic (electrical,
electronics, logic, network), mechanical and plant (mechanical, fluid power, P&ID, complex shapes), places, people
and planning, and the clip art and the infographics and subjects apps (`clip-art-shapes.md`). The largest, software, has 669 screen nodes and 122 shapes.

**New shape sets** (`stateui-mcp/scripts/shapes/`, the shapes org, released with the others):

- `mechanical` (31): machine elements in the style of ISO 3952 kinematic symbols and engineering drawings: gears, rack,
  springs, bearings, shaft, pulleys and belt, chain sprocket, cam and follower, piston and crank, couplings, clutch,
  brake, fasteners, weld and surface-finish marks, datum and centre marks.
- `fluidpower` (26): ISO 1219 hydraulic and pneumatic symbols: pumps and motors (fixed and variable), compressor, cylinders,
  directional valves, check, relief and flow-control valves, filter, accumulator, reservoir, pressure gauge, cooler,
  heater, lines.
- `electronics` (19): what electrical does not have: MOSFETs, JFET, op-amp, comparator, photodiode, phototransistor,
  thermistor, varistor, crystal, Schottky diode, relay contacts, transformer with core, integrated circuit package,
  connectors, test point, regulator.
- `geometry` ("Complex shapes", 26): stars and a burst, regular polygons, trapezoid, block arrows, chevron,
  callouts and a thought bubble, banner, plaque, gear outline, cloud, heart, cross, crescent, lightning bolt, ring, cube,
  teardrop.

Each set has a default diagram slot (`slots.mjs`) like the other notations, so the colour schemes colour them.

## Rules and Constraints

- A shape is drawn only from the kit's primitives and theme roles; no literal colour.
- Tiles, details and selection are built from catalog components and commands; no component, controller or CSS is
  written for the showcase.
- Every notation is in exactly one showcase app, and every app stays under the node limit (`ui_validate` refuses it).

## As built

- `stateui-mcp/scripts/shapes/mechanical.mjs`, `fluidpower.mjs`, `electronics.mjs`, `geometry.mjs`: the four sets,
  102 shapes (489 in the org); `index.mjs` lists them; `slots.mjs` gives each its slots; `kit.mjs` keeps each
  shape's `title` on its part (not stored in the seed).
- `stateui-mcp/scripts/shapes/showcase.mjs`: `tilesOf` (the details card and the tiles), `selectionOf` (the rule),
  `sizeOf`, `SHOT_WIDTH`; four `SHOWCASES`, `shape-showcase-mechanical` new. `buildShapeSeed.mjs` writes each
  app's logic and screenshots at `SHOT_WIDTH`.
- `stateui-2d/seed`: the new shapes, their four bundles and the four showcase apps.
- Tests: stateui-mcp `test/shapes.test.ts` (22 notations, the seed is the build), `test/showcase.test.ts` (the four
  apps install and validate); statenet-server `src/server/startEdge.test.ts` (the home lists the four apps).
