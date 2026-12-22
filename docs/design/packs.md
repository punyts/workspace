# Packs: content in state, the free global packs, and packs owners sell or lease

Status: pack terms, the library moves and the icons, images and universal orgs built (2026-12-08); photos from public-domain
collections and sold and leased packs built (2026-12-09).

Asked for on 2026-12-08: "I would like to get as much out of code and into state as seed data as we can. Things like
collections of icons should be in an org that could one day be taken over by the owner. We need to curate a library of
royalty free images, similar to the icons. Eventually owners will be able to sell or lease "content packs" or
"component packs" which could be assets like images, shapes, icons, logic, etc. We are going to build out the free
global packs."

## Design
Three ideas, each building on the one before:

1. **Content is state.** Everything an app uses that is not behaviour is a part in an owner's tree: icons, images,
   shapes, patterns, themes, models, logic, clips. Code holds only behaviour and the closed lists that keep it safe.
2. **Content lives in orgs.** Each collection is held by an org: an owner like any other, which a script builds today
   and an account can take over and curate later.
3. **Content ships as packs.** A pack is a bundle with terms. The global orgs' packs are free. Later, an owner can sell
   or lease packs of their own parts.

### What stays in code
Code holds what runs and what bounds it:
- component controllers, views and styles, and each component's `state.json` (its vocabulary);
- the runtime, the logic engine and its built-in functions (no `eval`: behaviour cannot be data);
- the closed lists: layouts, commands, tokens, rig families, facet groups, error codes;
- the default token tree (`tokens.default.json`), which names the tokens. The values a theme gives them are state.

Everything else moves to state:

| Now in code | Moves to | How it is used after |
|---|---|---|
| Tabler icons (4,825, `stateui-components/dist/icons.json`) | the icons org, as `icon` parts | an icon name resolves through the owner's icons, then the orgs' packs the app takes |
| The core icons the components draw (`src/icons/coreNames.ts`) | the icons org, with the runtime build embedding them from the seed | unchanged at run time: stateui still draws them synchronously |
| Screen patterns (22, `stateui-components/patterns/screen/`) | the library, as component parts (a pattern is a role, not a kind: `statenet-patterns.md`) | `ui_patterns_search` searches parts only; the `library` pattern source goes |
| Composed components (8, `components/composed/*.composed.json`) | the library, as composed component parts | taken like any composed component |

A component whose controller needs icons names them. The runtime build checks that each one is in the icons org's core
pack, so nothing a component draws can go missing.

### Orgs
An org is a public owner with a reserved number (below `RESERVED_OWNERS`) and an address name. Its parts are built
from sources in stateui-mcp by a script through the tools, committed as the seed `statenet/seed/<owner>/`, and
installed at start.

| Org | Owner | Holds | Built by |
|---|---|---|---|
| library | 4 | models, references, logic, lenses, screens, composed components, screen patterns | `library:build` |
| themes | 5 | themes and facets, the material facets among them | `themes:build` |
| shapes | 6 | diagram shapes by notation | `shapes:build` |
| icons | 7 | icon sets: Tabler, then domain sets drawn by us | `icons:build` |
| images | 8 | photos, illustrations, textures, backgrounds | `images:build` |
| scene | 9 | rig figures, clips, controllers, props, light rigs, camera moves | `scene:build` |

**Taking over an org.** An org is built by a script today so that it can be built fast and kept consistent. Later, an
account can be made its steward: the owner number and address stay, the steward edits and releases through the tools
and the pages, and that org's build script and seed test are retired. Nothing in an org's parts may depend on being
built by a script, so the handover changes who writes, not what is there.

### Packs
A pack is a `bundles` part (`library-bundles.md`): a title, a summary, sources and the names of the parts it holds,
across kinds. It gains `terms`:

```json
{ "terms": { "licence": "free", "credit": "Tabler Icons, MIT" } }
```

- `licence` is `free` for every global pack. A taker may link or copy a free pack's parts and use them in anything.
- `credit` is the attribution a source's licence asks for. Magnetic shows it on a page that uses the pack, and the
  pack's preview app shows it.
- Taking a pack takes every part it names (linked, datasets copied), as taking a bundle does now.

Each org splits its collection into packs a person would ask for: "icons for a shop", "photos of food", "a biped
with its walk and run", "flowchart shapes". A part can be in more than one pack.

### The free global packs
| Org | First packs |
|---|---|
| icons | core (the components' icons), the Tabler set by Tabler's categories, then domain sets (healthcare, laboratory, logistics, farming) drawn by us |
| images | by subject: people at work, food, places, nature, objects, abstract backgrounds, textures (wood, stone, fabric, metal) for 3D materials and bump maps |
| shapes | one pack per notation (19) |
| themes | palettes, type, spacing, shape, elevation, motion, materials, and the whole themes |
| library | one pack per subject bundle (165) |
| scene | one pack per rig family (figure, clips, controller), one per prop kit, staging |

Fonts are a later org: open-licence fonts (SIL OFL) a typography facet names, served from the org rather than from a
font host.

### Images
An image is state: its metadata and its bytes, together in one record of the images org's `image` model (owner,
2026-12-08: "an image should be a collection of metadata plus the image bytes in state"):
`{ title, alt, tags, purposes, focal, colors, source, licence, credit, width, height, block, pixel, pixels }`.
- The bytes are the raster form of `statenet-media.md`: blocks at `pixels.r<row>.c<col>`, addressed by row and
  column, sent in row order and drawn as they arrive (`statenet-media.md`, "Every byte is state").
- A photo's blocks are lossy: a block's value is `webp:<base64url>`, the block encoded on its own, beside the lossless
  `deflate` and the one-colour value. Photos use 256-pixel blocks (`block` is per image), so the encoding's overhead
  per block stays small and a photo is near the size of its whole-file WebP. Icons, swatches and textures that must
  tile exactly stay `deflate`.
- A taker who copies an image to edit it edits blocks; an edited block is written back in the image's own codec.
- `focal` is the point a crop keeps; `colors` the dominant palette, so a search can match a theme.
- Search embeds the title, alt text, tags and purposes, as for any part.
- Sizes are derived by the edge when an image is served (width steps), not stored as copies.

What may go in:
- Only public-domain and CC0 works, or works we make or commission and release as CC0. Each record names its source and
  licence, checked when the record is added.
- Not Unsplash or Pexels: their licences allow use but forbid compiling their images into a similar service.
- No recognizable people without a model release the source states; no trademarks, logos or brands in view.

Image state is too large for the git seed. The images org's seed is generated by `images:build` from a manifest of
sources (a collection's object or a recipe, its licence and the metadata per image) committed in stateui-mcp, and installed into Postgres from
that build, not from git.

### As built: the images org
The images org is owner 8 (`SEED_OWNERS.images`, workspace `00000000-0000-4000-8000-000000000008`, address owner
`images`), a public owner beside the library, themes and shapes, in every list owner 6 is in.
- **The model.** `universal.media.image`: `title` and `alt` (embedded), `tags`, `purposes`, `focal` (`{ x, y }` in
  0..1), `colors` (the dominant `#rrggbb`, most common first), `source`, `licence`, `credit`, and the raster keys
  `width`, `height`, `block`, `pixel`, `pixels`. A raster reader reads the five raster keys and leaves the rest, so
  an `image` node links the record itself (`"<-raster"`).
- **One dataset per image**, `universal.<subject>.<name>` (`universal.texture.oakWood`), its one record keyed
  `image`, so each image is a part under the 1 MiB part limit and is released, linked and copied on its own.
- **Packs** are bundles of the model and their images: `universal.textures.bundle`, `universal.backgrounds.bundle`,
  `universal.patterns.bundle` and `universal.photos.bundle`, taken as `images.bundle.universal.textures.bundle@^1.0.0`. A dataset has no dotted
  address, so an image is taken through its pack.
- **Search.** A library search with no kinds reads the images org's datasets (datasets of `universal.media.image`) and
  no other datasets; an image's title is its name, its alt text its summary, its purposes its purposes and its tags
  its properties. When the words fill fewer places than the limit, the rest are the images closest in meaning to the
  need (`imageMeaningText`: title, alt text, purposes and tags, embedded through `CatalogMeanings` as the `image`
  kind of `catalog_embedding`, once per set of images and model), marked `byMeaning`, so "spots" finds the polka dots.
- **The build.** `npm run images:build -w @punyts/stateui-mcp` builds the seed from `scripts/images/manifest.json`:
  each image is generated from its recipe (`scripts/images/generate.mjs`) or taken from a collection
  (`scripts/images/sources.mjs`), encoded with `encodeImage` (lossless blocks through node's zlib, lossy blocks
  through a headless Chromium canvas), and written to statenet's `seed/built/8`, which is git-ignored and installed
  in place of `seed/8` when present (`installedSeedDirOf`). It takes under a minute once the downloads are cached and
  makes 68 parts, the largest 490 KiB. `images:sample` writes the manifest's sample images (three lossless patterns,
  never photos, so no network is needed) to `seed/8`, which is committed so the seed test runs; `images:check` fails
  when it is stale.
- **The collections.** A photo in the manifest names `source: { collection, id }` and `size` (its longest side,
  1280; a download is scaled down to it, never up) in place of a recipe. The build asks the collection's own open
  API and refuses the object unless it answers public domain: the Met's object API (`isPublicDomain: true`, image
  `primaryImage`; `CC0-1.0`, credit "The Metropolitan Museum of Art"), the Art Institute of Chicago's artworks API
  (`is_public_domain: true`, image from its IIIF server at 1686 wide; `CC0-1.0`, credit "Art Institute of
  Chicago"), and NASA's Image and Video Library (a US government work, `public-domain`, credit "NASA": the item must
  name a NASA center, its photographer or secondary creator, when given, must be NASA's and name no third party such
  as Caltech, ESA or STScI, and its description must not claim a copyright). The record's `source` (the object's
  page), `licence` and `credit` are the collection's answer; the manifest's licence and credit must agree, or the
  build fails. Answers and downloads are kept in `scripts/images/.cache` (git-ignored), so a rebuild does not fetch
  again; a request refused by a rate limit is retried after a pause. Requests carry a generic user agent.
- **The content** is 44 CC0 images the build makes, with no download: 24 tileable textures (wood, stone, fabric, metal,
  concrete, foliage, water, ground, tiles; 512 × 512, lossy), 11 gradient and abstract backgrounds (1920 × 1080,
  lossy) and 9 tileable patterns (stripes, dots, checks, chevron, grids; 256 × 256, lossless), each naming its
  generator as its source, `CC0-1.0` as its licence and Magnetic as its credit; and the `photos` pack (subject
  `photo`), 19 public-domain photos and artworks chosen through those APIs and viewed for people and brands:
  landscapes and sea (Bierstadt, Renoir, Monet's water lilies and wheat stacks, Hokusai's Fuji and cranes, Watkins'
  Yosemite), still lifes (Monet, Fantin-Latour, a mother-of-pearl flower plaque), textiles (a silk damask, a woven
  silk fragment), a celadon vase, a cathedral nave, and NASA's Earth and Moon (the Eye of the Sahara, Sahara dunes,
  the Himalayas, an aurora, the full Moon). Each is lossy, 256-pixel blocks, its dataset 61 to 490 KiB.
- **Pack terms.** Every pack is `free`. A pack's `sources` read `<credit> (<licence>)` for each distinct credit of
  its images. Packs of images we make carry `credit: "Magnetic, CC0-1.0"`; the photos pack carries no credit, since
  CC0 and public-domain works ask for none, and its sources name the Art Institute of Chicago, the Metropolitan
  Museum of Art and NASA.

Defaults chosen while building (owner asleep, 2026-12-08: "take the defaults"):
- Textures are lossy WebP although "Icons, swatches and textures that must tile exactly stay `deflate`" above: a
  lossless 512 × 512 noise texture is about 700 KB, near the part limit. Patterns, whose edges must stay exact, are
  lossless.
- Packs of generated images carry `terms: { licence: "free", credit: "Magnetic, CC0-1.0" }`, and their `sources`
  read "Magnetic (CC0-1.0)".
- Images are served at a width step by the edge (`GET /paths/…?w=`), derived when asked for, not stored
  (`statenet-media.md`, "As built: R5, raster sizes at the edge, refused bytes").

Files: statenet `src/seed.ts` (`SEED_OWNERS.images`, `builtSeedDirOf`, `installedSeedDirOf`), `.gitignore`,
`src/stateui/config/{workspaceServices,seeds}.ts`, `src/stateui/application/LibraryReleases.ts`,
`src/stateui/application/use-cases/LibraryParts.ts` (image search), `src/edge/inspector/constants.ts`,
`src/edge/server/startEdge.ts`, `seed/8`; statenet-pg `edge-migrations/0001_edge.sql`; stateui-mcp
`scripts/buildImageSeed.mjs`, `scripts/images/{manifest.json,generate.mjs}`. Tests: stateui-mcp `test/images.test.ts`
(the sample is the build, its pixels are the recipes', releases and licences, search by alt text, a pack take),
statenet `src/seed.test.ts`, statenet-server `src/storage/ownerNumbers.test.ts`.

### As built: the icons org
Built 2026-12-08. The defaults taken, as the owner was not asked: the icons org takes the whole Tabler set now (4,825
icons, `brand-*` left out); an app takes every free pack of the icons org, as there is no per-app pack choice yet;
the six alias names (`close`, `delete`, `warning`, `error`, `success`, `info`) are icons of their own in the core
pack, drawn like their Tabler target, which their tags name.

- **Icon assets.** An icon is an asset of type `icon` (the `assets` kind, seed key `asset`, docs/design/assets.md): a
  body `{ type: 'icon', taxonomy, tags?, outline, filled? }` checked by `assetPartProblems` (stateui-app
  `core/assets/assetParts.ts`, up to 32 paths a variant, named in lower-case words joined by hyphens). An app body has no
  `icons`; `ui_assets_write` writes the owner's assets (`WriteAssets`, one `WritePart` per operation), and
  `ui_app_create` takes no icons.
- **Resolution.** `loadPartSource` (statenet `application/partSource.ts`) loads the owner's assets whose names appear
  as a string in the app (or the component or pattern being checked) or any part it reaches, their own before linked
  ones, up to 256, and `assembleApp` puts the icons among them in the document's `icons`, so the validator and the
  runtime find them first. Other names resolve through the icons org, read in memory from its seed (`readIconSeed`,
  `stateUiLibrary.ts`) by `StateUiComponentCatalog` (`isIconName`, `iconPaths`, `orgIcons`, `orgIconPack`). An unknown
  name still fails validation. `copyAppParts` copies the assets an app names with it (a person's editor takes
  Magnetic's editor icons); a target's own asset of the same name stays.
- **The org.** `SEED_OWNERS.icons = "7"`, workspace `00000000-0000-4000-8000-000000000007`, address name `icons`,
  public, installed at start beside owners 4 to 6. `npm run icons:build -w @punyts/stateui-mcp`
  (`scripts/buildIconSeed.mjs`, `scripts/icons/tabler.mjs`, `scripts/icons/convert.ts`) writes `statenet/seed/7`
  through `ui_assets_write`, `ui_bundle_write` and `ui_version` from the pinned `@tabler/icons` devDependency: 4,831
  icons under `ui.<category>` and 41 packs, `core` (78) and `tabler.<category>` (40), each `terms: { licence: "free",
  credit }` crediting Tabler (MIT; the licence is in `scripts/icons/LICENSE-tabler-icons`). `icons:check` fails when the
  seed is stale.
- **Out of code.** stateui-components does not build `dist/icons.json` or export icon name helpers; its build reads the
  core pack from `statenet/seed/7` (`scripts/core-icons.ts`, `PUNYTS_ICON_SEED` overrides the folder), fails when a
  name of `CORE_ICON_NAMES` is not in it, and embeds it in `icons/core.js`. `ui_assets_search` with `type: 'icon'` lists
  the owner's icons, then the org's, and with no query counts them by taxonomy code.
- **Magnetic.** The editor's glyphs are owner 1's icon assets (`magnetic/seed/asset`, under `ui.system`), written by
  `system:build`.
- **Install cost.** A fresh database installs owner 7's 4,872 namespaces at first start, before the server listens:
  measured 341 s on the development Postgres (the library's 2,523 take 100 s; a whole first start, 470 s). The time is
  spent waiting on Postgres, about 70 ms a namespace, rising with the size of the seed. Later starts compare the seed's
  hash and skip it. statenet-server's full-server tests wait up to twenty minutes, and stateui-mcp's `library.test.ts`
  installs every seed owner but this one. A deploy to a fresh database, and the e2e suite's server, pay it too; a faster
  seed install is needed before the next deploy.
- **Not done.** Removing an owner icon an app names is not refused (`partReferences` has no icon references); the app's
  next write reports the name. The host does not cap the org icons it sends at the runtime's 256.
- **Storage.** stateui-pg's baseline `0001_workspace.sql` CHECK lists take `icons`, and statenet-pg's
  `0001_edge.sql` the owner-7 row, both changed in place: a local database needs a reset.
- Tests: stateui-mcp `test/icons.test.ts` (the seed is the build of Tabler as it converts now, packs and terms,
  releases, semantic names), `test/iconTools.test.ts`, `test/iconConvert.test.ts`,
  `src/infrastructure/StateUiComponentCatalog.test.ts`; stateui-components `test/icons/iconPixels.browser.test.ts`
  (the core pack draws like Tabler's SVGs), `test/atoms/icon.test.ts`, `test/catalog.test.ts`; stateui-app
  `assemble.test.ts`, `blueprint.test.ts`; statenet `seed.test.ts`; statenet-server `ownerNumbers.test.ts`.

### Sold and leased packs
Owners sell or lease packs of their own parts. The terms grow:
- `licence: "sale"` with a price: a buyer may copy the parts and keep them.
- `licence: "lease"` with a price per period: a lessee may only link the parts. When the lease ends, the links stop
  resolving and the app falls back as it does for a missing part.
- Payment goes through Stripe, as agent use does now (`magnetic-payments.md`). Paying an owner (Stripe Connect,
  payouts, tax) is a design of its own, and the owner's decision.

Free, sale and lease use the same pack and the same take. Only the terms and the check at take differ, so the global
packs exercise the path that paid packs will use.

## Decisions
- An image is its metadata plus its bytes in state (owner, 2026-12-08).
- The icons org keeps the whole Tabler set (owner, 2026-12-09: "Let's take the whole Tabler set").
- The images org takes both images we generate and public-domain and CC0 works from museum and government collections
  (owner, 2026-12-09: "For image sources let's do both").

## Rules and Constraints
- Code holds behaviour and closed lists; content is state in an org's parts.
- Every global pack is `free`, and each part records its source and licence. No source whose licence forbids
  redistribution as a collection.
- An org's parts must stay valid when a person, not a script, edits them.
- A leased part is only ever linked, never copied.
- An image's bytes are state, in blocks, as every byte is (`statenet-media.md`). The images org's seed is not
  committed to git; its manifest is.

## As built: pack terms and the library moves
Built 2026-12-08: `terms` on bundles, the screen patterns and composed components out of code into the library, and
packs for the library, themes and universal orgs. Defaults taken without the owner (noted here, to revisit):
- **Terms shape.** `{ licence: 'free' | 'sale' | 'lease', credit?, price? }`; a price is `{ amount, currency, period? }`
  with the amount a positive integer in the currency's minor unit, the currency ISO 4217, and a month or year period for
  a lease only. A free pack has no price. A licence or price change is a minor release, a credit change alone a patch.
- **The take.** A free pack, or a bundle without terms, can always be taken; a sold or leased one as "As built: sold
  and leased packs" says. Taking one the owner does not hold, or a part such a pack names, is refused with
  `SUI-BUNDLE-TERMS` (`ui_version` take answers `pack-terms`). The take result carries the
  pack's `credit`; `ui_parts_search` hits carry `terms`.
- **Credit rule.** A pack credits only sources whose licence asks for attribution: CC BY sources in the library (17
  packs: QUDT, OBI, Darwin Core, GBIF, CRediT, ChEBI), MIT and Apache-2.0 sources in the themes org. Public-domain,
  CC0, our own drawings and Apple's published values carry no credit. The preview app shows the credit as a caption on
  its home screen.
- **Names.** The screen patterns are `universal.screen.<name>` in the `universal.screen.bundle` pack; the composed
  components `universal.composed.<name>` in `universal.composed.bundle`. A composed instance keeps its short id:
  `#confirmDialog` finds an instance of `universal.composed.confirmDialog` (the last segment of the name).
- **Pattern search.** `ui_patterns_search`, `ui_app_create` and `ui_screen_create` read the owner's own patterns, then
  the library's latest released ones; an own pattern of a library name wins. Search by meaning ranks the library's
  patterns only. Each hit carries `from` (the release address) instead of `source`.
- **Dropped with the code.** The composed components' de/es/fr locale files, the pattern and composed browser suites
  in stateui-components, and the `patterns` section of the built catalog.
- **Demo seed.** The demo apps place `confirmDialog`, now a composed part of owner 2 (`statenet/seed/2/component/confirmDialog.json`).
- **Theme packs.** Ten: one per facet kind (`universal.palette.bundle`, typography, shape, spacing, elevation, motion,
  material)
  and one per group of whole themes (`universal.platform.bundle`, shadcn, editor).
- **Shape packs.** One per notation, `universal.<notation>.bundle`, 19, with no credit.

Files:
- stateui-app: `src/core/blueprint/types.ts` (`BundleTerms`, `PackPrice`, `PACK_LICENCES`), `src/core/models/bundle.ts`
  (terms checks, `isTakeable`), `src/core/versions/bump.ts`, `SUI-BUNDLE-TERMS` in the error catalog,
  `src/core/on/resolveTarget.ts` (`instanceId`), `src/core/logic/documentIndex.ts`; `src/build/patterns.ts` and the
  catalog's `patterns` removed. Tests: `models/bundle.test.ts` ("bundle terms"), `versions/versions.test.ts`,
  `on/instanceId.test.ts`, `build/build.test.ts`.
- statenet: `TakeLibraryPart.ts` (refusal, credit), `LibraryParts.ts` (terms on hits), `mcp/libraryTools.ts`;
  `application/partPatterns.ts` (the owner's and the library's patterns) replacing `ownerPatterns.ts`,
  `StateUiPatternCatalog.ts` over entries, `ports/PatternCatalog.ts` without `PatternSource`, `SearchPatterns`,
  `CreateApp`, `CreateScreen`, `WritePattern`, `createUiBuilder.ts`, `stateUiLibrary.ts`; seeds 2, 4, 5 and 6.
- stateui-components: `patterns/` and `components/composed/` removed; `scripts/buildComponents.mjs`;
  `test/catalog.test.ts`, `test/catalog.browser.test.ts`.
- stateui-mcp: `scripts/library/screens.mjs` with `screens/*.pattern.json` and `composed/*.composed.json`,
  `scripts/library/author.mjs` (`termsOf`, the preview credit), `scripts/themes/themeBundles.mjs`,
  `scripts/buildThemeSeed.mjs`, `scripts/buildShapeSeed.mjs` (`shapeBundles`), the showcase examples. Tests:
  `test/libraryTake.test.ts` (free terms and credit, a lease refused), `test/patternCreate.test.ts` (every library
  screen pattern installed as the library seed), `src/infrastructure/StateUiPatternCatalog.test.ts`.

Left open: five of the 22 screen patterns read datasets by default (`bagAndCheckout`, `booking`, `dashboard`,
`productDetail`, `signInForm`) and are left out of `universal.screen.preview`, which has no sample data.

## As built: sold and leased packs
Built 2026-12-09. Defaults taken without the owner (noted here, to revisit):
- **Holding a pack.** An owner holds a pack `sale` once bought, for good, or `lease` while its subscription runs.
  `mayTake(terms, take, held)` (stateui-app `/core`): a free pack always; a pack sold, linked or copied, once held
  `sale`; a pack leased, linked only, while held `lease`. A leased pack names no datasets, since a dataset is always
  copied (`readBundle` refuses one, `SUI-BUNDLE-SHAPE`).
- **The take.** `TakeLibraryPart` asks the owner's `PackLicences` for the pack (`<library owner>/<bundle id>`,
  `packKeyOf`). Every part a take plans, the one asked for and each it needs, is taken on the terms of the sold or
  leased pack it is or that names it (`LibraryReleases.pricedPackOf`, the same library owner), never as a free part.
- **Reading a link.** A link stores no pack. The part store works out the release's priced pack when it resolves a
  link and reads the release only while the owner holds that pack, so a link taken any way stops resolving when a
  lease ends, and reads as a link with no release, as a missing part does. The list of priced packs is read again at
  most once a minute.
- **Remix and move.** `copyAppParts` copies a linked part as its stored link, never the release it reads, so the
  target reads it only while it holds the pack itself.
- **The buy button.** The Agent use page lists the library's packs for sale or lease (title, price in the person's
  language, and Yours, Leased, For sale or For lease for the person's own workspace) and, for each not held, a Buy or
  Lease button that leaves for the buy page (`packsOnOffer` on the edge, `$.data.packs` and `$.data.packOffers`).
  The section shows only when this server takes payments and the library offers a priced pack. A pack for an org is
  bought through the same page with the org's workspace as `w`; the page offers the person's own workspace only.
- **Buying.** `GET /library/buy?pack=<address>&w=<workspace>` starts a Stripe Checkout for a workspace the person
  manages, at the pack's own price and currency: payment mode for a sale, subscription mode with a monthly or yearly
  interval for a lease. Only from this site, as a top-up is; a pack not sold or leased, or one held already, is
  refused (`?error=badPack` on the Agent use page). The person comes back to the Agent use page, which says the pack
  is theirs once the webhook recorded it.
- **The webhook.** `checkout.session.completed` with a pack in its metadata records the licence
  (`pack_licence`, one row per checkout session, so the same news twice adds nothing); `customer.subscription.deleted`
  ends the lease, also when it comes before the checkout (kept as an `ended:<subscription>` row, so the lease is
  recorded ended). `charge.refunded` of a pack's payment ends that licence. Money goes to the platform's Stripe account: paying the pack's owner (Connect, payouts, tax) is not
  built and is the owner's decision.
- **The table.** `pack_licence` is in the edge baseline (`statenet-pg/edge-migrations/0001_edge.sql`), which a hosted
  database does not re-run: before a deploy it needs the table's SQL applied by hand, or a reset.
- Files: stateui-app `src/core/models/bundle.ts`; statenet `src/stateui/application/LibraryReleases.ts`
  (`pricedPackOf`, `packKeyOf`), `src/stateui/application/copyAppParts.ts`,
  `src/stateui/application/use-cases/TakeLibraryPart.ts`, `src/stateui/application/ports/ReleasedBodies.ts`
  (`PackLicences`), `StatenetPartRepository.withLink`, `src/edge/billing/Stripe.ts` (`packCheckout`, the pack
  events), `src/edge/server/billingRoutes.ts`, `src/edge/stores/billing.ts` (`PackLicenceStore`); statenet-pg
  `src/edge/billing/PackLicences.ts`. Tests: stateui-app `bundle.test.ts` ("sold and leased packs"); stateui-mcp
  `test/libraryTake.test.ts` ("ui_version take of a pack sold or leased"); statenet
  `copyAppParts.test.ts` ("a linked part as its link"); statenet-server
  `src/billing/billing.test.ts` ("Buying and leasing a pack"). The buy button: statenet
  `src/edge/settings/BillingApp.ts` (`PackOnOffer`, `priceOf`), `startEdge.ts` (`packsOnOffer`); magnetic
  `scripts/system/billing.mjs`.

## For the owner
- Whether and how a pack's owner is paid (Stripe Connect, payouts, tax); today the platform keeps the payment.
- Applying `pack_licence` to the hosted database before the next deploy.
- Whether an app should choose the icon packs it takes (today it takes every free pack of the icons org).
