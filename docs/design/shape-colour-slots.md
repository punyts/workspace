# Shape colour slots, and the theme's ranked and categorical colours

Status: built (2026-12-12).

Asked for on 2026-12-12: "Are these shapes setup to be styled in different themes? Duotone or even more?" Then "Design
the shape colour slots". Then, on the theme's colours: "What number of colors does our theme system allow, primary and
secondary only, or do we have tertiary and beyond?", "Should we go beyond tertiary?", and "Yes, update the design to that
model": ranked colours stop at tertiary, and many-colour needs use categorical colours with fills. Then "Do we need
to update our components to handle dualtone and what else", and "Add 1–3 to the design": colour by category, charts on
the categorical leaves, and the tools and pages. Later: "When I say dual tone or tritone it's for each shape, not the
collection. A lot of shapes won't be able to be two or three tone, but more complex shapes (with multiple parts /
layers)": the schemes colour a shape's parts, not kinds of shape.

## Where it stands
Every shape of the universal org (`shapes-org.md`) paints with theme roles only: an outline is `{color.surface.raised}`
filled and `{color.border.strong}` stroked, text is `{color.text.base}`, and a few shapes use a tone. A theme recolours
all 387 at once, but only as one colour pair: nothing in a theme says "decisions" or "data stores".

A theme itself has one brand colour. `color.*` holds `accent`, `neutral` and the four status colours `danger`,
`warning`, `success` and `info` (each `base`, `soft`, `on`), the surfaces, text and borders, and the chart colours
`color.data` (8 categorical, 7 sequential, 7 diverging), which are single colours checked only against the page. A
second hue for a scheme would have to borrow a status colour, which carries meaning, or a chart colour, which has no
fill or text colour to go with it.

## Design

### The theme's colours
Three families of colour roles, each colour with the same three leaves: `base` (the colour), `soft` (a fill tinted with
it) and `on` (text on `base`).

| Family | Roles | Used for |
|---|---|---|
| Ranked | `accent`, `secondary`, `tertiary` | brand colours, in order of weight; components may use them |
| Meaning | `neutral`, `danger`, `warning`, `success`, `info` | unchanged; status only |
| Categorical | `color.data.categorical.<n>`, n 1 to 8 | many colours of equal weight: chart series, diagram slots, tags, calendar categories, avatars |

- `color.secondary` and `color.tertiary` are new in the default tree (`tokens.default.json`) and in the mode overlays
  (`mode.light`, `mode.dark`, `mode.contrast`). The default palette takes them from its own hues: secondary violet,
  tertiary teal.
- Each categorical colour becomes `{ base, soft, on }`. Charts read `base` (`stateui-2d` `chart/scene.ts`,
  `chart/drawingTree.ts`, and the `timeline` and `toast-region` components that name them); sequential and diverging
  stay single colours.
- The shared `tone` list (`ARTICULATION_LISTS.tone`, stateui-app `core/articulation/lists.ts`) gains `secondary` and
  `tertiary`, so every component with `tone` (button, badge, chip, alert and the rest) can draw in them through the
  shared sheet's `--tone`, `--tone-soft` and `--tone-on`, with no component CSS changed.
- No role beyond tertiary: a fourth ranked colour has little use in an interface and gives an agent one more way to
  style the same thing. Needs for more colours use the categorical eight.
- Contrast, in every mode: `on` on `base` and `text.base` on `soft` at 4.5:1, `base` on `surface.base` at 3:1. The
  categorical colours keep their colour-blind distance test (`dataColors.test.ts`) on `base`.

The theme org's palettes (`stateui-mcp/scripts/themes/themeParts.mjs`, 23 palettes) set the new roles: from the source
theme where its source entry names them, otherwise the source's data colours farthest in hue from its accent, leaving
out near greys, adjusted to pass contrast. No source names them yet, so every palette takes them from its data colours. Each categorical `soft` is the colour mixed
toward the palette's raised surface at build time, and `on` is black or white, whichever passes; the build fails a
palette that cannot pass in some mode. These are palette facets, so they are released at their next version with the
themes made of them.

### Components: colour by category
Ranked colours reach components through `tone`. Categorical colours reach them through a new shared articulation
property, `category`, values 1 to 8, in `ARTICULATION_LISTS` beside `tone`, declared by every shape that declares
`tone`. It sets the same three local properties as a tone, `--tone`, `--tone-soft` and `--tone-on`, from
`color.data.categorical.<n>`, so button, badge, chip, alert, progress, stat and the other toned components draw in a
category with no CSS of their own changed. The shared sheet (stateui-app `dom/articulation/sharedSheet.ts`) puts the
category rules after the tone rules, so a node with both draws in its category, and holds the same table for
`[data-category="<n>"]` inside a shadow root, so a component's own items take it too.

Record views colour their items by a record's value: `calendar`, `timeline`, `record-grid`, `record-list`,
`chip-list` and `avatar-group` gain `categoryField` (the field of a record that picks its colour) and `categories`. A
component cannot read a model, so the field's closed list comes from the app: `categories` is either a keyed map from
a value to 1 to 8, or the list of the field's values, each taking the category of its position. A value's category is,
in order:
- its entry in the `categories` map, or its position in the `categories` list, so colours do not move as records come
  and go;
- otherwise the next category no value has taken, in order of first appearance in the records.

`chip-list` and `avatar-group` items refuse unknown fields, so they colour by a field their items already have (a
chip's `text` or `icon`, a person's `name`).

Values past the eighth, and records with no value, draw neutral. One shared function, `categoryOf` in
stateui-components `src/shared/category/`, computes it; each view writes the result into its runtime items as
`data-category`. `avatar` takes `category` like any toned component, so an `avatar-group` colours its people by a
field the same way.

Charts and slides read a categorical colour's `base` where they read the colour today: stateui-2d `chart/scene.ts`
and `chart/drawingTree.ts`, and the `chart`, `deck-look`, `slide-deck` and `slide-view` components. A filled area keeps
`base` at its low opacity, since an opaque `soft` would hide the areas behind it, and a legend swatch keeps `base`.

### Tools and pages
- The contrast report (stateui-app `contrast.ts`, and statenet's for `ui_validate`) checks the new pairs: each ranked and categorical `on` on its `base`,
  `text.base` on each `soft`, and each `base` on `surface.base`, in every mode.
- `tokens.descriptions.json` describes the new roles, the categorical leaves and the `diagram` slots, so
  `ui_tokens_list` explains them; it gives each `diagram` token its facet kind.
- The Theme page (magnetic `scripts/system/editor/theme.mjs`) shows the accent, secondary and tertiary and the eight
  categories as badges, a drawing with a box in each slot, and a picker for the `diagram` facet among the other kinds.
  statenet's `edge/theme/ThemePage.ts` lists every kind of `FACET_KINDS` but material, so it fills that picker with no
  change of its own.
- The guide gets a `colours` topic (statenet `infrastructure/mcp/guide.ts`): when to use accent, secondary and tertiary,
  that meaning colours are for status only, `category` and `categoryField` for colours of equal weight, and the
  `diagram` facet for shapes. The server instructions carry only its pointer line, so their size cap
  (`toolSet.test.ts`) holds, and `ARTICULATION_DESCRIPTIONS` describes `category` and the two new tones.

### The slots
A **slot** is a theme role for a kind of shape. Each shape names one slot and paints its main outline and label from
it. A new top-level token group `diagram` holds one entry per slot with seven leaves (`diagram.decision.fill`): `fill`,
`stroke` and `text` for the shape's body and label, `fill2` and `stroke2` for its second tone, `fill3` and `stroke3`
for its third (token names are lower-case letters and digits). The slots are a closed list:

| Slot | What it holds | Examples |
|---|---|---|
| `step` | a unit of work or behaviour | flowchart process, BPMN task, UML activity and state, statechart state, data flow process, lean process |
| `decision` | a branch or join | flowchart decision and merge, BPMN gateways, UML choice and fork/join |
| `event` | where a flow starts, ends or waits | flowchart terminator, BPMN start, intermediate and end events, UML and statechart initial and final, signals, off-page links |
| `data` | what is stored or carried | document, database, data store, data object, ER entity, table and attribute, C4 database and queue, cache, bucket, inventory |
| `actor` | a person or a party outside the system | UML actor, C4 person, external entity, network user, org positions, genogram people, supplier, operator |
| `system` | a thing that does work: software or equipment | C4 system, container and component, UML class, interface and node, network devices, electrical parts, P&ID equipment, logic gates |
| `group` | a frame that holds other shapes | BPMN pool, lane and group, UML package and system boundary, C4 boundary, zone and cloud, composite state, room, swimlane, quadrant |
| `note` | a remark on the drawing | annotations, UML note, sticky note, callout, card, north arrow, scale bar |
| `fixture` | an object placed on a plan | furniture, doors and windows, seats, tables, stage |
| `line` | a line that is a shape | wire, pipe, signal line, busbar, timeline bar (`stroke` and `text` only matter) |

The default tree's values give the mono look, with each tone the body's: every `fill` is `{color.surface.raised}` (`group` is
`{color.surface.sunken}`), every `stroke` `{color.border.strong}` (`line` is `{color.text.base}`), every `text`
`{color.text.base}`. A reference is a live `var()` (`toCssValue`), so a theme that never names `diagram` gets its own
surface, border and text colours through the slots, and the mode overlays apply with no `diagram` entries of their own.

### The diagram facet
A new facet kind `diagram`, owning the group `diagram` (`FACET_KINDS`, `FACET_GROUPS`, and the facet test that every
group has one owner). A `diagram` facet is a colour scheme for shapes: its values may only reference `color.*` roles,
never `palette.*` or a literal colour (a new `SUI-THEME-FACET` case), so one scheme works over every palette and mode. A
theme names one beside its palette (`facets.diagram`); the Theme page gets its picker with the other kinds.

The theme org's schemes, hand-made beside the other facets (`stateui-mcp/scripts/themes/facets.mjs`), named
`universal.diagram.<name>`. A coloured slot takes a role's `soft` as its fill, its `base` as its stroke and
`text.base` as its text:

| Scheme | Slots |
|---|---|
| `mono` | the default tree's values, one tone |
| `outline` | every fill `{color.surface.base}`; strokes and text ink; one tone |
| `duotone` | every slot: the body in the accent, the second and third tones in the secondary |
| `tritone` | every slot: the body in the accent, the second tone in the secondary, the third in the tertiary |
| `spectrum` | categorical 1 to 8 for `step`, `decision`, `event`, `data`, `actor`, `system`, `note`, `fixture`; neutral `group` and `line`; one tone |

In duotone and tritone a `group` keeps the plain sunken body, so a frame does not shout over what it holds, and its
parts (a pool's header, a package's tab) take the accent and the secondary. Duotone and tritone are per shape (owner,
2026-12-12): one shape shows two or three colours where it has parts to show them on, and a simple shape is one colour.

The schemes use only role colours, so they need no colour arithmetic in token values. The build checks each scheme over
every org palette and mode: a slot's `text` on its `fill` at 4.5:1, which the roles' own contrast rule already gives.

### The shapes
`kit.mjs` gains `paint.slot(slot)` (fill, stroke and stroke width from `{diagram.<slot>.*}`). Each shape's slot comes
from `slots.mjs`: a notation's default slot and the shapes that take another (a definition may also name `slot`); the
build refuses a slot outside the list. The builder repaints each outline from its slot: a surface fill becomes the
slot's `fill`, an ink, border or muted line and a solid ink fill its `stroke`, text and the label its `text`, and a
tone's `soft` and `on` the `fill`, its `base` the `stroke`.

### Tone layers
Each part of a shape is in a tone layer: 1 the body, 2 its other parts, 3 its details. A layer 2 or 3 part paints from
the slot's `fill2`/`stroke2` or `fill3`/`stroke3`; its text stays the slot's `text`. `kit.mjs` `layerOf` gives the
default: the outline and the parts that are the body whatever their key (leads, pins, ports, lines, a fold, a back face,
a rim) are 1, every other part 2. `scripts/shapes/layers.mjs` (`SHAPE_LAYERS`, by notation and shape) sets the parts
where that default is not what the shape is made of: UML compartments and ER rows are body, a gear pair's pitch circle,
a bearing's axis, an op-amp's signs, a valve's actuator and a truck's wheels are details. A definition may give its own
`layers`, and the build refuses a layer outside 1 to 3 or a part the shape does not have. Shapes drawn as one path
whose pieces are parts are split into parts: the cube's three faces, the banner's ends, the thought bubble's dots. 168
of the 489 shapes have one part and stay one tone in every scheme.

Tones stay where a notation's own standard gives colour a meaning: BPMN error and escalation events, the ISO 7010
safety signs, genogram affected and carrier marks, a taken or accessible seat, SWOT quadrants, the coloured sticky notes,
the emotion marks, a status light. `slots.mjs` lists those shapes as `meaning` (every safety sign), and their tones stay
as drawn in every scheme. Tones used only to
decorate (the C4 person's head, the C4 database and mobile app, the org avatars) move to the shape's slot, so mono is
plainly mono and those shapes take colour from the other schemes.

The rebuilt shapes are released at their next minor version. Workspaces hold links with `^<version>` ranges
(`library-seeds.md`), so they draw the new shapes with no copy to replace; a shape someone took as a copy keeps its old
paints.

### The showcase
Each showcase app lists five themes, `shape-showcase-<scheme>`: the default palette with each scheme's `diagram`
tokens. Each screen's header has a picker that sets `$.theme.active.theme`, so every notation can be seen in mono,
outline, duotone, tritone and spectrum. The themes are installed with the showcase apps as starters
(statenet `shapeStarters`).

The new tones and categories add their rules to the shared sheet, which every compiled component's sheet carries, so
the runtime's core package grew past its gate: the gate (`CORE_GZIP_LIMIT`, stateui-app `runtime-bundle/build.ts`)
rose to 262,000 bytes gzipped.

## Rules and Constraints
- Ranked colours stop at `tertiary`. A need for more colours of equal weight uses the categorical colours.
- Every ranked, meaning and categorical colour has `base`, `soft` and `on`, and passes `on` on `base` and `text.base`
  on `soft` at 4.5:1 and `base` on `surface.base` at 3:1 in every mode, in the default tree and in every org palette.
- Meaning colours are for status only; no scheme, slot or category uses them.
- `tone` and `category` are the only ways a component picks a colour family; the mapping from either to colours lives
  only in the shared sheet.
- A value keeps its category while the field's closed list does; first-appearance order is used only for a field
  without one.
- The slots are a closed list in one place (`DIAGRAM_SLOTS`, stateui-app `core/theme`), read by the token tree, the
  facet check, the shape build and the token descriptions; a slot's leaves are always `fill`, `stroke`, `text`,
  `fill2`, `stroke2`, `fill3` and `stroke3` (`DIAGRAM_LEAVES`).
- Duotone and tritone colour a shape's parts, never kinds of shape against each other; colour by kind is `spectrum`.
- A part's tone layer is the kit's default or `layers.mjs`, never a colour in the shape's paints.
- A `diagram` facet references `color.*` roles only and carries no overlays.
- The default tree's `diagram` values give the mono look: a theme with no `diagram` facet draws shapes as before.
- A shape paints its outline and label from its slot, never from a role or tone directly, except a shape listed as
  `meaning`.

## Not in scope
- A per-instance slot (drawing one decision in the `note` colours); the exposed `fill` and `stroke` still override one
  shape, and may reference a slot (`{diagram.note.fill}`).
- Connectors' colours: they are the drawing's, not shapes'.
- Gradients for shapes.

## As built
- stateui-app: `tokens.default.json` (secondary, tertiary, categorical `{ base, soft, on }`, the `diagram` group), the
  mode overlays and `tokens.descriptions.json`; `src/core/theme/diagram.ts` (`DIAGRAM_SLOTS`, `isColorRoleReference`),
  `defaults.ts`, `facets.ts` (the `diagram` kind and `roleOnly`), `contrast.ts` (the new pairs);
  `src/core/articulation/lists.ts` (the tones and `category`), `src/dom/articulation/sharedSheet.ts` (the category
  rules), `src/core/shape/table.ts` (a toned shape takes `category`), `diagram.ts` `DIAGRAM_LEAVES` (the tone leaves); `runtime-bundle/build.ts` (the gate). Tests:
  `theme/diagram.test.ts`, `theme/dataColors.test.ts`, `theme/facets.test.ts`, `sharedSheet.test.ts`,
  `articulation.test.ts`, `shape/shared.test.ts`, `build/theme.test.ts`, the build golden fixtures.
- stateui-components: `src/shared/category/categoryOf.ts` and `watchCategories.ts`, `src/shared/records/slotPool.ts`,
  `src/shared/dates/events.ts`; `calendar`, `timeline`, `chip-list`, `record-list`, `record-grid`, `avatar`,
  `avatar-group`; the chart and slide CSS on `-base`. Tests: `categoryOf.test.ts` and each component's browser test.
- stateui-2d: `chart/drawingTree.ts` (series on `.base`); the shapes seed at 1.1.0 and the showcase themes.
- stateui-mcp: `scripts/shapes/slots.mjs`, `layers.mjs`, `kit.mjs` (`layerOf`), `geometry.mjs` (the split shapes), `showcase.mjs`, `scripts/buildShapeSeed.mjs`;
  `scripts/themes/themeParts.mjs` (ranked colours and categorical fills per palette) and `facets.mjs` (the five
  schemes). Tests: `test/shapes.test.ts`, `test/showcase.test.ts`, `test/libraryTake.test.ts`,
  `src/infrastructure/mcp/instructions.test.ts`.
- statenet: `src/stateui/config/seeds.ts` (the showcase themes as starters), `src/stateui/infrastructure/mcp/guide.ts`
  (the `colours` topic, with the tones), `src/edge/http/text.ts`; the theme org seed (`seed/5`) and the Lumen theme's categorical
  colour. Test: `src/stateui/config/seeds.test.ts`.
- magnetic: `scripts/system/editor/theme.mjs` (the Theme page, its slot sample with each slot's three tones) and `texts.mjs`, `scripts/system/magneticTheme.json`.
