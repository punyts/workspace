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
