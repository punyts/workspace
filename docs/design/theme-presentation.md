# Theme presentation: property defaults a theme chooses

Status: proposed (2026-12-24).

Asked for on 2026-12-24: "When agents create apps, they are very cookie cutter. Even with our different themes, there
isn't much variation. There are settings outside of themes that are theme like, for instance label position on a field
can be left, top, inner, etc. Those are field settings, not styling or CSS, so they aren't part of the theme system,
reducing the variations an agent can make." And: "how could we wire these into the theme system (theme is just state
like any other)".

## The problem
A theme sets tokens only (docs/design/theme-facets.md): colours, type, spacing, shape, elevation and motion, all CSS
custom properties. Every choice of how a component is drawn is a node property that the agent writes, or that keeps its
shape default when the agent does not. Agents leave them at the default, and the library writes them too: its seed
(`statenet/seed/4`) sets `variant` 711 times, nearly all in its composed components, `iconPosition` 41 times and
`titlePosition` 12 times. So every app has `titlePosition: top`, `variant: solid`, `corners: rounded` and
`appearance: fill`, whatever its theme.

Theme-like properties today (from every `*.state.json`):
- The seven shared articulation properties (`stateui-app/src/core/articulation/lists.ts`): `size` (49 components),
  `density` (40), `corners` (32), `tone` (30), `variant` (25), `elevation` (10), `textRole` (1). Only `density` and
  `corners: rounded` reach the theme, through `density.factor` and the radius tokens; the value itself is per node.
- About 25 of the components' own property names over about 65 properties, among them: `titlePosition` (19 fields and
  form), `labelSide` (check, switch), `appearance` (nav, tabs, check, radio), `iconPosition` (button, chip,
  toggle-button, tabs, menu-item), `rowHeight` (list, record-list, table, tree), `padding`, `gap`, `indent` and
  `spacing` (card, panel, repeat, tree, tree-diagram), `textAlign`, `justify` (nav, tabs), `edge` (badge, chip), `look`
  (spinner), `markers` (stepper), `shape` (progress), `width` (button), `position` (toast-region), `legend` (chart),
  `edgeStyle` and `route` (tree-diagram, connector), the slides' `transition`, `accent`, `background` and `dim`, the
  document's `margins`, `font` and `fontSize`, and the booleans `striped` (table), `divided` (list) and `numbered`
  (heading).

Behaviour and content properties are not theme-like and stay per node: `orientation`, `overflow`, `stackBelow`,
`format`, `fit`, `side`, `anchor`, `selectable`, `inputType`, `sortDir` and the like.

## Design
### A presentation facet
A seventh facet kind, `presentation`, joins `FACET_KINDS`. It holds no tokens. It holds property defaults:

```json
{ "facet": "presentation",
  "shared": { "corners": "pill", "variant": "soft", "titlePosition": "inner" },
  "components": { "checkField": { "appearance": "card" }, "tabs": { "appearance": "line" },
                  "table": { "striped": true, "rowHeight": "sm" } },
  "narrow": { "shared": { "titlePosition": "top" } } }
```

`shared` sets a shared articulation property for every component that declares it; `components` sets a property of
one component, by its camelCased name; `narrow` holds the defaults that replace them below the narrow width (see
"Phones"). A theme names a presentation facet like any other (`facets.presentation`) and may carry `shared`,
`components` and `narrow` of its own, which win over the facet's, as its own tokens win over its facets' tokens.
`resolveTheme` merges them in the same order, and assembly puts the result in each entry of `appThemes` beside its
tokens, so the active theme's presentation is in the app's state like its tokens.

Presentation has no mode or motion overlays: light, dark and contrast change colours, not how a component is laid
out. Forced colours keep their own handling in the shared sheet.

`FACET_GROUPS` gives `presentation` no token groups; the test that every group of the default tree belongs to exactly
one facet kind still holds, and a second test checks that the token-less kind is the only one without groups.

### Which properties and values a theme may set
A shape marks a property a theme may default with `"themed": true` (not `look`: mesh has a property of that name). Only an enum or boolean property that is not
`runtime` may be marked. Every shared articulation property is a look property except `tone`, `category` and `textRole`, which say
what a node means rather than how the app draws it. A look property may also list `nodeOnly` values, which a theme may
never choose: `titlePosition: hidden` (every label gone is an accessibility failure), `iconPosition: only`, `width:
fill`. A presentation that names an unmarked property, an unknown component, a value outside the property's `values`
or a `nodeOnly` value is `SUI-THEME-PRESENTATION`, with the path and the name, never the value.

A facet names components of the catalog it was written against. When the catalog renames or drops a component, a look
property or a value, the theme's part check fails on the next write, `themes:check` fails for the theme org, and
`ui_validate` reports an owner's facet with the nearest names, as `SUI-THEME-TOKEN` does for a token path.

### How a value is chosen
A look property's value is, from the nearest: the node's own value written by the app; the nearest ancestor that
sets a default for it (a form's `titlePosition` for a field at `auto`, or a node's `presentation`, below); the active
theme's narrow default when the app is narrow; its component default; its shared default; the shape default. A form's
own `titlePosition` is chosen the same way, so a form with none follows the theme and its fields at `auto` follow it.

A node may carry `presentation` beside `theme`, in the same form as a facet's `shared` and `components`, as defaults
for its subtree: a dense settings panel sets `{ "shared": { "density": "compact", "titlePosition": "left" } }` once.
`presentation` joins the node's reserved keys.

The value is chosen where it is shown, not written into state. Today `resolveNode` merges each shape's defaults into
the node's state (`defaultsOf`); it stops merging the defaults of look properties, so a look property a node does not
set stays absent from its state. `<sui-node>` reflects the chosen value as the host attribute, and recomputes it when
`$.theme.active`, the app's width class or an ancestor's default changes. A controller that reads a look property uses
one helper that makes the same choice, never the store path directly (the form's `titlePosition` read is the first).
A theme switch is per viewer and writes nothing into the app's nodes or a persona's instance, as it does for tokens now.

### What a library part writes
A look value inside a library part (a composed component's tree, a pattern's tree, a bundle's preview) is the part
author's suggestion, not the app's choice. When a pattern or composed component is expanded into an app, its look
values become defaults of the expanded subtree, below the theme, not node values. A look value the app writes on the
node after expansion is the app's. A part may mark a value it means as fixed by listing its path in `fixed`, beside
`exposes` (in a composed file, an owner component and a pattern), which keeps it a node value. A button's `variant` says
how much its action matters (solid for a dialog's main action, ghost for its cancel), so the library's `library:build`
lists every `variant` of a `button`, `toggleButton` and `buttonGroup` in its parts' `fixed` (owner, 2026-12-24); the
library's other look values become suggestions with no edit to its sources.

### Phones
`field.css` draws `titlePosition: left` as two columns at every width, so a theme that sets `left` breaks a phone form.
A presentation's `narrow` defaults apply while the app is narrow; the narrow width is the existing `sm` of
`stackBelow`. The theme org's presentations that set `left` all set `narrow` to `top`.

### Archetypes
The facet covers every archetype. Its `components` reach the deck, document, diagram and game components by their
look properties (the slides' `transition` and `background`, the document's `margins` and `font`, the connector's
`route` and arrowheads); a presentation names only the components it cares about.

### Tools, pages and the theme org
- `ui_theme_write` with `facet: "presentation"` writes one; `set-facet` names it on a theme. `ui_theme_create` takes it
  in `facets`. `ui_tokens_list` also lists the look properties, each with its values, its `nodeOnly` values and its
  components; no new tool, so stateui-mcp's pinned tool list does not change.
- The property inspector shows a look property's chosen value and where it came from (the theme, an ancestor, the
  part's suggestion), and clearing the node's value returns it to that. The Theme page gets a presentation picker
  beside the other six.
- `ui_screenshot` and `ui_tree` show chosen values, so an agent sees what the theme made of its screen.
- `themes:build` gives each platform theme its own presentation (`universal.presentation.<platform>`): Material soft
  fields with inner titles, tab icons on top and a toast at the bottom centre; Cupertino titles beside ghost fields,
  divided lists and a toast at the top; Fluent outline fields with titles on top and divided lists. Nine hand-made
  facets give the mix, each described by the kind of app it suits: `editorial`, `denseData`, `playful`,
  `nativeForm`, `compactForm`, `minimal`, `classic`, `roomy` and `stage`, in the Presentations pack
  (`stateui-mcp/scripts/themes/presentations.mjs`). A facet that puts titles beside fields puts them on top while the
  app is narrow. None sets the shared `variant`: a button's variant says how much its action matters. Line tabs and
  `labelSide` wait for the renames below.
- The agent's guide chooses a presentation facet in the theme step by the app's subject, as it chooses a palette's
  mood, and leaves look properties off nodes unless a node must differ from the rest of the app: step 2 points to the
  topic `presentation` (statenet `guide.ts`), which names the facets, the kind of app each suits and how to name one
  on a theme; Magnetic's short path (magnetic-agent `instructions.ts`) adds it to its first step.

### Not done this way
- Writing the defaults into the nodes at assembly or at a theme switch: a switch is per viewer and would write one
  viewer's theme into shared state, and the document could no longer tell an agent's choice from the theme's.
- CSS style queries on custom properties: they reach only properties that CSS alone draws, not those a controller reads
  (`titlePosition` is one), and browser support is uneven.

This widens the variety within a screen. It does not change which patterns and shells agents choose, which is the
other half of apps looking alike.

## Settings by component
From a review of all 136 components (44 atoms, 48 molecules, 44 composites): their properties, and the choices their
`.view.css` and `.view.html` hardcode. Graphics primitives (camera, circle, draw-image, draw-text, ellipse, label3d,
light, line, mesh, model, path, polygon, polyline, rect, the draw and 3D groups and repeats) have no themed choices.
None either: app, app-frame, deck-clock, deck-notes, drawing, embedded-app, lightbox, map, node-preview, page,
property-inspector, record-grid, record-list and table-row (record-list's rows take their look from list, table and
tree).

### Fixes before the facet
A theme default that a component ignores does nothing, so these come first:
- **Hand-drawn parts ignore `corners`.** They read `--ui-control-radius`, `--ui-radius-*` or their own radius token,
  not `--corner-radius`: number-field's step buttons, color-field's picker, multi-select's box, file-field's drop area,
  pin cells, date-range's range ends, check and radio cards, combobox and tree-select popups, menu-item, menu,
  command-palette, calendar, board, tour, window, accordion, tabs' pill, checkbox, switch, chip-list, progress, meter,
  skeleton, qr-code, code-block, code-editor, tooltip and info-tip.
- **Hand-drawn buttons** take no button `variant` or `corners`: calendar's navigation, carousel's arrows, tour's
  actions, nav's menu button, window's controls, the modal's close. They become `ui-button`.
- **multi-select-field ignores `variant` and `corners`**: its box draws its own border and radius
  (`multi-select-field.view.css:13-15`), and `control.css`'s rules land on the inner input.
- **The tree never draws its selected row**: it sets no `--sui-row-selected`, which list and table set.
- **nav's horizontal `line` ignores `tone`**: `nav.view.css:197` uses `text-base` where the vertical rule uses `--tone`.
- **Fields show errors three ways**: `control.css` has no `[aria-invalid]` rule, so select, combobox, tree-select,
  date-range, multi-select and pin redden the box and text, textarea, number, date, time, date-time and color fields
  only show the message.
- **No field shows that it is required**: `field.css` has no rule and no label carries a marker.
- **Field tokens are applied unevenly**: `field.label.color` and `field.font.color` reach text-field and select-field
  only; they move into `field.css` and `control.css`.
- **chip-list copies chip's styles** and has drifted (radius, weight, no `link`); it draws chips from chip's rules.
- **The tip bubble is drawn five times** (tooltip, info-tip, and the icon-only tips of button and segmented), each
  hardcoded inverse; one shared tip rule.

### Names made one
Defaults set once only reach components that share names:
- `titlePosition` becomes a shared articulation property (19 components), and `labelSide` (check, switch) folds in.
  check-field and switch-field gain it and `width`. description-list's `orientation` (where the term sits) becomes
  `titlePosition`.
- nav's and tabs' `appearance` becomes the shared `indicator` (below). check-field's `plain|card` and radio-field's
  `list|card` become one `appearance: plain|card|buttons`, which switch-field gains.
- `padding` (card, panel), `gap` (repeat), `indent` (tree), `spacing` (tree-diagram), `distance` (figure), `rowHeight`
  (list, table, tree, record-list) and `cardHeight` (board) are measured against `density`; those `density` already
  says are removed, the rest take `sm|md|lg|xl`.
- `bordered` (panel, accordion, slide-view) becomes `variant: outline`; panel gains the shared `variant`.
- `justify` (nav, tabs) and `align` (toolbar, slide) become one name.
- `gridlines` (sheet, chart, calendar) and the proposed table `rules` become one: `rules: rows|columns|grid|none`.
- spinner's `look` becomes `shape`, as on progress and skeleton.
- segmented's `iconOnly` becomes `iconPosition: only`.
- editable-text's `level` becomes `textRole`.
- paint-field's `width` (canvas pixels) is renamed so `width` means the same on every field.
- badge's and chip's `edge` (none, solid, dashed) gains `dotted` and is the line style of divider and of markdown's and
  rich-text's rules.
- link's `plain` becomes `underline: always|hover|none`.

Hosted apps hold the old names, so the renames ship with a numbered migration that rewrites them in stored app,
pattern and composed parts, and the library and showcase seeds are rebuilt.

### Shared settings, new or wider
| Setting | Values | Components |
|---|---|---|
| `indicator` | fill, soft, line, pill, bar | nav, tabs, segmented, toggle-button (pressed), chip (selected), menu-item, list, table, tree, command-palette, combobox, multi-select and tree-select options |
| `corners` (wider) | rounded, pill, square | every component in "Hand-drawn parts" above, and chart bars |
| `density` (wider) | compact, comfortable, spacious | alert, button-group, disclosure, composer, stat, steps, search-box, menu, calendar, board, tour, action-bar, action-confirm |
| `elevation` (wider) | flat, raised, overlay | action-bar, action-confirm, composer, media-player, tour |
| `variant` (wider) | solid, soft, outline, ghost, link, and `underline` for fields | fields (`control.css` draws outline, soft, ghost; it gains `underline` and `filled`, and pin, file and multi-select draw through it), tooltip and info-tip (solid inverse, soft raised, outline), pagination, disclosure, steps, sources, panel, composer, code-block, code-editor, file-field, checkbox, toasts (toast-region passes it to its alerts) |
| `requiredMark` | none, asterisk, optionalText | every field and form |
| `helpPosition` | below, tip | every field |
| `errorStyle` | border, text, both | every field, after the fix above |
| `actionOrder`, `actionAlign` | primaryLast, primaryFirst; end, start, stretch, between | action-confirm, modal footer, form actions, alert |
| `controls` | below, overlay | carousel, media-player |
| `markers` | numbers, dots, icons | stepper (has it), timeline, sources |
| `iconStyle` | outline, filled | every component that draws `ui-icon`; icon's `filled` stays the node's own |

### Components' own settings
Existing properties are marked (has). They are `themed` where CSS draws them from the host attribute, the only place
a chosen value reaches: a value a template reads is `nodeOnly` (button `iconPosition: only`, chart `legend: none`,
slide `background: accent|inverse`). Still the node's: document `margins` and `fontSize` (the export to Word reads
them from the node), and the (has) properties a template or controller reads (board `bare`, code-block and
code-editor `lineNumbers`, figure and heading `numbered`, slide `numbered`, slide-deck `accent`, progress `shape`,
connector `route`, tree-diagram `edgeStyle`) until they read the chosen value. The rest need a component change.

| Component | Themed settings |
|---|---|
| accordion | `variant` (from `bordered`), `corners` |
| alert | `layout: stacked\|inline` (actions under or beside the text), `variant` gains `accent` (a starting-edge stripe) |
| avatar, avatar-group | `fallback: initials\|icon`; avatar-group `overlap: none\|sm\|md` |
| badge, chip | `edge` (has); chip `iconPosition` (has), `countStyle: text\|badge` |
| board | `columnStyle: filled\|plain\|outline`, `bare` (has) |
| breadcrumb | `separator: chevron\|slash\|dot` |
| button, toggle-button | `iconPosition` (has); the busy ring follows spinner's `shape` |
| calendar | `eventStyle: soft\|solid\|outline\|bar`, `todayMarker: circle\|underline\|none`, `rules` |
| card | `mediaInset: bleed\|inset`, `dividers` (boolean), `headerActions: inline\|below` |
| carousel | `indicator: dots\|bars\|count\|none`, `controls` |
| chart | `legend` (has), `curve: linear\|smooth\|step`, `rules`, `points` (boolean) |
| check-field, radio-field, switch-field | `appearance` (above), `titlePosition` |
| code-block, code-editor | `variant`, `lineNumbers` (has; defaults made one) |
| composer | `suggestionsPosition: above\|below` |
| connector | `route` (has), and arrowheads of the arrow family only (`end`); notation ends stay the node's |
| description-list | `divided` (boolean), `termAlign: start\|end` |
| disclosure | `iconPosition: start\|end` |
| divider | line style (`edge`), `inset` (boolean), `labelAlign: start\|center\|end` |
| document | `margins`, `font`, `fontSize` (has) |
| figure | `numbered` (has) |
| file-field | `appearance: dropzone\|button` |
| heading | `numbered` (has), `decoration: plain\|rule\|bar\|eyebrow`, `numberStyle: plain\|muted\|accent` |
| link | `underline` (from `plain`) |
| list | `divided` (has), `dividerInset: full\|inset` |
| markdown, rich-text | follow heading `decoration`, table `rules`, divider line style, link `underline`; `quoteStyle: bar\|indent\|plain` |
| message-list | `messageStyle: flat\|bubble` |
| meter, progress | `valuePosition: above\|end\|inside`; progress `shape` (has) |
| modal | `footerAlign` (from `actionAlign`), `divided` (boolean) |
| number-field | `stepperLayout: split\|end`, `textAlign` |
| pagination | `stepLabels: text\|icon` |
| pin-field | `groupBy` (a group length) |
| popover | `arrow` (boolean) |
| qr-code | `modules: square\|rounded\|dots` (a controller change) |
| rating | `glyph: star\|heart\|circle`, `emptyStyle: outline\|muted` |
| rich-text-field | `toolbarPosition: top\|bottom\|floating` |
| skeleton | `animation: shimmer\|pulse\|none` |
| slide | `background`, `dim`, `numbered` (has), `margins` |
| slide-deck | `transition`, `accent` (has), `progress: line\|none` |
| slider-field | `valuePosition: end\|top\|thumb` |
| spinner | `shape` (from `look`) |
| split-pane | `divider: line\|handle` |
| stat | `labelPosition: top\|bottom`, `align: start\|center` |
| stepper | `markers` (has), `labelPlacement: beside\|below` |
| switch | `thumb: inset\|flush` (Cupertino against Material) |
| table | `striped` (has), `rules`, `headerStyle: plain\|sunken\|accent` |
| tabs | `iconPosition` (has) |
| timeline | `timePosition: inline\|opposite`, `markers` |
| toast-region | `position` (has) |
| tree | `guides` (boolean) |
| tree-diagram | `edgeStyle` (has) |
| window | `controlsSide: start\|end` (Cupertino against Fluent), `titlebar: sunken\|plain\|accent` |

Left to the node, though they look themable: text and select-field `textAlign`, icon `filled`, sparkline and chart
`type`, scene3d `environment`, form `width`, button `width`, and `justify`/`align`. Any of them can be marked `themed` later.

### Tokens to add
For the typography facet: `case` (none, upper, smallCaps) and `tracking` on each text role, which text's `caps` maps
onto, and an emphasis weight for the literal 600s (tabs, calendar, figure, breadcrumb, pagination, stepper). For the
palette facet: one `overlay.scrim` for modal, command-palette, tour and lightbox. For the shape facet: the
switch-thumb inset, the slider track, the progress ring stroke and the avatar-group ring.


## Rules and Constraints
- A presentation sets only themed properties, each within its `values` and never a `nodeOnly` value.
- A value the app writes on a node always wins over an ancestor's, a library part's and the theme's.
- `tone` and `category` are never theme defaults.
- A chosen look value is computed where it is shown and never written into the app's nodes or an instance.
- A theme switch changes chosen values the same way at assembly and at run time.
- The theme org's presentation facets are built only by `themes:build`.

## Decisions
None yet.
