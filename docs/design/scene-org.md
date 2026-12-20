# The universal org: 3D figures, motion, props and staging as blocks

Status: built (2026-12-08).

The shapes and the scene parts are one org, the universal org (owner 6), since 2026-12-20 (owner: "these universal
components and shapes, those go in the universal org"; `components-view.md`). Its seed is two folders read as one:
stateui-2d's `seed/` (the shapes) and statenet's `seed/6` (the scene parts).

Asked for on 2026-12-08: "We've created building blocks for ui (components and layouts), data (models), 2D (shapes),
theme (colors, etc.) I'm thinking we can do the same for 3D. We have skeletons for articulating, bipedal, etc. Those
could be generic blocks we can use for 3D animation." Then: "Draft the 3D doc".

## Design
The universal org is a new public seed owner, 9 (`SEED_OWNERS.scene`, address name `scene`), beside the library (4), the
theme org (5), the universal org (6), the icons org (7) and the images org (8). Like the universal org it holds parts of kinds that exist (`component`, `data`,
`model`, `logic`, `theme`), built through the tools, and adds no code repo. Versions, linking, search and the library's
take work for it as for the other orgs.

The blocks only combine if they agree on a skeleton. A walk clip moves any biped only when every biped names its bones
the same way and stands the same way at rest. The one piece of new code is therefore a closed list of **rig
families** and a check that a figure or a clip keeps to its family.

### Rig families
A family is a closed list of bone names, the parent of each, and the direction each bone points at rest. The list is
`RIG_FAMILIES` in `stateui-app/src/core/shape/rigs.ts`, beside `BONE_NAME` and `MAX_SKIN_BONES` (32).

| Family | Bones | Count |
|---|---|---|
| `biped` | `hips`; `spine`, `chest`, `neck`, `head`; `shoulderL`, `upperArmL`, `forearmL`, `handL` and the `R` side; `thighL`, `shinL`, `footL`, `toeL` and the `R` side | 21 |
| `quadruped` | `hips`; `spine`, `chest`, `neck`, `head`, `jaw`; `earL`, `earR`; `tail1` to `tail3`; `frontUpperL`, `frontLowerL`, `frontPawL` and `R`; `hindThighL`, `hindShinL`, `hindHockL`, `hindPawL` and `R` | 25 |
| `bird` | `hips`; `spine`, `chest`, `neck1`, `neck2`, `head`, `beak`; `tail`; `wingUpperL`, `wingLowerL`, `wingTipL` and `R`; `thighL`, `shinL`, `footL` and `R` | 20 |
| `chain` | `seg1` to `seg12`, each the parent of the next: a serpent, a fish, a tentacle, a rope | 12 |
| `hand` | `wrist`; `thumb1` to `thumb3`, `index1` to `index3`, `middle1` to `middle3`, `ring1` to `ring3`, `little1` to `little3` | 16 |
| `arm` | `base`, `turret`, `upperArm`, `forearm`, `wrist`, `gripL`, `gripR`: a robot or crane arm | 7 |

The rest pose is the same for every member of a family: y up, the front +z (the side `look` turns from), the feet on
y 0, the limbs hanging straight down (`-y`) and the spine and neck straight up. A pose turns each bone from that rest
about its head in its parent's posed frame (`posedBones`), so a clip's degrees mean the same for a tall figure and a
short one. Proportions differ; directions do not. Where feet must land on the ground for a figure of other
proportions, `reach` plants them.

A figure may carry bones beyond its family's (hair, a cape, antennae) up to 32 in all, named with an `x` prefix
(`xHairL`), for springs. Clips never key them.

A composed part and a clip name their family in `rig`. A `skin` whose bones lack one of the family's, give one a
different parent, or point one more than 20 degrees from its rest direction is `SUI-RIG-BONES`; a clip key that names
a bone outside the family is `SUI-RIG-CLIP` (paths and names, never values).

### Figures
A figure is a composed component whose root is a `group3d` with:

- `body`, a `mesh` with custom geometry (made by `loft`, `revolve` and `mirror` in the build), its `skin`, `springs`
  on the tail, ears or hair, and `look` on `head` with `chain: 2`.
- `attach`, `group3d` nodes following bones (`bone: { mesh: "body", name }`), empty: `head`, `handL`, `handR`,
  `back`, `hips`. A hat, a tool or a backpack is written into one and moves with that bone.

The figure exposes its `position`, `rotation`, `scale`, `children.body.material`, `children.body.pose` and
`children.body.animate`, and the attach groups' children. Its height at scale 1 is nominal: 1.8 for a biped, 0.6 at
the shoulder for a quadruped, 0.3 for a bird. Figures are plain and stylized, not characters: a person, a child, a
robot, a dog, a cat, a horse, a small bird, a large bird, a snake, a fish, a hand, an industrial arm.

### Clips
A clip is a record of the `universal.model.clip` model: `{ rig, duration, loop, keys, blend }`, `keys` the `keyframes`
animation's keys with `pose` only (at most 256). The org's datasets hold a family's clips, keyed by name:
`universal.data.biped.walk`. An app binds the dataset in `uses.data`, and a rule sets the figure's `animate` from a record:
`{ name: "keyframes", ...$.data.bipedClips[$.data.walker.mode] }`. Clips play in place; moving across the floor is the
game loop's body speed, `path` or `route`.

| Family | Clips |
|---|---|
| `biped` | idle, walk, run, jumpRise, jumpAir, jumpLand, fall, sit, sitIdle, stand, wave, point, pickUp, push, turnLeft, turnRight, talk, cheer |
| `quadruped` | idle, walk, trot, gallop, sit, lie, jump, sniff, shake |
| `bird` | idle, hop, peck, flap, glide, land |
| `chain` | slither, swim, coil, sway |
| `hand` | open, fist, point, grip, pinch, thumbsUp, wave |
| `arm` | rest, pick, place, sweep |

### The controller
`universal.logic.walker` is a logic module: a machine with the states `idle`, `walk`, `run`, `jump` and `fall`, driven
by the game loop's body (its speed, its contacts, the held keys) and a pressed floor point (`heading`, `route`). It
keeps the figure's state at `$.data.walker` (`mode`, `target`, `heading`) and sets the figure's `animate` from the
bound clips with the clip's `blend`, so the figure eases from one clip to the next. An app takes it, binds a clip
dataset, and links its figure's `animate` and `rotation` to it. `universal.logic.flyer` (`idle`, `flap`, `glide`, `land`)
and `universal.logic.swimmer` do the same for birds and chains.

### Props
A prop is a composed component, a `group3d` of meshes, made to a real size in metres with its origin on the floor at
its centre and its front +z. A prop lists its **sockets**: named points `{ at: [x, y, z], facing? }` where a figure or
another prop meets it (a chair's `seat`, a door's `handle`, a table's `top`, a shelf's `shelf1` to `shelf3`). They are
the 3D counterpart of a shape's anchors: `ComposedPart.sockets`, at most 32, stored beside the tree.

| Kit | Props |
|---|---|
| room | floor tile, wall, wall with door, wall with window, door, window, stairs, column, railing |
| furniture | chair, stool, table, desk, sofa, bed, shelf, cabinet, lamp, rug, plant pot |
| outdoor | tree (round, pine, palm), bush, rock, grass patch (`scatter` into a `repeat3d`), fence, bench, path tile, lamp post |
| play | crate, barrel, coin, key, chest, ball, cone, ramp, platform |
| mechanisms | hinge (a door, a lid), slider (a drawer), wheel set, turntable, lever; each with clips of the `group3d`'s rotation or position, not of bones |

### Staging
- **Light rigs**: composed `group3d`s of `light`s: studio (key, fill, rim), daylight, overcast, dusk, night, stage
  spot. Each light's colour is a palette token.
- **Camera moves**: clips of the `universal.model.cameraClip` model (`keys` with `position` and `target`, or a `path`):
  orbit, dolly in, dolly out, crane up, follow, flythrough, reveal.

### Materials
Materials are a theme facet, `material` (owner, 2026-12-08), so a theme restyles a scene as the palette restyles shapes. The facet's
group `material` holds named sets of tokens: `material.wood.color`, `material.wood.roughness`,
`material.wood.metalness`, and the same for metal, brushedmetal, glass, plastic, rubber, fabric, leather, stone,
concrete, skin, fur, foliage, water and ground. A colour is a palette role by default (`{color.accent.base}` for
plastic), so a palette facet recolours them. A mesh's `material` fields take token references, as other components'
colours and sizes do. The theme org gains a few material facets (natural, toy, industrial, night). A material that
needs a picture (wood grain, a stone bump map) takes it from the images org's texture pack (`packs.md`).

### Packs
The org ships its parts as free packs (`packs.md`): one per rig family (its figures, clips and controller), one per
prop kit, and one for staging. Taking the biped pack gives an app the figures, the clip dataset and the walker in one
take.

### Build
`npm run scene:build -w @punyts/stateui-mcp` builds `statenet/seed/6` through the tools, as `shapes:build` does:
`scripts/scene/<family>.mjs` defines a family's figures and clips, `scripts/scene/<kit>.mjs` a kit's props. The build
renders a sheet per family (`sheet-<family>`: each figure playing each clip, in a validated app) and per kit, and with
`--sheets <dir>` saves `ui_screenshot`s of them for review.

### Tools and pages
- `ui_parts_search` with `library: true` finds the org's figures, props, clips and logic beside the other orgs.
- A guide topic `scene3d-blocks`: the families and their rest pose, a figure's attach groups, binding clips, taking
  the controller, sockets.
- `ui_validate` reports `SUI-RIG-BONES` and `SUI-RIG-CLIP`.

### What this needs in code
1. `RIG_FAMILIES`, the bone check and the clip check in stateui-app, with the two error codes in the catalog.
2. `rig` and `sockets` on `ComposedPart`, written by `ui_composed_write`.
3. The `material` facet in `FACET_GROUPS`, its tokens in `tokens.default.json`, and token references in a mesh's
   `material` (stateui-components and stateui-3d). The runtime chunk's gate is measured for it.
4. `SEED_OWNERS.scene` and owner 6 wherever owner 6 was added (statenet, statenet-pg, statenet-server).

Everything else is data the build writes.

## Rules and Constraints
- A rig family's bones, parents and rest directions are a closed list; a figure keeps every bone of its family and
  adds only `x`-prefixed bones; a clip keys only its family's bones.
- Every figure of a family stands in the family's rest pose: y up, front +z, feet on y 0, limbs straight down.
- Clips play in place. Travel is the game loop's, a `path` or a `route`.
- Props are made to size in metres, origin on the floor at the centre, front +z.
- Colours, roughness and metalness come from theme tokens, never literal values.
- No character, creature or prop copied or traced from a game, film, vendor asset pack or another tool; every mesh and
  clip is made by the build from parameters.
- The org is built only by `scene:build`; a part of seed 9 not made by it fails the seed test, until an account takes
  the org over (`packs.md`). No part may depend on being built by the script.
- Clips are skeletal. Physics, cloth, audio and moving a clip from one family to another are out of scope.

## Decisions
- Materials are a theme facet, not data records a rule copies into `material`: a theme restyles a scene, at the cost
  of token references in the mesh's material and the runtime chunk (owner, 2026-12-08).

## Choices made while building
The owner was away while this was built; these are the defaults taken, open to change.

- Part names follow the other orgs, `universal.<subject>.<name>`: `universal.biped.person`,
  `universal.biped.clips` (the dataset), `universal.scene.clip` (the model), `universal.motion.walker` (the
  controller), `universal.room.door`, `universal.staging.studio`, `universal.biped.bundle` (the pack). The names
  `universal.data.biped.walk` and `universal.logic.walker` above read as these.
- The attach groups are siblings of `body` under the root, each following its bone, so a figure's exposes name
  `children.<group>.children` directly.
- A controller is a lookup table plus a rule per mode, not a machine: a machine's state path names one value, while a
  table and rules capture `{id}` per record, so one module drives every figure in the bound dataset. The table maps
  airborne, rise and speed to `mode`; a rule per mode sets the record's `animate` from the bound clip; a rule turns
  `heading` toward `target`. Its record is the `universal.motion.mover` model (speed, vy, airborne, grounded, mode,
  at, target, heading, animate). The game loop or the app writes speed, vy and airborne. A quadruped controller,
  `pacer` (idle, walk, trot, gallop, jump), was added beside walker, flyer (idle, hop, flap, glide) and swimmer
  (slither, coil on the ground; swim, sway in water). Hands and arms have none.
- The clip model's `rig` is optional: mechanism clips (`universal.mechanisms.clips`) key a `group3d`'s `rotation`
  or `position` and name no family. The `motion3d` animate fields are closed, so a rule copies `duration`, `loop`,
  `keys` and `blend` from the record rather than spreading it.
- The brushed metal token is `material.brushedmetal`, lower case like the other token names.
- Materials resolve in stateui-3d through the scene's token reader; the runtime chunk's gate grew by 93 bytes. A
  material's colour is a palette token, so a palette facet recolours it too.
- The quadruped and bird spines run forward (+z) from the hips to the head, the tail back (-z) from the hips; the
  chain runs back (-z) from its head segment, `seg1`.
- The grass patch scatters points on a box's top (`scatter`) into the records of a `repeat3d` of blades.
- Every pack carries `terms: { licence: "free" }`.
- Sockets' `facing` is optional; a socket with none (a ball's `top`, a hinge) has no direction.
- Magnetic's Theme page picks every facet kind but material (`PAGE_FACET_KINDS`): its model has no material field.
  An agent sets a material facet with `ui_theme_write`; a material picker on the page is open.
- A metalness or roughness given as a string must reference a number token; another token is refused when written.
- The sheets light each scene with the studio rig and `environment: "none"`, so they show the rig works.

## For the owner
- The address name: `scene` is used here.
- Every family and kit was built in one stage.
- The robot's sit and cheer poses stretch its four-sided body at the hips and shoulders (automatic skin weights over
  few sides); the sheet shows it. A second pass on its shape or weights is open.

## As built
- stateui-app: `src/core/shape/rigs.ts` (`RIG_FAMILIES`, `rigSkinIssues`, `rigClipIssues`),
  `src/core/assemble/rigChecks.ts` (`SUI-RIG-BONES`, `SUI-RIG-CLIP` in `validateApp`),
  `src/core/convention/sockets.ts`, the codes in `src/core/errors/catalog.ts`, `rig` and `sockets` in
  `ComposedPart`, the `material` facet in `src/core/theme/facets.ts` and its tokens in `tokens.default.json`.
  Test: `src/core/shape/rigs.test.ts`.
- stateui-components: `atoms/mesh/mesh.state.json` takes tokens for metalness and roughness. stateui-3d:
  `src/materials.ts` reads them through the token reader; test `src/materials.test.ts`; gate in
  `runtime-chunk/build.test.ts`.
- statenet: `SEED_OWNERS.scene` (`src/seed.ts`), owner 6 in the edge's lists, `rig` and `sockets` in
  `WriteComposed` and `ui_composed_write`, the guide topic `scene3d-blocks` (`src/stateui/infrastructure/mcp/guide.ts`),
  and `seed/6` (89 parts). statenet-pg: owner 6 in `edge-migrations/0001_edge.sql`. statenet-server:
  `src/storage/ownerNumbers.test.ts`.
- stateui-mcp: `scripts/scene/` (`kit.mjs` the geometry and figure helpers; `biped`, `quadruped`, `bird`,
  `chain`, `hand`, `arm` with 12 figures and 48 clips; `room`, `furniture`, `outdoor`, `play`,
  `mechanisms` with 44 props and 7 mechanism clips; `staging.mjs` with 6 light rigs and 7 camera moves; `logic.mjs`
  with the three models and four controllers; `index.mjs` with the 12 packs), `scripts/buildSceneSeed.mjs`
  (`npm run scene:build`, `scene:check`, `--sheets <dir>`), and the material facets natural, toy, industrial and night
  in `scripts/themes/facets.mjs` (seed 5). Tests: `test/scene.test.ts`, `test/composedTools.test.ts`,
  `src/infrastructure/mcp/instructions.test.ts`.
