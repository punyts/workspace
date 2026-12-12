# Connectors, routing, arrangement and snapping in stateui-2d

Status: designed (2026-12-11).

Asked for on 2026-12-08, with the shapes org: "We can include a whole library of shapes, beyond the primitives." The
shapes org shipped its 405 shapes with anchors and left "connectors that follow their shapes, routing and automatic
layout" to a 2D library ([shapes-org.md](shapes-org.md)). Asked on 2026-12-11, once stateui-2d existed: "Design them".

## Design
Today an agent joins two shapes by working out `x + ax × sx` for each end and writing a `line`; the line stays where it
was when a shape moves, and every position in a diagram is the agent's arithmetic. This design adds four things, all
pure code in stateui-2d that runs the same in the browser and in Node, so a preview, a screenshot and a test agree:

1. a `connector` shape that names the shapes it joins, not points;
2. routes for it: straight, orthogonal around other shapes, or curved;
3. `arrange` on a `drawGroup`, which places its shapes from the connectors among them;
4. snapping while a person drags: to a grid, to other shapes' edges and centres, and a connector's end to an anchor.

### Anchors move into the tree
The anchors of a shape are now a `drawGroup` property, `anchors`, set on the shape's `body` group. Anchors written there
are in the group's own units, so `children.body.scale` applies to them through the group's transform, as it does to the
outline. That removes the formula from the guide, and an anchor of any group works, not only a shape's. `anchorsProblem`
validates the property. `ComposedPart.anchors` and the `anchors` input of `ui_composed_write` are removed, and the shapes
build writes each shape's anchors into its body group.

Each anchor has a direction, the way a line leaves it. The direction comes from the anchor's position: the side of the
outline's bounds it is nearest (`n`, `e`, `s`, `w`), or `[x, y, angle]` for an anchor on a slant (a gateway's corner).

### The connector
`connector` is a new shape kind (stateui-components, `graphics`, package `graphics`), drawn only inside a `drawing`:

```json
{ "component": "connector",
  "from": { "shape": "review", "anchor": "e" },
  "to": { "shape": "pool.children.approve" },
  "route": "orthogonal",
  "end": "filled",
  "_label": "yes",
  "stroke": "{color.border.strong}" }
```

- `from` and `to` are each a shape reference, `{ shape, anchor }`, or a point `[x, y]` in drawing units. `shape` is a key
  path from the drawing's `children` (`review`, `pool.children.approve`, `nodes.<record key>` for a copy of a
  `drawRepeat`). An `anchor` that is absent or `auto` picks the anchor pair that gives the shortest route with the
  fewest bends; a shape with no anchors is joined at the edge of its bounds, towards the other end.
- `route` is `straight` (the default), `orthogonal` or `curved`. `waypoints`, a list of points, makes a route pass
  through them in order.
- `start` and `end` are line ends from a closed list: `none` (the default for `start`), `open`, `filled`, `hollow`,
  `diamond`, `hollowDiamond`, `circle`, `crowOne`, `crowMany`, `crowZeroOne`, `crowZeroMany`. The connector draws them
  itself, rotated to the route's last segment and in its stroke colour, so the lines notation of the shapes org is
  removed.
- `_label` is drawn on the route at `labelAt` (0 to 1 along it, default 0.5), on a backdrop of the drawing's surface.
- A reference that names no shape is a validation error (`SUI-DRAW-CONNECT`, naming the connector's path and the key
  path); one inside a `drawRepeat` binding, which is known only at run time, is reported once by the drawing and the
  connector is not drawn.

`resolveConnectors` (`src/connect/`) runs after `readShapeTree` and `expandRepeats` and before the renderer. It finds each
end with `locateShape`, carries its anchors through the group transforms (`geometry.ts`), routes it, and replaces the
connector with a `drawGroup` of a `path`, its ends and its label. The renderers and the chart's feeder are unchanged; a
connector keeps its node's path as its id, so presses, hovers and `boundsOf` work as for any shape.

### Routes
- **Straight**: one segment from anchor to anchor, through any waypoints.
- **Orthogonal**: horizontal and vertical segments. A route leaves each anchor along its direction for a margin, then a
  shortest path with a bend penalty runs over the orthogonal visibility graph of the obstacles: the bounds, grown by the
  margin, of the drawing's other shapes, not counting the two ends and the groups that hold them. Segments of different
  connectors that would overlap in one channel are spread `spacing` apart. A route that finds no path falls back to an
  elbow and the drawing reports it once.
- **Curved**: a cubic Bézier with control points along each anchor's direction, a third of the distance out.

Routing is deterministic: the same tree gives the same paths, ties broken by children order. A drawing routes at most
`MAX_ROUTED_CONNECTORS` (500) connectors around obstacles; past that, orthogonal connectors take elbows and the
validator warns.

### Arrangement
`arrange` on a `drawGroup` places its children from the connectors whose two ends are among them:

- `{ "kind": "layered", "direction": "down" }`: the layered (Sugiyama) method, for flowcharts, processes and
  dependency graphs: cycles broken by reversing the fewest edges, layers by longest path, crossings reduced by barycentre
  sweeps, coordinates by aligning each shape with its median neighbours. `direction` is `down`, `right`, `up` or `left`.
- `{ "kind": "tree" }`: `layoutTree`, which stays in `src/diagram/` and now also serves `arrange`.
- `{ "kind": "grid", "columns": 4 }` and `{ "kind": "circle" }`.
- `gap` and `layerGap` set the spacing; each child's size is its bounds.

An arranged group's children take their places from the arrangement: their own `x` and `y` are ignored, and the
validator warns when one is also `draggable`. Connectors in an arranged group default their anchors to the sides that
face along `direction`. A data-driven diagram is then a `drawRepeat` of shapes and a `drawRepeat` of connectors whose
`from` and `to` are bound to the records, with no coordinates anywhere.

To lay a diagram out once and then edit it by hand, the node-command `arrange` on a drawing group runs the arrangement
once and writes each child's `x` and `y`; the group keeps no `arrange` property. An agent runs it through `ui_command`.

### Snapping
`snap` on the `drawing`: `{ "grid": 10, "shapes": true }`.

- `grid` rounds a dragged shape's position to multiples of it, and an arrow key moves one grid step (Shift, ten).
- `shapes` aligns a dragged shape's edges and centre with the other shapes' within 6 CSS pixels and draws the guide
  lines while the drag lasts. The guides are the renderer's own overlay, never shapes and never state.
- A connector's end that is a point, on a connector with `interactive: true` and `draggable: "both"`, drags like a
  shape; dropped within 12 CSS pixels of an anchor, it snaps to it and the feeder writes `{ shape, anchor }` to `from` or
  `to`. The drawing raises `connect` with `{ connector, end, shape, anchor }`, after the write.

While a shape is dragged, `createShapeDrag` re-resolves the connectors that touch it each frame from `withPosition`, so
they follow it; nothing is written until the release, as now.

## Rules and Constraints
- stateui-2d stays free of `@punyts/stateui-*` beyond `@punyts/stateui-app/core`; routing, arrangement and snapping are
  pure functions with Node tests, and the renderers only draw what they are given.
- Connectors and arrangement never write during a render. Only a release (a drag, an end dropped on an anchor) and the
  `arrange` command write, through the feeder.
- Line ends, routes, arrangement kinds and directions are closed lists. Colours are theme tokens or the drawing's
  literals, as for every shape.
- Routing and arrangement are deterministic and bounded: no randomness (no force layout), and the limits above.
- The code ships in the `graphics` runtime package with the drawing; `test/bundleSize.test.ts` counts it.

## Pieces
- stateui-2d: `src/connect/` (`endpoints.ts`, `routes/{straight,orthogonal,curved}.ts`, `ends.ts`, `label.ts`,
  `resolveConnectors.ts`), `src/diagram/` (`layered.ts`, `grid.ts`, `circle.ts`, `arrange.ts` beside `layoutTree.ts`),
  `src/drawing/snap.ts`; `drag.ts` re-resolves connectors during a drag and drags connector ends.
- stateui-app: `anchors` as a `drawGroup` property and the `connector` and `arrange` validation; `ComposedPart.anchors`
  removed; `SUI-DRAW-CONNECT` in the error catalog; the `connect` event and the `arrange` node-command.
- stateui-components: the `connector` component; `anchors` and `arrange` on `drawGroup`; `snap` on `drawing`, whose
  controller runs `resolveConnectors` and handles `connect`; a showcase example (a small arranged process).
- statenet: the guide topic `drawing-shapes` rewritten for connectors and `arrange`; `anchors` removed from
  `ui_composed_write`.
- stateui-mcp: the shapes build writes anchors into each body group and drops the lines notation (387 shapes); the
  sheets draw each notation's shapes joined by connectors.
