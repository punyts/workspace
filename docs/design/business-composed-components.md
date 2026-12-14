# Business composed components

Status: built (2026-12-13).

Asked for on 2026-12-13: "Build the missing components next", after the catalog
([business-blocks.md](business-blocks.md), "The catalog") had marked 13 components its screen types use as not yet
built: a filter bar, an object header, a KPI tile, an activity timeline, an approval panel, a line-item editor, a POS
keypad, a slot picker, a barcode field, a pivot table, a reconciliation matcher, a gantt chart and an import mapper.

## Design
Each is a composed part of the library: a `composed/<name>.composed.json` file in `stateui-mcp/scripts/library`, shipped
in `universal.composed.bundle` (owner 4) beside the record table, master and detail, wizard and the rest. None adds
component code: each is a tree of components that exist, as the owner asked of layouts on 2026-12-11 ("Why not use
stateui when it's so powerful. You wouldn't have to write any code"). An app places one as
`universal.composed.<name>` and sets what it exposes: the records to link, the texts and what its buttons do.

| Part | Screen types | Made of |
|---|---|---|
| `filterBar` | list report, analytical list, report | a wrapping toolbar: search box, filter fields, the active filters as chips, clear |
| `objectHeader` | object page | avatar, title, subtitle, status badge, key facts, actions |
| `kpiTile` | overview | a card: label, stat with trend and delta, target line, sparkline |
| `activityTimeline` | object page, activity | timeline of events, a filter by kind, a composer for notes |
| `approvalPanel` | worklist | the request's facts, the key figure, comment, approve and reject, history |
| `lineItemEditor` | transaction entry | a table with editable cells, add and remove line, totals |
| `posKeypad` | register | the amount, digit keys, clear and backspace, tender buttons |
| `slotPicker` | booking | a date, the day's free slots, a service, confirm |
| `barcodeField` | mobile task | a scan field that keeps focus, quantity, the last scans |
| `pivotTable` | report | grouping and measure choices, a grouped table with totals, a chart of the same records |
| `reconciliationMatcher` | reconciliation | two selectable tables side by side, the difference, match, matched pairs |
| `ganttChart` | gantt | a task table beside bars on a time axis |
| `importMapper` | import | a file field, a column-to-field mapping, a preview, the error count, import |

`barcodeField` takes the codes a keyboard-wedge scanner types, which is how counter and handheld scanners deliver them,
and typed codes. Reading a code from the camera is behaviour StateUI cannot express and stays out until a component
does it.

A composed part holds no logic, and its nodes take no expressions, so what has to be computed is the app's: the
line totals and new line keys of the line-item editor, the digit a keypad key appends, the selected sums and the
difference of the matcher, the x and width of each gantt bar, the day's free slots, the file's columns and the error
count of the import, adding a scan or a posted note, and filtering the timeline by kind. Each part's exposes say which
value to link and which rule writes it. The approval panel needs none: approve and reject run `request.approve` and
`request.reject` on the request linked to it, and reject opens a form whose reason is required.

The catalog's screen types (`TYPE_COMPONENTS` in `bin/catalog.mjs`) now name these parts instead of planned
components, so its diagram shows them as composed.

## As built
- `stateui-mcp/scripts/library/composed/`: the 13 `*.composed.json` files; `scripts/library/screens.mjs`: the
  bundle's summary.
- `statenet/seed/4/component/universal.composed.*.json` and `seed/4/bundle/universal.composed.bundle.json` (1.2.0):
  `npm run library:build -w @punyts/stateui-mcp` writes them.
- `bin/catalog.mjs`: `TYPE_COMPONENTS` names the parts; `docs/research/catalog.json` has no planned component left.
- Tests: stateui-mcp `test/library.test.ts`, `test/libraryTake.test.ts`, `test/libraryTools.test.ts`; statenet
  `src/seed.test.ts`.

## Rules and Constraints
- No component code: a part here is a tree of existing components; behaviour that needs code is a component of its
  own, designed apart.
- Each part's purposes are unique across components and composed parts, as search needs.
- No integer-like keys in a part's children, columns, options or items.
- Texts are English in the part; other languages come through `locale` parts.
