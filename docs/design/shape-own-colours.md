# Shape own colours and pattern fills

Status: built (2026-12-13).

Asked for on 2026-12-13: "I wonder if we can set defaults or preferred colors. For example, the gift box should have a
red bow and a blue package with pocadots. But then I want to be able to change it to the theme. Maybe we have a
switch?" The owner chose clip art to draw in its own colours by default: "Build it, clip art defaults to own colours.
Yeah, I think we will have to have static colors for this".

## Design
Every 2D shape (stateui-components `src/shared/shape/paint.json`) may carry colours of its own beside its theme
colours: `ownFill`, `ownStroke` and `ownPatternColor`, literal colours. Which set a shape paints is its `colors`
(`transform.json`): `own` paints the own colours where the shape gives them, `theme` paints `fill`, `stroke` and
`patternColor`. Left out, a shape takes its group's, and the top shapes take the drawing's `colors`, whose default is
`own`. A shape with no own colours (every diagram and engineering symbol) paints its theme colours either way, so one
switch on the drawing, `colors: theme`, turns every clip art picture in it to the theme's diagram colours, and a shape
or group can override it.

A closed shape's fill may carry a pattern over it: `pattern` (`dots`, `stripes`, `checks`, `grid`; stateui-app
`DRAW_PATTERNS`), drawn in `patternColor` (else the stroke) every `patternSize` units (6). The SVG renderer tiles a
`<pattern>` in `defs` on an overlay element between the shape and its `depth` overlay; the canvas renderer fills the
tiles clipped to the shape's outline. Both take the tile's path from stateui-2d `patternTile`.

The clip art notations (objects, nature, transport, buildings, food, games, science, medical, devices, energy, people,
business, office, education, maps, animals, construction, sports, music) keep their own colours in
`stateui-mcp/scripts/shapes/own/<notation>.mjs`: each shape maps part paths (`outline.box`; a group's path colours every
node in it) to a fill, stroke, pattern and pattern colour. The kit writes them onto the nodes, replacing only a colour a
node paints, so lines stay lines. A pattern's theme colour is the node's theme stroke, so dots still show under
`colors: theme`. The kit exposes `colors` on a clip art shape and each part's own colours, and `own/check.mjs` lists any
painted node with no own colour and renders the set's contact sheet in them (`render.mjs … own`). The infographic,
pictogram, decorative and layout figures follow the theme only, as diagrams do.

The showcases with clip art add a third header picker, Own colours or Theme, which carries across screens as the effect
picker does.

## Rules and Constraints
- Own colours are literal by nature; theme colours stay the default for every shape that is not clip art. A clip art
  shape gives an own colour for every node it paints (`own/check.mjs`, `stateui-mcp/test/shapes.test.ts`).
- `colors` and `pattern` are closed lists; the patterns are geometry the renderer draws, never markup an app supplies.
- An app overrides a part's theme colour with its `fill` or `stroke` and its own colour with its `ownFill` or `ownStroke`; each shows under its own setting.

## As built
- stateui-app `src/core/theme/diagram.ts`: `DRAW_COLORS`, `DRAW_PATTERNS`, exported from the core and runtime indexes.
- stateui-2d `src/drawing/effects.ts` (`readColors`, `rootOwn`, `ownPainted`, `readPattern`, `patternTile`),
  `svgRenderer.ts` and `canvasRenderer.ts`. Tests: `effects.test.ts`, `svgRenderer.browser.test.ts`.
- stateui-components `src/shared/shape/paint.json` and `transform.json`, `composites/drawing` (`colors`).
- stateui-mcp `scripts/shapes/kit.mjs` (own colours, exposes), `own/` (the colours, `check.mjs`), `render.mjs` (own
  sheets), `showcase.mjs` (the colours picker); the shapes seed in stateui-2d `seed/`. Test: `test/shapes.test.ts`.
