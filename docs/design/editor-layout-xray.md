# Magnetic editor: the layers as x-rays

Status: built (2026-12-17).

Asked for on 2026-12-16, with two screenshots of the Screens view's Layout layer, first zoomed out (the schematic of
`header`, `body` and `footer` spread evenly) and then zoomed in (the real boxes, with `header · row` a thin strip and
`body · column` most of the screen):

> 1. I want only the layout components to be shown when the layout layer is on, no detail components
> 2. The contents of the layer for each container, is a list of components in the container, along with a + button
>    that will allow you to add additional components
> 3. You can see how the second screenshot is not optimal for adding those items
> 4. So we could do a couple of things, we could change the zoom level at which the actual layout is shown, or never
>    show the actual layout, always just the containers, or maybe something else
> 5. There is also a question of depth, there are containers nested in containers. Perhaps you click on a container
>    component and that shows the list of components and when you click on one of them the layout switches to that
>    component. All the while all of the other containers show their actual components, almost like you are taking an
>    xray

Then, on the proposal of an x-ray that never draws the real boxes, one level at a time, the + opening the library aimed
at the container (owner, 2026-12-17): "Write it up and build".

Then, the same day:

> Let's have the blocks modal be filtered, or only show what can be added to this block. We wouldn't add a screen
> would we? (I'm really asking)
>
> Also, we'll want to do something similar with the data and logic layers. I can imagine the logic layer would show
> only components that fire events and the data will show only the components that have state paths. Both of these
> with the decending into the components like we did with the layout

On the proposal of an aimed library of components only, one layer at a time sharing one focus, and the parts that
could take a handler or a link shown dimmed (owner, 2026-12-17): "Write it up and build".

Then, the same day: "Also, how do you add items to a toolbar?" A toolbar lays out its own children, but its shape had
neither `layout` nor `childComponents`, so the x-ray showed it as a part with no +. On the proposal of marking the
components that take children as containers (owner, 2026-12-17): "Build both".

## Design

The Screens view's layers (`docs/design/magnetic-show-views.md`, Screens view: the layers) draw the screen's structure,
never its real boxes, at any zoom. The real boxes made an empty row a 16px strip and gave a list and a + no room; the
app itself shows where things land whenever the layers are off.

- **One layer at a time** (owner, 2026-12-17). Layout, Data and Logic are a choice of one, or none: pressing the one
  on turns it off, pressing another switches to it. Two x-rays cannot lie over each other.
- **Containers and parts.** A container is a node with a `layout`, or of a component whose shape lays out children
  (`layout: true`: panel, card, form, page, window, slide, disclosure, app), or of one that takes children it
  arranges itself: `takesChildren: true` in its state file (toolbar, tabs, carousel, slideDeck) or a
  `childComponents` list (accordion, menu, nav, document, drawing, scene3d). The catalog says either as an entry's
  `takesChildren`. Such a container's layout type is its component's name (`toolbar`), and its box carries what its
  children may be (`LayoutBox.accepts`, null for any). Every other node is a part: a row in its container's list,
  never a box. `LayoutBox.container` (`statenet/src/edge/inspector/viewInfo.ts`) says which, from
  the library's shapes.
- **The focus.** Each tile has a focused container, at first the screen's root, kept per screen while the page is
  open and shared by the three layers (owner, 2026-12-17): switching from Layout to Logic stays in the same container.
  Its children are drawn as the focus's layout lays them out (a row across, a grid wrapping, otherwise down): each child
  container as a card, each part as a row of its own.
- **A card** has a head (the key and the layout type) over a rule, and under it, set in behind a line down its left
  edge, a list of its children (asked for on 2026-12-17: "it was difficult to understand that the toolbar was in the
  header row, it looked more like it was next to the header row"), a row each: a part by its component
  and key, a container with a `›`. Pressing the head or a container row makes that container the focus; pressing a
  part's row selects it in the inspector.
- **Tools.** Beside each row and card head, while the pointer is over it, a ⚙ opens the box's properties in the
  inspector (a container's too, which pressing its row would focus instead) and, in Layout, a ✕ removes it from its
  container (asked for on 2026-12-17: "For the layout view, it would be nice to be able to delete items and open the
  properties panel"). The focus has them beside its breadcrumb; at the root, which is the screen, only the ⚙ (asked for on 2026-12-17:
  "How do we select the screen itself to change the properties?").
- **The breadcrumb** at the top of the focus names the containers from the root to the focus; pressing one focuses it.
- **The x-ray.** The screen stays live under the layer, hidden under a solid backdrop, so only the structure shows
  (owner, 2026-12-17: "When the layout layer is shown, hide the actual components", then "Make Data and Logic solid
  too"; the Boxes layer, `editor-boxes-layer.md`, shows the app as laid out). On the live tile, the focus is drawn over the
  focused container's real box, grown to at least 45% of the tile's width and 40% of its height and kept inside the
  tile, with the real box outlined, so its place on the screen stays in sight; outside it the backdrop covers the app and takes
  presses, so none reaches a part of the hidden app (owner, 2026-12-17: "Block them"). The inspector draws none of its boxes (the selected node, the hover) over the
  x-ray: they would mark the hidden app. On a preview, and for the root, the focus fills the tile.
- **What each layer lists.**
  - **Layout**: every container and part, a + under each card and at the end of the focus.
  - **Logic**: the parts whose component fires events (the library's `events`), each row saying what its handlers
    run (`press → set $.data.selected · navigate details`). A part that fires events and has no handler is shown
    dimmed (owner, 2026-12-17), so a button without one can be found.
  - **Data**: the parts that link state paths, each row saying each link (`items ← $.data.tasks`, `value ⇄
    $.data.filter.text` where the component writes it). A part that could take data and links none (a field, a part
    that shows records) is shown dimmed.
  - In Logic and Data a container with nothing of the layer's inside it, at any depth, is left out, and so is a part
    with nothing of it. The chips down the tile's edges stay: Data's paths at the right, Logic's units at the left.
- **The +** (Layout) opens the library with the container aimed at (`magneticShell.placeInto`): the line over the
  board says where the next component goes, with Cancel. The aimed library shows Components only (owner, 2026-12-17):
  a screen is placed beside the screens, never inside a container, and a theme, a dataset or a logic module belongs to
  the app; none is added to a block. A container whose shape lists `childComponents` takes only those (a menu its
  items, an accordion its disclosures), so the aimed library shows only those; any other container takes every
  component.
  Pressing a component adds it at the end of the container and selects it; a layout component placed in a row or
  column takes `grow: 1` and in an `adhoc` layout the whole area, as a drop does. A drag from the library, Cancel or
  Escape lets go of the aim, and the library shows all its tabs again.
- Everything is computed in the browser from the document the live view holds (the editor's logic, stateui-app's `readScreen`) and the
  editor library's shapes; no route is asked (`docs/design/editor-browser-first.md`).

## Rules and Constraints

- The layers read the live app's boxes only through `host.inspect`, never the DOM of the app.
- The text of the layers stays one size on the screen at any zoom (`calc(12px / var(--zoom))`).
- The page drives the editor by ids and data (`magnetic-editor`), never by node paths.

## As built

- `statenet/src/edge/inspector/viewInfo.ts`: `LayoutBox`'s `container`, `accepts`, `events`, `links` and `takesData`,
  from the library's shapes; `layoutOf(document, screen, shapes)`. Tests: `viewInfo.test.ts` ("should mark the
  containers …", "should make a component that arranges its children itself a container …", "should give each box the
  events its component fires …").
- stateui-app: the shape key `takesChildren` (`src/core/shape/table.ts`), the catalog entry's `takesChildren`
  (`src/build/catalog.ts`). Test: `catalog.test.ts` ("should say a component takes children …").
- stateui-components: `takesChildren: true` on toolbar, tabs, carousel and slideDeck.
- `statenet/src/edge/http/views.ts`: `drawXray(kind, …)` for the three layers (`xrayOf`, `keepFor`, `xrayCard`,
  `xrayRow`, `xrayTools`), the shared focus per screen (`focusOf`), one layer at a time (the rail's toggle and the stored choice),
  the CSS in `VIEWS_LAYERS_CSS` (`.xray`). The Logic layer's badges on the real boxes are gone.
- `statenet/src/edge/http/inspect.ts`: `shell.placeInto`, the aim (`aimed`), `addInto`; `shell.removePart`; the aimed library sets
  `blockAimed` and its hint.
- `statenet/src/edge/editor/EditorApp.ts` and `src/edge/pages/ownMaps.ts`, `magnetic/scripts/system/editor/editor.mjs`:
  `$.data.blocks.blockAimed` hides the library's tabs (`blockLayer.hidden`).
- `statenet/src/edge/http/text.ts`: `views.addToPart`, `views.noHandler`, `views.noLink`, `views.xrayEmpty`, `views.propertiesOf`, `views.removePart`,
  `inspect.placeInto` and `inspect.placeIntoHint` in en, de, fr and es.
- `docs/design/magnetic-show-views.md`: the layers and their constraint.
- No browser or e2e test covers the x-rays yet; they were checked in the editor (each layer, the aimed library).
