# The Boxes layer

Status: built.

Asked for on 2026-12-17: "Can we add another layer. The layout is good for authoring but I'm missing seeing the actual
layout of the components."

## Design

The Layout layer is an x-ray: it shows the structure of a container for authoring, not where things land on the screen
(`editor-layout-xray.md`). The Boxes layer is a fourth layer on the rail, under Logic, that shows the real layout of the
live app. It is one of the layers, so it replaces whichever was on.

- The app stays live and is not dimmed. Every node of the screen is outlined at its real box, measured from the running
  app with `inspect` (the paths of the screen's layout tree, asked in one message).
- A container has a dashed accent outline and a tag at its top-left: its key, its layout and the layout's settings
  (`header · row · gap md`). A part has a thin outline and shows its tag (`save · button`) only while the pointer is over
  it, so a dense screen stays readable. The tags keep one size at any zoom.
- The pointer over a box highlights it and shades the space of the container that holds it, and of the box itself when
  it is a container: its padding (between its box and its content box) and the gaps between its children in a row or a
  column. A toolbar at its content width in a row shows as a small box beside shaded empty space.
- Pressing a box selects it in the inspector. Adding and removing stay in the Layout layer.
- Only the live tile is measured. A preview tile shows no boxes.
- Everything is worked out in the browser from the document's layout tree and the measured boxes; no route was added.
- The agent is told the Layout context while Boxes is on: it is the same subject, seen as laid out.

## Rules and Constraints

- The layer reads the app only through `inspect`; it never reads the app frame's DOM.
- One layer at a time, as for the others.

## As built

- `statenet/src/edge/http/views.ts`: `LAYERS` gains `boxes`; `drawTile` asks `inspect` for every path of the screen
  (`pathsOf`) and calls `drawBoxes`, which draws `.xbox` outlines and tags, and `shadeSpace`, which draws a container's
  padding (`.xpad`, a content box whose shadow fills the rest) and gaps (`.xgap`). `contextOf` sends `layout` for it.
- `statenet/src/edge/editor/EditorApp.ts`, `statenet/src/edge/pages/ownMaps.ts`, `statenet/src/edge/http/text.ts`: the
  rail's `layerBoxes` button, its looks and its title.
- `magnetic/scripts/system/editor/editor.mjs`, `texts.mjs`: the same in Magnetic's editor seed.
