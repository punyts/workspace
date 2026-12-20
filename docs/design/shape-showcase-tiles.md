# Shape showcase tiles and the engineering shape sets

Status: built; the tiles were replaced by the board (2026-12-13)

Asked for on 2026-12-12: "If you look at the shape showcase in the browser, you'll see there is a lot of top and bottom
whitespace. Is this one svg element with all of the shapes? Let's use stateui to build this, making each shape it's own
component that can be selected. Also, there are a lot of diagraming shapes. Let's build some more shapes that aren't
diagramming; complex shapes, engineering/schematic shapes mechanical and electrical." The owner chose all four new
families: mechanical, fluid power, electronics and complex shapes (owner, 2026-12-12).

## Design

The tiles and the six apps that held them were replaced by one board (`shape-showcase-board.md`).

**New shape sets** (`stateui-mcp/scripts/shapes/`, the universal org, released with the others):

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

## As built

- `stateui-mcp/scripts/shapes/mechanical.mjs`, `fluidpower.mjs`, `electronics.mjs`, `geometry.mjs`: the four sets,
  102 shapes (489 in the org); `index.mjs` lists them; `slots.mjs` gives each its slots; `kit.mjs` keeps each
  shape's `title` on its part (not stored in the seed).
- `stateui-2d/seed`: the new shapes, and their four bundles.
- Tests: stateui-mcp `test/shapes.test.ts` (22 notations, the seed is the build).
