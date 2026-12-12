# Layout choices: scrolling strips, settings, shared dimensions and stacking

Status: built (2026-12-08) in stateui-components, with the agent guide in statenet, the library tables in stateui-mcp
and Magnetic's page tables in magnetic.

Asked for on 2026-12-08, working on the deployed Magnetic: "Look at the tab bar, the tabs are overflowing it. We need
scrolling in this case", then "I don't see the scroll buttons. How do I scroll back to the begining?" and "Add the
buttons". Then: "Are there any other components that could use more configuration choices in state, like this, or like
label position?" ("Do it all"), "What other dimensions can we add to the components to allow more variation" ("Fill the
shared gaps"), "Do responsive stackBelow next", "Do the table-to-cards stacking next", "Turn on stackBelow in the table
patterns" and "Turn it on in the Magnetic pages too". Asked what was left, the owner had the gaps filled ("Let's fill in
the gaps"): sorting and filtering a stacked table, and a card that can stack. This builds on
`component-behaviour-vocabulary.md`, which named `overflow`, `truncate` and `width`.

## Design

### Scrolling strips
A strip with `overflow: scroll` (tabs, nav, toolbar, chipList, segmented, actionBar, breadcrumb, pagination, stepper)
fades the edge past which items are hidden, scrolls with the mouse wheel, and with `scrollButtons` shows an arrow
button at each hidden edge. The strip controller measures its scroll position one frame after a scroll or resize; the
fade and the buttons are CSS on the attributes it sets.

### Settings in state
Choices that were fixed in the CSS became properties: `form.titlePosition` (fields default to `auto`, which follows the
form), `labelSide` on checkField and switchField, `width` on searchBox, `justify` and `iconPosition` on tabs,
`iconPosition` on chip and menuItem, `truncate` on breadcrumb, stepper, chipList, actionBar and link, the `start` and
`end` sides of `anchor` on popover and menu, `appearance` on nav, `markers` on stepper, and `orientation` `vertical` on
segmented, buttonGroup and actionBar.

### Shared dimensions
The shared articulation names (`size`, `tone`, `corners`, `elevation`, `variant`, `density`) were given to every
component they fit: navigation takes size, tone and density; selection controls take tone; images, avatars, chips,
badges, alerts, toasts, modals and popovers take corners; toast, alert, toolbar and card take elevation or variant;
timeline takes density in place of `appearance`.

### stackBelow
A component that has a narrow form takes `stackBelow` (`none`, `sm`, `md`, `lg`, `xl`, the breakpoints at which
layouts stack and nav collapses) and the runtime `stacked`. `createStack` measures the nearest `[layout-host]` above the
component, not the component itself, so stacking cannot change the width that decides it. Stacked:

- buttonGroup, segmented, actionBar and stepper lay out as `orientation: vertical`;
- descriptionList takes one column and splitPane stands its panes one above the other (default `md`);
- form hands its fields `top` in place of a `left` `titlePosition` (default `sm`);
- table draws each row as a card: one line per shown column, the column title before the value, every card the same
  height so the body stays virtual. A sort bar (a select of the sortable columns and a direction button) replaces the
  column headers, and the filter row stays, one titled control per line;
- card with `orientation: horizontal` (media beside the content, at the start) draws as a vertical card (default
  `sm`). Only a horizontal card measures.

Every library table, crudTable and the tables on Magnetic's pages set `stackBelow: sm`. The editor's inspector tables
do not: their fixed columns fit the narrow panel, and as cards a 280 px panel would show about two records. The booking
pattern lists its rooms as one column of horizontal cards.

### Telling agents
The guide's spacing topic tells an agent to set `stackBelow` on tables, forms and rows of buttons for a phone, and what
a horizontal card does. The property descriptions say the rest through `ui_component_get`.

## Rules and Constraints
- Stacking measures the layout a component sits in, never the component; the change lands in the next frame, never in
  the ResizeObserver callback.
- stateui still writes the DOM synchronously and never reads layout; the measuring is in component controllers only.
- A table card's label is CSS generated content (`::before`) and is set only while stacked, so it is never in the
  text or accessible name of a table drawn as rows.
- `BREAKPOINTS` is copied into `src/shared/stack/stack.ts` and kept equal by a test: importing stateui-app's core
  barrel grows the runtime core script. For the same reason stateui-app's `dom/mount/logic.ts` copies state-sync's
  `SYNC_ORIGIN`.
- Defaults keep the current look: `stackBelow` is `none` on components whose narrow form changes meaning (table,
  buttonGroup, segmented, actionBar, stepper).

## Decisions
- Tables stack into cards rather than scrolling sideways on a phone ("Do the table-to-cards stacking next", owner,
  2026-12-08), and every library and Magnetic table does so ("Turn it on in the Magnetic pages too", owner,
  2026-12-08).

## As built
- stateui-components: `src/shared/strip/strip.ts`, `src/shared/css/strip.css`, `src/shared/shape/strip.json` (scrolling
  strips); `src/shared/stack/stack.ts` (`createStack`, `layoutContainer`, `BREAKPOINTS`); the shapes, views and
  controllers of the components above; table's sort bar (`stackSort`, `onStackSort`, `onStackDirection`) and card's
  `orientation`; `patterns/screen/booking`; `components/composed/crud-table`. Tests: `test/stack.browser.test.ts`
  (every stacking component, the table cards, sort bar and stacked filter, the horizontal card),
  `src/shared/stack/stack.test.ts`, `test/shared.browser.test.ts` (shared dimensions), `test/patterns.test.ts` (booking
  rooms), the form, tabs, nav, stepper, chip, menu, breadcrumb and field suites named in the CHANGELOG.
- stateui-app: `src/dom/mount/logic.ts` (`SYNC_ORIGIN`). Test: `src/dom/mount/logic.test.ts`; the core gate in
  `runtime-bundle/build.ts`.
- statenet: `src/stateui/infrastructure/mcp/guide.ts` (the spacing topic); the seeds in `stateui-components/seed` and `seed/4`.
- stateui-mcp: `scripts/library/*.mjs` and `industry/shared.mjs` (tables with `stackBelow: 'sm'`), the showcase and
  demo sources.
- magnetic: `scripts/system/*.mjs` (the page tables) and the seed built from them.
