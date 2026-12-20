# Clip art, infographic and subject shapes

Status: built (2026-12-13).

Asked for on 2026-12-13: "Are there any other shapes that we can create? Multilayered, creative, clip art, etc". The
owner chose all thirteen proposed families: "All thirteen".

Asked for later on 2026-12-13: "Are there any other shapes we can add? In either existing or new sets"; the owner took
the whole proposal: "All of them". Ten more notations, additions to ten of the existing ones and text slots on the
shapes people write on.

## Design
The universal org drew diagram and engineering symbols. These sets add pictures: clip art, infographic figures and subject
illustrations, each drawn as two to four parts in tone layers (`shape-colour-slots.md`), so duotone and tritone colour
the parts of one picture: a car's body, windows and wheels; a lightbulb's glass, base and filament; a pyramid's levels.

Thirteen notations in `stateui-mcp/scripts/shapes/`, 169 shapes (658 in the org):

| Notation | Title | Shapes | Default slot |
|---|---|---|---|
| `objects` | Objects | 21: lightbulb, rocket, trophy, gift box, padlock, key, magnifier, alarm clock, hourglass, briefcase, coffee cup, book stack, pencil, megaphone, camera, headphones, piggy bank, shopping bag, envelope, calendar page, target with arrow | system |
| `nature` | Weather and nature | 16: sun, sun and cloud, rain, snow and storm clouds, rainbow, snowflake, tree, pine, palm, flower, leaf, mountains, waves, island, moon and stars | event |
| `transport` | Transport | 14: car, bus, truck, bicycle, scooter, train, plane, helicopter, ship, sailboat, hot-air balloon, space rocket, delivery van, tractor | system |
| `buildings` | Buildings and places | 14: house, apartment block, office tower, factory, warehouse, shop, hospital, school, bank, church, castle, lighthouse, bridge, tent | fixture |
| `food` | Food and drink | 12: apple, pizza slice, burger, cupcake, ice cream, carrot, bread, cheese, bottle, wine glass, fried egg, soup bowl | fixture |
| `games` | Games and sport | 10: dice, playing cards, pawn, rook, knight, king, football, basketball, tennis ball, podium | fixture |
| `infographic` | Infographic figures | 16: pyramids of 3, 4 and 5 levels, funnel, bullseye, layer stack, onion, staircase, gauge, battery level, thermometer, progress ring, medal, rosette, seal, laurel | step |
| `pictogram` | Data pictograms | 10: bar chart, coin stack, banknote, chart board, map pin, conversation, step marker, milestone flag, card fan, puzzle pieces | data |
| `decorative` | Decorative shapes | 12: ornate frame, corner flourish, divider, folded ribbon, scroll, sparkles, confetti, two hearts, crown, shield, star badge, wreath | note |
| `science` | Science and lab | 12: beaker, conical flask, test tubes, microscope, atom, DNA helix, molecule, magnet, telescope, petri dish, Bunsen burner, pipette | system |
| `medical` | Medical and health | 12: capsule, tablets, syringe, stethoscope, heart, tooth, bandage, first aid kit, ambulance, thermometer, IV bag, wheelchair | system |
| `devices` | Devices | 10: laptop, phone, tablet, monitor, smartwatch, game controller, printer, speaker, Wi-Fi router, drone | system |
| `energy` | Energy and environment | 10: solar panel, wind turbine, car battery, power socket, EV charger, power pylon, dam, recycling bins, water drop, eco leaf | system |

Clip art is a `symbol` (label below); figures that hold a title (pyramids, funnel, onion, seal, frames, plaque-like
ribbons, the step marker) are `shape`s with the label inside. Each shape sets its details' layer in its own `layers`;
the rest follow the kit's default (`layerOf`).

**Text slots.** Asked for on 2026-12-13: "Add the named text slots, and we should be able to configure if they are top,
bottom, left, right, center of the shape". A shape with parts that each carry words has named text slots beside its one
label: a definition's `texts` (the kit's `text(title, box, place)`) become `drawText` nodes in the body
(`children.body.children.texts.children.<key>`), so they move and scale with it. Each has a box, two corners the
shape's author picks (a band the shape's width across a pyramid level, so side texts line up; a step's own rectangle),
and a `place`: `center` on the box, or just outside its `top`, `bottom`, `left` or `right` edge. `drawText`
itself takes `box` and `place` (stateui-2d `placeOnBox`), so a drawing can place any text that way. Each slot
exposes its `_text` (empty by default) and its `place`. 76 shapes have them. Among the first: the three pyramids (`levelA`…),
the funnel (`stageA`…), the bullseye (`ringA`, `ringB`, `ringC`, `centre`), the layer stack and onion, the
staircase and bar chart (`top` by default), the puzzle pieces and the podium (`bottom`). The showcase numbers them in
each tile and lists them in the details card. The infographic layouts give every segment one (the Venn sets,
cycles, hub, timeline, step arrows, matrices, scale, road and mind map); the documents, signs, boards, screens,
tags and bubbles of the other sets have one where words go.

The second round adds `layouts` (Infographic layouts), `people` (People and gestures), `business` (Business and
finance), `office` (Office and communication), `education` (Education and school), `maps` (Maps and geography),
`animals`, `construction` (Construction and tools), `sports` (Sports and fitness) and `music` (Music and media), and
adds shapes to infographic, pictogram, medical, devices, transport, food, nature, buildings, geometry and safety:
331 shapes in 23 notations here, 841 in the org.

Asked for on 2026-12-14: "Let's do another pass for each shape category and add more if possible", for clip art and
diagrams, about five new shapes each (owner). The third round traces clip art from Pinhead (CC0) and Twemoji (CC-BY
4.0) as path data in the source's box, placed by `centre` in `trace.mjs`, each file's header naming its icons and
stateui-2d's `NOTICE` the Twemoji ones: people, animals and sports are redrawn whole, the other clip art notations
gain five or more traced shapes and keep their drawings unless weak. The diagram notations gain the standard symbols
they lacked. The org holds 1091 shapes.

The showcase board (`shape-showcase-board.md`) draws them in the clip art, infographics and subjects, layouts and
work, and maps and pastimes columns.

`scripts/shapes/render.mjs` renders one notation to a PNG contact sheet in the tritone colours (Playwright's Chromium),
to look at shapes while drawing them: `node stateui-mcp/scripts/shapes/render.mjs <notation.mjs> <out.png> [mono]`.
It draws a text slot's box dashed and its key as the text.

## Rules and Constraints
- Every drawing is original line work from the kit's primitives; nothing is traced from an icon set, and no shape
  carries a brand, a protected emblem (the first aid kit's plus is a plain plus) or a real product's features.
- A text slot's box is in the outline's units and fixed by the shape; a drawing changes only its text and place.
- A turned group turns about its own point (`origin: [0, 0]`, set by the kit's `group`), as it is drawn; a drawing
  otherwise turns it about the centre of its bounds.
- A picture is two to four parts in back-to-front order, each part one tone layer; colours come only from the slot.
- Clip art shapes and the icons org stay apart: icons are single-colour glyphs for controls, shapes are drawings.

## As built
- `stateui-mcp/scripts/shapes/objects.mjs`, `nature.mjs`, `transport.mjs`, `buildings.mjs`, `food.mjs`, `games.mjs`,
  `infographic.mjs`, `pictogram.mjs`, `decorative.mjs`, `science.mjs`, `medical.mjs`, `devices.mjs`, `energy.mjs`,
  `layouts.mjs`, `people.mjs`, `business.mjs`, `office.mjs`, `education.mjs`, `maps.mjs`, `animals.mjs`,
  `construction.mjs`, `sports.mjs`, `music.mjs`;
  `index.mjs` (the notations), `slots.mjs` (their default slots), `showcase.mjs` (the text slots on the board and in the
  details), `render.mjs`; `kit.mjs` `text`, `PLACES` and the text slots of `shapePart`.
- stateui-2d `src/drawing/geometry.ts` (`placeOnBox`, `placedTextOf`), `svgRenderer.ts`, `canvasRenderer.ts`, `tree.ts`;
  stateui-components `draw-text.state.json` (`box`, `place`).
- `stateui-2d/seed`: the shapes and their bundles.
- Tests: stateui-2d `src/drawing/geometry.test.ts` (placed text); stateui-mcp `test/shapes.test.ts` (45 notations, the
  seed is the build, the text slots); statenet `src/stateui/config/seeds.test.ts` (the
  showcase as starters).
