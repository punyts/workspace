# Root components as compositions

Status: built (2026-12-12).

Asked for on 2026-12-12: "There are some root components that look like they could be composites. Could you look
through our components to make sure that we use composition whenever we can", then "Convert the four".

An audit of stateui-components found four root components whose view and controller only repeated what other
components already do. Each is replaced by a composition or by a property of the component it copied. The rest stay
roots, because each has behaviour of its own (a timer, a keyboard model, a measured layout, a renderer) or is a
primitive others compose.

## Design
- **drawer → `modal` `side`.** drawer's view and controller were modal's. `modal` takes `side: center | end | start |
  bottom` (default `center`); at a side it slides in from that edge, full height, with `width` from the theme's
  dialog widths, mirrored in right-to-left text. The drawer component is gone.
- **toast → `alert`.** A toast was an alert lifted to the overlay elevation. `toastRegion` now writes an `alert` node per
  message (`elevation: overlay`, dismissible, the message's `action` as its `actions`), and its purposes take toast's.
- **emptyState → `universal.composed.emptyState`.** A library composed part of owner 4 over `panel`: an icon, a heading
  text, a muted text and a centred `toolbar` slot, with its paths exposed. The collection empty-state pattern places
  it (slot `children.empty.children.actions.children`).
- **deckLook → the deck pattern's `look` panel.** Three labelled `segmented` controls: theme (hidden until the app offers
  more than one, slot `themes`), mode and accent. `segmented` options gain `swatch` (`accent` or a chart colour `1`
  to `8`), drawn as a dot and shown alone under `iconOnly`. `slideDeck` exposes runtime `themeName` and `mode`: it
  copies `$.theme.active.theme` and `.mode` into them and writes a control's change back, since node links may not
  point at `$.theme`.

## Rules and Constraints
- A component that only arranges others is a composition, not a root (owner, 2026-12-11).
- Composed parts are library parts, not catalog components; the catalog test keeps that so.
- `swatch` is a closed list; a swatch colour is a theme token, never a literal.

## As built
- stateui-components: `components/composites/modal/` (`side`, its CSS), `toast-region.controller.ts` (alert nodes),
  `segmented` (`swatch`), `slide-deck` (`themeName`, `mode`); `drawer`, `toast`, `empty-state`, `deck-look` removed.
  Tests: `test/composites/modal.browser.test.ts` (both sides), `test/composites/toast-region.browser.test.ts`,
  `test/atoms/segmented.browser.test.ts` (swatches), `test/composites/slide-deck.browser.test.ts` (theme and mode),
  `test/catalog.test.ts`.
- stateui-mcp: `scripts/library/composed/emptyState.composed.json`, `scripts/library/universal.mjs` (collection empty
  state), `scripts/library/slides/deck.pattern.json` (`look`, slot `themes`), showcase examples, `test/measurement/needs.json`.
- statenet: `src/stateui/application/outline/formatOutline.test.ts`.
- workspace: `bin/catalog.mjs` (the catalog's empty hint is a panel).
