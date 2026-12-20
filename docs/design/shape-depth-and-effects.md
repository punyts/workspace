# Shape part colours, depth and effects

Status: built (2026-12-13).

Asked for on 2026-12-13: "Are we able to make these shapes pop? They are very simple 2D shapes. What happens when a user
wants something more showy? Can we set colors on the shapes themselves, or are we restricted to themes?" The answer
offered three pieces: colours for every part of a shape, depth (light and shadow over a body, and a vivid scheme), and
shadow and glow effects. The owner replied "Build all three".

## Where it stood
A shape of the universal org (`shapes-org.md`) painted only through the theme's diagram slots (`shape-colour-slots.md`).
An app could override two colours per shape, the outline's fill and stroke; the other parts kept their slot colours. Every
fill was flat, and drawings had no shadow or glow. A drawing's `paints` could already hold linear and radial gradients,
but no shape used them.

## Design

### Colours on every part
Every shape exposes the fill and stroke of each node of each part that paints something, nested groups included
(`children.body.children.<part>.fill`, `….<part>.children.<node>.stroke`), beside the outline's two. An app sets any of
them to a theme colour, a literal colour or one of its drawing's paints, so a capsule can be half red and half white
whatever the theme. The theme stays the default; an override is a node value, as any other.

### Depth
One paint every drawing has beside its own `paints` (`DIAGRAM_PAINTS` in stateui-app `core/theme/diagram.ts`):
`diagramDepth`, a top-to-bottom gradient from `{diagram.depth.gloss}` at the top, clear from 45% to 55%, to
`{diagram.depth.shade}` at the bottom. A drawing's own paint of the same name replaces it. stateui-2d's paint resolver
builds it the first time a shape names it, so a drawing that never uses it carries no extra gradient. The paint check
accepts the name.

Every 2D drawing shape takes `shading`, one of `DRAW_SHADINGS` (`none`, `depth`). It has no default: left out, a shape
takes its group's, and a value of its own overrides it below it (a declared default would be written into every
node and turn a group's depth back off). Under `depth` the renderers draw an overlay of each closed
filled shape (rect, circle, ellipse, polygon, path) right after it, in `diagramDepth` sized to that shape, with no line
and no pointer events. Lines, text and pictures get none. The overlays are the renderer's own, so depth adds no document
nodes: an earlier build generated copies of each part's geometry in the kit, which added up to half as many nodes again
and put the showcase apps over the 2,000-node document limit.

Every shape's body has `shading: depth`, and the default theme's gloss and shade are transparent, so shapes still look
flat; a scheme that sets `diagram.depth` lights every shape. An app turns it off for one shape with
`children.body.shading: none`.

The theme's `diagram` group has a fifth group beside the ten slots, `diagram.depth`, with four leaves: `gloss`, `shade`,
`shadow` (the shadow and lift effects' colour) and `glow` (the glow effect's colour). A diagram facet names colour roles
only for the slots; for depth it may also give a literal colour, since light and shadow are white and black at an alpha
over whatever the slot is.

The scheme `universal.diagram.vivid` fills bodies with the accent and parts with solid secondary and tertiary colours,
and sets gloss `rgba(255, 255, 255, 0.6)`, shade `rgba(0, 0, 0, 0.22)` and a darker shadow. The showcase's colour
picker has it as its sixth scheme.

### Effects
Every 2D drawing shape takes `effect`, one of the closed list `DRAW_EFFECTS` (`none`, `shadow`, `lift`, `glow`), and an
optional `effectColor`. In drawing units: shadow is 2 below with a blur of 2, lift 6 below with a blur of 6, and glow no
offset with a blur of 4. Without `effectColor`, shadow and lift take `{diagram.depth.shadow}` and glow
`{diagram.depth.glow}`. On a group the effect is the group's as a whole. The SVG renderer keeps one filter per effect
and colour in the drawing's `defs`; the canvas renderer sets the context's shadow, scaled by the current transform.

Every shape exposes `children.body.effect`, `children.body.effectColor` and `children.body.shading`. Each showcase header has an effect picker
(Flat, Shadow, Lift, Glow) beside the colour picker. Every tile's shape links the picker of its screen, and a pick sets the picker of every screen, so the effect carries as the menu moves between them (a link may not target app-wide state other than `$.data`, and the shapes seed holds no datasets).

## Rules and Constraints
- Effects are a closed list; a new one is added to `DRAW_EFFECTS` and both renderers, never written as a filter by a
  document.
- Depth is the renderers' overlay, never geometry the kit or a document copies; a shape never draws its own highlight
  to fake depth.
- The showcase apps sit close to the 2,000-node limit: a per-screen addition to them has to give a node back (the
  effect picker took the place of the menu's footer).
- Inside the shapes, colours stay theme roles; literal colours appear only in the depth paints' clear stops and in a
  scheme's depth leaves.

## As built
- stateui-app: `src/core/theme/diagram.ts` (`DIAGRAM_DEPTH`, `DRAW_EFFECTS`, `DRAW_SHADINGS`, `DIAGRAM_PAINTS`), `runtimeIndex.ts`,
  `tokens.default.json` and `tokens.descriptions.json` (`diagram.depth.*`), `facets.ts` (literal depth colours),
  `validate/paint.ts` (the built-in names); tests in `diagram.test.ts` and `src/build/build.test.ts` (the fixture catalog).
- stateui-2d: `src/drawing/paint.ts` (built-in paints on first use), `effects.ts`, `svgRenderer.ts`,
  `canvasRenderer.ts`, `tree.ts`; tests in `effects.test.ts`, `svgRenderer.browser.test.ts`, `paint.test.ts`.
- stateui-components: `src/shared/shape/transform.json` (`effect`, `effectColor`, `shading`); `test/catalog.test.ts`,
  `test/composites/drawing-canvas.browser.test.ts`.
- stateui-mcp: `scripts/shapes/kit.mjs` (part exposes, body shading, effect exposes), `scripts/themes/facets.mjs`
  (`universal.diagram.vivid`), `scripts/shapes/showcase.mjs` (the vivid scheme, the effect picker, no menu footer); `runtime-bundle/build.ts` in
  stateui-app raises the core gate to 263,000 bytes for the new properties; tests in
  `test/shapes.test.ts`, `test/showcase.test.ts` and `test/libraryTake.test.ts`.
