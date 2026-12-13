# Composed slide deck

Status: built (2026-12-11).

Asked for on 2026-12-11, after the presenter view's layout had been tuned in the deck's own CSS for several rounds:

> Oh, that just won't do. Why not use stateui when it's so powerful. You wouldn't have to write any code

> What about a row, the slide, notes, style, prev, next are all in that row. You use the order style to determine the
> order of the items based on state.

> The component is a make up of 1. header - clock and page number 2. body - card layout with the slides, the all
> slides, and the slide details 3. footer - back and forward buttons and the view change buttons

## Design

The deck keeps what only code can do: which slide is shown, builds, keys, swipes, transitions, the timer, full screen,
narration playback, the per-window view, syncing, and saving notes, theme, mode and accent. Everything it draws around
the slides becomes StateUI nodes in three slots of the deck, `header`, `presenter` and `footer`, whose nodes link to
the deck's state by node reference (`#deck.counter`) and send it commands (`{ "command": "next", "target": "#deck" }`).
The audience body (the shown slide) and the overview body (every slide as a card) stay in the deck.

```
slideDeck (@id deck; children are the slides)
├─ header: panel, row, justify between: deckClock · text (counter)
├─ presenter: panel (padding md, overflow scroll), column, gap md
│    panel top, row, collapse below md (grow 2):
│      slideView shown (fit box, overlay shadow, grow 3) · panel side, column (basis 30%, min 18rem): deckNotes · look (panel of segmented: theme, mode, accent)
│    panel bottom, row (grow 3):
│      "Previous" over slideView preceding · "Next" over slideView following (fit box, flat, bordered, preview)
└─ footer: panel, row, justify between
     panel (basis 6rem): previous · next   ·   panel (grow, justify end): play · segmented view · full screen
```

### What StateUI gains

1. **Layout `order`.** A child of a `row` or `column` takes `order` (0–12), drawn as flex `order`. With a placement
   linked to state, a compute could move children without changing the tree; the deck pattern needs only fixed
   orders, as wrapping alone gives the narrow layout.
2. **A panel's size.** `panel` writes its measured `width` and `height` (runtime, px) the way nav measures itself, a
   frame after a ResizeObserver entry, so a compute can read `#body.width` and `#body.height`. The deck pattern does
   not need it: a percentage basis and a minimum width decide what shares a line.
3. **`slideView`.** A new component that draws one slide, at its place's width or (`fit: box`) as large as fits the
   place, with the shared `elevation`, `bordered`, and `preview` (inert): its node property `slide` links to the deck's `shownSlide`,
   `precedingSlide` or `followingSlide`, store links the deck re-points at its children as the shown slide changes (a
   template cannot take a computed path, and a re-pointed link notifies every alias down a chain). `aspect` and
   `accent` link to the deck's. No slide draws `_empty`, the start or end card.

The presenter view never scrolls on a desktop screen (owner, 2026-12-11: "We shouldn't have a scrollbar"). The
presenter room has a fixed height, so the slides are sized by it: `slideView` with `fit: box` is as large as fits
the width and height its place is given, as the stage is. The top row takes the shown slide and the notes column, the
bottom row the labelled previous and next slides (owner: "We also lost the previous and next labels"); the rows share
the room's height by `grow`, and the notes column does not grow, so the slide takes the rest of the width (owner: "make
the slide a little bigger"). The shown slide carries the shadow; previous and next are flat with a thin border (owner:
"remove the shadow on the pre and next and add one to the slide", "We might need a border on prev and next"). In a
presenter room under 48rem the top row stacks, the slides take their height from their width, and the room scrolls.

Spacing is the panel's padding and the row's gap at the same step, so every edge and every space between cards is
the same, scrollbar side included. No inset setting is added.

### The parts

The header and footer are ordinary components linked to the deck: text for the counter, buttons for previous and next
(`disabled` linked to `atStart` and `atEnd`), a segmented control for the view (`value` linked to `view`), a button
for full screen (a new `fullscreen` command). Parts with behaviour of their own become small components that link to
the deck and keep every feature the presenter view has today:

- `deckClock`: the timer with pause, resume and reset (the timer moves out of the deck).
- `deckNotes`: the notes, editable or not, the stale-note line, and the narration clip row (add, replace, remove,
  play automatically), linked to the deck's `notes` and `shownSlide`.
- `look` (in the pattern, not a component): a panel of three `segmented` controls linked to the deck's `themeName`,
  `mode` and `accent`; the accent options draw swatches. The deck keeps `themeName` and `mode` in step with
  `$.theme.active` both ways (root-compositions.md).

A node reference to a runtime property reads the node's runtime branch, so the deck links each exposed property
there to the value it writes, and `shownSlide`, `precedingSlide` and `followingSlide` live there as links it
re-points.

### What goes

The deck's bar, its presenter template and its CSS (the grid, the size custom properties, the narrow container
query), `lookBelow`, the `room` element and the ResizeObserver code that placed the style panel. The deck's controls
property goes too: a deck without a footer has no bar.

### Where the tree comes from

The library's deck pattern, `universal.slides.deck`: a deck with `@id deck` and the three slots filled. An app copies
it and edits the tree like any other screen. The blocks-over-code deck was rebuilt the same way, through the tools.

## Rules and Constraints

- The deck never reads layout to place its parts; only `panel` measures, and only its own box, so a placement change
  cannot change what is measured.
- Every part links to the deck by node reference; no part reaches into the deck's shadow DOM.
- A part that holds no size of its own (a panel grouping buttons) needs a `basis` or `grow`: a layout host is a
  size container, so its width never comes from its content.

## As built

- stateui-app: layout `order` (`src/core/layout/lists.ts`, `src/dom/layout/layoutSheet.ts`), and the core
  package's size gate raised to 254,500 bytes for it and the panel's size (`runtime-bundle/build.ts`).
- stateui-components: `panel` `width` and `height`; the deck's `playIcon` and `fullIcon`, so the footer's play and full
  screen buttons change icon; `slideDeck` reduced to the stage, the overview, the slots and its
  exposed state (`components/composites/slide-deck/`); new `slideView`, `deckNotes`, `deckClock`
  (`components/composites/{slide-view,deck-notes,deck-clock}/`, package `extended`).
  Tests: `test/composites/slide-deck.browser.test.ts`, `test/composites/deck-parts.browser.test.ts`,
  `test/catalog.test.ts`.
- stateui-mcp: the composed deck in `scripts/library/slides/deck.pattern.json` and `showcase/examples/content.json`,
  with a showcase card for each part; the showcase seed (`stateui-components/seed`) and the library seed (`statenet/seed/4`) rebuilt.
- The blocks-over-code app's `kit` screen, written with `ui_nodes_write`, checked at 1440×900, 1440×600, 800×928
  and 390×844.
