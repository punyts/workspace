# Canned businesses

Status: research (2026-12-12).

This research designs the blueprints for the first canned businesses of [business-blocks.md](../design/business-blocks.md)
against the library of [statenet-library.md](../design/statenet-library.md) as it is in `statenet/seed/4` today
(524 models, 52 lenses). For each business it covers how such businesses run and what software they use today, drawn from
regulators' pages, vendors' feature pages and review sites (Capterra, G2, vendor comparisons). The blueprint follows
from that: apps, library models used and missing, flows, roles, setup, connections, scale, regulated data and sample
data. Vendors are named for their feature sets and the pain points users report. Nothing of their text or screens is
copied. Comparisons written by a vendor about its competitors are marked as such. Rules are given for the United States
unless stated otherwise, and they vary by state. Every regulatory point is a warning that setup shows, never a
compliance claim. "Unverified" marks a claim that the cited sources did not settle.

Model names are the library's: `business.inventory.movement` is a model, `business.inventory` a subject. A missing model
is written in italics with the subject it should join: *`business.scheduling.shift`*.

## Summary

App codes, used in the tables below:

| Code | App | Library subjects it takes |
|---|---|---|
| FIN | finance | `business.accounting`, `invoice`, `payment`, `tax`, `budget` |
| INV | inventory and purchasing | `business.product`, `inventory`, `procurement`, `shipment` |
| POS | point of sale | `industry.retail.pointOfSale`, `business.payment`, `business.pricing`, `industry.retail.loyalty` |
| SHOP | ecommerce | `business.product`, `pricing`, `order`, `payment`, `industry.retail.cart`, `business.shipment` |
| CRM | customers | `business.customerRelationship`, `business.marketing`, `common.communication` |
| PEOPLE | staff, scheduling, time and payroll | `business.humanResources`, `business.payroll`, *`business.scheduling`* |
| BOOK | appointments and bookings | *`business.appointment`*, `industry.hospitality.reservation` |
| WORK | jobs and projects | `business.project`, `business.workEffort`, *`business.fieldService`* |
| LOG | compliance logs and credentials | *`common.compliance`* |
| DOCS | agreements and signatures | `common.agreement`, `common.document`, *`common.consent`* |

| Business | Apps | Library subjects used | Models missing (main) | Regulated data | Order |
|---|---|---|---|---|---|
| Retail shop | FIN INV POS SHOP CRM PEOPLE | retail (all four), product, inventory, order, pricing | giftCard, stockTransfer, shift | PCI DSS, sales tax nexus | 1 |
| Restaurant | FIN INV POS CRM PEOPLE BOOK LOG + kitchen | hospitality dining and reservation, retail POS, procurement | check, kitchenTicket, recipe, tipPool, shift | food safety, PCI, tips | 2 |
| Research lab | FIN INV PEOPLE LOG + bench | science sample, assay, protocol, instrument, material, biology | storageUnit, qcRun, reagent order | OSHA lab standard, biosafety | 3 |
| Hair salon | FIN INV POS CRM PEOPLE BOOK LOG | retail POS and loyalty, product, payroll | appointment, service, commission, boothRental | PCI, licences, worker status | 4 |
| Fitness studio | FIN POS CRM PEOPLE BOOK DOCS + classes | subscription, retail POS, membership | classSession, classPack, checkIn, waiver | PCI, waivers, autorenewal | 5 |
| Nonprofit | FIN CRM PEOPLE DOCS + fundraising, volunteers | fundraising, accounting fund, budget, marketing | volunteer, volunteerShift, grant, inKindGift | donor privacy, receipts, 990 | 6 |
| Property manager | FIN CRM WORK DOCS + leasing, owners | realEstate (all four), invoice, payment | application, securityDeposit, ownerStatement | FCRA, deposits, fair housing | 7 |
| General contractor | FIN WORK CRM DOCS INV + estimating | construction (all four), project, workEffort, procurement | costCode, selection, draw, lienWaiver | liens, licences, lead paint | 8 |
| Law firm | FIN CRM WORK DOCS + matters | legal (all four), workEffort, invoice | trustLedger, retainer, expenseEntry | trust accounting, privilege | 9 |
| Farm | FIN INV PEOPLE WORK LOG + field, herd | agriculture (all three), inventory, order | inputApplication, breeding, weight, feeding | pesticide, VFD, traceability | 10 |
| Auto repair | FIN INV POS CRM PEOPLE BOOK + shop floor | product, inventory, procurement, pricing | vehicle, repairOrder, inspection (new vertical) | state repair rules, PCI | 11 |
| Doctor's office | FIN CRM PEOPLE BOOK LOG DOCS + chart, billing | healthcare (all four), claim lens | coverage, clinical subject, remittance | HIPAA, EPCS, CLIA waived | 12 |

## Shared across businesses

### Apps
Counted over the twelve businesses above.

| App | Businesses | What it must do in every one |
|---|---|---|
| FIN | 12 | ledger, invoices, payments in and out, bank reconciliation, sales tax, period close, export to an accountant |
| PEOPLE | 11 (not the solo law firm) | staff records, roles, shifts, time clock, leave, pay runs, payslips; tips or commission where the job has them |
| CRM | 11 (not the lab) | customers or clients with contact consent, history across apps, segments, messages |
| INV | 8 | items with units and costs, counts, reorder points, purchase orders, receiving, supplier price lists |
| BOOK | 7 | services with durations, staff and resources, availability, online booking, reminders, deposits and no-show rules |
| POS | 6 | registers, till sessions, receipts, tenders, refunds, gift cards, end-of-day close |
| LOG | 7 | checklists on a schedule, readings against limits, sign-off, corrective action, credentials with expiry dates |
| WORK | 5 | jobs or matters with tasks, assignments, time entries, costs, status, customer approvals |
| DOCS | 7 | agreements from templates, e-signatures, consents and waivers kept with the person |
| SHOP | 3 (retail, farm, restaurant online orders) | catalogue, cart, checkout, pickup or shipping, stock shared with POS |

The first canned apps are therefore finance, inventory and ecommerce (as the design already says), then PEOPLE, CRM,
POS and BOOK. LOG is small and serves seven businesses, so it is cheap and early.

### Models
The gaps that recur most, each needed by four or more businesses:
- *`business.scheduling`*: `shift`, `shiftTemplate`, `availability`, `timeClockEntry` (clock in and out, breaks,
  location), `shiftSwap`. Eleven businesses. The library has `leaveRequest` and `timeEntry` (work done on a work
  effort) but no rota and no punch clock.
- *`business.appointment`*: `serviceOffering` (duration, buffer, price, staff skills, resources), `appointment`
  (customer, provider, resource, start, end, status booked, confirmed, arrived, inService, completed, noShow,
  cancelled), `resource` (chair, room, bay, instrument), `bookingPolicy` (cancellation window, deposit, no-show fee).
  Seven businesses. Today only `personal.calendar.appointment`, `science.instrument.booking` and
  `industry.hospitality.reservation` exist, none with services and staff.
- *`common.compliance`*: `checklistTemplate`, `checklistRun`, `reading` (value, unit, limit, out-of-limit action),
  `credential` (a licence or certificate held: holder, issuer, kind, `number` sensitive, `expiresOn`), `incident`.
  Every business has credentials (food handler cards, cosmetology licences, CLIA certificate, bar admission, contractor
  licence, pesticide applicator certificate); seven keep logs. `industry.publicSector.license` is the issuer's view and
  stays so; a lens maps a held credential to it.
- *`common.consent`*: `consent` (party, purpose, channel, given, withdrawn, evidence). Marketing opt-in, SMS consent,
  HIPAA authorisations, photo releases, liability waivers. Eight businesses.
- *`business.giftCard`* or a stored-value subject: `giftCard`, `giftCardEntry`. Retail, restaurant, salon, fitness,
  auto.
- *`business.payroll.tipPool`*, `tipShare`, and *`business.payroll.commissionPlan`*, `commissionEntry`. Tips in
  restaurant, salon and cleaning; commission in salon, retail, auto and leasing.
- *`business.inventory.inventoryLot`* with expiry and a FIFO cost layer. Restaurant, lab, doctor, farm, auto, salon.
  `science.material.lot` exists for the lab and has a lens to `inventoryItem`; the business scope needs its own.
- *`business.accounting.trustLedger`*: money held for others, by client, with a three-way reconciliation. Law (client
  trust), property (security deposits, owner funds), contractor (customer deposits, by state).
  `business.accounting.fund` covers a nonprofit's restricted funds, not a liability held per client.
- *`business.fieldService`*: `serviceLocation` (access notes sensitive), `recurringPlan`, `visit`, `crew`, `route`.
  Contractor, property, cleaning, farm services, auto (mobile).

### Flows
Flows that recur, with the lens they write through. "Lens exists" names one in `statenet/seed/4/lens`.

| From | To | Trigger | Lens | Businesses |
|---|---|---|---|---|
| `saleReceipt` or a check | *`business.inventory.movement`* lines | receipt closed | missing (receipt line → movement) | retail, restaurant, salon, auto, farm |
| `saleReceipt`, `tillSession` | `business.accounting.cashEntry` | till closed | missing | all POS businesses |
| `business.invoice.invoice` | `business.accounting.journalEntry` | invoice posted | `invoiceToJournalEntry` exists | all |
| `business.payroll.payRun` | `journalEntry` | pay run approved | `payRunToJournalEntry` exists | all with staff |
| *`timeClockEntry`* | `business.payroll.payslip` lines | pay period closed | missing | eleven |
| `business.workEffort.timeEntry` | `business.invoice.invoiceItem` | time approved, billable | `timeEntryToInvoiceItem` exists | law, contractor, auto, cleaning |
| `business.procurement.requisition` | purchase `business.order.order` | approved | `requisitionToPurchaseOrder` exists | all INV businesses |
| purchase order received | `movement` | goods received | missing (receipt → movement) | all INV businesses |
| `industry.retail.cart.cart` | `business.order.order` | checkout | `cartToOrder` exists | retail, farm, restaurant |
| `business.order.orderItem` | `business.shipment.shipmentItem` | order packed | `orderItemToShipmentItem` exists | retail, farm |
| *`appointment`* completed | `saleReceipt` or `invoiceItem` | checkout | missing | salon, fitness, auto, doctor, cleaning |
| `business.customerRelationship.lead` | `customer` | won | `leadToCustomer` exists | all CRM businesses |
| `inventoryItem` below `reorderPoint` | `requisition` | stock count or movement | missing (a rule, not a lens) | all INV businesses |

### Roles
Every business has an **owner** (everything, including setup and connections), an **accountant or bookkeeper**
(FIN read and write, reports, no operational screens), and usually a **manager** (every app but setup and payroll rates)
and **front-line staff** (their own schedule, time clock and the operational screens of their job). Role groups are
named by job, never by number, as the design's rules require.

### Setup questions every business asks
Profile (form, field, jurisdiction, currency, fiscal year start, time zone); locations and their opening hours
(`industry.retail.storefront.openingHours` serves every business, not only retail); sales tax registration; payment
provider; payroll provider or in-house; the accountant's export format; staff and their roles; sample, open or own data.

## Businesses

### Restaurant (full-service)

**How it runs**
- Daily: open with prep lists and line checks; take reservations and walk-ins on a waitlist; seat by section; servers
  ring orders by seat and course; tickets route to stations (grill, fry, cold, bar) on printers or a kitchen display;
  courses fire on the server's call; checks split, comp, void; payment with tip at the table; close checks, declare
  cash tips, run the end-of-day close (sales, tenders, tips, voids, discounts, cash over or short); temperature logs
  at receiving, in coolers, in hot holding and on cooling foods.
- Weekly: inventory count of key items; supplier orders against par levels; schedule for the next week built against
  forecast sales and a labour target; tip pool distribution; menu items 86ed or added.
- Monthly: full inventory count; food and beverage cost percentages (opening stock plus purchases minus closing stock
  over sales); recipe and plate costs refreshed from supplier invoices; month-end books, sales tax return.
- Yearly: menu engineering; health permit renewal and inspections; food handler card renewals; W-2s and 1099s;
  tip reporting.

Sources: Toast's full-service pages describe table management, coursing and tip management
([Toast full service](https://pos.toasttab.com/restaurant-pos/full-service-pos-system),
[Toast tables](https://support.toasttab.com/en/article/New-POS-Managing-Tables)); temperature log practice
([Toast temperature logs](https://pos.toasttab.com/blog/on-the-line/temperature-log-sheet),
[Missouri HACCP logs](https://dese.mo.gov/financial-admin-services/food-nutrition-services/food-safetyhaccp/haccp-logs-keep)).

**Software today**
- POS with table service, KDS, online ordering, payroll add-ons: Toast, Square for Restaurants, Lightspeed Restaurant.
- Inventory, purchasing, invoice scanning and recipe costing: MarketMan, xtraCHEF (owned by Toast), Toast's own
  costing ([MarketMan on Toast](https://pos.toasttab.com/integrations/marketman),
  [Toast recipe costing](https://pos.toasttab.com/integrations/recipe-costing),
  [MarketMan recipe software](https://www.marketman.com/lp/recipe-management-software)).
- Scheduling, time clock, tip pooling, labour forecasting: 7shifts ([7shifts](https://7shifts.com/),
  [G2 7shifts features](https://www.g2.com/products/7shifts/features)).
- Reservations: OpenTable, Resy, Toast Tables. Accounting: QuickBooks, Xero.
- Pain points owners report: tools spread over five or six vendors that sync badly; 7shifts priced high for small
  restaurants and tip pooling US-only per a G2 reviewer ([FitSmallBusiness 7shifts
  review](https://fitsmallbusiness.com/7shifts-review));
  inventory pricing that differs widely by source ([Toast inventory
  roundup](https://pos.toasttab.com/blog/best-restaurant-inventory-management-software)).

**Apps**
- POS (table service): floor plan, sections, checks by seat and course, modifiers, splits, comps, voids with reason
  and manager approval, tips, till sessions, end-of-day close.
- Kitchen display: tickets by station, fire and bump, timers, 86 list, expo view.
- Reservations and waitlist: table reservations (the library's `tableReservation` subtype), party size, quoted wait.
- Inventory and purchasing: items with purchase and count units, par levels, counts by storage area, orders, receiving
  with prices that update recipe costs, waste log.
- Menu and recipes: menus, items, recipes with sub-recipes, plate cost, cost percentage, allergens.
- PEOPLE: schedule against forecast, time clock, tip pool, payroll export.
- LOG: temperature and cleaning logs, food handler cards. FIN: daily sales journal, supplier bills, month-end.

**Models**
- Used: `industry.hospitality.dining` (`restaurantTable`, `menu`, `menuItem` with allergens and a `product` link),
  `industry.hospitality.reservation.reservation` (table subtype), `industry.retail.pointOfSale` (`register`,
  `tillSession`), `business.inventory` (`inventoryItem`, `movement`, `stockCount`, `reorderPoint`),
  `business.procurement` (`supplier`, `supplierProduct`, `requisition`), `business.order` (purchase order subtype),
  `business.humanResources`, `business.payroll`, `business.accounting`, `business.tax`, `industry.retail.loyalty`.
- Missing, `industry.hospitality.dining`:
  - *`check`* (table, server, guests, opened, closed, status, service charge) and *`checkLine`* (seat, course, menu
    item, modifiers, fired, voided with reason). `saleReceipt` is a closed retail sale with no seats or courses; a
    lens maps a closed check to it so the POS reports stay one.
  - *`modifierGroup`* and *`modifier`* (required or optional, min and max, price delta).
  - *`station`* and *`kitchenTicket`* (check, station, lines, fired, bumped, times).
  - *`recipe`* (yield, yield unit, portion, waste percent) and *`recipeLine`* (inventory item or sub-recipe, quantity,
    unit); plate cost is a compute. `personal.recipes.recipe` is a cook's recipe, not costed against inventory;
    `business.product.component` is a bill of materials without yield or waste.
  - *`prepList`*, *`wasteEntry`* (item, quantity, reason) which writes a movement.
  - *`serviceSection`* (tables per server for a shift).
- Missing elsewhere: *`business.scheduling`*, *`business.payroll.tipPool`* and *`tipShare`*, *`business.giftCard`*,
  *`business.inventory.inventoryLot`* (FIFO, use-by), *`common.compliance`* (temperature `reading` with limits).

**Flows**

| From | To | Trigger |
|---|---|---|
| `checkLine` fired | `kitchenTicket` | server fires a course |
| closed `check` | `saleReceipt` | payment completes |
| closed `check` lines × `recipeLine` | `movement` (depletion) | check closed |
| `wasteEntry` | `movement` | entry saved |
| `tillSession` closed | `cashEntry` and a sales `journalEntry` | end-of-day close |
| check tips + `timeClockEntry` | `tipShare` | tip pool run |
| `tipShare` | `payslip` lines | pay run |
| purchase received with new price | `supplierProduct` price, then `recipe` cost | receiving |
| `reading` out of limit | `incident` with corrective action | reading saved |

**Roles**: owner; general manager (all, approves voids and comps, schedule, tip pool); kitchen manager (inventory,
recipes, orders, kitchen logs); host (reservations, waitlist, floor); server and bartender (own checks, own tables, own
tips, own schedule); cook (KDS, prep lists, logs); dishwasher and busser (schedule, time clock); bookkeeper (FIN).

**Setup questions**: service style (full-service, quick-service, cafe, bar); tables and floor plan; sections; courses
used; menus and serving times; tipping model (tip credit or full wage, pooled or individual, who shares, card fee
deducted or not); service charge; reservations on or off, deposit; online ordering and delivery platforms; kitchen
stations and printers or displays; count frequency and storage areas; payment provider; payroll provider.

**Connections**: card payments with tips (Stripe Terminal, Square, Adyen); payroll (Gusto, ADP); accounting export
(QuickBooks, Xero); delivery platforms (DoorDash, Uber Eats); reservation networks (OpenTable); supplier ordering
(Sysco, US Foods catalogues; unverified which offer APIs); printers and kitchen displays (local devices).

**Scale**
- Sole proprietor (food truck, small cafe): counter POS, no tables, no tip pool, one person orders and counts.
- Small business (one full-service restaurant): everything above.
- Enterprise (multi-location group): central menu with location prices, central purchasing and commissary transfers
  (an inventory transfer between locations), labour budgets per location, calorie labelling for chains of 20 or more
  locations ([FDA menu labeling](https://www.fda.gov/food/food-labeling-nutrition/menu-labeling-requirements)).

**Quick-service and cafe differ**: order and pay first at a counter or kiosk, no tables or courses (a ticket number
instead), a KDS that is central rather than optional, order-ahead and online ordering as a large share of sales, and
speed of entry over flexibility ([Toast on POS
types](https://pos.toasttab.com/blog/on-the-line/different-pos-systems-for-restaurants)).
A cafe sells retail goods as well (beans, merchandise), so it takes retail SKUs beside the menu. Tips are usually a
pooled jar or a card prompt. Setup's service style answer hides the floor plan, sections and coursing.

**Regulated data and obligations (warnings)**
- Card data: PCI DSS; keep card numbers with the payment provider and store only the last four digits, as
  `saleReceipt.cardLast4` already does ([PCI small merchants](https://www.pcisecuritystandards.org/merchants/)).
- Food safety: state adoptions of the FDA Food Code; temperature logs and HACCP records where a plan is required;
  retention set by the state, three years in Missouri's guidance
  ([FDA Food Code](https://www.fda.gov/media/164194/download) is unverified as the current link;
  [Missouri](https://dese.mo.gov/financial-admin-services/food-nutrition-services/food-safetyhaccp/haccp-logs-keep)).
- Tips: FLSA tip pool rules depend on whether a tip credit is taken; managers may not keep tips
  ([DOL Fact Sheet 15](https://www.dol.gov/agencies/whd/fact-sheets/15-tipped-employees-flsa),
  [DOL tips](https://www.dol.gov/agencies/whd/flsa/tips)). State rules can be stricter.
- Scheduling: fair workweek laws in Oregon and some cities require advance notice and predictability pay
  ([Homebase guide](https://www.joinhomebase.com/blog/predictive-scheduling-laws),
  [7shifts on predictive scheduling](https://www.7shifts.com/blog/predictive-scheduling-for-restaurants/)).
- Allergens on the menu and calorie labelling for chains of 20 or more.

**Sample data**: one 60-seat restaurant, 16 tables in 3 sections, 2 menus (lunch, dinner) with 40 items and modifier
groups, 30 recipes over 120 inventory items from 5 suppliers, 14 staff with a two-week schedule, 6 weeks of checks
(about 150 a day) with tips, weekly counts, 2 months of supplier invoices, daily temperature readings with two out of
limit, one tip pool per week.

### Research or testing lab

Two shapes share most models: an academic or biotech **research lab** (experiments, samples, notebooks, no customers)
and a **testing lab** (clinical under CLIA, or a contract lab testing water, food or materials, often accredited to
ISO/IEC 17025), which has clients, orders, results and reports. The blueprint is one business with a setup answer.

**How it runs**
- Daily: samples received and accessioned with labels and chain of custody; stored in freezers or racks by box
  position; experiments or test runs on instruments following versioned protocols; results recorded, reviewed and (for
  testing) released in a report; instrument and freezer temperature checks; notebook entries.
- Weekly: reagent and consumable orders; instrument bookings; quality control runs reviewed against limits; lab
  meeting.
- Monthly: inventory of reagents with lots and expiry; equipment maintenance and calibration; invoices to clients
  (testing) or grant spending reports (research).
- Yearly: proficiency testing (clinical), accreditation audits, safety training, chemical inventory reporting, grant
  renewals, data retention.

Sources: LIMS workflow from receipt to report
([SoftComputer LIMS
workflow](https://www.softcomputer.com/2024/03/10/what-is-the-basic-workflow-of-a-laboratory-information-management-system/),
[CDC LIMS script](https://reach.cdc.gov:443/sites/default/files/video-transcripts/what-is-a-LIMS_Script.pdf));
ISO/IEC 17025 custody and calibration records ([Food Safety Tech](https://foodsafetytech.com/tag/iec-17025/),
[Contract Laboratory](https://contractlaboratory.com/?p=228580)).

**Software today**
- Electronic lab notebook and molecular biology: Benchling (structured biology data and sample tracking), LabArchives
  (notebook-centred), SciNote, Labguru (notebook plus inventory)
  ([Scispot comparison, a competitor](https://www.scispot.com/blog/labarchives-vs-benchling-vs-scispot),
  [G2 Benchling vs LabArchives](https://www.g2.com/compare/benchling-vs-labarchives-research-notebook)).
- LIMS for testing: Sapio, LabWare, STARLIMS, CloudLIMS; clinical LIS products interface instruments over HL7 v2 and
  ASTM E1394 (CLSI LIS2-A2), often through middleware ([CDC IICC
  handout](https://www.cdc.gov/cliac/docs/addenda/cliac0418/15a_IICC_LAW_and_LIVD_Handout.pdf),
  [Pathology Outlines middleware](https://pathologyoutlines.com/topic/informaticsmiddleware.html)).
- Pain points: high custom cost of instrument interfaces and inconsistent vendor extensions (CDC IICC handout);
  notebooks that do not track samples (Scispot, a competitor's claim).

**Apps**
- Bench (research): investigations and studies, protocols with versions, experiments, notebook, results and figures.
- Samples: accessioning, labels, boxes and positions, aliquots, custody transfers, disposal.
- Testing (testing labs only): test catalogue, client orders, worklists, results with review and release, reports
  (certificate of analysis), amendments.
- Instruments: booking, calibration, maintenance, readings.
- INV: reagents and consumables with lots and expiry, orders, receiving into storage.
- LOG: freezer temperatures, QC runs, safety training, credentials. PEOPLE, FIN (client invoices or grant budgets).

**Models**
- Used: `science.investigation` (`investigation`, `study`, `investigator`, `funding`, `ethicsApproval`),
  `science.protocol`, `science.sample` (`sample` with subtypes, `boxPosition`, `custodyTransfer`, `sampleLabel`),
  `science.assay` (`assay`, `assayRun`, `well`, `deviation`), `science.instrument` (`instrument`, `booking`),
  `science.measurement` (`calibration`, `reading`), `science.material` (`material`, `lot`), `science.observation`,
  `science.analysis` (`notebook`, `result`, `figure`), `science.biology` (strains, plasmids, cell lines, sequences),
  `science.chemistry.chemicalInventory`, `business.procurement`, `business.budget`, `business.invoice`.
- Missing:
  - *`science.sample.storageUnit`* (freezer, rack, its temperature range) above `boxPosition`.
  - *`science.testing.testDefinition`* (analytes, method, unit, reference or specification range, turnaround, price),
    *`testOrder`* (client, samples, tests, priority, due), *`testResult`* (analyte, value, unit, flag, reviewed by,
    released at), *`testReport`* (version, signed, amended from). `science.observation` can hold the value; the order
    and release workflow is what is missing.
  - *`science.quality.qcRun`* and *`controlResult`* (control lot, expected range, rule violated), *`proficiencyTest`*.
  - A lens `science.material.lot` → *`business.inventory.inventoryLot`* when the business lot exists.

**Flows**

| From | To | Trigger |
|---|---|---|
| `testOrder` accepted | `sample` records with labels | samples received |
| `assayRun` completed | `testResult` drafts (through `wellToObservation`) | run closed |
| `testResult` released | `testReport` and `invoiceItem` | all results of an order released |
| `assayRun` consumption | `movement` against reagent lots | run closed |
| purchase received | `science.material.lot` and storage location | receiving |
| `reading` of a freezer out of range | `incident`, notify the lab manager | reading saved |
| `stockVial` taken | `sample` (`stockVialToSample` exists) | vial used |

**Roles**: principal investigator or lab director (all, signs reports); lab manager (inventory, instruments, safety,
people); scientist or technologist (own experiments, runs, results; cannot release own results where review is set);
research associate or student (assigned studies and samples); accessioner (receiving, labels); client (testing: own
orders and released reports, through a portal); finance (budgets, invoices).

**Setup questions**: research or testing; clinical (CLIA) or non-clinical; accreditation (ISO/IEC 17025, CAP, none);
sample types and storage units; instruments; whether results need second review; report template; label printer and
barcode format; clients and price list (testing); grants and budgets (research).

**Connections**: instruments and middleware (HL7 v2, ASTM; a local agent would be needed, unverified how statenet
reaches one); label printers; reagent suppliers' catalogues; e-signature; the ordering systems of clients (clinical:
HL7 orders from EHRs); grant systems (none with an open API checked).

**Scale**
- Sole proprietor: a consultant or a small testing service; samples, results and invoices only.
- Small business or research group: everything above, one site.
- Enterprise: several sites, central sample biobank, 21 CFR Part 11 electronic signatures and audit trails in GxP work
  ([IntuitionLabs GxP ELN
  comparison](https://intuitionlabs.ai/pdfs/gxp-eln-comparison-benchling-idbs-labarchives-56caa4345ce71c59.pdf)),
  instrument integration across sites.

**Regulated data and obligations (warnings)**
- Clinical testing: CLIA (42 CFR 493) with record retention of at least two years for most test records and longer
  for pathology reports ([Cornell LII 493.1105](https://www.law.cornell.edu/cfr/text/42/493.1105),
  [Illinois CLIA retention](https://dph.illinois.gov/topics-services/health-care-regulation/clia/laboratory-record-retention-requirements.html));
  patient data under HIPAA. Clinical testing should come after the doctor's office.
- OSHA Laboratory Standard: a written chemical hygiene plan and an officer
  ([OSHA 1910.1450](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1450)).
- Human samples and participants: ethics approvals (`science.investigation.ethicsApproval`), consent.
- Biosafety levels, select agents, hazardous waste: flags only; not researched here.

**Sample data**: a research group with 3 studies, 2 protocols with versions, 200 samples in 4 freezers with box
positions and aliquots, 12 assay runs on 3 instruments with calibrations, 40 reagent lots (3 expiring), a month of
freezer readings with one excursion; for testing, 10 clients, 15 test definitions, 60 orders with results, 2 amended
reports, QC runs with one rule violation.

### Doctor's office (small primary-care practice)

**How it runs**
- Daily: scheduling and reminders; check-in with insurance eligibility check and copay; intake and vitals; visit with
  history, exam, assessment and plan; orders for labs and imaging; prescriptions sent electronically; coding and charge
  capture; claims sent through a clearinghouse; patient messages, refills, results to review.
- Weekly: claim rejections and denials worked; remittances (ERA) posted; prior authorisations; recall lists.
- Monthly: patient statements; accounts receivable aging by payer; supply and vaccine inventory; provider productivity.
- Yearly: payer contracts and fee schedules; credentialing; HIPAA risk analysis; quality reporting; CLIA certificate
  for waived tests run in the office.

Sources: revenue cycle steps ([Maryland RCM
intro](https://health.maryland.gov/pophealth/Documents/Introduction%20to%20Revenue%20Cycle%20Management.pdf),
[RXNT small practice RCM](https://www.rxnt.com/revenue-cycle-management-strategies-for-small-independent-practices/)).

**Software today**
- EHR with practice management and billing: athenaOne, eClinicalWorks, Elation Health, NextGen, AdvancedMD; Jane for
  allied health ([athenahealth small practice](https://www.athenahealth.com/solutions/medical-practices),
  [Elation billing](https://discover.elationhealth.com/billing-ehr-practice-management/),
  [KLAS small practice](https://klasresearch.com/report/small-practice-ambulatory-emr-pm-2-10-physicians-2022-functionality-and-value-top-of-mind-for-small-practices/1975)).
- Clearinghouses (Waystar, Availity), e-prescribing through the Surescripts network.
- Pain points: denials from eligibility errors found only after the fact; nobody owning the denial queue; small staff
  with no buffer (sources above; one vendor's estimate of 27 percent of denials from eligibility is unverified).

**Apps**
- BOOK: appointment types by provider and length, templates, reminders, waitlist.
- Front desk: registration, coverage, eligibility, copay collection, forms and consents.
- Chart: problems, allergies, medications, immunisations, vitals, notes, orders, results, care plans.
- Billing: charges with codes, claims, rejections, remittance posting, denials, patient statements.
- Patient portal: appointments, messages, results, statements, forms.
- INV (vaccines and supplies with lots and expiry), LOG (vaccine fridge temperatures, credentials), PEOPLE, FIN.

**Models**
- Used: `industry.healthcare.patient` (`patient`, `relatedPerson`), `industry.healthcare.encounter` (`encounter`,
  `practitionerRole`, `vitalSignEntry`), `industry.healthcare.carePlan`, `industry.healthcare.claim` (`claim` with
  professional subtype, `claimLine`), the lens `claimToInvoice`, `business.invoice`, `business.payment`.
- Missing:
  - *`business.appointment`* (above).
  - *`industry.healthcare.coverage`*: `coverage` (payer, plan, member id sensitive, subscriber, relationship, priority),
    `eligibilityCheck` (270/271 result: active, copay, deductible remaining).
  - *`industry.healthcare.clinical`*: `condition`, `allergyIntolerance`, `medicationRequest`, `immunization`,
    `serviceRequest` (lab or imaging order), `diagnosticReport` and `observation` results, `clinicalNote`. The
    `personal.health` models (allergy, condition, immunization, labResult, medication) are the patient's own view; a
    lens to them lets a patient copy their record into their personal apps.
  - *`industry.healthcare.billing`*: `charge` (procedure code, modifiers, diagnosis pointers, units, fee),
    `remittance` and `remittanceLine` (835: paid, allowed, adjustment reason codes), `denial` work item,
    `feeSchedule`, `patientStatement`.
  - *`common.consent`* for HIPAA authorisations and notice acknowledgements.

**Flows**

| From | To | Trigger |
|---|---|---|
| `appointment` checked in | `encounter` | arrival |
| `encounter` signed | `charge` lines | note signed |
| `charge` lines | `claim` and `claimLine` | charges approved |
| `claim` | `invoice` (`claimToInvoice` exists) | claim submitted |
| `remittanceLine` | `paymentApplication` and adjustments; patient balance to `patientStatement` | ERA posted |
| `immunization` given | `movement` on the vaccine lot | dose recorded |
| copay collected | `payment` and `cashEntry` | check-in |

**Roles**: physician (chart, sign notes, orders, prescriptions); nurse practitioner or physician assistant (same, with
the state's supervision rules); medical assistant (intake, vitals, rooming, refill requests queued); front desk
(scheduling, registration, eligibility, copays; no clinical notes); biller (charges, claims, remittances, statements;
minimum clinical detail); practice manager (all but clinical notes); patient (portal).

**Setup questions**: specialty; providers and their NPIs (public identifiers); appointment types and
lengths; payers accepted and fee schedules; clearinghouse; e-prescribing on or off (EPCS needs identity proofing);
in-office waived tests; patient portal on or off; HIPAA privacy officer named.

**Connections**: clearinghouse for 837 claims, 270/271 eligibility, 276/277 status and 835 remittances
([CMS adopted
standards](https://www.cms.gov/about-cms/what-we-do/administrative-simplification/hipaa/adopted-standards-operating-rules));
e-prescribing through a certified Surescripts vendor, with a third-party audit required for controlled substances
([Surescripts EPCS](https://surescripts.com/node/957),
[DEA EPCS Q&A](https://deadiversion.usdoj.gov/faq/epcs-faq.html));
reference labs (HL7 orders and results); immunisation registries; card payments. Each is a certified intermediary: a
canned business can only hand off to one, never be one.

**Scale**
- Sole proprietor: one physician, often direct primary care with memberships instead of insurance claims, which removes
  the billing app and adds `business.subscription` ([guide on DPC vs
  insurance](https://www.guideflow.com/blog/primary-care-ehr-software)).
- Small business: 2 to 10 providers, everything above.
- Enterprise: many sites, central billing office, referrals inside the network, certified EHR requirements; out of
  scope for a canned business.

**Regulated data and obligations (warnings)**
- HIPAA Privacy and Security Rules: a required risk analysis, access controls, audit logs, business associate
  agreements with every service that holds patient data, statenet providers included
  ([HHS risk analysis](https://www.hhs.gov/hipaa/for-professionals/security/guidance/guidance-risk-analysis),
  [HHS small provider FAQ](https://www.hhs.gov/hipaa/for-professionals/faq/how-can-a-small-provider-implement-the-standards-in-security-rule/index.html)).
  A provider hosting this business would need to sign BAAs; this is the main reason it comes last.
- Code systems: CPT is licensed by the AMA and CDT by the ADA; ICD-10-CM is published by CMS and CDC (licensing of each
  unverified here, matching the design's note on SNOMED CT and ICD-10).
- Controlled substance prescribing (DEA EPCS); CLIA certificate of waiver for in-office tests; state record retention.

**Sample data**: 2 physicians and 1 nurse practitioner, 300 patients with empty sensitive fields, 4 weeks of
appointments, 200 encounters with vitals and notes, 150 claims in every status, 40 remittance lines with 6 denials,
vaccine lots with fridge readings.

**Variant: dental office.** The same blueprint with a tooth chart (*`toothCondition`*, *`perioReading`*), treatment
plans with phased procedures, hygiene recall, dental claims (837D) and imaging. Software: Dentrix, Eaglesoft, Open
Dental ([G2 comparison](https://www.g2.com/compare/dentrix-vs-open-dental-vs-eaglesoft)). Tooth numbers 1 to 32 are
integer-like, so they must be values, never keys of an ordered map.

### Retail shop (independent, physical plus online)

**How it runs**
- Daily: open the till with a float; sell, return and exchange at the counter; online orders picked, packed, shipped
  or held for pickup; stock shared between the shop and the website; end-of-day close with counted cash.
- Weekly: receiving and price labels; reorders from vendors; staff schedule; promotions and email.
- Monthly: cycle counts; markdowns of slow stock; sales tax returns per jurisdiction; month-end books.
- Yearly: full stocktake; open-to-buy and seasonal buying; economic nexus review for out-of-state online sales;
  W-2s and 1099s.

**Software today**
- POS with ecommerce: Shopify POS (one admin for shop and site), Lightspeed Retail (syncs to Shopify), Square for
  Retail, Clover ([Shopify vs Lightspeed, by Shopify](https://www.shopify.com/pos/shopify-vs-lightspeed),
  [Lightspeed Shopify integration](https://www.lightspeedhq.com/integrations/shopify/)).
- Accounting (QuickBooks, Xero), sales tax (Avalara, TaxJar), email (Klaviyo, Mailchimp), shipping (ShipStation).
- Pain points: stock sync between two systems needing rules for returns, transfers and manual adjustments
  ([scandiweb on Lightspeed and Shopify](https://scandiweb.com/shopify-integrations/lightspeed-retail)); overselling.

**Apps**: POS (registers, tills, returns, exchanges, gift cards, loyalty, customer lookup); SHOP (catalogue, variants,
cart, checkout, pickup in store, shipping); INV (one stock across channels, transfers, counts, purchase orders,
receiving, labels); CRM (customers, segments, email consent); PEOPLE (schedule, time clock, commission optional); FIN.

**Models**
- Used: `industry.retail.storefront` (`store`, `openingHours`, `storeChannel`), `industry.retail.cart`,
  `industry.retail.pointOfSale`, `industry.retail.loyalty`, `business.product` (`product`, `variant`, `feature`,
  `productCategoryAssignment`), `business.pricing` (`priceList`, `promotion`), `business.inventory`, `business.order`
  (`order`, `returnRequest`), `business.shipment`, `business.procurement`, `business.tax`, `business.marketing`.
- Missing: *`business.giftCard`*; *`business.inventory.stockTransfer`* between stores and a warehouse (one movement out,
  one in, with a status in transit); *`business.inventory.inventoryReservation`* (stock held for an online order not
  yet picked); *`business.scheduling`*; *`business.payroll.commissionPlan`*; *`common.consent`*. The retail
  vertical is otherwise the most complete in the library.

**Flows**

| From | To | Trigger |
|---|---|---|
| `saleReceipt` lines | `movement` (out) | sale closed |
| `cart` | `order` (`cartToOrder` exists) | checkout |
| `order` placed | `inventoryReservation` | order placed |
| `orderItem` | `shipmentItem` (`orderItemToShipmentItem` exists) | packed |
| `returnRequest` accepted | `movement` (in) and refund `payment` | return received |
| `saleReceipt` with a member | `pointsEntry` | sale closed |
| `tillSession` closed | `cashEntry` | close |
| purchase received | `movement` (in) and supplier bill `invoice` | receiving |

**Roles**: owner; store manager (all but setup, approves refunds and price overrides); sales associate (POS, own
schedule, customer lookup); stock and fulfilment (receiving, picking, packing, counts); bookkeeper (FIN).

**Setup questions**: channels (shop, website, marketplaces); stores and stock locations; product types and variants;
loyalty program on or off; gift cards; returns policy (days, refund or credit); shipping methods and pickup; sales tax
registrations; commission on or off; payment provider.

**Connections**: card payments; shipping carriers and label services; sales tax calculation (Avalara, TaxJar);
marketplaces (Amazon, Etsy; unverified which suit a canned app); email marketing; accounting export; barcode and
receipt printers.

**Scale**: a sole proprietor sells at markets and online with one stock location and no staff; a small business is the
above; an enterprise has chains of stores with transfers, a warehouse, central buying and the library's
`business.inventory.enterpriseInventoryItem` and `business.product.enterpriseProduct` variants.

**Regulated data and obligations (warnings)**: PCI DSS (the SAQ type depends on how cards are taken)
([PCI SAQ guidance](https://listings.pcisecuritystandards.org/pci_security/completing_self_assessment)); sales tax
economic nexus in each state where online sales pass its threshold, $100,000 or 200 transactions in many states
([Wayfair opinion](https://www.supremecourt.gov/opinions/17pdf/17-494_j4el.pdf),
[Tax Foundation on marketplace facilitators](https://taxfoundation.org/research/all/state/marketplace-facilitator-laws/));
marketing consent for email and SMS; consumer return and refund notices by state.

**Sample data**: one shop and a website, 300 products with 800 variants in 12 categories, 3 vendors, 6 months of
receipts (40 a day) and online orders (10 a day) with shipments, 25 returns, 400 customers with 120 loyalty members,
monthly cycle counts, a transfer to a pop-up location.

### Hair or beauty salon

**How it runs**
- Daily: appointments booked online, by phone and walk-in; reminders; check-in; services by stylist with colour
  formulas noted; retail add-ons; checkout with tip split per provider; rebooking at checkout; sanitation of tools.
- Weekly: schedules and time off; back-bar and retail stock orders; no-show and cancellation fees.
- Monthly: commission and tip payouts; booth rent collected from renters; product usage per service; marketing to
  lapsed clients.
- Yearly: licence renewals for the salon and each practitioner; price changes; 1099s for renters.

**Software today**: Vagaro (commission tiers, marketplace), GlossGenius (flat payment fee, aimed at solo stylists and
booth renters), Boulevard (premium, own POS), Fresha (booking, add-ons for the rest per a competitor), Zenoti (groups,
automatic back-bar deduction) ([Booksy roundup, a competitor](https://biz.booksy.com/blog/best-salon-software-2026),
[Zenoti comparison, a competitor](https://zenoti.com/thecheckin/best-salon-software-comparison),
[Capterra Vagaro vs Boulevard](https://www.capterra.com/compare/153752-180087/Vagaro-vs-Boulevard)). Pain points:
team features gated in higher tiers, marketplace listings that send clients to competitors, retail inventory weak.

**Apps**: BOOK (services, durations with processing time, stylist skills, chairs, online booking, deposits, no-show
fees, rebooking); POS (services and retail on one ticket, tips per provider, gift cards, packages); CRM (client cards,
formulas, photos with consent, birthdays, lapsed clients); INV (retail and back bar, usage per service); PEOPLE
(schedule, commission, tips, booth renters); LOG (sanitation, licences); FIN.

**Models**
- Used: `industry.retail.pointOfSale`, `industry.retail.loyalty`, `business.product`, `business.inventory`,
  `business.customerRelationship.customer`, `business.payroll`, `common.agreement` (rental agreement),
  `business.subscription` (memberships).
- Missing: *`business.appointment`*; *`business.payroll.commissionPlan`* (rate by service and retail, tiers) and
  *`commissionEntry`*; *`tipShare`*; *`industry.personalCare.clientFormula`* (client, service, products, ratios,
  developer, processing time); *`boothRental`* as a rent charge on an agreement with a renter who is not an employee;
  *`business.giftCard`*; *`common.compliance.credential`*. A small vertical *`industry.personalCare`* (salon, spa,
  barber, nails) could hold the formula and service menus.

**Flows**: completed `appointment` → ticket on `saleReceipt`; receipt service lines → `commissionEntry` and
`tipShare`; service lines × back-bar usage → `movement`; booth `agreement` → monthly `invoiceItem`; no-show →
fee `payment`; checkout → next `appointment` (rebook).

**Roles**: owner; salon manager; front desk (booking, checkout); stylist or technician (own book, own clients and
formulas, own commission); booth renter (own book and clients only; no access to the salon's other clients);
assistant; bookkeeper.

**Setup questions**: employees, commission, booth renters or a mix; services and durations; online booking and
deposits; cancellation window and fee; tip handling; retail sold; memberships or packages; licences held.

**Connections**: card payments with tip prompts; SMS reminders; payroll; accounting export; marketplaces (unverified
fit).

**Scale**: a solo stylist or renter needs BOOK, POS and FIN; a small salon all apps; a chain adds central services and
prices, transfers of retail stock, and per-location reports.

**Regulated data and obligations (warnings)**: worker classification: a fixed booth rent points to an independent
contractor, a share of receipts to an employee (IRS Rev. Rul. 73-592 as cited in SS-8 letters)
([IRS SS-8 letter example](https://www.irs.gov/pub/ss8/05PCP027698.pdf),
[Vagaro booth rental guide](https://www.vagaro.com/learn/salon-commission-vs-booth-rental-guide)); licences displayed
and sanitation rules by state board
([Georgia](https://sos.ga.gov/28-guidelines-cosmetology-salon-barber-shop-school-sanitary-regulations),
[California pedicure log](https://www.barbercosmo.ca.gov/consumers/infect_cont_factsheet.pdf)); PCI; consent for
photos and SMS.

**Sample data**: 6 stylists (4 employees on commission, 2 renters), 25 services, 3 weeks of appointments with 5
no-shows, 300 clients with formulas on 80, 60 retail products, a month of tickets, commission and tip reports.

### General contractor (residential)

**How it runs**
- Daily: crews and subcontractors on site; daily logs with weather, photos and hours; client messages; purchases of
  materials charged to a job and cost code; change requests.
- Weekly: schedule updates; subcontractor coordination; client selections due; invoices from subs and suppliers
  coded and approved.
- Monthly: draw requests or progress invoices against a payment schedule with retainage; lien waivers collected with
  each payment; job cost reports (budget against committed and actual); work in progress.
- Per job: lead, site visit, estimate, proposal, contract, permits, schedule, build, inspections, punch list,
  completion, warranty.
- Yearly: licence and insurance renewals, 1099s to subcontractors, lead-safe certification.

**Software today**: Buildertrend (which acquired CoConstruct), JobTread, Houzz Pro, Procore for larger firms
([Capterra Buildertrend vs JobTread](https://www.capterra.com/compare/70092-218503/Buildertrend-vs-JobTread),
[G2 CoConstruct vs JobTread](https://www.g2.com/compare/co-construct-coconstruct-vs-jobtread)). Pain points: price
(Buildertrend unpublished or about $499 a month per one source), complexity for small builders, double entry with
accounting. Feature depth for selections and draws was not confirmed in these sources (unverified).

**Apps**: CRM (leads, proposals); estimating (cost codes, assemblies, markup, proposal); WORK (job schedule, tasks,
daily logs, punch lists, photos); job costing (budget, commitments, actuals); billing (payment schedule, draws,
retainage, change orders); client portal (selections, approvals, payments); DOCS (contracts, change orders, lien
waivers, e-signatures); INV (materials, light); FIN.

**Models**
- Used: `industry.construction` (`jobSite`, `dailyLog`, `bidPackage`, `bidLine` by CSI division, `changeOrder`,
  `approval`, `siteInspection`, `punchItem`), `business.project`, `business.workEffort`, the lens `punchItemToTask`,
  `business.procurement`, `business.pricing.priceQuote`, `business.customerRelationship`, `common.agreement`.
- Missing:
  - *`industry.construction.costing`*: `costCode`, `jobBudgetLine` (cost code, budget, committed, actual, forecast),
    `commitment` (subcontract or purchase order to a sub), `costEntry`.
  - *`industry.construction.billing`*: `paymentSchedule`, `drawRequest` (period, percent complete per line,
    retainage held and released), `lienWaiver` (party, conditional or unconditional, progress or final, amount,
    through date, received).
  - *`industry.construction.selection`*: `selection` (room, category, allowance, chosen option, overage, due, client
    approval).
  - *`industry.construction.permit`* held by the builder (a lens to `industry.publicSector.permit.permitApplication`).
  - *`business.fieldService`* for crews; *`common.compliance.credential`* (licence, insurance, lead-safe).

**Flows**: approved `priceQuote` → `project` and `jobBudgetLine`s; approved `changeOrder` → budget lines and the
payment schedule; supplier bill coded → `costEntry`; `drawRequest` approved → `invoice`; sub payment → requires a
received `lienWaiver`; selection overage → `changeOrder`; `punchItem` → `projectTask` (lens exists); crew
`timeClockEntry` → `costEntry` and payroll.

**Roles**: owner; project manager (jobs, budgets, change orders, draws); site superintendent (schedule, daily logs,
punch, crew time); estimator (estimates, cost codes); office manager or bookkeeper (bills, draws, payroll); crew
member (own schedule, time, logs, photos); subcontractor (own tasks, upload invoices and waivers); client (portal:
selections, approvals, payments, photos).

**Setup questions**: kinds of work (remodel, new build, repair); cost code list (CSI divisions or a simple list);
contract type (fixed price or cost plus, markup); deposit and payment schedule; retainage percent; lien waiver rules
of the state; client portal; employees or subcontractors; states licensed in.

**Connections**: payments (cards and ACH); accounting export; e-signature; supplier catalogues (unverified);
permit portals (none with open APIs checked).

**Scale**: a sole proprietor handyman needs estimates, jobs and invoices (and is closer to the field service variant
below); a small builder all apps; an enterprise adds multiple project managers, commercial submittals and RFIs, AIA
progress billing, and a procurement department.

**Regulated data and obligations (warnings)**: mechanics' lien notices and waivers by state; in California the prime
contract carries the lien warning and subs send preliminary notices
([CSLB on mechanics
liens](https://cslb.ca.gov/consumers/Legal_Issues_For_Consumers/Mechanics_Lien/How_To_Prevent_A_Mechanics_Lien.aspx),
[CSLB waiver forms](https://cslb.ca.gov/consumers/legal_issues_for_consumers/Mechanics_Lien/Conditional_And_Unconditional_Waiver_Release_Form.aspx));
EPA lead-safe rules for paid work disturbing paint in pre-1978 homes, with firm certification and records
([EPA RRP FAQ](https://www.epa.gov/lead/frequent-questions-general-information-about-rrp-rule)); contractor
licensing and home improvement contract rules by state; OSHA safety (not researched here); 1099 reporting.

**Sample data**: 4 jobs (kitchen remodel, bathroom, addition, deck) in different phases, 60 cost codes, budgets with
commitments and actuals, 8 subcontractors with waivers (one missing), 3 change orders, 2 draws with retainage, 20
selections with 3 overages, 30 days of daily logs with photos.

**Variant: cleaning or home service business.** A field-service business: recurring service plans, visits on routes,
crews, checklists per visit, quotes by home size, card on file. Software: Jobber (built-in routing), Housecall Pro
([Jobber vs Housecall Pro, by Jobber](https://getjobber.com/comparison/jobber-vs-housecall-pro/),
[Tech.co cleaning software](https://tech.co/field-service-management/cleaning-service-software)). It needs
*`business.fieldService`* and nothing else new; access notes and alarm codes are sensitive fields.

### Law firm (small)

**How it runs**
- Daily: intake of prospective clients; conflict check before any advice; engagement or non-engagement letter; matter
  opened; time recorded against matters; deadlines and court dates calendared; documents drafted and filed;
  client messages.
- Weekly: time entries reviewed; tasks and deadlines across matters; new matters and leads.
- Monthly: pre-bills reviewed and invoices sent; payments applied from trust only after billing; trust account
  three-way reconciliation (bank, trust journal, client ledgers); aged receivables; expenses advanced.
- Yearly: IOLTA reporting and bar dues; CLE credits; malpractice insurance renewal; closed files archived for the
  retention period.

Sources:
[ABA intake and conflicts](https://www.americanbar.org/groups/young_lawyers/resources/after-the-bar/practice-management/how-the-legal-client-intake-and-conflict-check-process-works/),
[Clio conflict check](https://www.clio.com/blog/conflict-check-how-to/),
[MyCase three-way reconciliation](https://www.mycase.com/blog/law-firm-financial-management/three-way-trust-account-reconciliation/).

**Software today**: Clio (matters, billing, trust with three-way reconciliation), MyCase (trust as a paid add-on),
PracticePanther; intake in Clio Grow or Lawmatics; trust-only tools TrustBooks and Soluno
([Clio accounting](https://www.clio.com/accounting/),
[PracticePanther trust](https://www.practicepanther.com/billing/trust-accounting/),
[ABA on online trust tools](https://www.americanbar.org/groups/law%5Fpractice/resources/law-practice-today/2025/may-2025/what-precautions-should-lawyers-using-online-services-to-manage-trust-accounts-be-aware-of/)).
Pain points: trust reports too thin for strict states, so firms rebuild them by hand (per a third-party review); a
separate tool for bank reconciliation and financial statements.

**Apps**: intake and CRM (leads, conflict search, engagement letters); matters (parties, deadlines, tasks, documents,
notes); time and billing (timers, UTBMS codes, expenses, pre-bills, invoices); trust (deposits, transfers to operating
on billing, client ledgers, three-way reconciliation); DOCS (templates, e-signatures); client portal; FIN.

**Models**
- Used: `industry.legal` (`matter`, `matterParty`, `filing`, `courtDeadline`, `legalTimeEntry` with UTBMS codes,
  `legalInvoice`, `conflictSearch`, `conflictHit`), the lens `legalTimeToTimeEntry`, `business.workEffort`,
  `business.invoice`, `business.payment`, `business.customerRelationship.lead`, `common.agreement`, `common.document`.
- Missing: *`business.accounting.trustLedger`* with `trustAccount`, `trustEntry` (client, matter, deposit or
  disbursement, cleared), `trustReconciliation` (bank, journal and sum of client ledgers, each balance and the
  difference); *`industry.legal.retainer`* (amount, evergreen minimum); *`industry.legal.expenseEntry`* (disbursement,
  UTBMS expense code, billable); *`industry.legal.engagement`* as an agreement subtype with scope and fee type
  (hourly, flat, contingency); *`industry.legal.courtEvent`* (hearing, trial) if `courtDeadline` does not cover it.

**Flows**: `lead` → `conflictSearch` → on clear, `matter` and engagement `agreement`; `legalTimeEntry` → `timeEntry`
(lens exists) → `invoiceItem`; invoice approved → `trustEntry` transfer to operating, never before; retainer received →
`trustEntry` deposit; `courtDeadline` → calendar events and reminders; matter closed → refund of the remaining trust
balance.

**Roles**: partner or owner (all, approves trust transfers); associate (own and assigned matters, time); paralegal
(matters, documents, deadlines, time; no trust transfers); legal assistant or intake (leads, conflicts, scheduling);
bookkeeper (billing, trust reconciliation, no matter notes); client (portal: own matters, invoices, documents).

**Setup questions**: practice areas; jurisdictions (bar rules, trust retention period); fee types; billing increments
(0.1 hour); UTBMS codes on or off; trust account and IOLTA; conflict search sources; client portal; e-signature.

**Connections**: payments with separate trust and operating accounts (LawPay is common; the processor must never take
fees from trust, a rule in many states, unverified here per state); e-filing (court-specific, unverified); calendaring;
accounting export; e-signature.

**Scale**: a solo lawyer needs matters, time, billing and trust; a small firm adds roles, intake and the portal; an
enterprise firm adds conflicts across offices, budgets per matter for corporate clients, LEDES e-billing and records
management.

**Regulated data and obligations (warnings)**: client trust funds under Rule 1.15: segregated, complete records kept
for five years in the Model Rule and six or seven in some states
([ABA Model Rule
1.15](https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/rule_1_15_safekeeping_property/),
[Massachusetts 1.15](https://www.mass.gov/supreme-judicial-court-rules/rules-of-professional-conduct-rule-115-safekeeping-property),
[California 1.15](https://www.calbar.ca.gov:443/Portals/0/documents/rules/Rule_1.15.pdf)); confidentiality and
privilege of client data; conflicts before advice; the matter's notes are among the most sensitive data a provider will
hold.

**Sample data**: 3 lawyers and a paralegal, 25 matters across 3 practice areas, 60 parties, 40 deadlines, 3 months of
time entries, 30 invoices, a trust account with 12 client ledgers reconciled for 3 months (one with a difference to
explain), 5 conflict searches with 2 hits.

### Property manager (residential rentals)

**How it runs**
- Daily: maintenance requests triaged into work orders for vendors or staff; tenant and owner messages; showings and
  applications; rent payments received.
- Monthly: rent charged on the first, late fees after the grace period, reminders and notices; owner statements with
  income, expenses and the management fee; owner distributions; bank reconciliation of the trust account; vendor bills.
- Per tenancy: listing, showings, application with screening, approval or adverse action notice, lease and deposit,
  move-in inspection, renewals, notice, move-out inspection, itemised deposit return by the state's deadline.
- Yearly: renewals and rent increases (with local caps), 1099s to owners and vendors, owner tax packets, inspections,
  insurance.

**Software today**: AppFolio (own screening, owner statements, mid to large portfolios), Buildium (TransUnion screening,
owner portal, from about $192 a month on its Growth tier per one source), Rent Manager, Yardi Breeze; for small
landlords TurboTenant, RentRedi, Rentec Direct
([G2 three-way comparison](https://www.g2.com/compare/appfolio-property-manager-vs-rent-manager-vs-buildium),
[Buildium vs AppFolio, by Buildium](https://www.buildium.com/blog/buildium-vs-appfolio),
[TurboTenant review](https://www.turbotenant.com/reviews/appfolio-vs-yardi-vs-buildium/)). Pain points: owner packages
built by export (claimed by a competitor), price for small portfolios.

**Apps**: properties (buildings, units, owners, management agreements); leasing (listings, showings, applications,
screening, leases, renewals); rent (charges, late fees, payments, deposits, notices); maintenance (requests, work
orders, vendors, inspections); owners (statements, distributions, portal); tenant portal; DOCS; FIN with trust.

**Models**
- Used: `industry.realEstate` (`property`, `building`, `unit`, `tenant`, `lease`, `rentCharge`, `maintenanceRequest`,
  `workOrder`, `vendorVisit`, `unitListing`, `showing`), the lens `rentChargeToInvoiceItem`, `business.invoice`,
  `business.payment`, `business.procurement.supplier` (vendors), `common.agreement`, `business.accounting`.
- Missing: *`industry.realEstate.application`* (`rentalApplication`, `screeningResult` with the reporting agency and an
  adverse action notice); *`securityDeposit`* (held, where, interest rate, deductions, return due by state rule,
  returned); *`managementAgreement`* (owner, fee percent, reserve, minimum) as an agreement subtype;
  *`ownerStatement`* and *`ownerDistribution`*; *`unitInspection`* (move-in, move-out, items with condition and photos);
  *`leaseNotice`* (late, entry, non-renewal, served on); *`business.accounting.trustLedger`* per owner and per deposit.

**Flows**: `lease` active → monthly `rentCharge` → `invoiceItem` (lens exists); unpaid after grace → late fee charge and
`leaseNotice`; `maintenanceRequest` → `workOrder` → vendor bill → owner expense on `ownerStatement`; month close →
`ownerStatement` → `ownerDistribution` payment; application approved → `lease` and `securityDeposit`; move-out
`unitInspection` deductions → itemised deposit return by its due date.

**Roles**: owner of the management company; property manager (portfolio, leases, approvals); leasing agent (listings,
showings, applications; screening results summary only); maintenance coordinator and technician (requests, work
orders); accountant (rent, trust, owner statements); property owner (portal: own properties' statements and
documents); tenant (portal: pay, request, documents); vendor (assigned work orders, invoices).

**Setup questions**: own properties or manage for owners; units and buildings; management fee; rent due day, grace
period and late fee (subject to state caps); deposit amount, account and interest; screening provider and criteria
(applied the same to everyone); payment methods; maintenance approval limit; state and city (deposit, notice and rent
rules).

**Connections**: payments (ACH, cards, cash networks); tenant screening (TransUnion SmartMove, Experian; consumer
reporting agencies only); listing syndication (Zillow, unverified access); accounting export; e-signature.

**Scale**: an individual landlord with a few units needs rent, leases, maintenance and FIN, with no owners app; a small
manager all apps; an enterprise adds associations (HOA), commercial leases with CAM, and portfolios over thousands of
units.

**Regulated data and obligations (warnings)**: FCRA adverse action notices whenever a screening report influences a
denial, a co-signer or higher rent ([FTC for
landlords](https://www.ftc.gov/business-guidance/resources/using-consumer-reports-what-landlords-need-know));
security deposit limits, separate accounts, interest and return deadlines by state, 15 to 60 days
([Nolo deadlines](https://www.nolo.com/legal-encyclopedia/chart-deadline-returning-security-deposits-29018.html));
fair housing in screening and advertising (not researched here); local rent control; tenant identity and income
documents are sensitive.

**Sample data**: 3 owners, 5 properties with 40 units, 36 leases (2 ending, 1 in notice), 12 months of rent charges and
payments with 4 late, 25 maintenance requests with work orders across 6 vendors, 8 applications (1 denied with a
notice), owner statements for 3 months, 1 move-out with an itemised deposit return.

### Nonprofit (small charity)

**How it runs**
- Daily: gifts received online, by cheque and at events; acknowledgements and receipts; volunteer sign-ups.
- Weekly: volunteer shifts staffed; program activity recorded; donor follow-up; grant tasks.
- Monthly: gifts reconciled with the books; restricted funds tracked; board report; appeal mailings.
- Yearly: year-end giving campaign; year-end donor statements; grant reports to funders; audit or review; Form 990;
  state charitable registration renewals.

**Software today**: Little Green Light (small and mid-size, from $45 a month per G2), Bloomerang (retention focus,
volunteer module), DonorPerfect (from $119 a month per G2); volunteers in Bloomerang Volunteer, VolunteerHub, Better
Impact, Civic Champs; grants in Instrumentl ($299 a month and up per Capterra; Foundant GrantHub reportedly
discontinued, unverified); accounting in QuickBooks with classes for funds
([G2 Bloomerang vs LGL](https://www.g2.com/compare/bloomerang-vs-little-green-light),
[Capterra DonorPerfect vs LGL](https://www.capterra.com/compare/2698-123954/DonorPerfect-Fundraising-Software-vs-Little-Green-Light),
[Bloomerang volunteer](https://bloomerang.com/blog/volunteer-management-software),
[Capterra Instrumentl](https://www.capterra.com/p/233384/Instrumentl/reviews/),
[beancount on grant tools](https://beancount.io/blog/2026/09/18/grant-management-software-small-nonprofits-fluxx-instrumentl-smartsimple-granthub-guide)).
Pain points: donor, volunteer, grant and accounting data in four tools; restricted-fund reporting left to the
accountant; grant tools priced high for small nonprofits.

**Apps**: fundraising (donors, households, gifts, pledges, campaigns, appeals, acknowledgements, year-end statements);
volunteers (opportunities, shifts, sign-up, hours, waivers); grants (pipeline, applications, awards, deliverables,
reports); programs (activities, people served, outcomes); FIN with funds; CRM; DOCS; PEOPLE (staff).

**Models**
- Used: `business.fundraising` (`donor`, `donation`, `pledge`, `campaign`, `donationSummary`), the lens
  `donationToFundLine`, `business.accounting` (`fund`, `fundLine`, `journalLineToFundLine`), `business.budget`,
  `business.marketing` (appeals as campaigns and segments), `common.membership.householdMembership`, `common.event`.
- Missing: *`business.volunteer`*: `volunteer` (a party role), `volunteerOpportunity`, `volunteerShift`,
  `volunteerHours`; *`business.grant`*: `grant` (funder, amount, period, restriction, stage), `grantRequirement`
  (report or deliverable due), `grantReport`; *`business.fundraising.inKindGift`* (description, donor's or fair value,
  services not valued on the receipt); *`acknowledgement`* (letter or receipt with any goods and services value for
  quid pro quo gifts over $75); *`business.program`*: `program`, `serviceRecord`, `outcomeMeasure`;
  *`common.consent`* (volunteer waiver, communication preferences, do-not-share).

**Flows**: `donation` → `fundLine` (lens exists) and `cashEntry`; `donation` of $250 or more → `acknowledgement` due;
gift tied to an event with a benefit → `acknowledgement` with the quid pro quo value; `pledge` installment → expected
`donation`; `grant` awarded → restricted `fund` and `grantRequirement`s; `volunteerHours` → program and grant reports;
year end → donor statements from `donationSummary`.

**Roles**: executive director (all); development lead (donors, gifts, campaigns, grants); volunteer coordinator
(volunteers, shifts, hours; donor amounts hidden); program staff (programs, people served); bookkeeper (FIN, funds);
board member (reports read only); volunteer (own shifts and hours).

**Setup questions**: 501(c)(3) status and fiscal year; funds and their restrictions; gift types; acknowledgement
templates and timing; recurring giving; volunteers on or off and waiver; grants on or off; programs tracked; events
with ticket benefits; states registered for charitable solicitation.

**Connections**: online giving and recurring payments (Stripe; giving platforms such as Givebutter, unverified API
use); email; accounting export; mail houses (unverified); background checks for volunteers with vulnerable people
(unverified providers).

**Scale**: a volunteer-run group needs gifts, receipts and a simple ledger; a small nonprofit all apps; a large one adds
major gifts with prospect research, planned giving, multiple entities and a single audit.

**Regulated data and obligations (warnings)**: IRS written acknowledgement for single gifts of $250 or more and a
disclosure for quid pro quo payments over $75 ([IRS
substantiation](https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-organizations-substantiation-and-disclosure-requirements),
[Publication 1771](https://www.irs.gov/pub/irs-pdf/p1771.pdf), the latter unverified as the current link); net assets
with and without donor restrictions under ASU 2016-14, with Form 990 lines that lagged the standard
([Journal of Accountancy](https://www.journalofaccountancy.com/issues/2019/feb/nfp-financial-reporting-standard/),
[CapinCrouse](https://capincrouse.com/discrepancies-asu-no-2016-14-form-990/)); donor privacy and list sharing
([AFP Donor Bill of Rights](https://community.afpglobal.org/afpli/aboutus/ethics)); Schedule B donor names; state
charitable registration; safeguarding where volunteers work with children (not researched here).

**Sample data**: 400 donors in 300 households, 2 years of gifts (1,500) across 4 funds (2 restricted), 3 campaigns, 40
pledges, 5 grants in every stage with 8 requirements (1 overdue), 60 volunteers with 200 shifts and hours, 2 programs
with 150 service records, one gala with ticket benefits.

### Farm (mixed crop and livestock)

**How it runs**
- Daily: animals fed, watered and checked; treatments recorded with withdrawal dates; milk or eggs collected (if
  any); field operations in season (tillage, planting, spraying, harvest) with equipment and hours.
- Weekly: grazing rotation; feed inventory; sales at markets or to buyers; staff tasks.
- Seasonal: crop plans by field; seed, fertiliser and chemical purchases; breeding and calving or lambing; weaning,
  weighing and sales of animals; harvest into storage and sales contracts.
- Yearly: enterprise budgets per crop and herd; Schedule F and depreciation; insurance and government programs;
  pesticide applicator certification; soil tests every few years.

**Software today**: Farmbrite (crops, livestock, sales and inventory in one), AgriWebb (livestock first), Bushel Farm
(formerly FarmLogs, crop focus), Granular (crop operations), farmOS (open source, self-hosted)
([SourceForge Farmbrite alternatives](https://www.sourceforge.net/software/product/Farmbrite/alternatives),
[GetApp crop and livestock](https://www.getapp.com/industries-software/farm-management/f/crop-livestock-management/),
[OSU ag software library](https://u.osu.edu/agsoftwarelibrary/tag/record-keeping)). Pain points: crop tools weak on
livestock and the reverse; records kept on paper in the field and entered late.

**Apps**: fields (maps, soil tests, crop plans, operations, input applications); herd (animals, groups, breeding,
births, weights, treatments, movements, sales); INV (seed, feed, fertiliser, chemicals, harvested grain, with lots);
sales (buyers, contracts, farm stand or CSA through SHOP and POS); WORK (tasks, equipment, maintenance); PEOPLE
(seasonal labour); LOG (pesticide and VFD records, credentials); FIN (enterprise accounting).

**Models**
- Used: `industry.agriculture` (`field`, `soilSample`, `crop`, `planting`, `harvest`, `herd`, `animal`, `healthEvent`
  with vaccination and treatment subtypes), the lens `harvestToMovement`, `business.inventory`, `business.order`,
  `business.procurement`, `common.asset` (equipment) with `assetEventToMaintenance`, `business.budget`.
- Missing: *`industry.agriculture.field.fieldOperation`* (field, kind, equipment, operator, date, area) and
  *`inputApplication`* (product, EPA registration number, rate, area, target, applicator and certificate, re-entry and
  pre-harvest intervals); *`industry.agriculture.livestock.breedingEvent`* and *`birth`* (dam, sire, offspring);
  *`weightRecord`*; *`feedingRecord`* and *`ration`*; *`animalMovement`* (from, to, official ID, sale or death);
  a withdrawal end date on `healthEvent` treatments; *`vfdOrder`* (veterinarian, drug, animals, expiry);
  *`industry.agriculture.crop.grainContract`*; *`business.inventory.inventoryLot`* for chemicals, seed and grain bins.

**Flows**: `harvest` → `movement` into storage (lens exists); `inputApplication` → `movement` out of chemical stock and
a pesticide record; `feedingRecord` → feed `movement`; `animalMovement` sale → `order` and `invoice`; `healthEvent`
treatment → withdrawal hold blocking sale until its end date (a rule); `fieldOperation` hours → equipment
`assetEvent`; cost entries → enterprise (crop or herd) budget lines.

**Roles**: farm owner or operator (all); manager (plans, purchases, staff); field hand (operations, applications if
certified); livestock hand (feeding, treatments, weights); seasonal worker (tasks, time); bookkeeper (FIN); veterinarian
(treatments and VFD orders for the farm's animals, read only otherwise).

**Setup questions**: enterprises (which crops, which species); fields and acreage; organic or conventional; animal ID
system (official tags, RFID); direct sales (farm stand, CSA, markets) or commodity; restricted-use pesticides used;
labour (family, employees, H-2A, unverified rules); fiscal year and cash or accrual.

**Connections**: weather; equipment telematics (John Deere Operations Center has APIs, unverified access); grain
buyers' portals; state ID databases for animal traceability; payments for direct sales; accounting export.

**Scale**: a homestead or hobby farm needs animals, a garden plan and expenses; a small family farm all apps; an
enterprise operation adds many sites, precision agriculture data, grain marketing and payroll for crews.

**Regulated data and obligations (warnings)**: restricted-use pesticide records for certified private applicators
(two years under the federal program, which an Illinois Extension post says USDA rescinded in 2025; state rules still
apply; status unverified) ([USDA AMS pesticide records](https://www.ams.usda.gov/rules-regulations/pesticide-records),
[Illinois Extension](https://extension.illinois.edu/blogs/pesticide-news/2025-05-29-usda-rescinds-federal-restricted-use-pesticide-recordkeeping));
VFD copies kept two years and drug withdrawal periods observed before slaughter or milk sale
([FDA VFD rule](https://www.federalregister.gov/documents/2015/06/03/2015-13393/veterinary-feed-directive),
[UMN Extension](https://extension.umn.edu/swine-health/fda-antibiotic-regulations-pork-producers)); animal disease
traceability with official ear tags ([APHIS traceability
FAQ](https://www.aphis.usda.gov/sites/default/files/traceability-faq.pdf));
FSMA Produce Safety Rule records for produce growers above the exemption threshold
([FDA
exemptions](https://www.fda.gov/food/food-safety-modernization-act-fsma/exemptions-relevant-produce-farms-under-produce-safety-rule-and-food-traceability-rule)).

**Sample data**: 8 fields (320 acres) with soil tests, a 2-year rotation of corn, soybeans and hay with plantings,
applications and harvests, a 60-cow beef herd with calvings, weights, treatments (2 under withdrawal) and sales, a
laying flock with egg sales at a farm stand, grain in 3 bins, 5 pieces of equipment with hours, one season's
enterprise budgets.

### Auto repair shop (added)

Added because it is one of the commonest small service businesses, mixes appointments, parts inventory, labour and
retail sales, and has mature dedicated software.

**How it runs**
- Daily: appointments and drop-offs; vehicle checked in (VIN, mileage, concern); digital inspection with photos
  rated green, yellow or red; estimate sent; customer authorises by text or signature; parts ordered from suppliers;
  technicians clock time on jobs; invoice, payment, vehicle returned; follow-up for declined work.
- Weekly: parts returns and cores; technician efficiency; marketing reminders for due services.
- Monthly: parts inventory and supplier statements; comebacks and warranty; books.
- Yearly: state registration renewal; technician certifications; equipment calibration.

**Software today**: Tekmetric, Shopmonkey, Shop-Ware, Mitchell 1 (repair data plus management) with digital
inspections, estimates, two-way texting, parts ordering and payments
([Capterra Shopmonkey vs Tekmetric](https://www.capterra.com/compare/169022-190952/Shopmonkey-vs-Tekmetric),
[G2 auto repair category](https://www.g2.com/categories/auto-repair/small-business),
[SafetyCulture roundup](https://safetyculture.com/app/auto-repair/)). Pain points: remote and multi-location access
in some products (Mitchell 1 per G2 reviewers), price.

**Apps**: BOOK (bays, technicians, service types); shop floor (repair orders, inspections, job clock, technician
board); estimates and authorisation; INV (parts, tyres, cores, supplier orders); POS (counter sales, payments); CRM
(customers, vehicles, service reminders, declined work); PEOPLE (flat-rate or hourly pay); FIN.

**Models**
- Used: `business.product`, `business.inventory`, `business.procurement`, `business.pricing` (labour rates, parts
  matrix), `business.workEffort.timeEntry`, `business.invoice`, `business.customerRelationship.customer`,
  `common.asset` (shop equipment).
- Missing: a new vertical *`industry.automotive`*: `vehicle` (VIN, year, make, model, engine, plate, mileage; owned by
  a customer; `industry.travel.carrier.vehicle` is a carrier's fleet), `repairOrder` (vehicle, concern, status,
  promised), `jobLine` (concern, cause, correction, labour hours, parts, authorised, declined), `vehicleInspection` and
  `inspectionItem` (rating, photo, note), `authorization` (estimate version, method, by, at), `cannedJob`, `core`
  return. Plus *`business.appointment`* and *`business.payroll.commissionPlan`* (flat-rate pay).

**Flows**: `appointment` → `repairOrder`; `inspectionItem` red or yellow → `jobLine` proposed; `authorization` →
parts `requisition` and technician assignment; technician clock → `timeEntry` → payroll and efficiency; repair order
closed → `invoice` and parts `movement`; declined `jobLine` → reminder in CRM.

**Roles**: owner; service manager or advisor (appointments, estimates, authorisations, invoices); technician (assigned
jobs, inspections, own time; no prices where hidden); parts manager (orders, receiving, returns); customer (portal:
inspection, estimate approval, payment).

**Setup questions**: labour rate and pay model (flat rate or hourly); parts markup matrix; bays and technicians;
inspection template; authorisation method; state registration number on invoices; tyre and fluid fees; warranty terms.

**Connections**: parts catalogues and ordering (PartsTech, Worldpac, unverified APIs); VIN decoding (NHTSA vPIC is
public, unverified terms); repair information (Mitchell 1, ALLDATA, licensed); payments; SMS.

**Scale**: a mobile mechanic needs jobs, estimates and invoices; a small shop all apps; a chain adds central pricing,
fleet accounts with purchase orders and parts transfers.

**Regulated data and obligations (warnings)**: state repair rules such as California's written estimate,
authorisation, invoice contents and return of replaced parts on request
([BAR Write It Right](https://bar.ca.gov/wir),
[16 CCR 3356](https://www.law.cornell.edu/regulations/california/16-CCR-3356),
[16 CCR 3355](https://law.cornell.edu/regulations/california/16-CCR-3355)); hazardous waste (oil, batteries) and
used tyres (not researched here); PCI.

**Sample data**: 4 bays and 5 technicians, 300 customers with 380 vehicles, 3 weeks of repair orders (15 a day) with
inspections and photos, authorised and declined lines, 400 parts with cores, supplier orders, technician efficiency.

### Fitness studio (added)

Added because memberships, class booking and check-in recur across studios, gyms, dance and martial arts schools, and
because it is a low-regulation demo of `business.subscription` with BOOK.

**How it runs**: daily classes with capacity and waitlists, check-in, drop-ins, retail and drinks at the desk;
weekly instructor schedules and substitutions; monthly membership billing, failed payment follow-up, instructor pay
per class or per head; yearly price changes, insurance and instructor certifications. Late-cancel and no-show fees,
intro offers and class packs are standard ([Glofox on booking rules, a competitor of
Mindbody](https://www.glofox.com/comparison/glofox-vs-mindbody/),
[Wodify roundup](https://www.wodify.com/blog/best-fitness-studio-software)).

**Software today**: Mindbody (marketplace, hidden fees and setup effort per competitors), Glofox, Wodify (workout
tracking), Zen Planner, Arketa ([G2
comparison](https://www.g2.com/compare/mindbody-vs-wodify-vs-zen-planner-vs-abc-glofox)).

**Apps**: classes (schedule, capacity, waitlist, check-in, instructor substitution); memberships (plans, packs,
freezes, cancellations, failed payments); POS; CRM (leads, intro offers, retention); PEOPLE (instructor pay); DOCS
(waivers); FIN.

**Models**: used `business.subscription` (`plan`, `subscription`, `usageRecord`), `common.membership.membership`,
`industry.retail.pointOfSale`, `business.customerRelationship`. Missing *`industry.fitness`* (or a shared
*`business.class`* subject also usable by education and workshops): `classType`, `classSession` (instructor, room,
capacity, waitlist), `classBooking` (status booked, waitlisted, attended, lateCancel, noShow), `classPack` (visits
bought, remaining, expires), `checkIn`; *`common.consent`* for waivers; *`business.appointment`* for personal training.

**Flows**: `classBooking` attended → `usageRecord` or a `classPack` decrement; late cancel → fee `invoiceItem`; plan
renewal → `invoice` → `payment`, failed → dunning task; sessions taught → instructor `payslip` lines.

**Roles**: owner; studio manager; front desk; instructor (own classes and rosters); member (portal: book, pay, waiver).

**Setup questions**: class types and rooms; plans, packs and intro offers; cancellation window and fees; freeze rules;
waiver text; instructor pay model; payment provider.

**Connections**: recurring card payments; SMS and email; marketplaces such as ClassPass (unverified APIs); wearables
(no).

**Scale**: a solo trainer uses BOOK with packs; a studio all apps; a chain adds multi-location memberships and central
reporting.

**Regulated data and obligations (warnings)**: automatic renewal and cancellation laws by state (not researched here);
liability waivers; PCI; health details given on intake forms are sensitive.

**Sample data**: 2 rooms, 12 class types, 3 weeks of 60 sessions with bookings, waitlists and 5 no-shows, 250 members
on 4 plans and 40 pack holders, 10 instructors, monthly billing with 6 failed payments.

## Gaps in the library

Counts are of the twelve businesses (variants not counted).

### `universal` and `common`

| Missing | Models | Businesses |
|---|---|---|
| *`common.compliance`* | checklistTemplate, checklistRun, reading, credential, incident | 12 (credentials), 7 (logs) |
| *`common.consent`* | consent | 8 (restaurant marketing, retail, salon, doctor, fitness, nonprofit, property, law) |
| signatures on `common.agreement` | signatureRequest, signature | 8 |
| holiday and closure calendars | `universal.timePeriod.calendarException` exists; nothing missing | 0 |

### `business`

| Missing | Models | Businesses |
|---|---|---|
| *`business.scheduling`* | shift, shiftTemplate, availability, timeClockEntry, shiftSwap | 11 |
| *`business.appointment`* | serviceOffering, appointment, resource, bookingPolicy | 7 (salon, doctor, auto, fitness, lab via instrument booking, restaurant tables, property showings) |
| *`business.inventory`* additions | inventoryLot (expiry, FIFO), stockTransfer, inventoryReservation, wasteEntry | 8 |
| *`business.giftCard`* | giftCard, giftCardEntry | 5 |
| *`business.payroll`* additions | tipPool, tipShare, commissionPlan, commissionEntry | 5 |
| *`business.accounting.trustLedger`* | trustAccount, trustEntry, trustReconciliation | 3 (law, property, contractor deposits) |
| *`business.fieldService`* | serviceLocation, recurringPlan, visit, crew, route | 3 plus the cleaning variant |
| *`business.volunteer`* | volunteer, volunteerOpportunity, volunteerShift, volunteerHours | 1 (nonprofit; also schools and clubs) |
| *`business.grant`* | grant, grantRequirement, grantReport | 2 (nonprofit, research lab) |
| *`business.program`* | program, serviceRecord, outcomeMeasure | 1 |
| *`business.fundraising`* additions | inKindGift, acknowledgement | 1 |
| *`business.class`* (or `industry.fitness`) | classType, classSession, classBooking, classPack, checkIn | 1 (fitness; reusable by education, workshops) |
| lenses | saleReceipt line → movement; tillSession → cashEntry; purchase receipt → movement; timeClockEntry → payslip line; appointment → receipt line | most |

### `industry`

| Vertical | Missing | Businesses |
|---|---|---|
| `industry.hospitality.dining` | check, checkLine, modifierGroup, modifier, station, kitchenTicket, recipe, recipeLine, prepList, serviceSection | 1 (restaurant; cafe and bar variants) |
| `industry.healthcare` | coverage, eligibilityCheck; clinical (condition, allergyIntolerance, medicationRequest, immunization, serviceRequest, diagnosticReport, observation, clinicalNote); billing (charge, remittance, remittanceLine, denial, feeSchedule, patientStatement); dental toothCondition, perioReading, treatmentPlan | 1 (doctor; dental variant) |
| `industry.retail` | none beyond the business-scope gaps | 0 |
| `industry.construction` | costCode, jobBudgetLine, commitment, costEntry, paymentSchedule, drawRequest, lienWaiver, selection, held permit | 1 |
| `industry.legal` | retainer, expenseEntry, engagement subtype, courtEvent (if needed) | 1 |
| `industry.realEstate` | rentalApplication, screeningResult, securityDeposit, managementAgreement, ownerStatement, ownerDistribution, unitInspection, leaseNotice | 1 |
| `industry.agriculture` | fieldOperation, inputApplication, breedingEvent, birth, weightRecord, feedingRecord, ration, animalMovement, vfdOrder, grainContract; withdrawal end on treatments | 1 |
| new *`industry.automotive`* | vehicle, repairOrder, jobLine, vehicleInspection, inspectionItem, authorization, cannedJob, core | 1 |
| new *`industry.personalCare`* | clientFormula, service menus, boothRental | 1 (salon; spa, barber, nails) |
| new *`industry.fitness`* | see `business.class` | 1 |

### `science`

| Missing | Models | Businesses |
|---|---|---|
| *`science.testing`* | testDefinition, testOrder, testResult, testReport | 1 (testing lab; clinical lab later) |
| *`science.quality`* | qcRun, controlResult, proficiencyTest | 1 |
| `science.sample` addition | storageUnit | 1 |

The table rows above are wider than 120 columns because a markdown table row cannot wrap.

## Recommended order

1. **Retail shop.** Most reuse: the retail vertical is complete, and its apps are the design's first three (finance,
   inventory, ecommerce) plus POS. It needs only giftCard, stockTransfer, inventoryReservation, scheduling and the
   receipt-to-movement lenses. Regulation is light (PCI stays with the payment provider; sales tax is reference data).
   The demo is obvious: a sale in the shop lowers the stock the website shows.
2. **Restaurant.** The design's named first business. It reuses all of retail's apps and adds the most visible flows
   (check to kitchen ticket, check to recipe depletion, tips to payroll). It brings *`business.scheduling`* and
   *`common.compliance`*, both shared by ten or more businesses. Building it second means the POS and inventory it
   rests on are already proven.
3. **Research lab.** Proves a business outside commerce, as the design asks, with the science scope already holding
   almost every model. Take the research shape first; the testing shape (orders, results, reports, QC) follows, and
   the clinical shape waits for HIPAA work.
4. **Hair salon.** Brings *`business.appointment`*, commission and tips, which then serve auto repair, fitness, the
   doctor's office and the dental variant.
5. **Fitness studio.** Reuses BOOK, POS and `business.subscription`; adds classes and packs. Low regulation, clear demo.
6. **Nonprofit.** `business.fundraising` and funds exist; adds volunteers and grants. Shows the nonProfit form.
7. **Property manager.** The real estate vertical is complete for leases and maintenance; adds applications, deposits
   and owner statements, and the trust ledger.
8. **General contractor.** Needs job costing, draws and lien waivers, and *`business.fieldService`*, which also opens
   the cleaning variant.
9. **Law firm.** The legal vertical is strong; the trust ledger from the property manager carries over. Client
   confidentiality makes the data sensitive though not regulated as health data is.
10. **Farm.** Many new agriculture models and mixed sources of truth (field records, animals, grain); regulation by
    state and in flux (the pesticide recordkeeping rescission is unverified).
11. **Auto repair.** A new vertical; otherwise reuses BOOK, INV, POS.
12. **Doctor's office** (with the dental variant and the clinical testing lab). The most regulated: HIPAA business
    associate agreements for the provider, licensed code systems, certified intermediaries for claims and
    prescriptions. It should come last, and its setup must say plainly what the canned business does not do.

## Sources

Restaurants
- https://pos.toasttab.com/partners/directory/marketman
- https://pos.toasttab.com/integrations/marketman
- https://pos.toasttab.com/integrations/recipe-costing
- https://pos.toasttab.com/blog/best-restaurant-inventory-management-software
- https://www.marketman.com/lp/recipe-management-software
- https://marketman.com/blog/best-restaurant-management-software-and-apps
- https://7shifts.com/
- https://www.g2.com/products/7shifts/features
- https://fitsmallbusiness.com/7shifts-review
- https://www.7shifts.com/blog/predictive-scheduling-for-restaurants/
- https://www.joinhomebase.com/blog/predictive-scheduling-laws
- https://pos.toasttab.com/restaurant-pos/full-service-pos-system
- https://support.toasttab.com/en/article/New-POS-Managing-Tables
- https://pos.toasttab.com/blog/on-the-line/different-pos-systems-for-restaurants
- https://pos.toasttab.com/blog/on-the-line/temperature-log-sheet
- https://dese.mo.gov/financial-admin-services/food-nutrition-services/food-safetyhaccp/haccp-logs-keep
- https://www.fda.gov/media/164194/download (unverified as the current Food Code link)
- https://www.fda.gov/food/food-labeling-nutrition/menu-labeling-requirements
- https://www.dol.gov/agencies/whd/fact-sheets/15-tipped-employees-flsa
- https://www.dol.gov/agencies/whd/flsa/tips

Payments and sales tax
- https://www.pcisecuritystandards.org/merchants/
- https://listings.pcisecuritystandards.org/pci_security/completing_self_assessment
- https://listings.pcisecuritystandards.org/pdfs/Small_Merchant_Guide_to_Safe_Payments.pdf
- https://www.supremecourt.gov/opinions/17pdf/17-494_j4el.pdf
- https://taxfoundation.org/research/all/state/marketplace-facilitator-laws/

Labs
- https://www.softcomputer.com/2024/03/10/what-is-the-basic-workflow-of-a-laboratory-information-management-system/
- https://reach.cdc.gov:443/sites/default/files/video-transcripts/what-is-a-LIMS_Script.pdf
- https://www.sapiosciences.com/blog/best-lims-for-clinical-and-molecular-diagnostics-labs/
- https://www.cdc.gov/cliac/docs/addenda/cliac0418/15a_IICC_LAW_and_LIVD_Handout.pdf
- https://pathologyoutlines.com/topic/informaticsmiddleware.html
- https://myadlm.org/cln/Articles/2021/March/The-Search-for-Reliable-Instrument-Interface-Connectivity
- https://www.law.cornell.edu/cfr/text/42/493.1105
- https://dph.illinois.gov/topics-services/health-care-regulation/clia/laboratory-record-retention-requirements.html
- https://www.scispot.com/blog/labarchives-vs-benchling-vs-scispot
- https://www.g2.com/compare/benchling-vs-labarchives-research-notebook
- https://intuitionlabs.ai/pdfs/gxp-eln-comparison-benchling-idbs-labarchives-56caa4345ce71c59.pdf
- https://foodsafetytech.com/tag/iec-17025/
- https://contractlaboratory.com/?p=228580
- https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.1450

Doctor's and dental offices
- https://www.athenahealth.com/solutions/medical-practices
- https://discover.elationhealth.com/billing-ehr-practice-management/
- https://klasresearch.com/report/small-practice-ambulatory-emr-pm-2-10-physicians-2022-functionality-and-value-top-of-mind-for-small-practices/1975
- https://www.guideflow.com/blog/primary-care-ehr-software
- https://health.maryland.gov/pophealth/Documents/Introduction%20to%20Revenue%20Cycle%20Management.pdf
- https://www.rxnt.com/revenue-cycle-management-strategies-for-small-independent-practices/
- https://www.hhs.gov/hipaa/for-professionals/security/guidance/guidance-risk-analysis
- https://www.hhs.gov/hipaa/for-professionals/faq/how-can-a-small-provider-implement-the-standards-in-security-rule/index.html
- https://www.cms.gov/about-cms/what-we-do/administrative-simplification/hipaa/adopted-standards-operating-rules
- https://surescripts.com/node/957
- https://deadiversion.usdoj.gov/faq/epcs-faq.html
- https://www.g2.com/compare/dentrix-vs-open-dental-vs-eaglesoft

Retail
- https://www.shopify.com/pos/shopify-vs-lightspeed
- https://www.lightspeedhq.com/integrations/shopify/
- https://scandiweb.com/shopify-integrations/lightspeed-retail

Salons
- https://biz.booksy.com/blog/best-salon-software-2026
- https://zenoti.com/thecheckin/best-salon-software-comparison
- https://www.capterra.com/compare/153752-180087/Vagaro-vs-Boulevard
- https://www.vagaro.com/learn/salon-commission-vs-booth-rental-guide
- https://www.irs.gov/pub/ss8/05PCP027698.pdf
- https://sos.ga.gov/28-guidelines-cosmetology-salon-barber-shop-school-sanitary-regulations
- https://www.barbercosmo.ca.gov/consumers/infect_cont_factsheet.pdf

Contractors and home services
- https://www.capterra.com/compare/70092-218503/Buildertrend-vs-JobTread
- https://www.g2.com/compare/co-construct-coconstruct-vs-jobtread
- https://buildertrend.com/buildertrend-vs-jobtread/
- https://cslb.ca.gov/consumers/Legal_Issues_For_Consumers/Mechanics_Lien/How_To_Prevent_A_Mechanics_Lien.aspx
- https://cslb.ca.gov/consumers/legal_issues_for_consumers/Mechanics_Lien/Conditional_And_Unconditional_Waiver_Release_Form.aspx
- https://www.epa.gov/lead/frequent-questions-general-information-about-rrp-rule
- https://getjobber.com/comparison/jobber-vs-housecall-pro/
- https://tech.co/field-service-management/cleaning-service-software

Law firms
- https://www.americanbar.org/groups/young_lawyers/resources/after-the-bar/practice-management/how-the-legal-client-intake-and-conflict-check-process-works/
- https://www.clio.com/blog/conflict-check-how-to/
- https://www.clio.com/accounting/
- https://www.practicepanther.com/billing/trust-accounting/
- https://www.mycase.com/blog/law-firm-financial-management/three-way-trust-account-reconciliation/
- https://www.americanbar.org/groups/law%5Fpractice/resources/law-practice-today/2025/may-2025/what-precautions-should-lawyers-using-online-services-to-manage-trust-accounts-be-aware-of/
- https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/rule_1_15_safekeeping_property/
- https://www.mass.gov/supreme-judicial-court-rules/rules-of-professional-conduct-rule-115-safekeeping-property
- https://www.calbar.ca.gov:443/Portals/0/documents/rules/Rule_1.15.pdf

Property managers
- https://www.g2.com/compare/appfolio-property-manager-vs-rent-manager-vs-buildium
- https://www.buildium.com/blog/buildium-vs-appfolio
- https://www.turbotenant.com/reviews/appfolio-vs-yardi-vs-buildium/
- https://www.ftc.gov/business-guidance/resources/using-consumer-reports-what-landlords-need-know
- https://www.nolo.com/legal-encyclopedia/chart-deadline-returning-security-deposits-29018.html

Nonprofits
- https://www.g2.com/compare/bloomerang-vs-little-green-light
- https://www.capterra.com/compare/2698-123954/DonorPerfect-Fundraising-Software-vs-Little-Green-Light
- https://bloomerang.com/blog/volunteer-management-software
- https://www.capterra.com/p/233384/Instrumentl/reviews/
- https://beancount.io/blog/2026/09/18/grant-management-software-small-nonprofits-fluxx-instrumentl-smartsimple-granthub-guide
- https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-organizations-substantiation-and-disclosure-requirements
- https://www.irs.gov/pub/irs-pdf/p1771.pdf (unverified as the current link)
- https://www.journalofaccountancy.com/issues/2019/feb/nfp-financial-reporting-standard/
- https://capincrouse.com/discrepancies-asu-no-2016-14-form-990/
- https://community.afpglobal.org/afpli/aboutus/ethics

Farms
- https://www.sourceforge.net/software/product/Farmbrite/alternatives
- https://www.getapp.com/industries-software/farm-management/f/crop-livestock-management/
- https://u.osu.edu/agsoftwarelibrary/tag/record-keeping
- https://www.ams.usda.gov/rules-regulations/pesticide-records
- https://extension.illinois.edu/blogs/pesticide-news/2025-05-29-usda-rescinds-federal-restricted-use-pesticide-recordkeeping
- https://www.federalregister.gov/documents/2015/06/03/2015-13393/veterinary-feed-directive
- https://extension.umn.edu/swine-health/fda-antibiotic-regulations-pork-producers
- https://www.aphis.usda.gov/sites/default/files/traceability-faq.pdf
- https://www.fda.gov/food/food-safety-modernization-act-fsma/exemptions-relevant-produce-farms-under-produce-safety-rule-and-food-traceability-rule

Auto repair
- https://www.capterra.com/compare/169022-190952/Shopmonkey-vs-Tekmetric
- https://www.g2.com/categories/auto-repair/small-business
- https://safetyculture.com/app/auto-repair/
- https://bar.ca.gov/wir
- https://www.law.cornell.edu/regulations/california/16-CCR-3356
- https://law.cornell.edu/regulations/california/16-CCR-3355

Fitness studios
- https://www.glofox.com/comparison/glofox-vs-mindbody/
- https://www.wodify.com/blog/best-fitness-studio-software
- https://www.g2.com/compare/mindbody-vs-wodify-vs-zen-planner-vs-abc-glofox
