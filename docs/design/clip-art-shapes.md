# Clip art, infographic and subject shapes

Status: built (2026-12-13).

Asked for on 2026-12-13: "Are there any other shapes that we can create? Multilayered, creative, clip art, etc". The
owner chose all thirteen proposed families: "All thirteen".

## Design
The shapes org drew diagram and engineering symbols. These sets add pictures: clip art, infographic figures and subject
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

Two showcase apps hold them: `shape-showcase-clipart` ("Clip art": objects, nature, transport, buildings, food, games)
and `shape-showcase-infographics` ("Infographics and subjects": infographic, pictogram, decorative, science, medical,
devices, energy), installed as starters with the other four.

`scripts/shapes/render.mjs` renders one notation to a PNG contact sheet in the tritone colours (Playwright's Chromium),
to look at shapes while drawing them: `node stateui-mcp/scripts/shapes/render.mjs <notation.mjs> <out.png> [mono]`.

## Rules and Constraints
- Every drawing is original line work from the kit's primitives; nothing is traced from an icon set, and no shape
  carries a brand, a protected emblem (the first aid kit's plus is a plain plus) or a real product's features.
- A picture is two to four parts in back-to-front order, each part one tone layer; colours come only from the slot.
- Clip art shapes and the icons org stay apart: icons are single-colour glyphs for controls, shapes are drawings.

## As built
- `stateui-mcp/scripts/shapes/objects.mjs`, `nature.mjs`, `transport.mjs`, `buildings.mjs`, `food.mjs`, `games.mjs`,
  `infographic.mjs`, `pictogram.mjs`, `decorative.mjs`, `science.mjs`, `medical.mjs`, `devices.mjs`, `energy.mjs`;
  `index.mjs` (the notations), `slots.mjs` (their default slots), `showcase.mjs` (the two apps), `render.mjs`.
- `stateui-2d/seed`: the shapes, their bundles and the two apps.
- Tests: stateui-mcp `test/shapes.test.ts` (35 notations, the seed is the build), `test/showcase.test.ts` (the six apps
  install and validate); statenet `src/stateui/config/seeds.test.ts` and statenet-server
  `src/server/startEdge.test.ts` (the six apps as starters).
