# Connectors, routing, arrangement and snapping in stateui-2d

Status: built (2026-12-11).

Asked for on 2026-12-08, with the universal org: "We can include a whole library of shapes, beyond the primitives." The
universal org shipped its shapes with anchors and left "connectors that follow their shapes, routing and automatic
layout" to a 2D library ([shapes-org.md](shapes-org.md)). Asked on 2026-12-11, once stateui-2d existed: "Design them",
then "Build it".

## Design
Before this, an agent joined two shapes by working out `x + ax × sx` for each end and writing a `line`; the line stayed
where it was when a shape moved, and every position in a diagram was the agent's arithmetic. This design adds four
things, all pure code in stateui-2d that runs the same in the browser and in Node, so a preview, a screenshot and a test
agree:

1. a `connector` shape that names the shapes it joins, not points;
2. routes for it: straight, orthogonal around other shapes, or curved;
3. `arrange` on a `drawGroup`, which places its shapes from the connectors among them;
4. snapping while a person drags: to a grid, to other shapes' edges and centres, and a connector's end to an anchor.

### Anchors are in the tree
The anchors of a shape are a `drawGroup` property, `anchors`: `{ <name>: [x, y] | [x, y, angle] }`, at most 32, in the
group's own units. The shapes build sets them on each shape's `body` group, so `children.body.scale` and the shape's
`rotate` apply to them through the group transforms, as they do to the outline. Any group can have anchors, not only a
shape's. The `anchors` validator (`anchorsProblem`) checks the property. `ComposedPart.anchors` and the `anchors` input
of `ui_composed_write` are gone.

Each anchor has a direction, the way a line leaves it: `angle` in degrees (0 east, 90 south) when given, else the side
of the group's bounds the anchor is nearest (`n`, `e`, `s`, `w`), turned by the group's transform. A shape found without
anchors (a group with none, or a primitive) has the midpoints of its bounds' sides, named `n`, `e`, `s` and `w`.

### The connector
`connector` is a shape kind (stateui-components, `graphics`, package `graphics`), drawn only inside a `drawing`, a
`drawGroup` or a `drawRepeat` row. It has the paint and interaction properties, not the transform ones:

```json
{ "component": "connector",
  "from": "review", "fromAnchor": "e",
  "to": "pool.children.approve",
  "route": "orthogonal",
  "end": "arrowFilled",
  "_label": "yes" }
```

- `from` and `to` are each a key path from the drawing's `children` (`review`, `pool.children.approve` or
  `pool.approve`, `nodes.<record key>` for a copy of a `drawRepeat`) or a point `[x, y]` in drawing units. Being plain
  strings, they link: a `drawRepeat` row of connectors writes `"<-from": "$row.from"`.
- `fromAnchor` and `toAnchor` name an anchor; absent or `auto` picks, of every pair of anchors the ends allow, the pair
  with the shortest way between the points the route leaves them at, plus a bend's worth for each end that faces away.
  A straight connector to a shape with no anchors meets its bounds on the line between the two ends.
- `route` is `straight` (the default), `orthogonal` or `curved`. `waypoints` (at most 32 points) makes a route pass
  through them in order.
- `start` and `end` are line ends from a closed list (`none`, `arrowOpen`, `arrowFilled`, `arrowHollow`,
  `arrowStealth`, `diamondFilled`, `diamondHollow`, `circle`, `dot`, `bar`, `one`, `many`, `oneOrMany`, `zeroOrOne`,
  `zeroOrMany`, `cross`, `halfArrow`, `socket`, `ball`); `start` defaults to `none`, `end` to `arrowFilled`. The
  connector draws them in its stroke, scaled with `strokeWidth` and turned to the route's last segment, and trims the
  line so it stops at a closed end. The lines notation of the universal org is removed.
- `_label` is drawn on the route at `labelAt` (0 to 1 along it, default 0.5) on a backdrop in the connector's `fill`
  (the drawing's surface by default). It is the connector's accessible name too.
- An end written as a key path that names no shape of the drawing, or an anchor its shape lacks, is a validation error
  (`SUI-STATE-CONNECT`). A linked or templated end, and one into a `drawRepeat`, are known only at run time: the
  renderer reports such a connector once (`SUI-RUN-DRAW`) and leaves it out.

`resolveConnectors` (`src/connect/`) runs in the renderers, after the feeder's `readShapeTree` and `expandRepeats`. It
finds each end (`findTree`), carries its anchors through the group transforms (`geometry.ts`), routes it, and replaces
the connector with a `drawGroup` at the connector's path: a `path` (`<connector>.line`), the end marks
(`<connector>.start`, `<connector>.end`) and the label (`<connector>.label`), in the coordinates of the group the
connector is in. The drawn group keeps `interactive`, `_label`, `opacity`, `hidden` and `draggable`, and carries
`follows` (the paths of the shapes it joins) and `ends` (its two end points in drawing units). Presses, hovers and
`boundsOf` work as for any shape.

### Routes
- **Straight**: one segment from end to end, through any waypoints.
- **Orthogonal**: horizontal and vertical segments (`routes/orthogonal.ts`). A route leaves each anchor along its
  direction for a margin of 12 units, then a shortest path with a bend penalty runs over the orthogonal visibility graph
  of the obstacles: the bounds, grown by the margin, of the drawing's shapes (a group with anchors counts whole; lines,
  polylines and connectors do not count), not counting the shapes at the two ends, the groups that hold them and those
  whose bounds hold an end's centre. Overlapping segments of different connectors are spread 6 units apart (`nudge`).
  A route that finds no path takes an elbow.
- **Curved**: a cubic Bézier with control points along each anchor's direction, a third of the distance out; through
  waypoints, a Catmull–Rom spline.

Routing is deterministic: the same tree gives the same paths. A drawing routes at most `MAX_ROUTED_CONNECTORS` (500)
connectors around obstacles; past that, orthogonal connectors take elbows.

### Arrangement
`arrange` on a `drawGroup` places its children (a repeat's copies among them; connectors are not placed) from the
connectors among them (`src/diagram/arrange.ts`):

- `{ "kind": "layered", "direction": "down" }`: the layered method (`layered.ts`), for flowcharts, processes and
  dependency graphs: cycles broken, layers by longest path, crossings reduced by median sweeps, places in a layer by a
  least-squares fit. `direction` is `down` (the default), `right`, `up` or `left`.
- `{ "kind": "tree" }`: `layoutTree`, each shape's parent the `from` of the first connector to it; it runs right.
- `{ "kind": "grid", "columns": 4 }` and `{ "kind": "circle" }`.
- `gap` and `layerGap` set the spacing; each child's size is its bounds.

An arranged group's children take their places from the arrangement, inner groups first: each moves so its bounds start
where the arrangement puts them (the change of `x` and `y` solved through the shape's own rotate and scale and those
of the repeat it is a copy in), and loses `draggable`; the validator warns when one is draggable
(`SUI-STATE-ARRANGE`). Connectors of a layered or tree group whose anchors are `auto` prefer the sides that face along
the direction (down: `s` to `n`). A data-driven diagram is a `drawRepeat` of shapes and a `drawRepeat` of connectors
whose `from` and `to` are linked to the records, with no coordinates anywhere.

To lay a diagram out once and then edit it by hand, the drawing's command `arrange`
(`{ group, kind, direction, gap, layerGap, columns }`, `group` a key path, absent for the drawing's own children) runs
the arrangement once and writes each child's `x` and `y`, through its links for a repeat copy. An agent runs it with
`ui_command`.

### Snapping
`snap` on the `drawing`: `{ "grid": 10, "shapes": true }` (`src/drawing/snap.ts`).

- `grid` rounds a dragged shape's position, in drawing units, to multiples of it, and an arrow key moves it to the next
  grid line (Shift, the tenth).
- `shapes` aligns a dragged shape's edges and centre with the other shapes' within 6 CSS pixels, before the grid, and
  draws dashed accent guide lines while the drag lasts. The guides are shapes the renderer adds to what it draws
  (paths under `#guide`), never state.
- A connector with `interactive: true` and `draggable: "both"` drags by its ends: a press within 24 CSS pixels of an end
  takes it. Dropped within 12 CSS pixels of an anchor, the end snaps to it and the drawing writes the shape's key path to
  `from` or `to` and the anchor to `fromAnchor` or `toAnchor`; dropped elsewhere it writes the point and `auto`. A connector does not move by arrow keys, and its line takes presses
on its stroke only. The
  drawing then raises `connect` with `{ shape, key, x, y, end, target, anchor }`.

Anchors to snap to and shapes to align with are found where the arrangement draws them. While a shape is dragged, the
renderer resolves the tree again on each move, so the connectors that follow it move with
it; nothing is written until the release.

## Decisions
- `from` and `to` are key-path strings or points, with the anchors in their own properties, so a repeat row links them
  to record fields; the first design's `{ shape, anchor }` objects could not be linked field by field.
- The core runtime package's gzip gate went from 254,500 to 256,000 bytes for the validator, error codes and catalog
  entries this adds, and the components bundle's measure to 385,483 for the connector code the drawing's renderers
  import.
- Seed 6 was rebuilt from empty, so the shapes stay at 1.0.0: moving the anchors into the tree would otherwise have
  released each shape as 2.0.0. Nothing links them yet.

## Rules and Constraints
- stateui-2d stays free of `@punyts/stateui-*` beyond `@punyts/stateui-app/core`; routing, arrangement and snapping are
  pure functions with Node tests, and the renderers only draw what they are given.
- Connectors and arrangement never write during a render. Only a release (a drag, an end dropped) and the `arrange`
  command write, through the drawing's controller.
- Line ends, routes, arrangement kinds and directions are closed lists. Colours are theme tokens or the drawing's
  literals, as for every shape.
- Routing and arrangement are deterministic and bounded: no randomness (no force layout), and the limits above.
- The code ships in the `graphics` runtime package with the drawing; `test/bundleSize.test.ts` counts it.

## As built
- stateui-2d: `src/connect/endpoints.ts` (finding shapes, anchors and their directions, obstacles), `ends.ts` (the line
  ends), `routes/orthogonal.ts` (the router, `elbow`, `nudge`), `resolveConnectors.ts` (`resolveConnectors`,
  `resolveDiagram`, the curved route, trimming, the label); `src/diagram/layered.ts` (`layered`, `grid`, `circle`) and
  `arrange.ts` (`arrangeShapes`, `arrangedPositions`); `src/drawing/snap.ts`; the `connector` kind, `follows` and `ends`
  in `tree.ts`; `drag.ts` snaps, drags connector ends and calls `onConnect`; `svgRenderer.ts` and `canvasRenderer.ts`
  run `resolveDiagram` on each update, frame and drag move and draw the guides; `connect` among the shape events in
  `render.ts`. Tests: `connect/resolveConnectors.test.ts`, `connect/routes/orthogonal.test.ts`,
  `diagram/layered.test.ts`, `diagram/arrange.test.ts`, `drawing/snap.test.ts`.
- stateui-app: `core/shape/anchors.ts` (`anchorsProblem`, moved from `convention/`) and the `anchors` validator;
  `validate/connectors.ts` (`SUI-STATE-CONNECT`, `SUI-STATE-ARRANGE`); `ComposedPart.anchors` removed; the core gate in
  `runtime-bundle/build.ts`. Tests: `shape/anchors.test.ts`, `validate/connectors.test.ts`.
- stateui-components: `components/atoms/connector/`; `anchors` and `arrange` on `drawGroup`; `snap`, the `arrange`
  command and the `connect` event on `drawing`, whose controller writes a dropped end (`onConnect`) and runs `arrange`.
  Tests: `test/atoms/connector.browser.test.ts`, `test/graphics.test.ts`, `test/catalog.test.ts`,
  `test/bundleSize.test.ts`.
- statenet: the guide topics `drawing` and `drawing-shapes` (`guide.ts`); `anchors` removed from `WriteComposed` and
  `ui_composed_write`; seeds 3 (the showcase) and 6 (the shapes) rebuilt.
- stateui-mcp: the shapes kit writes anchors onto each body group, the lines notation removed (387 shapes in 18
  notations); a connector example in `showcase/examples/graphics.json`. Tests: `test/shapes.test.ts`,
  `test/libraryTake.test.ts`, `test/composedTools.test.ts`, `StateUiComponentCatalog.test.ts`.
