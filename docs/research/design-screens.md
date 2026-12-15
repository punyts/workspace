# Designing the screens of a business app

Status: research (2026-12-14).

This note is about design craft: how to make each common screen of a business app work well for the person using it.
[screens.md](screens.md) already catalogs the screen types, their regions and what the library covers; this note does
not repeat that. For each screen it gives the job, what goes first, the hierarchy, the primary and secondary actions,
what to show and leave out, the states to design and the common mistakes, and ends with a line on how to apply it in
StateUI. It draws on the published guidance of the GOV.UK Design System, Nielsen Norman Group, Material 3, Apple's
Human Interface Guidelines, Fluent 2, Atlassian, Shopify Polaris, IBM Carbon, AWS Cloudscape and WCAG 2.2. Everything
is in our own words; claims not confirmed against a current source are marked *(unverified)*.

## Summary

| Screen | Job | What goes first | Most common mistake |
|---|---|---|---|
| Dashboard and home | show what needs attention and how things stand | the few numbers or tasks that call for action | a wall of charts nobody acts on |
| List and table | find, compare and act on many records | the columns people scan and the filter they use most | every field as a column |
| Record detail | understand one record and act on it | identity, status and the next action | a flat dump of every field |
| Create and edit form | capture one record correctly | the fields needed to save | asking for everything at once |
| Wizard | finish a long task in order | where the person is and what this step asks | steps that could be one page |
| Search and filters | narrow to what matters | one search box and the common filters | filters hidden behind a button |
| Board | move work through stages | columns in process order with counts | drag as the only way to move |
| Calendar | plan and see time | today and the person's own items | month view on a phone |
| Inbox and approvals | decide on waiting items fast | the oldest or most urgent item | no reason field on reject |
| Settings | change how the app behaves | settings grouped by what people want to do | one long page of switches |
| Onboarding and first run | reach the first useful result | one next step | a tour before any value |
| Empty states | say why it is empty and what to do | the reason and one action | a blank area |
| Loading states | hold the layout while data comes | skeletons shaped like the content | a full-page spinner |
| Error and offline | say what failed and how to recover | what happened and a retry | a code with no way out |
| Success and confirmation | confirm and lead on | what was done and the next step | a modal for every save |
| Notifications and toasts | report without interrupting | short outcome with an action | errors in toasts that vanish |
| Destructive actions and undo | prevent and reverse mistakes | undo where possible, confirm otherwise | confirm dialogs for everything |
| Permissions and locked states | say what is locked and who can unlock it | the reason and who to ask | hiding things silently |
| Print and export | produce a clean record on paper or file | the document's own content | printing the app chrome |
| Phone versions | do the frequent tasks with one hand | the task, not the navigation | shrinking the desktop screen |

## Dashboard and home

### Job of a dashboard or home screen
A dashboard or home screen answers two questions when a person opens the app: what needs my attention, and how are
things going. In a business app the first question matters more, because people come to act. A home screen that only
reports numbers trains people to skip it. Decide which role the dashboard serves (an owner looking at the month, a
clerk with a queue, a manager watching a team) and design for that one role; a dashboard for everyone serves nobody.
Material 3 and Polaris both describe home as the place for timely tasks and a short status summary, not a full report.
In StateUI: start from `universal.screen.dashboard` and fill it with the role's tasks and a few `stat` or
`universal.composed.kpiTile` nodes.

### What goes first on a dashboard
The top of a dashboard holds the items that call for action: overdue invoices, approvals waiting, stock below the
reorder point, today's appointments. Put them as a short list or as counts that link to the filtered list. Below that
come three to five headline numbers that tell how things stand, each with a comparison (against last period or a
target) so the number means something. Trends and charts come last, for people who want the detail. Read order is top
left to bottom right in left-to-right languages, so the most important tile sits top left.
In StateUI: give each headline a `stat` with a label, a unit and a trend; make the action counts buttons or links that
open the list screen with its filter set.

### Hierarchy and actions on a dashboard
A dashboard has few actions of its own; it routes people elsewhere. Give it at most one primary action, the most
frequent creation ("New invoice", "Book appointment"), in the header. Every number should lead to the records behind
it, so a person who sees "12 overdue" can press it and see the twelve. Keep tiles the same height in a row and align
them to one grid; mixed sizes read as importance, so make only the most important tile larger. Use colour for status
only (late in the danger colour, on track in success) and pair it with text or an icon so it does not rely on colour.
In StateUI: meaning colours (`color.danger`, `color.success`) are for status only; categorical colours tell series apart.

### States and mistakes of a dashboard
A dashboard needs a first-run state (no data yet: explain what will appear and offer the first step), a loading state
(skeleton tiles in the same grid), a partial state where one tile fails while the others show, and a state where
nothing needs attention, which should say so plainly ("Nothing overdue") rather than show an empty box. Common
mistakes: too many charts with no action behind them; numbers without a period or comparison; pie charts with many
slices; vanity totals that never change; tiles that cannot be pressed; and a layout that on a phone shows charts before
the action list.
In StateUI: on a phone the headline number comes before its chart; screenshot at width 375 to check the order.

## List and table

### Job of a list or table screen
A list or table screen lets a person find records, compare them and act on one or many. Most business-app time is
spent here. The design question is which few fields let a person recognise a record and decide what to do with it.
Nielsen Norman Group's guidance on data tables stresses that people scan a table for a target, compare values in a
column, or act on rows, and each of these wants different support: a strong first column for scanning, aligned numbers
for comparing, and visible row actions for acting.
In StateUI: start from `universal.collection.tableList` or a pattern that uses `table`; use `universal.collection.cardList`
or `recordGrid` when records are visual (products, people).

### Columns of a table: what to show and leave out
Show the column that identifies the record first (name, number, customer), then the status, then the two to five fields
people sort or decide by (amount, due date, owner). Leave long text, internal ids and rarely used fields for the detail
screen or a column chooser. Right-align numbers and money and use the same number of decimals in a column so digits
line up; left-align text; put units in the header ("Amount (EUR)") rather than in every cell when they are all the same.
Show dates in a short, consistent form. A status column reads best as a badge with a word, not a colour dot alone.
In StateUI: format money with the currency and the locale, and put status in a `badge` whose tone matches its meaning.

### Actions on a list screen
The primary action of a list screen is to create a record ("New order") and sits in the header. Row actions appear in
a menu at the end of the row or, for the one frequent row action, as a visible button. Pressing the row opens the
detail. Selecting rows shows a bulk action bar with the count and the actions that apply to all of them, and a way to
clear the selection. Keep destructive bulk actions apart from safe ones and ask before acting on many records.
Default sort should match the job: newest first for activity, due date for work, name for reference lists.
In StateUI: the bulk bar is `actionBar`; row menus use `menu`; a "New" button in the header opens `universal.collection.form`
or `universal.composed.formDialog`.

### States and mistakes of a list screen
A list needs two different empty states: no records yet (explain what this list holds and offer to create or import)
and no results for the current filters (say so and offer to clear them). It also needs a loading state with skeleton
rows, an error state that keeps the filters and offers retry, and a state for very long lists (pagination or virtual
scroll, with a total count). Common mistakes: every field as a column; truncating the identifying column; actions that
only appear on hover, which touch and keyboard users never see; mixing sort and filter controls in unrelated places;
losing the scroll position and filters when the person returns from a detail.
In StateUI: `table` stacks rows into cards below `sm`; keep the identifying field first so it heads each card.

## Record detail

### Job of a record detail screen
A record detail screen lets a person understand one record and do the next thing to it. People arrive with a question
("has this been paid?", "who is handling this?") or a task ("approve", "ship"). Design the top of the screen to answer
the common question in a glance and to offer the next action. Salesforce's record page, Fiori's object page and
Polaris's resource details layout all put identity, status and key facts in a header above the sections.
In StateUI: start from `universal.collection.detail`; use `descriptionList` for label-value facts.

### Hierarchy of a record detail
The header of a record detail holds the record's name or number, its status as a badge, two to four key facts (amount,
customer, due date, owner) and the actions. Below it, group the remaining fields into titled sections in the order
people need them, and put related records (lines, payments, history) in their own sections or tabs. Put a short
activity history or timeline at the end or in a side column. Long records benefit from tabs only when the sections are
used separately; otherwise one scrolling page with section headings is easier to scan and to search with the browser.
In StateUI: sections are `panel` nodes with headings; related lists use `table` or `list`; history uses `timeline`.

### Actions on a record detail
A record detail has one primary action, the next step in the record's life ("Send invoice", "Mark as shipped"), and it
changes with the status. Secondary actions ("Edit", "Duplicate", "Print") sit beside it as quieter buttons, and rare
or destructive ones ("Delete", "Void") go in a "More" menu. Do not show actions the status does not allow; show them
disabled with a reason only when people would otherwise wonder where they went. A status path or stage indicator helps
when the record moves through fixed stages, but it must not look like a wizard.
In StateUI: compute which actions show from the status in logic, and use `menu` for the overflow.

### States and mistakes of a record detail
Design a record detail for loading (skeleton header and sections), not found or deleted (say so and link back to the
list), no access (see the permissions section), read-only (archived or closed records, with the reason shown), and
being edited by someone else when that matters. Common mistakes: a flat list of every field with no grouping; empty
fields shown as dashes taking half the page (hide them or group them under "Add details"); the primary action buried in
a menu; no way back to the list with filters intact; and showing internal ids as the record's name.
In StateUI: hide empty optional fields with `hidden` linked to whether the value is empty.

## Create and edit form

### Job of a create or edit form
A create or edit form captures one record correctly with the least effort. The design aims are to ask only for what
is needed now, in the order people think about it, and to catch mistakes before the save rather than after.
[design-forms.md](design-forms.md) covers fields, validation and buttons in depth; this subsection is about the screen.
Decide first whether creation belongs in a dialog (a few fields, the person stays in the list), a full screen (many
fields or sections), or a wizard (an order that matters, or answers that change later questions).
In StateUI: few fields use `universal.composed.formDialog`; many use `universal.collection.form`; ordered steps use
`universal.screen.stepByStep` or `universal.composed.wizard`.

### What goes first and what to leave out of a create form
A create form starts with the fields that identify the record and are needed to save it. Optional details can come
later, on the detail screen or under a "More details" section, because a short create form gets finished and a long
one gets abandoned. Prefill what the app knows: today's date, the current user as owner, the customer when created from
a customer. Leave out fields the system computes (totals, numbers from a series, timestamps) or show them read-only.
GOV.UK's guidance is to know why each question is asked and to drop questions whose answers are not used.
In StateUI: prefill with links to `$.data` or values set in logic; number series come from `universal.numbering.*`.

### States and mistakes of a create or edit form
A form needs a pristine state, a dirty state (unsaved changes, and a guard against leaving), an invalid state with an
error summary, a submitting state where the save button shows it is busy and the form cannot be sent twice, a saved
state, and a failed-save state that keeps everything typed. Common mistakes: clearing the form on a server error;
placing save only at the top of a long form; an edit form that looks different from the create form for the same
record; disabling save without saying why; and asking the same thing twice in one flow, which WCAG 2.2's redundant entry
criterion forbids for multi-step processes.
In StateUI: `form` sets `status` (pristine, dirty, invalid, submitting, submitted); a `button` takes `busy`.

## Wizard

### Job of a wizard
A wizard breaks a long or unfamiliar task into ordered steps, each with one question or one group of related fields.
It suits tasks done rarely (setting up payroll, onboarding a supplier) or where later questions depend on earlier
answers. It does not suit tasks done daily by experts, who are slowed by step-by-step pages. GOV.UK's "one thing per
page" pattern and Nielsen Norman Group's wizard guidance agree: use it for novices and branching, not for speed.
In StateUI: `universal.screen.stepByStep` gives a centred card with a `stepper` and back and next.

### Hierarchy and actions in a wizard
Each wizard step shows where the person is (step 2 of 4, with step names), a heading that states the question, the
fields, and back and next. The primary button says what happens ("Continue", and on the last step the outcome, such as
"Create supplier"). Back never loses answers. End with a review step that lists every answer with a "Change" link to
its step, then a result page that confirms what was created and offers the next step. Allow saving and returning for
wizards longer than a few minutes.
In StateUI: keep each step's answers in `$.data` so back and change links restore them; `stepper` blocks later steps
while linear.

### States and mistakes of a wizard
Design each wizard step for validation errors (errors on that step only, before moving on), a branch that skips steps
(the step count should update), a saved draft, and a failed final submit that keeps the answers and says what to fix.
Common mistakes: steps that could be one short page; a step indicator that lists steps the person will never see
because of branching; no review step, so people submit blind; validating every step only at the end; and a next button
that is disabled with no explanation.
In StateUI: compute the step list from earlier answers in logic so the `stepper` shows only the steps that apply.

## Search and filters

### Job of search and filters
Search and filters narrow a large set to the records that matter now. Search suits a person who knows something about
the record (a name, a number); filters suit a person who knows the kind of record (open, mine, this month). Most
business lists need both: one search box over the identifying fields, plus filters for status, owner and date, which
are the dimensions people use most. Saved views ("My open orders") turn a common filter set into one press.
In StateUI: `universal.composed.filterBar` holds a search box, filter fields, active filters as chips and clear-all;
`searchBox` alone suits short lists.

### Design of a filter bar
A filter bar shows the search box and the two to four most used filters inline, and puts the rest behind a "More
filters" control. Each active filter appears as a removable chip, with "Clear all" when more than one is set. Show the
result count ("38 orders") and update it as filters change. Apply filters immediately for fast data; for slow queries
use an "Apply" button so the list does not jump while the person is still choosing. Date filters need presets (today,
this week, this month, last month) as well as a custom range.
In StateUI: active filters show in `chipList`; date ranges use `dateRangeField`; announce the result count as a status.

### States and mistakes of search and filters
Design search for no results (repeat the query, suggest clearing filters or checking spelling), for one result (open it
or highlight it), and for typing in progress (debounce, keep the old results visible until new ones arrive). Common
mistakes: filters hidden behind a button on wide screens; no sign of which filters are active; a search that only
matches the start of a name; clearing filters when the person opens a record and comes back; and filter options that
lead to zero results with no warning.
In StateUI: keep filter values in `$.data` or a `@local` property so they survive leaving and returning to the screen.

## Board (kanban)

### Job of a board
A board shows work as cards in columns, one column per stage, so a person sees where things are stuck and moves them
on. It suits processes with a few clear stages (a sales pipeline, support tickets, production orders). It does not
suit records with no stages or with many stages; more than about seven columns makes people scroll sideways and lose
the overview.
In StateUI: `board` makes a column per value of a record field, each a list of cards that move by pointer and keyboard.

### Hierarchy of a board
Columns of a board follow the process order, left to right, with the stage name, a count and, where useful, a total
(pipeline value) in each header. A card shows the record's name, one or two key facts (amount, due date), an owner
avatar and a status marker for things like overdue. Keep cards short and of similar height; the detail opens on press.
A column limit (work in progress) can be shown in the header and highlighted when exceeded. Quick add at the top of a
column creates a card in that stage.
In StateUI: colour cards by kind with `categoryField` and `categories`; keep meaning colours for status.

### Actions, states and mistakes of a board
Moving a card is the board's main action, and dragging must not be the only way: WCAG 2.2's dragging movements
criterion asks for a single-pointer alternative, such as a "Move to" menu on the card. Moving into some stages may need
a reason or fields (lost deal: why); ask in a small dialog. Design empty columns (a short hint, not a blank),
filtered boards, and a move that fails (put the card back and say why). Common mistakes: drag only; cards that show
every field; columns that scroll independently with no sign of more cards; and on a phone, all columns squeezed side by
side instead of one column with a switcher.
In StateUI: give each card a `menu` with the stages as items, and guard illegal moves with a reject rule.

## Calendar

### Job of a calendar screen
A calendar screen shows items in time so a person can plan, avoid clashes and find a free slot. Business uses are
bookings, shifts, deliveries and deadlines. The default view should match the job: a day or week view for a person
running appointments, a month view for deadlines, a resource timeline for scheduling people or rooms, and an agenda
list on a phone.
In StateUI: `calendar` has month, week, day, agenda and resource timeline views; booking a slot fits
`universal.screen.booking` or `universal.composed.slotPicker`.

### Hierarchy and actions of a calendar
A calendar opens on today, with a clear "Today" button and previous and next controls, and the current period as a
heading. Show the person's own items by default, with filters for others or other resources. Colour events by kind,
not by status alone, and keep the legend visible. Create by pressing an empty slot (prefilling the time) or with a
"New" button; open an event by pressing it. Moving and resizing by drag need button alternatives, such as editing the
time in the event's form. Show working hours and the time zone when people work across zones.
In StateUI: colour events with `categoryField`; dates and times come from the record and are formatted in `$.locale`.

### States and mistakes of a calendar
Design a calendar for an empty period (say so and offer to create), an overloaded day (show "+3 more" rather than
overlapping text), clashes (mark them), loading of a new period, and events that span days or have no time. Common
mistakes: month view on a phone where nothing is readable; times shown without the time zone for remote teams; colour
as the only way to tell events apart; and a create flow that ignores the slot the person pressed.
In StateUI: on a phone default to agenda or day view and check it with a screenshot at width 375.

## Inbox and approvals

### Job of an approvals inbox
An approvals inbox lets a person decide on waiting requests (expenses, leave, purchase orders, discounts) quickly and
fairly. The person needs to see enough to decide without opening each item, decide in one press when the case is
clear, and give a reason when rejecting. Throughput and accuracy both matter: show the facts that drive the decision
(amount, requester, policy limit, attachments), not every field.
In StateUI: `universal.rule.approvalInbox` lists requests with approve and reject; `universal.screen.threePane` suits a
mail-like inbox with a reader.

### Hierarchy and actions of an inbox
Order an inbox by urgency or age, oldest first, so nothing waits forever, and show the count waiting. Each row shows
who asked, what for, how much and since when, plus a flag when the request is outside policy. Approve and reject are
the two primary actions and sit together; reject asks for a reason, approve usually does not. Allow bulk approval only
for items within policy. After a decision, move the item out and select the next one so the person keeps going.
Keep a "Decided" view so people can check what they did.
In StateUI: requests to the owner appear in `$.runtime.requests`, and rows can run `request.approve` and `request.reject`
with `$row.id`.

### States and mistakes of an inbox
Design an inbox for inbox zero (a short, calm message, such as "No requests waiting"), for an item someone else just
decided (remove it and say so), for a request that needs more information (send back with a question), and for
delegation while away. Common mistakes: no reason field on reject; requiring the detail page to see the amount; no
undo for a mistaken decision within a short window; and mixing decided and open items in one list.
In StateUI: show the empty state with `universal.composed.emptyState` and a toast with an undo action for decisions that
can be reversed.

## Settings

### Job of a settings screen
A settings screen lets a person change how the app behaves for them or for the business: company details, tax rates,
number series, notifications, users. Settings are visited rarely, so they must be easy to find and safe to change.
Group them by what people want to do ("Invoices", "Notifications", "Team"), not by how the system stores them.
In StateUI: `universal.screen.settings` gives a side menu of sections, each a form with a save button.

### Hierarchy and actions of settings
Each settings section has a heading, a one-line description, and its fields with help text that says what the setting
changes. Decide on one save model and keep it: either each switch takes effect at once (and says so), or each section
has a save button. Do not mix the two in one section. Put dangerous settings (delete the business, reset data) in their
own section at the end, visually separated, with a confirm step. Show who changed a business setting and when, where
that matters.
In StateUI: a `switchField` that acts at once should save through logic and confirm with a toast; a section form uses
`form` with a submit button.

### States and mistakes of settings
Design settings for unsaved changes in a section, a save that fails, settings the person may see but not change (with
the reason and who can), and defaults (show which values are defaults and offer reset). Common mistakes: one long page
of switches with no grouping; a switch that needs a separate save, which people do not expect; settings named after
internal terms; and dangerous actions styled like everything else.
In StateUI: show read-only settings with `readonly` on the field and a line saying who can change them.

## Onboarding and first run

### Job of onboarding and first run
Onboarding brings a new person or a new business from an empty app to the first useful result as fast as possible:
the first invoice sent, the first booking taken. Every question asked before that point delays the value. Ask only what
the first result needs, offer sample data to explore, and leave the rest to a setup checklist the person can return to.
Nielsen Norman Group's research finds people skip tours and tutorials; they learn by doing.
In StateUI: a checklist of setup tasks can be a `list` with done states; `tour` points at parts of a screen, used sparingly.

### Hierarchy and actions in onboarding
The first-run screen states what the app does in one sentence, then offers one primary action that leads to the first
result, and a secondary "Explore with sample data". A setup checklist shows the remaining tasks with their status and
how long each takes, and it disappears or collapses when done. Contextual hints appear when a person first meets a
feature, once, and can be dismissed for good.
In StateUI: keep checklist progress in `$.data` so it survives sessions; mark dismissed hints with `@local` state.

### States and mistakes of onboarding
Design onboarding for a person who skips it (the app must still make sense), returns half-way (resume where they left),
or joins an existing business (no setup, just their own preferences). Common mistakes: a long welcome tour before
anything works; asking for billing or company details before showing value; sample data that cannot be removed; and
hints that come back after being dismissed.
In StateUI: `universal.screen.splitHero` suits a welcome page; `universal.screen.stepByStep` a short intake.

## Empty states

### Kinds of empty state
An empty state is what a screen or region shows when it has no content, and there are several kinds that need
different words: first use (nothing created yet), no results (filters or search exclude everything), cleared (all done,
such as inbox zero), no access (the content exists but the person may not see it), and error (the content could not be
loaded). Showing the same "No data" for all of them hides the reason and the way forward. Atlassian, Carbon and
Cloudscape each document empty states as a pattern with an explanation and an action.
In StateUI: `universal.composed.emptyState` holds an icon, a title, a text and actions; `universal.collection.emptyState`
is the screen version.

### Design of a first-use empty state
A first-use empty state explains what will appear here and why it is useful, in one or two short sentences, and offers
the action that fills it: "Create invoice", "Import customers". A small illustration or icon can help but must not push
the action below the fold. Where there is a common second route (import, connect another app), offer it as a secondary
action. See [design-content.md](design-content.md) for the wording.
In StateUI: put the primary action in the empty state's actions slot as a solid `button`.

### Design of a no-results empty state
A no-results empty state appears when search or filters exclude every record. It says that nothing matches, repeats
the search or names the active filters, and offers to clear them. It must look different from a first-use empty state,
because offering "Create your first order" to a person with five hundred orders is wrong and alarming. Keep the filter
bar visible above it so the person can adjust.
In StateUI: decide which empty state shows from whether the unfiltered dataset is empty.

## Loading states

### Skeletons or spinners for loading
A loading state tells a person that content is on its way. Use a skeleton (grey shapes in the layout of the coming
content) when loading a known layout such as a list, a detail or a dashboard: it holds the layout so nothing jumps when
data arrives, and the screen feels faster. Use a spinner for a short action with no layout to hold, such as a button
that is saving, and a progress bar with a percentage when the work is long and its length is known (an import, an
export). Nielsen Norman Group's response-time limits are a useful guide: under about one second needs no indicator,
up to about ten seconds needs one, and beyond that people need progress and a way to do something else.
In StateUI: `skeleton`, `spinner` and `progress` cover the three cases; `button` has a `busy` state.

### Rules for loading states
Load the frame of the screen first (header, navigation, filters) and show skeletons only in the regions that wait. Do
not show a skeleton for very fast loads; a flash of grey is worse than a short pause *(a delay of a few hundred
milliseconds before showing it is common practice, unverified as a standard)*. Keep the old content visible while
refreshing it, with a subtle indicator, instead of blanking it. Never block the whole screen for a background save.
Announce long operations to screen readers and announce when they finish. Respect reduced motion: skeleton shimmer
and spinners should stop or slow.
In StateUI: `spinner` stops under reduced motion; for saves the person waits for, see the `saving` guide topic.

## Error and offline states

### Error state of a screen or region
An error state appears when content cannot be loaded or an action fails. It says what failed in plain words, whether
the person's data is safe, and what to do: retry, check the connection, or contact someone. Show errors where they
happen: a region that failed shows its error in place while the rest of the screen works; only a failure of the whole
screen takes the whole screen. Keep what the person typed. A code can follow the message for support, never replace it.
In StateUI: `alert` with tone danger shows an inline error with actions; error toasts from `toastRegion` stay until closed.

### Offline and sync states
An offline or out-of-sync state tells a person that the app cannot reach the server and what still works. Business
apps that people use in warehouses, vans or on site must say clearly whether a change was saved on the server or is
waiting. Show a quiet, persistent banner while offline, mark changes that are pending, and confirm when they are sent.
Do not show "Saved" until the change is stored. When a change is refused after reconnecting, say which one and why.
In StateUI: a save-data with "as" gives its result only once the write is durable, so a "Saved" state can wait for it;
`toastRegion` has built-in texts for unsaved and rejected changes.

### Mistakes in error states
Common mistakes in error states: a technical code or stack trace as the only text; blaming the person ("You entered an
invalid value"); "Something went wrong" with no next step; errors in toasts that disappear before they are read; losing
the form on failure; retry buttons that do nothing visible; and the same generic page for not found, no access and
server failure, which need different actions.
In StateUI: map each failure to a specific message in logic rather than showing the raw reason.

## Success and confirmation

### Success feedback after an action
Success feedback confirms that an action worked and, where useful, leads to the next step. Match its weight to the
action: a routine save needs only a short toast or an inline "Saved" note; creating something important (an order
placed, an invoice sent) deserves a result page or panel that names what was done, gives its number, and offers the
likely next actions ("View invoice", "Create another"). Do not interrupt with a modal for routine success; people have
to dismiss it and learn to click through without reading.
In StateUI: routine success uses a `toastRegion` message with tone success; a result page is a screen with a heading,
the record's number and buttons.

### Confirming what happened
A success message names the thing and the outcome ("Invoice INV-1042 sent to Acme Ltd"), not just "Success". If the
action has effects the person cannot see (an email sent, stock reserved), mention them. If it can be undone, offer undo
in the message. After creating a record, take the person to it or back to the list with the new record highlighted,
not to an empty form, unless the task is entering many records in a row.
In StateUI: fill the message with placeholders such as `{number}` from the saved record (`texts` guide topic).

## Notifications and toasts

### When to use a toast
A toast is a short message that appears briefly at the edge of the screen to report the outcome of an action without
interrupting. Use it for confirmations ("Customer saved"), background results ("Export ready") and undo offers. Do not
use a toast for errors the person must act on, for anything they need to read carefully, or for information they will
need later, because toasts disappear. Material 3, Polaris and Carbon all limit toasts to brief, low-importance
feedback with at most one action.
In StateUI: `toastRegion` shows named messages with one command; danger toasts stay until closed and others leave after
five seconds by default.

### Rules for toasts and notifications
Keep a toast to one line with an optional single action ("Undo", "View"). Stack at most a few and queue the rest. Give
a toast long enough to read, and longer when it carries an action; pause it while hovered or focused. Announce toasts
to screen readers through a live region without moving focus. For events the person must not miss (an approval
assigned, a payment failed), use a persistent notification list or an inline banner as well as, or instead of, a toast.
In StateUI: `toastRegion` takes `max` and `duration`; each message has a tone, a title, a text and an optional action node.

### Mistakes with toasts
Common mistakes with toasts: an error toast that vanishes; a toast for every small change, which turns them into noise;
two actions in one toast; toasts that cover the primary button or the bottom navigation on a phone; and confirming an
action with a toast when the screen already shows the result clearly.
In StateUI: place the region with `position` so it does not cover a pinned save bar or bottom tabs.

## Destructive actions and undo

### Undo or confirm for destructive actions
A destructive action removes or changes something in a way that is hard to reverse: delete, void, cancel, overwrite.
Prefer undo over confirmation where the system can reverse the action: act at once, then offer "Undo" in a toast for a
few seconds or keep deleted items in a trash. Confirmation dialogs interrupt every time and people learn to click
through them. Keep confirmation for actions that cannot be undone or that affect other people or money, and make it
specific. Nielsen Norman Group and Polaris both recommend undo as the stronger safeguard.
In StateUI: offer undo through a `toastRegion` message with an action; undo and redo buttons step through a person's
last changes (the `saving` guide topic).

### Design of a confirmation dialog
A confirmation dialog for a destructive action names the thing and the consequence ("Delete 3 invoices? They will be
removed for everyone and cannot be recovered."), uses a button that repeats the verb ("Delete invoices"), styled in the
danger colour, beside a "Cancel" that has focus by default. For the most severe actions (deleting a business, all
data), ask the person to type the name. Never ask "Are you sure?" alone and never use "Yes" and "No" as buttons.
In StateUI: `universal.composed.confirmDialog` asks to confirm or cancel; a `button` with tone danger marks the action.

### Placement of destructive actions
Place destructive actions away from frequent ones, usually in a "More" menu or at the end of a settings page, so they
are not pressed by mistake. Do not put "Delete" next to "Save" with the same style. In bulk actions, show the count and
the names of affected items where few. Prefer softer actions where they meet the need: archive instead of delete, void
instead of delete for financial records that must keep an audit trail.
In StateUI: keep delete in a `menu` on the detail and in `actionBar` only with a confirm step.

## Permissions and locked states

### Showing what a person may not do
A permissions or locked state tells a person that something exists but they may not see or change it, why, and who can
help. Decide per case whether to hide or disable: hide actions and screens a role never uses, so the app stays simple;
show but disable things a person might expect to do, with the reason ("Only admins can change tax rates") and who to
ask. Hiding everything silently makes people think the app is broken.
In StateUI: compute visibility and `disabled` from the person's role in logic; add an `infoTip` or help text with the reason.

### No-access page and locked records
A no-access page appears when a person opens a link to something they may not see. It says that they do not have
access, not that the thing does not exist when it does (unless revealing existence is itself a risk), and offers to
request access or names who to contact. A locked record (closed period, signed contract, approved order) shows a clear
marker with the reason and, if relevant, how to unlock it (reopen the period, create an amendment).
In StateUI: show the lock with a `badge` and an `alert` of tone info; set `readonly` on the fields.

### Mistakes with permissions
Common mistakes with permissions: buttons that appear enabled and then fail with "Forbidden"; disabled controls with no
explanation; a 404 page for missing access, which sends people hunting for a record that exists; asking for an upgrade
in the middle of a task without saying what the upgrade gives; and locked fields that look exactly like editable ones.
In StateUI: check the server refuses the write too; the browser state is only for feedback.

## Print and export views

### Job of a print or export view
A print or export view produces a clean record of business data on paper or in a file: an invoice, a delivery note, a
report, a list for a spreadsheet. The document must stand alone, without the app around it: business name and logo,
document title and number, dates, the parties, the content, totals, and page numbers. Navigation, buttons, filters and
toasts must not print.
In StateUI: `document` gives paged output of one paper size, numbering, printing and an export to Word.

### Rules for print and export
Choose the paper size by region (A4 in most of the world, Letter in North America) and leave margins printers can
handle. Repeat table headers on each page and avoid splitting a row across pages. Use black text on white and do not
rely on colour. For exports to a spreadsheet, export raw values (numbers as numbers, dates as dates) with clear column
headers, and export what the person sees (current filters) unless they choose all; say which in the export dialog.
Name files with the document and date ("invoices-2026-12.csv").
In StateUI: `universal.collection.importExport` covers import and export of a collection.

## Phone versions

### Designing the phone version of a screen
A phone version of a business screen supports the tasks people do on the move, with one hand and in short sessions:
check a status, approve, capture a photo, record a delivery, look up a customer. Do not shrink the desktop screen;
choose what the phone needs and design it for that. Put the task first and navigation in a bottom bar of three to five
destinations. Apple's Human Interface Guidelines and Material 3 both put frequent destinations at the bottom, within
reach of the thumb.
In StateUI: `universal.screen.bottomTabs` is the phone-first shell; `nav` with `pin` bottom keeps the tabs in view.

### Rules for phone layouts
On a phone, show one pane at a time with a back action; stack tables into cards with the identifying field first; move
filters into a sheet with a count of active filters; put the primary action at the bottom within thumb reach; keep
targets at least 24 by 24 CSS pixels as WCAG 2.2 requires, and larger (about 44 points per Apple, 48 dp per Material)
for frequent actions. Make sure pinned bars do not cover the focused field. Use the right keyboard for each field.
In StateUI: `form` stacks titles above fields below `stackBelow`; `modal` can slide in from an edge as a drawer for filters.

### Mistakes in phone versions
Common mistakes in phone versions: horizontal scrolling of wide tables; a side menu as the only navigation; hover-only
actions; tiny tap targets in dense rows; dialogs taller than the screen; month calendars and wide boards squeezed into
375 pixels; and long forms with no pinned save. Test at a width of 375 pixels and with the keyboard open.
In StateUI: check every screen with `ui_screenshot` at width 375 and try the main task with `ui_interact`.

## Sources

- GOV.UK Design System: [patterns](https://design-system.service.gov.uk/patterns/),
  [question pages](https://design-system.service.gov.uk/patterns/question-pages/),
  [check answers](https://design-system.service.gov.uk/patterns/check-answers/),
  [confirmation pages](https://design-system.service.gov.uk/patterns/confirmation-pages/),
  [task list pages](https://design-system.service.gov.uk/patterns/complete-multiple-tasks/).
- Nielsen Norman Group: [data tables](https://www.nngroup.com/articles/data-tables/),
  [empty states](https://www.nngroup.com/articles/empty-state-interface-design/),
  [skeleton screens](https://www.nngroup.com/articles/skeleton-screens/),
  [response time limits](https://www.nngroup.com/articles/response-times-3-important-limits/),
  [wizards](https://www.nngroup.com/articles/wizards/),
  [confirmation dialogs](https://www.nngroup.com/articles/confirmation-dialog/),
  [dashboards](https://www.nngroup.com/articles/dashboards-preattentive/),
  [onboarding tutorials](https://www.nngroup.com/articles/mobile-app-onboarding/).
- Material 3: [snackbar](https://m3.material.io/components/snackbar/guidelines),
  [navigation bar](https://m3.material.io/components/navigation-bar/guidelines),
  [canonical layouts](https://m3.material.io/foundations/layout/canonical-layouts/overview).
- Apple Human Interface Guidelines: [layout](https://developer.apple.com/design/human-interface-guidelines/layout),
  [tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars),
  [alerts](https://developer.apple.com/design/human-interface-guidelines/alerts).
- Fluent 2: [design principles and components](https://fluent2.microsoft.design/).
- Atlassian Design System: [empty state](https://atlassian.design/components/empty-state),
  [flag](https://atlassian.design/components/flag).
- Shopify Polaris: [resource index layout](https://polaris-react.shopify.com/patterns/resource-index-layout),
  [resource details layout](https://polaris.shopify.com/patterns/resource-details-layout),
  [toast](https://polaris-react.shopify.com/components/feedback-indicators/toast).
- IBM Carbon: [empty states](https://carbondesignsystem.com/patterns/empty-states-pattern/),
  [loading](https://carbondesignsystem.com/patterns/loading-pattern/),
  [notifications](https://carbondesignsystem.com/patterns/notification-pattern/).
- AWS Cloudscape: [patterns](https://cloudscape.design/patterns/),
  [unsaved changes](https://cloudscape.design/patterns/general/unsaved-changes/).
- W3C: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), notably 2.5.7 dragging movements, 2.5.8 target size, 2.4.11 focus
  not obscured, 3.3.7 redundant entry and 4.1.3 status messages.
