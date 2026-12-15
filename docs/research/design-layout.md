# Layout and spacing of app screens

Status: research (2026-12-14).

This note collects the rules for laying out business app screens: the spacing scale, grouping, alignment and grids,
hierarchy and scanning, density, whitespace, surfaces, responsive design, app shells and navigation, headers and
toolbars, sticky actions, touch targets, reading width, dashboards, split views, and when to use a modal, a page or a
side sheet. It draws on WCAG 2.2, Material 3 (including its canonical layouts and window size classes), Apple's Human
Interface Guidelines, Fluent 2, IBM Carbon, Atlassian, AWS Cloudscape, GOV.UK, Nielsen Norman Group and Refactoring UI.
Each section ends with how to apply it in StateUI, where a node is `{ component, children, layout, placement, theme, on }`
and the layout types are a closed list: `column`, `row`, `grid`, `region`, `adhoc` and `flow`. Everything is written
in our own words; claims not confirmed against a current source are marked (unverified).

## Summary

| Rule | Value |
|---|---|
| Spacing scale | multiples of 4px: 4, 8, 12, 16, 24, 32, 48, 64 |
| Space inside a group | smaller than the space between groups, about half |
| Page margins | 16px on phones, 24 to 32px on tablets and desktops |
| Grid | 4 columns on phones, 8 on tablets, 12 on desktops; gutters 16 to 24px |
| Breakpoints | about 480, 768, 1024 and 1280px of container width |
| Phone navigation | bottom tabs for 3 to 5 top-level sections |
| Desktop navigation | side navigation for 6 or more sections; top bar for few |
| Primary action | one per screen, in a consistent place |
| Touch targets | WCAG 2.2 minimum 24 by 24px; 44 to 48px recommended |
| Reading width | 34 to 42rem (about 66 characters) for prose |
| Density | comfortable by default; compact for expert, data-heavy screens |
| Tables on phones | rows become cards, or columns drop by priority |
| Modals | short, focused tasks only; a page for anything long or linkable |

## Spacing

### Spacing scale on a 4-point or 8-point grid
A spacing scale is a fixed list of distances used for every padding, margin and gap. Most design systems use multiples
of 4px or 8px: Material 3 and Carbon build on 8 with 4 for fine adjustments; Atlassian and Fluent on 4 and 8. A useful
set is 4, 8, 12, 16, 24, 32, 48 and 64px. The steps grow faster than linearly because the difference between 40 and 44px
is invisible while the difference between 8 and 12 is not. Choosing from the scale removes guesswork, keeps rhythm
between screens, and makes distances meaningful: small steps inside a component, medium between components, large
between sections. Refactoring UI suggests starting with more space than seems needed and removing it.

In StateUI: the theme's `scale.space` runs 2, 4, 8, 12, 16, 24, 32, 48, 64 and 96px, and `space.inset`, `space.gap`
and `space.stack` name steps of it; never set a raw distance.

### Proximity and grouping
Proximity is the Gestalt principle that things close together are read as one group. In a layout it means the space
inside a group must be clearly smaller than the space between groups, about half or less: a label sits 4 to 8px from its
field, fields sit 16px apart, and form sections sit 32px or more apart. When the gaps are all equal, the screen reads as
one undivided list and people cannot tell which label belongs to which field. Grouping by space comes first; borders,
backgrounds and dividers are added only where space alone is not enough, for example in dense tables or where groups
have different actions.

In StateUI: layout `gap` is `sm`, `md` or `lg`: `md` (the default) inside a section, `lg` between the sections of a
screen; do not add spacer nodes or empty texts.

### Insets and padding of containers
An inset is the padding between a container's edge and its content. Give each surface one inset and do not stack them:
a plain section inside a padded page should sit flush on the page's content edge, otherwise nested content steps inward
and the left edges of texts no longer line up. Only a container with a visible surface of its own (a border, a raised
card, a dialog) needs its own inset. Use the same inset for side-by-side regions such as a toolbar, a navigation and a
content panel, so their text starts on the same line.

In StateUI: a padded panel gives one inset, and plain panels, forms, toolbars and navs inside it sit flush; `bordered`,
a `card` or `elevation: raised` makes a group a surface with its own inset; `padding: none` only on a panel that just
arranges others.

### Whitespace and its uses
Whitespace (empty space) is a layout tool, not wasted room. It separates groups, gives the primary content and action
room to stand out, and makes a screen look calm and trustworthy. Business screens often fail by filling every pixel, but
they can also fail with too much: a sparse form spread over a 1440px monitor forces long eye travel between label and
field. Put whitespace where it separates meaning (between sections, around the primary action, above headings) and keep
related things tight. Macro whitespace (page margins, section gaps) sets the overall feel; micro whitespace (line
height, padding in buttons and cells) sets legibility.

In StateUI: use `gap: lg` between sections, leave insets to the components, and cap wide content with
`placement.maxWidth`.

## Alignment and grids

### Alignment to a few vertical lines
Alignment means placing elements on a small number of shared edges. A good screen has few vertical lines that text starts
on, ideally one main edge down the left (the start side) of the content, with headings, fields, table text and buttons
all starting on it. Every additional edge adds visual noise. Left (start) alignment is easiest to scan in languages that
read left to right; centred alignment suits short, isolated content such as an empty state, a sign-in box or a
confirmation, not forms or lists. Align numbers in tables to the end. Check alignment by looking down the screen for
ragged starts, often caused by stacked paddings.

In StateUI: rows take `align` (`start`, `center`, `end`, `stretch`) and `justify` (`start`, `center`, `end`, `between`);
in screenshots at full width and 375px, text should start on one vertical line down the screen.

### Layout grid: columns, gutters and margins
A layout grid divides the content width into columns separated by gutters, inside outer margins. Common grids are 4
columns on phones, 8 on tablets and 12 on desktops (Material 3 and Carbon; Carbon uses 16 on large screens), with
gutters of 16 to 24px and margins of 16px on phones and 24 to 32px or more on larger screens. Twelve divides into halves,
thirds, quarters and sixths, which covers most dashboard and form layouts. Elements span whole columns; a sidebar is a
fixed width outside the fluid grid. App screens rarely need a strict visible grid, but sizing regions in whole columns
keeps unrelated screens consistent.

In StateUI: a `grid` layout takes `cols` and `rows` (1 to 12), `gap` and `collapseBelow`; children take `col`, `row`,
`span` and `rowSpan`.

### Sizing regions: fixed, fluid and bounded
Regions of a screen are fixed (a navigation rail, an inspector), fluid (the main content that takes the free room), or
bounded (fluid between a minimum and a maximum). A typical desktop layout gives a side navigation 220 to 280px, an
inspector or detail panel 280 to 400px, and the rest to content, with a maximum width on reading areas. Give each
fluid child a minimum width so it does not collapse to nothing before the layout stacks, and avoid fixed heights for
content that can grow, such as text in other languages.

In StateUI: in a `row` or `column`, `placement.grow` takes free room, `shrink: 0` keeps a child at its width, and
`basis`, `minWidth` and `maxWidth` take sizes such as `16rem`; a `region` child takes `minWidth` and `maxWidth`.

## Hierarchy and scanning

### Visual hierarchy on an app screen
Visual hierarchy is the order in which the eye reads a screen, set by size, weight, colour, position and space. Each
screen should answer three questions at a glance: where am I (the title), what is here (the content), and what can I do
(the primary action). Decide what matters most first, then make it largest or strongest and give it room, and quiet
everything else: secondary actions as plain or outline buttons, metadata in the secondary text colour. If every element
is emphasised, none is. A useful check is to blur a screenshot and see which two or three things still stand out.

In StateUI: one `h1` title per screen, sections with the `heading` text role, and one `button` with `variant: "solid"`; other buttons `outline`, `ghost` or
`soft`.

### F and Z scanning patterns
The F-pattern describes how people scan text-heavy pages: across the top, across again a little lower, then down the
left edge, reading the first words of lines (Nielsen Norman Group eye-tracking studies). The Z-pattern describes sparse
screens: top left to top right, diagonally down, then across the bottom. Lessons for apps: put the most important
information at the top and along the start edge, start headings, labels and list rows with their most distinctive
words, and do not hide key facts at the end of long lines. NN/g notes the F-pattern is a sign of unstructured content,
so good headings and grouping reduce it. In RTL languages both patterns mirror.

In StateUI: put the title and key status at the top start, and the primary action where the scan ends or in the header.

### Primary action placement
The primary action is the one action most people take on a screen (Save, Create invoice, Check out). Each screen has at
most one, styled as the strongest button, and it stays in a consistent place across the app. Common places: the end of
the screen header for page-level actions on desktop (Cloudscape, Polaris, Atlassian), the end of a form's button row,
a sticky bottom bar on phones, and Material's floating action button for creating items in a mobile list. Platforms
differ on button order in dialogs: Windows and most web systems put the primary action first or at the end
inconsistently, macOS puts it at the far right (unverified for each current system); choose one order per app and keep
it. Destructive actions sit apart from the primary action, are not the default, and ask for confirmation or offer undo.

In StateUI: put page actions in the header's end slot or a `toolbar`; form actions in the form; destructive steps with
`actionConfirm`.

## Density

### Compact and comfortable density
Density is how much space a layout leaves around and between items. Comfortable density (rows about 48px, insets of 16px)
suits most users, touch screens, occasional use and forms. Compact density (rows 32 to 40px, insets of 8 to 12px) suits
expert users who scan many records daily: finance, operations, monitoring, inventory, spreadsheets. Carbon, Fluent,
Atlassian and Cloudscape all offer density options for tables. Do not make compact the default for a general audience,
and do not apply it to touch targets on phones. Offering a density switch on large tables lets each user choose.
Spacious density suits marketing pages, welcome screens and reading.

In StateUI: `density` (`compact`, `comfortable`, `spacious`) is a shared dimension on panels, tables, toolbars and navs;
the theme org's spacing facets `compact`, `comfortable` and `spacious` set it for a whole theme.

### Data density on business screens
Data density is the amount of useful information per screen, and in business apps more is often better if it stays
legible and grouped. Edward Tufte's data-ink idea applies: remove borders, fills and decorations that carry no
information before removing data. Ways to raise density without clutter: drop heavy table borders for light row
dividers or stripes, right-align numbers, use secondary text colour for metadata, combine related fields into one cell
(name over email), and hide rarely used columns by default. Ways that hurt: shrinking text under 12px, removing gaps
between groups, and cramming actions into every row.

In StateUI: a table takes `striped`, `rowHeight`, column `hideBelow` and `truncate`; `control-room` is the shell for a
dense grid of panels.

## Surfaces

### Cards versus plain sections versus dividers
Three ways separate content: space alone, dividers, and cards (bordered or raised surfaces). Use space alone first; it is
the quietest. Use a divider (a 1px line) between items of equal rank in a list or between settings rows where space would
need to be large. Use a card when an item is a self-contained object that can be acted on or moved (a product, a
dashboard tile, a kanban item), or when content sits on a busy or coloured background. Do not wrap every section of a
form or detail page in a card: cards inside cards and a screen of boxes add borders and padding with no gain in meaning.
Refactoring UI suggests fewer borders, using space, background shades or shadows instead.

In StateUI: a plain panel for a section, `divider` between items, `card` or a panel with `bordered: true` or
`elevation: raised` for a self-contained object.

### Elevation and layering
Elevation is the apparent height of a surface, shown with shadows in light mode and lighter surface tones in dark mode.
Use few levels: the page, raised surfaces (cards, sticky bars), and overlays (menus, popovers, dialogs, drawers). Higher
surfaces are for things that float over content and are temporary. A raised card on a raised panel on a raised page
blurs the levels. A modal or drawer dims the page behind it with a scrim so focus moves to the overlay.

In StateUI: `elevation` takes `flat`, `raised` and `overlay`; the theme org's elevation facets `flat`, `soft` and `deep`
set the shadow style.

## Responsive design

### Breakpoints for app layouts
Breakpoints are widths at which a layout changes. Common sets: Material 3's window size classes (compact under 600dp,
medium 600 to 839, expanded 840 to 1199, large 1200 to 1599, extra large 1600 and up), and web sets near 480, 768, 1024
and 1280px. Choose breakpoints where the content breaks, not at device sizes. Container width is a better trigger than
window width for components placed in panels, because a table in a 400px side panel on a large monitor needs its narrow
form. Test at 320px (WCAG 1.4.10 reflow requires content to work at 320 CSS px wide without horizontal scrolling, except
for content such as tables, maps and diagrams that needs two dimensions), 375px, 768px, 1280px and a wide monitor.

In StateUI: `sm` 480, `md` 768, `lg` 1024 and `xl` 1280px of container width are the breakpoints for `collapseBelow` on
rows, grids and regions and `stackBelow` on components.

### Phone-first layout
Phone-first design starts from the narrowest layout and adds columns as room grows. It forces a clear priority order,
because a phone shows one column: what comes first in the single column is what matters most. On wider screens, the
same content spreads into a grid or side-by-side regions. In practice this means every row and grid must stack, nothing
may be fixed wider than the screen, and the order of children in the source is the reading order on a phone. Business
apps used mainly on desktops still get opened on phones for approvals, lookups and notifications.

In StateUI: every shell stacks on a phone; give rows and grids `collapseBelow` and use placement `order` when the
stacked order should differ.

### How a table becomes a list on a phone
A table becomes a phone layout in one of three ways. Cards: each row draws as a card with one line per column, the
column title before the value; good for records with up to about eight fields. Priority columns: keep two or three key
columns and hide the rest, with the full record a press away; good for long lists scanned by name and status. Sideways
scroll: keep the grid and scroll horizontally, with the first column pinned; acceptable for true comparison tables and
spreadsheets, which WCAG reflow exempts, but poor for everyday lists. Sorting and filtering must still work in the
narrow form, usually as a sort select and a filter sheet.

In StateUI: a table with `stackBelow: "sm"` draws its rows as cards with a sort bar; columns take `hideBelow` and `pin`.

### How a sidebar becomes a drawer
A sidebar navigation on desktop becomes a drawer on a phone: a menu button in the top bar opens the navigation as an
overlay from the start edge, and choosing an item closes it. On medium widths, Material 3 suggests a navigation rail
(icons with short labels, about 80px wide) between the full drawer and the phone pattern. A phone app with 3 to 5
top-level sections is better served by bottom tabs, which keep the sections visible. The menu button needs the same
inset as other header content and a 44px or larger target, and the open drawer needs a close control and must trap
focus while open.

In StateUI: `nav` takes `collapseBelow` (it folds into a menu button) and `collapsed`; a `modal` with `side: "start"`
is a drawer.

### Side panels and inspectors on narrow screens
A side panel (filters, an inspector, a detail panel) beside the content on desktop moves on a phone to a full screen, a
bottom sheet, or below the content. Filters usually become a sheet behind a filter button showing the count of active
filters. An inspector in an editor moves below the canvas or into a sheet. A detail panel in master-detail becomes a
separate screen with a back control.

In StateUI: a `modal` with `side: "bottom"` or `side: "end"` is a sheet; `splitPane` takes `stackBelow` to stand its
panes one above the other.

## App shells and navigation

### Choosing an app shell
An app shell is the frame of the app: how people move between top-level sections and where content sits. Choose it by
the number of sections and the main device. Phone-first apps with 3 to 5 sections use bottom tabs. Desktop tools with
many sections use side navigation. Small apps with 2 to 6 sections on the web can use a top bar with horizontal links.
Mail and inbox apps use three panes; editors use a canvas with toolbars and an inspector; monitoring uses a dense grid
with no menu; onboarding uses a centred step-by-step card. A side menu should not be the automatic choice: it costs
200px of width and suits apps with many sections.

In StateUI: shells are screen patterns: `universal.screen.bottomTabs`, `feed`, `homeTiles`, `threePane`,
`canvasWorkspace`, `chatFirst`, `lanes`, `magazine`, `controlRoom`, `splitHero`, `stepByStep`, `topNavigation`,
`sideNavigation` and `marketing`; find one with `ui_patterns_search` by what the app is for.

### Bottom tabs on phones
Bottom tabs (a tab bar or navigation bar) suit phone apps with 3 to 5 top-level sections of similar importance. Apple
and Material 3 both set this range: fewer than three suggests tabs inside a screen instead, and more than five makes
targets too small and labels too short, with the rest in a "More" tab. Each tab has an icon and a short label (one word
in English, longer in German), the selected tab is clearly marked, and tabs share the bar's width evenly. The bar stays
visible while content scrolls and keeps each section's own scroll position. Tabs switch sections; they never perform
actions.

In StateUI: the `bottomTabs` shell pins a horizontal `nav` to the bottom with `pin: "bottom"` and `justify: "fill"`.

### Side navigation for many sections
Side navigation suits desktop apps with six or more sections, or sections grouped into areas (Sales, Inventory,
Reports). It shows all sections at once, holds groups with headings, and can collapse to a rail of icons. Keep it to two
levels; deeper trees belong inside a screen. Put the app's name or switcher at the top, account and settings at the
bottom, and mark the current item. Width is typically 220 to 280px, collapsing to about 64 to 80px as icons only.

In StateUI: the `sideNavigation` shell; a vertical `nav` with `menuItem` children, `collapseBelow` for the phone.

### Top bar and header navigation
A top bar holds the app name or logo, global search, notifications and the account menu, and on small apps the section
links. Horizontal links in the top bar suit 2 to 6 sections with short names; more than that wraps or overflows,
especially in other languages. On phones the top bar holds the screen title, a back or menu button at the start, and one
or two icon actions at the end. Keep its height around 56 to 64px on desktop and 48 to 56px on phones.

In StateUI: the `topNavigation` shell; a shared header across screens is best one composed component
(`ui_composed_write`) placed in each screen.

### Breadcrumbs for deep hierarchies
Breadcrumbs show the path from the top of a hierarchy to the current screen (Customers / Acme Ltd / Invoice 1042) and
let people move up levels. Use them when screens nest three or more levels deep, for example records inside records or
folders. They do not replace the main navigation and are unnecessary in flat apps. The last item is the current screen
and is not a link. On phones, show only the parent as a back link, or truncate middle items.

In StateUI: `breadcrumb`, which takes `truncate` and `overflow: scroll`.

### Tabs inside a screen
Tabs inside a screen switch between views of the same object or between peer sets of content (Details, Activity, Files
on a record; Open, Closed, All on a list). Use them when the views are independent and people rarely need to compare
them side by side. Keep to about two to seven tabs with short labels; with more, use a select or a side list. Do not use
tabs for sequential steps (use a stepper) or for navigation between unrelated sections (use the app's navigation).
Content under each tab should not depend on unsaved input in another tab.

In StateUI: `tabs`, which take `overflow: scroll` with `scrollButtons` when labels outgrow the width; `stepper` for
steps.

## Headers and toolbars

### Screen headers
A screen header holds the screen's title, optional context (status, owner, breadcrumbs, a short description), and the
page-level actions, with the primary action at the end. Cloudscape, Polaris and Atlassian all place page actions at the
top end of the header. Keep it compact on data screens so the content starts high; the header of an object page can
carry key facts (status, amount, due date) because they are read first. On phones, the title moves to the top bar and
actions into an overflow menu or a bottom bar.

In StateUI: a `row` with `justify: "between"` holding the title text and a `toolbar` or `actionBar` of actions.

### Toolbars above lists and tables
A toolbar above a list or table holds search, filters, view options (sort, columns, density) and actions on the list,
such as New, Import and Export. Order: search first at the start, filters next, actions at the end. When rows are
selected, a bulk action bar replaces or joins the toolbar and shows the count selected. Toolbars should not wrap
unpredictably; on narrow widths, secondary items fold into a "more" menu.

In StateUI: `toolbar` folds its items into a more menu when room runs short; `searchBox` takes `width`; `actionBar` for
bulk actions.

## The fold and sticky actions

### The fold and long screens
The fold is the bottom edge of the first visible screen. People do scroll, as NN/g research found, but they give most
attention to what is visible first, so the title, key status and primary action should appear without scrolling.
Content below should look like it continues; a layout that ends exactly at the screen edge with a large gap can make
people think the page has ended. Long forms are fine if grouped with clear headings; long dashboards should put the
most-used tiles at the top.

In StateUI: take full-page screenshots (`fullPage: true`) and phone screenshots to see what sits in the first view.

### Sticky headers, footers and action bars
Sticky elements stay in view while content scrolls. Use them for things needed at any scroll position: the table header
of a long table, a form's Save and Cancel on a long form, the checkout total and Pay button, bottom tabs, a bulk action
bar. Keep sticky areas small: on a phone, a sticky header and footer together should take no more than about a quarter
of the screen height, or the content window becomes too small. Sticky elements must not cover focused fields (WCAG 2.2
2.4.11, focus not obscured).

In StateUI: `nav` takes `pin` (`top`, `bottom`); a table keeps its header row in view; a column with `overflow: scroll`
for the content and a fixed row for the actions gives a sticky action bar.

## Touch targets

### Touch target size: WCAG minimum and recommended sizes
Touch target size is the area that responds to a press. WCAG 2.2 2.5.8 (target size minimum, AA) requires at least 24 by
24 CSS px, or enough spacing that a 24px circle around each target does not overlap another; inline links in text are
exempt. WCAG 2.5.5 (AAA) asks for 44 by 44px. Apple's HIG recommends 44 by 44pt and Material 3 48 by 48dp. Use 44 to
48px for every primary control on touch screens, including icon buttons, whose visible icon may be 20 to 24px with the
rest of the target as padding. Space adjacent targets at least 8px apart. Compact desktop layouts can use 32px controls
because a mouse is precise, but the same screen on a tablet needs the larger size.

In StateUI: `size.control` is 32, 36 and 44px (`sm`, `md`, `lg`); use `size: "lg"` on controls of phone-first screens.

### Thumb reach on phones
Thumb reach describes which parts of a phone screen a thumb can reach while holding the phone in one hand: the bottom
centre is easiest, the top corners hardest. Steven Hoober's observations underlie this advice. Put frequent actions and
navigation near the bottom (bottom tabs, a sticky primary button), and leave rarely used or destructive actions at the
top. On large phones, the top bar's actions are a stretch, so repeat important ones lower down.

In StateUI: the `bottomTabs` shell and a bottom row of actions on phone screens.

## Width and reading

### Maximum content width for reading
Content width for reading should be limited to about 34 to 42rem (45 to 75 characters at 16px) for paragraphs, articles,
messages and help. Forms read best at about 32 to 40rem; a single field rarely needs to be wider than its expected
content (a postcode field is short). Tables, boards, maps and dashboards can use the full width. On very wide monitors,
cap the whole app content at about 1280 to 1600px or let side regions take the extra room, rather than stretching rows
of text across 2000px.

In StateUI: the `feed` shell centres one column of at most 42rem; `size.width` gives 22, 32 and 48rem; set
`placement.maxWidth` on a reading column.

### Centred content versus full-width content
Centred, width-limited content suits reading, forms, settings, sign-in and checkout, where a single column guides the
eye. Full-width content suits tables, boards, calendars, maps and canvases, where more width shows more data. Mixed
screens put the width-limited part in a centred column and let data regions run wide. A sign-in form stretched across a
desktop is a common mistake; so is a table squeezed into a narrow centred column with empty margins.

In StateUI: `splitHero` and `stepByStep` centre content; the sign-in pattern keeps a bordered box in a middle column.

## Dashboards

### Dashboard grid of tiles
A dashboard is a grid of tiles, each answering one question. Put the three to five headline figures (KPIs) in a row at
the top, each with a label, the value, the change against a period or target, and optionally a small trend. Below them
place charts and short lists in larger tiles, the most important at the top start. Use a 12-column grid with tile widths
of 3, 4, 6 or 12 columns, equal heights per row, and a consistent gap. Every tile needs a title saying what and over
which period, and should link to the detail behind it. On a phone the tiles stack in priority order. Avoid more than
about eight to ten tiles; a dashboard that needs scrolling through twenty tiles is a report.

In StateUI: the pattern `universal.screen.dashboard` has figures in cards above a chart; `stat` shows one figure and
`universal.composed.kpiTile` a figure with target and trend; a `grid` with `collapseBelow` stacks the tiles.

### Monitoring screens and control rooms
A monitoring screen (operations, a warehouse floor, a network) is read at a distance or at a glance, so it uses large
figures, strong status colours paired with words or icons, few controls, and a fixed layout that does not scroll. It
shows exceptions first: the tiles that need attention should stand out, and normal tiles stay quiet.

In StateUI: the `controlRoom` shell, a dense grid of bordered panels under a status bar.

## Split views

### Master-detail and split views
Master-detail (list-detail) shows a list of items beside the details of the selected one. Material 3 lists it as a
canonical layout; Cloudscape calls it split view. Use it when people move through many items in a row (mail, tickets,
contacts, approvals) and need the list for context. On wide screens show both panes, the list about 300 to 400px; on
phones show the list, then the detail as its own screen with back. Keep the selection visible in the list, and preserve
the list's scroll position when returning.

In StateUI: the pattern `universal.screen.masterDetail` (a list beside the picked record's details and form) or
`threePane` with a folder menu; `splitPane` for resizable panes with `stackBelow`.

### Supporting pane layouts
A supporting pane shows secondary content beside the main content: a chat beside a document, comments beside a design,
filters beside a list, an inspector beside a canvas. The main content gets most of the width (about two thirds or more)
and the pane can be collapsed. Material 3 lists this as its supporting pane layout. On phones the pane becomes a sheet.

In StateUI: `chatFirst` puts a conversation beside a collapsible context panel; `canvasWorkspace` puts an inspector beside
the canvas.

## Modals, pages and side sheets

### When to use a modal dialog
A modal dialog interrupts the screen and blocks it until dismissed. Use it for short, focused tasks that need an answer
before going on: confirming a destructive action, a short form of up to about four or five fields, choosing from a few
options. Do not use it for long forms, content people want to link to or come back to, multi-step flows, or anything
that needs information from the screen behind it. A modal needs a clear title, a close control, Escape to dismiss
(unless data would be lost), focus moved into it and returned afterwards, and no modal opened from another modal. On
phones, modals usually become full screens or bottom sheets.

In StateUI: `modal` with `side: "center"`, `width` `sm`, `md`, `lg` or `fill`, `dismissible`, and header, body and
footer slots.

### When to use a side sheet or drawer
A side sheet (drawer) slides in from the edge and covers part of the screen. Use it for tasks that benefit from keeping
the screen visible for context: editing a record from a list, filters, a quick view of an item, settings for a selection.
It can hold more than a modal but should still be one task. A non-modal side sheet leaves the screen usable behind it;
a modal one dims it. Width is typically 320 to 480px on desktop; on phones it becomes full screen or a bottom sheet.

In StateUI: `modal` with `side: "end"` (or `start`) is a drawer; `side: "bottom"` is a bottom sheet.

### When to use a full page instead
A full page (a screen of its own) suits tasks that are long, important, or worth linking to: creating a complex record,
a multi-step flow, an object page with tabs and related lists, reports. Pages have their own address, survive a reload,
work with the back button, and give the task full width. When in doubt between a modal and a page for a form with more
than about six fields, choose the page. Inline editing on the page itself is a third option for single fields.

In StateUI: a screen of its own (`ui_screen_create`) reached by navigation; `editableText` or table `edit` for inline
edits.

### Popovers, menus and tooltips
Popovers and menus are light overlays anchored to a control: a menu of actions, a date picker, a small form, a preview.
They close on outside press and on Escape, and should hold little: a few actions or one or two fields. Tooltips show a
short description on hover and focus and must not contain anything a person needs to act on, since touch screens have
no hover.

In StateUI: `menu`, `popover`, `tooltip` and `infoTip`.

## Common mistakes

### Common layout mistakes in app screens
These are the layout mistakes most often seen in generated and hand-built app screens:
- Every app given a side menu, even with two sections or on a phone-first app.
- Nested paddings, so content steps inward and text starts on several vertical lines.
- Equal gaps everywhere, so groups cannot be told apart.
- Cards inside cards, and every section boxed.
- Rows and grids that do not stack, causing sideways scrolling at 375px.
- Tables squeezed to unreadable columns on phones instead of becoming cards.
- Several primary buttons on one screen, or the primary action placed differently on each screen.
- Icon buttons with targets under 24px, or touch controls at desktop compact size.
- Text paragraphs running the full width of a wide monitor; sign-in forms stretched edge to edge.
- Long forms and multi-step flows in modals; modals opened from modals.
- Sticky headers and footers that leave little room for content on a phone.
- Controls touching the screen edge on phones.
- Spacer nodes and empty texts used to make space.

In StateUI: leave spacing to the components, pick the shell by device and section count, set `collapseBelow` and
`stackBelow`, and check every screen at full width and at 375px.

## Sources

- W3C: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), including 1.4.10 reflow, 2.4.11 focus not obscured, 2.5.5 target
  size (enhanced) and 2.5.8 target size (minimum);
  [Understanding target size (minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).
- Material 3: [Layout](https://m3.material.io/foundations/layout/understanding-layout/overview),
  [window size classes](https://m3.material.io/foundations/layout/applying-layout/window-size-classes),
  [canonical layouts](https://m3.material.io/foundations/layout/canonical-layouts/overview),
  [navigation bar](https://m3.material.io/components/navigation-bar/overview),
  [navigation rail](https://m3.material.io/components/navigation-rail/overview).
- Apple Human Interface Guidelines: [Layout](https://developer.apple.com/design/human-interface-guidelines/layout),
  [Tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars),
  [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility).
- Fluent 2: [Layout](https://fluent2.microsoft.design/layout), [Spacing](https://fluent2.microsoft.design/layout#spacing).
- IBM Carbon: [2x Grid](https://carbondesignsystem.com/elements/2x-grid/overview/),
  [Spacing](https://carbondesignsystem.com/elements/spacing/overview/),
  [Data table](https://carbondesignsystem.com/components/data-table/usage/).
- Atlassian Design System: [Spacing](https://atlassian.design/foundations/spacing),
  [Grid](https://atlassian.design/foundations/grid-beta).
- AWS Cloudscape: [Layout](https://cloudscape.design/foundation/core-principles/layout/),
  [split view](https://cloudscape.design/patterns/resource-management/view/split-view/).
- GOV.UK Design System: [Layout](https://design-system.service.gov.uk/styles/layout/),
  [Spacing](https://design-system.service.gov.uk/styles/spacing/).
- Nielsen Norman Group: [F-shaped pattern](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/),
  [Scrolling and attention](https://www.nngroup.com/articles/scrolling-and-attention/),
  [Modal and nonmodal dialogs](https://www.nngroup.com/articles/modal-nonmodal-dialog/),
  [Proximity principle](https://www.nngroup.com/articles/gestalt-proximity/).
- Steven Hoober: [How do users really hold mobile devices?](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php).
- Adam Wathan and Steve Schoger: [Refactoring UI](https://www.refactoringui.com/).
- Edward Tufte: The Visual Display of Quantitative Information (data-ink ratio).
