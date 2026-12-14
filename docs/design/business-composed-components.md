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

Asked for on 2026-12-14: "Please come up with 100 more businesses that we haven't already checked. Work through each
one." The hundred are the rows not asked about before with the fewest missing screens, spread over every sector: farm
and fishing services, trades and makers, stores and rentals, professional firms, schools, health practices, social
services, the arts, recreation, venues, the dead's care and public bodies (the list is under As built). Between them
they lacked 138 screens, 73 of them distinct, because businesses share apps. Nine were met by parts the library had:
the custody scan for shredding pickups and cremation hand-offs, the scan in and out for records boxes, the time clock
for guards at a post and students, the expense claim for receipt capture, the ID check for tattoo consent and car
rental, and the resource day for fields and lanes. Sixty-four new parts fill the other 64: forms and records (the
notary journal, the patient care report, the intra-op record), documents (the giving statement, the General Price
List, the cue sheet), lists and boards (the shelter bed board, the redirect map, the preliminary notices), maps
(sensitive sites near a spray job, gear in the water, the canvassing turf) and drawings (the roof diagram, the
audiogram, the well log, the stage plot, the cemetery plot map). The catalog had the dance studio in two places; the
bowling center makes the hundredth.

Asked for on 2026-12-14: "Do 100 more businesses we haven't checked." Of the 190 businesses not named before, 119
lacked no screen; 71 lacked 237, 166 of them distinct. The hundred are those 71 and 29 of the 119: makers and builders
(build to order, cable plant, cellar, device registry, engineering changes, fire inspections, formulation, dental lab,
lot development, lumber tally, melt log, outage management), transport and trade supply (non-emergency medical trips,
fleet safety, sailings, truss and metal work, medical equipment rentals), sellers (e-commerce, resellers, distributors),
media, insurance, telecom, closings, hosting, the law (immigration, injury, patents, leasing, litigation), pawn,
production, self storage, chip tapeouts, care (acupuncture, bodywork, labs, fertility, nursing homes), alarm monitoring,
cleaning, pools, landscaping, trees, collections, pest control, kitting and regenerative farming. Thirteen screens were
met by parts the library had: the batch record, the conformance certificate, the maintenance calendar, the leak survey,
the pass scan, the lot trace, the Gantt chart, the notary journal, the driver's route, the treatment sheet, the visit
proof, the import mapper and the shift roster. A hundred and fifty-five new parts fill the other screens: forms and
records (the heat entry, the new pawn, the MDS assessment, the soil carbon samples), documents (the settlement and
injury statements, the certificate of insurance, the call sheet, the ACORD application), lists and boards (the signal
queue, the police holds, the court deadlines, the lien steps) and drawings and maps (the sprinkler layout, the truss
layout, the nested plate, the drone mission and airspace, the termite graph, the tree removal plan, the device map). The
two body charts (acupuncture points, the SOAP note) draw the gender-neutral front and back outlines from Wikimedia
Commons (Sebastian Wallroth, CC0) as path shapes, with each point on a label plate; the owner asked for it on 2026-12-14:
"Doctors need something more precise. Find a commons human, sexless outline." The catalog still marked eight screens
missing with a note after the word, which the earlier counts missed; six new parts fill them (the catch at sea, the
credential vault, proof selection, child sign-out, the tee sheet, the child check-in kiosk), and the catalog now has no
missing screen.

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
The liquor store's 23 missing screens, and those of the four businesses after it, came to 50 more parts, the dental office's nine to 9 more, the veterinary clinic's to 6 more, and the farms', vending operator's and uniform service's to 11 more, the plumber's and daycare's to 2 more, the auto repair shop's, bakery's and accountant's to 12 more, the dry cleaner's to 4 more, the machine shop's, airport desk's, home health's, mine's and courier's to 12 more, the hundred businesses' to 64 more, and the second hundred's to 161 more. Most also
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
| `leakSurvey` | walk a leak survey with detector readings | the route section, detector readings at each point, and leaks graded as found |
| `tireRegistration` | tire numbers captured at mounting | each tire's DOT number captured by position, the customer, and sending the registration |
| `tradeInCheck` | trade-in check of IMEI, locks and blacklist | the IMEI looked up, activation lock and blacklist, the condition graded and the offer |
| `passScan` | gate and lift scans | the pass holder's photo and pass, valid or refused and why, and the scans today |
| `leadScan` | leads scanned at booths | the badge scanned, the visitor, interest and notes, and the leads so far |
| `carpoolLine` | carpool dismissal line | the car tag called, the students for it sent to the cone, and who is still waiting |
| `phoneCheckIn` | check-in by phone with photo and location | a selfie and the location sent at the time asked, matched to the person, with the check-ins so far |
| `notaryJournal` | journal entry for a notarial act at the signing table | the act, document, signer and ID, the fee, thumbprint and signature |
| `plateCheck` | patrol round with plate checks | each plate checked against permits and paid sessions, and citations written |
| `conditionReport` | condition report with photos | each item's condition with photos, meter and fuel, and the signature |
| `incidentLocation` | accident report with location | the injured guest, where it happened on the trail map, the injury, care and transport |
| `colorMatch` | color match and formula | the sample read, the closest colors, and the formula by colorant for the can size and base |
| `templateCard` | business card on a locked template | the fields a person may fill, the card previewed, quantity and approval |
| `questionLogic` | questionnaire with skip logic | questions in order, their answer types, and the rule that skips or shows each |
| `formBuilder` | form builder | the fields asked, which are required, choices and prices per option, and a preview |
| `metroExport` | Metro 2 file | the period, accounts checked for errors, then the file to send |
| `givingStatement` | year-end giving statement | each gift by date and fund, the total, and the tax acknowledgment |
| `advanceSheet` | advance sheet | the times of the day, the contacts, the stage and backline, hospitality and the settlement terms |
| `termReportCard` | report card | grades by subject with comments, attendance and the teacher's note |
| `generalPriceList` | General Price List | each service and merchandise item with its price, and the required disclosures |
| `patientCareReport` | patient care report | the call times, the patient, assessment and vitals over time, treatments and the hand-off |
| `intraopRecord` | intra-op record with counts and implants | times, staff, sponge and instrument counts that must agree, and the implants with lots |
| `clerkingSheet` | clerking sheet with hammer prices | each lot as it sells, the bidder number and hammer price, passed lots and the running total |
| `cueSheet` | music cue sheet | each cue with its timing, use, title, writers, publishers and their society shares |
| `videoVisit` | video visit | the patient on video with the clinician's own view, the visit's chart beside it, and controls |
| `realtimeFeed` | live realtime feed during testimony | the lines as they are written, speakers, marks and the reader's notes |
| `proofPins` | comments pinned on artwork | the proof with numbered pins, each pin's comment thread, and approve or ask for changes |
| `photoMatch` | images matched to subjects | each image with the subject it is matched to, and the unmatched |
| `reportTemplates` | report templates | the templates, and one template's sections and items with their answer types |
| `statusPage` | status page | the overall state, each component's status, uptime over 90 days and incident updates |
| `flatplan` | issue plan (flatplan) | the issue's pages as spreads, each page's story or ad, and how far each has got |
| `rehearsalConflicts` | rehearsal calendar with conflicts | each call with who is called, and the cast members who said they cannot come |
| `shelterBeds` | bed board (shelter) | beds by room as cards, who is in each, who is expected, and beds held or free tonight |
| `seatPicker` | seat map selection | the rows facing the stage with seats open, sold or chosen, the price and the order |
| `leagueStandings` | standings | each team's games, wins, losses, ties, points for and against, and the points that rank them |
| `flightWatch` | flights tracked for airport pickups | each booked pickup's flight with its live arrival, the driver and when to leave |
| `skuForecast` | forecast by SKU | the history, the forecast by month, the planner's override, and the error of the last forecast |
| `roastCurve` | roast curve against its profile | bean temperature over time, dry end and first crack, and the rate of rise |
| `camReconciliation` | CAM reconciliation by tenant | the year's costs shared by square feet, what each paid in estimates, and the balance |
| `allocationRules` | allocations | each shared cost, the basis it is spread on, and the entities' percentages that sum to 100 |
| `termBase` | term base | each term with its approved translation, part of speech, forbidden variants and notes |
| `redirectMap` | redirect map | each old address, where it goes, the type, and whether the check passed |
| `selections` | specifications and selections | each item by room with maker, finish, price and who approved it |
| `plateMembers` | plate reads matched to members | each read with its plate, the member and plan, and reads not matched |
| `noticeDeadlines` | preliminary notices due | each job with the date first furnished, the notice deadline, who it goes to and its state |
| `sensitiveSites` | sensitive sites near a job (hives, organic fields, schools) | hives, organic fields, schools and water, with buffers and who to notify |
| `gearMap` | gear in the water by location | each string of traps or nets with where it was set, its soak time and haul status |
| `noGoZones` | area map with no-go zones | where they may go, the no-go and no-wake zones, fuel and return, and today's limits |
| `walkTrack` | walk tracked on a map | the route's points, distance and time, potty breaks and a photo note |
| `turfMap` | turf map | the doors in the turf, who is assigned, doors knocked and the results so far |
| `leagueScores` | weekly scores from the scoring system | each bowler's games, series, handicap and games to check |
| `roofPlan` | roof diagram with facets and pitch | the facets with pitch and area, ridges, valleys and eaves, and the totals for the bid |
| `moistureMap` | moisture map of the affected rooms | each reading on the floor plan colored wet or dry, the drying goal and equipment |
| `poolPlan` | pool drawn on the site plan | the lot, the house, setbacks, the pool and deck with sizes, equipment and the fence |
| `mazePlan` | corn maze design and its paths | the paths cut through the field, the entrance, exit, checkpoints and dead ends, with the path length |
| `wellLog` | drilling log of strata by depth | strata by depth with the casing, screen and static water level, and the well's test results |
| `cabinetPlan` | cabinet layout in plan and elevation | the run of cabinets with widths, the appliances, and the cut list it makes |
| `sitePlan` | site plan | the lot and setbacks, the building footprint, drive, utilities and grades |
| `tentLayout` | tent and table layout | the tent with its size, the tables and seats, dance floor, bars and exits |
| `injectionMap` | injection map by area with units | the face with each site and its units, the product, lot and totals |
| `audiogram` | audiogram entry and chart | air-conduction thresholds for each ear by frequency on the standard chart, with the entry grid |
| `floorSketch` | floor plan sketch and living area | the outline with its dimensions, the areas it makes, and the gross living area |
| `stagePlot` | stage plot | where each player stands, the backline, monitors, inputs and power on the stage |
| `plotMap` | plot map by section | rows of plots colored sold, occupied, reserved or open, with the selected plot's record |
| `acceptanceTests` | acceptance tests | each test step with its limit, the measured result, pass or fail and who witnessed it |
| `accessCodes` | access codes | each tenant's code, the hours it works, and codes locked out for nonpayment |
| `accountsToWork` | accounts to work | each debtor's balance, age, last contact, the next action and calls allowed this week |
| `acordApplication` | ACORD application | applicant, operations and prior losses, by section |
| `acupuncturePoints` | points on a body chart | each point needled marked on the figure, with its side, depth and minutes |
| `affidavits` | affidavits | the spots that aired by order and month, signed and sent with the invoice |
| `airspaceCheck` | airspace over a job site with TFRs and NOTAMs | controlled airspace, TFRs and NOTAMs that apply, and whether it may fly |
| `alarmCallList` | call lists | who the operator calls in order for each kind of alarm, their phones and passcode on file |
| `authoritySubmissions` | authority submissions | each property and report, the date sent, fee and accepted or not |
| `bondReleases` | bonds and releases | each bond for streets, utilities or grading, the amount, what is done and released |
| `bookSailing` | book a sailing | route and date, the sailing, passengers by fare, the vehicle, and the total |
| `brokerBilling` | broker billing | completed trips by broker with the rate, mileage and the claim batch they went out in |
| `brokerTrips` | broker trips | rider, pickup and appointment times, mobility need and whether accepted |
| `buildSheet` | build sheet | the chassis, each option with its part and station, and what is still short |
| `cableCertification` | certification report | each link's test result against its standard with the worst margin, to hand to the owner |
| `cableLabels` | labels to print | each label's text at both ends, the label stock, and print runs by rack |
| `cableRuns` | cable runs | each run from rack port to outlet, its cable and length, and whether it is pulled or tested |
| `callSheet` | call sheet | the day's location and times, the schedule of scenes, cast and crew calls, and the nearest hospital |
| `cellarOperation` | record an operation (transfer, addition, reading) | a transfer, addition or reading on a vessel, with volumes, the product and rate, and a note |
| `cellarVessels` | vessels | each tank, barrel group or still with what is in it, volume against capacity, last reading and next task |
| `centralStationInvoice` | central station invoice against accounts | matched, billed but cancelled, or missing |
| `certificateOfInsurance` | certificate of insurance (holders, additional insureds) | the holder and job, the policies and limits, and the endorsements |
| `chemicalUse` | chemical use by tech against billed | each tech's chlorine and acid used, billed, and the difference |
| `cleanerMatching` | availability and client matching | each open job, its time and needs, and the cleaners free then ranked by fit |
| `closingStatement` | settlement statement | the buyer's and seller's debits and credits by line, and cash to close for each |
| `collectionDisputes` | disputes and validation | the date received, collection paused, and the validation sent |
| `comparativeRater` | comparative rater | one risk quoted across carriers, each premium with its coverage differences and the commission |
| `complianceDeclarations` | compliance declarations by product | RoHS, REACH, Prop 65 and others, with the evidence and when each was confirmed |
| `componentObsolescence` | component obsolescence | parts on bills of material with their lifecycle state, last-time-buy date, stock and alternate |
| `costPerMile` | cost and revenue per mile by truck | miles run, fuel, maintenance and driver pay against linehaul revenue, down to margin |
| `courtDeadlines` | deadlines from a court rule and trigger date | each deadline, the rule, how the days were counted and the date |
| `cpniAccessLog` | CPNI access log | every view of a customer's call records with who, when, why and how the caller was verified |
| `creditBatches` | credit batches (MRV) | the farms and tonnes, the verifier, and issuance |
| `creditorRemittances` | remittances by creditor | what was collected for each in the period, the agency's fee, and the net sent with the report |
| `crewBudget` | budget against actual hours by property | each contract's budget, hours used so far, and the margin it leaves |
| `crewsOnCall` | crews on call | each crew with its members, truck, district, on-call window and current job |
| `crossConnects` | cross-connects | each from cage to carrier or customer, the media, panel ports and status |
| `csaScores` | CSA BASIC scores | each percentile against its threshold, with the inspections and top violation |
| `dealRegistrations` | deal registrations | each deal, its value, the extra discount it earns, expiry and approval |
| `dealerOrders` | dealer orders | dealer, unit spec, the build slot, promised date and order state |
| `dentistAccounts` | dentist accounts | each practice with its cases this month, balance due, credit terms and preferences |
| `developmentLots` | lots | each lot with its phase, size, frontage, price and state from raw land to closed |
| `deviceCertifications` | certifications | each certification body and standard, the certificate, its scope and when it expires |
| `deviceMap` | device map by site | the building with each bait station, trap and light numbered, colored by its last check |
| `directBillCommissions` | direct bill commissions by line | what each carrier paid, what the agency expected, and the difference |
| `dmeDeliveries` | deliveries and setups | the patient, equipment, technician, time and setup signed off |
| `dmePatientOrders` | patient orders | the prescriber, the items, the paperwork still missing and whether complete |
| `dosingCalculator` | dosing calculator | the pool volume, readings now and targets, and the amount of each chemical to add |
| `droneMission` | mission plan over the area with altitude and overlap | the boundary, flight lines, altitude, overlap, ground resolution and flight time |
| `engineeringChanges` | engineering changes | each change request or order with the parts it touches, reason, effectivity and approvals |
| `ethicalWalls` | ethical walls | each screen's matter, who is walled off and why, since when, and access blocked |
| `facilityAccess` | facility access log | who came in, for which customer and cage, escorted or not, and when they left |
| `ferryTimetable` | timetable | each route's departures by day of week, the vessel and the dates the season runs |
| `fieldVisits` | field visits | each visit with the consultant, the audit score, issues found and their follow-up |
| `fireDeficiencies` | deficiencies | each with its severity, code section, the repair quote and whether it is fixed |
| `fireInspectionReport` | inspection report | each device tested and its result, the deficiencies, and the inspector's signature |
| `firmwareReleases` | firmware releases | each version with its notes, how far it is rolled out and devices still on old versions |
| `follicleMonitoring` | monitoring visit with follicle sizes and hormone levels | follicle sizes by ovary, the lining, estradiol and LH, and the dose and next visit decided |
| `franchisees` | franchisees | each owner's locations, agreement term, sales, royalties owed and standing |
| `fraudSignals` | fraud and counterfeit signals by account | the signals, buyer reports, the score and the action |
| `fumigationPlan` | fumigant management plan and clearance | volume, fumigant and dose, the safety steps, and clearance readings for re-entry |
| `gradeTally` | grade tally | boards graded by species, grade and thickness in board feet, as the grader calls them |
| `heatEntry` | heat entry | the furnace and alloy, the charge, the chemistry against spec, pour temperature and molds poured |
| `homeAccessNotes` | home access notes (keys, codes, pets) | entry, codes, alarm, parking, pets and rooms to skip, for the cleaner |
| `injurySettlement` | settlement statement (fee, costs, liens, net to client) | the gross, the attorney's fee, costs and liens, and the net to the client |
| `inspectionsDue` | inspections due | each system and the code interval, the last and next dates, and the visit booked |
| `ipPools` | IP address pools | each pool's prefix, the service and region it serves, addresses used against free, and pools near full |
| `janitorialBid` | bid from production rates | each area's square feet and rate, the hours a night, and the monthly price |
| `jobAccounts` | job accounts | each job under a builder's account with its credit limit, charges, lien deadlines and balance |
| `labCaseIntake` | case intake | dentist and patient, restoration by tooth, shade, material, due date and what came in |
| `laborStandard` | labour against standard | each job's units and hours, the standard units per hour, and the efficiency |
| `landLeases` | incubator plots and farmland leases | each plot's acres, the farmer leasing it, rent, term and water rights |
| `ledesBilling` | LEDES and UTBMS e-billing | each time entry with UTBMS task and activity codes, checked against the client's billing rules |
| `lienSales` | lien sales | the sale date, how it was advertised, the winning bid and surplus for the tenant |
| `lotTakedowns` | lot takedowns | the schedule, lots taken, the price per lot and lots overdue |
| `lumberTallySheet` | tally sheet | each pack's species, grade, thickness, pieces and board feet, totalled for the invoice |
| `maintenanceWindows` | maintenance windows | each window's systems, time, expected impact and the notices sent |
| `makeGoods` | make-goods | each missed spot, why, and the replacement offered and accepted |
| `mdsAssessment` | MDS assessment (nursing home) | cognition and function coded, and sign-off by discipline |
| `medicalLiens` | liens (medical, Medicare, Medicaid, health plan) | each provider, Medicare, Medicaid or health plan lien, claimed and negotiated |
| `metalOrderLine` | order line in pieces, feet and weight | product, grade and size, pieces and length, with feet, weight and price figured |
| `moldCycles` | cycle counts | each tool with its cycles to date, its press, and cycles left to its next service |
| `moveOutDeductions` | move-out deductions, itemized by the state deadline | Move-out deductions from a deposit, itemized with photos and costs, and the date the state requires the statement by |
| `nemtTripLog` | trip log | each leg with odometer and times at pickup and drop-off, as the broker audits it |
| `nestParts` | nest parts on plate | each part placed on the plate, the remnant, and the yield of the nest |
| `newPawn` | new pawn | the customer, the item described with serial and photos, the loan offered, fees, term and the ticket |
| `numberPorts` | telephone numbers and ports | each number's customer and service, and port requests in or out with their due dates |
| `nutritionPanel` | nutrition and label panel | serving, nutrients with daily values, the ingredients and allergens |
| `officeActionDeadlines` | deadlines from an office paper with extensions | the response date, extensions with their fees, the final date |
| `onAirLog` | on-air log | each break and element in time order, as scheduled and as aired, with discrepancies |
| `orderProfit` | profit per order and SKU | revenue less product cost, shipping, fees and ad spend, down to the margin |
| `packagingClients` | clients | each brand's active jobs, the components it keeps in stock here, and the open balance |
| `passengerManifest` | passenger manifest | everyone aboard counted by fare, vehicles with plates, against the vessel's limit |
| `patientRentals` | rentals by patient | each item's serial, when it went out, the rental month and what comes next |
| `pawnCustomers` | customer identity records | the ID checked and its expiry, photo and thumbprint on file, and tickets |
| `pawnLoansDue` | loans due | each ticket's item, the loan and fees owed, the maturity and grace dates, and forfeiture |
| `paymentPlans` | payment plans | each plan's amount and schedule, payments made, and plans that missed |
| `petitionForms` | the forms a case needs filled from one questionnaire | each form, how full it is and what is missing |
| `phasedReleases` | phased releases against the job order | each release of materials, its amount and date, and what is left |
| `photoPoints` | monitoring sites with photo points | each site's location and bearing, and the photos taken there each season |
| `placements` | placements | each batch of accounts placed, the count and balance, the fee rate, and accounts loaded |
| `pointsOfMeasure` | points of measure and grade rules | how to measure, the base size spec, tolerance and the grade by size |
| `policeHolds` | police holds and reports | items on hold from the police, the hold period, and the transactions reported each day |
| `poolHealthLog` | health department log | daily chlorine, pH, temperature and clarity against the code limits |
| `privilegeLog` | privilege log | each withheld document's date, author, recipients, privilege and description |
| `productReadiness` | product readiness by channel (attributes, images, SEO) | each product's attributes, images and SEO fields against what each channel needs |
| `propertyMeasure` | measure a property on a map | the areas traced for turf, beds and hard surfaces, with their sizes for a landscape quote |
| `pumperRoute` | pumper route entry | the well or tank battery, production gauged, pressures, run time and problems noted |
| `quotesToReprice` | open quotes to reprice | each quote's total then and now, the change and what to do |
| `reliabilityIndices` | reliability (SAIDI, SAIFI) | SAIDI, SAIFI and CAIDI over twelve months, and outages and customer minutes by cause |
| `removalPlan` | job plan with rigging and drop zone | the tree and targets drawn, the drop zone and rigging point, crew roles and hazards |
| `renewalOffer` | renewal offer and rent increase (notice period, local cap) | current and new rent, the increase against the local cap, the notice due, and the offer |
| `rentalApplications` | applications | each applicant's income against rent, screening status, and the decision |
| `rentalBilling` | monthly rental billing | the rental month of the cap, the payer, the amount and the claim |
| `rentalTurnovers` | vacation rental turnovers from the host's calendar | each checkout, the next check-in, the cleaner and the window |
| `riderSignature` | rider signatures | the trip, the time and place, who signed and the signature |
| `riskyOrders` | risky orders to review | each order's fraud signals, the risk score, and accept, hold or cancel |
| `roomChecklist` | room-by-room checklist | each room's tasks ticked off, photos, and a note for the client |
| `royaltyReports` | royalty reports | each location's gross sales, the royalty and ad fund due, and paid or not |
| `sailingCrew` | crew assignments | each vessel's required positions, who fills them, their licences and rest hours |
| `sailingLoad` | sailing load | each sailing's passengers and vehicle lanes used against capacity, with the waitlist |
| `salesTerritories` | sales reps and territories | each rep's zip codes, leads, sales this month against target, and the commission |
| `screeningResult` | screening result | credit, income, eviction and criminal checks against the criteria, and the decision |
| `shippingLabel` | buy a label with rates compared | the package and weight, carrier services with price and days, and the label to print |
| `shuttleBookings` | shuttle and wafer bookings | each run at the foundry, the process, the die area booked and the deadline |
| `signalQueue` | signal queue | each incoming signal by priority, the account and zone, its age and who has it |
| `slabHolds` | slab holds | each slab's material, size and rack, who it is held for and when the hold ends |
| `soapBodyNote` | SOAP note with a body diagram | the areas of pain marked on the figure, then subjective, objective, assessment and plan |
| `soilBaseline` | baseline against re-sampling by farm | the baseline against re-sampling for organic carbon, bulk density and aggregate stability |
| `soilCarbonSamples` | soil carbon samples by depth | each core's site and depth band, bulk density, organic carbon and the carbon stock |
| `speciesYield` | yield by species | log scale in, lumber tallied out, overrun, and grade recovery against the target |
| `specimenAccession` | accessioning | the requisition and patient, tubes scanned against the tests ordered, and labels |
| `spliceRecords` | splice and strand records | each splice case with tube and strand mapped, the loss measured, and where it goes |
| `spotSchedule` | spot schedule | spots by week and daypart, the rate, and the inventory left in each daypart |
| `sprinklerLayout` | sprinkler layout on the building plan | the heads at their spacing, branch lines, the cross main and coverage per head |
| `storageLienSteps` | delinquency and lien steps | each late rental, the step it has reached, and the next notice by law |
| `takeoffQuote` | takeoff quote | each material from the plans with quantity, unit, price and extension by phase |
| `taxNexus` | sales tax nexus by state | sales and orders against each threshold, whether to register, and filing status |
| `templateInstalls` | templating and installs | each job's template visit and install date, crew, slab and readiness |
| `termiteGraph` | termite inspection with a graph | the structure drawn with termite activity, damage and conducive conditions marked |
| `timecodeNotes` | client notes at timecode | each note pinned to a moment, who left it, and whether the editor has addressed it |
| `transitionPlan` | transition plan by practice (cover crops, no-till, grazing, compost) | cover crops, no-till, grazing and compost, the acres now and planned by year |
| `treeInventory` | tree inventory | each tree's species, size, condition, risk and the work recommended |
| `tripPlan` | plan a trip (truck, trailer, driver, stops) | truck, trailer and driver, the stops with appointments, and whether the driver has the hours |
| `tripsToday` | trips today | each ride with its vehicle, driver, times and whether it is on time |
| `truckDeliveries` | deliveries by truck type | each delivery on a flatbed, boom or moffett with its window, job and load, for the day |
| `trussLayout` | truss design and layout | each truss at its spacing, the girders, and the truss schedule with spans and counts |
| `trustPayment` | pay an invoice from trust | the trust balance, the amount applied and the balance after |
| `unitCharges` | unit charges | each job's units at its unit price, plus storage and materials, for the invoice |
| `vendorPrograms` | vendor programs | each tier, certified staff, revenue, rebates earned and the next requirement |
| `waferLots` | wafer and die lots | each lot's wafers, the stage it is at, test yield and where the die went |
| `warrantyRegistrations` | warranty registrations | the VIN or serial, owner, in-service date, coverage end and claims |
| `waterReadings` | water readings at a visit | each test against its range, and the chemicals added |
| `wireVerification` | wire verification log | each outgoing wire with the payee, how the instructions were confirmed by phone, and by whom |
| `witnessChecks` | witness checks at each step | each step where dishes or tubes move, both people who checked the IDs, and the time |
| `catchEntry` | record catch at sea | the haul, species and weights, discards, the position and time |
| `credentialVault` | credential vault | each login by client and system, who may reveal it, and reveals logged |
| `proofSelection` | proof selection | the proofs as cards, the selection against the package limit, and submit |
| `childSignOut` | sign in and out | the adult checked against the pickup list, and a signature |
| `teeSheet` | tee sheet for a day | tee times at their interval by course and nine, the players booked and open spots |
| `childCheckIn` | child check-in kiosk | find the family, tick each child for their room, print labels with a security code |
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
- `stateui-mcp/scripts/library/composed/`: the 344 `*.composed.json` files (13, then 50 for single businesses, 9 for the dental office, 6 for the
  veterinary clinic, 11 for the farms, vending operator and uniform service, 2 for the plumber and daycare, 12 for the auto repair shop, bakery and accountant, 4 for the dry cleaner, 12 for the machine shop, airport desk, home health, mine and courier, 64 for the hundred businesses, and 161 for the second hundred); `scripts/library/screens.mjs`: the
  bundle's summary.
- `statenet/seed/4/component/universal.composed.*.json` and `seed/4/bundle/universal.composed.bundle.json` (1.13.0):
  `npm run library:build -w @punyts/stateui-mcp` writes them.
- `bin/catalog.mjs`: `TYPE_COMPONENTS` names the parts; `docs/research/catalog.json` has no planned component left.
- `docs/research/catalog-*.md`: the screens these parts fill name them; the `resort` row and `+resortActivities`;
  `bin/catalog.mjs` places `resort` under Lodging. The liquor store, car dealership, realtor, pharmacy, hotel,
  resort, dental office, orthodontist, veterinary clinic, pet groomer, cattle ranch, grain and produce farms, vending operator, uniform service,
  coffee shop, nail salon, barbershop, plumber, food truck, gym, fitness studio, daycare,
  hair salon, auto repair shop, mobile mechanic, retail bakery, bookkeeping and tax firm, CPA firm, florist, dry cleaner, laundromat,
  pharmacy, hotel, machine shop, air charter, airport services, flight school, 3PL warehouse, home health, hospice, metal
  mine, aggregate quarry and courier have no missing
  screen, and the shared DESK app has none. Nor have the hundred businesses of the last ask: `customAgServices`, `commercialFishing`, `roofer`, `specialtyTrade`, `printShop`, `gasUtility`, `coffeeRoaster`, `restorationContractor`, `poolBuilder`, `equestrianCenter`, `eventPlanner`, `sportsInstruction`, `martialArtsSchool`, `danceStudio`, `familyEntertainmentCenter`, `movieTheater`, `minorLeagueTeam`, `theaterCompany`, `museum`, `zooAquarium`, `summerCamp`, `foodBank`, `creditCounseling`, `religiousCongregation`, `smallCharity`, `publicLibrary`, `volunteerFireDepartment`, `animalShelter`, `eventOrganizer`, `barNightclub`, `musicVenue`, `membershipAssociation`, `homelessShelter`, `socialServices`, `privateCollege`, `privateSchool`, `vocationalSchool`, `amusementPark`, `agritourismFarm`, `skiResort`, `wellDriller`, `millworkShop`, `hardwareStore`, `gardenCenter`, `electronicsStore`, `importExportTrader`, `limoAndCharter`, `tireShop`, `boatCharter`, `softwareCompany`, `publisher`, `photoStudio`, `communityLender`, `architectureFirm`, `engineeringFirm`, `interiorDesigner`, `homeInspector`, `managementConsultancy`, `executiveSearch`, `marketingAgency`, `freelanceDesigner`, `webAgency`, `translationAgency`, `holdingCompany`, `fundManager`, `realEstateDeveloper`, `foodHall`, `marketResearchFirm`, `appraisalFirm`, `notarySigningAgency`, `courtReportingFirm`, `securityGuard`, `documentShredding`, `recordsStorage`, `musicLessons`, `equipmentRental`, `carRental`, `doctorOffice`, `therapyPractice`, `mentalHealthPractice`, `urgentCare`, `ambulance`, `medSpa`, `ambulatorySurgery`, `hearingClinic`, `auctionHouse`, `bailBonds`, `tattooStudio`, `dogWalkerPetSitter`, `funeralHome`, `carWash`, `parkingOperator`, `cemetery`, `politicalCampaign`, `creatorBusiness`, `petCrematory`, `workingBand`, `sportsClub`, `parksDepartment`, `bowlingCenter`. Nor have the second hundred: `vineyardWinery`, `oilGasOperator`, `electricCoop`, `cablingContractor`, `fireProtection`, `landDeveloper`, `foodManufacturer`, `brewery`, `craftDistillery`, `apparelMaker`, `electronicsMaker`, `dentalLab`, `productManufacturer`, `contractAssembler`, `machineryBuilder`, `panelBuilder`, `specialtyVehicleBuilder`, `plasticsMolder`, `foundry`, `countertopFabricator`, `sawmill`, `smallBatchMaker`, `supplementMaker`, `beverageBottler`, `dmeSupplier`, `lumberYard`, `onlineStore`, `steelServiceCenter`, `buildingMaterialsDistributor`, `itReseller`, `truckingCompany`, `ferryOperator`, `nemtProvider`, `marketplaceOperator`, `subscriptionBox`, `itServicesMsp`, `radioStation`, `mediaProducer`, `internetServiceProvider`, `dataCenterHost`, `regionalCarrier`, `insuranceAgency`, `pawnShop`, `propertyManager`, `landlord`, `franchisor`, `selfStorage`, `coworkingSpace`, `lawFirm`, `titleCompany`, `chipDesignFirm`, `podcastNetwork`, `immigrationPractice`, `droneServices`, `ipLawFirm`, `cleaningService`, `landscaping`, `pestControl`, `poolService`, `alarmCompany`, `collectionAgency`, `contractPackager`, `substanceUseTreatment`, `medicalLab`, `assistedLiving`, `nursingHome`, `adultDayCare`, `treeService`, `acupunctureClinic`, `fertilityClinic`, `regenAgNonprofit`, `mixedFarm`, `dairyFarm`, `poultryFarm`, `greenhouseNursery`, `logging`, `waterUtility`, `solarInstaller`, `electrician`, `homeBuilder`, `remodeler`, `aquacultureFarm`, `groceryStore`, `convenienceStore`, `jewelryStore`, `furnitureStore`, `petStore`, `sportingGoods`, `movingCompany`, `towingCompany`, `marina`, `bridalShop`, `artGallery`, `financialAdviser`, `mortgageBroker`, `staffingAgency`, `travelAgency`, `optometrist`, `chiropractor`, `fullServiceRestaurant`; no screen of the catalog is missing.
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
