# Designing forms and input for business apps

Status: research (2026-12-14).

This note covers forms and input in business apps: labels, field order and grouping, layout, required and optional
marking, choosing the right control, defaults, validation timing, error messages and summaries, buttons, long forms,
editing in place, line-item tables, accessibility and phone forms. It complements [design-screens.md](design-screens.md),
which covers the create and edit screen as a whole, and [design-content.md](design-content.md), which covers the words.
It draws on the GOV.UK Design System, Nielsen Norman Group, Baymard Institute's form research, Material 3, Apple's Human
Interface Guidelines, Fluent 2, Atlassian, Shopify Polaris, IBM Carbon, AWS Cloudscape and WCAG 2.2. Everything is in
our own words; claims not confirmed against a current source are marked *(unverified)*.

## Summary

| Rule | Why |
|---|---|
| A visible label above every field | placeholders vanish on typing and fail contrast |
| One column | people read one path down; two columns cause skipped fields |
| Group related fields under a heading | short groups feel shorter and scan faster |
| Mark the minority: optional or required, whichever is fewer | less noise, and nobody guesses |
| Pick the control by number of options and how often each is used | radios for few, select or combobox for many |
| Money and quantities with their unit or currency shown | prevents tenfold and wrong-currency mistakes |
| Validate on blur, then on each change once a field has an error | no scolding while typing, quick relief when fixed |
| Errors beside the field and in a summary on submit | people find and fix every error |
| One primary button, labelled with the outcome | people know what pressing does |
| Keep save enabled and explain errors on press | a disabled button gives no reason |
| Long forms: sections, steps, drafts and autosave | nothing lost, progress visible |
| Right keyboard and autofill on phones | fewer taps and fewer typos |

## Labels

### Labels above fields
Every form field needs a visible label, and the best place for it is above the field. A label above the field keeps
label and input in one glance, works at every width, leaves room for long translated labels, and is the layout eye-tracking
studies found fastest to complete (Nielsen Norman Group, Baymard Institute). Labels beside the field (left-aligned)
can suit dense expert forms on wide screens where people scan labels to find a field, but they break on phones and
with long labels. Floating labels inside the box save space but shrink the label and can confuse; avoid them in
business forms.
In StateUI: `form` takes `titlePosition` (top by default) and `stackBelow`, which puts titles above the fields on narrow
screens even when the form uses left titles.

### Placeholder text is not a label
Placeholder text inside an empty field must never replace the label. It disappears as soon as the person types, so
they forget what the field was for and cannot check their answers; it usually has too little contrast to meet WCAG;
and it looks like a value already filled in, so people skip the field. GOV.UK and Nielsen Norman Group both advise
against placeholders for anything important. If a format example helps ("e.g. 2026-01-31"), put it in help text under
the label, where it stays visible.
In StateUI: put the format or example in `_help`, not `_placeholder`; give every field a `_label`.

### Writing field labels
A field label is a short noun phrase that names the information ("Email address", "Due date", "VAT number"), in
sentence case, without a colon. Use the words the person uses, not database names ("Customer", not "cust_id"). Put
instructions that apply to the field in help text under the label, and keep help text short. When a question needs
explaining, a label can be a question ("When did the incident happen?"), which is GOV.UK's style for public services;
business forms filled daily are better with short noun labels.
In StateUI: `_label` and `_help` are translatable content on every field.

## Field order and grouping

### Order of fields in a form
Order fields the way people think about the task and the way the information arrives: who before what, what before how
much, start before end. Follow the order of any paper document the person copies from (an invoice they received, an ID
card). Put the fields that decide later questions first, so conditional fields appear below the answer that triggers
them, never above it. Keep the same order in create, edit and detail views of the same record so people learn it once.
In StateUI: conditional fields use `hidden` linked to the controlling value, placed after the controlling field.

### Grouping related fields
Group related fields under a short heading ("Customer", "Delivery", "Payment") with more space between groups than
within them. Groups make a long form feel shorter, help people find a field when editing, and give screen-reader users
structure. Put a few closely related short fields on one row only when they are read as one thing (city and postcode,
expiry month and year, quantity and unit); otherwise keep one field per row. Gestalt proximity does the work: space
alone shows grouping without heavy boxes.
In StateUI: put each group in a `panel` with a heading inside the `form`; a short related pair can share a row layout.

### One column for forms
Lay out a form in one column. People read a single column top to bottom without missing fields, while two columns make
the eye zigzag, and people skip or misread fields (Baymard Institute, Nielsen Norman Group). Exceptions are short,
naturally paired fields on one row and wide expert screens where a record detail is edited in place in two columns that
are each read separately. Keep form width to a comfortable reading measure; very wide inputs make short answers look
lost and long text hard to read. Match field width to the expected answer (a postcode field shorter than an address).
In StateUI: `form` takes `width` md for a comfortable reading width; fields take `width` such as `10ch` for short values.

## Required and optional fields

### Marking required and optional fields
Tell people which fields they must fill before they try to submit. The clearest rule is to mark whichever kind is
fewer: in most business forms most fields are required, so mark the few optional ones with "(optional)" after the
label, as GOV.UK does. If most are optional, mark the required ones. An asterisk alone is widely understood but must be
explained at the top of the form and must not be the only cue for screen readers *(Nielsen Norman Group recommends
asterisks with a legend; GOV.UK recommends marking optional; both are defensible)*. Better still, remove optional
fields that are rarely used.
In StateUI: fields take `required`, which marks them and fails the required rule when empty; add "(optional)" to the
`_label` of optional fields when most are required.

## Choosing the right control

### Radio buttons, select, segmented control or combobox
Choose a single-choice control by the number of options and how often people need to see them all. For two to about
five options, use radio buttons: every option is visible and one press picks. For a few short options that switch a
mode or view, a segmented control is compact. For about six to fifteen options, a select (dropdown) saves space. For
long lists (countries, customers, products), use a combobox where people type to filter. Avoid a select for two options
and avoid radios for twenty. Order options logically (by frequency, size or alphabet) and put "Other" last.
In StateUI: `radioField` (also as choice cards), `segmented`, `selectField` and `comboboxField`; hierarchies use
`treeSelectField`.

### Checkbox, switch or multi-select
Use a checkbox for a choice that takes effect when the form is saved ("Send a copy to the customer"), and a switch for
a setting that takes effect at once ("Email notifications on"). Do not use a switch inside a form that has a save button,
because people expect it to act immediately; Apple, Material and Fluent all draw this line. For choosing several of a
few options, use a group of checkboxes; for several of many, use a multi-select with chips. A single checkbox label
should state the positive ("Include tax"), never a double negative.
In StateUI: `checkField` (plain or choice card) for a saved choice, `switchField` for an immediate setting,
`multiSelectField` for many options as chips.

### Date and time fields
Pick the date control by the kind of date. For dates people know (a birth date, an invoice date from paper), typed
fields are faster than a calendar; GOV.UK uses separate day, month and year boxes for memorable dates. For dates people
choose relative to other days (a delivery date, a booking), a calendar picker helps. Show the expected order of day,
month and year by locale, accept common typed forms, and show the chosen date back in words where mistakes matter. For
ranges, use one control for start and end. Always show the time zone for times that cross zones.
In StateUI: `dateField` (date, month or year, with earliest and latest), `dateRangeField`, `dateTimeField` (with a named
time zone) and `timeField`.

### Number, money and quantity fields
Number fields need their unit or currency visible, beside or inside the field, so nobody enters cents for euros or
kilograms for grams. Read and show numbers in the person's locale (decimal comma or point, thousands separators), and
accept both typed forms where possible. Right-align amounts in tables. Do not use a spin-button number input for things
that are not counts, such as phone numbers, postcodes or card numbers; those are text fields with a numeric keyboard.
Use plus and minus steppers only for small counts. Set minimum and maximum where the business has them.
In StateUI: `numberField` with `format` currency and a three-letter `currency`, or percent from a 0 to 1 value; `min`,
`max` and `step`; `stepper` false for amounts.

### Text fields and text areas
Use a single-line text field for short answers and a text area for anything that may run to sentences (notes, a
description). Size the text area to the expected length so people do not write more or less than needed; let it grow.
Set the input type for email, phone, URL and search so phones show the right keyboard and browsers validate. Show a
character count only when there is a real limit, and show it before the limit is hit, not after.
In StateUI: `textField` with `inputType` (text, email, password, url, tel, search) and `maxLength`; `textareaField`
can grow with its text; `richTextField` only where formatting is needed.

### Other input controls
Some business inputs need special controls. File uploads should show accepted types and sizes before the upload,
progress during it, and a way to remove a file. Sliders suit rough values and ranges, not exact amounts; pair them with
a number field when precision matters. One-time codes are entered in separate boxes that accept paste. Ratings, colours
and signatures have their own controls. Barcode scanners type into the focused field, so a scan field needs focus and a
clear result.
In StateUI: `fileField`, `sliderField`, `pinField`, `rating`, `colorField`, `paintField` (a stand-in for a signature)
and `universal.composed.barcodeField`.

## Defaults

### Default values in forms
A good default saves typing and reduces errors; a bad default gets submitted unread. Default to what most people choose
or what the app knows: today's date for an invoice, the business's own currency and tax rate, the current user as
owner, the customer's usual payment terms. Do not preselect an answer that has legal or financial weight (consent,
a plan with a price, "I agree"), and do not preselect a radio when there is no safe majority, so the person must choose.
Remember the person's last choice for repeated entries where that helps (the last warehouse used).
In StateUI: set defaults by linking field values to `$.data` or with logic that runs when a record is created;
`@local` keeps a per-device last choice.

## Validation

### When to validate a field
Validate a field when the person leaves it (on blur), not on each keystroke: an error that appears while someone is
still typing a valid email is wrong and annoying. Once a field shows an error, re-check it on each change so the error
clears as soon as the value is fixed. Check everything again on submit, because people skip fields. Validate in the
browser for quick feedback and again on the server, which is the authority. Do not validate empty required fields on
blur when the person is just tabbing through; flag them on submit *(common practice; GOV.UK validates only on submit)*.
In StateUI: `form` takes `validateOn` (blur by default, change or submit); a field validates on each change once
`touched`.

### Kinds of validation rule
Validation rules in business forms are: required, format (email, postcode, VAT number), range (min and max for numbers
and dates), length, consistency between fields (end after start, ship date after order date), and business rules
checked on the server (credit limit, stock available, duplicate number). Use the lightest rule that protects the data;
over-strict formats reject real names, addresses and phone numbers. Accept spaces and dashes in numbers people copy
(card numbers, IBANs) and strip them yourself.
In StateUI: fields take `required`, `minLength`, `maxLength`, `min`, `max` and `pattern`; cross-field and business rules
go in logic, with a reject rule as the server-side guard.

## Error messages

### Where to show a field error
Show a field's error message next to the field, between the label and the input or directly under the input, in the
danger colour with an icon, and mark the field's border. The message must be text, not colour alone, and must be tied
to the field so screen readers read it with the label. Keep the person's input in the field so they can correct it
rather than retype it. Do not show errors in dialogs or toasts that hide the field.
In StateUI: fields show the text of `_errors` for the failing rule as `message`; the error colour comes from
`field.error.color`.

### What a field error message says
A field error message says what is wrong and how to fix it, in plain words specific to the field: "Enter a due date
after the invoice date", not "Invalid input". Name the field, give the format or range when that is the problem ("Enter
a quantity between 1 and 500"), and never blame ("You entered..."). Write one message per rule, not one generic message
per field. GOV.UK publishes message templates per kind of error that are a good model. See
[design-content.md](design-content.md) for wording.
In StateUI: give each field an `_errors` map with a message per rule (required, min, max, pattern); the defaults are
generic.

### Error summary on submit
When a submit fails, show an error summary at the top of the form that lists every error, each a link that moves
focus to its field, and move focus to the summary so screen-reader users hear it. On a long form this is how people
find errors below the fold. Keep the field messages too; the summary repeats them. Prefix the page title with "Error:"
on full-page forms, as GOV.UK does, so the problem is announced on load. Do not clear the form.
In StateUI: `form` shows `_errorSummary` and has `focusFirstError`; `errorCount` is set while fields have errors.

## Buttons

### One primary button with a verb label
A form has one primary button, styled most strongly, labelled with a verb that says what happens: "Save invoice",
"Send for approval", "Create customer", not "Submit" or "OK". Other actions ("Cancel", "Save draft") are secondary or
quieter. Two equally strong buttons make people stop and read; the primary action should be obvious. Keep labels short
and keep the same verb through the flow: if the page is "Create customer", the button is "Create customer", and the
toast is "Customer created".
In StateUI: `button` has five variants; use the solid one for the primary and outline or ghost for the rest.

### Placement of form buttons
Place form buttons where the person finishes: under the last field, aligned with the fields' left edge in left-to-right
languages, primary first (GOV.UK, Polaris place the primary at the left of the group; dialog conventions on Windows and
macOS differ, so follow one convention throughout the app). On long forms, pin the save bar to the bottom of the screen
so save is always reachable, and make sure it does not cover the focused field. In dialogs, put actions at the bottom.
Put a destructive action (delete) away from save.
In StateUI: put buttons in the form's `actions` node; a pinned bar can be a `toolbar` at the bottom of the screen.

### Disabled or enabled submit buttons
Keep the submit button enabled and show the errors when it is pressed, rather than disabling it until the form is
valid. A disabled button gives no reason, is often skipped by screen readers and keyboard focus, and leaves people
hunting for what is missing. Disable the button only while the form is submitting, to prevent double submission, and
show that it is busy. Where a button must stay disabled (no permission), explain why next to it.
In StateUI: `button` takes `busy` while saving; `form` status is submitting while it waits.

## Long forms

### Sections, steps or one page
A long form can be one page with sections or several steps. One scrolling page with clear section headings suits forms
people fill in one sitting and want to review together, and expert forms people return to. Steps suit forms filled
rarely, forms where answers change later questions, and phones. A task list (sections with a status each, filled in any
order) suits large applications that take several sessions, as GOV.UK's task list pattern shows. Show progress in all
three.
In StateUI: sections are `panel` nodes in one `form`; steps use `universal.screen.stepByStep` or `universal.composed.wizard`
with a `stepper`; collapsed sections can use `accordion` or `disclosure`.

### Drafts, autosave and unsaved changes
Long forms must not lose work. Either autosave as the person goes, showing a quiet "Saved" state with the time, or let
them save a draft and come back. Autosave suits records people edit over time; explicit drafts suit documents with a
clear send moment (an invoice, a request). Warn before leaving a page with unsaved changes, and keep entries when the
session expires or the save fails. Never show "Saved" before the server has stored the change.
In StateUI: `form` status becomes dirty when a field changes; a save-data with "as" answers only once the write is durable
(the `saving` guide topic).

### Conditional fields
Conditional fields appear only when an earlier answer makes them relevant ("Delivery address" when "Deliver to another
address" is checked). Show them directly below the answer that reveals them, so the cause and effect are visible, and
do not hide fields the person has already filled when they change their answer without warning. Do not reveal a large
section from a small checkbox at the bottom of a page; split it into a step instead. A hidden field must not be
validated or submitted.
In StateUI: link `hidden` to the controlling value; check that hidden fields are left out of the saved record in logic.

## Editing in place and edit mode

### Inline editing or an edit mode
Records can be edited in place (each field becomes editable on press and saves alone) or in an edit mode (the whole
record switches to a form with save and cancel). Inline editing suits quick changes to one or two fields, such as a
status, an owner or a name in a table cell. An edit mode suits changes to several fields that belong together, changes
that need validation across fields, and records where a half-finished change must not be seen. Do not mix both on one
screen for the same fields. Inline edits need a visible affordance (an edit icon or hover outline that also shows on
focus), Enter to save, Escape to cancel, and a clear saved or failed state.
In StateUI: `editableText` writes on Enter or blur and cancels on Escape; `table` has inline edit for simple fields;
a full edit uses `universal.collection.form` or `universal.composed.formDialog`.

## Tables of line items

### Line-item tables in forms
A line-item table is the table of lines inside an order, invoice, quote or journal: each line a product, quantity,
price, discount, tax and line total, with subtotal, tax and total under it. Design it for fast keyboard entry: Tab
moves across a line, Enter or a visible "Add line" adds the next line, and a product combobox fills price and tax.
Line totals and the grand total update as the person types, with the totals right-aligned under their column. Each
line has a remove action. Validate each line and show errors on the cell; summarise them on submit.
In StateUI: `universal.composed.lineItemEditor` edits lines in a table with add, remove and totals; compute totals in logic.

### Line items on a phone
On a phone a line-item table becomes a list of line cards: product and line total on top, quantity and price below,
editing in a sheet or an expanded card. Keep the grand total pinned at the bottom with the primary action. Steppers
help for small quantities; a scan button adds lines by barcode in warehouse and retail apps. Do not force horizontal
scrolling of a wide line table on a phone.
In StateUI: stack the lines below `sm` and check at width 375; `universal.composed.barcodeField` adds lines by scan.

## Accessibility of forms

### Accessible labels, help and errors
An accessible form ties every label, help text and error to its field programmatically, so a screen reader announces
"Due date, required, invalid: enter a date after the invoice date". Group radio buttons and checkboxes with a group
label (a fieldset and legend). Make errors text, not colour alone (WCAG 1.4.1 and 3.3.1), suggest a fix where possible
(3.3.3), and for legal or financial submissions let people review and correct before final submission (3.3.4). Give
fields an autocomplete purpose where they collect personal data (1.3.5).
In StateUI: library fields carry their label, help and error; `radioField` labels its group.

### Keyboard, focus and target size in forms
Every form must work by keyboard alone: a logical tab order that follows the visual order, visible focus, Enter to
submit from a text field, Space to toggle checkboxes and switches, arrow keys within radio groups and selects. Do not
move focus unexpectedly on input (WCAG 3.2.2). Keep targets at least 24 by 24 CSS pixels (2.5.8). Pinned save bars and
sticky headers must not hide the focused field (2.4.11). Allow paste into every field, including passwords and codes
(3.3.8), and do not ask again for information already given in the same process (3.3.7).
In StateUI: check tab order with `ui_interact` key presses after building the form.

## Phone forms

### Keyboards and autofill on phones
On a phone, every field should bring up the right keyboard: email keyboard for email, telephone pad for phone numbers,
numeric keypad for amounts and codes, URL keyboard for web addresses. Mark fields with their autofill purpose (name,
email, street address, postal code, one-time code) so the browser and password manager can fill them. Turn off
autocorrect and auto-capitalisation for codes, emails and usernames. Use large targets and labels above fields, one
column, and the primary button within thumb reach.
In StateUI: `textField` sets the phone keyboard from `inputType`; whether fields expose autocomplete hints is
*(unverified)*.

### Reducing typing on phones
Typing on a phone is slow, so phone forms should ask less and pick more. Use defaults and the person's history, offer
choices as large radio cards or segmented controls instead of dropdowns for short lists, use the camera to scan
barcodes and documents, use location to suggest an address, and split long forms into short steps. Keep the keyboard
from covering the field being edited and the action button.
In StateUI: `radioField` can show choice cards; `fileField` takes a photo; `universal.screen.stepByStep` splits a long
form into steps.

## Common mistakes in forms

### Mistakes in form layout and labels
Common layout and label mistakes in forms: placeholder text instead of labels; labels far from their fields in wide
two-column layouts; two columns of fields that people read in the wrong order; fields that ask for information the
business never uses; inconsistent order between create and edit; all-caps labels; help hidden behind tooltips that do
not work on touch; and field widths that do not match the answer.
In StateUI: start from `form` with `titlePosition` top and one column, then add groups.

### Mistakes in validation and submission
Common validation and submission mistakes in forms: errors shown while typing; errors that only say "Invalid"; an error
summary without links; clearing the form after a failed submit; a disabled submit button with no reason; double
submission when the network is slow; "Saved" shown before the server confirmed; rejecting valid names, addresses and
phone numbers with strict patterns; and validating hidden conditional fields.
In StateUI: keep `validateOn` blur, write an `_errors` text per rule, and show "Saved" only on the durable save result.

## Sources

- GOV.UK Design System: [question pages](https://design-system.service.gov.uk/patterns/question-pages/),
  [error summary](https://design-system.service.gov.uk/components/error-summary/),
  [error message](https://design-system.service.gov.uk/components/error-message/),
  [validation](https://design-system.service.gov.uk/patterns/validation/),
  [dates](https://design-system.service.gov.uk/patterns/dates/),
  [complete multiple tasks](https://design-system.service.gov.uk/patterns/complete-multiple-tasks/),
  [radios](https://design-system.service.gov.uk/components/radios/).
- Nielsen Norman Group: [web form design guidelines](https://www.nngroup.com/articles/web-form-design/),
  [placeholders in form fields](https://www.nngroup.com/articles/form-design-placeholders/),
  [required fields](https://www.nngroup.com/articles/required-fields/),
  [errors in forms](https://www.nngroup.com/articles/errors-forms-design-guidelines/),
  [toggle switch guidelines](https://www.nngroup.com/articles/toggle-switch-guidelines/),
  [drop-down menus](https://www.nngroup.com/articles/drop-down-menus/).
- Baymard Institute: [form field usability](https://baymard.com/learn/form-design),
  [inline form validation](https://baymard.com/blog/inline-form-validation).
- Material 3: [text fields](https://m3.material.io/components/text-fields/guidelines),
  [switch](https://m3.material.io/components/switch/guidelines),
  [date pickers](https://m3.material.io/components/date-pickers/guidelines).
- Apple Human Interface Guidelines: [text fields](https://developer.apple.com/design/human-interface-guidelines/text-fields),
  [toggles](https://developer.apple.com/design/human-interface-guidelines/toggles),
  [pickers](https://developer.apple.com/design/human-interface-guidelines/pickers).
- Fluent 2: [field](https://fluent2.microsoft.design/components/web/react/core/field/usage),
  [switch](https://fluent2.microsoft.design/components/web/react/core/switch/usage).
- Atlassian Design System: [forms](https://atlassian.design/patterns/forms).
- Shopify Polaris: [form layout and text fields](https://polaris-react.shopify.com/components/selection-and-input/text-field).
- IBM Carbon: [forms pattern](https://carbondesignsystem.com/patterns/forms-pattern/).
- AWS Cloudscape: [validation](https://cloudscape.design/patterns/general/errors/validation/),
  [unsaved changes](https://cloudscape.design/patterns/general/unsaved-changes/).
- W3C: [WCAG 2.2](https://www.w3.org/TR/WCAG22/) and [forms tutorial](https://www.w3.org/WAI/tutorials/forms/);
  [HTML autocomplete attribute](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill).
