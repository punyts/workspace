# Catalog: shared apps
Status: research (2026-12-12).

## Shared apps
### FIN
Finance: the ledger, invoices and bills, payments in and out, bank reconciliation, sales tax, reports and period close.

Screens:
- dashboard — overview — has: `universal.screen.dashboard`
- chart of accounts — hierarchy — has: `universal.screen.recordTree` over `business.accounting.ledgerAccount`
- general ledger — list report — has: `universal.screen.recordTable` over `business.accounting.journalLine`
- journal entry — transaction entry — has: `business.accounting.entryForm`
- cash book (solo) — list report — has: `universal.screen.recordTable` over `business.accounting.cashEntry`
- invoices — list report — has: `business.invoice.invoicesList` — for: not counterSales
- invoice with lines and tax — transaction entry — pattern: transaction entry — for: not counterSales
- printable invoice — document view — has: `business.invoice.printableInvoice` — for: not counterSales
- customer statement — document view — has: `business.invoice.statement` — for: not counterSales
- aged receivables — analytical list — has: `business.invoice.agingChart` — for: not counterSales
- quotes (estimates) — list report — pattern: list report — for: quotes
- bills (invoices of the `bill` subtype) — list report — pattern: list report
- payments — list report — has: `universal.screen.recordTable` over `business.payment.payment`
- apply a payment to invoices — form — has: `business.payment.applyPayment` — for: not counterSales
- bank reconciliation — reconciliation — has: `universal.screen.recordTable` over `business.accounting.bankStatementLine` (two tables; needs the
  matcher with suggestions and split matches)
- bank statement import — import — has: `universal.collection.importExport`
- income statement — report — has: `business.accounting.incomeStatement`
- balance sheet and cash flow — report — pattern: report
- sales tax summary per period — report — has: `universal.screen.recordChart` over `business.tax.taxTotal`
- period close — task list — pattern: task list

Models: `business.accounting.ledgerAccount`, `business.accounting.journalEntry`, `business.accounting.journalLine`,
`business.accounting.cashEntry`, `business.accounting.bankStatementLine`, `business.accounting.accountingPeriod`,
`business.invoice.invoice`, `business.invoice.invoiceLine`, `business.invoice.paymentTerm`, `business.payment.payment`,
`business.payment.paymentApplication`, `business.tax.taxRate`, `business.tax.taxTotal`, `common.party.party`,
`universal.numbering.numberSeries`, `universal.quantity.exchangeRate`; missing *`business.accounting.bankAccount`*,
*`business.invoice.salesQuote`*, *`business.invoice.recurringSchedule`*, *`business.invoice.dunningLevel`*,
*`business.tax.taxReturn`*, *`business.accounting.postingRule`*, *`business.accounting.trustLedger`*.

### INV
Inventory: stock per item and place, movements, counts, transfers, reorder points and valuation.

Screens:
- stock list — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- low stock and reorder — analytical list — pattern: analytical list
- van stock by technician — list report — pattern: list report — for: serviceTrade
- van restock list (from the day's jobs) — worklist — pattern: worklist — for: serviceTrade
- stock item — object page — pattern: object page
- products — list report — has: `universal.screen.recordTable` over `business.product.product`
- product — object page — has: `business.product.productPage`
- variants — form — has: `universal.screen.recordTable` over `business.product.variant`
- kits and assemblies — transaction entry — has: `universal.screen.recordTree` over `business.product.component` — for: assembles
- movement ledger — list report — has: `universal.screen.recordTable` over `business.inventory.movement`
- stock adjustment — form — has: `universal.collection.form`
- stock count — mobile task — has: `universal.screen.recordTable` over `business.inventory.stockCount`
- scan and look up — mobile task — pattern: mobile task
- transfer between locations — transaction entry — pattern: transaction entry — for: warehouse
- locations and bins — hierarchy — has: `universal.screen.recordTree` over `common.place.place` — for: warehouse
- warehouse floor — map — has: `business.inventory.warehouseFloor` — for: warehouse
- lot and serial trace — hierarchy — has: `universal.composed.lotTrace` — for: lots
- valuation — report — pattern: report
- item import — import — has: `universal.collection.importExport`
- inventory settings (per place, lots, negative stock, valuation) — settings — has: `universal.composed.settingsPanel`

Models: `business.inventory.inventoryItem`, `business.inventory.enterpriseInventoryItem`, `business.inventory.movement`,
`business.inventory.stockMovementLine`, `business.inventory.stockCount`, `business.inventory.reorderPoint`,
`business.product.product`, `business.product.variant`, `business.product.component`, `common.place.place`,
`universal.identifier.identifier`, `universal.quantity.conversion`; missing *`business.inventory.transfer`*,
*`business.inventory.inventoryLot`*, *`business.inventory.serialNumber`*, *`business.inventory.costLayer`*,
*`business.inventory.reservation`*, *`vanStock`*, *`restockLine`*.

### BUY
Purchasing: suppliers and their prices, requisitions with approval, quotes, purchase orders, receiving and the match to
bills.

Screens:
- suppliers — list report — pattern: list report
- supplier — object page — has: `business.procurement.supplierCard`
- supplier scorecard — report — has: `business.procurement.supplierScorecard`
- supplier price list — list report — pattern: list report
- requisitions — list report — has: `universal.screen.recordTable` over `business.procurement.requisition` — for: procurement
- requisition — form — has: `business.procurement.requisitionForm` — for: procurement
- approvals — task list — has: `universal.rule.approvalInbox` — for: procurement
- request for quotes — transaction entry — pattern: transaction entry — for: procurement
- quote comparison — report — has: `universal.screen.recordChart` over `business.procurement.quote` — for: procurement
- purchase orders by status — kanban — has: `business.order.ordersBoard`
- purchase orders — list report — pattern: list report
- purchase order with lines — transaction entry — pattern: transaction entry
- printable purchase order — document view — has: `universal.composed.purchaseOrderDocument`
- receiving against an order — mobile task — has: `universal.composed.receivingCheck`
- three-way match of order, receipt and bill — reconciliation — pattern: reconciliation — for: procurement
- approval thresholds and approvers — settings — has: `universal.rule.decisionTableEditor` — for: procurement
- spend by supplier — report — pattern: report

Models: `business.procurement.supplier`, `business.procurement.supplierProduct`, `business.procurement.requisition`,
`business.procurement.requestForQuote`, `business.procurement.quote`, `business.procurement.quoteSummary`,
`business.order.order`, `business.order.orderLine`, `business.order.enterpriseOrder`, `business.invoice.invoice`,
`universal.rule.approvalRequest`, `universal.rule.policy`; missing *`business.procurement.goodsReceipt`*,
*`business.procurement.receiptLine`*, *`business.procurement.matchResult`*.

### POS
Point of sale: selling at a counter or table, tenders and tips, refunds, gift cards, loyalty and the end-of-day close.

Screens:
- register (tiles, basket, keypad) — register — pattern: register
- tender, split and tip — checkout — has: `universal.composed.tenderPanel`
- open tickets — card list — has: `universal.composed.openTickets`
- tables — map — has: `universal.screen.recordBoard` over `industry.hospitality.dining.restaurantTable` — for: tables
- register open with float — form — has: `universal.composed.cashCount`
- receipts — list report — has: `industry.retail.pointOfSale.receiptList`
- receipt — document view — has: `universal.composed.saleReceipt`
- refund of receipt lines — transaction entry — pattern: transaction entry
- voids, comps and discounts (reason, manager approval) — worklist — pattern: worklist
- order by seat and course (hold and fire) — transaction entry — pattern: transaction entry — for: tables
- split a check by seat or item — wizard — pattern: wizard — for: tables
- till close — reconciliation — has: `industry.retail.pointOfSale.tillClose`
- sales dashboard — overview — has: `industry.retail.pointOfSale.salesDashboard`
- loyalty members — list report — has: `universal.screen.recordTable` over `industry.retail.loyalty.member`
- loyalty member — object page — has: `industry.retail.loyalty.memberCard`
- loyalty tiers — overview — has: `universal.screen.recordCards` over `industry.retail.loyalty.tier`
- gift cards — list report — pattern: list report
- prices — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- promotions — form — has: `business.pricing.promotionEditor`
- registers, tenders and tips settings — settings — has: `universal.composed.settingsPanel`

Models: `industry.retail.pointOfSale.register`, `industry.retail.pointOfSale.saleReceipt`,
`industry.retail.pointOfSale.tillSession`, `industry.retail.loyalty.program`, `industry.retail.loyalty.member`,
`industry.retail.loyalty.tier`, `industry.retail.loyalty.pointsEntry`, `business.product.product`,
`business.pricing.priceList`, `business.pricing.promotion`, `business.payment.payment`, `business.tax.taxRate`; missing
*`industry.retail.pointOfSale.receiptLine`*, *`industry.retail.pointOfSale.tender`*,
*`industry.retail.pointOfSale.refundReceipt`*, *`industry.retail.pointOfSale.openTicket`*,
*`business.giftCard.giftCard`*, *`business.giftCard.giftCardEntry`*, *`voidEntry`*, *`seatCourse`*.

### SHOP
Ecommerce: storefront, cart and checkout, orders, pickup or shipping, returns and discount codes, with stock shared with
POS.

Screens:
- storefront home — overview — has: `universal.screen.marketing`
- product grid — card list — has: `universal.screen.productGrid`
- search results with facets — card list — has: `universal.composed.facetedSearch`
- product detail — object page — has: `universal.screen.productDetail`
- bag — checkout — has: `business.order.bag`
- checkout — checkout — has: `business.order.checkoutWizard`
- order confirmation — result — has: `business.order.confirmation`
- customer account (orders, addresses) — object page — has: `universal.composed.customerAccount`
- shipment tracking for the shopper — activity — has: `business.shipment.tracking` — for: ships
- orders by status — kanban — has: `business.order.ordersBoard`
- order history — activity — has: `business.order.orderTimeline`
- pick and pack — mobile task — has: `business.shipment.pickPackList` — for: ships
- returns — form — has: `business.order.returnsForm`
- abandoned carts — list report — has: `universal.screen.recordTable` over `industry.retail.cart.cart` (filtered to abandoned)
- discount codes — form — has: `business.pricing.promotionEditor`
- pickup locations — map — has: `universal.screen.recordMap` over `industry.retail.storefront.store`
- shipping zones and rates — settings — has: `universal.composed.shippingRates` — for: ships
- store settings — settings — has: `universal.screen.settings`

Models: `business.product.product`, `business.product.variant`, `business.pricing.priceList`,
`business.pricing.promotion`, `industry.retail.cart.cart`, `industry.retail.cart.cartLine`, `business.order.order`,
`business.order.orderLine`, `business.order.returnRequest`, `business.shipment.shipment`, `business.shipment.package`,
`business.payment.payment`, `business.tax.taxRate`, `industry.retail.storefront.store`; missing
*`business.shipment.shippingZone`*, *`business.shipment.shippingRate`*, *`common.identity.customerAccount`*,
*`business.giftCard.giftCard`*, *`business.product.review`*, *`business.order.wishlist`*.

### CRM
Customers: people and companies with consent, leads and deals on a pipeline, activities and history across apps.

Screens:
- customers — list report — has: `common.party.directory`
- customer — object page — has: `business.customerRelationship.customerCard`
- customer overview — overview — has: `business.customerRelationship.customerOverview`
- person — object page — has: `common.party.personProfile`
- company — object page — has: `common.party.organizationCard`
- account hierarchy — hierarchy — has: `universal.hierarchy.tree` — for: pipeline
- leads — list report — has: `universal.screen.recordTable` over `business.customerRelationship.lead` — for: pipeline
- pipeline — kanban — has: `business.customerRelationship.pipelineBoard` (no stage totals or weighted values) — for: pipeline
- deal — object page — has: `business.customerRelationship.dealCard` — for: pipeline
- funnel — report — has: `universal.screen.recordTotals` over `business.customerRelationship.pipelineStage` — for: pipeline
- contact timeline — activity — has: `universal.screen.recordCalendar` over `common.communication.message`
- log a call or meeting — form — has: `universal.composed.contactLog`
- follow-ups — task list — pattern: task list
- quote builder — transaction entry — pattern: transaction entry — for: quotes
- consents per contact — list report — pattern: list report
- merge duplicates — wizard — has: `common.party.mergeWizard`
- contact import — import — has: `universal.collection.importExport`
- pipeline stages and lead sources — settings — has: `universal.composed.settingsPanel` — for: pipeline

Models: `business.customerRelationship.customer`, `business.customerRelationship.lead`,
`business.customerRelationship.prospect`, `business.customerRelationship.opportunity`,
`business.customerRelationship.pipelineStage`, `common.party.party`, `common.party.partyRelationship`,
`universal.contactMechanism.contactMechanism`, `common.communication.message`, `common.event.event`,
`business.workEffort.workEffort`; missing *`business.customerRelationship.activity`*,
*`business.customerRelationship.opportunityLine`*, *`business.invoice.salesQuote`*,
*`business.customerRelationship.territory`*, *`common.consent.consent`*.

### PEOPLE
Staff, scheduling, time and payroll: staff records, shifts, time clock, leave, approvals, pay runs and payslips, tips
and commission.

Screens:
- staff directory — list report — has: `universal.screen.recordTable` over `business.humanResources.employee`
- employee — object page — has: `business.humanResources.employeeCard`
- reporting chart — hierarchy — has: `business.humanResources.reportingChart`
- onboarding — wizard — has: `business.humanResources.onboardingWizard`
- my home (shifts, leave, payslips) — overview — pattern: overview
- shift roster — calendar — has: `universal.composed.shiftRoster` — for: not office
- staff availability — calendar — has: `universal.composed.availabilityGrid` — for: not office
- clock in and out — mobile task — has: `universal.composed.timeClock` — for: not office
- timesheets — transaction entry — has: `business.workEffort.timesheet`
- leave calendar — calendar — has: `universal.screen.recordCalendar` over `business.humanResources.leaveRequest`
- approvals (leave, timesheets, swaps, expenses) — task list — has: `universal.rule.approvalInbox`
- expense claim with receipt — transaction entry — has: `universal.composed.expenseClaim`
- pay runs — list report — has: `universal.screen.recordTable` over `business.payroll.payRun`
- pay run — wizard — has: `business.payroll.payRunWizard`
- payslip — document view — has: `business.payroll.payslipView`
- tips and commission — report — pattern: report — for: tips
- flat-rate pay from flagged hours — transaction entry — pattern: transaction entry — for: flatRate
- performance review — form — has: `business.humanResources.reviewForm`
- applicants — kanban — has: `universal.screen.lanes`
- pay, leave and work week settings — settings — has: `universal.composed.settingsPanel`

Models: `business.humanResources.employee`, `business.humanResources.position`,
`business.humanResources.positionFulfillment`, `business.humanResources.compensation`,
`business.humanResources.leaveRequest`, `business.humanResources.leaveSummary`, `business.humanResources.onboarding`,
`business.humanResources.review`, `business.humanResources.partySkill`, `business.payroll.payRun`,
`business.payroll.payslip`, `business.payroll.deduction`, `business.workEffort.timeEntry`,
`common.agreement.agreement`, `universal.timePeriod.calendar`; missing *`business.scheduling.shift`*,
*`business.scheduling.shiftTemplate`*, *`business.scheduling.availability`*, *`business.scheduling.timeClockEntry`*,
*`business.scheduling.shiftSwap`*, *`business.humanResources.expenseClaim`*, *`business.humanResources.leavePolicy`*,
*`business.humanResources.applicant`*, *`business.humanResources.jobOpening`*, *`business.payroll.tipPool`*,
*`business.payroll.tipShare`*, *`business.payroll.commissionPlan`*, *`business.payroll.commissionEntry`*.

### BOOK
Appointments and bookings: services with durations, staff and resources, availability, online booking, reminders,
deposits and no-show rules.

Screens:
- online booking (service, staff, slot, details) — booking — has: `universal.screen.booking`
- booking confirmation — result — pattern: result
- reschedule or cancel — booking — has: `universal.composed.bookingChange`
- day across staff and resources — calendar — has: `universal.composed.resourceDay`
- week — calendar — has: `universal.screen.recordCalendar` over `personal.calendar.appointment`
- month — calendar — has: `universal.screen.recordCalendar` over `personal.calendar.appointment`
- agenda — list report — has: `universal.screen.recordCalendar` over `common.event.event`
- appointment — object page — pattern: object page
- arrivals today — task list — pattern: task list
- service steps with processing time (staff free while it processes) — form — pattern: object page — for: salon
- prices by staff level (junior, senior, master) — list report — pattern: list report — for: salon
- add-on services — list report — pattern: list report — for: salon
- rebook at checkout — wizard — pattern: wizard — for: salon
- walk-in queue (wait time, next free staff) — worklist — pattern: worklist — for: walkIns
- services (duration, buffer, price) — list report — pattern: list report
- staff hours and exceptions — form — has: `universal.composed.staffHours`
- resources (rooms, chairs, bays) — list report — pattern: list report
- recurring appointment — form — has: `universal.timePeriod.recurrenceEditor`
- reminders — list report — has: `universal.screen.recordTable` over `personal.calendar.reminder`
- waitlist — list report — pattern: list report
- recall list (patients due back, last and next visit) — worklist — pattern: worklist — for: recall
- no-shows and utilization — report — pattern: report
- booking policies (notice, cancellation, deposit, no-show fee) — settings — has: `universal.composed.settingsPanel`

Models: `common.event.event`, `common.event.participation`, `personal.calendar.appointment`,
`personal.calendar.availability`, `personal.calendar.reminder`, `business.product.product`, `business.payment.payment`,
`universal.timePeriod.recurrence`, `universal.timePeriod.calendarException`, `common.party.party`; missing
*`business.appointment.serviceOffering`*, *`business.appointment.appointment`*, *`business.appointment.resource`*,
*`business.appointment.bookingPolicy`*, *`business.appointment.availabilityRule`*, *`business.appointment.recall`*, *`business.appointment.serviceStep`*, *`business.appointment.staffLevel`*,
*`business.appointment.walkInQueueEntry`*.

### WORK
Jobs and projects: jobs or projects with tasks, assignments, milestones, time entries, costs and status.

Screens:
- my work — overview — pattern: overview
- portfolio — overview — has: `universal.screen.recordTotals` over `business.project.project`
- projects — list report — pattern: list report
- project overview — overview — has: `business.project.projectOverview`
- project — object page — has: `business.project.projectCard`
- task board — kanban — has: `business.workEffort.taskBoard`
- task — object page — has: `business.workEffort.taskCard`
- tasks by list — task list — pattern: task list
- Gantt — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- milestones — gantt — has: `business.project.milestoneTimeline`
- workload — report — has: `business.workEffort.workloadChart`
- risks — report — has: `universal.screen.recordChart` over `business.project.risk`
- notes and files — activity — has: `universal.note.notesThread`
- timesheet — transaction entry — has: `business.workEffort.timesheet`
- timer — mobile task — has: `universal.composed.taskTimer`
- time approval — task list — has: `universal.rule.approvalInbox`
- unbilled time to invoice — wizard — pattern: wizard
- job costing (budget against actual) — report — pattern: report

Models: `business.project.project`, `business.project.projectTask`, `business.project.milestone`,
`business.project.projectMember`, `business.project.risk`, `business.project.issue`, `business.workEffort.workEffort`,
`business.workEffort.assignment`, `business.workEffort.dependency`, `business.workEffort.timeEntry`,
`business.workEffort.timeEntryLine`, `business.workEffort.workload`, `universal.note.note`, `universal.tag.tagging`,
`industry.professionalServices.rateCard.rateCard`; missing *`business.project.cycle`*,
*`business.project.checklistItem`*, *`business.project.projectTemplate`*, *`business.workEffort.timesheetPeriod`*.

### FIELD
Field service: service locations, recurring plans, visits scheduled on routes, crews, and checklists, photos and
signatures at each visit.

Screens:
- dispatch board — kanban — has: `business.shipment.dispatchBoard` (over shipments; needs visits)
- schedule by crew — calendar — has: `universal.composed.resourceDay`
- route map — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- visits — list report — pattern: list report
- visit — object page — pattern: object page
- today's visits — mobile task — pattern: mobile task
- visit checklist — task list — pattern: task list
- photos and signature at the visit — mobile task — has: `universal.composed.visitProof`
- on-my-way notice — activity — has: `business.shipment.trackingCard`
- service locations — map — pattern: map
- service location — object page — has: `common.place.placeCard`
- recurring plans — list report — pattern: list report
- recurring plan schedule — form — has: `universal.timePeriod.recurrenceEditor`
- crews — list report — pattern: list report
- quote by property size — transaction entry — pattern: transaction entry
- visit to invoice — wizard — pattern: wizard
- payment at the door — checkout — has: `universal.composed.tenderPanel`
- book a job from a call (caller, address, problem, slot) — create and edit form — pattern: wizard — for: serviceTrade
- customer equipment at a location (model, serial, install date, warranty) — list report — pattern: list report — for: serviceTrade
- equipment service history — activity view — pattern: object page — for: serviceTrade
- parts used at the visit (off the van) — transaction entry — pattern: transaction entry — for: serviceTrade
- callbacks (warranty return visits, rate by technician) — analytical list — pattern: analytical list — for: serviceTrade
- on-call rotation and after-hours rates — calendar — pattern: calendar — for: serviceTrade

Models: `common.place.place`, `business.workEffort.workEffort`, `business.workEffort.assignment`,
`business.workEffort.timeEntry`, `business.shipment.routeSegment`, `universal.timePeriod.recurrence`,
`common.party.party`, `common.media.mediaItem`; missing *`business.fieldService.serviceLocation`*,
*`business.fieldService.recurringPlan`*, *`business.fieldService.visit`*, *`business.fieldService.crew`*,
*`business.fieldService.route`*, *`common.compliance.checklistRun`*, *`customerEquipment`*, *`callback`*, *`onCallShift`*, *`partUsage`*.

### DESK
Helpdesk: support cases from mail and a web form, assignment, replies and internal notes, SLA targets and a knowledge
base.

Screens:
- case queue — list report — has: `universal.screen.recordTable` over `business.support.supportCase`
- case — object page — has: `business.support.caseCard`
- case thread with replies and notes — activity — has: `business.support.caseThread`
- reply — form — has: `common.communication.composer`
- SLA dashboard — overview — has: `universal.screen.recordTotals` over `business.support.supportTotal`
- feedback board — kanban — has: `universal.screen.recordBoard` over `business.support.feedback`
- web form — form — has: `business.support.feedbackForm`
- saved replies and macros — list report — pattern: list report
- knowledge base home — card list — has: `universal.composed.helpCenter`
- article — document view — has: `common.document.reader`
- article editor — document view — has: `common.document.editor`
- CSAT results — report — pattern: report
- customer portal (my cases) — list report — pattern: list report
- routing and automation rules — settings — has: `universal.rule.decisionTableEditor`
- SLA policies and business hours — settings — has: `universal.composed.settingsPanel`

Models: `business.support.supportCase`, `business.support.caseUpdate`, `business.support.caseSummary`,
`business.support.feedback`, `business.support.supportTotal`, `common.communication.message`,
`common.communication.thread`, `common.agreement.agreement`, `common.document.document`, `universal.timePeriod.calendar`,
`universal.timePeriod.calendarException`, `universal.rule.decisionRow`; missing *`business.support.slaPolicy`*,
*`business.support.macro`*, *`business.support.kbArticle`*, *`business.support.csatResponse`*,
*`business.support.routingRule`*.

### DOCS
Agreements, documents and signatures: a document library with versions, agreements from templates, e-signatures,
renewals, and consents and waivers kept with the person.

Screens:
- document library — list report — has: `universal.screen.recordTable` over `common.document.document`
- document — object page — has: `common.document.documentCard`
- editor — document view — has: `common.document.editor`
- reader — document view — has: `common.document.reader`
- compare versions — document view — has: `universal.screen.recordDetail` over `common.document.document`
- upload — import — has: `common.media.uploader`
- sharing — settings — has: `common.access.shareDialog`
- templates — list report — pattern: list report
- fill a template — form — has: `universal.composed.templateFill`
- agreements — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- agreement terms — object page — has: `common.agreement.termTable`
- send for signature (signers, order, fields) — wizard — has: `universal.composed.signatureRequest`
- sign — document view — has: `common.agreement.signaturePanel`
- signing status and audit log — activity — has: `universal.composed.signingStatus`
- renewals — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- obligations — task list — pattern: task list
- consents and waivers per person — list report — pattern: list report
- letter — document view — has: `universal.docs.letter`

Models: `common.document.document`, `common.document.section`, `common.agreement.agreement`,
`common.agreement.agreementParty`, `common.agreement.agreementTerm`, `common.party.party`, `common.media.mediaItem`,
`common.access.grant`; missing *`common.document.documentVersion`*, *`common.document.documentRelation`*,
*`common.document.template`*, *`common.agreement.signatureRequest`*, *`common.agreement.signingEvent`*,
*`common.agreement.obligation`*, *`common.consent.consent`*.

### SUBS
Memberships and subscriptions: plans, trials, recurring billing, usage, plan changes, pauses and dunning.

Screens:
- billing overview — overview — has: `business.subscription.billingOverview`
- plans compared — card list — has: `business.subscription.planComparison`
- plan — object page — has: `business.subscription.planCard`
- sign up and pay — checkout — has: `universal.screen.bagAndCheckout`
- subscriptions — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- subscription — object page — pattern: object page
- usage — analytical list — has: `business.subscription.usageChart`
- plan change with proration preview — wizard — pattern: wizard
- member portal (change plan, payment method, pause, cancel) — object page — has: `universal.composed.memberPortal`
- renewal invoices — list report — has: `business.invoice.invoicesList`
- failed payments and dunning — list report — pattern: list report
- coupons — form — has: `business.pricing.promotionEditor`
- retries, pause and end action settings — settings — has: `universal.composed.settingsPanel`
- recurring revenue movements (MRR and ARR: new, expansion, contraction, churn) — overview — pattern: overview
- retention cohorts (logos and revenue) — analytical list — pattern: analytical list
- deferred revenue and recognition schedules — list report — pattern: list report

Models: `business.subscription.plan`, `business.subscription.subscription`, `business.subscription.usageRecord`,
`business.subscription.spendingCap`, `business.subscription.subscriptionSummary`, `business.invoice.invoice`,
`business.payment.payment`, `business.payment.paymentMethod`, `business.pricing.promotion`, `business.product.product`;
missing *`business.subscription.subscriptionChange`*, *`business.subscription.coupon`*,
*`business.subscription.invoiceSchedule`*, *`business.subscription.dunningAttempt`*,
*`business.subscription.revenueMovement`*, *`business.subscription.revenueSchedule`*.

### MKT
Marketing: segments, mail campaigns, sign-up forms, consent and unsubscribe, landing pages and results.

Screens:
- marketing overview — overview — has: `universal.screen.dashboard`
- campaigns — list report — has: `universal.screen.recordTable` over `business.marketing.campaign`
- campaign calendar — calendar — has: `universal.screen.recordCalendar` over `business.marketing.campaign`
- campaign results — report — has: `universal.screen.recordChart` over `business.marketing.campaign`
- segments — list report — has: `universal.screen.recordTable` over `business.marketing.segment`
- segment builder — form — has: `universal.composed.segmentBuilder`
- mail designer with phone and desktop preview — document view — has: `universal.composed.mailDesigner`
- sign-up form builder — form — has: `universal.composed.signupFormBuilder`
- form submissions — list report — pattern: list report
- consents and unsubscribes — list report — pattern: list report
- landing page — document view — has: `universal.screen.marketing`
- discount codes — form — has: `business.pricing.promotionEditor`
- contact import — import — has: `universal.collection.importExport`
- sending domain and opt-in settings — settings — has: `universal.composed.settingsPanel`

Models: `business.marketing.campaign`, `business.marketing.campaignResponse`, `business.marketing.segment`,
`common.party.party`, `common.communication.message`, `common.document.document`, `business.pricing.promotion`;
missing *`common.consent.consent`*, *`business.marketing.emailTemplate`*, *`business.marketing.form`*,
*`business.marketing.formSubmission`*, *`business.marketing.leadScore`*, *`business.marketing.journey`*.

### MAIL
Email and messaging: mailboxes, threads, composing, folders and labels, templates, signatures and filter rules.

Screens:
- mail (folders, list, message) — master-detail — has: `universal.screen.threePane`
- inbox — list report — has: `universal.screen.recordTable` over `common.communication.message`
- thread — activity — has: `common.communication.threadView`
- compose — form — has: `common.communication.composer`
- text and chat messages — activity — has: `universal.composed.chatView`
- contact timeline — activity — has: `universal.screen.recordCalendar` over `common.communication.message`
- contacts — list report — has: `common.party.directory`
- folders and labels — hierarchy — has: `universal.hierarchy.tree`
- search results — list report — pattern: list report
- templates and signatures — list report — pattern: list report
- filter rules — settings — has: `universal.composed.mailRules`
- mailbox connection and sync — settings — has: `universal.composed.settingsPanel`

Models: `common.communication.message`, `common.communication.thread`, `common.party.party`,
`universal.contactMechanism.contactMechanism`, `universal.note.attachment`, `universal.tag.tagging`; missing
*`common.communication.mailbox`*, *`common.communication.folder`*, *`common.communication.mailRule`*,
*`common.communication.template`*, *`common.communication.signature`*.

### ASSET
Assets and maintenance: the asset register, who has what, warranty and licence expiry, preventive plans and work
orders.

Screens:
- asset register — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- asset — object page — pattern: object page
- asset history — activity — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- asset map — map — has: `universal.screen.recordMap` over `common.asset.asset`
- places — hierarchy — has: `universal.screen.recordTree` over `common.place.place`
- labels — document view — has: `common.asset.labelPrint`
- check out and check in with acceptance — mobile task — has: `universal.composed.assetCheckout`
- expiring warranties and licences — list report — pattern: list report
- maintenance calendar — calendar — has: `universal.composed.maintenanceCalendar`
- work orders by status — kanban — has: `universal.status.statusBoard`
- work order with parts and labour — transaction entry — pattern: transaction entry
- preventive plans — list report — pattern: list report
- meter readings — list report — pattern: list report
- depreciation schedule — report — has: `universal.composed.depreciationSchedule`
- asset audit — mobile task — has: `universal.composed.assetAudit`
- asset import — import — has: `universal.collection.importExport`

Models: `common.asset.asset`, `common.asset.assetEvent`, `business.workEffort.workEffort`, `common.place.place`,
`business.accounting.journalEntry`, `common.party.party`; missing *`common.asset.assetAssignment`*,
*`common.asset.maintenancePlan`*, *`common.asset.workOrderLine`*, *`common.asset.meterReading`*,
*`common.asset.depreciationSchedule`*, *`common.asset.licenseSeat`*.

### LOG
Compliance logs and credentials: checklists on a schedule, readings against limits, sign-off, incidents with
corrective action, and credentials with expiry dates.

Screens:
- compliance overview — overview — has: `universal.screen.dashboard`
- today's checklists — task list — pattern: task list
- run a checklist with sign-off — mobile task — pattern: mobile task
- checklist templates — list report — pattern: list report
- checklist template with items and limits — transaction entry — pattern: transaction entry
- check schedule — form — has: `universal.timePeriod.recurrenceEditor`
- readings log — list report — pattern: list report
- readings against limits — analytical list — pattern: analytical list
- incidents and corrective actions — kanban — has: `universal.status.statusBoard`
- incident — object page — pattern: object page
- sign-off history — activity — has: `universal.status.statusHistory`
- credentials — list report — pattern: list report
- credential expiry — calendar — has: `personal.records.expiryCalendar`
- inspection report — report — pattern: report

Models: `universal.timePeriod.recurrence`, `universal.status.statusChange`, `common.party.party`,
`common.media.mediaItem`, `industry.publicSector.license.license` (the issuer's view, reached by a lens); missing
*`common.compliance.checklistTemplate`*, *`common.compliance.checklistRun`*, *`common.compliance.reading`*,
*`common.compliance.credential`*, *`common.compliance.incident`*.

## Traits
A trait says which businesses use a shared-app screen that only some need. A screen line that ends `— for: <trait>`
is shown only to businesses with the trait; `— for: not <trait>` hides it from them. Every other screen of a shared app
is used by every business that takes the app.
- `counterSales`: paid at the counter or online at the time of sale, never billed on account: the invoice and receivables screens are hidden. Businesses: `cafeCoffeeShop`, `quickServiceRestaurant`, `barNightclub`, `convenienceStore`, `liquorStore`, `groceryStore`, `pharmacy`, `clothingBoutique`, `retailShop`, `onlineStore`, `thriftConsignment`, `sportingGoods`, `jewelryStore`, `electronicsStore`, `petStore`, `barbershop`, `hairSalon`, `nailSalon`, `tattooStudio`, `carWash`, `laundromat`, `daySpa`, `medSpa`, `fitnessStudio`, `gym`, `bowlingCenter`, `familyEntertainmentCenter`, `musicVenue`, `museum`, `campgroundRvPark`, `danceStudio`, `sportsInstruction`, `musicLessons`, `martialArtsSchool`, `regenAgNonprofit`.
- `quotes`: prices work or orders before taking them: estimates in FIN and the quote builder in CRM. Businesses: `homeBuilder`, `electrician`, `plumbingHvac`, `remodeler`, `fireProtection`, `cablingContractor`, `solarInstaller`, `roofer`, `specialtyTrade`, `commercialBuilder`, `siteContractor`, `landDeveloper`, `machineShop`, `printShop`, `contractAssembler`, `panelBuilder`, `machineryBuilder`, `furnitureMaker`, `plasticsMolder`, `foundry`, `electronicsMaker`, `specialtyVehicleBuilder`, `countertopFabricator`, `apparelMaker`, `sawmill`, `aggregateQuarry`, `customAgServices`, `logging`, `foodDistributor`, `durableGoodsDistributor`, `consumerGoodsWholesaler`, `itReseller`, `manufacturersRep`, `importExportTrader`, `medicalSupplyDistributor`, `freelanceDesigner`, `managementConsultancy`, `marketingAgency`, `webAgency`, `cpaFirm`, `architectureFirm`, `bookkeepingTaxFirm`, `engineeringFirm`, `interiorDesigner`, `itServicesMsp`, `photoStudio`, `testingLab`, `translationAgency`, `mediaProducer`, `softwareCompany`, `dataCenterHost`, `cleaningService`, `junkRemoval`, `landscaping`, `pestControl`, `alarmCompany`, `documentShredding`, `eventPlanner`, `poolService`, `securityGuard`, `staffingAgency`, `wasteHauler`, `contractPackager`, `callCenter`, `autoRepair`, `autoBody`, `deviceRepair`, `caterer`, `equipmentRental`, `movingCompany`, `courierDelivery`, `freightBroker`, `truckingCompany`, `limoAndCharter`, `airCharter`, `warehouse3pl`, `lumberYard`, `florist`, `mobileMechanic`, `foodTruck`, `steelServiceCenter`, `buildingMaterialsDistributor`.
- `pipeline`: sells through leads and deals worked over weeks: leads, pipeline, deals, funnel and account hierarchy. Businesses: `homeBuilder`, `electrician`, `plumbingHvac`, `remodeler`, `fireProtection`, `cablingContractor`, `solarInstaller`, `roofer`, `specialtyTrade`, `landDeveloper`, `machineShop`, `printShop`, `contractAssembler`, `panelBuilder`, `machineryBuilder`, `furnitureMaker`, `plasticsMolder`, `foundry`, `electronicsMaker`, `specialtyVehicleBuilder`, `countertopFabricator`, `foodManufacturer`, `aggregateQuarry`, `foodDistributor`, `durableGoodsDistributor`, `consumerGoodsWholesaler`, `itReseller`, `manufacturersRep`, `importExportTrader`, `medicalSupplyDistributor`, `freelanceDesigner`, `managementConsultancy`, `marketingAgency`, `webAgency`, `cpaFirm`, `architectureFirm`, `bookkeepingTaxFirm`, `engineeringFirm`, `interiorDesigner`, `itServicesMsp`, `lawFirm`, `testingLab`, `chipDesignFirm`, `titleCompany`, `translationAgency`, `softwareCompany`, `dataCenterHost`, `mediaProducer`, `publisher`, `regionalCarrier`, `internetServiceProvider`, `radioStation`, `financialAdviser`, `insuranceAgency`, `mortgageBroker`, `communityLender`, `realEstateBrokerage`, `coworkingSpace`, `propertyManager`, `franchisor`, `equipmentRental`, `alarmCompany`, `callCenter`, `contractPackager`, `documentShredding`, `securityGuard`, `staffingAgency`, `wasteHauler`, `collectionAgency`, `eventPlanner`, `cleaningService`, `landscaping`, `freightBroker`, `truckingCompany`, `courierDelivery`, `warehouse3pl`, `limoAndCharter`, `airCharter`, `movingCompany`, `vocationalSchool`, `privateSchool`, `vehicleDealer`, `eventOrganizer`, `hotel`, `caterer`, `steelServiceCenter`, `productManufacturer`, `buildingMaterialsDistributor`.
- `ships`: sends goods to customers by carrier: shipment tracking, pick and pack, shipping zones and rates. Businesses: `vineyardWinery`, `foodManufacturer`, `printShop`, `furnitureMaker`, `apparelMaker`, `electronicsMaker`, `smallBatchMaker`, `clothingBoutique`, `retailShop`, `onlineStore`, `autoPartsStore`, `electronicsStore`, `jewelryStore`, `petStore`, `sportingGoods`, `thriftConsignment`, `durableGoodsDistributor`, `consumerGoodsWholesaler`, `itReseller`, `publisher`, `photoStudio`, `museum`, `productManufacturer`.
- `warehouse`: keeps stock in several places or bins: transfers, locations and bins, warehouse floor. Businesses: `foodDistributor`, `durableGoodsDistributor`, `consumerGoodsWholesaler`, `itReseller`, `importExportTrader`, `medicalSupplyDistributor`, `warehouse3pl`, `machineShop`, `foodManufacturer`, `specialtyVehicleBuilder`, `printShop`, `contractAssembler`, `panelBuilder`, `machineryBuilder`, `furnitureMaker`, `plasticsMolder`, `sawmill`, `apparelMaker`, `electronicsMaker`, `foundry`, `brewery`, `craftDistillery`, `onlineStore`, `autoPartsStore`, `lumberYard`, `hardwareStore`, `furnitureStore`, `equipmentRental`, `contractPackager`, `foodBank`, `aggregateQuarry`, `dmeSupplier`, `mobileMechanic`, `steelServiceCenter`, `productManufacturer`, `buildingMaterialsDistributor`.
- `lots`: tracks lots, batches or serial numbers: lot and serial trace. Businesses: `foodManufacturer`, `brewery`, `craftDistillery`, `vineyardWinery`, `smallBatchMaker`, `electronicsMaker`, `machineryBuilder`, `specialtyVehicleBuilder`, `contractAssembler`, `panelBuilder`, `plasticsMolder`, `foundry`, `dentalLab`, `foodDistributor`, `medicalSupplyDistributor`, `durableGoodsDistributor`, `itReseller`, `pharmacy`, `dmeSupplier`, `contractPackager`, `testingLab`, `medicalLab`, `vehicleDealer`, `electronicsStore`, `jewelryStore`, `pawnShop`, `poultryFarm`, `dairyFarm`, `produceFarm`, `commercialFishing`, `vetClinic`, `doctorOffice`, `urgentCare`, `dentalOffice`, `equipmentRental`, `deviceRepair`, `steelServiceCenter`, `productManufacturer`.
- `assembles`: builds products, kits or bundles from parts: kits and assemblies. Businesses: `machineShop`, `foodManufacturer`, `specialtyVehicleBuilder`, `printShop`, `contractAssembler`, `panelBuilder`, `machineryBuilder`, `furnitureMaker`, `plasticsMolder`, `apparelMaker`, `electronicsMaker`, `smallBatchMaker`, `foundry`, `onlineStore`, `florist`, `contractPackager`, `itReseller`, `durableGoodsDistributor`, `consumerGoodsWholesaler`, `productManufacturer`.
- `tables`: serves at tables: the table map, ordering by seat and course, and splitting checks in POS. Businesses: `fullServiceRestaurant`, `barNightclub`, `hotel`, `resort`, `golfCourse`, `brewery`, `craftDistillery`, `vineyardWinery`.
- `procurement`: buys through requisitions, approvals and competing quotes: requisitions, approvals, requests for quotes, quote comparison, three-way match and approval thresholds. Businesses: `smallMunicipality`, `specialDistrict`, `publicLibrary`, `machineShop`, `machineryBuilder`, `contractAssembler`, `panelBuilder`, `electronicsMaker`, `foundry`, `plasticsMolder`, `hotel`, `itReseller`, `durableGoodsDistributor`, `medicalSupplyDistributor`, `foodDistributor`, `importExportTrader`, `testingLab`, `productManufacturer`.
- `tips`: pays tips or commission: the tips and commission report. Businesses: `cafeCoffeeShop`, `quickServiceRestaurant`, `fullServiceRestaurant`, `barNightclub`, `foodTruck`, `caterer`, `hotel`, `retailBakery`, `barbershop`, `hairSalon`, `nailSalon`, `daySpa`, `medSpa`, `tattooStudio`, `carWash`, `petGroomingBoarding`, `vehicleDealer`, `realEstateBrokerage`, `clothingBoutique`, `jewelryStore`, `furnitureStore`, `electronicsStore`, `insuranceAgency`, `limoAndCharter`, `taxiFleet`, `golfCourse`, `bowlingCenter`, `musicVenue`, `fitnessStudio`, `gym`, `plumbingHvac`, `electrician`.
- `office`: works office hours, without shifts or a time clock: the shift roster, staff availability and clock in and out are hidden. Businesses: `bookkeepingTaxFirm`, `lawFirm`, `softwareCompany`, `itServicesMsp`, `webAgency`, `publisher`, `mediaProducer`, `cpaFirm`, `franchisor`, `architectureFirm`, `engineeringFirm`, `chipDesignFirm`, `marketingAgency`, `managementConsultancy`, `translationAgency`, `holdingCompany`, `staffingAgency`, `collectionAgency`.
- `recall`: brings patients back on an interval: the recall list in BOOK. Businesses: `dentalOffice`, `orthodontist`, `optometrist`, `doctorOffice`, `vetClinic`, `chiropractor`.
- `vaccinates`: gives vaccines: immunizations and registry reporting in `+patientChart`. Businesses: `doctorOffice`, `urgentCare`, `nursingHome`, `homeHealth`.
- `flatRate`: pays technicians by flagged hours: flat-rate pay in PEOPLE. Businesses: `autoRepair`, `autoBody`, `vehicleDealer`.
- `walks`: visits pets at their homes: walk visits on a map in `+petCare`. Businesses: `dogWalkerPetSitter`.
- `serviceTrade`: services customers' equipment from stocked vans: call booking, customer equipment and its history, parts used, callbacks and on-call in FIELD, and van stock and restock in INV. Businesses: `plumbingHvac`, `electrician`, `fireProtection`, `alarmCompany`, `poolService`, `specialtyTrade`.
- `salon`: books services in steps by staff level: processing time, prices by level, add-ons and rebooking in BOOK. Businesses: `hairSalon`, `barbershop`, `nailSalon`, `daySpa`.
- `walkIns`: takes walk-ins: the walk-in queue in BOOK. Businesses: `barbershop`, `nailSalon`.
