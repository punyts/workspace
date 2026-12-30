# Logic as forms in the editor

Status: built, F1 to F5 (2026-11-28). The e2e run of `e2e/logic-forms.spec.ts` failed F1 to F5; a later commit changes
those steps and the spec has not been run since. See As built.

Asked for on 2026-11-26: "it would be good for you to articulate the editor like a human would and see if you can do
everything you need to make an app. Screens, Theme, Statenet, Logic, and even Locale"

The walk that ask started is recorded in [magnetic-editor-by-hand.md](magnetic-editor-by-hand.md). Its Gaps list ends
with "A rule or machine other than a save or a computed value is typed as JSON (`unitEditor`, `src/http/views.ts`)".
On 2026-11-28 the owner asked to close the editor's known gaps and took every recommendation; this doc designs that
one. [magnetic-editor-links-and-presses.md](magnetic-editor-links-and-presses.md) built the two logic shapes a person
makes without JSON (Save a record, L6; a computed value, L7) and listed "a form for rules and machines in general" under
Not built.

## Summary
A person makes and edits every logic unit of their app in the Logic view's side panel as a form, without typing JSON:

- a **rule** is When (a value changes, a part is pressed, a save gives its result) with its conditions, and Do, an
  ordered list of sentences ("Set Total to …", "Save a record into Books", "Refuse the change");
- a **machine** is the path that holds its state, the first state, and its transitions, each From, When, Do and To;
- a **lookup table** is its inputs, its outputs and its rows, each row a card of conditions and values;
- a **compute** and an **effect** are a function chosen from the app's functions, with a source for each input and a
  place for each output.

A form holds exactly what it can write back. A unit the form cannot hold (a `query` command, a condition that is a
list, an object value) opens as JSON, as today, with a line that names the part the form does not hold. **Edit as
JSON** is always one press away, and **Back to the form** returns when the JSON still fits. Every save is the one
`POST views/logic` it is today, at the page's revision, checked by `ui_logic_write`, and is a step of the
inspector's Undo and Redo. One library change: stateui-app exports `LOGIC_COMMAND_SHAPES`, which `readLogic` and the
forms both read.

## Where things stand
Checked in the code on 2026-11-28.

- **The Logic view** is a StateUI page (`magnetic/src/logic/LogicPage.ts`, hearing `LOGIC_HEARING`) driven by
  `src/http/views.ts`: `loadLogic` reads `GET views/logic` (`logic()` in `src/server/viewRoutes.ts`: the units with
  `kind`, `group`, `name`, `reads`, `writes`, `runs`, `value`, `own`, the `on` handlers, the screens and the
  connections), `drawLogic` draws a card per unit in a server lane and a browser lane, and `logicHeard` opens, moves,
  deletes (with a confirm) and creates units.
- **A unit is edited as JSON.** `unitEditor` shows the unit in the side panel (`src/side/SidePage.ts`, the `codePart`:
  a `textarea` `@id: code` and Save) and `writeUnit` sends `change('logic', { unit, value })`, which `changeLogic`
  passes to `ui_logic_write` with the page's revision. `codeValue` says `views.notJson` when the text does not parse.
  A unit of a logic module is the same through `moduleUnitEditor`, at the module's revision.
- **A new unit starts from `UNIT_TEMPLATES`** (`views.ts`). The table and compute templates hold `inputs: []` and
  `outputs: []`, which `readLogic` refuses (`"inputs" must be a map of input names to inputs`); the rule template has an
  empty `do`. So a new table, compute or rule is refused until its JSON is rewritten. `moduleTemplate` starts a module's
  rule, machine or table on the module's first need and is valid.
- **What a card says** is `doesText`: a machine's transitions as `from → to`, a rule's trigger (`triggerText`) and
  commands (`commandsText` of `src/http/pressActions.ts`), a press rule as "Runs when {part} is pressed"
  (`pressedPart`), a table's or compute's inputs and outputs as JSON text.
- **The inspector already writes two rule shapes** through `units` of `POST views/logic`: Save a record
  (`src/http/saveRecord.ts`, two rules on `#name.pressed` and the save's result) and a computed value
  (`src/http/computedValue.ts`, a rule that sets `#name._text`). Each reads back what it wrote and shows any other
  rule as a unit line. `computedValue.ts` also checks an expression in the page (`expressionProblem`: braces, brackets,
  unknown functions, paths read), which nothing on the server repeats (links-and-presses Known limits).
- **The inspector's choices come from `/scope`** (`scopeOf`, `src/inspector/editInfo.ts`): the screens, the datasets
  with their model's fields, the parts with their names and properties, the names taken, the unit names. `/scope`
  answers for one node (`?path=`) and 404 without one. `linkGroups` (`src/http/linkChoices.ts`) turns a scope into
  the Link chooser's two choices: a group, then a target in it.
- **The `on` sentences** (`pressActions.ts`: Go to a screen, Set a value, Switch a value on or off, Show or hide a
  part, Tell a part to…) are browser commands of a node, not logic commands, though `set`, `toggle` and `navigate`
  share their names and keys.
- **Functions** are nodes of the Statenet graph (`kind: 'function'`, `note` the kind: `compute`, `expression`,
  `effect`; `fn` with `runs`, `inputs` and `outputs` JSON schemas, from `viewInfo.ts`). `GET views/logic` does not
  list them.
- **The side panel's lists** are proven for text controls in a row template heard with their row: the new-record form
  (`form.record`, `recordValue`) and the records table's `cell` inputs.

What the logic engine takes (stateui-app `src/core/logic/types.ts`, checked by `readLogic` in `read.ts`):

| Group | Keys | Notes |
|---|---|---|
| `rules` | `when`, `do`, `runs?` | a rule whose `do` is one `reject` is a guard: server only, its `when` needs `path`, no `debounce` |
| `machines` | `state`, `initial`, `transitions[]`, `runs?` | a transition is `from?`, `when`, `do?`, `to?`; `after` only with `from`; `call` only in a machine, with `as` |
| `tables` | `inputs`, `outputs`, `rows`, `runs?` | an input is a path or `{ path | value, values | breaks }`; rows are a list or `{ from }`; gaps are `SUI-LOGIC-GAP`, dead rows `SUI-LOGIC-UNREACHABLE` |
| `computes` | `inputs`, `run`, `outputs`, `runs?` | an input is a path or `{ path | value }`; `run` a compute function's path |
| `effects` | `request`, `run`, `status`, `records?`, `window?`, `value?`, `cache?`, `runs?` | server only in the editor (`serverOnly`); no captures in its paths |

A trigger is exactly one of `path`, `result` and `after`, with `is`, `was` (needs `path`), `debounce` (needs `path`)
and `if`. The commands are `LOGIC_COMMANDS`; what each requires is `REQUIRED` in `read.ts` (`set` a target, `copy` a
from and a target, `save-data` an into and a value, `delete-data` a target, `notify`, `call` and `navigate` a target
that is a name, not a path).

## The design

### The form and the JSON
`unitEditor` asks `unitForm(group, value, scope)` for a form. It answers the form's lines, or the first part of the
value the form does not hold. Then:

- **It fits:** the side panel shows the form. Edit as JSON shows the JSON the form would write now, in the code part.
- **It does not fit:** the side panel shows the JSON as today, with a note "The form does not show {part}; edit it as
  JSON" ({part} in words: "a query", "a condition with several values", "an object value"). Back to the form shows
  and, pressed, says the same note again while the JSON does not fit.
- **From the JSON:** Back to the form parses the text; when it fits, the form is drawn from it, otherwise the note
  says why and the text stays.

The rule of fit is a round trip: `unitValue(unitForm(value))` equals `value`. Objects with fixed keys (a unit, a
trigger, a command, an input) compare without key order; ordered maps (`inputs`, `outputs`, `rows`, a record's fields)
compare with it, since the order of a table's inputs lays out its cells (`stateui-lookup-tables.md`). A form never drops a key it does
not show: a unit with a key the form has no line for does not fit.

Nothing is written until Save. Save sends the whole unit (`unitValue`) as one `POST views/logic` with the page's
revision. A new unit opens as an empty form and is written on its first Save, so the templates leave `views.ts`. A
name a unit of the group already has is refused before the form opens (`views.unitTaken`).

Asked for on 2026-11-28: "Logic saves from the forms go into the inspector's multi-step Undo/Redo history". A save,
a move between lanes and a delete each record `unitStep(what, unit, value, held)` (`src/http/history.ts`): forward
sets the unit as saved, back sets it as it was, and a unit that was new is removed. The views page keeps the step
through `shell.keepLogicStep` before the revision moves on, so the step joins the stacks the inspector's other writes
use (`recorded`, 20 steps); Undo and Redo send a unit step through `POST views/logic` (`sendUnits` in `inspect.ts`)
and the Logic view reads its logic again (`shell.logicReplayed`). Undo and Redo show where they always do, in the
inspector's properties: in the Logic view they are reached with Ctrl+Z and Ctrl+Shift+Z or once a part is selected.

### The command shapes
Asked for on 2026-11-28: "stateui-app exports a table of command shapes that both readLogic and the forms read".
`LOGIC_COMMAND_SHAPES` (`stateui-app/src/core/logic/types.ts`) gives each command the keys it `needs` and the keys
it `takes`. `readLogic` refuses a missing needed key (`"call" needs "as"`) and a command key the command does not
take (`"toggle" does not take "value"`), both `SUI-LOGIC-SHAPE`; the forms' `sentenceKeys` reads `takes` to know
which keys a sentence holds (a navigate's `value`, its params, stays JSON). The page script carries the table as JSON
at the head of `LOGIC_FORMS_JS`.

### Lines
The form is a flat, ordered list of **lines** in the side panel's `$.data.unit.unitLines`, drawn by one `list`
(row height `xl`) whose row template holds one control of each kind, each hidden by its row's flag:

| Kind | Control | Holds |
|---|---|---|
| `heading` | text, with Add, Move up and Remove buttons where the group allows | a group: "When", "Do", "Transition 2", "Row 3", "Inputs" |
| `choice` | `selectField` with the row's `options` | a closed choice: a sentence, a part, a dataset, a field, a state, a bucket |
| `text` | `textField` | a name, a literal text, an expression, a reason |
| `number` | `textField`, read as a number on Save | a number literal, a delay in seconds, a cache size |
| `toggle` | `switch` | a boolean literal |
| `note` | text | what a line needs, a refusal at this place |

A line is `{ id, key, kind, label, value, path, role?, options?, words?, … }` (`FormLine`); the page shows it as a
row with one control, a choice's options keyed `o1`, `o2`… and a first option "Choose…". `path` is where in the unit it writes
(`do.1.target`), so `unitValue` builds the unit from the lines in order and a refusal (`statePath` of an error under
the unit) lands on its line. The ids are generated (`l1`, `l2`…) and never integer-like.

Heard through `raised.ts` (`SIDE_HEARING`), each with its row: `unitLine.change` (keeps the row's value),
`unitChoice.change` (a choice that changes what follows: the form is drawn again), `unitAdd.press`,
`unitUp.press`, `unitRemove.press`, and `unitJson.press`, `unitForm.press` for the switch. A redraw happens only when a
choice changes the lines, never while a text is typed, as in the inspector.

### Choosing a place
Every path in a form is chosen as the Link chooser does, in two choices: a group, then a place in it. The groups come
from an app-wide scope (Routes) through `logicPlaces(scope, use)`, where `use` is what the place is for:

| Group | Places | Writes | For |
|---|---|---|---|
| A dataset | the dataset; a field of each record | `$.data.books`; `$.data.books.{id}.pages` | read, write (a field only), save into |
| A record of the app's own data | a field of a model binding | `$.data.cart.total` | read, write |
| A part | each property of a named part, and `pressed` of a button | `#total._text`, `#addBook.pressed` | read, write (not `pressed`) |
| The screen shown | the route's screen and params | `$.route.screen` | read |
| A path typed | a text line | as typed | read, write |

"Each record of" writes the capture `{id}`, so the unit runs per record; a form with a capture offers `{{ $id }}` in
its values. A part without a name gets one only through the inspector (names stay its job), so the group lists named
parts and says how many are unnamed. `$.server` is never a choice; it is typed. A place read back that no group holds
is shown as a typed path. The engine checks every path on Save (`SUI-LOGIC-PATH`).

### Values
A value line is a literal or an expression, chosen by a small choice before it:

- **A literal** takes the type of its place: a toggle for a boolean field or property, a number for a number, a choice
  for a property with closed values, a text otherwise. A place of unknown type takes a text, and a number read back
  stays a number line, so the round trip holds.
- **An expression** is a text line holding one `{{ … }}`, checked as typed with `expressionProblem` (the same check as
  a computed value), told the names the place allows: `$value`, `$previous`, the captures, `$result` after a result
  trigger.
- An object or a list does not fit (Edit as JSON), except a saved record's fields (below).

A delay is shown in seconds and written in milliseconds (`after`, `debounce`); a value that is not a whole number of
seconds does not fit.

### When
The When heading's first line chooses the trigger:

| Choice | Lines | Writes |
|---|---|---|
| A value changes | place (read) | `{ path }` |
| A part is pressed | a named button | `{ path: '#name.pressed' }` |
| A save gives its result | a result name of the unit's own (`as` of its commands; for a rule, of any rule), Accepted or Refused | `{ result, is: 'accepted' \| 'rejected' }` |
| After a time in the state | seconds (machines only, on a transition with From) | `{ after }` |

Then optional conditions, each added from "Add a condition": **Is** (a literal), **Was** (a literal; for a value that
changes), **Only if** (an expression), **Wait until it stops changing for** (seconds; for a value that changes). A
condition that is a list (`is: ["a", "b"]`) does not fit.

### Do
Do is an ordered list of sentences with Add, Move up and Remove, like the inspector's "When pressed":

| Sentence | Command | Lines |
|---|---|---|
| Set {place} to {value} | `set` | place (write), value |
| Switch {place} | `toggle` | place (write, boolean) |
| Add {number} to {place} | `increment` | place (write, number), value (a number literal or an expression; absent is 1) |
| Put back {place} | `reset` | place (write) |
| Copy {place} into {place} | `copy` | from (read), target (write) |
| Go to {screen} | `navigate` | screen; no params (a screen that needs params is not offered) |
| Save a record into {dataset} | `save-data` | dataset; per field of its model a source (a named field part, a literal, an expression, or left out); optionally a key and "Name the result" (`as`) |
| Remove the record {place} | `delete-data` | target: a record of a dataset, through "Each record of" or a typed path; optionally `as` |
| Tell the open views {name} | `notify` | name; optionally a value |
| Refuse the change, saying {reason} | `reject` | reason; offered only as a rule's only command |

The Save a record sentence reuses `saveRecord.ts`'s field rules (`partFits`, `leftOut`): a source is offered only for
a field its value can fill, and an optional number is left out rather than saved as `""`. Its value is the one object
a form writes, one key per field in the model's order.

Choosing Refuse makes the rule a guard: the form hides Add, the trigger keeps only A value changes and drops Wait,
and the unit cannot move to the browser lane (as `serverOnly` already says).

What stays JSON: `merge`, `pull-data`, `query` and `call` (their `window`, `sort`, `filter` and object values), a
`navigate` with params, `await` on a save, any command with a key its sentence has no line for. A unit holding one does
not fit.

### Rules
A rule's form is the When group and the Do group. A rule the inspector made (a Save a record pair, a computed value)
fits and opens as a form too, with a note "Made by Save a record on {part}" and a button that opens the part in the
inspector (`shell` selects it). Editing it here is allowed; the inspector reads back what it can, as it does after a
JSON edit today.

### Machines
- **Holds its state at**: a place (write, under `$.data` or a part's property). **Starts in**: a text, the first state.
- **States** is a line of the names used (the first state, every From and To), read only; a new name is typed in a To.
- **Transitions**, each a group "Transition {n}" with Add, Move up and Remove: **From** (a state, or Any state:
  `from` absent), **When** (as above, with After a time when From is a state), **Do** (as above; a machine may also
  Name the result of a save), **To** (a state, a new state typed, or Stays: `to` absent).
- The card's `doesText` stays `from → to`.

### Lookup tables
- **Inputs**, each a group: a name (letters first, unique), a source (a place read, or an expression: `value`), and
  what it is: **Each value** (a list of literals, one line each, and Any other value: `"*"`), **Number ranges** (the
  breaks, one number line each, ascending), **The keys of a dataset** (`{ keys }`), or **Only read by the outputs** (a
  plain input). A plain input with a path only is written as the string (`"country": "$.data.order.country"`).
- **Outputs**, each a name and a place (write).
- **Rows**, either **Typed here** or **From a dataset** (`rows: { from }`, a dataset choice). A typed row is a card
  "Row {n}" with one line per key input (a choice among its values and buckets, words for the buckets: "below 50",
  "50 up to 100", "100 and above"; Any leaves the key out) and one value line per output (a literal or an expression;
  left empty leaves the key out). Add a row, Move up, Remove.
- The validator's table problems (`SUI-LOGIC-GAP`, `SUI-LOGIC-UNREACHABLE`) come back on Save and land on the Rows
  heading and the row they name. A gap's usual fix, a last row with no conditions, is the default of Add a row.
- Does not fit: a condition that is a list, `values` that are not literals, a comparison other than the break
  buckets, more than 12 inputs and outputs together or more than 60 rows (the panel's width; Edit as JSON).

### Computes
- **Runs**: a choice of the app's compute functions (`GET views/logic` `functions`, kind `compute`), in words with the
  function's summary.
- **Inputs**: one line per property of the function's `inputs` schema, each a source (a place read, or an
  expression). A function with no schema properties takes named inputs added by hand.
- **Outputs**: one line per property of the `outputs` schema, each a place (write) or Not written. A function with no
  schema properties takes named outputs added by hand.
- Choosing another function keeps the sources of the inputs with the same names.

### Effects
- **Runs**: a choice of the effect functions the server runs.
- **Starts when this changes**: `request`, a place (read or write; no "Each record of"). **Its progress goes to**:
  `status`, a place (write), suggested as `{request}Status` beside the request.
- Optional, each added: **Records go into** a dataset and **matched by** a field of its model (`records`); **Fill the
  list** a named list or table part (`window`); **The answer goes to** a place (`value`); **Keep answers** a number
  (`cache`, at most `MAX_EFFECT_CACHE`).
- An effect is server only; its card never offers the browser lane.

### Where it runs
The form does not show `runs`; the lanes do, as now, and the form keeps the value it read. A guard, an effect, a
`call` or a `$.server` path keeps the unit on the server (`serverOnly`).

### Units of a logic module
They stay JSON in this design: a module's paths are written against its `needs` and `params`, which the app-wide scope
does not hold. The form for them is a later step (Decisions).

### Routes
- `GET /scope` without `path`: the app scope, `appScopeOf(document, shapes, parts)` in `editInfo.ts`: `screens` (with
  route params), `datasets` (with fields), `parts` (name, path, component, label, properties, `unique` across the app),
  `unitNames`, `results` (every `as` of every rule and machine, with its unit). It shares the code of `scopeOf`; no
  node fields. `$.server` never reaches it.
- `GET views/logic` adds `functions`: `{ path, kind, summary, runs, inputs, outputs }` for the compute and effect
  functions of the app's sides, from the same function catalog `viewInfo.ts` reads. Names and schemas only.
- `POST views/logic` is unchanged: one unit set or removed at the page's revision; 400 shows the first error on its
  line (the line whose path is the longest prefix of the error's `statePath` under the unit, "{label}: {message}"),
  409 says `views.changedElsewhere`, reads again, and keeps the lines as typed.

### Changes by file (when built)
- magnetic `src/http/logicForms.ts` (new): `unitForm`, `unitValue`, `logicPlaces`, `fitsNot`, the sentences and their
  words. Self-contained like `pressActions.ts`, so its text is the page script's own (`LOGIC_FORMS_JS`); it uses
  `expressionProblem` of `computedValue.ts` and `partFits`/`leftOut` of `saveRecord.ts` by name.
- magnetic `src/side/SidePage.ts`: the `unitPart` (the lines list and its row template, the form/JSON buttons) and its
  hearing entries; `SIDE_BLANK` gains `unitLines`, `noUnit`, `noJsonSwitch`, `noFormSwitch`.
- magnetic `src/http/views.ts`: `unitEditor` draws a form or JSON; new `unitHeard`, `drawUnit`, `saveUnit`; a new unit
  opens an empty form; `UNIT_TEMPLATES` goes; `doesText` words a table's and compute's inputs and outputs by name.
- magnetic `src/inspector/editInfo.ts`: `appScopeOf`; `src/server/startMagnetic.ts`: `/scope` without `path`;
  `src/server/viewRoutes.ts`: `functions` in `logic()`.
- magnetic `src/http/text.ts`: the keys below in `EN`, `DE`, `FR`, `ES`.
- CHANGELOG (`## 0.1.0 (unreleased)`), README's editor section, the by-hand doc's table and Gaps, this doc's As built.

### Texts (`src/http/text.ts`)
New keys under `views.logic.*`, typed against `EN`: the group headings (When, Do, Transition {n}, Inputs, Outputs,
Rows, Row {n}), the trigger choices, the conditions, every sentence of Do with its parts, the machine, table, compute
and effect labels, the bucket words ("below {to}", "{from} up to {to}", "{from} and above"), the value choice (A value,
An expression), Edit as JSON, Back to the form, and the does-not-fit notes ("a query", "a condition with several
values", "an object value", "a navigate with params", "a saved record's wait", "too many rows for the form"). Server
answers hold data, never words.

## Stages
Each stage ships alone, ends in something a person can do, and updates the CHANGELOG, this doc's As built and the
by-hand doc's table and Gaps.

| Stage | Delivers | Depends on |
|---|---|---|
| F1 | Lines in the side panel; form and JSON with the round trip; `GET /scope` app-wide and `logicPlaces`; rules triggered by a value change or a press, the conditions, and Set, Switch, Add, Put back, Copy, Go to; a new rule as an empty form | none |
| F2 | Save a record, Remove the record, Tell the open views, Refuse (guards); result triggers; the inspector-made note and its button | F1 |
| F3 | Machines | F2 |
| F4 | Lookup tables | F1 |
| F5 | Computes and effects; `functions` in `GET views/logic` | F1 |

F1 starts with the Risk 1 spike. Once F5 is built, the by-hand Gaps line about JSON goes.

## Tests
magnetic unit:
- `src/http/logicForms.test.ts` (new): for each group, `unitForm` of a unit then `unitValue` gives the unit back (key
  order kept in `inputs`, `outputs`, `rows`); each does-not-fit case names its part; a delay of 1500 ms does not fit;
  a literal takes its place's type; a guard hides Add; a row's bucket words and conditions; a compute's lines follow its
  function's schema.
- A sweep in the same file: every trigger choice, condition and sentence, built by the form over a fixture app with a
  dataset, a model binding, named parts and a compute and an effect function, passes `readLogic` with no error and no
  warning; each table the form's Add a row starts has no gap.
- A corpus test: the units of the example app's `logic.json` each either fit and round-trip, or name what they hold
  that the form does not. stateui-app keeps its logic test units inline in its tests, not as fixtures, so they are not
  part of the corpus.
- `src/inspector/editInfo.test.ts`: `appScopeOf` lists parts of every tree with `unique`, the results of rules and
  machines, and nothing under `$.server`.
- `src/server/inspectRoutes.test.ts`: `/scope` without `path` answers the app scope. `src/server/viewRoutes.test.ts`:
  `GET views/logic` holds `functions`.
- `src/side/SidePage.test.ts`: the page validates with no error or warning, and its hearing names the new ids.

e2e (`e2e/logic-forms.spec.ts`, new, desktop, on an app made through the tools):
- F1: a rule made from the Logic view by form ("When Pages changes, Set #total._text to an expression") runs in Use
  mode; Edit as JSON shows it; Back to the form returns; a unit with a `query` opens as JSON with its note.
- F2: a guard (Refuse) refuses a change in Use mode and its card has no browser lane.
- F3: a machine with two transitions moves from idle to done and back.
- F4: a table with a break shows the right fee for two totals; a gap on Save lands on Rows.
- F5: a compute with its inputs from a dataset writes its output.
- `e2e/build-by-hand.spec.ts`: its Logic step makes its JSON rule through the form instead (F1).

## Risks
Not settled by reading; each is settled by the test or spike named, at the start of the stage that relies on it.

1. **A `selectField` with per-row options in a row template, heard with its row** (F1). Text cells are proven; per-row
   options are not. Fallback: a choice line shows its value as a button that opens the side panel's `links` list as
   the chooser, which is proven.
2. **Redraws while typing.** A choice redraws the lines; a text line's focus must survive a redraw caused elsewhere
   (the same rule as the inspector's: never redraw while a text field has focus).
3. **Round trips that fail on form, not content.** A unit the agent wrote with a literal of another type than its
   place (`"5"` into a number field) reads back as a text line and fits; one with key order the form changes compares
   equal. A false "does not fit" only shows JSON, as today.
4. **Expressions checked on the server.** `readLogic` refuses an expression that does not parse, calls a function
   outside `LOGIC_FUNCTION_NAMES` or names no node; `POST views/logic` also refuses unbound `$.data` and a field a
   bound dataset's model lacks (magnetic-editor-links-and-presses.md As built). The form also runs
   `expressionProblem` in the page before Save.
5. **The panel's width.** A table of many inputs is a long list of cards at 320px; the limits above send a large table
   to JSON.
6. **Functions the agent answers.** An effect whose `run` no side has installed is answered by the agent (MCP). The
   choice lists installed functions; a unit naming another keeps it as a typed path line and fits.

## Decisions
1. **Where the form lives.** (a) The Logic view's side panel, as lines in a static row template; (b) dynamic nodes as
   the inspector's fields panel writes. Recommendation: (a). The side panel already holds the unit, the page rules
   (own state on nodes, heard by `@id` through `raised.ts`) hold, and adding ids to `SidePage` is free while Magnetic
   has no users (2026-11-22).
2. **A unit the form cannot hold.** (a) The whole unit opens as JSON with a note naming the part; (b) the form shows
   what it can and a JSON line for the rest. Recommendation: (a). One rule (the round trip) decides, and a form never
   rewrites what it does not show.
3. **Which commands get sentences.** Recommendation: set, toggle, increment, reset, copy, navigate without params,
   save-data, delete-data, notify and reject. `merge`, `pull-data`, `query` and `call` stay JSON until a by-hand case
   needs one; each carries object values a sentence would hide.
4. **Choosing paths.** (a) The two-choice chooser over an app-wide scope, with a typed path as the last group; (b)
   typed paths only, checked on Save. Recommendation: (a). It is the Link chooser people already know, and the typed
   group keeps `$.server`, `$.app`, `raised` and `external` paths possible.
5. **Delays in seconds.** Recommendation: show seconds, write milliseconds; a delay that is not whole seconds opens as
   JSON.
6. **Inspector-made rules.** (a) They open as forms with a note and a button to the inspector; (b) read only here.
   Recommendation: (a), as JSON edits of them are allowed today.
7. **Logic module units.** Recommendation: stay JSON now; a form over a module's `needs` and `params` is designed when
   a person builds a module by hand.
8. **The expression check on the server.** (a) Form only, as computed values do now; (b) `readLogic` learns unknown
   functions. Recommendation: (a) in this feature. (b) was built beside it: `readLogic` refuses a call of a function
   expressions lack (stateui-app 9d40d4d).
9. **Templates.** Recommendation: remove `UNIT_TEMPLATES`; a new unit is an empty form and is written on its first
   Save, which fixes the refused table and compute templates. A new unit chosen as JSON starts from what the empty form
   would write once filled.
10. **Undo.** A logic save, move or delete is a step of the inspector's Undo and Redo (owner, 2026-11-28, replacing
    "none for logic"); a unit's removal keeps its confirm, and lines removed in a form are not written until Save.
11. **Command shapes.** stateui-app exports `LOGIC_COMMAND_SHAPES`, read by `readLogic` and the forms (owner,
    2026-11-28); `readLogic` now also refuses a key a command does not take.

## Rules and Constraints
- Every write is `ui_logic_write` through `POST views/logic` with the page's one revision. No route writes a unit's
  JSON another way, and a save writes the whole unit once or not at all.
- Everything a form writes validates with no error and no warning; the sweep test enforces it. A refusal shows the
  first error on its line, in the person's words where `text.ts` has them, otherwise the catalog message.
- A form never drops or rewrites a key it does not show (the round trip); a unit it cannot hold opens as JSON.
- The logic commands, the trigger keys and the error codes are closed lists; this feature adds to none of them. Its
  one library change is `LOGIC_COMMAND_SHAPES`, which states what each command needs and takes.
- No events: what a press does on the server is a unit on `#name.pressed`. Names are the inspector's to give.
- `$.server` never reaches a choice list, an answer or a log. No state value is logged. Error messages name paths
  and names, never values.
- Generated keys (line ids, input and output names offered) start with a letter and are never integer-like. Ordered
  maps keep their order; StateUI JSON is stored as `json`.
- The page is driven only through `$.data` and the reports of nodes with an `@id`; no `innerHTML` for text, no
  `on*` attribute, no URL or script in a page; no `eval` or `new Function` (expressions are checked by
  `computedValue.ts`'s parser and run only by `@punyts/expression`).
- No engine identifier is shown raw: commands, triggers, kinds and buckets are words; a path is shown in the
  chooser's words.
- Every control works in the 320px side panel: one control per line, labelled buttons.
- Every logic save goes through the inspector's history (`unitStep`), so Undo can take it back.
- Every text exists in English, German, French and Spanish, typed against `EN`.
- No backwards compatibility: the JSON-only editor and the templates are replaced, not kept beside the form.
- Each stage carries CHANGELOG entries with the covering test, and the docs describe the code as it then is.

## As built
Built 2026-11-28, F1 to F5 in one pass.

- stateui-app: `LOGIC_COMMAND_SHAPES`, `LogicCommandShape` and `LogicCommandKey` in `src/core/logic/types.ts`,
  exported from `/core`; `readLogic` (`src/core/logic/read.ts`) reads it. Test: `src/core/logic/logic.test.ts`
  ("should refuse a key a command does not take and one it needs missing, by LOGIC_COMMAND_SHAPES").
- magnetic `src/http/logicForms.ts`: the forms of all five kinds (`unitForm`, `unitLines`, `unitValue`,
  `unitChosen`, `unitAdded`, `unitMoved`, `unitRemoved`, `logicPlaces`, `formSteps`), numbered headings
  (`words`), sentence keys from `LOGIC_COMMAND_SHAPES`; `LOGIC_FORMS_JS` in the views page script. Tests:
  `src/http/logicForms.test.ts` (the round trips, the does-not-fit cases, filled-in forms, the example app's corpus,
  and "every choice of the forms": each trigger, condition and sentence and a table Add a row starts, through
  `readLogic` with no error or warning).
- magnetic `src/http/history.ts`: `unitStep` and `HistoryWrite.units`; `src/http/inspect.ts`: `sendUnits`, unit
  steps in `replay`, `shell.keepLogicStep` and `shell.inspectPart`. Tests: `src/http/history.test.ts`.
- magnetic `src/side/SidePage.ts`: the `unit` namespace and `unitPart` (made-by line with Open in the inspector, the
  note, the `unitLines` list, Save, Edit as JSON, Back to the form) and its hearing. Test: `src/side/SidePage.test.ts`.
- magnetic `src/http/views.ts`: `unitEditor` (form or JSON, module units read only), `drawUnit`, `lineRow`,
  `unitActs`, `saveUnit` with `expressionRefusal` and `refusalAtLine`, `madeByOf`, `scopeForForms`; `writeUnit`
  records a `unitStep`; `UNIT_TEMPLATES` removed; `doesText` names a table's and compute's inputs and outputs.
- magnetic `src/http/text.ts`: the `views.logic.*` keys and `views.unitTaken` in English, German, French and
  Spanish.
- e2e: `e2e/logic-forms.spec.ts` (F1 to F5; F5 opens a compute naming a function
  the e2e server does not install, since it installs none), `e2e/build-by-hand.spec.ts` (its Logic rule made with
  the form), `e2e/views.spec.ts` (its JSON rule typed after Edit as JSON).
- magnetic `src/http/views.ts`: a form whose unit changed elsewhere while it was open (the agent, another window, the
  inspector's Undo or Redo of a unit) keeps its lines as typed and says "This unit changed somewhere else while it was
  open. Save writes the form over that change."; Save's Undo step goes back to the unit as last read (`unitReread`,
  `heldNow`). A view's write whose answer the connection lost says Saved or Not saved after the reconnect
  (`sendChange`, `shell.onLostWrite`). Covered by the typecheck only.
- The e2e spec drives a person binding `$.data.form` of the app, whose record `main` the e2e server's control port
  makes (`POST /person-data`, `e2e/server.mjs`; `seedPersonData` in `e2e/fixtures.ts`), since `POST views/state`
  writes only a binding of the app.

Known limits:
- Undo and Redo buttons show only in the inspector's properties, so in the Logic view they need a part selected or the
  keyboard.
- The final e2e run (2026-11-28) failed every test of `e2e/logic-forms.spec.ts` (desktop): F1 and F2 got 400 from
  `setState` on `$.data.picked` and `$.data.count`; F3 did not find the machine's Server card `flow`; F4 timed out
  choosing the Kind; F5 read the compute's JSON with `run` first where the test expected `inputs`, `run`, `outputs`.
  Commit aa8b97c then changed those steps (the person binding, the kind named Table, a transition From idle, the JSON
  compared without key order, scrolling to the list's end before the last line). The spec has not been run since, so
  whether F1 to F5 pass is not known.
