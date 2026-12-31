# Unity packages as GLB models

Status: built (2026-12-27).

Asked for on 2026-12-27: "We don't always have the source. Can we convert unity?", then "Build the converter". The
first packs are Synty's (a SyntyPass, owner, 2026-12-27), downloaded as Source (FBX), Unity, Unreal and Godot editions.
Later ask: "Let's create an org for synty. We'll put all of the assets under that org. Only the geekshake org has access
to this org right now." Then "Unity, else Source" per pack, "I don't want to lose resolution", and "I don't want to
lose anything that might be valuable in the unity files." The output is loaded into the org by statenet-server's
`assets load` ([magnetic-market.md](magnetic-market.md)).

## Design
scene3d's `model` and `mesh` load GLB (binary glTF 2.0) of at most 10 MiB, with PNG or JPEG textures. A Unity package
holds what is needed to make one without Unity: a `.unitypackage` is a gzipped tar with a folder per asset, named by
its guid, holding `pathname`, the `asset` bytes and Unity's `asset.meta`. The models are the original FBX files, and
the prefabs and materials are text YAML that names everything by guid.

`node bin/unity-glb/cli.mjs <package> <out-dir>` (`npm run assets:unity -- …`) writes one GLB per prefab, because a
prefab is what a Unity user places: a mesh with its materials chosen, or several meshes, and nested prefabs, put
together. It is plain Node over three's `FBXLoader` and `GLTFExporter`, which are already in the workspace. Blender is
not needed.

- **Meshes.** An FBX is loaded the way Unity imports it: in metres, scaled by its `.meta`'s Scale Factor (`globalScale`)
  times its `UnitScaleFactor` when Convert Units (`useFileScale`) is on, with UV V flipped to glTF's top-left origin,
  and with vertex colours dropped. Unity moves each node's rotation pivot into the GameObject and re-centres the mesh on
  it, so a mesh that a prefab GameObject places is re-centred the same way. An FBX that is instanced as a whole is
  offset by its top node's pivoted transform. Unity mirrors X on import, so a Unity position (x, y, z) is (-x, y, z) in
  glTF and a rotation (x, y, z, w) is (x, -y, -z, w).
- **Prefabs.** A prefab is either its own GameObjects (Transform, MeshFilter, MeshRenderer, SkinnedMeshRenderer) or a
  PrefabInstance of an FBX or of another prefab, with overrides. Inactive GameObjects, including those under an inactive
  parent, are left out. Each character prefab holds every character of `Characters.fbx` and switches all but one off. A
  skinned mesh keeps its FBX's bones and its clips; the prefab's own GameObjects of the same bones are dropped, and what
  hangs on them moves onto the FBX's bone, so the clips' tracks name one skeleton. Synty's character FBX hangs each skin
  bone under a chain of namesakes from the bone the clips move; the skin is bound to the top of each chain, what hangs
  on the chain moves there, and the FBX copy keeps only meshes, skin bones, colliders and their parents. The root's
  position is dropped, and its rotation and scale are kept.
- **Clips.** With `--clips <Base Locomotion package>`, each skinned character gets Synty's in-place POLYGON `Idle`,
  `Walk`, `Run`, `Jump`, `Crouch` and `CrouchWalk` (masculine, or feminine when its path says so), retargeted from the package's skeleton: each shared
  bone (by name) turns in the world as the source bone turns from the package's T-pose, laid on the character's bind
  T-pose, sampled at 30 fps; the hips move as the source hips do, scaled by the hips' heights.
- **Materials.** A `.mat` gives its base, normal and emission maps and its colour, alpha clip, transparency, culling,
  smoothness and metalness. These are read from Synty's shader names, URP Lit, Standard and HDRP, in that order.
  Emission counts only when the material turns it on. Shader graphs and effects (wind, triplanar) do not carry over.
  Textures are embedded in each GLB: PNG and JPEG unchanged, TGA decoded and written as PNG.
- **Ids that cannot be read.** Unity names the objects inside an FBX by hashed ids, so in an FBX with several meshes a
  renderer is matched by its GameObject's name. A variant's override applies to every mesh when all overrides of that
  slot name the same material. A slot still open takes the material that other prefabs in the package give most often
  to the same FBX material name, and otherwise it is grey. `manifest.json` records each file's size and these notes.

## Rules and Constraints
- Plain Node, no Python or Blender (the workspace rule), and nothing is downloaded.
- A GLB names its textures by uri and the textures are files beside it (`--embed` puts them in the GLB instead), so
  a shared atlas is stored once; the page hands a model its texture assets.
- Nothing of the package is dropped: every file is also written as it is under `sources/`.
- Names are unique with case ignored, as the part store ignores it. A model of a shared pack (Synty's `generic`, in
  most packages) names no package, in its summary or as its `source`, so every package converts it alike.
- The packs are licensed for the owner's use. The output is kept out of git.

## As built
- `bin/unity-glb/`: `cli.mjs` (the command, the manifest and the summary), `unityPackage.mjs` (the tar reader),
  `unityYaml.mjs` (documents, references, modifications, materials), `fbx.mjs` (loading, unit scale, UV flip),
  `prefabs.mjs` (`PrefabConverter`: prefabs, instances, pivots, materials, colliders, FBX files no prefab uses, the
  learned fallback), `colliders.mjs` (box, sphere, capsule and mesh colliders; a mesh collider's mesh from an FBX or a
  `.asset` Mesh document, chosen by file id), `catalog.mjs` (titles, names and tags from paths, the pack's short name, `factsOf`, and the
  logic engine run over `taxonomy.logic.json`, the lookup tables that give a path its taxonomy code), `materials.mjs`, `glb.mjs`, `images.mjs` (TGA decoding, PNG
  encoding), `clips.mjs` (`readLocomotion`, `fitClips`), `three.mjs` (three in Node). Root script `assets:unity`.
- Options: `--prefix` (default `synty`), `--pack`, `--title`, `--credit`, `--filter`, `--limit`, `--embed`,
  `--no-animations`, `--clips`, `--no-sources`. Output: `models/**.glb`, `textures/` (every image, TGA as PNG), `sources/`
  (every file as it is) and `manifest.json` (pack, textures, models with taxonomy, tags, bounds, clips, colliders and
  textures, sources, skipped).
- POLYGON Dark Fantasy (Unity 2022.3 edition): 1,222 models (140.9 MB), 678 with colliders, 238 textures (153.8 MB),
  3,252 source files, 43 particle-effect prefabs skipped, 91 material slots left grey, in about 40 s.
- A collision mesh (`Collision/` or `*_Collision.fbx`) no prefab uses is no model: it is kept as a source, and a
  prefab's mesh collider still reads it (87 in Dark Fantasy, about 1,040 across the surveyed packs).
- Not covered: particle systems, terrain, `.anim` clips outside FBX files, LODs beyond what a prefab shows, demo
  scenes as levels, and material variants. Unreal packages need the Unreal editor to export. No tests: the tool was
  checked against a whole pack.
