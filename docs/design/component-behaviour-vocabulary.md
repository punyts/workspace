# One behaviour vocabulary for components and layouts

Status: designed (2026-12-04); not built.

Asked for on 2026-12-04, after a Copilot session told the owner a horizontal tab bar could not stop its labels
wrapping: "There is a gap. Where else do we have gaps? Also, how do you not have a scrolling option for horizontal tab
bars? Do we need to look at the component taxonomy?" Then: "Write the doc".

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
Every property in a `state.json` that is not `kind: "content"` gets a `description`: one plain sentence on what it
changes, in the same voice as `summary`. `ui_component_get` returns it. Its tool text says that properties set
behaviour (wrapping, scrolling, truncation, named widths) and tokens set the look (sizes, colours, spacing).
`test/catalog.test.ts` fails on a property without one.

### `overflow` on strips
Every component that lays its items out on one line takes `overflow` with the same values:
- `wrap`: items move to further lines.
- `scroll`: items keep their width and the line scrolls sideways, with no visible scrollbar.
- `collapse`: items past the room move into a "more" menu (`buttonGroup`, `nav`, `tabs`, `toolbar`) or behind an
  ellipsis item (`breadcrumb`).

Components: `nav`, `tabs`, `toolbar`, `segmented`, `buttonGroup`, `breadcrumb`, `chipList`, `pagination`, `actionBar`.
Each keeps today's behaviour as its default, and declares only the values it supports. `toolbar.wrap` is replaced.
`breadcrumb`'s collapse options move from `overflow` to `collapse`. Vertical orientations ignore `overflow`.

### `overflow` on containers
`panel` takes `overflow: "visible" | "scroll"` in place of `scroll`. The same name means "what happens to more than
fits" everywhere; the values differ by whether the component is a strip or a box, and `ui_component_get` lists them.

### `truncate` on labels
Every component with a short label takes `truncate`, an integer as on `text`: `0` lets the label wrap, `1` to `20`
keeps it to that many lines and ends it in an ellipsis. Components: `button`, `toggleButton`, `badge`, `chip`,
`segmented`, `menuItem`, `tabs` (all its tabs), `card` (its title), `list` (its item titles), `stat` (its label). Each
keeps today's behaviour as its default (`1` where the label never wraps today, `0` where it wraps). The CSS reads one
custom property per component, so the label rule is written once.

### `width` on components that size themselves
One property, `width`, with the values `auto` (as wide as the content), `fill` (as wide as the place), `sm`, `md`, `lg`
(new theme tokens `size.width.sm|md|lg`) or a size. It replaces `button.fill`, `list.fit`, `modal.width`,
`popover.width` and `form.width`, and the fields' `width`. `form`'s `readable` becomes `md`. Modal's `full` becomes
`fill`.

### Layout placement and settings
`row` and `column` children gain `shrink` (0 to 12; 0 keeps the child at its width), `basis`, `minWidth` and
`maxWidth` (sizes, as `height` is). `row` gains `justify`: `start`, `center`, `end`, `between`. `row` and `column` gain
`overflow: "visible" | "scroll"`; `row.wrap` stays, since in a layout wrapping and scrolling are not exclusive the way
they are in a strip of items.

## Where it lands
- stateui-components: the `state.json`, CSS and controllers above; `test/catalog.test.ts`; the browser tests of each
  changed component; README and CHANGELOG.
- stateui-app: `core/layout/lists.ts`, `core/layout/validate.ts`, `dom/layout/layoutSheet.ts`; the `size.width`
  tokens in the theme; the property spec type gains `description`.
- stateui-mcp: `ui_component_get`'s description and output; the guide topic on layout; showcase examples
  (`statenet/seed/3`).
- The patterns and the library (`statenet/seed/4`) that use the replaced properties, rebuilt by their scripts.

## Rules and Constraints
- Properties set behaviour and tokens set the look. A token never decides whether something wraps, scrolls or shrinks.
- The same behaviour has the same property name and the same value names on every component that has it. A component
  declares only the values it supports.
- Every non-content property has a `description`; the catalog test enforces it.
- Defaults keep each component's current look: changing a name must not change an existing app's rendering.
- Value lists are closed. Sizes follow the layout `size` rule: a dimension or a math function of dimensions, never a
  token reference.
- No backwards compatibility: replaced properties are removed, and patterns and seeds are rewritten, not migrated.
- stateui still writes the DOM synchronously and never reads layout. `collapse` measures in the component's
  controller with a `ResizeObserver`, as `nav` does for `compact`, never in a stateui binding.
