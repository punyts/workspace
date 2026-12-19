# Business blocks: canned businesses, apps, tests and open data

Status: designed (2026-12-12); nothing built.

Asked for on 2026-12-12:

> I want to build a whole system of blocks that a person or agent can use to build a business from the ground up. This
> is on top of the personal side, which allows users to create their own personal apps and share them. We will have
> other statenet providers like magnetic, that's ok, competition is good.

The owner named ten layers: businesses, apps, models, screens, components, themes, data, logic, localization and
testing. On models: "hierarchical (not a flat tree), relatable (hook to each other easily), scalable (can move from
small business to mid and large, and back down seamlessly), are bound to industries and app types". On businesses: "it
would come with all of the nessesary blocks, apps, data, etc. and they'd go through a configuration phase and it would
get set up". On logic: "shared across components and apps and even org". On testing: "Built in testing to ensure logic
and ui is working properly. [...] I'm not sure how we do this." Then, on this design: "Yes, write it", and "Let's go
through the plan and make sure we have everything covered". Then: "We will need to do extensive online research",
which nine research docs in `docs/research/` answer (2026-12-12): [data-standards.md](../research/data-standards.md),
[open-datasets.md](../research/open-datasets.md), [businesses.md](../research/businesses.md),
[apps.md](../research/apps.md), [screens.md](../research/screens.md), [scaling.md](../research/scaling.md),
[testing.md](../research/testing.md), [localization.md](../research/localization.md) and
[compliance.md](../research/compliance.md). This design cites them where they change it.

![Business blocks: what is planned](diagram-business-blocks.svg)

## The catalog

Asked for on 2026-12-12: "I would like this to be comprehensive. That means more businesses", then "Go top down",
then a diagram "that shows the businesses, each as a card with some detail. Do the same for the apps, screens and
components ... when you hover over a card, related cards, in any section are highlighted." Later: "Let's also stop
selection on hover, only when you click to select", and "add the vertical layer" between industry and business; the industries were then made exactly the NAICS sectors, and technology businesses were added where NAICS places them
(a hosting provider, a regional carrier, a cabling contractor, an electronics maker and an IT reseller), then the
manufacturing subsectors that had none, an electric co-op, a ferry operator, a fabless chip design firm and a contract
packager, then businesses that run on their own apps inside covered sectors (an alarm company, a fire protection
contractor, a franchisor, a pawn shop, a collection agency, a lumber yard, a medical equipment supplier, a dental lab,
a farm labor contractor, a land developer, a radio station, medical transport and an airport services operator).
Locksmiths, septic pumping, equipment repair, bakeries and butchers, imaging and hearing clinics, group homes, gas
utilities, parking and talent agencies are variants of listed businesses. Then "add the data": a models layer after the
components. Testing it with "What screens would a local bagel bakery business use?" found three gaps, fixed on
the owner's "Fix all three": a library screen several apps use took the first app's name, the cafe had no bake plan or
wholesale, and every business got every screen of its apps. A second test, "A mobile car mechanic business", found
that two different apps shared the code `+shopFloor`, that no business paired repair orders with field service or
kept a customer's vehicle, and that part-named cards lost what each app calls a screen; fixed on "Fix all three". A third, "A food truck business", found no stop schedule or commissary log, catering
booked as appointments and never invoiced, no staff or payroll, and the businesses' own new-model columns unread;
fixed on "Fix all four". A fourth, "How about a software company", found no engineering work, no recurring revenue or
deferred revenue, no account admin or privacy screens, shift screens shown to office businesses, and two model parser
bugs; fixed on "Fix all five". A fifth, "A dental practice", found almost no dental clinical work (the tooth chart a
line in the shared patient chart, which gave every practice every specialty's screens), no recall, insurance stopping
at the claim, no lab cases, and no screens for the orthodontist; fixed on "Fix all five" with `+dentalChart`,
`+orthoTreatment`, `+eyeCare`, three claims screens, SUBS for the practice and BOOK's recall list. A sixth, "A plumbing business", found no permits, no refrigerant or
backflow records, customer equipment in the company's own asset register, no van stock, and no callbacks, commission,
on-call or financing; fixed on "Fix all five" with `+tradePermits`, `+tradeRecords`, a `serviceTrade` trait over
FIELD and INV, financing in `+pricebook`, and the trades in the `tips` trait. A seventh, "A hair salon", found no client service record or colour
formulas, no booth rental, commission only as a report with no back bar, generic booking, and no stylist performance;
fixed on "Fix all five" with `+salon`, `+boothRental`, the `salon` and `walkIns` traits over BOOK, and DOCS and SUBS
for the salon. An eighth, "A restaurant", found reservations handled as appointments, no ordering by seat and
course, modifiers, comps or voids, no tip pools, labour cost or flash report, no off-premise orders, and costing that
stopped at the recipe, plus a regression from the salon fix: rebook at checkout used the same library part as BOOK's
online booking, so it took that screen's name and hid it. Fixed on "Fix all six" with `+reservations`,
`+restaurantOps`, `+offPremise`, POS screens, the costing screens in `+recipes`, and a build check that fails when one
app names one screen twice; that check also folded the duplicate `+volunteers`, `+classes` and `+fundraising` sections
of sectors 56–62 into those of 71–92. A ninth, "A construction company", found no jobsite record, change orders only
as an impact screen, no subcontractor management, no certified payroll or bonds for public work, and no closeout or
warranty; fixed on "Fix all five" with `+jobsite`, `+subcontractors`, `+publicWorks`, `+closeout` and the change
order log in `+jobCosting`, most of them on the library's unused construction site, inspection and change order parts. A tenth, "A law firm", found no intake or engagement, billing
that counted only hours, trust records short of Rule 1.15 (no three-way reconciliation or client statement), no
litigation work, no personal injury settlements, and no PEOPLE, bar admissions, CLE or ethical walls; fixed on "Fix
all six" with intake, costs, rates, fee arrangements, write-downs and paying from trust in `+matters`, four screens in
`+trust`, `+litigation`, `+injuryCases`, `+firmCompliance`, PEOPLE and the `office` trait. An eleventh, "A medical
practice", found no medications or prescribing, no orders or referrals, a visit note without a problem list,
immunizations, signing or coding, no care gaps or quality reporting, no telehealth, and no HIPAA administration or
provider credentialing; fixed on "Fix all six" with six chart screens in `+patientChart` (immunizations behind a
`vaccinates` trait), visit coding in `+claimsBilling`, and `+prescribing`, `+ordersReferrals`, `+careQuality`,
`+telehealth` and `+practiceCompliance`, shared with the other practices that need each. A twelfth, "An auto repair shop", found no vehicle data lookups, parts
not tracked on the repair order, no flat-rate pay or technician productivity, no digital customer approvals or
reminders, no shop compliance records, and no fleet accounts or comebacks; fixed on "Fix all six" with `+vehicleData`,
parts, hours, customer messages, reminders, comebacks and warranties in `+repairOrders`, flat-rate pay in PEOPLE behind
a `flatRate` trait, LOG, `+shopCompliance` and `+fleetAccounts`. A thirteenth, "A real estate brokerage", found the transaction only a card on
a board, commission accounting one missing screen, no listing intake or marketing, no buyer representation, no lead
routing and no agent roster beyond licences; fixed on "Fix all six" with listing agreement, MLS input, CMA and open
houses in `+listings`, and `+transactions`, `+buyerAgency`, `+agentAccounting`, `+leadRouting` and `+agentRoster`.
A fourteenth, "A property management company", found no vacancy marketing, rent collection only a calendar, no
renewals or deposit ledger, maintenance stopping at the work order, owner accounting one statement, and no rental
compliance; fixed on "Fix all six" with vacancy, renewal and deposit screens in `+leasing`, owner accounting in
`+owners`, and `+tenantPortal`, `+rentCollection`, `+propertyMaintenance`, `+commercialLeasing` and
`+rentalCompliance`, the portal, collection and compliance apps shared with the landlord. A fifteenth, "An accounting firm", found no client books, tax returns not tracked,
no client payroll, audit only a workpaper folder, no firm compliance, and no work-in-progress billing or client portal;
fixed on "Fix all six" with `+clientBooks`, `+taxReturns`, `+clientPayroll`, `+audit`, `+accountingCompliance` and
`+clientPortal`, work in progress and fees in `+practice`, and PEOPLE for the bookkeeping firm. A sixteenth, "An insurance agency",
found no carriers, no agency billing or producer pay, no policy service, renewals only dates, no quoting or binding
paperwork and thin compliance; fixed on "Fix all six" with `+carriers`, `+quoting`, `+policyService`,
`+agencyBilling`, `+retention` and `+agencyCompliance`, on the library's unused claim file, claim list, risk
decision and submission list. A seventeenth, "A veterinary clinic", found no pharmacy or controlled drug records, no
hospital or surgery records, no diagnostic orders or imaging, no wellness plans, pet portal or certificates, a visit
that did not turn into an invoice, and no boarding, grooming, aftercare or referrals; fixed on "Fix all six" with
certificates and visit charges in `+vetChart`, SUBS, `+vetPharmacy`, `+vetHospital`, `+vetDiagnostics`,
`+petPortal`, `+petCare` (its walk map now behind a `walks` trait) and `+vetReferrals`. The diagram app then passed
1 MiB, which statenet's copy of the document limit still refused; it now uses stateui-app's limit. An eighteenth, "A pharmacy", found no
clinical checks or intake work, controlled drug records that were only a stock ledger, no third-party reconciliation,
no wholesaler or supply chain records, no clinical services, and no patient portal, delivery or care home supply;
fixed on "Fix all six" with drug review, PDMP, prior authorizations and transfers in `+pharmacyDispensing`,
`+rxControlled`, `+rxReconciliation`, `+drugSupply`, `+pharmacyServices` and `+rxPortal`. A nineteenth, "A steel supply company", found no row for a
metals service center (423510), no weight-based units or pricing, no processing, no heat numbers or mill test
reports, no mill buying or scrap, and no flatbed loads or yard; fixed on "Fix all six" with `steelServiceCenter` in
Distribution, on `+wholesaleOrders` and `+warehouseOps` with `+metalsPricing`, `+metalProcessing`, `+heatTrace`,
`+millBuying` and `+flatbedLoads`. A twentieth, "A regenerative agriculture nonprofit", found no row
that joined the nonprofit apps to a demonstration farm, no farmer programs, no soil or ecological monitoring, no
regranting or federal grant compliance, no outcomes or credits, and no land access or earned income; fixed on "Fix
all six" with `regenAgNonprofit` in Associations and congregations, on `+fieldBook`, `+herdBook`, SUBS and POS, with
`+farmerPrograms`, `+soilMonitoring`, `+costShare`, `+impactCredits` and `+landAccess`. A twenty-first, "An online retailer", found fulfilment that
stopped at pick and pack, thin returns with no fraud or chargebacks, marketplace work that stopped at listing, no
profit per order, landed cost or tax nexus, no product content or reviews, and no demand planning; fixed on "Fix all
six" with `+warehouseOps` on `onlineStore`, marketplace health, repricing, ads and claims in `+channelListings`, and
`+parcelShipping`, `+returnsDisputes`, `+ecomProfit`, `+productContent` and `+demandPlanning`. A twenty-second, "A manufacturing company", found no
general product manufacturer, no maintenance, OEE or plant safety for most plants, no manufacturing costs, quality that
stopped at the plant's own inspections, material flow that stopped at a requirements worklist, and no product
development or compliance; fixed on "Fix all six" with `productManufacturer` in Equipment builders and
`+plantMaintenance`, `+mfgCosting`, `+qualitySystem`, `+materialFlow` and `+productDevelopment`, given to the
manufacturing rows they fit, and lockout/tagout, safety data sheets and permits in `+safety`. A twenty-third, "A trucking company", found dispatch built for local
runs rather than trips, driver pay that was one statement, no fuel or cost per mile, no safety program beyond the
compliance files, no customer rates, tenders or load boards, and no driver recruiting; fixed on "Fix all six" with
`+tripPlanning`, `+driverPay`, `+fuelCosts`, `+carrierSafety`, `+freightSales` (also the broker's) and
`+driverRecruiting`. A twenty-fourth, "A construction supply company", found no contractor-only
building materials distributor, lien rights and contractor credit as one missing screen, jobsite delivery as a ticket
and a map, no project sales, no commodity pricing or rebates, and no fabrication shops or rentals for the yard; fixed
on "Fix all six" with `buildingMaterialsDistributor` in Distribution, `+lienRights` (also the steel service
center's), `+jobsiteDelivery`, `+projectSales`, `+commodityPricing`, `+fabShops` and `+rentalCounter` for the
lumber yard. A twenty-fifth, "A dry cleaner", found intake that recorded the ticket rather than the
garments, no plant production, routes that stopped at a map, no alterations or specialty work, no chemical or
environmental compliance, and no claims, unclaimed garments or house accounts; fixed on "Fix all six" with
`+garmentIntake`, `+cleaningPlant`, `+cleanerRoutes`, `+alterations`, `+cleanerCompliance` with LOG, and claims,
unclaimed orders, ready notices and house accounts in `+laundryOrders`. A twenty-sixth, "A landscaping company", found no recurring
maintenance contracts, no design and build estimating, no snow removal, no crew costing or seasonal labour, no
irrigation, plant warranties or tree care, and no property measurements or commercial accounts; fixed on "Fix all
six" with SUBS, `+estimating`, `+maintenanceContracts`, `+designBuild`, `+snowRemoval`, `+crewCosting`,
`+irrigationCare` and `+propertyMeasure`. A twenty-seventh, "A cleaning company", found no industry
app at all: no residential plans or quotes, no visit checklists or quality checks, no janitorial contracts, no cleaner
pay or scheduling, no specialty variants, and no supplies, damage claims or insurance; fixed on "Fix all six" with INV,
`+cleaningPlans`, `+visitQuality`, `+janitorialContracts`, `+cleanerPay`, `+specialtyCleans` and
`+cleaningSupplies`. A twenty-eighth, "A pest control company", found no recurring programs, no termite
work, no devices or commercial IPM, no specialty services, no sales reps or inspection proposals, and no technician
licensing or truck stock; fixed on "Fix all six" with `+pestPrograms`, `+termiteWork`, `+ipmDevices`,
`+specialtyPest`, `+pestSales` and `+pestTechs`. A twenty-ninth, "A pool service company", found no water
chemistry, no weekly routes or visit records, no pool equipment or repairs, no seasonal or renovation work, no
commercial pools, and no tech pay; fixed on "Fix all six" with PEOPLE, `+waterChemistry`, `+poolRoutes`,
`+poolEquipment`, `+poolSeasons`, `+commercialPools` and `+poolTechs`. Then, asked to "do this in bulk" until
the blocks can represent any company (owner, 2026-12-13), one pass took every business with fewer than 12 industry
screens, 67 of them (six had no industry app at all), and gave each the trade's daily work, regulated records,
billing, variants and pay: 205 new apps and the shared codes each lacked, with apps shared where trades work alike
(`+storeReceiving`, `+shrinkControl`, `+cashierShifts` and `+storeLoyalty` for the shops; `+gymMembers` for gym
and studio; `+studioShows` and `+studentProgress` for the teaching studios; `+petStays` for the pet businesses).
The lab's `+bench`, `+samples` and `+labTesting`, written as one section the parser could not read, are three
sections again. Each sector file's Notes name what each business gained. A second pass added 55 kinds of company the
catalog lacked, each with its own apps (232 more): in making, an aquaculture farm, a metal mine, a power producer, a
gas utility, supplement, beverage and coffee makers, a restoration contractor and a pool builder; in trade, music,
bridal, firearms, tire and art shops, beer and wine and chemical distributors, a vending operator and an EV charging
operator; in services, a game studio, a record label, a fund manager, a payments company, an insurance carrier,
cybersecurity, environmental, market research and appraisal firms, a real estate developer, surgery, imaging, dialysis,
hearing and plasma centers, a private college, a flight school, a private investigator, a locksmith, a PEO, a scrap
yard, an auction house and a tree service; and in recreation and civic life, an amusement park, a ski resort, a casino,
a movie theater, a zoo, a summer camp, a parking operator, an animal shelter, a cemetery, a labor union, a political
campaign, a talent agency, a climbing gym and a shoe and watch repair shop. Six verticals are new (vending and
charging, funds and payments, recycling, auctions, parks and resorts, parking). Rows that already covered a requested
kind (bookstore, bike shop, boat dealer, sign shop, recording studio, surveying, PR, language school) were kept. A third
pass took the 48 businesses with 12 to 19 industry screens and added only their real gaps: 94 apps, among them
`+salonStateBoard` for the three salons, `+tradeLicences` for the electrician and fire protection, `+silicaControl` for
the countertop shop and the quarry, `+layaways` for the jewelry and sporting goods stores, and `+associationElections`
for the community and membership associations. Every app's Users line now names each business whose row lists it. A fourth pass
added 24 kinds of company the catalog lacked, among them an agritourism farm, an equestrian center, a well driller, a
marketplace operator, a subscription box company, a home warranty company, a podcast network, a fertility clinic, a
creator business, a wedding venue, a ghost kitchen and a minor league team, with 109 apps, and gave the software company
`+saasBilling` for metered plans, trials and churn. A cidery is a winery without the vineyard and an escape room is a
family entertainment center, so neither got a row. A fifth
pass added 16 more with 75 apps: a water and ice company, a millwork shop, a janitorial and packaging distributor, a
grocery co-op, a notary signing agency, a court reporting firm, an immigration practice, a patent and trademark firm, a
drone services company, an executive search firm, a credit counseling agency, a bail bond agency, a records storage
company, a pet crematory, a working band and a vacation club. It found existing rows already serving a sawmill, a sign
shop, a shoe store, a moving company, a talent agency, a hostel, a translation agency and a vacation rental manager.
Semiconductor fabs, hospitals, rail and pipelines stay out: large operators whose core systems no canned
business replaces.

The catalog lists what the blocks add up to, top down. Five sector catalogs cover every NAICS sector
(`docs/research/catalog-sectors-*.md`) and `catalog-shared-apps.md` gives the 17 shared apps' screens. Together they
name 20 industries, 69 verticals, 317 businesses, 1012 apps (17 shared, 995 industry), 3714 screens (354 in the library, 2994 from a new pattern, 366
new) and 105 components, 13 of them the composed parts of [business-composed-components.md](business-composed-components.md)
(a filter bar, an object header, an approval panel and ten more), built on 2026-12-13. The apps'
Models lines and the businesses' new-model columns name 4411 models: 269 in the library (`statenet/seed/4/model`)
and 4142 new. A retail bakery
(`retailBakery`, 311811 and 722515: bagel, bread and donut shops) takes the cafe's apps plus `+bakePlan` (pars, the
bake sheet, pre-orders, standing wholesale orders, day-old and allergen labels). A mobile mechanic (`mobileMechanic`,
811111) takes FIELD, BOOK and the repair shop's `+repairOrders` (renamed from the clashing `+shopFloor`), which now
holds customer vehicles and a vehicle's service history.

`node bin/catalog.mjs build` merges them into `docs/research/catalog.json`. It reads each library screen's components
from its part in `statenet/seed/4/component`, and gives a screen built from a pattern the components of its screen type.
The industries are the 20 NAICS sectors: a business falls in the sector of its code's first two digits, and the
build fails on one in none. NAICS was used because every business already carries a code, the US establishment counts
are published by it, and empty sectors show gaps in coverage. Cards show a short name (`SECTOR_NAMES` holds the full
one the drawer shows: "Health care" is Health Care and Social Assistance, so child care and food banks sit in it). An
online-only seller falls in Retail by what it sells, as NAICS 2022 classes it. `load` removes records the build no
longer has. A library screen is one card for every app that uses it; when the apps call it by different names
the card takes its part's name ("settings panel", "import export") instead of the first app's, and
`catalog.json` keeps what each app calls it (`uses`, by app code; not loaded). The build fails when one app code is
defined in two files that share no screen by name or library part: two apps took the same code.
A trait says which businesses use a shared-app screen that only some need (`## Traits` in
`catalog-shared-apps.md`: `counterSales`, `quotes`, `pipeline`, `ships`, `warehouse`, `lots`, `assembles`,
`tables`, `procurement`, `tips`, `office`, `recall`, `serviceTrade`, `salon`, `walkIns`, each with its businesses). A screen line ending `— for: <trait>` shows only to
businesses with the trait and `— for: not <trait>` hides from them; the 50 gated screens are the warehouse, shipping,
pipeline, formal purchasing, quote, kit, table, tips and on-account invoice screens. The build fails on a trait naming
an unknown business. A screen card stores its gate (`gate`, `hide`) and the app string of the apps that use it
ungated (`openStr`), and a business its traits, so a selected business lights only the screens it uses: the bagel
bakery reaches 128 of its apps' 150.
A model comes from an app's Models line: the backticked names before "missing" are library models, the italic ones
after it new. A bare name takes the module of the dotted name before it, a dotted name the research writes without its
scope (`manufacturing.productionRun.productionRun`) is matched to the one library model it ends, and a module named for
all its models (`business.invoice`, `industry.healthcare.billing`) is skipped. Missing models may be italic or
backticked, or plain words when none is marked; a bare missing name the library has since gained counts as the
library's only when its module is one the line (or, for a business row, the row's subjects and its industry apps)
names, so a software `release` is not `business.accounting.release`. A backticked module with its models in
parentheses (`` `industry.healthcare.clinical` (condition, observation) ``) counts each of them; a field list after a
model or a note in parentheses is left out. New models merge across apps by name. A business row's new models (`stop (place, window), commissaryVisit`, notes in
parentheses dropped) go to its industry apps, or to all its apps when it has none, unless one of its apps names them. `office` hides PEOPLE's shift roster, staff availability and clock in and out from
businesses that work office hours.
A vertical is the businesses of one sector that take the same industry apps (restaurants and bars: kitchen display,
recipes, catering; clinics: patient chart, claims billing, patient portal). `VERTICALS` in the script places each
business in one by hand, from the industry apps it takes, and the build fails on a business in none. The vertical is the
scope a business part is named in (`industry.<vertical>.business.<name>`); NAICS subsectors were not used, since they
group businesses by what they sell, which rarely changes the apps.
`load` writes the seven record maps into the local StateUI server's datasets (`catalog-industries`, `catalog-verticals`, `catalog-businesses`, `catalog-apps`,
`catalog-screens`, `catalog-components`, `catalog-models`, model `catalog-card`). `app` writes the `catalog-diagram` app: one drawing in a `viewport`, as in the Magnetic editor, with the seven layers side by side from industries to models; it pans by dragging and zooms by wheel, pinch or the toolbar. A press copies the card's record to `$.data.sel.current` (dataset `catalog-selection`, stored: an ephemeral record is gone when the server restarts, and the drawer's links to it then stopped the app loading); hovering does nothing. The drawer is a form linked to that record: a kind badge, the full name and detail line (`name` and `info`; `title` and `line1` are shortened to fit a card; a screen card named after its library part also stores `aka`, what
each app calls it, which the drawer shows); no record stores a kind label or its list of apps (its app string `|a1|a5|` says the same), apps, screens,
components and models store no industries (an industry matches them through a pattern of its apps, as a vertical does),
and the `drawer` table writes the name, detail, third line and kind label to show to `$.data.sel.view`; the data is
about 6 MB of the 12 MiB data limit. On "Let's raise the limits rather than reduce functionality" (owner, 2026-12-12)
the limit went from 512 KiB to 3 MiB; when the data passed 4 MiB the welcome no longer fit one sync message and the page
waited on "Loading...", so the limits went up again (owner, 2026-12-19, "Raise the limits"): a sync message and a document
to 16 MiB, the data to 12 MiB, a runtime load to 24 MiB, a mesh link message to 24 MiB) and details, and the related lists; a `drawer` table hides the empty state or the selection, and the list of the record's own kind. One lookup table per section, run in the browser, sets each card's opacity and outline from the selection and marks the industries, verticals, businesses, apps and models the selection involves (`picked`), which the side panel lists; the panel closes from its header and reopens from the toolbar, and selecting a card opens it. Those fields are ephemeral paths of the app, so they are shared and never stored. Escape or Clear selection clears it. Each card holds only its direct links: a business's or vertical's industry (`inds`), a business's vertical (`vert`),
the apps of every card as an app string, and a screen's components. Links through an industry, a vertical or a business
compare app strings with `matches` against a pattern of short app refs, since the expression language has no list
intersection; a link to one app is `includes` of its `|ref|`. A selected model lights the screens and components of
its apps; `matches` takes patterns of up to 4000 characters.

Gaps the catalog shows: the research lab's `+bench`, `+labTesting` and `+samples` have no screens yet, and the counts
of US establishments are employer establishments (BLS QCEW and Census CBP), so owners without staff are left out.

## Where each layer stands
Every block is a part in an owner's tree, held by a public org and found by `ui_parts_search` with `library: true`
([collections.md](collections.md), [packs.md](packs.md)). The orgs ship as seeds in Apache-2.0 libraries (statenet,
stateui-components, stateui-2d), so any statenet provider installs the same blocks; Magnetic's own seed (FSL) holds
none of them.

| Layer | Held in | What exists (2026-12-12) | What this design adds |
|---|---|---|---|
| Businesses | the library | nothing | the `business` role, the setup app, flows between apps, roles for staff |
| Apps | the library | subject bundles only (`business.order`, `industry.hospitality.dining`) | the `app` role |
| Models | the library | 524 models with subtypes, roles (`roleOf`) and references between them; 399 reference sets; 52 lenses; one model per organization form where forms differ ([statenet-library.md](statenet-library.md)) | profiles in code; scaling up and down; an app names the models it is built on |
| Screens | the library | list, detail and form screens for every model, the subjects' own screens, 22 universal screen patterns | screens an app or business needs that no subject owns |
| Components | code, and the library for composed ones | 125 in code, 22 composed | more composed components as the apps need them; camera barcode reading |
| Themes | the theme org (5) | 23 themes from 103 facets ([shared-themes.md](shared-themes.md)) | a brand step in setup; a contrast check per theme |
| Data | the library | 424 sample datasets, one set of seed records per subject | the data org (10) of open datasets; import of an owner's existing records |
| Logic | the library | 158 logic modules: status machines, rules, computes; request effects over connections | flows: logic that runs across the apps of a business |
| Localization | code, and `locale` parts | the components in de, es and fr; no `locale` part in the library | `locale` parts for every library bundle, app and business |
| Testing | nothing | test runs on scratch copies ([stateui-test-runs.md](stateui-test-runs.md)), `ui_logic_trace`, `ui_interact`, `ui_validate` | the `test` kind, generated baseline tests |

## Design

### The layers compose
A business takes apps; an app takes subject bundles and lays out their screens; a screen is components over a model's
records; logic runs over the records; themes and locales lay over everything; tests check every layer. Taking a part
brings what it needs, as taking a screen already brings its model and the model its reference sets. Every layer is
usable on its own: a person can take one app without a business, or one screen without an app.

### Apps
An app part is a composed component in the library with the role `app` (a role, not a kind, as a pattern is:
[statenet-patterns.md](statenet-patterns.md)), named `app.<name>` in its scope (`business.app.finance`,
`personal.app.budget`). It holds:
- `takes`: the bundles it uses, each with a version range; these bind the app to its models, so a search for a model
  finds the apps built on it;
- the shell and its screens, built from the bundles' screens and patterns;
- `uses.data`: the datasets it binds, named by model so a business can share one dataset across apps;
- `needs`: the connections it uses, each by kind (a payment provider, a mail service), with the request effects that
  call it;
- `setup`: the questions that configure it, each a field of a setup model with the answers it allows, and what each
  answer chooses (a variant, a screen shown or hidden, a rule on or off);
- its tests and its texts in every language.

The order follows reuse ([apps.md](../research/apps.md)): finance first, since every app writes into it; inventory
with purchasing; point of sale; HR and payroll (with these the first businesses have every app they name); then CRM
and scheduling, time tracking and projects, ecommerce (it adds the most outside services and models), and last
helpdesk, email, documents, subscriptions, marketing and assets, each of which needs a new kind of connection or family
of models.

The personal side uses the same role: personal apps (budget first, then household, health, travel, learning) over the
`personal` models, with household as their form. A person shares a personal app as today.

### Businesses
A business part has the role `business`, named `business.<name>` in its industry's scope
(`industry.hospitality.business.restaurant`). It holds:
- the apps it takes and the datasets they share;
- **flows**: a logic module whose rules run on the authority over the business's shared datasets, so a closed receipt
  writes inventory movements, a closed till a cash entry, goods received a movement and clocked time payslip lines,
  whichever app made the change. A flow's write goes through a lens between the two models; a lens maps one record to
  one record today, and a receipt with lines becomes several movements, so flows need the `spread` operation of
  "Profiles and scaling". Most of these lenses do not exist yet ([businesses.md](../research/businesses.md)). Flows run
  as server logic does, through the `DataGate`, so the shared datasets' models still check every record;
- **roles**: the jobs of the business (a restaurant's manager, server, cook), each a group of the org
  (`group:<org>.<group id>`, [statenet-permissions.md](statenet-permissions.md)) with the apps and screens it may use
  and the datasets it may read or write;
- the profile it suits, and its setup app.

A business is an org (owner, 2026-12-12): starting one makes a new org owned by the person, or sets up an org they
own. Its datasets, roles and apps are the org's, and staff are its members
([magnetic-orgs-and-invites.md](magnetic-orgs-and-invites.md)).

**The setup app** is a StateUI wizard with these steps:
1. **Profile**: form, field, jurisdiction.
2. **Brand**: name, logo, and a theme from the theme org or made from the logo's colors.
3. **Apps**: each app's setup questions, with the answers' consequences shown before anything is taken.
4. **Connections**: the connections the apps need, made by the owner on the Connections page; setup only checks that
   they exist. Keys and passwords are never entered by an agent.
5. **People**: the roles, and invites to staff by email.
6. **Data**: sample data, open data from the data org, or the owner's own records imported (below).

Finishing it takes the parts, creates the shared datasets and groups, sends the invites, and runs the business's tests
as a smoke check. Running it again later changes the answers and applies the difference.

The order follows reuse and regulation ([businesses.md](../research/businesses.md),
[compliance.md](../research/compliance.md)): a retail shop first (the retail models already cover it, and it needs no
platform prerequisite), then a restaurant (it reuses retail and adds staff scheduling and compliance logs, which ten
of the twelve researched businesses need), then a research lab (a business outside commerce, mostly covered by the
`science` models). After them: salon, fitness studio, nonprofit, property manager, general contractor, law firm, farm,
auto repair (a new `industry.automotive` vertical), and the doctor's office last, since it waits on health hosting.

The businesses share subjects the library lacks; they come before the businesses that need them:

| New subject | Holds | Businesses needing it |
|---|---|---|
| `business.scheduling` | shifts, availability, time clock | 11 of 12 |
| `business.appointment` | bookable services, staff and resources, bookings, booking rules | 7 |
| `common.compliance` | checklists, readings against limits, credentials with expiry, incidents | 12 |
| `common.consent` | consent given and withdrawn, by purpose | 8 |
| lots, expiry and transfers in `business.inventory` | lot and serial, expiry date, location, transfer between locations | 8 |
| `business.trust` | money held for others: client trust, security deposits, customer deposits | 3 |
| `business.fieldService` | crews, routes, visits | 3 |

Smaller additions: gift cards, tip pools and commission; receipt lines and tender lines on `industry.retail`'s receipt;
a bank account model and statement lines rich enough to match; quotes, dunning, tax returns and posting rules in
finance; the logic the library doc names but never built (`noDoubleBooking`, `freeSlots`, `possibleDuplicate`,
`stockAvailable`, `renewalNotice`, `depreciation`) and a logic module for `common.communication`
([apps.md](../research/apps.md)).

### Taking, updating and editing
A taken app or business is linked with a version range by default (owner, 2026-12-12), so a library fix reaches
every owner. When an owner edits a linked part, the edit is released in their tree as derived from the library's
version (`4.1.1+<owner>`, [statenet-patterns.md](statenet-patterns.md)), and a later library release is merged into
the edit, as a copied theme's is. An owner can take a copy instead, with no tie to the library. An app holding
validated records (FDA electronic records, GLP studies) pins exact versions instead, since validation covers one
version ([compliance.md](../research/compliance.md)).

The library's apps and businesses are free packs. Any owner can publish their own as packs, free, sold or leased
([packs.md](packs.md)), and another provider can ship its own orgs of them.

### Finding and starting
Magnetic gets a catalog: a StateUI app, as every Magnetic page is
([magnetic-pages-stateui.md](magnetic-pages-stateui.md)), listing businesses and apps by industry, each opened as a test run over its sample data, with a start button that opens its
setup. Agents take the same path through the tools: `ui_parts_search` finds them, `ui_setup` runs a part's setup with
the answers as JSON and returns the questions still open, and a guide topic describes the steps. stateui-mcp's pinned
tool list and instruction size cap both change with them.

### Profiles and scaling
An owner's profile names their form, field and jurisdiction ([statenet-library.md](statenet-library.md), "Forms and
profiles"). This design builds it: the profile is a record in the owner's tree, search ranks the variants that fit it
first, and an app's setup reads it. Jurisdiction picks the reference data that differs by place: currency, tax rates,
date and number formats.

Products grow one feature at a time, not as one size ([scaling.md](../research/scaling.md)), so the profile's form is
only the default: each subject holds its own level, moves on its own, and declares the subjects it depends on
(general ledger before multi-currency invoices). Forms are a graph, not a ladder.

**Moves.** Moving a subject runs the lenses between its levels (`ui_lens_apply`) and swaps the apps' screens and logic
for the new level's. Each lens says which kind it is:
- **addition**: fields with their defaults; today's lens operations do it.
- **structural**: one record becomes several (a cash entry becomes a journal entry with two lines). This needs a new
  lens operation, `spread`, which flows use too.
- **needs answers**: the move asks the owner what no lens can decide (account mapping beyond a default, opening
  balances other than cash, which locations become entities, the fiscal calendar, employee or contractor, lots and
  serials of stock on hand, restrictions on past gifts). It runs as a setup step.
- **one-way**: a move down is refused while records exist that the smaller level cannot hold, and the refusal names
  them (multi-currency, a costing method once items moved).

**Hide, never delete.** A record keeps the richest level it reached. At a smaller level it shows read-only where that
level has no faithful form, validation checks only the active level, and hiding never changes a total. A change in
how amounts are recognised (cash to accrual, the fiscal calendar, the costing method) takes effect from a cutover
date with an adjusting entry; closed periods are never restated. Every move shows its plan first, and each lens pair
has a test that moves there and back.

**The lenses need fixing first.** Lens `remove` deletes fields, and several lenses drop the facts a move needs:
`cashEntryToJournalEntry` removes `category` and `account` and builds no lines, `orderItemToShipmentItem` drops
`product`, `leadToCustomer` drops `email` and fixes its date to 2026-01-01.

### Screens
The library's screens stay in their subjects. An app adds the screens no subject owns (its home, its settings) and a
business its overview across apps (today's sales, stock to reorder, staff on shift), as parts of their own scope.
Documents an app prints (an invoice, a receipt) are document screens, exported through stateui-folio
([documents.md](documents.md)).

Business screens need screen types the 22 universal patterns lack ([screens.md](../research/screens.md)). New
patterns: `listReport` (a list with a filter bar and saved views), `objectPage` (a record's home: header, stage,
sections, related lists, activity), `transactionEntry` (a header and line items with totals: orders, invoices,
journals), `worklist`, `overview`, `analyticalList`, `report`, `taskList`, `reviewAndResult`, `register` (point of
sale), `reconcile`, `appointment`, `mapList`, `mobileTask` (scan, count, pick) and `result`.

New composed components, most shared first: a filter bar with saved views (reusing `table`'s filter and sort state), a
line-item editor with totals (8 apps), an object header with the record's stage, an approval panel (6), a rule builder
(6), an availability slot picker (5), a KPI tile with a target (perhaps an option on `stat`), an activity timeline with
comments, an email-style thread and composer, a view switcher (table, cards, board, calendar, map), a pivot table, a
reconciliation matcher with suggested and split matches, a resource calendar, a weekly hours editor, a POS keypad and
ticket, an import column mapper, address autocomplete, a signature mode on `paintField`, and a barcode field that
always accepts typed codes. Kanban limits, master and detail, the wizard, document preview, bulk actions and the map
exist.

Every screen meets WCAG 2.2: a way without dragging for anything dragged, 24 px targets, sticky bars that never cover
the focused element. `table`'s stacked phone layout must give each cell its column header to screen readers.

### Localization
Every library bundle, app and business gets `locale` parts in de, es and fr beside its English, as
[statenet-library.md](statenet-library.md) lists and `statenet/seed/4` does not yet hold: screen texts, reference set
labels, setup questions, and the names in the data org's datasets ([localization.md](../research/localization.md)).
- **Sources.** Shipped: CLDR (formats, plurals, names of countries, currencies, units), IATE's bulk download with
  attribution, ESCO for occupations, TERMIUM Plus for Canadian French. Looked at, never shipped: Microsoft Terminology,
  EN 16931's text, IFRS labels. Wikidata labels enter only as unchecked candidates. The first glossary is about 150
  invoicing and tax terms keyed by EN 16931's term ids, each entry with its source and licence.
- **Fallback.** Texts go region (`fr-CA`), CLDR parent (`es-419`), language, the app's default, `en`. Full `de`, `es`
  and `fr` ship, with regional overlays only where a term differs.
- **Formats** combine the person's language with the profile's country (`de` with CH is `de-CH`), and money takes the
  record's currency. `stateui-app/src/core/text/fill.ts` formats by language alone and has no currency style; it
  changes with this.
- **Jurisdiction data, not texts**: tax names, invoice numbering rules, e-invoicing mandates, identifier formats,
  address formats (libaddressinput's data, CC BY 4.0), cash rounding and fiscal years are reference data by country.
- **Checks replace review**, since the owner does not read these languages. The library build fails on a missing
  language, a placeholder not kept, a missing plural form, a glossary term missing or a forbidden one used, the wrong
  script (ß in `de-CH`), or one source text translated two ways; it warns on length and on mixed formal address.
  Translation runs add a back-translation comparison and a pseudo-locale (`en-XA`) to catch clipped labels.

### Data: sample, open and the owner's own
- **Sample data** stays in the library beside each subject: it shows an app working, in the catalog and in tests.
- **Open data** is in the data org, seed owner 10 (`SEED_OWNERS.data`, address name `data`): datasets of library
  models in packs whose `terms` name the source and licence ([open-datasets.md](../research/open-datasets.md)). The
  first release, in order: CLDR (countries, regions, subdivisions, currencies with minor units, languages, time zone and
  unit names, with de/es/fr labels; it replaces copying ISO's lists), the IANA time zone database, QUDT units, ECB
  reference rates (values unchanged, credited), NAICS 2022 with Statistics Canada's French labels and NACE Rev. 2.1,
  public holidays (generated from the MIT `holidays` library, which is Python, so outside this workspace), postal codes
  from GeoNames and La Poste, the EU and US allergen lists and the FDA Food Code's temperatures, USDA FoodData Central,
  the GHS statements from the EU CLP annexes, O*NET, SOC 2018 and ESCO, and Wikidata to fill missing labels. A domain's
  data follows the first app that needs it. Like the images org, a large dataset's seed is built from a manifest and
  not committed to git. An owner links open data, and it follows the org's releases.
- **What the data org never ships**: UN/LOCODE (personal, non-commercial use only), ISO 639-3 (SIL forbids
  redistribution), UCUM (no derivatives: its codes are used only as identifiers), WHO ICD-10 and ICD-11 (ICD-10-CM
  instead), SNOMED CT, CPT, the IFRS and US GAAP taxonomies, WCO's HS lists, and share-alike data (OpenStreetMap, Open
  Food Facts, CC BY-SA sets), which a free pack copied into anything cannot carry. The NPI registry holds people's
  data and is linked only. Codes that look like integers (NAICS, SOC, M49) are fields, never keys.
- **The owner's own records** come in by import: a spreadsheet or CSV file is mapped column by column to a model's
  fields (the mapping is a lens), checked against the model, and written to the dataset. Setup offers it; the Data
  page offers it at any time.

### Standards the models follow
The models are shaped after open standards where their licences allow
([data-standards.md](../research/data-standards.md)):
- **Invoices** align with EN 16931, with a lens to its shape (CEN allows derivative use with a notice); UBL comes later
  as the Peppol export. The invoice gains seller and tax ids, buyer and order references, a breakdown per tax rate,
  allowances and charges, payment means and line unit codes.
- **Code lists**: UN/ECE Recommendation 20 codes on units, 4461 on payment means, 5305 on tax categories.
- **Aligned, open**: FHIR (CC0), the GS1 Web Vocabulary, UK Open Banking, FIBO, OCDS, IATI and 360Giving, GTFS, B2MML
  (credited to MESA), CEDS and Ed-Fi.
- **Fixes to what the library ships**: CSI division labels in our own words with no section titles (a 2026 ruling held
  the numbers unprotected; it may be appealed); UTBMS kept to codes and short titles until the LEDES committee gives
  written permission; no GS1 GPC until GS1 confirms; no SNOMED content or CPT codes, and LOINC only with its notice.
- **Never shipped**: ACORD, the US GAAP and IFRS taxonomies, Allotrope's models; no text copied from share-alike
  sources (schema.org, HSDS) into the Apache-2.0 seed.

### Regulated data
A canned business makes no claim of compliance with any law; its setup shows the warnings for its industry and
jurisdiction ([compliance.md](../research/compliance.md)). Businesses wait on platform prerequisites:

| Level | Platform needs | Unblocks |
|---|---|---|
| P0 | nothing | US owners with sample data: retail, restaurant, salon without health notes, contractor without payroll, farm without worker data |
| P1 | a data processing agreement (GDPR, UK, CCPA, Canada, Mexico), a public subprocessor list, transfer terms; per-person export and deletion, retention, legal hold, consent records | real data for the P0 businesses, nonprofits, research labs |
| P2 | SOC 2 or ISO 27001, per-org keys in KMS, a record audit trail, logged reads of sensitive fields | payroll and HR, property managers, law firms |
| P3 | validated records and electronic signatures (21 CFR Part 11, GLP), pinned versions | regulated research |
| P4 | BAAs with AWS and Anthropic (or the agent off for health data), BAAs offered to owners, access logging per patient record, an EU region, HDS for France | doctor's and dental offices, clinical labs |

The library models gain: a class on each `sensitive` field (identifier, payment, health, special, child); retention
by a date field with delete, anonymize or review at the end (the jurisdiction sets the minimum, the owner a maximum);
legal hold; an append-only audit trail with prior values for regulated records; records final once issued (invoices,
trust ledgers, lab reports), corrected by new records, with hash chaining where Spain requires it; signatures bound to
the version signed; consent records; a person index so one request exports or deletes everything about a person; a
tag for where an org's data is kept; a minors flag.

### Testing: the test kind
A test is a part of a new kind, `test` (a new first-layer key in `SEED_KEYS`), written as JSON, so an agent can write
one:
- `given`: the state it starts from, as records of the datasets the part binds, or a named dataset;
- `steps`: an ordered map of named steps, each one verb ([testing.md](../research/testing.md)): `raise` (writes the
  event at `$.raised.<node path>.<event>` as the runtime does), `set` (a value at a state path, as a person's change),
  `answer` (a pending effect or call), `wait` (moves a test clock so `after` and `debounce` fire; it never sleeps),
  `use` (another test's steps), and `ui_interact`'s actions (`click`, `fill`, `choose`, `select`, `press`, `key`,
  `focus`, `hover`, `drag`);
- `expect`: named checks after any step: `path` with a fixed list of comparisons (`is`, `not`, `in`, `exists`,
  `absent`, `count`, `type`, above and below), `that` (an expression through `@punyts/expression` that must be true),
  `error` (a catalog code, optionally at a path), `unit` (a logic trace outcome such as `refused`), `notified`, and
  `node` (`visible`, `enabled`, `focused`, or `text` as a locale key).

Nodes are targeted by `@id`, then node path, and list rows by record key; never by label text (every part ships in four
languages), position, CSS or XPath. Tests hold no timing: the UI runner waits until logic, effects and writes settle,
then retries each check up to a fixed timeout.

Two runners:
- **Logic tests** use only `raise`, `set`, `answer` and `wait`, and run in the logic engine without a DOM, on the
  server or in a test of the library build. They are fast and run on every library build.
- **UI tests** run in the agent's browser as the test person, on scratch copies of the datasets, so a test never
  changes an owner's data.

**Generated baseline tests** cover every part without anyone writing them: each screen mounts over its sample data,
validates and raises no error; each status machine reaches every state and transition by its shortest path, listing
those it cannot reach; each lookup table row wins once; each model's sample records pass and one changed record per
field type fails; each flow's write passes the target model's checks; each theme and mode meets contrast on every
component's colour pairs (extending `checkContrast`); each screen passes axe-core and a Tab walk reaching every
control. Hand-written tests cover rules, computes and the paths through an app a person takes. Left out: code in
tests, sleeps, snapshots as checks, a Gherkin layer, and agent-written tests that have not passed once.

Every library part ships its tests, and taking a part brings them. The library build runs the logic and baseline
tests of every bundle. A business's setup runs its tests after taking its parts. When an owner edits a taken part,
its tests show what the edit broke. When a library or the runtime changes, every owner's tests run on the current and
the candidate build and only new failures are reported. The tools gain `ui_test_write` and `ui_test_run`;
`ui_test_run` reports each check by path, the expected value the test wrote and a reason (`absent`, `other-type`,
`other-value`), never the record values.

### Platform work
Some blocks need code, not parts ([apps.md](../research/apps.md), [scaling.md](../research/scaling.md)):
- the `spread` lens operation, and lens kinds;
- formats by language and country, and a currency format, in `fill.ts`;
- inbound webhooks for connections (payment and delivery events); nothing receives them today;
- `PROPFIND` and `REPORT` in `REQUEST_METHODS`, for CalDAV calendars;
- a server-side bridge for IMAP and SMTP, since request effects only make HTTPS calls;
- a model and connection kind for devices: card terminals, receipt printers, scanners;
- the per-person tools, retention, legal hold and audit trail of "Regulated data".

## Order
1. **Library fixes**: the licence fixes of "Standards the models follow", the lenses that drop facts, EN 16931 on
   invoices, UN/ECE codes; the glossary and `locale` parts for the library bundles, with the build's checks.
2. **Tests**: the `test` kind, its two runners, the generated baseline tests, `ui_test_write` and `ui_test_run`.
3. **Platform**: `spread` and lens kinds, formats by country, the field classes of "Regulated data".
4. **Screens**: the new patterns and composed components, led by `listReport`, `objectPage`, `transactionEntry`, the
   filter bar and the line-item editor.
5. **Apps**: profiles, the `app` role, import; finance, inventory with purchasing, point of sale, HR and payroll, with
   the subjects they need (`business.scheduling`, lots and expiry, receipt lines, bank accounts).
6. **Businesses**: the `business` role, flows, roles, the setup app, `ui_setup`; the retail shop, then the restaurant
   with `common.compliance`.
7. **Catalog and data**: the catalog in Magnetic; the data org's first release.
8. **Scaling** between levels, per subject.
9. **Further**: CRM, scheduling and `business.appointment`, ecommerce with inbound webhooks, the lab business; the
   P1 prerequisites, then the businesses they unblock.

## Decisions
Accepted as proposed (owner, 2026-12-12: "Accept all four"):
- A taken app or business is linked with a version range by default; a copy is the owner's choice.
- A business is always an org.
- Part names: an app is `app.<name>` in its scope (`business.app.finance`, `personal.app.budget`); a business is
  `business.<name>` in its industry's scope (`industry.hospitality.business.restaurant`).
- The data org is seed owner 10, address name `data`.

Open, from the research:
- The first business: the retail shop (proposed) or the restaurant.
- Whether `listReport` and `objectPage` replace the plain list and detail screens as every business model's default.
- Whether each subject moves level on its own (proposed) or the whole owner moves form at once.

## Rules and Constraints
- Every block is a part in an org; code holds only behaviour and closed lists ([packs.md](packs.md)).
- Apps and businesses are composed components with a role, not new kinds; tests are a new kind.
- A move to a smaller level hides fields and records and never deletes the owner's data; hiding never changes a
  total, and closed periods are never restated.
- A lens never drops a fact a later move needs; each lens declares its kind, and each pair has a round-trip test.
- Flows write only through the target model's checks, on the authority.
- Apps holding validated records pin exact versions.
- Tests target nodes by id, path or record key, never by label text or position, and hold no timing.
- Every bundle, app and business carries de, es and fr texts, and the library build fails without them.
- Tests are JSON; their checks are expressions through `@punyts/expression`. A test run never writes an owner's data
  and never logs record values.
- Setup never takes keys, passwords or payment details: connections are made by the owner.
- Every open dataset carries its source and licence on its pack; no dataset whose licence forbids redistribution or
  derived works, and no share-alike data.
- No translated text from sources that forbid redistribution; the build's language checks replace review.
- No canned business claims compliance with a law.
- No integer-like keys in a test's steps or checks, in setup questions, or in a business's roles.
