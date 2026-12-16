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

The catalog's screen types (`TYPE_COMPONENTS` in `bin/catalog.mjs`) now name these parts instead of planned
components, so its diagram shows them as composed.

### The parts for single businesses
The liquor store's 23 missing screens, and those of the four businesses after it, came to 50 more parts, the dental office's nine to 9 more, the veterinary clinic's to 6 more, and the farms', vending operator's and uniform service's to 11 more, the plumber's and daycare's to 2 more, the auto repair shop's, bakery's and accountant's to 12 more, the dry cleaner's to 4 more, the machine shop's, airport desk's, home health's, mine's and courier's to 12 more, the hundred businesses' to 64 more, the second hundred's to 161 more, the hundred new businesses' to 118 more, the third hundred's to 140 more, the fourth hundred's to 126 more, the fifth hundred's to 141 more, the sixth hundred's to 150 more, the seventh hundred's to 134 more, the eighth hundred's to 129 more, the ninth hundred's to 185 more, the tenth hundred's to 197 more, and the eleventh hundred's, reusing 77 parts, to 16 more. Most also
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
| `treeBlocks` | blocks by planting year and variety | each block with its planting year, variety, trees and the year it is ready |
| `growRoomClimate` | grow room climate over the day | temperature, humidity and CO2 against the stage targets, with alarms |
| `hivePlacements` | hive placements on growers' fields | drops on a map with hive counts, the crop and dates |
| `hiveInspection` | hive inspection (brood, queen, mites) | brood pattern, queen seen, frames of bees, mite count and the treatment to do |
| `applicationRecord` | application record for a flight | the field, product and rate, acres, weather at application and the pilot |
| `coverRecord` | covers and pregnancy checks by mare | covers by the stallion, pregnancy checks at 14, 28 and 45 days, and the due date |
| `racewayStock` | raceway inventory and feed rate | species and lot, count and size, the daily feed rate and the days to stocking |
| `fieldTicket` | field ticket signed at the well | the job, rig and crew hours, items used, and the company man's signature |
| `pavingEstimate` | asphalt estimate from area and depth | areas, depth and tons of mix, base, tack and striping, with the price per area |
| `stripingLayout` | striping layout | stalls, accessible spaces with their aisles, arrows and the paint they take |
| `pourLog` | pour log with truck tickets and cylinders | each truck ticket with its arrival, slump, air and temperature, and cylinders taken |
| `cylinderBreaks` | cylinder breaks against spec | each set at 7 and 28 days, with low breaks flagged |
| `fenceLayout` | fence layout on the lot | runs with their lengths, gates, corner and line posts, and the materials it takes |
| `locateTickets` | utility locate tickets | ticket number, the job, the legal dig date, and each utility's response |
| `paintEstimate` | room-by-room estimate | surfaces in square feet, coats, gallons and labour hours, priced to a total |
| `colorSchedule` | colour schedule by room and surface | colour, maker's code, sheen and the coats, for crew and client |
| `glassOrderSheet` | glass order by opening | each unit's size, make-up, coating, tempering and spacer, sent to the fabricator |
| `pasteurizationLog` | pasteurizer log | each batch's hold temperature and time, the chart check and diversions |
| `killSheet` | kill sheet | each animal by tag and owner, live and hot weights, inspection and its hang time |
| `cutSheet` | cut sheet | steaks and thickness, roasts, ground, and how it is wrapped |
| `lyeCalculator` | soap recipe with lye calculator | oils by weight, their saponification values, superfat and the water |
| `lineSheet` | wholesale line sheet | each product with a picture, SKU, case pack, wholesale and retail prices and minimums |
| `signElevation` | sign on the building elevation | sign size and height, the frontage, and allowed area |
| `dailyPriceList` | daily price list | species, form and size, origin, price per pound and what is short today |
| `originLabel` | origin and catch method labels | species, wild or farmed, catch area and lot |
| `stemReceiving` | box lots received with stem counts | each box's variety, stems counted against the invoice, and stems short or damaged |
| `availabilitySheet` | daily availability sheet | flowers on hand by variety and length, price per stem and bunch |
| `equipmentAppraisal` | trade-in appraisal | model and hours, condition by area, photos, market comparables and the offer |
| `floorPlanCurtailments` | floor plan curtailments | each unit's days financed, the paydown due and the interest |
| `rvWalkthrough` | delivery walk-through | systems shown to the buyer one by one, items found, and signatures |
| `warrantyClaims` | warranty claims to the maker | the unit, the failed part, labour hours, the amount and the answer |
| `seaTrial` | sea trial | the boat, conditions, the checks run on the water, readings and the buyer's sign-off |
| `bikeFit` | bike fit | the rider's measurements and flexibility, the bike set up to them, and the changes made |
| `publisherReturns` | returns to publishers | titles by ISBN, quantities, credit and the authorization number |
| `buylist` | card buylist | cards brought in with condition, cash and store credit offers, and the payout |
| `rebateClaims` | maker rebates | each sale, the program, the amount due and the claim's state with the maker |
| `vocCompliance` | VOC limits by product and region | each product's content against the limit for the category and region, and where it may not be sold |
| `carcassYield` | carcass breakdown and yield | hanging weight, each cut's weight and share, trim and loss, and yield against the target |
| `scaleLabel` | scale labels | product, weight, price per pound, total, pack and sell-by dates, and a bar code |
| `purchaseLimit` | purchase limit check | what the customer bought today, the cart in each category, and what is left |
| `fabricCut` | cut from the bolt | scan the bolt, the length cut, price by the yard, and what remains on the bolt |
| `feedMix` | custom feed mix | ingredients by weight for a batch, the nutrient analysis against the target and the price |
| `houseBill` | house bill of lading | shipper, consignee, notify party, vessel and ports, the cargo with marks and weight, and terms |
| `consolidationPlan` | consolidation into a container | the shippers' cargo laid out in the box, volume and weight used |
| `entrySummary` | entry summary with duty by line | importer, bond and entry type, each line's tariff number, value and duty, and fees due |
| `roomTemps` | room temperatures and alarms | each room's temperature against its set point, alarms and the last check |
| `charterQuote` | charter quote | the trip's legs, miles and hours, driver overnight, the rate, and the total |
| `taskCards` | task cards | each task, the mechanic and inspector sign-offs, hours, and what is left |
| `adCompliance` | airworthiness directives | each directive, how it was met, the next due by hours or date, and state |
| `weightBalance` | weight and balance by seat | each seat's passenger weight, fuel and the centre of gravity against limits |
| `fleetMap` | fleet on the map | where each vehicle is, low batteries, the zones, and counts by state |
| `haulerLoad` | load plan on the trailer | each vehicle's deck position with its drop-off, the drop order and the weight |
| `storyBudget` | story budget | stories planned for an edition, reporter, length, art, section and their state |
| `legalNotices` | legal notices | the notice, who placed it, the run dates, the cost and the affidavit of publication |
| `rentalQuote` | rental quote by day and week | kit lines with day and week rates, the dates, insurance and the total |
| `ctrFiling` | currency transaction reports | the person, the account, cash in and out over a day, and the filing |
| `checkCashing` | cash a check | the check, its maker and kind, the customer, the fee, and cash paid out |
| `feeBill` | fee bill by schedule | the fee from the claim's gross loss on the carrier's schedule, plus time and expenses |
| `financeAgreement` | finance agreement | policies financed, down payment, amount financed, the payment schedule |
| `submeterBilling` | submetered utility billing | readings, use, the rate and the charge for the month |
| `billboardMap` | faces on the map | each face by size and direction, what is posted and until when, and the faces open to sell |
| `roommateMatch` | roommate matching | residents without a bed match, their preferences and the best open bed |
| `surveyPlat` | survey plat | the lot with each line's bearing and distance, the corner monuments found or set, and the area |
| `controlPoints` | control points | each point's northing, easting and elevation, its datum, how it was set and when last checked |
| `docReview` | document review coding | the batch on one side, the document and its coding fields on the other |
| `calibrationCertificate` | calibration certificate | the instrument, the standards it traces to, as-found and as-left readings against tolerance |
| `septicInspection` | tank inspection report | the tank, baffles, sludge and scum levels, the drain field, and the findings |
| `wasteManifest` | manifests to the treatment plant | the generator, hauler and receiving facility, the waste and quantity, and each party's signature |
| `unitCalculator` | units for an event | guests, hours, alcohol and food give the units, handwash stations and service |
| `stormLog` | storm log by site | when each lot was plowed, the snow depth, salt spread and who did it, for billing |
| `paneEstimate` | estimate from pane counts | a window cleaning estimate from pane counts by type and side, with ladder and screen extras, giving the price |
| `chimneyReport` | chimney inspection report | the level of inspection, each part's condition with camera notes, and the repairs advised |
| `enrollmentLottery` | enrolment lottery | applicants by grade with their preferences, seats open, the draw and the waitlist |
| `scoreTrend` | practice test scores over time | a student's practice test scores over time by section, against the goal score, with the sessions between tests |
| `swimLevels` | skills by level | each skill passed or still working, and when they move up |
| `outcomesReport` | job outcomes by cohort | graduates, job placements within 180 days, salaries and those still searching |
| `planOfCare` | plan of care with goals | diagnosis, measurable goals with target dates, frequency and duration, and physician signature |
| `exerciseFlowsheet` | exercise flowsheet by visit | each exercise's sets, reps and load visit by visit, so progress shows across the row |
| `therapyUnits` | timed billing units | minutes of each timed service, the total, and the units billed under the eight-minute rule |
| `footExam` | foot exam on a diagram | monofilament sites on both soles marked felt or not, with pulses, skin and the risk category |
| `lesionMap` | lesion map | each skin lesion marked on the body chart with its number, size and plan, for follow-up visits |
| `biopsyLog` | biopsy log to result | each specimen from the procedure to the lab, the pathology result, and when the patient was told |
| `dotPhysical` | commercial driver exam | vision, hearing, blood pressure and history, and the certificate length it allows |
| `sleepStudySummary` | sleep study summary | sleep efficiency, apnea and oxygen indices, the stages through the night, and the finding |
| `cpapCompliance` | CPAP use | hours a night, nights over four hours against the 70% needed, leak and residual events |
| `trialData` | trial data by goal | each goal's trials scored correct, cued or incorrect this session, with the percent correct |
| `abaTargets` | session data by target | trials and prompt levels for each skill program, behaviour counts, and the session total |
| `authorizationHours` | authorized hours against used | authorized therapy hours against hours used by client and service, the weeks left, and those at risk of running out |
| `drawRequisition` | requisition and tubes | the patient checked, the requisition's tests, the tubes in order of draw, labels and drop-off |
| `implantRecord` | implant record | each implant by tooth site with lot, size, insertion torque, bone graft and restoring plan |
| `fireDrillLog` | fire drills | date and shift, time to evacuate, residents who needed help and what to fix |
| `limbMeasurements` | limb measurements | side and level, circumferences at set intervals, length and skin notes |
| `corneaMeasurements` | candidacy measurements by eye | refraction, corneal thickness, keratometry and pupil size by eye, with the result |
| `substituteRequests` | substitute requests | absences by school and day, the sub assigned, and ones unfilled |
| `scrimLog` | scrim results | opponent, map, score and side, with win rate by map over the last weeks |
| `leadExposure` | lead exposure monitoring | air samples by area against limits, staff blood lead over time and actions due |
| `iceResurfacingLog` | resurfacing and ice depth log | each cut with the driver, water used and ice depth at set points, from the rink drawing |
| `techInspection` | technical inspection | safety items checked, weight and the sticker granted or not |
| `lapTimes` | lap times | each car's best and last laps, gap to the leader, laps run and the fastest lap |
| `menuCycle` | menu cycle | entrées, sides and the vegetarian dish by day, the week shown and its repeats |
| `mealCostReport` | cost per meal against contract | food, labour and supplies against the contract rate |
| `barCalculator` | drink quantities from guest count | guests and hours to drinks, then bottles, kegs and ice by the guests' mix |
| `memberMinimums` | member statement with minimums | charges by outlet, the quarterly food and drink minimum and the shortfall billed |
| `stopRidership` | ridership by stop | boardings and alightings by stop and time of day, and the busiest stops |
| `rentCalculation` | rent calculation at recertification | income, deductions, adjusted income and the rent share |
| `unitInspection` | unit inspection | room by room pass, fail or inconclusive, with photos of the failures |
| `foodInspection` | food establishment inspection | violations by code with points, the score, and corrections on site |
| `airfieldInspection` | daily airfield inspection | runways, lights, signs, wildlife and FOD, with discrepancies found |
| `treeSaleOrders` | spring tree sale orders | seedlings in bundles by species, the pickup day and payment |
| `tournamentBracket` | tournament bracket | teams by round, scores, winners moving on, and the final |
| `adasCalibration` | camera calibration after replacement | the vehicle, static or dynamic method, readings and the signed report |
| `detailPackages` | packages by vehicle size | auto detailing packages and prices by vehicle size, with time needed and what each includes |
| `yardageEstimate` | yardage for a piece | the parts measured, repeat and width, the yards needed and the price |
| `pianoRecord` | piano record with tunings | the instrument, pitch and humidity at every tuning, work done and when the next tuning is due |
| `bodyMeasurements` | measurements | chest, waist, seat, sleeve, inseam and more, with fit preferences and notes |
| `ceremonyScript` | ceremony script | the order of the ceremony, who speaks, the readings and vows, and the length |
| `printTemplate` | print template | a 2×6 strip of photo frames, the event text and colours, printed two to a sheet |
| `biteQuarantine` | bite report and quarantine | the victim, the animal, rabies vaccination and the quarantine dates |
| `orchardRows` | rows by variety and rootstock | each row by variety and rootstock, the trees in it and the year it was planted |
| `ripeningCalendar` | what is ripe to pick this week | each variety's window and whether it is open |
| `pressRun` | cider pressing runs | apples in by the bushel, juice out by the gallon, the yield, sugar and the treatment |
| `turfFields` | fields by grass and readiness | acres, when each was seeded, the next cut and what is left to sell |
| `thcTests` | pre-harvest THC tests | sample dates, total THC against the 0.3% limit and harvest deadlines |
| `doeMilkYield` | milk yield by doe | pounds a day, days in milk, butterfat and the lactation projected to 305 days |
| `bulkTankTests` | bulk tank tests | somatic cells, bacteria, butterfat and protein against the limits |
| `penSheet` | pens with head and days on feed | the lot in each, head, days on feed, estimated weight, the ration and when it ships |
| `feedCall` | the morning feed call | each pen's bunk score and the pounds called for the feed truck |
| `lotCloseout` | closeout by lot | head in and out, death loss, weights, daily gain, feed conversion and cost of gain |
| `sowCard` | sow cards by parity | parity, the litters she has farrowed with pigs born, stillborn and weaned, and her next service |
| `barnGroups` | barn groups and mortality | head placed, head now, mortality and days in the barn |
| `crackoutTest` | harvest lots with crack-out yield | in-shell weight, kernel percent from the sample and the buyer's price |
| `baleClassing` | bales and classing | colour grade, staple length, micronaire, strength and leaf |
| `ginSettlement` | grower settlement | bales and lint pounds, lint value, ginning charges, seed credit and net due |
| `boardTakeoff` | board takeoff by room | wall and ceiling area, 4×12 sheets, waste, and the order |
| `seamPlan` | seam plan and waste | the drops off a 12 ft roll, where the seam falls, and the waste |
| `moistureTests` | moisture tests | relative humidity by probe location against the flooring's limit |
| `insulationEstimate` | areas by R-value | square feet, the R-value wanted, depth and the bags or foam it takes |
| `insulationCertificate` | insulation certificate | material, R-value, installed and settled depth, bags and coverage |
| `masonryTakeoff` | units and mortar from wall area | wall area less openings, brick at 6.86 a square foot, waste, mortar and sand |
| `pickPlan` | crane picks by piece and weight | the crane, its radius rings and each steel piece with its weight against the chart capacity |
| `springSizing` | opening and spring sizing | door size and weight, drum and track in, wire, length, turns and cycles out |
| `deckFraming` | framing plan | ledger, joists at 16 in on centre, the beam, posts and footings, with sizes |
| `fermentVessels` | vessels by day, pH and brix | the batch in each, day, pH and sugar, and when it is ready to flavour |
| `abvRelease` | alcohol test before release | the readings, the 0.5% limit and the release decision |
| `exciseReturn` | excise tax return | gallons removed by tax class, the rates, small producer credit and tax due |
| `concheRuns` | roast and conche runs | bean origin, roast, hours in the conche, cocoa percent and yield |
| `temperCurve` | temper curve | temperature through melt, cool and rework against the targets, and the test result |
| `nixtamalLog` | nixtamal cooks | corn and lime by weight, cook and steep times, and when the masa is milled |
| `instrumentSpec` | build spec of a commission | woods, scale and nut, finish and options, with the price and deposit |
| `tonewoodSets` | wood sets by species and grade | species, part, grade, moisture and what each cost, and which build it is set aside for |
| `kilnFiring` | kiln firing schedule | the load, the schedule by segment with rate, target and hold, and the cone and result |
| `glazeRecipes` | glaze recipes | each glaze's cone and status, and the recipe of one in parts that sum to 100 |
| `palletSpec` | pallet spec by customer | size, deck boards, stringers, heat treatment and load rating, with the board feet |
| `heatTreatLog` | heat treatment log | each kiln charge, core temperature held, the minutes and the stamp |
| `mixDesigns` | mix designs | strength, cement and water by the cubic yard, slump, air and where each is approved |
| `batchTicket` | batch ticket | the load, the mix, yards, batched weights against target, water added on site and signatures |
| `vinCertLabel` | certification label | maker, date, weight ratings by axle, tires and inflation, and the VIN |
| `metalLedger` | metal by weight at the bench | metal issued to the bench and returned by weight, with filings and loss on each job |
| `grainShrink` | load in with moisture and discounts | the scale weights, moisture and test weight, shrink and discounts, and net bushels |
| `binLevels` | bins by grade | grain bins drawn side by side with their fill level, grain and grade, bushels against capacity and room left |
| `grainSettlement` | settlements | loads sold on a contract, dry bushels, price, discounts, checkoff and the net paid |
| `producePrices` | prices by count and grade | each item by pack, count and grade, the price, and the change since yesterday |
| `produceInspections` | federal inspections | the lot, the defects found as a share, the result and the claim on the shipper |
| `rollOffs` | roll-offs at accounts | what each holds, how full, and the next swap |
| `scrapPrices` | grade prices off the market | the index, the spread, the price paid and the change |
| `adoptions` | adoptions by school and course | the title adopted, the enrolment, copies needed and copies ordered |
| `pdiChecklist` | pre-delivery inspection | setup, fluids, controls, lights, the road test and sign-off |
| `sleepProfile` | sleep profile | sleep position, weight, firmness felt, heat and pain, and the models that fit |
| `comfortTrials` | comfort trials and returns | each sale's trial window, nights slept, exchange or return asked, and the fee |
| `lensOrder` | lens order with fit measurements | the prescription by eye, pupil distance and heights, the frame, the lens and coatings |
| `productRestrictions` | products allowed by local rule | what each town bans or limits, and products pulled from sale |
| `goldBuy` | buy by karat and weight | each piece by karat and weight, the melt value off spot, the offer, ID and the hold |
| `cartLoad` | cart loads | the cart drawn by shelf with what each holds, units against the order, and the tag |
| `tankReadings` | station tank readings | each tank's gallons, days of supply left at its rate, and the next load |
| `shuttleRuns` | runs grouped by flight | pickups in order, passengers, the flight and the leave time for the van |
| `freeTime` | containers by last free day | terminal, where it is, days left before demurrage, and per diem |
| `pipelinePatrols` | segments and patrols | when each was last patrolled, what was found, and patrols due |
| `lockerDoors` | doors free by locker | doors free by size, parcels waiting, doors out of order and the fill against capacity |
| `yachtCheckout` | check-out walkthrough | the boat's gear and systems checked, damage noted, fuel, and sign-off |
| `sailingResume` | skipper résumé | certifications, boats sailed by length, days in command and the waters |
| `panelLayout` | panel layout | each instrument drawn in place with its size, and the parts list |
| `medicatedFeed` | medicated feed record | each batch, the drug and its level, the order it was made under, and the flush after |
| `degreeDayForecast` | tanks forecast by degree days | each tank's use per degree day, percent now, and the day it reaches reorder |
| `runList` | run list by lane | each car in run order with year, model, miles, the seller, floor price and grade |
| `arbitrationClaims` | arbitration claims | the car, what the buyer claims was not announced, the cost, and the ruling |
| `stallMap` | stalls by day | who rents each stall, stalls open and unpaid, with the day's takings |
| `rollGang` | jobs ganged on a roll | each job placed on the media, the cut line, linear feet and waste |
| `modelReleases` | releases by asset | who appears, whether a signed release is on file, and what may be licensed |
| `contributorRoyalties` | contributor royalties | licences sold by asset, gross sales and the royalty share |
| `playoutSchedule` | playout schedule | programs by time slot, length, producer and whether the file is in |
| `depositHolds` | deposit holds | each check deposit held, the reason, amount, release date and who may release it |
| `amortizationSchedule` | payment schedule | amount, rate and term, the payment, and each payment split into interest and principal |
| `raiseProgress` | raise against target | committed against the target and maximum, investors, days left and recent commitments |
| `investorLimits` | investor limits | each investor's 12-month limit from income and net worth, used and room left |
| `efileAcks` | e-file acknowledgements | returns sent, accepted or rejected with the reject code, and what to fix |
| `principalLimit` | principal limit from age and value | age and home value, the limit factor, payoffs and set-asides, and what is left |
| `violationLetters` | violations with letters | each lot's violation with a photo date, the letter step it is on and the cure date |
| `archRequests` | architectural requests | the change asked for, plans attached, committee votes and the decision due date |
| `turnovers` | turnovers between stays | checkout and check-in times, cleaner, linens, inspection and supplies low |
| `ownerStatement` | owner statement | nights booked, rental income, fees and costs, and the payout to the owner |
| `interpreterCerts` | interpreter certifications | language, court certification level, continuing education hours and expiry dates |
| `referenceNumerals` | sheets and reference numerals | each numeral, what it names, and the sheets and figures it appears on |
| `compactionTests` | compaction tests against the proctor | each test's location, dry density and moisture against the proctor, percent compaction and pass |
| `shopScoreForm` | scored shop form | arrival and wait times, questions scored yes or no, comments and receipt photo |
| `surfaceQuote` | surfaces and price per sq ft | each surface by square feet and rate, add-ons, the total and the minimum charge |
| `hoodReport` | hood service report | hood, filters, duct and fan checked, grease before and after, and the sticker |
| `postageStatement` | postage statement | pieces by sort level at their rates, the total postage and the permit charged |
| `listHygiene` | list hygiene | records in, duplicates, moves and bad addresses removed, and pieces left to mail |
| `speedTests` | speed tests by wpm and accuracy | words per minute passed over the term, accuracy by test, and the goal |
| `skillsTest` | skills test by maneuver | encroachments, pull-ups and final position, points, and pass or fail |
| `bthHours` | behind-the-wheel hours | range and road hours logged against the hours the program needs |
| `competencyCheckoff` | competency checkoffs | each skill, attempts, who signed it off and the skills still to pass |
| `studentPortfolio` | portfolio by subject | work samples by subject, hours and the evaluator's notes |
| `instructionDays` | days of instruction | homeschool days of instruction by month against the days the state asks for, with the days still to reach the year |
| `prenatalFlowsheet` | prenatal flowsheet | each visit's weeks, blood pressure, weight, fundal height, baby's heart rate and urine |
| `birthRecord` | birth record | time and place, Apgar scores, the baby's measurements, blood loss, placenta and who attended |
| `skinTestGrid` | skin test grid | each site with its allergen and wheal size, positives marked, and the result |
| `immunotherapyDoses` | shot build-up by vial | each dose by vial and volume, the reaction wheal and the next dose, with a rule for big reactions |
| `woundMeasurements` | wound area over time | length, width and depth, the area over time and how much it has shrunk since the start |
| `rehabSession` | session vitals and effort | each exercise's minutes and workload with heart rate, blood pressure and effort against target |
| `infusionRecord` | infusion record with rate steps | the drug and dose by weight, each rate step with its time and vital signs, and reactions |
| `noteTurnaround` | notes with turnaround | each visit note with the provider, when it was received, hours open against the turnaround target |
| `birthPlan` | birth plan | where and who, comfort measures, interventions to avoid, and wishes for the baby |
| `onCallDueDates` | on call around due dates | each client's due window from 38 to 42 weeks, backups, and nights already covered |
| `behaviorLog` | behaviour log by shift | each resident's episodes, what was tried, what worked, and who was told |
| `doorAlarms` | door alarms | each alarm by door and time, the resident, how fast staff came and the outcome |
| `homeCapacity` | placements by home capacity | licensed beds, children placed, ages and needs accepted, and open beds for a placement |
| `homeStudy` | home study steps | training hours, checks, references, the home inspection and the worker's report |
| `mealRoute` | routes with meals by diet | each stop in order with the meals by diet, a door note, delivered and a wellness check |
| `coreServices` | core services by deadline | each service with its deadline in days from arrival and its state |
| `windowMeasure` | window measurements | each window's width and height to the eighth inch, the mount, product and control side |
| `hintLog` | hint log during a game | time left, each puzzle solved, hints given and the outcome |
| `roomReset` | room reset | each lock set, prop back in place, clues hidden and the room photo |
| `sessionCapacity` | sessions against capacity | each hour's booked and walk-in jumpers, the court limit and spots left |
| `chronoChecks` | chronograph checks | each player's marker fired over the chrono, speed against the field limit |
| `rackMap` | racks by boat size | each slot with its boat, empty slots and boats out on the water |
| `launchQueue` | launch requests | boats requested by time, from which rack, and in or out |
| `harvestRecord` | harvest records | the hunter, tag, species, sex and points, where taken, and check-in |
| `timedEntry` | timed entry by weekend | each half-hour slot by weekend day, tickets sold against the limit, and spots left |
| `rehearsalCalls` | rehearsal calls by scene | each rehearsal by date with the scenes worked and only the actors called for them |
| `propsList` | props list | each prop by scene, who handles it, where it is preset, and whether it is found yet |
| `stockDraw` | draw of stock | each rough stock rider drawn to an animal by event and performance, with the stock contractor |
| `rodeoResults` | scores and times by event | each contestant's score or time, penalties, placing and payout for the performance |
| `prepPar` | prep list by par | each item on hand counted, the par for the day and how much to prep |
| `specialsBoard` | specials board | the soup, blue plate, pie and drink with prices, and what has run out |
| `driverBank` | driver bank at close | starting bank, cash taken on deliveries, tips, mileage owed and cash due back |
| `doughPlan` | dough plan by forecast | balls needed by size for each day, the batch to mix and balls left over |
| `bakeList` | bake list from standing orders | a bakery's bake list made from standing wholesale orders and the café's par, by product and the oven it goes in |
| `smokerLog` | smoker loads with temperatures | pit and meat temperatures by hour on a chart, wood added, the wrap and when it came off |
| `cookYield` | yield after the cook | each meat's raw weight, cooked and trimmed weight, the yield and the cost per cooked pound |
| `nightAudit` | night audit | rooms sold and occupancy, room revenue and tax posted, payments by type, and the balance |
| `fleetWashVisit` | fleet units washed per visit | each unit washed by number and type, the rate, skipped units and the visit total |
| `faultCodes` | model and fault code | model and serial, the fault code shown with its meaning, likely parts and the fix |
| `ballotTracking` | mail ballot tracking | each voter's ballot sent, returned, signature checked, cured or counted, with totals |
| `pollWorkers` | poll workers by precinct | each precinct's positions filled against need, party balance, training done and gaps |
| `courtDocket` | docket by courtroom | each case called with its type, the parties, the judge and what is set |
| `roadCondition` | road condition by segment | each segment's rating on the map and in a list, the surface and the next work |
| `potholeReports` | pothole reports | each by road and location, size, when reported, the crew and repair |
| `deviceHistoryRecord` | device history record | what was built, every step signed off, deviations and the release |
| `udiLabel` | UDI label | the GTIN, lot and expiry in text and as a barcode |
| `traceMatrix` | requirement to test trace | The trace from each design requirement to the test that verifies it and that test's result |
| `lawTag` | law tag | the contents by percent, the registry number, the maker and the date made |
| `makeSheet` | make sheet of a vat | milk in, culture and rennet, each step's time, temperature and pH, and the yield |
| `caveInventory` | wheels aging in the cave | by make and style, age, the last turning and when each is ready to sell |
| `inciList` | ingredient list in label order | The ingredient list of a cosmetic in label order, largest first, with each ingredient's share and purpose |
| `stabilityTests` | stability tests | look, smell, pH and viscosity by week at room, warm and cold conditions |
| `hazmatSurvey` | hazardous materials survey | each material sampled, where, how much and what it held |
| `irrigationZones` | zones with heads and run times | heads in each zone, the type, flow and how long each runs |
| `backflowTests` | backflow tests | the device, its location, the test date, the result and the report to the utility |
| `boatOptions` | options by hull | the model, engine, colours and extras, with the price as built |
| `capacityPlate` | capacity plate | persons, the weight of persons, motor and gear, and the most horsepower |
| `firstArticle` | first article inspection | each drawing characteristic with its nominal, tolerance, measurement and result |
| `elevatorTests` | tests by unit | Elevator units by building with their yearly and five-year load tests, the inspector's date and the result |
| `standMap` | stands on the map | each stand's type and age, its acres and when it is next harvested |
| `cruisePlots` | cruise plots | trees tallied by species with diameter and logs, and the board feet an acre they stand for |
| `environmentalMonitoring` | cleanroom monitoring | colonies found against the limit and any action taken |
| `tapLines` | taps by mainline | tubing mainlines running down to the sugarhouse, the taps on each and their vacuum |
| `boilLog` | boil log | sap in by the gallon and its sugar, syrup drawn off by grade, and gallons of sap to a gallon of syrup |
| `hiveInspections` | hive inspections | queen and eggs seen, frames of brood and honey, mites counted and the temper of the colony |
| `honeyExtraction` | honey extracted by lot | the yard and supers it came from, pounds, moisture and the jars it filled |
| `fleeceRecords` | fleece by animal and year | fiber diameter, weight and staple length, to pick the breeding and the yarn |
| `shopDrawings` | shop drawings for approval | the job, revision, when sent and what came back |
| `screenSeparations` | screens and colours per job | one per ink colour with the mesh, ink and flash, and the sizes to run |
| `merchandiserFreezers` | freezers at stores | bags each holds, bags left at the last visit, when it was filled and if it needs a run |
| `allergenMatrix` | allergens by blend | Which seasoning blends contain which major allergens, and which run on shared equipment, for labels and changeovers |
| `guaranteedAnalysis` | guaranteed analysis | minimums and maximums and the calories |
| `awningMeasure` | awning measurements | width across the opening, the projection out from the wall, the drop and the valance |
| `weldProcedures` | welding procedures | process, base metal, thickness range, positions and the qualification record |
| `welderQualifications` | welder qualifications | Each welder's qualifications by process and position, and the date their continuity must be logged by |
| `tileLayout` | tile layout | tiles in their pattern with the cut pieces marked, and tile counted with waste |
| `compartmentLoad` | compartment loading | the product and gallons in each, the gross weight and a check against mixing |
| `hazmatBol` | hazmat bill of lading | shipper, carrier, each entry with UN number, class, packing group and quantity, and placards |
| `washoutCertificates` | washout certificates | the last product, the wash rack, the method and whether it is clean for food |
| `routePermits` | permits by state | dimensions allowed, travel times, escorts and when each permit expires |
| `loadDiagram` | load diagram | the machine on the deck, its size and the axle group weights against the permit |
| `haulManifest` | haul manifest | shipper and buyer, head and class, weights in and out, hours on the trailer and the rest stop |
| `cabShift` | shift with meter and lease | meter readings at start and end, trips and fares, the lease, fuel and what the driver keeps |
| `towMakeup` | tow make-up | each barge's number and cargo, loads and empties, and the tons in the tow |
| `switchList` | switch list | each car to pull or set, its track and spot, the load and the order of the moves |
| `carHire` | car hire | each car, where it sits, days on line, the daily rate and the charge |
| `berthSchedule` | berth schedule | arrival and departure, cargo and tons, and the longshore gangs ordered |
| `rampMap` | aircraft on the ramp | the aircraft on each, its type, fuel orders and departures |
| `yardRows` | vehicles by row | each vehicle's spot, year and body, and which have parts on hold or are crushed next |
| `donationIntake` | donations taken in | the donor, bags and boxes by kind, the weight and a receipt |
| `tagRotation` | colour tag rotation | the colour of each week, its discount as it ages, and when it is pulled |
| `reorderPoints` | reorder points | on hand, the point, usage and the order to place |
| `germinationTests` | germination tests | the crop and variety, test date, germination and hard seed, and the date on the tag |
| `pricePostings` | price postings | Beer prices posted to the state by brand and package, the date they take effect and the change from last posting |
| `kegDeposits` | keg deposits | Kegs out at each account with the deposit held, the kegs overdue to come back and the deposits owed |
| `wireReels` | wire reels | the wire, the length on the reel at start, cut so far, what is left and the reel deposit |
| `consignorPayouts` | consignor payouts | items sold this period, price, the consignor's split, and the amount paid |
| `newsRundown` | newscast rundown | each story by block with its type, anchor, run time and the back time to the hit |
| `easLog` | emergency alert log | tests and alerts received, when each was relayed, and why one was not |
| `claimAdjudication` | claim adjudication | billed, allowed, deductible, coinsurance and what the plan pays, with remarks |
| `eobDocument` | explanation of benefits | each service, what was billed and allowed, what the plan paid and what they owe |
| `screeningOrder` | screening order | the candidate, consent, each search ordered with its status and turnaround |
| `adverseAction` | adverse action notices | the pre-notice with the report, the waiting days, then the final notice for each candidate |
| `payRegister` | pay register | each employee's hours, gross, taxes, deductions and net pay, with run totals |
| `visitWindows` | visit windows | the visit, its target day and window, the date booked, and visits out of window |
| `sitePayments` | sponsor payments | visits done by type, the rate for each, invoiced and still to bill |
| `escrowLedger` | escrow ledger | money in and out with the running balance, from earnest money to the seller's proceeds |
| `riskSurvey` | risk survey | building, protection and hazards checked on the walk, photos and recommendations |
| `suretyBonds` | bonds by principal | bond, kind, obligee, penal sum, premium and renewal date |
| `acreageReport` | acreage report | fields with crop, acres, planting date and practice, totals by crop, and the deadline |
| `claimDenials` | denied claims | payer, reason code, amount, the appeal deadline and where each appeal stands |
| `adBookings` | ads booked by issue | advertiser, size, position, rate and whether the art is in |
| `familyTree` | family tree | A three-generation family tree drawn as linked boxes with names and dates, and the sources found for each person |
| `sampleChain` | chain of custody | each sample with matrix, time and analyses, and every hand-off signed |
| `residualValues` | residuals by lease | cost, residual share and amount, term end and the lessee's option |
| `shareRegister` | share register | each holder, shares held, how they are held and the share of the class |
| `trustDistributions` | distributions | date, trust, beneficiary, kind and amount, with approvals and what was paid this quarter |
| `domainRenewals` | renewals by expiry | registrant, expiry date, auto-renew and renewal price, with those lapsing soon first |
| `toolRepairs` | tool repairs | the fault, who reported it, how long it has been out and the fix |
| `serveAttempts` | service attempts | each try with time, address and result, against the diligence rule |
| `affidavitOfService` | affidavit of service | what was served, on whom, when, where and how, a description, and the signature |
| `swissPairings` | pairings by round | boards with white and black, ratings and results, and the standings |
| `sharpsPickups` | containers by pickup | containers by size and kind, weights, the total and the clinic's signature |
| `custodyForm` | custody and control form | specimen ID, employer, reason, collection checks, seals and signatures |
| `clockHours` | clock hours by area | A cosmetology student's clock hours by area against what the licence needs, with the total and a bar chart |
| `pickupAuthorizations` | pickup authorizations | adults allowed, relation, ID on file, and anyone not allowed |
| `growthChart` | growth chart | weight by age plotted against the 5th, 50th and 95th percentile lines, with the latest measures |
| `immunizationSchedule` | immunizations due | each vaccine and dose, when it is due, when it was given, and what is due or overdue |
| `carePlanTasks` | care plan tasks by visit | The care plan tasks for one home visit, ticked as done or refused, with time in and out and a note for the nurse |
| `houseChores` | chores by resident | each chore, who has it, the day and whether it was done and checked |
| `jobPlacements` | job placements | employer, job, wage, start date and whether they are still there at 90 days |
| `feedingLog` | feeding log | feeds and wet diapers by day, and a weighted feed showing milk taken |
| `goalAttainment` | goal attainment | baseline, current and target for each, the progress made, and the average across goals |
| `councilAgenda` | council agenda | meeting details, items by section with presenter and action, and when it was posted |
| `recordsRequests` | records requests | who asked, what for, when received, the response deadline and where each stands |
| `parcelMap` | parcel map | lots drawn with parcel numbers and acres along the road, and the values of each |
| `salesComparison` | sales comparison | the subject house, three adjusted comparable sales, and the indicated value |
| `propertyInventory` | property inventory | each item, where it is held, and the witnessed release |
| `deathCases` | cases | case, date reported, place, whether jurisdiction was taken, and the next step |
| `sharpenTickets` | sharpening tickets | customer, items and how many, price each, the ticket total and when it is ready |
| `dormBeds` | beds by dorm and night | who sleeps in each bed this week, free beds and the dorm's gender rule |
| `safetyBriefing` | safety briefing | each rule read out, the group's count and the coach's sign-off |
| `lifeguardRotation` | lifeguard rotation | who is on each stand, who is on break and when each guard moves on |
| `hookupMeters` | electric meters by site | last and this reading, kilowatt hours used and the charge at the rate |
| `banquetEventOrder` | banquet event order | the client, room and guest count, the menu by course, the timeline and the bill to date |
| `pourCost` | pour cost by cocktail | the cost of each spec against its menu price, with drinks above target flagged |
| `repairTags` | repair tags | the work asked for, the price, when it is promised and whether it is ready |
| `movementService` | movement service | the timing in each position before and after, the amplitude and the steps done |
| `intakeDiagnostics` | intake and diagnostics | the device, the fault the customer reports and the bench tests, with no password kept |
| `inspectionCitations` | violations and re-inspections | Fire code violations found at inspections, the code section and the date each must be re-inspected |
| `evidenceLog` | evidence log | each item by case, where it is shelved, who holds it and when it may go |
| `supervisionContacts` | contacts due | when each person was last seen, the next contact due and how |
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
| `hotShotLoads` | loads with deadhead | Hot shot loads with loaded and empty miles, the rate and what it pays per mile driven |
| `craneLoadChart` | load chart | the most it may lift at each radius for each boom length, with the outriggers set |
| `pullSheet` | pull sheet | each item and count to load, checked off as it goes on the truck |
| `containerSwaps` | swaps and dumps | Roll-off swaps and dump-and-returns requested by customers, with the box, the site and the driver assigned |
| `specimenLog` | specimen log | species, the hunter's tag and licence, the mount ordered and its deposit |
| `heatSchedule` | heat schedule | drivers per heat, karts assigned and the heat's age group |
| `machineMeters` | meters by machine | plays since last read, the cash in the box and its share |
| `stallBoard` | stall board | each horse with its feed and turnout, and empty stalls |
| `bogMap` | bog bed map | variety and acres of each bed and where it is in the harvest |
| `bedHarvest` | harvest by bed | barrels delivered, the color grade, the trash and rot deductions and the pay |
| `trellisMap` | trellis rows | the variety strung on each row and the poles across it |
| `kilnLog` | kiln drying log | variety, depth, air temperature by hour and the moisture at the end |
| `nutrientDosing` | nutrient dosing | EC and pH before and after and the stock solutions added |
| `towerGrid` | grow towers | the crop in each and the day it is cut |
| `floodLevels` | flood levels by field | Flood depth in each rice field by day against the target, with the pumps that fill them |
| `dryerReceipts` | dryer receipts | weight, moisture in and out, shrink and the dry weight credited |
| `lambingRecord` | lambing record | the jug, the lambs born with sex, weight and tag, and any help given |
| `bladeSpec` | blade specification | blade and handle lengths, grind, steel and the handle pins |
| `panelCartoon` | panel cartoon | the pieces numbered, the lead lines and the size |
| `glassCutList` | glass cut list | each piece by number with its glass, colour and area |
| `frameGeometry` | frame geometry | the tubes, angles, stack and reach, and the wheels it carries |
| `phLog` | pH log | The pH of each acidified food batch at fill, against the limit of its scheduled process, with the meter check |
| `scheduledProcess` | scheduled process | the product, critical factors and the authority's letter |
| `dryingRoom` | drying room | racks, hours in, moisture now and when each comes out |
| `rugDesign` | rug design | border, field, medallion and corners, and the finished size |
| `yarnColors` | yarn by colour | each colour's area, the pounds to tuft it and what is in stock |
| `hideNesting` | pieces nested on a hide | each piece placed along the backbone and the flaws to cut around |
| `hideStock` | hides in stock | Hides in stock by tannage, weight and area, with the grade and what each is set aside for |
| `orthoticPrescription` | orthotic prescription | the patient, the cast, the shell, posts and top cover |
| `castQueue` | casts to mill | Foot casts waiting at the lab to be scanned and milled, by clinic, date received and the ship date |
| `bindingSpec` | binding specification | the book block, sewing, cover, finishing and the quantity |
| `moduleStations` | modules by station | each station with the modules in it and what holds them |
| `railingElevation` | railing elevation | posts, rails, pickets, height and the run |
| `barrelSpec` | barrel specification | oak, seasoning, size, toast and the head, for one cooperage order |
| `toastLevels` | toast levels by order | Barrels to build by order with the toast each needs, the minutes over the fire and whether it is fired |
| `turbineLayout` | turbine layout | The turbines of a wind farm on the site plan by string, coloured by status, with the substation and road |
| `turbineAvailability` | turbine availability | Wind turbine availability by month against the contract, with the hours lost to each cause |
| `basementPlan` | basement plan | the walls, the interior drain, the sump and the cracks to repair |
| `diffuserPlan` | diffuser plan | The supply diffusers and returns on a floor plan with the airflow measured at each against design |
| `airflowReport` | airflow report | each outlet's design and measured airflow, and the unit's readings |
| `dockDoorBoard` | dock door board | the trailer at each, inbound or outbound, and its state |
| `coolerTemps` | cooler temperatures | The temperature of each specimen cooler along a courier run, against the range, with excursions flagged |
| `uldPlan` | ULD build-up | the pieces by air waybill inside the deck contour, and the weight |
| `airWaybills` | air waybills | pieces, weight, the goods and any dangerous goods or special handling |
| `shipAssists` | ship assists | the ship, the move and berth, the tugs and pilot assigned and the state of each job |
| `ferryLegs` | ferry legs | from and to, distance, time en route, fuel stops and each leg's state |
| `chassisInventory` | chassis pool | size, pool, where each sits, the last inspection and whether it is bad order |
| `ingateLog` | in-gate | container, chassis, seal, the trucker and booking, and damage seen at the gate |
| `labelApprovals` | label approvals | producer, the approval number, when filed and whether it is approved |
| `cuppingScores` | cupping scores | each attribute scored, defects, the total out of 100 and notes for the lot |
| `lotPositions` | lot positions | origin, bags, afloat, landed or in the warehouse, and when each arrives |
| `stampInventory` | tax stamp inventory | Cigarette tax stamps on hand by state and denomination, their value and when to reorder |
| `kitchenLayout` | kitchen layout | the cook line under the hood, prep, dish and walk-in, each tagged for the schedule |
| `equipmentSchedule` | equipment schedule | model, quantity, price, the utility each needs and its lead time |
| `crossReference` | part cross reference | the OEM number and brand, the equivalent part, stock on hand and price |
| `boothMap` | booth map | the dealer in each, open booths to rent and past-due rent marked |
| `dealerSales` | dealer sales | sales on the floor, the mall's commission, booth rent and the payout or balance due |
| `boltInventory` | bolt inventory | content, yards left on each bolt, price per yard and the bolts running low |
| `employerAllowances` | employer allowances | the allowance, spent and left, when it renews and its state |
| `standPermits` | stand permits | jurisdiction, permit, fire inspection, opening date and what is still due |
| `magazineLog` | magazine log | cases moved in and out by item and stand, with the net explosive weight against the limit |
| `stoneLayout` | stone layout | the die and base with sizes, the family name, both names and dates, and the epitaph |
| `cemeteryApprovals` | cemetery approvals | the family, cemetery, when sent and what the cemetery needs |
| `wigFitting` | wig fitting | head measurements, cap size and base, hair, colour and length, and the medical letter |
| `popupSites` | pop-up sites | the space, size, rent, lease dates and the state of each lease |
| `consignmentSale` | consignment sale order | lots in the order they go through the ring, with consignor, head, kind and average weight |
| `buyerInvoices` | buyer invoices | lots and head bought, the amount, the check-off per head and the total |
| `provisionOrder` | provision order | stores by unit and quantity with prices, the total and the delivery alongside |
| `locationLibrary` | location library | the look, area, permit needed, day fee and whether the owner will rent |
| `editDecisionList` | edit decision list | each event with its source reel, transition and source and record timecodes |
| `splitSheet` | split sheet | each writer with role, rights society and share, adding to 100 %, signed by all |
| `ladderDiagram` | page ladder | every page as spreads, coloured by section and whether it is done, proofing or late |
| `towerElevation` | tower elevation | each tenant's antennas at their centreline, the dish and open mounts |
| `tenantLeases` | tenant leases | the tenant, height and equipment, monthly rent, escalator and when each expires |
| `recoveryReport` | recovery report | the drive and its fault, what was recovered by folder and how complete, and the delivery |
| `escrowAnalysis` | escrow analysis | taxes and insurance paid from escrow, the shortage and the new monthly payment |
| `delinquencyQueue` | delinquent loans | days late, the past-due amount, the last contact and the next step |
| `lossTriangle` | loss triangle | A paid loss triangle by accident year and age in months, the development factors and the ultimate losses |
| `cellBalances` | cell balances | premium, paid losses, reserves and capital against the minimum |
| `contentsInventory` | contents inventory | each item by room, its age, replacement cost and depreciation |
| `collateralInspection` | collateral inspection | equipment and stored grain counted and checked against the loan |
| `operatingLine` | operating lines | drawn and repaid by month against the limit, with what is left |
| `groupLoans` | group loans | members, amount, cycle, the next meeting and repayment status |
| `stackingPlan` | stacking plan | each floor drawn as a band split by tenant suite, with vacant space dashed |
| `tourBook` | tour book | the buildings on a tour with the space, asking rent, and notes for each stop |
| `cropShare` | crop share settlement | the crop sold, the landowner's and tenant's shares, shared costs and what each is owed |
| `divisionOrder` | division order | the well, the owner's decimal interest and how it is figured, to sign and return |
| `interestDeck` | interest deck | each owner, interest type and decimal, pay status, and the decimals adding to one |
| `licenseeApprovals` | licensee approvals | each licensee submission by stage, waiting on the brand or the licensee |
| `minimumGuarantees` | minimum guarantees | guaranteed, royalties earned so far, the shortfall and when it is due |
| `signalFlow` | signal flow | inputs on stage through the stage box and console to mains and monitors |
| `costumeChecks` | costume check-in | each costume returned with its pieces counted, damage noted and the deposit to refund |
| `rentalFleetBoard` | rental fleet board | each boat out, due back or ready, with the renter and time left, and today's takings |
| `priorArtMatrix` | prior art matrix | each reference against each claim element, showing which disclose it |
| `noiseContours` | noise contours | rings of falling sound level around a source on the site, and the measuring points |
| `soundReadings` | sound readings | time, Leq, Lmax and L90, the meter used and the conditions |
| `containmentPlan` | containment plan | work rooms sealed off on the floor plan, the decon chamber and the scrubber exhaust |
| `clearanceTests` | clearance tests | spore counts by room against the outdoor sample, passed or failed |
| `airSamples` | air samples | location, type, fibre count against the limit, and the result |
| `sceneWorkOrder` | scene work order | the scene, the areas affected, the crew's steps, protective gear and waste |
| `wardAccounting` | ward accounting | assets at the start, money in and out, and assets at the end |
| `interpreterAssignments` | interpreter assignments | each interpreter's jobs by time, with the place and the setting |
| `respiteBookings` | respite bookings | beds by night for the week, with each guest's stay and the beds still open |
| `visitObservation` | visit observation | who came, when, what the monitor saw, and any time the visit was stopped |
| `rangeOfMotion` | range of motion | flexion and extension in degrees against the goal |
| `lamenessExam` | lameness exam | the gait graded at each leg, flexion tests, nerve blocks and the vet's findings |
| `cogginsTests` | Coggins tests | when drawn, the result, when it expires, and horses due a new test before travel |
| `glucoseLog` | glucose log | fasting and after-meal readings by day against the target range |
| `classSessions` | class sessions | topic, date, educator, who came and the hours each counts for |
| `simulationOrder` | simulation order | the site, position and immobilization, the scan, and the dose planned |
| `fractionLog` | fractions delivered | date, dose given, the dose so far, imaging and notes |
| `collectionKits` | collection kits | each family's kit by due date, where it is, and the courier on standby |
| `dewarMap` | dewar map | canisters in the liquid nitrogen tank, how full each is, and the nitrogen level |
| `bodyComposition` | body composition | weight, body fat and lean mass over the program |
| `symptomScores` | symptom scores | the total and severity charted down to baseline, and each symptom's rating |
| `returnToPlay` | return to play | six stages with the day each was cleared and the next step |
| `examRequests` | exam requests | the patient's room, the views ordered, priority and the tech |
| `testReadiness` | test readiness | practice scores by subject against passing, and who is ready to sit |
| `lessonRecords` | lesson records | each lesson presented to a child by area, and whether it is practised or mastered |
| `drinkPractical` | drink practical | the drinks called, each one's build checked step by step, the time and the score |
| `projectSignoffs` | project sign-offs | each student's projects by subject and the instructor who signed |
| `graffitiReports` | graffiti reports | each report pinned where it was seen, coloured new, scheduled or removed |
| `playgroupBoard` | playgroup board | dogs in each yard by size and temperament, with who needs a rest break |
| `lockerMap` | locker map | each member's locker, the vacant ones and lockers with rent past due |
| `humidorInventory` | humidor inventory | count on hand, price, and the humidity and temperature today |
| `tapBoard` | tap board | what pours on each line, its style, and how much is left in the keg |
| `sailingLevels` | sailing levels | the course passed, skills still to show, and hours on the water |
| `discCourseMap` | course map | each hole's tee, basket and fairway with its length, around the pond |
| `courtGrid` | court grid | who has each court, open slots, lessons and the ball machine, for one day |
| `challengeLadder` | challenge ladder | members by rung, wins and losses, open challenges and the deadline to play |
| `arenaMap` | arena map | the two bases, barriers, the centre tower and the wall sensors |
| `missionScores` | mission scores | each player's team, tags given and taken, base hits and the final score |
| `scareZones` | scare zones | each room in order, its scare level and actors |
| `bedPlantings` | bed plantings | A garden's beds on the site plan with the accessions planted in each and labels still to replace |
| `trailMap` | trail map | three trails in colour with their lengths and the numbered stations along them |
| `programRoster` | program roster | who signed up, ages, the leader, and who has paid or is on the wait list |
| `exhibitEntries` | exhibit entries | the exhibitor, the entry, the judge and the ribbon |
| `midwayMap` | midway map | rides, the food stands along the midway, barns, the exhibit hall and the gate |
| `bodyChart` | body chart | front and back outlines with areas to work and areas to avoid, and the pressure asked for |
| `audioWiring` | wiring diagram | battery, fuse, amplifier, head unit and speakers, with power, signal and ground runs |
| `setupSheet` | setup sheet | action, relief, nut and intonation measured before and after, strings and work done |
| `recordingQueue` | recording queue | type, parties, pages, fee and why any were rejected |
| `indexBook` | grantor and grantee index | every recorded document by party, with the book and page and the date |
| `scaleTests` | scale tests | test weights applied, readings against tolerance, and the seal or rejection |
| `complaintMap` | complaint map | each case where it is, coloured by status, with the inspector's list below |
| `resourceRequests` | resource requests | what was asked for, by whom, priority and who fills it |
| `trapCounts` | trap counts | Mosquito trap counts by week at each trap, against the action threshold, with virus test results |
| `sprayZones` | spray zones | each zone, its night and method, and the trap sites |
| `caseloadBoard` | caseload board | open cases, felonies, trials set and the next court date |
| `berryRows` | rows by ripeness | each row's variety and when it is ready, so pickers go to ready rows first |
| `freezeWatch` | freeze watch | block temperatures overnight against the danger line, wind machines and alerts |
| `packoutReport` | packout report | bins delivered, cartons packed by grade and size, culls and the grower's return |
| `roundupSheet` | roundup sheet | each animal through the chute with tag, sex, weight, vaccines and where it goes |
| `bedFeedings` | bed feedings | each bed's feed, moisture and temperature, and castings harvested |
| `trayRack` | tray racks | each shelf's crop, sowing day and harvest day, and empty slots |
| `standingOrders` | standing orders | what each takes on which delivery day and the weekly value |
| `pruneProgress` | pruning progress | vines pruned against the plan, crew hours and the blocks left |
| `brixSamples` | brix samples | a block's sugar, acid and pH by sample day charted against the pick target |
| `baleStack` | bale stacks | each stack's cutting and bale count, so orders are loaded from the right stack |
| `hayTests` | forage tests | protein, fiber and relative feed value, so buyers see the quality they pay for |
| `cordOrders` | cord orders | the wood, the amount, stacking and the truck that takes it |
| `tubeLayout` | tube layout | each tube's colour and length, blacked-out crossovers and the transformers |
| `hullLayup` | hull layup | each ply of glass or carbon with its weight and resin, and the cure |
| `deckLayout` | deck layout | hatches, cockpit, bungees and toggles placed on the deck seen from above |
| `sailPlan` | sail plan | the main and jib on the rig with their edge lengths, cloth and reefs |
| `sailMeasurements` | rig measurements | I, J, P and E, the luff and foot, and the hardware, as the sailmaker takes them |
| `waxToBronze` | wax to bronze | waxes, shells, pours, chasing and patina, by stage on a board |
| `patinaRecord` | patina record | chemicals, heat and coats in order, the wax and the colour the artist approved |
| `paintSchemes` | paint schemes | the colours, finish and eyes for each lure body, and how many of each run |
| `dieLayout` | die layout | labels across and around the web, gaps and trim, and how many fit a frame |
| `pressCheck` | press check | colour against the proof, registration, die cut and the customer's sign-off |
| `formSchedule` | form schedule | which product each form casts this week and forms free to book |
| `gearInspection` | gear inspection | pitch diameter, runout, tooth profile and the quality grade |
| `harnessBoard` | harness formboard | the trunk, branch lengths and connectors as laid out on the board |
| `cycleRecord` | cycle record | chamber phases, temperature and gas, the dose and release of the load |
| `biIndicators` | biological indicators | placed, incubated and read, and whether the load may be released |
| `pickupBarrels` | grease barrels | the fill of each barrel, the last pickup and what is due today |
| `ringCourses` | bin elevation | ring courses from the eave down with their gauges and the rings left |
| `anchorBolts` | anchor bolt check | bolt circle, projection, spacing and the concrete cure |
| `missionLog` | mission log | scene or transfer, lift-off and landing, the receiving hospital and the crew |
| `seatMap` | coach seat map | seats sold, held and open by row and letter, the driver, door and washroom |
| `baggageTags` | baggage tags | the tag, the passenger, the stop each bag comes off at and the bay it rides in |
| `badOrders` | bad-ordered cars | the defect, the owner's mark, the track it waits on and who repairs it |
| `repairBilling` | repair billing | each job by code with labor and material, and the total billed |
| `tripTimes` | trip times | each stop's actual arrival charted against the contract schedule, and late trips |
| `loadTickets` | load tickets | the truck, species, scaled tons and the pay to the hauler |
| `escortRoutes` | escort route | An oversize load's escort route on a plan, with each bridge, power line and turn it must clear |
| `inBondLog` | in-bond log | the importer, the goods, quantity in and out and the days left in bond |
| `bondWithdrawals` | withdrawal | the entry, the lines and quantities taken, duty owed and the customs filing |
| `pullRequests` | pull requests | the bottles asked for, their rack, when they are wanted and pickup |
| `vmiBins` | managed bins | each bin's part, the count, the min and the refill |
| `standingOrderGrid` | standing order grid | each customer's usual cases by weekday, with this week's changes |
| `jobsiteDrops` | jobsite drops | the contractor, the site, what goes on the truck and the drop window |
| `returnCredit` | return credit | the lines returned, condition, restocking fee and the credit |
| `surfacingQueue` | surfacing queue | the account, the Rx, the lens, the step and the promise date |
| `shelfAudits` | shelf audit | each facing counted, out of stock and wrong tags, and the reorder |
| `bindingRelease` | binding release check | the skier's height, weight, age, type and boot sole set the DIN, then a tested release |
| `seasonLeases` | season leases | the renter, the gear, sizes, the deposit and the return date |
| `livestockTanks` | livestock tanks | each livestock tank with its species, count, days in quarantine and health |
| `aquariumWater` | water tests | temperature, pH, ammonia, nitrite, nitrate and salinity, with a dose |
| `projectKits` | project kits | the pattern, the yarn and skeins in each size, the price and kits on the shelf |
| `seatingAssessment` | seating assessment | body measurements, posture and skin risk, transfers and the chair or scooter fitted |
| `spaSiteCheck` | site check | the pad, power, access widths and overhead clearance, ready or not |
| `deliveryPath` | delivery path | from the truck up the driveway, through the gate and to the pad |
| `fixtureSchedule` | fixture schedule | each room's fixtures with model, finish, quantity, price and order status |
| `subscriberPulls` | subscriber pulls | each subscriber's titles, the books in this week and what waits in their box |
| `pickupList` | pickup list | each line to re-read by chapter and timecode, the reason and the session |
| `chapterQc` | chapter quality check | noise floor and peaks by chapter, and the flags each chapter raised |
| `cueSpotting` | cue spotting | each cue's timecode in and out, what it is, the source and its state |
| `lineReview` | line review | concepts, copy, art, final and approved, with each card's state |
| `adPlacement` | ad placement | sold, proof out and open spaces by size |
| `merchantApplication` | merchant application | the business, its volume and ticket sizes, pricing and the owner |
| `residualSplits` | residual splits | each merchant's volume, net revenue and the agent's split |
| `scheduleOfAccounts` | schedule of accounts | the invoices sold, their debtors and amounts, the advance and reserve |
| `reserveReleases` | reserve releases | the invoices paid by debtors, the reserve held, fees and the release |
| `sellerFinancials` | seller financials | revenue and seller's discretionary earnings by year, and the add-backs |
| `ndaLog` | NDA log | when, their funds and experience, and what they were sent |
| `submissionQueue` | submission queue | the risk, class, premium sought, the underwriter and due date |
| `bindingAuthority` | binding authority | the classes, limits and states it may bind, and what is used |
| `experienceMod` | experience mod | expected and actual losses, primary and excess, and the mod |
| `tourRoute` | tour route | the stops in order with their times, from the locator's office |
| `referralFees` | referral fees | each renter placed, the property, the rent and the fee |
| `relocationBudget` | relocation budget | each benefit's allowance, spent and left, with the tax gross-up |
| `homefindingTours` | home-finding tours | each day's tour, the area and the destination agent |
| `hitchCheck` | hitch check | ball size, coupler, chains, lights and brakes, signed by the renter |
| `trailerYard` | trailer yard | each stall with its trailer and type, whether it is in, rented out or in repair |
| `scaffoldElevation` | scaffold elevation | bays, lifts with their heights, braces, planked levels and the tag |
| `scaffoldTag` | scaffold tag | green, yellow or red, who inspected it, the duty rating and the conditions of use |
| `depositionCalendar` | deposition calendar | An expert witness's depositions, trials and report deadlines on a month calendar, with the case each belongs to |
| `exhibitList` | exhibit list | number, what each shows, its source and whether it is produced |
| `fundsTracing` | funds tracing | the accounts they passed through, each transfer total and what is found |
| `scheduleOfLoss` | schedule of loss | each category of loss with the amount claimed and found, and the basis |
| `plantingPlan` | planting plan | trees, shrubs and perennials keyed to the plant schedule, beds and walk |
| `plantSchedule` | plant schedule | each key with its botanical and common name, size, spacing and count |
| `turningCounts` | turning movement counts | left, through and right for each approach in the peak hour |
| `signalTiming` | signal timing | each phase's green split in two rings across the cycle, with the barrier |
| `boringPlan` | boring plan | each soil boring on the site with its depth, drilled or still to drill |
| `boringLog` | boring log | layers by depth with their description, blow counts and where water was found |
| `photometricGrid` | photometric grid | foot-candles at desk height on a grid around the fixtures, low points marked |
| `fixtureCutsheets` | fixture cut sheets | type, maker's model, lumens, colour temperature and cut sheet |
| `grantCalendar` | grant calendar | letters of intent, full proposals and reports |
| `budgetJustification` | budget justification | each line's request, the match and the reason it is needed |
| `onCallMessages` | client messages | caller, callback number, the message and whether it was delivered |
| `messageScripts` | call script | greeting, questions to ask, what is urgent and who to page |
| `completionCertificates` | completion certificates | case number, court, hours finished and when it was sent |
| `cohortTracker` | cohort tracker | modules finished, attendance and assessment pass rate charted by cohort |
| `cardIssuance` | cards issued | card number, student, course, class date, expiry and claim state |
| `seatAssignments` | seat assignments | each candidate at their seat with their exam, open and broken seats and the proctor desk |
| `proctorLog` | proctor log | check-ins, breaks, incidents and seat changes, each timed and tied to a seat |
| `sessionPlaylist` | session plan | each song or activity in order, its goal and minutes, for one client |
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
| `lunchCounts` | lunch counts | meals served against reservations, new diners and the donation collected |
| `matchSupport` | match support | months matched, the last check-in and how it is going |
| `partnerOrders` | partner orders | Diaper orders from partner agencies by size for the month, with what was packed and when it is picked up |
| `conflictCheck` | conflict check | the applicant, the opposing parties and any match in past cases |
| `homeVisits` | home visits | the family, visitor, date, the visit's focus and whether it happened |
| `residentGoals` | resident goals | income, savings, credit and a lease, each ticked off |
| `beneficiaryBudget` | beneficiary budget | the benefit in, bills paid and spending money |
| `chalkRounds` | chalk rounds | cars marked with the time, and those now over the limit |
| `citationAppeals` | citation appeals | the citation, reason given, evidence attached and the hearing officer's decision |
| `cardPacks` | card packs | each pack, its price, how many sold and the sales against the cash count |
| `payoutLog` | payout log | each game's prize, the winning card, the winner and the witness, with tax forms over the limit |
| `raceEntries` | race entries | post position, horse, jockey, trainer, weight and morning line, with scratches |
| `claimingSlips` | claiming slip | the race and horse claimed, the price, the new owner and trainer, with funds on deposit checked |
| `targetScores` | target scores | the hits of each end drawn on the target face, with the scores by end and the running total |
| `cageGrid` | cage grid | each cage's pitch speed, who has it, teams and lessons, and open slots |
| `tableFloor` | table floor | every table with who is playing and the time on the clock, open and reserved tables |
| `tableTimers` | table timers | time on each table, the hourly rate and what the players owe so far |
| `ropesLayout` | course layout | platforms, each element between them, the zip line and which are open today |
| `elementInspection` | element inspection | cables, anchors, belay lines and harnesses checked element by element |
| `lineupSheet` | lineup sheet | the order of comics, each set's length and the light, with the running time of the show |
| `tableSeating` | table seating | the stage and each table with its party and size, open and reserved tables |
| `carSpots` | car spots | two fields facing their screens, taken and open spots, the snack bar and the projection booth |
| `stationAssignments` | station assignments | the teaching kitchen with each student pair at a station and its range |
| `classShopping` | class shopping list | each ingredient scaled to the students, what the pantry has and what to buy |
| `guestCounts` | guest counts | meals served by day charted for lunch and supper, with first-time guests and takeaways |
| `blendCards` | blend cards | each blend's produce by weight for one cup, its cost, price and margin |
| `dippingCabinet` | dipping cabinet | each flavour's pan and how full it is, with pans to swap highlighted |
| `mealChoices` | meal choices | guests, each entrée ordered and allergies, so the kitchen fires in time |
| `engravingProof` | engraving proof | the plaque drawn to scale with its screw holes and each line of text, for the customer to approve |
| `rugIntake` | rug intake | the tag, size, fibre and weave, its condition before cleaning and the quote |
| `yardVisits` | yard visits | each yard, its dogs, the gate code note, done or skipped and why |
| `gutterRun` | gutter runs | A roof drawn from above with its gutter runs, lengths and downspouts, and where the crew found a clog |
| `taxRoll` | tax roll | owner, assessed value, exemptions, the tax levied, paid to date and the balance |
| `delinquentNotices` | delinquent notices | parcels past due with balance, penalty and interest, by notice stage |
| `inspectionRoute` | inspection route | the stops on the street plan in order, with each permit and inspection |
| `inspectionResult` | inspection result | the permit, the inspection type, pass or fail, the corrections and the sign-off |
| `canalMap` | canal map | the main canal, its laterals and headgates, and each field's water today |
| `deliveryOrders` | delivery orders | each farm's headgate, flow ordered, start and hours, and the acre-feet charged |
| `shakeMap` | shake schedule map | each block with its variety and acres, shaken, drying on the ground or next up |
| `hullerReceipts` | huller receipts | field weight, meat pounds, turnout and foreign material by load and block |
| `storageTemps` | storage temperatures | pile temperature against the holding target charted, humidity and airflow |
| `gradeOut` | grade-out | sample weights by grade, defects and the percent of US No. 1 |
| `stillRuns` | still runs | bundles in, steam time and essential oil out for each run, with the yield by variety |
| `flightPens` | flight pens | pheasant, chukar and quail pens with the birds in each and a pen out for repair |
| `hatchLog` | hatch log | each incubator setting with eggs set, fertile, hatched and the hatch rate |
| `trapLines` | trap lines | each pond with its lines of traps, the lines run today and those skipped |
| `catchByRun` | catch by run | sacks and pounds from each pond and line, pounds per trap and the bait used |
| `chillHours` | chill hours | hours banked charted against each variety's need and the forecast |
| `thinningCrews` | thinning crews | crew, trees thinned of the block, fruit spacing checked and the day's pay |
| `pileTickets` | pile tickets | each truck's gross, tare, dirt and net tons at the receiving pile with its sugar |
| `pressLog` | press log | each pressing with the grower, fruit weight, oil out, yield and free acidity |
| `smokehouseLog` | smokehouse log | internal and chamber temperatures through a batch charted, with each batch's water activity |
| `blendSheet` | blend sheet | the leaves and botanicals by weight and share for one batch, with brewing notes and cost |
| `violinBench` | bench board | instruments by build stage from plates to varnish and set-up, with the client |
| `plateTuning` | plate tuning | tap tones and plate weights for the top and back, thickness at points, against the targets |
| `benchSchedule` | bench schedule | each bench and furnace by hour, with classes, rentals and gaffer time |
| `annealerLoads` | annealer loads | the pieces in each kiln, the anneal soak and cool-down schedule and the unload time |
| `panelNesting` | panel cutting layout | walls, roof, door and floor nested on the canvas roll, with the length used and waste |
| `trussProfile` | truss profile | chords, webs and plates of one truss with the span, pitch and overhang, and its lumber |
| `trussBundles` | bundle loads | each bundle's trusses, count and weight, its truck and the job site |
| `springLoadTest` | load test | load against deflection charted beside the rated rate, with each sample's rate and pass or fail |
| `crateDrawing` | crate drawing | the side panel with skid, cleats and the heat-treatment stamp, and the outside sizes |
| `hoopPlacement` | hoop placement | a shirt front with the logo in its hoop, offsets from center and shoulder |
| `stitchOut` | stitch-out sheet | the design, its thread colors in sew order with stitches, and machine settings |
| `flatPattern` | flat pattern | the blank with its bend lines, holes and sizes, and the gauge and bend deduction |
| `brakeSchedule` | brake schedule | jobs by brake with bends per part, tooling, setup and run time, in the order to run |
| `cleaningLog` | cleaning log | each lot run through the cleaner with weight in and out, shrink, screenings and purity |
| `germTests` | germination tests | the cold and warm germ, days on test, hard seed and whether the lot can be labeled |
| `windowCutList` | cut list | frame and sash pieces by profile for each window, with lengths, mitre and quantity |
| `glassOrder` | glass order | each insulated unit's size, glass build, low-E and gas, quantity and due date |
| `armoredStops` | route stops | the stops done, next and still to go, with each stop's window and bags |
| `bagManifest` | bag manifest | each sealed bag's number, customer, declared amount and who signed for it |
| `riderBoard` | dispatch board | jobs in columns by rider, with pickup, drop, the deadline and jobs waiting to assign |
| `truckLoadPlan` | truck load plan | each piece placed by stop so the first delivery comes off the rear door first |
| `deliveryStops` | delivery stops | customer, window, pieces, assembly and whether the customer confirmed |
| `reeferTrace` | reefer temperature trace | return air against the setpoint each hour from pickup to delivery, with doors |
| `stowagePlan` | stowage plan | each hold's cargo and tonnes filled, the holds still to load and the total stowed |
| `gangOrders` | gang orders | each gang's vessel, hatch, cargo, crew size and the start time ordered |
| `unitTally` | unit tally | pieces by length in one unit, with board feet worked out and the price on the tally ticket |
| `shadeLots` | shade lots | each lot's caliber, boxes on hand and held, so one job ships from a single lot |
| `sampleCheckouts` | sample checkouts | what each took, when it is due back and what is late |
| `colorOrder` | salon color order | tubes by shade and line with developer, priced against the salon's tier |
| `tireRackMap` | rack map | every bay's size and count on hand, with low and empty bays marked to restock |
| `paperCutDown` | cut-down sheet | press sheets nested on the parent sheet, the grain, the count out and the parents to pull |
| `bayPlanogram` | bay planogram | products on each shelf with their facings, the out-of-stock spots and the reset date |
| `baitTanks` | bait tanks | what is in each, count on hand, water temperature and oxygen, and what to reorder |
| `balloonOrders` | balloon orders | each order's balloons, colors, pickup or delivery time and its state |
| `sizeRun` | size run | pairs on hand against pairs sold in each size, with the sizes to reorder |
| `bestByList` | best-by list | products near their date, what to mark down and what to pull from the shelf |
| `tradeInGrading` | trade-in grading | the device, checks on screen, body, battery and lock, the grade and the offer |
| `palletLots` | pallet lots | where each came from, what is on it, the cost, items counted and its sale state |
| `roomMeasure` | room measure | the room plan with its carpet cuts, the seam and door, the roll width and what to order |
| `tinWall` | tin wall | every tea's tin and how full it is, with the tins to refill from the back stock |
| `fittingResults` | fitting results | carry, ball speed and spin for each club tested against the golfer's current club |
| `sheetIndex` | sheet index | every quadrangle sheet on a grid over the region, with its edition and whether it is due |
| `mapRevisions` | revisions due | what changed on the ground, the compiler, the target date and the stage |
| `shotBoard` | shot board | each shot of a sequence moving from layout through animation, lighting and comp |
| `theaterBookings` | theater bookings | each title's runs, holdovers and screens held, on a calendar |
| `filmSettlements` | settlements | weeks played, box office gross, terms, film rent due and what was paid |
| `dishAim` | dish aim sheet | the site, the look angles for the satellite, the mount and the signal readings |
| `benefitEstimate` | benefit estimate | salary, service and multiplier, the monthly benefit and each payment form's amount |
| `benefitElections` | elections | the member, payment form chosen, spouse consent and missing papers |
| `drawSchedule` | draw schedule | each budget line, the inspector's percent complete, drawn and still available |
| `petClaims` | pet claims | the pet, the vet visit, the amount claimed, what the policy pays and why it waits |
| `programLayers` | program layers | A reinsurance program's layers stacked by attachment over the retention, with each layer's limit and share placed |
| `placementSlip` | placement slip | the terms, the reinsurers' signed lines and how much is still open |
| `exchangeTimeline` | exchange timeline | the sale, the 45-day identification and 180-day closing marks, and today |
| `partyFittings` | party fittings | each member's fitting, measurements in, and pickup date |
| `rateIndication` | rate indication | on-level premium and trended losses by year, the loss ratio and the change indicated |
| `boothPlan` | booth plan | storage, LED wall, meeting room, demo stations, lounge and reception |
| `exhibitCrates` | crate list | each crate, what it holds, its size and weight, and where it is in transit |
| `pitchTracker` | pitch tracker | each pitch to a journalist moving from drafted to pitched, interested, interview and published |
| `coverageReport` | coverage report | placements by week, top-tier stories, reach and the list of articles that ran |
| `blowerDoor` | blower door result | house volume, airflow at 50 pascals, air changes an hour and the target after sealing |
| `energyUpgrades` | upgrade list | each measure, cost, rebate, yearly saving and payback |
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
| `licenseHours` | hours toward license | hours done against those required, charted, and what is left |
| `jurySchedule` | jury schedule | each student's instrument, accompanist and the faculty panel |
| `skillSheet` | skill sheet | each skill checked off when shown clean, with the coach's note |
| `procedureBoard` | procedure board | each patient's procedure, the doctor, turnover and cleaning |
| `prepCalls` | prep calls | prep instructions reviewed, ride home confirmed and who to call back |
| `spirometry` | spirometry | FEV1, FVC and their ratio charted, before and after a bronchodilator |
| `tympanogram` | tympanogram | compliance against ear canal pressure charted, with each ear's peak, volume and type |
| `jointCount` | joint count | tender and swollen joints marked at 16 sites, right and left |
| `virtualWaitingRoom` | virtual waiting room | how long each has waited, device check and who is next |
| `schoolVisitRoster` | school visit roster | grade, consent form, screening and the treatment given |
| `pocketChart` | perio chart | each tooth as a box with probing depths at three sites a side, deep pockets in colour |
| `bloodSupply` | supply by type | units on the shelf against target, charted, and the days each type will last |
| `bloodDrives` | blood drives | host, place and booked donors on a calendar, with what each drive still needs |
| `homeStudyChecklist` | home study checklist | documents, checks, interviews and the home visit, each ticked when done |
| `buildCrews` | build day crews | crew, leader, task and size, so each house has a crew every build day |
| `sweatEquity` | sweat-equity hours | built up month by month against the hours required, by kind of work |
| `benefitClaims` | claim tracker | intake, evidence, filed, decision and appeal, with what each waits on |
| `participantDay` | participant day | groups, outings, meals and therapy |
| `closetVisits` | closet visits | each family, household size, the items they took and their next visit |
| `puttingCourse` | course layout | each hole with its tee, cup, par and feature, and holes closed for repair |
| `sessionCheckIn` | session check-in | each skater's waiver, pass and helmet check for one session, and who is still out |
| `partyRooms` | party rooms | each birthday party, its skaters, setup and cleanup between them |
| `preserveFields` | field map | each field's cover, the birds released and the party hunting it today |
| `domeShows` | show schedule | each show, school group and live sky talk with seats sold |
| `houseTourRoute` | tour route | the ground floor plan, the docent's path through the rooms and minutes at each stop |
| `boatLineups` | boat lineups | each shell with its rowers by seat from bow to stroke and the coxswain |
| `curlingDraw` | draw board | the teams on each sheet, the end they are playing and the score so far |
| `endScores` | end scores | points for each team end by end, the hammer and the score of the end being played |
| `courtBookings` | court bookings | court bookings, open play sessions, lessons and the courts left free |
| `fishLog` | fish log | each fish with its source, the date it was frozen for parasites, received and use-by |
| `fryPlan` | fry plan | dozens to fry of each variety by batch, against last week's sales, and the fryer order |
| `glampMap` | site map | bell tents and cabins with the guests in each, today's turnovers, the bathhouse and parking |
| `rideAssignments` | ride assignments | each guest matched to a horse for the ride, by riding level, and the wrangler |
| `haulOutBoard` | haul-out board | the travel lift's hauls and launches for the day around high and low water |
| `boatYardMap` | yard map | boats on their cradles row by row with the work on each, and the travel lift slip |
| `bagPickups` | bag pickups | each customer's bags, weight, service and the driver's stop status |
| `bedSessions` | bed schedule | each client's session and minutes, bed cleaning and lamp hours |
| `lashMap` | lash map | the eye outline in five zones with the length of each zone, the style, diameter and curl |
| `fieldSchedule` | field schedule | games by field and hour, the age division and referees |
| `teamRosters` | team rosters | players with jersey numbers, forms on file and fees, and the coaches |
| `counterQueue` | counter queue | tickets waiting by service, their wait, and the window serving each |
| `titleTransfers` | title transfers | the vehicle, seller and buyer, lien release, odometer and fees |
| `scaleHouseTickets` | scale tickets | each truck's gross and tare, net tons, waste type and fee, with tons by hour |
| `landfillCells` | cell map | cells closed, the working face and its fill, the cell under construction and the next one |
| `curingBarn` | curing barn | racks by variety with bulbs hung and days into the 21-day cure, and which are cured |
| `seedStockLots` | seed stock | lots by variety with bulbs, clove size, storage spot and the planting date |
| `frostProtection` | frost watch | overnight field temperatures charted against the sprinkler start, and the run log |
| `uPickTally` | u-pick tally | pickers and pounds weighed out by field, with a weigh-out entry |
| `greenhouseBays` | bay map | bays with their rows of plants, the variety and the work going on in each bay |
| `trussHarvest` | truss harvest | trusses, kilograms, grade and the picker, with the week's total |
| `flockRecord` | flock record | average weights of toms and hens by week charted against target, with feed and losses |
| `processingSlots` | processing slots | barns booked into the plant by day, with the birds in each slot |
| `shearingDay` | shearing day | animals in shearing order with weight, toenails, teeth and vaccines done |
| `fleeceGrades` | fleece grades | each blanket's micron, grade and weight, with an entry for the next fleece off the table |
| `paddockRotation` | paddock rotation | each paddock grazing, resting or shut up for hay, the mobs in it and the days |
| `velvetHarvest` | velvet harvest | each stag's cut date, set weight and grade, the vet present and the tag number |
| `peanutGrades` | load grades | sound mature kernels, splits, damage, foreign material and moisture for a load |
| `tofuBatchLog` | batch log | soybeans soaked, soy milk Brix, coagulant, press time and blocks made for each batch |
| `charcuterieRoom` | drying room | rails of hanging salami by lot with the piece count, day and weight loss of each |
| `weightLoss` | weight loss | percent lost day by day charted toward the target, with each lot's weights |
| `brineTanks` | brine tanks | each fermenting tank with its pack, salt, pH and days in, and tanks ready to pack |
| `fermentLog` | ferment log | pH by day for each tank charted down to done, with the day's readings |
| `saltPans` | evaporation pans | the brine left in each pan, the days until harvest and the pan being raked |
| `bowBench` | bow bench | custom bows by stage from stave to tillering, finish and shooting in, with the client |
| `drawWeightTest` | draw weight test | draw force at each inch charted for the bows on test, with weight at 28 in and stack |
| `stopList` | stop list | the stops of each division with pitch, family and pipes, and the couplers |
| `pipeVoicing` | pipe voicing | each pipe's cut-up, toe and languid work, with an entry for the pipe on the voicing jack |
| `shedElevation` | shed elevation | walls, roof pitch, doors and windows drawn to scale with the spec |
| `shedQueue` | build queue | orders by size and style with the site prep, build date and crew |
| `boxBlank` | box blank | panels, glue flap and top and bottom flaps with cut and score lines and the sizes |
| `corrugatorSchedule` | corrugator schedule | orders in run order with flute, board grade, sheet size, linear feet and the time |
| `hoseAssembly` | hose assembly | hose, both fittings, length, crimp diameter and test pressure, with the price |
| `ovenRacks` | oven racks | carts of parts hung in the oven with the color on each cart and the cure setting |
| `cureProfile` | cure profile | oven air and part metal temperature through a run charted, and the time at cure |
| `platingLine` | tank line | each tank in order with its bath, temperature or rinse conductivity and titrations due |
| `tankTitrations` | titrations | each tank's reading against its range, the addition made and who ran it |
| `kilnLoads` | kiln loads | racks of block by kiln with the mix, count, steam cycle and the time out |
| `strengthGain` | strength gain | compressive strength by age charted for each mix against spec, with break tests |
| `lensJobs` | lens jobs | eyeglass jobs from received to surfacing, coating, edging and check, with the due date |
| `frameTrace` | frame trace | both lens shapes with their A and B box sizes, the bridge, the effective diameter and frame PD |
| `haulTickets` | haul tickets | material, loads and tons, with tickets to sign or dispute |
| `paratransitManifest` | ride manifest | each pickup with rider, mobility needs, trip, van and status |
| `vehicleRuns` | vehicle runs | each van's run of pickups and drop-offs by hour, breaks and the shop |
| `waterTaxiStops` | landings map | the harbor's landings on both shores, the loop between them and the next boat at each |
| `trolleyLoop` | trolley loop | the route around downtown with its eight stops and a stop skipped for a detour |
| `trolleyDepartures` | departures | each trolley, seats sold of its capacity and its state |
| `fuelIslands` | fuel islands | diesel lanes under the canopy and car islands by state, with a pump down |
| `truckParking` | truck parking | each spot, carrier, trailer, arrival and departure, and who is late |
| `moveSurvey` | move survey | the piano, the stairs and turns at pickup and delivery, the crew and equipment it needs |
| `shipmentLog` | shipment log | packages by carrier and service, weight, charge and pickup state |
| `marketOrders` | market orders | each store, its lines, order total, ship date and what holds it |
| `showroomLayout` | showroom layout | the product lines on display with their SKUs, new lines, the desk and entry |
| `casePacks` | case packs | each item's case and inner pack, cases in stock and items running low |
| `toolCribBins` | tool crib bins | each bin's item and level against its max, with empty and low bins marked |
| `wipeCertificates` | wipe certificates | serial, drive, method and result, with drives sent to shred |
| `refurbGrades` | unit grading | cosmetic checks for case, screen and keys, test results and the grade it sells as |
| `boxedCuts` | boxed cuts | each box's cut, grade, weight, pack date and cooler, oldest to ship first |
| `crateReturns` | crate returns | crates left and picked up at each stop, the balance out and a missing count |
| `cheeseCase` | cheese case | each cheese on its shelf with milk, age and price per pound, coloured fresh, aged or long aged |
| `cellarBins` | wine bins | each bin's wine and bottles left of 24, with empty and low bins to reorder |
| `vendorPayouts` | maker payouts | each consigning maker's items sold, sales, the shop's share and the payout due |
| `babyRegistry` | registry | each item wanted with its category, how many asked and bought, and what is still wanted |
| `poolWaterTest` | water test | the sample's readings against range and the chemicals to add for the volume |
| `ventingLayout` | venting layout | stove pipe, ceiling box and chimney through the roof with clearances and heights |
| `machineRepairTickets` | repair tickets | machines in for repair by status from checked in to ready, with parts and approvals |
| `issuePlan` | issue plan | each issue with its lead story, sponsor slot and the pieces still to file |
| `captionQueue` | caption queue | each job by due time with its captioner, media length, turnaround and state |
| `boothSessions` | booth sessions | each booth's bookings with talent, client, engineer and the kind of session |
| `fontLicenses` | licenses | each licensee by family, license type, seats or pageviews and renewal |
| `serverRack` | rack elevation | each server, switch and UPS in its slot, the CPU load of each server and the free U |
| `spliceMap` | splice map | splice closures along the feeder from the hub, the fiber count at each and its splicing state |
| `dropInstalls` | drop installs | each home's drop from the tap, the crew, the drop length, the light reading and state |
| `taxCaseBoard` | case board | each client's case moving from intake through filing, negotiation and resolution |
| `estateBinder` | estate binder | each document in it with its date, where the original is kept and whether it is signed |
| `floodZoneMap` | flood map | the lot and its building over the flood zone bands, with the base flood elevation |
| `floodCertificate` | flood certificate | the property, map panel, flood zone, and whether insurance is required |
| `planPayments` | plan payments | what each class of creditor gets over the plan and what it has received so far |
| `parentingCalendar` | parenting calendar | which parent has the children each day, exchanges and holiday time |
| `listingShotList` | shot list | each shot to take, ticked when done, with twilight and drone shots |
| `rentalFleetStatus` | fleet status | units out with patients, cleaning, ready to go and in repair, by type |
| `stagingInventory` | job inventory | each piece sent to a house by room, its tag, condition out and back |
| `roomStaging` | room staging | each rented piece placed in the room with its inventory tag, for setting up and pulling the job |
| `parcelLayers` | parcel layers | parcels by APN, the zoning line, wetland, utility easement and road, each one switchable |
| `adaFindings` | findings | each barrier by location with the measurement, the standard, priority and fix |
| `rampSlope` | ramp check | the ramp in section with rise, run, slope and landings measured against the limit |
| `sprinklerCoverage` | sprinkler layout | heads on the floor plan with the coverage of each, room by room, and the gaps left to cover |
| `treeSurvey` | tree survey | each tree on the lot by tag with its canopy, species, trunk diameter and condition |
| `taskSuccess` | task success | how many participants finished each task, the mean time and the errors |
| `clientContracts` | client contracts | each athlete's team, term, salary, the agent's commission and key dates |
| `keyBoard` | key board | each hook with its ticket, the cars parked, being brought up or with a runner, and free hooks |
| `valetTickets` | valet tickets | ticket, car, hook and state, from parked to being brought up to the door |
| `sweepLog` | sweep log | the dog and handler, areas covered, alerts and whether the client was told |
| `screeningReport` | screening report | identity, income to rent, rental history, records found and a recommendation |
| `lightPlan` | light plan | each run along the roof, gutter and windows with its length, bulbs and outlet |
| `takedownSchedule` | takedown schedule | each house, the crew and the hours booked |
| `hiveRemovals` | removals | where the colony was, how it was taken out, the comb and where the bees were rehomed |
| `trapChecks` | trap checks | the customer, the animal targeted, days set and when the check is due |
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
| `returnToPlaySteps` | return to play | six steps, each with its day, symptom check and the clinician who cleared it |
| `tripVaccines` | trip vaccines | each one recommended or required, given, due or declined |
| `rentalAssistanceQueue` | applications | household, rent owed, documents missing and the caseworker |
| `placementBoard` | placement board | job ready, applying, interviewing, offered and placed, with each next step |
| `mazeMap` | maze map | the paths cut through the field, the stamp checkpoints, dead ends, the entrance and the exit |
| `jumpLoads` | jump loads | each load by aircraft and call time with its jumpers, their exit weights and slots left |
| `ziplineCourse` | zip course | the platforms and the lines between them with each line's length and whether it is running |
| `waveStarts` | wave starts | each wave's group, cap color, athletes and the corral it lines up in |
| `triCourse` | course map | the swim triangle with its buoys, the transition, the bike loop and the run |
| `weighIns` | weigh-ins | each boat's fish, bag weight and big fish, the standings and a chart of the bags |
| `boardMovement` | movement | the tables with the pairs at each and the boards in play, and who moves where |
| `boardScores` | board scores | each table's contract, declarer, tricks and score for one board, and entering a result |
| `karaokeRooms` | room bookings | each party's booking, its size and the cleaning between them |
| `brothBatches` | broth batches | the broth, when it started, hours simmered and bowls left in each |
| `agingCabinet` | aging cabinet | the cuts on each shelf with the days they have hung, and which are ready to portion |
| `tapList` | tap list | the beer on each, its style and strength, the keg level and kegs to change |
| `guideAssignments` | guide assignments | each guest party with its guide, boat, water and departure |
| `housekeepingBoard` | housekeeping board | rooms due service today by housekeeper and their state |
| `clockBench` | clock bench | each clock from teardown through cleaning and repair to testing on the rack |
| `cartFleet` | cart fleet | carts by battery health and service due, the carts down and the service plan |
| `catSuiteBoard` | suite board | each suite with the cat staying, the owner, checkout and care notes, and open suites |
| `washStations` | wash stations | each booking with the dog, the full-service groom slots and cleaning |
| `unitHeadcount` | unit headcount | A detention center's headcount by housing unit against rated capacity, units over capacity and the last count time |
| `mooringField` | mooring field | each mooring in its row, the ones assigned, vacant or with an overdue permit, and the fairway |
| `bookmobileStops` | stops map | the day's stops in order on the town's streets with the time the van is at each |
| `soilTests` | soil tests | samples received with the grower, crop, pH, nutrients and the result sent |
| `hutchRows` | hutch rows | two rows of hutches with each doe or buck, breed and whether she has kits, is due, bred or open |
| `kindlingDates` | kindling dates | nest box days, palpation checks, kindling and weaning by doe and hutch |
| `shadeBeds` | shade beds | each bed's planting year, age, plants and what is due this season |
| `rootDig` | root dig | roots, green weight, dried weight and where each lot is in drying |
| `tobaccoBarnTiers` | barn tiers | tiers of hung sticks with the curing stage of each and the barn temperature |
| `leafGrades` | leaf grades | bundles and pounds by stalk position and color, with an entry for the next bundle |
| `flushResults` | flush results | embryos recovered, grade 1 and 2, degenerate, and what was done with them |
| `recipientSync` | recipient sync | device in and out, prostaglandin, heat check and transfer days for each group |
| `spawnShelves` | spawn shelves | racks of grain and sawdust spawn bags by culture and day, with ready and contaminated bags |
| `cultureLineage` | culture lineage | each culture's parent, generation and storage, so spawn traces back to its master |
| `logCourses` | wall courses | logs set, the course being set and those to come, with door and window cuts |
| `logHomeStages` | build stages | homes by stage from log yard to wall raising, roof, chinking and finish |
| `postLayout` | post layout | posts on centers around the plan, the slider, walk door and overhead door openings |
| `poleBarnQuote` | barn quote | size, posts, doors, roof and siding, with the price per square foot and total |
| `stairSection` | stair section | rise split into risers, treads and run, the stringer and the headroom under the floor above |
| `railingParts` | railing parts | newels, handrail, balusters and fittings with quantities and cost |
| `coatSchedule` | coat schedule | prep, primer, base, flake and top coat with start times and cure windows |
| `slabMoistureTest` | moisture test | calcium chloride and RH probe readings by spot against the coating limits |
| `boreProfile` | bore profile | depth at each rod, the utility crossed and the clearance over it |
| `boreLocateTickets` | locate tickets | ticket, job, utilities marked, start date and status |
| `towerAntennaStack` | tower elevation | antennas and dishes at their heights by tenant, with an install in progress marked |
| `climbChecklist` | climb checklist | rescue plan, harness and lanyard checks, RF exposure and the crew sign-off before climbing |
| `kilnCarSetting` | kiln car setting | stacks of brick set course by course on the car, the product of each stack and the count |
| `firingCurve` | firing curve | car temperature by hour against the target through heat-up, soak and cool-down |
| `smokerRacks` | smoker racks | trucks of racks with the lot and pieces on each, and the rack holding the probe |
| `smokeTemperatures` | smoke temperatures | chamber and fish internal temperature charted against the 145 °F hold |
| `ricePolishing` | rice polishing | rice variety, polish ratio, hours on the mill and the sake it brews |
| `moromiReadings` | mash readings | Baume falling and alcohol rising by day, toward pressing |
| `candyCookBatches` | cook batches | kettle, target and pulled temperature, pounds and the state of each batch |
| `toyCutList` | toy cut list | the toy's parts nested on the boards they come from, with sizes and the offcut |
| `toyFinishStages` | finish stages | toys by stage from sanding to oil, drying and packing, with the batch |
| `guideSpacing` | guide spacing | each guide's distance from the tip and its ring size along the blank, with grip and seat |
| `rodOrders` | rod orders | client, rod, grip and trim, price and where each rod is in the build |
| `headFitting` | head fitting | head size, shape and how the hat should sit, with the block chosen |
| `hatBlockingStages` | blocking stages | hats by stage from blocking and drying to brim, trim and fitting |
| `footTracing` | foot tracing | both feet outlined standing, with length, ball width and heel width of each |
| `bootBench` | boot bench | boots by stage from last and pattern to lasting, welting, soling and finish |
| `flowAndOutput` | flow and output | river flow and plant kilowatts by day, with energy for the week and spill days |
| `penstockProfile` | penstock profile | intake, penstock down the slope, powerhouse and turbine elevations and the gross head |
| `roomFixtures` | room fixtures | fixture, finish, quantity and amount, with swaps and backorders |
| `lightingQuote` | lighting quote | fixtures by room for a builder's house with quantities, the builder discount, tax and total |
| `hairColorWall` | color wall | each shade by family with tubes on hand, low and sold-out shades marked |
| `beautyReorder` | reorder list | products out or low with on hand, par and the quantity to order |
| `recitalCostumeOrders` | costume orders | costume, sizes, count, price and order state |
| `runnerFitSession` | fit session | the runner's miles and goals, gait notes, the shoes tried and the pair chosen |
| `footPressureScan` | foot scan | both feet with pressure by zone and the peak, to guide the shoe fit |
| `consignedSaddles` | consigned saddles | model, discipline, seat size, tree width, consignor, price and state |
| `saddleFittings` | saddle fittings | each fitter's barn visits and in-shop fittings by hour |
| `beadWall` | bead wall | each color by bead size with tubes left, empty and low bins marked for reorder |
| `beadClasses` | class calendar | beading, stringing and wire classes and open bead nights |
| `rugStock` | rug stock | each rug by style, origin, size and fiber with its price and whether it is out on trial |
| `rugHomeTrials` | home trials | rug, customer, out and due dates, value and whether it was kept or is overdue |
| `homeSalesLot` | sales lot | lots either side of the lane with each home's model and state, and the office |
| `modelFloorPlan` | floor plan | the rooms along its length with their sizes, the front door and dimensions |
| `dispenserLevels` | dispenser levels | each gravity bin's fill level, with bins to refill from the back marked |
| `refillSales` | refill sales | each container's tare, the product filled, gross and net weight and the price |
| `cookingDemos` | demo classes | each class by kitchen and hour with the instructor |
| `sharpeningTickets` | sharpening tickets | customer, knives, count, charge and state, with a repair to quote |
| `lakeHops` | lake hops | the base and the lakes it serves with flying minutes on each leg of the loop |
| `weightAndBalance` | weight and balance | weights at each station, the total and the CG on the arm scale inside its envelope |
| `launchSites` | launch sites | each field with this morning's wind and arrow, and go, hold or no-go |
| `balloonManifest` | balloon manifest | each booking, people, notes, weight and check-in, with a weight to confirm |
| `horseWorkHours` | horse hours | Carriage horses' working hours this week against each horse's limit, with horses at their limit rested |
| `carriageRoute` | carriage route | the loop from the stand past four sights, with the horses' water stop |
| `sightingChart` | sighting chart | the boat's track off the point and each sighting with its species and time |
| `speciesTally` | species tally | animals counted and trips they were seen on, charted by species |
| `fuelingRoute` | fueling route | the depot and fleet yards in order with the diesel gallons for each |
| `gallonsDelivered` | gallons delivered | each fleet yard, truck, units fueled, gallons and charge |
| `containerTracker` | container tracker | each box, port of loading, goods, sailed and due dates and where it is now |
| `bestByLots` | best-by lots | product, origin, cases on hand and whether to sell first or mark down |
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
| `syncLicenses` | sync licenses | each license by cue, licensee, use, fee, term and state |
| `scanBatches` | scan batches | each client's boxes moving through prep, scanning, quality check and return |
| `scanPageCounts` | page counts | pages prepped against pages scanned, with the week's totals |
| `lienBook` | lien book | each lien bought by county and parcel with its amount, rate, sale date and state |
| `lienRedemptions` | redemptions | liens redeemed and the interest received, with the totals for the half year |
| `hardMoneyLoans` | loan book | each fix-and-flip loan by property and borrower with amount, loan to value, rate and maturity |
| `rehabDraws` | rehab draws | each draw by property with the work, amount asked, amount paid and state |
| `rtoPaymentsDue` | payments due | agreements with a payment due this week, the item, weekly amount and follow-up |
| `rvSpaceMap` | space map | each space by row and length, rented, open, held or past due, along the aisle |
| `gateLog` | gate log | each gate opening by time, space, tenant and vehicle, and the codes denied |
| `inflatableDeliveries` | weekend deliveries | each unit's drop-off and pickup by crew, address and time |
| `inflatableSetup` | setup checklist | site, anchoring, blower and the safety talk, ticked by the crew at each drop-off |
| `bikesOut` | bikes out | bikes out, ready, being cleaned and in repair, by kind of bike |
| `bikeReturnCheck` | return check | the bike, its condition point by point, damage noted and any charge |
| `huntingTractMap` | tract map | the boundary, access road, parking, food plots and each stand with its kind |
| `huntingSeasonLeases` | season leases | each tract with its acres, lessee, hunters allowed, price and state |
| `treatmentTimeline` | treatment timeline | each visit, test and therapy session by date and provider |
| `medicalSpecials` | medical specials | each provider's bills, the amount billed and paid, and whether records are in |
| `transferLookBack` | look-back | each transfer of assets in the past five years with its amount and how it is classed |
| `benefitsChecklist` | benefits checklist | the papers to gather for a long-term care application, ticked as they come in |
| `modelSiteBase` | model base | contours, the new and existing buildings, trees kept or removed and the street |
| `modelParts` | model parts | each part with its material, count, how it is made and state |
| `failureSiteSketch` | site sketch | the column grid, the collapsed bay and each numbered evidence tag |
| `failureEvidenceLog` | evidence log | each tagged item with what it is, where it is kept, who took it and state |
| `delineationMap` | delineation map | the parcel, the flagged wetland boundary and each data plot in upland and wetland |
| `wetlandPlotForm` | plot data form | the plot, its vegetation, soil and hydrology indicators and whether it is wetland |
| `testPitGrid` | test pit grid | every pit by row and column, positive, negative or not dug, and the provisional site boundary |
| `artifactCatalog` | artifact catalog | each find by catalog number, test pit, depth, description, class and count |
| `reserveComponents` | component inventory | each common element with its next replacement, useful life, life left and cost |
| `reserveFundingPlan` | funding plan | the projected reserve balance against fully funded over thirty years, every five years |
| `recoveryClassSplit` | class split | a building's depreciable basis by recovery class, with what falls in each class |
| `sampleReceiving` | sample receiving | each sample with client, source, tests, time in, temperature and state |
| `analyteResults` | results against limits | each analyte's result as a share of its limit, with the ones at or over it |
| `houseCallRoute` | house call route | the day's farm and home stops in order with time, patients and state |
| `vetVisitRecord` | visit record | the client and patient, what was found and done on the farm or at home, and the charges |
| `teardownStations` | teardown stations | each station, the worker on it and the units waiting there, from intake to steel and wood |
| `mattressMaterials` | material out | pounds of steel, wood, foam and fiber sold and share kept from landfill |
| `gaylordIntake` | gaylord intake | count, weight, data wipe or shred, and where each load stands |
| `commoditySales` | commodity sales | pounds, price a pound and revenue for boards, copper, drives, aluminum and steel |
| `trapsDue` | pumping due | trap size, last pumped and how far past due, overdue first |
| `pumpOutManifest` | pump-out manifest | the restaurant, trap, gallons pumped, condition, disposal site and both signatures |
| `yardSprayRoute` | spray route | the yards on this week's streets, sprayed, due or skipped, and the order the truck drives them |
| `barrierTreatment` | treatment record | the yard, the weather, areas treated, the product used and the technician |
| `binWashRoute` | wash route | the address, bins and plan, washed or skipped |
| `fingerprintAppointments` | print appointments | each applicant's time and the reason, such as licensing or adoption |
| `printSubmissions` | submissions | applicant, reason, agency, date sent and whether prints were rejected |
| `barberStudentHours` | student hours | theory, practical and clinic floor, charted by student |
| `clinicFloorChairs` | clinic floor | eight chairs with the student, the client's service and whether the chair is open |
| `groomSkillSignoffs` | skill sign-offs | bathing, drying, clipper work, scissoring and breed trims, signed by an instructor |
| `practiceDogs` | practice dogs | each dog, its owner's service and the student grooming |
| `hvacLabStations` | lab stations | each trainer unit, the team on it and the task, with faults set and units down |
| `certExamResults` | exam results | the exam, score against the pass mark and the date taken |
| `qualificationScores` | qualification scores | each student's target score by stage against the pass mark |
| `droneCourseField` | practice field | the figure eight, the box with corner cones, the pad and the pilot line, with maneuvers |
| `studentFlightLog` | logged flights | date, aircraft, minutes, maneuvers flown and the instructor who signed |
| `stemSessionRooms` | session rooms | robotics, coding and science sessions with the age group and the instructor |
| `robotBuilds` | robot builds | design, build, wiring, code and test, with each team's next step |
| `primaryToothChart` | primary tooth chart | A child's chart of the 20 primary teeth, lettered A to T in two arches, with caries, fillings and teeth lost |
| `dentalRecalls` | recall list | age, last visit, due date, whether the parent was reached, overdue first |
| `naturopathIntake` | patient intake | contact, reason for the visit, current medicines, allergies and lifestyle |
| `loungeChairs` | lounge chairs | who is in each chair, when the session ends, and chairs open or being cleaned |
| `graftZones` | graft zones | the scalp from above with the hairline, mid-scalp and crown zones and grafts in each |
| `graftFollowUps` | follow-up visits | next-day checks, suture removal and growth photos by patient |
| `volunteerRideMatching` | ride matching | pickup, destination, time and the driver matched |
| `literacyTutorPairs` | tutor pairs | since when, hours tutored, the learner's level now and the pair's status |
| `readingLevelGains` | level gains | Adult literacy learners' reading levels at intake and now, charted by learner, with tutoring hours and the average gain |
| `advocateCaseload` | advocate caseload | the child by initials, advocate, last visit, visit due and next hearing |
| `hearingDates` | court dates | review hearings, permanency hearings and reports due |
| `furnitureFloor` | warehouse floor | beds, mattresses, sofas, tables, dressers and kitchen kits, with stock |
| `furnitureAppointments` | client appointments | each family's time to choose furniture, with the referring agency |
| `smashSessions` | room sessions | each party's session, the crate of breakables chosen and the sweep-up |
| `tubingLanes` | lane status | the start deck, each lane open, grooming or closed, the runout and the carpet lift |
| `tubingSessions` | session tickets | Snow tubing session tickets sold against capacity for a weekend, charted by session, with sellouts marked |
| `ringSchedule` | ring schedule | the breeds judged in each ring by time, with the judge and the groups |
| `showEntries` | show entries | each dog with its breed, class, exhibitor and armband, and whether the entry is confirmed |
| `emergenceCase` | emergence case | the pupae on each species' rod and how many have emerged so far |
| `butterflyReleases` | release log | butterflies moved from the emergence case to the flight room, by species |
| `payPondMap` | pond map | each pond with the fish stocked last and when, the docks, the bait shop and the scale |
| `catchWeighOut` | catch weigh-out | an angler's fish by kind weighed at the scale and the price per pound to pay |
| `pearlBatches` | pearl batches | when each was cooked, its hold time left and when it must be tossed |
| `drinkQueue` | drink queue | each order from taken through shaking and sealing to picked up |
| `shellfishTagLog` | shellfish tags | each bag's harvest area, harvest date, dealer and the day it was emptied |
| `oysterMenuBoard` | oyster board | today's oysters with their harvest area, a tasting note and the price of each |
| `dimSumCarts` | cart floor | the tables with their guests, the kitchen, the cart aisle and where each cart is now |
| `tableStampCards` | table cards | dishes taken from the carts stamped by size, the count of each and the bill |
| `cottageMap` | cottage map | the cottages around the lake, booked or open for the week, with the beach and office |
| `summerWeeks` | summer weeks | each family's Saturday-to-Saturday stay and the turnover cleans |
| `dollRepairWard` | repair ward | each doll from admitted through restringing, repair and finish to going home |
| `outboardServiceBoard` | motor service | each motor from checked in through diagnosis and repair to the test tank |
| `winterizingChecklist` | winterizing | fogging, fuel stabilizer, lower unit oil, water pump and storage |
| `aquariumTankRoute` | tank route | each client's tank with its size, the service due and the visit order |
| `aquariumReadings` | water readings | ammonia, nitrite, nitrate and pH, charted and in a table |
| `diaperSwaps` | weekly swaps | each family's clean diapers dropped, soiled bag picked up and count |
| `floatRoomSessions` | float rooms | each float booked, the clean and filter cycle between, and open times |
| `meadowPlots` | meadow plots | each row's plots occupied with a stone marker, reserved or open, and the path |
| `intermentRecord` | interment record | the person, the plot, the shroud or casket, the marker and the GPS point |
| `memberRenewals` | renewals | each business with its dues level, renewal month and payment state |
| `eventSponsors` | event sponsors | each event's sponsors by level, the amount pledged and what is paid |
| `unitStatusMap` | unit map | each fire and ambulance unit on the streets by status, and the active call |
| `dispatchCallLog` | call log | each call's number, time, nature, location, units and state |
| `wardenZones` | patrol zones | A fish and wildlife office's patrol zones over the lakes, forest and river, with the officer and checks in each |
| `licenseChecks` | license checks | each angler or hunter checked, where, by which officer and the result |
| `infestationMap` | infestation map | noxious weed patches by species and size, which were treated, along the roads |
| `weedTreatments` | treatments | each patch sprayed or pulled, with the method, acres, crew and date |
| `certificateRequests` | request queue | each request by kind, the identity check and issue |
| `quailBrooderPens` | brooder pens | chicks in each pen by hatch week, their age and heat-lamp setting, and pens ready to move out |
| `quailHatchRates` | hatch rates | fertility of the eggs set and the hatch of fertile eggs, charted setting by setting |
| `velvetAntlerHarvest` | velvet harvest | antler type, cut weight and grade, with a form to record the next cut |
| `elkPastureRotation` | pasture rotation | the herd's paddock, days each paddock has rested and the next ones ready to graze |
| `shrimpRaceways` | raceway tanks | stocking date, days in, shrimp count and average weight of each tank |
| `shrimpTankWater` | tank water | dissolved oxygen and ammonia charted, with salinity and the action limits |
| `truffleTreeGrid` | tree grid | inoculated oak and hazel trees row by row, trees with finds this season and replants |
| `truffleHunts` | dog hunts | the dog, rows worked, truffles found and grams, with each find's grading state |
| `wildRiceBeds` | lake beds | each bed's ripeness from green to ready and harvested, with the landings ricers use |
| `greenRiceBuys` | green rice buys | each canoe's bed and pounds at the day's price, with the payout |
| `sorghumEvaporator` | evaporator pan | baffled channels from juice inlet to syrup draw-off with the Brix in each |
| `sorghumBrix` | juice brix | Sorghum juice and finished syrup Brix by cook, charted against the 74 °Bx finish |
| `canoeStations` | hull stations | stem molds and stations on 12 in centers with depth, set and to set |
| `canoeBuildLog` | build log | hull model, client, the stage of each and what was done last |
| `gunsmithJobs` | bench jobs | repairs and builds from intake through work, test fire and pickup |
| `barrelMeasurements` | barrel measurements | bore and groove, headspace gauges, length and muzzle readings |
| `mosaicCartoon` | mosaic cartoon | color zones with their area and tesserae counts for a commissioned panel |
| `mosaicCommissions` | commissions | from design and cartoon to cutting, setting, grouting and install |
| `letterpressForm` | press form | the lines of type, furniture around them and the quoins |
| `letterpressTicket` | job ticket | piece, quantity, stock and ink, the press run and the price |
| `castingPattern` | pattern drawing | the finished casting inside the pattern, with shrink, draft and machining allowances |
| `patternStorage` | pattern storage | pattern, part, material, rack location and last run |
| `pcbPlacement` | board placement | parts by reference designator, fiducials, and parts left for hand soldering |
| `reflowProfile` | reflow profile | board temperature against the target through preheat, soak, reflow and cool-down |
| `saunaPlan` | sauna plan | upper and lower benches, the heater with its clearance to wood, the door and seats |
| `saunaKitOrders` | kit orders | model and heater, customer, price and where each kit is in the shop |
| `playgroundFallZones` | fall zones | use zones around each piece, the swing zone front and back, and obstructions |
| `playgroundAudit` | safety audit | surfacing depth, use zones, entrapment, hardware and signs, with the inspector's sign-off |
| `seawallSection` | wall section | sheet pile, cap, tie-rod and deadman, with tide levels, mudline and pile embedment |
| `tideWorkWindows` | tide windows | daylight lows to work the toe, short and closed days, deliveries and inspections |
| `cleanroomLayout` | room classes | rooms by ISO class and room pressure cascading from the fill room out to the corridor |
| `particleCounts` | particle counts | 0.5 µm counts by room against the ISO class limit |
| `foamTakeoff` | foam takeoff | areas by assembly with foam type and thickness, board feet and sets needed |
| `foamThicknessCheck` | thickness checks | target against probe depth, with low spots to touch up |
| `sidingElevation` | wall elevations | the wall and gable with door, garage and window openings, net area and squares |
| `sidingOrder` | material order | siding squares, trim, wrap and fasteners with quantities and cost |
| `hideLots` | hide lots | supplier, hide type and count, date received and where each lot is in the process |
| `tanningDrums` | drum stages | hide lots by stage from soak and liming to tanning, retan and dyeing, and setting out |
| `bellProfile` | bell profile | lip, sound bow, waist, shoulder and crown, with diameter, height and thickness |
| `bellPartials` | tuning partials | hum, prime, tierce, quint and nominal in cents from ideal, before and after tuning |
| `coinGrading` | coin grading | each coin with its grade, value at that grade and the offer, with a coin to add |
| `coinBuyOffers` | buy offers | seller, what the collection holds, the offer and whether it was taken |
| `stampAlbumPage` | album page | the spaces of a definitive set, the stamps in place with catalog value and spaces still wanted |
| `stampApprovals` | approval books | who has each book, its stamps and value, and books due or overdue |
| `reptileRack` | enclosure rack | each animal's warm side and humidity against its range, with the ones off range marked |
| `reptileFeeding` | feeding log | each animal's meal this morning and whether it ate, with refusals to watch |
| `fishIceCase` | ice case | the trays left to right with price per pound and pounds left, low trays marked |
| `fishLandings` | boat landings | day, boat, species, pounds bought and price per pound, with what is still on ice |
| `standHarvestBoard` | harvest board | what was picked today, the amount put out, the price and anything ending soon |
| `honorBoxTally` | honor box tally | put out, left, sold and owed by crop against the cash counted |
| `kiteFrame` | kite frame | a diamond kite's spine, spar, sail and tow point with dimensions and its build list |
| `kiteRepairs` | kite repairs | customer, kite, the damage, the charge and where each repair stands |
| `flyBins` | fly bins | four families of patterns by hook size with the flies in each bin, empty and low bins marked |
| `riverFlowReport` | river report | flows on two rivers this week, charted by day, with the fishing call for each |
| `audiogramChart` | audiogram | thresholds for each ear at 250 Hz to 8 kHz on a dB HL scale, with the average loss |
| `hearingFollowUps` | fitting follow-ups | client, aids, fit date, the visit due and when, with overdue ones first |
| `wigHeadMeasure` | head measurements | the client's head measurements for the cap, hair choices and a note for the maker |
| `wigOrders` | wig orders | wigs from ordered through making, styling and fitting to picked up |
| `scrubOrders` | facility orders | tops, color and embroidery, the order total and its stage |
| `scrubEmbroideryProof` | embroidery proof | the logo and name placed on the top with their measurements and the threads to use |
| `trophyPlateLayout` | plate layout | the engraved lines on a brass plate at size with the margin and the plate's dimensions |
| `trophyTeamOrders` | team orders | league, what was ordered, how many, the total and where each order stands |
| `horseTrailerPlan` | trailer floor plan | a three-horse slant load with its tack room, doors, ramp and outside dimensions |
| `trailerLotStock` | lot stock | each trailer by stock number, model, hitch, year, price and status |
| `forkliftLoadChart` | load chart | rated capacity by load center at two lift heights, charted, with a load to check |
| `forkliftServicePlans` | service plans | customer, trucks covered, the interval, next visit and state |
| `truckSpecSheet` | spec sheet | engine, transmission, axles, mileage, condition and price for a buyer |
| `truckRecon` | recon stages | trucks from inspection through repairs and detail to front line |
| `horseVanStalls` | van stalls | each horse in its stall colored by the stop it comes off at, with the empty stalls |
| `horseHaulStops` | haul stops | the barns from pickup to delivery with miles on each leg and horses on and off |
| `placardCheck` | placard check | placards on four sides, the papers, the driver's checks and sign-off |
| `hazmatShippingPaper` | shipping paper | shipper, consignee, each entry's UN number, class, packing group and quantity |
| `boatTrailerLoad` | trailer load | beam and loaded height against the legal width and height limits |
| `boatTransportRoute` | transport route | the marina, scale, checks, overnight and launch ramp with miles on each leg |
| `exportCrateDrawing` | crate drawing | skid, floor and sheathing around the machine with its clearances and sizes |
| `crateQuote` | crate quote | the item's size and weight, crate type and options, with lumber, labor and the price |
| `oilDegreeDays` | degree days | heating degree days and deliveries by day, and accounts due by K-factor |
| `oilDeliveryRoute` | delivery route | the depot and houses in order with gallons for each and the no-heat call first |
| `mailboxWall` | mailbox wall | each box by number, open boxes, parcels waiting and rent due |
| `packageHoldLog` | package log | each parcel held for a box holder, its carrier and date, with old ones to return |
| `cardFoldLayout` | card layout | back and front panels, the fold, bleed and safe areas, and the trim size |
| `cardRackReorders` | rack reorders | the rack, empty pockets, cards to ship and where each reorder is |
| `engravingQueue` | engraving queue | scores from manuscript through engraving, proofing and the composer's approval |
| `sheetRoyalties` | print royalties | copies sold, list price, the composer's rate and the royalty due |
| `foleyCueSheet` | cue sheet | each cue by timecode with the sound, the pit or prop used and whether it is recorded |
| `foleyPits` | stage pits | the surface pits for footsteps, gravel to water, with their depth and any pit being refilled |
| `roleBreakdown` | role breakdown | each role, its type and term, and where its casting stands |
| `auditionSlots` | audition slots | each actor by role and room, in person or on tape, with callbacks marked |
| `giftRangeChart` | gift chart | each gift level, gifts and prospects needed, and gifts secured against the goal |
| `campaignMilestones` | campaign milestones | board asks, donor visits, the case statement and the quiet phase total |
| `focusRoomSetup` | room setup | the table with respondent and moderator seats, mic, camera, one-way mirror and viewing room |
| `recruitScreener` | recruit screener | the caller's questions with the answers that qualify or terminate a respondent |
| `valuationBridge` | value bridge | debt, cash, working capital and deferred capex, step by step |
| `comparableDeals` | comparable deals | each sale with revenue, EBITDA and the multiple, used or set aside |
| `catalogEarnings` | catalog earnings | each catalog held by source, performance, mechanical, sync and streaming |
| `catalogBids` | catalog bids | the price, trailing royalties, the multiple and where each bid stands |
| `taxNoticeTracker` | notice tracker | each client's IRS or state notice, the amount, the reply deadline and next step |
| `installmentPlanCalc` | installment plan | the balance, penalties and interest, the monthly payment and the months to pay |
| `apostilleOrder` | order intake | the client, the country, each document and its kind, speed and the fee |
| `apostilleRoute` | document route | notary or county clerk, the issuing office and where it is now |
| `trademarkDocket` | deadline docket | office action replies, statements of use, renewals and oppositions by mark |
| `markClearance` | mark clearance | marks found like the new one, their class and status, and the risk each poses |
| `towerRentLadder` | rent ladder | rent by year with its escalator, rent left on the term and the buyout offer |
| `leasedTowerSites` | lease sites | each landowner's tower with its lease state, offer under review or renewal due |
| `hangarRow` | hangar row | each unit by tenant and aircraft, nose in from alternate taxilanes, let, vacant or past due |
| `hangarWaitlist` | waitlist | each pilot by date added, the aircraft, the hangar kind wanted and any offer made |
| `soilSampleIntake` | sample intake | the lab number, grower, field, test ordered and where the sample is |
| `soilNutrientReport` | nutrient report | each field's pH, organic matter, phosphorus and potassium with the lime and fertilizer advised |
| `fireAssayBatch` | assay batch | each crucible's sample and charge weight with the gold bead weight and grade worked out |
| `assayCertificate` | assay certificate | each ore sample's gold and silver by fire assay, the method, limits and the assayer's sign-off |
| `timeshareWeeks` | owned weeks | each owner's week on the calendar, listed, under contract or sold |
| `timeshareListing` | listing sheet | the resort, unit, week, use, fees and asking price, ready to send to buyers |
| `taxAppealTracker` | appeal tracker | the assessed value, the value argued, the hearing date and the next step |
| `assessedValueCompare` | assessment comparison | the subject's assessed value per square foot against comparables, and the value to argue |
| `droneFlightGrid` | flight grid | the site boundary, serpentine lanes with spacing and overlap, and the launch point |
| `mappingDeliverables` | deliverables | each job's orthomosaics, contours, volumes and meshes, with dates and state |
| `subtitleTiming` | subtitle timing | in and out times, the text, its duration and reading speed, with lines too fast flagged |
| `subtitleQueue` | language queue | episodes from translation through timing, QC and delivery |
| `pollQuotas` | sample quotas | interviews completed by age group against the quota, with groups short or over |
| `pollCallShifts` | call shifts | interviewer teams by station block, with the evening cell phone shift |
| `birdNettingPlan` | netting plan | spikes on the parapet, ledges and sign, and netting under the dock canopy |
| `birdSiteVisits` | site visits | the property, the birds seen, work done and whether the deterrents are holding |
| `lotSweepRoute` | sweep route | each lot in order on the map, swept, next, to sweep or skipped |
| `sweepDebrisLog` | debris log | cubic yards and pounds from each lot, with what was in it |
| `ventAirflowReadings` | airflow readings | Dryer vent airflow before and after cleaning, in feet a minute, with the vent length and lint removed |
| `panelArrayCleaning` | array map | cleaned, still to clean, or cracked and skipped |
| `cleaningOutputGain` | output gain | kWh the day before and the day after and the gain |
| `sharpsKioskPickups` | kiosk pickups | how full the kiosk was, the boxes taken and the manifest number |
| `sharpsContainers` | containers out | shipped, due back, returned or overdue, oldest first |
| `cleanoutRooms` | room progress | not started, sorting, hauling and done, with the crew's note on each |
| `keepItems` | keep list | the item, room found, where it goes and whether it was cleaned |
| `nannyMatches` | family matches | the family's hours and ages, the candidate and the interview stage |
| `nannyPlacementSteps` | placement checklist | background check, references, trial day, work agreement and payroll |
| `poleClimbLog` | climb log | the pole, height, skill practiced and the instructor's pass or repeat |
| `poleYard` | pole yard | each training pole by height, the student climbing it and poles tagged out |
| `culinaryPracticals` | practical scores | mise en place, technique, taste and plating out of 10, with the total |
| `culinaryStations` | kitchen stations | twelve stations with the student and task, around the chef's demo table |
| `eslPlacement` | placement test | listening, reading, writing and speaking, and the level placed |
| `eslLevels` | class levels | the teacher, times, students enrolled against seats and the next start date |
| `curfewLog` | curfew log | each resident's sign-in time against curfew, with late returns and passes noted |
| `reentryGoals` | resident goals | job, ID and housing steps, the target date and progress, with the case manager |
| `pantryShelves` | pantry shelves | cases on each shelf, with units running low flagged for donors |
| `pantryVisits` | household visits | household size, town, what was given and first visits |
| `handSplintMeasure` | splint measurements | wrist, palm, hand length and thumb |
| `gripStrengthChart` | grip strength | Grip strength by therapy visit for the injured hand against the other hand, with the share of normal regained |
| `residualLimbMeasure` | limb measurements | A below-knee residual limb with circumferences every 4 cm from the patellar tendon, today against the last fitting |
| `prostheticFittings` | fitting stages | cast, check socket, fabrication, fitting and follow-up |
| `cornealMap` | corneal map | thickness by ring, the thinnest point and the bed left |
| `lasikDayList` | surgery day | each patient's time, eyes treated, procedure and whether pre-op checks are done |
| `familyPedigree` | family pedigree | who has the condition, who has died, and the proband |
| `geneticTestResults` | test results | the panel, lab, date back and whether results are disclosed |
| `limbVolumeChart` | limb volume | Arm volume by lymphedema clinic visit, the affected arm against the other, with the excess volume falling |
| `compressionGarmentOrders` | garment orders | the garment, class, size, insurer and delivery |
| `mohsStageMap` | lesion map | the lesion, stage 1 in quadrants with the positive margin, the stage 2 wedge and the final defect |
| `mohsDayCases` | day cases | patient, site, stage in progress, waiting on slides or closing, and the repair planned |
| `medicalEquipmentLoans` | loans | wheelchairs, walkers and beds, the borrower and the date due back |
| `nurseAssignmentBoard` | assignment board | submitted, interviewing, offer, credentialing and on assignment |
| `nurseCredentials` | credentials | license, life support cards, TB test and physical, soonest first |
| `pinballFloor` | machine floor | each machine along the walls with its plays since opening, up, down or waiting on parts |
| `pinballFaults` | machine faults | each machine's fault, when it was reported, the part needed and whether it is fixed |
| `dragTimeSlips` | time slips | reaction time, 60 ft, 330 ft, eighth and quarter mile times and speeds against the dial-in |
| `dragElapsedTimes` | elapsed times | Elapsed times by round for the cars in a drag strip bracket, charted against their dial-ins, with breakouts marked |
| `dogParkYards` | park yards | small dogs, large dogs and agility, with the double gates, water and dogs in each |
| `dogVaccineCheck` | vaccine check | each member dog's rabies, distemper and kennel cough dates and the records lapsing |
| `pettingBarns` | animal barns | each pen with its animals, the outdoor paddocks and the hand-wash stations |
| `farmSchoolVisits` | school visits | each class with its grade and size in the barns, the hayride and lunch |
| `orchestraSeating` | seating chart | chairs on arcs around the podium, colored by section, with players per section |
| `orchestraRehearsals` | rehearsal plan | full orchestra, sectionals by room and the pieces run |
| `jazzTables` | table map | the stage, the bar and each table seated, reserved for a later set or open |
| `jazzSetTimes` | set times | each band's sets, sound check and the late jam, for one week |
| `wineByGlass` | by the glass | each wine with its pour, glass and bottle price, cost and the margin per glass |
| `openBottleTracker` | open bottles | each bottle opened for glasses, how many days open, the glasses left and when to pour it out |
| `salsaBarWells` | salsa bar | each well in the counter filled to its level, with the refill line and the wells below it |
| `tortillaCounts` | tortilla counts | A taqueria's tortillas pressed and sold by hour, charted, with the waste and the hours that ran short |
| `hotDogCartSpots` | cart spots | where the cart stands on which days, with the commissary where it parks at night |
| `cartDailyTally` | daily tally | what was loaded, what came back, the items sold, cash and card, and the spot |
| `supperSeatings` | seatings | each table's party with size and the relish tray, by dining room |
| `fishFryCounts` | fish fry counts | A supper club's Friday fish fry plates by fish over six weeks, charted, to order the fish for next Friday |
| `treehouseMap` | site map | the woods, creek and trail, and each treehouse booked, open or closed for its check |
| `treeInspections` | tree inspections | the host tree, the attachment bolts, platform, rails and ladder, by an arborist |
| `houseboatDock` | dock slips | each slip off the walkway with its boat in, out on the lake until its return, or being cleaned |
| `houseboatCheckout` | checkout | the walk-through of the boat, the fuel and holding tank, damage and the deposit back |
| `hookTimingCheck` | timing check | needle bar rise, hook to needle clearance, needle height and tension against spec |
| `sewingRepairQueue` | repair queue | machines checked in, waiting on parts, on the bench and ready for pickup |
| `phoneIntake` | device intake | the device, the faults, its condition, the passcode choice and the quote |
| `phonePartsStock` | parts stock | screens, batteries and ports by model with counts on hand and reorder points |
| `ringResize` | ring sizing | the ring's metal and size now and wanted, the metal to add or take out, and the price |
| `jewelryEnvelopes` | job envelopes | each piece with its repair, the bench jeweler, the stage and the due date |
| `browMapping` | brow map | start, arch and tail found from the nose wing, pupil and eye corner, with the lengths in mm |
| `petPlotMap` | plot map | each garden's plots occupied, reserved or open, with the path and memorial bench |
| `petMemorials` | memorial orders | each stone or plaque with the pet, the wording proof, the plot and the setting date |
| `societyArtifacts` | collection catalog | each artifact with its accession number, donor, era, shelf and condition |
| `historyWalkTour` | walking tour | the old town's streets and the numbered stops along the route, with each year |
| `easementMap` | easement map | the conserved parcels with their acres, those pending, along the creek and road |
| `easementMonitoring` | monitoring visit | the parcel, the walk, what was seen against the terms, and photos |
| `civilProcessPapers` | civil papers | each summons, eviction or order to serve with the deadline, the deputy and the attempts |
| `sheriffPatrolZones` | patrol zones | the county split by the highways, each zone's deputy on shift and open calls |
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
| `roundRobinPool` | pool sheet | each bout in a matrix with wins marked V, and every fencer's victories, touches, indicator, place |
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
- `stateui-mcp/scripts/library/composed/`: the 1689 `*.composed.json` files (13, then 50 for single businesses, 9 for the dental office, 6 for the
  veterinary clinic, 11 for the farms, vending operator and uniform service, 2 for the plumber and daycare, 12 for the auto repair shop, bakery and accountant, 4 for the dry cleaner, 12 for the machine shop, airport desk, home health, mine and courier, 64 for the hundred businesses, 161 for the second hundred, 118 for the hundred new businesses, 140 for the third hundred, 126 for the fourth hundred, 141 for the fifth hundred, 150 for the sixth hundred, 134 for the seventh hundred, 129 for the eighth hundred, 185 for the ninth hundred, 197 for the tenth hundred, and 16 for the eleventh hundred); `scripts/library/screens.mjs`: the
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
