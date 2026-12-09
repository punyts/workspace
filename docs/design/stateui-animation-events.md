# Animation events, layers and the pieces a character needs

Status: built (2026-12-08).

Asked for on 2026-12-08, after Rex ran, jumped and stopped on timers worked out in logic: "Have we learned of anything
else we need to add to the 3D library", then, of the list of gaps, "Do all of it", and "You can use performance api for
clock".

## Design

Rex's logic carried what the renderer knew: it timed each leap from the run's start in milliseconds of the day sliced
out of `now()`, kept a 128-row circle table to find where the walk had him when Stop was pressed, swapped his whole clip
to tuck his legs, and held the obstacles twice (as data for `route` and as nodes). Each piece below hands that back to
the place that knows it.

- **Markers.** A `keyframes` key takes `event: "<name>"`. The node raises `marker` `{ marker, at }` as its animation
  passes the key, each cycle of a loop. The animations module finds the keys passed between two frames, so a long frame
  raises each one once.
- **Settle.** A node whose `keyframes` or `path` is replaced, taken off or ends raises `settle` with its `position`,
  `rotation` and `scale` at that moment. A rule copies them into state: Stop keeps the character where the walk had him.
- **Layers.** `layers` on a node plays named animations over its `animate`, each on its `bones` at a `weight`, fading
  in and out over its `blend`; one played once holds its last key until taken off. The leap is a leg layer over the run.
- **Math and a clock.** `sin`, `cos`, `atan2` (in degrees, as `rotation` is) and `sqrt` join the logic functions;
  `nowMs()` reads the Performance API (`timeOrigin + now()`), which browsers and Node both have, so the logic core needs
  neither's code.
- **Route over the scene.** `route` takes mesh nodes and groups of them as obstacles, sized from primitive geometry,
  position and scale, and marks each jump's keys `takeoff` and `land`. A run's duration is its length over a speed.
- **Overlap.** Asked for on 2026-12-08, after "Do we have hit detection?": "Add a mesh overlap check to logic".
  `overlaps(a, b)` and `hits(a, nodes)` test nodes as boxes along the axes of the space they share, each built from
  the geometry as drawn (a custom one from its vertices) and its children, then turned, scaled and moved. A point or a
  box may stand in for a node. The game loop's solid bodies stay the hit detection of a running game; this one is for
  rules, which see the nodes as state holds them.

## Rules and Constraints

- Events are raised only while motion is not reduced; the store is never written per frame.
- A marker name is a letter, then letters, digits, `-` or `_`, at most 40; a bad one is left out.
- At most four layers on a node. Rotation is not weighed in a route obstacle's footprint.
- An overlap reads at most 64 nodes a side and `hits` checks at most 64; touching faces do not overlap. It does not
  see where an animation draws a node.
- The runtime chunk's gzip gate grows by a measured constant per piece (owner, 2026-12-07): this one 1,241 bytes.

## As built

- `stateui-3d/src/animate.ts`: `Keyframe3d.event`, `Animation3dEvent`, `createAnimations3d(scheduler, onEvent)`,
  `readLayers3d`, `layerProperties3d`, `MAX_ANIMATION_LAYERS`. `src/scene3d.ts` raises `marker` and `settle` as
  `Scene3dEvent`s. Tests: `src/animate.test.ts` ("markers and settle", "layers"); gate in
  `runtime-chunk/build.test.ts` (`ANIMATION_EVENTS_GZIP_BYTES`).
- `stateui-components`: `src/shared/shape/interaction3d.json` (events), `motion3d.json` (`blend`, `layers`),
  `src/shared/scene3d/tree.ts`, the scene3d controller. Tests: `test/graphics3d.test.ts`,
  `test/composites/scene3d-animate.browser.test.ts`.
- `stateui-app/src/core/logic/values.ts` (`sin`, `cos`, `atan2`, `sqrt`, `nowMs`), `route.ts` (`geometryFootprint`,
  node and group obstacles, merged jumps, `takeoff` and `land`) and `overlap.ts` (`overlaps`, `hits`, `geometryBox`).
  Tests: `hostFunctions.test.ts` ("math and the clock"), `route.test.ts`, `overlap.test.ts`.
- `statenet/src/stateui/infrastructure/mcp/guide.ts`: the `scene3d-travel` topic.
- Rex (`dog-studio`, owner data): one run transition timed `length * 340 + 250` ms; `takeoff` sets the leap layer,
  `land` clears it, `settle` (ended) stands him; Stop sets a resting trail and the `stopped` rule copies `settle`
  (replaced) into his spot and turn; the obstacles are positioned nodes `route` reads.
