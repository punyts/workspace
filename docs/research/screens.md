# Screen types for business apps

Status: research (2026-12-12; reuse of the composed parts 2026-12-15).

This note catalogs the screen types that business apps use, drawn from the design systems that publish page types or
floorplans: SAP Fiori, Salesforce Lightning, Shopify Polaris, Microsoft Dynamics 365 (model-driven forms and the
Finance and Operations form patterns), Fluent, Atlassian, IBM Carbon, AWS Cloudscape, GOV.UK, Material 3, Ant Design
Pro and Odoo. For each type it names the purpose, regions, interactions and components, then maps it to what the
library holds on 2026-12-12: the 22 universal screen patterns (`statenet/seed/4/component/universal.screen.*`), the
collection screens every model gets (`universal.collection.*`: tableList, cardList, detail, form, bulkEdit,
recordPicker, importExport, emptyState), the 8 composed components (`universal.composed.*`), the subject screens, and
the 125 components in `stateui-components`. It serves the apps and businesses of
[business-blocks.md](../design/business-blocks.md). Descriptions are in our own words; nothing is copied from the
sources. Claims marked *(unverified)* were not confirmed against a current page.

## Summary

| Screen type | Used by | Coverage | Missing |
|---|---|---|---|
| List report | every record app | partly: `tableList`, `crudTable` | filter bar, saved views, row actions |
| Worklist, approval inbox | approvals, AP, HR | partly: `threePane` | inbox with decision bar and reason |
| Object page | every record app | partly: `collection.detail` | header, status path, related lists |
| Create and edit form | every record app | covered: `collection.form` | unsaved-changes guard, quick create |
| Master-detail | inbox, CRM, support | covered: `masterDetail` | third column, expand |
| Transaction entry | orders, invoices, journals | missing | line-item editor with totals |
| Wizard, review, result | setup, onboarding | partly: `stepByStep`, `wizard` | review step, result page |
| Task list | setup, onboarding, close | missing | task list with statuses |
| Kanban board | pipeline, support, production | covered: `board`, `lanes` | swimlanes, column totals, quick add |
| Calendar, scheduler | bookings, shifts, rota | partly: `calendar` | move, resize, create from slot |
| Gantt | projects, production | partly: `calendar` timeline | task tree, dependencies, progress |
| Map view | dispatch, field service | covered: `map` | clusters, routes, map with list |
| Overview, workspace | role homes, business home | partly: `dashboard` | KPI tile with target, list cards |
| Analytical list page | finance, sales | missing | chart and table on one filter |
| Pivot and report | accounting, sales, cohorts | missing | pivot table, period compare |
| Card list, gallery | catalog, assets, people | covered: `productGrid` | filter bar only |
| Activity and chatter | CRM, support, any record | partly: `timeline` | composer modes, planned activities |
| Document view | invoice, quote, receipt | covered: `document` | none |
| POS register | retail, restaurant | missing | keypad, ticket, tender |
| Reconciliation | accounting, stock counts | partly: two tables | matcher with suggestions |
| Booking, appointment | services, clinics | partly: `booking` | slot picker by availability |
| Checkout | ecommerce | covered: `bagAndCheckout` | address autocomplete |
| Hierarchy view | accounts, org chart, BOM | covered: `tree` | none |
| Import and mapping | every app | partly: `importExport` | column mapper with preview |
| Settings | every app | covered: `settings` | none |
| Mobile task | warehouse, delivery | missing | scanner input, signature |
| Result, empty, error | every app | partly: `emptyState` | result page, no-access page |

## Screen types

### List report (resource index)
Purpose: find, scan and act on many records of one kind. Fiori's list report, Polaris's resource index, Odoo's list
view, Salesforce list views, D365's list page and grid views, Cloudscape's table view, Ant Design Pro's search table.
- Regions: page header (title, primary action "New", secondary actions); a filter bar (search, a few visible filters,
  "more filters", clear); saved views as tabs or a select (All, Open, Mine); a toolbar (sort, columns, density,
  export); the table; pagination or virtual scroll; a bulk action bar while rows are selected.
- Interactions: filter, sort, group with totals, choose and reorder columns, select rows for bulk actions, inline
  edit of simple fields, row press to drill into the object page, a row menu of per-row actions, export. Saved views
  restore a whole query (filters, sort, columns) and are kept by stable id, not position. Two empty states: no
  records yet (explain and offer "New" or import) and no results for the filters (offer to clear them).
- Phone: the table stacks into cards (`stackBelow: sm`); filters move into a sheet behind a filter button with a
  count of active filters; bulk actions move to a bottom bar.
- Components: `table` (filters, grouping, resize, pin, inline edit, export), `searchBox`, `selectField`,
  `actionBar`, `toolbar`, `pagination`, `emptyState`, `drawer`, `menu`, `tabs`.
- Coverage: partly. `collection.tableList` and `crudTable` give the table with search and add, edit, delete. Missing:
  a filter bar with saved views and an active-filter summary, a view switcher (table, cards, board, calendar, map over
  one query, as Odoo switches views), per-row action menus as a column type.

### Worklist and approval inbox
Purpose: work through a small set of items assigned to me, one at a time, often to approve or reject. Fiori's worklist
floorplan and its approval app, D365 workspaces' section lists, Salesforce's approval requests.
- Regions: a list of my items with counts per tab (to do, waiting, done); the selected item's summary; a decision bar
  (approve, reject, forward, ask for information) with an optional comment.
- Interactions: open the next item after a decision, multi-select approve (Fiori offers it but notes customers often
  turn it off, and practitioners warn it invites blind approval), require a reason on reject, delegate, sort by due
  date, show overdue. Approve and reject may ask for confirmation.
- Phone: list first, item full screen, the decision bar pinned to the bottom.
- Components: `list`, `badge`, `tabs`, `descriptionList`, `actionConfirm` (approve or reject with details),
  `textareaField`, `modal`, `timeline` (approval history).
- Coverage: partly. `threePane` gives the frame and `actionConfirm` the decision for one agent action. Missing: an
  approval inbox composed component (list plus item plus decision bar with reason, advancing to the next item) and an
  approval history with steps (`industry.construction.changeOrder.changeOrderApproval` builds one from `stepper` and
  `table`).

### Object page (record home)
Purpose: display one record in full and act on it. Fiori's object page, Salesforce's record page (highlights panel,
path, tabs for details, related and activity), Polaris's resource details layout (cards in a main column, status and
metadata in a side column), Odoo's form view with its status bar and chatter, Cloudscape's details page and details
hub.
- Regions: a header with the title, status badge, a few key facts and the main actions (a split button for more);
  a status path (the stages of the record, current one marked, a button to advance); an anchor bar or tabs over
  sections; field groups in cards; related lists (the record's children, each a small table with "view all"); a side
  column with metadata, people and the activity stream.
- Interactions: edit in place per section or switch the page to edit mode; advance the status; open related records;
  collapse the header on scroll *(Fiori's dynamic page header; unverified for current release)*.
- Phone: one column; the side column moves under the main content; sections become a vertical stack; the main
  action stays reachable.
- Components: `panel`, `descriptionList`, `badge`, `buttonGroup` (split), `stepper` or `segmented` as a path,
  `tabs`, `table` or `list` for related lists, `timeline`, `editableText`, `avatarGroup`.
- Coverage: partly. `collection.detail` shows terms and values beside a list. Missing: an object page pattern (header
  with key facts and actions, status path, sections, related lists, side column), and a status path component (a
  `stepper` reads as a wizard, not a record's stage; Salesforce's path and Odoo's status bar are their own control).

### Create and edit form
Purpose: create or change one record. D365 main and quick create forms, Odoo form view, Polaris details in edit,
Cloudscape single-page create and edit, GOV.UK question pages for public forms.
- Regions: title, field groups (sections or cards), help text, an error summary at the top that links to each field,
  save and cancel (sticky on long forms).
- Interactions: validate on blur and on submit; focus the first error; warn before leaving with unsaved changes
  (Cloudscape has a pattern for it); quick create a related record from a lookup without leaving (D365 quick create);
  conditional fields; autosave for long records *(practice varies)*.
- Phone: labels above fields; one column; the save bar pinned to the bottom.
- Components: `form` (validation, error summary, `stackBelow`), every field, `formDialog`, `drawer`.
- Coverage: covered by `collection.form` and `formDialog`. Missing: an unsaved-changes guard on leaving a screen
  *(whether `form`'s `dirty` state can block navigation is unverified)*, and a create-from-lookup flow on
  `comboboxField` (a "New ..." option that opens a form dialog and selects the new record).

### Master-detail (split view)
Purpose: move through records while seeing each one's detail. Material 3's list-detail canonical layout, Salesforce
split view, Fiori's flexible column layout (list, detail, detail of detail), D365's details master, Cloudscape split
view (for monitoring only, not in place of a details page).
- Regions: list (searchable), detail; optionally a third column for a child record.
- Interactions: selecting fills the detail; keyboard up and down moves the selection; expand the detail to full
  screen; close the third column.
- Phone: one pane at a time with a back button.
- Components: `splitPane`, `list`, `descriptionList`, `form`.
- Coverage: covered by the `masterDetail` pattern and composed component. Missing: a third column and an expand
  control.

### Transaction entry (header and lines)
Purpose: enter a document with a header and many lines: sales order, purchase order, invoice, journal entry,
timesheet. D365's details transaction pattern, Odoo's form with a one-to-many list of lines, Ant Design Pro's advanced
form.
- Regions: header fields (party, dates, terms); a lines grid (product, quantity, unit price, discount, tax, amount);
  totals (subtotal, tax by rate, total, paid, due) aligned under the amount column; notes; actions (save, confirm,
  send, print).
- Interactions: add a line by typing in the last row; pick a product by search or scan; computed amounts update as
  you type; reorder and delete lines; keyboard-first entry (Tab across cells, Enter for a new line); a journal checks
  debits equal credits before posting.
- Phone: lines become cards with an "add line" sheet; totals pinned at the bottom.
- Components: `form`, `comboboxField`, `table` with inline editing, `numberField`, `stat` or `descriptionList` for
  totals.
- Coverage: missing. `table` edits cells in place but has no new-row entry, no per-row computed cells and no totals
  footer tied to the form. This is the most shared gap after the filter bar.

### Wizard, review and result
Purpose: complete a long or unfamiliar task in order. Fiori's wizard floorplan (always ends on a summary page with the
final action), D365's wizard pattern, Ant Design Pro's step form and result pages, GOV.UK's question pages (one
question per page, back link, continue), check answers (review every answer with a change link before submitting)
and confirmation page (a reference number the person can keep).
- Regions: step indicator; the current step; back and next; a review step listing every answer grouped by step, each
  with a change link that returns to that step and then back to review; a result page (success with reference and
  next steps, or failure with what to do).
- Interactions: validate per step; keep answers when going back; skip steps by earlier answers; never ask twice for
  the same thing (WCAG 2.2 redundant entry: prefill or offer to reuse).
- Phone: one step per screen; the step indicator shortens to "step 2 of 5".
- Components: `stepper`, `form`, `descriptionList`, `link`, `alert`.
- Coverage: partly. `stepByStep` and the `wizard` composed component give steps with back and next;
  `business.order.checkoutWizard` and `onboardingWizard` exist as subject screens. Missing: a review step built from
  the wizard's own answers with change links, and a result page pattern.

### Task list (setup checklist)
Purpose: show a set of tasks that can be done in any order, each with a status, until all are done. GOV.UK's
"complete multiple tasks" pattern and task list component; setup checklists in Shopify and other admin products
*(unverified as a published Polaris pattern)*.
- Regions: title and overall progress; groups of tasks, each a link with a status (not started, in progress, done,
  cannot start yet).
- Interactions: open a task; return to the list with its status updated; finish when all required tasks are done.
- Phone: one column; already fits.
- Components: `list`, `badge`, `progress`, `link`.
- Coverage: missing. This is the natural home screen of the business setup app (profile, brand, apps, connections,
  people, data) in business-blocks.md, which is a wizard today.

### Kanban board
Purpose: move records through stages. Odoo kanban, Salesforce opportunity kanban, Atlassian boards.
- Regions: columns by a status field, each with a count, a total (pipeline value) and a WIP limit; cards with key
  fields, avatar, due date and tags; optional swimlanes by a second field; quick add at the top of a column.
- Interactions: drag or keyboard move (WCAG 2.2 dragging movements requires a non-drag way: a "move to" menu);
  folded columns; filter shared with the list report.
- Phone: one column at a time with a column switcher, or horizontal scroll with snap.
- Components: `board` (columns, keyboard move, `limit`, announcements), `card`, `lanes` pattern.
- Coverage: covered. Missing: swimlanes, column totals of a numeric field, quick add.

### Calendar and scheduler
Purpose: see and plan records in time. Odoo calendar, scheduler views in MUI X and Mantine, staff rotas.
- Regions: period navigation and a view switch (day, week, month, agenda, resource timeline); events; a side list of
  unscheduled items to drag in.
- Interactions: select a slot to create; drag to move; drag an edge to resize; conflicts flagged; filter by resource.
- Phone: agenda or day view; create by a button, not by dragging.
- Components: `calendar` (month, week, day, agenda, timeline with resources; events `select`, `open`, `range`).
- Coverage: partly. Missing: moving and resizing events by pointer and keyboard, and a create-from-slot event
  *(whether `select` fires on an empty slot is unverified)*.

### Gantt and timeline
Purpose: plan work with durations and dependencies. Odoo Gantt, project tools.
- Regions: a task tree at the start (name, owner, dates); bars on a time scale; dependency arrows; milestones; a
  today line; progress inside each bar.
- Interactions: drag to move and resize; link tasks; roll up a parent's dates from its children; zoom between days,
  weeks and months; critical path *(common in tools, not in Odoo's view)*.
- Phone: read-only list of tasks with dates; editing on larger screens.
- Components: `tree`, `calendar` timeline, `connector` for arrows.
- Coverage: partly. `business.workEffort.gantt` is a `calendar` timeline: bars by resource, no task tree,
  dependencies or progress. A gantt composed component is missing.

### Map view
Purpose: place records on a map. Odoo map view (with routes), dispatch boards, store locators.
- Regions: map, markers, a list beside it in sync, a detail card for the picked marker.
- Interactions: select from list or marker; filter; cluster markers at low zoom; draw a route.
- Phone: map above a draggable list sheet, or a list and map toggle.
- Components: `map`, `list`, `card`, `splitPane`.
- Coverage: covered. Missing: clustering and route lines; a map-with-list pattern.

### Overview page and workspace
Purpose: a role's home: what needs attention, how the business is doing, quick links. Fiori overview page (cards
of type analytical, list, table, stack; cards are never editable and link to the full app), D365 workspaces (tiles
with counts, section lists, links), Salesforce home pages, Ant Design Pro's analytic, monitor and workspace dashboards.
- Regions: a global filter (period, location); KPI tiles (value, unit, trend, target, status colour); chart cards;
  list cards (top five with "view all"); my work (tasks, approvals); shortcuts.
- Interactions: every card drills into a filtered list report; the filter applies to all cards; empty and error
  states per card, so one failing source does not blank the page (Carbon's empty-states guidance).
- Phone: one column of cards; KPI tiles in a two-column grid.
- Components: `stat` (value, trend), `meter`, `sparkline`, `chart`, `panel`, `list`, `table`, `dateRangeField`.
- Coverage: partly. `dashboard`, `controlRoom` and `dashboardGrid` give tiles and charts. Missing: a KPI tile with
  target and status, list and table cards with "view all", and a my-work card (counts of my open items by kind).

### Analytical list page
Purpose: find the records behind a number. Fiori's analytical list page: a chart and a table on one page over one
filter state, so selecting a bar filters the table.
- Regions: filter bar; KPI tags; chart; table; a toggle between chart only, table only and both.
- Interactions: press a chart segment to filter the table; drill down a dimension; act on rows as in a list report.
- Phone: chart above the table, or one at a time.
- Components: `chart`, `table`, the filter bar.
- Coverage: missing. Both components exist; what is missing is a chart that writes its selection to a filter the
  table reads *(whether `chart` raises a selection event is unverified; its `interactive` property suggests press)*.

### Pivot and report
Purpose: aggregate numbers by two dimensions and drill in. Odoo pivot and cohort views, accounting reports (profit
and loss, balance sheet, aged receivables) with period comparison.
- Regions: row and column dimensions; measures; totals; a report header with period and comparison period.
- Interactions: expand and collapse levels; swap axes; choose measures; export; press a cell to open its records.
- Phone: one dimension at a time as a grouped list; the full pivot on larger screens.
- Components: `table` (groupBy with totals is one dimension), `chart` heatmap (a picture, not a report).
- Coverage: missing. A pivot table component is needed; financial statements are a fixed pivot (accounts by period)
  and could be a report pattern over it. A cohort grid is a pivot with a heatmap fill.

### Card list and gallery
Purpose: browse records where a picture or a few fields matter more than columns. Ant Design Pro's card list,
Material 3's feed, Odoo kanban without stages.
- Coverage: covered by `productGrid`, `collection.cardList` and `recordGrid`; it shares the filter bar gap.

### Activity view and chatter
Purpose: see and add what happened on a record: notes, calls, emails, status changes, and what is planned next. Odoo
chatter (messages, log notes, followers, scheduled activities) and the activity view (records by activity type,
coloured by due), Salesforce's activity timeline and Chatter publisher.
- Regions: a composer with modes (note, message, log a call, schedule); planned activities with due dates; a history
  of entries grouped by date, with system changes ("stage moved to Won") shown smaller.
- Interactions: mention a person; attach files; mark an activity done; filter by type.
- Phone: under the record; composer as a bottom sheet.
- Components: `timeline`, `messageList`, `composer`, `richTextField` (mentions), `avatar`, `fileField`.
- Coverage: partly. `common.communication.contactTimeline` and `business.order.orderTimeline` exist. Missing: an
  activity and chatter composed component joining composer modes, planned activities and the history.

### Document view
Purpose: show a finished business document as it will print or send. Invoices, quotes, receipts, statements.
- Coverage: covered by `document`, `page`, `figure` and `business.invoice.printableInvoice`, exported through
  stateui-folio ([documents.md](../design/documents.md)). Line items come from the record's lines as a table.

### Point of sale register
Purpose: sell fast at a counter. Odoo's POS: product grid with categories and search, an order ticket, a numeric pad
for quantity, discount and price, a payment screen with methods and amount received, change due, and a receipt;
restaurant mode adds a floor plan of tables.
- Regions: category bar; product tiles; ticket (lines, quantities, total); keypad with mode keys; customer; pay.
- Interactions: tap to add; scan to add; keypad edits the selected line; split tender; park and recall orders;
  refunds; works with large touch targets and no keyboard; must stay usable offline *(a product requirement, not a
  pattern)*.
- Phone and tablet: a tablet in landscape is the main device; on a phone, tiles and ticket switch by a tab.
- Components: `recordGrid`, `card`, `list`, `button`, `segmented`, `stat`, `qrCode` (receipt link).
- Coverage: missing as a screen. `industry.retail.pointOfSale` has receipts, a sales dashboard and till close, and
  `industry.hospitality.dining.floorBoard` the floor. Missing: a keypad, a ticket and a tender component, and a POS
  register pattern.

### Reconciliation
Purpose: match records from two sources: bank lines to ledger entries, a stock count to the system's quantities,
a supplier statement to bills. Odoo's bank matching (statement lines, each unfolded to propose matches and post the
remainder to a fee or write-off account), Xero's reconcile screen.
- Regions: unmatched items from source A; suggested matches from source B for the item in focus; the difference;
  actions (match, create counterpart, skip).
- Interactions: accept a suggestion in one press; search for a match by amount or party; match several to one;
  apply a rule to similar lines; show progress (matched of total).
- Phone: one item at a time with its suggestions under it.
- Components: `table` or `list`, `card`, `stat`, `button`.
- Coverage: partly. `business.accounting.bankReconciliation` shows two tables side by side. Missing: a matcher
  composed component (item, ranked suggestions, difference, match action) reusable for stock counts.

### Booking and appointment
Purpose: let a customer or staff member pick a service, a person and a free time. Clinic, salon and restaurant
reservations.
- Regions: service; staff (or "any"); a date strip; free slots as buttons grouped by part of day; details; confirm.
- Interactions: slots come from availability minus bookings; time zone shown; hold a slot while details are filled
  *(common practice, unverified as a published pattern)*.
- Phone: one column; slots as a wrapping grid of large buttons.
- Components: `dateField`, `segmented`, `chipList`, `radioField` with cards, `form`.
- Coverage: partly. The `booking` pattern books rooms by dates. Missing: a slot picker over availability.

### Checkout
- Coverage: covered by `bagAndCheckout`. Missing: address autocomplete (below) and a sticky order summary aside on
  wide screens.

### Hierarchy view
Purpose: show and edit trees: chart of accounts, org chart, bill of materials, locations.
- Coverage: covered by `tree`, `treeDiagram`, `treeSelectField` and the `orgChart` subject screens.

### Import and mapping
Purpose: bring an owner's spreadsheet into a model (business-blocks.md, "The owner's own records").
- Regions: upload; a column mapper (file column to model field, with a sample value); a preview of the first rows
  with errors per cell; import with a count of rows written and rows refused.
- Coverage: partly. `universal.collection.importExport` exists *(its contents not inspected)*. Missing: a column
  mapper.

### Settings
- Coverage: covered by `settings` and `settingsPanel`.

### Mobile task screens
Purpose: one task on a handheld: pick, count, receive, deliver, inspect. Warehouse and field service apps.
- Regions: what to do now (location, item, quantity); a scan input; large steppers for quantity; confirm; next task.
- Interactions: scan with the camera or a hardware scanner (which types into the focused field); proof of delivery by
  signature or photo; works one-handed.
- Components: `numberField`, `fileField` (photo), `paintField` (as a stand-in for a signature), `button`.
- Coverage: missing. Needs a scanner input and a signature field.

### Result, empty and error pages
Purpose: tell the person what happened. Ant Design Pro's result (success, failure) and exception (403, 404, 500)
pages; empty states in Atlassian, Carbon and Cloudscape (first use, no results for filters, error loading).
- Coverage: partly. `emptyState` and `collection.emptyState` cover empty lists. Missing: a result pattern and a
  no-access page that says who to ask.

## Composed components needed

Ordered by how many screen types use them. "Nearly" names the existing component that comes closest.

1. **Filter bar with saved views.** Search, a few pinned filters, a "more filters" drawer, active-filter chips with
   clear, and saved views (tabs or a select) that store filters, sort, columns and grouping by id. Used by list
   report, card list, board, calendar, map, analytical list page, worklist. Nearly: `table`'s filter row,
   `searchBox`, `chipList`, `drawer`, `tabs`. The view state should be the same state `table` already reads
   (`filter`, `filters`, `sortBy`, `groupBy`).
2. **Line-item editor with totals.** A lines grid with new-row entry, product lookup, computed amounts and a totals
   block. Used by orders, quotes, invoices, purchase orders, journals, timesheets, POS ticket. Nearly: `table` with
   `edit` columns and `total`; needs a new-row entry and computes bound to logic.
3. **Object page header and status path.** Title, status, key facts, main and more actions; a path of stages with
   the current one and an advance action. Used by every record screen. Nearly: `panel`, `descriptionList`,
   `buttonGroup`, `stepper` (a path is a stage display, not a step flow).
4. **KPI tile.** Value, unit, trend, sparkline, target and status, pressable to drill down. Used by overview pages,
   workspaces, analytical list page. Nearly: `stat` plus `sparkline` and `meter`; may be a `stat` option rather than
   a new component.
5. **Activity timeline and chatter.** Composer with modes, planned activities, history with system entries. Used by
   object pages across CRM, support, HR, projects. Nearly: `timeline`, `messageList`, `composer`.
6. **Approval inbox and decision bar.** My items, the item, approve or reject with reason, next item, history.
   Used by AP, expenses, HR, change orders, purchasing. Nearly: `threePane`, `actionConfirm`, `stepper`.
7. **View switcher.** One query shown as table, cards, board, calendar or map. Used by every list of records. Nearly:
   `segmented` over the existing views; mostly a pattern.
8. **Wizard review and result.** A review step generated from the wizard's answers with change links, and a result
   panel. Used by setup, onboarding, checkout, applications. Nearly: `wizard`, `descriptionList`.
9. **Task list.** Grouped tasks with statuses and overall progress. Used by business setup, onboarding, period close,
   compliance. Nearly: `list`, `badge`, `progress`.
10. **Pivot table.** Two dimensions, measures, expandable levels, totals, cell drill-down. Used by reports, finance,
    sales, cohorts. Nearly: `table` `groupBy` (one dimension) and `chart` heatmap.
11. **Reconciliation matcher.** Item, ranked suggestions, difference, match. Used by bank, card, stock count,
    supplier statements. Nearly: two `table`s in `bankReconciliation`.
12. **Availability slot picker.** Free slots by day for a service and staff member. Used by bookings, clinics,
    salons, restaurants, field service. Nearly: `calendar`, `chipList`, `segmented`.
13. **Gantt.** Task tree, bars, dependencies, progress, drag. Used by projects, production, construction, staffing.
    Nearly: `calendar` timeline, `tree`, `connector`.
14. **POS keypad, ticket and tender.** Numeric keypad with modes, a ticket of lines, split payment and change due.
    Used by retail and restaurant. Nearly: none for the keypad (`pinField` is a code entry); `list` for the ticket.
15. **Column mapper for import.** File columns to model fields with a sample and a preview of errors. Used by every
    app's import. Nearly: `table` with `select` edit columns.
16. **Address field with autocomplete.** Search an address, pick from results, or enter it by hand in separate
    fields with `autocomplete` attributes. GOV.UK advises against a select for many results and requires a manual
    option. Used by checkout, customers, suppliers, deliveries. Nearly: `comboboxField` (search) and a group of
    `textField`s; needs an address lookup connection on the authority, as tiles go through our server.
17. **Signature field.** Draw a signature, clear, typed-name alternative (a drawn signature alone fails people who
    cannot draw). Used by delivery, agreements, inspections, timesheets. Nearly: `paintField` (a raster with a brush);
    a signature mode with a stroke baseline and a typed fallback would do.
18. **Barcode scanner input.** A text field that accepts a hardware scanner's typed input and, where the browser has
    `BarcodeDetector`, a camera scan. The API is in Chromium and not Baseline; Firefox lacks it, so the typed path
    must always work. Used by POS, receiving, picking, counts, assets. Nearly: `textField`, `camera` is 3D only.
19. **Calendar move and resize.** Pointer and keyboard moving of events, with a "move to" alternative. Used by
    scheduling, rota, bookings, gantt. Nearly: `calendar`; an extension of it, not a new component.
20. **Board swimlanes and column totals.** Used by pipelines and production. Nearly: `board`; an extension.

Already present and sufficient: kanban with WIP limits (`board` `limit`), master-detail split (`masterDetail`),
multi-step wizard (`wizard`), document preview (`document`), bulk action bar (`actionBar`), map, tree, QR code,
calendar resource timeline, CSV export.

## Reuse of the composed parts

Stock taken on 2026-12-15, after ten rounds of a hundred businesses had added a part for nearly every trade screen of
the catalog ([business-composed-components.md](../design/business-composed-components.md)). The library then held
1,673 composed parts (`stateui-mcp/scripts/library/composed`), and the catalog 7,447 screen entries: 3,190 filled by a
screen pattern, 1,959 by a composed part and 2,296 by the library's subject screens (`common.agreement.signaturePanel`,
`business.pricing.priceListGrid` and the like).

How often a part fills a catalog screen:

| Screens a part fills | Parts |
|---|---|
| none | 39 |
| one | 1,498 (90%) |
| two | 82 |
| three or four | 37 |
| five or more | 17 |

- The parts used five or more times are the general workflows written first: `wizard` (57 screens), `driverRoute`
  (22), `resourceDay` (15), `idCheck`, `custodyScan`, `batchRecord`, `conditionReport`, `roomGrid`,
  `shiftRoster`, `visitProof`, `agreementDocument`, `assetCheckout`, `dealerOrders`, `lotTrace`,
  `proofPins`, `scaleTicket` and `wasteManifest`. The 39 used by none are building blocks (`crudTable`,
  `filterBar`, `kpiTile`, `posKeypad` and the like) that patterns and other parts place.
- In the first rounds a new business was sometimes given a part that existed (11 to 14 a round). From the fifth
  hundred on none was: every one of those 936 parts fills exactly one screen. The rounds wrote a part per trade
  screen without searching the library first.
- Parts almost never contain each other: only `formDialog` and `confirmDialog` are placed inside another part, and
  no seeded app places a business part.

What the parts are, by their structure (the components in the tree, and words of the summary for drawings):

| Kind | Parts | Fill two or more screens |
|---|---|---|
| list or worklist: a table with stats, a filter or badges | 694 | 63 |
| entry with a list | 126 | 15 |
| chart | 115 | 4 |
| document on a page | 108 | 11 |
| entry form | 71 | 11 |
| calendar or timeline | 64 | 4 |
| checklist | 56 | 4 |
| board | 39 | 2 |
| drawing: site map or route | 118 | 4 |
| drawing: grid of places (pens, racks, slips, stalls, units) | 85 | 2 |
| drawing: dimensioned drawing (sections, elevations) | 51 | 2 |
| drawing: body chart | 47 | 4 |
| drawing: floor plan | 25 | 0 |
| drawing: other | 35 | 3 |
| other | 39 | 7 |

- 694 parts, 41%, are a table with a row of stats and perhaps a filter or badges: 178 are exactly stats and a table,
  92 badges and a table, 84 a table alone. The `list report`, `worklist` and `analytical list` patterns give that
  shape from the model's fields; the part adds only made-up rows and the trade's column names.
- The 361 drawings are where a part does what no pattern can. Within them the same jobs recur under different
  trades: a route with its stops in order, a map of bookable spots (slips, sites, cabins, booths), rows of beds or
  trees on a block plan, a table map, a dimensioned section.
- Grouping parts of one kind whose summaries mean nearly the same (all-MiniLM-L6-v2, the library search's model,
  cosine 0.55 or more) gives 57 groups of 3 to 8 parts, 204 parts in all. Among them: 8 inspection reports with
  deficiencies, 6 maps of rentable spots, 5 pickup routes, 5 parcel maps, 5 fixture and selection schedules, 5 tree
  and row grids, 5 water and chemical reading logs, 4 seat and table maps, 4 settlement documents. Each group is a
  candidate for one part with parameters.

Rules for adding a trade's screens, applied from the eleventh hundred on:

1. A screen that lists, schedules, boards or edits the trade's own records is a pattern screen: `list report`,
   `worklist`, `analytical list`, `calendar`, `kanban`, `checklist`, `transaction entry`, `create and edit
   form`, `map` for records with a location. Its columns and fields come from the model, not from a part.
2. Otherwise search the library for the job (`ui_parts_search` with library true, or the same model over the
   folder) and take a part whose structure and fields serve the screen with its labels and values changed: a
   curling scoreboard by end serves lawn bowls, a float spa's rooms by session serve a cryotherapy chamber.
3. Write a new part only where nothing serves: a drawing of the trade's own object, a calculation the trade does, a
   report whose sections no part has. Write it for the job, not the trade, when other trades do the same job (one
   `expertReport` for appraisers, examiners, surveyors and pathologists).

The eleventh hundred, chosen and described before searching, came to 200 trade screens: 97 on patterns (49%), 87 on 77
existing parts (43%), and 16 on new parts (8%), one of which (`expertReport`) fills four more of the 87. The ten rounds
before had written a new part for 95% to 99% of their trade screens. The key cutter then took the locksmith's `+keySystems` app whole instead of its own two screens, and
that app's key hierarchy screen now uses `masterKeyChart`.

The consolidation (2026-12-15) applied the first rule to the parts already written and merged the near copies:

- A part was a pattern screen in disguise when every component in it is one a screen pattern places and its content
  is made-up rows with the trade's labels. The parts are static: a title, a table of three sample rows, an alert with
  fixed text ("Under 0.5% in every sample"), buttons. The pattern over the trade's model draws the same screen from
  real records, and a rule shows the alert. 1,148 parts were that, in two passes: 496 plain lists (one table, at most
  one filter, stats and badges), then 652 with alerts, cards, a description list, a chart, a calendar, a board, a
  checklist or a form. The 1,288 catalog screens that named them name their own pattern type.
- Kept: the 380 drawings and maps, which no pattern draws; the parts that fill three or more screens (`driverRoute`,
  `resourceDay`, `idCheck`, `custodyScan`, `shiftRoster` and others), which are reuse that works; the parts on a
  shared app's screen, which serve every business using the app; and the building blocks patterns place
  (`filterBar`, `lineItemEditor`, `importMapper` and the like).
- Groups of parts whose summaries mean nearly the same (cosine 0.6, then 0.5 for the drawings), read one by one, gave
  64 that copy another for a different trade: routes of stops, maps of rentable spots, crop blocks on a farm map,
  inspection reports, water tests, bin walls, rental fleet boards, display cases, body charts. They are merged into the
  part they copied, renamed for the job where its name was a trade's (`stopRouteMap`, `spotMap`, `blockMap`,
  `fleetStatusBoard` and the like). Drawings of different objects stay apart even where the words are close: a coach
  seat map and a theatre's, a tooth chart and a body chart, a flat pattern and a casting pattern.
- The industry apps, embedded by description and screens, gave ten that do another's job under a different trade.
  Each business of the dropped app is moved to the kept app's Users line.

The library holds 471 composed parts after it, against 1,689 before. Of the catalog's 5,464 screens of industry apps
4,657 (85%) are pattern screens and 807 (15%) name a part.

The twelfth hundred businesses, the first added under these rules, filled 152 of their 200 screens with patterns, 46
with 38 parts already in the library and 2 with new drawings (a lightning protection plan and a sports court layout).
The thirteenth hundred filled 158 with patterns and 42 with 32 parts already in the library, and needed no new part.
The fourteenth hundred filled 145 with patterns and 55 with 41 library parts, and needed no new part; 11 parts that
first matched by name were refused because they were written for another job.
The fifteenth hundred filled 150 with patterns and 50 with 31 library parts, and needed no new part.
The sixteenth hundred filled 145 with patterns and 55 with 20 library parts, and needed no new part.
The seventeenth hundred filled 153 with patterns and 47 with 21 library parts, and needed no new part.
The eighteenth hundred filled 135 with patterns and 65 with 38 library parts, and needed no new part.
The nineteenth hundred filled 154 with patterns and 46 with 32 library parts, and needed no new part.
The twentieth hundred filled 178 with patterns and 22 with 20 library parts, and needed no new part.
The twenty-first hundred filled 181 with patterns and 19 with 14 library parts, and needed no new part.
The twenty-second hundred filled 178 with patterns and 22 with 18 library parts, and needed no new part.
The twenty-third hundred filled 183 with patterns and 17 with 14 library parts, and needed no new part.
The twenty-fourth hundred filled 173 with patterns and 27 with 20 library parts, and needed no new part.
The twenty-fifth hundred filled 113 with general screens over library models, 51 with 27 library parts and 36 with
patterns, and needed no new part; it added 91 screens to the catalog.

## Pattern gaps

New universal screen patterns to add, each a screen tree with slots and params over the components above:

| Pattern | Regions | Builds on |
|---|---|---|
| `listReport` | header, filter bar with saved views, table, bulk bar, two empty states | `crudTable`, filter bar |
| `objectPage` | header, status path, section tabs, field cards, related lists, activity | header, chatter |
| `transactionEntry` | header fields, line-item editor, totals, notes, actions | line-item editor |
| `worklist` | tabs with counts, my items, item summary, decision bar | approval inbox |
| `overview` | global filter, KPI tiles, chart, list and table cards, my work | KPI tile, `dashboardGrid` |
| `analyticalList` | filter bar, KPI tiles, chart linked to table | filter bar, `chart`, `table` |
| `report` | period and comparison, pivot or statement, export | pivot table |
| `taskList` | progress, grouped tasks with statuses | task list |
| `reviewAndResult` | review of answers with change links, result page | wizard review |
| `register` | category bar, product tiles, ticket, keypad, tender | POS components |
| `reconcile` | unmatched items, suggestions, difference, progress | matcher |
| `appointment` | service, staff, date strip, slots, details, confirm | slot picker |
| `mapList` | map and synced list with a detail card | `map`, `list` |
| `mobileTask` | current task, scan input, quantity stepper, confirm, next | scanner input, signature |
| `result` | success or failure, reference, next steps; no-access variant | `emptyState` |

`listReport` and `objectPage` should replace the plain tableList and detail screens as the default for business
models, as Fiori and Polaris pair an index with a details page.

## Accessibility and phones

WCAG 2.2 points that bear on data-heavy screens:
- **Reflow (1.4.10):** content works at 320 CSS px wide without two-way scrolling, but data tables are an exception
  because their two-dimensional relationship is the content. Our table-to-cards stacking goes further than required;
  keep the table's header association available to assistive technology when stacked (the `::before` labels are
  visual only, so the cells must still expose their column headers).
- **Dragging movements (2.5.7, AA):** every drag (board cards, calendar events, gantt bars, column resize, split
  pane, line reorder) needs a single-pointer alternative such as a "move to" menu or buttons. `board`, `splitPane`
  and `table` resize already have keyboard paths; check each has a pointer alternative too.
- **Target size minimum (2.5.8, AA):** 24 by 24 CSS px or spacing that gives the same. Dense tables, row menus,
  chip removers and pagination are where this fails. POS and mobile task screens should use far larger targets.
- **Focus not obscured (2.4.11, AA):** sticky headers, pinned bulk-action bars, bottom tabs and pinned save bars
  must not cover the focused element; scroll padding should match their height.
- **Redundant entry (3.3.7, A):** a multi-step flow must not ask again for what was given (billing equals shipping,
  the wizard's earlier answers).
- **Accessible authentication (3.3.8, AA):** no cognitive test to sign in; allow paste and password managers.
- **Consistent help (3.2.6, A):** help placed in the same spot on every screen of an app.
- **Status messages (4.1.3) and error identification (3.3.1):** filter result counts, bulk action results, saves and
  imports announced through a live region; errors named in text with an error summary linking to fields.
- **Info and relationships (1.3.1):** real table semantics for tabular data; ARIA grid only for spreadsheet-like
  editing; lists use list roles (Fluent's list guidance notes a grid role is wrong for lists with per-item actions).
- **Non-text contrast (1.4.11):** status colours in badges, KPI tiles, chart series and calendar events need 3:1
  and must not rely on colour alone (pair with text or icon).

Phone patterns every business screen should meet:
- Tables stack to cards below `sm`, with a sort control and filters moved into a sheet that shows the active count.
- One pane at a time for master-detail and three-pane, with a back action.
- Primary action reachable at the bottom; bulk actions in a bottom bar; nothing pinned covers focus.
- Charts show the headline number first and the chart second; pivots collapse to a grouped list.
- Boards show one column with a switcher; calendars default to agenda or day.
- Forms take one column with labels above; long forms keep save pinned.
- Drag-only interactions get button alternatives, which also serve touch.

## Sources

- SAP Fiori: [when to use which floorplan](https://www.sap.com/design-system/fiori-design-web/v1-154/page-types/floorplans/when-to-use-which-floorplan),
  [list report](https://www.sap.com/design-system/fiori-design-web/v1-154/page-types/floorplans/list-report-floorplan-sap-fiori-element/usage),
  [overview page cards](https://www.sap.com/design-system/fiori-design-web/v1-151/page-types/floorplans/overview-page-ovp/overview-page-card/usage),
  [wizard](https://www.sap.com/design-system/fiori-design-web/v1-154/ui-elements/wizard/usage),
  [flexible column layout](https://www.sap.com/design-system/fiori-design-web/v1-136/page-types/page-layouts/flexible-column-layout/usage),
  [filter bar](https://www.sap.com/design-system/fiori-design-web/v1-148/ui-elements/filter-bar/usage),
  [approval app (v1.32)](https://experience.sap.com/fiori-design-web/v1-32/approval-app).
- Salesforce: [SLDS split view](https://spring-21.lightningdesignsystem.com/components/split-view),
  [SLDS layout guidelines](https://spring-20.lightningdesignsystem.com/guidelines/layout),
  [record page in App Builder](https://trailhead.salesforce.com/content/learn/modules/lightning_app_builder/lightning_app_builder_recordpage),
  [path](https://developer.salesforce.com/docs/component-library/bundle/lightning:path/documentation).
- Shopify Polaris: [resource index layout](https://polaris-react.shopify.com/patterns/resource-index-layout),
  [resource details layout](https://polaris.shopify.com/patterns/resource-details-layout),
  [index table](https://polaris-react.shopify.com/components/tables/index-table),
  [index filters](https://polaris-react.shopify.com/components/selection-and-input/index-filters),
  [migrating index filters](https://shopify.dev/docs/apps/build/app-home/migrate-from-polaris-react/index-filters).
- Microsoft: [model-driven form types](https://learn.microsoft.com/power-apps/maker/model-driven-apps/types-forms),
  [F&O form patterns](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/user-interface/select-form-pattern),
  [details transaction](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/user-interface/details-transaction-form-pattern),
  [filters and toolbar subpatterns](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/user-interface/filters-toolbar-subpattern),
  [Fluent 2 list](https://fluent2.microsoft.design/components/web/react/core/list/usage).
- Atlassian: [empty state](https://atlassian.design/components/empty-state).
- IBM Carbon: [data table](https://carbondesignsystem.com/components/data-table/usage/),
  [filtering](https://carbondesignsystem.com/patterns/filtering),
  [empty states](https://carbondesignsystem.com/patterns/empty-states-pattern/).
- AWS Cloudscape: [patterns](https://cloudscape.design/patterns),
  [split view](https://cloudscape.design/patterns/resource-management/view/split-view/),
  [details page](https://cloudscape.design/patterns/resource-management/details/details-page/),
  [single-page create](https://cloudscape.design/patterns/resource-management/create/single-page-create/).
- GOV.UK: [question pages](https://design-system.service.gov.uk/patterns/question-pages),
  [check answers](https://design-system.service.gov.uk/patterns/check-answers),
  [complete multiple tasks](https://design-system.service.gov.uk/patterns/complete-multiple-tasks),
  [addresses](https://design-system.service.gov.uk/patterns/addresses).
- Material 3: [canonical layouts](https://developer.android.com/design/ui/mobile/guides/layout-and-content/canonical-layouts).
- Ant Design Pro: [v4 getting started (template list)](https://v4-pro.ant.design/docs/getting-started),
  [data list spec](https://ant.design/docs/spec/data-list).
- Odoo: [Studio views](https://www.odoo.com/documentation/18.0/applications/studio/views.html),
  [point of sale use](https://www.odoo.com/documentation/19.0/applications/sales/point_of_sale/use.html),
  [restaurant features](https://www.odoo.com/documentation/18.0/applications/sales/point_of_sale/restaurant.html),
  [bank reconciliation](https://www.odoo.com/documentation/19.0/applications/finance/accounting/bank/reconciliation.html).
- Xero: [bank reconciliation redesign](https://blog.xero.com/product-updates/why-weve-updated-the-bank-reconciliation-design/).
- Accessibility: [What's new in WCAG 2.2](https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/),
  [WebAIM reflow](https://webaim.org/techniques/reflow/),
  [WAI responsive tables draft](https://w3c.github.io/wai-mobile-intro/mobile/responsive-tables),
  [under-engineered responsive tables](https://adrianroselli.com/2020/11/under-engineered-responsive-tables.html).
- Barcode: [MDN Barcode Detection API](https://developer.mozilla.org/docs/Web/API/Barcode_Detection_API),
  [caniuse BarcodeDetector](https://caniuse.com/mdn-api_barcodedetector).
