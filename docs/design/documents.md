# Documents

Status: built (2026-12-11).

Asked for on 2026-12-11, after a primer on quantum entanglement was built as eight pages of panels on one screen:

> Let's make this more like a document. Something we could convert to word

> Let's do the same thing we did with the slides. Let's make some components that we would use to create a word like
> document. Header, footer, watermark, images with wrapping mechanics.

Asked for on 2026-12-11, after the primer was rebuilt with these components:

> We should add controls like we did with the slide deck. We can have font, margin, print

## Why panels are not a document
The primer's pages are raised panels whose height follows their content. Nothing knows they are pages: the page
numbers, the section in each running header, the contents page and the figure and heading numbers are typed by hand,
and change by hand. Text cannot run around a figure, because every layout is flex or grid and a float wraps nothing
there. There is no paper size, no print layout and no way out to Word.

## The design
As with the slide deck (docs/design/slide-decks.md, docs/design/composed-slide-deck.md), root components keep only what
code must do: the paper frame, the numbering, the outline, printing and export. Everything drawn on a page, the running
header and footer, the watermark and the table of contents included, is ordinary StateUI nodes, composed (owner,
2026-12-11: "make sure you are using stateui composition unless you really need to create a root component").

```
document (@id doc; children are the pages)
├─ page (header, footer, watermark slots; layout flow)
│    header: panel row: text (title) · text "<-_text": "#page.section"
│    footer: text "Page {page} of {count}", values linking #page.position and #page.count
│    watermark: text, textRole display ("DRAFT")
│    heading · text · figure (wrap square, side end) · text · figure (label table) holding a table
└─ page (contents): heading · list "<-items": "#doc.outline", where { kind: heading }, row: $row.label · $row.page
```

### Root components (stateui-components)
**`document`** (composites) holds its pages.
- `paper` (`letter`, `a4`, `legal`), `orientation` (`portrait`, `landscape`) and `margins` (`normal`,
  `narrow`, `wide`) apply to every page, as inches the pages turn into shares of their width.
- `font` sets every page's text in one of the theme's families: `theme` keeps each role's own, `heading` takes the
  title family, `body` the body family and `code` the code family for all of them. A theme has no serif or sans
  token, so a theme with a serif title and a sans body gives the serif and sans choices. The host reads the family
  from the theme around it and the pages take it, so the two never cycle. `fontSize` (`small`, `medium`, `large`)
  is the body size on the paper, 10, 11 or 12 points; everything a page sizes in em follows it, and the export
  scales every style by it.
- Slot `toolbar`: a node above the pages, sticky on the desk above 30rem, never printed or exported. Its controls link
  to the document by node reference, as the slide deck's footer does: a `select` with `"<-value": "#doc.font"`, a
  button that sends `{ "command": "print", "target": "#doc" }`. Its children are `page`s only (`childComponents`).
- It reads its pages' node tree, never their layout, and writes each page's `position`, `count` and `section`,
  each `heading`'s outline `number` and each numbered `figure`'s `number` (figures and tables apart). It exposes
  `count`, `outline` (headings, figures and tables in order, keyed `e1`…, each `{ kind, level, number, text, label,
  page }`) and `exporting`.
- Commands: `print` (one page per sheet, an `@page` sheet of the document's paper added for the print), and `export`,
  which writes an ECMA-376 WordprocessingML package with `stateui-folio` and saves it in the browser as `_exportName`
  with the extension Word expects. Event: `exported` (`{ ok, name }` or `{ ok: false, code }`).

**`page`** (composites) is one sheet. It sets the control heights (`size.control.*`) in em, so a list or table row
on it scales with the paper as its text does; at the theme's pixel heights a contents page ran past its paper.
- Its paper's proportions and margins come from the document; its type and spacing are shares of its width (11 points
  on the paper), so a page reads the same as a thumbnail, on a laptop and in print.
- Slots `header` and `footer` sit in the margins; `watermark` lies faint and turned across the paper, never taking a
  press. A node on the page reaches it as `#page`: `#name` now also resolves to the nearest ancestor that is a `name`
  component, so every page's footer reads its own number.
- `_section` names the page for a running header; without it the first level-one heading on it, else the last one
  before.
- It measures only its own box and sets the runtime `overflowing` when its content is taller than its paper; a dashed
  line marks where the paper ends.
- Below a width of 30rem it drops the paper and its content reflows, header above and footer below.

**`figure`** (composites) holds one node (an image, a drawing, a chart or a table) with `_caption`. `label`
(`figure`, `table`) and `numbered` give the caption "Figure {number}." or "Table {number}."; a table's caption sits
above it. Its wrapping is below.

**`heading`** (atoms): `level` 1–3 written as h1–h3 and `numbered`; the number the document writes stands before
the text.

### Wrapping
Floats wrap only in block flow, so stateui-app gains:
1. **Layout `flow`.** Its children are blocks in a `flow-root`, one under another, so a floated child has text run
   around it. Settings: `gap` and `columns` (1–3, newspaper columns with a rule between).
2. **Placement `clear`** (`start`, `end`, `both`) on a child of a `flow`, so a heading starts below a figure.
3. **`figure` wrap settings**, Word's own:

| `wrap` | Text | CSS | WordprocessingML |
|---|---|---|---|
| `inline` (default) | above and below the figure | block, centred | `wp:inline` |
| `square` | around the figure's box | `float` | `wp:anchor`, `wrapSquare` |
| `tight` | along the figure's outline | `float` and `shape-outside` (`shape` `ellipse` or `circle`) | `wrapTight` |
| `behind`, `front` | over or under it | `float` with an empty `shape-outside` | `behindDoc`, `wrapNone` |

`side` (`start`, `end`) picks the edge, `width` (`25%`, `33%`, `50%`, `100%`) its width and `distance` (`sm`,
`md`, `lg`, the `space.gap` tokens) the room to the text. Below a width of 30rem every wrap is inline.

### Export to Word: `stateui-folio`
A new library, DOM-free and Node-free, with no `@punyts/*` dependency. It takes a `FolioDocument` (blocks: headings,
paragraphs, tables, figures with a PNG, contents, page breaks; the running header and footer, the watermark, fonts and
colours) and returns the bytes of an ECMA-376 WordprocessingML package, the open standard Word and LibreOffice read,
zipped without compression and with a fixed date, so the same document gives the same bytes. The file keeps the
extension those programs expect; no library, component, command or format value is named after it (owner, 2026-12-11:
"we can't call it docx though, that's too close to microsofts"). stateui-components' `folioOf` turns the document's
node tree into a `FolioDocument`; each figure draws its own content as a PNG (an SVG with its computed styles, a canvas
or an image).

| StateUI | WordprocessingML |
|---|---|
| `document` paper, orientation, margins | `w:sectPr` page size and margins |
| the first page's header and footer texts | `header1.xml`, `footer1.xml`, a right tab between their ends; `{page}`, `{count}` and `{section}` become `PAGE`, `NUMPAGES` and `STYLEREF "Heading 1"` fields |
| a first page with no header or footer before pages with one | `w:titlePg` and empty first-page parts |
| `watermark` text | a VML text shape in the header, as Word stores watermarks |
| `page` | a page break before each page after the first |
| `heading`, `text` h1–h3 | Heading 1–3 styles with their outline levels |
| `text` | Normal, Title, Subtitle, Quote and Caption styles by `textRole` |
| a list linked to the outline | a `TOC` field holding the current entries; Word updates it on open |
| `table` | `w:tbl` with the header row repeated |
| `figure` | the PNG, inline or anchored with its wrap; captions with `SEQ Figure` and `SEQ Table` fields |
| theme fonts and colours | `styles.xml` |

### Library (`universal.docs`)
Composed pages in `stateui-mcp/scripts/library/docs/`, each a `page` with its texts exposed: `titlePage`,
`contentsPage`, `chapterPage`, `twoColumnPage`, `referencesPage` and `letterPage`. Screen patterns:
`universal.docs.report` (a cover, contents linked to the outline, a chapter and references) and
`universal.docs.letter`. The `ui_guide` topic `documents` says how to build one.

## Decisions
- The author places pages; an overflowing page is flagged, not split. Splitting content across pages would need the
  content measured, which the rule against layout reads forbids (owner, 2026-12-11, accepting the recommendation).
- Below a width of 30rem a page reflows in one column instead of scaling down (owner, 2026-12-11).
- `stateui-folio` is built in the same pass as the components (owner, 2026-12-11).

## Rules and Constraints
- The document reads its pages' node tree, never their layout. Only `page` measures, and only its own box, to set
  `overflowing`.
- The header, footer and watermark are a page's own slots: composition, not row templates.
- `outline`, `count`, `position`, `section`, `number` and `overflowing` are runtime and never sync.
- Wrapping is CSS (`float`, `shape-outside`, `clear`), set from closed lists; no position is computed.
- `stateui-folio` is DOM-free and Node-free; it writes XML by escaping text, never by inserting markup it was given.
- Header, footer and watermark texts are content: translated, never logged.

## As built
- stateui-app: layout `flow` and placement `clear` (`src/core/layout/lists.ts`, `src/dom/layout/layoutSheet.ts`;
  tests `src/core/layout/layout.test.ts`, `src/dom/layout/layoutSheet.test.ts`); `#component` references
  (`src/core/on/resolveTarget.ts`; test `src/core/links/references.test.ts`).
- The toolbar, `font` and `fontSize`: `components/composites/document/document.view.css`, `document.state.json`;
  `points` in `stateui-folio/src/model.ts` and `wordprocessing.ts`. Tests: `src/wordprocessing.test.ts` ("should
  scale the text sizes…"), `test/composites/document.browser.test.ts` ("should set every page in the font and size…").
  The primer's toolbar is one row: three `select` dropdowns and two icon-only buttons, written through the tools.
- stateui-folio: `src/model.ts`, `src/wordprocessing.ts`, `src/zip.ts`, `src/utf8.ts`; test
  `src/wordprocessing.test.ts`.
- stateui-components: `components/composites/{document,page,figure}`, `components/atoms/heading`;
  `src/shared/document/outline.ts` (numbering and the outline), `folio.ts` (the tree to a `FolioDocument`),
  `picture.ts` (a figure's PNG). Tests `src/shared/document/outline.test.ts`, `test/composites/document.browser.test.ts`,
  `page.browser.test.ts`, `figure.browser.test.ts`, `test/atoms/heading.browser.test.ts`, `test/catalog.test.ts`,
  `test/bundleSize.test.ts` (measure 404,829 bytes).
- stateui-mcp: `scripts/library/docs/` and the `docs` bundle in `scripts/library/screens.mjs`; showcase examples in
  `showcase/examples/content.json`. statenet: the `documents` topic in `src/stateui/infrastructure/mcp/guide.ts`;
  seeds 3 and 4.
- Not built: footnotes, a `paper` typography facet, a running header's section per page in the Word file (it takes
  the `{section}` placeholder only; a text linked to `#page.section` exports the first page's section).
