# The Magnetic market, model assets and the Synty org

Status: built (2026-12-28); Dark Fantasy is loaded into the hosted `synty` org.

Asked for on 2026-12-27, after the Unity converter ([unity-asset-import.md](unity-asset-import.md)): "Let's create an
org for synty. We'll put all of the assets under that org. Only the geekshake org has access to this org right now. We
bought the synty pass which give us full use of all their assets. Once we have a working POC, i.e. we can create a game
with the assets, we'll contact synty and see if they'd like to take ownership of the org and sell on the state net."
Then: "Create the synty org and load the Dark Fantasy GLBs", "I don't want to lose resolution, and I want this on the
statenet", "Perhaps we need to change the picture upload, and call it asset upload", "Let's use postgres for now",
"We should build out the market place as we build the org. The magnetic marketplace. I think it should be it's own
repo", and "Let's build the magnetic market using stateui and maybe some hard IP if needed." Later: "I want it all on the
statenet, under the synty org, on the hosted system. I will own the org for now, and we'll do our POC. There are 5
seats to the pass, so my small team in geekshake will be using it legally. Just don't let any other orgs access it."

## Design
Four pieces, each usable without the next: model and texture assets, asset upload, library grants, and the market.

### Model and texture assets
`ASSET_TYPES` gains `model` and `texture` (closed list, [assets.md](assets.md)).

```json
{ "type": "model", "taxonomy": "places.buildings", "title": "Wagon", "tags": ["wagon", "cart"],
  "purposes": ["a horse-drawn wagon in a medieval scene"],
  "file": { "type": "model/gltf-binary", "codec": "", "size": 412000, "segments": { "s0": { "at": 0, "bytes": "…" } } },
  "textures": { "PolygonDarkFantasy_Texture_01.png": "synty.darkFantasy.texture01" },
  "bounds": [2.69, 1.89, 6.38], "clips": ["Take 001"], "source": "POLYGON Dark Fantasy 1.4.1" }
```

```json
{ "type": "texture", "taxonomy": "textures.atlas", "title": "Dark Fantasy atlas 01",
  "file": { "type": "image/png", "codec": "", "size": 2100000, "width": 2048, "height": 2048, "segments": { "…": "…" } } }
```

- A model's GLB keeps its images by name: `images[i].uri` is a key of `textures`, and each value names a texture asset of
  the same owner. A texture is stored once however many models use it, and is read once per page. A GLB with its images
  inside (`bufferView`) needs no `textures`.
- Files are kept as sent: no re-encoding, no resizing. A texture is the PNG or JPEG the pack shipped.
- A node places a model asset by name, as a prop is placed: `{ "component": "synty.darkFantasy.wagon" }`. Assembly does
  not inline its bytes. It puts the model and its textures in `document.assets` and expands the node to
  `{ "component": "model", "<-src": "$.runtime.assets.<name>.file", "<-textures": "$.runtime.assets.<name>.textures" }`.
  The `model` node gains `textures` (a map from the GLB's image names to texture records), and stateui-3d's
  `bitmapImages` reads an image named there instead of refusing it as `external_uri`.
- Bytes reach the page as for an instance's records: the runtime opens a window, the page fetches the pieces and writes
  their text. For a record under `$.runtime.assets.<name>`, the page fetches `GET /assets/<owner>/<name>/<steps>`, which
  joins the record's pieces from the asset owner's byte tier after checking that the viewer's workspace may read that
  owner's library (its own, a public owner's, or a granted one). Pieces are immutable by hash, so the route answers
  `immutable` with the hash tag and the browser's cache serves a texture again.

### Nothing in a pack is lost
Asked for on 2026-12-27: "I don't want to lose anything that might be valuable in the unity files."

A third type, `source`, keeps an original file of a pack byte for byte: `{ type: 'source', taxonomy, title, file,
path, format }`, `path` the file's path in the package and `format` its extension. Every file of a package is loaded as
a source asset, in its own bundle `synty.<pack>.sources`, so a pack can be converted again as the converter learns
more, and nothing a conversion leaves out is gone. A source asset is never placed in an app.

What is converted, beside being kept:

| In the Unity package (Dark Fantasy) | Becomes |
|---|---|
| Prefabs (1,142) | model assets, as built |
| FBX files no prefab uses (123) | a model asset each, materials from what the package teaches |
| Unity-serialized meshes (`.asset`, 407) | read by the converter, so prefabs that use them are whole, and a model asset each when no prefab uses them |
| Textures (238 PNG and TGA, the colour alternates and decals included) | a texture asset each; TGA written as PNG, which is lossless |
| Materials (214 `.mat`) | the model's material settings; the alternates kept as sources until models take material variants |
| Demo scenes (5 `.unity`) | sources now; scenes of placed models later, as the game POC's first levels |
| Particle effects (45 prefabs), shader graphs (22), the animator and clip (2), scripts (9), volume profiles | sources only: nothing in StateUI draws them yet |

### Asset upload
Uploading a file to an asset replaces the picture path. `POST /assets/<owner>/<name>?type=<model|texture|image>` with
the file's bytes: the node checks the magic number, splits the file into 1 MiB order segments as sent (`splitOrder`),
holds them in the owner's byte tier, and writes the asset (the header fields come as query or a JSON part) through
`WriteAssets`, so every check an asset write has applies. `decodePicture` and `pictureToImage`, which turned a picture
over 2048 pixels or any JPEG into lossy blocks and which nothing calls, are removed. `paintField` keeps raster blocks,
since painting edits blocks.

The same use case serves the server's command, so a pack loads without a browser:
`statenet-server assets load --org <slug> <dir>` reads a converter's output folder (`manifest.json`, the GLBs, the
textures) and writes each texture, then each model, in batches, flushing the tier between batches so memory stays flat.
A batch of 25 files is written in as few writes as fit 8 MiB of text (`writeFileAssets`), each one save of the parts
(`UiPartRepository.writeAll`), and released in one more (`ReleasePart.executeAll`): one by one, each file cost two saves
of the org's part index, a few MB in the record, about 3 s a file (2026-12-29). A batch the authority refuses (a full
store) is written again one file at a time, so each file gets its own answer.

### Library grants and the org's storage
- An org's library is read by the public owners' readers as now, and by the workspaces its grants name. A grant is an
  org record: `{ publisher, reader }`, kept in the edge's records with the orgs. `LibraryReleases` is given the
  publishers that grant a workspace beside the public owners, read again at most once a minute as the priced packs are.
  A link to a part of a publisher that does not grant the reader resolves to nothing, as a link to a non-public owner
  does now.
- `MAX_OWNER_BYTES` (1 GiB) becomes the default of a per-owner limit the tier asks for (`ByteTier` option
  `limitOf(owner)`); an org's limit is a server setting of the org.
- `statenet-server org create <slug> --name <name>`, `org grant <publisher> <reader>`, `org revoke …` and
  `org bytes <slug> <GiB>` set these from the host. The Synty org is `synty`, granted to `geekshake`, with 50 GiB.

### The market
`magnetic-market` is a new repo (FSL-1.1-ALv2, like magnetic and magnetic-agent): the Magnetic market's pages as StateUI
and the code behind them.

- **Pages** (`seed/`, built through the tools by `npm run market:build`, as magnetic's system seed is): the market home
  (the publishers and packs the viewer may read, searched by words and taxonomy), a publisher's storefront, and a pack's
  page (its assets as cards, a model's 3D preview in a `scene3d`, its terms, and Take). The pages are system pages
  (owner 1) that statenet-server installs beside the product's seed. Texts in en, de, fr and es.
- **Code** (`src/`, the "hard IP"): `magneticMarket(options)` implements statenet's `EdgeMarket` port, as magnetic-agent
  implements `EdgeAgent`: the listing (publishers, packs and their assets as the viewer's workspace may read them), the
  routes `GET /market`, `/market/<publisher>`, `/market/<publisher>/<pack>`, and `POST /market/take`, which takes a pack
  into a workspace the person manages through `TakeLibraryPart`. statenet holds only the port and the building blocks;
  only statenet-server depends on magnetic-market.
- **Selling** stays as built for packs (`packs.md`): a priced pack's Take is the buy page. Paying publishers (Stripe
  Connect) is a later design and the owner's decision.

### The Synty org
The org `synty`, granted to `geekshake` only. Each Synty pack is one bundle of its models and textures,
`synty.<pack>.bundle`, with terms `free` and credit "Synty Studios" while only geekshake reads it. Asset names are
`synty.<pack>.<name>` (`synty.darkFantasy.wagon01`). Synty's shared content (`PolygonGeneric`, carried by most packs)
is its own pack, `generic`, stored once.

The taxonomy says what a thing is, never which pack it came from: the pack is the asset's bundle and a tag, so
`objects.props.furniture` lists chairs from every pack. A file's name prefix decides the kind, then its folders under
`Prefabs` deepest first, else `objects.props`. The rules are StateUI, not code (owner, 2026-12-28: "Only when absolutely
necessary do we create hard IP"): `bin/unity-glb/taxonomy.logic.json` is a logic module of lookup tables over a path's facts
(prefix, folder, parent folder, name words, pack), run by the logic engine; `catalog.mjs` only cuts a path into those facts
(`factsOf`):

| Root | Steps | From |
|---|---|---|
| `objects` | `props` (`furniture`, `containers`, `food`, `lighting`, `banners`, `signs`, `debris`, `tools`, `runes`, `traps`), `weapons` (`guns`, `melee`, `modular`), `vehicles` (`mechs`, `parts`), `items`, `icons`, `primitives` | `SM_Prop_`, `SM_Wep_`, `SM_Veh_`, `SM_Mech_`, `SM_Item_`, `SM_Icon_`; a prop's third step from its folder or a word of its name |
| `places` | `buildings` (`modular`, `presets`), `interiors`, `environment` | `SM_Bld_` (a `Base` or `Parts` folder is modular), `SM_Env_` that is not nature |
| `nature` | `plants` (`trees`), `rocks`, `terrain`, `animals` | `SM_Env_` names of rock, plant and ground words; `SM_Tree_`, `SM_Rock_` |
| `people` | `characters` (`remains`), `parts`, `attachments` | `SM_Chr_`; modular body parts and Sidekick's `SK_<SPECIES>_<PART>_` meshes; `Attachments` folders |
| `scenes` | `effects` (`fire`, `smoke`, `weather`, `water`, `impact`, `magic`, `light`, `misc`), `skies`, `sources` | `FX_<Kind>_`, skydomes and clouds; every original file is `scenes.sources` |
| `textures` | `atlas`, `alts`, `emissive`, `decals`, `fx` | the texture's folder |

Per pack, the Unity edition is converted when Synty sells one, else the Source edition (owner, 2026-12-27).

## Rules and Constraints
- Asset files are stored and served as sent. Nothing in the upload, the store or the route re-encodes or resizes them.
- An asset's bytes are read only by a workspace that may read its owner's library: the owner's, a public owner's or a
  granted one. A grant is checked on every read, so a revoked grant stops the next read.
- Model and texture bytes are never inlined in an app document; the document carries references, and the page reads
  them through `/assets`.
- The market's pages are StateUI apps built through the tools; its code holds the listing, the routes and the take.
  statenet never imports magnetic-market.
- Asset bytes are in Postgres for now (owner, 2026-12-27); the cold tier stays available when that outgrows RDS.
- The Synty files are licensed to us; nothing outside the `synty` org's grants reads them until Synty agrees.

## Decisions
- No loss of resolution: files are kept as sent (owner, 2026-12-27).
- Asset bytes in Postgres for now, not S3 (owner, 2026-12-27).
- The upload is called asset upload (owner, 2026-12-27).
- The market is its own repo, built with StateUI and code where it needs it (owner, 2026-12-27).
- The Synty org is read by geekshake only until Synty takes it over (owner, 2026-12-27).
- The owner owns the `synty` org for now; the hosted org is made on the site, then granted and loaded from the EC2
  host (owner, 2026-12-27 and 2026-12-28: "Use the tunnel", then "If the grant is slow again, load it from the EC2
  host"). The tunnel cannot write: hosted, only the aggregate writes people's state, and the app role is refused
  `namespace_head`.

## As built
- stateui-app: `model`, `texture` and `source` asset types and their checks (`src/core/assets/assetParts.ts`,
  `SUI-USES-ASSET`), a node naming a model asset expanded to a `model` node (`assembleApp.ts`), media windows over
  `$.runtime.assets` (`runtime/protocol.ts`, `mediaUrl.ts`, `validate.ts`); `decodePicture` removed.
- stateui-3d: `parseModel(data, images)` and `inspectGlb(data, given)` read a GLB's images from texture assets.
  stateui-components: the model's `textures` property and the scene3d tree's texture files.
- state-sync: `ByteTier` takes `limitOf(owner)`.
- statenet: `OrgLibrary` (`libraryGrants`, `storage`), `LibraryReleases.granted()`, `byteLimit`,
  `assets/assetFiles.ts` (checked by magic number, split into 1 MiB segments, written in steps of at most 8 MiB),
  `server/assetRoutes.ts` (`/assets/<owner>/<name>/<steps>`, Range reads, a grant checked per read),
  `market/` (the `EdgeMarket` port and the library it lists), `startEdge`'s `market` and `installSeeds`.
- statenet-server: `hostTasks.ts` (`org create|grant|revoke|bytes`, `assets load`), `withMagneticMarket`, byte
  collection counting released bodies. magnetic-market: the market's routes and pages (`github.com/punyts/magnetic-market`).
- `infra/aws/hosted.mjs`: runs a statenet-server command against the hosted database through an SSM tunnel, as the
  app role; it reads only. `infra/aws/host-task.mjs`: builds the image with a folder at `/data` (a converted pack),
  pushes it under its own tag, runs commands on the host in a container of the server's service as the mesh node
  `host-task`, then removes the image from the host and ECR. statenet-server's host tasks join the mesh.
- Tests: statenet-server `src/server/assets.test.ts` (upload, read, the grant refused to others, the load),
  statenet `OrgLibrary.test.ts` and `LibraryReleases.test.ts`, stateui-app's asset and assemble tests,
  stateui-3d's `glb.test.ts`, magnetic-market's tests. Dark Fantasy loaded into the hosted `synty` org from
  the host on 2026-12-28: 4,712 assets in four bundles, granted to geekshake, 50 GiB.
- `assets load --prune` removes the models and sources of the same package edition that its bundles name and a new
  conversion lacks (statenet-server `hostTasks.ts`, `server/assets.test.ts`); Dark Fantasy was reloaded with it to
  drop the 87 collision meshes first loaded as models.
- A load stamps its package edition as each model's and source's `source`, except on an asset of a shared pack
  (Synty's `generic`) already stored: it keeps the edition that first wrote it, so another package carrying it
  leaves it unchanged.
