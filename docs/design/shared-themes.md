# Shared themes: the theme org

Status: built (2026-12-04).

Asked for on 2026-12-04: "I hate our example / built-in themes. There has to be open source themes that we can copy?
Also, we need to have an Apple, Android and Windows theme." Then: "Let's have a theme org. It will be one of the
reserved org ids. Anyone can access and point to these." And: "Let's create more than 5 themes."

## Design
The theme org is seed owner 5 (`SEED_OWNERS.themes`, id `00000000-0000-4000-8000-000000000005`), named `themes` in a
dotted address. Like the library (owner 4, docs/design/statenet-library.md) it is a public owner: every other owner
reads its released parts and nobody writes them. A theme's part name is `universal.<subject>.<name>`, the subject one
of `platform`, `shadcn` or `editor`, so its address is `themes.theme.universal.platform.material`. The org also holds
the facets its themes are composed of (`universal.<kind>.<name>`, docs/design/theme-facets.md); each theme names its
facets and sets no tokens of its own.

A workspace uses a theme org theme in one of three ways:
- `ui_version` take `link` from its address with a range (`themes.theme.universal.editor.nord@^2.0.0`): the theme is
  read-only in the workspace and follows the org's releases in that range; the facets it names are linked with it.
- `ui_version` take `copy`: the workspace gets its own copy, released as derived from the org's version, and a later
  take merges the org's newer release into its edits.
- `ui_theme_create` with `preset`: the theme's tokens and overlays, with its facets applied, are copied into a new theme of the workspace,
  with no tie to the org. The preset name is the last segment of the theme's name (`material`, `rosePine`). The
  Theme page's Create and the Studio's new-theme form offer the same list, titled by each theme's name.

`ui_parts_search` with `library: true` finds theme org themes beside the library's parts, each hit with the `from`
a take uses.

`LibraryReleases` reads every public owner (`PublicOwner`: its id, its address name and the names an address may give
it); a dotted or statenet address names the owner, a plain public name is looked for in the library first. The
presets are read from the org's seed folder (`seed/5/theme/*.json`), since a seed owner always holds its seed:
`ThemeOrgPresets`, behind the `ThemePresets` port. The list puts zinc first (the default when none is chosen), then
the platforms, shadcn/ui's themes and the editors' themes, each by name.

The component library ships no presets any more: `presetsDir`, the catalog's `themePresets` and the `SUI-PRESET` codes
are gone.

### The themes
23 themes, each with a light and a dark mode overlay; the contrast mode is the shipped one.
- Platforms: Material (Android, Material Design 3 baseline), Fluent (Windows 11, WinUI 3 / Fluent 2), Cupertino (iOS
  system colours and sizes). Each also sets the control size, focus ring, motion and component radii of its platform,
  and its spacing: `space.inset`, `space.gap` and `space.stack` in the platform's px, each still multiplied by
  `density.factor`.
- shadcn/ui: zinc, slate, stone, rose, blue, green, orange, violet.
- Editors: Catppuccin, Nord, Rosé Pine, Gruvbox, Solarized, Tokyo Night, Dracula, Everforest, Kanagawa, Ayu, One,
  Night Owl.

Every theme names a sans and a mono font family. The platforms name their system fonts (Roboto and Roboto Mono, Segoe
UI Variable and Cascadia Code, SF Pro and SF Mono), shadcn/ui Inter and Geist Mono, and each editor theme the pair its
project uses or suits it (Gruvbox Fira Sans and Fira Code, Kanagawa IBM Plex, Night Owl Operator Mono). No font is
loaded: a family shows where it is installed, and each stack ends in system fonts. shadcn/ui's themes also set its
spacing (Tailwind's 4px steps, a card's 24px padding).

Asked for on 2026-12-04: "Yes, add platform spacing and fonts to the themes" (after the themes were found to leave
spacing at the default and most editor themes without a font).

The colours are each project's published palette (MIT, Apache-2.0 for Material's; Apple's colours as values only, no
font or asset). A source gives surfaces, text, borders, six tones and eight chart colours per mode; the build derives
the soft tones, the text on each tone and the sequential and diverging chart ramps, and moves any colour short of its
minimum toward black or white until it passes: 4.5:1 for body text and each tone's text, 3:1 for chart colours.

## Rules and Constraints
- The theme org's seed is built only by `npm run themes:build` in stateui-mcp; `themes:check` fails when the
  committed seed differs. A changed source is released again with the version `planRelease` picks.
- A theme org theme passes 4.5:1 for `color.text.base`, `color.text.muted` and each tone's `on` in light, dark and
  contrast.
- A source copies a project's colours only; no font, icon or other asset is shipped.

## Decisions
- The theme org replaces the built-in presets entirely; `ui_theme_create`'s `preset` takes the org's themes (owner,
  2026-12-04).
- Platform themes and named open-source themes, not one generator (owner, 2026-12-04).

## As built
- statenet: `src/seed.ts` (`SEED_OWNERS.themes`), `src/stateui/application/LibraryReleases.ts` (`PublicOwner`,
  `THEMES_ADDRESS_OWNER`), `src/stateui/config/workspaceServices.ts` (`THEMES_OWNER_ID`, `publicOwners`),
  `src/stateui/config/seeds.ts`, `src/stateui/application/ports/ThemePresets.ts`,
  `src/stateui/infrastructure/ThemeOrgPresets.ts`, `src/stateui/application/use-cases/WriteTheme.ts` (`CreateTheme`),
  `src/stateui/infrastructure/mcp/themeTools.ts`, `src/edge/theme/ThemePage.ts` (`themePresetChoices`),
  `src/edge/server/viewRoutes.ts`, `src/edge/http/views.ts`, `src/edge/inspector/constants.ts`,
  `src/edge/server/startEdge.ts`; the seed `seed/5`.
- statenet: the Themes system owner in `SYSTEM_OWNERS` (`src/edge/inspector/constants.ts`).
- stateui-mcp: `scripts/themes/sources.mjs`, `scripts/themes/themeParts.mjs`, `scripts/buildThemeSeed.mjs`;
  `scripts/system/editor/theme.mjs` (the Theme page's list), `scripts/system/magneticTheme.json` (Magnetic's own theme
  base, unchanged), `scripts/buildShowcase.mjs` (eight theme org themes in the showcase), `scripts/buildDemoSeed.mjs`
  (Tide & Timber from slate).
- stateui-app: the preset build removed (`src/build/presets.ts`, `SUI-PRESET`).
- stateui-components: `presets/` and `presetsDir` removed.
- Tests: statenet `ThemeOrgPresets.test.ts`, `WriteTheme.test.ts`, `themeTools.test.ts`, `seed.test.ts`; stateui-mcp
  `themePresets.test.ts` (every theme valid and passing 4.5 in every mode), `libraryTake.test.ts` (link, copy and search
  a theme org theme), `showcase.test.ts`, `showcase.integration.test.ts`; stateui-pg `viewRoutes.test.ts`; e2e
  `build-by-hand.spec.ts`.
