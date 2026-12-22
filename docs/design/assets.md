# Assets: icons, shapes, props and images as one part kind

Status: built (2026-12-22).

Asked for on 2026-12-22: "I think we need to add something for assets. Currently icons, shapes, etc are called
components, but I think it would be best to separate that into something like an assets branch; like themes,
components. Assets can be organized into a taxonomy in the assets branch. We can search assets, add assets, create asset
sets that can be shared."

## Where assets are now
Asset-like content is spread over three part kinds, so no one place lists, searches or shares it:

| Content | Kind now | Where |
|---|---|---|
| Icons (4,831 + Magnetic's 15) | `icons` (`<owner>/icon/<name>`) | icons org (7), `magnetic/seed/icon/` |
| Diagram shapes, clip art (1,092) | `components`, category `graphics` | universal org (6), `stateui-2d/seed/component/` |
| 3D figures and props (62) | `components`, category `graphics` | universal org (6), `statenet/seed/6/component/` |
| Images | `data` of model `universal.media.image` | images org (8) |
| Animation clips | `data` (`*.clips.json`) | universal org (6) |

Shapes and props were made components because a drawing already draws a composed component (`shapes-org.md`). That
works for rendering, but it puts 1,154 pieces of content beside the ~150 components that have behaviour, under one
"graphics" category in the Components view, and it keeps images out of the Blocks modal.

## Design
### One kind, `assets`, with a closed type
The part kind `assets` at `<owner>/asset/<name>` replaces the `icons` kind and takes shapes, props, images and clips
out of `components` and `data`. An asset's body is flat: a common header and the content of its type.

```json
{ "type": "shape", "taxonomy": "diagrams.bpmn", "title": "User task", "summary": "A task a person does",
  "tags": ["task"], "purposes": ["a step in a business process"],
  "tree": { "component": "drawGroup", "…": "…" }, "exposes": { "label": "…" } }
```

- `type` is a closed list (`ASSET_TYPES`), since the runtime treats each one differently: `icon` (`outline`, `filled?`:
  24×24 paths), `shape` (a 2D draw tree with `exposes`), `prop` (a 3D tree with `exposes`, `rig?`, `sockets?`), `image`
  (`model` and `records.image`, the `universal.media.image` record), `clip` (`model` and `records`, animation clips).
  `font` and `sound` would come later as types, not kinds.
- Names stay one space per owner: `universal.bpmn.userTask`, `arrow-left`.
- A node uses an asset as it used the part before: `icon: "home"`; `{ "component": "universal.bpmn.userTask" }` (a shape
  or a prop expands as a composed component does); an image or a clip is read at `$.runtime.assets.<name>` (an image
  node: `{ "component": "image", "<-raster": "$.runtime.assets.<name>.records.image" }`). Assembly puts the icons an app
  names in the document's `icons`, and the images and clips it reads in `document.assets`; the runtime places those at
  `$.runtime.assets`, which never syncs.
- Components keep only parts with behaviour or layout. A composed component that is a picture is an asset.

### The taxonomy
Every asset has a `taxonomy`: a dotted code under one of nine fixed roots, `ui`, `diagrams`, `illustration`, `nature`,
`people`, `objects`, `places`, `textures`, `scenes` (`ASSET_TAXONOMY_ROOTS`). Below the root the code is the
publisher's (`ui.arrows`, `diagrams.bpmn`, `nature.animals`, `textures.wood`). `taxonomy` replaces `category` for
assets; the nine component categories stay for components.

### The Assets branch
- statenet: `$.assets` beside `$.components` and `$.themes` in the tree view, each asset of the owner a leaf, used when the
  app names it as an icon, places it as a component or reads its records.
- Magnetic: a Blocks layer `assets` lists the public owners' shapes, props, images and clips, one chip per taxonomy root,
  searched by title, tags, purposes and taxonomy code. Pressing a shape, a prop or an image links it into the owner's
  assets (once) and places it as a component is placed; a clip has no node of its own (a figure plays it).

### Search and add
- `ui_assets_search` replaces `ui_icons_list`: `query`, `type`, `taxonomy` (a code and everything below it), `set`, `from`
  (`own` or `library`), `limit`. It ranks with BM25 over purposes, names, summaries, tags and taxonomy steps; when the
  words fill fewer places than the limit, the images closest in meaning fill the rest. With no query it lists by name
  and counts the assets at each taxonomy code. An owner's asset hides a public one of the same name.
- `ui_assets_write` replaces `ui_icons_write` and writes any type (`{ op: 'set', name, asset }`, `{ op: 'remove', name }`),
  each operation through `WritePart` and `assetPartProblems`. Releases, `ui_version take` (link or copy) and part
  references work as for every kind.

### Asset sets are bundles
A set is a `bundles` part whose `parts` name assets: `{ "title": "BPMN", "parts": { "assets": [ … ] } }`. Giving it
`terms` makes it a pack, so free, sold and leased sets work as packs do (`packs.md`). The icons org's 41 packs, the
shape notations and the scene bundles are asset sets. Sharing a set across owners is taking it.

## Rules and Constraints
- `type` and the taxonomy roots are closed lists in code; the codes below the roots are the publisher's.
- An asset holds content only. Anything with a controller, logic or app layout is a component.
- Asset bodies are stored as `json`, never `jsonb`, and no ordered map uses integer-like keys.
- `$.runtime.assets` is runtime state: it never syncs.

## Decisions
- Assets are a new part kind, `assets`, that absorbs the `icons` kind and the shapes, props and images stored as
  components and data; not a view over the kinds as they were (owner, 2026-12-22).
- Clips are assets of type `clip`, and the taxonomy's first level is the nine roots above (owner, 2026-12-22, accepting
  the proposal with "Build it now").

## As built
Built 2026-12-22.

- **stateui-app.** `core/blueprint/types.ts` (`ASSET_TYPES`, `AssetPart`), `core/assets/assetParts.ts` (`ASSET_TAXONOMY_ROOTS`,
  `assetPartProblems`, `isTaxonomyCode`, `assetSearchWords`); the kind in `core/types.ts`, `core/versions/address.ts` and `hash.ts`; assembly
  (`assemble/assembleApp.ts`: shapes and props expanded, icons, `document.assets`), validation (`validateApp.ts`),
  `links/runtimePath.ts` and `dom/mount/mountApp.ts` (`$.runtime.assets`). Tests: `assetParts.test.ts`,
  `assemble.test.ts`, `blueprint.test.ts`, `bundle.test.ts`, `versioned.test.ts`.
- **statenet.** `SearchAssets.ts` and `WriteAssets.ts` (`ListIcons` and `WriteIcons` removed); `ui_assets_search`
  (`catalogTools.ts`) and `ui_assets_write` (`nodeTools.ts`), the guide and instructions; `partSource.ts` (`namedAssets`),
  `partChecks.ts`, `partReferences.ts` and `partAppCheck.ts` (an app's node names reach its assets);
  `stateUiLibrary.readIconSeed` reads `asset/` icons and `parts.assets` packs; `ComponentCatalog.orgIcons` and
  `orgIconPack`, which the search falls back to on a server with no seed owners; `seed.ts` prunes a seed owner's parts
  the seed no longer holds when its hash changes. The edge: `blocks.ts` (the assets layer, `assetNode`),
  `viewRoutes.ts` (the assets blocks and their use), `inspector/viewInfo.ts` (`$.assets`), `http/inspect.ts`
  (`placeAsset`), `http/text.ts` (the taxonomy roots' names). Tests: `blocks.test.ts`, `viewInfo.test.ts`,
  `partSource.test.ts`, `partReferences.test.ts`.
- **stateui-pg.** `migrations/0005_assets.sql` deletes the `icons` parts, releases and embeddings and swaps the kind
  checks to `assets`; `partReadModel.ts`.
- **stateui-mcp.** The seed builds write assets through `ui_assets_write`: `buildIconSeed.mjs` (4,831 icons, 41 packs, under
  `ui.<category>`), `buildShapeSeed.mjs` (`shapeAsset`, `shapeTaxonomy`), `scene/index.mjs` (`propAsset`, `clipAsset`,
  `PROP_TAXONOMY`; the motion controllers read their family's clip set at `$.runtime.assets` and run in the browser),
  `buildSceneSeed.mjs`, `buildImageSeed.mjs` (`imageAsset`, `imageTaxonomy`). Tests: `assetTools.test.ts`,
  `icons.test.ts`, `shapes.test.ts`, `scene.test.ts`, `images.test.ts`, `libraryTake.test.ts`, `tools.test.ts`, `toolSet.test.ts`.
- **Seeds.** `statenet/seed/7` (icons), `stateui-2d/seed` (1,091 shapes), `statenet/seed/6` (62 props, 8 clip sets),
  `statenet/seed/8` (images), `magnetic/seed/asset` (the editor's 15 icons, under `ui.system`), each pack's `parts.assets`.
- **stateui-components.** `scripts/core-icons.ts` reads the core pack's `asset/` icons.
- **Magnetic.** `buildSystemSeed.mjs` writes the editor's icons with `ui_assets_write`; `editor.mjs` adds the Blocks layer.
- **Known gap.** Copying an app keeps the target's asset of the same name, since a rename does not rewrite asset
  references yet: a target with a different shape of that name shows its own.
- **Not built.** An Assets view of its own in the editor (the Blocks layer lists and places assets), the taxonomy as a
  `references` part each org curates, and drawn card previews for assets (cards show the layer's glyph).
