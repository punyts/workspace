# StateUI features for Magnetic's remaining pages

Status: built 2026-12-01 (key bindings, logic node commands, templated texts), and 2026-12-02 (key release
bindings, plural forms, Space-held panning on the screens board); the larger gaps are recorded below, not built.

Asked for on 2026-12-01: "Continue through as much as you can without me." The remaining step-6 pages (the Your apps
boards at `/orgs`, the editor shell and views, the screens board, the inspector) were blocked by three kinks in
[stateui-mcp-kinks.md](stateui-mcp-kinks.md): no key bindings, logic cannot run a component's commands, and locale
texts cannot be filled from data. This doc designs those three and lists every other thing the page scripts do that
StateUI lacks.

## The design

### Key bindings
A key binding is an `on` entry whose event is `key.<chord>`, on the app node, a screen root or any node:
`"on": { "key.mod+plus": { "command": "zoomIn", "target": "#board" } }`. No new document key; the existing `on`
validation, commands, targets and `$.raised` recording apply.

- A chord is modifiers then one key, both from closed lists (`stateui-app/src/core/keys`). Modifiers are written in
  the order `mod`, `ctrl`, `meta`, `alt`, `shift`; `mod` is Ctrl, or Cmd on Apple systems. Keys are `a`–`z`, `0`–`9`,
  `f1`–`f12`, named keys (enter, escape, space, tab, backspace, delete, insert, home, end, pageup, pagedown, up, down,
  left, right) and character keys (plus, minus, equal, comma, period, slash, backslash, semicolon, quote, backquote,
  bracketleft, bracketright, question).
- A character key and a digit name no `shift`: the character already says whether Shift was held, and layouts differ
  (Magnetic's Ctrl+Shift+= is `mod+plus`). `tab` and `shift+tab` are refused: they move the focus.
- Scope: a press runs the binding of the focused node, else of its ancestors up to its root (a screen root or the app
  node), then the app node. With nothing focused it runs on the current screen's root, then the app node. A page app
  (not embedded) also hears presses made on the body.
- Text input: while the person types in a field (a text input, textarea, select or editable content) only `escape`,
  the f-keys and chords with `mod`, `ctrl`, `meta` or `alt` fire, and never a field chord (`mod+a/c/v/x/z/y`,
  `mod+shift+z`, `mod`/`alt` with arrows, backspace or delete). Composition (IME) presses never fire.
- A binding that ran stops the browser's default for that press, and no other app on the page runs one for it.
- Logic hears a key that no node binds when a trigger names `$.raised.app.key.<chord>`: the runtime records those
  chords at the app node.
- Key release: an `on` entry `keyup.<chord>` runs when the chord's key is released, with the same chords, scope,
  typing rules and `SUI-ON-KEY` check; the chord is read from the modifiers still held then. Logic hears an unbound
  release at `$.raised.app.keyup.<chord>`.
- Accessibility: `$.runtime.keys` lists every binding of the app and its screens (`{ key, label, aria, path }`, the label
  in the platform's form: `⌘+` or `Ctrl++`, and `release: true` for a `keyup.` binding), for a help screen or a command
  palette; the element of a node that holds bindings (not the app node or a screen root) carries `aria-keyshortcuts`.

What Magnetic's page scripts do with keys today, and how each maps:

| Script behaviour | Binding |
|---|---|
| Your apps boards: Ctrl/Cmd+Shift+= and Ctrl/Cmd+Shift+- zoom, + − 0 when the board is focused | `key.mod+plus`, `key.mod+minus` on the screen running the viewport's `zoomIn`/`zoomOut`; the viewport keeps its own + − 0 |
| Editor tools: v, h, s, =, -, 0, 1, a, p, c, d | `key.v` … on the editor screen root, each a `set` of the tool or a command |
| Escape closes the open layer, then clears the selection | `key.escape` on the layer node and on the screen root; the nearest one runs |
| Undo and redo | `key.mod+z`, `key.mod+shift+z` (outside fields) running `undo`/`redo` |
| Alt+arrows nudge the selection | `key.alt+left` … (outside fields: `alt` with arrows is a field chord) |
| Delete removes the selection | `key.delete`, `key.backspace` |
| Space held to pan | `key.space` and `keyup.space` on the screens board's canvas, each a `set` of the viewport's `hand` |

### Logic running component commands
A machine or rule runs a node's command with the logic command `node-command`:
`{ "command": "node-command", "target": "#board", "name": "fit", "value": "$.data.box" }`.

- `target` is `#name` or a `$.app`/`$.screens` node path; `name` must be one of the commands the component declares in
  its state.json `commands`, checked at validation (`SUI-LOGIC-NODE-COMMAND` lists the ones it has); `value` is
  resolved like any logic value.
- It runs after the transition commits, through the dispatcher's `command`, the same dispatch the `on` handlers use,
  so a failure is the same `SUI-RUN` report.
- A unit with a node command must say `"runs": "browser"`: absent is the server in a Full-mode app, where no node is
  shown (`SUI-LOGIC-RUNS`). It may be an `onLoad` command, so a board fits at start.

### Templated texts
A content text holds named placeholders: `"_text": "{used} of {limit:integer} parts"`. A placeholder is `{name}` or
`{name:format}`, formats from a closed list: `text`, `number`, `integer`, `percent`, `date`, `dateTime`, `time`,
`language`. Values come from state and are formatted with `Intl` in the language of `$.locale`; the text evaluates no
expression, and a value is written as text, never markup. A missing value is empty; a brace that opens no placeholder
(including `{{`) is kept.

- The `text` component takes `values` (an object, usually linked: `"<-values": "$.data.usage"`) and fills its text into
  the runtime property `filled`; without values it shows `_text` as it is.
- Logic and expressions fill a text with `fill(text, values, locale)`, so a rule can compose a text for any component.
- A language overlay must keep the base text's placeholder names, in any order (`SUI-LOCALE-FIELDS`), and may name
  only formats in the list. The texts in `magnetic/src/http/text.ts` can then become locale parts filled from data.
- Plural forms: a text may be one text per form, `"_text": { "one": "{count} part", "other": "{count} parts" }`, forms
  from the closed list zero, one, two, few, many, other, `other` required (`SUI-STATE-FORMS` otherwise). The value
  named `count` among the `values` chooses the form by `Intl.PluralRules` in the language of `$.locale`; a form the
  text lacks, or no numeric count, gives `other`. A count is a value like any other, so `{count}` shows it. A
  property takes forms when its shape says `pluralForms: true` (the `text` component's `_text`).
- A translation of forms gives exactly the forms its language uses (de: one, other; es and fr: one, many, other), and
  the translated base text those of the document's language, with the same placeholders across the forms
  (`SUI-LOCALE-FIELDS`). A switch of language merges overlays into the content, so a form one language has and the
  next lacks would otherwise stay behind.

## Rules and Constraints
- Key names, modifiers, text formats and the logic commands are closed lists; a document names nothing outside them.
- No expression is evaluated from a text, and no value reaches `innerHTML`.
- A binding never takes Tab or Shift+Tab, and never fires a field chord while the person types.
- `stateui-app/src/core` stays DOM-free: chords, labels, bindings, `fillText` and validation are there; listening for
  presses is in `dom/on/keys.ts`.
- A node command runs only commands a component declares, only in the browser, and only after its transition commits.
- The frame `core` runtime package stays under its gzip gate (`CORE_GZIP_LIMIT`, 242,000 since logic left `core`;
  240,519 bytes after key release and plural forms).
- Plural forms are chosen only by `Intl.PluralRules`: no exact-number forms (`=0`), and the form list is closed.

## Other gaps in the page scripts
Built here: key bindings and key release bindings, node commands, templated texts (with the `language` format and
plural forms).

Recorded, not built (large):
- Fit into the free area beside open panels: the viewport has `inset`, but no logic keeps it in step with panel sizes.
- "Most in view" tile and layers that follow cards each frame: both read layout, which stateui never does.
- Inspector hit-testing, overlays and drag-move over the edited app.
- Chat streaming over EventSource.
- A write queue with lost-write checks beside the sync client.
- Clipboard copy as a general command (only `codeBlock` has `copy`) and opening a link in a new tab.
- A context menu at the pointer position.
- Board theme sizes computed from the frame size and zoom.
- History `pushState` and the hash for in-page state.
- A `currency` format (it needs a currency code beside the value).
- Owner locale texts (`ownerLocale.ts`) match texts by their words, one string each; plural forms are matched form by
  form, so an owner translation cannot add the forms its language has beyond the base text's.
- A server-run (Full-mode) rule that writes a node's theme does not reach the page: the apps board's height rule
  runs in the browser instead (`runs: 'browser'`).
- A theme value cannot be templated (`{{ }}` in a theme is `SUI-THEME-VALUE`), so a size from data goes in by a
  `set` rule.
- Layout reads in logic: the apps board centres the selected card on the box the server computes from the grid
  (320 by 120), while a card renders about 71px tall, so the centred card sits about 25px low.
- The view transition between levels (a card grows into the editor, `view-transition-name` on the selected card):
  a document cannot name a view transition, so the apps boards lost it; `e2e/apps.spec.ts` lost its test.
- Space pans the screens board only while the focus is in it (after a press on the canvas or a card): the board is
  an embedded app, which hears only presses made in it, so with nothing focused or the focus in the editor's panels
  Space does nothing. The Move tool (h) still pans through the inspector's shield, not the viewport's `hand`.
- Plural texts in the inspector: an editor for plural forms is not built. The Text field of a text that holds forms is
  read only, shows the forms on one line, and says to edit them in the Locale view.
- Deselect on a press on the empty canvas: the board no longer clears the selection, since no event reaches logic
  for a press on the viewport's background.

What stayed as scripts after step 6 (2026-12-01), each for gaps above; the pages themselves are apps of the system
seed:
- `magnetic/src/http/shell.ts` (the editor shell): chat streaming over EventSource, the write queue, layers that
  follow cards, fit beside open panels, the context menu and `pushState`.
- `magnetic/src/http/views.ts` (the views on the canvas: statenet, theme, logic, locale, side): the write queue with
  lost-write checks, clipboard copy and opening a link in a new tab.
- `magnetic/src/http/screens.ts` (the screens board): board sizes from the frame size and zoom, and layers that
  follow cards.
- `magnetic/src/http/inspect.ts` (the inspector): hit-testing, overlays and drag-move over the edited app.
- The apps boards (`/orgs…`) have no script: key bindings, `node-command` and the server's data cover them.
  Zooming in goes to the selected card, else the first (the "most in view" card read layout); `mod+underscore`
  zooms out, since a held Shift makes `-` an `_`.

Already covered by StateUI: `localStorage` preferences (instance and persona data), debounced saves (logic
`debounce`), `confirm()` (`actionConfirm`, `confirmDialog`), `matchMedia` (breakpoints).

## Decisions
- Plural forms: a content map per form (`_text: { one: "{n} part", other: "{n} parts" }`) chosen by a `count` value,
  with per-language rules from `Intl.PluralRules`; built now (owner, 2026-12-02). Built 2026-12-02: the count is the
  value named `count`, so the owner's `{n}` is written `{count}`.
- Key release: `keyup.<chord>` events in the same closed lists, and Space-held panning in the editor shell; built now
  (owner, 2026-12-02). Both built 2026-12-02: the panning is bindings of the screens board's canvas.
- The `core` gate was raised by 5,000 bytes for these features; logic has since left `core`
  (stateui-runtime-packages.md), and the gate is 242,000.

## As built
- stateui-app:
  - `src/core/keys/keys.ts`: the chord lists, `chordProblem`, `chordsOf`, `firesWhileTyping`, `chordLabel`,
    `ariaShortcut` and `keyBindings`.
  - `src/core/on/validateOn.ts`: `SUI-ON-KEY`.
  - `src/dom/on/keys.ts`: `listenForKeys`, `isTyping` and `markKeyShortcuts`.
  - `src/dom/on/dispatcher.ts`: key scope and `command()`.
  - `src/dom/on/raised.ts`: `raisedKeyEvents`.
  - `src/dom/mount/mountApp.ts`: `$.runtime.keys`, `aria-keyshortcuts`, and the node commands of logic.
  - `src/core/logic/{types,commands,read,documentIndex}.ts`: `node-command`, `SUI-LOGIC-NODE-COMMAND`, and the
    `runs: browser` check.
  - `src/core/text/fill.ts`: `fillText`, `formatText`, `textPlaceholders` and `placeholderProblem`.
  - `src/core/logic/hostFunctions.ts`: `fill`.
  - `src/core/locale/validateLocaleOverlay.ts`: `SUI-LOCALE-FIELDS`.
  - `runtime-bundle/build.ts`: the gate.
  - Tests: `core/keys/keys.test.ts`, `core/on/on.test.ts` (key bindings), `dom/on/raised.test.ts` (raisedKeyEvents),
    `core/logic/nodeCommand.test.ts`, `core/text/fill.test.ts` and `core/locale/placeholders.test.ts`.
- stateui-components: the `text` component's `values` and `filled` properties and its controller;
  `test/atoms/text.test.ts`.
- stateui-mcp: the `shortcuts` and `texts` guide topics and `node-command` in the logic topic;
  `instructions.test.ts`.
- Step 6 (2026-12-01): the `underscore` key (`keys.test.ts`); an `onLoad` rule with a `node-command` runs at
  start (`nodeCommand.test.ts`); the viewport's `center` command and a bare board inside a viewport
  (stateui-components `test/composites/viewport.browser.test.ts`).
- Key release and plural forms (2026-12-02):
  - stateui-app: `src/core/keys/keys.ts` (`KEY_UP_EVENT_PREFIX`, `keyEventPrefix`, `release` in `keyBindings`),
    `src/core/on/validateOn.ts`, `src/dom/on/keys.ts` (`keyup` listening, one `aria-keyshortcuts` entry per chord),
    `src/dom/on/dispatcher.ts`, `src/dom/on/raised.ts`, `src/dom/mount/mountApp.ts` (`release` in `$.runtime.keys`);
    `src/core/text/fill.ts` (`PLURAL_FORMS`, `PLURAL_COUNT`, `isPluralForms`, `pluralForm`, `pluralCategories`,
    `pluralFormsProblem`, `pluralLanguageProblem`; `fillText` and `textPlaceholders` take forms),
    `src/core/logic/hostFunctions.ts` (`fill`), `src/core/shape/{types,validators,validate}.ts` (`pluralForms`,
    `SUI-STATE-FORMS`), `src/core/locale/{validateLocaleOverlay,documentValidator,validateAppLocale,types}.ts`.
  - stateui-components: `text`'s `_text` takes forms; its controller.
  - Tests: `keys.test.ts`, `on.test.ts`, `raised.test.ts`, `fill.test.ts`, `validators.test.ts`,
    `placeholders.test.ts`, `dispatcher.browser.test.ts` ("key bindings in Chromium", the first key cases run in a
    browser), stateui-components `test/atoms/text.test.ts`.
- Space-held panning, the guide topics and the inspector's plural texts (2026-12-02):
  - stateui-components: the viewport's `hand` property (`viewport.state.json`, `viewport.controller.ts`): while it is
    true every press pans, taken in the capture phase before the content (marked or not) sees it, the mouse press kept
    from moving the focus, and the click after it swallowed. Test: `test/composites/viewport.browser.test.ts` ("should
    pan from a press on marked content while hand is on").
  - stateui-mcp `scripts/system/editor/screens.mjs`: the canvas links `<-hand` to `$.data.screens.hand` and binds
    `key.space` and `keyup.space` to a `set` of it; `SCREENS_HEARING` hears both as `hand`. `common.mjs`'s `hearingIds`
    takes the id up to the first dot, since an event may hold one. Test: `test/systemSeed.test.ts` ("should pan the
    screens board while Space is held").
  - statenet: `src/edge/screens/ScreensPage.ts` (the same hearing), `src/edge/http/raised.ts` (`hearingIds`),
    `src/edge/http/screens.ts` (`data-hand` on the board's element while Space is held, the hand let go on window blur),
    `src/edge/http/shell.ts` (its own Space handling removed; `LAYERS_CSS` lets presses through the inspector's shield
    under `data-hand`).
  - statenet `src/stateui/infrastructure/mcp/guide.ts`: the `shortcuts` topic names `keyup.<chord>`,
    `$.raised.app.keyup.<chord>` and `release: true`; the `texts` topic names plural forms. Test: stateui-mcp
    `src/infrastructure/mcp/instructions.test.ts` ("should describe key release bindings in shortcuts and plural forms
    in texts").
  - statenet `src/edge/http/pluralField.ts` (`pluralFormsShown`, part of `/assets/inspect.js`) and `inspect.ts`: a
    plural text is drawn as a disabled field with the note `inspect.pluralForms` (`text.ts`, EN, DE, FR, ES). Test:
    `src/edge/http/pluralField.test.ts`.
