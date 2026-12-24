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
shape default when the agent does not. Agents leave them at the default, so every app has `titlePosition: top`,
`variant: solid`, `corners: rounded` and `appearance: fill`, whatever its theme.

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
                  "table": { "striped": true, "rowHeight": "sm" } } }
```

`shared` sets a shared articulation property for every component that declares it; `components` sets a property of
one component, by its camelCased name. A theme names a presentation facet like any other (`facets.presentation`) and may
carry `shared` and `components` of its own, which win over the facet's, as its own tokens win over its facets' tokens.
`resolveTheme` merges them in the same order, and assembly puts the result in each entry of `appThemes` beside its
tokens, so the active theme's presentation is in the app's state like its tokens.

### Which properties a theme may set
A shape marks a property a theme may default with `"look": true`. Only an enum or boolean property that is not
`runtime` may be marked, and every shared articulation property is a look property except `tone` and `category`,
which say what a node means rather than how the app draws it. A presentation that names an unmarked property, an
unknown component, or a value outside the property's `values` is `SUI-THEME-PRESENTATION`, with the path and the name,
never the value.

### How a value is chosen
A property's value is, in order: the node's own value, the active theme's component default, the active theme's shared
default, the shape default. The form already works this way for one property: a field at `titlePosition: auto` follows
its form (`form.controller.ts`, `setFormTitlePosition`). The theme becomes the outermost such ancestor.

`resolveNode` merges a shape's defaults into the node's state (`defaultsOf`), so the resolved state cannot tell a
value the document set from a default. The theme's defaults therefore go in at that step, as a layer between the
shape's defaults and the node, and the document node stays the record of what was set. When the person switches
theme at run time, the runtime rewrites each look property that the node's document does not set, from the new theme,
so labels move and fields change their look as colours do now.

### Names made one before the facet
Defaults set once only work where components share names. Before the facet:
- `titlePosition` becomes a shared articulation property (19 components have it), with `labelSide` folded in.
- `appearance` on nav and tabs becomes a shared `indicator` (fill, line, pill, bar), which list, menu, tree, segmented
  and the table's selected row gain. `appearance` on check and radio fields (plain, card) stays their own.
- `padding`, `gap`, `indent` and `spacing` (sm, md, lg) are measured against `density`, and any that `density` already
  says are removed.

### Settings to add
- Typography: `case` (none, upper, smallCaps) and `tracking` on each text role, tokens of the typography facet.
- Fields: an underlined field look; `control.css` draws `outline`, `soft` and `ghost` only.
- Heading: a `decoration` (plain, rule, bar, eyebrow).
- Table: `rules` (rows, grid, none) and a header style (plain, sunken, accent).
- Divider: dashed and dotted lines, and an inset.

### Tools, pages and the theme org
- `ui_theme_write` with `facet: "presentation"` writes one; `set-facet` names it on a theme. `ui_theme_create` takes it
  in `facets`. A new listing (beside `ui_tokens_list`) gives each look property with its values and components.
- The Theme page gets a presentation picker beside the other six.
- `themes:build` gives each platform theme its own presentation: Material soft fields with inner titles and `line`
  tabs; Cupertino titles at the side, `labelSide: start` and divided lists; Fluent outline fields with titles on top.
  Hand-made facets give the mix: `editorial`, `denseData`, `playful`, `nativeForm`, and more.
- The agent's guide chooses a presentation facet in the theme step, as it chooses a palette.

### Not done this way
- Writing the defaults into the nodes at assembly: switching themes would stop working, and the document could no
  longer tell an agent's choice from the theme's.
- CSS style queries on custom properties: they reach only properties that CSS alone draws, not those a controller reads
  (`titlePosition` is one), and browser support is uneven.

This widens the variety within a screen. It does not change which patterns and shells agents choose, which is the
other half of apps looking alike.

## Rules and Constraints
- A presentation facet sets only look properties, each within its `values`; a theme may not set any other property.
- A node's own value always wins over the theme's.
- `tone` and `category` are never theme defaults.
- A look property's default from the theme is the same at assembly and after a theme switch at run time.
- The theme org's presentation facets are built only by `themes:build`.

## Decisions
None yet.
