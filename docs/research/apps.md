# Canned apps

Status: research (2026-12-12).

This note surveys the canned apps of [business-blocks.md](../design/business-blocks.md): sixteen business apps and five
personal ones. For each it lists the usual feature set, the screens, the library subjects it takes, the logic, the setup
questions, the outside connections, the records it trades with other apps, what changes between organization forms, and
the scenarios its tests must cover. Feature sets come from the public documentation and feature pages of open-source
systems first (Akaunting, ERPNext and Frappe HR, Invoice Ninja, Dolibarr, Odoo, InvenTree, Saleor, Medusa, Vendure,
Twenty, Chatwoot, Zammad, Cal.com, Easy!Appointments, Snipe-IT, Plane, Mautic, Kimai, Lago, Documenso, DocuSeal,
OrangeHRM, Firefly III, Grocy, Mealie, Anki, Roundcube) and of commercial products for their feature lists only (Xero,
Gusto, Square, Shopify, Zendesk, HubSpot, Asana, Stripe). Nothing is copied: the lists below are our summaries, in our
terms. The library side was checked against `statenet/seed/4` (524 models, 158 logic modules, 169 bundles, 858
components) on 2026-12-12; model fields named below were read from the model files. Claims marked *(unverified)* rest on
one secondary source or on inference.

Conventions: a subject is named by its scope and subject (`business.invoice`); "covered" means a part exists in
`statenet/seed/4`; "missing" means no part exists. List, detail and form screens over any model come from
`universal.collection` (`tableList`, `cardList`, `recordPicker`, `bulkEdit`, `importExport`) and `universal.composed`
(`crudTable`, `masterDetail`, `formDialog`, `wizard`, `dashboardGrid`, `settingsPanel`), so they are not listed per app.
The forms are soleProprietor (solo), smallBusiness (small), enterprise, nonProfit, household, government and
researchGroup.

## Summary

| App | Subjects taken | Screens missing | Models missing | Connections | Priority |
|---|---|---|---|---|---|
| finance | accounting, invoice, payment, tax, budget, party, numbering, quantity | balance sheet, cash flow, quote, bills list, tax return, period close, expense capture | bankAccount, salesQuote, recurringSchedule, dunningLevel, taxReturn, postingRule, matchLink | bank feeds, payment provider, e-invoice network, tax rates, FX rates | 1 |
| inventory | inventory, product, place, procurement, identifier | receiving, transfer, valuation, scan, low-stock | stockLocation balance, lot, serial, transfer, unitConversion, cost layer | barcode (device), shipping, marketplace | 2 |
| purchasing | procurement, order, invoice, inventory, rule | receiving, three-way match, printable PO | goodsReceipt, receiptLine, matchResult | supplier e-invoice, catalog punch-out *(unverified)* | 3 |
| point of sale | retail.pointOfSale, retail.loyalty, product, pricing, payment, tax, inventory | register (sell), tender, open tickets, receipt print | receiptLine, tender, tip, discountLine, offlineQueue | card terminal, receipt printer, cash drawer | 4 |
| HR and payroll | humanResources, payroll, party, agreement, timePeriod, workEffort | shift roster, clock in/out, expenses, applicants, self-service | shift, attendance, expenseClaim, leavePolicy, accrual, applicant, benefitEnrolment | payroll provider, tax tables, identity (SCIM) | 5 |
| CRM | customerRelationship, party, contactMechanism, communication, event, tasks | activity log, quote builder, account hierarchy | activity, opportunityLine, salesQuote, leadScoreRule, territory | mail, calendar, telephony *(unverified)* | 6 |
| scheduling | event, calendar, product (services), party, payment | booking page, availability editor, resource calendar | bookableService, resource, availabilityRule, booking, cancellationPolicy | CalDAV, Google and Microsoft calendars, video links, payment | 7 |
| projects and tasks | project, workEffort, note, tag | cycle board, roadmap | cycle, checklistItem, projectTemplate | git hosting, calendar | 8 |
| time tracking | workEffort, invoice, professionalServices.rateCard | timer, approvals, utilization | runningTimer, timesheetPeriod, billingRate | calendar import *(unverified)* | 9 |
| ecommerce | product, pricing, order, retail.cart, shipment, payment, tax, retail.storefront | storefront home, customer account, shipping settings | shippingZone, shippingRate, customerAccount, giftCard, review | payment provider, shipping carriers, tax service, mail | 10 |
| helpdesk | support, communication, agreement (serviceLevel), document | macros, knowledge base, CSAT, rules | slaPolicy, macro, kbArticle, csatResponse, businessHours, routingRule | inbound mail, chat widget, messaging channels | 11 |
| documents and contracts | document, agreement, party, media | signing flow, obligation tracker, template fill | documentVersion, signatureRequest, signingEvent, obligation, template | e-signature, storage | 12 |
| subscriptions | subscription, invoice, payment, product, pricing | customer portal, dunning settings, plan change | subscriptionChange, coupon, invoiceSchedule, dunningAttempt | payment provider, usage events | 13 |
| marketing | marketing, party, communication, document | segment builder, email designer, journey canvas, forms | consent, emailTemplate, form, formSubmission, leadScore, journey | mail sending, ad platforms *(unverified)* | 14 |
| email and messaging | communication, party, note, tag | mail settings, folders, filters | mailbox, folder, mailRule, template, signature | JMAP, IMAP and SMTP (bridge), messaging providers | 15 |
| assets and maintenance | asset, workEffort, place, accounting | maintenance plan, work order, checkout | assetAssignment, maintenancePlan, workOrder, meter, depreciationSchedule, licenseSeat | barcode labels, IoT meters *(unverified)* | 16 |

## Apps

### finance
`business.app.finance`: bookkeeping, invoicing, bills, bank reconciliation, reports and tax.

1. **Core features.**
   - Small: customers and suppliers; sales invoices with lines, tax and due dates; quotes turned into invoices;
     recurring invoices; bills; payments applied to invoices (part or whole); bank accounts with imported statements;
     matching statement lines to payments and entries; a chart of accounts from a template; P&L, balance sheet, cash
     flow, aged receivables and payables; sales tax or VAT summary per period; reminders for overdue invoices
     ([Akaunting](https://akaunting.com/features), [Invoice Ninja](https://invoiceninja.com/?p=873),
     [Xero](https://www.xero.com/us/accounting-software/all-features/)).
   - Mid and enterprise: multi-currency with revaluation of open balances
     ([ERPNext](https://docs.frappe.io/erpnext/multi-currency-accounting.md)); payment terms split into instalments
     with early-payment discounts; dunning levels with fees
     ([ERPNext banking](https://docs.frappe.io/erpnext/banking-and-payments)); approval of bills; cost centres and
     projects on lines; period close and lock; budgets; audit trail; several companies; e-invoicing in EN 16931 formats.
2. **Screens.** Dashboard (`universal.screen.dashboard`); chart of accounts (`business.accounting.chartOfAccounts`);
   journal and ledger (`ledger`, `entryForm`); cash book for solo (`cashBook`); trial balance (`trialBalance`); income
   statement (`incomeStatement`); invoices list, card, printable, statement, aging (`business.invoice.*`); payments and
   apply-payment (`business.payment.*`); tax rates and summary (`business.tax.rateTable`, `taxSummary`); bank
   reconciliation (`business.accounting.bankReconciliation`); budget grid and variance (`business.budget.*`). Missing:
   balance sheet, cash flow statement, quotes (estimates), a bills screen (a list filtered to the `bill` subtype),
   recurring invoice settings, tax return per period, period close, expense capture from a receipt photo, bank accounts
   overview. Composed components needed: line-item editor with totals, reconciliation matcher (the existing screen is
   two side-by-side tables with no suggestions or split matches), statement report (account tree by period columns with
   drill-down), money summary footer.
3. **Models and subjects.** Takes `business.accounting`, `business.invoice`, `business.payment`, `business.tax`,
   `business.budget`, `common.party`, `universal.numbering`, `universal.quantity`. Spot checks:
   `bankStatementLine` has only `date, description, amount, matched, reconciled`: it needs `bankAccount →`,
   `reference`, `counterparty`, `balanceAfter`, `importBatch` and a link to what it matched. Bank accounts exist only as
   the three-value reference `business.accounting.cashAccount` (bank, cash, card); a `bankAccount` model (name,
   institution, currency, ledger account, last import; numbers on the authority only) is missing. `invoice` has
   `total, paid, balance` but no `subtotal`, `taxTotal`, `paymentTerm →`, `sourceQuote →` or `dunningLevel`. Missing
   models: `salesQuote` (`business.pricing.priceQuote` is a price simulation, `business.procurement.quote` is a
   supplier's), recurring invoice schedule (the `recurrence` object type exists in `universal.timePeriod`), dunning
   level, tax return (a period's filed totals; `business.tax.taxTotal` is a summary), posting rule (which account each
   document posts to), credit note application.
4. **Logic.** Exists: invoice machine draft → issued → partiallyPaid → paid / overdue / void with `balanceFromPaid`,
   `paidInFull`, `noEditIssued`; payment machine pending → authorized → captured → settled / failed / refunded; journal
   entry draft → posted → reversed with `balanced`, `periodClosed`; `taxOnTaxable`, `exemptionValid`; `gapless`
   numbering. Missing: a rule that moves an issued invoice to overdue on its due date; aging bucket compute (the field
   exists, no rule fills it); dunning rule (level by days overdue, fee, letter); posting rules that write journal
   entries from invoices, bills and payments (the lens `invoice → accounting` exists, nothing runs it); a match compute
   (amount, date window, reference) for reconciliation; balance sheet and cash flow computes; FX revaluation; quote
   machine draft → sent → accepted / declined / expired.
5. **Setup questions.** Cash or accrual basis; fiscal year start; base currency and other currencies; tax registration
   (none, sales tax with nexus states, VAT with number and filing period); prices with or without tax; invoice
   numbering (prefix, reset yearly, gapless where the jurisdiction requires); payment terms default; chart of accounts
   template by jurisdiction; opening balances date; whether bills need approval and above what amount.
6. **Connections.**
   - Bank feeds: Plaid in the US, PSD2 aggregators such as GoCardless Bank Account Data in Europe
     ([comparison](https://openbankingtracker.com/api-aggregators/gocardless/vs/plaid)); files as the open fallback:
     ISO 20022 camt.053 and OFX
     ([NetSuite parsers](https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1508961121.html),
     [iso2ofx](https://github.com/maptiler/iso2ofx)). File import needs no connection and works for every form.
   - Payment provider: online payment links on invoices (Stripe, PayPal, GoCardless and others, as Invoice Ninja
     offers).
   - E-invoicing: EN 16931 in UBL or CII, Peppol BIS Billing 3.0 through an access point, Factur-X and ZUGFeRD as PDF
     with XML ([ecosio](https://ecosio.com/en/blog/e-invoicing-standards-semantics-vs-syntax/)); mandates start in
     France (2026 to 2027), Germany (2025 to 2028) and others *(dates from vendor blogs, check official sources)*.
     The PDF side can come from stateui-folio-like writers; the XML is a document screen export.
   - Tax rates: rate services (Stripe Tax, TaxJar, Avalara AvaTax) for US address-level rates and nexus tracking
     ([TaxJar](https://www.taxjar.com/),
     [Stripe guide](https://stripe.com/guides/introduction-to-us-sales-tax-and-economic-nexus));
     owner-kept rate tables elsewhere.
   - FX rates: a daily rate source into `universal.quantity.exchangeRate` (ECB reference rates are the open option
     *(unverified)*).
7. **Links.** In: sales orders and POS sales (invoice or cash receipt), purchase orders and receipts (bills), time
   entries and usage records (invoice lines), pay runs (journal entries), asset purchases and depreciation, donations
   (fund ledger). Out: paid status to orders and subscriptions, overdue status to CRM and subscriptions (past due).
8. **Scale.** Solo and household: `cashBook` with categories, one currency, no approvals. Small: general ledger,
   invoices, bills, reconciliation. Enterprise: cost centres, approvals, multi-currency, period close, several
   entities. nonProfit and government: `fundLedger` with fund on every line, appropriation and encumbrance for
   government. Moving down hides ledger accounts behind categories (the lens `cashBook → generalLedger` runs back as a
   category map), hides currencies other than the base (amounts kept), hides cost centres and approvals; posted entries
   stay.
9. **Testing.** A partial payment leaves the right balance and status partiallyPaid; overpayment is refused or held
   as credit; an issued invoice cannot be edited; a void invoice keeps its number (gapless); debits equal credits on
   every posting; posting into a closed period is refused; a credit note reduces the balance; a statement line matches
   one payment, then a split match of one line to two invoices; aging buckets move at day 31, 61, 91; tax on a mixed
   rate invoice; a foreign-currency invoice paid at a different rate books the exchange difference; the cash book to
   ledger lens round-trips.

### inventory
`business.app.inventory`: stock levels, movements, counts and reorder.

1. **Core features.**
   - Small: products with on-hand quantity; receipts, sales and adjustments as movements; low-stock alerts at a reorder
     point; stock counts with differences; search and barcode lookup.
   - Mid and enterprise: nested locations and bins; lots with expiry and serial numbers traced through builds and sales;
     transfers between locations; valuation (FIFO or average) feeding the ledger; units of measure with conversions;
     kits and assembly; reservations against orders ([InvenTree](https://inventree.org/functions),
     [InvenTree docs](https://docs.inventree.org/en/latest/)); routing orders to the location that has stock
     ([Shopify](https://help.shopify.com/en/manual/fulfillment/features-overview)).
2. **Screens.** Stock list and tile (`business.inventory.stockList`, `stockTile`); movement ledger (`movementLedger`);
   count sheet (`countSheet`); warehouse floor (`warehouseFloor`); products and catalog (`business.product.*`); place
   tree (`common.place.placeTree`). Missing: receiving against a purchase order, transfer form, valuation report,
   low-stock dashboard, lot and serial trace, scan screen. Components: barcode scan field (the `camera` atom exists; a
   decode composite does not), quantity keypad, location picker (tree select exists).
3. **Models and subjects.** Takes `business.inventory`, `business.product`, `common.place`, `business.procurement`,
   `universal.identifier` (GTIN). Spot checks: `inventoryItem` holds `onHand, reorderPoint, reorderQuantity` per
   product; `enterpriseInventoryItem` adds `place, bin, lot, serial`; `movement` has `quantity, reason, at, source` and
   no `unitCost` or `place`. Missing: `transfer` (from, to, lines, status), `lot` (number, expiry, supplier lot),
   serial as its own record, cost layer for valuation, unit conversion per product (case of 12), reservation.
4. **Logic.** Exists: `onHand` kept from movements, `belowReorder`, `noNegativeStock`, count `difference`. Missing: the
   rule that raises a requisition when stock falls below the reorder point (the flag is set, nothing is raised);
   valuation compute; expiry alert; transfer machine draft → inTransit → received; the job that takes an order's
   quantities off once (named in the library doc, not in the logic).
5. **Setup questions.** Track stock per location or one total; lots, serials or neither; negative stock allowed;
   valuation method; default reorder rule (min and max, or days of cover); units of measure in use.
6. **Connections.** Barcode scanning is a device capability, not a service. Shipping carriers for outbound (see
   ecommerce). Marketplace stock sync *(unverified, out of scope for a first version)*.
7. **Links.** In: purchase receipts, sales orders and POS sales, production output, returns. Out: requisitions to
   purchasing, valuation postings to finance, availability to ecommerce and POS.
8. **Scale.** Solo and small: one quantity per product. Enterprise: locations, bins, lots, serials, valuation.
   Household: the pantry and home inventory (personal apps). Moving down sums per-location balances into one
   quantity and hides bins, lots and serials; the movements keep them.
9. **Testing.** On hand equals the sum of movements; a sale below zero is refused when negative stock is off; a count
   writes an adjustment for the difference; falling below the reorder point raises one requisition, not one per
   movement; a transfer leaves the total unchanged; an order's quantities come off once even if its status changes
   twice; FIFO cost of a sale after two receipts at different costs.

### purchasing
`business.app.purchasing`: requisitions, quotes, purchase orders, receiving and bills.

1. **Core features.**
   - Small: suppliers with their products and costs; purchase orders sent by mail; receiving in full or part; bills
     from orders.
   - Mid and enterprise: requisitions with approval levels by amount; requests for quotes and comparison; three-step
     approval of orders ([Dolibarr](https://wiki.dolibarr.org/index.php/Module_Purchase_Orders)); supplier proposals
     ([Dolibarr modules](https://wiki.dolibarr.org/index.php/What_Dolibarr_Do)); three-way match of order, receipt and
     bill; blanket agreements; supplier scorecards.
2. **Screens.** Requisitions and form (`business.procurement.requisitions`, `requisitionForm`); quote comparison
   (`quoteComparison`); supplier card and scorecard (`supplierCard`, `supplierScorecard`); orders board
   (`business.order.ordersBoard`); approval inbox (`universal.rule.approvalInbox`). Missing: receiving screen, three-way
   match view, printable purchase order (a document screen). Components: line-item editor, approval panel, match table.
3. **Models and subjects.** Takes `business.procurement`, `business.order` (purchaseOrder), `business.invoice` (bill),
   `business.inventory`, `universal.rule`. `enterpriseOrder` adds `approvalRequired, approver, backOrdered,
   costCenter`. Missing: `goodsReceipt` and `receiptLine` (ordered, received, rejected), match result per line.
4. **Logic.** Exists: purchase machine draft → approved → sent → received / cancelled; requisition machine with the
   `requisitionApprover` table; `bestQuote`; the approval machine of `universal.rule` with `approvalLevel`. Missing:
   partial receipt state (partiallyReceived), three-way match rule with a tolerance, the lens `requisition → order`
   run as a flow.
5. **Setup questions.** Approvals on or off and amount thresholds; who approves; receive before bill or bill on order;
   match tolerance percent; default delivery place.
6. **Connections.** Supplier e-invoices through the same e-invoice network as finance; order by mail; catalog
   punch-out *(unverified, enterprise only)*.
7. **Links.** In: requisitions from inventory reorder rules, assets and projects. Out: receipts to inventory, bills to
   finance, costs to projects.
8. **Scale.** Solo: an order is a note to a supplier and a bill. Small: orders and receiving. Enterprise and
   government: requisitions, approvals, quotes, encumbrance (government budget). Moving down hides requisitions and
   approval fields; open approvals stay recorded.
9. **Testing.** An order above the threshold cannot be sent before approval; a partial receipt leaves the order open
   with the remaining quantity; a bill over the received quantity fails the match beyond the tolerance; the best quote
   is the lowest total within validity.

### point of sale
`business.app.pointOfSale`: selling at a counter or table.

1. **Core features.**
   - Small: product tiles and search; a basket with quantity and discount; cash and card tenders, split across tenders;
     receipts printed or sent; refunds; opening float and end-of-day cash count with over or short; tips
     ([Square](https://squareup.com/us/en/point-of-sale/restaurants/features),
     [Odoo POS](https://ODOO.com/app/point-of-sale-features)).
   - Mid and enterprise: offline sales synced later (Square holds offline card payments for 24 hours); open tickets and
     table service; kitchen display or printer by category
     ([Odoo restaurant](https://odoo.com/app/point-of-sale-restaurant-features));
     loyalty points; several registers and stores; staff permissions for voids and discounts; tip pooling.
2. **Screens.** Receipts list (`industry.retail.pointOfSale.receiptList`); sales dashboard (`salesDashboard`); till
   close (`tillClose`); loyalty member card (`industry.retail.loyalty.memberCard`); tables
   (`industry.hospitality.dining` screens). Missing: the register itself (tiles, basket, keypad), the tender screen,
   open tickets, receipt document, kitchen ticket view, register open. Components: POS keypad, product tile grid,
   basket with line actions, tender splitter, table floor plan (the `common.place.floorPlan` screen exists as an image
   with pins).
3. **Models and subjects.** Takes `industry.retail.pointOfSale`, `industry.retail.loyalty`, `business.product`,
   `business.pricing`, `business.payment`, `business.tax`, `business.inventory`. Spot check: `saleReceipt` has
   `items` as one field, a single `tender` and `cardLast4`; missing `receiptLine` (product, quantity, price, discount,
   tax), `tender` lines (method, amount, tip), refund receipt linking to the original, open ticket (table, covers,
   server), kitchen ticket.
4. **Logic.** Exists: register machine, till session open → closed → reconciled, `difference` from counted cash,
   `receiptUnique`, `taxWithinTotal`, loyalty balance rules. Missing: receipt totals from lines, tender sum equals
   total, change due, refund cannot exceed original, void needs a manager role, points earned per amount.
5. **Setup questions.** Retail or table service; tax included in prices; tenders accepted; tips on or off and
   suggested percentages; receipt by print, mail or both; one register or several; loyalty on or off.
6. **Connections.** Card terminal (Stripe Terminal has a JavaScript SDK for smart readers in a web POS
   ([Stripe Terminal](https://docs.stripe.com/terminal/designing-integration))); receipt printer and cash drawer
   (ESC/POS is the common printer command set *(unverified, no source found)*); both are device connections, not
   request effects, and need a design of their own.
7. **Links.** Out: sales to finance (daily summary or per receipt), movements to inventory, points to loyalty. In:
   products and prices, stock levels.
8. **Scale.** Solo: one register, cash and card. Small: tips, refunds, loyalty. Enterprise: stores, registers,
   permissions, offline. Moving down hides registers other than the default; receipts keep their register.
9. **Testing.** A split tender of cash and card settles the total and gives the right change; a refund of one line
   writes a return movement; the till difference equals counted minus float plus cash taken; tax is inside the total;
   an offline sale replays once.

### HR and payroll
`business.app.people`: staff records, leave, time, onboarding, reviews, pay.

1. **Core features.**
   - Small: employee records; leave requests and balances; holiday calendars; onboarding checklist; pay runs with gross,
     deductions and net; payslips; contractor payments ([OrangeHRM](https://sourceforge.net/projects/orangehrm/),
     [Frappe HR](https://docs.frappe.io/hr/introduction)).
   - Mid and enterprise: shifts and attendance with check-in; expense claims and advances with multi-level approval;
     salary structures and tax slabs; off-cycle pay; recruitment pipeline; performance reviews; benefits
     ([Frappe HR](https://docs.frappe.io/hr/introduction), [Gusto](https://gusto.com/product/payroll/features)).
2. **Screens.** Staff directory, employee card, reporting chart (`business.humanResources.*`); leave calendar;
   onboarding wizard; review form; pay run wizard, pay runs, payslip view (`business.payroll.*`); timesheet
   (`business.workEffort.timesheet`). Missing: shift roster, clock in and out, expense claim with receipt, applicant
   pipeline (can reuse the pipeline board pattern), employee self-service home. Components: resource calendar (staff by
   day), weekly hours editor, receipt capture.
3. **Models and subjects.** Takes `business.humanResources`, `business.payroll`, `common.party`, `common.agreement`
   (employment), `universal.timePeriod`, `business.workEffort`. `employee` has `leaveBalance` as a number. Missing:
   `shift`, `attendance`, `expenseClaim` and lines, `leavePolicy` and `accrual`, `applicant` and `jobOpening`,
   `benefitEnrolment`, tax withholding table (owner data by jurisdiction).
4. **Logic.** Exists: leave machine submitted → approved / rejected → taken; onboarding steps; `leaveBalance`,
   `notOwnManager`; pay run draft → calculated → approved → paid with `netFromGross`, `noChangeWhenPaid`. Missing:
   accrual per period; leave overlapping a holiday; expense approval; overtime compute; pay run to journal entry flow
   (the lens exists).
5. **Setup questions.** Employees, contractors or both; pay frequency; leave types and yearly allowance; work week and
   holiday calendar; run payroll here or with a provider; expense approval levels.
6. **Connections.** Payroll provider for tax filing and payment (Gusto files and pays federal, state and local taxes
   per run, per its feature page); SCIM for enterprise provisioning (exists in `common.identity`).
7. **Links.** In: time entries (hours for pay), assets assigned to an employee. Out: pay runs to finance, staff to
   scheduling (who can be booked), roles to the business's groups.
8. **Scale.** Solo: contractors only. Small: employees and leave. Enterprise: positions, grades, reviews, shifts.
   nonProfit: volunteers. Moving down hides positions, grades and reviews; records stay.
9. **Testing.** Leave beyond the balance is refused; an approved leave reduces the balance once; net equals gross
   less deductions; a paid pay run cannot change; a manager cannot approve their own leave.

### CRM
`business.app.crm`: contacts, companies, leads, deals and activities.

1. **Core features.**
   - Small: people and companies; deals on a pipeline board with custom stages; tasks and notes; mail and calendar
     synced onto records; meeting links; import
     ([Twenty](https://docs.twenty.com/user-guide/getting-started/what-is-twenty),
     [HubSpot](https://hubspot.com/products/crm/free)).
   - Mid and enterprise: workflows on record changes, schedules or webhooks; lead scoring; quotes; territories and
     teams; permissions by role; duplicate merge; custom objects.
2. **Screens.** Pipeline board, deal card, customer card and overview, funnel chart, lead list
   (`business.customerRelationship.*`); contact timeline (`common.communication.contactTimeline`); merge wizard
   (`common.party.mergeWizard`); directory and person card (`common.party.*`). Missing: activity log entry (log a call
   or meeting fast), quote builder, account hierarchy view. Components: kanban with stage totals (the board composite
   exists; stage totals and weighted values are not shown), activity composer.
3. **Models and subjects.** Takes `business.customerRelationship`, `common.party`, `universal.contactMechanism`,
   `common.communication`, `common.event`, `personal.tasks` or `business.workEffort`. Missing: `activity` (a logged
   call, meeting or mail tied to a deal; `communication` can serve with `about`), `opportunityLine` (products on a
   deal), `salesQuote` (shared with finance), `territory`, lead score rule.
4. **Logic.** Exists: lead machine, opportunity machine, weighted value, won is certain, lost is nothing. Missing:
   `possibleDuplicate` (named in the library doc, not built), lead to customer conversion flow (the lens exists),
   follow-up due rule, score compute.
5. **Setup questions.** Pipeline stages and probabilities; lead sources; sell to people, companies or both; sync mail
   and calendar or not; currency.
6. **Connections.** Mail (see email) and calendar (see scheduling) to log activities; telephony click-to-call
   *(unverified)*.
7. **Links.** Out: won deal to a sales order or quote, customer to finance. In: invoices, cases, orders and
   bookings shown on the customer overview.
8. **Scale.** Solo: contacts and one pipeline. Small: companies, tasks. Enterprise: territories, teams, scoring.
   nonProfit: donors through `business.fundraising`. Moving down hides territories and extra pipelines.
9. **Testing.** Weighted pipeline equals amount times probability summed; a won deal sets probability to 100 and
   creates one order; merging two duplicates keeps both histories.

### scheduling
`business.app.scheduling`: bookable services, availability and appointments.

1. **Core features.**
   - Small: services with duration and price; working hours and breaks per provider; a public booking page; customers
     book, move or cancel within rules; reminders; sync with the provider's calendar to avoid double booking
     ([Easy!Appointments](https://easyappointments.org/features/),
     [Cal.com](https://website.cal.com/resources/features)).
   - Mid and enterprise: round-robin and collective bookings, routing forms, resources such as rooms, deposits or
     prepayment, buffers and minimum notice, team pages.
2. **Screens.** Calendar, agenda, invite, RSVP card (`common.event.*`); week and month views (`personal.calendar.*`);
   booking pattern (`universal.screen.booking`); recurrence editor (`universal.timePeriod.recurrenceEditor`). Missing:
   availability editor (weekly hours plus exceptions), public booking page with slot choice, provider day view across
   resources, booking confirmation and reschedule pages. Components: availability slot picker, weekly hours editor,
   resource calendar.
3. **Models and subjects.** Takes `common.event`, `personal.calendar` (or a business variant), `business.product`
   (service subtype), `common.party`, `business.payment`. `personal.calendar.availability` holds `weekday, from, to`
   without an owner or resource. Missing: `bookableService` (duration, buffer, notice, price), `resource` (a staff
   member, room or equipment with availability), `availabilityRule`, `booking` (service, resource, customer, status,
   source), `cancellationPolicy`.
4. **Logic.** Exists: event machine planned → confirmed → held / cancelled / postponed. Missing: `noDoubleBooking`
   and `conflicts` (named in the library doc, not built), `freeSlots` compute (named under `personal.calendar`, not
   built), reminder rule, no-show state, round-robin assignment.
5. **Setup questions.** Services and durations; who is bookable; working hours and time zone; minimum notice and
   cancellation window; payment at booking; reminder timing.
6. **Connections.** CalDAV (RFC 4791) for open calendar servers, Google Calendar and Microsoft Graph for the common
   providers, video meeting links. CalDAV needs the WebDAV methods PROPFIND and REPORT, which the connection model's
   `httpMethod` set (get, post, put, patch, delete) lacks.
7. **Links.** Out: booking to an invoice or payment, to CRM activity, to HR hours. In: staff from HR, services from
   products.
8. **Scale.** Solo: one provider. Small: several staff and services. Enterprise: resources, routing, teams. Household:
   the family calendar. Moving down hides resources other than the owner; bookings keep theirs.
9. **Testing.** A slot taken by a booking or a synced busy event is not offered; a booking inside the notice window is
   refused; a time zone change moves the shown slot, not the stored instant; cancelling inside the window keeps the fee.

### projects and tasks
`business.app.projects`: projects, tasks, milestones and boards.

1. **Core features.**
   - Small: projects with tasks, assignees, due dates, comments and attachments; list, board and calendar views;
     milestones.
   - Mid and enterprise: sprints or cycles with burn-down; modules; dependencies and Gantt; portfolios; workload;
     goals; rules; intake forms; approvals ([Plane](https://GITHUB.COM/makeplane/plane),
     [Asana](https://help.asana.com/s/article/all-asana-features)).
2. **Screens.** Portfolio, project overview, card, risk matrix, milestone timeline (`business.project.*`); task board
   and card, Gantt, timesheet, workload chart (`business.workEffort.*`); notes thread (`universal.note.notesThread`).
   Missing: cycle board with burn-down, my-work home. Coverage is the best of any app.
3. **Models and subjects.** Takes `business.project`, `business.workEffort`, `universal.note`, `universal.tag`.
   Missing: `cycle` (period, scope, done), checklist items, project templates.
4. **Logic.** Exists: project machine, work machine, critical path rules and the `criticalWork` table, risk score,
   `overBudget`, `noCycle`. Missing: cycle roll-over of open tasks, roll-up of progress from tasks.
5. **Setup questions.** Board, list or Gantt first; cycles on or off; time tracking on or off; task statuses.
6. **Connections.** Git hosting issue sync (Plane syncs GitHub issues); calendar feed of due dates.
7. **Links.** In: deals won, support issues, punch items. Out: time entries to invoices, costs to finance.
8. **Scale.** Solo: a project is a task list. Enterprise: portfolios, cycles, dependencies. Household: shared chores
   through `personal.tasks`. Moving down hides dependencies and portfolios.
9. **Testing.** A task cannot depend on itself through a chain; the critical path changes when a duration changes;
   closing a cycle moves open tasks to the next.

### time tracking
`business.app.time`: hours against work, approval and billing.

1. **Core features.**
   - Small: a start and stop timer and manual entries; projects and activities; billable flag; rates; export; invoice
     from hours ([Kimai](https://www.kimai.org/en/)).
   - Mid and enterprise: rates per user, project and activity; budgets in money and time; weekly approval; utilization;
     e-invoices from hours (Kimai writes EN 16931 formats).
2. **Screens.** Timesheet (`business.workEffort.timesheet`); legal time entries (`industry.legal.timeBilling.*`);
   utilization (`industry.professionalServices.utilization`). Missing: timer, approval list, unbilled hours to invoice.
   Components: timer, week grid with totals (the timesheet exists; inline totals per day are needed).
3. **Models and subjects.** Takes `business.workEffort`, `business.invoice`, `industry.professionalServices.rateCard`.
   `timeEntry` has `hours, billable, note`; missing `startedAt` and `stoppedAt` (a running entry), `rate`,
   `invoiceItem →`, `approvalStatus`, timesheet period.
4. **Logic.** Exists: hours roll-up. Missing: one running timer per person, approval machine on a week, billed
   entries locked, rate lookup by precedence.
5. **Setup questions.** Billable by default; rate source; approval on or off; rounding (6, 15 minutes).
6. **Connections.** None required; calendar import of meetings as entries *(unverified)*.
7. **Links.** Out: invoice lines to finance, hours to payroll. In: tasks from projects, matters from legal.
8. **Scale.** Solo: timer and invoice. Enterprise: approval, utilization. Moving down hides approval states.
9. **Testing.** A second timer stops the first; a billed entry cannot change; rounding is applied once at invoicing.

### ecommerce
`business.app.ecommerce`: storefront, cart, checkout, orders and fulfilment.

1. **Core features.**
   - Small: catalog with photos and categories; cart; checkout with address, shipping choice, tax and payment;
     confirmation mail; order list and fulfilment with tracking; discount codes; abandoned checkout reminders
     ([Shopify recovery](https://apps.shopify.com/built-in-features/abandoned-checkout-recovery)); returns.
   - Mid and enterprise: variants; flat, weight or price-based shipping rates by zone and live carrier rates
     ([Shopify](https://help.shopify.com/en/manual/fulfillment/features-overview)); channels per currency, region or
     storefront
     ([Saleor and others](https://www.pkgpulse.com/guides/medusa-vs-saleor-vs-vendure-headless-ecommerce-2026));
     multi-location routing and split shipments; gift cards; reviews; B2B price lists.
2. **Screens.** Product grid and detail patterns (`universal.screen.productGrid`, `productDetail`); bag and checkout
   (`universal.screen.bagAndCheckout`, `business.order.bag`, `checkoutWizard`, `confirmation`); order timeline, orders
   board, returns form (`business.order.*`); cart views (`industry.retail.cart.*`); pick and pack, tracking
   (`business.shipment.*`); promotion editor (`business.pricing.promotionEditor`); store locator. Missing: storefront
   home (the `marketing` and `magazine` patterns fit), search results with facets (`facetFilter` exists), customer
   account (orders, addresses), shipping settings, abandoned carts list. Components: variant picker, shipping rate
   chooser.
3. **Models and subjects.** Takes `business.product`, `business.pricing`, `business.order`, `industry.retail.cart`,
   `business.shipment`, `business.payment`, `business.tax`, `industry.retail.storefront`. Missing: `shippingZone` and
   `shippingRate`, `customerAccount` (an `identity.account` for shoppers, with address book), `giftCard`, `review`,
   `wishlist` for business (only `personal.collections.wish` exists).
4. **Logic.** Exists: sales machine draft → placed → paid → packed → shipped → delivered / cancelled / returned; order
   totals; cart machine and totals; shipment machine. Missing: `stockAvailable` (named in the doc, not built),
   promotion code application, shipping rate choice, abandoned cart rule, tax on the cart.
5. **Setup questions.** What is sold (goods, digital, services); ship where; shipping rate kind; tax handling;
   payment methods; guest checkout; returns window.
6. **Connections.** Payment provider (card, wallets); shipping carriers through an aggregator (EasyPost, Shippo: rates,
   labels, tracking webhooks ([AfterShip comparison](https://www.aftership.com/blog/easypost-vs-shippo))); tax service;
   transactional mail. Tracking updates arrive as webhooks, which need an inbound endpoint the library does not model.
7. **Links.** Out: order to inventory movement and finance invoice and payment; shipment to tracking; customer to CRM.
   In: stock levels, prices.
8. **Scale.** Solo: a store order paid at checkout, flat rate shipping. Enterprise: channels, back orders, partial
   shipments, approvals (B2B). Moving down hides channels and variants (variants collapse to the parent product's
   price, records kept).
9. **Testing.** Checkout of a cart creates one order with the cart's totals; a code past its date is refused; paying
   moves the order to paid once; a partial shipment leaves the rest open; a return restocks.

### helpdesk
`business.app.helpdesk`: support cases across channels.

1. **Core features.**
   - Small: a shared inbox of cases from mail and a web form; assignment; public replies and internal notes; saved
     replies; statuses; a customer view of their cases ([Chatwoot](https://www.chatwoot.com/features)).
   - Mid and enterprise: SLA targets with business hours; triggers on change and automations on time; macros; views;
     knowledge base; CSAT surveys; chat and messaging channels ([Zammad](https://zammad.com/en/product),
     [Zendesk glossary](https://support.zendesk.com/hc/en-us/articles/4408883411354-Zendesk-glossary)).
2. **Screens.** Case queue, case card, thread, SLA dashboard, feedback board and form (`business.support.*`); composer
   (`common.communication.composer`); document reader for articles (`common.document.reader`). Missing: macro and saved
   reply manager, knowledge base home with search, CSAT results, rules editor (the decision table editor is a start),
   customer portal. Components: thread view with internal notes, composer with saved replies, rule builder.
3. **Models and subjects.** Takes `business.support`, `common.communication`, `common.agreement` (serviceLevel),
   `common.document`. `supportCase` has `dueBy, slaBreached`. Missing: `slaPolicy` (targets by priority), `macro`,
   `kbArticle` (a document subtype with category and audience), `csatResponse`, business hours (a
   `universal.timePeriod.calendar` with exceptions can serve), routing rule.
4. **Logic.** Exists: case machine new → open → pending → resolved → closed with reopen; feedback machine; `slaBreach`;
   `urgentNeedsAssignee`. Missing: first response timer, due date from policy and business hours, auto-close resolved
   after days, round-robin assignment, CSAT sent on resolve.
5. **Setup questions.** Channels; business hours; SLA targets; teams and categories; customer portal on or off.
6. **Connections.** Inbound mail to cases (see email); chat widget; messaging providers (WhatsApp, SMS) *(unverified
   which are open)*.
7. **Links.** In: customers from CRM, orders for context. Out: bugs to projects, credits to finance.
8. **Scale.** Solo: one inbox. Small: assignment and saved replies. Enterprise: SLAs, rules, portal. Government:
   `industry.publicSector.caseManagement`. Moving down hides SLA fields and rules.
9. **Testing.** Due time skips non-business hours; a reply from the customer reopens a pending case; breaching the
   target sets `slaBreached` once.

### documents and contracts
`business.app.documents`: documents, templates, signing and contract terms.

1. **Core features.**
   - Small: a document library with folders and tags; versions; templates; send for signature with sequential or
     parallel signers; signed copy with an audit log ([Documenso](https://github.com/documenso/documenso/),
     [comparison](https://dev.to/selfhostingsh/documenso-vs-docuseal-29jm)); renewal reminders.
   - Mid and enterprise: contract terms and obligations; approval before sending; clause library; reporting on
     renewals; retention.
2. **Screens.** Library, editor, reader, outline, compare, card (`common.document.*`); agreements list, term table,
   signature panel, renewal calendar (`common.agreement.*`); letter and report pages (`universal.docs.*`). Missing:
   signing flow (recipient order, fields, status), obligation tracker, template fill. Components: signature capture
   (the `paint-field` molecule can draw one), recipient order list, merge field picker.
3. **Models and subjects.** Takes `common.document`, `common.agreement`, `common.party`, `common.media`. The model set
   is `document, section, sectionWithDocument`: `documentVersion` and `documentRelation` (named in the library doc)
   are missing. `agreementParty` has `role, name, signedOn`. Missing: `signatureRequest` and `signingEvent` (who,
   when, from where, document hash), `obligation`, `template` with merge fields.
4. **Logic.** Exists: document machine, agreement machine. Missing: `renewalNotice` (named, not built), signing order,
   a signed document is immutable.
5. **Setup questions.** Signing here or with a provider; approval before sending; renewal notice days.
6. **Connections.** E-signature provider (Documenso and DocuSeal are open-source and self-hostable); file storage.
7. **Links.** In: employment agreements from HR, quotes from finance, leases from real estate. Out: signed status to
   the record that asked.
8. **Scale.** Solo: documents and signing. Enterprise: approvals, obligations, retention. Household:
   `personal.records`. Moving down hides approvals.
9. **Testing.** A signed document cannot change; the second signer cannot sign before the first in sequential order;
   the renewal notice fires once at the notice date.

### subscriptions and billing
`business.app.subscriptions`: plans, recurring billing, usage and dunning.

1. **Core features.**
   - Small: plans with interval and price; trials; recurring invoices and automatic charge; cancellation; customer
     self-service ([Stripe Billing](https://stripe.com/au/billing/features)).
   - Mid and enterprise: usage metering and overage, coupons, prepaid credits ([Lago](https://GitHub.com/getlago/lago));
     proration on plan change; scheduled changes; retries and dunning
     ([Stripe Smart Retries](https://docs.stripe.com/billing/revenue-recovery/smart-retries)).
2. **Screens.** Plan comparison and card, billing overview, subscriptions list, usage chart (`business.subscription.*`).
   Missing: customer portal (change plan, payment method, cancel), dunning settings, plan change preview.
3. **Models and subjects.** Takes `business.subscription`, `business.invoice`, `business.payment`, `business.product`,
   `business.pricing`. Missing: `subscriptionChange` (from plan, to plan, effective, proration), `coupon`, invoice
   schedule, `dunningAttempt`.
4. **Logic.** Exists: machine trialing → active → pastDue → canceled; `overage`; `allowanceExhausted`. Missing:
   paused state; renewal that writes an invoice each period (the lens `usageRecord → invoiceItem` exists); proration;
   retry schedule then the final action (cancel or pause).
5. **Setup questions.** Billing in advance or arrears; trial length; proration on or off; retry count and end action.
6. **Connections.** Payment provider; usage events from the owner's own apps.
7. **Links.** Out: invoices and payments to finance. In: customers from CRM.
8. **Scale.** Solo: fixed plans. Enterprise: usage, contracts. Moving down hides usage meters; records stay.
9. **Testing.** An upgrade mid-period charges the prorated difference; a failed charge moves to pastDue then canceled
   after the last retry; usage over the allowance creates one overage line.

### marketing
`business.app.marketing`: segments, campaigns, mail, forms and scoring.

1. **Core features.**
   - Small: lists and segments by attribute; mail campaigns with a builder and broadcasts; sign-up forms; consent and
     unsubscribe; results.
   - Mid and enterprise: journey builder with decisions and actions; lead scoring from behaviour; landing pages; A/B
     tests; suppression segments ([Mautic](https://mautic.org/features),
     [Mautic docs](https://docs.mautic.org/en/7.0/overview/overview.html)).
2. **Screens.** Campaigns list, calendar, results, segments (`business.marketing.*`). Missing: segment builder, mail
   designer (the document editor is a start), form builder, journey canvas. Components: rule builder, journey canvas
   (the `drawing` and `connector` components can carry it), mail preview at phone and desktop width.
3. **Models and subjects.** Takes `business.marketing`, `common.party`, `common.communication`, `common.document`.
   `segment` has `rule` as one field; `campaignResponse` has `kind`. Missing: `consent` (purpose, granted, withdrawn,
   source; `common.agreement` has a consent subtype in the library doc, but the `agreementType` reference lacks it),
   `emailTemplate`, `form` and `formSubmission`, `leadScore`, `journey`.
4. **Logic.** Exists: campaign machine, response rate. Missing: consent required before sending, unsubscribe stops all
   sends, segment evaluation, score points.
5. **Setup questions.** Double opt-in; sending domain; default consent purposes.
6. **Connections.** Mail sending service (SMTP or a provider API with bounce webhooks); ad platforms *(unverified)*.
7. **Links.** Out: leads to CRM. In: customers and orders for segments.
8. **Scale.** Solo: one list and broadcasts. Enterprise: journeys and scoring. nonProfit: donor appeals. Moving down
   hides journeys.
9. **Testing.** A contact without consent is never sent; an unsubscribe mid-journey stops later steps.

### email and messaging
`business.app.mail`: mailboxes, threads, composing and filters.

1. **Core features.**
   - Small: connect a mailbox; threads; read, reply, forward; attachments; search; contacts; signatures; folders or
     labels.
   - Mid and enterprise: shared mailboxes; server-side filters (Sieve, managed through ManageSieve as Roundcube does
     ([Kolab guide][kolab-sieve])); templates; delegation; retention.
2. **Screens.** Inbox, thread view, composer, contact timeline (`common.communication.*`); three-pane pattern
   (`universal.screen.threePane`). Missing: mailbox settings, folder tree, filter rules. Components: mail thread view
   (collapsed quotes, headers, attachments; `message-list` is chat-shaped), recipient field with contact lookup.
3. **Models and subjects.** Takes `common.communication`, `common.party`, `universal.note`, `universal.tag`.
   `message` has `thread, channel, direction, from, to, subject, body, sentAt, read`; missing `cc`, `bcc`,
   `inReplyTo`, `attachments`, `folder`, `messageId`. Missing models: `mailbox`, `folder`, `mailRule`, `template`,
   `signature`. There is no `common.communication` logic module: the machine open → awaitingReply → closed and
   `followUpDue` are not built.
4. **Logic.** Missing: all of it (see above), plus thread grouping by `inReplyTo`.
5. **Setup questions.** Which mailbox; sync window; shared or personal.
6. **Connections.** JMAP (RFC 8620, 8621) is JSON over HTTPS and fits request effects
   ([RFC 8621](https://rfc-editor.org/rfc/rfc8621)); IMAP and SMTP are not HTTP, so they need a server-side bridge in
   statenet-server *(inference)*; provider APIs (Gmail, Microsoft Graph) over OAuth 2.0, which the connection model's
   auth set includes.
7. **Links.** Out: messages to CRM activities and helpdesk cases. In: invoices and quotes sent from finance.
8. **Scale.** Solo: one mailbox. Enterprise: shared mailboxes, retention. Moving down hides shared mailboxes.
9. **Testing.** A reply joins its thread; a filter moves matching mail; no message body is logged.

### assets and maintenance
`business.app.assets`: the asset register, assignment and upkeep.

1. **Core features.**
   - Small: asset register with tags, photos and place; who has what (check out and in with acceptance); warranty and
     licence expiry alerts; maintenance log ([Snipe-IT](https://snipeitapp.com/product)).
   - Mid and enterprise: preventive schedules by time or meter; corrective requests on a board; MTBF and MTTR; parts and
     labour on work orders ([Odoo maintenance](https://www.odoo.com/page/maintenance)); depreciation; audits; software
     seats.
2. **Screens.** Register, history, map, label print (`common.asset.*`). Missing: check-out and check-in, maintenance
   calendar for business (only `personal.home.maintenanceCalendar` exists), work order board, depreciation schedule,
   audit run. Components: barcode scan, signature capture for acceptance.
3. **Models and subjects.** Takes `common.asset`, `business.workEffort` (maintenance subtype), `common.place`,
   `business.accounting`. The model set is `asset, assetEvent`: `assetAssignment` (named in the library doc) is
   missing. Missing: `maintenancePlan` (asset, interval or meter, next due), `workOrder` lines (parts, hours, cost),
   `meterReading` for business, `depreciationSchedule`, `licenseSeat`.
4. **Logic.** Exists: asset machine ordered → inService → inRepair / lost / retired; `tagKeyUnique`. Missing:
   `inspectionDue` (named, not built), next due from plan, depreciation compute (named under accounting, not built),
   MTBF.
5. **Setup questions.** Track assignment; depreciation method and life by class; preventive plans on or off.
6. **Connections.** Label printers; IoT meters *(unverified)*.
7. **Links.** In: purchases from purchasing. Out: depreciation to finance, work orders to projects, assignments to HR.
8. **Scale.** Solo and household: `personal.home.homeAsset`. Small: register and assignment. Enterprise: plans,
   depreciation, audits. Moving down hides plans and depreciation.
9. **Testing.** An asset checked out to one person cannot be checked out again; the next due date moves after a
   completed work order; straight-line depreciation sums to cost less salvage.

## Personal apps

### personal budget
`personal.app.budget`. Features: accounts, transactions, categories, envelopes per month, bills, savings goals; rules
that categorise imported transactions; recurring transactions; split transactions; CSV and camt.053 import
([Firefly III](https://docs.firefly-iii.org/explanation/firefly-iii/about/introduction/)). Screens exist: register,
envelope board, bills, goals, monthly chart, summary card (`personal.budget.*`); missing: import with mapping, rules,
transfer form. Models: `personal.budget` (account, transaction, envelope, bill, savingsGoal); missing: transfer, split
lines, categorisation rule, recurring transaction. Logic exists: `leftOnSpent`, `overspent`, `billDue`,
`goalProgress`; missing: apply rules on import, recurring next. Setup: currency, month start day, categories.
Connections: the same bank feeds and files as finance. Links: transactions to `business.accounting.cashEntry` for a
sole proprietor (lens exists). Scale: individual to household (shared accounts). Tests: envelope left equals budget
less spending; a transfer is not spending; import of the same file twice adds nothing.

### health log
`personal.app.health`. Features: vitals, medications and doses, conditions, allergies, immunizations, lab results,
care providers; sharing with family or a doctor by grant. Screens exist: dashboard, vitals chart and card, medication
schedule, lab results (`personal.health.*`); missing: symptom diary, appointment link. Models exist for all of the
above; missing: symptom entry. Logic exists: `doseDue`, `bmi`, unit checks; missing: trend compute. Setup: members,
units (metric or imperial). Connections: FHIR patient access APIs *(unverified availability per provider)*; phone
health stores are platform APIs, not web services *(inference)*. Links: fitness workouts to vitals. Scale: individual
and household (records per member, shared by grant). All health fields are sensitive. Tests: a dose due fires once;
a member sees only granted records.

### travel
`personal.app.travel`. Features: trips, itinerary by day, bookings with confirmation and cost, packing list, travel
documents with expiry. Screens exist: trip timeline, map, bookings, packing checklist, summary card
(`personal.travel.*`). Models exist; missing: trip participants, trip expense link to the budget. Logic exists:
`documentExpiresBeforeTrip`, trip cost. Setup: home currency. Connections: calendar export (iCalendar), maps
*(unverified provider)*. Links: costs to the budget, events to the calendar. Tests: a passport expiring before return
raises the alert; trip cost sums bookings in the home currency.

### learning
`personal.app.learning`. Features: courses and lessons, study sessions, flash card decks with spaced repetition,
certificates. Anki's scheduler descends from SM-2 and offers FSRS, an open algorithm, as an option
([Anki FAQ](https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm)). Screens exist: courses, review queue,
progress chart (`personal.learning.*`); missing: the card review screen (front, reveal, grade). Component: flash card
with flip and grade buttons. Models exist; missing: review log per card (FSRS fits its parameters to the history).
Logic exists: course machine, `progress`, `nextReview`. Tests: a failed card returns tomorrow; a correct answer grows
the interval.

### household
`personal.app.household`: chores, meals and home inventory. Features: recurring chores split between members with
reminders; recipes, a weekly meal plan and a shopping list filled from the plan; pantry stock with best-before dates and
minimum quantities; home assets with manuals and maintenance ([Grocy](https://grocy.info/),
[Mealie](https://docs.mealie.io/documentation/getting-started/features)). Screens exist: tasks today and board
(`personal.tasks.*`), meal plan week, recipe card, cook mode, shopping list (`personal.recipes.*`), home inventory,
maintenance calendar, room tree (`personal.home.*`). Models: `personal.tasks`, `personal.recipes`, `personal.home`,
`common.membership` (household). Missing: pantry item (food, quantity, location, best before, minimum), chore rotation
(who is next). Logic exists: `recurringNext`, `maintenanceDue`, `warrantyExpiring`; missing: `shoppingFromPlan` (named,
not built), below-minimum to shopping list, rotation. Connections: recipe import from schema.org Recipe markup (Mealie
imports structured recipe data from URLs). Tests: finishing a chore assigns the next member; planning a meal adds only
missing ingredients.

## Composed components needed
Most shared first. "Exists" names the nearest part today.

| Component | Apps | Exists |
|---|---|---|
| line-item editor with totals (product picker, quantity, price, discount, tax, subtotal, tax and total footer) | finance, purchasing, ecommerce (admin), point of sale, subscriptions, HR (expenses), CRM (quotes), assets (work orders) | `crudTable` without totals |
| approval panel (approve, reject, comment, level, history) | purchasing, finance (bills), HR (leave, expenses), time, documents, projects | `approvalInbox` screen |
| rule builder (conditions and actions over a model's fields) | helpdesk, marketing, personal budget, email, CRM, scheduling (routing) | `decisionTableEditor` |
| availability slot picker (days by free slots, time zone aware) | scheduling, CRM (meetings), ecommerce (delivery slots), helpdesk (callbacks), assets (booking) | `calendar` composite |
| thread view (messages with headers, quotes collapsed, attachments, internal notes) | email, helpdesk, CRM, documents (comments), HR | `message-list`, `chatView` |
| composer with recipients, templates and attachments | email, helpdesk, CRM, marketing | `composer` molecule |
| resource calendar (rows of people or rooms by time) | scheduling, HR (shifts), assets, hospitality | `calendar` composite |
| barcode scan field (camera decode to a record) | inventory, point of sale, assets, purchasing (receiving) | `camera` atom |
| weekly hours editor (per weekday ranges plus exceptions) | scheduling, HR, helpdesk (business hours), storefront (opening hours) | `time-field` |
| reconciliation matcher (two lists, suggested pairs, split and many-to-one matches) | finance, personal budget, purchasing (three-way match), point of sale (till) | `bankReconciliation` screen of two tables |
| statement report (account tree by period columns, drill to entries) | finance, budget, nonProfit fund reports, personal budget | `incomeStatement`, `trialBalance` screens |
| signature capture | documents, HR (onboarding), assets (acceptance), shipment (delivery proof) | `paint-field` |
| timer (start, stop, running total) | time tracking, projects, helpdesk | none |
| kanban with column totals and transition guards shown | CRM, projects, helpdesk, assets (work orders) | `board`, `statusBoard`, `pipelineBoard` |
| import mapper (CSV columns to fields, preview, errors) | every app; named by business-blocks | `importExport` screen |
| numeric keypad and product tile grid | point of sale, inventory (counts) | none |
| tender splitter (methods, amounts, change) | point of sale | none |
| journey canvas (steps and branches) | marketing, helpdesk (flows) | `drawing`, `connector` |
| variant picker (option chips that resolve a variant and its stock) | ecommerce, point of sale | `chip-list` |
| flash card (flip, grade) | learning | `card` molecule |

## Gaps in the library
Counts are the number of apps above that need the gap.

- **Logic named in the library doc but not built.** `noDoubleBooking` and `conflicts` (event; 3: scheduling, HR,
  assets), `freeSlots` (calendar; 2), `possibleDuplicate` (party; 3: CRM, marketing, helpdesk), `stockAvailable`
  (order; 3: ecommerce, POS, inventory), the order-quantities job (inventory; 3), `belowReorderPoint` raising a
  requisition (inventory; 2), `renewalNotice` (agreement; 2), `inspectionDue` (asset; 1), `depreciation`
  (accounting; 2), `shoppingFromPlan` (recipes; 1), and the whole `common.communication` module: no logic part
  exists (3: email, helpdesk, CRM).
- **Models named in the library doc but not built.** `assetAssignment` (asset; 2), `documentVersion` and
  `documentRelation` (document; 2), the consent subtype of agreement (marketing; 2).
- **business.accounting and invoice (finance, purchasing, POS, subscriptions, ecommerce, time: 6).** `bankAccount`;
  a fuller `bankStatementLine`; `salesQuote` (also CRM); recurring schedule; dunning level and rule; tax return;
  posting rules and the flows that run the existing lenses; overdue and aging rules; balance sheet and cash flow
  computes and screens.
- **business.inventory (inventory, POS, ecommerce, purchasing: 4).** `transfer`, `lot`, serial record, cost layer,
  unit conversion, reservation; receiving screen.
- **business.procurement (2).** `goodsReceipt`, `receiptLine`, three-way match.
- **industry.retail.pointOfSale (1, and the restaurant business).** `receiptLine`, tender lines, tips, refunds, open
  tickets, kitchen tickets; the register screen.
- **Scheduling (scheduling, CRM, HR: 3).** `bookableService`, `resource`, `availabilityRule`, `booking`,
  `cancellationPolicy`; the booking page.
- **business.humanResources (1, and the restaurant).** `shift`, `attendance`, `expenseClaim`, `leavePolicy`,
  `accrual`, `applicant`.
- **business.support (1).** `slaPolicy`, `macro`, `kbArticle`, `csatResponse`, routing.
- **common.communication (email, helpdesk, CRM, marketing: 4).** `mailbox`, `folder`, `mailRule`, `template`,
  `signature`; message fields `cc`, `inReplyTo`, `attachments`, `messageId`.
- **ecommerce (1).** `shippingZone`, `shippingRate`, `customerAccount`, `giftCard`, `review`.
- **business.subscription (1).** `subscriptionChange`, `coupon`, `dunningAttempt`, paused state.
- **common.agreement and document (documents, HR, marketing: 3).** `signatureRequest`, `signingEvent`, `obligation`,
  `template`.
- **Connections (industry.software.connection; 8).** The `httpMethod` set lacks PROPFIND and REPORT (CalDAV);
  nothing models inbound webhooks (payment, shipping and mail bounce events: 4 apps); device connections (card
  terminal, receipt printer, scanner) have no model (POS, inventory, assets).
- **Personal (4).** Budget transfer, split and rules; pantry item; chore rotation; card review log.

## Recommended order
1. **finance.** Every form and every business needs it, and every other app writes into it (orders, POS sales,
   purchases, pay runs, time, subscriptions). Its line-item editor, approval panel and statement report are the most
   reused components. It also finishes the posting flows that the existing lenses describe.
2. **inventory, then purchasing.** They share product and order with finance and close the reorder loop
   (reorder point to requisition to order to receipt to bill). The restaurant, the first business, needs both.
3. **point of sale.** The restaurant's front of house; it reuses the line-item model, pricing, tax, payment and
   inventory movements, and adds only the register, tender and keypad.
4. **HR and payroll.** The last piece the restaurant names; shifts and attendance also serve scheduling.
5. **CRM and scheduling.** The clearest value for sole proprietors and service businesses, the largest group of
   small owners; they share the availability picker, the activity log and `salesQuote` with finance.
6. **time tracking and projects.** Mostly built already; the timer and approvals feed invoices.
7. **ecommerce.** Design lists it third; it is better after POS because it adds the most new outside services
   (carriers, tax service, webhooks) and the most missing models (shipping, customer accounts).
8. **helpdesk, email, documents, subscriptions, marketing, assets.** Each needs a new connection kind (inbound mail,
   JMAP or an IMAP bridge, e-signature, metered billing, consent and sending) or a model family that does not exist.

On the personal side, the budget comes first (its lens to `cashEntry` ties it to finance and it shares the import and
reconciliation work), then household (tasks, recipes and home are built; pantry and rotation are small).

## Sources
- Akaunting features: https://akaunting.com/features
- ERPNext banking and payments: https://docs.frappe.io/erpnext/banking-and-payments
- ERPNext bank reconciliation: https://docs.frappe.io/erpnext/user/manual/en/accounts/bank-reconciliation
- ERPNext multi-currency: https://docs.frappe.io/erpnext/multi-currency-accounting.md
- Invoice Ninja features: https://invoiceninja.com/?p=873
- Xero features: https://www.xero.com/us/accounting-software/all-features/
- InvenTree functions: https://inventree.org/functions
- InvenTree docs: https://docs.inventree.org/en/latest/
- Headless commerce comparison: https://www.pkgpulse.com/guides/medusa-vs-saleor-vs-vendure-headless-ecommerce-2026
- Shopify fulfilment overview: https://help.shopify.com/en/manual/fulfillment/features-overview
- Shopify abandoned checkout recovery: https://apps.shopify.com/built-in-features/abandoned-checkout-recovery
- Odoo POS features: https://ODOO.com/app/point-of-sale-features
- Odoo POS restaurant features: https://odoo.com/app/point-of-sale-restaurant-features
- Square restaurant POS features: https://squareup.com/us/en/point-of-sale/restaurants/features
- Stripe Terminal integration design: https://docs.stripe.com/terminal/designing-integration
- Twenty user guide: https://docs.twenty.com/user-guide/getting-started/what-is-twenty
- HubSpot free CRM: https://hubspot.com/products/crm/free
- Frappe HR introduction: https://docs.frappe.io/hr/introduction
- OrangeHRM project: https://sourceforge.net/projects/orangehrm/
- Gusto payroll features: https://gusto.com/product/payroll/features
- Cal.com features: https://website.cal.com/resources/features
- Easy!Appointments features: https://easyappointments.org/features/
- Plane repository: https://GITHUB.COM/makeplane/plane
- Asana features: https://help.asana.com/s/article/all-asana-features
- Kimai: https://www.kimai.org/en/
- Chatwoot features: https://www.chatwoot.com/features
- Zammad product: https://zammad.com/en/product
- Zendesk glossary: https://support.zendesk.com/hc/en-us/articles/4408883411354-Zendesk-glossary
- Documenso repository: https://github.com/documenso/documenso/
- Documenso and DocuSeal comparison: https://dev.to/selfhostingsh/documenso-vs-docuseal-29jm
- Stripe Billing features: https://stripe.com/au/billing/features
- Stripe Smart Retries: https://docs.stripe.com/billing/revenue-recovery/smart-retries
- Lago repository: https://GitHub.com/getlago/lago
- Mautic features: https://mautic.org/features
- Mautic overview: https://docs.mautic.org/en/7.0/overview/overview.html
- Kolab Roundcube filters (ManageSieve):
  https://docs.kolab.org/webmail-user-guide/roundcubemail/_plugins/managesieve/settings-filters.html
- RFC 8621 (JMAP Mail): https://rfc-editor.org/rfc/rfc8621
- Snipe-IT product: https://snipeitapp.com/product
- Odoo maintenance: https://www.odoo.com/page/maintenance
- Dolibarr purchase orders: https://wiki.dolibarr.org/index.php/Module_Purchase_Orders
- Dolibarr modules: https://wiki.dolibarr.org/index.php/What_Dolibarr_Do
- NetSuite bank statement formats: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_1508961121.html
- iso2ofx: https://github.com/maptiler/iso2ofx
- Open banking aggregators compared: https://openbankingtracker.com/api-aggregators/gocardless/vs/plaid
- E-invoicing standards (ecosio): https://ecosio.com/en/blog/e-invoicing-standards-semantics-vs-syntax/
- TaxJar: https://www.taxjar.com/
- Stripe guide to US sales tax and nexus: https://stripe.com/guides/introduction-to-us-sales-tax-and-economic-nexus
- EasyPost and Shippo comparison: https://www.aftership.com/blog/easypost-vs-shippo
- Firefly III introduction: https://docs.firefly-iii.org/explanation/firefly-iii/about/introduction/
- Grocy: https://grocy.info/
- Mealie features: https://docs.mealie.io/documentation/getting-started/features
- Anki scheduling FAQ: https://docs.ankiweb.net/faqs/what-spaced-repetition-algorithm

[kolab-sieve]: https://docs.kolab.org/webmail-user-guide/roundcubemail/_plugins/managesieve/settings-filters.html
