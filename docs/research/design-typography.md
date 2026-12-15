# Typography in app interfaces

Status: research (2026-12-14).

This note collects the rules for type in business app screens: the type scale, sizes on desktop and phone, line
height and line length, hierarchy, font choice and pairing, numbers in tables, truncation, capitals, labels and values,
text colour and contrast, localisation, and the common mistakes. It draws on WCAG 2.2, Material 3, Apple's Human
Interface Guidelines, Fluent 2, IBM Carbon, Atlassian, GOV.UK, Butterick's Practical Typography, Refactoring UI and the
W3C internationalisation notes. Each section ends with how to apply it in StateUI, where type comes from the theme's
`text` roles (`display`, `title`, `heading`, `body`, `label`, `caption`, `code`) and the typography facet. Everything
is written in our own words; claims not confirmed against a current source are marked (unverified).

## Summary

| Rule | Value |
|---|---|
| Type scale | 5 to 7 sizes per app; ratio 1.125 to 1.25 for dense apps, up to 1.333 for content apps |
| Body text on desktop | 14 to 16px; 16px for reading-heavy screens |
| Body text on a phone | 16px; inputs at least 16px so iOS Safari does not zoom on focus |
| Smallest text | 12px, only for captions and metadata, never for actions or body |
| Body line height | 1.4 to 1.6 times the font size |
| Heading line height | 1.1 to 1.3 times the font size |
| Line length | 45 to 75 characters for body text; about 66 is the target |
| Heading levels | one h1 per screen; no more than three visible levels |
| Weights | two or three: regular, medium or semibold, bold |
| Families | one is enough; at most two (a sans and a serif or a mono) |
| Numbers in tables | tabular numerals, right-aligned, same decimals per column |
| All caps | short labels only, letter spacing +5 to +10%, never sentences |
| Contrast | 4.5:1 for text, 3:1 for text 24px and up or 18.66px bold and up |
| Text colours | three levels: primary, secondary, muted or disabled |
| Localisation | leave 30 to 40% room for German; more for short strings; mirror for RTL |

## Type scale

### Type scale ratios for app screens
A type scale is a short, fixed list of font sizes that every text on a screen picks from, usually built by multiplying
a base size by a ratio. Apps with dense data (admin tools, tables, forms) use a small ratio such as 1.125 (major
second) or 1.2 (minor third) so headings do not dominate the screen. Content and marketing screens use 1.25 (major
third) or 1.333 (perfect fourth) for stronger contrast between headings and body. A strict geometric scale is a
starting point, not a law: Material 3, Fluent 2 and IBM Carbon all hand-tune their sizes to whole pixels and to the
4px grid, so their steps are irregular at the top. Round each size to a whole pixel or a quarter rem, and pair each
size with its own line height so lines land on the spacing grid.

In StateUI: the default theme's `font.size` scale runs 12, 14, 16, 18, 20, 24, 30 and 36px (steps 1 to 8); a
typography facet changes the scale for the whole theme instead of per text.

### How many font sizes an app needs
An app needs about five to seven font sizes. A typical set is: caption (12px), label or small body (14px), body
(16px), section heading (18 to 20px), screen title (24px), and one display size (30 to 36px) for a dashboard figure or
a welcome screen. More sizes than that read as noise, because the eye cannot tell 15px from 16px and the difference
looks like a mistake. Refactoring UI recommends picking sizes from a fixed list rather than choosing a value per
element, and design systems such as Carbon and Atlassian publish named roles rather than raw sizes so screens stay
consistent. When a design seems to need a new size, change the weight or colour of an existing size first.

In StateUI: the seven text roles are the list; a text names a `textRole` and never a raw size.

### Named type roles instead of raw sizes
A type role is a name such as body, label or title that bundles a family, size, weight and line height. Roles keep a
screen consistent and let a theme change all titles at once. Material 3 uses display, headline, title, body and label,
each in three sizes; Fluent 2 uses caption, body, subtitle, title, large title and display; Apple's text styles run
from caption 2 to large title and scale with Dynamic Type. Choose the role by what the text does, not by how big it
should look: a field's name is a label, a paragraph is body, a hint under a field is a caption. A text that needs to
stand out inside body copy gets weight or colour, not a heading role, because heading roles also carry meaning for
screen readers when written as heading elements.

In StateUI: `textRole` takes `display`, `title`, `heading`, `body`, `label`, `caption` or `code`; set `element` (`h1`
to `h6`, `p`, `span`) separately for the document outline.

## Size and readability

### Body text size on desktop screens
Body text on desktop app screens is 14 to 16px. Dense business tools (tables, inspectors, admin consoles) commonly use
14px for table cells and secondary text, with 16px for paragraphs people read. GOV.UK uses 19px body on large screens
for public services read by everyone; Butterick recommends 15 to 25px for web body text, which is aimed at reading
rather than scanning. Treat 14px as the floor for anything a person must read to do their job, and 16px as the default
for prose, help text and forms. Sizes in rem follow the browser's font size setting, which people with low vision use;
sizes in px on the root do not. WCAG 1.4.4 requires text to resize to 200% without loss of content or function.

In StateUI: the `body` role is 16px and `label` and `code` are 14px in the default theme; leave sizes in rem.

### Body text size on phones and the 16px input rule
Body text on a phone is 16px; anything smaller makes people zoom or hold the device closer. Form inputs on a phone must
use at least 16px text: iOS Safari zooms the page when a person focuses an input whose font size is under 16px, and
the page stays zoomed after the field loses focus. Turning off zoom in the viewport meta tag to hide this breaks WCAG
1.4.4 (resize text) and is the wrong fix. Apple's HIG uses 17pt for body text on iOS, and Material 3's body large is
16sp. Captions and timestamps on a phone can be 12 to 13px, but buttons, tabs and list rows keep 14px or more, and
primary actions 16px.

In StateUI: fields take their size from the theme's control and label tokens; check every screen with a 375px
screenshot and keep input text at the `body` role size.

### Smallest usable text size
The smallest usable text size in an app interface is 12px, and only for captions, timestamps, chart axis labels,
badges and legal notes. Text a person must act on (buttons, links, menu items, form labels, error messages) stays at
14px or more. Under 12px, letterforms lose their counters on ordinary screens, and many people cannot read it at all.
WCAG sets no minimum size, but small text needs more contrast to stay legible, and a muted grey at 11px fails both
in practice. If a layout only fits by shrinking text below 12px, the layout is wrong: drop a column, truncate, or move
detail behind a press.

In StateUI: `caption` (12px by default) is the smallest role; never set a smaller size through a theme's own tokens.

### Line height for body text
Line height (leading) for body text is 1.4 to 1.6 times the font size. WCAG 1.4.12 (text spacing) requires that content
still works when a person sets line height to 1.5, paragraph spacing to 2 times the size, letter spacing to 0.12 and
word spacing to 0.16 times the size, so fixed-height boxes that clip text fail. Longer lines need more leading so the
eye finds the start of the next line; short lines in table cells and labels can use 1.3 to 1.4. Fonts with a large
x-height, such as Inter or Segoe UI, need slightly more leading than fonts with a small x-height. On a 4px grid,
choose line heights that are multiples of 4px: 16px text on 24px lines, 14px on 20px, 12px on 16px.

In StateUI: `font.leading.normal` is 1.5 and is used by `body`, `label`, `caption` and `code`.

### Line height for headings
Line height for headings is tighter than for body, 1.1 to 1.3 times the font size, because large text with body
leading looks like separate lines rather than one heading. The larger the size, the tighter the ratio: a 36px display
figure reads well at 1.1, a 20px section heading at 1.25 to 1.3. A heading that wraps to two lines is where too-loose
leading shows most. Keep the space above a heading larger than the space below it, so the heading groups with the
content it introduces; Refactoring UI and Butterick both make this point.

In StateUI: `display`, `title` and `heading` use `font.leading.tight` (1.2) in the default theme.

### Line length for body text
Line length (measure) for body text is 45 to 75 characters per line, with about 66 as the usual target for one column of
prose; Butterick suggests 45 to 90 for the web, and WCAG 1.4.8 (AAA) asks for no more than 80 characters. Lines much
longer than that make the eye lose its place on the return; much shorter lines break phrases and make the text jump.
In apps the limit applies to paragraphs, help text, descriptions, articles and messages, not to tables, which are read
by column. Set the limit with a maximum width in `ch` or `rem` (about 34 to 42rem for 16px text) rather than by
narrowing the whole screen; the rest of the screen can still use the full width.

In StateUI: give a reading column `placement: { maxWidth: "42rem" }`, as the `feed` shell does, or use the theme's
`size.width` steps (22, 32 and 48rem) for forms and dialogs.

### Paragraph spacing and text blocks
Paragraph spacing separates paragraphs with a gap of about 0.75 to 1 line rather than with an indent, which suits
screens better than the first-line indent of print. Avoid both an indent and a gap at once. Keep paragraphs short in
apps: two to four sentences, because people scan screens rather than read them. Long help text belongs behind a
disclosure, an info tip or a help link rather than above a form. Lists of steps or facts read faster than the same
content written as a paragraph.

In StateUI: put paragraphs in a `column` with gap `md`; texts with `element: "p"`; long help behind `disclosure` or
`infoTip`.

## Hierarchy

### One h1 per screen and heading levels
Each screen has exactly one h1, the screen's title, so screen-reader users can jump to it and know where they are.
Below it, use no more than three visible heading levels in an app screen: the screen title, section headings, and
sometimes a group heading inside a section. A fourth level usually means the screen holds too much and should be split
into tabs or separate screens. Heading levels in the markup must not skip (h1 then h3) because assistive technology
uses them to build an outline, even when the visual sizes do. The visual role and the markup level are separate
choices: a small group heading can be an h3 drawn in the `label` role.

In StateUI: one text with `element: "h1"` per screen, usually in `title`; sections use `h2` with `heading`.

### Weight and size for hierarchy
Visual hierarchy in type comes from size, weight and colour together, and the best results change two of them rather
than pushing one to an extreme. A section heading at 18px semibold over 16px regular body reads as a heading; a 24px
regular heading may not. Refactoring UI advises de-emphasising secondary text (smaller, lighter colour) instead of
making primary text ever bigger and bolder. Use two or three weights per family: regular (400) for body, medium or
semibold (500 to 600) for labels, headings and emphasis, bold (700) for titles and key figures. Light weights (300 and
under) lose contrast at small sizes and should only be used for large display text, if at all.

In StateUI: the default theme has `font.weight` regular 400, medium 500 and bold 700; `heading` is medium, `title`
and `display` bold.

### Emphasis inside running text
Emphasis inside running text uses italic or a heavier weight, not underline, capitals or colour alone. Underline is
read as a link on screens. Colour alone fails people who cannot see the difference (WCAG 1.4.1, use of colour), so a
coloured word also needs weight or an icon. Emphasise a few words, not whole sentences; when everything is bold
nothing stands out. Butterick suggests using bold or italic but rarely both together.

In StateUI: a sentence with emphasised parts is a panel with `flow: true` holding texts, the emphasised one with a
heavier role or `tone`.

## Font choice

### System font stacks for app interfaces
A system font stack uses the operating system's interface font: San Francisco on Apple devices, Segoe UI on Windows,
Roboto on Android and Chrome OS, with `system-ui` as the generic name. System fonts load instantly, have hinting tuned
for each platform, support many scripts, and look native, which suits business apps. Their cost is that the app looks
slightly different per platform and has no brand voice. A web font such as Inter, IBM Plex Sans or Source Sans adds
identity and identical metrics everywhere, at the cost of a download, a possible layout shift, and limited script
coverage. If a web font is used, end its stack in system fonts so text renders before the font loads and for scripts
the font lacks.

In StateUI: `font.family.sans` defaults to `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`; facets ship no
fonts, so every typography facet ends in system fonts.

### Humanist and geometric sans-serif fonts
Humanist sans-serif fonts (Segoe UI, Source Sans, Fira Sans, Open Sans, Frutiger-like faces) have letterforms based on
handwriting, open apertures and varied stroke widths; they stay legible at small sizes and suit dense, text-heavy
business screens. Geometric sans-serifs (Futura-like faces, Montserrat, Poppins) are built from circles and straight
lines; they look modern and confident in headings but have closed apertures and round letters that blur at small sizes
and in long text. Neo-grotesques (Helvetica, Inter, Roboto) sit between them and are the common default for interfaces.
For a data-heavy app pick a humanist or neo-grotesque face; reserve geometric faces for headings, brands and
consumer screens. A font with a clear difference between capital I, lowercase l and digit 1 helps with codes.

In StateUI: the theme org has typography facets named `humanist`, `geometric`, `editorial` and `technical`; pick by the
app's subject, then check a table screen for legibility.

### Serif fonts for editorial content
Serif fonts suit long reading: articles, reports, letters, knowledge bases, journals and anything meant to feel
editorial or traditional (law, publishing, finance reports). On modern screens serifs are as legible as sans-serifs for
body text; the choice is about tone. In app chrome (buttons, menus, tables, form labels), a sans-serif is still the
norm, so a serif usually appears only in headings or in the reading pane. Choose a serif with a large x-height and
sturdy serifs for screen use (Georgia, Source Serif, Merriweather); thin, high-contrast display serifs break up at
small sizes.

In StateUI: `font.family.serif` defaults to Georgia; the `editorial` typography facet suits magazine, feed and document
screens.

### Monospace fonts for codes and identifiers
Monospace fonts set every character in the same width. Use them for code, API keys, IDs, serial numbers, SKUs, IBANs,
hashes and log lines, where people compare characters one by one and need 0 and O, 1 and l told apart. Do not use
monospace for ordinary numbers in tables: tabular numerals in the body font align digits without the wide, mechanical
look. Monospace text looks larger than proportional text at the same size, so set it one step smaller (14px beside 16px
body). Group long codes in blocks of four or five characters with spaces for reading, while copying the code without
spaces.

In StateUI: the `code` role uses `font.family.mono` at 14px; a `codeBlock` shows multi-line code.

### Pairing at most two font families
Font pairing combines families, and an app interface needs at most two: one for the interface and body, and optionally
one for headings or for code. Many strong interfaces use a single family in several weights. Pairs that work contrast in
one clear way (a serif heading over sans body, or a sans with a mono for code) while sharing proportions, such as
x-height. Two similar sans-serifs side by side look like an error. Superfamilies (IBM Plex Sans, Serif and Mono; Source
Sans, Serif and Code) give matched pairs with no guesswork. Each extra web font family costs a download and a chance
of layout shift.

In StateUI: a typography facet sets the families for every role at once; a theme's own tokens can set
`text.title.family` to the serif for a serif-heading pair.

## Numbers

### Tabular numerals for tables and money
Tabular numerals (lining figures with equal widths) give every digit the same width, so columns of numbers line up
digit under digit and values do not jiggle when they change. Use them in tables, money amounts, totals, timers,
counters, scores, prices and any figure that updates live. Proportional numerals look better in running text, where
alignment does not matter. In CSS the setting is `font-variant-numeric: tabular-nums`; system UI fonts support it,
and some display web fonts do not, which should be checked before choosing a font for a financial app. Old-style
numerals (with descenders) do not suit tables at all.

In StateUI: table rows, description lists, action bars, meters and sheets already set tabular numerals; a `stat`
formats its figure for the locale.

### Aligning numbers in tables
Numbers in tables are right-aligned, with the column heading aligned the same way as its values, so units, tens and
hundreds sit in the same place and the eye compares magnitudes by length. Give every value in a column the same number
of decimals (2.50, not 2.5) so decimal points line up. Put the unit or currency in the heading ("Amount (EUR)") rather
than repeating it in every cell, or align it consistently. Text columns stay left-aligned (start-aligned in RTL), and
short codes or status chips may be centred. Dates in a fixed format can be left-aligned; durations and quantities are
numbers and go right.

In StateUI: a table column takes `align: "end"`, `format` (`number`, `percent`, `currency`, `duration`, `date`,
`dateTime`), `currency` and `fractionDigits`.

### Formatting numbers, money and dates for the locale
Number formatting depends on the locale: the decimal separator, the grouping separator and the place of the currency
symbol all change (1,234.56 in English, 1.234,56 in German, 1 234,56 in French with a narrow no-break space). Always
format numbers with the locale's rules rather than by joining strings, and never parse a displayed number back as data.
Show money with its currency, negative amounts with a minus sign or brackets consistently (and a colour as an addition,
not the only sign), and large figures abbreviated only where precision does not matter (1.2M on a dashboard tile, the
full figure in the table and on hover).

In StateUI: `stat`, table columns with `format` and the text `values` placeholders format for the app's locale; see the
guide topic `texts`.

## Fitting text

### Truncation versus wrapping
Truncation cuts text to a fixed length with an ellipsis; wrapping lets it run onto more lines. Wrap by default for
anything a person needs to read in full: names in forms, error messages, descriptions, headings, button labels in
other languages. Truncate only where space is fixed and the full value is available another way: table cells, list
rows, cards in a grid, breadcrumbs, tabs. When truncating, show the full text on hover or focus and on the detail
screen, cut at the end (or in the middle for file names and paths, where the ends matter), and limit multi-line
clamps to two or three lines. Never truncate numbers, prices or dates: shorten the format instead.

In StateUI: a text's `truncate` is the most lines before an ellipsis (0 wraps); table columns truncate to one line by
default; breadcrumb, stepper, chipList, actionBar and link take `truncate` too.

### Avoiding widows and awkward breaks in headings
A heading that wraps should break between phrases, and should not leave one short word alone on the last line. On the
web, `text-wrap: balance` evens out the lines of short headings and `text-wrap: pretty` reduces lone words at the end
of paragraphs (support varies by browser, unverified for all engines). Without those, write shorter headings or allow
a wider column. Keep names, amounts with units and dates together with no-break spaces where a split would mislead
("EUR 1,200", "12 May").

In StateUI: write headings short enough to fit at 375px in one or two lines, and check them in the phone screenshot.

## Capitals and spacing

### All caps and letter spacing
All caps text is harder to read in runs because every word has the same rectangular outline, so use it only for short
labels of one to three words: an overline above a group, a table column group, a badge. Set capitals one size smaller
than the surrounding text and add letter spacing of about 5 to 10% (0.05 to 0.1em); Butterick recommends 5 to 12% for
capitals. Lowercase body text needs no added letter spacing, and large headings often look better with slightly
negative spacing (-1 to -2%). Never write buttons, whole headings or sentences in capitals; screen readers may also
spell out some capitalised words letter by letter. Store the text in sentence case and apply capitals in styling,
so translations and screen readers get normal text.

In StateUI: a text with `caps: true` writes spaced capitals from sentence-case text, and pairs with `muted` for a small
group heading.

### Sentence case for interface text
Sentence case (only the first word and names capitalised) is the recommendation of Material 3, Fluent 2, Atlassian,
GOV.UK and Carbon for buttons, headings, labels and menu items. It reads faster, translates more cleanly (German
capitalises all nouns, which title case conflicts with), and avoids arguments over which small words to capitalise.
Apple's HIG uses title case for some elements such as buttons and menu items on its platforms. Pick one convention per
app and apply it everywhere.

In StateUI: write `_text`, `_label` and `_title` values in sentence case; use `caps` only for overlines.

## Labels and values

### Labels versus values on detail screens
On a detail screen or record view, the label names the field and the value is the data; the value is what people came
for, so it carries the emphasis. Show labels in a smaller size or the secondary text colour (14px muted), and values in
body size and the primary colour. Do not make labels bold and values regular: that reverses the hierarchy. Put the
label above the value on phones and in narrow columns, and beside it (in a column aligned to the start) on wide
screens with many short fields. Keep label text short and consistent with the form that edits the same field, and
show an empty value as a dash or "Not set", never as a blank that looks like a rendering error.

In StateUI: a `descriptionList` lays out terms and values, and takes one column below its `stackBelow`.

### Form labels, hints and errors
Form labels sit above the field on phones and in most web forms because they scan fastest and leave room for long
translations; labels beside the field suit dense desktop settings with short labels. Use the label role (14px,
medium) for the label, the caption role (12 to 14px, secondary colour) for a hint below or under the label, and
an error message in the danger colour with an icon, placed next to the field and written as what to do. Placeholder
text is not a label: it disappears on typing, is often too faint to pass contrast, and is read inconsistently by
screen readers. Mark optional or required fields consistently; GOV.UK marks the optional ones.

In StateUI: `form.titlePosition` sets where field titles go (fields default to `auto`, following the form), and a form
puts titles on top below its `stackBelow`.

## Colour and contrast

### Text colour levels: primary, secondary and muted
Text colour in an app uses three levels: primary for content and headings, secondary for labels, metadata and supporting
text, and muted or disabled for placeholder and unavailable items. More levels than that cannot be told apart. Use
greys from the theme's neutral ramp, not opacity over arbitrary backgrounds, so contrast stays predictable; Refactoring
UI suggests tinting greys slightly toward the brand hue. Pure black text on pure white is harsh on large screens, so
primary text is usually a very dark grey (around neutral 900). Disabled text is exempt from WCAG contrast rules but
should still be readable enough to show what is unavailable.

In StateUI: the colour tokens are `color.text.base`, `color.text.muted`, `color.text.disabled` and
`color.text.inverse`; a text's `muted: true` uses the quieter colour.

### Contrast requirements for text
Text contrast under WCAG 2.2 1.4.3 (AA) needs a ratio of at least 4.5:1 between text and its background, and 3:1 for
large text, which is 24px regular or 18.66px (14pt) bold and up. AAA (1.4.6) asks for 7:1 and 4.5:1. Icons and the
borders of inputs need 3:1 against their surroundings (1.4.11, non-text contrast). Check muted text on every surface it
appears on, including raised cards, stripes in tables, hover and selected rows, and dark mode; a grey that passes on
white often fails on a light grey panel. Text over images needs a scrim or a solid band behind it. APCA, proposed for
a future WCAG, weighs size and weight more finely but is not a requirement (unverified for its final status).

In StateUI: the theme tools report contrast for a theme with its facets applied; read the report after changing a
palette.

### Coloured text and links
Coloured text should be rare: links, status words and the occasional accent. Links in running text need more than
colour to be found, usually an underline, because WCAG 1.4.1 requires that colour not be the only signal unless the
link colour has 3:1 contrast with the surrounding text and gains a further cue on hover or focus. Links in navigation
and menus are recognised by position and need no underline. Status text (overdue, paid, failed) pairs colour with a
word or icon. Text in the brand or accent colour on white often falls below 4.5:1 with light brand colours; use the
darker shade of the ramp for text.

In StateUI: `link` for links; `tone` on a text or `badge` for status, with the word itself saying the status.

### Dark mode type adjustments
Dark mode type needs adjustment, not just inverted colours. White text on near-black looks heavier and can bloom, so
primary text in dark mode is usually an off-white (around 87 to 92% lightness) and thin weights should be avoided.
Large blocks of light text on dark backgrounds tire the eyes in long reading. Muted greys need to be rechecked for
contrast against the dark surface, and coloured text needs lighter shades than in light mode. Shadows give no
hierarchy on dark surfaces, so weight and size do more of the work.

In StateUI: a palette facet's `mode` overlay (light, dark, contrast) sets the text colours per mode; check screenshots
in each mode the app offers.

## Localisation

### Text expansion in German and other languages
Text expansion is the growth of interface strings in translation. German, Finnish, Dutch, French and Spanish strings run
about 20 to 35% longer than English, and short strings grow far more: a three-letter label can double or triple (IBM's
and W3C's guidance gives up to 200 to 300% for strings under ten characters). German compound words ("Rechnungsadresse",
"Benutzereinstellungen") cannot break at a space, so a narrow column or button overflows. Design for it: avoid
fixed-width buttons and tabs, let labels wrap, allow hyphenation (`hyphens: auto` with the language set), and test
with the longest language the app ships. Abbreviations are a poor fix; rewrite the English shorter instead.

In StateUI: test each screen with the app's longest locale through `ui_locale_write`, at full width and at 375px;
strips with `overflow: scroll` keep a long tab bar usable.

### CJK text in app interfaces
Chinese, Japanese and Korean (CJK) text is usually shorter than English in characters but each glyph is complex and
square, so CJK text needs a slightly larger size (often 1 to 2px more than Latin body) and looser line height (1.6 to
1.8) to stay legible. CJK has no italics and rarely uses bold in body text; emphasis uses weight carefully or marks.
Lines break between almost any characters, with rules about punctuation that the browser applies when the `lang`
attribute is set. System fonts cover CJK well; most Latin web fonts do not, which is another reason to end a stack in
system fonts. Letter spacing added for Latin capitals should not apply to CJK.

In StateUI: set the app's locale so the language attribute is right; facets end every stack in system fonts, which
cover CJK.

### Right-to-left languages
Right-to-left (RTL) languages such as Arabic, Hebrew, Persian and Urdu mirror the layout: text aligns to the right,
navigation and reading order run right to left, and directional icons (back, forward, progress) flip, while logos,
media controls and charts of time usually do not. Numbers inside RTL text still run left to right. Use logical
properties (start and end, not left and right) everywhere so mirroring is automatic. Arabic script needs a larger size
than Latin for the same legibility and more line height, and must never take letter spacing, which breaks the joined
letters.

In StateUI: alignments are `start`, `center` and `end`, and region and layout settings are logical, so screens mirror
with the locale.

## Common mistakes

### Common typography mistakes in app screens
These are the typography mistakes most often seen in generated and hand-built app screens:
- Too many sizes and weights: every element styled on its own, so nothing has a clear rank.
- Several h1s, or headings chosen for their look so the outline skips levels.
- Light grey text below 4.5:1, especially placeholder-like hints and muted text on tinted panels.
- Form inputs under 16px on phones, which makes iOS zoom.
- Full-width paragraphs running 120 characters or more on a wide monitor.
- Bold labels with regular values on detail screens.
- Centred body text longer than two lines, which loses the left edge the eye returns to.
- Proportional digits and left-aligned numbers in money columns.
- Capitals for buttons and whole headings, and capitals typed into the source text.
- Fixed-width buttons and tabs that overflow in German.
- A decorative display font used for body text or table cells.
- Truncated names with no way to see the full value.

In StateUI: name a `textRole` for every text, one `h1` per screen, and check each screen at full width and at 375px.

## Sources

- W3C: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), including 1.4.3 contrast, 1.4.4 resize text, 1.4.8 visual
  presentation, 1.4.11 non-text contrast and 1.4.12 text spacing;
  [Understanding text spacing](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html);
  [Internationalization: text size in translation](https://www.w3.org/International/articles/article-text-size);
  [Styling vertical and RTL text](https://www.w3.org/International/questions/qa-html-dir).
- Material 3: [Typography](https://m3.material.io/styles/typography/overview),
  [type scale tokens](https://m3.material.io/styles/typography/type-scale-tokens).
- Apple Human Interface Guidelines: [Typography](https://developer.apple.com/design/human-interface-guidelines/typography).
- Fluent 2: [Typography](https://fluent2.microsoft.design/typography).
- IBM Carbon: [Typography](https://carbondesignsystem.com/elements/typography/overview/),
  [type sets](https://carbondesignsystem.com/elements/typography/type-sets/),
  [globalization](https://carbondesignsystem.com/guidelines/content/globalization/).
- Atlassian Design System: [Typography](https://atlassian.design/foundations/typography),
  [writing style](https://atlassian.design/content/writing-guidelines).
- GOV.UK Design System: [Type scale](https://design-system.service.gov.uk/styles/type-scale/),
  [Typeface](https://design-system.service.gov.uk/styles/typeface/).
- Matthew Butterick: [Practical Typography](https://practicaltypography.com/), chapters on point size, line length,
  line spacing, all caps and letterspacing.
- Adam Wathan and Steve Schoger: [Refactoring UI](https://www.refactoringui.com/).
- MDN: [font-variant-numeric](https://developer.mozilla.org/docs/Web/CSS/font-variant-numeric),
  [text-wrap](https://developer.mozilla.org/docs/Web/CSS/text-wrap).
- WebAIM: [Contrast and color accessibility](https://webaim.org/articles/contrast/).
- Modern Font Stacks: [system font stacks](https://modernfontstacks.com/).
