# Packs: content in state, the free global packs, and packs owners sell or lease

Status: proposed (2026-12-08).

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
sources (a URL, its licence and the metadata per image) committed in stateui-mcp, and installed into Postgres from
that build, not from git.

### Sold and leased packs (later)
Owners will sell or lease packs of their own parts. The terms grow:
- `licence: "sale"` with a price: a buyer may copy the parts and keep them.
- `licence: "lease"` with a price per period: a lessee may only link the parts. When the lease ends, the links stop
  resolving and the app falls back as it does for a missing part.
- Payment goes through Stripe, as agent use does now (`magnetic-payments.md`). Paying an owner (Stripe Connect,
  payouts, tax) is a design of its own, and the owner's decision.

Free, sale and lease use the same pack and the same take. Only the terms and the check at take differ, so the global
packs exercise the path that paid packs will use.

## Decisions
- An image is its metadata plus its bytes in state (owner, 2026-12-08).

## Rules and Constraints
- Code holds behaviour and closed lists; content is state in an org's parts.
- Every global pack is `free`, and each part records its source and licence. No source whose licence forbids
  redistribution as a collection.
- An org's parts must stay valid when a person, not a script, edits them.
- A leased part is only ever linked, never copied.
- An image's bytes are state, in blocks, as every byte is (`statenet-media.md`). The images org's seed is not
  committed to git; its manifest is.

## For the owner
- Whether the icons org takes the whole Tabler set now, or only the core and the icons apps already use.
- Which image sources to start from: public-domain museum and government collections (CC0), images we generate, or
  both.
