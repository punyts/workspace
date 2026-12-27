# Varied screens: arrangements a pattern offers

Status: built (2026-12-25; the rest and the regrouping arrangements 2026-12-26).

Asked for on 2026-12-25, after the theme presentations were built:

> We have a conundrum. When agents create apps, they are very cookie cutter.

and then: "Draft the design for varied screens", and on 2026-12-26: "Let's build the rest out before another e2e test",
and then "Moving arrangements" for the four layouts that regroup a screen. `theme-presentation.md` makes apps that look alike within a screen
differ. It leaves open the other half: which screen each need becomes. This doc covers that half.

## The problem

Since `stateui-layout-shells.md` (2026-12-07), the shell is chosen by the app and the device. The screens inside a shell
still came out the same. There were three reasons.

- **One need, one tree.** Build step 5 searches patterns by the need. A dashboard need found `dashboard`, and
  `dashboard` had one tree: a heading, then three stat cards in a three-column grid over a line chart that spans
  them. Every agent-built dashboard was that screen. The same held for the 31 library screen patterns: each had one
  arrangement. The search is deterministic, so the same need always ranks the same pattern first.
- **The same opening and the same frame.** 14 of the 31 patterns started with a heading `text`, and 9 with a toolbar.
  Every section was a card or a panel in a column with gap `md`. A presentation changes how a card looks, but not
  whether there is one.
- **No choice to make.** The guide asked the agent to choose a shell and a theme mood. It never asked what a screen
  puts first, or how much weight each section gets, so the agent took the pattern as it came.

## Design

### Arrangements on a pattern

A pattern may hold `arrangements`: two or more named alternatives over the same tree, in order. The agent picks one
with `ui_screen_create`'s `arrangement` (and `ui_app_create`'s `home.arrangement`). When none is named, the create
takes the arrangement the latest search matched for that pattern, else the first, and a pattern without arrangements
works as before.

- An arrangement is `{ summary, purposes, writes }`. Each write replaces a node's `layout` or `placement` whole, or
  a menu's `orientation`, `collapseBelow` or `overflow` (names: its items in a column or a row, the width below which
  it folds into a menu button, what a row does with items that do not fit), at a path in the tree: a grid's `cols`, a child's `span`, `basis`, `grow`, `maxWidth` or `height`, `collapseBelow`.
  Example: `{ "children.body.layout": { "type": "grid", "cols": 2 }, "children.body.children.first.placement":
  { "span": 2 } }`.
- A write of `null` at a node's path leaves that node out. A param path inside it is skipped, and a slot inside it is
  left out of the slots the create returns. A pattern may hold a node that only some arrangements show, such as
  sign-in's welcome.
- It never adds, renames or moves a node, so the slots it shows keep their paths and steps 6 to 8 work the same
  whatever arrangement was chosen.
- It never sets a placement's `order`, `col` or `row`, nor a `region` layout. A keyboard reaches the children in key
  order, so a drawn order that differs would send focus jumping around the screen. This is the same reason
  `theme-presentation.md` left out `actionOrder`. Where a section must come first, the pattern's key order puts it
  first.

`applyPattern` lays out the arrangement before writing the params. An unknown arrangement name is a
`SUI-PATTERN-PARAM` that names the arrangements there are, reported on the `arrangement` argument. `checkPattern`
checks the tree under each arrangement: its nodes, slots and param paths.

Search ranks a pattern by its own purposes and its arrangements' purposes. Each hit lists `arrangements` (name to
summary), so the agent sees the alternatives even when its words matched only the pattern. It also names
`arrangement`: the one whose matched purpose shares the most words with the need. "a dashboard led by one big number"
finds `dashboard` with `hero-figure`. Of two phrases that share as many words, it names the one with fewer words
the need lacks. On a server with embeddings, a pattern's text includes its arrangements'
summaries and purposes.

### A create follows the search

A trial build showed agents leaving `arrangement` out: of 29 screens, 9 came from a pattern and 1 named an
arrangement, so the search's matched arrangement was lost to the first. Each tool set keeps the arrangement its latest
`ui_patterns_search` matched for each pattern found (`MatchedArrangements`); a hit that matched none forgets that
pattern's. `ui_screen_create` and `ui_app_create`'s `home` take it when they name the pattern and no arrangement,
and their result names it (`arrangement`), so the agent sees the layout it got. An arrangement named in the call
always wins. The memory lives as long as the tool set: one stdio server, or one agent's tools at the edge.

### The library's arrangements

Fourteen library screen patterns have two to four arrangements. Each changes what comes first and what gets the room, not
just the spacing.

| Pattern | Arrangements |
| --- | --- |
| `dashboard` | `cards-over-chart` (three figures in a row over the chart), `hero-figure` (the first figure across the width, the others in a pair, then the chart), `figure-strip` (a tight strip of figures over a tall chart), `figures-beside-chart` (the figures in a rail beside the chart) |
| `recordTotals` | `figures-chart-table` (each across the width), `chart-beside-table` (the figures across the top, the chart and table side by side) |
| `recordChart` | `chart-beside-table`, `chart-over-table`, `chart-only` (the table left out) |
| `recordDetail` | `fields-with-related`, `stacked`, `even` (two equal columns), `key-band` (a raised band of key fields over the rest) |
| `masterDetail` | `list-beside` (a third), `list-narrow` (a quarter), `list-over` (the list over the details) |
| `threePane` | `list-medium`, `list-narrow` (a wide reader), `list-wide` (a wide list) |
| `stepByStep` | `centred-card`, `full-width` |
| `feed` | `narrow` (42rem), `wide` (60rem), `full` |
| `magazine` | `lead-beside`, `lead-over` (the lead across the top, four stories a row) |
| `homeTiles` | `three-a-row`, `two-a-row`, `four-a-row` |
| `signInForm` | `centred-card` (the form alone), `split-with-welcome` (a large welcome on one half), `welcome-over` (the welcome over the form in one narrow column) |
| `settings` | `side-sections` (a menu beside the sections), `one-page` (every section in one column, no menu and so no `menu` slot), `tabs` (the menu as a row over the sections) |
| `recordTable`, `recordCards` | `title-over-tools` (the heading over the search and buttons), `title-in-toolbar` (both in one row) |

The card grids (`recordCards`, `productGrid`) take a `cards` choice instead: `fit` (as many as the width allows),
`pairs` or `rows` (one card a row). How many cards a row holds is the grid's `columns` property, not a layout.

The last four regroup a screen: a rail of figures, a band of key fields, tabs, and a heading in the toolbar row. An
arrangement still moves no node. Instead the pattern's tree holds the grouping node, and every arrangement lays it out:

- `dashboard`'s figures sit in a `figures` panel (its slot is `children.body.children.figures.children`): a grid of
  three, two under a wide first, a tight strip, or a column beside the chart.
- `recordDetail` holds a `key` band (a raised panel with a four-column description list, param `key`: the record's
  first four fields). Every arrangement but `key-band` leaves it out. Under the band, the description list starts
  after the key fields: a `fields` param skips the fields an earlier `field` or `fields` param of the same dataset
  shows in the arrangement, which also keeps a card from listing its title's field again.
- `settings`'s `tabs` sets the menu's orientation to `horizontal` and stacks the body, so the menu runs as a row over
  the sections and each item still shows its section. The menu marks the first section current. The arrangement also sets the menu's
  `collapseBelow` to `none` and its `overflow` to `scroll`, so on a phone the tabs stay a row that scrolls sideways
  instead of becoming a menu button.
- `recordTable` and `recordCards` put the heading and the toolbar in a `top` panel, a column or a row.

`productGrid` already opens with the heading in its toolbar. Moving a node from one parent to another, with every slot
and param path following it, is not built: each layout asked for fits a grouping node.

### The screen's opening

The fourteen patterns that opened with a heading now wrap it in a `header` panel (a row with no padding). They take a
`header` param of the new type `choice`: a param that names one of its `options`, each a set of node values written
at tree paths.

- `plain`: the heading on the page, as before.
- `band`: the header raised, with padding, a strip across the width.
- `display`: the heading in the display text role.

A `choice` param has no `paths`. Its default names an option, and the pattern check checks the tree under each option.
It is a param rather than an arrangement because it writes property values, not layout. A theme presentation cannot
set it: the theme gives shape and density, and the screen gives the structure.

### Section framing

Panel gains a themed `sections` property (`card`, `divided`, `plain`). It sets how the panel frames the cards, outlined
panels and raised panels inside it.

- `card` keeps their box.
- `divided` drops their surface, border, shadow and padding, and draws a rule above each.
- `plain` drops the box and leaves only the space between.

A panel that only lays out (ghost, flat) is not a section and is left alone. A card's border reads `--section-border`
so the panel can clear it. Presentations set it per component:

- editorial divides its sections;
- minimal and roomy leave them plain.

### The guide

- **Step 1 (plan)** decides, for each screen, what it puts first and what gets the most room, from the subject: one
  big figure, a dense strip, or a list beside a reader.
- **Step 5** says the screen is laid out as the arrangement the search matched, and `arrangement` picks another.
- **Step 8** names the warning below, to heed unless the screens are meant to look alike.

### Screens laid out alike

A screen's **signature** (`screenSignature`) is its resolved tree to three levels, each node reduced to its component
and layout type, in key order, with keys, texts and every other value dropped. `ui_validate` warns
(`SUI-LAYOUT-ALIKE`, at the later screen) when two screens of one app share a signature of six nodes or more. It is
advice: Magnetic's org page shows home, admin and owner alike on purpose, so its system build lets this warning
through and refuses every other.

### Measuring it

`stateui-mcp/scripts/measurement/signatures.mjs <phase>...` counts, per measured phase, the screens, their distinct
signatures, the signatures more than one build shares, and the screens alike another of their app. On the phases
already measured, which predate the screen patterns: baseline 22 distinct of 23 screens, after-guide 27 of 31,
after-phone-width 29 of 29. The first trial with the patterns (after-varied-screens, 2026-12-26: nine builds of
`runBuild.mjs`, Opus 5.5) made 27 distinct of 29: 9 screens from a pattern, most of them home, 1 naming an
arrangement. Its builds took 6.6 to 11.6 minutes with 6.6% of calls failing, against 10 to 17.5 minutes and 12.3% in
after-phone-width. Two finance builds put `topNavigation` on home and built the dashboard by hand inside it: a shell
pattern and a content pattern are each a whole screen, so an agent that wants a menu on every screen picks one.

## Not done this way

- **Random or rotating choice in search.** The same brief would give different apps on each run, and a fix could not
  be told apart from luck. Variety should follow the subject.
- **More patterns instead of arrangements.** Four dashboard patterns would each carry their own slots, search text,
  tests and copy of the cards. Arrangements share one tree, so a fix to the dashboard reaches all of them.
- **Letting the theme choose the arrangement.** One viewer's theme switch would then move another person's content.
  Structure belongs to the app's document, and look belongs to the theme.

## Rules and Constraints

- An arrangement writes only `layout` and `placement` values, or `null` to leave a node out. It adds, renames and
  moves no node, and every slot it shows keeps its path.
- An arrangement draws children in key order: no placement `order`, `col` or `row`, and no `region` layout.
- A create without an arrangement takes the one the latest search of the tool set matched for the pattern, else the
  first. An arrangement the call names wins. A pattern without `arrangements` works unchanged.
- A `choice` param writes property values only through its options, and has no `paths`.
- Search lists every arrangement of a pattern it finds. The agent's texts name no single arrangement as the default.

## Decisions

- The header choice and the section framing are part of this work, with the arrangements (owner, 2026-12-25: "Include
  all three").
- `ui_validate` warns of screens laid out alike, besides the guide asking (owner, 2026-12-26: "build the rest out").
- A create without an arrangement follows the search's match rather than the first (owner, 2026-12-26: "Yes, make it
  follow").

## As built

- stateui-app: `core/blueprint/types.ts` (`PatternArrangement`, `arrangements`, the `choice` param type and its
  `options`), `core/convention/patterns.ts` (reading, `checkPattern` for each arrangement and option, `arrangedTree`,
  `applyPattern`'s `arrangement`, the slots of a left-out node left out, an `orientation`, `collapseBelow` or `overflow` write, field lists that skip
  fields already shown), `core/validate/alike.ts` (`screenSignature`,
  `SUI-LAYOUT-ALIKE`), `runtime-bundle/build.ts` (the core gate at 284,500 bytes). Tests: `patterns.test.ts`
  ("pattern arrangements", "choice params"), `validate/alike.test.ts`.
- statenet: `application/partAppCheck.ts` (`TreeChoice.arrangement`), `use-cases/WritePattern.ts`,
  `ports/PatternCatalog.ts`, `infrastructure/StateUiPatternCatalog.ts` (arrangements in search and hits, the tie of two phrases),
  `application/catalogTexts.ts`, `infrastructure/mcp/partAppTools.ts`, `patternTools.ts`, `catalogTools.ts`,
  `matchedArrangements.ts` (the search's match a create follows), `workspaceTools.ts`, `appTools.ts`,
  `guide.ts` (steps 1, 5 and 8), and the library and theme seeds.
- stateui-components: panel's `sections` (`panel.state.json`, `panel.view.css`), `card.view.css`
  (`--section-border`). Test: `panel-toolbar.browser.test.ts`.
- stateui-mcp: `scripts/library/screens/*.pattern.json` (arrangements, the `header` panel and choice, the `figures`,
  `key` and `top` grouping nodes),
  `scripts/themes/presentations.mjs` (editorial, minimal, roomy), `scripts/measurement/signatures.mjs` and
  `common.mjs` (`startBuildServer`, `partsOf`). Tests:
  `patternCreate.test.ts` (every arrangement and every choice option of every library pattern creates a valid screen; a named arrangement and option are laid out; an
  unknown arrangement is refused; a create without one follows the latest search's match), `StateUiPatternCatalog.test.ts` ("arrangements": a need for a rail finds `figures-beside-chart`).
- magnetic: `scripts/buildSystemSeed.mjs` lets `SUI-LAYOUT-ALIKE` through. Test: `systemSeed.test.ts`.
