# scene3d speed, repeat3d looks and fur

Status: built 2026-12-07, except that the runtime chunk is over its size gate (see As built).

Asked for on 2026-12-07: "fix scene3d animation lag, instance repeat3d, and add a fur material (stateui-3d, with
matching changes in stateui-app and stateui-components where their vocabularies need it)", find the cause by tracing
inside the app's iframe first, "Assert that changing rotation or position does not rebuild the geometry", instanced
`repeat3d` with "picking by instanceId, fallback to separate meshes otherwise", and fur as closed material options
`fur: { length, density, curl, shells, color, tipColor }` drawn as shells in "a few draw calls". On the size gate:
"tell me if it doesn't fit rather than raising the limit on your own". Later, on the lag: "the state system allows
you to update an entire object", so a machine can write one object where it writes many paths.

## The lag

The sculpt app (a walking dog, about 25 state changes a second from its machines) drew at a median of 125 ms a
frame on an RTX 3090 (ANGLE D3D11, headed, measured inside the runtime iframe). A trace put about 80% of the main
thread in the host page's sync client and about 14% in the scene3d controller; stateui-3d took about 1%. None of the
renderer suspects held: a transform change sets the object's matrix and rebuilds no geometry, linked geometry is
compared by value (`sameValue`), the render loop is on `requestAnimationFrame` and draws on demand, tweens reuse
their state, and shadows and the environment are made once.

- **state-sync `Client`.** Every change from the authority saved the whole confirmed state to IndexedDB: a copy of
  the state through the store proxy, `withoutCovered`, two `JSON.stringify` calls and a put, about 240 KB each time,
  25 times a second. The confirmed state now saves at most once per `confirmedSaveEveryMs` (1000 by default): the
  first change after a quiet spell saves at once, later ones in one save at the end of the wait, and `stop` saves
  what waits. The outbox and local changes still save at once, so nothing the user did is lost on a crash; a crash
  loses at most a second of the authority's changes, which the authority sends again.
- **statenet live-view host.** Each write copied and diffed the whole view state. `applyTo` is now copy-on-write:
  it copies only the containers along the written path.

After the fix the app draws at the display's cap (31 ms on this machine, as a blank page does); with vsync and the
frame limit off it takes a median of 0.5 ms a frame (p95 1.1 ms). What remains on the main thread is the
controller re-reading the scene tree (`readScene3dTree`) on each change, about 6%. Writing a leg's pose as one
object, as the owner suggested, would cut the number of changes and so that re-read; the renderer needs no change
for it.

## repeat3d looks

A row's copies are sorted by **look**: per part, its place, `geometry`, `material` without its colour, `castShadow`
and `receiveShadow`. Copies of one look share one `InstancedMesh` per part; copies that differ draw in a look of
their own, up to `MAX_ROW_LOOKS` (64), past which the rest join the last look. So 1,000 equal rows are one draw, and
a mixed row a draw per look and part, never one mesh per row. Moving one copy rewrites only its matrix (one update
range); a hit gives the copy by `instanceId` in whichever look it is drawn. The component no longer reports
differing `geometry`, `material` or shadow flags as `SUI-RUN-DRAW`; it still reports `transition`, `animate` and
`draggable`, which copies do not support.

## Fur

`material.fur` `{ length, density, curl, shells, color, tipColor }`: `length` in scene units (0 to 10, 0.05),
`density` strands a unit (1 to 1,000, 60), `curl` 0 to 1 (0), `shells` 8 to 32 (16), `color` at the root (the
material's colour when unset) and `tipColor` at the tips (the root's when unset). The shells are one `InstancedMesh`
of the mesh's geometry, one instance per shell, so a fur is one draw. Its `MeshStandardMaterial` is patched in
`onBeforeCompile`: shell `i` (`gl_InstanceID`) moves out along the normal by `length * (i + 1) / shells` with a slight
droop, and a pixel is discarded where the strand height in a 64 by 64 noise texture is below the shell's height.
`curl` turns the lookup in a spiral as the shell rises. The noise is made in code from a fixed seed, so there is no
image file. The lookup is planar on the axis the surface faces most, which is cheaper than triplanar blending. The
shells are not hit by rays, cast no shadow and are not exported to GLB.

## Rules and Constraints

- stateui-3d depends on three only, never on `@punyts/stateui-*`.
- No `eval` or `new Function`; the shader is fixed text, with no value from state placed in it. Values go in
  through uniforms.
- The `fur` fields and their ranges are a closed list in `mesh.state.json`, checked by stateui-app's `fields` and
  `range` validators; stateui-app needed no code change.
- The runtime chunk's gzip gate rises only with the owner's OK.
- A transform change never rebuilds a geometry (`src/transform.test.ts`).

## As built

- state-sync `src/Client.ts`: `confirmedSaveEveryMs`, the held confirmed save, `withoutCovered` reporting what it
  dropped. Tests: `src/Client.local.test.ts` ("should save the confirmed state once at once and once at the end of the
  wait for many changes from the authority", which fails on the old code with 10 saves; "should save a confirmed
  state that waits on stop").
- statenet `src/stateui/browser/host.ts`: copy-on-write `applyTo`. `src/stateui/infrastructure/mcp/guide.ts`: the
  `fur` line in the scene3d-surface topic.
- stateui-3d `src/instances.ts`: `MAX_ROW_LOOKS`, `rowLook`, `RowLook`, `RepeatRows` drawing by look. `src/fur.ts`:
  `FUR_SHELLS_MIN`, `FUR_SHELLS_MAX`, `furParams`, `setFur`, `followGeometry`, `releaseFur`; `src/scene.ts` wires
  them; `src/glbWriter.ts` skips the shells. Tests: `src/instances.test.ts` ("repeat3d looks": 1,000 rows give one
  `InstancedMesh`, one moved row is one update range, mixed rows draw by look, hits give the right row),
  `src/fur.test.ts` (bounds and defaults, the root colour, one instanced draw of 24 shells, following the geometry
  and freeing, not hit by rays), `src/transform.test.ts` (a walking dog over 20 steps rebuilds no geometry, counted
  with a spy on `createGeometry`).
- stateui-components `components/atoms/mesh/mesh.state.json`: `material.fur`. `src/shared/scene3d/repeat.ts`:
  `LOOK_PROPERTIES` left out of `mixedProperties`. Tests: `test/graphics3d.test.ts` (the `fur` fields, bounds
  refused), `src/shared/scene3d/repeat.test.ts`, `test/composites/scene3d-repeat.browser.test.ts`.
- **Size gate: not met.** The runtime chunk is 204,576 bytes gzipped against a gate of 203,248. The looks add 398
  bytes and fur about 1,091; the chunk had 255 bytes left before. `runtime-chunk/build.test.ts` fails until the owner
  raises the gate or the code is trimmed.
