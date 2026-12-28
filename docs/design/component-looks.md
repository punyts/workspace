# Component looks: more dials for themes to turn

Status: built (2026-12-27).

Asked for on 2026-12-27: "Have we finished with our goal? Do our apps have more variability now? Let's test. Do tabs
have several variations/styles? Like, underlined, badge, etc.?" Then: "Let's do one more, thorough, pass on our
components, including composites, to see if there are any other switches or dials we can use to create more
variability." This doc covers the first tier of what that pass found and the style bugs it found. Then, on
2026-12-27: "Let's do tier 2 and 3", the second and third tiers.

## The problem
The theme presentation facet (`docs/design/theme-presentation.md`) lets a theme choose a component's look properties.
It can only choose what a component offers, and most of the looks that make apps alike are fixed in CSS:
- A button has one hover (`filter: brightness(0.92)`), no shadow and no capitals option.
- A clickable card changes only its cursor; a card has no accent bar and no overlay layout.
- A stat tile is bare text, with no surface, icon or accent.
- Lists, tables and trees have no row hover, and all three mark a selected row with the same sunken fill.
- A nav holds only menu items (no section headings) and has no surface, divider or shadow of its own.
- A modal's border is fixed at none, its backdrop cannot blur, and its header and close button have one look.
- tabs `indicator`, nav `indicator` and modal `side` exist but are not themed.

The presentations also use little of what is themed. The 12 presentations set 82 settings, more than half of them the
field `titlePosition` and `variant` that all 12 set. No presentation sets a button, card, alert, badge, panel or
accordion `variant`. And agents choose by subject: in the after-shell-use trial all three store builds chose
`minimal`, all three bookings `roomy`, and finance `classic` twice. More dials change nothing unless presentations set
them differently and agents spread their choice.

## Design
Three parts, built together.

### 1. New look properties (stateui-components)
Every row is themed. A shared property (`variant`, `corners`, `elevation`, `size`, `density`) is themed by being
shared; a component's own property is marked `"themed": true`. The first value is today's look and the default, so no
app changes until a theme or node sets one. All are CSS only unless the row says otherwise.

| Component | Property | Values |
|---|---|---|
| button, toggle-button | `elevation` (shared, new) | flat, raised |
| button, toggle-button | `caps` | false, true |
| button, toggle-button | `hover` | darken, lift, tint |
| card | `hover` (only with `interactive`) | none, lift, outline, fill |
| card | `accent` (with shared `tone`, new, no default) | none, top, start |
| card | `titleStyle` | heading, title, label |
| card | `orientation` gains `overlay` (not themed: it depends on the content) | vertical, horizontal, overlay |
| stat | `appearance` | plain, boxed, accentBar |
| stat | shared `corners`, `elevation` (for boxed) | |
| stat | `icon` (node only) and `iconPosition` | chipStart, chipTop; markup and controller |
| stat | `deltaStyle` | text, badge |
| alert | `accent` | none, start, top |
| alert | `titleLayout` | stacked, inline |
| table | `rowRules` | rows, grid, none; table and table-row |
| table, list | shared `variant`, `corners` | table ghost, outline; list ghost, outline, soft (inset grouped) |
| table, list, tree | `hover` | none, row; in record-list's rows |
| table, list, tree | `selectedStyle` | fill, soft, bar |
| table | `headerCase` | normal, upper |
| list | `dividerInset` | full, inset |
| tree | `guides` | none, lines |
| nav | shared `variant` | ghost, soft (sunken sidebar), solid (inverse or accent sidebar) |
| nav | shared `elevation` | flat, raised |
| nav | `divided` | false, true |
| nav | `text` (a section heading) and `divider` children | state (`childComponents`), CSS and controller |
| nav | `indicator` themed | fill, line, pill |
| tabs | `indicator` themed, gains `enclosed` and `soft` | line, pill, enclosed, soft |
| modal | `side` themed; `start` and `end` node only | center, end, start, bottom |
| modal | `headerAlign` | start, center |
| modal | `closeStyle` | plain, filled, outline |
| modal | `footerStyle` | plain, sunken |
| modal | shared `variant` | ghost, outline |
| modal, command-palette | `backdrop` | dim, blur, none |

The selected-row and hover looks for table, list and tree live once in `record-list.view.css`, as two custom
properties the three components set from their own value. Modal's header, close button, footer and backdrop live in
`src/shared/css/overlay.css`, which drawer and sheet looks share.

### 2. Style bugs (fixed first)
- Button, toggle-button, badge, chip, segmented, heading, markdown and rich-text read the text role's `case` and
  `tracking` tokens, as text does, so a typography facet that sets capital labels reaches them. Button `caps: true`
  then only sets the label role's case.
- Checkbox, switch, segmented and info-tip use `--ui-focus-width` and `--ui-focus-offset` instead of a fixed `2px`.
- Alert's shared `variant` is narrowed to solid, soft, outline and ghost: `underline` drew as soft and `link` as ghost.
  `accent` above gives the bar look.
- Links in markdown and rich text take the link's `--tone-text`, not `--ui-color-focus`.
- A `codeblock.color` token beside `codeblock.fill`, so a theme can draw dark code blocks in a light app.

### 3. Presentations that differ, chosen by mood
`themes:build` (`stateui-mcp/scripts/themes/presentations.mjs`) gives each of the 12 presentations a value for every
tier 1 property where the default does not fit it, so that no two presentations draw a button, card, stat, nav, tabs,
table and modal the same. For example: playful raises and lifts buttons, accents cards on top and uses a solid nav;
minimal keeps flat outline cards, rule-less tables and a line indicator; denseData uses grid tables, `selectedStyle:
bar` and capital headers; cupertino uses inset grouped lists, bottom-sheet modals on a phone and a centred header; material
raises buttons, uses `tabs.indicator: line` and filled close buttons; fluent uses `nav.indicator: line` and a sunken
modal footer; editorial uses `card.titleStyle: title` and an `enclosed` tab look. The build checks that every pair of
presentations differs in at least a set number of these properties.

The guide's presentation topic (`statenet/src/stateui/infrastructure/mcp/guide.ts`, `PRESENTATION`) gives each
presentation its mood in words (bold and friendly, quiet, dense, native, ...) beside its subjects, and tells the agent to
choose by the mood the plan gave the theme, not only by the subject. Build step 2 says the same in its one line.

### Measuring it
One trial over the after-shell-use requests (store, booking, finance) and the shell-hints requests (habits, clinic,
news), three builds each: count the distinct presentations per request and compare screenshots of builds of one
request.

Run on 2026-12-27 (`.measurements/looks`), before card looks existed. The presentation each build chose, and its
minutes:

| Request | Build 1 | Build 2 | Build 3 |
|---|---|---|---|
| store | minimal, 7.3 | roomy, 7.3 | roomy, 11.5 |
| booking | roomy, 7.1 | roomy, 7.3 | roomy, 8.0 |
| finance | classic, 8.2 | classic, 9.8 | classic, 7.2 |
| habits | roomy, 14.3 | roomy, 10.4 | none, 10.5 |
| clinic | denseData, 13.0 | denseData, 15.2 | denseData, 17.9 |
| news | editorial, 6.8 | editorial, 5.2 | editorial, 7.0 |

Every build but one chose a presentation, and the choice follows the subject: five of six requests drew the same one
three times, so builds of one request look alike (clinic-2 is nearly clinic-1). The screen trees still differ: 73
screens give 69 distinct signatures, two shared across builds, none alike within an app. habits-3 chose none because it
made its theme from the cupertino preset, and a theme copied from a preset dropped the presentation the preset names;
`CreateTheme` now links that facet into the copy (statenet, `WriteTheme.test.ts`). Every finance build drew classic's
start rule on its cards, which led to card looks below. booking-3's card buttons sit at different heights across cards
of different lengths.

## Card looks
Asked for on 2026-12-27, after the looks trial showed every finance build drawing cards with a thick start rule: "Give
each presentation a few card looks to pick from". Agents choose one presentation per subject and keep it, so one
presentation must offer more than one card.

Seven card looks each set a card's frame (`variant`, `elevation`, `accent`, `dividers`): outlined, raised,
soft, ruled, capped, sectioned and bare. Each presentation offers two of them beside its own look, as presentations of
their own named `<presentation><Look>` (`universal.presentation.classicCapped`): the same settings with that card
frame. A part name may not start with another part's name and a dot, so the look is a suffix, not a segment. The card's
title, hover and media stay the presentation's. The guide lists them and says any of the three suits most cards, with
what each marks well: ruled and capped categories and statuses, sectioned cards with actions, soft and bare pictures
and reading, outlined and raised grids of records. A card look also sets panel `sections` to `card` (`plain` for bare): roomy and
stage unbox the cards in a panel, which would draw every look as bare text.

## Choosing by character, not subject
Asked for on 2026-12-27, after the second trial's three store builds all chose everforest and minimalSoft: "Find out
why the presentation choice is fixed by subject", then "Let's make sure that we update the guide and descriptions to
help out if appropriate", then "Could we get away from a mood generator, by changing the guide to provide more specific
instructions?"

The choice was fixed by subject in both trials: everforest for 8 of 9 store, booking and habits builds in the first,
green and classic for every finance build, denseData for every clinic build, editorial for every news build. The
request names no mood, the plan step said to choose colours "that suit the subject", the presentation topic listed each
presentation with the subjects it suits, and the card looks were given by what cards hold ("soft or bare for pictures").
So the agent looked the subject up, and one request always gave one look.

The builds already differ in what they invent: the three plant shops were Fern & Frond, Fern & Folly and Fernhouse, and
booking-3's guesthouse was a Georgian townhouse above a harbour, which led it to stone, a brick accent and serif type.
The guide now ties the look to that. The plan says the app's character in a line (who uses it, the place, its price, its
age, how it speaks: from the request, the rest invented to fit, as the name is), and the look follows from it: the
palette from the place and price, the type from the age and voice, the presentation from a list by character with
places of any subject that have it (playful: a backpacker hostel, a kids' club; classic: a law firm, a family bank), and
the card look. ui_theme_create's preset argument says to choose by character, not the subject's usual colour. A brand or
look the request names wins.

No random choice: real requests differ in their details, and the look follows them. Identical requests vary only as far
as what the agent invents varies.

### The trials of the guide
Two trials ran side by side on 2026-12-27/28 (`.measurements/looks2`, `.measurements/character`); each build used the
guide built when it started. The second looks trial, three builds of each request, palette (or preset) and presentation:

| Request | Guide | Build 1 | Build 2 | Build 3 |
|---|---|---|---|---|
| store | subject | everforest, minimalSoft | everforest, minimalSoft | everforest, minimalSoft |
| booking | subject | everforest, roomyRaised | everforest, roomyRaised | stone and serif, roomyRaised |
| finance | mood | rosePine, minimalSoft | kanagawa, minimalSoft | kanagawa, minimalSoft |
| habits | mood | rosePine, roomy | gruvbox, roomyRaised | rosePine, roomy |
| clinic | character | slate, denseDataOutlined | nord, denseDataOutlined | slate, denseDataSectioned |
| news | character | stone, editorialSectioned | everforest, roomy | gruvbox and serif, editorialRuled |

The mood guide moved every build off the subject's look, then gave one new look per request: told to prefer a mood
other than the first, the agent took the same second one. The character trial, one build each of the plain requests
and of variants that change only who the app is for (`test/measurement/requests.md` in stateui-mcp):

| Request | Plain | Young and cheap | Established |
|---|---|---|---|
| store | orange, roomyRaised | ayu, playfulSoft | stone and serif, editorial |
| booking | solarized, roomyRaised | ayu, playfulCapped | gruvbox and serif, editorialSectioned |
| finance | nord, minimalSoft | catppuccin, playfulSoft | stone, humanist type, classicCapped |

Nine builds drew nine looks with seven palettes, and each follows the business the agent invented (Leaf & Loam, a
glasshouse; Hartwell & Daughters, since 1931; Stubborn Leaf, "plants that refuse to die"; The Lantern & Hare, a coaching
inn since 1741; Andorinha, a hostel in Bairro Alto; the Whitfields' household ledger; Stretch, a student account). A
request that states its character still gives one presentation: every clinic build is a busy back office and drew
denseData. A plain request with no place to invent leans calm (four finance builds on minimalSoft across the two
guides). Young builds chose ayu twice and established ones stone twice; one build per variant cannot show whether
those repeat. The clinic builds took 12 to 20 minutes, the habits builds 16 to 20, the rest 6 to 11. Flaws seen: a
slider's value repeated its last mark (fixed in stateui-components); the inn opened with no dates and no rooms (the
guide now has a screen's inputs seeded); booking-1's buttons
put navy text on a mid blue.

## Second and third tiers
Smaller dials, on controls, fields, overlays, charts and content. Each is reflected and themed, and its first value is
the look before. The presentations set them in `MORE_LOOKS` (`scripts/themes/presentations.mjs`), beside `LOOKS`.

| Area | Component: properties (default first) |
|---|---|
| Controls | switch `track` (filled, outline, soft), `thumbMark` (none, dot, check), `corners`; checkbox `corners`, `variant` (outline, soft); chip `selectedMark` (fill, check, outline); segmented `selectedMark` (raised, fill, underline), `variant` (soft, outline, ghost); select and selectField `selectedMark` (native, fill, check, bar) |
| Fields | the 14 boxed fields' `focusStyle` (ring, glow, underline); radioField `appearance` (plain, card, buttons), `labelSide` (end, start), and both on checkField; sliderField `thumbStyle` (ring, filled, bar), `track` (medium, thick, thin); pinField `variant` (outline, soft, underline) |
| Atoms | avatar `variant` (soft, solid, outline), `ring` (none, surface, tone), `fallback` (initials, silhouette); badge `caps`, `iconPosition`; link `icon`, `iconPosition`; divider `lineStyle` (solid, dashed, dotted), `weight` (thin, thick); progress `thickness` (regular, thin, thick), `striped`, `shape`; spinner `shape`; markdown `tableStyle` (grid, rows, striped, plain), `linkUnderline` (always, hover, none) |
| Navigation, overlays | pagination `variant` (outline, ghost, soft), `currentStyle` (fill, soft, outline, underline); breadcrumb `variant` (ghost, soft, outline); tooltip `appearance` (inverse, surface), `arrow`; popover `variant` (ghost, outline), `appearance` (surface, inverse), `arrow`; menu `variant` (ghost, outline); toolbar `variant` (ghost, soft, outline) |
| Charts, records | chart `grid` (auto, both, horizontal, none), `barCorners` (square, rounded, pill), `curve` (straight, smooth, step), `points` (shown, hidden); sparkline `type`, `curve`, `marker` (none, last, ends, extremes); calendar `gridLines` (all, rows, none), `headerStyle` (sunken, plain, accent), `outsideDays` (dimmed, shown, hidden); timeline `line` (solid, dashed, dotted, none), `markerStyle` (filled, outline, ring), `align` (start, end, alternate); stepper `connector` (line, dashed, thick, none), `markers` (numbers, dots, bars) |
| Content | accordion `itemStyle` (plain, divided, separated); disclosure `variant` (ghost, outline, soft), `toggleIcon` (chevron, plusMinus, caret); carousel `indicator` (dots, bars, numbers, none) |

A theme sets its choice on the host as an attribute, not in the node's state. So a template that drew a form by
`if` on the property, and a controller that read it from the store, ignored the theme: chart, sparkline, disclosure,
link, progress and spinner did until the screenshots showed it. They now draw every form and let the CSS pick one by the
host attribute, or read `themedValue` and follow `watchThemed`.

The screenshots also showed an `inner` title overlapping a radio group and a slider under material; an inner title now
sits in the box only of a field that has one.

No presentation sets disclosure's `variant`: inside an accordion every item took the fill, and the accordion's
`itemStyle` already sets the items apart.

Chat bubbles are a new molecule, `message`, the message list's default row: an avatar beside its content,
mirrored when the record's `own` is true, with a themed `appearance` (plain, bubbles). material, cupertino, playful and
roomy draw bubbles. The guide tells the agent to mark the reader's own messages, and the library's chat view exposes
`own`.

## Rules and Constraints
- A new look property's first value is today's look and its default: adding it changes no app.
- Every property here is a closed list; CSS uses theme tokens only.
- `elevation` stays a component setting, never a shared theme default (theme-presentation.md).
- A value the app writes on a node wins over the theme's.
- `themes:build` is the only writer of the theme org's presentations.
- A presentation's card looks never repeat its own card frame (`cardLookPresentations` refuses one that does).
- Text in a colour family takes `--tone-text` (card and alert accents, solid nav).
- A template never draws a themed property's form by `if` on `$.<property>`, and a controller never reads it from the
  store alone: the theme's value is only on the host. Draw every form and pick by the host attribute in CSS, or read
  `themedValue` and follow `watchThemed` (`src/shared/themed/themed.ts`).

## Decisions
None yet.

## As built
- stateui-components:
  - button and toggle-button `elevation`, `caps`, `hover`; card `hover`, `accent`, `titleStyle`, shared `tone` and
    `orientation: overlay`; stat `appearance`, `icon`, `iconPosition`, `deltaStyle`, shared `corners` and `elevation`
    (its markup gains a content column beside the icon chip); alert `accent` and `titleLayout`, its `variant`
    narrowed. Card's `tone` has no default and is reset at the card's sections, so it colours only the accent.
  - table `rowRules`, `headerCase`, `hover`, `selectedStyle`, shared `variant` and `corners`; list `dividerInset`,
    `hover`, `selectedStyle`, shared `variant` and `corners`; tree `guides`, `hover`, `selectedStyle`. The row looks are
    drawn once in `record-list.view.css` from `--sui-row-hover`, `--sui-row-selected`, `--sui-row-bar`, `--sui-row-rule`
    and `--sui-row-guides`; table-row reads `--table-row-rule` and `--table-cell-rule`.
  - nav shared `variant` and `elevation`, `divided`, themed `indicator`, `text` and `divider` children (`navItemKeys`,
    `src/shared/nav/items.ts`); tabs themed `indicator` with `enclosed` and `soft`; modal themed `side`, `headerAlign`,
    `closeStyle`, `footerStyle`, `backdrop` and shared `variant` (`src/shared/css/overlay.css`); command-palette
    `backdrop`. Blur is a fixed 4px: there is no blur token.
  - The style bugs: the label role's case and tracking in button, toggle-button, badge, chip, segmented, heading,
    markdown, rich-text, the card title and the stat label; the focus tokens in checkbox, switch, segmented and
    info-tip; the `markdown.link` and `richtext.link` tokens; the `codeblock.color` token.
  - New component tokens, as component CSS may not read accent colours: `recordlist.selected.soft` and `.bar`,
    `tabs.soft.fill` and `.color`, `card.accent`, `card.overlay.color` and `.scrim` (the base text colour over the
    surface colour, which contrast in every mode), `nav.solid.fill` and `.color` (the neutral pair), `stat.accent`,
    `stat.chip.fill` and `.color`.
  - An outline or soft list insets its rows (`--sui-row-pad`, read by record-list); a filled nav keeps its block padding
    where it sits flush.
  - `message` (`components/molecules/message/`), the message list's default row; `test/molecules/message.browser.test.ts`.
- magnetic: the editor's typing-label translations follow the new row (`scripts/system/editor/pages.mjs`).
  - Tests: `test/catalog.test.ts` (every new property's values, default and themed flag) and
    `src/shared/nav/items.test.ts`. No browser suite draws the new looks yet; screenshots of a page of them in each of the
    12 presentations were checked by eye (2026-12-27). A card in a row needs `grow` or a width: a layout host is
    an inline-size container, so it takes no width from its content.
- stateui-mcp: `LOOKS`, `MIN_LOOK_DIFFERENCES` (6) and `checkLooksDiffer` in `scripts/themes/presentations.mjs`, called
  by `themeParts`; the theme seed in `statenet/seed/5/theme` rebuilt.
- stateui-mcp: `CARD_LOOKS`, `CARD_CHOICES` and `cardLookPresentations` in `scripts/themes/presentations.mjs`; the 24
  card-look presentations are in the theme seed and in `universal.presentation.bundle`.
- stateui-components, second and third tiers: the properties in the table above, in each component's `state.json`
  and CSS; `src/shared/css/field.css` (`focusStyle`, the inner title only with a `.control`); `src/shared/spark/spark.ts`
  (curves and markers, for chart and sparkline); `themedValue` in the chart and sparkline controllers. Bundle gates
  raised: stateui-components `test/bundleSize.test.ts` to 504,098 bytes, stateui-app `CORE_GZIP_LIMIT` to 291,500.
  Tests: `test/catalog.test.ts` ("the second and third tiers of component looks"), `src/shared/spark/spark.test.ts`, the
  browser suite of each component changed (a theme's value on the host in `disclosure` and `sparkline`); screenshots of a
  page of them under none, material, playful, minimal, classic, stage and editorial were checked by eye (2026-12-27).
- stateui-mcp: `MORE_LOOKS` and `focus()` in `scripts/themes/presentations.mjs`; the theme seed rebuilt.
  `test/themePresets.test.ts` installs the theme org, as a preset links its presentation from it.
- statenet: the guide's presentation topic and build step 2 choose by mood; the topic lists each presentation's card
  looks and when each suits.
