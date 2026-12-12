# Composed slide deck

Status: planned (2026-12-11).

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
the deck's state by node reference (`#deck.clock`) and send it commands (`{ "command": "next", "target": "#deck" }`).
The audience body (the shown slide) and the overview body (every slide as a card) stay in the deck.

```
slideDeck (@id deck; children are the slides)
├─ header: row, justify between: clock · counter
├─ presenter: panel (padding md, overflow scroll), row, wrap, gap md
│    slideView (current) · notes · style · slideView (preceding) · slideView (following)
│    each child's placement linked to a computed record: order, basis, grow
└─ footer: row, justify between: previous · counter · next  ·  view buttons
```

### What StateUI gains

1. **Layout `order`.** A child of a `row` or `column` takes `order` (0–12), drawn as flex `order`. With a placement
   linked to state, a compute moves children without changing the tree: on a narrow stage the style panel comes
   before the previous slide.
2. **A panel's size.** `panel` writes its measured `width` and `height` (runtime, px) the way nav measures itself, a
   frame after a ResizeObserver entry. A compute reads `#body.width` and `#body.height` and writes each child's
   placement: the shown slide's `basis` as wide as fits the height, the notes beside it or under it, the previews at
   half the width on a narrow or portrait stage.
3. **`slideView`.** A new component that draws one slide: its node property `slide` links to the deck's `shownSlide`,
   `precedingSlide` or `followingSlide`, store links the deck re-points at its children as the shown slide changes (a
   template cannot take a computed path, and a re-pointed link notifies every alias down a chain). `aspect` and
   `accent` link to the deck's. No slide draws `_empty`, the start or end card.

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
- `deckLook`: the style panel: theme, mode and the accent swatches, linked to the deck's `themes` and `accent`.

### What goes

The deck's bar, its presenter template and its CSS (the grid, the size custom properties, the narrow container
query), `lookBelow`, the `room` element and the ResizeObserver code that placed the style panel. The deck's controls
property goes too: a deck without a footer has no bar.

### Where the tree comes from

A pattern, `slideDeckPresenter`, in the library: a deck with `@id deck` and the three slots filled, plus the compute.
An app copies it and edits the tree like any other screen. The blocks-over-code deck is rebuilt from it.

## Rules and Constraints

- The deck never reads layout to place its parts; only `panel` measures, and only its own box, so a placement change
  cannot change what is measured.
- Every part links to the deck by node reference; no part reaches into the deck's shadow DOM.
- Narration editing (add, replace and remove a clip) stays out of the first build; the deck still plays clips.

## Stages

1. Layout `order` (stateui-app layout list, sheet, validation, tests).
2. `panel` width and height (stateui-components, browser test).
3. `slideView` (component, catalog, browser test, showcase example).
4. The deck: slots, writes, commands; the bar and presenter template removed.
5. The pattern, the compute, the blocks-over-code deck rebuilt and checked at wide, short, narrow and portrait sizes.
