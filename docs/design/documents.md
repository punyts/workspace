# Documents

Status: proposed (2026-12-11).

Asked for on 2026-12-11, after a primer on quantum entanglement was built as eight pages of panels on one screen:

> Let's make this more like a document. Something we could convert to word

> Let's do the same thing we did with the slides. Let's make some components that we would use to create a word like
> document. Header, footer, watermark, images with wrapping mechanics.

## Why panels are not a document
The primer's pages are raised panels whose height follows their content. Nothing knows they are pages: the page
numbers, the section in each running header, the contents page and the figure and heading numbers are typed by hand,
and change by hand. Text cannot run around a figure, because every layout is flex or grid and a float wraps nothing
there. There is no paper size, no print layout and no way out to Word.

## The design
As with the slide deck (docs/design/slide-decks.md, docs/design/composed-slide-deck.md), two root components keep what
only code can do: the page frame, numbering, the outline, printing and export. Everything drawn on a page, the running
header and footer and the watermark included, is ordinary StateUI nodes.

```
document (@id doc; children are the pages)
├─ header: row template, per page: panel, row, justify between: text (title) · text ($row.section)
├─ footer: row template, per page: panel, row, justify between: text (date) · text ("Page {page} of {count}")
├─ watermark: row template, per page: watermark ("DRAFT")
└─ page …: layout flow
     heading · text · figure (wrap square, side end) · text · heading (clear both) · table in a figure
```

### Two root components (stateui-components, `composites`)
**`document`** holds its pages.
- `size` (`letter`, `a4`, `legal`), `orientation` (`portrait`, `landscape`) and `margins` (`normal`, `narrow`,
  `wide`) apply to every page.
- `header`, `footer` and `watermark` are row-template slots, like a table's `columns.cell`: the document draws one copy
  per page, with `$row.position`, `$row.count`, `$row.section` and `$row.title`. A page number is a `text` whose
  `values` link `$row.position` and `$row.count`; there is no page-number component. `differentFirst` leaves the
  first page without header and footer, as a title page is.
- It reads its pages' node tree, never their layout, and writes the runtime `outline`: each `heading`, numbered figure
  and numbered table in order, with its number, its text and the key of its page. It writes each page's `position`.
- Commands: `print`, and `export` with `wordprocessing` (an ECMA-376 WordprocessingML package), which asks the
  host's `exportFile` hook for the file, as the table's CSV export does. Events: `exported`.

**`page`** is one sheet.
- A fixed paper frame in the document's size, with the margins as its padding. Like a slide, it sets the theme's text
  and space variables to proportions of its width, so a page reads the same in a thumbnail, a laptop and print.
- `header`, `footer` and `watermark` on a page replace the document's for that page; `false` leaves them off. `section`
  names the page for the running header (`$row.section`); without it the last level-one heading before it does.
- Below the `sm` width the page drops its frame, margins and scaling and its content reflows in one column, with the
  header and footer once above and below it, so a phone reads text at its own size.
- It measures its own box only, as `panel` does, and sets the runtime `overflowing` when its content is taller than
  the paper. The overflow shows as a dashed foot line at build time and is reported by `ui_validate` as a warning on
  the page's path.
- Printing puts one page on each sheet at its exact size (`@page` with the document's size), with no desk, shadow or
  scaling.

### Parts
- **`watermark`**: `_text` (such as "DRAFT") or an `image` node, `angle` (default -45), `opacity`, `scale`, `tone` and
  `layer` (`behind` the content, or `front`). It never takes a press and prints.
- **`figure`**: holds one node (an image, a drawing, a chart or a table) with `_caption`. `label` (`figure`, `table`)
  and `numbered` (default true) let the document number figures and tables separately, writing the runtime `number`;
  the caption reads "Figure {number}. …". A figure's caption sits below, a table's above, as in Word. Its wrapping is
  below.
- **`heading`**: `level` 1–3 and `numbered`; the document writes the outline number (1, 1.1, 1.1.1), drawn before the
  text. Its `element` follows the level.
- **`contents`**: `kind` `headings`, `figures` or `tables`, and `depth` for headings. It lists the document's outline
  with page numbers; each entry is a link that scrolls to its page.
- **`footnote`**: an inline marker in a text; the document numbers the footnotes across the pages, and the page that
  holds the marker draws the note in its foot, above the footer.

### Wrapping
Floats wrap only in block flow, so StateUI gains:
1. **Layout `flow`.** Its children are blocks in a `flow-root`, one under another, so a floated child has text run
   around it. Settings: `gap` and `columns` (1–3, newspaper columns with a rule between).
2. **Placement `clear`** (`start`, `end`, `both`) on a child of a `flow`, so a heading starts below a figure.
3. **`figure` wrap settings**, Word's own:

| `wrap` | Text | CSS | WordprocessingML |
|---|---|---|---|
| `inline` (default) | above and below the figure | block | `wp:inline` |
| `square` | around the figure's box | `float` | `wp:anchor`, `wrapSquare` |
| `tight` | along the figure's outline | `float` and `shape-outside` (an `ellipse`, a `polygon`, or the image's alpha) | `wrapTight` |
| `behind`, `front` | under or over it, unwrapped | positioned in the page | `behindDoc`, `wrapNone` |

`side` (`start`, `end`) picks the edge, `width` (`25%`, `33%`, `50%`, `100%` or a `rem` size) its width and `distance`
(`sm`, `md`, `lg`, the `space.gap` tokens) the room between it and the text. `shape` gives the `tight` outline. Below
the `sm` width every wrap is `inline`.

### Export to Word: `stateui-folio`
A new library, DOM-free, with no `@punyts/stateui-*` dependency beyond `stateui-app/core` types: it takes the assembled
document node (the resolved tree, its outline and the theme's resolved tokens) and returns the bytes of an ECMA-376
WordprocessingML package, the open standard Word and LibreOffice read. The file keeps the extension those programs
expect; no library, component, command or format value is named after it (owner, 2026-12-11: "we can't call it docx
though, that's too close to microsofts"). The document's `export` command calls it in the runtime and hands the bytes to the host's `exportFile` hook.

| StateUI | WordprocessingML |
|---|---|
| `document` size, orientation, margins | `w:sectPr` page size and margins |
| `header`, `footer` (first page different) | `header1.xml`, `footer1.xml`, `w:titlePg`; `$row.position` and `$row.count` become `PAGE` and `NUMPAGES` fields |
| `watermark` | a shape in the header, as Word stores watermarks |
| `page` | a page break before each page after the first |
| `heading` | Heading 1–3 styles with outline numbering |
| `text` `p`, caption | Normal and Caption styles; captions with `SEQ Figure` and `SEQ Table` fields |
| `contents` | a `TOC` field, filled with the current entries |
| `table` | `w:tbl` with the header row repeated |
| `figure` with an image | the picture, with the wrap from the table above |
| `figure` with a drawing or chart | an SVG with a PNG fallback |
| `footnote` | `footnotes.xml` |
| theme fonts and colours | `styles.xml` and `theme1.xml` |

A node the converter does not know becomes its text in a Normal paragraph, and the result lists it.

### Library (`universal.docs`)
Composed components in `stateui-mcp/scripts/library/docs/`, each a `page` or a part of one with its texts exposed:
`titlePage`, `abstract`, `contentsPage`, `chapterOpening`, `figurePage`, `twoColumnPage`, `references`, `letterhead`,
`memoHeader` and `signatureBlock`. Screen patterns: `universal.docs.report` (a document with the header, footer and
watermark filled, a title page, a contents page and one body page) and `universal.docs.letter`. A typography and
palette facet, `paper`: a serif body, a white page on a grey desk. A `ui_guide` topic, `documents`, says how to build
one.

## Open questions
1. Pages are placed by the author and an overflowing page is flagged. Flowing content across pages on its own needs
   the content measured and split, which the rule against layout reads forbids. Is that right for now?
2. On a phone a page reflows into one column. The alternative is to scale the whole page down, as a slide is.
3. `stateui-folio` in the same pass as the components, or after them.

## Rules and Constraints
- The document reads its pages' node tree, never their layout. Only `page` measures, and only its own box, to set
  `overflowing`.
- One page frame per child; the header, footer and watermark are row templates drawn once per page, and nothing else
  is drawn twice.
- `outline`, `position`, `number` and `overflowing` are runtime and never sync.
- Wrapping is CSS (`float`, `shape-outside`, `clear`), set from closed lists; no position is computed.
- `stateui-folio` is DOM-free and Node-free, so it runs in the runtime and on the server alike; it writes XML by escaping
  text, never by inserting markup it was given.
- Watermark, header and footer texts are content: translated, never logged.

## As built
Not built.
