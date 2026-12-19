# The inspector shows the node's state and what applies to it

Status: built (2026-12-18).

Asked for on 2026-12-18, with the body of a screen selected: "I'm on the body, why are there properties? Do we have a
dynamic set of properties or are they the same?", then "Why would body have a label and title and description?", then
"Do a thorough review and see if there are other components like this", and on the review: "Design the fix". While it
was designed: "Really what we should see here are the state values exposed by the component. A drawer would have an
open/closed switch."

## The problem

The property inspector draws a field for every property a component's `state.json` defines that one field edits
(`shownAs`, `stateui-components/src/shared/inspector/fields.ts`; the editor's sections in
`stateui-app/src/core/document/propertiesSection.ts`). The set depends on the component, never on the node. The review
of all 135 components (1,629 fields) found four kinds of field that do nothing for the node, or are not for a person to
set:

1. **Fields that apply only under another setting**, about 80 named in their descriptions: `scrollButtons` only with
   `overflow: scroll` (nine strips), `currency` only with `format: currency` (five), `reveal` and `strength` only for a
   password, `width` and `height` only with `fill` off, `iconPosition` only with an icon, `selected` only when
   `selectable` is not none, `total` and `window` only for a paged source, `xMin`/`xMax` only for a scatter chart,
   the timeline's fields only in that view, a figure's wrap settings only when it wraps, a panel's `collapsed` and
   `_toggleLabel` only when collapsible.
2. **The shared shape partials**, the same in larger numbers: each of the 12 2D shapes shows 30 to 37 fields and each
   of the 7 3D nodes 17 to 26. `draggable`, `bounds`, `step` and `_label` apply only to an interactive shape, `bounds`
   and `step` only to a draggable one; the pattern's colour and size only with a pattern; `dash`, `cap` and `join` only
   with a stroke; the own colours only with `colors: own`; `effectColor` only with an effect.
3. **The component's own wording**: the names of its built-in controls and its messages are content properties, so
   they open the Text group: a window has 8 texts, 7 of them its buttons' names; a table has 12, a media player 9, a
   file field 9, a chart and a calendar 7.
4. **Values the component or the page writes**: `button.pressed`, the `window` of a table and a list, a chart's
   `hiddenSeries`, a table's `collapsedGroups`, and an embedded app's `marks`, `xray`, `focus`, `drop`, `dropAt` and
   `measure`, which the editor's page script writes.

A panel used as a body shows all of these at once: `_label` (a landmark's name), `_title` and `_description` (a
header), `_toggleLabel` (a collapsible panel's button), `collapsed` and `dashed`.

## Design

### The node's state first: `"state": true`

What a person inspecting a node wants first is the state the component holds: whether a drawer is open, which tab is
active, what a field's value is, which rows are selected. These are the properties the component writes back as it is
used, and the ones its commands change: a modal's `open` (commands `open`, `close`, `toggle`), a disclosure's and a
popover's `open`, a collapsible panel's `collapsed`, tabs' and a nav's `active`, every field's `value`, a table's and
a list's `selected`, a split pane's `split`, a viewport's offset and zoom, a calendar's `date` and `view`. Nothing marks
them today: a component's `commands` and `events` are names, and `exposed` marks only the 67 read-only outputs other
nodes link to by reference (`list.current`, `document.count`).

A property the component holds as its state is marked `"state": true`. The Properties tab opens with a **State**
group holding, in order, the node's state properties as controls (a switch for `open`, a choice of the children for
`active`, the field's own kind for `value`) and its exposed outputs as read-only lines. A state property takes
`appliesWhen` like any other: a panel's `collapsed` is state only while it is collapsible, so a panel used as a body
has no State group at all.

The State group shows and changes the app as it runs on the board, not the document: opening the drawer from it opens
it on the board, as a press on its trigger would, and nothing is saved. A line under a control whose live value differs
from the node's own setting offers "Start like this", which writes the live value into the node as its starting value.
The group reads the live values from the app on the board, which the inspector already holds in the page; no route is
added.

The groups are then: State, Text, Settings, Options, Look, Motion, Wording. State and Text start open.

### Conditions and markers

Five more keys of a property shape (`appliesWhen`, `state`, `part`, `wording`, `written`), read by `PROPERTY_KEYS` (`stateui-app/src/core/shape/table.ts`) and checked by
the component build, and one condition grammar.

### A condition

A condition names another property of the same component (its own, or one a partial adds) and what it must hold:

| Form | Holds when the property's value |
|---|---|
| `{ "property": "p", "equals": v }` | is `v` |
| `{ "property": "p", "notEquals": v }` | is not `v` |
| `{ "property": "p", "oneOf": [v, …] }` | is one of the values |
| `{ "property": "p", "set": true }` | is not empty: not `""`, `[]`, `{}`, `0`, `false` or absent |

A list of conditions holds when every one holds. The value read is the node's own setting, or the shape's default when
the node sets none. A property that is linked (`<-p`) has no value the inspector can read, so a condition on it holds:
the inspector shows the field rather than guess.

### `appliesWhen`

`"appliesWhen": <condition or list>` on a property says the component reads it only while the condition holds. The
inspector (the property-inspector component, which the editor's Properties section draws with) leaves out a field whose
condition does not hold, through one function in stateui-app's core, `propertyApplies(name, shapes, valueOf)`. A node that already holds a
value for such a property keeps its field, drawn with a line saying what it waits for ("Applies when Collapsible is
on"), so no value is hidden from the person who set it. A change to the controlling property draws the inspector again,
as any input does now.

The partials carry their conditions once: `interaction.json` (`draggable` on `interactive`; `bounds`, `step`
on `draggable`). A shape's `_label` stays unconditioned: a connector draws it as text, `paint.json`, `transform.json`, `interaction3d.json`. The components'
own conditions are the ones the review lists; As built records each.

### Optional parts: `"part": true`

A content property that adds a part of the component when it is filled in (a panel's `_title` and `_description`, a
card's `_subtitle`, a slide's `_footer`, a figure's `_caption`, an alert's `_title`) is marked `"part": true`. While it
is empty the inspector draws no field for it: the Text group ends with an "Add" menu listing the empty parts ("Add
title", "Add description"); choosing one draws its field. A part that is filled in is a field as now,
and clearing it returns it to the menu. A body shows no title or description until someone adds one.

A panel's `_label` names a landmark, so it is `appliesWhen: { property: landmark, notEquals: none }`. Today the view
sets `aria-label` on its `<section>` whatever `landmark` is, and a named `section` is a region, so a label quietly
turns any panel into a landmark. The view sets the label only with a landmark.

### The component's own wording: `"wording": true`

A content property that names one of the component's own controls or is one of its messages (`_closeLabel`,
`_moveLabel`, `_sortAscending`, `_play`, `_errors`, `_empty`, `_toggleLabel`) is marked `"wording": true`. The
inspector draws it in a new group, **Wording**, after Motion and closed by default (`INSPECTOR_GROUPS`,
`stateui-app/src/core/document/inspectorGroups.ts`). Text keeps what the node says to its reader.

### Values that are written, not set: `"written": true`

A property the component writes as it runs, or that the page around it writes, and that logic reads or a link carries
(`button.pressed`, `chart.hiddenSeries`, `table.collapsedGroups`, the embedded app's editor fields; the `window`
of a table or list has no default, which `written` needs, so it stays a field), is marked `"written": true`. The inspector draws it as a line that can only be linked, never as a
field. A property that is only the component's own running state, which nothing outside reads, becomes `runtime`
instead, which the inspector already leaves out; deciding which of the listed ones that is happens property by property
while building.

### The agent

`ui_component_get` lists `state`, `appliesWhen`, `part`, `wording` and `written` with each property, and its description says
to set a property only where its condition holds. `ui_validate` warns with `SUI-STATE-UNUSED` when a
node sets a property to other than its default where its condition does not hold (a warning: the document is still
valid). A value equal to the default is not counted, since a node merged with its component holds every property.

## Rules and Constraints

- The conditions are a closed grammar of four forms and a list; no expressions. They are data in `state.json`, never
  code.
- A condition names a property of the same component after its partials are merged; the build refuses a condition on
  an unknown property, on the property itself, with a value its type or `values` refuse, or a cycle.
- `part` only on a content property whose default is empty; `wording` only on a content property; `written` only on a
  property that is not `runtime`, has a default and is not required. The build refuses the rest.
- The inspector hides nothing that holds a value: a set property whose condition fails is drawn with its note.
- Hiding a field never changes the document: the condition decides what is drawn, not what is stored or valid.
- Both inspectors read the conditions through the one core function, which stays DOM-free.
- The inspector computes all of this in the browser from the component library it already holds; no route is added
  (`docs/design/editor-browser-first.md`).
- Translations: the notes and the Add menu's words are in en, de, fr and es (the editor's texts in magnetic, the
  property inspector's locales).
- `state` only on a property a node may set (not `runtime`, not `written`).
- The State group writes the running app, never the document; only "Start like this" writes the node.
- Splitting `panel` into a layout box and a section or card is a separate decision, not part of this.

## As built

- stateui-app: `src/core/shape/condition.ts` (the grammar, `propertyApplies`, `waitsFor`, `LINKED`, `filled`), exported
  from `/core` and `/document`; `src/core/shape/types.ts` and `table.ts` (the five keys, each `appliesWhen` checked
  for a named property, its type and values, and cycles; the markers' combinations checked); `validate.ts` and
  `errors/catalog.ts` (`SUI-STATE-UNUSED`); `document/inspectorGroups.ts` (State first, Wording last). The core
  runtime gate is 267 400 bytes gzipped. Tests: `src/core/shape/condition.test.ts`.
- stateui-components: `src/shared/inspector/fields.ts` (the State group from `live`, "Start like this", the waits
  note, the Add menu, `written` as a line; State and Text open); the property-inspector controller raises `state` for
  a live field and writes the node on "Start like this"; its `live` property, words and locales. Markers in about 95
  components and the `interaction`, `interaction3d`, `paint`, `transform` and `strip` partials. `panel.view.html`
  sets `aria-label` only with a landmark. Tests: `src/shared/inspector/fields.test.ts`, `test/graphics.test.ts`.
- statenet: `componentView.ts` keeps the keys; `host.ts` `liveNode` reads, sets and follows a node's values in the
  running app; `inspect.ts` follows the selected node's state into `liveState` and sets it on `state`;
  `EditorApp.ts` has `liveState`; `ui_component_get`'s description names the keys.
- magnetic: the editor's props node takes `<-live` from `liveState`.
- `requiredWhen` keeps its own two forms; it does not read this grammar.

## Decisions

- The State group changes the app running on the board, not the document; "Start like this" writes a starting value
  (owner, 2026-12-18: "Running app").
- Fix with conditions in the component definitions rather than splitting components (owner, 2026-12-18: "Design the
  fix", on the proposal to say when a property applies first and decide on splitting panel later).
