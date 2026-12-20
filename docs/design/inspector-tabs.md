# The inspector's tabs: Properties, Style, Events and Data

Status: built (2026-12-19).

Asked for on 2026-12-19: "Ok, so each of our base components has a set of state values in a state file. Those are the
levers that we should show in inspector. Those state values also expose event values, so those should go in the event.
Components also have a way to override the theme style, so put that in a style tab". Asked which event values: "Values
each event writes". Asked about the old State tab (the `$.data` tree): "Rename it Data". Asked later what the tab is for, and offered
to narrow it to the selected part: "Yes, narrow it".

## Design

The inspector has four tabs, each drawn by StateUI from what the browser already holds:

| Tab | What it shows | Drawn by |
|---|---|---|
| Properties | the node's settings: Text, Settings, Options, Look, Motion, Wording | a property inspector, `show: properties` |
| Style | the component's tokens, each left to the theme or set for this node | a property inspector, `show: style` |
| Events | the values the node's events write, then what each event does | a property inspector, `show: events`, then the events section |
| Data | the selected part's links to `$.data`: Show data, then each linked property with its path, the path's value and what reads and writes it | the editor's `partData` list, written by `inspect.ts` |

### The values events write: `writtenOn`

A property the component writes as it is used names the events it is written on, in its `state.json`:
`"writtenOn": ["change"]` on a field's `value`, `["open", "close"]` on a modal's `open`, `["select"]` on a list's
`selected`, `["sort"]` on a table's `sortBy`. It replaces the earlier `"state": true` marker. The build refuses an event
the component does not have, an empty list, and `writtenOn` together with `runtime`, `written` or a nested property.

The Events tab draws these values first, each as the control its shape asks for, with "Written on change" under it.
They show and change the app running on the board, and "Start like this" writes the live value into the node, as
`inspector-applies-when.md` describes. The Properties tab no longer draws them. A property written by the component
with no event (`record-list.selected`) stays `written: true`: a line to link, never a field.

### The Style tab

A node's `theme` overrides its component's tokens for that node alone (`{ "button": { "radius": "{radius.lg}" } }`,
checked by `nodeOverrides.ts`). The Style tab draws one choice per token the component declares (`tokens` in its
`state.json`, which the component view already gives the browser as `{ path, type, default }`): "Theme ({radius.md})"
leaves it to the theme, and the other choices are the theme's tokens one step from the default reference
(`{radius.md}` offers every `radius.*`, `{text.label.size}` every `text.*.size`). Choosing one writes the node's theme
through one edit; choosing the theme's value takes the token out and prunes empty steps. A component with no tokens
says so.

## Rules and Constraints

- One component draws the three inspector tabs: the property inspector, by its `show` input. The editor adds no
  hand-written fields (owner rule, 2026-12-17: everything is StateUI driven by the MCP).
- `writtenOn` names only events of the component; the build checks it.
- The Style tab offers token references only, never raw values, and writes only the node's `theme`.
- Everything is computed in the browser from the component library and the document it holds; no route is added.
- Texts are in en, de, fr and es.

## As built

- The Data tab: `dataTab` in magnetic's `editor.mjs` (the `inspector-link` model, the `partData` list),
  `showPartData` in statenet's `inspect.ts` (from the bindings and logic, refreshed on a change of state).
- stateui-app: `src/core/shape/table.ts` and `types.ts` (`writtenOn`, its checks), `document/inspectorGroups.ts`
  (`values` for written-on properties, `style`), `document/styleSection.ts` (`styleLines`, `withStyle`),
  `document/reads.ts` (the component's `tokens` in the editor library). Tests: `src/core/document/styleSection.test.ts`,
  `src/core/document/reads.test.ts`.
- stateui-components: `writtenOn` on 67 properties in 58 components; `src/shared/inspector/fields.ts` (`show`, the
  events filter, the Written on line, `styleView`, `tokenLabel`); the property-inspector's `show`, `tokens`,
  `overrides` inputs and `style` event, words and locales. Tests: `src/shared/inspector/fields.test.ts`.
- statenet: `componentView.ts` keeps `writtenOn`; `inspect.ts` feeds `styleTokens` and `styleTheme`, saves the node
  theme on `style`, follows the written-on values; `EditorApp.ts` and `pages/ownMaps.ts`; `ui_component_get`'s
  description names `writtenOn`.
- magnetic: the editor's tabs `properties`, `style`, `events`, `data` (`editor.mjs`, `texts.mjs`).
- e2e: `editor.spec.ts` checks the four tabs.

## Decisions

- The Events tab holds the values each event writes (owner, 2026-12-19: "Values each event writes").
- The State tab is renamed Data (owner, 2026-12-19: "Rename it Data").
- The Data tab shows only the selected part's data; the tree of the whole state, the path detail and the Changes feed
  are gone (owner, 2026-12-19: "Yes, narrow it").
