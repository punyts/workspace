# Slide decks

Status: built (2026-12-09); editable notes, narration and the clip row in the presenter view built (2026-12-10).

Asked for on 2026-12-08, after a deck was built from a carousel and composed points:

> I think we should create some slide layouts, and maybe slide components (like the nav you created) and add them to
> the library so that creating a slide deck is easier. Anything else for slide decks? This should be to help what's
> created look more like a slide deck. Landscape, common layouts, spacing, background, etc.

Then: "Include presenter view and builds" (owner, 2026-12-09).

Then, on 2026-12-10:

> Should we allow someone to add notes? Currently that is not editable. Also, what do you think about adding the
> ability to point to audio files. Maybe each slide could have the ability to point to a path that is a wav or mp3 clip

> Is there a way to get the best of both worlds? A way someone can work with an agent to construct a presentation like
> this, but also not have to spend tokens every time they want to change their notes.

## Why the carousel is not a deck
A carousel's height follows its slide, so its controls move from slide to slide. Its slides have no frame, background
or fixed proportions, and its type does not scale with the window. It is a strip of pictures, not a presentation:
there is no full screen, no presenter view and no build.

## The design

### Two root components (stateui-components, `composites`)
**`slideDeck`** shows its children, the slides, one at a time on a landscape stage.
- The stage keeps an `aspect` (`16:9`, `4:3`, `16:10`) and is letterboxed into the space the deck has: as large as fits,
  centred, on the deck's backdrop. The deck is a column that fits the height its placement gives it, and alone it is
  the window's height less the bar: an app's height is only a least height, so nothing above the deck can cap it, and
  a deck under a header is given `placement.height` (owner, 2026-12-10: "Fix the stage height so a header doesn't push
  the bar down"). The stage is a size container and the slide is as large as fits it; each slide is its own width
  container, so everything inside scales with it.
- `active` is the key of the shown slide and `step` the number of builds shown on it. Both are ordinary properties,
  so two windows of one owner app instance follow each other (`$.screens` syncs there; docs/design/statenet-seed.md).
  A shared app moves each view alone.
- `view` is per window (`runtime`): `audience` (the stage alone), `presenter` (the timer and the counter on top, the current
  slide with its notes beside it at the slide's height, the previous slide under it on the left and the next slide on the
  right under the notes, each filling the height left; owner, 2026-12-10) and `overview` (every slide as a thumbnail; choosing one shows it). P switches to
  the presenter view, O to the overview, Escape back to the audience. To present, the person opens the app a second
  time, puts that window on the projector, and presses P in their own; there is no window opening, since the runtime
  frame allows no pop-ups.
- Keys while focus is in the deck, or anywhere when it is the only deck mounted (not in a text field): Right, Down, Space, PageDown and Enter go forward; Left, Up,
  PageUp and Backspace go back (Left and Right swap in right-to-left text); Home and End go to the ends; F switches
  full screen. A horizontal swipe of a finger or pen on the stage moves too. A bar under the stage holds previous, the counter
  (`_counter`, "{index} / {count}"), next, overview, presenter and full screen buttons; in full screen it shows
  while the pointer is near it or focus is in it. A thin progress line runs along the stage's foot.
- Forward shows the slide's next build; past its last it goes to the next slide at step 0. Back hides the last build
  shown; at step 0 it goes to the previous slide with all its builds shown. Choosing a slide (overview, `select`,
  Home, End) shows it at step 0. Commands: `select` (key), `next`, `previous`, `show` (a view name); event `change`.
- `transition`: `fade` (default), `slide` (in from the side it comes from) or `none`; reduced motion is always none.
- A slide's placement: `_slide` names it (the slide's accessible name, the overview, and a hidden live region that
  reads out the name and the counter on each move), `_notes` holds its speaker notes, shown only in the presenter view.
- Slides are never removed while the deck is mounted, only hidden, so their state survives. The presenter and overview
  lay out those same frames; no slide is rendered twice.
- Printing shows every slide, fully built, one to a page.
- Full screen runs on the deck element (`requestFullscreen`); the host's runtime frame is given `allow="fullscreen"`.

**`slide`** is one slide's surface.
- Its `layout` is any layout (default a column); its children are the slide's content.
- `background`: `surface` (default), `sunken`, `accent` or `inverse`. `backdrop` is a node (an image) drawn behind the
  content under a `dim` (`none`, `light`, `medium`, `strong`), with light text, so text stays legible. `align` puts the
  content `start`, `center` or `end` vertically. Its tokens (group `slide`) are `surface`, `sunken`, `accent`,
  `contrast` and `ink`; the deck's (group `deck`) are `backdrop`, `panel`, `progress`, `current`, `gap` and
  `pressed`.
- It sets the theme's text and space token variables for what it holds to proportions of the slide's width, so a slide
  looks the same in a thumbnail, on a laptop and on a projector; colours, fonts and corners stay the theme's. `text`
  inherits its size on its inner element, so an `em` size is applied once.
- Its footer (`_footer`, and `numbered` to show the slide's `position`, which the deck writes) sits along the foot in small muted text.
- Builds: a child's placement `build` (1 to 20) hides it until the deck's step reaches that number. The deck writes
  each slide's `step` (runtime); a slide outside a deck shows everything. Builds apply to a slide's own children, so
  a layout puts what builds directly in the slide.

### Placement adds to layout
A component's declared placement fields now add to the fields of its layout type instead of replacing them, so a
slide's child may carry `build` beside `span` or `grow`. A field in both is the component's.

### Layouts and a starter (the library, `universal.slides.bundle`)
Composed components in `stateui-mcp/scripts/library/slides/`, each a `slide` with its texts exposed:
`point` (an icon, a title and a line, which the list layouts place) and title, section, titleAndPoints, twoColumns, comparison, imageLeft, imageRight, fullImage, statement (a big number or
statistic), quote, codeAndPoints, pointGrid, agenda and closing. A screen pattern, `universal.slides.deck`, holds a
deck with a title slide, an agenda and a closing slide, its title and subtitle as params and the deck's children as
its slot. Search finds them by their purposes; the `ui_guide` topic `slides` says how to build a deck.

### Notes the presenter writes
The agent writes a slide's notes into the definition (`placement._notes`, translated like any content); the presenter
writes theirs while the app runs, at no cost in tokens. A value an instance holds hides the definition's, so a typed
note written over `_notes` would hide every later edit the agent makes there. Typed notes therefore have a property
of their own:
- `notes` on the deck: slide key → language → `{ text, at }` (`at`, when it was written, ISO). Unlinked, it is
  saved in the person's instance (a declared object property takes new keys there). Linked to a dataset record
  (`"<-": "$.data.talk.notes"`), it is shared by everyone who presents and the agent reads and writes it as data.
- The presenter view shows the typed note in the current language (`$.locale`), else `_notes`. With `editableNotes`
  (default true) the notes panel is a text area; typing writes `notes.<slide>.<language>`. A note left empty when the
  field loses focus is removed, so `_notes` shows again.
- A note in one language is marked out of date (`_notesStale`) when a note of the same slide in another language was
  written after it, or when the slide has a typed note only in another language. Whoever translates (the agent, by
  writing `notes`) clears the mark by writing a newer entry. A deck in one language never sees it.

### Narration
A slide may carry a clip: `narration` on `slide` is a node, usually a `mediaPlayer` with `kind: audio` and `file`
linked to a media record (an mp3, m4a or webm the person uploaded) or `src`. A slide alone draws it small in its top
corner, and hides it while it has no clip (owner, 2026-12-10). In a deck the player stays mounted but out of sight, and
the bar plays it: a play button and the clip's time sit beside the counter while the shown slide has a clip (owner,
2026-12-10: "move the media controls to the bottom with the nav controls").
- The library model `universal.slides.narration` keeps the clips: one record per slide with `slide`, `clip` (an object,
  default `{}`, so a link to it resolves before any upload) and `script`. Each slide's narration `file` links to its
  record's `clip`; the slides guide topic says so.
- `narration` on the deck: `manual` (the slide's own controls), `auto` (default: the shown slide's clip plays when the
  slide is shown and pauses when it is left) or `advance` (auto, and when the clip ends the deck shows the next
  slide). Only a window in the audience view plays: the deck writes the runtime `narrate` on the shown slide there,
  so a second window in the presenter view stays silent. A clip resumes where it was paused.
- `slide` plays and pauses its narration when `narrate` changes, has commands `play` and `pause`, and raises
  `narrated` when its clip ends; the deck moves on from that event only in `advance` and only for the shown slide.
- The presenter view edits the shown slide's clip (owner, 2026-12-10: "Not in the presentation view, but in the notes
  view"). Under the notes, a Narration row names the clip, with Add or Replace and Remove, while the slide has a
  narration node and `editableNarration` (default true) is on. Add and Replace upload an mp3, m4a or webm to the
  narration's `file`, through its link when it has one, so the record lands where the app keeps it (a dataset record,
  say). Remove writes an empty `file`. A file of another type is refused, and the row says so. A "Play automatically"
  checkbox in the row turns `narration` to `manual` and back to the last mode that was not (owner, 2026-12-10). The
  previous and next slides of the presenter view carry a stronger shadow than the current one (owner, 2026-12-10).

### Style panel
Asked for on 2026-12-10: "Let's add a style / theme controls between the next and previous. It could be a color
selector, styles selector, handful of themes", "Something to allow variation".
- The presenter view fills the room between the previous and next slides with a style panel while `editableLook`
  (default true) is on. Theme buttons list the deck's `themes` (keys are the app's theme names, from `uses.themes`)
  and set `$.theme.active.theme`; Light, Dark and High contrast set `$.theme.active.mode`, the shipped mode overlays.
  Both change the whole app, so a second window follows.
- `accent` (`theme`, `one` to `five`) recolours the slides' accent from the theme's own chart colours, so the
  choices stay in the theme's palette and change with it. It is a property, so it syncs like `active`.
- The panel is one box, its controls kept together at one size: it sits beside the previous slide while it fits in the
  width and height there, and moves under the slides when it does not (owner, 2026-12-11). The controller measures
  with a ResizeObserver and writes `lookBelow`; the box's size does not depend on where it is, so it cannot flip back.
- Without room for the notes beside the current slide (a stage under 48rem wide or of aspect ratio under 0.9), the
  notes fall under the slide, 13rem tall, the slide takes the stage's width, and the previous and next slides take half
  of it each (owner, 2026-12-11).
- A clip moved to by a key or a click plays at once; one moved to from another window may wait for a press, as
  browsers refuse sound before a gesture.

## Rules and Constraints
- No layout reads: scaling is CSS (`aspect-ratio`, `contain`, container query units); the deck reads no sizes.
- The deck re-reads its slides only on a change to their kind, placement or children, or to the placement of their
  children, never on a change inside a slide's content.
- One slide frame per child, never two renders of one node.
- `view`, the timer and the shown slide are per window and never sync; `active` and `step` sync as node properties do.
- Speaker notes are content like any `_` text: translated, never logged. Typed notes are never written over `_notes`.
- `narrate` is runtime and per window; it never syncs.

## As built
- stateui-components: `components/composites/slide/` (narration in `slide.controller.ts`), `components/composites/slide-deck/`
  (typed notes, the stale mark, `narrate` and the clip row), `src/shared/slide/build.ts`;
  `components/atoms/text/text.view.css` (inherit the size). Tests: `test/composites/slide.browser.test.ts`,
  `test/composites/slide-deck.browser.test.ts`, `src/shared/slide/build.test.ts`, `test/catalog.test.ts`.
- stateui-app: `src/core/layout/validate.ts`, `src/core/shape/table.ts` (placement beside layout); test
  `src/core/layout/layout.test.ts`.
- statenet: `src/stateui/browser/host.ts` (`allow="fullscreen"`), `src/stateui/infrastructure/mcp/guide.ts` (topic
  `slides`), `seed/4` (the library), `seed/3` (the showcase).
- stateui-mcp: `scripts/library/slides/`, `scripts/library/screens.mjs` (the bundle),
  `showcase/examples/content.json`; `npm run library:check`, `test/showcase.test.ts`,
  `src/infrastructure/mcp/instructions.test.ts`.
