# One behaviour vocabulary for components and layouts

Status: built (2026-12-04).

Asked for on 2026-12-04, after a Copilot session told the owner a horizontal tab bar could not stop its labels
wrapping: "There is a gap. Where else do we have gaps? Also, how do you not have a scrolling option for horizontal tab
bars? Do we need to look at the component taxonomy?" Then: "Write the doc", and on the same day "Build it".

## What we found

The Copilot session was wrong about the facts. `nav` has `overflow: "wrap" | "scroll"`, and with `scroll` the items keep
their width and the bar scrolls sideways. `tabs` always scrolls; its tabs never shrink or wrap. The agent missed this
for two reasons:
- `ui_component_get` returns `"overflow": { "values": ["wrap", "scroll"] }` with no description. No property in any
  `state.json` has one.
- The tool describes tokens as what a component's look reads, and nothing says that behaviour (wrapping, scrolling,
  shrinking, named sizes) is in properties. Asked about style, the agent read only the tokens.

The audit behind it found three real gaps.

**One behaviour has many names.** The component categories are sound: `nav`, `tabs`, `toolbar` and `segmented` are
different things. What differs without reason is how each one exposes the same behaviour:

| Behaviour | Today |
|---|---|
| A strip with more than fits on one line | `nav.overflow` (enum, default `wrap`); `toolbar.wrap` (boolean); `tabs` always scrolls; `segmented`, `pagination`, `actionBar` and `chipList` always wrap; `breadcrumb.overflow` is an object that collapses middle items; `buttonGroup` moves items into a menu; `steps` and `stepper` shrink |
| A container taller than its place | `panel.scroll` (boolean); no other container has a setting |
| A label longer than its room | only `text.truncate` (a line count); button, badge, chip, segmented and tab labels never wrap; table cells end in an ellipsis; `menuItem`, card titles and list items wrap; none of it can be changed |
| A component's width | fields `width: "fill" \| <n>`; `modal` `sm \| md \| lg \| full`; `popover` `auto \| sm \| md`; `form` `readable \| full`; `list.fit` and `button.fill` booleans; table columns `width` and `minWidth` |

An agent that learns one component's way cannot carry it to the next.

**A layout cannot size a child.** In `stateui-app/src/core/layout/lists.ts`, `row` and `column` children have `grow` and
`height` only. `shrink`, `width`, `minWidth` and `maxWidth` exist only on `adhoc` children, so "this child must not
shrink below 12rem" cannot be said in a row. `row.align` sets `align-items` only (`dom/layout/layoutSheet.ts`); a row
cannot push its children apart or to its end. No `row` or `column` can scroll.

**Properties are not described.** Names such as `overflow`, `fit`, `fill`, `strip` and `compact` do not explain
themselves, and agents choose by name.

## The design

### Property descriptions
Every property in a `state.json` that is not `kind: "content"` has a `description`: one plain sentence of at most 200
characters on what it changes, in the same voice as `summary`. The shared settings take theirs from the parser
(`ARTICULATION_DESCRIPTIONS`), so a component never repeats them. `ui_component_get` returns it, and its tool text says
that properties set behaviour (wrapping, scrolling, truncation, named widths) and tokens set the look (sizes, colours,
spacing). `test/catalog.test.ts` fails on a property without one.

### `overflow` on strips
A component that lays its items out on one line takes `overflow` with the same value names:
- `wrap`: items move to further lines.
- `scroll`: items keep their width and the line scrolls sideways, with no visible scrollbar.
- `shrink` (`toolbar` only): items shrink first and wrap below the narrow width, as the toolbar always did.

Components and defaults: `nav` (`wrap`, unchanged), `tabs` (`scroll`), `toolbar` (`shrink`; replaces `wrap`),
`segmented`, `breadcrumb`, `chipList`, `pagination` and `actionBar` (`wrap`). Each default is the look it had.
`buttonGroup` keeps its "more" menu and `breadcrumb` its `maxVisible` collapse; a collapse value for `overflow` was
left out, since it needs measuring in each controller and no app asked for it. `breadcrumb`'s runtime holder of the
collapsed crumbs, which was called `overflow`, is `hiddenCrumbs`.

### `overflow` on boxes
`panel` takes `overflow: "visible" | "scroll"` in place of `scroll`, and `list` `overflow: "scroll" | "visible"` in
place of `fit` (a visible list keeps no scrollbar gutter). The same name means "what happens to more than fits"
everywhere; the values differ by whether the component is a strip or a box, and `ui_component_get` lists them.

### `truncate` on labels
A component with a short label takes `truncate`, an integer as on `text`: `0` lets the label wrap, `1` to `20` keeps
it to that many lines and ends it in an ellipsis. `button`, `toggleButton`, `badge`, `chip`, `tabs` (all its tabs)
and `segmented` default to `1` (their labels never wrapped); `menuItem`, `card` (its title) and `stat` (its label)
default to `0`. The view writes `data-truncate` (`wrap`, `line` or `lines`) on the label, and one shared sheet,
`src/shared/css/truncate.css`, holds the rules.

### `width`
`width` is the one name for a component's own width; each component declares the values it supports. `button` and
`toggleButton` take `auto | fill` (replacing `fill`), `modal` `sm | md | lg | fill` (`full` becomes `fill`),
`form` `md | fill` (`readable` becomes `md`, its token `width.md`), and fields `auto`, `fill` or a length with a
unit (`20ch`, `12rem`, `240px`, `50%`) in place of a bare number of characters. The global `size.width` tokens were
left out: each component's sizes stay its own tokens.

### Layout placement and settings
`row` and `column` children take `shrink` (0 to 12; 0 keeps the child at its width), `basis`, `minWidth` and
`maxWidth` (sizes, as `height` is; `maxWidth` never exceeds the container). `row` takes `justify`: `start`,
`center`, `end`, `between`. `row` and `column` take `overflow: "visible" | "scroll"`: a scrolling row stays on one
line and scrolls sideways, a scrolling column scrolls down, and the children without `shrink` keep their size.
`row.wrap` stays, since in a layout wrapping and scrolling are not exclusive the way they are in a strip of items.

## Rules and Constraints
- Properties set behaviour and tokens set the look. A token never decides whether something wraps, scrolls or shrinks.
- The same behaviour has the same property name and the same value names on every component that has it. A component
  declares only the values it supports.
- Every non-content property has a `description`; the catalog test enforces it.
- Defaults keep each component's current look: changing a name must not change an existing app's rendering.
- Value lists are closed. Layout sizes follow the layout `size` rule: a dimension or a math function of dimensions, never a
  token reference. A field width is a length with a unit (`ch`, `rem`, `px`, `%`).
- No backwards compatibility: replaced properties are removed, and patterns and seeds are rewritten, not migrated.
- stateui still writes the DOM synchronously and never reads layout; wrapping, scrolling and truncation are CSS only.

## As built
- stateui-app: `src/core/shape/table.ts` (the `description` rule, `MAX_DESCRIPTION_LENGTH`), `src/core/shape/types.ts`,
  `src/core/articulation/lists.ts` (`ARTICULATION_DESCRIPTIONS`), `src/core/layout/lists.ts` (`JUSTIFIES`,
  `OVERFLOWS`, the new settings and placement), `src/dom/layout/layoutSheet.ts` (justify, shrink, sizing and overflow
  rules). Tests: `src/core/layout/layout.test.ts`, `src/dom/layout/layoutSheet.test.ts`, the catalog fixture in
  `src/build/build.test.ts`.
- stateui-components: the `state.json`, views and CSS of the components above, `src/shared/css/truncate.css`,
  `src/shared/field/field.ts` (`fieldWidth`), the breadcrumb controller. Tests: `test/catalog.test.ts` (descriptions),
  `src/shared/field/field.test.ts`, `test/composites/tabs.browser.test.ts` (wrap), `test/atoms/button.browser.test.ts`
  (truncate), the renamed cases in the list, form, text field and select field suites; `test/bundleSize.test.ts`'s
  baseline.
- statenet: `src/stateui/application/componentView.ts` keeps `description`; `src/stateui/infrastructure/mcp/catalogTools.ts`
  (`ui_component_get`'s text) and `guide.ts` (the spacing topic: sizing children, `justify`, `overflow`); the seeds
  in `seed/1` to `seed/4`. Test: `src/stateui/application/componentView.test.ts`.
- stateui-mcp: the seed sources (`scripts/system`, `scripts/demo`, `scripts/library`, `showcase/examples`) with the
  new names. Tests: the seed staleness checks.
