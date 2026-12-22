# The 2D game loop: bodies in a drawing

Status: built (2026-12-21).

Asked for on 2026-12-21, choosing how the `game2d` archetype works ([build-archetypes.md](build-archetypes.md)):
"Build a 2D loop". The alternatives were a turn-based game on a drawing with machines, or a `scene3d` seen from above.

## Why
The game loop ([stateui-game-loop.md](stateui-game-loop.md)) runs only in `scene3d`. A 2D game (a paddle and a ball,
a platformer, a top-down maze, falling blocks) today needs WebGL, a camera and 3D nodes for a flat picture, and the
agent reads eleven 3D topics to build it. A `drawing` already has shapes with `x` and `y`, `interactive`, `draggable`,
`transition` and `drawRepeat` copies linked to records. What it lacks is motion by speed, held keys and contacts.
[stateui-game.md](stateui-game.md) planned this: "bodies in a 2D `drawing` (stateui-2d's drawing running the same world
with `z` fixed)".

## The design

### The same world, read in 2D
- `PlayWorld` stays the one step. A 2D body is a body of the world with position `[x, -y, 0]`, velocity `[vx, -vy, 0]`
  and a box of half depth `FLAT_HALF` (0.001) at z 0. The reader turns y around, so the world's up is the screen's up
  and `top`, `bottom` and gravity read as in 3D. The world takes `axes: 2`: z never splits a step and is never a
  contact side, so only x and y decide a contact.
- `SceneLoop` takes a **reader**, the part that knows a dimension: which nodes are bodies, a body's box or radius, how
  its position and velocity are read from and written to the node, and how a contact side is named. `scene3d` passes
  the 3D reader (what `SceneLoop` does now); `drawing` passes the 2D reader. The loop, the frame, the held keys, the
  writes at contact, rest and stop, and logic's writes taken up while running are shared.
- `PlayBounds` holds an optional range per axis (`x`, `y`, `z`), so a 2D body is kept on both axes of the board and a
  3D body on x and z as now.

### A drawing plays
- `drawing` has `play`: `{ running, gravity }`, as `scene3d` has. `gravity` is `[x, y]` in drawing units per second
  squared; y points down, as the drawing's does. Its default is `[0, 2h]`, where h is the height of the `viewBox`: a
  body dropped from the top falls the whole drawing in about one second, whatever units the drawing uses.
- While running, the drawing steps at 60 a second and hands its renderer (SVG or canvas) each frame's tree through
  `update`, as it does on a change of state. Nothing is written to the store per frame.
- `data-play="moving"` marks the drawing while bodies move, so `ui_interact`'s wait for rest covers it with no change.

### Bodies
- Every 2D shape gets `velocity` (`[vx, vy]`, units per second) and `body` (`control`, `falls`, `solid`, `onContact`,
  as in 3D, with `control` vectors of two numbers), in the shapes' `interaction` partial. A `rect`, `circle`,
  `ellipse`, `polygon`, `polyline`, `path`, `drawText`, `drawImage` or `drawGroup` with a `body` is a body. A `line`
  and a `connector` are not.
- Its position is its `x` and `y` properties, the ones a drag writes. Its box is the shape's bounds in its parent's
  space (`shapeBounds`: its geometry through its `scale` and `rotate`). A `circle`, or an `ellipse` with equal radii and
  even scale, collides as a circle.
- A `drawRepeat` copy whose row has a `body` is a body keyed by its record, written through its `"<-x": "$row.x"` and
  `"<-y": "$row.y"` links. As in 3D, a copy that may move with no such links is not a body (`SUI-RUN-DRAW`).
- `bounds` (`{ x, y, width, height }`, the drag's own) keeps the body on the board; reaching a side is a contact with
  `with: "bounds"`.
- Sides are named as the screen shows them: `left`, `right`, `top` (toward -y) and `bottom` (toward +y). The reader
  turns the world's y sides around.

### Contacts, keys and logic
- `contact` joins the shape events (`press`, `hover`, `dragEnd`, `connect`, `drop`) with
  `{ shape, key, with, repeat?, side }`, written to `$.raised.<shape path>.contact`. Positions and velocities are
  written before it is raised, as in 3D.
- The drawing takes the keys its bodies' `control` names, and `keys` (the closed list `SCENE_KEYS`) raises `key`, as
  `scene3d` does. While the game runs, a control key moves its body and not a draggable shape's arrow-key nudge.
- Logic changes a running game with ordinary writes: `set` `velocity` (a jump, a serve) or `x` and `y`.

### The tools
- A guide topic `drawing-play` (play, bodies, copies, contacts, keys, trying a game), the pointer of the `game2d`
  archetype. `scene3d-play` stays as it is.
- `ui_interact`'s `hold` works on a drawing: focus it, `key` ArrowRight with `hold`.
- The showcase's `circle` card is a short 2D game: Space starts it (`keys` and `on.key`), a ball bounces in `bounds`
  off two solid circles and a paddle the arrow keys move. The `example` repo that held the 3D game left the workspace,
  so the showcase holds this one.

### Limits
The world's: 256 moving bodies, 5,000 solids, speeds capped at 1,000 units a second. Past them the drawing does not
play and reports `SUI-RUN-DRAW` with the count.

## Rules and Constraints
- Nothing is written to the store per frame: only at a contact, at rest and when the game stops.
- stateui-game stays DOM-free with no `@punyts/*` dependency; the 2D reader reads shapes by structure, and the drawing
  passes it `shapeBounds` as the 3D scene passes `measure`.
- One step for both dimensions: no 2D copy of `PlayWorld`.
- A drawing that is not `running` behaves exactly as before.
- Key, side and response vocabularies stay closed lists.

## As built
- stateui-game: `src/reader.ts` (`PlayReader`, `scene3dReader`, `drawingReader`, `FLAT_HALF`); `src/loop.ts` takes
  `reader` instead of `measure` and writes a body's properties by name; `src/world.ts` (`PlayBounds` per axis,
  `PlayRange`, `axes`). Tests: `src/reader.test.ts` (the 2D reader and a circle falling onto a floor),
  `src/world.test.ts`.
- stateui-2d: `SHAPE_PROPERTIES` lists `velocity` and `body` (`src/drawing/tree.ts`).
- stateui-components: `src/shared/shape/interaction.json` (`velocity`, `body`, event `contact`; `bounds` for every
  shape); `drawing.state.json` (`keys`, `play`, event `key`); `drawing.controller.ts` runs `SceneLoop` with
  `drawingReader`, takes the keys and raises `contact` and `key`; `scene3d.controller.ts` passes `scene3dReader`.
  Tests: `test/composites/drawing-play.browser.test.ts`, `test/graphics.test.ts`.
- statenet: the guide topic `drawing-play` (`src/stateui/infrastructure/mcp/guide.ts`). stateui-mcp: the topic pinned
  in `src/infrastructure/mcp/instructions.test.ts` and `test/toolSet.test.ts`; the `circle` card in
  `showcase/examples/graphics.json` and the rebuilt showcase seed (`test/showcase.test.ts`).
