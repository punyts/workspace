# The editor as StateUI only

Status: designed 2026-12-17; stages 1 to 5 and 6a to 6x built.

Asked for on 2026-12-17, after the Boxes layer and the x-ray fixes were built as script in the edge:

> Everything needs to be driven by the stateui and MCP. Nothing should be baked into the edge's browser code except
> for running the entry point for stateui

then "write it up and build it".

## Where it stands

When this was asked for, the editor page (`/edit/<id>`) loaded StateUI's page bundle and host, then about 9,200 lines
of hand-written script from the edge (`shell.ts`, `inspect.ts`, `views.ts`, `screens.ts`, `code.ts`,
`browser/editorReads.ts`), which read and wrote the pages' state, fetched the edge's routes and drew the x-ray layers,
the Boxes layer and the inspector's overlays as raw DOM. That script is gone: the editor and the views on its canvas are
Magnetic's seed pages, and what they do is their logic. The edge ships the page bundle, the host and the boot, and no
script of its own: the person's settings are each page's logic too (6t). Every Magnetic page keeps only data in
`$.data` (6r, 6s).

## The rule

The edge's browser code is the boot: the page bundle, the host, and one call that mounts the editor document (as
`app-page.js` mounts every other page). Everything else is StateUI, changed through the MCP or the seed build that
runs its tools:

- What the editor shows is documents: Magnetic's seed pages, built by `magnetic/scripts/system`.
- What the editor does is the pages' logic: machines, rules, computes and effects. A read or write of the edge is a
  request effect on its route; a 409 is an effect's error, which a rule answers by reading again.
- What StateUI lacks is added to the StateUI libraries (a component, a command, a function catalog), never to the
  edge. A capability is general: it names apps, nodes, boxes and documents, not Magnetic.
- Pure reads of an app document (the layout tree of a screen, what a node may name, its handlers and links: today
  `statenet/src/edge/inspector/{viewInfo,editInfo,reads}.ts`) become catalogued compute functions in stateui-app,
  which any StateUI tool can use.

## What StateUI gains

1. **An app's document and boxes as state.** `embeddedApp` exposes the hosted app's assembled document
   (`document`, with its logic and uses) and the boxes of its nodes (`boxes`: path, rect, content box, flow, gaps,
   children), measured by the runtime's existing `watch` and `inspect` for the paths in its `measure` property
   (`screen` for every node of the screen shown). The host's `EmbeddedApp` gains `document(changed)` and
   `measure(paths, report)`; statenet's host answers them from what it already holds. Nothing reads layout outside
   the runtime.
2. **Overlays in an app's own pixels.** `embeddedApp` takes a node, `overlay`, laid over the hosted app in the
   app's own coordinates and scaled with it, so whatever is drawn there follows the app as the board pans and zooms,
   with no frame loop. A drawing there fills the card with its `height` token set to `100%` in the node's theme.
   The overlay reads the `embeddedApp`'s `boxes` by node reference (`#app.boxes`), also inside a list's row: a
   reference in a row template to a node of the row itself is kept by the mount and resolved by each slot against its
   own nodes, with the library the mount keeps for its store (`storeLibrary`).
3. **Boxes from records.** The overlay draws with `drawing` and `drawRepeat` (outlines, padding, gaps and tags from
   the `boxes` records), and places a node at a record's box with a placement bound as a whole (`<-placement`).
4. **Document functions.** The pure reads of an app document live in stateui-app's `@punyts/stateui-app/document`
   (not in `/core`, whose runtime package has a size gate) and are component functions of `embeddedApp`
   (`$.components.embeddedApp.functions.screenLayout`: the layout tree of a screen with containers, accepts, links and
   events, and its paths); `nodeInfo`, `nodeScope`, `screensOf` and `logicOf` follow in the stages that use them.
   Their inputs are the document from (1) and the component catalog (`/assets/editor-library.json`, read by an
   effect).
5. **The editor's own behaviour as general pieces**, built in the stages that need them: a property inspector
   component (a component's property schema shown as grouped fields bound two ways to a node), a document write
   effect with a held revision and an Undo stack in state, a placing machine (a library card dropped on an app's
   node), streaming reads (the chat's events), the address kept in state (`pushState`), and a context menu at the
   pointer.

## Stages

1. **Foundations**: (1) to (4) above, in stateui-app, stateui-components and statenet's host; the document functions
   moved out of `statenet/src/edge/inspector`.
2. **The layers**: Layout, Data and Logic x-rays and the Boxes layer as the screens board's composition (an overlay
   of the live card's `embeddedApp`), with the rail's layer buttons as its state. `views.ts` loses its layer code
   (`drawXray`, `drawBoxes`, the leads, `VIEWS_LAYERS_CSS`, `layers.css`).
   As built: `embeddedApp` reads the x-ray of the screen it shows itself (`xray`, `focus`, exposed `xrayView`), from
   `screenInfoOf` in `@punyts/stateui-app/document` and the shapes of the library its store was mounted with
   (`stateui-components/src/shared/embed/xray.ts`). The view is one record: the crumbs to the focused container, its
   head and lines, its children in its own flow (a container as a card with its children one level in, a part as a
   row) and, in Data and Logic, the screen's paths or units as chips; Layout gives each container a +. The board
   composes it as the old cards: a solid panel in the app node's overlay holding a `repeat` over `#app.xrayView`, a
   bordered focus panel, dashed cards for containers (their children through a nested `repeat`), round + buttons, and
   pencil and × tools (`magnetic/scripts/system/editor/screens.mjs`, `xray`). `repeat` is a new molecule that draws a
   template once per record at its own height, which a list's fixed-height virtual rows cannot; each node's `row`
   aliases its record, so a press carries it. The app node lays its overlay out at the board's zoom (`overlayZoom`,
   from the tile), so the x-ray's text keeps its size at any zoom. Its presses go to the board script through
   `SCREENS_HEARING` (`xcrumb`, `xifocus`, `xcfocus`, the part and pencil presses, the × and + presses, `xhunit`,
   `xiunit`, `xcunit`, `xlogic`, `xask`), which keeps the focus in the live tile and calls the shell. The leads between
   cards in Logic are not drawn; `layers.css` stays for the inspector until stage 4. Two library fixes came with it:
   the store keeps an alias made under an aliased parent at the parent's target (a list inside a board card links its
   body under the slot's alias), and a board passes its card height to its own lanes only (`--sui-recordlist-row`,
   reset in each record list's rows).
3. **Writes**: node, screen and view writes of the app as request effects with the held revision. `shell.ts` loses its
   write queue.
   Design: a request effect may name a `revision` (`{ at, from }`): the state path that holds the document's revision,
   and the field of an answer that carries the revision it left. Effects that name one path are document writes: they
   send one at a time in the order requested, a new request never aborts one sent (a cut-off write may still land),
   each is sent with `revision` read from `at` when it leaves, and an answer's `from` moves `at` on, never back. A
   refusal's error carries the route's answer (`value`) beside its reason and status, and is written before the status.
   The editor app declares three such effects over `$.data.writes.heldRevision`: `nodesWrite` (`/edit/{app}/nodes`),
   `screensWrite` (`/edit/{app}/screens`) and `viewsWrite` (`/edit/{app}/views/{what}`, the views' writes of the app:
   logic, locale, blocks, add, theme). Until stages 4 to 6 move the scripts, a script writes through them with
   `shell.send(kind, fields)`, which answers as fetch does (`ok`, `status`, `json()`). A request path holds one
   request, so the shell writes each once the one before it answered, and hears the answers from the panel, which raises
   its runtime's store changes as `stateui:change` on its element. The shell keeps the revision moving forward from the
   live view's documents. Code's part writes carry their part's own revision and go to their route after the page's
   writes before them. A write whose connection dropped is a failure like any other. The status lines stay each pane's
   until its script moves; the Undo stack moves with the inspector in stage 4, the only writer of its steps.
   As built: `revision` on `LogicEffect` (stateui-app `core/logic/types.ts`, `read.ts`, `effects.ts`), the refusal's
   answer on `EdgeFailure` (`core/route/edge.ts`, `request.ts`), tests in `core/logic/request.test.ts` ("document
   writes"); the editor's `writes` record and `WRITES_LOGIC` (magnetic `scripts/system/editor/editor.mjs`, whose pages
   now carry their logic, `pages.mjs`) and statenet's `EditorApp.ts`; `stateui:change` on a panel (statenet
   `src/stateui/browser/host.ts`); `send` and `written` in `src/edge/http/shell.ts`, used by `inspect.ts`, `views.ts`,
   `screens.ts` and `code.ts`; `lostWrite.ts` removed.
4. **The inspector**: selection, hover and placing over the live app as overlays; the properties as the property
   inspector component; the actions, links, Save a record and data sections as compositions over computes.
   `inspect.ts` is removed. It moves in four parts, each taking its share out of `inspect.ts`:
   - 4a **Selection**: the Select tool's layer over the live app is the board's composition. While the tool is Select
     or Place, the live card measures every node of its screen and its overlay holds a drawing that covers the app
     (the app gets no presses): one transparent rect per box, which raises `press` (select) and `hover`, and the
     outlines and tags of the selected and hovered nodes, with the hovered container's gaps and grid cells. Those
     come from `embeddedApp`'s `marks` (records naming node paths, with fields of their own) and what it exposes
     for them: `marked`, each mark with its node's box, and `markedLayout`, the gaps and cells of the marks that ask
     for `layout`. The Move tool is the board viewport's `hand`. The shield, the frame loop that followed the card
     and the overlay's DOM leave `inspect.ts`; placing moved to the board in 4d.
     As built: `marks`, `marked` and `markedLayout` on `embeddedApp` (stateui-components
     `src/shared/embed/marks.ts`, tests in `marks.test.ts`); the board's `inspect` drawing in the live card's overlay
     (magnetic `scripts/system/editor/screens.mjs`), clear so the app shows through, with tags and lines sized by the
     board's zoom; the rows' `noInspect` and `marks`, `markSelected`, `pickHover` and the Move tool's `hand` in
     statenet `src/edge/http/screens.ts`, its `pick` presses and hovers in `src/edge/screens/ScreensPage.ts`; the
     selection told to the board by `inspect.ts` (`markOnBoard`). The drawing stays under the Move tool, so the selection
     stays outlined while the board pans.
   - 4b **Properties**: `propertyInspector` (stateui-components, forms) draws a node's properties from its
     component's property shapes, in the groups text, settings, options, look and motion, each a disclosure, and each
     property by its shape: a switch, a choice of its `values`, a number, a text (or a text or a number), plural forms
     read only, a muted line for a value only a link sets. It takes `values`, `hide`, `choices` (a choice in place of a
     field, such as a link's screen), `notes`, `replace` (a node in place of a field), `linkable` (a link button per
     property) and `open`. A changed field writes `values` and raises `change` with `{ name, value }`, typed text once
     typing pauses; a link button raises `link` with `{ name }`; a group raises `toggle` with `{ group, open }`. The
     fields are drawn again only when what they are changes, so a field keeps the focus while its value is saved. The
     nodes it draws are resolved over their components' defaults with the store's library, and drawn again when a host
     writing the inspector's node again takes them away. The editor draws two: the texts above Data and Events, the
     other groups below them. A property still drawn by the script (a link being chosen, a linked or computed one, a
     link's screen, a text with translations) goes in through `replace` with its own ids, until 4c. Focusing a property
     after a link or an Unlink finds no field inside the component and does nothing until then.
     As built: stateui-components `components/composites/property-inspector/` and `src/shared/inspector/fields.ts`
     (tests in `fields.test.ts` and `test/composites/property-inspector.browser.test.ts`), its showcase example in
     stateui-mcp `showcase/examples/forms.json`; statenet `src/edge/http/inspect.ts` (`fieldsOf`, `onInspector`,
     `groupToggled`).
   - 4c **Sections**: name, actions, links, Save a record, data and translations as compositions over the document
     functions `nodeInfo` and `nodeScope`.
     Design: the editor's reads of an app document (`nodeInfo`, `nodeScope`, `appScope`, the computed values, Save a
     record and a node's translations) move from statenet's `src/edge/inspector` and `src/edge/locale` to stateui-app's
     `@punyts/stateui-app/document`; `/assets/reads.js` and the edge's routes import them from there. The editor page
     holds the selected part as data, `$.data.inspect`: its `info` (`nodeInfo`) and `scope` (`nodeScope`), written when
     a part is selected or read again (by the script until stage 6 gives the page the document to compute them from).
     Each section is a composition in the editor's seed bound to a view record that a compute makes from `info` and
     `scope` with a function of `propertyInspector` (`$.components.propertyInspector.functions.<section>View`). What a
     person does in a section is written as the section's `intent` by the composition's own `on` commands (a row's
     record through `$row`, a field's value through `from`); a second compute makes the write of an intent
     (`…functions.<section>Write`): the node write's operations, the operations that take it back and what Undo says,
     or the problem that keeps it from being made, in `$.data.inspect.write`. The inspector script sends that write
     as it sends its own (its Undo step, refusals, the part drawn before the server answers) and empties the intent; a
     problem is said in the status line. A section's state is its own record under
     `$.data.inspect`, so nothing is drawn by script and nothing is attached to the component's state from outside.
   - 4d **Placing and Undo**: placing a library card, moving a part, the Undo stack in state, the keys.
     Placing: while a component card or a part is being placed, the live card's `embeddedApp` is given `drop`
     (`{ kind: 'part' | 'records', move?, unit }`) and works out from its measured nodes `dropZones` (transparent
     rects tiling each container that takes children, inner after outer: bands between a row's or a column's children,
     the halves of a grid's cells, the whole area of an adhoc layout, one zone for an empty container),
     `dropSections` (the containers' outlines and tags) and, for the zone `dropAt` names, `dropTarget` and
     `dropLine`. The board draws them in the inspect drawing and hears a zone's `hover` (`dropAt`), `press` and
     `drop`; the script only makes the node write. A drawing shape raises `drop` when a pointer let go over it was
     pressed somewhere else, and a card being dragged lets go of the pointer and follows it on the window, so a card
     dragged from the Blocks modal lands on the zone under it. Moving a part is the inspector's Move button: the part
     is then placed like a card. Placing a theme, logic, a screen or a dataset with no records part shown keeps the
     script's zone layer until stage 6.
     Undo: the write effects keep the history (stateui-app's `LogicRevision` `history` and `step`): a request's
     `undo` field (`{ what, back }`, each write back an effect and its request) is not sent and makes the write a
     step of `$.data.writes.history` (`{ undo, redo, replayed }`, at most 20 steps). Writing `undo` or `redo` at
     `history.run` replays the step's writes; the inspector has no Undo and Redo buttons (owner, 2026-12-19: "Let's
     remove the undo/redo buttons here"), only the keys. A refused write, a write without a step or another revision empties both
     stacks. Setting writes, translations, logic units, placing (the page names the new node, so the step removes it)
     and moving (the step moves the part back before its old next sibling, with its old placement) are steps. The
     keys stay in the page script until stage 6, because the focus moves between the editor's app and the board's:
     Ctrl+Z and Ctrl+Shift+Z write `history.run` through `shell.stepHistory`; Delete, Backspace, Alt+Arrow and
     Escape are unchanged.
     As built: stateui-app `src/core/logic/effects.ts`, `types.ts` and `read.ts` (tests in `request.test.ts`);
     stateui-2d `src/drawing/svgRenderer.ts` and `canvasRenderer.ts` (`drop`); stateui-components
     `src/shared/embed/drops.ts` (tests in `drops.test.ts`), `embedded-app` and the card's drag; magnetic `scripts/system/editor/screens.mjs` and `editor.mjs`; statenet
     `src/edge/http/inspect.ts` (`commitDrop`, `freeKey`, `moveBack`, `historyChanged`), `history.ts`
     (`effectWrite`, `undoOf`; tests in `history.test.ts`), `screens.ts`, `views.ts` and `shell.ts`
     (`stepHistory`). The inspector's own layer, shield, overlay and the loop that followed the card are gone.
5. **The views**: Statenet, Theme, Logic, Locale and the side panel read and write through their pages' own effects.
   `views.ts` is removed.
   - 5a **Theme**. Asked for on 2026-12-18: "Let's move the theme to the side toolbar. We can select the themes that
     get included, set the default, and select the current theme used in the screens", then that the cards be apart
     from each other, raised, bigger, with light and dark versions, and "Anything that changes between dark and light
     need to show the alts". The Theme view is a diagram of separate raised cards, one layer at a time (themes,
     palettes, type, shape, spacing, elevation), that wrap without a scroller; a card opens a drill of one theme's
     parts. A card draws every colour role (accent, secondary, tertiary, neutral, success, info, warning, danger) with
     its on and soft colours, the twelve plain colours (surfaces, text, borders, focus, backdrop) and the eight data
     colours, each in light and dark, and its shadows on a light and a dark surface in each mode's own shadow colour.
     The cards and the drill are computes of stateui-components' `themeLayers` and `themeDrill` over the route's
     theme values (`themeLayers.ts` in statenet gives each theme's light and dark values). Themes moved from the
     Screens view to a palette button on the editor's rail: the Themes panel includes a theme in the app or takes it
     out, makes one the default, and picks the theme the screens show (`appThemes`, `appThemeWrite`); a refusal
     says the route's reason and the first problem it names. The theme route takes `facet`, `add`, `default`,
     `remove` and `delete` (a theme no app uses). The Preview and Code switch moved from the top bar to the live
     screen's card; the Code pane has a Preview button back. A person's copy of a Magnetic page reuses an earlier
     numbered copy of a part with the same body, and a remade copy deletes the parts its last copy made that nothing
     uses, so copies no longer pile up (the 26 `magnetic-<n>` themes were deleted).
     As built: stateui-components `src/shared/views/themeLayers.ts` (tests in `themeLayers.test.ts`); statenet
     `src/edge/theme/themeLayers.ts`, `ThemePage.ts`, `src/edge/server/viewRoutes.ts` (the theme actions),
     `src/stateui/application/copyAppParts.ts` (`earlierCopy`; test in `copyAppParts.test.ts`),
     `src/edge/pages/PersonPages.ts` (`sweep`), `src/edge/http/screens.ts` and `code.ts` (the card's switch);
     magnetic `scripts/system/editor/theme.mjs`, `editor.mjs` (the Themes panel, the Code pane's Preview) and
     `screens.mjs`. The theme org's duplicate shape, spacing and elevation facets were merged (stateui-mcp
     `scripts/themes`).
   - 5b **Locale** (owner, 2026-12-23: "Yes, do Locale"). The Locale page reads the app's texts and translations
     (`GET /edit/<id>/views/locale`) and draws them from the person's choices through computes of
     stateui-components' `localeView`, `localeAct`, `localeChange`, `localeSave` and `localeSaid`; its words are
     hidden texts of the page, so the page's locale translates them. A translation typed is saved 600 ms after typing
     pauses, as every row that differs from the app's in one change at the revision the page holds; the route writes
     it tree by tree, each write at the revision the last answered, so translations of a screen and the app node go
     together. A save refused for a conflict goes again once the revision moves on. Add, Remove (confirmed in a dialog
     for a language the app holds), the default language and Remove them are the page's rules and its change effect.
     The editor hands the page the app, the revision, the view shown, the way back and the language the board shows
     the app in, and keeps the revision, the language translated into (which the agent is told), the languages held
     unsaved (which the inspector's Translations offer) and what the page asks: Show on the board and Open the run
     page, which the shell's views block acts on. A re-read while the person types can drop the keystrokes after the save went out,
     a refused translation stays in its field, and Saved stays until the next save.
     As built: stateui-components `src/shared/views/localeView.ts` (tests in `localeView.test.ts`) and
     `src/functions/embeddedApp.ts`; statenet `src/edge/server/viewRoutes.ts` (`changeLocale`),
     `src/edge/locale/LocalePage.ts`, `localeRefusal.ts` (tests in `localeRefusal.test.ts`; `localeFields.ts` is
     gone), `src/edge/pages/ownMaps.ts`, `src/edge/http/views.ts` and `src/edge/editor/EditorApp.ts`; magnetic
     `scripts/system/editor/locale.mjs` (`LOCALE_LOGIC`), `editor.mjs` (`LOCALE_BOUND`) and `texts.mjs`;
     statenet-server `src/server/viewRoutes.test.ts` (two trees in one save).
   - 5c **Logic** (owner, 2026-12-23: "Yes, do Logic"). The Logic page reads the app's units and the screens' handlers
     (`GET /edit/<id>/views/logic`) and draws a card per unit in its lane through stateui-components' `logicView`. A
     card moved to the other lane by its button (`$row.runs`) or dragged on the board, and a unit deleted once a dialog
     confirms it, make a write (`logicWrite`) with its Undo step that the page hands the editor (its output to
     `$.data.writes.logicWrite.request`): the editor's own `logicWrite` effect sends it at the revision it holds and
     records the step, as its other writes do. A module's unit, or one that must stay on the server, is not moved: the
     line says why and the card goes back. New names the unit (`logicNew`) and asks the editor to open it at the side,
     as a card pressed does (`logicAsk`), which the side panel opens (5d) and lights in its lane (`logicChosen`).
     As built: stateui-components `src/shared/views/logicView.ts` (tests in `logicView.test.ts`) and
     `src/functions/embeddedApp.ts`; statenet `src/edge/logic/LogicPage.ts`, `src/edge/pages/ownMaps.ts`,
     `src/edge/http/views.ts` and `src/edge/editor/EditorApp.ts`; magnetic `scripts/system/editor/logic.mjs`
     (`LOGIC_LOGIC`), `editor.mjs` (`LOGIC_BOUND`, the `logicWrite` effect) and `texts.mjs`.
   - 5d **Statenet and the side panel** (owner, 2026-12-23: "Yes, do 5d", then "Yes, do the side"). Statenet's page
     reads the owner's tree (`GET /edit/<id>/views/graph`) when it shows, when the app moves on and when the side asks
     (`statenetAgain`), and draws it through stateui-components' `statenetView`: every part the app uses, six unused
     ones per branch and a pill for the rest, every part of the one branch opened, and the parts made this visit
     (`statenetMade`). It reads where the person left the view (`GET kept`) once a visit and keeps it again 500 ms
     after a pan or zoom ends; with none kept it fits the tree once laid out (`node-command fit` on `#canvas`). The
     tree's `select` brings the card chosen into view (`lookAt` with its box). `statenetPick` turns the card chosen
     into an ask (`statenetAsk`: open, close, or add from a card's +), or opens or closes a branch from its pill.
     `statenetSaid` says why the tree could not be read.
     The side panel's page hears `statenetAsk` and the Logic view's ask (`sideUnitAsk`, which the shell fills with the
     app scope the forms choose places from) through its embeddedApp's inputs. Its logic (`SIDE_LOGIC`) reads the tree
     (the graph route also answers the theme presets), and for what is opened the part (`GET part`), the state
     (`GET state`) or the logic (`GET logic`), as `sideReads` says; `sideShow` draws every section from them: a
     part's notes and buttons, its links, the + forms, JSON, a dataset's records, a model's fields, a connection and
     its endpoints, a logic unit as a form. A press is snapshotted with its argument, and `sideAct` turns it into the
     write it makes (the app's views routes at the revision the editor holds, a part's, the screens' or a new app),
     the question a removal asks first (a dialog) and what follows (close, read again, open what was made, go to the
     app made or the connection's page). `sideUnit` runs the unit forms: choose, add, move up, remove, JSON and back,
     and Save, which checks the expressions typed and hands the editor's `logicWrite` the unit with its Undo step; a
     refusal shows on its line, and a read after another writer moved the unit says it changed elsewhere. `sideSaid`
     says the line. The page hands back the card and unit it shows (`statenetSide`, `logicChosen`), the parts made,
     the stamp to read again, whether it is hidden (`sideHidden`, which shows `#sidePane`) and where the editor goes
     (`sideGo`: a screen, a theme, the Logic view, an app, the connections page, a URL, a part in the inspector).
     `views.ts` is removed. What only the page can do is a block of `SHELL_JS`: the view selector and layers, the
     editor's zoom over Statenet's and the Components view's canvas, what the side covers of Statenet's canvas
     (`statenetInset`), the scope for the forms, the board's language and acting on `sideGo` and the Locale view's
     asks.
     Limits: the card is brought into view before the side panel's inset reaches the page, and one branch is opened at
     a time.
     As built: stateui-components `src/shared/views/statenetView.ts`, `sidePanel.ts`, `sideUnit.ts`,
     `logicForms.ts` and `recordLabel.ts` (moved from statenet; tests beside each) and `src/functions/embeddedApp.ts`;
     statenet `src/edge/statenet/StatenetPage.ts`, `src/edge/side/SidePage.ts`, `src/edge/pages/ownMaps.ts`,
     `src/edge/http/shell.ts` (the views block), `src/edge/server/viewRoutes.ts` (`presets`) and
     `src/edge/editor/EditorApp.ts`; magnetic `scripts/system/editor/statenet.mjs` (`STATENET_LOGIC`), `side.mjs`
     (`SIDE_LOGIC`), `editor.mjs` (`STATENET_BOUND`, `SIDE_BOUND`) and `texts.mjs`; statenet-server
     `src/statenet/StatenetPage.test.ts` and `src/server/sitePages.test.ts`.
6. **The board and the shell**: tiles, fit, menus, the chat, share, mounts, the address and keys as the editor's and
   the board's logic. `screens.ts`, `shell.ts`, `code.ts` and the hearing tables and own maps are removed; the editor
   page is the boot.
   - 6a **The boot and the pages' inputs**, built before 5b to 5d (owner, 2026-12-23: "Boot and inputs first"), so the
     views move without new glue. The editor page carries the editor's data (the app's id, name and workspace) and
     writes it as changes the editor's logic hears once it is ready, as `app-page.js` does for every page. An
     `embeddedApp` binds data of the app inside to the editor's: `inputs` (a path inside to a path here, both below
     `$.data`) writes each value in when the app mounts and whenever it changes, `outputs` writes back what the app
     inside changes at a path; a value already there is not written again. The host's `EmbeddedApp` gains `write`,
     and a page statenet's host attaches gives `write` and `state` (what its own logic changed). The Theme page is bound
     so: it gets the app, its name, the revision, the view shown, the way back and the theme Statenet opens, and keeps
     the theme it shows in the editor (`themeChosen`); the shell takes a revision a page keeps in the editor. Its glue
     left `views.ts`.
     As built: stateui-app `src/dom/embed/types.ts` and `answer.ts` (`write`; test in `answer.browser.test.ts`);
     stateui-components `src/shared/embed/bindings.ts` (tests in `bindings.test.ts`) and `embedded-app` (test in
     `test/composites/embedded-app.browser.test.ts`); statenet `src/stateui/browser/host.ts` (`attachPage`),
     `src/edge/http/shell.ts` (`editorData`, `EDITOR_DATA`), `views.ts` and `src/edge/editor/EditorApp.ts`; magnetic
     `scripts/system/editor/editor.mjs` (`THEME_BOUND`) and `theme.mjs` (`rules.shown`, `rules.revised`).
   - 6b **The sheets**: Share (its links, whether the org may open the app, the team defaults, and the branches shared
     with people of the org), Mounts and feedback, and the Connections and Shared data panels beside the rail, as the
     editor's own logic (`SHEETS_LOGIC`). A sheet shown, or a panel opened, reads its routes as request effects; the
     sheets' functions draw what they answered (`shareRows`, `branchRows`, `mountRows`, `askRows`). A button presses
     through its `on` handler, which snapshots what the sheets hold; `sheetAct` makes the request of the route, the
     question a revoke asks first (a dialog), where the editor goes, or a line, and `sheetSaid` says the line once it is
     answered. The sheets' opening and closing became the editor's logic in 6e; and carries out what only
     a window does (`shellGo`: copy a link, open a page in a new tab, leave for the team defaults, ask the agent) until
     6f gave StateUI the window (copy, open, leave).
     As built: stateui-components `src/shared/views/editorSheets.ts` (test beside it) and `src/functions/embeddedApp.ts`;
     statenet `src/edge/http/shell.ts` (`teamDefaults` in the editor's data, `shellGo`) and `src/edge/pages/ownMaps.ts`;
     magnetic `scripts/system/editor/editor.mjs` (the `sheets` record, `SHEETS_LOGIC`, `shConfirm`, `shW_<word>`) and
     `texts.mjs`; magnetic `test/systemSeed.test.ts`.
   - 6c **The chat**: the messages, the agent's events, the agent use, the models, what the next request is about,
     Send, Stop and Continue. The agent's events are a streaming read since 6l. `chatFold` folds them into the conversation and `chatShown` draws it. A request typed,
     Continue, an idea of the blank app or a row's ask is `chatSent`; a rule keeps it with what the editor holds then,
     and `chatSend` makes the request of POST `/turns`, whose refusal the chat bar says. Stop and the agent use are
     request effects; the chips of what the next request is about are `chatFocus`. An `on` handler's value may now be
     the event's payload (`'$event'`), which the textarea's `send` and the chip list's `remove` hand over. The page keeps
     the app read again after a turn; the model kept in this browser became the logic's in 6f.
     As built: stateui-app `src/dom/on/commands.ts` (`$event`, test beside it) and `src/core/logicVocabulary.ts` (the
     logic's vocabulary, which the runtime's `core` may hold); stateui-components `src/shared/views/editorChat.ts` (test
     beside it) and `src/functions/embeddedApp.ts`; statenet `src/edge/http/shell.ts` and
     `src/edge/editor/EditorApp.ts`; magnetic `scripts/system/editor/editor.mjs` (the `talk` record, `CHAT_LOGIC`,
     `chW_<word>`) and `texts.mjs`; magnetic `test/systemSeed.test.ts`.
   - 6d **The frame and the choices**: the device and size, the turn, the zoom and fit, the Appearance sheet, the blank
     app's hint, the tools and the layers' buttons. `frameShown` settles the frame on a size its device has; the turn,
     the tools (`toolNow`, placing shown as Select) and the one layer on are fields their buttons set, which rules draw.
     The chat, the agent's activity and the hint are fields of the editor's data rather than panes the page writes: the
     agent working opens the activity, a debounced rule closes it 4 seconds after unless kept open, and `hintShown`
     says whether the hint shows. The Appearance sheet's menus show the look the page reports in use (`lookApplied`,
     `personaApplied`); one chosen otherwise is a request effect of POST `/settings/person`, whose answer the page
     applies (`lookGo`) and whose refusal shows the look in use again (each page's own logic since 6t). The page keeps
     the board's zoom (`zoomGo`) and the look applied; the frame and layers kept, and the home and open buttons, became
     the logic's in 6f. The tool and layer buttons are drawn by node id, since 6e.
     As built: stateui-components `src/shared/views/editorFrame.ts` (test beside it) and `src/functions/embeddedApp.ts`;
     statenet `src/edge/http/shell.ts`, `src/edge/editor/EditorApp.ts` and
     `src/edge/pages/ownMaps.ts`; magnetic `scripts/system/editor/editor.mjs` (the `choices` record, `FRAME_LOGIC`,
     `frW_<word>`) and `texts.mjs`; magnetic `test/systemSeed.test.ts`.
   - 6e **The address and the keys**: where the person is kept in state and the address, Back and Forward, the editor's
     keys, and zooming between the editor, the running app and the board. A sheet's button asks for it (`sheetAsk`):
     one sheet at a time, pressed again it closes; the Blocks modal's button, its close and a view other than Screens
     set `libraryOpen`, which a rule draws on the modal and its buttons by node id. `openShown` names what is open as
     the address does (`openNow`); the page keeps that in the address and history, and hands Back, Forward and a link's
     `?open=` to the logic (`openAsked`), which opens what it names and keeps the inspector. A key the page hears
     (`keyHeard`) picks a tool, zooms, opens a side panel or the Blocks modal; Escape closes the Blocks modal, else comes
     back to the page (`escapeAt`), which lets go of placing and the selection, then closes the chat. Kept in the page:
     the address's screen and board view (screens.js, 6h), the history itself, and zooming between the editor, the
     running app and the board, since the running app's page loads no editor.
     As built: stateui-components `src/shared/views/editorPlace.ts` (test beside it) and `src/functions/embeddedApp.ts`;
     statenet `src/edge/http/shell.ts`, `src/edge/editor/EditorApp.ts` and `src/edge/pages/ownMaps.ts`; magnetic
     `scripts/system/editor/editor.mjs` (the `place` record, `PLACE_LOGIC`); magnetic `test/systemSeed.test.ts`.
   - 6f **The window**: what only a window does, as StateUI any app may use. A logic effect may ask the window
     (`browser`): `clipboard` writes a text to the clipboard, `kept` keeps a value by key in this browser or reads it
     back; `navigate` with `tab: true` opens a page of the origin in a new tab. The host gives the adapters
     (`pageBrowser`, `pageOpen`, `pageLeave`), and an in-page runtime gets them only as the page itself
     (`RuntimeOptions.window`), so an app inside another reaches neither the clipboard nor what the page keeps. The
     editor's `WINDOW_LOGIC` copies Share's links (or shows one the clipboard refused), opens the running app on the
     address's screen (`screenAt`) and a page in a new tab, leaves for the board and the team defaults, and keeps the
     frame, the layers, the agent's model and the screens' mode: `keptReads` reads them once the app is known (the
     frame again when the window turns narrow or wide, whose device it starts on while none is kept), a rule keeps each
     change, and `keptModel` keeps the model while it is offered. Still the page's: the board's view kept per app and
     the hint shown once, which go with the board in 6h.
     As built: stateui-app `src/core/logic/types.ts` (`BROWSER_EFFECTS`), `read.ts`, `effects.ts`, `commands.ts`,
     `src/core/logicVocabulary.ts`, `src/dom/mount/requests.ts`, `logic.ts`, `types.ts`, `mountApp.ts`,
     `src/runtime/createRuntime.ts` and `page.ts`, test `src/core/logic/browserEffect.test.ts`; stateui-components
     `src/shared/views/editorPlace.ts` (test beside it) and `src/functions/embeddedApp.ts`; statenet
     `src/stateui/browser/host.ts` (`PanelApp.window`), `src/edge/http/shell.ts`, `appPage.ts` and
     `src/edge/editor/EditorApp.ts`; magnetic `scripts/system/editor/editor.mjs` (`WINDOW_LOGIC`); magnetic
     `test/systemSeed.test.ts`.
   - 6g **Code mode**: `code.ts` as the editor's logic. Each thing a person does in the pane (a part chosen, Stored
     or Expanded, typing, the cursor, Reload, Save) and each answer of the view route is an event that `codeStep` folds
     into what the pane holds: the parts listed, a draft per part read this visit, the part read or written now.
     `codeShown` draws it and makes the requests the list, read and write effects send (`GET` and `POST`
     `views/code`). The board's Code switch writes the editor's `codeMode`; entering opens the part the view was about
     (the theme chosen, the app's logic, the selection, the address's screen) and focuses the code editor, and leaving
     selects the node at the cursor (`goTo`). Format is the code editor's own command. A write's revision moves the
     editor's `heldRevision`, and that moving reads a part of the app shown here again, or marks an edited one changed
     elsewhere when what it was read from changed. A save no longer waits for the inspector's queued writes: one in
     flight on the same part answers 409, changed elsewhere.
     As built: stateui-components `src/shared/views/editorCode.ts` (test beside it) and `src/functions/embeddedApp.ts`;
     statenet `src/edge/http/screens.ts`, `inspect.ts`, `shell.ts`, `text.ts`, `src/edge/server/startEdge.ts` and
     `src/edge/editor/EditorApp.ts` (`code.ts` removed); magnetic `scripts/system/editor/editor.mjs` (`CODE_LOGIC`)
     and `texts.mjs`.
   - 6h **The board**: `screens.ts` as the board's logic. The board page (`magnetic-screens`) holds its own data and
     logic: each thing it hears (the screens listed, the frame, the areas the panels leave, the address, the settings, a
     card pressed or moved, the view, a pan, the menu, the Screens panel's asks, Escape, the screens route's answer, the
     view kept on the server) is a source that `boardStep` folds into what the board holds when it changed, since each
     unit runs once per chain. `boardShown` draws the cards, lanes, names, theme and menu from it, the panel's rows and
     status, and asks for the address (`go`, pushed for a choice, replaced for a view), the zoom, the screen to zoom
     into, a screens write (one at a time, through the editor's `screensWrite`) and the view kept. A rename lands before
     the list it changes; a refused write puts back what it changed. The editor binds the page (`BOARD_BOUND`): the
     Screens panel's presses are asks of the board (`boardAsk`), its settings are kept in this browser (`board` in
     `KEPT`), and the live card's Preview and Code are the editor's `codeMode`. Until 6q, `screens.js` only reads the
     screens from the live view's document, the frame and areas and the address into the editor's fields, moves the address, the zoom control and the live app as the board asks, relays the inspector's
     presses on the live card, and keeps `magneticScreens` (the live app and the cards' elements) for the inspector.
     As built: stateui-components `src/shared/views/boardView.ts` (test beside it), `editorPlace.ts` and
     `src/functions/embeddedApp.ts`; statenet `src/edge/http/screens.ts` (the board's script cut to the glue above),
     `text.ts`, `src/edge/screens/ScreensPage.ts` (no hearing), `src/edge/pages/ownMaps.ts` and
     `src/edge/editor/EditorApp.ts`; magnetic `scripts/system/editor/screens.mjs` (`BOARD_LOGIC`), `editor.mjs`
     (`BOARD_BOUND`, `BOARD_PANEL_LOGIC`) and `texts.mjs`; magnetic `test/systemSeed.test.ts`; statenet-server
     `src/screens/ScreensPage.test.ts`.
   - 6i **The selection**: what the inspector selects and what it shows of it. The editor's logic
     (`INSPECT_READ_LOGIC`) reads the part asked for (`inspectPath`) in the browser: `inspectRead` takes the live app's
     assembled document and part revision (`inspectLive`, which the page hands over with each document the live view
     gets and with each write it draws ahead of the server), the app's source (`/edit/<id>/source`, read again with each
     document while a part is asked for) and the editor library (`/assets/editor-library.json`, read once), and writes
     the node and what it may name (the sections' computes read them), the breadcrumb to its parent, the heading, the
     Style tab's tokens and theme, and the part outlined on the live card (`boardMark`). A crumb pressed
     (`inspectCrumb`) and a part a section names (`goTo`) select their part; a part asked for opens the inspector on its
     Properties tab, and another side panel in its place lets the selection go. A part the document does not hold
     shows as no selection, and is selected once it does (a part added, Undo of a remove). A write refused stamps
     `inspectAgain`, so the sections draw the part as it is. `inspect.js` asks for a part by setting `inspectPath`.
     As built: stateui-components `src/shared/views/inspectView.ts` (test beside it) and `src/functions/embeddedApp.ts`;
     statenet `src/edge/http/inspect.ts` (the selection's reads, the breadcrumb and `crumbs.ts` removed), `text.ts`,
     `src/edge/pages/ownMaps.ts` and `src/edge/editor/EditorApp.ts`; magnetic `scripts/system/editor/editor.mjs`
     (`INSPECT_READ_LOGIC`, `inW_<word>`) and `texts.mjs`.
   - 6j **The inspector's writes**: every change a person makes to the selected part is an ask of the editor's logic
     (`INSPECT_WRITES_LOGIC`, `inspectAsk`): a section's write (rules take each section's `<section>Write`), a
     property or the theme a property inspector raised, a part removed (Delete, or the Layout layer's ×) and the part
     moved before or after its sibling (Alt+Arrow, the order read from the live document). `inspectStep` queues them
     and sends them one at a time through the inspector's own write effects (`inspectWrite` for nodes,
     `inspectViewsWrite` for logic units and translations), the first write of a change carrying its Undo step; it
     reads each answer: Saved, or a refusal in the person's words by its code (a name taken, a link's screen or params,
     a link to nothing, an action on a linked event, a rule's path or expression, a translation's text, path or
     language; else the route's message), the rest of the change dropped, the part read again and what the fields typed
     dropped (the props inspector's `drop`). `inspectShown` gives the requests and what follows a write made: the
     selection let go of when the part removed held it, a list's row selected, a tab shown (a link chooser opened on a
     value the events write shows the Events tab), what the events and properties sections hold kept. Ctrl+Z and
     Ctrl+Shift+Z, Delete and Alt+Arrow are keys the shell hears (`keyHeard`: `undo`, `redo`, `delete`, `moveUp`,
     `moveDown`); Undo and Redo write the history's `run`. Escape stays the escape the editor's logic passes on. "Saved"
     now stays until the next status. Until 6q, `inspect.js` draws each node write in the live app before the server
     answers and takes it back when refused, opens a view or a logic unit a section asks for, and tells the shell the
     app changed.
     As built: stateui-components `src/shared/views/inspectWrites.ts` (test beside it) and
     `src/functions/embeddedApp.ts`; statenet `src/edge/http/inspect.ts` (the property, theme, remove, move, unit,
     translation and section writes and the keys removed), `shell.ts` (the keys), `history.test.ts`, `text.ts`,
     `src/edge/editor/EditorApp.ts`, `src/edge/locale/localeRefusal.ts` removed; magnetic
     `scripts/system/editor/editor.mjs` (`INSPECT_WRITES_LOGIC`, `WRITE_ROUTES`, `iwW_<word>`) and `texts.mjs`.
   - 6k **Blocks and placing**: the Blocks modal and placing are the editor's logic (`BLOCKS_LOGIC`). `blocksStep`
     folds the catalog read once the app is known (`GET /edit/<id>/components`, the layouts' panels first) and each
     library layer read the first time it is shown (`GET /edit/<id>/views/blocks`), the layer, group and words typed
     (`blocksSearch`, bound to the search box), a card pressed or grabbed, a drag let go and Cancel (fields the card
     and the button set, made a stamped `blocksAsk` by rules), Escape, the tool, the modal closed, what the board
     relays (a drop zone of the live card, a zone of the board, a + of the Layout layer) and its writes' answers.
     `blocksShown` ranks the cards (`rankLibrary`, moved from the page), draws the groups, the hint and the placing
     line, and asks the rest: the live card's drop zones (`boardDropping`) or the board's (`boardBlockZones`: the
     free area for a theme, a logic module or a dataset the screen shows no records for, the gaps between the cards for
     a screen), the tool, the modal open or closed, the part to select (a part placed is selected at once, as it is
     drawn before the server answers), a library screen or logic module asked of the agent (`chatSent`), and each
     write, one at a time: a part placed with its Undo step, or a dataset linked from the records part it was dropped
     on, through `placeWrite` (`POST /edit/<id>/nodes`); a theme, a dataset or an asset put to use through
     `blocksWrite` (`POST /edit/<id>/views/blocks`). A drag let go off a zone is kept until the drop that ends it,
     which may come after the drag's end. The board draws its block zones as a drawing over the canvas, each pressed or
     dropped on relaying `blockZone`; it knows its page's size from the area the editor hands it. Escape while placing
     or aimed is the Blocks' alone (`placingBusy`). The cards' icons the core set lacks reach the runtime's icons
     through the shell, since logic does not write `$.runtime`. The move of a placed part, which nothing started, is
     gone; so are the page's zone layer, `/assets/layers.css` and the page's copy of `rankLibrary` and the history.
     As built: stateui-components `src/shared/views/blocksView.ts` (test beside it), `boardView.ts` (the block
     zones, the page's size; test beside it), `inspectWrites.test.ts` (the link refusal's wording, moved from
     statenet) and `src/functions/embeddedApp.ts`; statenet `src/edge/http/inspect.ts` (the library, Blocks, placing
     and their writes removed; it draws `placeWrite` too), `screens.ts` (the `dropZone` and `xrayAdd` relays and
     `placing` removed, the page's size), `shell.ts` (the board layers, `showBlocks`; the Blocks' icons),
     `history.ts` (`HISTORY_JS` removed), `libraryRank.ts` removed, `linkChoices.test.ts`, `history.test.ts`,
     `text.ts`, `src/edge/server/startEdge.ts` and `src/edge/editor/EditorApp.ts`; magnetic
     `scripts/system/editor/editor.mjs` (`BLOCKS_LOGIC`, `bkW_<word>`, the card's and Cancel's `on`),
     `screens.mjs` (the zones drawing, `zone_<word>`) and `texts.mjs`; `e2e/fixtures.ts` (`zone`).
   - 6l **The agent's events**: a request effect may be a streaming read (`stream: true`, a `GET` with a `value`):
     the route answers `text/event-stream`, and each JSON object heard joins the list at `value`, numbered (`seq`,
     rising over the effect's later calls) and timed (`at`), the last 100 kept. The status is `loading` while the
     stream is open and `ready` once the route ends it. The page's request adapter (`fetchRequests`) asks for the
     stream and reads it (`readEvents`). The editor's logic opens `agentEvents` on `/edit/<id>/events` with the app,
     says it is disconnected when the stream ends or fails and opens it again 3 seconds after, and lets go of what it
     said once an event comes. `chatFold` folds the list as it did the page's inbox, the time of a message from `at`
     (24-hour, in the browser's time). The page no longer opens an `EventSource`; it keeps reading the app again when
     a turn ends, now by the conversation's count of turns done (`chatHeld.done`).
     As built: stateui-app `src/core/logic/types.ts` (`stream`, `MAX_STREAM_EVENTS`, the adapter's `heard`),
     `read.ts`, `effects.ts` (tests in `request.test.ts`) and `src/dom/mount/requests.ts` (`readEvents`; tests in
     `requests.test.ts`); stateui-components `src/shared/views/editorChat.ts` (test beside it); statenet
     `src/edge/http/shell.ts`, `text.ts` and `src/edge/editor/EditorApp.ts`; magnetic
     `scripts/system/editor/editor.mjs` (`agentEvents` in `CHAT_LOGIC`) and `texts.mjs`.
   - 6m **The keys**: the editor's keys are key bindings on its screen's root: each chord names the key it is
     (`keyPress`), which the editor's logic hears as `keyHeard`, as it did from the page (the tools V, H and S, the zoom
     keys =, -, 0 and 1, the Blocks A, the panels P, C and D, Undo and Redo, Delete and Backspace, Alt+Up and Alt+Down,
     Escape). StateUI passes a press made in an app inside another, which the inner app ran no binding for, on to the
     outer app, so the board's and the side's keys reach the editor; a binding's `$event` says whether the press was
     typed in a field (`typing`), and an Escape typed in one is the field's. Delete and Alt+Up or Alt+Down now take the
     key also with no part selected; Alt+Left and Alt+Right stay the browser's Back and Forward. The page's key
     handling and the board's forwarded Escape are gone; the zoom chords (Ctrl+Shift+= and Ctrl+Shift+-), which leave
     the page, move with the address (6n), and an Escape typed in the open Link chooser stays with the inspector (6p).
     As built: stateui-app `src/dom/on/keys.ts` (test `keys.browser.test.ts`), `dispatcher.ts` and
     `src/core/keys/keys.ts`; statenet `src/edge/http/shell.ts`, `inspect.ts`, `history.test.ts` and
     `src/edge/editor/EditorApp.ts`; magnetic `scripts/system/editor/editor.mjs` (`KEY_ON`, `rules.keyPress`,
     `rules.keyEscape`) and `test/systemSeed.test.ts`.
   - 6n **The address**: the editor's address (`/edit/<id>/screens/<name>?open=…#x,y,zoom`) is the editor's logic.
     StateUI gains an `address` browser effect, which reads the page's address and replaces it, pushes an entry with a
     value of the app's, or goes back, and the app event `address.moved`, which a page-mounted app hears on Back and
     Forward. A step compute (`addressStep`, held and next) reads the address once the app is known and opens what it
     names (`openAsked`), shows its screen (`screenAt`) and tells the board where to look (`boardAddress`); it then
     moves the address when a side panel or sheet opens or closes (an open pushes an entry, and a close right after it
     goes back), when the board asks (`boardGo`), and when a language is chosen (the Appearance sheet leaves the
     address). Ctrl+Shift+= and Ctrl+Shift+- are key bindings (`mod+plus`, `mod+underscore`) that leave the page by
     the leave adapter: for the running app on the screen picked, with the address's other parameters, and for the
     board of apps, whose address the page now hands the editor (`boardUrl`). The live app's runtime forwards its
     zoom chords to the page, which hands them to the editor as keys. The page script keeps only the running app's
     Ctrl+Shift+- back to the editor, where the editor is not mounted.
     As built: stateui-app `src/core/logic/types.ts` (`PageAddress`), `src/core/types.ts` (`APP_EVENTS`),
     `src/dom/mount/requests.ts` (`pageAddress`, test `requests.browser.test.ts`), `mountApp.ts` and
     `runtime-bundle/build.ts` (the core gate, 270,100 bytes); stateui-components `src/shared/views/editorAddress.ts`
     (test `editorAddress.test.ts`) and `src/functions/embeddedApp.ts`; statenet `src/edge/http/shell.ts`,
     `screens.ts` and `src/edge/editor/EditorApp.ts`; magnetic `scripts/system/editor/editor.mjs` (`ADDRESS_LOGIC`,
     `KEY_CHORDS`).
   - 6o **The canvas and the views**: the free area from the runtime's boxes, the zoom drivers, the placed pages, the
     Statenet inset and the view switch as the editor's logic. A panel gains `measure`: it keeps its own size and each
     shown child's box by its key in `boxes`, a runtime property logic reads as `#<id>.boxes`. The editor's stage
     measures (`#stage`), and `canvasShown` gives from its boxes and the view what the board and Statenet are handed
     (`boardArea`, `boardInset`, `statenetInset`, the side panel's box included), the frame the board draws, the
     zoom shown (the board's, Statenet's or the Components view's), each view's page shown alone (`#<pane>.hidden`),
     the chat's chips, the way back to Statenet, and the window's room (narrow, short, no model menu), which replaces
     the media queries. The flags that showed nodes through the own maps are rules on the nodes' ids now
     (`SHOWN_BY`), and the panes' flags are gone. The zoom asked (`zoomGo`) carries the view, and each canvas page
     runs it on its own `#canvas`; Fit on the board is its own ask. The view is kept per app in this browser like the
     frame; changing it closes the side and takes the Use tool. Back in Theme, Logic and Locale is the page's output
     `goBack`, so their hearing tables are empty. Where the side panel asks to go (`sideGo`) and the Locale view's
     Open the run page are rules. The Components view is bound like the others (`COMPONENTS_BOUND`) and reads again
     when shown or when the app moves on. The page script keeps for 6p the app scope the side's unit forms get, the
     board's language, and drawing the editor again after Statenet or the Components view write (all three are 6p's).
     As built: stateui-components `components/composites/panel/` (`measure`, `boxes`), `src/shared/views/editorCanvas.ts`
     (test `editorCanvas.test.ts`), `editorPlace.ts` (the view kept) and `src/functions/embeddedApp.ts`; stateui-app
     `runtime-bundle/build.ts` (the core gate, 270,500 bytes); statenet `src/edge/http/shell.ts`, `screens.ts`,
     `src/edge/pages/ownMaps.ts`, `src/edge/editor/EditorApp.ts` and the Theme, Logic and Locale pages' hearing;
     magnetic `scripts/system/editor/editor.mjs` (`CANVAS_LOGIC`, `SHOWN_BY`, `COMPONENTS_BOUND`), `common.mjs`
     (`zoomRules`, `backRules`), `screens.mjs`, `statenet.mjs`, `components.mjs`, `theme.mjs`, `logic.mjs` and
     `locale.mjs`; statenet-server `src/server/editor.browser.test.ts`.
   - 6p **The live app**: its documents and state, the node writes drawn ahead, the screens list, the revision held
     and the write plumbing, as the editor's logic and the host's messages. StateUI gains a `live` browser effect,
     which hands its request to the page's `LiveAdapter`. The host raises `message.live` (`LiveShown`: the
     document, its revision and the part's, the base, the language, the screen, whether a write is drawn) to the apps
     it mounts each time it changes, and answers their `live` asks (`liveAsk`): navigate, view (a mode the editor
     pins wins over the person's settings), draw a node write ahead (`drawWrite`, answered with the paths it added),
     undraw, follow a node's values and the data (`message.liveNode`, `message.liveData`, the data every 150 ms at
     most), and set a value in the running app only. `LIVE_LOGIC` holds the part's revision the writes carry
     (`liveRevision`), lists the screens (`boardList`), shows the board in the language chosen, draws an inspector
     or placing write ahead and lets it go when refused, follows the selected part for the State and Data tabs, sets
     an event's value in the running app, opens a unit with the app scope, and stamps `editorWritten` when the editor
     edits itself, Undo replays, or Statenet, the Components view or a turn writes, which draws the editor again.
     `window.magneticReads` and `/assets/reads.js` are gone; the page script keeps the Select tool's inspector, the
     Escape of the Link chooser and drawing the editor again.
     As built: stateui-app `src/core/logic/types.ts` (`LiveAdapter`), `src/dom/mount/requests.ts`,
     `src/runtime/createRuntime.ts` and `page.ts`; stateui-components `src/shared/views/editorLive.ts` (test
     `editorLive.test.ts`), `editorChat.ts` and `src/functions/embeddedApp.ts`; statenet
     `src/stateui/browser/liveAsk.ts` (test `liveAsk.test.ts`), `drawWrite.ts`, `host.ts`, `src/edge/http/shell.ts`,
     `screens.ts`, `inspect.ts`, `src/edge/server/startEdge.ts` and `src/edge/editor/EditorApp.ts`; magnetic
     `scripts/system/editor/editor.mjs` (`LIVE_LOGIC`) and `texts.mjs`; e2e `fixtures.ts` (`liveNode`,
     `selectedInfo`).
   - 6q **The shell removed**: the editor mounted as every page is; `shell.ts`, `screens.ts`, `inspect.ts`, the
     hearing tables and the own maps removed. `/edit/<id>` and `/apps/<id>` are `appPage` pages: the editor
     document (the person's own, else Magnetic's with a notice) or Magnetic's `magnetic-run` page, with the app
     beside it (`live`: its id, namespace, run, stream paths, grant, 3D chunk, language and the zoom chords it hands
     on), the placed pages by name (`pages`) and the facts the server knows written by path (`EDITOR_INPUTS`). The
     host raises `message.hostKey` to the page's app for a chord the live app took (the person's settings, raised
     here as `message.settings` at first, are the page's own logic since 6t). The editor's logic takes
     what the shell did: Escape's steps, the zoom chords, the inspector's tool, the settings menus, drawing the
     editor again by navigating, and the editor's icons through StateUI's new `icons` browser effect. The running
     page shows its hint once per browser (`kept`) and zooms out to the editor. The own marks of the pages compile
     to rules that set each marked node by its id.
     As built: stateui-app `src/core/logic/types.ts` (`icons`) and `src/runtime/createRuntime.ts`; statenet
     `src/stateui/browser/host.ts` (`read`, `event`, `message.hostKey`), `src/edge/http/appPage.ts` (`live`,
     `pages`, `whole`, `appPageOf`; test `pageScripts.test.ts`), `src/edge/editor/EditorApp.ts`
     (`EDITOR_INPUTS`, `ZOOM_KEYS`), `src/edge/pages/contracts.ts` and `src/edge/server/startEdge.ts`; removed
     `http/shell.ts`, `screens.ts`, `inspect.ts`, `raised.ts`, `history.ts`, `pages/own.ts` and
     `ownMaps.ts`; magnetic `scripts/system/run.mjs`, `editor/editor.mjs`, `editor/own.mjs` and `common.mjs`
     (test `systemSeed.test.ts`); statenet-server `agentRoutes`, `inspectRoutes`, `sitePages` and `statenet`
     tests; e2e `fixtures.ts` (`editorRead`), `screens.spec.ts` and `locale-view.spec.ts`.
   - 6r **Data is only data**: the editor's models keep records and facts (the app's id and name, the chat, the
     models, the personas), "$.data is only for data, not component settings" (owner, 2026-12-24). A component's
     setting is the node's own, read and set as `#id.prop`: the own marks' fields and every `no*`, `is*`, open and
     shown field leave the models, and a fact the page shows as a setting (no notice, a blank app, no personas) is set
     from the fact by a rule. The logic's working values (effect requests and answers, held writes, pending keys)
     move to a logic state branch beside `$.data`, which machines, rules and effects read and write and which no
     model or dataset describes (owner, 2026-12-24, choosing it over keeping them in `$.data` or on holder nodes).
     StateUI gains the branch: its path, the logic's targets and validation; it is never synced as data.
     As built: the branch is `$.work`, declared as `logic.work` (each working value by name, with the value it
     starts with; `ui_logic_write` sets one as `work.<name>`). The engine writes each at start where the state has
     none; both sides of a Full-mode app hold them, each its own: the host never syncs `$.work`. The editor's
     sources still write every field as `e('field')`; `pageSpec` splits the page by the data it names
     (`EDITOR_DATA`: the app's id, name, workspace, board address, language and editor id, its notice and whether
     it is blank, the team's defaults, the themes app, the chat's models and the person's personas). A field a node
     shows whole becomes that node's own property, each node that showed it holding a copy: a link reaches only what
     a component writes, so the others follow the first by a rule, and the first follows them when the property is
     one the person changes. Any other field is a working value, `$.work.<namespace>.<field>`, and a node that
     showed part of one is set from it by a rule. A field an embedded view binds (`inputs`, `outputs`) is always a
     working value, since a binding reaches only a path: a node that showed it whole follows it, and it follows the
     node when the property is one the person changes (`bindingsOf` takes `$.work` on the editor's side). The
     split rewrites every string of the page (the app node, the screens, the logic) but never a key, and refuses an
     `@id` that is also another node's id or key. No notice and no personas are rules over the facts; `notBlank`
     is gone. Of the 21 namespaces, five models remain, and `EDITOR_INPUTS` names only data. The embedded views'
     own `$.data` paths (Screens, Statenet, Theme, Components, Logic, Locale, the side) are split in 6s.
     Files: stateui-app `src/core/logic/{types,read,engine,side}.ts`, `blueprint/read.ts`, `errors/catalog.ts`
     (`SUI-LOGIC-PATH`), `dom/mount/{mountApp,types}.ts` (tests `logic.test.ts`, `runs.test.ts`); statenet
     `src/stateui/application/use-cases/WriteLogic.ts`, `infrastructure/mcp/{logicTools,guide}.ts`,
     `src/stateui/browser/host.ts`, `src/edge/editor/EditorApp.ts` and `src/edge/server/startEdge.ts`; magnetic
     `scripts/system/editor/split.mjs`, `common.mjs` and `editor.mjs` (test `systemSeed.test.ts`);
     statenet-server `agentRoutes`, `inspectRoutes` and `statenet` tests; e2e `fixtures.ts` and
     `screens.spec.ts`.
     The stage 6 review fixed: the split missing the app node and the bindings; browser effects without `runs`
     going to the server, and a frame runtime getting the window's adapters (stateui-app `side.ts`,
     `createRuntime.ts`, `requests.ts`); an embedded app writing its outputs before its inputs, which reset the
     views' revision, and deletions and a new `outputs` not crossing (stateui-components `embedded-app`); a panel's
     `measure` reading the light DOM (`panel`); a translation change refused part way leaving the page behind
     (statenet `viewRoutes.ts`); the run page's zoom key firing once; a connection's typed secret kept in the
     side's data. Cleared after 6x (asked for on 2026-12-26: "Clear the leftovers"): the side lets go of its `act` once
     a write is answered or refused (emptied, so `sideAct` asks for nothing more), so the secret it sent is held no
     longer; `pageBrowser` keeps a page's values under the page's name (`AppPageOptions.page`, `data-page`), so
     one page of the origin reads none another kept; the 164 texts of `text.ts` no source named (656 entries in four
     languages) are gone. statenet-server's `editor.browser.test.ts` drove the removed shell; it was removed in the
     full verification (its cases are in the e2e specs).
     The full verification fixed: every field raises `leave` when the focus leaves it (stateui-components
     `field.ts`), and the Locale view saves a translation then, in the language it was typed in, never one in a
     language being removed (`localeView.ts`, `locale.mjs`); a save refused as stale reads the app again and goes
     once more on that read; a refused default shows the app's again; the address drops `?locale` once the board
     goes back to the app's language (`editorAddress.ts`); logic runs on the writes a language switch makes, so
     word computes follow it (stateui-app `dom/mount/logic.ts`); the board stays on the address's screen
     (`boardView.ts`); the run page takes the screen its app shows first and keeps the address on the screen shown
     (`run.mjs`); the Blocks cards wait for their icons; the logic forms keep a held choice and the side keeps a
     typed name; the inspector reads its source again on each held revision (`editor.mjs`), and the Locale view
     saves no row only drawn again from a read (`localeView.ts`); a Full-mode app's browser logic skips a synced
     write at a `@transient` path (a button's `pressed`), which another window made or the authority held at connect,
     so a page loaded again saves nothing twice (stateui-app `dom/mount/logic.ts`). The e2e specs read the page app
     (`#page-app`, visible matches) and the side's `Saved` line.
   - 6s **The other pages' settings**: the views on the editor's canvas (Screens, Statenet, Theme, Components,
     Logic, Locale, the side) and Magnetic's other pages (home, orgs, connections and the rest, about 1,000 fields)
     name their data and split as the editor does.
     As built: a page's data is what the edge writes into it (`magnetic/scripts/system/pageData.mjs`): the fields of
     its own record that statenet's page writers fill (`homeData`, `AdminApp`, `OrgApp`, `startEdge`'s run page, …)
     and, whole, each namespace that is a list of records. `splitPage` (`editor/split.mjs`) applies `splitState` to a
     built page (its home, screens, logic, sample and the state writes of its `views`), and `SYSTEM_PAGES` splits each
     page that names its data. The canvas views name none: the fields the editor binds into them are working values
     of their logic (`splitState`'s `bound`), and `editor/pages.mjs` keys the editor's `inputs` and `outputs` by where
     each field went. A namespace the logic names whole (the side's `sideShow` writes `part`, `form` and the rest whole)
     stays one working value, `$.work.<ns>`. Fifteen view models and their bindings are gone; of the other pages, 133 fields left `$.data`.
     The `no*` and `has*` flags the edge wrote are rules over facts since 6u, a page's tab since 6v, and the last flags since 6w. Which properties a component writes comes from the
     catalog (`writtenOn`, `written`, `exposed`), and a node that shows part of a working value its component writes
     sets it back by a `heard_` rule, so a panned viewport (`x`, `y`, `zoom`, now all `writtenOn: change`) reaches the
     view the editor keeps. StateUI gains what the views need: an embedded app's bindings take `$.work` on either side
     and follow both branches of the app inside (stateui-components `shared/embed/bindings.ts`,
     `embedded-app.controller.ts`); a runtime's `write` and `change` messages take `$.work`, which a host never syncs
     (stateui-app `runtime/validate.ts`); a write below a branch the app holds none of yet is written with its parents
     (`core/state/setWithParents.ts`, used by `runtime/createRuntime.ts` and `dom/embed/answer.ts`); and the logic's
     start fills each value an object of working values lacks (`core/logic/engine.ts`). A row's typed value stays in its
     list's own items, which no rule hears, so the rules that act on it read the list there: the Locale grid
     (`#localeRows.records`), the side's lists (`#sdRecord`, `#sdRecords`, `#sdFields`, `#sdUnitLines`), the Logic
     board (`#lgLanes`, read back by `rules.moved` when a card's button moves it) and the Components view's try
     settings (`#ctSettings`, by `rules.trialTyped`). The Locale view's rules read the typed translations there too, and a refused default language is set back from the
     read in the same rule, since a rule runs once per chain. The core runtime package's gate is 281,000 bytes with
     the theme presentations (`theme-presentation.md`). Tests: magnetic `test/systemSeed.test.ts`; statenet-server `ScreensPage.test.ts`,
     `StatenetPage.test.ts`; stateui-app `setWithParents.test.ts`, `validate.test.ts`, `logic.test.ts`,
     `answer.browser.test.ts`; stateui-components `bindings.test.ts`.
   - 6t **The settings script removed**: `settingsScript.ts` (`/assets/settings.js`) heard the person's settings
     stream, set the page's mode and motion, loaded the page again for a new language, wrote a menu's choice and told
     the other tabs of a persona switch on a `BroadcastChannel`; `app-page.js` passed it all on as
     `message.settings`. Asked for on 2026-12-25: "Move settingsScript.ts into StateUI".
     As built: each page of a signed-in person that runs an app (Your apps, the apps board, the running app and the
     editor) has the settings as its own logic (`magnetic/scripts/system/settingsLogic.mjs`): a streaming read of
     `/settings/person/events`, opened at start and again 3 seconds after it ends; the settings in use shown in
     `$.theme.active` and the page's menus, and in the live app beside it through the `live` effect's new
     `settings` ask (statenet `stateui/browser/liveAsk.ts`: a mode an app pinned still wins, and the page's
     `data-mode` and `data-motion` follow); a new language loads the page again through the `address` effect's new
     `reload`; a menu's choice other than the settings in use is a POST of `/settings/person`, and a refusal shows
     the settings in use again. The edge ends every settings stream of the person when a page switches the persona,
     so each page opens it again with its browser's cookie, which replaces the `BroadcastChannel`. StateUI's logic
     may now watch and set `$.theme.active` and `$.locale`, the app's look and language, as a linked picker does,
     never the theme's tokens (stateui-app `core/logic/read.ts`, `dom/mount/logic.ts`). The `live` ask's `settings` is
     answered on a page with no live app too, so Your apps and the apps board keep the page's `data-mode`. `stateuiHost.view` and the page option
     `settings` are gone. Tests: stateui-app `logic.test.ts`; statenet `pageScripts.test.ts`; statenet-server
     `agentRoutes.test.ts` (the streams ended on a persona switch); e2e `personas.spec.ts`, `profile.spec.ts`,
     `home.spec.ts`.
   - 6u **The flags as rules**: the edge wrote 35 `no*` and `has*` flags into the pages' data (whether a line, form or
     list shows), settings of nodes rather than data. Asked for on 2026-12-25: "Move the no/has flags into rules".
     As built: each page computes its flags from the facts of its data by rules that run at start and whenever a
     fact changes (`magnetic/scripts/system/facts.mjs`: `factRules`, with `blank`, `none` and `some` for a text and a
     list), and the split makes each flag the setting of the node it hides (`#id.hidden`). The org pages' title line,
     notice and error show while each has text, so a refusal sets the error and clears the notice; the home page's
     persona menu, billing's packs, a connection's secret and endpoints, Shared with us, a support view's data, and
     the org page's forms, lists, SAML lines, invite link and SCIM token follow their facts. Where no fact was data,
     the edge now writes the fact: the org page's `ssoAvailable`, `scimOn` and `scimMember` (statenet
     `edge/orgs/OrgApp.ts`). Tests: magnetic `test/systemSeed.test.ts`; statenet `HomeApp.test.ts`; statenet-server
     `orgSettings.test.ts`, `scim.test.ts`, `billing.test.ts`, `sharedData.test.ts`; e2e `orgs.spec.ts`,
     `billing.spec.ts`, `connections.spec.ts`, `data.spec.ts`, `share.spec.ts`, `home.spec.ts`, `personas.spec.ts`.
   - 6v **The tab as a rule**: the edge wrote the tab a page shows into its data (Your apps' `tab` and `tabNow`, the
     org and admin pages' `section`). Asked for on 2026-12-25: "Move the page tab into rules".
     As built: the edge writes the fact `opensOn`, the tab the page opens on (the one the person last showed on Your
     apps, the section of the change made or of the address on the org and admin pages), and a rule shows it
     (`factRules`), so the tabs' `active` is the node's own setting. Your apps keeps a tab the person shows that is
     not `opensOn` and moves `opensOn` to it, which replaces `tabNow`. Tests: statenet `HomeApp.test.ts`;
     statenet-server `sitePages.test.ts`, `orgSettings.test.ts`, `admin.test.ts`; e2e `home.spec.ts`, `orgs.spec.ts`.
   - 6w **The last flags as rules**: the org page's `notBuilder`, `scimIsOn` and `scimIsOff` and the data page's
     `noRightsLine` (a text that was empty to hide its line). Asked for on 2026-12-25: "Move the remaining flags into
     rules". As built: the edge writes the fact `builder`, and rules compute `notBuilder` from it and SCIM's switch from
     whether the page has a token (`scimCounts` as served, `scimToken` once made), so making a token no longer sets the
     flags; the no-rights line is always its text and hides while `$.data.rights` has records. `isOrg` (the workspace is
     an org's) and the admin page's `statusNow` (the filter the server chose) are facts the logic reads, and stay.
     Tests: statenet-server `orgSettings.test.ts`, `scim.test.ts`; e2e `orgs.spec.ts`, `data.spec.ts`.
   - 6x **The views read the app's document in the page**: `GET views/locale`, `GET views/code` and the units of
     `GET views/logic` read only the app's own document, which the page already holds. Asked for on 2026-12-26: "Audit
     the view routes", then "Move them". As built: `GET /edit/<id>/source` carries `code`, the stored themes, modules
     and models (with their bases) the app uses, each at its revision (stateui-app's `editorCodeFor`). The page reads
     the Locale view (`localeInfo`), the Logic view's and side panel's units, handlers and screens (`logicInfo`), and
     the Code pane's list and parts (`codeParts`, `codePart`) from the live document, the source and the editor
     library, through the embedded app functions `localeRead`, `logicRead` and `codeAnswers`. `GET views/logic`
     answers only what the server holds: the app's revision, the trace's failures, the connections and the functions; `GET views/locale`
     and `GET views/code` are gone, their POSTs stay. The Code pane reads the source again after each write and in Code
     mode with each live document, and a part read waits for a source at the revision a write answered (`min`). The
     graph, part, theme, components, previews, blocks, kept and state reads stay routes: they read workspace, server or
     library data. Tests: stateui-app `viewReads.test.ts`; stateui-components `views/viewReads.test.ts`,
     `editorCode.test.ts`; statenet-server `viewRoutes.test.ts`, `blocksRoutes.test.ts`; e2e `inspector*.spec.ts`,
     `locale-view.spec.ts`, `logic-forms.spec.ts`, `views.spec.ts`, `editor.spec.ts`.

## Rules and Constraints

- The edge ships no editor behaviour to the browser: only the page bundle, the host and the boot. A review of a
  change to `statenet/src/edge/http` that adds browser script is a refusal.
- stateui still never reads layout: boxes come from the runtime's `watch`, as messages.
- The server stays the authority (`editor-browser-first.md`): writes go to the edge's routes and are checked there.
- Capabilities added to StateUI are general and documented in the libraries' READMEs; Magnetic's seed uses them as
  any app would.

## Decisions

- Everything in the editor is StateUI changed through the MCP; the edge's browser code only boots StateUI (owner,
  2026-12-17).
- `$.data` holds only data, never component settings (owner, 2026-12-24); the logic's working values go to a logic
  state branch (owner, 2026-12-24).
