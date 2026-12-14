# Spreadsheets

Status: built (2026-12-12; sort, filter, frozen panes, import and export, the context menu, borders by side and the
Format menu 2026-12-13; the editor as a composed part 2026-12-13; workbooks of sheets in tabs, references across
sheets and the viewer 2026-12-14; more functions, conditional formats and charts of a range 2026-12-14; pages over a dataset 2026-12-14; who may edit, protected ranges and the viewer's Edit
link 2026-12-14; the edge does not yet send `$.runtime.access`).

Asked for on 2026-12-12:

> Like the slide and document work we've done. Let's make spreadsheet components and create a spreadsheet
> viewer/editor. Use our expressions for functions. Allow styling of each cell. Row and column select and format.
> Cell selection and format.

Asked for on 2026-12-13, after a list of missing features: "Build 1–3": copying formulas with relative references
(and a fill handle), undo and redo, and conditional, lookup and date functions.

Asked for on 2026-12-13, the rest of that list: "Build 4–6 too": sort and filter a range by a column, frozen rows and
columns, and import and export (CSV in and out, and an .xlsx export written as stateui-folio writes Word).

Asked for on 2026-12-13: "Could we get a context menu of options when right clicking a cell, row or column".

Asked for on 2026-12-14: "Let's make it so we can have multiple spreadsheets in tabs (at the bottom of the editor)",
and "Also, a way to link in a spreadsheet in view mode so we can add the spreadsheets to screens, docs, slides, and not
have the editor in the doc."

Asked for on 2026-12-14, after a list of what spreadsheets still lacked: "Build the functions, conditional formats
and range charts".

Asked on 2026-12-14: "What if we want to put the spreadsheet over an existing dataset?" The owner chose that edits
write back to the records, "and the system will take care of authorization", and "We will need to keep track": a
row stays with its record.

Asked on 2026-12-14: "If the viewer of the document has edit rights on the spreadsheet we can add a edit link on the
right side", then "Per record, open the spreadsheet editor app on that record, or even per cell. Databases have
columnar data so should we?" To rights per record and per field, with protected ranges as sheet data instead of
rights per cell: "Yes, record and field, plus protected ranges". The server's enforcement of record and field
entries is designed apart (owner: "Yes, split it").

## The design
As with the slide deck and the document (docs/design/composed-slide-deck.md, docs/design/documents.md), one root
component keeps what code must do: the grid, selection, editing, recalculation and formatting. The toolbar and the
formula bar are ordinary StateUI nodes, composed, linked to the sheet by node reference.

```
panel (column)
├─ toolbar: toolbar, overflow collapse
│    toggleButton "<-pressed": "#sheet.style.bold" · … italic, underline, strike, wrap
│    segmented "<-value": "#sheet.style.align" · … valign · select "<-value": "#sheet.style.size" · select "<-value": "#sheet.style.color" · … fill, format
│    menu "Borders" (a button trigger) of items press → { command: border, target: #sheet, value: outline } · …
│    button press → { command: format, target: #sheet, value: { decimals: less } } · … more
├─ formula bar: panel row
│    text "<-text": "#sheet.range" · input "<-value": "#sheet.input", on change → { command: enter, target: #sheet }
└─ sheet (@id sheet, grow)
```

### `sheet` (stateui-components, composites)
The node holds a workbook, synced like any node property: `sheets` maps a key (`s1`, `s2`, never integer-like) to
a page, in tab order, and `activeSheet` is the key shown (empty or unknown shows the first). Each page holds:
- `name`: its tab name, at most 31 characters, unique without regard to case, no `'`, `!`, `[`, `]`, `:`, `*`,
  `?`, `/` or `\`.
- `cells`: a map from an address (`A1`, `B12`) to `{ input, style }`. `input` is what was typed: a number, a text, or
  a formula, `=` followed by an expression in `@punyts/expression`'s grammar. A leading `'` keeps the rest as text.
- `columns`: a map from a column's letters (`A`) to `{ width, style }`; `rows`: a map from `r<number>` (`r3`) to
  `{ height, style }`. Row keys carry the `r` so no ordered map has an integer-like key.
- `columnCount` (1–52), `rowCount` (1–500).
- `frozenRows` (0–20) and `frozenColumns` (0–10): the rows at the top and columns at the start that stay in view.
- `filter`: `{ range: 'A1:G20', criteria: { B: '>600' } }`. The range's first row is its header; a row below it is
  hidden when its value in a column fails that column's criterion, read as `countif` reads one.

The node itself holds `editable` (false makes a viewer: selection and copy still work), `gridlines`, `headers`,
`currency` (the ISO code the currency format uses), `_label`, `_exportName` and `_sheetName` (the word a new sheet's
name starts with). Every read and write of content goes to the shown page.

It exposes runtime state for other nodes, never synced:
- `active` (the active cell's address), `range` (the selection as `B3`, `A1:C4`, `B:D` or `2:5`), `selection`
  (`{ kind: cells | rows | columns | all, from, to }`), `editing`.
- `input`: the active cell's input. A node may write it, as a formula bar's field linked both ways does; the sheet
  writes it to the cell on the `enter` command, or when the selection moves away from that cell.
- `style`: the active cell's effective style. A write to one of its keys formats the whole selection, so a toggle
  button linked to `#sheet.style.bold` both shows and sets bold.
- `values`: each computed value by address, so a text elsewhere can show `#sheet.values.B7`.
- `canUndo`, `canRedo`: whether there is an edit to undo or redo.
- `filteredRows`: how many rows the filter hides.
- `sheetTabs` (each sheet's `{ _label }` by key, the options of a `segmented`), `shownSheet` (the key shown; a
  write shows that sheet), `sheetName` (the shown sheet's name; a write renames it, and a name that is not allowed or
  that another sheet has is put back), `sheetCount` and `singleSheet` (to hide a tab strip with `<-hidden`).

Commands: `enter`, `cancel`, `select` (a range text), `format` (a style patch; `toggle` flips a boolean, `more` and
`less` step `decimals`), `clearFormat`, `clear`, `insertRows`, `deleteRows`, `insertColumns`, `deleteColumns` (at
the selection), `undoEdit`, `redoEdit`, `fill` (`down` or `right`), `sort`, `filter`, `clearFilter`, `freeze`,
`import` and `export` (below), `addSheet` (after the last, named the value or the next free `Sheet<n>`, and shown),
`deleteSheet` (the shown one, never the last; the sheet before it is shown), `renameSheet` and `showSheet` (a key or a
name). The runtime already owns `undo` and `redo` (they step an app instance's history and take
no target), so the sheet's history commands carry `Edit`. Events: `change` (`{ address }`) after a cell's input
changes, `imported` (`{ ok, rows, columns }` or `{ ok: false, code }`) and `exported` (`{ ok, name, format }`).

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
| `borderTop`, `borderRight`, `borderBottom`, `borderLeft` | `thin`, `thick` |

A cell's effective style is its column's, then its row's, then its own. Formatting whole columns or rows writes the
column or row style and takes those keys off the cells inside, so the newer format shows; formatting cells writes each
cell's style.

Asked for on 2026-12-13: "let's see if we can add cell, row, column formatting, borders, colors, etc". A border is
four sides, each drawn inside its cell. The `border` command takes `all`, `outline`, `inside`, `top`, `bottom`,
`left`, `right`, `thickOutline`, `thickBottom` or `none` and draws those lines of the selection
(`src/shared/sheet/border.ts`): a line between two cells is drawn by one of them, and the facing side of the other is
removed, so an outline of A1:C3 is one box and no line is drawn twice. Whole rows take their horizontal lines as row
styles and whole columns (and the whole sheet) their vertical lines as column styles; only the outline across them is
written to the edge cells. `none` on whole rows or columns also removes the lines their cells draw. Ctrl+Shift+7 draws
the outline and Ctrl+Shift+- removes the borders, as in other spreadsheets. `rowHeight` and `columnWidth` set the
selection's rows or columns to a size in pixels, or remove it with `reset`. The pattern's toolbar has a Borders menu,
and its context menu a Format submenu: the text styles, wrap, alignment, vertical alignment and text size, the number
format, text colour, fill and borders, and preset row heights and column widths (hidden for whole columns and whole
rows). Colours stay the theme's; conditional formats and merged cells are not built. Then "Add valign and text size to the
toolbar too": a segmented control for vertical alignment and a select for text size. Then "Add all of the shorcuts rather than
peice meal": the number formats take Ctrl+Shift+~, 1, 3, 4 and 5 and the borders Ctrl+Shift+7 and - as in other
spreadsheets; alignment takes Ctrl+Alt+Shift and its initial (L, E, R, T, M, B, since Ctrl+Shift+L filters); Ctrl+.
and Ctrl+, step the decimals and Ctrl+Shift+> and < the text size; Ctrl+O imports and Ctrl+S exports. Then "Add all the shortcuts": Ctrl+Alt+Shift with A, I, 7, U or an
arrow draws all, inside, thick outline, thick bottom or one side's borders; with C or F it steps to the next text
colour or fill (no spreadsheet has a key per colour, so one key steps through the list); with 1, 2, 3 and 9 it sizes
rows and with 4, 5, 6 and 0 columns. Then "Add the alignment keys to the toolbar tooltips": a segmented option
takes a `shortcut` for its tip, and the core bundle stays under its gate. Then "Add keys for the text sizes
 too": Ctrl+Alt+Shift+S, N and G set small, medium (normal) and large text, since L and M already align. Then "There are 2 vertical scroll bars why?": the grid was a fixed
36rem; it now starts at 16rem and grows into the rest of the screen, so only the sheet scrolls. Asked whether to fold
the toolbar into a more menu on narrow screens, the owner answered "Yes, fold it" (2026-12-13): the toolbar is a
`toolbar` with `overflow: collapse`, so it keeps one line at any width. What does not fit moves into the more menu in
order from the end: buttons as entries, and the segmented controls, selects and the Borders menu drawn themselves at the
top of the menu (the toolbar's runtime `collapsedFields`).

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
`date`, `year`, `month`, `day`, `weekday`, `days`, `edate`, `eomonth`. Added on 2026-12-14: `hlookup`; the traps
`iferror`, `ifna`, `iserror`, `isna` and the tests `isblank`, `isnumber`, `istext`, `islogical`; the texts `left`,
`right`, `mid`, `len`, `find`, `search` (wildcards), `substitute`, `replace`, `proper`, `rept`, `exact`, `value`,
`text` (date and number codes such as `yyyy-mm-dd` and `#,##0.00`) and `textjoin`; `sumproduct`, `roundup`,
`rounddown`, `int`, `rank`, `countblank`; and `now`, `time`, `hour`, `minute` and `networkdays`. `TRUE` and `FALSE`
are read in any case. The expression language evaluates every argument first, so a trap cannot catch an error by
running its argument: the sheet evaluates each innermost trap's first argument on its own, from the inside out, and
hands the trap its value or the error it gave. A reference to a cell that holds an error gives that error unless a
trap reads it. A date is a whole number of days since
1970-01-01, which the date format shows, or an ISO date text. A range value is a flat list; the sheet notes each
range's width beside it (a `WeakMap`) so `vlookup` and `index` read it as a table. Function names are read without regard to case, so `=SUM(A1:A3)` works. Operators are the
expression language's: `**` raises a power, `+` joins texts, comparisons need no spaces, and `=` and `<>` are read as `==` and `!=`; `@punyts/expression` gains a unary `-`
for any operand (`-A1`, `-(A1 + 1)`).

A formula reads another sheet as `Costs!B2` or `Costs!B2:B9`, the name quoted when it is not a plain identifier or
looks like an address (`'Q1 plan'!A1`, `'AB12'!A1`), matched without regard to case; a name that is no sheet gives
`#REF`. Recalculation runs over the whole workbook (`computeWorkbook`), so a cycle across sheets is found too.
Renaming a sheet rewrites every reference to it on every sheet; deleting one turns them into `#REF!`. Inserting or
deleting rows or columns moves the references to that sheet from the other sheets as well as its own.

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
- Undo and redo (Ctrl+Z, Ctrl+Y, Ctrl+Shift+Z): the sheet notes the workbook at an edit's first write and records,
  once the edit's writes are done, only the entries it changed on each sheet, before and after, or the whole page of
  a sheet added or deleted; up to 100 edits. Undo shows the first sheet it changed. Undo writes
  those entries back, so an edit someone else made to other cells stays.

- Context menu: the menu is composed, not drawn by the sheet: the editor pattern makes the sheet the trigger of a
  `menu` with `anchor: pointer`, whose `menuItem`s send commands to `#sheet`. Asked for the same day: "Maybe we
  should have menu sub groups so the context menu isn't so tall": cut, copy, paste and freeze stay at the top, and
  Insert, Delete, Sort and filter and Clear are submenus (a `menu` child of a menu, `anchor: end`). Then "Add a
  separator between menu groups": `divider` children set off the groups. Then "Add keyboard shortcuts to the
  sheet's context menu": the sheet takes Ctrl+= and Ctrl+- (insert and delete rows, or columns when whole columns
  are selected), Ctrl+Shift+L (filter by the active value, again to remove it) and Ctrl+\ (clear formatting), and
  the menu items show them in `shortcut`. Then "Add shortcuts for the column menu items too": a cell shows the row
  and column items together, so columns get their own keys, Ctrl+Alt+= and Ctrl+Alt+-, on any selection. Then "Add shortcuts for Row below and Column right too": Shift inserts
  after, so Ctrl+= is Row above, Ctrl+Shift+= Row below and Ctrl+Alt+Shift+= Column right. Then "Add shortcuts for the sort and freeze items too": Ctrl+Alt+Up and
  Ctrl+Alt+Down sort, Ctrl+Alt+F freezes (arrows rather than letters for the sort, which AltGr layouts keep free). Then "Add a shortcut for Clear filter
  too": Ctrl+Alt+L clears the whole filter. Then "Show the shortcuts in the toolbar button tooltips too": `button` and
  `toggleButton` take `shortcut`, added to an icon-only tip as "Undo (Ctrl+Z)", and the toolbar buttons carry their
  keys. Then "Add a shortcut for strikethrough too": Ctrl+5, as in other spreadsheets. Then "Add a shortcut for wrap text too": Ctrl+Alt+W. A right press first selects what it is
  on (a cell, a row or a column header), unless that is inside the selection. Runtime `wholeRows` and `wholeColumns`
  hide the column items on a row's menu and the row items on a column's (`"<-hidden": "#sheet.wholeColumns"`).
  The menu's `copy`, `cut` and `paste` use the system clipboard, and paste falls back to the sheet's own copy when
  the page may not read it; `insertRows` and `insertColumns` take `after`.

### Sort, filter and frozen panes
- `sort` (`ascending`, `descending`, or `{ column, descending, header }`) sorts the selection, or the block of filled
  cells around the active cell (as a spreadsheet's current region), by the active column's values: numbers, then
  texts in the locale's order with digits read as numbers, then booleans, empty cells last, ties kept in order. The
  rows' cells move with their styles, and each formula moves its references by the rows it moved, so `=B2 * 2`
  follows its row. A block found around the cell keeps its first row in place when that row holds only texts and the
  row below a number or boolean; so does the filter's range.
- `filter` sets a criterion for the active column (or `{ column, criterion }`; an empty criterion removes it). With
  no value it keeps the rows whose value equals the active cell's. The first criterion sets `filter.range` to the
  same block a sort uses. Hidden rows are `display: none`; arrows pass over them, and a copy leaves them out. A
  filtered column's header is marked.
- `freeze` freezes the rows above and the columns before the active cell (at A1 it unfreezes), or `none`, or
  `{ rows, columns }`. Frozen rows are `position: sticky` below the header and frozen columns after the row numbers;
  the controller writes each one's offset as a `calc()` of the tracks before it, so nothing is measured. The last
  frozen row and column get a stronger edge, and the scroll padding covers them so a revealed cell is not hidden.

### Import and export
- `import` and a CSV export act on the shown sheet; the workbook export writes every sheet, one tab each in order.
- `import` asks for a CSV or tab-separated file (up to 5 MB), or takes CSV text as its value, and writes it from the
  active cell as typed inputs, growing `rowCount` and `columnCount` up to their limits; one undo takes it back. The
  delimiter (comma, semicolon or tab) is read from the first line; quotes follow RFC 4180. A field starting with `=` is
  kept as text: a file's formulas are not run.
- `export` with `csv` saves what each cell shows over the used area (numbers in the general format as numbers), with
  a byte order mark and CRLF lines; a text a spreadsheet program would run as a formula (`=`, `+`, `-`, `@`) gets a
  leading `'`, a signed number does not. `export` (`workbook`, the default) saves an ECMA-376 SpreadsheetML package
  from stateui-folio's `writeSpreadsheet`: each value, each formula a spreadsheet program reads the same way (`==` as
  `=`, `!=` as `<>`, `**` as `^`, texts in double quotes, functions it has; any other formula is written as its
  value), errors as `#VALUE!`, `#REF!`, `#NUM!` and `#N/A`, the styles (fills and colours as the theme draws
  them, read from a probe cell's computed style), number formats, widths, heights and frozen panes. Dates add the
  25,569 days between the two day zeros. The file is named `_exportName`.

### Conditional formats
A page's `conditionalFormats` maps a key (`f1`, `f2`) to `{ range, kind, … , style }`, first key first. `compare`
tests each cell's value (`test`: `greater`, `greaterOrEqual`, `less`, `lessOrEqual`, `equal`, `notEqual`, `between`,
`notBetween` with `value` and `to`; `contains`, `notContains`, `startsWith`, `endsWith` without regard to case;
`blank`, `notBlank`, `error`, `notError`; `top` and `bottom` with a count; `aboveAverage`, `belowAverage`,
`duplicate`, `unique`). `formula` runs a formula written for the range's first cell, moved to every other cell as a
paste moves it (`=A1>B1` reads `A2>B2` on the next row); the checks run in `computeWorkbook` after the cells, at most
26,000 per sheet. `style` sets `bold`, `italic`, `underline`, `strike`, `color` and `fill` from the closed lists, by
default a danger text and fill; for each key the first format that sets it wins, and it lays over the cell's own
style. `scale` tints each number between two or three fill tones (`colors`), `bar` draws a bar of a tone (`color`) as
long as the number's share of the range's span; the sheet writes them as data attributes and custom properties, and
its CSS mixes the tone colours. Inserted and deleted rows and columns move, grow, shrink or drop each range
(`shiftFormats`). The command `highlight` adds a format over the selection, first: a test name, `{ test, value, to,
style }`, `{ formula, style }`, `{ scale: [tones] }` or `{ bar: tone }`; a value test with no value takes the active
cell's. `clearHighlights` removes those that touch the selection, or all. Both are undone. A workbook export writes
them as the spreadsheet program's conditional formatting (`cellIs`, text, blank, error, duplicate, `top10`,
`aboveAverage`, `expression`, `colorScale`, `dataBar`), a style as a differential format in the theme's colours.
The editor's toolbar has a Conditional format menu.

### Charts of a range
A chart reads records, a series map and the field of its x. The sheet offers one range as those: `dataRange` (`B2:D9`
or `Costs!A1:C7`) and `dataHeader` (true: the first row labels the series). Exposed runtime `rangeRecords` holds a
record per row, the first column under its letter and every other column's number under its own (null for a text or
an error); `rangeSeries` a series `{ field, _label }` per column after the first, labelled by the header; `rangeX` the
first column's letter. A chart links `<-records`, `<-series` and `<-x` to them, so it follows every recalculation.
The composed part `universal.sheets.chart` is a hidden, read-only sheet and a chart linked to it: a placing node links
`children.data` `<-sheets` to a workbook record and sets `dataRange` and the chart's `type`. The sheet stays the one
place a formula is calculated; the chart needs no change.

### Pages over a dataset
The sheet's `sources` names the datasets its pages may show, each linked: `"sources": { "<-orders": "$.data.orders" }`
(a link inside a property value is extracted like a node's). A page with `source: { records: 'orders', columns: { A:
'customer', B: 'amount' }, header, labels }` shows the field names (or `labels`) in row 1 and a record per row below,
each mapped column's field as the cell's input (a text that would read as a number, boolean or formula keeps a `'`).
The page is a view of the dataset and copies none of it: `src/shared/sheet/source.ts` lays the fields over the page's
cells for every read (display, formulas, conditional formats, range data, export), and the page's own `cells` keep
the styles and the other columns.

An edit of a mapped cell writes the record's field through the link (a number, a boolean, a text, or the field
removed when emptied); a formula there and the header are not written. Typing in the first row below the records
adds a record keyed `r<n>`. Rows inserted over the records add empty records, rows deleted over them delete theirs;
sort is refused, since a row belongs to its record. Undo covers the record writes beside the page's own (a step
carries the fields it wrote). Authorization is the system's: a write the persona may not make is refused by sync.

The page keeps `recordKeys`, the record on each row. When records are added or removed, by this view or another, an
editable view moves the rows to follow, as a row insert or delete would: a removed record's row is deleted, a new
record's row is added below the others, taking the formulas of the row above, and a range that ends on the last
record row grows (`shiftFormula`'s `grow`), so a total under the records counts the new one. Formulas from other
sheets and conditional formats move with the rows. Two views that follow the same change write the same result.
Columns inserted or deleted move the source's letters.

### Who may edit
The host tells the app what the person may write in `$.runtime.access`: `{ write: [pattern, ...] }`, path patterns in
the app's names (`$.data.workbooks.{key}`, `$.data.orders.*.amount`), each covering its matches and everything below
them, and `bound`, the dataset bindings those rights are about (a `$.data` path outside them is the app's own state). stateui-app's runtime takes a host write there as it takes `$.runtime.sync`; it never syncs. With no access
written (a preview, a standalone app) the page decides nothing. The sheet follows the links of its `sheets` and
`sources` (`store.resolve`) and checks the real paths (`src/shared/access.ts`):

- `canEdit` is true when the person may write the workbook, even in a sheet with `editable: false`; `viewOnly` is its
  opposite, for a link's `<-hidden`. A sheet takes edits only when it is editable and the person may write it.
- On a page over a dataset, a cell whose record field the person may not write is locked: it takes no input or style
  and is marked (`data-locked`). `locked` tells whether the active cell is.
- A page's `protectedRanges` maps keys (`p1`) to `{ range }`. A protected cell takes no input or style from anyone,
  its lines are not deleted, and a sort that covers it is refused; the ranges move with inserted and deleted lines as
  conditional formats do. The commands `protect` (the selection) and `unprotect` (those on the selection, or `all`)
  need the right to write `protectedRanges`, so a range protects against people who may write the cells but not the
  ranges once the server holds field entries.

The page checks for feedback only; the authority checks every write. Today an app session holds one entry per
dataset, so the patterns the edge would send are whole bindings; the page already honours narrower ones.

The viewer's tab row holds the tabs on the left and an Edit link on the right (`children.bar.children.edit`), hidden
by `viewOnly`. It opens the screen and params the app gives it, such as a screen made from `universal.sheets.editor`
on the same workbook. Opening another app on the record needs a host message no app has yet.

### Library (`universal.sheets`)
Asked on 2026-12-13: "Do we make this a component rather than a demo app?", then "Make it a composed part". The editor
is the composed part `universal.sheets.spreadsheet`: undo and redo buttons, the toolbar (with sort, filter, clear
filter, freeze, import CSV, export CSV and export workbook), the formula bar and a sheet inside a context menu (`menu`,
`anchor: pointer`). It is one node to place in any screen or panel, linked by version, so a fix reaches every app that
places it. A placing node lays the workbook over it at `children.grid.trigger` (cells, columns, rows, counts, frozen
panes, `_exportName`). Its own nodes reach the sheet as `#spreadsheet.children.grid.trigger`, never by an `@id`:
`#spreadsheet` names the nearest instance, so two editors on one screen each reach their own sheet, where one
`@id` would name two nodes. The screen pattern `universal.sheets.editor` is a screen whose root is the part, with
slots `toolbar`, `cells` and `menu` at the same paths as before. The `ui_guide` topics `spreadsheets` (the editor, workbooks,
formulas and the viewer) and `sheet-commands` (styles, exposed state and commands) say how to build one.

Its tab strip is a row below the grid (`children.tabs`): a `segmented` of the sheets (`<-options` from `sheetTabs`,
`<-value` to `shownSheet`, scrolling when they do not fit) as the trigger of a pointer menu with Rename (the `edit`
command of the name), Add sheet and Delete sheet; a + button that sends `addSheet`; and an `editableText` linked to
`sheetName`. The screen pattern's `cells` slot is now `sheets`.

The owner chose where a workbook lives: "Owner dataset" (2026-12-14). The model `universal.sheets.workbook` is a
record `{ name, sheets }`, and the sample dataset `universal.sheets.sampleWorkbooks` holds a household budget whose
Summary sheet reads its Costs sheet. A sheet links its `sheets` to a record (`"<-sheets":
"$.data.workbooks.budget.sheets"`), so the editor and every viewer of it show one workbook. The composed part
`universal.sheets.viewer` is the viewer: a sheet with `editable: false` and a `segmented` of its sheets below it,
hidden for one sheet, with no toolbar or formula bar. It places like any node in a screen, a document page or a slide;
a placing node links `children.grid` `<-sheets` to the record. A document exported to Word writes a sheet as a table of
the shown sheet's values from A1 to the last filled cell (`src/shared/document/folio.ts`). The owner chose to build
references across sheets now: "Yes, now" (2026-12-14).

## Rules and Constraints
- A formula is evaluated only by `@punyts/expression`; no other evaluation is added.
- Cell text is written as text content, never markup; style values are closed lists of theme tokens.
- `values`, `input`, `style`, `active`, `range`, `selection`, `editing`, `wholeRows`, `wholeColumns`, `sheetTabs`,
  `shownSheet`, `sheetName`, `sheetCount`, `singleSheet`, `rangeRecords`, `rangeSeries` and `rangeX` are runtime and
  never sync; `conditionalFormats` and `recordKeys` are page data, synced with the cells.
- A sourced page copies no record into its cells; record fields are written only through the sheet's `sources` link.
- A conditional format's style takes the cell style's closed lists only; its formula is evaluated as a cell's is.
- Sheet keys are `s<number>`, never integer-like; a sheet's name is not its key, so a rename moves nothing.
- Widths and heights come from the sheet's state. The only layout it reads is the header a resize drag starts on,
  once, when the drag starts.
- Ordered maps keep non-integer keys: addresses, column letters and `r<number>` row keys.
- `canUndo`, `canRedo` and the history are runtime, per view; the history never syncs.
- The context menu is a StateUI composition of `menu` and `menuItem`; the sheet only selects on a right press and
  never prevents the browser's menu itself.
- What the person may write comes from the host (`$.runtime.access`), never from the app document; the page uses it
  for feedback, and the authority decides every write.
- A component command never takes a runtime system command's name (`undo`, `redo`, `set`, `navigate`).
- Frozen offsets are sums of the tracks the sheet already writes; the sheet reads no layout to freeze. The only
  computed style it reads is for an export: the theme colours of fills and text, and the body font.
- An import never runs a file's formulas, and a CSV export never writes a field a spreadsheet program would run.
- The workbook writer (stateui-folio) has no `@punyts/*` dependency and is named for what it writes, not a file
  extension.

## As built
- expression: unary minus (`src/Parser.ts`, `src/Executor.ts`, `src/Types.ts`), version 1.6.0. Test: `src/Negate.test.ts`.
- stateui-app: `src/core/functions/basic.ts` (`BASIC_FUNCTIONS`, `seededRandom`), exported from the runtime core;
  `core/logic/values.ts` builds `LOGIC_FUNCTIONS` from it.
- stateui-components: `components/composites/sheet/` (shape, view, styles, controller, locales) and
  `src/shared/sheet/`: `address.ts` (addresses, ranges, row keys), `formula.ts` (references to names, shifting on insert
  and delete), `calc.ts` (functions, recalculation, errors), `style.ts` (closed style lists, patches, effective style),
  `display.ts` (formats), `shape.ts` (moving cells, rows and columns), `fill.ts` (a fill's inputs and series);
  `formula.ts` `moveFormula` moves a copied formula's references; `table.ts` (the current region, sort order),
  `csv.ts` (reading and writing CSV), `office.ts` (formulas, number formats, errors and colours for a workbook). Tests: `src/shared/sheet/sheet.test.ts`,
  `test/composites/sheet.browser.test.ts`; the catalog and bundle size tests count it (measure 426,428 bytes; 453,173 with workbooks, the added functions and
  conditional formats).
- stateui-components: `components/composites/menu/` (a pointer menu's trigger fills it; submenus). Test:
  `test/composites/menu.browser.test.ts`.
- stateui-components: `src/shared/sheet/border.ts` (`borderWrites`). Test: `src/shared/sheet/sheet.test.ts` ("sheet
  borders"), `test/composites/sheet.browser.test.ts` ("should draw one outline around a range …").
- stateui-folio: `src/spreadsheet.ts` (`writeSpreadsheet` of a `FolioWorkbook` of `FolioSheet`s). Test:
  `src/spreadsheet.test.ts`.
- stateui-components, workbooks: `formula.ts` (sheet prefixes, `renameSheetReferences`, `isSheetName`), `calc.ts`
  (`computeWorkbook`), `shape.ts` (`reshape` with the sheet's own name), `office.ts` (references to other sheets), the
  controller's sheets, history and commands, and `src/shared/document/folio.ts` (a sheet in a Word export). Tests:
  `src/shared/sheet/sheet.test.ts` ("sheet references to other sheets"), `src/shared/document/folio.test.ts`,
  `test/composites/sheet.browser.test.ts` ("should add, show, rename and delete sheets …").
- stateui-mcp: `scripts/library/sheets/spreadsheet.composed.json` (the composed part), `editor.pattern.json` (the screen
  that places it), `viewer.composed.json` (the viewer) and the `sheets` bundle in `scripts/library/screens.mjs` (with the
  workbook model and the sample dataset); the showcase example in
  `showcase/examples/data.json`.
- statenet: the `spreadsheets` guide topic (`src/stateui/infrastructure/mcp/guide.ts`) and library seed 4
  (`universal.sheets.spreadsheet`, `universal.sheets.viewer`, `universal.sheets.workbook`,
  `universal.sheets.sampleWorkbooks`, `universal.sheets.editor`, `universal.sheets.preview`, `universal.sheets.bundle`).
- Functions, conditional formats and range charts (2026-12-14): stateui-components `calc.ts` (the new functions,
  `TrappedError`, the traps in `formulaValue`, checks in `computeWorkbook`), `formula.ts` (`TRUE`/`FALSE`),
  `conditional.ts` (`highlightsOf`, `formulaChecks`, `shiftFormats`), `office.ts` (`officeConditionalFormats`), the
  controller's `highlight`, `clearHighlights` and `dataRange`, and the view's scale and bar styles; stateui-folio
  `src/spreadsheet.ts` (`conditionalFormats`, differential formats); stateui-mcp `sheets/spreadsheet.composed.json`
  (the Conditional format menu) and `sheets/chart.composed.json`; statenet's `spreadsheets` and `sheet-commands`
  topics. Tests: `src/shared/sheet/sheet.test.ts` ("sheet error, text and math functions", "sheet conditional
  formats"), `test/composites/sheet.browser.test.ts` ("should highlight the selection …", "should offer a range of
  another sheet as chart records …"), stateui-folio `src/spreadsheet.test.ts` (conditional formats).
- Pages over a dataset (2026-12-14): stateui-components `src/shared/sheet/source.ts`, `formula.ts` and `shape.ts`
  (`grow`), the controller's `sources`, `overlayFor`, `writeField`, `reconcile`, `changeRecords` and the history's
  fields; statenet's `spreadsheets` topic. Tests: `src/shared/sheet/sheet.test.ts` ("sheet pages over a dataset"),
  `test/composites/sheet.browser.test.ts` ("should show a dataset as rows …").
- Who may edit (2026-12-14): stateui-app `src/runtime/validate.ts` (`$.runtime.access` writable by the host);
  stateui-components `src/shared/access.ts`, `conditional.ts` (`shiftRange`), the controller's `writable`,
  `mayEditBook`, `locker`, `protect`, `unprotect` and the exposed `canEdit`, `viewOnly`, `locked`; stateui-mcp
  `scripts/library/sheets/viewer.composed.json` (the tab row and Edit link); statenet's `spreadsheets` and
  `sheet-commands` topics. Tests: `src/shared/access.test.ts`, `src/shared/sheet/sheet.test.ts` ("sheet ranges moved
  by lines"), `test/composites/sheet.browser.test.ts` ("should follow what the person may write …"), stateui-app
  `src/runtime/validate.test.ts`.
