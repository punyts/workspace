# Theme facets: themes composed of reusable parts

Status: built (2026-12-08).

Asked for on 2026-12-08: "I think our theme system could use a breaking down as well. Not just providing one big
theme, but also providing theme parts, like colors only, or whitespace and borders. Logical grouping of theme data that
could be reused. Then we make a bunch of these theme parts and agents can now mix and match."

## Design
A **facet** is a theme part (kind `themes`) whose body carries `facet`, one of a closed list of kinds. Each kind may set
only the default tree's groups listed for it. Together the kinds cover every group in `tokens.default.json`, and no two
kinds share a group:

| Facet | Token groups | Overlays it may carry |
|---|---|---|
| `palette` | `palette`, `color` | `mode` (light, dark, contrast) |
| `typography` | `font`, `text` | none |
| `spacing` | `scale`, `space`, `size`, `density` | none |
| `shape` | `radius`, `border`, `focus`, `icon`, and every component token whose last segment is `radius` | none |
| `elevation` | `elevation` | `mode` |
| `motion` | `motion` | `motion` (full, reduced) |

The table lives in `stateui-app/src/core/theme/facets.ts` as `FACET_GROUPS` and `FACET_OVERLAYS`. A facet that sets a
path outside its groups, carries an overlay kind its facet does not allow, or names facets itself is `SUI-THEME-FACET`
(path and facet name, never the value). Facets reuse the `themes` kind, so versions, the library, linking, rename and
search treat them as themes with no new part kind.

A theme stays the unit an app lists in `uses.themes` and switches between at run time. A theme gains an optional
`facets` map, keyed by facet kind with a facet part name as the value, so a theme names at most one facet of each kind:

```json
{ "facets": { "palette": "universal.palette.nord", "spacing": "universal.spacing.compact" },
  "tokens": { "button": { "radius": "999px" } } }
```

`resolveTheme` applies the facets in `FACET_KINDS` order, then the theme's own `tokens`; overlays of one name and kind
are merged in the same order. Assembly (`assembleApp`) resolves each listed theme this way and records each facet as a
used part, so the assembled document (`theme.tokens`, `themes`, `appThemes`) has the form it had, and the runtime,
stateui and the document validator do not change. A facet listed in `uses.themes` is `SUI-THEME-FACET`; a missing facet
is an error of the theme that names it, at `$.facets.<kind>`, so the theme's part check refuses the write.

### The theme org
`npm run themes:build` (stateui-mcp) writes the facets beside the themes in statenet's `seed/5`, named
`universal.<kind>.<name>` (`themes.theme.universal.palette.nord`), 99 in all:
- One palette per source theme (23), and the other kinds each source sets: the three platforms, the editor themes, and
  one shared facet per kind for the shadcn/ui themes (`universal.<kind>.shadcn`), which differ only in their palettes.
- Hand-made facets (`scripts/themes/facets.mjs`), so a mix has a choice on every axis: spacing `compact`,
  `comfortable`, `spacious`; shape `sharp`, `soft`, `round`, `pill`; typography `geometric`, `humanist`, `editorial`,
  `technical` over system fonts only; elevation `flat`, `soft`, `deep`; motion `snappy`, `calm`, `still`.

The 23 org themes are compositions of their facets with no tokens of their own, released as 2.0.0; the facets at 1.0.0.
Linking an org theme links the facets it names (`partReferences`). `ui_theme_create` presets are the resolved themes,
so a preset is still a flat copy.

### Tools and pages
- `ui_theme_write` with `facet` creates a facet; its operations `set-facet` and `remove-facet` name or drop a theme's
  facet of a kind. The contrast report is measured on the theme with its facets applied.
- `ui_theme_create` takes `facets` (beside `from` and `preset`): part names, or theme org addresses, which are linked
  into the workspace first under their org names.
- `ui_tokens_list` gives each token the facet kind that owns it.
- The Theme page (magnetic's `scripts/system/editor/theme.mjs`, driven by statenet's `views.ts`) shows one picker per
  kind with the workspace's facets and the theme org's; choosing an org facet links it, and "the theme's own" removes
  the kind's facet. Token values show the theme with its facets applied; what the theme writes is its own.

## Rules and Constraints
- `FACET_GROUPS` is a closed list. Every group in the default tree belongs to exactly one facet kind; a test checks this
  when a group is added.
- A theme names at most one facet per kind and a facet names none. A theme's own tokens may override anything; facets
  may not reach outside their groups.
- A facet is never an app theme: it is refused in `uses.themes`, left out of presets and of the Theme page's theme lists.
- Facets ship no fonts or other assets: a typography facet names families and ends each stack in system fonts.
- The theme org's facets are built only by `themes:build`; a facet that differs between themes that share it fails the
  build.

## Decisions
- Facets come before the shape org, whose shapes take theme roles (owner, 2026-12-08).

## As built
- stateui-app: `src/core/theme/facets.ts` (`FACET_KINDS`, `FACET_GROUPS`, `FACET_OVERLAYS`, `facetOfPath`,
  `facetProblems`, `resolveTheme`, `namedFacets`), `assemble/assembleApp.ts`, `blueprint/types.ts` (`ThemePart.facet`,
  `facets`), `SUI-THEME-FACET` in `errors/catalog.ts`. Test: `src/core/theme/facets.test.ts`.
- statenet: `WriteTheme.ts` (set-facet, remove-facet, `CreateTheme` facets and org links), `partChecks.ts` (a facet is
  checked through a probe theme), `partReferences.ts`, `renameReferences.ts`, `ListTokens.ts`, `ThemeOrgPresets.ts`
  (`facets()`), `themeTools.ts`; the Theme page in `edge/server/viewRoutes.ts` (the `facet` action),
  `edge/inspector/viewInfo.ts`, `edge/http/views.ts`, `edge/theme/ThemePage.ts`. Tests: `WriteTheme.test.ts`.
- stateui-mcp: `scripts/themes/facets.mjs`, `scripts/themes/themeParts.mjs`. Tests: `test/themeTools.test.ts`,
  `test/libraryTake.test.ts`.
- magnetic: `scripts/system/editor/theme.mjs`, `texts.mjs`, and the rebuilt seed.
