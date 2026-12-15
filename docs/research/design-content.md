# Writing in the interface of business apps

Status: research (2026-12-14).

This note covers the words in a business app: voice and tone, capitalisation, button labels, headings and labels,
empty states, error messages, confirmation dialogs, success messages, help text and tooltips, numbers, dates, times,
currencies and units, names and addresses across countries, plain language, inclusive language, abbreviations and text
that translates well. It complements [design-screens.md](design-screens.md) and [design-forms.md](design-forms.md),
and [localization.md](localization.md) for locale data. It draws on the GOV.UK style guide and Design System, the
Mailchimp content style guide, Nielsen Norman Group, Material 3, Apple's Human Interface Guidelines, Microsoft's style
guide and Fluent 2, Atlassian, Shopify Polaris, the W3C internationalization guidance, the Unicode CLDR and WCAG 2.2.
Everything is in our own words; claims not confirmed against a current source are marked *(unverified)*.

## Summary

| Rule | Example |
|---|---|
| Sentence case everywhere | "Create invoice", not "Create Invoice" |
| Buttons are verbs that say the outcome | "Send invoice", not "OK" or "Submit" |
| Labels are short nouns in the user's words | "Due date", not "dt_due" |
| Empty states say why and what to do | "No invoices yet. Create one to bill a customer." |
| Errors: what happened, why, what to do; no blame | "Payment failed: the card has expired. Use another card." |
| Confirmations name the thing and the consequence | "Delete 3 invoices? This cannot be undone." |
| Success names the thing and the outcome | "Invoice INV-1042 sent to Acme Ltd" |
| Numbers, dates and money follow the locale | 1.234,50 € in German, €1,234.50 in Irish English |
| Plain words, short sentences | "Use", not "utilise" |
| Whole sentences with placeholders, never joined fragments | "{count} invoices are overdue" with plural forms |

## Voice and tone

### Voice of a business app
The voice of a business app is how it sounds everywhere: clear, calm, direct and respectful of the person's time.
People use business apps to get work done, often under pressure, so the words should be short, concrete and free of
jokes, exclamation marks and marketing. Address the person as "you" and refer to the app sparingly; avoid "we" except
where the business behind the app is acting ("We sent a receipt to your email"). Mailchimp's and Polaris's guides both
describe a plain, helpful voice that stays the same while tone adapts.
In StateUI: every text a person reads is a translatable content property (names starting with `_`), so the voice must
hold in each language of the app.

### Tone by situation
Tone adapts the voice to the moment. Routine actions get neutral, brief words. Success can be warm but not effusive
("Invoice sent", not "Awesome, you did it!"). Errors and warnings are serious and helpful, never cute: a person who
just lost work does not want a joke. Destructive confirmations are precise and sober. First-run and empty states can be
encouraging, still in plain words. Match the stakes: the more money, data or other people involved, the plainer the
words.
In StateUI: keep toast titles and texts short; reserve the danger tone for real failures.

## Capitalisation and punctuation

### Sentence case in the interface
Use sentence case for every piece of interface text: headings, buttons, labels, menu items, tabs, column headers and
dialog titles. Only the first word and proper nouns take a capital ("Payment terms", "Export to Excel"). Sentence case
is easier to read, simpler to apply consistently, and translates better, since many languages do not use title case.
Material, Polaris, Atlassian, Microsoft and GOV.UK all use sentence case. Never use all caps for emphasis or labels; it
is harder to read and screen readers may spell it out.
In StateUI: write `_label`, `_title` and `_text` values in sentence case; do not rely on CSS to change case.

### Punctuation in interface text
Leave the full stop off single-sentence labels, headings, buttons, menu items and short toasts; use full stops in body
text, help text of more than one sentence, and error messages that are full sentences. Do not use colons after field
labels. Avoid exclamation marks. Use the ellipsis only on a command that opens a further step where the platform
convention calls for it *(Windows and macOS menus use it; many web systems do not)*. Use numerals, not words, for
numbers in the interface ("3 items").
In StateUI: keep one rule for full stops across the app's texts so translations follow it too.

## Button labels and actions

### Button labels as verbs
A button label is a verb, or a verb and a noun, that says what will happen when it is pressed: "Save", "Send invoice",
"Approve request", "Add line". The label should still make sense read alone, by a screen reader listing buttons.
Avoid "OK", "Yes", "Submit", "Continue" where a specific verb fits, and avoid "Click here". Keep the verb consistent
through a flow: the page is "Create customer", the button is "Create customer", the success message is "Customer
created". Keep labels to one to three words where possible.
In StateUI: a `button`'s text names the outcome; a toast message repeats the verb in the past tense.

### Labels of links and menu items
Link text and menu items say where they go or what they do, in a few words that make sense out of context: "View
invoice", "Payment settings", "Download CSV". Avoid "Learn more" or "Read more" alone; add the subject ("Learn more
about tax rates"). Menu items use the same verb style as buttons. A "More" menu label should say "More actions" to
screen readers. Group menu items by kind and put destructive items last.
In StateUI: `menuItem` takes an icon, a label and a description; `link` raises press with its label as the name.

## Headings and labels

### Writing headings
A heading says what the screen or section is about, in a few words, in sentence case: "Invoices", "Payment details",
"Overdue this week". Screen headings name the thing or the task; section headings group what follows. Use the words
the person uses and keep the same name for a screen in the navigation, the heading and any link to it. Avoid clever or
vague headings ("Let's get started!", "Stuff"). Headings carry structure for screen readers, so keep levels in order.
In StateUI: use `heading` nodes for section titles so the outline is real; patterns take a `title` param.

### Field labels and column headers
Field labels and table column headers are short nouns in the person's words: "Customer", "Amount", "Due date". Use the
same label for the same field everywhere: in the form, the detail, the table column and filters. Put the unit in the
header when every cell shares it ("Weight (kg)"). Avoid internal names, codes and database terms. Abbreviate in a
column header only when the full word is in a tooltip or legend and the abbreviation is common.
In StateUI: name model fields in the user's words, since the same words appear in tables and forms.

## Empty-state copy

### Writing a first-use empty state
First-use empty-state copy explains what the space is for and how to fill it, in a heading and one or two short
sentences: "No customers yet" then "Add customers to send them quotes and invoices." followed by a button "Add
customer". Say why the thing is useful, not only that it is missing. Avoid blame ("You haven't...") and avoid jokes.
If there is a common alternative (import from a file, connect another app), name it as a second action.
In StateUI: `universal.composed.emptyState` takes a title, a text and actions.

### Writing other empty states
Other empty states need other words. No results: "No orders match these filters" with "Clear filters". Cleared: "No
requests waiting" (calm, no confetti). No access: "You don't have access to payroll" with who to ask. Error: "Couldn't
load orders" with "Try again". Each says the reason and the next step. Keep them short; the person wants to get back to
work.
In StateUI: choose the text from the reason in logic, so one empty-state node can show each case.

## Error messages

### Structure of an error message
An error message says what happened, why if that helps, and what the person can do next, in plain words. "Couldn't
save the invoice: the connection was lost. Your changes are kept; try again when you're back online." Put the most
important information first. Be specific: name the field, the record or the file. Offer the action as a button where
possible ("Try again", "Choose another file"). A code may follow for support ("Error ref: 4F2A"), never alone.
In StateUI: messages take paths and names, never sensitive values; fill them with placeholders (`texts` guide topic).

### Tone of an error message
Error messages do not blame the person, apologise excessively or alarm. Write "Enter a date after 1 January 2026", not
"You entered an invalid date" or "Oops! Something went wrong". Do not use "invalid", "illegal", "fatal" or "failed to
validate" where a plain description fits. Say "sorry" only when the app caused a real problem the person must deal with.
Do not use humour in errors. Do not use all caps or red text alone to convey seriousness.
In StateUI: replace the generic field `_errors` texts with specific ones per field and rule.

### Field error messages by kind
Field error messages follow a pattern per kind of error. Missing: "Enter the customer's email address" or "Select a
payment method". Wrong format: "Enter an email address in the correct format, like name@example.com". Out of range:
"Enter a quantity between 1 and 500". Too long: "Description must be 500 characters or fewer". Inconsistent: "End date
must be after start date". Already used: "An invoice with number INV-1042 already exists". GOV.UK publishes templates
of this kind for each component; they are a sound model for business apps.
In StateUI: `_errors` maps each rule (required, min, max, pattern, minLength, maxLength) to its text.

## Confirmation dialogs

### Writing a confirmation dialog
A confirmation dialog names the action and the thing in its title, states the consequence in the body, and repeats the
verb on the confirming button. Title: "Delete invoice INV-1042?" Body: "It will be removed for everyone. This cannot be
undone." Buttons: "Delete invoice" and "Cancel". Never "Are you sure?" alone; never "Yes" and "No"; never "OK" and
"Cancel" where OK means delete. If the action affects more than shown (related payments, other users), say so. Keep
the body to two sentences.
In StateUI: `universal.composed.confirmDialog` asks to confirm or cancel; write its texts with the record's name filled in.

### Confirming bulk and irreversible actions
Confirmations for bulk actions give the count and, where few, the names ("Archive 3 projects: Atlas, Birch and Cedar?").
For irreversible actions with large effects, ask the person to type the name of the thing, and say exactly what will be
lost. For reversible actions, prefer acting at once with an "Undo" in the success message to a dialog. For actions that
send something to other people (an invoice, an email), confirm who will receive it.
In StateUI: plural forms keep counts correct ("{count} project" and "{count} projects").

## Success messages

### Writing success messages
A success message names the thing and what happened, in the past tense, briefly: "Invoice INV-1042 sent to Acme Ltd",
"3 orders archived", "Settings saved". Mention effects the person cannot see ("A receipt was emailed to the customer").
Offer the next action or undo when useful ("View invoice", "Undo"). Avoid "Success!" alone and avoid over-celebration
for routine work. Do not confirm what the screen already makes obvious.
In StateUI: a `toastRegion` message has a tone, a title, a text and an optional action node.

## Help text and tooltips

### Help text under fields
Help text under a field explains what to enter or why, in one short sentence, and stays visible: "Shown on the invoice
the customer receives", "Use the number from your supplier's quote". Put format hints here, not in placeholders. Write
help text only when people need it; a form with help under every field hides the help that matters. Do not repeat the
label in the help text.
In StateUI: fields take `_help`, shown under the control in the caption size.

### Tooltips and info tips
A tooltip gives a short name or explanation for an icon-only button or an abbreviation, shown on hover and keyboard
focus. Do not put essential information in a tooltip: touch screens have no hover and people do not know to look. For
an explanation beside a label, use an info button that opens on press or focus. Keep tooltip text to a few words and
never put actions or links in it. Icon-only buttons need an accessible name whether or not they have a tooltip.
In StateUI: `tooltip` shows on hover and focus; `infoTip` shows a note on press or focus, never on hover.

### Consistent help and longer guidance
Longer guidance belongs in a help panel or page, linked from the place it applies, not in long tooltips. Put help in
the same place on every screen so people know where to look (WCAG 2.2, 3.2.6 consistent help). Write help as tasks
("How to issue a credit note"), not as a feature list.
In StateUI: `markdown` renders help text safely with the theme typography.

## Numbers, dates, times, currencies and units

### Numbers by locale
Numbers in the interface follow the person's locale: the decimal separator (point or comma), the grouping separator
(comma, point, space or apostrophe) and digit grouping (Indian grouping uses lakh and crore). Never build number strings
by hand; format them with the locale. Show the precision that matters (money to two decimals in most currencies, but
none for yen; percentages to one decimal at most in summaries). Align decimals in tables. Use numerals, and avoid
abbreviating large numbers in places where exact values matter.
In StateUI: placeholders take formats number, integer and percent, formatted in the language of `$.locale`;
`numberField` reads and shows numbers in the locale.

### Dates and times by locale
Dates and times follow the locale's order and form: 31/12/2026 in the UK, 12/31/2026 in the US, 2026-12-31 in ISO and
Sweden. Numeric-only dates are ambiguous across countries, so in interfaces used across borders prefer a month name
("31 Dec 2026"). Use the 12- or 24-hour clock by locale. Show the time zone for anything scheduled across zones.
Store dates and times in ISO form and format them only for display.
In StateUI: placeholders take formats date, dateTime and time; `dateTimeField` writes an ISO date-time with a named time zone.

### Relative dates and times
Relative dates ("2 hours ago", "yesterday", "in 3 days") suit recent activity and near deadlines, where the distance
matters more than the date. Switch to absolute dates after about a week, and show the exact date and time on hover,
focus or in the detail. Use absolute dates for anything legal or financial (invoice date, due date) and in exports.
Relative phrases must be produced by locale-aware formatting, since word order and plurals differ.
In StateUI: compute relative phrases in logic with plural forms per language *(no built-in relative date format in
the placeholder formats, which list date, dateTime and time)*.

### Currencies and money
Money always shows its currency, formatted by locale: the symbol or code, its position and spacing differ ("€1,234.50",
"1.234,50 €", "CHF 1'234.50"). Use the ISO code where several currencies share a symbol ($ for US, Canadian and
Australian dollars) or in multi-currency apps. Use the currency's own minor units (two decimals for euro, none for yen,
three for Kuwaiti dinar). Show negative amounts with a minus sign or the accounting convention consistently, not only
by colour. Never convert currencies silently.
In StateUI: `numberField` with `format` currency and an ISO 4217 `currency`; `stat` formats money for the locale.

### Units of measure
Units follow the person's region and trade: metric in most of the world, US customary in the US for many trades, and
industry units where they are standard (barrels, board feet). Show the unit beside every quantity or in the column
header, use standard symbols (kg, km, °C) with a space between number and unit as most style guides advise, and do not
mix systems in one view. When converting, keep the stored value in one unit and convert for display.
In StateUI: keep the unit in the model or a reference set and show it in labels and headers.

## Names and addresses across countries

### Personal names in forms and display
Personal names vary across cultures: some people have one name, some several family names, some put the family name
first, and many names have characters outside ASCII. Ask for a single "Full name" field where you do not need parts,
and add "What should we call you?" if the app greets people. If you need parts (for sorting or legal documents), use
"Given name" and "Family name", not "First" and "Last", and make neither depend on the other's order. Accept any
characters, apostrophes, hyphens and spaces, and allow long names. The W3C's guidance on personal names covers this in
detail.
In StateUI: do not put a restrictive `pattern` on name fields; allow generous `maxLength`.

### Addresses across countries
Address formats differ by country in their parts, order and required fields: some have no postcode, some put the
postcode before the city, some need a province or prefecture, and some addresses are descriptions rather than street
numbers. Ask for the country first and adapt the fields, or use a few free lines plus city, region and postcode labelled
generically ("Postcode" or "ZIP code" by country). Do not validate postcodes for countries you do not support. Display
addresses in the destination country's format. Phone numbers should accept international forms with the country code.
In StateUI: put the country field first and show region fields with `hidden` based on it; [localization.md](localization.md)
lists locale data sources.

## Plain language

### Plain language and reading level
Write interface text in plain language: common words, short sentences, active voice, one idea per sentence. Business
users are experts in their work, not in the app's vocabulary, and many read in a second language. Aim for a reading
level most adults handle easily *(GOV.UK aims for about a 9-year-old's reading age; WCAG 3.1.5 at AAA suggests lower
secondary level)*. Use the trade's terms where they are precise and known (accrual, SKU, invoice), but avoid the app's
internal terms. Put the important word first in labels and messages so people scanning see it.
In StateUI: the words the agent writes into `_label`, `_text` and `_help` are what people read; keep them short.

### Words to avoid in interface text
Avoid words that add length without meaning or that sound like the system talking to itself: "utilise" (use),
"facilitate" (help), "in order to" (to), "please note" (drop it), "functionality" (feature or a specific verb),
"successfully" ("Saved", not "Successfully saved"), "simply" and "just" (they make people who struggle feel worse),
"invalid", "illegal", "abort", "execute" and "kill" in messages to people. Avoid double negatives and noun stacks
("customer invoice payment reminder settings").
In StateUI: review generated texts for these words before writing them into nodes.

## Inclusive language

### Inclusive and respectful language
Inclusive language does not exclude or stereotype. Use "they" for unknown people, gender-neutral role names
("chairperson", "salesperson", "staff"), and examples with a range of names from many cultures. Ask for gender only
when needed and offer more than two options plus "prefer not to say". Avoid idioms and metaphors that rest on
disability ("blind spot", "crippled") or violence where a plain term exists. Use "allowlist" and "blocklist", "primary"
and "replica" rather than older terms. Microsoft's style guide and Atlassian's inclusive writing guidance cover this.
In StateUI: sample and seed data should use diverse names and addresses too.

## Abbreviations and jargon

### Abbreviations and acronyms
Spell out an abbreviation or acronym the first time it appears on a screen unless the audience knows it better than
the full form (VAT, PDF, SKU in retail). Avoid Latin abbreviations ("e.g.", "i.e.", "etc.") in interface text, since
they are misread and screen readers handle them poorly; write "for example". Do not abbreviate to save space in forms
and buttons; find a shorter word. Abbreviations in table headers need the full form in a tooltip or legend. Month and
day abbreviations must come from the locale, not a fixed English list.
In StateUI: `tooltip` can hold the full form of an abbreviated column header.

## Translation-ready text

### Whole sentences with placeholders
Translation-ready text uses whole sentences with named placeholders, never sentences built by joining fragments. Word
order differs between languages, so "Invoice" + number + "was sent to" + customer cannot be translated; "Invoice
{number} was sent to {customer}" can, and the translator may move the placeholders. Name placeholders by meaning, not
position. Do not reuse one string in two places with different grammar (a "New" that is a button in one place and an
adjective in another).
In StateUI: a text holds `{name}` or `{name:format}` placeholders filled from values; each language keeps the same
placeholder names in any order (`texts` guide topic).

### Plurals and gender in translations
Plurals differ by language: English has two forms, French and Spanish use one, many and other in modern rules, and
Arabic has six. Never write "item(s)" or add an "s" in code. Give each count text its plural forms and let the
language's plural rules pick one. Some languages also change words by grammatical gender of the subject; avoid
sentences where a placeholder's gender would change the surrounding words, or provide separate texts.
In StateUI: `_text` may be an object of forms (zero, one, two, few, many, other, other required); the value named
`count` picks the form by `Intl.PluralRules` in the language of `$.locale`; German uses one and other, Spanish and French
one, many and other.

### Room to grow and locale formats
Translated text is often longer than English; German and Finnish can be 30 percent longer or more, and short labels
can double. Design buttons, tabs and columns to grow or wrap rather than truncate, and avoid fixed widths for text.
Do not put text in images. Format numbers, dates, money and lists with the locale, not by concatenation. Support
right-to-left languages by using start and end rather than left and right. Keep a short context note for translators
where a string is ambiguous.
In StateUI: set the app's locale before writing texts not in English (`ui_app_configure`), and add languages with
`ui_locale_write`.

## Common mistakes in interface text

### Mistakes in labels, buttons and messages
Common mistakes in interface text: title case and all caps; "OK", "Submit" and "Yes" as button labels; different names
for the same thing on different screens; internal terms and codes shown to people; "Something went wrong" with no next
step; blaming the person in errors; "Are you sure?" confirmations; exclamation marks and jokes in serious moments;
"Success!" with no subject; and help text that repeats the label.
In StateUI: read every screen's texts aloud in order once the app is built; inconsistency shows quickly.

### Mistakes in formats and translation
Common format and translation mistakes in interface text: dates as numbers in one country's order; money without a
currency; hand-built number strings with the wrong separators; "item(s)" instead of plural forms; sentences joined
from fragments; text in images; fixed-width buttons that cut off translations; names forced into first and last; and
postcode rules for one country applied to all.
In StateUI: use placeholder formats and plural forms rather than building strings in logic.

## Sources

- GOV.UK: [style guide A to Z](https://www.gov.uk/guidance/style-guide/a-to-z-of-gov-uk-style),
  [writing for GOV.UK](https://www.gov.uk/guidance/content-design/writing-for-gov-uk),
  [error message component](https://design-system.service.gov.uk/components/error-message/),
  [names pattern](https://design-system.service.gov.uk/patterns/names/),
  [addresses pattern](https://design-system.service.gov.uk/patterns/addresses/).
- Mailchimp: [content style guide](https://styleguide.mailchimp.com/) (voice and tone, writing for accessibility,
  grammar and mechanics).
- Nielsen Norman Group: [error message guidelines](https://www.nngroup.com/articles/error-message-guidelines/),
  [tone of voice](https://www.nngroup.com/articles/tone-of-voice-dimensions/),
  [OK and Cancel](https://www.nngroup.com/articles/ok-cancel-or-cancel-ok/),
  [plain language](https://www.nngroup.com/articles/plain-language-experts/).
- Material 3: [content design and UX writing](https://m3.material.io/foundations/content-design/overview).
- Apple Human Interface Guidelines: [writing](https://developer.apple.com/design/human-interface-guidelines/writing).
- Microsoft: [writing style guide](https://learn.microsoft.com/en-us/style-guide/welcome/),
  [bias-free communication](https://learn.microsoft.com/en-us/style-guide/bias-free-communication); Fluent 2
  [content design](https://fluent2.microsoft.design/content-design).
- Atlassian Design System: [content guidelines](https://atlassian.design/content),
  [inclusive writing](https://atlassian.design/content/inclusive-writing).
- Shopify Polaris: [content guidelines](https://polaris-react.shopify.com/content/voice-and-tone),
  [actionable language](https://polaris-react.shopify.com/content/actionable-language).
- W3C Internationalization: [personal names around the world](https://www.w3.org/International/questions/qa-personal-names),
  [text size in translation](https://www.w3.org/International/articles/article-text-size).
- Unicode CLDR: [plural rules](https://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html).
- MDN: [Intl.NumberFormat, Intl.DateTimeFormat, Intl.PluralRules, Intl.RelativeTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl).
- W3C: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), notably 3.1.5 reading level, 3.2.6 consistent help, 3.3.1 error
  identification and 3.3.3 error suggestion.
