# Colour in app interfaces

Status: research (2026-12-14).

This note collects the rules for using colour in business app interfaces: the roles colours play, how much of each to
use, how to build a palette, contrast and accessibility, colour-vision deficiency, dark mode, colour in data and status,
colour for interaction states, brand colours that fail contrast, cultural meanings and common mistakes. It draws on
WCAG 2.2, Material 3, Apple's Human Interface Guidelines, Fluent 2, IBM Carbon, Atlassian's design system, the GOV.UK
Design System, Refactoring UI and published colour-vision research. Each section ends with how to apply it in StateUI:
the theme tokens (`ui_tokens_list`), theme facets (`docs/design/theme-facets.md`), the theme org presets
(`docs/design/shared-themes.md`) and the tools `ui_theme_create` and `ui_theme_write`. Everything is in our own words;
claims marked (unverified) were not confirmed against a current source.

## Summary

| Rule | Number or practice |
|---|---|
| Colour roles | one accent (brand), neutrals for surfaces and text, four status colours used for status only |
| Proportion | about 60% neutral surface, 30% secondary surface and text, 10% accent |
| Body text contrast | at least 4.5:1 against its background (WCAG 2.2 AA) |
| Large text contrast | at least 3:1 for 24 px regular or 18.66 px bold and larger |
| Non-text contrast | at least 3:1 for control borders, icons, chart marks and focus indicators |
| Colour alone | never the only carrier of meaning: add a label, icon, pattern or position |
| Colour-vision deficiency | about 1 in 12 men and 1 in 200 women; never rely on red against green |
| Categorical colours | at most 6 to 8 distinct hues; beyond that, group or label |
| Ordered values | one hue in steps of lightness, or a diverging pair around a midpoint |
| Dark mode | dark grey surfaces, lighter as they rise; desaturated accents; no pure black or pure white |
| States | hover and pressed shift lightness one step; selected uses the soft accent; disabled lowers contrast and is never the only cue |
| Brand colour failing contrast | use it for large fills and decoration, darken it for text and buttons |

## Roles of colour

### Colour roles in an interface
A colour role names the job a colour does, not its hue. Business apps need five groups of colour roles. The accent
(brand or primary) marks the main action on a screen, links, the selected item and focus. Neutral colours carry
surfaces, borders and text, and they make up most of the screen. Secondary and tertiary accents, when a brand has them,
mark lesser emphasis such as a secondary badge or a highlight. Status colours (success, warning, danger, info) report
outcomes and conditions. Data colours tell categories or ordered values apart in charts, calendars and boards. Keeping
roles separate means a theme can change hue without breaking meaning: a red brand does not make every primary button
look like a delete button if danger has its own role and the design avoids placing the two side by side.

In StateUI: the roles are tokens: `color.accent`, `color.secondary`, `color.tertiary`, `color.neutral`,
`color.danger`, `color.warning`, `color.success`, `color.info` and `color.data.categorical.1` to `8`, each with `base`
(fill or line), `soft` (quiet background) and `on` (text on base). Components take a role by `tone`.

### Neutral colours for surfaces and text
Neutral colours are the greys of the interface: page and card backgrounds, wells, borders, dividers and text. A good
neutral set has a page surface, a raised surface for cards, a sunken surface for table headers and wells, an overlay
surface for menus and dialogs, two border strengths, and three text strengths (base, muted, disabled). Pure greys feel
cold and technical; neutrals tinted slightly toward the accent hue (a cool blue-grey beside a blue accent, a warm
stone grey beside an orange one) make a palette feel coherent. The tint should be small, a saturation of a few percent,
so text still reads as grey. Muted text must still pass 4.5:1 on every surface it sits on; it is the colour most often
made too light.

In StateUI: `color.surface.base`, `.raised`, `.sunken`, `.overlay`; `color.border.base` and `.strong`;
`color.text.base`, `.muted`, `.disabled`, `.inverse`. The presets slate (cool) and stone (warm) show tinted neutrals;
zinc is the plain grey.

### Accent and brand colour
The accent colour is the one colour people learn to look for: it says "act here" or "you are here". Use it for the
primary button, links, the selected tab or row, toggles that are on, progress and the focus ring. Use it sparingly: if
every heading, icon and border is in the accent, nothing stands out and the primary action is lost. One primary button
per screen region is the usual rule in Material 3, Fluent 2 and Carbon. A soft accent (a light tint in light mode, a
dark tint in dark mode) marks selection and highlights without shouting. A secondary accent is optional; many good
business apps use one accent and neutrals only.

In StateUI: `color.accent.base` for solid fills, `color.accent.soft` for selected rows and highlights,
`color.accent.on` for text on the accent. `color.focus` defaults to the accent.

### Status colours: success, warning, danger, info
Status colours carry fixed meanings across nearly all software: green for success or done, amber or yellow for warning
or needs attention, red for error, destructive actions and overdue, and blue or teal for neutral information. Users
read these meanings before they read the words, so status colours must be reserved for status. A red brand accent, a
green "new" badge or a yellow highlight that is not a warning each teach the user a false signal. Each status colour
needs a solid form (badges, icons, a destructive button), a soft form (the background of an inline message or a
table row flag) and a readable text colour on the solid form. Yellow and amber are light, so the text on them should be
dark, not white.

In StateUI: `color.success`, `color.warning`, `color.danger`, `color.info`, each with `base`, `soft` and `on`. The
default `color.warning.on` is near-black for this reason. The colours guide topic says never to use a meaning colour for
anything but its status.

## Proportion and restraint

### The 60-30-10 proportion
The 60-30-10 proportion is an interior-design rule of thumb carried into interfaces: about 60% of the screen in the
dominant colour, 30% in a secondary colour and 10% in the accent. In an app the 60% is the page surface (white, near
white, or a dark grey in dark mode), the 30% is the second surface and text (cards, sidebars, headers, body text) and
the 10% is the accent and status colours together. The numbers are a guide, not a measure; data-dense operator screens
often run 80% neutral and 5% accent. The point is that colour gains meaning from scarcity. A screen where the accent
fills a header bar, every card edge and the buttons has no colour left to point with.

In StateUI: keep `color.surface.*` neutral, let components apply `color.accent.*` to the controls that need it, and
avoid setting `tone: accent` on panels and headings that are not actions or selection.

### Colour restraint in business apps
Colour restraint means using the fewest colours that carry the meaning. Refactoring UI and Carbon both recommend
designing in greys first and adding colour last, for action, selection and status. A practical limit for a business
app is one accent, one optional secondary, the four status colours and the neutral ramp; charts add their own
categorical set. Decorative colour (rainbow icons, coloured section headers, gradients) competes with status and
action colour and should be rare. Hierarchy is better carried by size, weight, spacing and the three text strengths
than by colour. When a user asks for "more colour", a coloured header or hero area and tinted empty-state illustrations
usually satisfy it without spending the accent.

In StateUI: the three text strengths (`color.text.base`, `.muted`, `.disabled`) and the text roles (`text.title`,
`text.heading`, `text.body`, `text.caption`) carry hierarchy; reserve tones for meaning.

## Building a palette

### Tints, shades and colour ramps
A colour ramp is one hue in a series of lightness steps, usually ten or eleven, numbered 50 to 950 (Tailwind, Carbon
and Material all use a scale of this kind). Low numbers are tints (light, for backgrounds), high numbers are shades
(dark, for text and pressed states), and the middle (500 to 700) holds the solid fills. Build each ramp in a perceptual
colour space such as OKLCH or HSLuv rather than plain HSL, because equal HSL lightness steps do not look equal: yellow
at 50% lightness looks far brighter than blue at 50%. Keep the hue nearly constant across the ramp, shifting it a few
degrees toward warmer at the light end and cooler at the dark end if the shades look muddy. Reduce saturation at the
extreme ends so tints do not glow and shades do not go brown.

In StateUI: the base palette is `palette.<hue>.<step>` with hues neutral, blue, green, amber, red, violet and teal and
steps 50 to 950, plus `palette.white` and `palette.black`. Semantic tokens refer to steps, such as
`{palette.blue.600}`.

### The neutral ramp
The neutral ramp is the grey ramp the whole interface stands on. Light mode uses its lightest steps for surfaces
(white, 50, 100), its middle steps for borders (200 to 400) and its darkest for text (600 for muted, 900 for base).
Dark mode reverses the use but not the values one for one: surfaces come from 900 and 950, borders from 700 and 800,
text from 100 to 400. A neutral ramp needs more steps near the ends than a colour ramp, because surfaces, wells and
borders differ by small amounts. Check three pairs on every ramp: muted text on the sunken surface (4.5:1), the strong
border on the base surface (3:1 for input borders) and disabled text, which is exempt from contrast rules but should
still be legible.

In StateUI: `palette.neutral.50` to `950`; the defaults put `color.text.base` at 900, `color.text.muted` at 600,
`color.border.base` at 200 and `color.border.strong` at 400.

### Choosing a hue for a subject
Choosing a hue for a subject starts with what the business wants to feel like and what its users expect. Blue reads as
trust and calm and is the safe default for finance, health, government and software; its weakness is that it is
everywhere. Green reads as growth, health, nature and money, and suits agriculture, wellness and sustainability, but
clashes with the success colour unless the two are clearly different steps. Orange and amber read as energy, warmth and
caution, and suit trades, food and logistics. Red reads as urgency and appetite; as a brand accent it conflicts with
danger. Purple reads as creative, premium or spiritual. Teal reads as modern, clinical and calm. Brown and warm grey
read as craft, earth and heritage. Pick the hue from the brand when one exists; otherwise from the subject, then check
it against the status colours so the accent is not confused with any of them.

In StateUI: presets blue, green, orange, rose and violet give a single accent hue over neutrals; set
`color.accent.base` and `.soft` to steps of the chosen hue with `ui_theme_write`.

### Secondary and tertiary accents
Secondary and tertiary accents are extra brand colours ranked below the main accent. They are useful for a brand with
two signature colours, for secondary buttons that need some colour, and for highlights that must not look like the
primary action. Choose them by hue distance: a complementary hue (opposite on the colour wheel) gives strong contrast, an
analogous hue (30 to 60 degrees away) gives harmony. Keep them less saturated or less present than the accent. Never pick
a secondary that resembles a status colour: a green secondary next to a green success message causes misreads. If a
design does not clearly need a second accent, leave it out.

In StateUI: `color.secondary.base`, `.soft`, `.on` and `color.tertiary.base`, `.soft`, `.on`. The diagram facets
duotone and tritone paint shapes from the accent, secondary and tertiary.

## Contrast

### Contrast for text (WCAG 2.2)
Text contrast is measured as the WCAG luminance ratio between text and its background, from 1:1 (same colour) to 21:1
(black on white). WCAG 2.2 success criterion 1.4.3 (level AA) requires at least 4.5:1 for normal text and 3:1 for
large text. Large text is at least 18 point (24 CSS px) regular or 14 point (about 18.66 CSS px) bold. Level AAA
(1.4.6) raises these to 7:1 and 4.5:1. Business apps should meet AA everywhere and aim higher for body text that is
read for long periods. Measure every pairing that exists, not just text on white: muted text on sunken surfaces,
text on the soft status backgrounds, text on the accent, placeholder text in inputs (placeholders count as text) and
text over images. Text over a photo needs a scrim or a solid band behind it.

In StateUI: `ui_theme_create` and `ui_theme_write` return a `contrast` report with the ratio of each text token on its
surface in each mode and `passesAA`. The theme org's themes pass 4.5:1 for base text, muted text and each tone's `on`.

### Contrast for large text
Large text contrast may be lower than body text contrast because big letterforms are easier to read. WCAG 2.2 sets 3:1
as the minimum for text at least 24 CSS px regular or about 18.66 CSS px bold. This allows a brand colour that fails
4.5:1 to be used for display headings and large numbers on dashboards, while body text and labels in the same colour
would fail. Do not stretch the rule: a 16 px semi-bold label is not large text, and a heading that shrinks on a phone
may fall below the large size. Thin weights at large sizes read worse than the ratio suggests; prefer regular weight or
heavier for any coloured display text.

In StateUI: `text.display` and `text.title` are the large roles (2.25rem and 1.5rem by default); `text.heading`
(1.25rem, medium weight) is not large under WCAG and needs 4.5:1.

### Contrast for non-text UI elements
Non-text contrast covers the parts of controls and graphics people need to see to use them. WCAG 2.2 success criterion
1.4.11 requires 3:1 against adjacent colours for the visual boundary of a control (an input's border, a checkbox's
outline), for icons that carry meaning, for the state indicator of a control (the knob of a switch, the fill of a
checked box) and for the parts of charts and diagrams needed to understand them. A light grey input border at 1.5:1 on
white fails; many design systems moved to darker input borders for this reason. Purely decorative lines, disabled
controls and logos are exempt. Where a control has no border, its fill must reach 3:1 against the page, or its text
must make the control's extent obvious.

In StateUI: `color.border.strong` is the input border token and should reach 3:1 on `color.surface.base`; the default
categorical and sequential data colours were built to reach 3:1 on the surface.

### Focus indicators and contrast
A focus indicator shows which element keyboard input will reach. WCAG 2.2 success criterion 2.4.7 (AA) requires a
visible focus indicator; 2.4.11 Focus Not Obscured (AA) requires that the focused element is not fully hidden by sticky
headers or overlays; 2.4.13 Focus Appearance (AAA) asks for an indicator at least as large as a 2 CSS px perimeter of
the element with 3:1 contrast between focused and unfocused states. In practice: a 2 px solid ring in a colour with 3:1
against both the control and the page, offset 2 px so it does not merge with the control's border. An accent-coloured
ring works when the accent passes 3:1 on the surface; a pale brand accent needs a darker ring. Never remove the focus
outline without a replacement.

In StateUI: `color.focus` (defaults to `color.accent.base`), `focus.width` (2px) and `focus.offset` (2px), set by the
shape facet. Set `color.focus` separately when the accent is too light.

## Colour and accessibility

### Never use colour alone for meaning
Colour alone must never be the only way to tell things apart or understand state. WCAG 2.2 success criterion 1.4.1
(level A) requires that information conveyed by colour is also available another way. Common failures: a required
field marked only by a red border, an error shown only by a red outline, a chart legend that matches series by colour
alone, a status column with coloured dots and no text, and links inside body text that differ from it only by colour.
Fixes: put a text label or icon beside the colour (a check icon and "Paid", a warning triangle and "Overdue"), write
the error message under the field, label chart series directly at the end of their lines, use patterns or shapes as
well as colour for series, and underline links in running text.

In StateUI: badges and status components take a `tone` plus a label; give each status both. Charts should label series
or show a legend with names, and tables should keep a text status column next to any coloured marker.

### Colour-vision deficiency
Colour-vision deficiency affects roughly 8% of men and 0.5% of women of northern European descent; rates are lower in
some other populations (unverified for specific groups). The common forms are deuteranomaly and protanomaly (reduced
sensitivity to green or red), which make red, green, orange and brown hard to tell apart; tritanopia (blue-yellow) is
rare. Achromatopsia (no colour vision) is very rare. Because red and green are also the default danger and success
colours, a red/green status pair is the most common accessibility fault in business apps. Design rules: vary lightness
as well as hue, so colours differ in greyscale; pair red with blue or with a clearly darker or lighter green; add icons
and text; test with a colour-vision simulator in the browser's developer tools.

In StateUI: the categorical data colours are ordered so that neighbours stay distinct under common colour-vision
deficiencies; use them in order rather than picking hues by hand.

### Safe colour pairings
Safe colour pairings differ in lightness as well as hue, so they survive colour-vision deficiency and greyscale. Blue
and orange is the most robust pair and is used by many scientific palettes for this reason. Blue and red (dark blue
against bright red) also works. Purple and yellow-green are distinct for most viewers. For good against bad, a
diverging scale of blue through grey to red or orange is safer than green to red. For status, keep green success at a
dark step (around 700) and red danger at a middle step (around 600), and always pair each with an icon. Pairs to avoid
as the only distinction: red and green, green and brown, blue and purple, light green and yellow, and any two colours
at the same lightness.

In StateUI: the default diverging scale runs red (`color.data.diverging.neg3` to `neg1`) through grey
(`color.data.diverging.zero`) to blue (`pos1` to `pos3`), not red to green.

## Dark mode

### Dark mode is not inverted colours
Dark mode is a separate palette, not the light palette inverted. Inverting turns shadows into glows, makes saturated
colours vibrate on dark backgrounds, flips photos and breaks brand colours. A dark palette keeps the same roles and
rebuilds each one: surfaces from the dark end of the neutral ramp, text from the light end, accents moved to lighter and
less saturated steps so they keep contrast without glaring. Status colours need the same treatment: a red 600 that
works on white looks heavy on near-black, so dark mode usually takes red 400 or 500 for text and icons. Every pairing
needs checking again in dark mode; a palette that passes in light mode often fails muted text or soft backgrounds in
dark mode.

In StateUI: a palette facet carries `light`, `dark` and `contrast` mode overlays, each setting `color.*`. Every theme
org preset ships a dark overlay; the contrast report covers each mode.

### Dark mode surfaces and elevation
Dark mode surfaces show elevation by getting lighter, not by shadows. Shadows are nearly invisible on a dark page, so
Material 3 and Apple's guidelines raise a surface's lightness as it comes closer to the user: the page darkest, cards a
step lighter, menus and dialogs lighter still. The steps are small, a few percent of lightness each. Avoid pure black
(#000000) for the page: it makes light text halate and smear for many readers, especially those with astigmatism, and
it leaves no room below the page for wells. A dark grey around #121212 to #1e1e1e is common (Material's baseline uses
a dark grey of this kind). Pure black is reasonable only on OLED-first phone apps where saving power matters.

In StateUI: in the dark overlay, set `color.surface.base` darkest, `color.surface.raised` and `.overlay` lighter, and
`color.surface.sunken` darker than base. The elevation facet's shadows sit under the mode overlays too.

### Dark mode text and accents
Dark mode text should not be pure white. White at full strength on a dark grey glares; an off-white around 87% to 92%
lightness for body text and about 60% to 70% for muted text reads better (Material's older guidance used white at 87%,
60% and 38% opacity for the three text strengths). Accents should be desaturated and lightened: a vivid blue 600 on a
dark page vibrates and may fail contrast; blue 300 or 400 with less chroma reads clearly. The solid accent button then
needs dark text on it, not white, so the `on` colour flips with the mode. Keep the hue the same across modes so the
brand stays recognisable.

In StateUI: set `color.text.base`, `.muted` and `color.accent.base`, `.on` in the `dark` overlay with `ui_theme_write`
(`op: set`, `overlay: dark`). Presets such as material, catppuccin and nord show a lighter, softer accent in dark mode.

### When to offer dark mode
Dark mode is expected on consumer phone apps and developer tools, and welcome in apps used at night or in dim rooms
(dispatch, security, hospitality night shifts, studios). It is less important for office back-office tools, and some
users of those find dark text on light easier to read for long documents. The default should follow the operating
system preference, with a switch in settings. A high-contrast mode is a separate need: it serves low-vision users and
users in bright light, with near-black text on white, strong borders and no soft tints.

In StateUI: themes ship `light`, `dark` and `contrast` mode overlays; an app switches between them at run time.

## Colour in data and status

### Categorical colours
Categorical colours tell unordered groups apart: product lines, regions, staff, event types. They should differ mainly
in hue, with enough lightness difference that neighbours stay distinct for colour-vision deficiency. People can reliably
tell apart and remember about six to eight categorical colours; past that, colours start to look alike and a legend is
needed for every lookup. With more categories: show the top five to seven and group the rest as "Other" in grey, use
small multiples, or label items directly. Keep a category's colour fixed across every screen of an app, so "Sales" is
always the same colour. Do not reuse status colours as categories, or a red category will read as an error.

In StateUI: `color.data.categorical.1` to `8`, each with `base`, `soft`, `on`. calendar, timeline, recordList,
recordGrid, chipList and avatarGroup take `categoryField` and `categories` (a map of value to category, or the field's
closed values in order) so a kind keeps its colour.

### Sequential and diverging colours for ordered values
Ordered values (amounts, counts, temperatures, scores) need colours whose order is obvious: one hue going from light to
dark (sequential), or two hues meeting at a neutral midpoint (diverging) for values above and below a reference such as
zero, target or average. A rainbow scale is a poor choice: its hues have no natural order, its bright yellow band
draws false attention, and it fails for colour-vision deficiency. Use five to seven steps for a binned map or heatmap.
Make each step differ in lightness; the darkest should mean the most on a light background. For a diverging scale,
make the two ends equally strong so neither side looks more important.

In StateUI: `color.data.sequential.1` to `7`, each with more contrast on the surface than the one before, and
`color.data.diverging.neg3` to `pos3` around `color.data.diverging.zero`.

### Status colours in tables, badges and boards
Status colours in lists should be quiet enough to scan. In a table with fifty rows, solid red and green badges on every
row make a loud pattern that hides the few rows that matter. Better: soft tinted badges with dark text for ordinary
states, and a solid fill only for states that need action (overdue, failed, blocked). Map states to colour by meaning,
not variety: draft and archived in neutral, in progress in info or accent, done in success, waiting in warning, failed
in danger. A workflow with more states than status colours should reuse neutral for passive states rather than invent
new hues. Keep the text label in every badge.

In StateUI: badges take a tone; the soft form is `color.<tone>.soft` with text that the theme check keeps readable.
Use `tone: neutral` for passive states.

## Colour for interaction states

### Hover and pressed states
Hover and pressed states tell the user a control responds. The usual method is a lightness shift on the control's fill:
one step darker for hover and two for pressed in light mode, lighter in dark mode. Material 3 uses state layers, a
translucent overlay of the content colour at about 8% for hover and 10% to 12% for pressed (unverified for current
values). For ghost and text buttons, hover adds a faint neutral background. Hover cannot be the only signal that
something is clickable, because touch screens have no hover; the control must look interactive at rest.

In StateUI: components compute their hover and pressed fills from their own tokens, which refer to the tone tokens;
change `color.accent.base` and the states follow. `ui_component_get` lists a component's own tokens.

### Selected, active and current states
Selected state marks the chosen item in a list, the current tab, the active navigation entry or a checked filter. The
common pattern is the soft accent as background with base text, plus a second cue: a bar on the leading edge of a
navigation item, a check mark, bold text or an underline on a tab. The second cue matters because a pale tint may not
reach 3:1 against the page, and selection conveyed by a faint tint alone fails both contrast and colour-vision needs.
Do not use the solid accent for selected rows in tables: it reverses text and makes long selections heavy.

In StateUI: `color.accent.soft` is the selected-row and highlight background; components add their own indicator.

### Disabled states
Disabled controls are drawn with lower contrast so they recede: lighter text, a fainter border and fill. WCAG exempts
inactive controls from contrast minimums, but people still need to read what a disabled control is. Keep disabled text
around 2:1 to 3:1 rather than near invisible. Do not rely on greying out alone: explain why an action is unavailable
(a hint, a tooltip, a message near the control), or hide controls that never apply. Never use the disabled look for
read-only data that people need to read; read-only values should look like normal text.

In StateUI: `color.text.disabled` (default `palette.neutral.400`). Read-only fields should show their value as normal
text rather than as a disabled input.

### Error and validation colour
Validation colour marks fields with problems. Use the danger colour for the field border and the message, plus an icon
and a written message that says what is wrong and how to fix it. Show the message next to the field, and a summary at
the top of a long form linking to each field (GOV.UK's error summary pattern). Use warning colour for issues that do
not block submission. Do not turn a field red while the user is still typing its first value; validate on leaving the
field or on submit. A success colour on every valid field adds noise; reserve it for meaningful confirmation.

In StateUI: `color.danger.base` for the border and text, `color.danger.soft` for a message background; error texts come
from the error catalog and name fields, never values.

## Brand colour

### Brand colour that fails contrast
A brand colour that fails contrast is common: bright yellows, oranges, light greens, sky blues and pinks rarely reach
4.5:1 against white, and saturated mid tones fail against both white and black for text. Use the brand colour as is for
large fills with dark text on them, illustrations, the logo, header bands and large display numbers (3:1 is enough for
large text). Create a darker step of the same hue for links, button fills with white text and focus rings, and a lighter
step for soft backgrounds. Users recognise a brand by hue far more than by exact value, so a darker shade still reads as
the brand. A light brand fill can also carry dark text: a yellow button with near-black text passes easily.

In StateUI: set `color.accent.base` to the darkened shade that passes with `color.accent.on`, or keep the bright brand
and set `color.accent.on` to near-black. Check the `contrast` report after each `ui_theme_write`.

### Applying a client's brand to an app
Applying a brand means fitting its colours into the roles, not painting the brand everywhere. Map the main brand colour
to the accent, a second brand colour (if any) to the secondary, and keep the neutrals neutral or slightly tinted toward
the brand. If the brand colour is red, keep it away from destructive actions and errors or shift danger to a different
red step with an icon. If it is green, make success a different green and always label it. Brand guidelines written for
print often include colours that only work on paper; screen colours need their own values. Typography and logo carry
much of a brand, so a restrained palette with the right logo and type often looks more on-brand than a heavily tinted
one.

In StateUI: start from the preset whose neutrals suit the brand (zinc, slate or stone), then set `color.accent.*` and
optionally `color.secondary.*` with `ui_theme_write`; a brand overlay may also set `palette`, `font.family`, `radius`
and `icon`.

## Culture and meaning

### Cultural meanings of colour
Cultural meanings of colour vary, and an app used across regions should not lean on colour symbolism. Red means danger
and error in software nearly everywhere, but also luck and celebration in China and much of East Asia, where stock
markets show rising prices in red and falling in green, the reverse of Western markets. White is linked to mourning in
parts of East and South Asia; black is linked to mourning in many Western countries. Green has religious meaning in
many Muslim-majority countries. Purple has been linked to mourning in some countries such as Thailand and Brazil
(unverified). Yellow can mean caution, cheer or, in some places, cowardice. For finance apps used in East Asia, let the
user choose the up and down colours. Interface conventions (red for errors, green for success) are now widely learned,
but always pair them with icons and text.

In StateUI: keep meaning in the status tokens and labels rather than in brand colour; for gains and losses use a
diverging scale with signs and arrows, not colour alone.

## Common mistakes

### Common colour mistakes in business apps
The most common colour mistakes in business apps are:
- Too many colours: every section, icon and badge a different hue, so nothing stands out.
- Light grey text on white, especially placeholders, captions and muted labels, failing 4.5:1.
- Input borders too faint to see (below 3:1), so fields disappear.
- A brand red or green accent that clashes with danger or success.
- Red and green as the only difference between states.
- Status shown by colour alone in tables and charts.
- Dark mode made by inverting, with pure black pages, glowing saturated accents and white text.
- Rainbow scales for ordered data.
- More than eight categorical colours in one chart.
- Coloured backgrounds behind long text.
- Status colours used for decoration, such as a green "New" tag.

In StateUI: start from a preset, change only `color.accent.*` (and the secondary if needed), read the `contrast` report
from `ui_theme_create` or `ui_theme_write`, and check the app in each mode with `ui_screenshot`.

### Checking a palette before shipping
A palette check covers every role in every mode. For each mode: base and muted text on page, raised, sunken and overlay
surfaces (4.5:1); the `on` colour on each solid tone (4.5:1); text on each soft tone (4.5:1); input borders, icons and
the focus ring against the page (3:1); and each categorical colour against the surface (3:1). Then view the main
screens in greyscale and in a deuteranopia simulation: status, selection and series must still be distinguishable.
Finally, look at a full table and a dashboard: if the eye goes first to something other than the primary action or the
items that need attention, the colour balance is off.

In StateUI: the `contrast` report covers text tokens per mode; check non-text pairs and data colours by eye with
`ui_screenshot` at full width and at 375 px, in each mode.

## Sources
- W3C, Web Content Accessibility Guidelines (WCAG) 2.2: success criteria 1.4.1 Use of Color, 1.4.3 Contrast (Minimum),
  1.4.6 Contrast (Enhanced), 1.4.11 Non-text Contrast, 2.4.7 Focus Visible, 2.4.11 Focus Not Obscured, 2.4.13 Focus
  Appearance. https://www.w3.org/TR/WCAG22/
- W3C, Understanding WCAG 2.2. https://www.w3.org/WAI/WCAG22/Understanding/
- Google, Material Design 3: color roles, dynamic color, dark theme, states. https://m3.material.io/styles/color
- Apple, Human Interface Guidelines: Color and Dark Mode. https://developer.apple.com/design/human-interface-guidelines/color
- Microsoft, Fluent 2 Design System: color. https://fluent2.microsoft.design/color
- IBM, Carbon Design System: color and data visualization palettes. https://carbondesignsystem.com/elements/color/overview/
- Atlassian Design System: color and design tokens. https://atlassian.design/foundations/color
- GOV.UK Design System: colour and error summary. https://design-system.service.gov.uk/styles/colour/
- Adam Wathan and Steve Schoger, Refactoring UI. https://www.refactoringui.com/
- Tailwind CSS colour palette (50 to 950 ramps). https://tailwindcss.com/docs/colors
- Colour Blind Awareness, prevalence figures. https://www.colourblindawareness.org/
- Okabe and Ito, Color Universal Design (colour-blind safe palette). https://jfly.uni-koeln.de/color/
- Cynthia Brewer, ColorBrewer (sequential, diverging and qualitative schemes). https://colorbrewer2.org/
- Björn Ottosson, OKLab and OKLCH colour spaces. https://bottosson.github.io/posts/oklab/
