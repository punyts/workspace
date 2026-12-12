# Statenet as a StateUI document

Status: built (2026-11-19).

Asked for on 2026-11-19, in the hard IP design: "The idea is that we can create anything with the stateui, including
something as complex as magnetic. We need to include the layout so we don't lose that ability."

Asked on 2026-11-19, choosing how: "Graph as a document (Recommended), but I want to make sure that the pan, zoom, etc. is
also handled by state", and on the cards: "I'm not sure building card layouts into the treeDiagram is the right way to go.
Shouldn't we let the consumer decide what cards to use?"

Asked on 2026-11-19: "Build it". The open questions were left unanswered, so the defaults below were built.

## The problem

Magnetic's Statenet view drew the owner's tree with its own code: a layout of cards in two sides and columns, curves
and links across, and the board's pan and zoom in `shell.ts`. `stateui-components` had `treeDiagram`, which did the same
layout through `layoutTree`, but with a fixed card and no pan or zoom. StateUI could not build the view Magnetic had,
and Magnetic carried a second layout engine.

## The design

Three pieces, each usable on its own: `treeDiagram` takes the consumer's card, the `viewport` component pans and zooms
through state, and Statenet is a page of Magnetic's that holds both.

### 1. `treeDiagram` draws the consumer's card

`card` is a node with `row: true`, as `board`'s `card` is: the consumer's template, drawn once per record with `$row`
linked to the record. The card decides its look; the record carries what the look depends on (Statenet's records hold
`corners`, `elevation`, `muted`, `current`, `noAdd` and the texts). A press inside the card acts through the card's own
`on`, with `$row` in its commands, and a node of the card with an `@id` is reported to the host with the record as
its `row`. With no `card` the diagram draws a label-and-note card, a template node in
the controller (`DEFAULT_CARD`), so it takes the consumer's path.

What stays the diagram's:
- **Layout.** The controller measures each drawn card at its used size, rounded up so a fraction of a pixel does not make
  the diagram overflow, and passes the sizes to `layoutTree`. A card that changes size is measured again
  (`ResizeObserver`). A card sets `--layout-contain: normal`, so the layouts inside it size to their content.
  `wrapField` (default `wrap`) marks the records that may share a block of leaves.
- **Edges.** The tree's curves and the links across, drawn in one SVG under the cards.
- **Selection.** A press on a card selects it (`select`), a double press or Enter opens it (`open`), both with
  `{ id, box }`; `box` is the card's place in the diagram, which `viewport`'s `lookAt` takes. A press on the selected
  card, or between the cards, lets it go (`select` with `''`). A press on a control inside the card (a button, a link, a
  field) is the card's own. The selected card has the diagram's ring (token `selected`). The cards are a `tree` of
  `treeitem`s with one tab stop; the arrows move along the tree.
- **`layout`** with `{ width, height }`, raised when a layout of a new size or a new number of cards is placed: the moment
  a viewport around the diagram can `fit` it.

`labelField`, `noteField`, `addable`, `_add` and the `add` event are removed. The cards live in the runtime map `cards`,
aliased at the node before the view is drawn.

### 2. What the layout needs to draw Statenet

- **Leaf blocks.** `leafBlock` (a width in pixels, 0 for none): the children of a card that wrap and have none of their
  own, two or more, stand in rows inside that width, as one block placed where the first would stand, with one edge to
  the block (to its first card), mirrored on the left side.
- **When links across show.** `linksShown`, `selected` (the default: lit while one end is selected) or `always`. A link's
  `kind` is written on its path as `data-kind`, and its `label` as the path's title. All links share one look (`link`).

"N more" and "Show fewer" are not the diagram's. They are records the consumer puts in `nodes`, drawn by its card.

### 3. `viewport`: pan and zoom as state

A layout component that holds one child (`content`) and moves it with one transform.

| Property | Type | Default | What |
|---|---|---|---|
| `x`, `y` | number | 0 | The offset of the content's origin in the viewport, in screen pixels. |
| `zoom` | number | 1 | The scale, between `minZoom` and `maxZoom`. |
| `minZoom`, `maxZoom` | number | 0.1, 4 | |
| `inset` | object | all 0 | `{ top, right, bottom, left }` in pixels: the area panels cover, which the commands leave out. |
| `grid` | boolean | false | The dot grid, drawn in CSS: it moves and scales with the content, its dots grow and shrink with the zoom within limits, and it keeps every fourth dot each way while they would stand closer than half a step (below zoom 0.5, and again below 0.125). |
| `pannable` | boolean | true | Whether the gestures pan and zoom. |

The component writes `x`, `y` and `zoom` on a drag, the wheel (pans), Ctrl and the wheel or a pinch (zooms around the
pointer) and the keyboard, at most once a frame while a gesture runs. A document links them to where it keeps them, and
any writer of those paths moves the view. A drag pans wherever it starts, on the empty area or on the content: it
selects no text and starts no native drag.

Commands: `zoomIn` and `zoomOut` (a step of 1.25 around the middle of the free area), `zoomReset`, `fit` (the content into
the free area, zoom at most 1) and `lookAt` (a box, the value or the `box` of the event's payload, into view, moving as
little as it can).

Events: `change` with `{ x, y, zoom }` when a gesture ends and after each command; `press` with `{}` for a press on the
empty area (the viewport or the world, not the content) that does not pan.

The controllers of `viewport` and `treeDiagram` read layout. The renderer in `stateui` never does.

### 4. Statenet, the page

`magnetic-statenet` is a `PageSpec` (`magnetic/src/statenet/StatenetPage.ts`) with de/fr/es locales, served to a signed-in
person at `/assets/statenet.json`, as the editor's page is. Its one screen is a panel around a `viewport` keyed `canvas` (`grid`,
the window's height less the panel's border, so the frame does not scroll) holding a `treeDiagram` with `twoSided: true`, `columns: 2`, `leafBlock: 420` and a `card`: a `card`
component whose `padding` (md for a part, sm for a pill or a leaf), `corners`, `elevation` and `selected` come from the record, with the kind (an accent caption), the label
(muted when unused) and the note, and a small round + (`plus`, id `add`, named by `addLabel`, hidden by `noAdd`) whose
press is reported with the record as its row. The viewport has the id `canvas` and the diagram the id `tree`.

Its data is `$.data.statenet`, written by the page script (`magnetic/src/http/views.ts`):
- `nodes`: one record per card (`id`, `parent`, `wrap`, `label`, `kind`, `note`, the flags and the look), from the
  `/graph` answer and what the script shows (`shownNodes`, the unused cap `UNUSED_SHOWN`, the opened branches). A
  branch with more shows a pill `<path>#more`; selecting it opens or closes the branch.
- `links`: the edges across the tree whose two ends show.
- `selected`: the chosen path, also written when the side panel opens on a card.
- `view`: `{ x, y, zoom }`, linked to the viewport's `x`, `y` and `zoom`.
- `inset`: what the editor's panels and the side panel cover.

What the script hears through the page's ids (`STATENET_HEARING` in `StatenetPage.ts`, read by `src/http/raised.ts`),
and what it does:
- `tree.select`, heard as `select` with `{ id, box }`: the side panel opens on the card (a branch or the owner gets a
  small one with its path); an empty id closes it. `tree.open`, heard as `open`, does the same.
- `add.press`, heard as `add` with the row's id: the + form in the side panel.
- `canvas.press`, heard as `press`: the side panel closes. Escape also closes it.
- `canvas.change`, heard as `view` with `{ x, y, zoom }` after a pan or a zoom: shown in the editor's zoom control, and
  kept per person and app on the server half a second after the last one (`POST /edit/<id>/views/kept`). Mounting the
  page reads it (`GET …/kept?view=statenet`), so Statenet opens where the person left it, in any browser.
- `tree.layout`, heard as `layout`: the first one fits the tree, unless a view was kept.

These ids are the page's contract (`required`): a copy of the page that lost one is refused with
`No part has the id "<id>"`.

The script fetches `/graph` once per revision: a load already running is reused, and the revision the editor writes again
at startup does not fetch it again. The server reads the graph's parts together, not one after another.

`treeDiagram` writes all its cards in one write, then links each card's record and marks it ready, so drawing grows
with the number of cards rather than its square (about 1.3 s for 300 of Statenet's cards).

The editor's zoom control drives the canvas while Statenet shows: `shell.ts`'s `magneticShell.canvas.drive(driver)` makes
its buttons (`zoomIn`, `zoomOut`, `zoomReset`, `zoomFit`, heard by their ids) and keys (`=`, `-`, `0`, `1`) call the
driver, which runs the viewport's commands through the host panel
(`command` on the node keyed `canvas`); `drive(null)` gives them back to the board. `showZoom` writes the shown zoom.
Finding the canvas by its key is the one place the script names a node, as the editor's page does with `stage`.

The page lies over the board in its own frame (`#statenet`), above the board's world, which is hidden while it shows;
the editor's frame and the side panel lie above it.

### The screens board

The screens view keeps `shell.ts`'s pan and zoom: its tiles are frames of the app being edited, mounted by code.
Moving them under a `viewport` needs apps in the page rather than in frames, designed in
[magnetic-screens-board.md](magnetic-screens-board.md).

## Decisions

- The consumer draws the card; the diagram owns layout, edges, selection and keys (owner, 2026-11-19).
- Pan and zoom are state on a component, linkable like any property (owner, 2026-11-19).
- The default card is a template node, not code, so it takes the consumer's path.
- `add`, `addable`, `labelField` and `noteField` are removed rather than kept beside the card slot.
- A card knows nothing of the diagram but its record: no slot fields. What a card's look depends on is a field of the
  record, written by the consumer, and the selected ring is the diagram's.
- A leaf block has one edge, to its first card.
- "N more" is a record the consumer draws, not a diagram feature.
- One link look; per-kind link colours are not designed.
- Where the person left the view is theirs on the server, per app, not per browser (owner, 2026-11-19: "Let's do it
  all", on keeping it in the person's state). It is a row of `editor_view`, keyed by person, app and view, not part of
  the page's `$.data`: the host panel's frames are local and do not sync.
- The editor's zoom reaches the canvas as a host-panel command on the node keyed `canvas`, not as app events.
- Defaults built for the questions left open (2026-11-19): the screens board keeps its own pan and zoom; nothing loads lazily, since both components fit the bundle gate
  (`stateui-components/test/bundleSize.test.ts`).

## Rules and Constraints

- The renderer (`stateui`) never reads layout. Controllers may, and only `treeDiagram` and `viewport` measure here.
- The card template is JSON: no code, no `innerHTML`, no `on*` attributes. A card acts only through `on` commands and
  the events of its nodes' ids.
- `x`, `y` and `zoom` are written by the component at most once per frame during a gesture; a consumer that saves them
  saves on `change`.
- Statenet's page talks to Magnetic only through `$.data` and the events of its nodes' ids; the canvas found by its key
  is the one exception (`magnetic-show-views.md`). Every write to the owner's parts still goes through the person's tools on the server.
- Texts are in four languages; the `/graph` answer holds data, never words.
- Node keys of the graph are state paths, never integer-like.
- No backwards compatibility: `treeDiagram`'s removed properties are removed, and documents that use them fail
  validation until they use `card`.

## As built

stateui-components:
- `stateui-2d/src/diagram/layoutTree.ts`: `leafBlock`. Tests: `layoutTree.test.ts`.
- `components/composites/tree-diagram/`: `card`, `wrapField`, `linksShown`, `box` in `select` and `open`, `layout`, the
  press between the cards, the measuring and the `cards` alias. Tests: `test/composites/tree-diagram.browser.test.ts`,
  `test/catalog.browser.test.ts`, and the time to draw 300 cards in `test/composites/tree-diagram.perf.browser.test.ts`
  ("should draw and lay out 300 of Statenet's cards within 3,000 ms", run with `vitest.perf.config.ts`).
- `components/composites/viewport/`: the component. Tests: `test/composites/viewport.browser.test.ts` (with a
  `treeDiagram` whose `select` runs `lookAt` through `$parent`, and "should raise press for a press on the empty area
  that does not pan, and not for one on the content", "should scale the grid’s dots with the zoom, and thin them out when
  zoomed far out", "should select no text and start no native drag while a drag pans"), `test/catalog.test.ts`.

example: `src/document/main.json`, the category map as a `viewport` around the diagram.

stateui-mcp: the showcase has both components (`showcase/examples/graphics.json`, `layout.json`).

magnetic:
- `src/statenet/StatenetPage.ts`, the page; `src/statenet/StatenetPage.test.ts` ("should serve a signed-in person the
  canvas around the tree, in every language, with the node ids the page script hears").
- `src/server/startMagnetic.ts`: `GET /assets/statenet.json`, and the page in `SitePages`.
- `src/http/views.ts`: the Statenet section (mount, records with their padding, `netHeard`, the kept view, the inset, one
  `/graph` load per revision); the DOM graph is gone.
- `src/server/viewRoutes.ts`: `graph()` reads its parts in parallel.
- `editor_view` in `migrations/0001_baseline.sql`, `src/editor/EditorViews.ts` and the `kept` routes in
  `src/server/viewRoutes.ts`: where the person left the view. Tests: `src/editor/EditorViews.test.ts`,
  `src/server/viewRoutes.test.ts`.
- `src/http/shell.ts`: `canvas.drive`, `showZoom` and `freeArea`.
- `src/http/text.ts`: `statenet.canvas`.
- `e2e/views.spec.ts`: the Statenet tests read the cards in the frame (`#statenet iframe`, `treeitem`s by `data-id`), at
  desktop and phone sizes.
