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
- Part names: only `^[a-z][a-z0-9-]{0,62}$`, so a library part's address (`library.model.common.party.party`) had to be
  carried in a kebab name (`common--party--party`) and mapped back by hand. Decided: dotted names now, while nothing is
  released (owner, 2026-12-02). Fixed (2026-12-02, stateui-app, statenet, state-sync, stateui-mcp): a part name is one to
  four dotted segments, a library part's name is its address without `library.<kind>.` (`common.party.party`), and the
  library seed is rebuilt under those names ([statenet-library.md](statenet-library.md), "Part names").

### Open

- Bundles: no part declares a bundle; they are kept beside the parts in a manifest file. A model's `fits` is now a
  header key (below); a bundle part is open.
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
- `list`, `recordGrid`: rows are a fixed or minimum height, so multi-line rows clip. Left: `list` rows are fixed by the
  slot pool (`rowHeight` up to `xl`); `recordGrid` rows are as tall as the tallest card of the row.
- Unit conversion in logic expressions needs the reference sets at evaluation time.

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
checking every pattern in a preview app at 1280 and 375 px.

### Fixed (2026-12-01)

- Expressions: no filtered sum. Fixed in stateui-app: `sumWhere(map, field, { field: value, … })` beside `countWhere`.
- Expressions: no date arithmetic. Fixed in stateui-app: `dateOf(value)`, `addDays(date, n)` and `daysBetween(a, b)`,
  on the calendar date as written (the offset is ignored).
- Expressions: no member access on a call result. Fixed in expression: `at($.data.prices, 'mug').cost` reads the
  field (a `member` node; `__proto__`, `constructor` and `prototype` steps read nothing).
- Lens `compute`: expressions ran without functions. Fixed in stateui-app: lens computes and composed fields call the
  pure logic functions (not `now` or `today`); a record field hides a function of the same name, so `$.at` still
  reads a field named `at`.
- `ui_logic_write`: a module refused a binding of a model that `extends` the model it needs (SUI-USES-MODEL). Fixed
  in stateui-app: `bindModules` accepts an extension, through its `extends` chain.
- `ui_logic_write`: `call` was refused in a rule. Fixed in stateui-app: a rule may `call`; its answer reaches the
  rules whose `when.result` names the call's `as`.
- Logic: rules fired on the initial load, so derived values overwrote sample records. Fixed in stateui-app: rules
  fire on a change only; `"onLoad": true` marks a deriving rule that also runs at start (tables and computes still
  do). The demo, showcase and system seeds mark the rules that relied on it; the library's logic stays unmarked.
- `ui_model_write`: a model's `fits` had no header key. Fixed in stateui-app and stateui-mcp: `fits` is
  `{ form?, field?, jurisdiction? }`, lists of code names, kept by the library author script and copied by an
  extension.
- `ui_pattern_write`: an `on` target outside its scope (`$parent` outside a form) passed the pattern write. Fixed in
  stateui-app: `checkPattern` runs `validateOn` and reports it as SUI-PATTERN-SHAPE.
- `ui_validate` and the runtime: a link to a field a `$.data` record does not hold left every screen at "Loading…".
  Fixed in stateui-app: a link to a field of an existing data record links with `allowMissing`, so the field reads
  empty and a write creates it; a missing record is still SUI-LINK-MISSING.
- `ui_screenshot`: the "Loading…" page came back with no error when the runtime never mounted. Fixed in
  stateui-mcp: the shot fails with `not-rendered`.
- Lenses: a lens's output was checked against its target only in the library test. Fixed in stateui-mcp:
  `ui_lens_write` applies the lens to the source model's datasets and warns (SUI-LENS-SAMPLE, at most 20) for each
  record the target refuses. Release does not check.
- `table`, `descriptionList`, `chart`: no `date` or `dateTime` format. Fixed in stateui-components: both formats, and
  chart `xFormat`; a date-time shows its clock time as written.
- `table`: a column keyed `on` rendered blank. Fixed in stateui-app: link extraction reads `on` as the event map only
  on a node, not on a column.
- `table`: rows hidden by `where` left a blank band, and `where` could not match a boolean. Fixed in
  stateui-components: the three-row minimum applies only with three or more rows or none, and `where` takes
  booleans and numbers (shape `map` items `scalar`, stateui-app).
- `table`: ended 16 px short at 375. Fixed in stateui-components: the gutter is kept only while the body scrolls.
- `chart`: the "Chart" heading, key order and edge points. Fixed in stateui-components: `_title` defaults to empty,
  `sortBy`/`sortDir`, and axis `min`/`max` and `xMin`/`xMax`.
- `stepper`: labels overlapped at 375. Fixed in stateui-components: below `sm` only the current step's text shows.
- `calendar`: month view cut titles at 375 and times shifted to the viewer's zone. Fixed in stateui-components: an
  agenda below `sm`, and a time keeps the clock time it was written with.
- `recordGrid`: no column count. Fixed in stateui-components: `columns` (1 to 24).
- `numberField`: no way to turn off grouping. Fixed in stateui-components: `grouping: false`.
- `progress`: `_label` and `showValue` were not drawn; `stat`: a lone chevron. Fixed in stateui-components.
- `list`: the row slot did not centre its content. Fixed in stateui-components.
- `board`: scrolled sideways on a phone and cut five columns at 1280. Fixed in stateui-components: columns flex, and
  snap-scroll below `sm`.
- `form`: half width inside a wide panel. Fixed in stateui-components: `width` defaults to `full` (breaking).

### Open

- `ui_pattern_write` and `ui_model_write`: a pattern's `purposes` must be 3 to 8 phrases, a model's accepts 2; a table
  column's `edit` takes `check`, not `checkbox`. See "Accepted as built".
- `ui_screenshot`: a `treeDiagram` is blank in the first shot at 1280 and drawn at 375; the capture runs before its
  measured layout. Fix: wait for the diagram's layout before capturing.
- `table` columns and `chart` series: a code shows raw unless a column carries `options`; a reference field shows the
  record key. Fix: labels from the field's reference set, and a display field for a reference. It needs the reference
  sets in the document.
- `table`: a column `total` shows only as a group subtotal under `groupBy`, never as a footer. Fix: a footer total row
  without `groupBy`.
- `table` `groupBy`: the group heading sits in the grouped column and truncates. Fix: a heading row across the table.
- `recordGrid`: rows are as tall as their tallest card, so one card with a subtitle makes its row taller than the next.
- Universal and common lenses fail their target over the sample records (`postal-address-to-place` applies to phone
  and web contact mechanisms; `person-to-account` applies to organisations and needs an email the party lacks;
  `household-to-membership` has no sample records). Fix: a `where` on a lens (which source records it applies to),
  then add them to the lens check. `ui_lens_write` now warns about them (SUI-LENS-SAMPLE).

## Building Magnetic's sign-in and link pages as the system seed (2026-11-30)

### Fixed
- `navigate`: an app had no way to leave for another page of its origin (a provider's sign-in, the page a request
  answered with). Fixed: a target starting with `/` leaves through the host's `leave` adapter (stateui-app), and the
  `requests` guide topic says so.
- A host's `write` to an app in the page never ran its logic (host writes carry the sync origin, which the logic
  skips), so rules over server-written data did not fire. Fixed: `write` takes `logic: true`, honoured only in the page.
- `ui_validate` warned `SUI-LINK-OWN` for `hidden` linked to `$.data` the server writes. Fixed in stateui-app
  (2026-12-01): `hidden` is not own state; `open` and the shared looks still warn.
- `ui_theme_create` did not say which overlays a preset made. Fixed in stateui-mcp (2026-12-01): the result lists
  `overlays` by name and kind.
- `test/systemSeed.test.ts` failed on `magnetic-admin`'s texts, which have no German, French or Spanish entries. Fixed
  (2026-12-01): admin pages are English only (`languages: []`), and the test skips a page that names its languages.
- Screenshots from a build script needed `startHttpServer` wired by hand. Fixed in stateui-mcp (2026-12-01):
  `startViewServer(services, report)`, used by `scripts/buildSystemSeed.mjs`.

### Open
- `list`: rows have one fixed height, so a short list of buttons with `rowHeight: lg` leaves a wide gap between rows and
  below the last; `md` and `fit: true` fit a button. Fix: a `repeat` panel layout, or `rowHeight: 'auto'` for a `fit`
  list (not done: the list's slot pool assumes one row height).
- `ui_validate` warns `SUI-LOCALE-MISSING` for a brand name that is the same in every language ("Magnetic"). Fix: a
  content flag that marks a text as not translated.
- The light theme's solid button shows a brighter blue than the theme's `color.accent.base` (#3047d8); dark follows
  its token. Not looked into.

## Moving Your apps, admin and editable seeded pages (2026-12-01)

### Fixed (2026-12-01, [stateui-page-gaps.md](stateui-page-gaps.md))
- StateUI had no key bindings, so the zoom boards of Your apps (`/orgs`, `/orgs/me`, `/orgs/<id>`) could not move
  into the seed. Fixed: `on` entries named `key.<chord>` on any node, from closed lists of keys and modifiers,
  scoped to the focused node up to the app node, kept out of text fields, listed in `$.runtime.keys`.
- Logic could not run a component's commands (a `viewport`'s `fit`). Fixed: the logic command `node-command`
  (`target`, `name`, `value`), checked against the component's declared commands, in a unit that runs in the
  browser.
- Texts composed by the server stayed in `magnetic/src/http/text.ts`. Fixed: placeholders `{name}` and
  `{name:format}` in content texts, filled by the `text` component's `values` or the logic function `fill`;
  translations must keep the placeholder names (`SUI-LOCALE-FIELDS`). The pages still use their scripts.

## Decisions
- Rules fire on change; `"onLoad": true` marks a deriving rule that also runs at start. Tables and computes still
  derive at start, unmarked (owner, 2026-12-01, accepting the recommendation).
- `hidden` is exempt from SUI-LINK-OWN; no `showWhen` property (owner, 2026-12-01, accepting the recommendation).
- Expressions get a `??` nullish operator in @punyts/expression, beside `coalesce` (owner, 2026-12-01). Built: `a ?? b` passes over null and undefined only, `coalesce` also over
  `''` (expression README, stateui-app README's "Values").

## Accepted as built
These were built as recommended and accepted as built (owner, 2026-12-01: "Accept all as built"); any can still change.

- A field of an existing `$.data` record that the record lacks links with `allowMissing` at runtime, so a form over a
  sample record writes the field; `validateApp` already accepts a declared field.
- A rule's `call` answers through `when.result`, as a machine's does, so no machine is needed for one call.
- Purposes: patterns take 3 to 8, models 2 or more. Proposed: keep both, since a model is found by name more than by
  purpose, and name both in the tool descriptions. `edit: check` stays the column's word for a checkbox.
- In a compute, a record field hides a logic function of the same name (`$.at` reads the field), since paths and
  function names share one namespace in the expression context.
