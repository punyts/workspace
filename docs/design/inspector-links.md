# What a link may read

Status: built (2026-12-19).

Asked for on 2026-12-19, about the link button on every row of the Properties tab: "Every property already should be
linked to state. Every component comes with default state which is then added the the app's state at the path in the
hierarchy." Then: "Do we want to allow people to redirect state like that?" Then: "Design and build the fix".

## Design

Every property is already state: a node's settings sit at its path in the app's state, and its component's defaults
fill what it does not set. A link (`<-key`) makes a property read another path instead. The editor offered that on
every property, and the validator took any stored property of another node as a target, so one node could read
another's `disabled`, `variant` or padding. That turns settings into hidden wiring: changing one node silently changes
another, and nothing in either node says so.

### The rule: `SUI-LINK-SETTING`

A link may read:

- `$.data…`, the app's data, and `$row` inside a row template;
- the app's own paths (sync, requests, theme, locale, peers), as before;
- what another component writes as it is used: an exposed runtime property (a list's `current`, a deck's `counter`) or
  a stored property its shape marks written (`writtenOn: [...]`, a field's `value` on `change`, or `written: true`).

A link to any other stored property of another node is a setting, and the validator refuses it with
`SUI-LINK-SETTING` ("set another node's settings with logic"). Logic and events change settings: a rule or an event's
`set` names the node and the value, where the change can be read.

`extractLinks.ts` marks a node reference that resolves to a stored property the component does not write
(`Reached.setting`), and records the error instead of the link. Peers (`$peers#node.path`) and row paths are unchanged.

### The editor: Show data, in the Data tab

The Properties tab no longer has a link button on each row (nor beside a text's field). The Data tab starts with Show
data, drawn when the selected part has a linked property or one that may show data:

- each linked property as a line ("Text: Books › title"), with Change and, when there is a value to write back,
  Unlink;
- "Show data in…", a choice of the properties that may read data and do not yet.

Choosing a property (kept in the section's typed texts, `propertiesTyped.showDataIn`, and named by the intent
`{ link: true, typed }`, since a `set` command's value is literal), or Change, opens the Link chooser in place of that property's field in the Properties tab, which
the inspector switches to; the chooser and its writes are the properties section's, as before. Its "Parts of this
screen" group offers only what each part writes (`ScopePart.properties[].written`, from `nameableProperties`), so the
chooser never offers what the validator refuses. The places an event may set still include every part's settings
(`linkGroups(..., settings = true)` from `pressActions.ts`): an event's `set` is how one node changes another.

The editor's own composition follows the rule: the Properties and Events tabs' inspectors both read the properties
section's view from `$.data.inspect.propertiesView`, and the name section's values from `$.data.inspect.nameValues`,
where they read `#props.*` and `#nameNamed.values` before. The showcase's slide deck and its presenter views read the
deck's aspect, accent and narration from `$.data.decks.talk`.

## As built

- stateui-app: `src/core/errors/catalog.ts` (`SUI-LINK-SETTING`); `src/core/links/extractLinks.ts` (`Reached`,
  `setting`); `src/core/document/editInfo.ts` (`written` on scope part properties); `src/core/document/linkChoices.ts`
  (parts offer only what is written, unless `settings`); `src/core/document/pressActions.ts` (sets offer settings);
  `src/core/document/propertiesSection.ts` (`links`, `linkOptions`,
  `linkChosen`, `linksHidden`; no link button beside a text). Tests: `links/references.test.ts` "should refuse a link
  to a stored property of another node that the component does not write, a setting";
  `validate/validate.test.ts` "should report SUI-LINK-SETTING for a node reference to another node's setting…";
  `document/propertiesSection.test.ts` "should give the Data tab's Show data…"; `document/editInfo.test.ts`.
- stateui-components: `src/functions/propertyInspector.ts` (the section's new outputs).
- statenet: `src/edge/http/linkSweep.test.ts` checks every offer against the validator; `linkChoices.test.ts`
  "should offer a property SUI-LINK-OWN watches the parts of the screen only, and nothing that is another part's
  setting"; `pressActions.test.ts` still offers settings to set.
- stateui-mcp: `showcase/examples/content.json` and `datasets.json` (the `decks` dataset);
  `src/infrastructure/StateUiAppValidator.test.ts`.
- magnetic: `scripts/system/editor/editor.mjs` (`showData`, `propertiesView`, `nameValues`, no `linkable`) and
  `texts.mjs` (`props.showDataIn`, `inspector.showData`).
