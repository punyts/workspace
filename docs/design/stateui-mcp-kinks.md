# stateui-mcp kinks

Status: open log. Rough edges found by driving the MCP server over stdio as an agent does
(`node stateui-mcp/dist/cli.js --data-dir <dir>`), one bullet each: the tool, what happened, the fix. Found while
building the library parts (`statenet-library.md`) on 2026-11-29.

- `ui_model_write` (and every part write): a part's own warnings (a model naming a reference set the owner lacks)
  were checked and then dropped on a successful write; the agent never saw them. Fixed: `WritePart` returns
  `partWarnings`, shown as `partWarnings` by `ui_model_write`, `ui_reference_write` and `ui_lens_write`.
- `ui_model_write` with `extends`: the check for an extension that overrides its base without a lens could not see
  the owner's lenses, since a model's body names none. Fixed: `WritePart` loads the owner's lenses for an extension.
- `ui_model_write` with `composes`: warned that the owner had no dataset for every composed source, because the
  datasets a composed model reads were not among its references. Fixed: `partReferences` lists them, so they load,
  count as uses (a used dataset is not deleted) and follow a rename.
- `ui_model_records`: a composed field over a source field the record left to its default came out empty
  (`"Mug ()"`), since records are stored without defaults. Fixed: each source record gets its model's defaults
  before it is composed.
- `ui_rename`: renaming a model or a dataset left `extends` and `composes` sources naming the old name. Fixed in
  `renameReferences`.
- `ui_model_write`: before this work it took field operations only, so a model's summary, purposes, form or subtypes
  could not be written at all. Fixed: header keys are top-level arguments set whole (null removes one), and the ops
  `subtype` and `removeSubtype` plus `subtype` on `set` and `remove`.
- `ui_version`: a first release reported `bump: "major"` with no changes, which read as a breaking change. Fixed: a
  first release plans `first: true` and no bump.
- `ui_version`: a release kept a full copy of the released body inside the part, doubling its size. Fixed: parts are
  state, so a release records the namespace revision it was released at (`@version.revision`) and a bump diffs
  against the body at that revision in the namespace history (owner, 2026-11-29).
- `ui_lens_apply`, `ui_model_records`: number expressions gave binary float results (`10.799999999999999`). Fixed:
  computed results are rounded to 15 significant digits, and a non-finite number anywhere in a result is refused.
- `ui_rename`, `ui_delete`: they need `expectedRevision` even for a part just written. A rule, not a kink: every write
  follows the revision rule, and every write returns the new revision, so an agent need not read the part first.

## Authoring the universal and common bundles (2026-11-29)

Found while writing the library's first 28 subjects through the tools (then in a scratch `library-data/`, now
`stateui-mcp/scripts/library/`). A bullet that is fixed in part says what is left.

### Fixed

- `ui_logic_write`: an array or object module param cannot be used inside an expression (SUI-MODULE-PARAM), so a
  status machine's transitions cannot be a param; they are inlined. Fixed in stateui-app and expression: array and object params go in as literals; `at(value, key)` indexes them.
- `ui_logic_write`: no filtered count over several fields: an iterator cannot be a function argument and
  `count(map, field, value)` takes one field. Uniqueness over several fields (one open role per player and role,
  one exclusive classification per subject) needs a key field the logic keeps on every record. Fix: a
  `countWhere(map, expression)` or a uniqueness declaration on a model. Fixed in stateui-app: `countWhere(map, { field: value, … })`.
- `ui_logic_write`: a regex match in an expression returns an iterator object and cannot be used as a test, so a
  format check (DOI, email) can only be a model `pattern` validator. Fixed in stateui-app: `matches(text, pattern)`, a boolean under the `pattern` validator's safety rules.
- `ui_logic_write`: computes the subjects need have no host function: unit conversion, ancestors of a tree, the
  next number of a sequence, check digits (GTIN, ISBN, IBAN). Fixed in stateui-app: `ancestors(map, key, parentField?)` and `checkDigits(code, scheme)`; the next number is `coalesce(max(map, 'n'), 0) + 1`. Unit conversion is open (it needs the reference sets at evaluation time).
- `ui_model_write`: a `fields` validator on an object field takes string, number, boolean, object and array;
  `integer` is refused (SUI-MODEL-SHAPE) though models have integer fields. Fixed in stateui-app.
- `ui_model_write`: a `dateTime` field needs a time zone (`2026-12-01T09:00:00Z`); a local time is refused, and the
  message ("must be dateTime") does not say why. Fixed in stateui-app: the message names the expected form and the time zone.
- `ui_app_create`, `ui_screen_create`: a link to a declared optional field that the sample record does not hold is
  refused (SUI-LINK-MISSING), so sample records carry values (`overLimit: false`, `body: {}`) only to satisfy it. Fixed in stateui-app: `validateApp` accepts a link to a field the bound model declares.
- Nodes: a node `theme` takes component tokens nested (`{ recordgrid: { itemmin } }`), but the dotted path that
  `ui_component_get` lists (`recordgrid.itemmin`) is refused with SUI-THEME-TOKEN. Fixed in stateui-app: the error shows the nested form (dots stay refused, as in state keys); stateui-mcp should list component tokens nested.
- Fields: `textField` takes `inputType`, not `type`; `switchField` links `checked`, not `value`. Both are refused
  only with "not in the shape", without naming the property to use. Fixed in stateui-app: SUI-STATE-UNKNOWN ends with the nearest property (`type` → `inputType`, `value` → `checked`).
- `qrCode`: no size; `segmented` shows no `_label`. Fixed in stateui-components: `qrCode` takes the shared `size`. `segmented` left: `_label` is the accessible name of an atom; a labelled choice is `radioField`.
- `tree`: `labelField` does not change the default row, which draws `$row.label`; a row node is needed. A tree has
  no current record, unlike `list`, so a detail beside it binds a path param. Fixed in stateui-components: the default row follows `labelField`; a current record is open.
- `board`: draws no cards unless it is given a `card` node. Fixed in stateui-components: a default card titled by `labelField`.
- `table`: columns have no minimum width or hiding, so at 375 px every cell truncates to two letters; code columns
  show the raw code (`inReview`, `ccBy40`), not the reference label. The same in `descriptionList`. Fixed in stateui-components: column `minWidth` and `hideBelow`; `descriptionList` items take `options` as table columns do. Labels from a code field's reference set without `options` need reference sets in the document (assembler and stateui-mcp).
- `table`, `list`, `recordGrid`: they end about 15 px short of the right content edge that other nodes reach (a
  scrollbar gutter). Fixed in stateui-components: no gutter until the view scrolls.
- `recordGrid`, `table`: no filter by field, so a floor plan of rooms lists every place of the dataset. Fixed in stateui-components: `where` on `table`, `list` and `recordGrid`.
- `panel`: header actions overlap the title at 375 px and overflow the edge; controls go in a toolbar child. Fixed in stateui-components: the header wraps.
- `panel`, `form`: no maximum width, so a sign-in form spans 1240 px. Fixed in stateui-components: `form` is at most `form.width.max` wide unless `width: full`; panels stay full width.
- `treeDiagram`: draws nothing at the default 1280 px screenshot width (it draws at 1240, 1200 and 800) and is
  clipped at 375 px with no fit-to-width. Fixed in stateui-components: it lays out again when its size is dropped at mount, and `fit: width` scales it to its host.
- `calendar`: the timeline view is hour-scale only, with no month or year scale for dated ranges. Fixed in stateui-components: `scale` `hour`, `day` (a month) and `month` (a year).
- `map`: draws no tiles, only markers on grey. Cause: `tiles` is empty by default and stateui-mcp has no tile route yet. Fixed in stateui-components: a `_noTiles` notice; tiles need a configured https template or the tile route.
- `ui_app_create`: layout type `stack` is refused (SUI-LAYOUT-TYPE); the allowed types are not named in the error. Fixed in stateui-app: the error names the types, and the one an alias such as `stack` means.
- `ui_guide` topic `functions`: agents found the built-in logic functions (`countWhere`, `matches`, `ancestors`,
  `checkDigits` and the rest) only by trying them. Fixed in stateui-mcp: the topic lists every built-in by name
  (`LOGIC_FUNCTION_NAMES`), before the operator's functions.

### Open

- Part names: only `^[a-z][a-z0-9-]{0,62}$`, so a library part's address (`library.model.common.party.party`) has to be
  carried in a kebab name (`common--party--party`) and mapped back by hand. Fix: dotted names, or a scope on a part.
- Bundles: no part declares a bundle or its `fits` (form, field, jurisdiction); they are kept beside the parts in a
  manifest file. Fix: a bundle part, or `fits` on every part.
- `ui_logic_write`: a module's need names cannot be aliased (SUI-USES-NEEDS), so a module reusable across apps has to
  name the app's binding.
- `ui_model_write`: money cannot be a quantity, since a unit set needs factors and currencies have none; it is
  amount plus a currency code.
- `ui_reference_write`: a value carries a label and description only, no attributes (a country's dialing code, a
  unit's dimension), and a value's parent must be in the same set.
- `ui_lens_write`: a lens cannot produce a reference to its source record, so a person read as an account cannot
  name the person it came from. Release of a lens is refused while its target model is missing, so lens and target
  have to be written in order.
- `ui_app_create`: an expression is not a link target, and `{{ $row.x }}` content inside a row node is not
  interpolated, so derived text in a list row is impossible; cards with `<-` links stand in.
- `button`: brand icons (`brand-google`) are not in the icon set, so a "Continue with Google" button has a globe.
- `list`, `recordGrid`: rows are a fixed or minimum height, so multi-line rows clip and a default `recordGrid` item
  (`itemmin` 6 controls) is too narrow for a card with a description list. Left: `list` rows are fixed by the slot pool (`rowHeight` up to `xl`); widen `recordGrid` items with `theme: { recordgrid: { itemmin } }`.

Fix round on the component and logic fixes (2026-11-30, stateui-app, stateui-components, expression):
- `matches` and the `pattern` and `regex` validators share one check, `isSafePattern`: a repeated group with
  alternatives or a quantifier, side-by-side unbounded atoms over the same characters, more than three unbounded
  quantifiers and long patterns are refused, and `matches` reads at most 1000 characters. Every validator pattern in
  the components, library data, stateui-mcp and Magnetic still passes.
- `tree` and `board` keep their default `row` and `card` at runtime paths and no longer write them into the document;
  a board's default card follows `labelField` after a remount.
- `treeDiagram` with `fit: width` keeps a stable scrollbar gutter and ignores a width change that only undoes a
  scrollbar, so the scale no longer swings.
- `table` keeps a stable gutter on its header and body alike, so its columns line up without a layout read; a plain
  `list` and `recordGrid` keep no gutter.
- `where` compares a field by its type (a number field matches `'2'`, not `'02'`), and reads only string values.
- Expressions: `[] + [1]` parses, literals are read without `Function`, and `__proto__`, `constructor` and
  `prototype` steps read nothing. Module literals escape `}}` and quotes, and refuse integer keys and deep nesting.

## Authoring the business, science and personal bundles (2026-11-30)

Found while writing the library's other 48 subjects (`business.mjs`, `science.mjs`, `personal.mjs` over `kit.mjs`) and
checking every pattern in a preview app at 1280 and 375 px. None is fixed in this pass; each names the fix.

- Expressions: no filtered sum (`sumWhere(map, field, { where })`), so an order's subtotal over its line records and a
  journal entry's balance over separate journal lines cannot be computed. Journal entries hold their lines as an
  ordered map (`sum($.lines, 'debit')`); order totals are sample values.
- `ui_logic_write`: a module that needs a model refuses a binding of a model that `extends` it (SUI-USES-MODEL), so a
  base-form rule cannot run over an enterprise variant. Fix: accept an extension of the needed model.
- `ui_logic_write`: `call` runs only in a machine; in a rule it is refused (SUI-LOGIC-SHAPE "call runs only in a
  machine"), so `payment.charge` is not in the payment logic. Fix: say so in the logic guide, or give a machine
  template for a call.
- Logic: rules fire on the initial load, so derived values (counters, calibrated values, a stock count's difference)
  overwrite sample records. Fix: document it, or an on-change-only flag on a rule.
- `ui_model_write`: a model's `fits` (a form variant: accounting's cash book, general ledger and fund ledger;
  enterprise product, order and inventory item) has no header key, so the author script drops it and the variant's
  forms are recorded only in `scripts/library/`. Same as the open bundle-manifest kink.
- `ui_pattern_write` and `ui_model_write`: a pattern's `purposes` must be 3 to 8 phrases, a model's accepts 2; a table
  column's `edit` takes `check`, not `checkbox`. Each cost a failed write. Fix: one rule for purposes, and both named
  in the pattern guide.
- `ui_pattern_write`: a submit button whose target is `$parent` outside a form passes the pattern write and is refused
  only at `ui_app_create` (SUI-ON-TARGET). Fix: check `on` targets when the pattern is written.
- `ui_validate`: a form field linked to a field the sample record does not hold (`$.data.requisitions.rq3.neededBy`)
  passes validation but raises SUI-LINK-MISSING at run time and leaves every screen at "Loading…". Fix: validate it,
  or read a missing field of an existing record as empty.
- `ui_screenshot`: while another agent rebuilt stateui-app's `dist`, every shot was the "Loading…" page with no error
  (and the view server failed with Vite "Failed to resolve"). Fix: report `not-rendered` when the runtime never mounts.
- `ui_screenshot`: a `treeDiagram` (the HR reporting chart) is blank in the first shot at 1280 and drawn at 375;
  the capture runs before its measured layout. Fix: wait for the diagram's layout before capturing.
- `table`, `descriptionList`, `chart`: no `date` or `dateTime` format, so date-times show as ISO text
  (`2026-11-29T18:15:00Z`) in cells and on chart axes. Fix: `date` and `dateTime` formats.
- `table` columns and `chart` series: a code shows raw (`usNy`, `inAnalysis`, `coInvestigator`) unless a column
  carries `options`; a reference field shows the record key (`winter`, `team`). Fix: labels from the field's reference
  set, and a display field for a reference.
- `table`: a column keyed `on` renders blank (it clashes with a node's `on` map). Fix: refuse or escape the key.
- `table`: rows hidden by `where` keep their height, leaving a blank band; `where` cannot match a boolean.
- `table`: a column `total` shows only as a group subtotal under `groupBy`, never as a footer, so invoice, timesheet and
  pay-run totals are missing. Fix: a footer total row without `groupBy`.
- `table` `groupBy`: the group heading sits in the grouped column and truncates. Fix: a heading row across the table.
- `table`: still ends about 16 px short of the right content edge at 375 (its stable gutter), so a list screen's table
  is narrower than the toolbar above it.
- `chart`: `_title` defaults to "Chart" and is always drawn, so a chart in a titled section shows a second heading;
  records are drawn in key order, not sorted by `x`; scatter axes fit the data, so points sit on the plot's edge.
  Fix: an empty default title, `sortBy`, and axis `min`/`max`.
- `stepper`: horizontal labels overlap at 375 with four or five steps. Worked around with `orientation: vertical`.
  Fix: vertical or label-less below `sm`.
- `calendar`: month view cuts titles to one letter at 375; and it shows times in the viewer's zone, so a 09:00 lab
  booking or a Lisbon flight written with its own offset shows shifted. Fix: agenda below `sm`; a `timeZone` property
  or keeping the written offset.
- `recordGrid`: no column count (a 24-well plate wraps at 9, not 6), and rows are a fixed height, so short cards leave
  space and one card with a subtitle makes its row taller than the next.
- `numberField`: no way to turn off thousands grouping (a seed shows as `4,211`).
- `progress`: `_label` and `showValue` are not drawn. `stat`: `trend` without `delta` shows a lone chevron.
- `list`: the row slot does not center its content vertically.
- `board`: on a phone a board wider than the screen scrolls sideways; five columns are cut at 1280, so the library's
  boards show four.
- Logic expressions: no filtered sum (`sum` over the records where a field matches), so a trip's cost is kept by a
  running difference per booking, and the measurement statistics and combined uncertainty sum the whole binding.
  Fix: `sumWhere(binding, field, match)` beside `countWhere`.
- Logic expressions: no date arithmetic. Days until a date are a days-from-civil expression written out
  (`kit.mjs` `daysOf`). Fix: `daysBetween(a, b)` and `addDays(date, n)`.
- Logic expressions: no member access on a call result (`at(x, k).cost` fails); lookups nest `at()` calls. And `??`
  is not supported; `coalesce` is the only fallback.
- Lens `compute`: expressions run without functions (no `abs`, `coalesce`, `slice`), so lenses use ternaries and
  `0 - $.x`, and a lens cannot turn a date-time into a date (the reverse `observation` → `vital` lens is not built).
  Fix: the logic's pure functions in lens computes.
- Universal and common lenses fail their target over the sample records (the business, science and personal lenses
  are checked in `test/library.test.ts`; these are not): `postal-address-to-place` applies to phone and web contact
  mechanisms; `person-to-account` applies to organisations and needs an email the party lacks; `household-to-membership`
  has no sample records to check. Fix: a `where` on a lens (which source records it applies to), then add them to the
  lens check.
- Lenses: a check that a lens's output passes its target model is only in the library test, not at `ui_lens_write`
  or release. Fix: run it over the source's sample data when a lens is written.

## Building Magnetic's sign-in and link pages as the system seed (2026-11-30)

### Fixed
- `navigate`: an app had no way to leave for another page of its origin (a provider's sign-in, the page a request
  answered with). Fixed: a target starting with `/` leaves through the host's `leave` adapter (stateui-app), and the
  `requests` guide topic says so.
- A host's `write` to an app in the page never ran its logic (host writes carry the sync origin, which the logic
  skips), so rules over server-written data did not fire. Fixed: `write` takes `logic: true`, honoured only in the page.

### Open
- `ui_validate` warns `SUI-LINK-OWN` for `hidden` linked to `$.data` the server writes (`noError`). The fix is a rule
  per part that sets the node's `hidden` from the data (`scripts/system/pages.mjs`, `shownWhile`): six rules on
  sign-in. Fix: a `shownWhile`-like property (`showWhen: <path>`) or the warning naming that rule as the way.
- `list`: rows have one fixed height, so a short list of buttons with `rowHeight: lg` leaves a wide gap between rows and
  below the last; `md` and `fit: true` fit a button. There is no plain "one node per record" container for a short,
  unvirtualized list. Fix: a `repeat` panel layout, or `rowHeight: 'auto'` for a `fit` list.
- `ui_validate` warns `SUI-LOCALE-MISSING` for a brand name that is the same in every language ("Magnetic"); the build
  writes it into each locale. Fix: a content flag that marks a text as not translated (`_text` with `translate: false`).
- `ui_theme_create` with the `clean` preset already has a `dark` overlay, so `add-overlay` of `dark` is refused; the
  result does not list the overlays it made. Fix: list them in the create result.
- Screenshots from a build script need `startHttpServer` wired by hand (`scripts/buildSystemSeed.mjs`), as the tests'
  `httpHarness` does. Fix: a `createServices` option or a helper that starts the view server for a script.
- The light theme's solid button shows a brighter blue than the theme's `color.accent.base` (#3047d8); dark follows
  its token. Not looked into: the button may read another token.
