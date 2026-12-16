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

Asked for on 2026-12-15: "Did you update everything to reuse where possible?", then "Yes, consolidate". The parts
written before the reuse-first rule are brought under it. 496 of them were plain lists: a panel with one table, a
toolbar with at most one filter, and badges, stats and buttons around it, nothing a pattern does not draw. They are
removed, and the 571 catalog screens that named them name their own pattern type instead (363 list reports, 74
worklists, 28 analytical lists, and the rest). 40 more were near copies of another part for a different trade; they are
merged into 28 parts, and the 13 of those named for one trade are renamed and reworded for the job: `stopRouteMap`
(the bookmobile, armored car, inspection, lot sweep, yard spray, house call, oil delivery, fueling and tour routes),
`inspectionReport`, `inspectionChecklist`, `haulStops`, `waterTestDose`, `waterReadingsChart`, `stockBinWall`,
`kitchenStations`, `mealCounts`, `deviceIntake`, `repairQueueBoard`, `patrolZones` and `skillCheckoff`. Ten industry
apps that did the job of another are merged into it, their businesses moved to its Users line: sign language into
court interpreting, hair systems into wig fitting, instructor pay into studio staff, guard rotation into lifeguards,
birch sap into maple boils, moss trays into tray racks, prenatal visits into prenatal care, limb fittings into
orthotics and prosthetics, rink parties into party bookings, and the town's utility billing into meter billing. The
library is down to 1,153 parts, the catalog to 2,001 industry apps, and of its 5,423 screens 1,483 name a part and
3,940 a pattern.

The catalog's screen types (`TYPE_COMPONENTS` in `bin/catalog.mjs`) now name these parts instead of planned
components, so its diagram shows them as composed.

### The parts for single businesses
The liquor store's 23 missing screens, and those of the four businesses after it, came to 50 more parts, the dental office's nine to 9 more, the veterinary clinic's to 6 more, and the farms', vending operator's and uniform service's to 11 more, the plumber's and daycare's to 2 more, the auto repair shop's, bakery's and accountant's to 12 more, the dry cleaner's to 4 more, the machine shop's, airport desk's, home health's, mine's and courier's to 12 more, the hundred businesses' to 64 more, the second hundred's to 161 more, the hundred new businesses' to 118 more, the third hundred's to 140 more, the fourth hundred's to 126 more, the fifth hundred's to 141 more, the sixth hundred's to 150 more, the seventh hundred's to 134 more, the eighth hundred's to 129 more, the ninth hundred's to 185 more, the tenth hundred's to 197 more, and the eleventh hundred's, reusing 77 parts, to 16 more; the consolidation then removed 496 plain lists and merged 40 parts into others, leaving 1,153. Most also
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
| `agreementDocument` | compensation disclosure, disbursement authorization | parties, text, amounts and signature lines on a page |
| `commissionSplits` | commission by closing | the closings' splits, and an agent's progress to their cap |
| `drugReview` | pharmacy drug utilization review | the flagged prescriptions beside the alert, outcome and note |
| `restrictedSaleLog` | pseudoephedrine logbook | the buyer and ID, the grams against the daily and 30-day limits, the log |
| `provenanceLedger` | DSCSA transaction records | received shipments with whether their records are complete |
| `batchRecord` | compounding batch record | the formula, ingredients by lot and weight, steps, sign-off |
| `roomGrid` | hotel room grid, campground site grid | a timeline calendar by day with a row per room, and stays with no room |
| `rateCalendar` | hotel rate calendar | rates by room type and night, rooms left and stay rules |
| `kitchenTickets` | kitchen display | tickets on a board from new to ready, by station or all |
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
| `estimateSend` | send the inspection and estimate | the findings by urgency, the work priced, and the text or email with the approval link |
| `repairAuthorizations` | repair act record | each repair order's written estimate, authorisations with time and method, and old parts |
| `pickupSchedule` | pre-orders by pickup time | a day's pickup slots, each with its orders, what is in them and whether they are ready |
| `helpCenter` | knowledge base home (DESK) | a search, topic cards with article counts, and the most read articles |
| `documentRequests` | document requests; PBC list | documents asked of clients, due dates, received or not, reminders |
| `accountMapping` | import and map a client trial balance | the file checked in balance, each client account mapped to the firm's grouping |
| `garmentTicket` | garments on a ticket | each garment tagged with its service, upcharges and stains, the customer's preferences and the total |
| `ticketAssembly` | assembly to tickets | a tag scanned, the ticket's pieces here or missing, the conveyor slot, bagging when complete |
| `driverRoute` | driver's route with bag scans | the stop now with its instructions, bags scanned at pickup and drop-off, the stops left |
| `solventLog` | solvent purchases and usage | purchases, machine top-ups and waste with the gallons on hand, the year's use and the permit limit |
| `machineJobs` | my jobs at this machine | the job running with its good and scrap count and setup note, and the jobs queued next |
| `jobTraveler` | job traveler | the part, material and heat lot, and each operation with work center, hours and sign-off |
| `conformanceCertificate` | certificate of conformance | the order, part, lot, material and process certs, the statement and the signature |
| `oeeBoard` | OEE by machine | availability, performance, quality and OEE per machine against target, and downtime by cause |
| `trainingMatrix` | training matrix | each person against each skill: trained, in training, expired or not trained |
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
| `metroExport` | Metro 2 file | the period, accounts checked for errors, then the file to send |
| `givingStatement` | year-end giving statement | each gift by date and fund, the total, and the tax acknowledgment |
| `advanceSheet` | advance sheet | the times of the day, the contacts, the stage and backline, hospitality and the settlement terms |
| `generalPriceList` | General Price List | each service and merchandise item with its price, and the required disclosures |
| `patientCareReport` | patient care report | the call times, the patient, assessment and vitals over time, treatments and the hand-off |
| `intraopRecord` | intra-op record with counts and implants | times, staff, sponge and instrument counts that must agree, and the implants with lots |
| `clerkingSheet` | clerking sheet with hammer prices | each lot as it sells, the bidder number and hammer price, passed lots and the running total |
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
| `skuForecast` | forecast by SKU | the history, the forecast by month, the planner's override, and the error of the last forecast |
| `roastCurve` | roast curve against its profile | bean temperature over time, dry end and first crack, and the rate of rise |
| `camReconciliation` | CAM reconciliation by tenant | the year's costs shared by square feet, what each paid in estimates, and the balance |
| `allocationRules` | allocations | each shared cost, the basis it is spread on, and the entities' percentages that sum to 100 |
| `termBase` | term base | each term with its approved translation, part of speech, forbidden variants and notes |
| `selections` | specifications and selections | each item by room with maker, finish, price and who approved it |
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
| `acordApplication` | ACORD application | applicant, operations and prior losses, by section |
| `acupuncturePoints` | points on a body chart | each point needled marked on the figure, with its side, depth and minutes |
| `airspaceCheck` | airspace over a job site with TFRs and NOTAMs | controlled airspace, TFRs and NOTAMs that apply, and whether it may fly |
| `bookSailing` | book a sailing | route and date, the sailing, passengers by fare, the vehicle, and the total |
| `cableLabels` | labels to print | each label's text at both ends, the label stock, and print runs by rack |
| `callSheet` | call sheet | the day's location and times, the schedule of scenes, cast and crew calls, and the nearest hospital |
| `cellarOperation` | record an operation (transfer, addition, reading) | a transfer, addition or reading on a vessel, with volumes, the product and rate, and a note |
| `certificateOfInsurance` | certificate of insurance (holders, additional insureds) | the holder and job, the policies and limits, and the endorsements |
| `closingStatement` | settlement statement | the buyer's and seller's debits and credits by line, and cash to close for each |
| `componentObsolescence` | component obsolescence | parts on bills of material with their lifecycle state, last-time-buy date, stock and alternate |
| `csaScores` | CSA BASIC scores | each percentile against its threshold, with the inspections and top violation |
| `deviceMap` | device map by site | the building with each bait station, trap and light numbered, colored by its last check |
| `droneMission` | mission plan over the area with altitude and overlap | the boundary, flight lines, altitude, overlap, ground resolution and flight time |
| `fireInspectionReport` | inspection report | each device tested and its result, the deficiencies, and the inspector's signature |
| `follicleMonitoring` | monitoring visit with follicle sizes and hormone levels | follicle sizes by ovary, the lining, estradiol and LH, and the dose and next visit decided |
| `fumigationPlan` | fumigant management plan and clearance | volume, fumigant and dose, the safety steps, and clearance readings for re-entry |
| `gradeTally` | grade tally | boards graded by species, grade and thickness in board feet, as the grader calls them |
| `heatEntry` | heat entry | the furnace and alloy, the charge, the chemistry against spec, pour temperature and molds poured |
| `homeAccessNotes` | home access notes (keys, codes, pets) | entry, codes, alarm, parking, pets and rooms to skip, for the cleaner |
| `injurySettlement` | settlement statement (fee, costs, liens, net to client) | the gross, the attorney's fee, costs and liens, and the net to the client |
| `janitorialBid` | bid from production rates | each area's square feet and rate, the hours a night, and the monthly price |
| `labCaseIntake` | case intake | dentist and patient, restoration by tooth, shade, material, due date and what came in |
| `mdsAssessment` | MDS assessment (nursing home) | cognition and function coded, and sign-off by discipline |
| `metalOrderLine` | order line in pieces, feet and weight | product, grade and size, pieces and length, with feet, weight and price figured |
| `moveOutDeductions` | move-out deductions, itemized by the state deadline | Move-out deductions from a deposit, itemized with photos and costs, and the date the state requires the statement by |
| `nestParts` | nest parts on plate | each part placed on the plate, the remnant, and the yield of the nest |
| `newPawn` | new pawn | the customer, the item described with serial and photos, the loan offered, fees, term and the ticket |
| `nutritionPanel` | nutrition and label panel | serving, nutrients with daily values, the ingredients and allergens |
| `orderProfit` | profit per order and SKU | revenue less product cost, shipping, fees and ad spend, down to the margin |
| `policeHolds` | police holds and reports | items on hold from the police, the hold period, and the transactions reported each day |
| `propertyMeasure` | measure a property on a map | the areas traced for turf, beds and hard surfaces, with their sizes for a landscape quote |
| `pumperRoute` | pumper route entry | the well or tank battery, production gauged, pressures, run time and problems noted |
| `quotesToReprice` | open quotes to reprice | each quote's total then and now, the change and what to do |
| `removalPlan` | job plan with rigging and drop zone | the tree and targets drawn, the drop zone and rigging point, crew roles and hazards |
| `renewalOffer` | renewal offer and rent increase (notice period, local cap) | current and new rent, the increase against the local cap, the notice due, and the offer |
| `riderSignature` | rider signatures | the trip, the time and place, who signed and the signature |
| `roomChecklist` | room-by-room checklist | each room's tasks ticked off, photos, and a note for the client |
| `shippingLabel` | buy a label with rates compared | the package and weight, carrier services with price and days, and the label to print |
| `soapBodyNote` | SOAP note with a body diagram | the areas of pain marked on the figure, then subjective, objective, assessment and plan |
| `specimenAccession` | accessioning | the requisition and patient, tubes scanned against the tests ordered, and labels |
| `sprinklerLayout` | sprinkler layout on the building plan | the heads at their spacing, branch lines, the cross main and coverage per head |
| `termiteGraph` | termite inspection with a graph | the structure drawn with termite activity, damage and conducive conditions marked |
| `tripPlan` | plan a trip (truck, trailer, driver, stops) | truck, trailer and driver, the stops with appointments, and whether the driver has the hours |
| `truckDeliveries` | deliveries by truck type | each delivery on a flatbed, boom or moffett with its window, job and load, for the day |
| `trussLayout` | truss design and layout | each truss at its spacing, the girders, and the truss schedule with spans and counts |
| `trustPayment` | pay an invoice from trust | the trust balance, the amount applied and the balance after |
| `waterReadings` | water readings at a visit | each test against its range, and the chemicals added |
| `wireVerification` | wire verification log | each outgoing wire with the payee, how the instructions were confirmed by phone, and by whom |
| `catchEntry` | record catch at sea | the haul, species and weights, discards, the position and time |
| `proofSelection` | proof selection | the proofs as cards, the selection against the package limit, and submit |
| `childSignOut` | sign in and out | the adult checked against the pickup list, and a signature |
| `teeSheet` | tee sheet for a day | tee times at their interval by course and nine, the players booked and open spots |
| `childCheckIn` | child check-in kiosk | find the family, tick each child for their room, print labels with a security code |
| `ratioSchedule` | staffing against ratios by room | each room's children and staff by hour against its ratio, the hours short, and the shifts |
| `reportCard` | a pet's report card | a photo, meals, potty breaks, play and naps, and the staff's note to send to the owner |
| `treeBlocks` | blocks by planting year and variety | each block with its planting year, variety, trees and the year it is ready |
| `growRoomClimate` | grow room climate over the day | temperature, humidity and CO2 against the stage targets, with alarms |
| `hivePlacements` | hive placements on growers' fields | drops on a map with hive counts, the crop and dates |
| `applicationRecord` | application record for a flight | the field, product and rate, acres, weather at application and the pilot |
| `coverRecord` | covers and pregnancy checks by mare | covers by the stallion, pregnancy checks at 14, 28 and 45 days, and the due date |
| `fieldTicket` | field ticket signed at the well | the job, rig and crew hours, items used, and the company man's signature |
| `pavingEstimate` | asphalt estimate from area and depth | areas, depth and tons of mix, base, tack and striping, with the price per area |
| `stripingLayout` | striping layout | stalls, accessible spaces with their aisles, arrows and the paint they take |
| `pourLog` | pour log with truck tickets and cylinders | each truck ticket with its arrival, slump, air and temperature, and cylinders taken |
| `cylinderBreaks` | cylinder breaks against spec | each set at 7 and 28 days, with low breaks flagged |
| `fenceLayout` | fence layout on the lot | runs with their lengths, gates, corner and line posts, and the materials it takes |
| `paintEstimate` | room-by-room estimate | surfaces in square feet, coats, gallons and labour hours, priced to a total |
| `glassOrderSheet` | glass order by opening | each unit's size, make-up, coating, tempering and spacer, sent to the fabricator |
| `pasteurizationLog` | pasteurizer log | each batch's hold temperature and time, the chart check and diversions |
| `cutSheet` | cut sheet | steaks and thickness, roasts, ground, and how it is wrapped |
| `lyeCalculator` | soap recipe with lye calculator | oils by weight, their saponification values, superfat and the water |
| `lineSheet` | wholesale line sheet | each product with a picture, SKU, case pack, wholesale and retail prices and minimums |
| `signElevation` | sign on the building elevation | sign size and height, the frontage, and allowed area |
| `originLabel` | origin and catch method labels | species, wild or farmed, catch area and lot |
| `stemReceiving` | box lots received with stem counts | each box's variety, stems counted against the invoice, and stems short or damaged |
| `equipmentAppraisal` | trade-in appraisal | model and hours, condition by area, photos, market comparables and the offer |
| `rvWalkthrough` | delivery walk-through | systems shown to the buyer one by one, items found, and signatures |
| `seaTrial` | sea trial | the boat, conditions, the checks run on the water, readings and the buyer's sign-off |
| `bikeFit` | bike fit | the rider's measurements and flexibility, the bike set up to them, and the changes made |
| `publisherReturns` | returns to publishers | titles by ISBN, quantities, credit and the authorization number |
| `buylist` | card buylist | cards brought in with condition, cash and store credit offers, and the payout |
| `vocCompliance` | VOC limits by product and region | each product's content against the limit for the category and region, and where it may not be sold |
| `scaleLabel` | scale labels | product, weight, price per pound, total, pack and sell-by dates, and a bar code |
| `purchaseLimit` | purchase limit check | what the customer bought today, the cart in each category, and what is left |
| `fabricCut` | cut from the bolt | scan the bolt, the length cut, price by the yard, and what remains on the bolt |
| `feedMix` | custom feed mix | ingredients by weight for a batch, the nutrient analysis against the target and the price |
| `houseBill` | house bill of lading | shipper, consignee, notify party, vessel and ports, the cargo with marks and weight, and terms |
| `consolidationPlan` | consolidation into a container | the shippers' cargo laid out in the box, volume and weight used |
| `roomTemps` | room temperatures and alarms | each room's temperature against its set point, alarms and the last check |
| `charterQuote` | charter quote | the trip's legs, miles and hours, driver overnight, the rate, and the total |
| `adCompliance` | airworthiness directives | each directive, how it was met, the next due by hours or date, and state |
| `weightBalance` | weight and balance by seat | each seat's passenger weight, fuel and the centre of gravity against limits |
| `fleetMap` | fleet on the map | where each vehicle is, low batteries, the zones, and counts by state |
| `haulerLoad` | load plan on the trailer | each vehicle's deck position with its drop-off, the drop order and the weight |
| `storyBudget` | story budget | stories planned for an edition, reporter, length, art, section and their state |
| `rentalQuote` | rental quote by day and week | kit lines with day and week rates, the dates, insurance and the total |
| `ctrFiling` | currency transaction reports | the person, the account, cash in and out over a day, and the filing |
| `checkCashing` | cash a check | the check, its maker and kind, the customer, the fee, and cash paid out |
| `feeBill` | fee bill by schedule | the fee from the claim's gross loss on the carrier's schedule, plus time and expenses |
| `financeAgreement` | finance agreement | policies financed, down payment, amount financed, the payment schedule |
| `submeterBilling` | submetered utility billing | readings, use, the rate and the charge for the month |
| `billboardMap` | faces on the map | each face by size and direction, what is posted and until when, and the faces open to sell |
| `surveyPlat` | survey plat | the lot with each line's bearing and distance, the corner monuments found or set, and the area |
| `docReview` | document review coding | the batch on one side, the document and its coding fields on the other |
| `calibrationCertificate` | calibration certificate | the instrument, the standards it traces to, as-found and as-left readings against tolerance |
| `wasteManifest` | manifests to the treatment plant | the generator, hauler and receiving facility, the waste and quantity, and each party's signature |
| `unitCalculator` | units for an event | guests, hours, alcohol and food give the units, handwash stations and service |
| `paneEstimate` | estimate from pane counts | a window cleaning estimate from pane counts by type and side, with ladder and screen extras, giving the price |
| `inspectionReport` | chimney inspection report | the level of inspection, each part's condition with camera notes, and the repairs advised |
| `enrollmentLottery` | enrolment lottery | applicants by grade with their preferences, seats open, the draw and the waitlist |
| `scoreTrend` | practice test scores over time | a student's practice test scores over time by section, against the goal score, with the sessions between tests |
| `outcomesReport` | job outcomes by cohort | graduates, job placements within 180 days, salaries and those still searching |
| `planOfCare` | plan of care with goals | diagnosis, measurable goals with target dates, frequency and duration, and physician signature |
| `exerciseFlowsheet` | exercise flowsheet by visit | each exercise's sets, reps and load visit by visit, so progress shows across the row |
| `therapyUnits` | timed billing units | minutes of each timed service, the total, and the units billed under the eight-minute rule |
| `footExam` | foot exam on a diagram | monofilament sites on both soles marked felt or not, with pulses, skin and the risk category |
| `lesionMap` | lesion map | each skin lesion marked on the body chart with its number, size and plan, for follow-up visits |
| `dotPhysical` | commercial driver exam | vision, hearing, blood pressure and history, and the certificate length it allows |
| `sleepStudySummary` | sleep study summary | sleep efficiency, apnea and oxygen indices, the stages through the night, and the finding |
| `cpapCompliance` | CPAP use | hours a night, nights over four hours against the 70% needed, leak and residual events |
| `trialData` | trial data by goal | each goal's trials scored correct, cued or incorrect this session, with the percent correct |
| `abaTargets` | session data by target | trials and prompt levels for each skill program, behaviour counts, and the session total |
| `drawRequisition` | requisition and tubes | the patient checked, the requisition's tests, the tubes in order of draw, labels and drop-off |
| `implantRecord` | implant record | each implant by tooth site with lot, size, insertion torque, bone graft and restoring plan |
| `fireDrillLog` | fire drills | date and shift, time to evacuate, residents who needed help and what to fix |
| `limbMeasurements` | limb measurements | side and level, circumferences at set intervals, length and skin notes |
| `corneaMeasurements` | candidacy measurements by eye | refraction, corneal thickness, keratometry and pupil size by eye, with the result |
| `substituteRequests` | substitute requests | absences by school and day, the sub assigned, and ones unfilled |
| `leadExposure` | lead exposure monitoring | air samples by area against limits, staff blood lead over time and actions due |
| `iceResurfacingLog` | resurfacing and ice depth log | each cut with the driver, water used and ice depth at set points, from the rink drawing |
| `techInspection` | technical inspection | safety items checked, weight and the sticker granted or not |
| `lapTimes` | lap times | each car's best and last laps, gap to the leader, laps run and the fastest lap |
| `menuCycle` | menu cycle | entrées, sides and the vegetarian dish by day, the week shown and its repeats |
| `barCalculator` | drink quantities from guest count | guests and hours to drinks, then bottles, kegs and ice by the guests' mix |
| `memberMinimums` | member statement with minimums | charges by outlet, the quarterly food and drink minimum and the shortfall billed |
| `stopRidership` | ridership by stop | boardings and alightings by stop and time of day, and the busiest stops |
| `rentCalculation` | rent calculation at recertification | income, deductions, adjusted income and the rent share |
| `unitInspection` | unit inspection | room by room pass, fail or inconclusive, with photos of the failures |
| `foodInspection` | food establishment inspection | violations by code with points, the score, and corrections on site |
| `inspectionChecklist` | daily airfield inspection | runways, lights, signs, wildlife and FOD, with discrepancies found |
| `treeSaleOrders` | spring tree sale orders | seedlings in bundles by species, the pickup day and payment |
| `tournamentBracket` | tournament bracket | teams by round, scores, winners moving on, and the final |
| `adasCalibration` | camera calibration after replacement | the vehicle, static or dynamic method, readings and the signed report |
| `yardageEstimate` | yardage for a piece | the parts measured, repeat and width, the yards needed and the price |
| `pianoRecord` | piano record with tunings | the instrument, pitch and humidity at every tuning, work done and when the next tuning is due |
| `bodyMeasurements` | measurements | chest, waist, seat, sleeve, inseam and more, with fit preferences and notes |
| `ceremonyScript` | ceremony script | the order of the ceremony, who speaks, the readings and vows, and the length |
| `printTemplate` | print template | a 2×6 strip of photo frames, the event text and colours, printed two to a sheet |
| `biteQuarantine` | bite report and quarantine | the victim, the animal, rabies vaccination and the quarantine dates |
| `orchardRows` | rows by variety and rootstock | each row by variety and rootstock, the trees in it and the year it was planted |
| `pressRun` | cider pressing runs | apples in by the bushel, juice out by the gallon, the yield, sugar and the treatment |
| `thcTests` | pre-harvest THC tests | sample dates, total THC against the 0.3% limit and harvest deadlines |
| `doeMilkYield` | milk yield by doe | pounds a day, days in milk, butterfat and the lactation projected to 305 days |
| `lotCloseout` | closeout by lot | head in and out, death loss, weights, daily gain, feed conversion and cost of gain |
| `sowCard` | sow cards by parity | parity, the litters she has farrowed with pigs born, stillborn and weaned, and her next service |
| `crackoutTest` | harvest lots with crack-out yield | in-shell weight, kernel percent from the sample and the buyer's price |
| `boardTakeoff` | board takeoff by room | wall and ceiling area, 4×12 sheets, waste, and the order |
| `seamPlan` | seam plan and waste | the drops off a 12 ft roll, where the seam falls, and the waste |
| `insulationCertificate` | insulation certificate | material, R-value, installed and settled depth, bags and coverage |
| `masonryTakeoff` | units and mortar from wall area | wall area less openings, brick at 6.86 a square foot, waste, mortar and sand |
| `pickPlan` | crane picks by piece and weight | the crane, its radius rings and each steel piece with its weight against the chart capacity |
| `springSizing` | opening and spring sizing | door size and weight, drum and track in, wire, length, turns and cycles out |
| `deckFraming` | framing plan | ledger, joists at 16 in on centre, the beam, posts and footings, with sizes |
| `abvRelease` | alcohol test before release | the readings, the 0.5% limit and the release decision |
| `concheRuns` | roast and conche runs | bean origin, roast, hours in the conche, cocoa percent and yield |
| `temperCurve` | temper curve | temperature through melt, cool and rework against the targets, and the test result |
| `instrumentSpec` | build spec of a commission | woods, scale and nut, finish and options, with the price and deposit |
| `kilnFiring` | kiln firing schedule | the load, the schedule by segment with rate, target and hold, and the cone and result |
| `glazeRecipes` | glaze recipes | each glaze's cone and status, and the recipe of one in parts that sum to 100 |
| `palletSpec` | pallet spec by customer | size, deck boards, stringers, heat treatment and load rating, with the board feet |
| `heatTreatLog` | heat treatment log | each kiln charge, core temperature held, the minutes and the stamp |
| `batchTicket` | batch ticket | the load, the mix, yards, batched weights against target, water added on site and signatures |
| `vinCertLabel` | certification label | maker, date, weight ratings by axle, tires and inflation, and the VIN |
| `metalLedger` | metal by weight at the bench | metal issued to the bench and returned by weight, with filings and loss on each job |
| `grainShrink` | load in with moisture and discounts | the scale weights, moisture and test weight, shrink and discounts, and net bushels |
| `binLevels` | bins by grade | grain bins drawn side by side with their fill level, grain and grade, bushels against capacity and room left |
| `grainSettlement` | settlements | loads sold on a contract, dry bushels, price, discounts, checkoff and the net paid |
| `rollOffs` | roll-offs at accounts | what each holds, how full, and the next swap |
| `pdiChecklist` | pre-delivery inspection | setup, fluids, controls, lights, the road test and sign-off |
| `sleepProfile` | sleep profile | sleep position, weight, firmness felt, heat and pain, and the models that fit |
| `lensOrder` | lens order with fit measurements | the prescription by eye, pupil distance and heights, the frame, the lens and coatings |
| `goldBuy` | buy by karat and weight | each piece by karat and weight, the melt value off spot, the offer, ID and the hold |
| `cartLoad` | cart loads | the cart drawn by shelf with what each holds, units against the order, and the tag |
| `pipelinePatrols` | segments and patrols | when each was last patrolled, what was found, and patrols due |
| `yachtCheckout` | check-out walkthrough | the boat's gear and systems checked, damage noted, fuel, and sign-off |
| `sailingResume` | skipper résumé | certifications, boats sailed by length, days in command and the waters |
| `panelLayout` | panel layout | each instrument drawn in place with its size, and the parts list |
| `stallMap` | stalls by day | who rents each stall, stalls open and unpaid, with the day's takings |
| `rollGang` | jobs ganged on a roll | each job placed on the media, the cut line, linear feet and waste |
| `playoutSchedule` | playout schedule | programs by time slot, length, producer and whether the file is in |
| `raiseProgress` | raise against target | committed against the target and maximum, investors, days left and recent commitments |
| `investorLimits` | investor limits | each investor's 12-month limit from income and net worth, used and room left |
| `principalLimit` | principal limit from age and value | age and home value, the limit factor, payoffs and set-asides, and what is left |
| `referenceNumerals` | sheets and reference numerals | each numeral, what it names, and the sheets and figures it appears on |
| `compactionTests` | compaction tests against the proctor | each test's location, dry density and moisture against the proctor, percent compaction and pass |
| `shopScoreForm` | scored shop form | arrival and wait times, questions scored yes or no, comments and receipt photo |
| `surfaceQuote` | surfaces and price per sq ft | each surface by square feet and rate, add-ons, the total and the minimum charge |
| `listHygiene` | list hygiene | records in, duplicates, moves and bad addresses removed, and pieces left to mail |
| `speedTests` | speed tests by wpm and accuracy | words per minute passed over the term, accuracy by test, and the goal |
| `skillsTest` | skills test by maneuver | encroachments, pull-ups and final position, points, and pass or fail |
| `studentPortfolio` | portfolio by subject | work samples by subject, hours and the evaluator's notes |
| `instructionDays` | days of instruction | homeschool days of instruction by month against the days the state asks for, with the days still to reach the year |
| `prenatalFlowsheet` | prenatal flowsheet | each visit's weeks, blood pressure, weight, fundal height, baby's heart rate and urine |
| `birthRecord` | birth record | time and place, Apgar scores, the baby's measurements, blood loss, placenta and who attended |
| `skinTestGrid` | skin test grid | each site with its allergen and wheal size, positives marked, and the result |
| `immunotherapyDoses` | shot build-up by vial | each dose by vial and volume, the reaction wheal and the next dose, with a rule for big reactions |
| `woundMeasurements` | wound area over time | length, width and depth, the area over time and how much it has shrunk since the start |
| `rehabSession` | session vitals and effort | each exercise's minutes and workload with heart rate, blood pressure and effort against target |
| `infusionRecord` | infusion record with rate steps | the drug and dose by weight, each rate step with its time and vital signs, and reactions |
| `birthPlan` | birth plan | where and who, comfort measures, interventions to avoid, and wishes for the baby |
| `onCallDueDates` | on call around due dates | each client's due window from 38 to 42 weeks, backups, and nights already covered |
| `behaviorLog` | behaviour log by shift | each resident's episodes, what was tried, what worked, and who was told |
| `homeCapacity` | placements by home capacity | licensed beds, children placed, ages and needs accepted, and open beds for a placement |
| `homeStudy` | home study steps | training hours, checks, references, the home inspection and the worker's report |
| `mealRoute` | routes with meals by diet | each stop in order with the meals by diet, a door note, delivered and a wellness check |
| `coreServices` | core services by deadline | each service with its deadline in days from arrival and its state |
| `windowMeasure` | window measurements | each window's width and height to the eighth inch, the mount, product and control side |
| `hintLog` | hint log during a game | time left, each puzzle solved, hints given and the outcome |
| `roomReset` | room reset | each lock set, prop back in place, clues hidden and the room photo |
| `chronoChecks` | chronograph checks | each player's marker fired over the chrono, speed against the field limit |
| `rackMap` | racks by boat size | each slot with its boat, empty slots and boats out on the water |
| `harvestRecord` | harvest records | the hunter, tag, species, sex and points, where taken, and check-in |
| `rehearsalCalls` | rehearsal calls by scene | each rehearsal by date with the scenes worked and only the actors called for them |
| `prepPar` | prep list by par | each item on hand counted, the par for the day and how much to prep |
| `specialsBoard` | specials board | the soup, blue plate, pie and drink with prices, and what has run out |
| `driverBank` | driver bank at close | starting bank, cash taken on deliveries, tips, mileage owed and cash due back |
| `doughPlan` | dough plan by forecast | balls needed by size for each day, the batch to mix and balls left over |
| `bakeList` | bake list from standing orders | a bakery's bake list made from standing wholesale orders and the café's par, by product and the oven it goes in |
| `smokerLog` | smoker loads with temperatures | pit and meat temperatures by hour on a chart, wood added, the wrap and when it came off |
| `nightAudit` | night audit | rooms sold and occupancy, room revenue and tax posted, payments by type, and the balance |
| `fleetWashVisit` | fleet units washed per visit | each unit washed by number and type, the rate, skipped units and the visit total |
| `faultCodes` | model and fault code | model and serial, the fault code shown with its meaning, likely parts and the fix |
| `ballotTracking` | mail ballot tracking | each voter's ballot sent, returned, signature checked, cured or counted, with totals |
| `roadCondition` | road condition by segment | each segment's rating on the map and in a list, the surface and the next work |
| `deviceHistoryRecord` | device history record | what was built, every step signed off, deviations and the release |
| `udiLabel` | UDI label | the GTIN, lot and expiry in text and as a barcode |
| `lawTag` | law tag | the contents by percent, the registry number, the maker and the date made |
| `makeSheet` | make sheet of a vat | milk in, culture and rennet, each step's time, temperature and pH, and the yield |
| `inciList` | ingredient list in label order | The ingredient list of a cosmetic in label order, largest first, with each ingredient's share and purpose |
| `stabilityTests` | stability tests | look, smell, pH and viscosity by week at room, warm and cold conditions |
| `hazmatSurvey` | hazardous materials survey | each material sampled, where, how much and what it held |
| `irrigationZones` | zones with heads and run times | heads in each zone, the type, flow and how long each runs |
| `boatOptions` | options by hull | the model, engine, colours and extras, with the price as built |
| `capacityPlate` | capacity plate | persons, the weight of persons, motor and gear, and the most horsepower |
| `firstArticle` | first article inspection | each drawing characteristic with its nominal, tolerance, measurement and result |
| `standMap` | stands on the map | each stand's type and age, its acres and when it is next harvested |
| `cruisePlots` | cruise plots | trees tallied by species with diameter and logs, and the board feet an acre they stand for |
| `tapLines` | taps by mainline | tubing mainlines running down to the sugarhouse, the taps on each and their vacuum |
| `boilLog` | boil log | sap in by the gallon and its sugar, syrup drawn off by grade, and gallons of sap to a gallon of syrup |
| `hiveInspections` | hive inspections | queen and eggs seen, frames of brood and honey, mites counted and the temper of the colony |
| `fleeceRecords` | fleece by animal and year | fiber diameter, weight and staple length, to pick the breeding and the yarn |
| `screenSeparations` | screens and colours per job | one per ink colour with the mesh, ink and flash, and the sizes to run |
| `allergenMatrix` | allergens by blend | Which seasoning blends contain which major allergens, and which run on shared equipment, for labels and changeovers |
| `guaranteedAnalysis` | guaranteed analysis | minimums and maximums and the calories |
| `awningMeasure` | awning measurements | width across the opening, the projection out from the wall, the drop and the valance |
| `tileLayout` | tile layout | tiles in their pattern with the cut pieces marked, and tile counted with waste |
| `compartmentLoad` | compartment loading | the product and gallons in each, the gross weight and a check against mixing |
| `loadDiagram` | load diagram | the machine on the deck, its size and the axle group weights against the permit |
| `haulManifest` | haul manifest | shipper and buyer, head and class, weights in and out, hours on the trailer and the rest stop |
| `cabShift` | shift with meter and lease | meter readings at start and end, trips and fares, the lease, fuel and what the driver keeps |
| `towMakeup` | tow make-up | each barge's number and cargo, loads and empties, and the tons in the tow |
| `carHire` | car hire | each car, where it sits, days on line, the daily rate and the charge |
| `rampMap` | aircraft on the ramp | the aircraft on each, its type, fuel orders and departures |
| `yardRows` | vehicles by row | each vehicle's spot, year and body, and which have parts on hold or are crushed next |
| `donationIntake` | donations taken in | the donor, bags and boxes by kind, the weight and a receipt |
| `tagRotation` | colour tag rotation | the colour of each week, its discount as it ages, and when it is pulled |
| `germinationTests` | germination tests | the crop and variety, test date, germination and hard seed, and the date on the tag |
| `pricePostings` | price postings | Beer prices posted to the state by brand and package, the date they take effect and the change from last posting |
| `consignorPayouts` | consignor payouts | items sold this period, price, the consignor's split, and the amount paid |
| `easLog` | emergency alert log | tests and alerts received, when each was relayed, and why one was not |
| `claimAdjudication` | claim adjudication | billed, allowed, deductible, coinsurance and what the plan pays, with remarks |
| `eobDocument` | explanation of benefits | each service, what was billed and allowed, what the plan paid and what they owe |
| `screeningOrder` | screening order | the candidate, consent, each search ordered with its status and turnaround |
| `adverseAction` | adverse action notices | the pre-notice with the report, the waiting days, then the final notice for each candidate |
| `payRegister` | pay register | each employee's hours, gross, taxes, deductions and net pay, with run totals |
| `escrowLedger` | escrow ledger | money in and out with the running balance, from earnest money to the seller's proceeds |
| `riskSurvey` | risk survey | building, protection and hazards checked on the walk, photos and recommendations |
| `acreageReport` | acreage report | fields with crop, acres, planting date and practice, totals by crop, and the deadline |
| `claimDenials` | denied claims | payer, reason code, amount, the appeal deadline and where each appeal stands |
| `familyTree` | family tree | A three-generation family tree drawn as linked boxes with names and dates, and the sources found for each person |
| `sampleChain` | chain of custody | each sample with matrix, time and analyses, and every hand-off signed |
| `domainRenewals` | renewals by expiry | registrant, expiry date, auto-renew and renewal price, with those lapsing soon first |
| `serveAttempts` | service attempts | each try with time, address and result, against the diligence rule |
| `affidavitOfService` | affidavit of service | what was served, on whom, when, where and how, a description, and the signature |
| `swissPairings` | pairings by round | boards with white and black, ratings and results, and the standings |
| `sharpsPickups` | containers by pickup | containers by size and kind, weights, the total and the clinic's signature |
| `custodyForm` | custody and control form | specimen ID, employer, reason, collection checks, seals and signatures |
| `clockHours` | clock hours by area | A cosmetology student's clock hours by area against what the licence needs, with the total and a bar chart |
| `pickupAuthorizations` | pickup authorizations | adults allowed, relation, ID on file, and anyone not allowed |
| `growthChart` | growth chart | weight by age plotted against the 5th, 50th and 95th percentile lines, with the latest measures |
| `carePlanTasks` | care plan tasks by visit | The care plan tasks for one home visit, ticked as done or refused, with time in and out and a note for the nurse |
| `houseChores` | chores by resident | each chore, who has it, the day and whether it was done and checked |
| `feedingLog` | feeding log | feeds and wet diapers by day, and a weighted feed showing milk taken |
| `goalAttainment` | goal attainment | baseline, current and target for each, the progress made, and the average across goals |
| `councilAgenda` | council agenda | meeting details, items by section with presenter and action, and when it was posted |
| `parcelMap` | parcel map | lots drawn with parcel numbers and acres along the road, and the values of each |
| `salesComparison` | sales comparison | the subject house, three adjusted comparable sales, and the indicated value |
| `propertyInventory` | property inventory | each item, where it is held, and the witnessed release |
| `safetyBriefing` | safety briefing | each rule read out, the group's count and the coach's sign-off |
| `lifeguardRotation` | lifeguard rotation | who is on each stand, who is on break and when each guard moves on |
| `banquetEventOrder` | banquet event order | the client, room and guest count, the menu by course, the timeline and the bill to date |
| `movementService` | movement service | the timing in each position before and after, the amplitude and the steps done |
| `deviceIntake` | intake and diagnostics | the device, the fault the customer reports and the bench tests, with no password kept |
| `zoningCases` | zoning cases | Zoning cases on a board by stage, from filed to the hearing and the decision, with each case's hearing date |
| `shellfishTags` | shellfish harvest tag | harvester, certification, date and time out of water, area and count |
| `leaseGear` | gear on the lease | bags and cages by grade, empty rows and the corner buoys |
| `stemHarvest` | stems cut by bed | Stems cut by bed and variety this morning, by grade and bucket, against the florist orders to fill |
| `boardShape` | board shape and dimensions | the outline, wide point, nose and tail widths, length and fin set |
| `saddleFit` | saddle fitting | the horse's withers and back measured, the rider's size, and the tree, seat and flap chosen |
| `dockLayout` | dock layout | the walkway and T-head with each piling, the boat lift and the water depth |
| `shoeingRecord` | shoeing by foot | each foot's trim, shoe size and nails, any pads, and when it is due again |
| `frameDesign` | frame design | the art, the mats and reveal, the moulding and glass, and the outside size |
| `containerPlacements` | containers by site | Portable storage containers placed at customer sites on the map, with size, days out and the next move |
| `craneLoadChart` | load chart | the most it may lift at each radius for each boom length, with the outriggers set |
| `pullSheet` | pull sheet | each item and count to load, checked off as it goes on the truck |
| `stallBoard` | stall board | each horse with its feed and turnout, and empty stalls |
| `bogMap` | bog bed map | variety and acres of each bed and where it is in the harvest |
| `trellisMap` | trellis rows | the variety strung on each row and the poles across it |
| `kilnLog` | kiln drying log | variety, depth, air temperature by hour and the moisture at the end |
| `nutrientDosing` | nutrient dosing | EC and pH before and after and the stock solutions added |
| `towerGrid` | grow towers | the crop in each and the day it is cut |
| `floodLevels` | flood levels by field | Flood depth in each rice field by day against the target, with the pumps that fill them |
| `lambingRecord` | lambing record | the jug, the lambs born with sex, weight and tag, and any help given |
| `bladeSpec` | blade specification | blade and handle lengths, grind, steel and the handle pins |
| `panelCartoon` | panel cartoon | the pieces numbered, the lead lines and the size |
| `frameGeometry` | frame geometry | the tubes, angles, stack and reach, and the wheels it carries |
| `phLog` | pH log | The pH of each acidified food batch at fill, against the limit of its scheduled process, with the meter check |
| `scheduledProcess` | scheduled process | the product, critical factors and the authority's letter |
| `dryingRoom` | drying room | racks, hours in, moisture now and when each comes out |
| `rugDesign` | rug design | border, field, medallion and corners, and the finished size |
| `hideNesting` | pieces nested on a hide | each piece placed along the backbone and the flaws to cut around |
| `orthoticPrescription` | orthotic prescription | the patient, the cast, the shell, posts and top cover |
| `bindingSpec` | binding specification | the book block, sewing, cover, finishing and the quantity |
| `moduleStations` | modules by station | each station with the modules in it and what holds them |
| `railingElevation` | railing elevation | posts, rails, pickets, height and the run |
| `barrelSpec` | barrel specification | oak, seasoning, size, toast and the head, for one cooperage order |
| `turbineLayout` | turbine layout | The turbines of a wind farm on the site plan by string, coloured by status, with the substation and road |
| `turbineAvailability` | turbine availability | Wind turbine availability by month against the contract, with the hours lost to each cause |
| `basementPlan` | basement plan | the walls, the interior drain, the sump and the cracks to repair |
| `diffuserPlan` | diffuser plan | The supply diffusers and returns on a floor plan with the airflow measured at each against design |
| `airflowReport` | airflow report | each outlet's design and measured airflow, and the unit's readings |
| `dockDoorBoard` | dock door board | the trailer at each, inbound or outbound, and its state |
| `coolerTemps` | cooler temperatures | The temperature of each specimen cooler along a courier run, against the range, with excursions flagged |
| `uldPlan` | ULD build-up | the pieces by air waybill inside the deck contour, and the weight |
| `ingateLog` | in-gate | container, chassis, seal, the trucker and booking, and damage seen at the gate |
| `cuppingScores` | cupping scores | each attribute scored, defects, the total out of 100 and notes for the lot |
| `kitchenLayout` | kitchen layout | the cook line under the hood, prep, dish and walk-in, each tagged for the schedule |
| `crossReference` | part cross reference | the OEM number and brand, the equivalent part, stock on hand and price |
| `boothMap` | booth map | the dealer in each, open booths to rent and past-due rent marked |
| `magazineLog` | magazine log | cases moved in and out by item and stand, with the net explosive weight against the limit |
| `stoneLayout` | stone layout | the die and base with sizes, the family name, both names and dates, and the epitaph |
| `wigFitting` | wig fitting | head measurements, cap size and base, hair, colour and length, and the medical letter |
| `provisionOrder` | provision order | stores by unit and quantity with prices, the total and the delivery alongside |
| `locationLibrary` | location library | the look, area, permit needed, day fee and whether the owner will rent |
| `splitSheet` | split sheet | each writer with role, rights society and share, adding to 100 %, signed by all |
| `ladderDiagram` | page ladder | every page as spreads, coloured by section and whether it is done, proofing or late |
| `towerElevation` | tower elevation | each tenant's antennas at their centreline, the dish and open mounts |
| `recoveryReport` | recovery report | the drive and its fault, what was recovered by folder and how complete, and the delivery |
| `escrowAnalysis` | escrow analysis | taxes and insurance paid from escrow, the shortage and the new monthly payment |
| `collateralInspection` | collateral inspection | equipment and stored grain counted and checked against the loan |
| `operatingLine` | operating lines | drawn and repaid by month against the limit, with what is left |
| `stackingPlan` | stacking plan | each floor drawn as a band split by tenant suite, with vacant space dashed |
| `tourBook` | tour book | the buildings on a tour with the space, asking rent, and notes for each stop |
| `cropShare` | crop share settlement | the crop sold, the landowner's and tenant's shares, shared costs and what each is owed |
| `divisionOrder` | division order | the well, the owner's decimal interest and how it is figured, to sign and return |
| `interestDeck` | interest deck | each owner, interest type and decimal, pay status, and the decimals adding to one |
| `signalFlow` | signal flow | inputs on stage through the stage box and console to mains and monitors |
| `rentalFleetBoard` | rental fleet board | each boat out, due back or ready, with the renter and time left, and today's takings |
| `priorArtMatrix` | prior art matrix | each reference against each claim element, showing which disclose it |
| `noiseContours` | noise contours | rings of falling sound level around a source on the site, and the measuring points |
| `containmentPlan` | containment plan | work rooms sealed off on the floor plan, the decon chamber and the scrubber exhaust |
| `clearanceTests` | clearance tests | spore counts by room against the outdoor sample, passed or failed |
| `sceneWorkOrder` | scene work order | the scene, the areas affected, the crew's steps, protective gear and waste |
| `wardAccounting` | ward accounting | assets at the start, money in and out, and assets at the end |
| `interpreterAssignments` | interpreter assignments | each interpreter's jobs by time, with the place and the setting |
| `visitObservation` | visit observation | who came, when, what the monitor saw, and any time the visit was stopped |
| `rangeOfMotion` | range of motion | flexion and extension in degrees against the goal |
| `lamenessExam` | lameness exam | the gait graded at each leg, flexion tests, nerve blocks and the vet's findings |
| `glucoseLog` | glucose log | fasting and after-meal readings by day against the target range |
| `simulationOrder` | simulation order | the site, position and immobilization, the scan, and the dose planned |
| `dewarMap` | dewar map | canisters in the liquid nitrogen tank, how full each is, and the nitrogen level |
| `bodyComposition` | body composition | weight, body fat and lean mass over the program |
| `symptomScores` | symptom scores | the total and severity charted down to baseline, and each symptom's rating |
| `returnToPlay` | return to play | six stages with the day each was cleared and the next step |
| `examRequests` | exam requests | the patient's room, the views ordered, priority and the tech |
| `testReadiness` | test readiness | practice scores by subject against passing, and who is ready to sit |
| `lessonRecords` | lesson records | each lesson presented to a child by area, and whether it is practised or mastered |
| `drinkPractical` | drink practical | the drinks called, each one's build checked step by step, the time and the score |
| `graffitiReports` | graffiti reports | each report pinned where it was seen, coloured new, scheduled or removed |
| `playgroupBoard` | playgroup board | dogs in each yard by size and temperament, with who needs a rest break |
| `lockerMap` | locker map | each member's locker, the vacant ones and lockers with rent past due |
| `tapBoard` | tap board | what pours on each line, its style, and how much is left in the keg |
| `discCourseMap` | course map | each hole's tee, basket and fairway with its length, around the pond |
| `courtGrid` | court grid | who has each court, open slots, lessons and the ball machine, for one day |
| `arenaMap` | arena map | the two bases, barriers, the centre tower and the wall sensors |
| `scareZones` | scare zones | each room in order, its scare level and actors |
| `bedPlantings` | bed plantings | A garden's beds on the site plan with the accessions planted in each and labels still to replace |
| `trailMap` | trail map | three trails in colour with their lengths and the numbered stations along them |
| `midwayMap` | midway map | rides, the food stands along the midway, barns, the exhibit hall and the gate |
| `bodyChart` | body chart | front and back outlines with areas to work and areas to avoid, and the pressure asked for |
| `audioWiring` | wiring diagram | battery, fuse, amplifier, head unit and speakers, with power, signal and ground runs |
| `setupSheet` | setup sheet | action, relief, nut and intonation measured before and after, strings and work done |
| `indexBook` | grantor and grantee index | every recorded document by party, with the book and page and the date |
| `scaleTests` | scale tests | test weights applied, readings against tolerance, and the seal or rejection |
| `complaintMap` | complaint map | each case where it is, coloured by status, with the inspector's list below |
| `trapCounts` | trap counts | Mosquito trap counts by week at each trap, against the action threshold, with virus test results |
| `sprayZones` | spray zones | each zone, its night and method, and the trap sites |
| `berryRows` | rows by ripeness | each row's variety and when it is ready, so pickers go to ready rows first |
| `freezeWatch` | freeze watch | block temperatures overnight against the danger line, wind machines and alerts |
| `roundupSheet` | roundup sheet | each animal through the chute with tag, sex, weight, vaccines and where it goes |
| `trayRack` | tray racks | each shelf's crop, sowing day and harvest day, and empty slots |
| `pruneProgress` | pruning progress | vines pruned against the plan, crew hours and the blocks left |
| `brixSamples` | brix samples | a block's sugar, acid and pH by sample day charted against the pick target |
| `baleStack` | bale stacks | each stack's cutting and bale count, so orders are loaded from the right stack |
| `tubeLayout` | tube layout | each tube's colour and length, blacked-out crossovers and the transformers |
| `hullLayup` | hull layup | each ply of glass or carbon with its weight and resin, and the cure |
| `deckLayout` | deck layout | hatches, cockpit, bungees and toggles placed on the deck seen from above |
| `sailPlan` | sail plan | the main and jib on the rig with their edge lengths, cloth and reefs |
| `sailMeasurements` | rig measurements | I, J, P and E, the luff and foot, and the hardware, as the sailmaker takes them |
| `waxToBronze` | wax to bronze | waxes, shells, pours, chasing and patina, by stage on a board |
| `patinaRecord` | patina record | chemicals, heat and coats in order, the wax and the colour the artist approved |
| `dieLayout` | die layout | labels across and around the web, gaps and trim, and how many fit a frame |
| `pressCheck` | press check | colour against the proof, registration, die cut and the customer's sign-off |
| `gearInspection` | gear inspection | pitch diameter, runout, tooth profile and the quality grade |
| `harnessBoard` | harness formboard | the trunk, branch lengths and connectors as laid out on the board |
| `cycleRecord` | cycle record | chamber phases, temperature and gas, the dose and release of the load |
| `ringCourses` | bin elevation | ring courses from the eave down with their gauges and the rings left |
| `anchorBolts` | anchor bolt check | bolt circle, projection, spacing and the concrete cure |
| `missionLog` | mission log | scene or transfer, lift-off and landing, the receiving hospital and the crew |
| `seatMap` | coach seat map | seats sold, held and open by row and letter, the driver, door and washroom |
| `badOrders` | bad-ordered cars | the defect, the owner's mark, the track it waits on and who repairs it |
| `repairBilling` | repair billing | each job by code with labor and material, and the total billed |
| `tripTimes` | trip times | each stop's actual arrival charted against the contract schedule, and late trips |
| `loadTickets` | load tickets | the truck, species, scaled tons and the pay to the hauler |
| `escortRoutes` | escort route | An oversize load's escort route on a plan, with each bridge, power line and turn it must clear |
| `inBondLog` | in-bond log | the importer, the goods, quantity in and out and the days left in bond |
| `bondWithdrawals` | withdrawal | the entry, the lines and quantities taken, duty owed and the customs filing |
| `standingOrderGrid` | standing order grid | each customer's usual cases by weekday, with this week's changes |
| `returnCredit` | return credit | the lines returned, condition, restocking fee and the credit |
| `shelfAudits` | shelf audit | each facing counted, out of stock and wrong tags, and the reorder |
| `bindingRelease` | binding release check | the skier's height, weight, age, type and boot sole set the DIN, then a tested release |
| `seasonLeases` | season leases | the renter, the gear, sizes, the deposit and the return date |
| `livestockTanks` | livestock tanks | each livestock tank with its species, count, days in quarantine and health |
| `seatingAssessment` | seating assessment | body measurements, posture and skin risk, transfers and the chair or scooter fitted |
| `spaSiteCheck` | site check | the pad, power, access widths and overhead clearance, ready or not |
| `deliveryPath` | delivery path | from the truck up the driveway, through the gate and to the pad |
| `chapterQc` | chapter quality check | noise floor and peaks by chapter, and the flags each chapter raised |
| `lineReview` | line review | concepts, copy, art, final and approved, with each card's state |
| `adPlacement` | ad placement | sold, proof out and open spaces by size |
| `merchantApplication` | merchant application | the business, its volume and ticket sizes, pricing and the owner |
| `scheduleOfAccounts` | schedule of accounts | the invoices sold, their debtors and amounts, the advance and reserve |
| `sellerFinancials` | seller financials | revenue and seller's discretionary earnings by year, and the add-backs |
| `submissionQueue` | submission queue | the risk, class, premium sought, the underwriter and due date |
| `bindingAuthority` | binding authority | the classes, limits and states it may bind, and what is used |
| `experienceMod` | experience mod | expected and actual losses, primary and excess, and the mod |
| `homefindingTours` | home-finding tours | each day's tour, the area and the destination agent |
| `hitchCheck` | hitch check | ball size, coupler, chains, lights and brakes, signed by the renter |
| `trailerYard` | trailer yard | each stall with its trailer and type, whether it is in, rented out or in repair |
| `scaffoldElevation` | scaffold elevation | bays, lifts with their heights, braces, planked levels and the tag |
| `scaffoldTag` | scaffold tag | green, yellow or red, who inspected it, the duty rating and the conditions of use |
| `depositionCalendar` | deposition calendar | An expert witness's depositions, trials and report deadlines on a month calendar, with the case each belongs to |
| `fundsTracing` | funds tracing | the accounts they passed through, each transfer total and what is found |
| `plantingPlan` | planting plan | trees, shrubs and perennials keyed to the plant schedule, beds and walk |
| `turningCounts` | turning movement counts | left, through and right for each approach in the peak hour |
| `signalTiming` | signal timing | each phase's green split in two rings across the cycle, with the barrier |
| `boringPlan` | boring plan | each soil boring on the site with its depth, drilled or still to drill |
| `boringLog` | boring log | layers by depth with their description, blow counts and where water was found |
| `photometricGrid` | photometric grid | foot-candles at desk height on a grid around the fixtures, low points marked |
| `grantCalendar` | grant calendar | letters of intent, full proposals and reports |
| `budgetJustification` | budget justification | each line's request, the match and the reason it is needed |
| `onCallMessages` | client messages | caller, callback number, the message and whether it was delivered |
| `messageScripts` | call script | greeting, questions to ask, what is urgent and who to page |
| `cohortTracker` | cohort tracker | modules finished, attendance and assessment pass rate charted by cohort |
| `seatAssignments` | seat assignments | each candidate at their seat with their exam, open and broken seats and the proctor desk |
| `proctorLog` | proctor log | check-ins, breaks, incidents and seat changes, each timed and tied to a seat |
| `workingLengths` | working lengths | each canal's reference point, the apex locator reading and the length used |
| `exerciseHomework` | exercise homework | each exercise with the days done and the parent's notes |
| `diveLog` | dive log | descent, time at pressure, air breaks and ascent, with the patient's tolerance |
| `chamberSchedule` | chamber schedule | each patient's treatment slot, cleaning and maintenance |
| `veinMap` | vein map | the vein segments treated, those planned and spider veins marked |
| `compressionTrial` | compression trial | stocking class, weeks worn, symptoms before and after, for the insurer |
| `holterSummary` | Holter summary | heart rate through the recording, ectopic beat counts and the patient's diary events |
| `echoWorklist` | echo worklist | patient, study, sonographer, how long it has waited and who reads it |
| `painDiary` | pain diary | daily pain and sleep scores charted, with activity and what helped each day |
| `opioidAgreement` | treatment agreement | the terms the patient accepts, the pharmacy named, and both signatures |
| `activityCalendar` | activity calendar | classes, trips, clinics and meals, coloured by kind |
| `conflictCheck` | conflict check | the applicant, the opposing parties and any match in past cases |
| `residentGoals` | resident goals | income, savings, credit and a lease, each ticked off |
| `beneficiaryBudget` | beneficiary budget | the benefit in, bills paid and spending money |
| `chalkRounds` | chalk rounds | cars marked with the time, and those now over the limit |
| `payoutLog` | payout log | each game's prize, the winning card, the winner and the witness, with tax forms over the limit |
| `claimingSlips` | claiming slip | the race and horse claimed, the price, the new owner and trainer, with funds on deposit checked |
| `targetScores` | target scores | the hits of each end drawn on the target face, with the scores by end and the running total |
| `cageGrid` | cage grid | each cage's pitch speed, who has it, teams and lessons, and open slots |
| `tableFloor` | table floor | every table with who is playing and the time on the clock, open and reserved tables |
| `tableTimers` | table timers | time on each table, the hourly rate and what the players owe so far |
| `ropesLayout` | course layout | platforms, each element between them, the zip line and which are open today |
| `lineupSheet` | lineup sheet | the order of comics, each set's length and the light, with the running time of the show |
| `tableSeating` | table seating | the stage and each table with its party and size, open and reserved tables |
| `carSpots` | car spots | two fields facing their screens, taken and open spots, the snack bar and the projection booth |
| `mealCounts` | guest counts | meals served by day charted for lunch and supper, with first-time guests and takeaways |
| `dippingCabinet` | dipping cabinet | each flavour's pan and how full it is, with pans to swap highlighted |
| `engravingProof` | engraving proof | the plaque drawn to scale with its screw holes and each line of text, for the customer to approve |
| `rugIntake` | rug intake | the tag, size, fibre and weave, its condition before cleaning and the quote |
| `gutterRun` | gutter runs | A roof drawn from above with its gutter runs, lengths and downspouts, and where the crew found a clog |
| `taxRoll` | tax roll | owner, assessed value, exemptions, the tax levied, paid to date and the balance |
| `inspectionResult` | inspection result | the permit, the inspection type, pass or fail, the corrections and the sign-off |
| `canalMap` | canal map | the main canal, its laterals and headgates, and each field's water today |
| `shakeMap` | shake schedule map | each block with its variety and acres, shaken, drying on the ground or next up |
| `storageTemps` | storage temperatures | pile temperature against the holding target charted, humidity and airflow |
| `gradeOut` | grade-out | sample weights by grade, defects and the percent of US No. 1 |
| `stillRuns` | still runs | bundles in, steam time and essential oil out for each run, with the yield by variety |
| `flightPens` | flight pens | pheasant, chukar and quail pens with the birds in each and a pen out for repair |
| `trapLines` | trap lines | each pond with its lines of traps, the lines run today and those skipped |
| `chillHours` | chill hours | hours banked charted against each variety's need and the forecast |
| `pressLog` | press log | each pressing with the grower, fruit weight, oil out, yield and free acidity |
| `smokehouseLog` | smokehouse log | internal and chamber temperatures through a batch charted, with each batch's water activity |
| `blendSheet` | blend sheet | the leaves and botanicals by weight and share for one batch, with brewing notes and cost |
| `violinBench` | bench board | instruments by build stage from plates to varnish and set-up, with the client |
| `plateTuning` | plate tuning | tap tones and plate weights for the top and back, thickness at points, against the targets |
| `benchSchedule` | bench schedule | each bench and furnace by hour, with classes, rentals and gaffer time |
| `panelNesting` | panel cutting layout | walls, roof, door and floor nested on the canvas roll, with the length used and waste |
| `trussProfile` | truss profile | chords, webs and plates of one truss with the span, pitch and overhang, and its lumber |
| `springLoadTest` | load test | load against deflection charted beside the rated rate, with each sample's rate and pass or fail |
| `crateDrawing` | crate drawing | the side panel with skid, cleats and the heat-treatment stamp, and the outside sizes |
| `hoopPlacement` | hoop placement | a shirt front with the logo in its hoop, offsets from center and shoulder |
| `stitchOut` | stitch-out sheet | the design, its thread colors in sew order with stitches, and machine settings |
| `flatPattern` | flat pattern | the blank with its bend lines, holes and sizes, and the gauge and bend deduction |
| `riderBoard` | dispatch board | jobs in columns by rider, with pickup, drop, the deadline and jobs waiting to assign |
| `truckLoadPlan` | truck load plan | each piece placed by stop so the first delivery comes off the rear door first |
| `deliveryStops` | delivery stops | customer, window, pieces, assembly and whether the customer confirmed |
| `reeferTrace` | reefer temperature trace | return air against the setpoint each hour from pickup to delivery, with doors |
| `stowagePlan` | stowage plan | each hold's cargo and tonnes filled, the holds still to load and the total stowed |
| `unitTally` | unit tally | pieces by length in one unit, with board feet worked out and the price on the tally ticket |
| `shadeLots` | shade lots | each lot's caliber, boxes on hand and held, so one job ships from a single lot |
| `colorOrder` | salon color order | tubes by shade and line with developer, priced against the salon's tier |
| `tireRackMap` | rack map | every bay's size and count on hand, with low and empty bays marked to restock |
| `paperCutDown` | cut-down sheet | press sheets nested on the parent sheet, the grain, the count out and the parents to pull |
| `baitTanks` | bait tanks | what is in each, count on hand, water temperature and oxygen, and what to reorder |
| `sizeRun` | size run | pairs on hand against pairs sold in each size, with the sizes to reorder |
| `tradeInGrading` | trade-in grading | the device, checks on screen, body, battery and lock, the grade and the offer |
| `roomMeasure` | room measure | the room plan with its carpet cuts, the seam and door, the roll width and what to order |
| `tinWall` | tin wall | every tea's tin and how full it is, with the tins to refill from the back stock |
| `fittingResults` | fitting results | carry, ball speed and spin for each club tested against the golfer's current club |
| `sheetIndex` | sheet index | every quadrangle sheet on a grid over the region, with its edition and whether it is due |
| `shotBoard` | shot board | each shot of a sequence moving from layout through animation, lighting and comp |
| `theaterBookings` | theater bookings | each title's runs, holdovers and screens held, on a calendar |
| `dishAim` | dish aim sheet | the site, the look angles for the satellite, the mount and the signal readings |
| `benefitEstimate` | benefit estimate | salary, service and multiplier, the monthly benefit and each payment form's amount |
| `drawSchedule` | draw schedule | each budget line, the inspector's percent complete, drawn and still available |
| `programLayers` | program layers | A reinsurance program's layers stacked by attachment over the retention, with each layer's limit and share placed |
| `placementSlip` | placement slip | the terms, the reinsurers' signed lines and how much is still open |
| `exchangeTimeline` | exchange timeline | the sale, the 45-day identification and 180-day closing marks, and today |
| `rateIndication` | rate indication | on-level premium and trended losses by year, the loss ratio and the change indicated |
| `boothPlan` | booth plan | storage, LED wall, meeting room, demo stations, lounge and reception |
| `pitchTracker` | pitch tracker | each pitch to a journalist moving from drafted to pitched, interested, interview and published |
| `coverageReport` | coverage report | placements by week, top-tier stories, reach and the list of articles that ran |
| `blowerDoor` | blower door result | house volume, airflow at 50 pascals, air changes an hour and the target after sealing |
| `facadeSurvey` | façade survey | A historic façade elevation with each window coloured by condition, the brick and cornice, and the repairs found |
| `beamCheck` | beam check | the span, supports and loads drawn, the moment and shear against capacity, and the result |
| `soundingsMap` | soundings map | Depth soundings across a harbor channel between its limits, with spots shallower than project depth marked |
| `radonResult` | radon test result | readings every two hours over 48 hours against the action level, the average and next step |
| `haccpPoints` | control points | each step, the hazard, its critical limit, monitoring and corrective action |
| `mediationAgenda` | session agenda | the parties, the order of joint and private sessions and the issues to settle |
| `termsSheet` | terms sheet | each term the parties agreed, who does what by when, and the signatures |
| `registerPlan` | register plan | A house floor plan with every supply register and return grille marked cleaned, still to do or blocked |
| `standRotation` | stand rotation | who sits each stand, rotations and breaks, so no stand is left empty |
| `rescueReport` | rescue report | where and when, the guard, what happened, the care given and whether EMS was called |
| `recoveryAssignments` | assignments | vehicle, last known address, agent assigned, attempts and status |
| `repoCondition` | condition report | odometer, damage by panel, keys and the personal property found inside |
| `bendTests` | bend tests | process, position, plate, face and root bend results and the inspector |
| `jurySchedule` | jury schedule | each student's instrument, accompanist and the faculty panel |
| `skillCheckoff` | skill sheet | each skill checked off when shown clean, with the coach's note |
| `procedureBoard` | procedure board | each patient's procedure, the doctor, turnover and cleaning |
| `spirometry` | spirometry | FEV1, FVC and their ratio charted, before and after a bronchodilator |
| `tympanogram` | tympanogram | compliance against ear canal pressure charted, with each ear's peak, volume and type |
| `jointCount` | joint count | tender and swollen joints marked at 16 sites, right and left |
| `pocketChart` | perio chart | each tooth as a box with probing depths at three sites a side, deep pockets in colour |
| `bloodSupply` | supply by type | units on the shelf against target, charted, and the days each type will last |
| `bloodDrives` | blood drives | host, place and booked donors on a calendar, with what each drive still needs |
| `homeStudyChecklist` | home study checklist | documents, checks, interviews and the home visit, each ticked when done |
| `buildCrews` | build day crews | crew, leader, task and size, so each house has a crew every build day |
| `sweatEquity` | sweat-equity hours | built up month by month against the hours required, by kind of work |
| `benefitClaims` | claim tracker | intake, evidence, filed, decision and appeal, with what each waits on |
| `participantDay` | participant day | groups, outings, meals and therapy |
| `puttingCourse` | course layout | each hole with its tee, cup, par and feature, and holes closed for repair |
| `partyRooms` | party rooms | each birthday party, its skaters, setup and cleanup between them |
| `preserveFields` | field map | each field's cover, the birds released and the party hunting it today |
| `domeShows` | show schedule | each show, school group and live sky talk with seats sold |
| `houseTourRoute` | tour route | the ground floor plan, the docent's path through the rooms and minutes at each stop |
| `boatLineups` | boat lineups | each shell with its rowers by seat from bow to stroke and the coxswain |
| `curlingDraw` | draw board | the teams on each sheet, the end they are playing and the score so far |
| `endScores` | end scores | points for each team end by end, the hammer and the score of the end being played |
| `courtBookings` | court bookings | court bookings, open play sessions, lessons and the courts left free |
| `fryPlan` | fry plan | dozens to fry of each variety by batch, against last week's sales, and the fryer order |
| `glampMap` | site map | bell tents and cabins with the guests in each, today's turnovers, the bathhouse and parking |
| `haulOutBoard` | haul-out board | the travel lift's hauls and launches for the day around high and low water |
| `boatYardMap` | yard map | boats on their cradles row by row with the work on each, and the travel lift slip |
| `bedSessions` | bed schedule | each client's session and minutes, bed cleaning and lamp hours |
| `lashMap` | lash map | the eye outline in five zones with the length of each zone, the style, diameter and curl |
| `fieldSchedule` | field schedule | games by field and hour, the age division and referees |
| `scaleHouseTickets` | scale tickets | each truck's gross and tare, net tons, waste type and fee, with tons by hour |
| `landfillCells` | cell map | cells closed, the working face and its fill, the cell under construction and the next one |
| `curingBarn` | curing barn | racks by variety with bulbs hung and days into the 21-day cure, and which are cured |
| `frostProtection` | frost watch | overnight field temperatures charted against the sprinkler start, and the run log |
| `uPickTally` | u-pick tally | pickers and pounds weighed out by field, with a weigh-out entry |
| `greenhouseBays` | bay map | bays with their rows of plants, the variety and the work going on in each bay |
| `flockRecord` | flock record | average weights of toms and hens by week charted against target, with feed and losses |
| `processingSlots` | processing slots | barns booked into the plant by day, with the birds in each slot |
| `fleeceGrades` | fleece grades | each blanket's micron, grade and weight, with an entry for the next fleece off the table |
| `paddockRotation` | paddock rotation | each paddock grazing, resting or shut up for hay, the mobs in it and the days |
| `peanutGrades` | load grades | sound mature kernels, splits, damage, foreign material and moisture for a load |
| `charcuterieRoom` | drying room | rails of hanging salami by lot with the piece count, day and weight loss of each |
| `weightLoss` | weight loss | percent lost day by day charted toward the target, with each lot's weights |
| `fermentLog` | ferment log | pH by day for each tank charted down to done, with the day's readings |
| `saltPans` | evaporation pans | the brine left in each pan, the days until harvest and the pan being raked |
| `bowBench` | bow bench | custom bows by stage from stave to tillering, finish and shooting in, with the client |
| `drawWeightTest` | draw weight test | draw force at each inch charted for the bows on test, with weight at 28 in and stack |
| `stopList` | stop list | the stops of each division with pitch, family and pipes, and the couplers |
| `pipeVoicing` | pipe voicing | each pipe's cut-up, toe and languid work, with an entry for the pipe on the voicing jack |
| `shedElevation` | shed elevation | walls, roof pitch, doors and windows drawn to scale with the spec |
| `boxBlank` | box blank | panels, glue flap and top and bottom flaps with cut and score lines and the sizes |
| `hoseAssembly` | hose assembly | hose, both fittings, length, crimp diameter and test pressure, with the price |
| `ovenRacks` | oven racks | carts of parts hung in the oven with the color on each cart and the cure setting |
| `cureProfile` | cure profile | oven air and part metal temperature through a run charted, and the time at cure |
| `platingLine` | tank line | each tank in order with its bath, temperature or rinse conductivity and titrations due |
| `tankTitrations` | titrations | each tank's reading against its range, the addition made and who ran it |
| `strengthGain` | strength gain | compressive strength by age charted for each mix against spec, with break tests |
| `lensJobs` | lens jobs | eyeglass jobs from received to surfacing, coating, edging and check, with the due date |
| `frameTrace` | frame trace | both lens shapes with their A and B box sizes, the bridge, the effective diameter and frame PD |
| `haulTickets` | haul tickets | material, loads and tons, with tickets to sign or dispute |
| `vehicleRuns` | vehicle runs | each van's run of pickups and drop-offs by hour, breaks and the shop |
| `waterTaxiStops` | landings map | the harbor's landings on both shores, the loop between them and the next boat at each |
| `trolleyLoop` | trolley loop | the route around downtown with its eight stops and a stop skipped for a detour |
| `fuelIslands` | fuel islands | diesel lanes under the canopy and car islands by state, with a pump down |
| `truckParking` | truck parking | each spot, carrier, trailer, arrival and departure, and who is late |
| `moveSurvey` | move survey | the piano, the stairs and turns at pickup and delivery, the crew and equipment it needs |
| `shipmentLog` | shipment log | packages by carrier and service, weight, charge and pickup state |
| `showroomLayout` | showroom layout | the product lines on display with their SKUs, new lines, the desk and entry |
| `toolCribBins` | tool crib bins | each bin's item and level against its max, with empty and low bins marked |
| `refurbGrades` | unit grading | cosmetic checks for case, screen and keys, test results and the grade it sells as |
| `crateReturns` | crate returns | crates left and picked up at each stop, the balance out and a missing count |
| `cheeseCase` | cheese case | each cheese on its shelf with milk, age and price per pound, coloured fresh, aged or long aged |
| `vendorPayouts` | maker payouts | each consigning maker's items sold, sales, the shop's share and the payout due |
| `waterTestDose` | water test | the sample's readings against range and the chemicals to add for the volume |
| `ventingLayout` | venting layout | stove pipe, ceiling box and chimney through the roof with clearances and heights |
| `issuePlan` | issue plan | each issue with its lead story, sponsor slot and the pieces still to file |
| `captionQueue` | caption queue | each job by due time with its captioner, media length, turnaround and state |
| `boothSessions` | booth sessions | each booth's bookings with talent, client, engineer and the kind of session |
| `fontLicenses` | licenses | each licensee by family, license type, seats or pageviews and renewal |
| `serverRack` | rack elevation | each server, switch and UPS in its slot, the CPU load of each server and the free U |
| `spliceMap` | splice map | splice closures along the feeder from the hub, the fiber count at each and its splicing state |
| `taxCaseBoard` | case board | each client's case moving from intake through filing, negotiation and resolution |
| `estateBinder` | estate binder | each document in it with its date, where the original is kept and whether it is signed |
| `floodZoneMap` | flood map | the lot and its building over the flood zone bands, with the base flood elevation |
| `floodCertificate` | flood certificate | the property, map panel, flood zone, and whether insurance is required |
| `planPayments` | plan payments | what each class of creditor gets over the plan and what it has received so far |
| `parentingCalendar` | parenting calendar | which parent has the children each day, exchanges and holiday time |
| `listingShotList` | shot list | each shot to take, ticked when done, with twilight and drone shots |
| `rentalFleetStatus` | fleet status | units out with patients, cleaning, ready to go and in repair, by type |
| `roomStaging` | room staging | each rented piece placed in the room with its inventory tag, for setting up and pulling the job |
| `parcelLayers` | parcel layers | parcels by APN, the zoning line, wetland, utility easement and road, each one switchable |
| `adaFindings` | findings | each barrier by location with the measurement, the standard, priority and fix |
| `rampSlope` | ramp check | the ramp in section with rise, run, slope and landings measured against the limit |
| `treeSurvey` | tree survey | each tree on the lot by tag with its canopy, species, trunk diameter and condition |
| `taskSuccess` | task success | how many participants finished each task, the mean time and the errors |
| `keyBoard` | key board | each hook with its ticket, the cars parked, being brought up or with a runner, and free hooks |
| `screeningReport` | screening report | identity, income to rent, rental history, records found and a recommendation |
| `lightPlan` | light plan | each run along the roof, gutter and windows with its length, bulbs and outlet |
| `takedownSchedule` | takedown schedule | each house, the crew and the hours booked |
| `stickLog` | stick log | each venipuncture and capillary stick, the site, success and the signer |
| `rangeLayout` | range layout | the cone weave, U-turn box, return lane and stop line, and each rider's result |
| `openWaterSkills` | open water skills | mask clearing, regulator recovery, buoyancy and ascents, ticked when shown |
| `studioRotation` | studio rotation | which class has the clay, print, paint and drawing studios each hour |
| `dailySheet` | daily sheet | meals eaten, nap, diapers or potty, mood, activities and what to bring |
| `voidingDiary` | bladder diary | how often a patient voided, the volume and leaks each day, charted, with the day's entries |
| `seizureLog` | seizure log | each event with its type, length and possible trigger, and seizures by month |
| `procedureQuote` | procedure quote | surgeon and facility fees, anesthesia, garments, the deposit and what is included |
| `prenatalFlow` | prenatal flow sheet | each visit's week, weight, blood pressure, fundal height and fetal heart rate, weight charted |
| `dentureCases` | denture cases | impressions, bite, wax try-in, processing and delivery, with each patient's next step |
| `placementBoard` | placement board | job ready, applying, interviewing, offered and placed, with each next step |
| `jumpLoads` | jump loads | each load by aircraft and call time with its jumpers, their exit weights and slots left |
| `ziplineCourse` | zip course | the platforms and the lines between them with each line's length and whether it is running |
| `triCourse` | course map | the swim triangle with its buoys, the transition, the bike loop and the run |
| `weighIns` | weigh-ins | each boat's fish, bag weight and big fish, the standings and a chart of the bags |
| `boardMovement` | movement | the tables with the pairs at each and the boards in play, and who moves where |
| `boardScores` | board scores | each table's contract, declarer, tricks and score for one board, and entering a result |
| `karaokeRooms` | room bookings | each party's booking, its size and the cleaning between them |
| `brothBatches` | broth batches | the broth, when it started, hours simmered and bowls left in each |
| `agingCabinet` | aging cabinet | the cuts on each shelf with the days they have hung, and which are ready to portion |
| `housekeepingBoard` | housekeeping board | rooms due service today by housekeeper and their state |
| `clockBench` | clock bench | each clock from teardown through cleaning and repair to testing on the rack |
| `cartFleet` | cart fleet | carts by battery health and service due, the carts down and the service plan |
| `catSuiteBoard` | suite board | each suite with the cat staying, the owner, checkout and care notes, and open suites |
| `washStations` | wash stations | each booking with the dog, the full-service groom slots and cleaning |
| `unitHeadcount` | unit headcount | A detention center's headcount by housing unit against rated capacity, units over capacity and the last count time |
| `mooringField` | mooring field | each mooring in its row, the ones assigned, vacant or with an overdue permit, and the fairway |
| `stopRouteMap` | stops map | the day's stops in order on the town's streets with the time the van is at each |
| `hutchRows` | hutch rows | two rows of hutches with each doe or buck, breed and whether she has kits, is due, bred or open |
| `kindlingDates` | kindling dates | nest box days, palpation checks, kindling and weaning by doe and hutch |
| `shadeBeds` | shade beds | each bed's planting year, age, plants and what is due this season |
| `tobaccoBarnTiers` | barn tiers | tiers of hung sticks with the curing stage of each and the barn temperature |
| `leafGrades` | leaf grades | bundles and pounds by stalk position and color, with an entry for the next bundle |
| `recipientSync` | recipient sync | device in and out, prostaglandin, heat check and transfer days for each group |
| `spawnShelves` | spawn shelves | racks of grain and sawdust spawn bags by culture and day, with ready and contaminated bags |
| `logCourses` | wall courses | logs set, the course being set and those to come, with door and window cuts |
| `logHomeStages` | build stages | homes by stage from log yard to wall raising, roof, chinking and finish |
| `postLayout` | post layout | posts on centers around the plan, the slider, walk door and overhead door openings |
| `poleBarnQuote` | barn quote | size, posts, doors, roof and siding, with the price per square foot and total |
| `stairSection` | stair section | rise split into risers, treads and run, the stringer and the headroom under the floor above |
| `slabMoistureTest` | moisture test | calcium chloride and RH probe readings by spot against the coating limits |
| `boreProfile` | bore profile | depth at each rod, the utility crossed and the clearance over it |
| `towerAntennaStack` | tower elevation | antennas and dishes at their heights by tenant, with an install in progress marked |
| `climbChecklist` | climb checklist | rescue plan, harness and lanyard checks, RF exposure and the crew sign-off before climbing |
| `kilnCarSetting` | kiln car setting | stacks of brick set course by course on the car, the product of each stack and the count |
| `firingCurve` | firing curve | car temperature by hour against the target through heat-up, soak and cool-down |
| `smokerRacks` | smoker racks | trucks of racks with the lot and pieces on each, and the rack holding the probe |
| `smokeTemperatures` | smoke temperatures | chamber and fish internal temperature charted against the 145 °F hold |
| `moromiReadings` | mash readings | Baume falling and alcohol rising by day, toward pressing |
| `toyCutList` | toy cut list | the toy's parts nested on the boards they come from, with sizes and the offcut |
| `toyFinishStages` | finish stages | toys by stage from sanding to oil, drying and packing, with the batch |
| `guideSpacing` | guide spacing | each guide's distance from the tip and its ring size along the blank, with grip and seat |
| `headFitting` | head fitting | head size, shape and how the hat should sit, with the block chosen |
| `hatBlockingStages` | blocking stages | hats by stage from blocking and drying to brim, trim and fitting |
| `footTracing` | foot tracing | both feet outlined standing, with length, ball width and heel width of each |
| `bootBench` | boot bench | boots by stage from last and pattern to lasting, welting, soling and finish |
| `flowAndOutput` | flow and output | river flow and plant kilowatts by day, with energy for the week and spill days |
| `penstockProfile` | penstock profile | intake, penstock down the slope, powerhouse and turbine elevations and the gross head |
| `hairColorWall` | color wall | each shade by family with tubes on hand, low and sold-out shades marked |
| `runnerFitSession` | fit session | the runner's miles and goals, gait notes, the shoes tried and the pair chosen |
| `footPressureScan` | foot scan | both feet with pressure by zone and the peak, to guide the shoe fit |
| `saddleFittings` | saddle fittings | each fitter's barn visits and in-shop fittings by hour |
| `stockBinWall` | bead wall | each color by bead size with tubes left, empty and low bins marked for reorder |
| `beadClasses` | class calendar | beading, stringing and wire classes and open bead nights |
| `rugStock` | rug stock | each rug by style, origin, size and fiber with its price and whether it is out on trial |
| `rugHomeTrials` | home trials | rug, customer, out and due dates, value and whether it was kept or is overdue |
| `homeSalesLot` | sales lot | lots either side of the lane with each home's model and state, and the office |
| `modelFloorPlan` | floor plan | the rooms along its length with their sizes, the front door and dimensions |
| `dispenserLevels` | dispenser levels | each gravity bin's fill level, with bins to refill from the back marked |
| `refillSales` | refill sales | each container's tare, the product filled, gross and net weight and the price |
| `cookingDemos` | demo classes | each class by kitchen and hour with the instructor |
| `lakeHops` | lake hops | the base and the lakes it serves with flying minutes on each leg of the loop |
| `weightAndBalance` | weight and balance | weights at each station, the total and the CG on the arm scale inside its envelope |
| `launchSites` | launch sites | each field with this morning's wind and arrow, and go, hold or no-go |
| `horseWorkHours` | horse hours | Carriage horses' working hours this week against each horse's limit, with horses at their limit rested |
| `carriageRoute` | carriage route | the loop from the stand past four sights, with the horses' water stop |
| `sightingChart` | sighting chart | the boat's track off the point and each sighting with its species and time |
| `speciesTally` | species tally | animals counted and trips they were seen on, charted by species |
| `gallonsDelivered` | gallons delivered | each fleet yard, truck, units fueled, gallons and charge |
| `containerTracker` | container tracker | each box, port of loading, goods, sailed and due dates and where it is now |
| `eggGradeResults` | grading results | dozens graded by size, checks and rejects, charted by size for each farm |
| `eggPalletPack` | pallet pack | five layers of cases by grade and size, with the count of cases in each size |
| `memoGoods` | memo goods | memo, store, pieces, value, sent and due dates, and what is overdue |
| `jewelryLineSheet` | line sheet | each piece with its style number, metal, wholesale and suggested retail price |
| `baleYard` | bale yard | rows of 1,000 lb bales by grade with the count and weight of each row |
| `sortStations` | sort stations | pounds sorted into cream, mixed, rags and shoes, charted by station |
| `skateSetupBuilder` | setup builder | deck, trucks, wheels, bearings and grip chosen for a complete with its price |
| `gameComponentSheet` | component sheet | each token, tile and marker laid out on the die-cut sheet with the counts per kind |
| `gamePrintRun` | print run | each component of the game from files through proofs, printing and packing |
| `cueBrowser` | cue browser | each cue by mood, tempo, length, genre and composer |
| `scanBatches` | scan batches | each client's boxes moving through prep, scanning, quality check and return |
| `scanPageCounts` | page counts | pages prepped against pages scanned, with the week's totals |
| `lienRedemptions` | redemptions | liens redeemed and the interest received, with the totals for the half year |
| `rvSpaceMap` | space map | each space by row and length, rented, open, held or past due, along the aisle |
| `inflatableDeliveries` | weekend deliveries | each unit's drop-off and pickup by crew, address and time |
| `inflatableSetup` | setup checklist | site, anchoring, blower and the safety talk, ticked by the crew at each drop-off |
| `bikesOut` | bikes out | bikes out, ready, being cleaned and in repair, by kind of bike |
| `bikeReturnCheck` | return check | the bike, its condition point by point, damage noted and any charge |
| `huntingTractMap` | tract map | the boundary, access road, parking, food plots and each stand with its kind |
| `treatmentTimeline` | treatment timeline | each visit, test and therapy session by date and provider |
| `benefitsChecklist` | benefits checklist | the papers to gather for a long-term care application, ticked as they come in |
| `modelSiteBase` | model base | contours, the new and existing buildings, trees kept or removed and the street |
| `failureSiteSketch` | site sketch | the column grid, the collapsed bay and each numbered evidence tag |
| `delineationMap` | delineation map | the parcel, the flagged wetland boundary and each data plot in upland and wetland |
| `wetlandPlotForm` | plot data form | the plot, its vegetation, soil and hydrology indicators and whether it is wetland |
| `testPitGrid` | test pit grid | every pit by row and column, positive, negative or not dug, and the provisional site boundary |
| `reserveFundingPlan` | funding plan | the projected reserve balance against fully funded over thirty years, every five years |
| `recoveryClassSplit` | class split | a building's depreciable basis by recovery class, with what falls in each class |
| `analyteResults` | results against limits | each analyte's result as a share of its limit, with the ones at or over it |
| `vetVisitRecord` | visit record | the client and patient, what was found and done on the farm or at home, and the charges |
| `teardownStations` | teardown stations | each station, the worker on it and the units waiting there, from intake to steel and wood |
| `mattressMaterials` | material out | pounds of steel, wood, foam and fiber sold and share kept from landfill |
| `commoditySales` | commodity sales | pounds, price a pound and revenue for boards, copper, drives, aluminum and steel |
| `pumpOutManifest` | pump-out manifest | the restaurant, trap, gallons pumped, condition, disposal site and both signatures |
| `barrierTreatment` | treatment record | the yard, the weather, areas treated, the product used and the technician |
| `fingerprintAppointments` | print appointments | each applicant's time and the reason, such as licensing or adoption |
| `barberStudentHours` | student hours | theory, practical and clinic floor, charted by student |
| `clinicFloorChairs` | clinic floor | eight chairs with the student, the client's service and whether the chair is open |
| `groomSkillSignoffs` | skill sign-offs | bathing, drying, clipper work, scissoring and breed trims, signed by an instructor |
| `practiceDogs` | practice dogs | each dog, its owner's service and the student grooming |
| `hvacLabStations` | lab stations | each trainer unit, the team on it and the task, with faults set and units down |
| `qualificationScores` | qualification scores | each student's target score by stage against the pass mark |
| `droneCourseField` | practice field | the figure eight, the box with corner cones, the pad and the pilot line, with maneuvers |
| `stemSessionRooms` | session rooms | robotics, coding and science sessions with the age group and the instructor |
| `robotBuilds` | robot builds | design, build, wiring, code and test, with each team's next step |
| `primaryToothChart` | primary tooth chart | A child's chart of the 20 primary teeth, lettered A to T in two arches, with caries, fillings and teeth lost |
| `naturopathIntake` | patient intake | contact, reason for the visit, current medicines, allergies and lifestyle |
| `loungeChairs` | lounge chairs | who is in each chair, when the session ends, and chairs open or being cleaned |
| `graftZones` | graft zones | the scalp from above with the hairline, mid-scalp and crown zones and grafts in each |
| `graftFollowUps` | follow-up visits | next-day checks, suture removal and growth photos by patient |
| `readingLevelGains` | level gains | Adult literacy learners' reading levels at intake and now, charted by learner, with tutoring hours and the average gain |
| `hearingDates` | court dates | review hearings, permanency hearings and reports due |
| `furnitureFloor` | warehouse floor | beds, mattresses, sofas, tables, dressers and kitchen kits, with stock |
| `furnitureAppointments` | client appointments | each family's time to choose furniture, with the referring agency |
| `smashSessions` | room sessions | each party's session, the crate of breakables chosen and the sweep-up |
| `tubingLanes` | lane status | the start deck, each lane open, grooming or closed, the runout and the carpet lift |
| `tubingSessions` | session tickets | Snow tubing session tickets sold against capacity for a weekend, charted by session, with sellouts marked |
| `ringSchedule` | ring schedule | the breeds judged in each ring by time, with the judge and the groups |
| `emergenceCase` | emergence case | the pupae on each species' rod and how many have emerged so far |
| `payPondMap` | pond map | each pond with the fish stocked last and when, the docks, the bait shop and the scale |
| `catchWeighOut` | catch weigh-out | an angler's fish by kind weighed at the scale and the price per pound to pay |
| `pearlBatches` | pearl batches | when each was cooked, its hold time left and when it must be tossed |
| `drinkQueue` | drink queue | each order from taken through shaking and sealing to picked up |
| `oysterMenuBoard` | oyster board | today's oysters with their harvest area, a tasting note and the price of each |
| `dimSumCarts` | cart floor | the tables with their guests, the kitchen, the cart aisle and where each cart is now |
| `tableStampCards` | table cards | dishes taken from the carts stamped by size, the count of each and the bill |
| `cottageMap` | cottage map | the cottages around the lake, booked or open for the week, with the beach and office |
| `summerWeeks` | summer weeks | each family's Saturday-to-Saturday stay and the turnover cleans |
| `dollRepairWard` | repair ward | each doll from admitted through restringing, repair and finish to going home |
| `outboardServiceBoard` | motor service | each motor from checked in through diagnosis and repair to the test tank |
| `winterizingChecklist` | winterizing | fogging, fuel stabilizer, lower unit oil, water pump and storage |
| `waterReadingsChart` | water readings | ammonia, nitrite, nitrate and pH, charted and in a table |
| `floatRoomSessions` | float rooms | each float booked, the clean and filter cycle between, and open times |
| `meadowPlots` | meadow plots | each row's plots occupied with a stone marker, reserved or open, and the path |
| `intermentRecord` | interment record | the person, the plot, the shroud or casket, the marker and the GPS point |
| `unitStatusMap` | unit map | each fire and ambulance unit on the streets by status, and the active call |
| `infestationMap` | infestation map | noxious weed patches by species and size, which were treated, along the roads |
| `quailBrooderPens` | brooder pens | chicks in each pen by hatch week, their age and heat-lamp setting, and pens ready to move out |
| `quailHatchRates` | hatch rates | fertility of the eggs set and the hatch of fertile eggs, charted setting by setting |
| `velvetAntlerHarvest` | velvet harvest | antler type, cut weight and grade, with a form to record the next cut |
| `shrimpRaceways` | raceway tanks | stocking date, days in, shrimp count and average weight of each tank |
| `wildRiceBeds` | lake beds | each bed's ripeness from green to ready and harvested, with the landings ricers use |
| `greenRiceBuys` | green rice buys | each canoe's bed and pounds at the day's price, with the payout |
| `sorghumEvaporator` | evaporator pan | baffled channels from juice inlet to syrup draw-off with the Brix in each |
| `sorghumBrix` | juice brix | Sorghum juice and finished syrup Brix by cook, charted against the 74 °Bx finish |
| `canoeStations` | hull stations | stem molds and stations on 12 in centers with depth, set and to set |
| `gunsmithJobs` | bench jobs | repairs and builds from intake through work, test fire and pickup |
| `barrelMeasurements` | barrel measurements | bore and groove, headspace gauges, length and muzzle readings |
| `mosaicCartoon` | mosaic cartoon | color zones with their area and tesserae counts for a commissioned panel |
| `mosaicCommissions` | commissions | from design and cartoon to cutting, setting, grouting and install |
| `letterpressForm` | press form | the lines of type, furniture around them and the quoins |
| `letterpressTicket` | job ticket | piece, quantity, stock and ink, the press run and the price |
| `castingPattern` | pattern drawing | the finished casting inside the pattern, with shrink, draft and machining allowances |
| `pcbPlacement` | board placement | parts by reference designator, fiducials, and parts left for hand soldering |
| `reflowProfile` | reflow profile | board temperature against the target through preheat, soak, reflow and cool-down |
| `saunaPlan` | sauna plan | upper and lower benches, the heater with its clearance to wood, the door and seats |
| `playgroundFallZones` | fall zones | use zones around each piece, the swing zone front and back, and obstructions |
| `playgroundAudit` | safety audit | surfacing depth, use zones, entrapment, hardware and signs, with the inspector's sign-off |
| `seawallSection` | wall section | sheet pile, cap, tie-rod and deadman, with tide levels, mudline and pile embedment |
| `tideWorkWindows` | tide windows | daylight lows to work the toe, short and closed days, deliveries and inspections |
| `cleanroomLayout` | room classes | rooms by ISO class and room pressure cascading from the fill room out to the corridor |
| `particleCounts` | particle counts | 0.5 µm counts by room against the ISO class limit |
| `foamTakeoff` | foam takeoff | areas by assembly with foam type and thickness, board feet and sets needed |
| `foamThicknessCheck` | thickness checks | target against probe depth, with low spots to touch up |
| `sidingElevation` | wall elevations | the wall and gable with door, garage and window openings, net area and squares |
| `tanningDrums` | drum stages | hide lots by stage from soak and liming to tanning, retan and dyeing, and setting out |
| `bellProfile` | bell profile | lip, sound bow, waist, shoulder and crown, with diameter, height and thickness |
| `bellPartials` | tuning partials | hum, prime, tierce, quint and nominal in cents from ideal, before and after tuning |
| `coinGrading` | coin grading | each coin with its grade, value at that grade and the offer, with a coin to add |
| `stampAlbumPage` | album page | the spaces of a definitive set, the stamps in place with catalog value and spaces still wanted |
| `stampApprovals` | approval books | who has each book, its stamps and value, and books due or overdue |
| `reptileRack` | enclosure rack | each animal's warm side and humidity against its range, with the ones off range marked |
| `reptileFeeding` | feeding log | each animal's meal this morning and whether it ate, with refusals to watch |
| `fishIceCase` | ice case | the trays left to right with price per pound and pounds left, low trays marked |
| `honorBoxTally` | honor box tally | put out, left, sold and owed by crop against the cash counted |
| `kiteFrame` | kite frame | a diamond kite's spine, spar, sail and tow point with dimensions and its build list |
| `flyBins` | fly bins | four families of patterns by hook size with the flies in each bin, empty and low bins marked |
| `riverFlowReport` | river report | flows on two rivers this week, charted by day, with the fishing call for each |
| `wigOrders` | wig orders | wigs from ordered through making, styling and fitting to picked up |
| `scrubEmbroideryProof` | embroidery proof | the logo and name placed on the top with their measurements and the threads to use |
| `trophyPlateLayout` | plate layout | the engraved lines on a brass plate at size with the margin and the plate's dimensions |
| `horseTrailerPlan` | trailer floor plan | a three-horse slant load with its tack room, doors, ramp and outside dimensions |
| `forkliftLoadChart` | load chart | rated capacity by load center at two lift heights, charted, with a load to check |
| `truckSpecSheet` | spec sheet | engine, transmission, axles, mileage, condition and price for a buyer |
| `truckRecon` | recon stages | trucks from inspection through repairs and detail to front line |
| `horseVanStalls` | van stalls | each horse in its stall colored by the stop it comes off at, with the empty stalls |
| `haulStops` | haul stops | the barns from pickup to delivery with miles on each leg and horses on and off |
| `placardCheck` | placard check | placards on four sides, the papers, the driver's checks and sign-off |
| `hazmatShippingPaper` | shipping paper | shipper, consignee, each entry's UN number, class, packing group and quantity |
| `boatTrailerLoad` | trailer load | beam and loaded height against the legal width and height limits |
| `exportCrateDrawing` | crate drawing | skid, floor and sheathing around the machine with its clearances and sizes |
| `crateQuote` | crate quote | the item's size and weight, crate type and options, with lumber, labor and the price |
| `oilDegreeDays` | degree days | heating degree days and deliveries by day, and accounts due by K-factor |
| `mailboxWall` | mailbox wall | each box by number, open boxes, parcels waiting and rent due |
| `cardFoldLayout` | card layout | back and front panels, the fold, bleed and safe areas, and the trim size |
| `engravingQueue` | engraving queue | scores from manuscript through engraving, proofing and the composer's approval |
| `foleyPits` | stage pits | the surface pits for footsteps, gravel to water, with their depth and any pit being refilled |
| `auditionSlots` | audition slots | each actor by role and room, in person or on tape, with callbacks marked |
| `giftRangeChart` | gift chart | each gift level, gifts and prospects needed, and gifts secured against the goal |
| `campaignMilestones` | campaign milestones | board asks, donor visits, the case statement and the quiet phase total |
| `focusRoomSetup` | room setup | the table with respondent and moderator seats, mic, camera, one-way mirror and viewing room |
| `recruitScreener` | recruit screener | the caller's questions with the answers that qualify or terminate a respondent |
| `valuationBridge` | value bridge | debt, cash, working capital and deferred capex, step by step |
| `catalogEarnings` | catalog earnings | each catalog held by source, performance, mechanical, sync and streaming |
| `taxNoticeTracker` | notice tracker | each client's IRS or state notice, the amount, the reply deadline and next step |
| `installmentPlanCalc` | installment plan | the balance, penalties and interest, the monthly payment and the months to pay |
| `apostilleOrder` | order intake | the client, the country, each document and its kind, speed and the fee |
| `trademarkDocket` | deadline docket | office action replies, statements of use, renewals and oppositions by mark |
| `markClearance` | mark clearance | marks found like the new one, their class and status, and the risk each poses |
| `towerRentLadder` | rent ladder | rent by year with its escalator, rent left on the term and the buyout offer |
| `leasedTowerSites` | lease sites | each landowner's tower with its lease state, offer under review or renewal due |
| `hangarRow` | hangar row | each unit by tenant and aircraft, nose in from alternate taxilanes, let, vacant or past due |
| `soilNutrientReport` | nutrient report | each field's pH, organic matter, phosphorus and potassium with the lime and fertilizer advised |
| `fireAssayBatch` | assay batch | each crucible's sample and charge weight with the gold bead weight and grade worked out |
| `assayCertificate` | assay certificate | each ore sample's gold and silver by fire assay, the method, limits and the assayer's sign-off |
| `timeshareWeeks` | owned weeks | each owner's week on the calendar, listed, under contract or sold |
| `timeshareListing` | listing sheet | the resort, unit, week, use, fees and asking price, ready to send to buyers |
| `taxAppealTracker` | appeal tracker | the assessed value, the value argued, the hearing date and the next step |
| `assessedValueCompare` | assessment comparison | the subject's assessed value per square foot against comparables, and the value to argue |
| `subtitleQueue` | language queue | episodes from translation through timing, QC and delivery |
| `pollQuotas` | sample quotas | interviews completed by age group against the quota, with groups short or over |
| `pollCallShifts` | call shifts | interviewer teams by station block, with the evening cell phone shift |
| `birdNettingPlan` | netting plan | spikes on the parapet, ledges and sign, and netting under the dock canopy |
| `sweepDebrisLog` | debris log | cubic yards and pounds from each lot, with what was in it |
| `ventAirflowReadings` | airflow readings | Dryer vent airflow before and after cleaning, in feet a minute, with the vent length and lint removed |
| `panelArrayCleaning` | array map | cleaned, still to clean, or cracked and skipped |
| `cleaningOutputGain` | output gain | kWh the day before and the day after and the gain |
| `cleanoutRooms` | room progress | not started, sorting, hauling and done, with the crew's note on each |
| `nannyPlacementSteps` | placement checklist | background check, references, trial day, work agreement and payroll |
| `poleClimbLog` | climb log | the pole, height, skill practiced and the instructor's pass or repeat |
| `poleYard` | pole yard | each training pole by height, the student climbing it and poles tagged out |
| `culinaryPracticals` | practical scores | mise en place, technique, taste and plating out of 10, with the total |
| `kitchenStations` | kitchen stations | twelve stations with the student and task, around the chef's demo table |
| `eslPlacement` | placement test | listening, reading, writing and speaking, and the level placed |
| `curfewLog` | curfew log | each resident's sign-in time against curfew, with late returns and passes noted |
| `pantryShelves` | pantry shelves | cases on each shelf, with units running low flagged for donors |
| `pantryVisits` | household visits | household size, town, what was given and first visits |
| `handSplintMeasure` | splint measurements | wrist, palm, hand length and thumb |
| `gripStrengthChart` | grip strength | Grip strength by therapy visit for the injured hand against the other hand, with the share of normal regained |
| `residualLimbMeasure` | limb measurements | A below-knee residual limb with circumferences every 4 cm from the patellar tendon, today against the last fitting |
| `prostheticFittings` | fitting stages | cast, check socket, fabrication, fitting and follow-up |
| `cornealMap` | corneal map | thickness by ring, the thinnest point and the bed left |
| `familyPedigree` | family pedigree | who has the condition, who has died, and the proband |
| `limbVolumeChart` | limb volume | Arm volume by lymphedema clinic visit, the affected arm against the other, with the excess volume falling |
| `mohsStageMap` | lesion map | the lesion, stage 1 in quadrants with the positive margin, the stage 2 wedge and the final defect |
| `nurseAssignmentBoard` | assignment board | submitted, interviewing, offer, credentialing and on assignment |
| `pinballFloor` | machine floor | each machine along the walls with its plays since opening, up, down or waiting on parts |
| `dragTimeSlips` | time slips | reaction time, 60 ft, 330 ft, eighth and quarter mile times and speeds against the dial-in |
| `dragElapsedTimes` | elapsed times | Elapsed times by round for the cars in a drag strip bracket, charted against their dial-ins, with breakouts marked |
| `dogParkYards` | park yards | small dogs, large dogs and agility, with the double gates, water and dogs in each |
| `pettingBarns` | animal barns | each pen with its animals, the outdoor paddocks and the hand-wash stations |
| `farmSchoolVisits` | school visits | each class with its grade and size in the barns, the hayride and lunch |
| `orchestraSeating` | seating chart | chairs on arcs around the podium, colored by section, with players per section |
| `orchestraRehearsals` | rehearsal plan | full orchestra, sectionals by room and the pieces run |
| `jazzTables` | table map | the stage, the bar and each table seated, reserved for a later set or open |
| `jazzSetTimes` | set times | each band's sets, sound check and the late jam, for one week |
| `salsaBarWells` | salsa bar | each well in the counter filled to its level, with the refill line and the wells below it |
| `tortillaCounts` | tortilla counts | A taqueria's tortillas pressed and sold by hour, charted, with the waste and the hours that ran short |
| `hotDogCartSpots` | cart spots | where the cart stands on which days, with the commissary where it parks at night |
| `cartDailyTally` | daily tally | what was loaded, what came back, the items sold, cash and card, and the spot |
| `supperSeatings` | seatings | each table's party with size and the relish tray, by dining room |
| `fishFryCounts` | fish fry counts | A supper club's Friday fish fry plates by fish over six weeks, charted, to order the fish for next Friday |
| `treehouseMap` | site map | the woods, creek and trail, and each treehouse booked, open or closed for its check |
| `houseboatDock` | dock slips | each slip off the walkway with its boat in, out on the lake until its return, or being cleaned |
| `houseboatCheckout` | checkout | the walk-through of the boat, the fuel and holding tank, damage and the deposit back |
| `hookTimingCheck` | timing check | needle bar rise, hook to needle clearance, needle height and tension against spec |
| `repairQueueBoard` | repair queue | machines checked in, waiting on parts, on the bench and ready for pickup |
| `ringResize` | ring sizing | the ring's metal and size now and wanted, the metal to add or take out, and the price |
| `browMapping` | brow map | start, arch and tail found from the nose wing, pupil and eye corner, with the lengths in mm |
| `historyWalkTour` | walking tour | the old town's streets and the numbered stops along the route, with each year |
| `easementMap` | easement map | the conserved parcels with their acres, those pending, along the creek and road |
| `easementMonitoring` | monitoring visit | the parcel, the walk, what was seen against the terms, and photos |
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
| `skidSpeed` | speed from skid | skid length, the surface's drag factor and braking efficiency give the minimum speed in mph |
| `siteForecast` | site forecast | temperature, wind and rain chance by hour, with hours that break its limits |
| `corneaEvaluation` | tissue evaluation | cell density, slit lamp by layer, defects drawn, graft suitability and expiry |
| `spineCurve` | spine drawing | A scoliosis spine from T1 to L5 with the end vertebrae marked and the Cobb angle drawn, and the curve and brace by visit |
| `bmxTrackMap` | track map | the start hill and gate, straights with their jumps, numbered berms and the finish |
| `masterKeyChart` | master key hierarchy (the locksmith's and key cutter's `+keySystems`) | grand master, masters per building and change keys per door, with keys issued |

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
- `stateui-mcp/scripts/library/composed/`: the 1153 `*.composed.json` files (13, then 50 for single businesses, 9 for the dental office, 6 for the
  veterinary clinic, 11 for the farms, vending operator and uniform service, 2 for the plumber and daycare, 12 for the auto repair shop, bakery and accountant, 4 for the dry cleaner, 12 for the machine shop, airport desk, home health, mine and courier, 64 for the hundred businesses, 161 for the second hundred, 118 for the hundred new businesses, 140 for the third hundred, 126 for the fourth hundred, 141 for the fifth hundred, 150 for the sixth hundred, 134 for the seventh hundred, 129 for the eighth hundred, 185 for the ninth hundred, 197 for the tenth hundred, and 16 for the eleventh hundred, less the 496 plain lists and 40 merged parts the consolidation removed); `scripts/library/screens.mjs`: the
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
- The consolidation: 496 plain-list parts removed and their 571 screens moved to patterns, 40 parts merged into 28
  (13 renamed), and 10 industry apps merged into others, in `stateui-mcp/scripts/library/composed/`,
  `docs/research/catalog-sectors-*.md` and `catalog-shared-apps.md`; `statenet/seed/4` rebuilt without them.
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
- A part is more than a list: one table with a toolbar, a filter and badges around it is a pattern, not a part.
