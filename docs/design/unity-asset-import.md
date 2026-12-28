# Unity packages as GLB models

Status: built (2026-12-27).

Asked for on 2026-12-27: "We don't always have the source. Can we convert unity?", then "Build the converter". The
first packs are Synty's (a SyntyPass, owner, 2026-12-27), downloaded as Source (FBX), Unity, Unreal and Godot editions.
Later ask: "Let's create an org for synty. We'll put all of the assets under that org. Only the geekshake org has access
to this org right now." Loading the converted files into that org is the next step and is not part of this tool.

## Design
scene3d's `model` and `mesh` load GLB (binary glTF 2.0) of at most 10 MiB, with PNG or JPEG textures. A Unity package
holds what is needed to make one without Unity: a `.unitypackage` is a gzipped tar with a folder per asset, named by
its guid, holding `pathname`, the `asset` bytes and Unity's `asset.meta`. The models are the original FBX files, and
the prefabs and materials are text YAML that names everything by guid.

`node bin/unity-glb/cli.mjs <package> <out-dir>` (`npm run assets:unity -- …`) writes one GLB per prefab, because a
prefab is what a Unity user places: a mesh with its materials chosen, or several meshes, and nested prefabs, put
together. It is plain Node over three's `FBXLoader` and `GLTFExporter`, which are already in the workspace. Blender is
not needed.

- **Meshes.** An FBX is loaded the way Unity imports it: in metres (the file's `UnitScaleFactor`), with UV V flipped to
  glTF's top-left origin, and with vertex colours dropped. Unity moves each node's rotation pivot into the GameObject
  and re-centres the mesh on it, so a mesh that a prefab GameObject places is re-centred the same way. An FBX that is
  instanced as a whole is offset by its top node's pivoted transform. Unity mirrors X on import, so a Unity position
  (x, y, z) is (-x, y, z) in glTF and a rotation (x, y, z, w) is (x, -y, -z, w).
- **Prefabs.** A prefab is either its own GameObjects (Transform, MeshFilter, MeshRenderer, SkinnedMeshRenderer) or a
  PrefabInstance of an FBX or of another prefab, with overrides. Inactive GameObjects, including those under an
  inactive parent, are left out. Each character prefab holds every character of `Characters.fbx` and switches all
  but one off. A skinned mesh keeps its FBX's bones and its clips. The root's position is dropped, and its rotation
  and scale are kept.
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
- Each GLB must stand alone, because `model` reads one file. Textures are therefore copied into every GLB that uses
  them, and a GLB over 10 MiB is flagged in the manifest.
- The packs are licensed for the owner's use. The output is kept out of git.

## As built
- `bin/unity-glb/`: `cli.mjs` (the command, the manifest and the summary), `unityPackage.mjs` (the tar reader),
  `unityYaml.mjs` (documents, references, modifications, materials), `fbx.mjs` (loading, unit scale, UV flip),
  `prefabs.mjs` (`PrefabConverter`: prefabs, instances, pivots, materials, the learned fallback), `materials.mjs`,
  `glb.mjs` (export, then textures embedded in the binary chunk), `images.mjs` (TGA decoding, PNG encoding),
  `three.mjs` (three in Node: no texture loading, a `FileReader` over `Blob`). Root script `assets:unity`.
- POLYGON Dark Fantasy (Unity 2022.3 edition, 3,316 assets, 1,142 prefabs): 1,099 GLB files in about 35 s, all under
  10 MiB (median 1.8 MB, total 2.2 GB, most of it the shared atlas copied into each file). 43 particle-effect prefabs
  have no meshes and are skipped. Four window walls take a learned material for two slots. A sample was checked by
  loading the files back with three's GLTFLoader (sizes in metres) and by rendering them: buildings, a wagon put
  together from its parts, props, a tree, and characters in bind pose with their textures.
- Not covered: particle systems, terrain, Unity-serialized meshes (`.asset`, such as ProBuilder), `.anim` clips outside
  FBX files, LODs beyond what a prefab shows, and FBX files no prefab uses (123 in Dark Fantasy). Unreal packages need
  the Unreal editor to export. No tests: the tool was checked against a whole pack.
