# Accessibility for business apps: WCAG 2.2 AA in practice

Status: research (2026-12-14).

This note sets out what accessibility means for the business apps Magnetic builds, organised by the four WCAG
principles (perceivable, operable, understandable, robust) at level AA, with cognitive accessibility, touch, screen
reader patterns for common widgets, testing, and the legal context. It draws on WCAG 2.2 and its Understanding
documents, the WAI-ARIA Authoring Practices Guide, the W3C's Cognitive Accessibility guidance, GOV.UK's design system
and service manual, Material 3, Apple's Human Interface Guidelines, Fluent 2, IBM Carbon, WebAIM, Deque and the Nielsen
Norman Group. Everything is written in our own words; sources are cited by name only. Claims marked *(unverified)* were
not confirmed against a current page. Nothing here is legal advice or a compliance claim: an app built from accessible
components can still fail, and conformance is decided by testing the finished app. Each section ends with how to apply
it in StateUI.

## Summary

| Area | Rule (WCAG 2.2 AA unless noted) |
|---|---|
| Text contrast | 4.5:1 for normal text, 3:1 for large text (24 px, or 18.66 px bold) |
| Non-text contrast | 3:1 for controls' boundaries, focus indicators, icons and chart marks |
| Text alternatives | Every meaningful image, icon button and chart has a name; decorative ones are hidden |
| Colour | Never the only way to convey meaning |
| Resize and reflow | Usable at 200% text and at 320 CSS px wide without two-way scrolling |
| Keyboard | Everything works with the keyboard; no traps; logical order |
| Focus | Always visible, never hidden behind sticky bars |
| Target size | At least 24 by 24 CSS px, or enough spacing; 44 px is better for touch |
| Motion | Respect reduced motion; nothing flashes more than 3 times a second |
| Dragging | Every drag has a single-pointer alternative |
| Labels and errors | Visible labels; errors named, described and linked to their field |
| Consistency | Navigation and help in the same place on every screen |
| Language | The page and any passage in another language declare it |
| Names, roles, states | Every control exposes them; status messages are announced |
| Testing | Keyboard pass, zoom, screen reader smoke test, automated checks (which catch only part) |

## Perceivable

### Text contrast of 4.5:1 and 3:1
Text contrast is the luminance ratio between text and its background. WCAG 2.2 success criterion 1.4.3 requires at least
4.5:1 for normal text and 3:1 for large text, which is at least 24 CSS px regular or about 18.66 CSS px bold. The rule
applies to placeholder text, text on buttons, text over images and disabled-looking text that is still meaningful; only
truly inactive controls and logos are exempt. Light grey secondary text is the most common failure in business apps.
Check contrast in every theme mode (light, dark, high contrast), on every surface the text can sit on (cards, sunken
panels, selected rows), and in hover and selected states. Level AAA asks for 7:1 and 4.5:1, a useful target for long
reading.

In StateUI: the theme check (`checkContrast` in stateui-app) reports text and surface pairs below 4.5:1 as
`SUI-THEME-CONTRAST` warnings, and keeps each colour's `on` readable on its `base` in every mode.

### Non-text contrast of 3:1 for controls and graphics
Non-text contrast covers the visual parts people need to see to use the interface. WCAG 2.2 success criterion 1.4.11
requires 3:1 against adjacent colours for the boundaries of controls that have no text (a text field's border, a
checkbox's box, a switch's track), for focus indicators, for state indicators (the dot of a selected radio), for icons
that carry meaning, and for chart lines, bars and slices. A pale grey field border on white usually fails. A control's
boundary is not required if its text or fill identifies it, but a borderless field with only a placeholder is hard to
find for everyone.

In StateUI: data colours (`color.data.*`) are checked at 3:1 against `color.surface.base`; field borders come from the
theme's border tokens, which a custom theme must keep at 3:1.

### Text alternatives for images, icons and charts
A text alternative gives non-text content a name or description that assistive technology can read. WCAG 2.2 success
criterion 1.1.1 requires it for every meaningful image, icon-only button, chart and diagram. Write what the image means
in context, not what it looks like: "Edit invoice" for a pencil button, "Company logo" or the company name for a logo,
the finding for a chart. Decorative images (backgrounds, flourishes, an icon beside a text label that repeats it) should
be hidden from assistive technology so they add no noise. Complex images need a longer description nearby or a data
table. Avatars need the person's name. Uploaded user images need alt text the uploader can provide.

In StateUI: `image` takes `_alt`; interactive drawing shapes take `_label`; `chart` takes `_title` and `_description`
and draws a hidden data table; an icon-only `button` needs a label.

### Never use colour alone to convey meaning
Colour alone fails people with colour vision deficiency, people on monochrome or glare-washed screens, and printouts.
WCAG 2.2 success criterion 1.4.1 requires another visual cue wherever colour carries meaning. Status needs an icon or a
word as well as a colour ("Overdue" with a red badge); a required field needs a marker or the word "required"; links in
body text need an underline or a 3:1 contrast with surrounding text plus a cue on hover and focus; chart series need
labels or patterns; form errors need an icon and message, not only a red border. Red and green together are the pair most
often confused.

In StateUI: `badge` and `alert` show a label and icon with their `tone`; `stat` pairs its change colour with `trend`
and a sign; guide topic `colours` keeps meaning colours for status only.

### Text resize to 200% without loss
Text resize means a person can enlarge text to 200% with the browser and still read and use everything. WCAG 2.2 success
criterion 1.4.4 requires no loss of content or function at 200%. Failures come from fixed heights that clip text, labels
that overlap fields, truncated buttons, and text in images. Size text in relative units, let containers grow with their
content, and let labels wrap rather than cut off. Truncation with an ellipsis is acceptable only when the full text is
available elsewhere (a tooltip on focus, the detail page). Success criterion 1.4.12 (text spacing) additionally requires
that content survives larger line, paragraph, letter and word spacing set by the user.

In StateUI: theme sizes are tokens in relative units; `truncate: 0` lets a label wrap, and tables use `rowHeight: "xl"`
with a column `truncate` of 2 for two-line cells.

### Reflow at 320 CSS pixels
Reflow means content fits a narrow viewport without scrolling in two directions. WCAG 2.2 success criterion 1.4.10
requires that content works at 320 CSS px wide (a 1280 px window at 400% zoom) with only vertical scrolling. Exceptions
are content that needs two dimensions to make sense: data tables, maps, diagrams, spreadsheets, and toolbars of editors.
Even then, the page around them must reflow. In practice: side navigation collapses into a menu, multi-column forms
become one column, filter bars move into a sheet, and wide tables either scroll inside their own box or become cards.
Fixed-position headers and footers must not eat most of a short, zoomed viewport.

In StateUI: `table` takes `stackBelow` to turn rows into cards below a width and `hideBelow` per column; strips take
`overflow: "wrap" | "scroll" | "collapse"`; check with `ui_screenshot` at `width: 375` and narrower.

## Operable

### Keyboard access to everything
Keyboard access means every action available with a pointer is also available with a keyboard alone. WCAG 2.2 success
criterion 2.1.1 requires it. People who are blind, who have tremor or limited dexterity, and power users rely on it. Use
native controls (buttons, links, inputs), which are keyboard-operable by default. Custom widgets need the keys people
expect: Tab and Shift+Tab move between controls, Enter activates links and buttons, Space activates buttons and toggles
checkboxes, arrow keys move within composite widgets (menus, tabs, radio groups, grids, listboxes), Escape closes
overlays. Hover-only actions, drag-only interactions and click handlers on non-focusable elements are the usual failures.
Success criterion 2.1.4 also requires that single-character shortcuts can be turned off or remapped, or only work when a
control has focus.

In StateUI: library components carry their keyboard behaviour (the `chart`'s arrow keys between marks, `table`, `tabs`,
`menu`); a drawing shape needs `interactive: true` and a `_label` to be focusable and pressable.

### Visible focus that is never hidden
A visible focus indicator shows which element the keyboard will act on. WCAG 2.2 success criterion 2.4.7 requires a
visible indicator, and the new 2.4.11 (Focus Not Obscured, minimum, AA) requires that the focused element is not
entirely hidden by author content such as sticky headers, cookie banners or chat widgets. Level AAA's 2.4.13 sets size and
contrast for the indicator: at least as large as a 2 CSS px outline around the element with 3:1 change in contrast, a good
target even at AA. Never remove the browser outline without a replacement. Use `:focus-visible` so the ring shows for
keyboard users and not on every mouse click.

In StateUI: the theme's focus colour defaults to the accent; scroll a focused row or field clear of sticky bars, and
check focus in each theme mode.

### Focus order follows meaning
Focus order is the sequence Tab moves through. WCAG 2.2 success criterion 2.4.3 requires an order that preserves meaning
and operability, which in practice means it follows the visual reading order: top to bottom, start to end. Avoid positive
`tabindex` values, which create a separate order that breaks as the layout changes. When content is visually reordered by
layout (a sidebar placed first on desktop, last on mobile), check that the DOM order still makes sense. When a dialog
opens, focus moves into it; when it closes, focus returns to the control that opened it. When a row is deleted, move focus
to the next row or the list, not to the top of the page.

In StateUI: node order in `children` is the reading and focus order; keep the visual layout in the same order rather than
reordering with placement.

### No keyboard traps
A keyboard trap is a place focus can enter but not leave with standard keys. WCAG 2.2 success criterion 2.1.2 forbids it.
Embedded editors, maps, code editors, media players and third-party widgets are the usual traps. A modal dialog
deliberately keeps focus inside while open, which is correct, but it must close with Escape and a visible close button.
Rich text and code editors that use Tab for indentation must offer a documented way out (for example Escape then Tab).

In StateUI: `modal` draws a native modal dialog, which makes the page behind it inert and closes on Escape; while a person types in a field, key bindings other than
Escape, the f-keys and modifier chords do not fire (guide topic `shortcuts`).

### Target size of at least 24 by 24 pixels
Target size is the area a pointer or finger can hit to activate a control. WCAG 2.2 success criterion 2.5.8 (Target Size,
minimum, AA, new in 2.2) requires targets of at least 24 by 24 CSS px, or enough space that a 24 px circle centred on each
target does not overlap another target. Inline links in text and targets whose size the browser sets are exempt. The AAA
criterion 2.5.5 asks for 44 by 44 px. Apple's HIG recommends 44 by 44 points and Material 3 recommends 48 by 48 dp for
touch. Small icon buttons in table rows, close buttons on chips and tags, and pagination numbers are the usual failures.

In StateUI: controls take `size: "sm" | "md" | "lg"` from the theme's control heights; prefer `md` or `lg` on touch
screens and avoid packing small icon buttons side by side.

### Skip links and landmarks
A skip link is a link at the start of the page, usually visible on focus, that jumps past repeated navigation to the main
content. WCAG 2.2 success criterion 2.4.1 (Bypass Blocks) requires a way to skip blocks repeated on every page; landmarks
(header, navigation, main, footer) and headings meet it for screen reader users, and a skip link helps sighted keyboard
users. Use one `main` landmark per screen, label multiple navigation regions ("Primary", "Breadcrumb"), and give each
screen a unique, descriptive title (success criterion 2.4.2) that changes when the screen changes in a single-page app.

In StateUI: there is no skip-link component in the catalog; give each screen a heading, keep the navigation as one
composed component, and keep the main content first in focus order after it.

### Timing and session time-outs
Timing rules protect people who need longer to read or act. WCAG 2.2 success criterion 2.2.1 requires that time limits can
be turned off, adjusted or extended, with at least 20 seconds' warning and a simple action to extend (with exceptions for
real-time events and limits over 20 hours). Session time-outs in business apps should warn before expiry, offer "Stay
signed in", and preserve unsaved work. Success criterion 2.2.2 requires that moving, blinking, scrolling or auto-updating
content that starts automatically and lasts over 5 seconds can be paused, stopped or hidden, which covers carousels,
tickers and auto-refreshing feeds. Toasts that vanish quickly fail people who read slowly unless the message is also
available elsewhere.

In StateUI: `toastRegion` takes `duration` (0 keeps a toast until closed, danger toasts stay by default); `carousel`
autoplay needs a pause.

### Motion, flashing and prefers-reduced-motion
Motion can cause dizziness and nausea for people with vestibular disorders, and flashing can trigger seizures. WCAG 2.2
success criterion 2.3.1 forbids content that flashes more than three times in any one second above the flash thresholds.
Success criterion 2.3.3 (AAA) asks that motion triggered by interaction can be disabled. In practice, honour the
operating system's reduced motion setting (`prefers-reduced-motion: reduce`): remove parallax, large slides and zooms,
auto-playing animation and spinning transitions, and replace them with instant changes or simple fades. Motion that
carries meaning (a progress bar) can stay in a calmer form.

In StateUI: the host reads `prefers-reduced-motion` and applies the theme's `reduced` motion overlay, which sets
`motion.duration.fast`, `base` and `slow` to 0 ms; `spinner` stops under reduced motion; `$.theme.active.motion` lets a
picker switch it.

### Alternatives to dragging
Dragging is hard or impossible for people using a keyboard, switch access, voice control, a head pointer or a tremor-prone
hand. WCAG 2.2 success criterion 2.5.7 (Dragging Movements, AA, new in 2.2) requires that any function done by dragging can
also be done with a single pointer without dragging, unless dragging is essential. Kanban cards need a "Move to" menu or
buttons; sortable lists need move up and down actions; sliders need a typed value or step buttons; resizable panels need
a keyboard way to resize; map panning needs buttons or keys. Success criterion 2.5.1 requires single-pointer alternatives to
multi-point gestures such as pinch zoom.

In StateUI: column resizing in `table` works by drag or keys; `map` moves by drag, wheel and keys; give a `board` card a
menu or select that changes its column as well as dragging.

## Understandable

### Visible labels and instructions for every field
Labels tell people what a field is for. WCAG 2.2 success criterion 3.3.2 requires labels or instructions for input, and
1.3.1 requires the label to be programmatically tied to its field. Use a visible label above the field; a placeholder is
not a label, because it disappears on typing and usually fails contrast. Mark required or optional fields consistently
(GOV.UK marks the optional ones, since most fields are required). Put format hints ("DD/MM/YYYY", "Including country
code") in hint text under the label, not in the placeholder. Success criterion 2.5.3 (Label in Name) requires that a
control's accessible name contains its visible label, so voice users can say what they see. Success criterion 1.3.5 asks
that fields for personal data declare their purpose for autofill.

In StateUI: form fields (`textField`, `selectField`, `dateField` and the rest) carry their label, hint and required state;
fill the label for every field and never rely on a placeholder.

### Errors identified, described and suggested
Error handling decides whether people can finish a form. WCAG 2.2 success criterion 3.3.1 requires that errors are
identified and described in text, and 3.3.3 requires a suggestion for fixing them when one is known. Say what is wrong and
how to fix it ("Enter a date after 1 January 2026", not "Invalid input"). Show the message next to the field, tie it to the
field so screen readers announce it, and keep the field's value. On submit with errors, show a summary at the top that
lists each error as a link to its field, and move focus to it (the GOV.UK pattern). Validate on submit or when a field is
left, not on every keystroke. Success criterion 3.3.4 requires that legal, financial and data-changing submissions are
reversible, checked or confirmed.

In StateUI: `table` inline edits show its `_errors` texts; forms validate fields and show messages; the error codes of the
app live in one catalog and take names, never values.

### Redundant entry and accessible authentication
Two WCAG 2.2 criteria new in 2.2 reduce memory load. Success criterion 3.3.7 (Redundant Entry, A) requires that
information a person already entered in the same process is filled in or offered for selection rather than asked again,
for example "Billing address same as delivery". Success criterion 3.3.8 (Accessible Authentication, minimum, AA) forbids
sign-in steps that rely on a cognitive function test, such as recalling a password or solving a puzzle, unless there is an
alternative or help: allow password managers and paste, offer passkeys or email links, and do not block paste into code
fields. Business apps with multi-step forms and their own sign-in should check both.

In StateUI: carry values between steps of a wizard in state rather than asking again; Magnetic's sign-in is the edge's,
not the app's.

### Consistent navigation, identification and help
Consistency lets people learn an app once. WCAG 2.2 success criterion 3.2.3 requires navigation repeated across screens to
stay in the same relative order, and 3.2.4 requires components with the same function to be identified the same way (the
same icon and label for "Export" everywhere). The new 3.2.6 (Consistent Help, A) requires that help mechanisms, such as a
contact link, a help page or a chat, appear in the same relative place on every screen where they appear. Success criteria
3.2.1 and 3.2.2 forbid changes of context on focus or on input alone: selecting a value should not submit a form or navigate
away unless the person was told.

In StateUI: build the shared header or menu once as a composed component (`ui_composed_write`) and place it in every
screen, so its order and labels cannot drift.

### Language of the page and of parts
Declaring the language lets screen readers pronounce text correctly and lets browsers translate and hyphenate. WCAG 2.2
success criterion 3.1.1 requires the page's default language to be declared, and 3.1.2 requires passages in another
language to be marked. In multilingual business apps, the page language must follow the user's chosen locale, and
content in another language (a customer's name and address, a quoted message, a product description from another
market) should be marked when it is a passage, not a single name. Numbers, dates and currency should follow the locale's
formats.

In StateUI: the app's locale (`$.locale`) sets the language, texts are translated per locale with `ui_locale_write`, and
`format` on `stat`, `chart` and `table` follows the locale.

## Robust

### Names, roles and states for every control
Assistive technology reads each control's name (what it is called), role (what kind of thing it is) and states and
values (checked, expanded, selected, disabled, current value). WCAG 2.2 success criterion 4.1.2 requires all three for
every user interface component, and that changes are announced. Native HTML elements provide them; custom widgets must
add ARIA roles and properties following the WAI-ARIA Authoring Practices. Common failures: a clickable box with no role,
an icon button with no name, a toggle that does not expose pressed or expanded state, a custom select that announces as
text. The first rule of ARIA is to prefer a native element; incorrect ARIA is worse than none.

In StateUI: library components expose their roles and states (the `chart` legend entries are pressed buttons, marks are
named images); an icon-only control still needs its label filled in.

### Status messages and live regions for toasts
A status message tells people about a result, progress or error without moving focus: "Saved", "3 results", "Upload
complete", "Connection lost". WCAG 2.2 success criterion 4.1.3 requires that such messages can be announced by assistive
technology without receiving focus, using live regions: polite (`role="status"`) for routine updates, assertive
(`role="alert"`) only for urgent errors. Put the live region in the page before the message arrives, or it may not be
read. Do not announce every keystroke result; debounce search counts. A toast that disappears must be announced, and an
error that needs action should not be only a toast.

In StateUI: `toastRegion` holds toasts raised by its `show` command in a labelled region; use `alert` inline for errors
that need action.

## Cognitive accessibility

### Plain language and clear structure
Cognitive accessibility serves people with learning disabilities, attention and memory differences, brain injury, fatigue
and limited language skills, and helps everyone in a hurry. The W3C's Making Content Usable guidance recommends plain
words, short sentences, one idea per paragraph, and familiar terms over internal jargon. Use the words your users use
("Customer", not "Party record"). Lead with the action or answer. Break long forms into steps with a clear progress
indicator. Use headings that describe their section. Avoid double negatives in settings ("Do not disable notifications").
Numbers and dates should be in familiar formats.

In StateUI: texts are `_` content, translated per locale; keep labels and messages short and concrete, and use
`stepper`, the `universal.screen.stepByStep` screen pattern or `universal.composed.wizard` for long forms.

### Predictable, forgiving interfaces with undo
A predictable interface behaves the same way every time and shows what will happen before it happens; a forgiving one lets
people recover from mistakes. Both reduce anxiety and errors for people with cognitive disabilities. Keep controls in the
same place, label buttons with what they do ("Delete invoice", not "OK"), show a summary before irreversible steps, autosave
drafts, and prefer undo over confirmation dialogs for routine actions. Warn before data is lost (leaving with unsaved
changes, a time-out). Do not hide important information in hover-only tooltips. Offer help close to where it is needed.

In StateUI: `toastRegion` messages take an action node, so a toast can offer Undo; `confirmDialog` asks before actions that
cannot be undone; `sheet` and `richTextField` keep an undo history.

## Touch, gloves and difficult conditions

### Touch targets for gloves, motion and field work
Touch accessibility matters most in field and floor apps: warehouses, delivery, construction, healthcare, kitchens. Gloves,
cold hands, vibration and one-handed use make small targets unusable. Use targets of at least 44 to 48 px, and larger
(about 56 to 64 px) for primary actions used with gloves or on the move *(unverified as a standard; common guidance for
rugged devices)*. Space targets apart, put frequent actions within thumb reach at the bottom of the screen, avoid precise
gestures (long press, small swipes) for essential actions, and use high contrast for outdoor glare. Confirm scans and taps
with sound or vibration as well as visually. Make text large enough to read at arm's length.

In StateUI: use `size: "lg"` controls on phone screens for field work, a bottom bar for primary actions, and a theme with
the high-contrast mode available.

## Screen reader patterns

### Screen reader pattern for data tables
A data table is accessible when screen readers can announce the row and column headers of each cell as the user moves.
Use real table semantics with column headers, and row headers when the first column identifies the row. Give the table a
caption or label. Sortable headers announce their sort state. Selection checkboxes need names that include the row's
identity. Interactive grids (spreadsheets, editable tables) use the WAI-ARIA grid pattern: one tab stop, arrow keys move
between cells, Enter or F2 starts editing, Escape cancels. Virtualised tables should expose the total row count and each
row's position so "row 40 of 1,200" is announced.

In StateUI: `table` renders header cells and a row group with row positions; the `sheet` is a grid with arrow-key
movement and in-place editing.

### Screen reader pattern for modal dialogs
A modal dialog interrupts the page for a focused task. The WAI-ARIA dialog pattern requires: the dialog role with a name
from its title, focus moved inside on open (to the first field, or to the title for read-only content), focus kept inside
while open, Escape to close, and focus returned to the opening control on close. Content behind the dialog is inert.
Keep dialogs short; a long form belongs on its own screen. Confirmation dialogs name the action in the title and buttons
("Delete 3 invoices?", "Delete", "Cancel"), and the safe choice should not be the visually dominant one when the action is
destructive.

In StateUI: `modal` and `confirmDialog` (also `universal.composed.confirmDialog`) follow the dialog pattern; label the
buttons with the action.

### Screen reader pattern for menus and menu buttons
A menu button opens a list of actions. The WAI-ARIA menu button pattern: the button exposes that it has a popup and whether
it is expanded; Enter, Space or Down Arrow opens the menu and focuses the first item; Up and Down move between items, Home and
End jump to the ends, typing a letter jumps to an item starting with it; Enter activates; Escape closes and returns focus to
the button. Use the menu pattern only for actions, not for site navigation, which should be a list of links in a
navigation landmark. Disabled items should stay in the menu, announced as unavailable, so people know they exist.

In StateUI: `menu` and `menuItem` are action menus; `nav` holds navigation links; `buttonGroup` and strips with
`overflow: "collapse"` move items into a more menu.

### Screen reader pattern for tabs
Tabs switch between panels in the same place. The WAI-ARIA tabs pattern: a tab list containing tabs, each controlling a
panel; the selected tab is the single tab stop, Left and Right Arrow move between tabs (with automatic or manual
activation), Home and End jump to the ends, and Tab moves from the tab list into the active panel. Each tab announces
selected or not and its position ("2 of 4"). Use tabs for peer views of one object; use navigation for moving between
screens. Keep the selected tab visible when the strip scrolls or collapses.

In StateUI: `tabs` scrolls or collapses its strip (`overflow`) and keeps the shown tab in view; `segmented` is a radio
group or toggle buttons for small exclusive choices.

### Screen reader pattern for comboboxes, tooltips and disclosure
Several smaller patterns recur in business apps. A combobox (a searchable select) announces its expanded state, the number
of options, and the active option as arrow keys move, while focus stays in the input. A tooltip is a short label shown on
hover and on keyboard focus, dismissible with Escape, and never holds interactive content or essential information
(success criterion 1.4.13, content on hover or focus). A disclosure (show more, an accordion section) is a button that
announces expanded or collapsed. A toggle button announces pressed; a switch announces on or off.

In StateUI: `comboboxField`, `tooltip`, `infoTip`, `disclosure`, `accordion`, `toggleButton` and `switchField` are the
library's versions of these patterns.

## Testing accessibility

### Keyboard pass and zoom check
A manual keyboard pass is the fastest test with the most findings. Unplug the mouse, start at the top of each screen and
press Tab through everything: is every control reachable, is focus always visible and not hidden behind sticky bars, does
the order make sense, can every action be done (including drag alternatives), do overlays close with Escape and return
focus? Then zoom the browser to 200% and to 400% (or a 320 px wide window): does content reflow into one column, is
nothing clipped or overlapping, do tables and toolbars stay usable? Check reduced motion and the high-contrast mode. These
checks take minutes per screen.

In StateUI: `ui_interact` takes `key` and `focus` actions, and `ui_screenshot` with `width: 375` and narrower checks
reflow; `ui_tree` with `rendered: true` lists interactive elements.

### Screen reader smoke test
A screen reader smoke test checks that names, roles, states and announcements make sense. Use NVDA with Firefox or Chrome
on Windows, VoiceOver with Safari on macOS and iOS, and TalkBack with Chrome on Android. On each key screen: move through
headings and landmarks, tab through controls and listen to each name and state, fill and submit a form with an error,
open and close a dialog, sort a table, trigger a toast. Listen for unlabelled buttons, missing state changes, silent
status messages and focus that jumps to the top. WebAIM's screen reader survey reports NVDA and JAWS as the most used
desktop readers *(unverified for the latest survey year)*.

In StateUI: the live view (`ui_preview`) can be opened in a real browser for a screen reader pass by a person.

### What automated accessibility checks catch
Automated checkers (axe-core, Lighthouse, WAVE, Accessibility Insights) find a part of WCAG failures quickly: missing
names, contrast failures, missing labels, invalid ARIA, duplicate ids, missing page language. Studies by Deque and the UK
Government Digital Service suggest automated tools catch roughly 30 to 40% of issues by count *(unverified; figures vary
by study and method)*. They cannot judge whether alt text is meaningful, focus order is logical, an error message is
helpful, or a custom widget works with a screen reader. Use automated checks in every build as a floor, never as proof of
conformance, and combine them with the manual passes above.

In StateUI: `ui_validate` and the theme check catch structural and contrast problems; manual keyboard and screen reader
passes catch the rest.

## Legal context

### Legal context: warnings, not compliance claims
Accessibility is a legal requirement in many places, and an app builder cannot certify conformance. In the United States,
the Americans with Disabilities Act is applied to websites and apps through litigation, and the Department of Justice's
2024 rule set WCAG 2.1 AA for state and local government web content *(unverified details)*; Section 508 requires federal
agencies' ICT to meet WCAG 2.0 AA. In the European Union, EN 301 549 is the harmonised standard, built on WCAG, for public
sector bodies, and the European Accessibility Act applies from 28 June 2025 to many private-sector products and services,
including e-commerce, banking and transport services *(scope and exemptions unverified per member state)*. Other countries
have their own laws (the UK Equality Act, Canada's ACA and Ontario's AODA). Business apps sold to governments often need
an accessibility conformance report (a VPAT). Never tell a user their app is compliant; say it uses accessible components
and needs testing.

In StateUI: describe an app's accessibility as what was built and tested, and recommend a manual audit before a public or
regulated launch.

## Sources

- W3C: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [What's new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/),
  [Understanding WCAG 2.2](https://www.w3.org/WAI/WCAG22/Understanding/),
  [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/),
  [Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/),
  [Easy checks](https://www.w3.org/WAI/test-evaluate/preliminary/).
- GOV.UK: [Design System](https://design-system.service.gov.uk/), [error summary](https://design-system.service.gov.uk/components/error-summary/),
  [Service Manual: accessibility](https://www.gov.uk/service-manual/helping-people-to-use-your-service/making-your-service-accessible-an-introduction),
  GDS blog on automated testing tools.
- Material 3: [accessibility](https://m3.material.io/foundations/overview).
- Apple Human Interface Guidelines: [accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility).
- Fluent 2: [accessibility](https://fluent2.microsoft.design/accessibility).
- IBM Carbon: [accessibility](https://carbondesignsystem.com/guidelines/accessibility/overview/).
- WebAIM: [contrast checker](https://webaim.org/resources/contrastchecker/), [screen reader user survey](https://webaim.org/projects/screenreadersurvey10/).
- Deque: [axe-core](https://github.com/dequelabs/axe-core) and its research on automated coverage.
- Nielsen Norman Group: [accessibility articles](https://www.nngroup.com/topic/accessibility/).
- MDN: [prefers-reduced-motion](https://developer.mozilla.org/docs/Web/CSS/@media/prefers-reduced-motion),
  [ARIA live regions](https://developer.mozilla.org/docs/Web/Accessibility/ARIA/ARIA_Live_Regions).
- Law: [ADA.gov web guidance](https://www.ada.gov/resources/web-guidance/), [Section508.gov](https://www.section508.gov/),
  [EN 301 549 (ETSI)](https://www.etsi.org/standards), [European Accessibility Act, Directive (EU) 2019/882](https://eur-lex.europa.eu/eli/dir/2019/882/oj).
