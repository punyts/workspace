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
filled by what was already built (the controlled drug register, now a list report pattern, `clinicalImages`, and `roomGrid` for kennel occupancy), six by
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
lacked 13, filled by twelve new parts, one of which served both the practice's document requests and the audit's PBC
list; it is now a worklist pattern.

Asked for on 2026-12-14: "How about a florist, dry cleaner, pharmacy, hotel". The florist, pharmacy and hotel had no
missing screen. The dry cleaner lacked 4: the garments on a ticket, assembly to tickets, the driver's route with bag
scans and the solvent register, one new part each.

Asked for on 2026-12-14: "How about some businesses we haven't hit, like aerospace, warehouse, hospice, hotel, mine,
delivery". The catalog has no aerospace row; the nearest is `machineShop` (contract machining), which lacked 7 screens.
The airport services desk (`aviationServices`, `airCharter`) lacked 2, home health and hospice the OASIS assessment, the
mine and quarry OEE and grade control, and the courier the custody scan. The warehouse, flight school and hotel lacked
none. Twelve new parts filled the 13 screens; the OEE board served the machine shop and the mines and is now an
analytical list pattern.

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

Asked for on 2026-12-14: "Do 100 more businesses we haven't checked", and, told that every business in the catalog
already had all its screens, "Yes, add 100 new". A hundred businesses the catalog lacked are added to its sector files,
each with one new industry app of two to five screens: farms and forest work (a Christmas tree farm, mushrooms, hive
rentals, aerial application, horse breeding, a hatchery), oilfield services, the building trades (paving, concrete, fences,
painting, glazing), food and craft makers (ice cream, meat, soap), a sign shop, wholesalers and specialty shops (seafood,
flowers, books, cards, appliances, paint, a butcher, a dispensary, fabric, farm supply), dealers (farm equipment, RVs,
boats, bikes), freight and travel (forwarding, customs, cold storage, motorcoach, an aircraft repair station, helicopter
tours, scooter share, car hauling), a newspaper, money services (a credit union, check cashing, premium finance, an
adjuster), property (a manufactured home community, student housing, billboards), a surveyor, e-discovery and a
calibration lab, route services (septic, portable toilets, snow, windows, carpets, chimneys), schools (charter, language,
test prep, swimming, a bootcamp, a district), clinics (physical, speech and ABA therapy, podiatry, dermatology,
occupational health, sleep, phlebotomy, oral surgery, prosthetics, laser eye surgery), a group home, recreation (esports,
a shooting range, an ice rink, a racetrack, a sports complex, a driving range), food service, clubs, repair trades (auto
glass, detailing, small engines, upholstery, pianos, tailoring), event trades (an officiant, photo booths) and local
bodies (transit, public housing, public health, an airport, conservation, animal control). Their US establishment counts
were not looked up (the rows say so), and `bin/catalog.mjs` places each in a vertical. Most of their screens take a
pattern or a part the library had (the driver's route, the condition report, the resource day, the ID check, the lot
trace, the tooth chart); 118 new parts fill the rest: forms and entries (the kill sheet, the lye calculator, the charter
quote, the claim fee bill, the rent calculation), documents (the house bill of lading, the waste manifest, the
calibration certificate, the plan of care, the ceremony script), lists and boards (the locate tickets, the task cards,
the legal notices, the biopsy log) and drawings (the tree blocks, the striping and fence layouts, the sign elevation,
the hauler's load, the container consolidation, the survey plat, the foot exam, the tournament bracket, the photo strip).
The lesion map draws the same Commons body outlines as the acupuncture points. The catalog again has no missing screen.


Asked for on 2026-12-14, again: "Do 100 more businesses we haven't checked". Every catalog business had its screens
again, so a third hundred businesses are added the same way, each with one new industry app of one to four screens:
farms (an apple orchard, sod, hemp, a goat dairy, a feedlot, hogs, pecans, a cotton gin), building trades (drywall,
flooring, insulation, masonry, steel erection, garage doors, decks, blinds), makers (kombucha, a cidery, chocolate,
tortillas, feed, guitars, pottery, pallets, ready-mix, trailers, jewelry, wide-format print), wholesale and shops
(grain, produce, scrap, school books, nursery stock, fuel, propane, motorcycles, mattresses, optical, vape, gold buying,
an auto auction, a swap meet), transport (an airport shuttle, drayage, a pipeline, parcel lockers, bareboat charter,
avionics), finance and property (a community bank, an auto lender, crowdfunding, seasonal tax preparation, reverse
mortgages, a homeowners association, vacation rentals), media and services (stock photos, access TV, court
interpreters, a patent illustrator, a materials lab, mystery shopping, a kitchen designer, pressure washing, hood
cleaning, a mail house, scribes, fleet washing), schools (court reporting, truck driving, practical nursing, a
homeschool co-op), care (midwifery, allergy, wound care, cardiac rehab, infusion, audiology, doulas, memory care,
foster care, meals on wheels, resettlement, a community garden), recreation and food (an escape room, a trampoline
park, paintball, dry-stack storage, a hunting outfitter, a pumpkin patch, community theatre, a rodeo, a diner, pizza
delivery, a bakery café, barbecue, a motel, appliance repair) and local offices (elections, the court clerk, roads).
Their US establishment counts were not looked up. Screens a library part already met point at it (the cabinet plan,
the audiogram, the plot map, the driver's route, the cylinder breaks, the cellar operation); 140 new parts fill the
rest, among them the pen sheet and feed call, the grain shrink and settlement, the batch ticket, the amortization
schedule, the owner statement, the prenatal flowsheet, the skin test grid, the night audit, the driver bank and the
court docket, and drawings of orchard rows, a seam plan, deck framing, crane picks, grain bins, a nursery cart, an
avionics panel, swap meet stalls, a print roll and dry-stack racks. The catalog again has no missing screen.

Asked for on 2026-12-14, a fourth time: "Do 100 more businesses we haven't checked". A fourth hundred businesses are
added the same way, each with one new industry app of one to four screens: makers (medical devices, mattresses,
cheese, cosmetics, boats, aerospace parts, a sugarhouse, an apiary, a fiber farm, cabinets, screen printing, packaged
ice, spices, pet food, awnings, surfboards, saddles), trades and land (demolition, irrigation, elevators, timberland,
welding, tile, docks, a farrier, an oyster farm, a flower farm), transport and wholesale (tank trucks, heavy haul,
livestock, taxis, barges, a short line, a marine terminal, an FBO, hot shots, portable storage, seed, beer, electrical
supply, packaging), shops (a salvage yard, a thrift store, consignment, framing), media, finance and services (a TV
newsroom, a benefits administrator, background screening, payroll, a research site, escrow, surety, crop insurance,
medical billing, a magazine, a genealogist, environmental sampling, equipment leasing, a transfer agent, a trust
company, domains, a tool library, cranes, party rentals), care and schools (process serving, medical waste, drug
testing, cosmetology, after-school care, pediatrics, personal care, sober living, a workforce board, lactation,
occupational therapy) and local offices and recreation (the city clerk, the assessor, the coroner, the fire marshal,
police evidence, probation, zoning, a hostel, axe throwing, a water park, an RV park, a banquet hall, a cocktail bar,
shoe, watch and computer repair, a taxidermist, go-karts, an arcade, horse boarding). Their US establishment counts
were not looked up. Eighteen of the first choices were already in the catalog and were replaced. 126 new parts fill
the screens, among them the device history record, the hazmat bill of lading, the switch list, the news rundown, the
claim adjudication, the share register, the affidavit of service, the immunization schedule, the banquet event order
and the evidence log, and drawings of a UDI label, a law tag, a capacity plate, irrigation zones, a timber stand map,
sap lines, a tile layout, tank compartments, a barge tow, an FBO ramp, a family tree, a parcel map, shellfish tags,
oyster lease gear, a surfboard outline, a dock, a picture frame and a stall board. The catalog again has no missing
screen.

Asked for on 2026-12-14, a fifth time: "Do 100 more businesses we haven't checked". A fifth hundred businesses are
added the same way, each with one new industry app of one or two screens: farms (cranberries, hops, hydroponic greens,
rice, sheep), makers (knives, stained glass, bicycle frames, hot sauce, fresh pasta, rugs, leather goods, orthotics, a
bindery, modular homes, ornamental iron, barrels), energy and trades (a wind farm, basement waterproofing, test and
balance), transport and wholesale (a cross-dock, a specimen courier, air cargo, harbor tugs, aircraft ferrying, an
intermodal ramp, wine and coffee importers, candy and tobacco, restaurant equipment, HVAC parts, a livestock auction, a
ship chandler), shops (an antique mall, fabric, uniforms, fireworks, monuments, wigs, seasonal pop-ups), media,
finance and property (a location scout, post-production, a music publisher, yearbooks, a tower owner, data recovery, a
mortgage servicer, a captive manager, a public adjuster, farm credit, a microlender, a commercial broker, farmland,
mineral rights, brand licensing), rentals and consultants (AV, costumes, boats, patent search, acoustics), cleanup and
care (mold, asbestos, trauma scenes, graffiti, a guardian, interpreters, respite care, supervised visits, orthopedics,
an equine vet, diabetes education, radiation oncology, cord blood, weight loss, concussions, mobile X-ray), schools
(adult education, Montessori, bartending, aviation maintenance) and recreation and local offices (a dog daycare, a
cigar lounge, a brewpub, sailing, disc golf, a racquet club, laser tag, a haunted attraction, a botanical garden, a
nature center, a fairground, massage, car audio, instrument repair, the county recorder, weights and measures, code
enforcement, emergency management, mosquito control, the public defender). Their US establishment counts were not
looked up. 141 new parts fill the screens, among them the kiln log, the scheduled process, the escrow analysis, the
loss triangle, the division order, the split sheet, the edit decision list, the respite bookings and the grantor and
grantee index, and drawings of cranberry beds, a hop trellis, a knife blade, a stained glass cartoon, a bicycle frame,
a hide nested with pattern pieces, a railing, a wind farm, a ULD build-up, a kitchen layout, a booth map, a headstone,
a yearbook ladder, a tower elevation, a stacking plan, noise contours, a dewar, a disc golf course, a fair midway, a
massage body chart and a car audio install. The catalog again has no missing screen.

Asked for on 2026-12-14, a sixth time: "Do 100 more businesses we haven't checked". A sixth hundred businesses are
added the same way, each with one new industry app of one or two screens: farms (blueberries, citrus, bison, worms,
microgreens, vineyard management, hay, firewood), makers (neon signs, kayaks, sails, art bronze, lures, labels, precast
concrete, gears, wire harnesses, contract sterilizing, rendering, grain bins), transport and wholesale (an air ambulance,
an intercity bus, railcar repair, a contract mail route, log trucking, pilot cars, a bonded warehouse, wine storage, and
fastener, bakery, plumbing, optical and pet supply distributors), shops (skis, aquariums, yarn, mobility equipment, hot
tubs, a kitchen and bath showroom, comics), media, finance and property (audiobooks, sound design, greeting cards,
church bulletins, a merchant services agent, invoice factoring, a business broker, a managing general agency, a workers
comp group, an apartment locator, relocation, trailer and scaffold rental), professionals (an expert witness, a forensic
accountant, a landscape architect, traffic and geotechnical engineers, a lighting designer, a grant writer), services,
schools and care (an answering service, a DUI program, corporate and CPR training, a testing center, music therapy, an
endodontist, vision therapy, hyperbaric medicine, a vein clinic, cardiology, pain management, a senior center,
mentoring, a diaper bank, legal aid, Head Start, transitional housing, a representative payee, parking enforcement) and
recreation and local offices (charity bingo, a racetrack, archery, batting cages, billiards, a ropes course, a comedy
club, a drive-in, a cooking school, a soup kitchen, a juice bar, an ice cream parlor, a dinner theater, engraving, rug
cleaning, pet waste removal, gutter cleaning, the tax collector, building inspections, an irrigation district). Their US
establishment counts were not looked up. 150 new parts fill the screens, among them the packout report, the hull layup,
the cycle record, the in-bond log, the binding release check, the schedule of accounts, the binding authority, the
experience mod, the schedule of loss, the working lengths, the dive log, the beneficiary budget, the claiming slip and
the tax roll, and drawings of berry rows, bale stacks, a neon tube layout, a kayak deck, a sail plan, a label die, a
harness formboard, a grain bin, a coach seat map, an escort route, a delivery path, a bulletin back page, a renter's
tour, a trailer yard, a scaffold, a funds trace, a planting plan, turning counts, signal timing, borings, a photometric
grid, a testing room, a vein map, a target face, a billiard floor, a ropes course, club seating, a drive-in, kitchen
stations, an ice cream cabinet, a plaque proof, gutters, an inspection route and a canal map. The catalog again has no
missing screen.

Asked for on 2026-12-14, a seventh time: "Do 100 more businesses we haven't checked". A seventh hundred businesses
are added the same way, each with one new industry app of one or two screens: farms (almonds, potatoes, lavender, game
birds, crawfish, peaches, sugar beets, olives, seed cleaning), makers (jerky, tea blends, violins, glassblowing, event
tents, roof trusses, springs, export crates, embroidery, sheet metal, windows), transport and wholesale (an armored car
service, a bike courier, white-glove delivery, refrigerated trucking, stevedoring, and lumber, tile, salon supply, tire
and paper distributors), shops (discount variety, bait and tackle, party supplies, shoes, nutrition, cell phones,
surplus, flooring, tea, a golf pro shop), media, finance and property (a map publisher, an animation studio, a film
distributor, a satellite installer, a pension administrator, a construction lender, a pet insurer, a reinsurance
broker, a 1031 exchange accommodator, tuxedo rental), professionals (actuaries, a trade show exhibit builder, public
relations, a home energy auditor, historic preservation, structural and hydrographic engineers, radon testing, food
safety, mediation), services, schools and care (duct cleaning, lifeguards, vehicle recovery, welding and real estate
schools, a music conservatory, gymnastics, gastroenterology, pulmonary, ENT, rheumatology, telehealth, mobile school
dentistry, a periodontist, a blood center, adoption, a home building affiliate, veterans services, day habilitation, a
clothing closet) and recreation and local offices (mini golf, a skate park, a roller rink, a hunting preserve, a
planetarium, a historic house, rowing, curling and pickleball clubs, sushi, donuts, glamping, a guest ranch, a
boatyard, laundry pickup, tanning, lashes, a youth sports league, the motor vehicle office, a solid waste district).
Their US establishment counts were not looked up. 134 new parts fill the screens, among them the grade-out, the still
runs, the plate tuning, the spring load test, the reefer trace, the unit tally, the trade-in grading, the benefit
estimate, the draw schedule, the placement slip, the rate indication, the blower door result, the spirometry, the
tympanogram, the end scores and the scale house tickets, and drawings of a shake map, flight pens, trap lines, a tent
panel nesting, a truss profile, a crate, a hoop placement, a flat pattern, an armored route, a truck load plan, a
stowage plan, a tire rack map, a paper cut-down, a planogram, a room measure, a tin wall, a map sheet index, treaty
layers, an exchange timeline, a booth plan, a façade survey, a beam check, soundings, a register plan, a joint count, a
pocket chart, a putting course, preserve fields, a house tour route, boat lineups, a curling draw, a glamping map, a
boat yard, a lash map and landfill cells. The catalog again has no missing screen.

Asked for on 2026-12-14, an eighth time: "Do 100 more businesses we haven't checked". An eighth hundred businesses
are added the same way, each with one new industry app of one or two screens: farms (garlic, strawberries, greenhouse
tomatoes, turkeys, alpacas, deer, a peanut buying point), makers (tofu, charcuterie, pickles, sea salt, bows, pipe
organs, sheds, corrugated boxes, hydraulic hoses, powder coating, electroplating, concrete block, an optical lab),
transport and wholesale (a dump truck hauler, paratransit, a water taxi, a sightseeing trolley, a truck stop, a piano
mover, a pack and ship store, and gift, toy, industrial supply, refurbished computer, meat and dairy wholesalers), shops
(cheese, wine, makers' gifts, baby goods, pool supplies, fireplaces, vacuums and sewing machines), media, finance and
professionals (a newsletter, captioning, voiceover, a type foundry, web hosting, a fiber builder, tax resolution, estate
planning, flood zone determination, bankruptcy and family law, a real estate photographer, medical equipment rental, home
staging, GIS, accessibility, fire protection engineering, a consulting arborist, a usability lab, a sports agency),
services, schools and care (valet parking, detection dogs, tenant screening, holiday lighting, bee and wildlife removal,
phlebotomy, motorcycle, scuba and art schools, a preschool, urology, neurology, plastic surgery, obstetrics, a denture
clinic, sports medicine, a travel clinic, rental assistance, job training) and recreation and local offices (a corn
maze, skydiving, a zipline, a triathlon, a fishing tournament, a bridge club, karaoke, ramen, a steakhouse, a beer
garden, a fishing lodge, an extended stay hotel, clock and golf cart repair, a cat hotel, a dog wash, a detention
center, a harbor master, a bookmobile, an extension office). Their US establishment counts were not looked up. 129 new
parts fill the screens, among them the u-pick tally, the fleece grades, the weight loss, the draw weight test, the pipe
voicing, the hose assembly, the cure profile, the strength gain, the wipe certificates, the pool water test, the flood
certificate, the plan payments, the task success, the screening report, the bladder diary, the prenatal flow sheet, the
jump loads and the board scores, and drawings of a curing barn, greenhouse bays, a paddock rotation, a drying room, salt
pans, a shed elevation, a box blank, oven racks, a plating line, a frame trace, water taxi landings, a trolley loop,
fuel islands, a showroom, tool crib bins, a cheese case, wine bins, a stove venting section, a server rack, a splice
map, a flood zone map, a staged room, parcel layers, a ramp section, sprinkler coverage, a tree survey, a valet key
board, a light plan, a riding range, a corn maze, a zipline course, a triathlon course, a bridge movement, an aging
cabinet, cat suites, a mooring field and bookmobile stops. The catalog again has no missing screen.

Asked for on 2026-12-14, a ninth time: "Do 100 more businesses we haven't checked". A ninth hundred businesses are
added the same way, each with one new industry app of one or two screens: farms and makers (a rabbitry, ginseng,
tobacco, embryo transfer, mushroom spawn, a brick plant, a fish smokehouse, sake, a candy kitchen, wooden toys, fishing
rods, hats, custom boots, a small hydro plant), builders (log homes, pole barns, stairs, epoxy floors, directional
boring, tower crews), shops, transport and wholesale (lighting, beauty supply, dancewear, running, tack, beads, rugs,
manufactured homes, refills, kitchenware, skateboards, a seaplane, balloon rides, carriage tours, whale watching,
mobile fueling, a food importer, an egg grader, a jewelry wholesaler, a used clothing grader), media, finance, property
and professionals (a board game publisher, a music library, a scanning bureau, tax liens, hard money, rent-to-own, RV
storage, bounce houses, bike rental, hunting leases, personal injury and elder law, an architectural model maker, a
forensic engineer, wetland delineation, archaeology, reserve studies, cost segregation, a water lab, a mobile vet),
services, schools and care (mattress and electronics recycling, grease traps, mosquito control, bin cleaning,
fingerprinting, barber, grooming, HVAC, firearms safety and drone schools, a STEM center, a pediatric dentist, a
naturopath, IV hydration, hair restoration, senior rides, a literacy council, a court appointed advocate program, a
furniture bank) and recreation and local offices (a rage room, snow tubing, a dog show, a butterfly house, a pay lake,
bubble tea, an oyster bar, dim sum, a cottage colony, a doll hospital, an outboard shop, aquarium service, a diaper
service, a float spa, a natural burial ground, a chamber of commerce, a dispatch center, a fish and wildlife office, a
weed district, a vital records office). Their US establishment counts were not looked up. 185 new parts fill the
screens, among them the kindling dates, the leaf grades, the slab moisture test, the firing curve, the mash readings,
the head fitting, the flow and output, the runner fit session, the weight and balance, the horse work hours, the
species tally, the scan page counts, the lien redemptions, the funding plan, the recovery class split, the analyte
results, the student hours, the reading level gains, the qualification scores, the tubing sessions and the aquarium
readings, and drawings of hutch rows, shade beds, tobacco barn tiers, spawn shelves, log courses, a post layout, a
stair section, a bore profile, a tower antenna stack, a kiln car setting, smoker racks, a toy cut list, guide spacing,
a foot tracing, a penstock profile, a hair color wall, a foot pressure scan, a bead wall, a home sales lot, a model
floor plan, dispenser levels, lake hops, launch sites, a carriage route, a sighting chart, a fueling route, an egg pallet,
a bale yard, a game punchboard, an RV space map, a hunting tract, a model site base, a failure site sketch, a wetland
delineation, a test pit grid, a house call route, teardown stations, a spray route, a clinic floor, HVAC lab stations, a
drone course, a primary tooth chart, lounge chairs, graft zones, a furniture floor, tubing lanes, an emergence case,
pay ponds, an oyster board, dim sum carts, a cottage map, meadow plots, a unit status map, warden zones and an
infestation map. The catalog again has no missing screen.

Asked for on 2026-12-15, a tenth time: "Do 100 more businesses we haven't checked". A tenth hundred businesses are
added the same way, each with one new industry app of one or two screens: farms and makers (quail, elk, inland shrimp,
truffles, wild rice, sorghum syrup, wooden canoes, a gunsmith, mosaics, letterpress, a foundry pattern shop, circuit
board assembly, barrel saunas, a tannery, a bell foundry), builders (playgrounds, seawalls, cleanrooms, spray foam,
siding), shops, transport and wholesale (coins, stamps, reptiles, a fish market, a farm stand, kites, fly fishing,
hearing aids, wigs, scrubs, trophies, horse trailers, forklifts, used trucks, horse transport, hazardous materials,
boat transport, export crating, heating oil, a mailbox store), media, finance, property and professionals (greeting
cards, sheet music, foley, casting, subtitles, fundraising, a focus group facility, polling, business valuation, a music
royalty fund, an enrolled agent, apostilles, trademarks, cell tower leases, timeshare resale, property tax appeals,
hangar rental, a soil lab, an assay office, drone mapping), services, schools and care (bird control, lot sweeping,
dryer vents, solar panel cleaning, sharps mail-back, hoarding cleanouts, a nanny agency, a travel nurse agency, line
worker, culinary and English schools, a reentry house, a food pantry, an equipment loan closet, prosthetics, hand
therapy, laser eye surgery, genetic counseling, lymphedema, skin cancer surgery) and recreation and local offices
(pinball, a drag strip, a dog park, a petting farm, a community orchestra, a jazz club, a wine bar, a taqueria, a hot
dog cart, a supper club, treehouse and houseboat rentals, sewing machine, phone and jewelry repair, a brow bar, a pet
cemetery, a historical society, a land trust, a sheriff's office). Their US establishment counts were not looked up.
197 new parts fill the screens, among them the hatch rates, the velvet harvest, the tank water, the brix by cook, the
reflow profile, the particle counts, the bell partials, the coin grading, the river report, the audiogram, the load
chart, the degree days, the gift chart, the value bridge, the rent ladder, the sample quotas, the airflow readings, the
grip strength, the limb volume, the follicle sizes, the pantry visits, the elapsed times and the fish fry
counts, and drawings of brooder pens, raceway tanks, a truffle tree grid, an evaporator pan, canoe stations, a mosaic
cartoon, a press form, a casting pattern, a board placement, a sauna plan, playground fall zones, a seawall section,
cleanroom classes, a siding elevation, a bell profile, a stamp album page, an enclosure rack, an ice case, a kite
frame, fly bins, an embroidery proof, a trophy plate, a horse trailer plan, van stalls, a boat on its trailer, an
export crate, a mailbox wall, a card fold layout, foley pits, a focus room, a hangar row, a drone flight grid, a netting
plan, a panel array, a pole yard, kitchen stations, pantry shelves, a hand splint, limb measurements, a corneal map, a
family pedigree, a lesion map, a pinball floor, dog park yards, petting barns, orchestra seating, jazz tables, a salsa
bar, a houseboat dock, a brow map and the maps of their routes, sites, plots, tours, easements and patrol zones. The
catalog again has no missing screen.

Asked for on 2026-12-15: "Take stock, figure out what can be reused, update our current research, then do the next
100". The stock-take is in [screens.md](../research/screens.md), "Reuse of the composed parts": of the 1,673 parts, 1,498
filled one catalog screen, and none of the 936 written for the fifth to tenth hundreds filled a second. From this round
on a trade's screens are filled reuse first: a pattern for a screen of the trade's own records, an existing part with
its labels and values changed where one does the job, and a new part only where none does, written for the job rather
than the trade. An eleventh hundred businesses are added that way: farms and makers (crickets, snails, ducks, tilapia,
caviar, seaweed, birch syrup, saffron, moss, quinoa, wasabi, peat, a gravel pit, brooms, mead, shingles), builders
(terrazzo, plaster, ponds, pile driving), shops, transport and wholesale (beekeeping and homebrew supplies, model
trains, records, surf, koi, pianos, bottled water, roofing, lab supplies, hay, road salt, milk, grain and flatbed
hauling, pet transport, a river cruise, wheelchair vans, pedicabs, airboats), media, professionals and labs (dubbing,
maps, probate and heir research, arbitration, skip tracing, polygraphs, art appraisal, questioned documents, weather
forecasting, credentialing, gem, coin and card grading, crash reconstruction, fire investigation, marine and cargo
surveys, livestock and travel insurance, average adjusting), services, schools and care (goose patrol, acting,
boating and hunter education, an outdoor school, a family safety shelter, a methadone clinic, sedation dentistry,
scoliosis, bariatrics, cryotherapy, an oxygen bar, a bathhouse, eye, tissue and sperm banks, toxicology and pathology
labs, organ procurement) and recreation (estate sales, convention services, a speedway, motocross and BMX tracks, a
demolition derby, a wedding chapel, lawn bowls, fencing, judo, boxing, a yoga retreat, yurts, a hot spring, a tea
house, a hookah lounge, a piano bar, key cutting, shoe shines, umbrella repair). Their US establishment counts were not
looked up. Of their 200 screens 97 are patterns, 87 are filled by 77 existing parts, and 16 needed new parts: a
terrazzo floor, a pond liner plan, a pile plan and driving record, a flatbed securement plan, a river boat's cabin
deck, a signed expert report (which also fills the document examiner's, marine and cargo surveyors' and pathology
lab's reports), a gem grading report, a crash scene diagram, the speed from a skid, a site forecast, a cornea
evaluation, a spine curve with its Cobb angle, a BMX track, a fencing pool sheet and a master key chart. The key cutter then took the locksmith's `+keySystems` app whole instead of its own two screens, and
that app's key hierarchy screen now uses `masterKeyChart`. The catalog
again has no missing screen.

Asked for on 2026-12-15: "Did you update everything to reuse where possible?", then "Yes, consolidate", and after the
first pass "OK, is that the best we can do? I don't want to force it, but I also know you tend to give up easy". The
parts written before the reuse-first rule are brought under it. A part is removed where a screen pattern draws all of
it: its components are ones the pattern places (a table, filters, stats, badges, alerts, cards, a description list, a
chart, a calendar, a board, checkboxes and form fields), and what it adds is made-up rows and the trade's labels, which
the pattern takes from the trade's model, with rules for its alerts. 1,148 parts are removed that way, 496 plain lists
first and 652 more after, and the 1,288 catalog screens that named them name their own pattern type instead. Kept are
the drawings and maps, a part that fills three or more screens, a part on a shared app's screen (which serves every
business using the app), and the building blocks patterns place. 64 parts that copied another for a different trade
are merged into the one they copied, and those named for one trade are renamed and reworded for the job:
`stopRouteMap` (eleven routes of stops, from the bookmobile to the trolley loop), `spotMap` (cottages, houseboat
slips, RV spaces, treehouses), `blockMap` (Christmas tree blocks, almond blocks, cranberry beds, timber stands, wild
rice beds), `inspectionReport`, `inspectionChecklist`, `haulStops`, `waterTestDose`, `waterReadingsChart`,
`stockBinWall`, `kitchenStations`, `deviceIntake`, `patrolZones`, `fleetStatusBoard`, `caseMap`, `holeCourseMap`,
`displayCase`, `horseStalls`, `embroideryPlacement` and `bodyChart`. Drawings of different objects stay apart even
where their summaries read alike: a coach seat map and a theatre's, a tooth chart and a body chart, a flat pattern and a
casting pattern. Ten industry apps that did the job of another are merged into it, their businesses moved to its Users
line: sign language into court interpreting, hair systems into wig fitting, instructor pay into studio staff, guard
rotation into lifeguards, birch sap into maple boils, moss trays into tray racks, prenatal visits into prenatal care,
limb fittings into orthotics and prosthetics, rink parties into party bookings, and the town's utility billing into
meter billing; the six parts only those apps used are removed. The library is down to 471 parts, the catalog to 2,001
industry apps, and of its 5,464 screens 807 name a part and 4,657 a pattern.

Asked for on 2026-12-16, a twelfth time: "Do 100 more businesses we haven't checked". A twelfth hundred businesses are
added under the consolidated rules, each with one industry app of two screens: farms and extraction (pistachios,
hazelnuts, catfish, mint oil, a chick hatchery, a sheep shearer, a cattle AI technician, dimension stone, a gem fee-dig
mine, a farm digester), builders (parking lot striping, lightning protection, shotcrete, tennis courts, artificial
turf, window film, closets, radon mitigation, geothermal loops, hydro excavation), makers (perfume, jam, vinegar, rope,
drums, snowboards, pool cues, flags, vinyl records), wholesale, shops and transport (firearms, floral and safe
distributors, a magic shop, bonsai, olive oil, telescopes, luggage, a tobacconist, marine towing, dog sled and Segway
tours, drone delivery, yacht delivery, a tourist railroad), media, finance and professionals (comics, jingles, wedding
films, currency exchange, ATMs, credit repair, a family office, a commissary kitchen, studio and rehearsal rentals,
industrial design, medical illustration, jury and safety consultants, naming, calligraphy, an emergency animal
hospital), services, schools and care (virtual assistants, concierge, bed bug heat, tank cleaning, surf, circus and
massage schools, an ocularist, a dietitian, mobile mammography, TMS, equine therapy, mobile anesthesia, a pet food
pantry, a youth shelter) and recreation, food, lodging and government (a show cave, river tubing, a fishing pier, polo,
a renaissance faire, car shows, ice fishing shanties, board game and cat cafes, a lobster pound, meal prep, a personal
chef, a farm stay, a tiny house village, matchmaking, party entertainers, a dog breeder, video transfer, a salt cave, a
repair cafe, a bike co-op, flood control, a county surveyor, a cemetery district). Their US establishment counts were
not looked up. Of their 200 screens 152 are patterns, 46 are filled by 38 existing parts (a crop block map for the
pistachio orchard, the stop route map for the shearer's run and the ATM cash route, the dewar map for the AI
technician's semen tank, the dispenser levels for olive oil fusti, the spot map for ice fishing shanties and tiny
houses, the proof pins for flag, industrial design and lettering proofs, and the like), and 2 needed new parts: a
lightning protection plan and a sports court layout. The library holds 473 parts, the catalog 2,101 industry apps.

Asked for on 2026-12-16, a thirteenth time: "Do 100 more businesses we haven't checked". A thirteenth hundred
businesses are added the same way: farms (avocados, cherries, cotton, dates, aquaponics, emus, trout, clams, a horse
trainer, a mushroom forager, a placer mine, district heating), trades (acoustical ceilings, firestopping, tub
refinishing, storm shelters, EV chargers, standby generators, backflow testing, gutters, foundation repair,
hardscape), makers (granola, nut butter, dumplings, dog treats, longarm quilting, cornhole boards, medals), wholesale,
shops and transport (art supplies, instruments, bicycles, a ham radio store, hats, lingerie, a Christmas store,
outdoor power equipment, western wear, crafts, popcorn, snowmobile, jet boat and wine tours, a party bus, luggage
storage), media, finance and professionals (puzzle and radio syndication, audio tours, title loans, an investment club,
premium audits, piano and art rental, mobile billboards, camping gear, ergonomics, packaging design, sustainability,
export compliance, trial monitoring, search optimization, influencers, pet photos, hydrology, flyers), services,
schools and care (exhibit installs, roof washing, deck restoration, event cleanup, auctioneer, sewing, blacksmithing,
woodworking, yoga teacher and forklift training, neuropsychology, mobile ultrasound, eating disorders, home infusion,
neuro rehab, a warming center, community fridges, a hospitality house) and recreation, food, lodging and government
(rugby, darts, an observatory, a surf park, an RC track, a model railroad club, shaved ice, crepes, cookies, a boarding
house, a workforce camp, a wedding DJ, photo restoration, chair caning, knife sharpening, a stormwater utility, a lake
district). Their US establishment counts were not looked up. Of their 200 screens 158 are patterns and 42 are filled by
32 existing parts (the crop block map for avocado and cotton fields, the orchard rows for cherries, the water readings
chart for trout raceways, aquaponics tanks, stream gauges and a lake, the fleet status board for snowmobiles and party
buses, the stop route map for wine tours, billboard trucks and a sharpening route, the room grid for a hospitality
house and a workforce camp, the training matrix for woodworking machine sign-offs, and the like); none needed a new
part. The library holds 473 parts, the catalog 2,201 industry apps.

Asked for on 2026-12-16, a fourteenth time: "Do 100 more businesses we haven't checked". With 1,518 businesses in the
catalog the common trades are taken: of the first draft, 61 were already there under the same id, so each candidate
was checked against the catalog's ids and names before it was written. The fourteenth hundred runs to niche trades:
farms (walnut hulling, bamboo, camel milk, ostriches, freshwater pearls, sponges, frogs, gourds, figs, kiwis, pawpaws,
persimmons, jojoba, guayule, basket willow, pine resin and pine straw), extraction and utilities (saltwater disposal,
pumice, a fossil quarry, a solar farm), builders (dredging, stucco, concrete cutting, low voltage cabling, home
automation, boilers, thatch, dry stone walls, timber frames, straw bale), makers (pretzels, tamales, pierogi, salsa,
baby food, charcoal, biochar, lapidary, globes, marbled paper, letter carving, gilded signs, teddy bears, puppets,
masks, kilts, clogs, buttons, natural dyes, felt, baskets, tipis, boat covers), trade and transport (meteorites,
bullion, tire recycling, a rock shop, a building reuse store, dune buggy tours, fine art shipping), professionals
(a legal nurse consultant, a rare book appraiser, a lobbyist, a set builder, a mastering studio, a ghostwriter, a book
indexer, petition gatherers, a stunt coordinator, animal actors), services and care (lead abatement, used oil, trauma
scene cleaning, stuttering, low vision, tattoo removal, a donor milk bank, poison control, a crisis line, a guide dog
school, paragliding and freediving schools, seed and toy libraries) and recreation and government (trivia, an
insectarium, a bird observatory, llama treks, a pheasant preserve, snowshoe, canyoneering and ice climbing guides, bow
rehair, typewriter and pen repair, a water master, a hospital district, crossing guards). Their US establishment
counts were not looked up. Of their 200 screens 145 are patterns and 55 are filled by 41 existing parts (the soundings
map for dredging, the canal map for the water master's ditches, the test pit grid for the fossil quarry, the tent panel
nesting for tipi covers, the site forecast for paragliding conditions, the tailor's measurements for kilts, the boot
tracings for clogs, the crate drawing for fine art, the training matrix for guide dogs' skills, and the like). Eleven
parts first matched were left out because each was written for something else (lead at a shooting range, pest bait
stations, a steel plate nest, a gem grading report, a pay fishing lake, a sheet metal flat pattern, an appraisal
sketch, an oilfield ticket, a lane safety briefing, a rental condition report and a fixture plan); those screens are
patterns. None needed a new part. The library holds 473 parts, the catalog 2,301 industry apps.

Asked for on 2026-12-16, a fifteenth time: "Do 100 more businesses we haven't checked". About 400 candidates were
checked against the catalog's ids and names, and those that a broader row already covers (party entertainers for
magicians, a dance studio for ballroom, a theater company for improv) were dropped. The fifteenth hundred: specialty
crops and stock (pistachio processing, an olive mill, cottonseed oil, flax, elderberries, aronia, lotus, taro, vanilla,
cacao, coffee, tea, indigo, silkworms, angora rabbits, reindeer, racing pigeons, medicinal leeches, black soldier
flies, abalone, sea urchins, geoducks, burls, cedar shakes, horse logging, sphagnum, turquoise), utilities and
builders (a microgrid, landfill gas, rainwater cisterns, house lifting, structural moving, water tower painting, a
steeplejack), makers (a fiber mill, wreaths, Windsor chairs, decoys, kimchi, miso, tempeh, toffee, baklava, mochi,
paletas), trade (a yacht broker, a fireworks display company, backline rental), professionals (a title abstractor, a
right-of-way agent, asset search, litigation support, trial graphics, immigration paperwork, water rights, carbon
offsets, wetland mitigation, ranch and patent brokers, sync licensing, royalty audits, seismic monitoring, avalanche
forecasting, a sommelier, film effects), services and schools (a passport expediter, falconry bird abatement, a
children's choir, a microschool, a forest preschool, outdoor education, a math circle, locksmith training, robotics,
debate, model UN and mock trial) and recreation (a drum corps, a barbershop chorus, square dancing, parkour, footgolf,
shuffleboard, bocce, croquet, go and word game clubs, mahjong, charitable gaming, raffles, off-track betting, tractor
pulls, henna, a muralist, a literary agent, a speaker bureau, a tour manager, a kava bar, a tea room, 4-H). Their US
establishment counts were not looked up. Of their 200 screens 150 are patterns and 50 are filled by 31 existing parts
(the document review for litigation support, the funds tracing for asset searches, the beam check for house lifting,
the scaffold elevation for the steeplejack, the hutch rows for angora rabbits, the bin levels for flax, the greenhouse
bays for vanilla, the stage plot for backline rental, the tournament bracket for robotics, debate, shuffleboard and
bocce, the billiard floor for mahjong tables, and the like). None needed a new part. The library holds 473 parts, the
catalog 2,401 industry apps.

Asked for on 2026-12-16, a sixteenth time: "Do 100 more businesses we haven't checked". About 360 candidates were
checked against the catalog's ids, backticked ones included, and its names, and those a broader row covers (a candy
kitchen for fudge and caramel corn, wildlife removal for snakes, a cidery for perry, a family entertainment center for
a VR arcade) were dropped. The sixteenth hundred: berries, dye and fiber crops (lingonberry, sea buckthorn, haskap,
breadfruit, water chestnut, dye plants, teasel, loofah), birds and stock (guinea fowl, peafowl, a donkey dairy,
alligators, smelt), mines (garnet, fee-dig opal, lithium brine), makers (wood pellets, hummus, mustard, sauerkraut,
noodles, stone flour, buckwheat, malt, a churro cart, bone broth, hide glue, down, sheepskin, incense, essential oils,
tinctures, dollhouses, skeleton articulation, rigging, propellers, honey packing), builders and recyclers (a smokestack
contractor, rammed earth, cylinder testing, solar panel, textile and carpet recycling), trade and transport (a geode
shop, a lumber broker, fertilizer and irrigation dealers, a cattle order buyer, a fuel tanker carrier, a chassis pool,
a container depot, a truck wash, water vending), rentals and professionals (watercraft and paddleboard rental, yacht
management, subrogation, fund administration, proxy solicitation, investor relations, bond counsel, a municipal
advisor, an energy broker, utility and freight bill audits, demand response, voter files, redistricting, donor prospect
research, planned giving, precision agriculture, a crop consultant, farm management, farm and horse appraisal, drainage
tile), farm and repair services (a wool classer, an equine dentist, a hoof trimmer, a bull stud, a show cattle fitter,
equine rehab, windshield repair, a wrap shop, marine instrument repair) and lessons and recreation (kiteboarding, hang
gliding, soaring, dragon boats, outrigger canoes, model rockets, birding, stargazing, food and brewery tours, ATV and
jeep tours, a via ferrata, a silhouette artist, a tintype studio). Their US establishment counts were not looked up.
Of their 200 screens 145 are patterns and 55 are filled by 20 existing parts (the site forecast for kiteboarding, hang
gliding and soaring, the rental fleet board and condition report for watercraft rental, the flight pens for guinea
fowl and peafowl, the scale ticket for flour, pellets, cattle, honey and recyclers, the batch record for small food and
herbal makers, the signature request for bond closings and gift agreements, the parcel map for farm appraisals, and
the like). None needed a new part. The library holds 473 parts, the catalog 2,501 industry apps.

Asked for on 2026-12-16, a seventeenth time: "Do 100 more businesses we haven't checked". About 400 candidates were
checked, and those a broader row covers were dropped (the guitar and instrument maker for banjos and mandolins, shoe and
leather repair for handbags and zippers, the party rental for pipe and drape, the medical spa for laser hair removal,
the congregation row for each faith's house of worship). The seventeenth hundred: orchard, field and greenhouse crops
(pomegranate, jujube, goji, currant, mulberry, horseradish, ginger, chile, sweet potato, artichoke, asparagus,
watercress, sprouts, edible flowers, peonies, tulip bulbs, orchids, succulents, aquatic plants), squab, tropical fish,
nightcrawlers, pine nuts, scallops and sapphires, makers (corsets, hosiery, pins and badges, rubber stamps, caskets,
enamel, harps, bagpipes, flutes, looms, bits and spurs, cupolas), builders (polished concrete, boat lifts, erosion
control, hydroseeding, trenchless sewer, flagpoles), shops (a mulch yard, pre-owned watches, sneakers, a mastectomy
boutique, a list broker), professionals and public bodies (a biorepository, SOC 2, privacy and coding audits, an
archives consultant, a land bank, a redevelopment agency, a law library, media transfer, a film lab, bleacher, fence and
mobile stage rental, retail and visual merchandising), care (locum tenens, au pairs, admissions consulting, braille,
audio description, a patient advocate, DNA testing, hippotherapy, art and drama therapy, therapy dogs, wilderness
therapy, scalp micropigmentation, electrolysis, pilgrimages, chaplaincy) and repair, shows and recreation (pinball,
jukebox, radio, slot machine, camera and mannequin repair, a senior move manager, theater rigging, laser, drone and
projection shows, ice, sand and chainsaw sculpture, pony rides, an infrared sauna, a hammam, a meditation center, a
monastery guesthouse, ski jumping, a velodrome). Their US establishment counts were not looked up. Of their 200 screens
153 are patterns and 47 are filled by 21 existing parts (the greenhouse range for orchids, succulents and edible
flowers, the tailor's measurements for the corset maker, the fence layout for temporary fence rental, the rental fleet
board for bleachers and mobile stages, the one-day booking grid for hippotherapy, the sauna and the hammam, rooms by
night for the meditation center and the monastery, the signed expert report for SOC 2, privacy and coding audits, the
training matrix for therapy dog teams, and the like). None needed a new part. The library holds 473 parts, the catalog
2,601 industry apps.

Asked for on 2026-12-18, an eighteenth time: "Do 100 more businesses we haven't checked". About 450 candidates were
checked, and those a broader row covers were dropped (the grain and oilseed farm for canola and sesame, the cut flower
farm for dahlias and proteas, the fiber farm for angora and cashmere goats, the physical therapy clinic for vestibular
and pelvic floor therapy, the instrument repair shop for brass and woodwinds, the generic museum row for car, rail and
aviation museums). The eighteenth hundred: tropical and specialty crops (quince, macadamia, lychee, dragon fruit,
passion fruit, carambola, mango, papaya, banana, kumquat, guava, yuzu, sugarcane, lentils, stevia, broomcorn), water
buffalo and sheep dairies, mules, geese, yaks, turtles and queen bees, makers (sundials, music boxes, carousel figures,
pewter, tinware, wheels, copper, ink, lampwork beads, hand-painted signs, wooden jigsaws, hammocks, custom cakes), shops
and suppliers (terrariums, antique maps, stationery, needlepoint, a pipe tobacconist, a dog bakery, restaurant
equipment, welding gas, sign supplies, ice machine leasing, office coffee), professionals and media (an autograph
authenticator, a commissioning agent, a crane inspector, school and youth sports photographers, livestreaming, a prop
house), care (anaplastology, ayurveda, a dry eye clinic, paramedical tattooing, search and rescue, wildlife
rehabilitation, a farm animal sanctuary, canine hydrotherapy), public bodies (a small business development center, a
building department, an urban forestry division, a historic preservation commission) and services, clubs and
recreation (fur storage, chandelier cleaning, headlight restoration, wetsuit repair, aircraft detailing, pinstriping,
bouquet preservation, face painting, a Santa performer, caricatures, reenactors, a powwow, highland games, a ninja gym,
a makerspace, gold panning, a sledding hill, a slot car raceway, fire lookout rentals, pedal pub and ghost walk tours,
a vintage wedding car hire, swim, yacht, flying, astronomy, amateur radio, model aviation, garden and quilt clubs, a
watershed council, and dock diving, agility and sheepdog trials). Their US establishment counts were not looked up. Of
their 200 screens 135 are patterns and 65 are filled by 38 existing parts (the orchard rows and block map for the
groves, the scale ticket for sugarcane loads, the grain settlement for lentils, the health certificate for mules and
turtles, the flat pattern for the tinsmith and coppersmith, the faceted search for the map dealer and the prop house,
the proof selection for both photographers, the training matrix for search and rescue and the makerspace's tool
clearances, the cold room temperatures for the fur vault, the treatment sheet for wildlife patients, the façade survey
for the preservation commission, and the like). None needed a new part. The library holds 473 parts, the catalog
2,701 industry apps.

Asked for on 2026-12-18, a nineteenth time: "Do 100 more businesses we haven't checked". About 420 candidates were
checked, and those a broader row covers were dropped (the summer camp for camp kinds, the dance studio for dance
styles, the doctor's office for specialist practices, the imaging center for bone density scans, the event planner for
event kinds, the concrete cutting row for core drilling, the courier for last-mile and white-glove delivery, the
electronics recycler for e-waste, the recording and mastering studios for mixing). The nineteenth hundred: makers (wind
chimes, birdhouses, challenge coins, short-run books), trade and civil contractors (joint sealant, dock equipment,
overhead cranes, millwrights, post-tensioning, green roofs, spray fireproofing, gym floors, pallet racking, cooling
towers, rope access, parking garage restoration, line clearance, guardrail, traffic control, roadside mowing, farm
terraces, manure application, prescribed burns), job shops (anodizing, galvanizing, stamping, waterjet, gaskets, tool
and die, 3D printing, sandblasting), rebuilders and repairers (starters and alternators, radiators, driveshafts,
transmissions, diesel injectors, motor rewinds, compressors, valves, gearboxes, drones), traders and freight (shed
antlers, raw fur, returns pallets, a bin store, a metaphysical shop, rail transloading, a foreign trade zone, ship line
handlers), professionals (3D scanning, nondestructive testing, coating and façade inspection, sales tax, R&D credit,
telecom and lease audits, chargebacks, parenting coordination, outplacement, retirement plan administration, a public
entity risk pool, a community loan fund, banner towing, promotional products, brand ambassadors), schools and classes
(insurance pre-licensing, nursing assistants, gunsmithing, farriery, glass fusing, paint and sip, weaving, a community
print studio), care (surrogacy, harm reduction, a free clinic, an end-of-life doula), route services (catch basins,
industrial water treatment), food and fun (cotton candy, an espresso cart, a pig roast, a puppet theater,
spearfishing, balloon decor, race timing, a psychic, a flyball club, a carillon guild) and public bodies (municipal
and treatment courts, a county treasurer, a civil service commission, a fleet department, child support enforcement, a
stadium authority, a toll bridge, a canal authority). Their US establishment counts were not looked up. Of their 200
screens 154 are patterns and 46 are filled by 32 existing parts (the inspection report for NDT, coating, motor, valve
and gearbox reports, the maintenance calendar for docks, cranes, compressors and the city fleet, the training matrix
for rope access certifications and the nursing assistant and farrier skills, the reconciliation matcher for telecom
and lease audits and the treasurer's bank, the nest for waterjet and gasket parts, the site forecast for burn units
and banner flights, the plating line for the anodize tanks, the court layout for gym floor lines, the testing room
seat map for civil service exams, and the like). None needed a new part. The library holds 473 parts, the catalog
2,801 industry apps.

Asked for on 2026-12-18, a twentieth time: "Do 100 more businesses we haven't checked". About 700 candidates were
checked against every business name in the catalog, and those a broader row covers were dropped (the candy kitchen for
fudge, the butcher and meat processor for sausage, the sports club for wrestling and lacrosse, the instrument repair
shop for accordions and luthiers, the machine shop for screw machines and grinding, the plastics molder for injection
and blow molding, the party entertainer for magicians and clowns, the staffing agency for medical staffing, the
English school for citizenship classes). The twentieth hundred: job shops (open-die forging, die casting, metal
spinning, roll forming, tube bending, laser cutting and engraving, coil winding, rotational molding, thermoforming,
foam, rubber and composites, container conversions, theatrical scenery, church furniture, mascot costumes), trades and
civil (greenhouses, dewatering, bollards and site furnishings, safe rooms, bullet-resistant glazing, store fixtures,
railroad track), farm services (pond management, forestry mulching, a bull test station, a rodeo stock contractor, a
livestock nutritionist, dairy herd testing), freight and vehicles (construction water trucks, safe movers, truck
dispatch, mortuary transport, a work boot truck, truck accessories, window tint, hitches, a mobile RV technician),
pharmacies (nuclear, long-term care, specialty), professionals (elevator, dimensional and stack testing, building
envelope and roof consultants, appraisal management, property preservation, eviction filing, permit expediting, DOT
compliance, software testing, digital signage, industrial bolting, scale service, a bearing distributor), finance
(merchant cash advances, structured settlement purchases, litigation funding, a private vault), care and schools
(utilization review, geriatric care management, medical tourism, ketamine and neurofeedback clinics, a willed body
program, private autopsies, batterer intervention, heavy equipment and commercial diving schools, a weekend religious
school, executive protection), clubs and events (kennel, retriever, poultry and cat fanciers' clubs, barrel racing, a
junior livestock sale, a fan convention, parasailing, burial at sea, vintage audio restoration, a tenant union) and
public bodies (a district attorney, a parole board, alcohol control and racing boards, a state lottery, an economic
development corporation, a visitors bureau, levee and port districts, an area agency on aging, a long-term care
ombudsman, brand inspection, a rent board, a public administrator). Their US establishment counts were not looked up.
Of their 200 screens 178 are patterns and 22 are filled by 20 existing parts (the stop route map for the boot truck
and the RV technician, the site forecast for parasail flights and burials at sea, the water test for pond treatments,
the water readings chart for dewatering drawdown, the façade survey for envelope findings, the roof plan for the roof
consultant, the drug review for the long-term care pharmacy, the parcel map for economic development sites, the nest
for laser cutting, and the like). None needed a new part. The library holds 473 parts, the catalog 2,901 industry
apps.

Asked for on 2026-12-18, a twenty-first time: "Do 100 more businesses we haven't checked". About 900 candidates were
checked against every business name in the catalog, and those a broader row covers were dropped (the quick-service
restaurant for food styles, the party and bounce house rentals for event attractions, the auto repair shop for oil
changes, brakes and mufflers, the trenchless sewer contractor for pipe lining, the electronics recycler for IT asset
disposal, the membership association for service clubs and fraternities, the triathlon organizer for road races, the
linen supply for hospital laundry). The twenty-first hundred: utility contractors (meters, pole inspection, utility
locating, cathodic protection, leak detection, hydrants, sewer video), waste and recycling (contract wastewater
operation, biosolids, a transfer station, a materials recovery facility, glass, battery and solvent recyclers, toner
remanufacturing), trades (cabinet refacing, concrete lifting, crawl spaces, septic design, sunrooms, commercial and
ammonia refrigeration, trail building, stone restoration, kitchen equipment repair, a drapery workroom), makers (a
custom crush winery, a garment dye house, a knitting mill, pet accessories, bird seed, vestments, marine canvas),
dealers (copiers, two-way radios, phone systems, laundry equipment, point of sale, used aircraft parts, wild bird
supplies), farm services (lime spreading, a packinghouse, targeted grazing, a mobile slaughter unit, a deer processor,
grain inspection, commodity marketing, an H-2A agent), aviation and marine (aircraft paint and interiors, an aircraft
broker, a jet charter broker, aerial photography, commercial diving, hull cleaning, marine electronics, winterizing,
moorings, yacht crew and provisioning), professionals (a registered agent, a fractional CFO, turnaround, receivers,
bankruptcy trustees, judgment recovery, lien notices, private estate management), justice and care (lawyer referral,
community mediation, restorative justice, victim services, pretrial services, electronic monitoring, ignition
interlocks, a peer recovery center, a mobile crisis team, a children's grief center), vehicles (emissions testing,
diesel, EV and classic car shops, an autocross club, a track day organizer) and community (rafting, a bike park,
booster clubs, a parent teacher organization, school and community foundations, a checkoff board, a cultural center,
cohousing, a retreat center, a mission agency, a classical ensemble, a film festival, a gem and mineral club). Their
US establishment counts were not looked up. Of their 200 screens 181 are patterns and 19 are filled by 14 existing parts
(the stop route map for meter routes, plantscaping and beer line cleaning, the water readings chart for cathodic
protection potentials and wastewater effluent, the waste manifest for battery and solvent shipments, the scale ticket
for the transfer station and the recovery facility, the lot trace for aircraft parts, the batch record for dye lots,
the feed mix for bird seed blends, the moisture map for crawl spaces, the boatyard map for winterizing, and the like).
None needed a new part. The library holds 473 parts, the catalog 3,001 industry apps. An app code is letters only:
`bin/catalog.mjs` drops one with a digit.

Asked for on 2026-12-18, a twenty-second time: "Do 100 more businesses we haven't checked". About 700 candidates were
checked, and those a broader row covers were dropped (the concrete contractor for stamped concrete, the party rental
for linens and chairs, the party entertainer for magicians and clowns, the event planner for quinceañeras, the
coaching practice for health and career coaches, the tackle shop for bait, the boat charter for fishing charters, the
scanning bureau for microfilm, the sports club and youth league for soccer clubs). The twenty-second hundred: home
trades (indoor air testing, weatherization, historic windows, decorative painting, central vacuums, garage floor
coatings, attic cleanup, finish carpentry, outdoor kitchens), food makers (yogurt, crackers, salad dressing,
freeze-dried foods, protein bars, granola, roasted nuts, a rice mill), job shops (blow molding, Swiss screw machining,
wire forming, injection molds, urethane casting, kiosks, gazebos, bedding, treestands, game calls, trail cameras,
livestock chutes), farm work (plant breeding, an herb farm, seed certification), freight and aviation (an ocean freight
consolidator, a ground handler, aircraft deicing, a ship repair yard, office relocation, returns processing, an
inventory liquidator, used cooking oil collection), professionals (regulatory affairs, medical, technical, proposal
and resume writing, CRM, data, AI and cloud consultancies, managed backup, a payment card security assessor), money
(payday lending, money transfer, debt settlement, a pharmacy benefit manager), care (a food testing lab, remote patient
monitoring, medical interpreters, an egg donor agency, a mail order pharmacy, an AED program, a dyslexia center),
conservators (paper, textile, fine art, furniture), beauty (spray tans, permanent makeup, hair braiding, energy
healing, image consultants, personal shoppers, an etiquette school), government (a county auditor, a county jail) and
community (a handbell choir, a science center, band instrument rental, a writers conference, a book festival, a
business improvement district, a Main Street program, an event decorator, a gown rental, furniture rental, art
installers, a church supply store, a community media center, a music arranger, a drone racing league, a beekeepers
association, community sailing, a ski racing club, a ski patrol, an alumni association, a scout troop, a rescue
squad). Their US establishment counts were not looked up. Of their 200 screens 178 are patterns and 22 are filled by
18 existing parts (the insulation certificate for weatherization and attic jobs, the Gantt chart for mold builds,
ship repairs and regulatory submissions, the floor plan for office furniture and office moves, the color match for
decorative finishes, the brow map for permanent makeup, the ski hill incident report for the ski patrol, the unit
status map for the rescue squad, the asset checkout for band instruments, the cargo pallet plan for the ground
handler, the receiving check for returns, and the like). None needed a new part. The library holds 473 parts, the
catalog 3,101 industry apps.

Asked for on 2026-12-18, a twenty-third time: "Do 100 more businesses we haven't checked and let's see if we are
reducing the number of screens, components, models, etc.?" About 600 candidates were checked, and those a broader row
covers were dropped (the retail shop for toy, gift and variety stores, the craft store for scrapbooking and stamps,
the wildlife removal company for moles and raccoons, the specialty vehicle builder for police and ambulance upfits,
the cosmetics maker for shaving and beard care, the marketing agency for social media and email). The twenty-third
hundred: technical services (cleanroom and lab equipment certification, geophysical survey, vibration and air
monitoring, leak detection and repair, thermography, confined space rescue, BIM coordination), energy (battery
storage, solar O&M, wind turbine and blade service, building automation, submetering, load bank testing, substation
and power line contractors), farm (an ag retailer, land leveling, a stocker backgrounder, a wool pool, lawn
treatment, lab animals), makers (dry ice, acrylic fabrication, reclaimed lumber, woodenware, camper vans, tire
retreading, seafood processing, an industrial gas distributor), vehicles (off-road, truck springs, oversize permits,
fuel cards, telematics), business services (lead generation, appointment setting, sales training, interim
executives, an angel network, an accelerator, an incubator, grants management, election equipment, ballot printing,
data brokers, data labeling, content moderation, fact-checking, corporate travel, an employer of record, unclaimed
property, storage auctions, home inventories), film (a film commission, VFX, motion capture, background casting,
craft services, production trailers, picture cars, costume design, makeup, intimacy coordination, a modeling agency),
care (a biobank, a marrow registry, substitute teachers, a caregiver registry, house sitting, household staffing,
personal training, concierge medicine, newborn care, babyproofing, infant sleep, childbirth classes, deaf services,
service dogs, orientation and mobility, assistive technology, contract athletic trainers) and community (a homeless
day center, a tiny home village, safe parking, street outreach, a denominational office, campus and prison
ministries, a wrestling club, an all-star cheer gym, a winter guard, a pipe band, folk dance and bluegrass societies,
a Halloween store, a rural general store). Their US establishment counts were not looked up. Of their 200 screens 183
are patterns and 17 are filled by 14 existing parts (the inspection report for lab cabinets, thermography and load
bank tests, the turbine layout for wind service and blade repair, the panel array for solar O&M, the noise contours
for vibration monitoring, the training matrix for confined space rescuers, the availability grid for the caregiver
registry, the body chart for athletic trainers, the bracket for wrestling, the case map for street outreach, the
fleet board for production trailers, the load diagram for oversize permits, and the like). None needed a new part.
The library holds 473 parts, the catalog 3,201 industry apps.

What each hundred adds, from the catalog at each round's commit: new parts fell from 120 to 200 a hundred (the third
through tenth hundreds) to 2 in the twelfth and none since the thirteenth. New model names fell from 78 (the twelfth)
to between 21 and 35 (the eighteenth through twenty-third); each business still names a record or two of its own.
New screens do not fall: every business brings two, and since the twentieth hundred only about 20 of each 200 land on
a library part, against 40 to 65 in the thirteenth through nineteenth, so 178 to 183 a hundred are new pattern screens.
The businesses left are narrower, and fewer of their screens fit a part already built.

Asked for on 2026-12-18, a twenty-fourth time: "Do 100 more businesses we haven't checked". About 500 candidates were
checked, and those a broader row covers were dropped (the grocery store for ethnic markets and delis, the party
entertainer for magic acts, the fossil quarry for dinosaur digs, the cybersecurity firm for penetration tests and
incident response, the restaurant equipment dealer for restaurant supply). The twenty-fourth hundred: plant service
(chillers, refrigerant reclaim, steam trap surveys, pump and conveyor belt repair, lubrication routes, oil analysis,
boiler and pressure vessel inspection, controls integration, arc flash studies), land and water (a mutual ditch
company, a grazing association, a consulting forester, a log scaling bureau, a landman, telecom site acquisition,
royalty buying, property condition and zoning reports), environment and disaster (stormwater inspection, green
infrastructure, ecological restoration, invasive species, wildfire mitigation, flood barriers, debris monitoring,
recovery grants), certification (kosher, halal, organic, ISO, social audits, pre-shipment inspection, a sourcing
agent), IT (offshore development, digital forensics, software license advisory, cloud cost, remote DBAs, ERP,
mainframes, IT staffing), trade (cutting tools, containers, dental supply, diamonds, sneaker resale, trade finance),
mobility (airport parking, employee shuttles, a vanpool, car sharing, motorcycle and exotic car rental, designated
drivers), mobile and family services (grooming, showers, a clinic, a teen court, kinship care, family preservation,
nurse home visits, early intervention, a fatherhood program, a youth center, apprenticeships, supported employment),
schooling (online proctoring, scholarships, student loans, study abroad, exchange students, a military academy, a
sports academy, bike fitting), makers (a silversmith, a custom shirtmaker, a bespoke shoemaker) and shows and clubs
(a dinosaur park, a mine tour, a ghost town, murder mystery dinners, a magic theater, a stage hypnotist, gun, card,
home and boat shows, a state fair, monster trucks, a mud bog, an air show, a balloon festival, cycling, running,
water polo and paddling clubs, an aquatic center). Their US establishment counts were not looked up. Of their 200
screens 173 are patterns and 27 are filled by 20 existing parts (the inspection report for vessels, pre-shipment
inspections and property condition, the fleet board for car sharing and motorcycle and exotic car rental, the route
map for mobile grooming and showers, the scale ticket for log scaling and debris loads, the Gantt chart for controls
and ERP projects, the canal map for the ditch company, the parcel map for the landman, the midway map for the state
fair, and the like). None needed a new part. The library holds 473 parts, the catalog 3,301 industry apps.

Asked for on 2026-12-18, a twenty-fifth time: "Do 100 more businesses we haven't checked". It is the first hundred
filled after the general screens (`docs/design/general-screens.md`). About 840 candidates were checked by name and
key words against the 2,618 businesses already in the catalog; most were there under another name (the hop farm, the
sleep center, the hot shot carrier, the county detention center, the private K-12 school). The twenty-fifth hundred:
growers and plants (seed potatoes, forest seedlings, tropical fish and reptile breeders, dairy herd testing, biodiesel
and ethanol, kiln drying, railroad ties, a heat treater, a cleanroom garment processor, catalytic converter
recycling), builders and installers (silos, retaining walls, a modular set crew, grouting, caissons, soft-story
retrofits, aging-in-place remodels, fiber splicing, in-building wireless, access control, nurse call, snowmaking, ice
roads, themed environments), makers (geodesic dome kits, harpsichords, hand-made paper, point-of-purchase displays,
animatronics), labs and health (a veterinary reference lab, a vivarium, biosafety cabinet certification, dosimetry
badges, pharmacovigilance, a GMP auditor, perfusion, a travel vaccine clinic, palliative care, medical alert
monitoring, medication packaging and veterinary pharmacies, canine rehabilitation, equine massage), death care
(funeral removals, ash scattering, cryonics), services (nuisance wildlife control, right-of-way spraying, meth lab
cleanup, UV disinfection, document drying, a tower clock restorer, a crane game route, a claims administrator, a
foreclosure trustee, a credit union service company, a text message gateway, a consulting meteorologist, cloud
seeding), trade (produce brokerage, abrasives, a battery store, a wheelchair van dealer, a religious bookstore, a car
carrier, a hydrogen station), public bodies (a rural water district, a state wildlife agency, a lock and dam) and
pastimes (a lighthouse society, an arboretum, a herbarium, a wax museum, a traveling carnival, an aerial tramway,
canal boats, snowcat skiing, glacier, snorkel and storm chasing tours, sim racing, a jai alai fronton, a sportsbook,
fantasy, ultimate and service clubs, a pageant, a spelling bee, a regatta, a cook-off circuit, a lantern festival, a
gleaning network, a timebank, a gifted program, a mounted hunt, a fossil preparator and a seminary). Their US
establishment counts were not looked up. Of their 200 screens 113 are general screens over a library model (53
tables, 30 calendars, 20 boards, 6 card grids, 2 charts, a detail and a totals), 51 are filled by 27 existing drawn
parts (the site marks for traps, tree accessions, snowmaking guns, carnival lots and launch fields, the floor plan for
in-building wireless, access control and nurse call, the fill levels for ethanol and hydrogen tanks, and the like)
and 36 need a pattern over a model the library lacks. None needed a new part. The 113 general screens add 55 entries
to the catalog, since 58 name a part and model it already had, and the 51 drawn screens add none: 100 businesses add
91 screens, where the twenty-fourth added 173. The catalog holds 3,401 industry apps.

The catalog's screen types (`TYPE_COMPONENTS` in `bin/catalog.mjs`) now name these parts instead of planned
components, so its diagram shows them as composed.

### The parts for single businesses
The liquor store's 23 missing screens, and those of the four businesses after it, came to 50 more parts, the dental office's nine to 9 more, the veterinary clinic's to 6 more, and the farms', vending operator's and uniform service's to 11 more, the plumber's and daycare's to 2 more, the auto repair shop's, bakery's and accountant's to 12 more, the dry cleaner's to 4 more, the machine shop's, airport desk's, home health's, mine's and courier's to 12 more, the hundred businesses' to 64 more, the second hundred's to 161 more, the hundred new businesses' to 118 more, the third hundred's to 140 more, the fourth hundred's to 126 more, the fifth hundred's to 141 more, the sixth hundred's to 150 more, the seventh hundred's to 134 more, the eighth hundred's to 129 more, the ninth hundred's to 185 more, the tenth hundred's to 197 more, and the eleventh hundred's, reusing 77 parts, to 16 more; the consolidation then moved 1,148 to patterns and merged 64 into others, leaving 471; the twelfth hundred's, reusing 38 parts, came to 2 more; the thirteenth hundred's, reusing 32, to none; the fourteenth hundred's, reusing 41, to none; the fifteenth hundred's, reusing 31, to none; the sixteenth hundred's, reusing 20, to none; the seventeenth hundred's, reusing 21, to none; the eighteenth hundred's, reusing 38, to none; the nineteenth hundred's, reusing 32, to none; the twentieth hundred's, reusing 20, to none; the twenty-first hundred's, reusing 14, to none; the twenty-second hundred's, reusing 18, to none; the twenty-third hundred's, reusing 14, to none; the twenty-fourth hundred's, reusing 20, to none; the twenty-fifth hundred's, reusing 27, to none. Most also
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
| `agreementDocument` | compensation disclosure, disbursement authorization | parties, text, amounts and signature lines on a page |
| `commissionSplits` | commission by closing | the closings' splits, and an agent's progress to their cap |
| `drugReview` | pharmacy drug utilization review | the flagged prescriptions beside the alert, outcome and note |
| `restrictedSaleLog` | pseudoephedrine logbook | the buyer and ID, the grams against the daily and 30-day limits, the log |
| `batchRecord` | compounding batch record | the formula, ingredients by lot and weight, steps, sign-off |
| `roomGrid` | hotel room grid, campground site grid | a timeline calendar by day with a row per room, and stays with no room |
| `guestItinerary` | spa day, a resort guest's stay | the day's bookings in a timeline |
| `spotMap` | cabanas and beach chairs | a drawing of numbered spots coloured free or taken, and the spot chosen |
| `dealWorksheet` | vehicle deal desk | the unit, price, trade, fees and tax, the financing and the payment |
| `toothChart` | tooth chart | a drawing of the 32 teeth with five surfaces each, coloured by existing, planned and done work, and the findings |
| `clinicalImages` | X-rays and intraoral photos | a record grid of images by kind and visit, opened in a lightbox |
| `controlledSigning` | sign an EPCS prescription | a stepper, the controlled prescriptions, the PDMP check, a PIN and a token code |
| `noteSigning` | sign a note, and addenda | the note, the attestation and signature, the addenda and a new one with its reason |
| `accessAudit` | chart access audit | filters, counts and the access log with a flag per entry |
| `vaccineCertificate` | rabies certificate | a paper page: the owner, the animal, the vaccine with its lot, tag and due date, the vet's signature |
| `healthCertificate` | travel health certificate | a paper page: the movement, the animals, their vaccines and tests, the statement and two signatures |
| `treatmentSheet` | inpatient treatment sheet | the patient's flags, each order by hour marked given, due or skipped, and a treatment to record |
| `taskTimer` | timer (WORK) | the project and task, the running time, billable, stop and save, and today's entries |
| `binCards` | grain bins | the totals, and a card per bin with its crop, fill against capacity, moisture, temperature and fans |
| `scaleTicket` | scale ticket | a paper page: the load, the weights with their times, the grade and two signature lines |
| `floorPlan` | market layout with fixtures | a drawing of the room with fixtures coloured by kind, and the fixture list |
| `visitProof` | photos and signature at the visit (FIELD) | before and after photos, what was done, notes, the customer's name and signature |
| `planTakeoff` | takeoff on a plan | a plan drawing with runs measured, fixtures counted and an area traced, and the quantities by cost code |
| `partsCatalog` | parts catalog by vehicle | categories in a tree and the parts that fit, with brand, number, price and stock |
| `estimateSend` | send the inspection and estimate | the findings by urgency, the work priced, and the text or email with the approval link |
| `repairAuthorizations` | repair act record | each repair order's written estimate, authorisations with time and method, and old parts |
| `helpCenter` | knowledge base home (DESK) | a search, topic cards with article counts, and the most read articles |
| `accountMapping` | import and map a client trial balance | the file checked in balance, each client account mapped to the firm's grouping |
| `driverRoute` | driver's route with bag scans | the stop now with its instructions, bags scanned at pickup and drop-off, the stops left |
| `conformanceCertificate` | certificate of conformance | the order, part, lot, material and process certs, the statement and the signature |
| `trainingMatrix` | training matrix | each person against each skill: trained, in training, expired or not trained |
| `fuelOrders` | fuel orders | a board from requested to done, each order with tail, fuel, gallons and truck |
| `oasisAssessment` | OASIS assessment | the steps of a start of care assessment, the functional items scored |
| `gradeControl` | grade control blocks on the pit plan | a bench plan with blocks coloured by destination and labelled with grade, and tonnes by destination |
| `custodyScan` | custody scan at each hand-off | the item and seal scanned, temperature against range, the receiver, and earlier hand-offs |
| `leakSurvey` | walk a leak survey with detector readings | the route section, detector readings at each point, and leaks graded as found |
| `passScan` | gate and lift scans | the pass holder's photo and pass, valid or refused and why, and the scans today |
| `notaryJournal` | journal entry for a notarial act at the signing table | the act, document, signer and ID, the fee, thumbprint and signature |
| `conditionReport` | condition report with photos | each item's condition with photos, meter and fuel, and the signature |
| `incidentLocation` | accident report with location | the injured guest, where it happened on the trail map, the injury, care and transport |
| `colorMatch` | color match and formula | the sample read, the closest colors, and the formula by colorant for the can size and base |
| `metroExport` | Metro 2 file | the period, accounts checked for errors, then the file to send |
| `videoVisit` | video visit | the patient on video with the clinician's own view, the visit's chart beside it, and controls |
| `proofPins` | comments pinned on artwork | the proof with numbered pins, each pin's comment thread, and approve or ask for changes |
| `flatplan` | issue plan (flatplan) | the issue's pages as spreads, each page's story or ad, and how far each has got |
| `shelterBeds` | bed board (shelter) | beds by room as cards, who is in each, who is expected, and beds held or free tonight |
| `seatPicker` | seat map selection | the rows facing the stage with seats open, sold or chosen, the price and the order |
| `roastCurve` | roast curve against its profile | bean temperature over time, dry end and first crack, and the rate of rise |
| `selections` | specifications and selections | each item by room with maker, finish, price and who approved it |
| `sensitiveSites` | sensitive sites near a job (hives, organic fields, schools) | hives, organic fields, schools and water, with buffers and who to notify |
| `gearMap` | gear in the water by location | each string of traps or nets with where it was set, its soak time and haul status |
| `noGoZones` | area map with no-go zones | where they may go, the no-go and no-wake zones, fuel and return, and today's limits |
| `walkTrack` | walk tracked on a map | the route's points, distance and time, potty breaks and a photo note |
| `turfMap` | turf map | the doors in the turf, who is assigned, doors knocked and the results so far |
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
| `airspaceCheck` | airspace over a job site with TFRs and NOTAMs | controlled airspace, TFRs and NOTAMs that apply, and whether it may fly |
| `deviceMap` | device map by site | the building with each bait station, trap and light numbered, colored by its last check |
| `droneMission` | mission plan over the area with altitude and overlap | the boundary, flight lines, altitude, overlap, ground resolution and flight time |
| `fireInspectionReport` | inspection report | each device tested and its result, the deficiencies, and the inspector's signature |
| `injurySettlement` | settlement statement (fee, costs, liens, net to client) | the gross, the attorney's fee, costs and liens, and the net to the client |
| `nestParts` | nest parts on plate | each part placed on the plate, the remnant, and the yield of the nest |
| `propertyMeasure` | measure a property on a map | the areas traced for turf, beds and hard surfaces, with their sizes for a landscape quote |
| `removalPlan` | job plan with rigging and drop zone | the tree and targets drawn, the drop zone and rigging point, crew roles and hazards |
| `riderSignature` | rider signatures | the trip, the time and place, who signed and the signature |
| `soapBodyNote` | SOAP note with a body diagram | the areas of pain marked on the figure, then subjective, objective, assessment and plan |
| `sprinklerLayout` | sprinkler layout on the building plan | the heads at their spacing, branch lines, the cross main and coverage per head |
| `termiteGraph` | termite inspection with a graph | the structure drawn with termite activity, damage and conducive conditions marked |
| `trussLayout` | truss design and layout | each truss at its spacing, the girders, and the truss schedule with spans and counts |
| `proofSelection` | proof selection | the proofs as cards, the selection against the package limit, and submit |
| `childSignOut` | sign in and out | the adult checked against the pickup list, and a signature |
| `reportCard` | a pet's report card | a photo, meals, potty breaks, play and naps, and the staff's note to send to the owner |
| `blockMap` | blocks by planting year and variety | each block with its planting year, variety, trees and the year it is ready |
| `growRoomClimate` | grow room climate over the day | temperature, humidity and CO2 against the stage targets, with alarms |
| `hivePlacements` | hive placements on growers' fields | drops on a map with hive counts, the crop and dates |
| `fieldTicket` | field ticket signed at the well | the job, rig and crew hours, items used, and the company man's signature |
| `stripingLayout` | striping layout | stalls, accessible spaces with their aisles, arrows and the paint they take |
| `cylinderBreaks` | cylinder breaks against spec | each set at 7 and 28 days, with low breaks flagged |
| `fenceLayout` | fence layout on the lot | runs with their lengths, gates, corner and line posts, and the materials it takes |
| `cutSheet` | cut sheet | steaks and thickness, roasts, ground, and how it is wrapped |
| `signElevation` | sign on the building elevation | sign size and height, the frontage, and allowed area |
| `originLabel` | origin and catch method labels | species, wild or farmed, catch area and lot |
| `rvWalkthrough` | delivery walk-through | systems shown to the buyer one by one, items found, and signatures |
| `seaTrial` | sea trial | the boat, conditions, the checks run on the water, readings and the buyer's sign-off |
| `scaleLabel` | scale labels | product, weight, price per pound, total, pack and sell-by dates, and a bar code |
| `feedMix` | custom feed mix | ingredients by weight for a batch, the nutrient analysis against the target and the price |
| `consolidationPlan` | consolidation into a container | the shippers' cargo laid out in the box, volume and weight used |
| `roomTemps` | room temperatures and alarms | each room's temperature against its set point, alarms and the last check |
| `weightBalance` | weight and balance by seat | each seat's passenger weight, fuel and the centre of gravity against limits |
| `fleetMap` | fleet on the map | where each vehicle is, low batteries, the zones, and counts by state |
| `haulerLoad` | load plan on the trailer | each vehicle's deck position with its drop-off, the drop order and the weight |
| `financeAgreement` | finance agreement | policies financed, down payment, amount financed, the payment schedule |
| `billboardMap` | faces on the map | each face by size and direction, what is posted and until when, and the faces open to sell |
| `surveyPlat` | survey plat | the lot with each line's bearing and distance, the corner monuments found or set, and the area |
| `docReview` | document review coding | the batch on one side, the document and its coding fields on the other |
| `wasteManifest` | manifests to the treatment plant | the generator, hauler and receiving facility, the waste and quantity, and each party's signature |
| `inspectionReport` | chimney inspection report | the level of inspection, each part's condition with camera notes, and the repairs advised |
| `footExam` | foot exam on a diagram | monofilament sites on both soles marked felt or not, with pulses, skin and the risk category |
| `leadExposure` | lead exposure monitoring | air samples by area against limits, staff blood lead over time and actions due |
| `iceResurfacingLog` | resurfacing and ice depth log | each cut with the driver, water used and ice depth at set points, from the rink drawing |
| `foodInspection` | food establishment inspection | violations by code with points, the score, and corrections on site |
| `inspectionChecklist` | daily airfield inspection | runways, lights, signs, wildlife and FOD, with discrepancies found |
| `tournamentBracket` | tournament bracket | teams by round, scores, winners moving on, and the final |
| `bodyMeasurements` | measurements | chest, waist, seat, sleeve, inseam and more, with fit preferences and notes |
| `printTemplate` | print template | a 2×6 strip of photo frames, the event text and colours, printed two to a sheet |
| `orchardRows` | rows by variety and rootstock | each row by variety and rootstock, the trees in it and the year it was planted |
| `seamPlan` | seam plan and waste | the drops off a 12 ft roll, where the seam falls, and the waste |
| `insulationCertificate` | insulation certificate | material, R-value, installed and settled depth, bags and coverage |
| `pickPlan` | crane picks by piece and weight | the crane, its radius rings and each steel piece with its weight against the chart capacity |
| `deckFraming` | framing plan | ledger, joists at 16 in on centre, the beam, posts and footings, with sizes |
| `batchTicket` | batch ticket | the load, the mix, yards, batched weights against target, water added on site and signatures |
| `vinCertLabel` | certification label | maker, date, weight ratings by axle, tires and inflation, and the VIN |
| `binLevels` | bins by grade | grain bins drawn side by side with their fill level, grain and grade, bushels against capacity and room left |
| `grainSettlement` | settlements | loads sold on a contract, dry bushels, price, discounts, checkoff and the net paid |
| `rollOffs` | roll-offs at accounts | what each holds, how full, and the next swap |
| `cartLoad` | cart loads | the cart drawn by shelf with what each holds, units against the order, and the tag |
| `pipelinePatrols` | segments and patrols | when each was last patrolled, what was found, and patrols due |
| `yachtCheckout` | check-out walkthrough | the boat's gear and systems checked, damage noted, fuel, and sign-off |
| `panelLayout` | panel layout | each instrument drawn in place with its size, and the parts list |
| `stallMap` | stalls by day | who rents each stall, stalls open and unpaid, with the day's takings |
| `rollGang` | jobs ganged on a roll | each job placed on the media, the cut line, linear feet and waste |
| `skinTestGrid` | skin test grid | each site with its allergen and wheal size, positives marked, and the result |
| `rackMap` | racks by boat size | each slot with its boat, empty slots and boats out on the water |
| `roadCondition` | road condition by segment | each segment's rating on the map and in a list, the surface and the next work |
| `udiLabel` | UDI label | the GTIN, lot and expiry in text and as a barcode |
| `lawTag` | law tag | the contents by percent, the registry number, the maker and the date made |
| `irrigationZones` | zones with heads and run times | heads in each zone, the type, flow and how long each runs |
| `capacityPlate` | capacity plate | persons, the weight of persons, motor and gear, and the most horsepower |
| `tapLines` | taps by mainline | tubing mainlines running down to the sugarhouse, the taps on each and their vacuum |
| `awningMeasure` | awning measurements | width across the opening, the projection out from the wall, the drop and the valance |
| `tileLayout` | tile layout | tiles in their pattern with the cut pieces marked, and tile counted with waste |
| `compartmentLoad` | compartment loading | the product and gallons in each, the gross weight and a check against mixing |
| `loadDiagram` | load diagram | the machine on the deck, its size and the axle group weights against the permit |
| `towMakeup` | tow make-up | each barge's number and cargo, loads and empties, and the tons in the tow |
| `rampMap` | aircraft on the ramp | the aircraft on each, its type, fuel orders and departures |
| `yardRows` | vehicles by row | each vehicle's spot, year and body, and which have parts on hold or are crushed next |
| `familyTree` | family tree | A three-generation family tree drawn as linked boxes with names and dates, and the sources found for each person |
| `sampleChain` | chain of custody | each sample with matrix, time and analyses, and every hand-off signed |
| `affidavitOfService` | affidavit of service | what was served, on whom, when, where and how, a description, and the signature |
| `sharpsPickups` | containers by pickup | containers by size and kind, weights, the total and the clinic's signature |
| `custodyForm` | custody and control form | specimen ID, employer, reason, collection checks, seals and signatures |
| `clockHours` | clock hours by area | A cosmetology student's clock hours by area against what the licence needs, with the total and a bar chart |
| `feedingLog` | feeding log | feeds and wet diapers by day, and a weighted feed showing milk taken |
| `parcelMap` | parcel map | lots drawn with parcel numbers and acres along the road, and the values of each |
| `propertyInventory` | property inventory | each item, where it is held, and the witnessed release |
| `safetyBriefing` | safety briefing | each rule read out, the group's count and the coach's sign-off |
| `deviceIntake` | intake and diagnostics | the device, the fault the customer reports and the bench tests, with no password kept |
| `zoningCases` | zoning cases | Zoning cases on a board by stage, from filed to the hearing and the decision, with each case's hearing date |
| `shellfishTags` | shellfish harvest tag | harvester, certification, date and time out of water, area and count |
| `leaseGear` | gear on the lease | bags and cages by grade, empty rows and the corner buoys |
| `boardShape` | board shape and dimensions | the outline, wide point, nose and tail widths, length and fin set |
| `dockLayout` | dock layout | the walkway and T-head with each piling, the boat lift and the water depth |
| `frameDesign` | frame design | the art, the mats and reveal, the moulding and glass, and the outside size |
| `containerPlacements` | containers by site | Portable storage containers placed at customer sites on the map, with size, days out and the next move |
| `horseStalls` | stall board | each horse with its feed and turnout, and empty stalls |
| `towerGrid` | grow towers | the crop in each and the day it is cut |
| `bladeSpec` | blade specification | blade and handle lengths, grind, steel and the handle pins |
| `panelCartoon` | panel cartoon | the pieces numbered, the lead lines and the size |
| `frameGeometry` | frame geometry | the tubes, angles, stack and reach, and the wheels it carries |
| `rugDesign` | rug design | border, field, medallion and corners, and the finished size |
| `hideNesting` | pieces nested on a hide | each piece placed along the backbone and the flaws to cut around |
| `moduleStations` | modules by station | each station with the modules in it and what holds them |
| `railingElevation` | railing elevation | posts, rails, pickets, height and the run |
| `turbineLayout` | turbine layout | The turbines of a wind farm on the site plan by string, coloured by status, with the substation and road |
| `basementPlan` | basement plan | the walls, the interior drain, the sump and the cracks to repair |
| `diffuserPlan` | diffuser plan | The supply diffusers and returns on a floor plan with the airflow measured at each against design |
| `dockDoorBoard` | dock door board | the trailer at each, inbound or outbound, and its state |
| `uldPlan` | ULD build-up | the pieces by air waybill inside the deck contour, and the weight |
| `kitchenLayout` | kitchen layout | the cook line under the hood, prep, dish and walk-in, each tagged for the schedule |
| `boothMap` | booth map | the dealer in each, open booths to rent and past-due rent marked |
| `stoneLayout` | stone layout | the die and base with sizes, the family name, both names and dates, and the epitaph |
| `splitSheet` | split sheet | each writer with role, rights society and share, adding to 100 %, signed by all |
| `ladderDiagram` | page ladder | every page as spreads, coloured by section and whether it is done, proofing or late |
| `towerElevation` | tower elevation | each tenant's antennas at their centreline, the dish and open mounts |
| `stackingPlan` | stacking plan | each floor drawn as a band split by tenant suite, with vacant space dashed |
| `signalFlow` | signal flow | inputs on stage through the stage box and console to mains and monitors |
| `fleetStatusBoard` | rental fleet board | each boat out, due back or ready, with the renter and time left, and today's takings |
| `noiseContours` | noise contours | rings of falling sound level around a source on the site, and the measuring points |
| `containmentPlan` | containment plan | work rooms sealed off on the floor plan, the decon chamber and the scrubber exhaust |
| `dewarMap` | dewar map | canisters in the liquid nitrogen tank, how full each is, and the nitrogen level |
| `playgroupBoard` | playgroup board | dogs in each yard by size and temperament, with who needs a rest break |
| `lockerMap` | locker map | each member's locker, the vacant ones and lockers with rent past due |
| `tapBoard` | tap board | what pours on each line, its style, and how much is left in the keg |
| `holeCourseMap` | course map | each hole's tee, basket and fairway with its length, around the pond |
| `arenaMap` | arena map | the two bases, barriers, the centre tower and the wall sensors |
| `scareZones` | scare zones | each room in order, its scare level and actors |
| `bedPlantings` | bed plantings | A garden's beds on the site plan with the accessions planted in each and labels still to replace |
| `trailMap` | trail map | three trails in colour with their lengths and the numbered stations along them |
| `midwayMap` | midway map | rides, the food stands along the midway, barns, the exhibit hall and the gate |
| `bodyChart` | body chart | front and back outlines with areas to work and areas to avoid, and the pressure asked for |
| `audioWiring` | wiring diagram | battery, fuse, amplifier, head unit and speakers, with power, signal and ground runs |
| `caseMap` | complaint map | each case where it is, coloured by status, with the inspector's list below |
| `sprayZones` | spray zones | each zone, its night and method, and the trap sites |
| `berryRows` | rows by ripeness | each row's variety and when it is ready, so pickers go to ready rows first |
| `baleStack` | bale stacks | each stack's cutting and bale count, so orders are loaded from the right stack |
| `tubeLayout` | tube layout | each tube's colour and length, blacked-out crossovers and the transformers |
| `deckLayout` | deck layout | hatches, cockpit, bungees and toggles placed on the deck seen from above |
| `sailPlan` | sail plan | the main and jib on the rig with their edge lengths, cloth and reefs |
| `patinaRecord` | patina record | chemicals, heat and coats in order, the wax and the colour the artist approved |
| `dieLayout` | die layout | labels across and around the web, gaps and trim, and how many fit a frame |
| `harnessBoard` | harness formboard | the trunk, branch lengths and connectors as laid out on the board |
| `ringCourses` | bin elevation | ring courses from the eave down with their gauges and the rings left |
| `seatMap` | coach seat map | seats sold, held and open by row and letter, the driver, door and washroom |
| `escortRoutes` | escort route | An oversize load's escort route on a plan, with each bridge, power line and turn it must clear |
| `livestockTanks` | livestock tanks | each livestock tank with its species, count, days in quarantine and health |
| `deliveryPath` | delivery path | from the truck up the driveway, through the gate and to the pad |
| `adPlacement` | ad placement | sold, proof out and open spaces by size |
| `trailerYard` | trailer yard | each stall with its trailer and type, whether it is in, rented out or in repair |
| `scaffoldElevation` | scaffold elevation | bays, lifts with their heights, braces, planked levels and the tag |
| `fundsTracing` | funds tracing | the accounts they passed through, each transfer total and what is found |
| `plantingPlan` | planting plan | trees, shrubs and perennials keyed to the plant schedule, beds and walk |
| `turningCounts` | turning movement counts | left, through and right for each approach in the peak hour |
| `signalTiming` | signal timing | each phase's green split in two rings across the cycle, with the barrier |
| `boringPlan` | boring plan | each soil boring on the site with its depth, drilled or still to drill |
| `boringLog` | boring log | layers by depth with their description, blow counts and where water was found |
| `photometricGrid` | photometric grid | foot-candles at desk height on a grid around the fixtures, low points marked |
| `seatAssignments` | seat assignments | each candidate at their seat with their exam, open and broken seats and the proctor desk |
| `veinMap` | vein map | the vein segments treated, those planned and spider veins marked |
| `targetScores` | target scores | the hits of each end drawn on the target face, with the scores by end and the running total |
| `tableFloor` | table floor | every table with who is playing and the time on the clock, open and reserved tables |
| `tableTimers` | table timers | time on each table, the hourly rate and what the players owe so far |
| `ropesLayout` | course layout | platforms, each element between them, the zip line and which are open today |
| `tableSeating` | table seating | the stage and each table with its party and size, open and reserved tables |
| `carSpots` | car spots | two fields facing their screens, taken and open spots, the snack bar and the projection booth |
| `dippingCabinet` | dipping cabinet | each flavour's pan and how full it is, with pans to swap highlighted |
| `engravingProof` | engraving proof | the plaque drawn to scale with its screw holes and each line of text, for the customer to approve |
| `gutterRun` | gutter runs | A roof drawn from above with its gutter runs, lengths and downspouts, and where the crew found a clog |
| `canalMap` | canal map | the main canal, its laterals and headgates, and each field's water today |
| `flightPens` | flight pens | pheasant, chukar and quail pens with the birds in each and a pen out for repair |
| `panelNesting` | panel cutting layout | walls, roof, door and floor nested on the canvas roll, with the length used and waste |
| `trussProfile` | truss profile | chords, webs and plates of one truss with the span, pitch and overhang, and its lumber |
| `crateDrawing` | crate drawing | the side panel with skid, cleats and the heat-treatment stamp, and the outside sizes |
| `embroideryPlacement` | hoop placement | a shirt front with the logo in its hoop, offsets from center and shoulder |
| `flatPattern` | flat pattern | the blank with its bend lines, holes and sizes, and the gauge and bend deduction |
| `truckLoadPlan` | truck load plan | each piece placed by stop so the first delivery comes off the rear door first |
| `stowagePlan` | stowage plan | each hold's cargo and tonnes filled, the holds still to load and the total stowed |
| `tireRackMap` | rack map | every bay's size and count on hand, with low and empty bays marked to restock |
| `paperCutDown` | cut-down sheet | press sheets nested on the parent sheet, the grain, the count out and the parents to pull |
| `baitTanks` | bait tanks | what is in each, count on hand, water temperature and oxygen, and what to reorder |
| `roomMeasure` | room measure | the room plan with its carpet cuts, the seam and door, the roll width and what to order |
| `tinWall` | tin wall | every tea's tin and how full it is, with the tins to refill from the back stock |
| `sheetIndex` | sheet index | every quadrangle sheet on a grid over the region, with its edition and whether it is due |
| `programLayers` | program layers | A reinsurance program's layers stacked by attachment over the retention, with each layer's limit and share placed |
| `exchangeTimeline` | exchange timeline | the sale, the 45-day identification and 180-day closing marks, and today |
| `boothPlan` | booth plan | storage, LED wall, meeting room, demo stations, lounge and reception |
| `facadeSurvey` | façade survey | A historic façade elevation with each window coloured by condition, the brick and cornice, and the repairs found |
| `beamCheck` | beam check | the span, supports and loads drawn, the moment and shear against capacity, and the result |
| `soundingsMap` | soundings map | Depth soundings across a harbor channel between its limits, with spots shallower than project depth marked |
| `registerPlan` | register plan | A house floor plan with every supply register and return grille marked cleaned, still to do or blocked |
| `jointCount` | joint count | tender and swollen joints marked at 16 sites, right and left |
| `pocketChart` | perio chart | each tooth as a box with probing depths at three sites a side, deep pockets in colour |
| `preserveFields` | field map | each field's cover, the birds released and the party hunting it today |
| `houseTourRoute` | tour route | the ground floor plan, the docent's path through the rooms and minutes at each stop |
| `boatLineups` | boat lineups | each shell with its rowers by seat from bow to stroke and the coxswain |
| `curlingDraw` | draw board | the teams on each sheet, the end they are playing and the score so far |
| `glampMap` | site map | bell tents and cabins with the guests in each, today's turnovers, the bathhouse and parking |
| `boatYardMap` | yard map | boats on their cradles row by row with the work on each, and the travel lift slip |
| `lashMap` | lash map | the eye outline in five zones with the length of each zone, the style, diameter and curl |
| `landfillCells` | cell map | cells closed, the working face and its fill, the cell under construction and the next one |
| `curingBarn` | curing barn | racks by variety with bulbs hung and days into the 21-day cure, and which are cured |
| `greenhouseBays` | bay map | bays with their rows of plants, the variety and the work going on in each bay |
| `paddockRotation` | paddock rotation | each paddock grazing, resting or shut up for hay, the mobs in it and the days |
| `charcuterieRoom` | drying room | rails of hanging salami by lot with the piece count, day and weight loss of each |
| `saltPans` | evaporation pans | the brine left in each pan, the days until harvest and the pan being raked |
| `shedElevation` | shed elevation | walls, roof pitch, doors and windows drawn to scale with the spec |
| `boxBlank` | box blank | panels, glue flap and top and bottom flaps with cut and score lines and the sizes |
| `ovenRacks` | oven racks | carts of parts hung in the oven with the color on each cart and the cure setting |
| `platingLine` | tank line | each tank in order with its bath, temperature or rinse conductivity and titrations due |
| `frameTrace` | frame trace | both lens shapes with their A and B box sizes, the bridge, the effective diameter and frame PD |
| `waterTaxiStops` | landings map | the harbor's landings on both shores, the loop between them and the next boat at each |
| `fuelIslands` | fuel islands | diesel lanes under the canopy and car islands by state, with a pump down |
| `showroomLayout` | showroom layout | the product lines on display with their SKUs, new lines, the desk and entry |
| `displayCase` | cheese case | each cheese on its shelf with milk, age and price per pound, coloured fresh, aged or long aged |
| `waterTestDose` | water test | the sample's readings against range and the chemicals to add for the volume |
| `ventingLayout` | venting layout | stove pipe, ceiling box and chimney through the roof with clearances and heights |
| `serverRack` | rack elevation | each server, switch and UPS in its slot, the CPU load of each server and the free U |
| `spliceMap` | splice map | splice closures along the feeder from the hub, the fiber count at each and its splicing state |
| `floodZoneMap` | flood map | the lot and its building over the flood zone bands, with the base flood elevation |
| `roomStaging` | room staging | each rented piece placed in the room with its inventory tag, for setting up and pulling the job |
| `parcelLayers` | parcel layers | parcels by APN, the zoning line, wetland, utility easement and road, each one switchable |
| `rampSlope` | ramp check | the ramp in section with rise, run, slope and landings measured against the limit |
| `treeSurvey` | tree survey | each tree on the lot by tag with its canopy, species, trunk diameter and condition |
| `keyBoard` | key board | each hook with its ticket, the cars parked, being brought up or with a runner, and free hooks |
| `lightPlan` | light plan | each run along the roof, gutter and windows with its length, bulbs and outlet |
| `rangeLayout` | range layout | the cone weave, U-turn box, return lane and stop line, and each rider's result |
| `triCourse` | course map | the swim triangle with its buoys, the transition, the bike loop and the run |
| `boardMovement` | movement | the tables with the pairs at each and the boards in play, and who moves where |
| `agingCabinet` | aging cabinet | the cuts on each shelf with the days they have hung, and which are ready to portion |
| `catSuiteBoard` | suite board | each suite with the cat staying, the owner, checkout and care notes, and open suites |
| `mooringField` | mooring field | each mooring in its row, the ones assigned, vacant or with an overdue permit, and the fairway |
| `stopRouteMap` | stops map | the day's stops in order on the town's streets with the time the van is at each |
| `hutchRows` | hutch rows | two rows of hutches with each doe or buck, breed and whether she has kits, is due, bred or open |
| `shadeBeds` | shade beds | each bed's planting year, age, plants and what is due this season |
| `tobaccoBarnTiers` | barn tiers | tiers of hung sticks with the curing stage of each and the barn temperature |
| `spawnShelves` | spawn shelves | racks of grain and sawdust spawn bags by culture and day, with ready and contaminated bags |
| `logCourses` | wall courses | logs set, the course being set and those to come, with door and window cuts |
| `postLayout` | post layout | posts on centers around the plan, the slider, walk door and overhead door openings |
| `stairSection` | stair section | rise split into risers, treads and run, the stringer and the headroom under the floor above |
| `boreProfile` | bore profile | depth at each rod, the utility crossed and the clearance over it |
| `towerAntennaStack` | tower elevation | antennas and dishes at their heights by tenant, with an install in progress marked |
| `kilnCarSetting` | kiln car setting | stacks of brick set course by course on the car, the product of each stack and the count |
| `smokerRacks` | smoker racks | trucks of racks with the lot and pieces on each, and the rack holding the probe |
| `toyCutList` | toy cut list | the toy's parts nested on the boards they come from, with sizes and the offcut |
| `guideSpacing` | guide spacing | each guide's distance from the tip and its ring size along the blank, with grip and seat |
| `footTracing` | foot tracing | both feet outlined standing, with length, ball width and heel width of each |
| `penstockProfile` | penstock profile | intake, penstock down the slope, powerhouse and turbine elevations and the gross head |
| `hairColorWall` | color wall | each shade by family with tubes on hand, low and sold-out shades marked |
| `footPressureScan` | foot scan | both feet with pressure by zone and the peak, to guide the shoe fit |
| `stockBinWall` | bead wall | each color by bead size with tubes left, empty and low bins marked for reorder |
| `homeSalesLot` | sales lot | lots either side of the lane with each home's model and state, and the office |
| `modelFloorPlan` | floor plan | the rooms along its length with their sizes, the front door and dimensions |
| `dispenserLevels` | dispenser levels | each gravity bin's fill level, with bins to refill from the back marked |
| `lakeHops` | lake hops | the base and the lakes it serves with flying minutes on each leg of the loop |
| `weightAndBalance` | weight and balance | weights at each station, the total and the CG on the arm scale inside its envelope |
| `launchSites` | launch sites | each field with this morning's wind and arrow, and go, hold or no-go |
| `sightingChart` | sighting chart | the boat's track off the point and each sighting with its species and time |
| `eggPalletPack` | pallet pack | five layers of cases by grade and size, with the count of cases in each size |
| `jewelryLineSheet` | line sheet | each piece with its style number, metal, wholesale and suggested retail price |
| `baleYard` | bale yard | rows of 1,000 lb bales by grade with the count and weight of each row |
| `gameComponentSheet` | component sheet | each token, tile and marker laid out on the die-cut sheet with the counts per kind |
| `huntingTractMap` | tract map | the boundary, access road, parking, food plots and each stand with its kind |
| `modelSiteBase` | model base | contours, the new and existing buildings, trees kept or removed and the street |
| `failureSiteSketch` | site sketch | the column grid, the collapsed bay and each numbered evidence tag |
| `delineationMap` | delineation map | the parcel, the flagged wetland boundary and each data plot in upland and wetland |
| `testPitGrid` | test pit grid | every pit by row and column, positive, negative or not dug, and the provisional site boundary |
| `teardownStations` | teardown stations | each station, the worker on it and the units waiting there, from intake to steel and wood |
| `clinicFloorChairs` | clinic floor | eight chairs with the student, the client's service and whether the chair is open |
| `hvacLabStations` | lab stations | each trainer unit, the team on it and the task, with faults set and units down |
| `droneCourseField` | practice field | the figure eight, the box with corner cones, the pad and the pilot line, with maneuvers |
| `primaryToothChart` | primary tooth chart | A child's chart of the 20 primary teeth, lettered A to T in two arches, with caries, fillings and teeth lost |
| `loungeChairs` | lounge chairs | who is in each chair, when the session ends, and chairs open or being cleaned |
| `graftZones` | graft zones | the scalp from above with the hairline, mid-scalp and crown zones and grafts in each |
| `furnitureFloor` | warehouse floor | beds, mattresses, sofas, tables, dressers and kitchen kits, with stock |
| `tubingLanes` | lane status | the start deck, each lane open, grooming or closed, the runout and the carpet lift |
| `emergenceCase` | emergence case | the pupae on each species' rod and how many have emerged so far |
| `payPondMap` | pond map | each pond with the fish stocked last and when, the docks, the bait shop and the scale |
| `oysterMenuBoard` | oyster board | today's oysters with their harvest area, a tasting note and the price of each |
| `dimSumCarts` | cart floor | the tables with their guests, the kitchen, the cart aisle and where each cart is now |
| `waterReadingsChart` | water readings | ammonia, nitrite, nitrate and pH, charted and in a table |
| `meadowPlots` | meadow plots | each row's plots occupied with a stone marker, reserved or open, and the path |
| `unitStatusMap` | unit map | each fire and ambulance unit on the streets by status, and the active call |
| `infestationMap` | infestation map | noxious weed patches by species and size, which were treated, along the roads |
| `quailBrooderPens` | brooder pens | chicks in each pen by hatch week, their age and heat-lamp setting, and pens ready to move out |
| `shrimpRaceways` | raceway tanks | stocking date, days in, shrimp count and average weight of each tank |
| `sorghumEvaporator` | evaporator pan | baffled channels from juice inlet to syrup draw-off with the Brix in each |
| `canoeStations` | hull stations | stem molds and stations on 12 in centers with depth, set and to set |
| `mosaicCartoon` | mosaic cartoon | color zones with their area and tesserae counts for a commissioned panel |
| `letterpressForm` | press form | the lines of type, furniture around them and the quoins |
| `castingPattern` | pattern drawing | the finished casting inside the pattern, with shrink, draft and machining allowances |
| `pcbPlacement` | board placement | parts by reference designator, fiducials, and parts left for hand soldering |
| `saunaPlan` | sauna plan | upper and lower benches, the heater with its clearance to wood, the door and seats |
| `playgroundFallZones` | fall zones | use zones around each piece, the swing zone front and back, and obstructions |
| `seawallSection` | wall section | sheet pile, cap, tie-rod and deadman, with tide levels, mudline and pile embedment |
| `cleanroomLayout` | room classes | rooms by ISO class and room pressure cascading from the fill room out to the corridor |
| `sidingElevation` | wall elevations | the wall and gable with door, garage and window openings, net area and squares |
| `bellProfile` | bell profile | lip, sound bow, waist, shoulder and crown, with diameter, height and thickness |
| `stampAlbumPage` | album page | the spaces of a definitive set, the stamps in place with catalog value and spaces still wanted |
| `reptileRack` | enclosure rack | each animal's warm side and humidity against its range, with the ones off range marked |
| `kiteFrame` | kite frame | a diamond kite's spine, spar, sail and tow point with dimensions and its build list |
| `flyBins` | fly bins | four families of patterns by hook size with the flies in each bin, empty and low bins marked |
| `trophyPlateLayout` | plate layout | the engraved lines on a brass plate at size with the margin and the plate's dimensions |
| `horseTrailerPlan` | trailer floor plan | a three-horse slant load with its tack room, doors, ramp and outside dimensions |
| `haulStops` | haul stops | the barns from pickup to delivery with miles on each leg and horses on and off |
| `boatTrailerLoad` | trailer load | beam and loaded height against the legal width and height limits |
| `exportCrateDrawing` | crate drawing | skid, floor and sheathing around the machine with its clearances and sizes |
| `mailboxWall` | mailbox wall | each box by number, open boxes, parcels waiting and rent due |
| `cardFoldLayout` | card layout | back and front panels, the fold, bleed and safe areas, and the trim size |
| `foleyPits` | stage pits | the surface pits for footsteps, gravel to water, with their depth and any pit being refilled |
| `focusRoomSetup` | room setup | the table with respondent and moderator seats, mic, camera, one-way mirror and viewing room |
| `valuationBridge` | value bridge | debt, cash, working capital and deferred capex, step by step |
| `leasedTowerSites` | lease sites | each landowner's tower with its lease state, offer under review or renewal due |
| `hangarRow` | hangar row | each unit by tenant and aircraft, nose in from alternate taxilanes, let, vacant or past due |
| `birdNettingPlan` | netting plan | spikes on the parapet, ledges and sign, and netting under the dock canopy |
| `panelArrayCleaning` | array map | cleaned, still to clean, or cracked and skipped |
| `poleYard` | pole yard | each training pole by height, the student climbing it and poles tagged out |
| `kitchenStations` | kitchen stations | twelve stations with the student and task, around the chef's demo table |
| `pantryShelves` | pantry shelves | cases on each shelf, with units running low flagged for donors |
| `handSplintMeasure` | splint measurements | wrist, palm, hand length and thumb |
| `cornealMap` | corneal map | thickness by ring, the thinnest point and the bed left |
| `familyPedigree` | family pedigree | who has the condition, who has died, and the proband |
| `mohsStageMap` | lesion map | the lesion, stage 1 in quadrants with the positive margin, the stage 2 wedge and the final defect |
| `pinballFloor` | machine floor | each machine along the walls with its plays since opening, up, down or waiting on parts |
| `dogParkYards` | park yards | small dogs, large dogs and agility, with the double gates, water and dogs in each |
| `pettingBarns` | animal barns | each pen with its animals, the outdoor paddocks and the hand-wash stations |
| `orchestraSeating` | seating chart | chairs on arcs around the podium, colored by section, with players per section |
| `jazzTables` | table map | the stage, the bar and each table seated, reserved for a later set or open |
| `salsaBarWells` | salsa bar | each well in the counter filled to its level, with the refill line and the wells below it |
| `hotDogCartSpots` | cart spots | where the cart stands on which days, with the commissary where it parks at night |
| `browMapping` | brow map | start, arch and tail found from the nose wing, pupil and eye corner, with the lengths in mm |
| `historyWalkTour` | walking tour | the old town's streets and the numbered stops along the route, with each year |
| `patrolZones` | patrol zones | the county split by the highways, each zone's deputy on shift and open calls |
| `terrazzoFloor` | floor pattern | the divider strips, each field filled by its mix, with square feet per mix and strip length |
| `pondLinerPlan` | pond plan | the planting shelf and deep zone, the liner size from the depths and the gallons |
| `pilePlan` | pile plan | the building footprint on its grid, each numbered pile driven, short and needing a splice, or to drive |
| `pileDrivingLog` | driving record | blows per foot by depth, the hammer, the set over the last blows and where refusal was met |
| `securementPlan` | securement plan | the cargo, each chain or strap with its working load limit, against the tie-down rules |
| `cabinDeckPlan` | cabin plan | cabins down both sides by number and category, booked, held or free for a sailing |
| `expertReport` | appraisal report | client and subject, scope, numbered findings, exhibits, opinion and limits |
| `gemGradingReport` | grading report | carat, measurements, colour, clarity and cut, with the stone plotted from the top and side |
| `crashSceneDiagram` | scene diagram | paths before and after, skids, point of impact and rest positions to scale |
| `siteForecast` | site forecast | temperature, wind and rain chance by hour, with hours that break its limits |
| `corneaEvaluation` | tissue evaluation | cell density, slit lamp by layer, defects drawn, graft suitability and expiry |
| `spineCurve` | spine drawing | A scoliosis spine from T1 to L5 with the end vertebrae marked and the Cobb angle drawn, and the curve and brace by visit |
| `bmxTrackMap` | track map | the start hill and gate, straights with their jumps, numbered berms and the finish |
| `masterKeyChart` | master key hierarchy (the locksmith's and key cutter's `+keySystems`) | grand master, masters per building and change keys per door, with keys issued |
| `lightningProtectionPlan` | protection plan | air terminals on the ridge and corners, the conductor loop, down conductors and ground rods with their resistance |
| `courtLayout` | court layout | the court and its lines, net posts, the fenced pad and the slope for drainage |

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
- `stateui-mcp/scripts/library/composed/`: the 473 `*.composed.json` files (13, then 50 for single businesses, 9 for the dental office, 6 for the
  veterinary clinic, 11 for the farms, vending operator and uniform service, 2 for the plumber and daycare, 12 for the auto repair shop, bakery and accountant, 4 for the dry cleaner, 12 for the machine shop, airport desk, home health, mine and courier, 64 for the hundred businesses, 161 for the second hundred, 118 for the hundred new businesses, 140 for the third hundred, 126 for the fourth hundred, 141 for the fifth hundred, 150 for the sixth hundred, 134 for the seventh hundred, 129 for the eighth hundred, 185 for the ninth hundred, 197 for the tenth hundred, and 16 for the eleventh hundred, and 2 for the twelfth hundred, less the 1,148 parts the consolidation moved to patterns, the 64 it merged and the 6 the app merges left unused); `scripts/library/screens.mjs`: the
  bundle's summary.
- `statenet/seed/4/component/universal.composed.*.json` and `seed/4/bundle/universal.composed.bundle.json` (1.23.0):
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
- `docs/research/catalog-sectors-*.md`: the hundred new businesses' rows and their industry apps (`+treeLots` to
  `+lodgeHall`), written by a scratch generator; `bin/catalog.mjs` `VERTICALS` places them, with a new
  "Aircraft maintenance" vertical for the repair station. `docs/research/catalog.json`: 1318 businesses, no missing screen.
- `docs/research/catalog-sectors-*.md`: the third hundred's rows and their industry apps (`+orchardRows` to
  `+gardenPlots`); `bin/catalog.mjs` `VERTICALS` places them. Stat values in 76 parts, older ones among them, were
  text such as "60,500" or "$3.87", which the stat shows as a dash; they are now numbers with `format`, `currency`,
  `fractionDigits` and `_unit`, and the six that are words (a map name, a pass) are a caption over a title.
- `docs/research/catalog-sectors-*.md`: the fourth hundred's rows and their industry apps (`+deviceQuality` to
  `+stallBoard`); `bin/catalog.mjs` `VERTICALS` places them.
- `docs/research/catalog-sectors-*.md`: the fifth hundred's rows and their industry apps (`+cranberryBog` to
  `+defenderCaseload`); `bin/catalog.mjs` `VERTICALS` places them.
- `docs/research/catalog-sectors-*.md`: the sixth hundred's rows and their industry apps (`+berryPicking` to
  `+waterOrders`); `bin/catalog.mjs` `VERTICALS` places them.
- `docs/research/catalog-sectors-*.md`: the seventh hundred's rows and their industry apps (`+shakeBlocks` to
  `+landfillScale`); `bin/catalog.mjs` `VERTICALS` places them.
- `docs/research/catalog-sectors-*.md`: the eighth hundred's rows and their industry apps (`+garlicCuring` to
  `+soilLab`); `bin/catalog.mjs` `VERTICALS` places them.
- `docs/research/catalog-sectors-*.md`: the ninth hundred's rows and their industry apps (`+rabbitHerd` to
  `+vitalCertificates`); `bin/catalog.mjs` `VERTICALS` places them.
- `docs/research/catalog-sectors-*.md`: the tenth hundred's rows and their industry apps (`+quailFlock` to
  `+sheriffCivil`); `bin/catalog.mjs` `VERTICALS` places them.
- `docs/research/catalog-sectors-*.md`: the eleventh hundred's rows and their industry apps, 87 of whose screens name
  existing parts; `bin/catalog.mjs` `VERTICALS` places them. `docs/research/screens.md`, "Reuse of the composed parts":
  the stock-take and the reuse-first rules.
- The consolidation: 1,148 pattern-shaped parts removed and their 1,288 screens moved to patterns, 64 parts merged into
  others, 6 left unused removed, and 10 industry apps merged into others, in `stateui-mcp/scripts/library/composed/`,
  `docs/research/catalog-sectors-*.md` and `catalog-shared-apps.md`; `statenet/seed/4` rebuilt without them.
- `docs/research/catalog-sectors-*.md`: the twelfth hundred's rows and their industry apps (`+pistachioBlocks` to
  `+districtPlots`), 46 of whose screens name existing parts; `bin/catalog.mjs` `VERTICALS` places them.
- `docs/research/catalog-sectors-*.md`: the thirteenth hundred's rows and their industry apps (`+avocadoPicks` to
  `+lakeTreatments`), 42 of whose screens name existing parts and none a new one; `bin/catalog.mjs` `VERTICALS`
  places them.
- `docs/research/catalog-sectors-*.md`: the fourteenth hundred's rows and their industry apps (`+hullerLots` to
  `+guardPosts`), 55 of whose screens name existing parts and none a new one; `bin/catalog.mjs` `VERTICALS` places
  them.
- `docs/research/catalog-sectors-*.md`: the fifteenth hundred's rows and their industry apps (`+pistachioLots` to
  `+teaSeatings`), 50 of whose screens name existing parts and none a new one; `bin/catalog.mjs` `VERTICALS` places
  them.
- `docs/research/catalog-sectors-*.md`: the sixteenth hundred's rows and their industry apps (`+lingonberryRows` to
  `+vendingWater`), 55 of whose screens name existing parts and none a new one; `bin/catalog.mjs` `VERTICALS` places
  them.
- `docs/research/catalog-sectors-*.md`: the seventeenth hundred's rows and their industry apps (`+pomegranateRows` to
  `+trackSessions`), 47 of whose screens name existing parts and none a new one; `bin/catalog.mjs` `VERTICALS` places
  them.
- `docs/research/catalog-sectors-*.md`: the eighteenth hundred's rows and their industry apps (`+quinceRows` to
  `+hammockOrders`), 65 of whose screens name existing parts and none a new one; `bin/catalog.mjs` `VERTICALS` places
  them.
- `docs/research/catalog-sectors-*.md`: the nineteenth hundred's rows and their industry apps (`+chimeOrders` to
  `+lockPassages`), 46 of whose screens name existing parts and none a new one; `bin/catalog.mjs` `VERTICALS` places
  them.
- `docs/research/catalog-sectors-*.md`: the twentieth hundred's rows and their industry apps (`+greenhouseBuilds` to
  `+rentPetitions`), 22 of whose screens name existing parts and none a new one; `bin/catalog.mjs` `VERTICALS` places
  them.
- `docs/research/catalog-sectors-*.md`: the twenty-first hundred's rows and their industry apps (`+crushLots` to
  `+pretrialCheckins` and `+aerialShoots`), 19 of whose screens name existing parts and none a new one;
  `bin/catalog.mjs` `VERTICALS` places them.
- `docs/research/catalog-sectors-*.md`: the twenty-second hundred's rows and their industry apps (`+airTests` to
  `+squadCalls`), 22 of whose screens name existing parts and none a new one; `bin/catalog.mjs` `VERTICALS` places
  them.
- `docs/research/catalog-sectors-*.md`: the twenty-third hundred's rows and their industry apps (`+lawnApplications`
  to `+homeInventories`), 17 of whose screens name existing parts and none a new one; `bin/catalog.mjs` `VERTICALS`
  places them.
- `docs/research/catalog-sectors-*.md`: the twenty-fourth hundred's rows and their industry apps (`+chillerVisits`
  to `+paddleTrips`), 27 of whose screens name existing parts and none a new one; `bin/catalog.mjs` `VERTICALS`
  places them.
- `docs/research/catalog-sectors-*.md`: the twenty-fifth hundred's rows and their industry apps (`+seedPotatoLots`
  to `+cookOffScores`), 113 of whose screens name a general screen over a library model and 51 existing drawn parts,
  none a new one; `bin/catalog.mjs` `VERTICALS` places them.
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
- Reuse first: a screen of the trade's own records is a pattern, and a screen an existing part serves with its labels
  and values changed names that part. A new part is written only where none serves, and for the job, not the trade.
- A part is more than a pattern: tables, filters, stats, alerts, a chart, a calendar, a board or a form with made-up
  rows is a pattern screen over the trade's model, not a part.
