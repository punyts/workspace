# Visual style by industry and audience

Status: research (2026-12-14).

This note gives a starting visual style for business apps in about twenty sectors, and for three kinds of audience:
operators at a desk, customers on a phone, and field workers outdoors. For each sector it names the mood, a palette
direction, typography, density, shape, imagery and icons, what to avoid, and a StateUI theme preset to start from. It
draws on the conventions visible in each sector's leading software and on the design systems that publish guidance for
them: Material 3, Apple's Human Interface Guidelines, Fluent 2, IBM Carbon, Atlassian, Salesforce Lightning, Shopify
Polaris, the GOV.UK Design System and the U.S. Web Design System, with Refactoring UI for general craft. Sector moods
are conventions, not rules: a client's brand comes first. Presets, facets and tokens named here are the real ones in
the theme org (`docs/design/shared-themes.md`, `docs/design/theme-facets.md`); colour rules are in
[design-color.md](design-color.md). Everything is in our own words; claims marked (unverified) were not confirmed.

## Summary

| Sector | Mood | Palette direction | Density | Shape | Start preset |
|---|---|---|---|---|---|
| Finance and accounting | precise, trustworthy | blue or blue-grey, neutral greys | compact | sharp or soft | slate, blue, fluent |
| Health care and clinics | calm, clean, careful | blue, teal-leaning blue, soft greys | comfortable | soft | nord, blue |
| Dental | friendly, clean | light blue or mint, white | comfortable | soft or round | nord, cupertino |
| Legal | serious, discreet | navy, charcoal, warm grey | comfortable | sharp | stone, slate |
| Construction and trades | sturdy, practical | safety orange or amber, charcoal | comfortable to spacious | sharp | orange, gruvbox |
| Manufacturing | industrial, exact | steel blue-grey, signal colours | compact | sharp | slate, fluent |
| Agriculture | earthy, grounded | greens, browns, sand | comfortable | soft | everforest, green |
| Restaurants and food | warm, appetising | warm reds, oranges, cream | comfortable | round | orange, gruvbox |
| Retail | clear, product first | neutral with one brand accent | comfortable | soft | zinc, rose |
| Beauty and salons | elegant, warm | blush, mauve, cream, muted gold | roomy | round or pill | rosePine, rose |
| Fitness | energetic, bold | dark base, vivid accent | comfortable | pill | ayu, orange, tokyoNight |
| Education | encouraging, orderly | blue with warm secondary | comfortable | round | blue, catppuccin, one |
| Child care | warm, safe, cheerful | soft pastels, warm neutrals | roomy | round | catppuccin, everforest |
| Nonprofits and churches | warm, humane | warm neutrals, one warm or deep accent | comfortable | soft | stone, kanagawa |
| Real estate | aspirational, trustworthy | deep blue or charcoal, warm neutrals | comfortable | soft | stone, slate, zinc |
| Hospitality and travel | welcoming, relaxed | sea blue, sand, sunset accent | roomy | round | cupertino, blue, solarized |
| Logistics | efficient, alert | blue-grey, dark mode for dispatch | compact | sharp | fluent, slate, nightOwl |
| Field service | rugged, legible | high contrast, orange or blue accent | spacious | soft | orange, material, cupertino |
| Creative studios | expressive, confident | monochrome with one bold accent | comfortable | sharp | zinc, dracula, rosePine |
| Tech and SaaS | modern, crisp | neutral greys, violet or blue accent | compact to comfortable | soft | zinc, violet, one |
| Government | plain, accessible | blue or black on white, high contrast | comfortable | sharp | fluent, slate, blue |

## How to read and apply a sector style

### Parts of a sector style
A sector style is a set of choices on six axes. Mood is the feeling the app should give its users. Palette direction is
the hue family for the accent and the temperature of the neutrals. Typography direction is the kind of typeface:
geometric sans (even, modern), humanist sans (warm, readable), serif headings (editorial, established) or monospace
details (technical). Density is how much fits on a screen: compact for operators who scan data all day, roomy for
consumers and occasional users. Shape is corner radius: square corners read as precise and serious, large radii as
friendly and casual, pill buttons as playful or consumer. Imagery and icons covers photos, illustrations and icon line
weight. Each sector entry below gives all six, what to avoid, and a starting preset.

In StateUI: these axes match the theme facet kinds: palette, typography, spacing, shape, elevation and motion.

### Mixing a sector style from facets
A sector style is quickest to build by mixing facets instead of editing tokens one by one. The theme org holds a
palette facet for each of the 23 presets (`themes.theme.universal.palette.<preset>`), and hand-made facets on the
other axes: typography `geometric`, `humanist`, `editorial`, `technical`; spacing `compact`, `comfortable`,
`spacious`; shape `sharp`, `soft`, `round`, `pill`; elevation `flat`, `soft`, `deep`; motion `snappy`, `calm`,
`still`. A legal practice app might mix the stone palette, editorial typography, comfortable spacing, sharp shape and
flat elevation. After mixing, set the client's brand colour on `color.accent.base` and check the contrast report.

In StateUI: `ui_theme_create` with `facets` (for example `{ "palette": "themes.theme.universal.palette.stone",
"typography": "themes.theme.universal.typography.editorial", "shape": "themes.theme.universal.shape.sharp" }`), or with
`preset` for a ready theme; then `ui_theme_write` for tokens.

### The theme presets at a glance
The 23 theme presets fall into three groups. Platform presets follow an operating system: cupertino (iOS, system blue,
grouped surfaces, rounded controls), fluent (Windows 11, blue, layered greys, 4 px corners) and material (Android,
purple baseline, tonal surfaces, pill buttons). shadcn/ui presets are crisp and neutral with a small radius: zinc,
slate (cool), stone (warm) with a near-black accent, and blue, green, orange, rose and violet with a coloured accent.
Editor presets carry a strong character from code editor themes: ayu (warm orange), catppuccin (pastel mauve),
dracula (purple on charcoal, cream by day), everforest (soft green and sand), gruvbox (retro earth, orange),
kanagawa (ink blue and parchment), nightOwl (navy night), nord (arctic blue-grey), one (balanced blue), rosePine (muted
rose and iris on warm paper), solarized (cream and teal-black) and tokyoNight (neon blue on navy). Every preset has a
light and a dark mode.

In StateUI: `ui_theme_create` with `preset` copies one into the workspace; linking with `ui_version` take follows the
theme org's releases instead.

## Audience

### Operators at a desk all day
Operators use one app for hours: bookkeepers, dispatchers, schedulers, front-desk staff, warehouse planners. They need
density, speed and low fatigue more than charm. Use compact or comfortable spacing with tables that show 15 to 30 rows
without scrolling, row heights around 32 to 40 px, body text at 14 to 16 px, and tabular (fixed-width) figures for
numbers. Keep colour low: neutral surfaces, one accent, status colours that do not shout across fifty rows. Offer dark
mode for night shifts and dim rooms. Keyboard support (shortcuts, tab order, visible focus) matters more than for any
other audience. Avoid large hero images, animated transitions on every action and roomy card grids that waste the
screen. Motion should be short or off.

In StateUI: spacing `compact`, motion `snappy` or `still`, elevation `flat`; tables with sticky headers; the text roles
`text.body` and `text.label` at their defaults (1rem and 0.875rem).

### Customers on a phone
Customers use an app now and then, on a phone, often one-handed and distracted: booking an appointment, paying an
invoice, checking an order. They need clarity, large targets and few choices per screen. Use roomy spacing, body text at
16 px or more (iOS and Android defaults are about 16 to 17 px), touch targets of at least 44 by 44 points (Apple) or 48
by 48 dp (Material); WCAG 2.2 success criterion 2.5.8 sets 24 by 24 CSS px as the AA minimum. Put the main action in
reach of the thumb at the bottom of the screen. Use the brand more freely here: a coloured header, photos and friendly
shapes help trust. Respect the system's dark mode and text size settings. Keep forms short and use the right keyboard
for each field.

In StateUI: spacing `comfortable` or `spacious`, shape `round` or `pill`, the cupertino or material preset for a
native feel; check every screen with `ui_screenshot` at width 375, and give tables and forms `stackBelow`.

### Field workers outdoors with gloves and glare
Field workers use a phone or rugged tablet outdoors: technicians, crews, drivers, inspectors, farm hands. They face
direct sunlight, rain, gloves, dirty screens, poor signal and divided attention. Use high contrast (aim for 7:1 for text,
not just 4.5:1), a light theme for daylight (dark themes wash out in sun), bold weights and text of 17 px or more.
Make targets large, 48 to 64 px, with generous gaps so a gloved finger does not hit two at once. Put one task on each
screen, with big primary buttons at the bottom. Prefer choices (large toggles, segmented controls, steppers) over
typing; offer photo, barcode and voice capture. Never depend on hover, small icons without labels, or thin borders.
Design for offline and show sync state clearly.

In StateUI: the `contrast` mode overlay, spacing `spacious`, typography with a heavier body; size controls with
`size.control.lg`; avoid tones whose soft form is pale in sunlight.

## Sector styles

### Finance and accounting style
Finance and accounting apps (bookkeeping, invoicing, payroll, expense, banking back offices) should feel precise,
stable and trustworthy. Palette: blue or blue-grey accents over cool neutrals; blue signals trust and has become the
sector's default. Use green and red only for gains, losses and status, always with signs (+, −) and arrows, since
colour-vision deficiency is common among the mostly male users of some finance teams. Typography: a neutral geometric
or humanist sans with tabular figures and right-aligned numbers; a mono face for account numbers and codes. Density:
compact, with tables as the main view. Shape: sharp or soft corners (2 to 6 px). Imagery: almost none; simple outline
icons, charts as the visual. Avoid: playful illustrations, gradients, pill shapes, decorative colour, and anything that
looks like a consumer trading app.

In StateUI: start from slate, blue or fluent; spacing `compact`; shape `sharp`; elevation `flat`; typography
`geometric` or `technical` for code-heavy ledgers.

### Health care and clinic style
Health care and clinic apps (patient scheduling, intake, records, billing) should feel calm, clean and careful. Patients
are often anxious; staff are busy and must not make errors. Palette: soft blues and blue-greens over light, slightly
cool neutrals; white space suggests hygiene. Keep danger red for real clinical alerts, so alarm fatigue does not set in.
Typography: a humanist sans, highly legible, with body text at least 16 px for patient-facing screens, since many
patients are older. Density: comfortable for staff, roomy for patients. Shape: soft corners (6 to 8 px). Imagery: real
but calm photos of people and care, or simple line illustrations; avoid medical gore and stock photos of stethoscopes.
Avoid: saturated reds and oranges as accents, dense jargon, small text, and a cold all-grey look that feels
institutional.

In StateUI: start from nord or blue; typography `humanist`; spacing `comfortable`; shape `soft`; motion `calm`.

### Dental practice style
Dental practice apps (booking, reminders, treatment plans, patient portals) share health care's need for calm but can
be friendlier, since dental offices market to families. Palette: light blue, aqua or mint over white, sometimes a warm
secondary such as coral for calls to action. Typography: a rounded or humanist sans that feels approachable. Density:
comfortable for the front desk, roomy for patients booking on a phone. Shape: soft to round corners (8 to 12 px).
Imagery: smiling people, bright clean interiors, simple tooth or calendar icons in a consistent outline style. Avoid:
clinical close-ups of teeth and instruments, deep reds, dark themes for patient screens, and cartoonish tooth mascots in
staff tools.

In StateUI: start from nord or cupertino; shape `soft` or `round`; spacing `comfortable`; set a mint or aqua
`color.accent.base` and check that white `color.accent.on` passes, or use dark text on it.

### Legal practice style
Legal apps (matter management, time and billing, document assembly, client portals) should feel serious, discreet and
established. Palette: navy, charcoal and deep green, over warm grey or ivory neutrals; a muted burgundy or gold may serve
as a secondary in small amounts. Typography: a serif for headings (it reads as tradition and authority) over a clean sans
body; documents themselves often in a serif. Density: comfortable; lawyers read long text, so line length of 60 to 80
characters matters more than row count. Shape: sharp corners (0 to 4 px). Imagery: very little; no gavels, scales or
columns, which read as cliché. Icons: thin, simple outlines. Avoid: bright colours, playful shapes, heavy animation and
anything that looks casual about confidential data.

In StateUI: start from stone or slate; typography `editorial`; shape `sharp`; elevation `flat`; spacing `comfortable`.

### Construction and trades style
Construction and trades apps (estimating, job tracking, crew scheduling, daily logs, invoicing for plumbers, electricians
and builders) should feel sturdy and practical. Palette: safety orange, amber or yellow with charcoal and concrete greys;
these hues come from site equipment and signage. Take care that the orange accent is not confused with the warning
colour: use a deeper orange for the accent and amber for warning, with icons. Typography: a strong, slightly condensed or
geometric sans with bold weights for headings. Density: comfortable in the office, spacious on site (see field
workers). Shape: sharp to soft corners. Imagery: real job-site photos, plans, before and after shots; icons with heavier
strokes. Avoid: pastels, thin type, delicate shapes, and small targets.

In StateUI: start from orange or gruvbox; shape `sharp`; spacing `comfortable` for office screens and `spacious` for
crew screens; the `contrast` mode for outdoor use.

### Manufacturing style
Manufacturing apps (production orders, shop-floor terminals, quality, maintenance, inventory) should feel industrial
and exact. Palette: steel blue-grey and slate neutrals, with signal colours following industrial conventions: green for
running, amber for idle or attention, red for stopped or fault, blue for information. These match the ISA-101 approach
for control screens, which favours grey backgrounds and colour only for abnormal states (unverified for the current
edition). Typography: a technical or geometric sans with tabular figures; mono for part and lot numbers. Density:
compact for planners; large and high contrast for shop-floor terminals read from a distance. Shape: sharp. Imagery:
machine and part photos, schematic line icons. Avoid: decorative colour that dilutes alarm colours, low-contrast greys on
terminals, and animation.

In StateUI: start from slate or fluent; typography `technical`; spacing `compact`; shape `sharp`; motion `still`.

### Agriculture style
Agriculture apps (field records, herd management, crop planning, equipment, farm accounting) should feel earthy,
grounded and practical. Palette: greens, browns, ochre and sand, drawn from fields and soil. Keep success a clearly
different green from the brand accent, or use a brown or ochre accent so green stays free for status. Typography: a
humanist sans, plain and readable. Density: comfortable; many users work on a phone or tablet in the cab or the field,
so treat those screens as field-worker screens. Shape: soft corners. Imagery: real farm photos, maps and satellite views;
icons for crops, animals and machinery in a consistent outline style. Avoid: high-tech neon styling, tiny text, dark
themes for outdoor use, and stock photos that look staged.

In StateUI: start from everforest or green; typography `humanist`; shape `soft`; spacing `comfortable`; a light mode
for outdoor screens.

### Restaurant and food style
Restaurant and food apps (online ordering, reservations, menus, kitchen display, point of sale) should feel warm and
appetising for guests and fast and clear for staff. Palette: warm reds, oranges, mustard and cream for guest screens;
these hues are linked to appetite. For kitchen displays and point of sale use a dark or neutral base with large status
colours for order age (new, cooking, late). Red accents clash with danger, so mark errors with icons and text.
Typography: a friendly sans or a characterful display face for headings on guest screens; a plain bold sans for staff.
Density: comfortable for guests, large targets for staff touch screens. Shape: round corners. Imagery: large, high-quality
food photos are the strongest sales tool. Avoid: blue as the main accent (it is commonly said to suppress appetite,
unverified), dull greys, small photos.

In StateUI: start from orange or gruvbox for guest apps and nightOwl or tokyoNight for a dark kitchen display; shape
`round`; spacing `comfortable`.

### Retail style
Retail apps (storefronts, catalog management, inventory, point of sale, loyalty) should put the product first. Palette:
neutral surfaces (white or light grey) with one brand accent for add-to-cart and checkout, so product photos carry the
colour. Typography: a clean geometric sans; prices large and clear. Density: comfortable on the storefront with product
grids of two columns on a phone and four to six on a desktop; compact for back-office inventory. Shape: soft corners;
pill buttons suit fashion and lifestyle brands. Imagery: consistent product photos on plain backgrounds at a fixed
aspect ratio. Avoid: busy patterned backgrounds, many competing accents, fake urgency in red, and status colours used
for promotions.

In StateUI: start from zinc (neutral) or rose, violet or orange for a coloured brand; typography `geometric`; shape
`soft` or `pill`.

### Beauty and salon style
Beauty and salon apps (booking, client records, stylist schedules, retail of products) should feel elegant, warm and
personal. Palette: blush, mauve, dusty rose, cream and muted gold, or a monochrome black-and-white for high-end salons;
warm neutrals rather than cool greys. Typography: a refined serif or high-contrast display face for headings with a
light sans body; keep body text weight regular, since light weights fail contrast. Density: roomy for clients, comfortable
for staff calendars. Shape: round corners and pill buttons. Imagery: styled photos of work (hair, nails, skin), soft
lighting, before and after galleries. Avoid: harsh primaries, dense tables on client screens, clinical blue, and
low-contrast pale pink text on white.

In StateUI: start from rosePine or rose; typography `editorial`; shape `round` or `pill`; spacing `spacious` for client
screens.

### Fitness style
Fitness apps (class booking, memberships, training plans, progress tracking) should feel energetic and bold. Palette: a
dark base with one vivid accent (electric orange, lime, hot pink or cyan) is common, or a bright light theme with strong
colour blocks. Typography: a bold, often condensed or geometric sans; large numbers for stats, timers and progress.
Density: comfortable; members use phones in the gym, often mid-workout, so big targets and big numbers. Shape: pill
buttons and rounded cards. Imagery: action photos of real people training, not only idealised bodies; progress rings
and charts. Motion: lively but short. Avoid: pastel calm, small text, long forms before booking, and imagery that excludes
most body types.

In StateUI: start from ayu, orange or tokyoNight (dark); typography `geometric`; shape `pill`; motion `snappy`.

### Education style
Education apps (course portals, gradebooks, enrolment, tutoring, school administration) should feel encouraging and
orderly. Palette: a trustworthy blue accent with a warm secondary (yellow, orange or green) for encouragement and
progress; colour-code subjects with the categorical set. Typography: a humanist sans with excellent legibility; larger
sizes for younger learners. Density: comfortable; teachers and administrators need compact gradebook tables. Shape: round
corners for learners, soft for staff. Imagery: friendly illustrations and real classroom photos; clear subject icons.
Avoid: dense dashboards on learner screens, childish styling for adult learners, and red for grades or wrong answers
without a constructive message beside it.

In StateUI: start from blue, catppuccin or one; typography `humanist`; shape `round`; categorical data colours for
subjects through `categoryField`.

### Child care style
Child care apps (daycare check-in, daily reports to parents, billing, staff ratios) serve two audiences: busy staff on
tablets and parents on phones who want reassurance. The feel should be warm, safe and cheerful without being loud.
Palette: soft pastels and warm neutrals (peach, butter yellow, sage, sky blue) with one deeper accent for actions; avoid
a rainbow of saturated primaries. Typography: a rounded or humanist sans, roomy line height. Density: roomy for parents,
comfortable with large targets for staff working one-handed. Shape: round corners. Imagery: candid, consented photos of
activities in the daily report; soft illustrations. Avoid: clinical or corporate coldness, cluttered screens, and alarming
red for routine notes such as a missed nap.

In StateUI: start from catppuccin or everforest; typography `humanist`; shape `round`; spacing `spacious` for parent
screens.

### Nonprofit and church style
Nonprofit and church apps (donations, volunteers, events, membership, giving statements) should feel warm, humane and
trustworthy with money. Palette: warm neutrals with one warm or deep accent (terracotta, deep teal, plum or navy);
nonprofits often have an established brand colour to follow. Typography: a humanist sans, or serif headings for a
traditional congregation. Density: comfortable; many volunteers and members are older or occasional users, so text at
16 px or larger and simple navigation. Shape: soft corners. Imagery: real photos of the community and the work, with
consent; avoid pity imagery. Avoid: slick corporate SaaS styling, aggressive donation prompts in red, and dense admin
screens for volunteers.

In StateUI: start from stone, kanagawa or rosePine; typography `humanist` or `editorial`; shape `soft`; spacing
`comfortable`.

### Real estate style
Real estate apps (listings, showings, client portals, property management, leasing) should feel aspirational and
trustworthy. Palette: deep blue, charcoal or forest green accents over warm whites and stone greys, letting property
photos carry colour. Typography: an elegant serif or refined sans for headings, plain sans body; prices and key facts
(beds, baths, area) large and scannable. Density: roomy for buyers browsing listings; compact for property managers'
rent rolls and maintenance queues. Shape: soft corners. Imagery: large, high-quality property photos and maps are central;
simple icons for property facts. Avoid: cluttered listing cards, small photos, loud accent colours that compete with
photos.

In StateUI: start from stone, slate or zinc; typography `editorial` for client screens; shape `soft`; elevation
`soft` for listing cards.

### Hospitality and travel style
Hospitality and travel apps (hotel booking, guest services, tours, rentals, front desk) should feel welcoming and
relaxed for guests and efficient for staff. Palette: sea and sky blues, sand and warm neutrals, with a sunset accent
(coral or amber); luxury properties lean to black, cream and gold. Typography: a serif or characterful sans for headings,
a clean sans body. Density: roomy for guests, compact for front-desk room grids and housekeeping boards. Shape: round
corners. Imagery: large destination and room photos; maps; icons for amenities. Night staff benefit from a dark mode.
Avoid: dense forms at booking, hidden fees in muted text, and inconsistent photo quality.

In StateUI: start from cupertino, blue or solarized; shape `round`; spacing `spacious` for guest screens and `compact` for
staff boards.

### Logistics style
Logistics apps (dispatch, fleet tracking, warehouse, shipping, route planning) should feel efficient and alert.
Palette: blue-grey neutrals with a clear blue accent; status colours carry most of the meaning (on time, delayed,
exception), always with labels. Dispatch rooms and night shifts often prefer dark themes to reduce glare on large
screens. Typography: a technical or neutral sans with tabular figures; mono for tracking numbers. Density: compact; maps
beside lists, many rows visible. Shape: sharp corners. Imagery: maps and route lines rather than photos; simple vehicle
and package icons. Avoid: decorative colour on maps (it competes with status and routes), animations that distract, and
large cards that hide rows.

In StateUI: start from fluent or slate, with nightOwl or tokyoNight for a dark dispatch theme; typography `technical`;
spacing `compact`; shape `sharp`.

### Field service style
Field service apps (work orders, inspections, HVAC, pest control, cleaning, utilities) are used by technicians on phones
in the field and by dispatchers at a desk. Technician screens follow the field-worker rules: light theme, high contrast,
spacious layout, big buttons, one task per screen, photos and signatures, offline support. Palette: a strong single
accent (orange, blue or the client's brand) on white, with clear status colours for job stages. Typography: a sturdy sans
with bold weights, body at 17 px or more on phones. Shape: soft corners, large targets. Imagery: photos taken on the job,
checklists, maps. Avoid: dense tables on technician screens, small icon-only buttons, dark themes outdoors, and long typed
forms.

In StateUI: start from orange, material or cupertino; spacing `spacious`; the `contrast` mode overlay for outdoor use;
`size.control.lg` for buttons and fields.

### Creative studio style
Creative studio apps (agencies, photography, design, architecture, production: projects, proofs, client review,
time) should feel expressive and confident while letting the work lead. Palette: monochrome black, white and grey with
one bold accent, or a dark theme that makes images and colour work stand out; avoid tinted neutrals that shift how work
colours look. Typography: a distinctive display or editorial face for headings, a clean sans body. Density: comfortable;
galleries with large thumbnails. Shape: sharp corners suit architecture and design studios; soft for photography.
Imagery: the studio's own work, large. Avoid: generic stock imagery, heavy chrome around previews, and coloured
backgrounds behind colour-critical work.

In StateUI: start from zinc, dracula or rosePine; typography `editorial`; shape `sharp`; elevation `flat`.

### Tech and SaaS style
Tech and SaaS apps (internal tools, developer platforms, admin consoles, analytics) should feel modern, crisp and fast.
Palette: neutral greys with a violet, indigo or blue accent, or a near-black accent in the shadcn style; dark mode is
expected. Typography: a geometric or neo-grotesque sans, with mono for code, keys and IDs. Density: compact to
comfortable; sidebars, tables, command palettes and keyboard shortcuts. Shape: soft corners (4 to 8 px). Imagery:
product screenshots, abstract illustrations, simple line icons. Avoid: gradient overload, glassy effects that cut
contrast, and copying a famous product so closely that the app has no identity.

In StateUI: start from zinc, violet, one or tokyoNight; typography `geometric` or `technical`; spacing `compact`; shape
`soft`.

### Government and public sector style
Government and public sector apps (permits, licences, benefits, case management, public records) should feel plain,
accessible and trustworthy. The GOV.UK Design System and the U.S. Web Design System set the pattern: black or dark blue
text on white, one strong accent for links and buttons, very high contrast, large readable type, and no decoration.
Accessibility is usually a legal requirement (WCAG 2.1 or 2.2 AA, Section 508 in the U.S., EN 301 549 in the EU).
Typography: a highly legible sans at 16 to 19 px body. Density: comfortable for the public, one question per page for
forms; compact for internal case workers. Shape: sharp corners. Imagery: little; clear official crests and simple icons.
Avoid: marketing tone, low contrast, colour-only status, and anything that looks like a commercial product.

In StateUI: start from fluent, slate or blue; typography `humanist`; shape `sharp`; elevation `flat`; offer the
`contrast` mode overlay.

## Typography, density and shape across sectors

### Typography direction by sector
Typography direction follows the mood. Geometric sans faces (even circles and straight lines) read as modern and suit
tech, retail and fitness. Humanist sans faces (more open, with calligraphic traces) read as warm and legible and suit
health care, education, child care, agriculture, nonprofits and government. Serif headings read as established and
suit legal, real estate, beauty, hospitality and editorial creative studios; keep the body in a sans for screens.
Monospace details read as technical and suit developer tools, manufacturing codes, logistics tracking numbers and
finance account numbers. In all sectors, use at most two families, tabular figures for numbers in tables, and body text
of 16 px or more for consumer and field screens.

In StateUI: typography facets `geometric`, `humanist`, `editorial` (serif headings over a sans body) and `technical`
(monospace headings and labels over a system sans body); they name system font stacks and ship no fonts.

### Density by sector and audience
Density is the amount shown per screen, set by spacing, row height and text size. Compact density suits operators who
scan many records: finance, manufacturing, logistics, tech admin, back-office inventory, and staff calendars. Comfortable
density suits most mixed apps: health care staff, education, legal, agriculture, nonprofits. Spacious density suits
consumers and field workers: patient portals, booking apps, beauty and hospitality guests, parents, technicians. One app
often needs two densities: a compact staff side and a roomy customer side. Make density a theme choice rather than a per
screen hack, so the staff and customer apps share components.

In StateUI: spacing facets `compact`, `comfortable`, `spacious`; `density.factor` scales `space.inset`, `space.gap` and
`space.stack`. A staff theme and a customer theme can share a palette facet and differ in spacing.

### Shape and corner radius by sector
Corner radius carries tone. Square or nearly square corners (0 to 4 px) read as precise, serious and technical: legal,
finance, manufacturing, logistics, government, architecture studios. Soft corners (4 to 8 px) are the neutral default
for most business apps: health care, real estate, SaaS, field service. Round corners (12 px and up on cards and dialogs)
read as friendly and casual: dental, education, child care, restaurants, hospitality. Pill buttons and fields read as
playful or consumer: fitness, beauty, some retail. Keep radius consistent: nested elements should have a smaller radius
than their container so corners look concentric.

In StateUI: shape facets `sharp`, `soft`, `round`, `pill`; tokens `radius.sm`, `radius.md`, `radius.lg`, `radius.full`
and component radii such as `button.radius`.

### Imagery and icon style by sector
Imagery and icons should share one style across an app. Photography suits sectors where the real thing sells: food,
property, travel, beauty, fitness, retail products, job sites. Illustration suits abstract or sensitive subjects:
software, finance, health explanations, education, onboarding, empty states. Data and maps are the main visual for
logistics, manufacturing, agriculture and finance. Icons: pick one family and one stroke weight; thin outlines (1.5 px)
for refined sectors (legal, beauty, real estate), regular (2 px) for most, heavier or filled icons for field and
outdoor use where thin lines vanish in glare. Always pair icons with labels in navigation for occasional users.

In StateUI: icon names come from `ui_icons_list`; `icon.stroke` (default 2) sets the stroke weight and belongs to the
shape facet.

## Sources
- W3C, Web Content Accessibility Guidelines (WCAG) 2.2, including 1.4.3 Contrast, 1.4.6 Contrast (Enhanced) and 2.5.8
  Target Size (Minimum). https://www.w3.org/TR/WCAG22/
- Google, Material Design 3: color, typography, shape, layout and touch targets. https://m3.material.io/
- Apple, Human Interface Guidelines: layout, typography, color, accessibility. https://developer.apple.com/design/human-interface-guidelines/
- Microsoft, Fluent 2 Design System. https://fluent2.microsoft.design/
- IBM, Carbon Design System: color, typography, data visualization. https://carbondesignsystem.com/
- Atlassian Design System. https://atlassian.design/
- Salesforce, Lightning Design System: density settings. https://www.lightningdesignsystem.com/
- Shopify, Polaris design system. https://polaris.shopify.com/
- GOV.UK Design System. https://design-system.service.gov.uk/
- U.S. Web Design System (USWDS). https://designsystem.digital.gov/
- ISA-101, Human Machine Interfaces for Process Automation Systems (referenced for industrial screen colour practice).
  https://www.isa.org/standards-and-publications/isa-standards/isa-101-standards
- Section 508 (U.S.) and EN 301 549 (EU) accessibility requirements. https://www.section508.gov/ ,
  https://www.etsi.org/standards
- Adam Wathan and Steve Schoger, Refactoring UI. https://www.refactoringui.com/
- shadcn/ui themes. https://ui.shadcn.com/themes
