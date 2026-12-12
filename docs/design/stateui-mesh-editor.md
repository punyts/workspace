# The mesh editor: geometry kept in state, shaped in the scene

Status: designed 2026-11-23; V1 to V4 built 2026-11-23; V5 (generators) and undo as scene commands built 2026-12-06; V6 (shaping
and staging) and V7 (surfaces, characters and motion) built 2026-12-07.

Asked for on 2026-11-23: "Design the mesh editor", the gap the games and 3D analysis
([stateui-games-and-3d-modeling.md](stateui-games-and-3d-modeling.md)) leaves: "No mesh editing | Geometry is a
primitive or an imported GLB; there are no vertices, extrusion, booleans or subdivision | A mesh-editor component that
keeps its vertices and faces in state | Large, a project of its own". Asked who edits, the owner chose "both, person
first": a person shapes a mesh in the running app, and an agent can write the same geometry (owner, 2026-11-23). Asked
which operations, the owner chose core box modeling: moving, turning and scaling picked vertices, edges and faces,
extrude, inset, delete, merge and one level of subdivision, without booleans (owner, 2026-11-23). Asked where a mesh
lives, the owner chose state, with the GLB export for a finished model (owner, 2026-11-23).

Asked for on 2026-12-06: "Yes, build it", on a proposal to add shape generators after an agent modeling a dog had to
compute a few hundred vertices in the page's JavaScript and paste them into state in pieces: loft, revolve, mirror and
turning a built-in shape into a custom mesh, callable from logic so they run without a page. Then: "fix the undo bug
next", after an agent's undo through `editRequest` also took back the person's edit.

Asked for on 2026-12-07: "Yes, start", on a proposal drawn from an agent's twenty-item list after modeling a creature:
a guide topic for what scenes already do (shadows, a ground, fog, a backdrop, a reference photo, colours, a walk),
`ui_state_get` showing an uploaded picture, loft `up` and `twist`, lists of pieces with `mirror`, `scatter`, and
a picture behind the scene.

## Why

A `mesh` is one of seven primitives, and a `model` shows a GLB made elsewhere. A product configurator, a room layout or
a board game builds from primitives, but nothing lets a person or an agent make a shape that is not one: a stool with
tapered legs, a lamp shade, a game piece. Modeling tools start from a box and push its faces out; this design gives a
`mesh` geometry of its own, kept in state like any other value, and the tools to shape it in the scene.

## The design

### Geometry of its own (V1)
- `mesh`'s `geometry.kind` gains `custom`. A custom geometry holds:
  - `vertices`: an array of `[x, y, z]` in the mesh's own space.
  - `faces`: an array of faces, each an array of 3 to 32 vertex indices, counter-clockwise seen from the side the face
    looks to.
  - `shading`: `flat` (the default; each face shows its own normal) or `smooth` (normals averaged at shared vertices).
- Both are arrays, so the order is the index and no key is integer-like. Edges are not stored: they are the sides of the
  faces.
- Limits: at most 4,000 vertices and 4,000 faces (`MAX_EDIT_VERTICES`, `MAX_EDIT_FACES`), about 150 KB of JSON at the
  most, which the document's 512 KB data cap also bounds. Written numbers are rounded to 4 decimals.
- Validation (`SUI-STATE-INVALID`, a new `polyMesh` validator in the shape vocabulary): a vertex that is not three finite
  numbers, a face with fewer than 3 or more than 32 indices, an index out of range or repeated in one face, or a count
  past the limits. The renderer draws what is valid and reports the first bad face once as `SUI-RUN-3D`, so a value a
  link brings at run time never breaks the scene.
- A face is drawn as a fan of triangles from its first vertex: a face should be flat and convex, and a concave one is
  drawn as its fan gives. There are no texture coordinates; a `material.map` on a custom geometry is not drawn and is
  reported once as `SUI-RUN-3D`.
- A custom mesh is a mesh everywhere else: `material`, shadows, `transition`, `animate`, `interactive`, `draggable`,
  `gizmo`, the game loop's `body` (its box is the box about the node's origin that holds every vertex, as the loop's
  boxes are centred on their node), a `repeat3d` row (all copies share the one geometry) and the GLB export.
- An agent shapes a mesh by writing `geometry` (`ui_nodes_write`, or `ui_data_write` when `<-geometry` links it to a
  record). A box is the custom geometry an agent or the example starts from.

### Picking in the scene (V2)
- `mesh` gains `edit`: `{ mode, picked }`. `mode` is `none` (the default), `vertex`, `edge` or `face`; `picked` is the
  list of picked vertex indices, edges as `[a, b]` pairs (a smaller index first), or face indices.
- A custom mesh whose `edit.mode` is not `none`, that is `interactive` and shown in a scene whose feeder writes picks
  (`onPick`), is in edit mode. A `repeat3d` copy never is. It draws its vertices as dots and its edges as lines over its faces; picked ones are drawn in the pick colour.
  The colours are fixed, as the gizmo's are (`EDIT_COLORS`): they mark the tool, not the theme.
- A press on the mesh picks the nearest element of the mode under the pointer: a vertex within 10 CSS pixels of where it
  is drawn, an edge within 8, or the face hit. Only elements in front can be picked; turning the camera reaches the
  others. A press replaces the pick; Shift and a press add the element or take it out. A press beside the mesh clears
  the pick (with Shift it keeps it). Each press writes `edit.picked` once, and only when it changed.
- Face indices are places in `faces`: a face the renderer cannot draw keeps its place, drawn as nothing.
- In edit mode a press of the mesh does not raise `press`, and the mesh is not dragged by `draggable`.
- An app shows mode buttons by linking `edit`, such as `"<-edit": "$.data.workshop.edit"`, and a button writes
  `$.data.workshop.edit.mode`.

### Moving the pick (V3)
- In edit mode with a pick, in a scene whose feeder writes geometry (`onGeometry`), the mesh's `gizmo` (`move`,
  `rotate`, `scale`) acts on the picked elements instead of the node: the handles sit at the centre of the picked vertices, along the mesh's own axes, and move, turn or scale those
  vertices about that centre, with the gizmo's `snap` steps.
- The vertices change in the renderer only while the handle is held. On release the scene writes `geometry` once, with
  the moved vertices; Escape or a pointer cancel puts them back and writes nothing.
- **Undo.** The `scene3d` controller keeps the scene's history (`MESH_HISTORY_LIMIT`, the last 100 edits over its
  meshes): the `geometry` before and after every edit the person made in this page. Ctrl+Z and Ctrl+Shift+Z (Cmd on macOS) undo and
  redo while the scene has focus, and the `scene3d` commands `undo` and `redo` (`on` press
  `{ command: "undo", target: "#scene" }`) do the same in their own page. An undo whose mesh someone else
  changed since (its `geometry` is no longer that entry's after) is skipped, so it never takes back another person's
  work. The history lives in the page and is not written to state. Undo is not an `editRequest`: every open page runs
  a request, so each would step back its own last edit, another person's included. An agent takes back its own change
  by writing the geometry it had.

### Operations (V4)
- `mesh` has `editRequest`, as `scene3d` has `exportRequest`: `{ op, amount?, n? }`. While it is set and differs from
  `edit.done`, the scene runs it once on the pick, writes `geometry` once, writes `edit.picked` to what the operation
  made, and records the request in `edit.done`, as the export records its request in `exported.request`. A reload, or
  another page that already has the result, does not run it again. The counter `n` makes the same operation a new
  request (a button press increments a counter and writes it). `op` is one of a closed list:
  - `extrude` (faces): moves the picked faces out by `amount` (default 0.2 scene units) along their average normal and
    joins them to where they were with a side face for each edge of the picked region's rim. The moved faces keep
    their places in `faces` and stay picked; the sides come last.
  - `inset` (faces): makes a smaller copy of each picked face, `amount` (0 to 1, default 0.2) of the way to its centre,
    with a ring of faces around it. The inner face takes the picked face's place and stays picked; the ring comes last.
  - `delete` (any mode): removes the picked faces, the faces that use a picked edge or vertex, and the vertices no face
    uses any more.
  - `merge` (vertices): moves the picked vertices to their centre and makes them one; a face left with fewer than three
    vertices is removed.
  - `fill` (vertices): makes a face of the picked vertices in the order they were picked.
  - `flip` (faces): turns the picked faces to look the other way.
  - `subdivide` (any mode, the whole mesh): one level of Catmull-Clark subdivision, every face becoming quads; an
    open rim stays a rim. It clears the pick, and is refused when the result would pass the limits.
  - `mirror` (any mode, the whole mesh): see V5.
- An operation that does not fit the mode or the pick (an `extrude` of vertices, a `fill` of two) writes only
  `edit.done` and is reported once as `SUI-RUN-3D` at the mesh's path, saying why.
- Every operation rounds what it makes to 4 decimals, keeps the limits of `@punyts/stateui-app/core`, and removes only the
  vertices it left unused: a vertex no face used before stays.
- The operations are pure code over `{ vertices, faces }` in stateui-components (`src/shared/model/`), outside the
  runtime chunk, as the game loop's step is. The same code can later run as logic commands, so an agent shapes a mesh
  without a page.

### Generators (V5)
- Five built-in logic functions make a `custom` geometry from a few numbers, so a shape is built from parameters
  instead of vertex by vertex. Any logic expression calls them by name, a rule's `set` included
  (`"{{ loft($.data.dog.body) }}"`), and so does a model's or lens's compute:
  - `loft({ path, radii, sides?, caps?, shading? })`: a ring of `sides` points (12 by default, 3 to 64) at each of the
    2 to 256 points of `path`, at right angles to it, joined by four-sided faces. `radii` is one number or one per
    point, each a number or `[width, height]` (width sideways, height along the ring's up). Rings keep their turn
    along the path; up starts as +y, or +x for a path that starts along y. A radius 0 is one point, so a 0 at an end
    makes a tip; `caps` (true by default) closes an open end with a face, or a fan when the ring has more than 32
    sides.
  - `revolve({ profile, sides?, angle?, shading? })`: `[radius, y]` points turned about y (16 sides by default);
    radius 0 is one point on the axis; an `angle` under 360 leaves the shape open at its sides.
  - `customOf(geometry)`: a primitive `mesh` geometry, the renderer's sizes and defaults, as a custom geometry of the
    same shape and place, with fewer segments than the renderer draws (`CUSTOM_OF_SEGMENTS`) unless `segments` is set.
  - `mirror(geometry, axis?, weld?)`: the geometry and its image across the plane at right angles to `axis` (x by
    default) through the origin. Vertices within `weld` (0.0001) of the plane are put on it and shared; a face wholly
    on the plane is left out; the image's faces are turned to look outwards.
  - `combine(a, b, ...)` or `combine([a, b])`: several geometries as one mesh.
- Loft and revolve are smooth by default, `customOf` is smooth for the round kinds and flat for a box and a plane,
  and `mirror` and `combine` keep their input's shading. Every result keeps the `polyMesh` limits and 4 decimals; a
  bad input or a result past the limits throws, naming the input and never its value, so the rule fails with the
  reason (`ui_logic_trace`).
- They live in stateui-app `/core`'s logic (`src/core/logic/meshes.ts`), DOM-free, so the logic engine runs them in
  the page, on the authority and in the MCP's headless instance, and the runtime bundle keeps them in its `logic`
  package, out of `core`. Only `mirror` itself sits in `core` (`src/core/geometry/mirror.ts`), bare of input checks,
  because the editor's `mirror` operation runs in a page that may load no logic. An agent keeps the
  parameters in data, writes a rule that sets the geometry from them, and changes a parameter with `ui_state_set`: no
  page and no vertex list passes through the agent.
- `editRequest` gains `op` `mirror` (any mode, the whole mesh, `axis` x, y or z, x by default), which runs the same
  `mirror` in the page and clears the pick.

### Shaping and staging (V6)
- `loft` takes `up`, one `[x, y, z]` or one per path point: the ring's up at that point, made square to the path
  (a direction along the path keeps the carried one). `twist` (degrees, one or one per point) turns each ring about
  the path after that, so an oval can lie flat at one end and stand at the other.
- `loft` and `revolve` take a list or keyed map of their inputs and make one mesh of them, in order; each input may
  carry `mirror` (`x`, `y` or `z`), which adds its mirror image (`mirrorGeometry`). A body and a mirrored leg
  are one call: `loft({ body: {...}, leg: { ..., mirror: "x" } })`.
- `scatter(geometry, count, seed?)` gives `count` points (1 to `MAX_SCATTER_POINTS`, 2,000) on the surface of a
  custom geometry, each `{ at, rotation }`: triangles of the faces' fans picked by area, a point picked evenly in
  each, and the rotation (degrees, three.js's XYZ order) that stands a copy's +y on the face's normal, turned about it
  by a seeded spin. The same seed gives the same points, so a `repeat3d` of grass, spikes or stones stays put.
- `scene3d.backgroundImage` is a stored png, jpeg, gif or webp drawn behind the scene in place of the `background`
  colour, filling the canvas and cut to its shape as CSS's `cover` does. The renderer reads it as it reads a
  `material.map` (`MapTextures`, now over any `MapTarget`) and fits it before each frame; a file it cannot read
  draws the colour and is `SUI-RUN-FILE` at `<scene>.backgroundImage`.
- `ui_state_get` with a path that holds a picture's stream record returns the picture as MCP image content beside the
  record (at most `MAX_STATE_IMAGE_BYTES`, 4 MiB; a note instead past it), so an agent sees a photo a person uploaded.
  The tool list is unchanged.
- The guide topic `scene3d-staging` gives what scenes already do for a model: shadows, a ground plane, the
  environment presets, fog, the background picture, a reference photo as a faint plane, one mesh per colour in a
  group, and a walk of rigid parts with `transition` and a machine's `after`. `scene3d-shapes` gains `up`,
  `twist`, pieces and `scatter`.

### Surfaces, characters and motion (V7)
Asked for on 2026-12-07: "Now do the bump map and whatever else is remaining", the rest of a list of twenty
modeling gaps: texture coordinates on custom meshes, a bump map, the smooth merge, keyframes with a path and camera
motion, a skeleton with skinning, inverse kinematics and spring bones, sculpt brushes, an animated GLB and a video.
"Build everything now"; the runtime chunk's gate is raised per piece by what it measures (owner, 2026-12-07).
- A `custom` geometry takes `uvs`, one `[u, v]` per vertex. The generators give them: a ring repeats its first
  vertex at its end with u 1, the seam a texture wraps round at, so loft, revolve and the round `customOf` meshes have
  one more vertex per ring. `mirror` copies them; `combine` keeps them when every input has them; an operation that
  keeps the vertex count keeps them, any other drops them. A custom mesh with uvs draws `material.map`; one without
  is `no_uvs` as before.
  The renderer averages smooth normals across vertices at the same place, and a pick takes every vertex at the place
  of a picked one, so a seam neither shades as a line nor tears when moved.
- `material.bumpMap` is a stored greyscale picture read as a linear texture, scaled by `bumpScale` (0 to 10).
- Logic functions `sculpt(geometry, dab | dabs)` (raise, lower, smooth, pinch with a falloff), `displace(geometry,
  amount, scale?, seed?)` (seeded value noise along the normals) and `blend(pieces, { smooth?, cell? })` (spheres,
  boxes and capsules joined by a smooth minimum and meshed by surface nets, each vertex moved onto the smooth surface, coarsened to the `polyMesh` limits).
- `edit.mode` `sculpt` with `edit.brush` makes a drag across an interactive custom mesh one stroke: the renderer
  collects the dabs on the surface (at most `MAX_STROKE_DABS`) and gives them once on release; the controller applies
  them with core's `sculptDab` and records one history step. Nothing is drawn while the stroke is held.
- A mesh's `skin` (bones with `parent`, `head`, `tail`, at most 32) and `pose` (degrees per bone) deform it on the
  CPU: each vertex follows its four bones of most weight (two creased the side of a neck when the head turned on a chain) (inverse distance to the segment to the fourth power, which a
  child bone passes to its parent before its head and over the first 30% of its length, so a joint bends, not tears), and a bone
  turns about its head in its parent's posed frame (`posedBones` states the convention, which the renderer
  follows). `springs` makes bones lag and swing into their pose, stepped by the scheduler and settled under reduced
  motion. `reach(skin, pose, chain, target)` is inverse kinematics by cyclic coordinate descent. `heading(from, to)` is
  the turn about y in degrees that points +z from one floor point to another, so a rule turns a character to where it
  goes and leaves it facing there (asked for on 2026-12-07: "Make him jump on the place you click on the floor"; the
  floor is `interactive`, its `press` point is the target). `route(from, to, obstacles)` is the run between two floor
  points past obstacles (`{ at, radius, height }`): one taller than `jump` (0.4) is gone around `clearance` from its edge,
  through two points beside it; a lower one is jumped, the keys rising over it to its height and `lift` more. It gives
  keyframes keys a `step` apart, each facing the way it goes, with the length and the stretches in the air (asked for on
  2026-12-08: "Add some obstacles that he has to jump over or go around").
- A `group3d` with `bone` (`{ mesh, name }`: a sibling mesh's key and one of its bones) follows that bone: its own
  position, rotation and scale are in the mesh's space at rest, carried by the bone's skin matrix and the mesh's
  transform after every sync and spring frame. Eyes, a nose or a hat put in such a group move with the head.
- A mesh's `look` (`{ bone, most, chain }`) turns that bone toward the camera on top of its pose (asked for on
  2026-12-08: "Make him look at the camera when it flies around"; the camera's place is the renderer's, so logic cannot
  do it). The turn is about y, then up or down, from the mesh's front (+z), each at most `most` degrees (60 by
  default), with no roll; the bone's children and the groups that follow them turn with it. Later the same day: "Look
  at the neck when he turns, it's not natural. Also, the fluidity of the neck when moving around is unnatural". The
  look jumped to its target and a spring on the neck softened it into a wobble; one bone turned the whole head about
  the shoulders; and a camera past `most` held the head at the edge until the body turned far enough to flip it to
  the other side. Now the look eases there, critically damped (about half a second, no overshoot), and needs no
  spring; `chain` (1 to 4) spreads the turn over the bone and those above it, the nearer the larger the share, so a
  neck bends under a turning head; and a camera more than 25 degrees past `most` is let go for the front until it is
  within `most` again. A GLB export writes the pose without the look.
- `animate` `keyframes` blends `position`, `rotation`, `scale`, `target` and `pose` between keys; `path` moves a
  node along points (a Catmull-Rom curve with `smooth`) at an even speed, `face` turning it along the way. A camera
  plays both. An `animate` with `blend` (milliseconds, at most 5000) eases the node from where the animation it
  replaces had it (or its own values) into the new one, smoothstep, value by value (a rotation the short way round) and bone by bone; a walk, run and
  stand swap without a snap. Reduced motion and an export skip the blend.
- `exportRequest` `{ animated: true }` samples the scene's motion at 30 frames a second over its longest animation
  (at most 10 s) into the GLB: translation, rotation and scale channels per moving mesh, a skinned mesh as a glTF skin
  with its joints' rotations. `recordRequest` records the canvas with MediaRecorder as a WebM for `seconds` (5 by
  default, at most 30), stored as the export stores a GLB, answered in `recorded` and the `recorded` event.
- The guide topics `scene3d-surface` and `scene3d-character`; four pointer lines were shortened so the
  instructions stay under their cap.

### The tools and the example (V4)
- stateui-mcp: a guide topic `scene3d-modeling` (custom geometry, `edit`, the operations, writing `geometry` from a
  tool, the limits); `ui_interact` already presses, holds keys and drags gizmo handles.
- The example app has a Workshop section: a stool modeled from a box, a mode switch (off, vertices, edges, faces),
  operation buttons, undo and redo, and a button that saves the model as a GLB file through the scene's `exportRequest`.
  A button sets `$.data.workshop.input.op`; the rule `workshopOperation` increments the counter and writes the request,
  because `on` writes literal values and cannot count.

### Where it runs
- stateui-3d, in the runtime chunk: building a custom geometry (fan triangles, flat or smooth normals), the edit
  overlay, picking, and the gizmo on a pick. Its renderer `update` diffs `geometry` and `edit` as it diffs every
  property.
- stateui-components: the `mesh` shape (`custom`, `edit`, `editRequest`), the operations and the history in
  `src/shared/model/`, and the `scene3d` controller, which runs an `editRequest`, writes `geometry` and `edit.picked`
  through the node's links, and handles the undo keys.
- stateui-app: the `polyMesh` validator.

## Stages
1. **V1, geometry of its own**: `custom` with `vertices`, `faces` and `shading`; validation and limits; the renderer,
   the export, the game loop's box. Tests in stateui-3d (`geometries.test.ts`, the browser suite), stateui-components
   (the shape, the catalog) and stateui-app (the validator).
2. **V2, picking**: `edit`, the overlay, picking by mode, Shift to add, `edit.picked` written per press.
3. **V3, moving the pick**: the gizmo on the picked vertices, one write on release, the history and the undo keys.
4. **V4, operations, the tools and the example**: `editRequest` and the operations, the guide topic, the Workshop
   section.
5. **V5, generators**: loft, revolve, customOf, mirror and combine as logic functions; the `mirror` operation.
6. **V6, shaping and staging**: loft `up` and `twist`, pieces, `scatter`, `backgroundImage`, pictures in
   `ui_state_get`, the `scene3d-staging` topic.
7. **V7, surfaces, characters and motion**: uvs, the bump map, sculpt, displace, blend, skeletons, springs, IK,
   keyframes, paths, camera motion, the animated GLB, the video, two guide topics.

## Decisions
- **Geometry in state, not a file** (owner, 2026-11-23): a mesh syncs, links and undoes like any value, and logic can
  read it. A finished model can be saved as a GLB through `exportRequest`.
- **People first, agents too** (owner, 2026-11-23): V1 already lets an agent write geometry; picking and handles come
  next; operations as logic commands come after V4.
- **Core box modeling, no booleans** (owner, 2026-11-23): a robust boolean library would cost tens of KB in the runtime
  chunk, and box modeling makes most props without one.
- **Part of `mesh`, not a new component**: a custom mesh is placed, lit, moved, exported and played like a primitive
  one, and a `repeat3d` row can use it.
- **Arrays of vertices and faces, not keyed maps**: indices are what faces refer to, and keyed maps of integer-like keys
  would reorder.
- **One whole `geometry` write per edit**, not a write per moved vertex: an edit is one change in sync and in undo, and
  it lands through a `<-geometry` link as any value does. At the limits a write is about 150 KB.
- **Operations through `editRequest`**, as the export goes through `exportRequest`: a button, a rule or an agent sets a
  value, and nothing new is needed in `on` or logic.
- **Fan triangulation, flat and convex faces**: what box modeling makes; ear clipping of concave faces would add code to
  the chunk for faces modeling rarely makes.
- **No texture coordinates in the first release**: a mesh is coloured by its material; unwrapping is a tool of its own.
- **The runtime chunk's gate is raised by what V1 to V3 measure**, as it was for the gizmo; the operations stay
  outside the chunk. To confirm with the owner when V1 is built, with the measured size.
- **The request is recorded in `edit.done`**, as the export records its request in `exported.request`: the scene
  knows a request it has run without keeping it in the page, so a reload never runs it twice, and a refusal records it
  too so it is reported once.
- **The moved faces keep their places** (extrude, inset): a pick of face indices stays valid, so the same pick can be
  extruded again.
- **Generators as logic functions, in stateui-app's core** (V5): the logic engine is the one place that runs in the page,
  on the authority and headless, and its functions need no new command, tool or document key. The operations on a
  pick stay in stateui-components; `mirror` is shared, the operation calling core's. The generators first put about
  2.7 KB gzipped into the runtime's `core` package, past its gate; in the `logic` package they cost `core` nothing,
  and the bare `mirror` fits under the gate unraised.
- **Pointer picking only**: as with the gizmo, a keyboard user edits through fields beside the scene or the
  operations' buttons; vertices have no proxy buttons.

- **The chunk gate rises per piece** (owner, 2026-12-07): V7's renderer work raised it by what each piece measured,
  as named constants in `runtime-chunk/build.test.ts`.
- **CPU skinning, sculpting outside the chunk**: posed vertices are written into the mesh's geometry, so picks,
  bounds and the export see the posed shape (a pick on a posed mesh hits the deformed surface). The sculpt brush runs in
  the controller through core, because stateui-3d must not depend on stateui-app.

## As built
V1, 2026-11-23:
- stateui-app: the `polyMesh` validator and `MAX_EDIT_VERTICES`, `MAX_EDIT_FACES` and `MAX_FACE_SIDES` (`src/core/shape/types.ts`,
  `validators.ts`). Tests: `src/core/shape/validators.test.ts` ("polyMesh"), `src/core/shape/shape.test.ts`.
- stateui-3d: `custom` in `src/geometries.ts` (`CustomParams`, the same three limits, `SHADINGS`), drawn by
  `createGeometry`; the `geometry` kind of `Scene3dIssue` (`bad_face: <index>`, `no_uvs`) told by `SceneGraph` for a mesh
  and by `RepeatInstances` for a `repeat3d` (`src/scene.ts`, `src/instances.ts`). A custom mesh's map is not read. Tests:
  `src/geometries.test.ts` ("custom geometry"), `src/scene3d.browser.test.ts` (drawn, hit and bounded; the issues told
  once), `src/glbWriter.test.ts` (exported flat and smooth).
- stateui-components: `mesh.state.json` (`custom`, `vertices`, `faces`, `shading`, `polyMesh`); `geometryHalf` of
  `stateui-game/src/world.ts` for the game loop; `Scene3dIssue` in `src/shared/scene3d/tree.ts`, reported as `SUI-RUN-3D` by
  the controller. Tests: `test/graphics3d.test.ts`, `stateui-game/src/world.test.ts`,
  `test/composites/scene3d-texture.browser.test.ts` ("custom square").
- stateui-mcp: the 3D guide topic names custom geometry, so an agent can write one before V4's `scene3d-modeling` topic.
- The runtime chunk grew by 648 bytes gzipped (194,515 of the 195,269 the gate allows), so V1 needed no raise; 754 bytes
  are left for V2 and V3.

V2, 2026-11-23:
- stateui-3d: `src/edit.ts` (`editModeOf`, `meshEdges`, `readPicked`, `togglePick`, `nearPoints`, `segmentDistance`,
  `EDIT_COLORS`, `VERTEX_PICK_PIXELS`, `EDGE_PICK_PIXELS`, and `EditOverlay`, a scene of its own drawn after the main one
  with the depth kept, the picked marks at render order 1 so they cover the wire). `src/scene3d.ts`: the `onPick` option
  and `MeshPick`, `pickEdit` on a press, `inFront` (a ray through the element: nothing of the mesh nearer), no press or
  drag for a mesh in edit mode, `info().editing`. `customGeometry` keeps a bad face as an empty one and records the face
  of each triangle (`userData.faceOf`). Tests: `src/edit.test.ts`, `test/edit.browser.test.ts` (each mode, Shift, a
  hidden vertex, a press beside, no drag or press, no edit mode without `onPick`), `src/geometries.test.ts`.
- stateui-components: `edit` in `mesh.state.json` and `NODE3D_PROPERTIES`; `onPick` and `MeshPick` in
  `src/shared/scene3d/tree.ts`; the controller writes `<path>.edit.picked`. Tests: `test/graphics3d.test.ts`,
  `test/composites/scene3d-events.browser.test.ts` (a face picked and cleared; a vertex through `<-edit`).
- The runtime chunk is 196,447 bytes gzipped, 1,932 more than after V1. The gate was raised by those 1,932 bytes to
  197,201 (`MESH_PICK_GZIP_BYTES` in `runtime-chunk/build.test.ts`; owner, 2026-11-23), keeping the 754 bytes left after V1.

V3, 2026-11-23:
- stateui-3d: `pickedVertices`, `centreOf`, `reshapeVertices` and `PickChange` in `src/edit.ts`, and `EditOverlay.show`
  (the overlay over moved vertices). `src/scene3d.ts`: the `onGeometry` option and `MeshGeometry`; `pickOf`,
  `pickPlace`, `pickChange` and `showPick`; a held handle of a pick draws the mesh from a geometry made of the moved
  vertices and puts the old one back on Escape; on release `onGeometry` gets the whole geometry and no `dragEnd` is
  raised. Tests: `src/edit.test.ts`, `test/edit.browser.test.ts` (moved while held and written once, Escape, the node
  moved with no pick).
- stateui-components: `MeshHistory`, `historyKey` and `MESH_HISTORY_LIMIT` (`src/shared/scene3d/history.ts`); the
  controller's `onGeometry`, the undo keys, and the scene box focusable while a mesh is in edit mode. Tests:
  `src/shared/scene3d/history.test.ts`, `test/composites/scene3d-events.browser.test.ts` (a moved pick undone and redone).
- The runtime chunk is 197,461 bytes gzipped, 1,014 more than after V2. The gate was raised by those 1,014 bytes to
  198,215 (`MESH_MOVE_GZIP_BYTES` in `runtime-chunk/build.test.ts`; owner, 2026-11-23), keeping the 754 bytes left after V1.

V4, 2026-11-23:
- stateui-components: `src/shared/model/operations.ts` (`MESH_OPERATIONS`, `EDIT_MODES`, `DEFAULT_EXTRUDE`,
  `DEFAULT_INSET`, `readPoly`, `runOperation`, `extrude`, `inset`, `remove`, `merge`, `fill`, `flip`, `subdivide`,
  `boxPoly`); `src/shared/scene3d/editRequest.ts` (`runEditRequests`, run by the controller after each draw);
  `editRequest` and `edit.done` in `mesh.state.json` and `NODE3D_PROPERTIES`. Tests: `src/shared/model/operations.test.ts`,
  `src/shared/scene3d/editRequest.test.ts`, `test/graphics3d.test.ts`, `test/composites/scene3d-events.browser.test.ts`
  (an extrude, its undo, a refused merge reported once).
- stateui-mcp: the guide topic `scene3d-modeling` (`src/infrastructure/mcp/guide.ts`). Tests:
  `src/infrastructure/mcp/instructions.test.ts`, `test/toolSet.test.ts`.
- example: the Workshop section (`main.json`, `main.locale.de.json`, the stool in `data.json`, the rules
  `workshopOperation` and `workshopSave` in `logic.json`). Tests: `test/app.browser.test.ts` ("Northwind Ops Workshop").
- The runtime chunk is unchanged: the operations run in the controller, outside it.

V5, 2026-12-06:
- stateui-app: `src/core/logic/meshes.ts` (`loft`, `revolve`, `customOf`, `combine`, `mirrorGeometry`,
  `readCustomGeometry`, `MESH_FUNCTIONS`, `MAX_GENERATOR_POINTS`, `MIN_GENERATOR_SIDES`, `MAX_GENERATOR_SIDES`,
  `DEFAULT_LOFT_SIDES`, `DEFAULT_REVOLVE_SIDES`, `CUSTOM_OF_SEGMENTS`, `PRIMITIVE_KINDS`), registered in
  `HOST_FUNCTIONS` (`src/core/logic/hostFunctions.ts`); `src/core/geometry/mirror.ts` (`mirror`, `MIRROR_AXES`,
  `DEFAULT_MIRROR_WELD`, `CustomGeometry`), in the runtime index; `isPolyMesh` exported from
  `src/core/shape/validators.ts`. Tests: `src/core/logic/meshes.test.ts`, `src/core/logic/logic.test.ts` ("should build a mesh geometry from parameters",
  "should fail a rule whose generator input is wrong").
- stateui-components: `mirror` in `MESH_OPERATIONS` and `src/shared/model/operations.ts`; `axis` read by
  `src/shared/scene3d/editRequest.ts`; `mirror` and `axis` in `mesh.state.json`. Undo: `undo` and `redo` left
  `MESH_OPERATIONS`; the `scene3d` commands `undo` and `redo` (`scene3d.state.json`, `element.commands` in
  `scene3d.controller.ts`). Tests: `src/shared/model/operations.test.ts`, `src/shared/scene3d/editRequest.test.ts` (an
  undo request refused, the page history untouched), `test/graphics3d.test.ts`,
  `test/composites/scene3d-events.browser.test.ts` (an extrude undone with the scene command).
- statenet: the guide topic `scene3d-shapes` (the generators and the rule an agent writes) and the undo line of
  `scene3d-modeling` (`src/stateui/infrastructure/mcp/guide.ts`). stateui-mcp: the topic in
  `src/infrastructure/mcp/instructions.test.ts` and `test/toolSet.test.ts`.

V6, 2026-12-07:
- stateui-app: `src/core/logic/meshes.ts` (`up` and `twist` of `loft`, pieces and `mirror` of `loft` and
  `revolve`, `scatter`, `MAX_SCATTER_POINTS`), exported from `src/core/logic/index.ts` and `src/core/index.ts`.
  Tests: `src/core/logic/meshes.test.ts` ("loft up and twist", "pieces", "scatter").
- stateui-3d: `MapTarget` and `MapTextures` over it (`src/textures.ts`); `backgroundImage` in `Scene3dSettings`
  (`src/tree.ts`); the backdrop and `SceneGraph.fitBackground` (`src/scene.ts`), called per frame in
  `src/scene3d.ts`; `Scene3dIssue.node` `scene3d`. Tests: `test/texture.browser.test.ts` ("scene3d
  backgroundImage from a picture file").
- stateui-components: `backgroundImage` in `scene3d.state.json`, read by `scene3d.controller.ts` through
  `asChunkFile` (now exported from `src/shared/scene3d/tree.ts`). Test:
  `test/composites/scene3d-texture.browser.test.ts` ("should draw backgroundImage behind the scene").
- statenet: `ui_state_get` returns a picture (`src/stateui/infrastructure/mcp/stateTools.ts`,
  `MAX_STATE_IMAGE_BYTES`; `streamEdge` in `WorkspaceToolDependencies`); `ToolImageType` in `toolKit.ts`; the
  topic `scene3d-staging` and the V6 line of `scene3d-shapes` (`guide.ts`), with shorter pointer lines to keep
  the instructions under their cap. stateui-mcp: `test/glbUpload.test.ts` ("should return a stored picture at the
  path as an image"), the topic in `src/infrastructure/mcp/instructions.test.ts` and `test/toolSet.test.ts`.

V7, 2026-12-07:
- stateui-app: `uvs` in `CustomGeometry` and `isPolyMesh`; the generators', `mirror`'s and `combine`'s uvs;
  `src/core/geometry/sculpt.ts` (`sculptDab`, `SCULPT_BRUSHES`, `vertexNormals`); `sculpt`, `displace`, `blend`,
  `posedBones`, `reach`, `heading`, `MAX_SCULPT_DABS`, `MAX_BLEND_PIECES`, `BLEND_KINDS`, `MAX_REACH_ITERATIONS` in
  `src/core/logic/meshes.ts`; `route`, `ROUTE_DEFAULTS`, `MAX_ROUTE_OBSTACLES`, `MAX_ROUTE_KEYS` in `src/core/logic/route.ts`
  (test `src/core/logic/route.test.ts`); the `skin` and `pose` validators (`isSkin`, `isPose`, `BONE_NAME`, `MAX_SKIN_BONES`).
  Tests: `src/core/logic/meshes.test.ts`, `src/core/geometry/sculpt.test.ts`, `src/core/shape/validators.test.ts`.
- stateui-3d: `uvs` in `src/geometries.ts`; `bumpScale` (`src/materials.ts`); `bumpTarget`, `setMaterialMaps`,
  `releaseMaterialMaps`, `asksForMaps` (`src/textures.ts`), used by `src/scene.ts` and `src/instances.ts`;
  `keyframes`, `path`, camera animation and `Animations3d.sample` (`src/animate.ts`); `src/skinning.ts`
  (`MeshSkin`, `readSkin`, `readPose`, `readSprings`, `skinWeights`); the sculpt stroke and `onSculpt`,
  `exportGlb({ animated })` and the spring task (`src/scene3d.ts`); `sculpt` in `EDIT_MODES` (`src/edit.ts`);
  `writeGlb` with frames, skins and animations (`src/glbWriter.ts`). Tests: `src/geometries.test.ts`,
  `src/animate.test.ts` ("keyframes and path"), `src/skinning.test.ts`, `src/glbWriter.test.ts` ("writeGlb with
  frames"), `src/scene3d.browser.test.ts` (a skinned mesh's bounds), `test/texture.browser.test.ts` (uvs, bump map).
  The look (2026-12-08): `readLook`, `LOOK_MOST`, `MeshSkin.aim` (`src/skinning.ts`), `SceneGraph.lookAt`
  (`src/scene.ts`), called by each paint (`src/scene3d.ts`). Tests: `src/skinning.test.ts` ("MeshSkin look"),
  `src/scene.test.ts` ("should turn a mesh look bone"). The eased look, its chain and letting go (2026-12-08):
  `LOOK_RATE`, `LOOK_CHAIN_MOST`, `LOOK_GIVE_UP`, `MeshSkin.follow`, `turnBy`, `lookShares`. Tests: the same
  describe ("should ease toward the target", "should turn back to the front for a target behind", "should spread the
  turn over a chain").
- stateui-components: `uvs`, `bumpMap`, `bumpScale`, `edit.brush`, `skin`, `pose`, `springs`, `look` in
  `mesh.state.json`; `keyframes` and `path` in `src/shared/shape/motion3d.json`; `recordRequest`, `recorded`
  in `scene3d.state.json`; `src/shared/scene3d/sculpt.ts`, `src/shared/scene3d/recording.ts`
  (`SceneRecording`), the animated request in `glbExport.ts`, uvs kept in `editRequest.ts`, the controller's
  `onSculpt` and recorder. Tests: `src/shared/scene3d/sculpt.test.ts`, `src/shared/scene3d/editRequest.test.ts`,
  `test/graphics3d.test.ts`.
- statenet: the topics `scene3d-surface` and `scene3d-character` (`src/stateui/infrastructure/mcp/guide.ts`).
  stateui-mcp: the topics in `src/infrastructure/mcp/instructions.test.ts` and `test/toolSet.test.ts`.
- The runtime chunk is 202,710 bytes gzipped. The gate was raised by `MAPS_MOTION_GZIP_BYTES` (1,306),
  `SKINNING_GZIP_BYTES` (1,763) and `SCULPT_EXPORT_GZIP_BYTES` (1,964). The video recorder runs outside it. The look
  raised it by `LOOK_GZIP_BYTES` (366): the chunk is 205,157 bytes gzipped. The eased look raised it by
  `LOOK_EASE_GZIP_BYTES` (435, the owner's per-piece rule of 2026-12-07): the chunk is 206,030 bytes gzipped.

## Rules and Constraints
- Nothing is written while a handle is held; one `geometry` write per edit, on release or per operation.
- A mesh that is not `custom`, and a custom mesh whose `edit.mode` is `none`, behaves as before.
- The edit overlay is never exported, never in the scene's bounds and never what `hit` finds.
- The operation, mode and shading vocabularies are closed lists.
- The history stays in the page: undo is never written to state, never a request, and never undoes another person's
  change.
- The operations are pure, free of DOM and three.js, and outside the runtime chunk.
- A sculpt stroke and a skinned pose write nothing per frame: a stroke writes `geometry` once on release, and a pose
  or spring never writes state.
- The generators are pure, free of DOM, three.js and Node, in stateui-app `/core`'s logic; they throw rather than return a
  geometry past the limits, and their messages name inputs, never values. `scatter` is seeded, never random.
- `ui_state_get` shows only a picture type of the stream store, under its size cap, and never a URL.
