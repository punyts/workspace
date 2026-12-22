# Collections: the building blocks, where they live and how they work

Status: reference (2026-12-08). Counts are as of that date.

Asked for on 2026-12-08: "Let's get a list of these "collections" that we have and that we should create, how they are
stored, and how they operate (state, code, etc)". Then, the same day: "I would like to get as much out of code and into
state as seed data as we can", which [packs.md](packs.md) designs.

## Code, orgs and packs
A collection is held either in **code** or in an **org**. The direction is that only behaviour and closed lists stay
in code, and all content moves into orgs (owner, 2026-12-08; `packs.md`).

- **Code** lives in a library repo and ships in the runtime. Apps and agents name its items directly
  (`"component": "button"`). Changing it means a code change and a release.
- An **org** is a public owner (reserved number, address name) whose tree holds parts of the existing kinds
  (`SEED_KEYS`). A stateui-mcp script builds it through the tools and commits it as JSON under
  `statenet/seed/<owner>/`, and the edge installs it at start. People find its parts with `ui_parts_search`
  (`library: true`) and take them with `ui_version take`, linked (following the org's releases) or copied. An account
  can later take an org over and curate it through the tools.
- A **pack** is a `bundles` part with `terms`: the parts a taker gets in one take. The global orgs' packs are free;
  owners will later sell or lease their own.

Every byte is state too: images, audio, video, documents and models are records at statenet paths, and how a node
stores them is its own concern ([statenet-media.md](statenet-media.md), "Every byte is state"; owner, 2026-12-08).

## What we have
| Collection | Held in | Where | Contents | How it is used |
|---|---|---|---|---|
| Components | code | `stateui-components/components/<group>/<kebab>/` | 125: atoms 42, molecules 48, composites 35 | `ui_components_search`; a node names the component; the controller runs in the browser |
| Screen patterns | the library (owner 4), plus owner parts | `stateui-mcp/scripts/library/screens/`, the `universal.screen.bundle` pack; an owner's own through `ui_pattern_write` | 22 screen trees with slots and params | `ui_patterns_search` (own, then the library's released), then `ui_app_create` or `ui_screen_create` |
| Icons | org, owner 7, plus an owner's own | `statenet/seed/7`, `icons:build`; an owner's own as `assets` of type `icon` (`ui_assets_write`) | 4,831 icons (Tabler's 4,825 and six semantic names) in 41 packs: `core` and Tabler's 40 categories | `ui_assets_search` (type `icon`); a node names the icon, found in the owner's icons, then the org's |
| Logic functions and closed lists | code | stateui-app, stateui-3d | built-ins (`loft`, `reach`, `route`, `random`…), layouts, commands, tokens | named in expressions and nodes; a name outside a list is refused |
| Library | org, owner 4 | `statenet/seed/4`, `library:build` | 167 free packs (`terms` on every bundle; 17 carry a CC BY credit), among them `universal.screen` (22 patterns) and `universal.composed` (8 composed components); 523 models, 399 reference sets, 158 logic modules, 52 lenses, 801 components, 424 datasets | search across kinds; a take brings what a part needs |
| Themes | org, owner 5 | `statenet/seed/5`, `themes:build` | 126: facets (palette 23, typography 20, shape 20, elevation 19, spacing 10, motion 7, material 4) and whole themes (23), in 10 free packs (one per facet kind and per group of whole themes) credited per source | the presets of `ui_theme_create`; a theme names one facet per kind |
| Shapes | org, owner 6 | `stateui-2d/seed`, `shapes:build` | 387 shapes in 18 notations, one free pack per notation, three showcase apps | search, then place in a `drawing` |

Owners 1 to 3 are not collections: the system seed (Magnetic's pages), the demo and the showcase.

## What moves from code to state
| From | To | Kept in code |
|---|---|---|
| Tabler icons | the icons org (7), as `icon` parts in packs (done, 2026-12-08) | the runtime build embeds the core pack's icons from the seed |
| Screen patterns | the library, as pattern parts (done, 2026-12-08) | the pattern format and its checks |
| Composed components in `components/composed/` | the library, as composed component parts (done, 2026-12-08) | nothing |

Components, the runtime, the logic functions, the closed lists and the default token tree stay in code.

## What we should create
| Collection | Held in | Contents | Code it needs | State |
|---|---|---|---|---|
| Icon domain sets | the icons org | healthcare, laboratory, logistics, farming icons drawn by us | none: icon parts and packs exist | not designed |
| Images | org, owner 8 | CC0 and public-domain photos, illustrations, backgrounds and textures: each an `image` record of metadata and its bytes in state as blocks | a lossy `webp` block value and a per-image block size; a seed built from a manifest, not git | proposed: `packs.md` |
| Scene | org, owner 6 | rig figures, clips, controllers, prop kits, light rigs, camera moves | `RIG_FAMILIES` and its checks, `rig` and `sockets` on composed parts | designed: `scene-org.md` |
| Material facets | the themes org | the `material` facet and a few material themes | the facet, its tokens, token references in a mesh's `material` | decided (owner, 2026-12-08) |
| Pack terms | every org | `terms` on bundles: `free` now, `sale` and `lease` later | the field, the credit on the take and the preview, the check at take | built for `free`: `packs.md` |
| Game kits | the library | boards, card decks, dice, turn order, score, inventory | none expected | not designed |
| Apps and businesses | the library | canned apps (finance, inventory, ecommerce) and businesses (a restaurant) over the subject bundles, with a setup app | profiles, the `app` and `business` roles, scaling between forms | designed: `business-blocks.md` |
| Tests | every org | JSON tests shipped with each part: logic tests without a DOM, UI tests in the agent's browser | the `test` kind, two runners, `ui_test_write`, `ui_test_run` | designed: `business-blocks.md` |
| Open data | org, owner 10 | reference datasets (CLDR countries, currencies and languages, time zones, units, NAICS, NACE), then domain data | `SEED_OWNERS.data`; a seed built from a manifest | designed: `business-blocks.md` |
| Fonts | an org, later | open-licence fonts a typography facet names | serving fonts from the org | not designed |
| UI motion effects | the themes org, after code | named enter, exit and attention effects | effect names in the animation vocabulary, if missing | not designed |

## Gaps in what we have
- The library's design lists `locale` parts in every bundle, but `statenet/seed/4` holds none: its texts are English
  only. `business-blocks.md` makes them the first step.
- Currencies, languages, time zones and units are spread across subject bundles (`universal.contactMechanism.country`,
  `universal.quantity`). Check what exists before planning more.
