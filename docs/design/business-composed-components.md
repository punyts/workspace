# Business composed components

Status: built (2026-12-13).

Asked for on 2026-12-13: "Build the missing components next", after the catalog
([business-blocks.md](business-blocks.md), "The catalog") had marked 13 components its screen types use as not yet
built: a filter bar, an object header, a KPI tile, an activity timeline, an approval panel, a line-item editor, a POS
keypad, a slot picker, a barcode field, a pivot table, a reconciliation matcher, a gantt chart and an import mapper.

Asked for on 2026-12-13, business by business: "liquor store", then "All 23" for the screens the catalog marked missing
for it, then "And then do these and fix the issues. I'm going to bed. Don't stop until it's done": a car dealership, a
resort, a realtor and a chemist. They are the catalog's `vehicleDealer`, a new `resort` row, `realEstateBrokerage`
and `pharmacy` (a chemist in the British sense).

Asked for on 2026-12-14: "How about a dental practice". The catalog's `dentalOffice` (and `orthodontist`, which
shares its apps) lacked nine screens.

Asked for on 2026-12-14: "How about a veterinary clinic". The catalog's `vetClinic` lacked nine screens: three were
filled by parts already built (`controlledRegister`, `clinicalImages`, and `roomGrid` for kennel occupancy), six by
new parts.

Asked for on 2026-12-14: "Let's do a cattle farm, crop farm, vending machine, uniform cleaning service, coffee shop,
nail salon, barbershop". They are the catalog's `cattleRanch`, `grainFarm` and `produceFarm`, `vendingOperator`,
`linenSupply`, `cafeCoffeeShop`, `nailSalon` and `barbershop`. The coffee shop, nail salon and barbershop had no
missing screen. The other four lacked 21: three plain list reports (the crews, H-2A job orders and worker housing)
are the list report pattern, three were filled by parts already built (`shiftRoster` for assignments by grower,
`resourceDay` for the schedule by crew and `tenderPanel` for payment at the door), and eleven by new parts.

Asked for on 2026-12-14: "How about a plumber, food truck, gym, daycare". They are `plumbingHvac`, `foodTruck`, `gym`
(and `fitnessStudio`) and `childCare`. The food truck and gym had no missing screen. The plumber lacked the takeoff on a
plan and the daycare the staffing schedule against ratios by room: two new parts, the second also filling the assisted
living community's staffing per shift against what is required.

Asked for on 2026-12-14: "How about a hair salon, auto repair shop, bakery, accountant". They are `hairSalon`,
`autoRepair`, `retailBakery`, and `bookkeepingTaxFirm` and `cpaFirm`. The hair salon had no missing screen. The others
lacked 13, filled by twelve new parts: `documentRequests` serves both the practice's document requests and the audit's
PBC list.

Asked for on 2026-12-14: "How about a florist, dry cleaner, pharmacy, hotel". The florist, pharmacy and hotel had no
missing screen. The dry cleaner lacked 4: the garments on a ticket, assembly to tickets, the driver's route with bag
scans and the solvent register, one new part each.

Asked for on 2026-12-14: "How about some businesses we haven't hit, like aerospace, warehouse, hospice, hotel, mine,
delivery". The catalog has no aerospace row; the nearest is `machineShop` (contract machining), which lacked 7 screens.
The airport services desk (`aviationServices`, `airCharter`) lacked 2, home health and hospice the OASIS assessment, the
mine and quarry OEE and grade control, and the courier the custody scan. The warehouse, flight school and hotel lacked
none. Twelve new parts fill the 13 screens; `oeeBoard` serves the machine shop and the mines.

## Design
Each is a composed part of the library: a `composed/<name>.composed.json` file in `stateui-mcp/scripts/library`, shipped
in `universal.composed.bundle` (owner 4) beside the record table, master and detail, wizard and the rest. None adds
component code: each is a tree of components that exist, as the owner asked of layouts on 2026-12-11 ("Why not use
stateui when it's so powerful. You wouldn't have to write any code"). An app places one as
`universal.composed.<name>` and sets what it exposes: the records to link, the texts and what its buttons do.

| Part | Screen types | Made of |
|---|---|---|
| `filterBar` | list report, analytical list, report | a wrapping toolbar: search box, filter fields, the active filters as chips, clear |
| `objectHeader` | object page | avatar, title, subtitle, status badge, key facts, actions |
| `kpiTile` | overview | a card: label, stat with trend and delta, target line, sparkline |
| `activityTimeline` | object page, activity | timeline of events, a filter by kind, a composer for notes |
| `approvalPanel` | worklist | the request's facts, the key figure, comment, approve and reject, history |
| `lineItemEditor` | transaction entry | a table with editable cells, add and remove line, totals |
| `posKeypad` | register | the amount, digit keys, clear and backspace, tender buttons |
| `slotPicker` | booking | a date, the day's free slots, a service, confirm |
| `barcodeField` | mobile task | a scan field that keeps focus, quantity, the last scans |
| `pivotTable` | report | grouping and measure choices, a grouped table with totals, a chart of the same records |
| `reconciliationMatcher` | reconciliation | two selectable tables side by side, the difference, match, matched pairs |
| `ganttChart` | gantt | a task table beside bars on a time axis |
| `importMapper` | import | a file field, a column-to-field mapping, a preview, the error count, import |

`barcodeField` takes the codes a keyboard-wedge scanner types, which is how counter and handheld scanners deliver them,
and typed codes. Reading a code from the camera is behaviour StateUI cannot express and stays out until a component
does it.

A composed part holds no logic, and its nodes take no expressions, so what has to be computed is the app's: the
line totals and new line keys of the line-item editor, the digit a keypad key appends, the selected sums and the
difference of the matcher, the x and width of each gantt bar, the day's free slots, the file's columns and the error
count of the import, adding a scan or a posted note, and filtering the timeline by kind. Each part's exposes say which
value to link and which rule writes it. The approval panel needs none: approve and reject run `request.approve` and
`request.reject` on the request linked to it, and reject opens a form whose reason is required.

The catalog's screen types (`TYPE_COMPONENTS` in `bin/catalog.mjs`) now name these parts instead of planned
components, so its diagram shows them as composed.

### The parts for single businesses
The liquor store's 23 missing screens, and those of the four businesses after it, came to 50 more parts, the dental office's nine to 9 more, the veterinary clinic's to 6 more, and the farms', vending operator's and uniform service's to 11 more, the plumber's and daycare's to 2 more, the auto repair shop's, bakery's and accountant's to 12 more, the dry cleaner's to 4 more, and the machine shop's, airport desk's, home health's, mine's and courier's to 12 more. Most also
fill the shared apps (INV, BUY, POS, SHOP, CRM, PEOPLE, SUBS, MKT, DOCS, ASSET, MAIL and BOOK), so every business
using those apps gains them.

| Part | Fills | Made of |
|---|---|---|
| `idCheck` | ID check at the register, driver's handoff | the buyer's age from their ID, the result and any refusal |
| `receivingCheck` | store receiving | expected, received and damaged per line against the order, and the differences |
| `lotTrace` | lot tracing | a lot or serial number from its source to who received it, as a tree with each step's record |
| `purchaseOrderDocument` | purchase order | buyer, vendor, delivery, lines, totals and terms on a page |
| `tenderPanel` | taking payment | the amount due, a tip, splitting the bill, the tenders taken and what is left |
| `openTickets` | open tickets | the tickets open at a register or bar: name, server, items, total, age |
| `cashCount` | drawer count | counts by denomination, the expected cash and the difference |
| `saleReceipt` | receipt | the store, items, totals, tender and change, print and email |
| `facetedSearch` | shop search | facet filters, the count and sort, results as cards with paging |
| `customerAccount` | the shopper's account | orders, addresses, profile and payment methods in tabs |
| `shippingRates` | shipping settings | the zones, the places in each and their rates |
| `contactLog` | logging a call or meeting | when, how long, the outcome, notes and a follow-up |
| `shiftRoster` | shifts, staffing for an event | each person's shifts by day, open shifts and hours scheduled |
| `availabilityGrid` | staff availability | day parts across the week, time off and the most hours a week |
| `timeClock` | clocking in and out | the time, whether you are in, today's punches and hours |
| `expenseClaim` | expense claims | the receipt, merchant, date, category, amount, tax and purpose, submit |
| `memberPortal` | the member's own page | plan and next bill, change plan, payment method, pause, cancel, history |
| `segmentBuilder` | audiences | conditions matching all or any, and how many customers match |
| `mailDesigner` | campaign mail | subject, preview text and body, how it looks on a phone and a desktop |
| `signupFormBuilder` | sign-up forms | the fields, consent text, button, a preview and the embed code |
| `planogram` | shelf plans | a fixture's shelves drawn with each product's facings |
| `templateFill` | DOCS fill a template | the template's fields beside the document with the answers in place |
| `signatureRequest` | DOCS send for signature | a stepper of signers and their order, fields, review |
| `signingStatus` | DOCS signing status | each signer's status, progress and the audit log |
| `assetCheckout` | ASSET check out and in | the scanned asset, who and until when, condition, photos, acceptance |
| `maintenanceCalendar` | ASSET maintenance | a month of jobs by kind, and the overdue ones |
| `depreciationSchedule` | ASSET depreciation | cost, method and life, and the schedule by year |
| `assetAudit` | ASSET audit | a location, a scan field, found, missing and not expected |
| `mailRules` | MAIL filter rules | the rules in order, and one rule's conditions and actions |
| `bookingChange` | BOOK reschedule or cancel | the booking, a new day and time, or the policy and a reason |
| `resourceDay` | BOOK a day across staff and resources | a timeline calendar by hour with a row per resource |
| `staffHours` | BOOK staff hours | weekly hours by day, and the dates that differ |
| `listingEditor` | realtor listing input | photos, the listing's fields, features, the MLS's missing fields |
| `threeWayReconciliation` | realtor trust account | bank, trust ledger and client ledgers side by side, sign-off |
| `offerComparison` | realtor offers | a table of terms with a column per offer, accept, counter, decline |
| `agreementDocument` | compensation disclosure, disbursement authorization | parties, text, amounts and signature lines on a page |
| `commissionSplits` | commission by closing | the closings' splits, and an agent's progress to their cap |
| `drugReview` | pharmacy drug utilization review | the flagged prescriptions beside the alert, outcome and note |
| `controlledRegister` | Schedule II perpetual inventory | a drug's entries with a running balance, counts and adjustments |
| `restrictedSaleLog` | pseudoephedrine logbook | the buyer and ID, the grams against the daily and 30-day limits, the log |
| `provenanceLedger` | DSCSA transaction records | received shipments with whether their records are complete |
| `batchRecord` | compounding batch record | the formula, ingredients by lot and weight, steps, sign-off |
| `roomGrid` | hotel room grid, campground site grid | a timeline calendar by day with a row per room, and stays with no room |
| `rateCalendar` | hotel rate calendar | rates by room type and night, rooms left and stay rules |
| `kitchenTickets` | kitchen display | tickets on a board from new to ready, by station or all |
| `eventOrderDocument` | banquet event order | the event, schedule, menu, drinks, equipment, billing, signatures |
| `guestItinerary` | spa day, a resort guest's stay | the day's bookings in a timeline |
| `spotMap` | cabanas and beach chairs | a drawing of numbered spots coloured free or taken, and the spot chosen |
| `dealWorksheet` | vehicle deal desk | the unit, price, trade, fees and tax, the financing and the payment |
| `productMenu` | F&I menu | packages as cards, the add-on products, the payment with them |
| `toothChart` | tooth chart | a drawing of the 32 teeth with five surfaces each, coloured by existing, planned and done work, and the findings |
| `perioChart` | perio chart | the totals against the last exam, and three pocket depths, bleeding, recession and mobility per tooth |
| `clinicalImages` | X-rays and intraoral photos | a record grid of images by kind and visit, opened in a lightbox |
| `visitCoding` | code the visit | diagnoses (ICD-10) with pointers, procedures (CDT or CPT) with tooth, surface, units and fee, the E/M level |
| `eligibilityCheck` | eligibility check | the member and payer asked about, then coverage by kind, money left and frequency limits |
| `prescriptionEntry` | prescribe | the patient's allergies, the drug, an interaction alert, the directions, quantity, refills and pharmacy |
| `controlledSigning` | sign an EPCS prescription | a stepper, the controlled prescriptions, the PDMP check, a PIN and a token code |
| `noteSigning` | sign a note, and addenda | the note, the attestation and signature, the addenda and a new one with its reason |
| `accessAudit` | chart access audit | filters, counts and the access log with a flag per entry |
| `vaccineCertificate` | rabies certificate | a paper page: the owner, the animal, the vaccine with its lot, tag and due date, the vet's signature |
| `healthCertificate` | travel health certificate | a paper page: the movement, the animals, their vaccines and tests, the statement and two signatures |
| `dispensingLabel` | prescribe and print a dispensing label | the fill (drug, quantity, refills, directions, dates) beside a preview of the label |
| `treatmentSheet` | inpatient treatment sheet | the patient's flags, each order by hour marked given, due or skipped, and a treatment to record |
| `anesthesiaRecord` | anesthesia record | the ASA class, the drugs and doses, the vital signs on a line chart, a reading to add, the events |
| `taskTimer` | timer (WORK) | the project and task, the running time, billable, stop and save, and today's entries |
| `chuteSide` | chute-side entry | a tag scanned, the animal found, its weight and gain, the pregnancy check, treatments with withdrawal dates |
| `milkShipments` | milk shipments and components | the month's totals, fat and protein by pickup on a chart, the pickups with their quality tier |
| `fieldOperation` | record an operation or application | the field and crop, the operation, products and rates, weather, applicator and re-entry time |
| `binCards` | grain bins | the totals, and a card per bin with its crop, fill against capacity, moisture, temperature and fans |
| `scaleWeighing` | weigh in and out | the live reading to capture, gross, tare and net, the grade with shrink, the contract and ticket |
| `scaleTicket` | scale ticket | a paper page: the load, the weights with their times, the grade and two signature lines |
| `pieceRateTickets` | piece-rate tickets | the crew, field and rate, a worker card scanned with units, each worker's piece pay and top-up |
| `floorPlan` | market layout with fixtures | a drawing of the room with fixtures coloured by kind, and the fixture list |
| `visitProof` | photos and signature at the visit (FIELD) | before and after photos, what was done, notes, the customer's name and signature |
| `scanInOut` | garment scanned in and out | the direction and account, a tag scanned and its match, the counts, and the scans |
| `planTakeoff` | takeoff on a plan | a plan drawing with runs measured, fixtures counted and an area traced, and the quantities by cost code |
| `vinDecode` | decode a VIN or plate at check-in | the VIN or plate, the vehicle decoded, the mileage, customer and concern |
| `laborGuide` | labor times by vehicle and job | a vehicle's operations with book hours, skill level, labor price and what each includes |
| `partsCatalog` | parts catalog by vehicle | categories in a tree and the parts that fit, with brand, number, price and stock |
| `partsQuotes` | parts quotes from suppliers | each part priced by several suppliers with delivery, the totals, and the supplier chosen |
| `estimateSend` | send the inspection and estimate | the findings by urgency, the work priced, and the text or email with the approval link |
| `repairAuthorizations` | repair act record | each repair order's written estimate, authorisations with time and method, and old parts |
| `pickupSchedule` | pre-orders by pickup time | a day's pickup slots, each with its orders, what is in them and whether they are ready |
| `helpCenter` | knowledge base home (DESK) | a search, topic cards with article counts, and the most read articles |
| `myCases` | customer portal, my cases (DESK) | a customer's own requests with status, last update and who has them |
| `documentRequests` | document requests; PBC list | documents asked of clients, due dates, received or not, reminders |
| `accountMapping` | import and map a client trial balance | the file checked in balance, each client account mapped to the firm's grouping |
| `leadSchedule` | lead schedules | an audit area's accounts: prior year, unadjusted, adjustments, final and change, tied to the trial balance |
| `garmentTicket` | garments on a ticket | each garment tagged with its service, upcharges and stains, the customer's preferences and the total |
| `ticketAssembly` | assembly to tickets | a tag scanned, the ticket's pieces here or missing, the conveyor slot, bagging when complete |
| `driverRoute` | driver's route with bag scans | the stop now with its instructions, bags scanned at pickup and drop-off, the stops left |
| `solventLog` | solvent purchases and usage | purchases, machine top-ups and waste with the gallons on hand, the year's use and the permit limit |
| `machineJobs` | my jobs at this machine | the job running with its good and scrap count and setup note, and the jobs queued next |
| `jobTraveler` | job traveler | the part, material and heat lot, and each operation with work center, hours and sign-off |
| `conformanceCertificate` | certificate of conformance | the order, part, lot, material and process certs, the statement and the signature |
| `oeeBoard` | OEE by machine | availability, performance, quality and OEE per machine against target, and downtime by cause |
| `costRollup` | standard cost roll-up | an assembly's components with material, labour and overhead summed to the parent, against the current standard |
| `trainingMatrix` | training matrix | each person against each skill: trained, in training, expired or not trained |
| `mrpSuggestions` | MRP run and suggested orders | suggested buys and work orders with quantity, need date and reason, to release or skip |
| `flightArrivals` | arrivals and departures | tail number, aircraft, from or to, time, the crew's requests and status |
| `fuelOrders` | fuel orders | a board from requested to done, each order with tail, fuel, gallons and truck |
| `oasisAssessment` | OASIS assessment | the steps of a start of care assessment, the functional items scored |
| `gradeControl` | grade control blocks on the pit plan | a bench plan with blocks coloured by destination and labelled with grade, and tonnes by destination |
| `custodyScan` | custody scan at each hand-off | the item and seal scanned, temperature against range, the receiver, and earlier hand-offs |
| `ratioSchedule` | staffing against ratios by room | each room's children and staff by hour against its ratio, the hours short, and the shifts |
| `reportCard` | a pet's report card | a photo, meals, potty breaks, play and naps, and the staff's note to send to the owner |

The resort had no row: it is `resort` under Lodging, with the hotel's apps and the spa, golf, rentals and the new
`+resortActivities` (an activity schedule, booking, the guest's itinerary, the spot map and charges to the room).
The dental parts fill the shared health apps (+patientChart, +claimsBilling, +prescribing, +practiceCompliance)
as well as +dentalChart, so the doctor's office, urgent care and the other practices using them gain them too.
The kennel occupancy and report card of +petCare serve the groomer and boarding kennel, the dog walker and the dog
trainer as well as the clinic. The timer and the visit's photos and signature fill the shared WORK and FIELD apps,
so every business using them gains them; the scale parts serve the quarry, sawmill, scrap yard and mine as well.
The deal desk was a pattern and now names `dealWorksheet`; `+vehicleSales` gains the F&I menu screen. Remittances
against claims use `reconciliationMatcher`, and staffing for an event `shiftRoster`.

Building them found one fault in a component: a table column with `format: 'date'` or `'dateTime'` showed the ISO
text, because the table passed only the number formats to its cells. It now passes every format the shared formatter
knows.

A table column's `total` is shown on group rows only, so the parts' totals appear when an app groups the table.

## As built
- `stateui-mcp/scripts/library/composed/`: the 119 `*.composed.json` files (13, then 50 for single businesses, 9 for the dental office, 6 for the
  veterinary clinic, 11 for the farms, vending operator and uniform service, 2 for the plumber and daycare, 12 for the auto repair shop, bakery and accountant, 4 for the dry cleaner, and 12 for the machine shop, airport desk, home health, mine and courier); `scripts/library/screens.mjs`: the
  bundle's summary.
- `statenet/seed/4/component/universal.composed.*.json` and `seed/4/bundle/universal.composed.bundle.json` (1.11.0):
  `npm run library:build -w @punyts/stateui-mcp` writes them.
- `bin/catalog.mjs`: `TYPE_COMPONENTS` names the parts; `docs/research/catalog.json` has no planned component left.
- `docs/research/catalog-*.md`: the screens these parts fill name them; the `resort` row and `+resortActivities`;
  `bin/catalog.mjs` places `resort` under Lodging. The liquor store, car dealership, realtor, pharmacy, hotel,
  resort, dental office, orthodontist, veterinary clinic, pet groomer, cattle ranch, grain and produce farms, vending operator, uniform service,
  coffee shop, nail salon, barbershop, plumber, food truck, gym, fitness studio, daycare,
  hair salon, auto repair shop, mobile mechanic, retail bakery, bookkeeping and tax firm, CPA firm, florist, dry cleaner, laundromat,
  pharmacy, hotel, machine shop, air charter, airport services, flight school, 3PL warehouse, home health, hospice, metal
  mine, aggregate quarry and courier have no missing
  screen, and the shared DESK app has none.
- stateui-components `components/composites/table/table.controller.ts`: columns pass `date` and `dateTime`; test
  `test/composites/table.browser.test.ts` ("should show each format through the shared formatter for the locale").
- Tests: stateui-mcp `test/library.test.ts`, `test/libraryTake.test.ts`, `test/libraryTools.test.ts`; statenet
  `src/seed.test.ts`.

## Rules and Constraints
- No component code: a part here is a tree of existing components; behaviour that needs code is a component of its
  own, designed apart.
- Each part's purposes are unique across components and composed parts, as search needs.
- No integer-like keys in a part's children, columns, options or items.
- Texts are English in the part; other languages come through `locale` parts.
