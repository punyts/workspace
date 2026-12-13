# Spreadsheets

Status: built (2026-12-12).

Asked for on 2026-12-12:

> Like the slide and document work we've done. Let's make spreadsheet components and create a spreadsheet
> viewer/editor. Use our expressions for functions. Allow styling of each cell. Row and column select and format.
> Cell selection and format.

Asked for on 2026-12-13, after a list of missing features: "Build 1–3": copying formulas with relative references
(and a fill handle), undo and redo, and conditional, lookup and date functions.

## The design
As with the slide deck and the document (docs/design/composed-slide-deck.md, docs/design/documents.md), one root
component keeps what code must do: the grid, selection, editing, recalculation and formatting. The toolbar and the
formula bar are ordinary StateUI nodes, composed, linked to the sheet by node reference.

```
panel (column)
├─ toolbar: panel row
│    toggleButton "<-pressed": "#sheet.style.bold" · … italic, underline, strike, wrap
│    segmented "<-value": "#sheet.style.align" · select "<-value": "#sheet.style.color" · … fill, format, border
│    button press → { command: format, target: #sheet, value: { decimals: less } } · … more
├─ formula bar: panel row
│    text "<-text": "#sheet.range" · input "<-value": "#sheet.input", on change → { command: enter, target: #sheet }
└─ sheet (@id sheet, grow)
```

### `sheet` (stateui-components, composites)
The node holds the workbook page's content, synced like any node property:
- `cells`: a map from an address (`A1`, `B12`) to `{ input, style }`. `input` is what was typed: a number, a text, or
  a formula, `=` followed by an expression in `@punyts/expression`'s grammar. A leading `'` keeps the rest as text.
- `columns`: a map from a column's letters (`A`) to `{ width, style }`; `rows`: a map from `r<number>` (`r3`) to
  `{ height, style }`. Row keys carry the `r` so no ordered map has an integer-like key.
- `columnCount` (1–52), `rowCount` (1–500), `editable` (false makes a viewer: selection and copy still work),
  `gridlines`, `headers`, `currency` (the ISO code the currency format uses), `_label`.

It exposes runtime state for other nodes, never synced:
- `active` (the active cell's address), `range` (the selection as `B3`, `A1:C4`, `B:D` or `2:5`), `selection`
  (`{ kind: cells | rows | columns | all, from, to }`), `editing`.
- `input`: the active cell's input. A node may write it, as a formula bar's field linked both ways does; the sheet
  writes it to the cell on the `enter` command, or when the selection moves away from that cell.
- `style`: the active cell's effective style. A write to one of its keys formats the whole selection, so a toggle
  button linked to `#sheet.style.bold` both shows and sets bold.
- `values`: each computed value by address, so a text elsewhere can show `#sheet.values.B7`.
- `canUndo`, `canRedo`: whether there is an edit to undo or redo.

Commands: `enter`, `cancel`, `select` (a range text), `format` (a style patch; `toggle` flips a boolean, `more` and
`less` step `decimals`), `clearFormat`, `clear`, `insertRows`, `deleteRows`, `insertColumns`, `deleteColumns` (at
the selection), `undoEdit`, `redoEdit`, `fill` (`down` or `right`). The runtime already owns `undo` and `redo`
(they step an app instance's history and take no target), so the sheet's history commands carry `Edit`. Event: `change` (`{ address }`) after a cell's input changes.

### Style
Every key is a closed list, drawn from theme tokens:

| Key | Values |
|---|---|
| `bold`, `italic`, `underline`, `strike`, `wrap` | boolean |
| `align` | `start`, `center`, `end` (unset: numbers at the end, text at the start) |
| `valign` | `top`, `middle`, `bottom` |
| `size` | `sm`, `md`, `lg` |
| `color` | `default`, `muted`, `accent`, `danger`, `success`, `warning`, `info`, `data1`–`data8` (the data colours) |
| `fill` | `none`, `accent`, `danger`, `success`, `warning`, `info`, `neutral`, `data1`–`data8` (each a soft tint) |
| `format` | `general`, `number`, `currency`, `percent`, `date`, `text` |
| `decimals` | 0–6 |
| `border` | `none`, `box`, `top`, `bottom` |

A cell's effective style is its column's, then its row's, then its own. Formatting whole columns or rows writes the
column or row style and takes those keys off the cells inside, so the newer format shows; formatting cells writes each
cell's style.

### Formulas
A formula is an expression of `@punyts/expression`, the language every StateUI binding and logic rule uses. The sheet
turns each reference into a name the expression reads: `A1` into the cell's value, `A1:B3` into the range's values as
a list, row by row. Its functions are stateui-app's basic library (`BASIC_FUNCTIONS`, the pure part of the logic
functions: `round`, `abs`, `size`, `join`, `lower`, …, exported from `@punyts/stateui-app/core` so the runtime core carries it)
and the sheet's own: `sum`, `min` and `max` over any number of cells and ranges, `average`, `median`, `product`, `count` (numbers only), `counta`,
`if`, `and`, `or`, `not`, `concat`, `mod`, `power`; the conditional ones `sumif`, `sumifs`, `countif`, `countifs`,
`averageif`, `averageifs` (a criterion is a value, or a text that compares, `'>100'`, negates, `'<>done'`, or matches
with `*` and `?`, case-blind); the lookups `vlookup` (sorted by default, exact with `false`), `xlookup` (exact, with
an optional value when nothing matches), `match` (1, 0 or -1, as a spreadsheet's) and `index`; and the dates `today`,
`date`, `year`, `month`, `day`, `weekday`, `days`, `edate`, `eomonth`. A date is a whole number of days since
1970-01-01, which the date format shows, or an ISO date text. A range value is a flat list; the sheet notes each
range's width beside it (a `WeakMap`) so `vlookup` and `index` read it as a table. Function names are read without regard to case, so `=SUM(A1:A3)` works. Operators are the
expression language's: `**` raises a power, `+` joins texts, comparisons need no spaces, and `=` and `<>` are read as `==` and `!=`; `@punyts/expression` gains a unary `-`
for any operand (`-A1`, `-(A1 + 1)`).

Every formula is recalculated after a change, each cell once, in dependency order. A cell reports `#ERROR` (does not
parse or run), `#REF` (a reference outside the sheet, or to a deleted row or column), `#CYCLE` (it depends on
itself), `#NUM` (a result that is not a finite number, such as a division by zero) or `#VALUE` (a result that is a list or a
map) or `#N/A` (a lookup that finds nothing; a sheet function throws a `SheetFailure` with its code). Inserting or deleting rows and
columns rewrites the references of every formula.

### Interaction
- A press selects a cell; a drag or shift press selects a range; a press on a column or row header selects it, and
  a drag or shift press across headers selects several; the corner selects all.
- Keys: arrows (shift extends), Home and End, Page Up and Down, Tab, Enter and F2 edit, typing starts an edit,
  Delete clears, Escape cancels, Ctrl+A selects all, Ctrl+B, I and U format, Ctrl+C and Ctrl+V copy and paste the
  inputs as tab-separated text.
- A header's edge drags a column's width or a row's height.
- Copy, cut and paste: a paste of what this sheet copied takes the cells' own styles and moves each formula's
  references not fixed by `$` by the distance pasted; a cut clears its cells and pastes its formulas as they were.
  Text from elsewhere is pasted as it is.
- Fill: the handle at the selection's corner drags out an area along the side it went furthest; Ctrl+D and Ctrl+R
  fill the selection from its first row or column (a selection one row high, from the row above). Inputs repeat,
  formulas move, cell styles come along, and two or more numbers and nothing else continue as a series.
- Undo and redo (Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z): the sheet notes the content at an edit's first write and records,
  once the edit's writes are done, only the entries it changed, before and after; up to 100 edits. Undo writes
  those entries back, so an edit someone else made to other cells stays.

### Library (`universal.sheets`)
The screen pattern `universal.sheets.editor`: undo and redo buttons, the toolbar, the formula bar and a sheet with `@id sheet`. The
`ui_guide` topic `spreadsheets` says how to build one.

## Rules and Constraints
- A formula is evaluated only by `@punyts/expression`; no other evaluation is added.
- Cell text is written as text content, never markup; style values are closed lists of theme tokens.
- `values`, `input`, `style`, `active`, `range`, `selection` and `editing` are runtime and never sync.
- Widths and heights come from the sheet's state. The only layout it reads is the header a resize drag starts on,
  once, when the drag starts.
- Ordered maps keep non-integer keys: addresses, column letters and `r<number>` row keys.
- `canUndo`, `canRedo` and the history are runtime, per view; the history never syncs.
- A component command never takes a runtime system command's name (`undo`, `redo`, `set`, `navigate`).

## As built
- expression: unary minus (`src/Parser.ts`, `src/Executor.ts`, `src/Types.ts`), version 1.6.0. Test: `src/Negate.test.ts`.
- stateui-app: `src/core/functions/basic.ts` (`BASIC_FUNCTIONS`, `seededRandom`), exported from the runtime core;
  `core/logic/values.ts` builds `LOGIC_FUNCTIONS` from it.
- stateui-components: `components/composites/sheet/` (shape, view, styles, controller, locales) and
  `src/shared/sheet/`: `address.ts` (addresses, ranges, row keys), `formula.ts` (references to names, shifting on insert
  and delete), `calc.ts` (functions, recalculation, errors), `style.ts` (closed style lists, patches, effective style),
  `display.ts` (formats), `shape.ts` (moving cells, rows and columns), `fill.ts` (a fill's inputs and series);
  `formula.ts` `moveFormula` moves a copied formula's references. Tests: `src/shared/sheet/sheet.test.ts`,
  `test/composites/sheet.browser.test.ts`; the catalog and bundle size tests count it (measure 426,428 bytes).
- stateui-mcp: `scripts/library/sheets/editor.pattern.json` and the `sheets` bundle in `scripts/library/screens.mjs`; the
  showcase example in `showcase/examples/data.json`.
- statenet: the `spreadsheets` guide topic (`src/stateui/infrastructure/mcp/guide.ts`) and library seed 4
  (`universal.sheets.editor`, `universal.sheets.preview`, `universal.sheets.bundle`).
