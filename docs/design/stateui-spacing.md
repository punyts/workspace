# StateUI spacing defaults

Status: built (2026-11-29) in stateui-components; not committed. The browser suites and visual references are not yet
rerun (see "Visual references and browser tests").

Asked for on 2026-11-29: "Make sure when you are creating the applications, that you use proper whitespace, not off
center and things like that. It might be good to check the base components to see if there is a way we can make them
fit better so padding and placement is naturally well spaced."

## What was wrong

Seen in Northwind Ops and in three throwaway apps built from the screen patterns with default placements, at 1280 px
and 375 px.

- Insets stacked. A plain panel inside a panel added its own padding, so nested content stepped inwards (master-detail
  "Details", the settings sections, a form in a section).
- The nav and the toolbar used `inset.sm` while panels used `inset.md`, so a toolbar's search box sat 8 px off the
  heading above it, and nav items did not line up with the page title.
- On a phone, the collapsed nav's menu button touched the screen edge (x = 2), and the actions of an `align: between`
  toolbar wrapped to the start of the next line.
- A table's header fill ran into the scrollbar gutter, past the end of the rows.
- Accordion items used `gap.sm` and read as cramped.
- The professional preset used a density factor of 0.75: insets of 6, 9 and 12 px and gaps of 3, 6 and 9 px, which
  were cramped and off the 4 px grid.
- Frame patterns: side-navigation put its header over the content column only, leaving the top left empty; the
  sign-in form stretched edge to edge on a desktop; top-navigation had no page inset; the dashboard's trend card
  repeated the chart's title.

## The rules

1. **Insets belong to surfaces.** A container with a surface of its own (bordered, dashed, raised or overlay
   elevation, a card, a modal, a drawer, a window) keeps its inset. A plain panel, form, toolbar or nav placed directly
   in a padded container is flush: its content sits on the parent's content edge. Through a `padding: none` panel or a
   form, the flush state passes on unchanged.
2. **One inset step.** Panel, toolbar and nav all use `space.inset.md`, so text in each starts on the same line when
   they stand alone (Northwind's frame, where the root has `padding: none`).
3. **Gaps come from containers.** `gap.md` between siblings, `gap.lg` between page sections (frame patterns, settings,
   master-detail). Accordion items use `gap.md`.
4. **A collapsed nav keeps its inset.** The menu button takes the nav's inline inset; the menu opens under it.
5. **A wrapped `between` toolbar keeps its last item at the end** below 480 px container width.
6. **A table's header fill ends where the rows end.** The fill and rule are on the header row, not on the header
   box that reserves the scrollbar gutter.
7. **Presets stay on the scale.** Density factors are 1 or more; professional is 1.
8. **Frame patterns.** Each is a padded root panel with flush regions. side-navigation is a column (header across the
   top, a row of menu and content, footer). sign-in-form is a bordered box in the middle column of a three-column grid
   that collapses below `lg`.

### How flush works

A parent's stylesheet sets `--sui-flush: 0px` on each eligible child host in its own shadow tree
(`.body > sui-node > :is(ui-panel, ui-form, ui-toolbar, ui-nav):not([bordered], [dashed], [elevation=raised],
[elevation=overlay])`). The child reads it on `:host` (`--sui-panel-pad: var(--sui-flush, var(--ui-panel-padding))`)
and resets it to `initial` on its inner box, so it never reaches grandchildren by inheritance. A pass-through
container (`padding: none` panel, form) copies its own flush state to `--sui-pass-flush` on its inner box, and its
rule sets the child's `--sui-flush` from that. The copy has a separate name because the child host declares
`--sui-own-flush` itself; reading that name on the child would be a cycle, and a cycle falls back to full padding.

The explicit `padding: none | sm | lg` attributes still win over flush.

## Rules and Constraints

- CSS uses theme tokens only; flush is `0px`, the only literal.
- One rule per container; no child carries a fix for a particular parent.
- No new props. A child that must keep its inset inside a padded parent is made a surface (`bordered`, or raised
  elevation), or the parent uses `padding: none`.
- Patterns are copied when a screen is created, so existing apps keep their trees; only the component CSS reaches them.
- Shipped CSS comments count toward the bundle gzip gate (`test/bundleSize.test.ts`); keep them short.

## As built

stateui-components:
- `components/composites/panel/panel.view.css`: flush read on `:host`, reset on `.panel`, `--sui-pass-flush`, the two
  child rules (padded, `padding: none`).
- `components/composites/form/form.view.css`: passes flush through to its body and actions.
- `components/molecules/card/card.view.css` (body and footer), `src/shared/css/overlay.css` (modal, drawer,
  commandPalette), `components/composites/tabs/tabs.view.css`, `components/composites/window/window.view.css`,
  `components/molecules/disclosure/disclosure.view.css`: flush for their plain children.
- `components/composites/toolbar/toolbar.view.css` and `.state.json`: flush-aware padding, `inset.md`, nested toolbars
  flush, wrapped `between` keeps the last item at the end.
- `components/composites/nav/nav.view.css` and `.state.json`: flush-aware padding, `inset.md`, the collapsed menu
  button inset.
- `components/composites/table/table.view.css`: header fill on `.head-row`.
- `components/composites/accordion/accordion.state.json`: gap `md`.
- `presets/professional.preset.json`: density factor 1.
- Patterns: `side-navigation` (column with header, body row, footer; slots `menu` and `content` moved under
  `children.body`), `top-navigation` (padded, gap `lg`), `sign-in-form` (centred bordered box; slots and params under
  `children.box`), `master-detail` and `settings` (gap `lg`, settings aligned to the top), `dashboard` (no card title
  over the chart), `product-grid` (description truncated to 3 lines).
- `test/patterns/frame-screens.browser.test.ts`: finds the content slot by its path; the side-navigation menu path is
  `children.body.children.menu`.

Unit tests (`node bin/workspace.mjs run test stateui-components`, 1892 tests, bundle gate included) and the typecheck
pass. stateui-mcp's pattern search test passes against the new catalog.

## Visual references and browser tests

To refresh at the end of the refactor (`-- -u`, then look at each image):
- `test/visual/__screenshots__/look.visual.browser.test.ts/tabs-chromium-win32.png`: tab panels are now flush.
- The other six (`buttons`, `choices`, `dark`, `fields`, `surfaces`, `text`) use one padded sheet of leaf components
  and are expected to stay the same; rerun to confirm.

Browser suites to rerun: `test/patterns/*.browser.test.ts` (frame-screens was updated for the new side-navigation
tree), `test/composites/nav`, `panel-toolbar`, `form`, `modal-drawer`, and `test/composed/*` (settings-panel,
master-detail, dashboard-grid, wizard measure layout). stateui-mcp's committed showcase is built from Northwind and the
component showcase, not from these patterns; regenerate it if its staleness test fails after the rebuild.

## Left alone

- recordGrid cards in one row have uneven heights: the grid places measured, absolutely positioned slots, and equal
  heights need controller work with a risk of a measure feedback loop. product-grid truncates descriptions instead.
- A table's columns collapse to almost nothing at phone width (Northwind orders). It needs a column priority or a
  card view for narrow widths, which is a feature, not a default.
- A table's rows end before the toolbar above them by the width of the scrollbar gutter.
- Northwind's dashboard "Latest orders" table leaves a tall empty area at phone width.
- top-navigation's horizontal nav sits at the start of the middle header column, not centred.
- component-showcase and Lumen did not render in the check MCP (empty showcase datasets in its data directory), so
  they were not compared.

## Proposed ui_guide section (stateui-mcp)

Not added; stateui-mcp belongs to another agent. Suggested topic text:

> Spacing. Leave spacing to the components. Put content in a padded panel and it gets one inset; plain panels, forms,
> toolbars and navs inside it sit flush on its edge, so do not set padding on nested panels. Use `padding: none` only
> on a panel that just arranges others. Give a group its own inset by making it a surface: `bordered: true`, a card,
> or `elevation: raised`. Use the layout `gap` for space between children: `md` (the default) inside a section, `lg`
> between the sections of a screen. Do not add spacer nodes or empty texts. Check every screen at full width and at
> 375 px; text should start on one vertical line down the screen, and nothing should touch the screen edge.
