# Assets: icons, shapes, props and images as one part kind

Status: designed (2026-12-22): a new part kind chosen; two open decisions below.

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
A new part kind `assets` at `<owner>/asset/<name>` replaces the `icons` kind and takes shapes, props, images and clips
out of `components` and `data`. Every asset has the same header and a body by type:

```json
{ "type": "shape", "title": "Task", "taxonomy": "diagrams.bpmn.activities",
  "tags": ["task", "activity"], "purposes": ["a step in a business process"],
  "body": { "tree": { "component": "drawGroup", "…": "…" }, "exposes": ["label"] } }
```

- `type` is a closed list, since the runtime treats each one differently: `icon` (24×24 paths, as `IconPart` now),
  `shape` (a 2D draw tree with `exposes` and colour slots), `prop` (a 3D tree with `rig` and `sockets`), `image` (the
  `universal.media.image` record, pixels as blocks), `clip` (an animation clip). `font` and `sound` come later as types,
  not kinds.
- Names stay one space per owner: `universal.bpmn.task`, `tabler.home`.
- A node uses an asset as it uses the part now: `icon: "home"`, `{ "component": "universal.bpmn.task" }` (a shape or prop
  expands like a composed component), `{ "component": "image", "<-raster": "…" }`. Node vocabulary does not change; the
  resolver looks in assets where it looked in icons, components and data.
- Components keep only parts with behaviour or layout. A composed component that is a picture becomes an asset.

### The taxonomy is state
The taxonomy is a tree of dotted codes (`diagrams.bpmn.activities`, `nature.animals.birds`, `ui.arrows`), held as a
`references` part of each org that publishes assets, so an org's curator can change it without code. Its first level is
fixed across orgs: `ui`, `diagrams`, `illustration`, `nature`, `people`, `objects`, `places`, `textures`, `scenes`.
An owner's own assets may use any code under those roots. `taxonomy` replaces `category` for assets; the nine
component categories stay for components.

### The Assets branch
- statenet: `$.assets` beside `$.components` and `$.themes` in the tree view.
- Magnetic: an `assets` editor view (`EDITOR_VIEWS`) with the taxonomy as its rail, type filters, and cards drawn from
  each asset (icon glyph, shape outline, image thumbnail, prop silhouette). A Blocks layer `assets` so shapes and images
  can be placed like components.

### Search and add
- `ui_assets_search` replaces `ui_icons_list`: query, type, taxonomy prefix, set, own-or-library. It ranks with BM25 over
  title, tags, purposes and taxonomy, plus meaning vectors for every asset (today only images have them).
- `ui_assets_write` replaces `ui_icons_write` and writes any type; an image's pixels arrive through the `/paths` upload
  route (`statenet-media.md`). Releases, `ui_version take` (link or copy) and part references work as for every kind,
  which also closes the gap that an icon an app uses can be deleted (`packs.md`).

### Asset sets are bundles
A set is a `bundles` part whose `parts` name only assets: `{ "title": "BPMN", "parts": { "assets": [ … ] } }`. Giving
it `terms` makes it a pack, so free, sold and leased sets work as packs do now (`packs.md`). The 41 icon packs, 45 shape
notations and 12 scene bundles become asset sets unchanged apart from the kind. Sharing a set across owners is taking
it; sharing it inside an org follows the grant proposed in `components-view.md`.

### What changes
The kind lists in `packs.md`'s trail: `PART_KINDS`, the two CHECK constraints in `stateui-pg`, `partReadModel`,
`PART_KEYS`/`STATE_KEYS`, `SEED_KEYS`, `partErrors`, `PART_KIND_WORDS`, `versionBump`, `LIBRARY_KINDS`; the icon
resolver (`partSource.namedIcons`, `collectIconNames`, the icon controller's `$.runtime.icons`), the core-icons build;
the seed builds that write icons, shapes, props and images (they rewrite to `asset/`); stateui-mcp's tool list
(`expectedTools.ts`) and instructions. No migration: seeds are rebuilt and local databases reset.

## Rules and Constraints
- `type` is a closed list in code; the taxonomy below its fixed roots is state.
- An asset holds content only. Anything with a controller, logic or app layout is a component.
- Asset bodies are stored as `json`, never `jsonb`, and no ordered map uses integer-like keys.

## Decisions
- Assets are a new part kind, `assets`, that absorbs the `icons` kind and the shapes, props and images now stored as
  components and data; not a view over the kinds as they are (owner, 2026-12-22).

## Open decisions
1. Whether clips are assets or stay `data`. Proposed: assets of type `clip`.
2. The fixed taxonomy roots. Proposed: the nine above.
