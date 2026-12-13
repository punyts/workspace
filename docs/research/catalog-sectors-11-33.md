# Catalog: agriculture, mining, utilities, construction, manufacturing

Status: research (2026-12-12).

This catalog lists the canned businesses of [business-blocks.md](../design/business-blocks.md) for NAICS sectors 11
(agriculture, forestry, fishing, hunting), 21 (mining, quarrying, oil and gas), 22 (utilities), 23 (construction) and
31-33 (manufacturing) that a sole proprietor, small or mid-size organization commonly runs. It matches the farm and
general contractor of [businesses.md](businesses.md), the apps of [apps.md](apps.md) and the screen types of
[screens.md](screens.md), and names library parts as they are in `statenet/seed/4` today. Missing models are written in
italics with the subject they should join. Establishment counts are US counts from the sources listed; County Business
Patterns (CBP) leaves out farms (crop and animal production) and nonemployers, so farm counts come from the 2022 Census
of Agriculture. "Unverified" marks a count or rule the sources did not settle. Every regulatory point is a warning setup
shows, never a compliance claim. Levels follow the "Regulated data" table of business-blocks.md: "P0; P2 payroll"
means the business runs at P0 until it keeps employee pay records.

## Businesses

Forms: sole (sole proprietor), partner (partnership), LLC, S corp, C corp, coop (cooperative), family farm, district
(special district or municipal), mutual (mutual or member-owned water company). Library subjects are written without
their scope where the scope is plain from the name: `agriculture.field` is `industry.agriculture.field`,
`construction.site` is `industry.construction.site`, `manufacturing.routing` is `industry.manufacturing.routing`; all
`business.*`, `common.*` and `science.*` names are written in full.

| id | business | NAICS | forms | apps | library subjects | missing models | level | US establishments | priority |
|---|---|---|---|---|---|---|---|---|---|
| mixedFarm | Mixed crop and livestock farm (the farm of businesses.md) | 111, 112 | sole, family farm, LLC | FIN INV PEOPLE WORK LOG SHOP POS ASSET +fieldBook +herdBook | `agriculture.field`, `agriculture.crop`, `agriculture.livestock`, `business.inventory`, `business.order`, `business.procurement`, `common.asset`, `business.budget` | *fieldOperation*, *inputApplication*, *breedingEvent*, *birth*, *weightRecord*, *animalMovement*, *vfdOrder*, *`business.inventory.inventoryLot`* | P0; P2 payroll. RUP records, VFD, withdrawal, animal ID, WPS | 1,900,487 farms of all kinds (2022); mixed share unverified | 1 |
| grainFarm | Grain and oilseed farm (corn, soybeans, wheat) | 1111 | family farm, LLC, S corp | FIN INV PEOPLE WORK LOG ASSET +fieldBook +grainMarketing +scaleTickets | `agriculture.field`, `agriculture.crop`, `business.inventory`, `common.asset`, `common.agreement`, `business.budget` | *fieldOperation*, *inputApplication*, *grainContract*, *grainBin*, *`business.inventory.inventoryLot`* | P0; P2 payroll. RUP records, crop insurance and FSA acreage reports (unverified detail) | unverified (part of 1.9M farms) | 2 |
| produceFarm | Vegetable and fruit farm, orchard, CSA, farm stand | 1112, 1113 | sole, family farm, LLC | FIN INV PEOPLE WORK LOG SHOP POS SUBS CRM +fieldBook +traceability | `agriculture.field`, `agriculture.crop`, `business.subscription`, `industry.retail.pointOfSale`, `business.order`, `business.shipment` | *fieldOperation*, *inputApplication*, *harvestLot*, *csaShare*, *pickupSite*, *`business.inventory.inventoryLot`* | P0; P2 payroll. FSMA Produce Safety, FSMA 204 lot records, WPS | about 69,000 vegetable farms (2022, measure unclear); fruit unverified | 1 |
| dairyFarm | Dairy farm (cows or goats, milk sold to a processor) | 112120 | family farm, LLC, coop member | FIN INV PEOPLE LOG ASSET +herdBook +fieldBook | `agriculture.livestock`, `agriculture.field`, `agriculture.crop`, `business.inventory`, `common.asset`, `science.measurement` | *milkingRecord*, *milkShipment* (bulk tank pickup, components, SCC), *breedingEvent*, *birth*, *ration*, *feedingRecord*, *vfdOrder* | P0; P2 payroll. Grade A PMO inspections, residue tests, withdrawal, VFD | 24,082 with milk sales (2022) | 2 |
| cattleRanch | Beef cow-calf or stocker ranch | 112111, 112112 | sole, family farm, LLC | FIN INV PEOPLE WORK LOG ASSET +herdBook +fieldBook | `agriculture.livestock`, `agriculture.field`, `business.order`, `business.inventory`, `common.asset` | *breedingEvent*, *birth*, *weightRecord*, *animalMovement*, *pastureMove*, *vfdOrder* | P0; P2 payroll. Animal disease traceability, VFD, withdrawal, brand laws by state | unverified | 2 |
| poultryFarm | Egg or pasture poultry farm | 112310, 112320 | sole, family farm, LLC | FIN INV PEOPLE LOG SHOP POS +herdBook +traceability | `agriculture.livestock` (`herd` as flock), `business.inventory`, `business.order`, `industry.retail.pointOfSale` | *flockDaily* (eggs, mortality, feed, water), *eggGradeLot*, *`business.inventory.inventoryLot`* | P0. FDA Egg Safety Rule above 3,000 hens, state egg licences, NPIP (unverified detail) | unverified | 3 |
| vineyardWinery | Vineyard with winery, tasting room and wine club | 111332, 312130 | LLC, S corp, family | FIN INV POS SHOP CRM SUBS PEOPLE BOOK LOG +fieldBook +cellar +excise | `agriculture.field`, `agriculture.crop`, `business.subscription`, `industry.retail.pointOfSale`, `industry.retail.loyalty`, `industry.hospitality.reservation`, `business.inventory` | *vessel*, *bulkLot*, *cellarOperation*, *blend*, *bottlingRun*, *exciseReport*, *clubShipment*, *`business.inventory.inventoryLot`* | P0; P2 payroll. TTB permit, Report of Wine Premises Operations, excise, label approval, DtC shipping by state, age check | 6,894 wineries (2024, IBISWorld); vineyards unverified | 1 |
| greenhouseNursery | Greenhouse, nursery or flower grower (wholesale or retail) | 1114 | sole, LLC, S corp | FIN INV POS SHOP CRM PEOPLE LOG +fieldBook +traceability | `agriculture.crop`, `agriculture.field` (benches and blocks as fields), `business.inventory`, `business.pricing`, `industry.retail.pointOfSale` | *plantLot* (container size, ready date), *availabilityList*, *inputApplication*, *phytoCertificate* | P0; P2 payroll. WPS, nursery licence, plant health certificates for interstate sales | unverified | 2 |
| customAgServices | Custom farming: planting, spraying, harvest, drone and aerial application | 1151 | sole, LLC | FIN CRM FIELD WORK INV LOG ASSET PEOPLE +fieldBook +chemicalApplications +customHire +aerialApplication +harvestRuns | `agriculture.field`, `business.workEffort`, `business.invoice`, `common.asset`, `business.customerRelationship` | *fieldOperation*, *inputApplication*, *applicatorLicence* (in *`common.compliance.credential`*), *acreRate* | P0; P2 payroll. Commercial applicator licence and records, FAA Part 137 for aerial and drone application | unverified | 2 |
| farmLaborContractor | Farm labor contractor: crews hired out to growers for planting, thinning and harvest, often with H-2A workers | 115115 | sole, LLC, S corp | FIN CRM PEOPLE LOG DOCS ASSET +staffing +fieldCrews | `business.customerRelationship`, `business.invoice`, `business.workEffort`, `common.place`, `common.asset`, `common.agreement` | *crew*, *crewAssignment*, *pieceRateTicket*, *h2aJobOrder*, *workerHousing*, *contractorRegistration* | P2 (worker identity and pay records). Federal and state farm labor contractor registration, H-2A housing and wage rules, field sanitation (unverified detail) | 650 (CBP 2023 via aggregator) | 3 |
| logging | Logging contractor (cut, skid, haul to mills) | 113310 | sole, LLC, S corp | FIN PEOPLE ASSET LOG DOCS FIELD +timberTracts +scaleTickets +safety | `common.asset`, `common.agreement`, `common.place`, `business.invoice`, `business.payment` | *timberTract*, *timberCruise*, *stumpageContract*, *loadTicket*, *landownerSettlement* | P0; P2 payroll. OSHA logging standard, state forestry BMPs and harvest notices (unverified detail) | about 8,100 entities (naics.com, year unstated) | 2 |
| commercialFishing | Commercial fishing vessel (owner-operator) | 1141 | sole, LLC | FIN PEOPLE ASSET LOG INV POS SUBS +catchLog +fisheryReporting +vesselSafety +catchSales +fishingGear | `common.asset` (vessel, gear), `business.order`, `business.invoice`, `business.payroll`, `science.taxon` (species) | *fishingTrip*, *catchRecord*, *landingTicket*, *crewShare*, *fishingPermit*, *quotaAllocation* | P0; P2 payroll. NOAA permits, vessel trip reports, dealer reports, catch shares, USCG safety | unverified (mostly nonemployers) | 3 |
| aggregateQuarry | Sand, gravel and crushed stone quarry with scale house | 212321, 212319 | LLC, S corp, family | FIN INV PEOPLE ASSET LOG CRM +scaleTickets +safety | `business.inventory`, `business.product`, `business.pricing`, `business.invoice`, `common.asset`, `science.sample`, `science.earth.borehole` | *loadTicket*, *truck*, *hauler*, *stockpile*, *stockpileSurvey*, *gradationTest* | P0; P2 payroll. MSHA Part 46 training and Part 50 reports, scale certification, reclamation and stormwater permits | 3,500 crushed stone quarries, 1,400 companies (2025); 6,324 sand and gravel pits, 3,100 companies (2023) | 2 |
| oilGasOperator | Small independent oil and gas operator | 211120, 213112 | LLC, partner, S corp | FIN ASSET LOG DOCS FIELD PEOPLE BUY +wellBook +revenueDistribution +safety +leaseRecords +wellCompliance +jointOperations | `common.asset` (wells, equipment), `common.agreement` (leases), `common.place`, `business.accounting`, `business.payment`, `science.measurement` | *well*, *lease*, *divisionOrder*, *ownerInterest*, *productionReading*, *runTicket*, *jointInterestBill*, *revenueRun* | P1 (royalty owner tax IDs); P2 payroll. State production reports, severance tax, owner payment statutes, 1099s | about 9,000 independents (IPAA); about 12,000 producers (EIA 2025) | 3 |
| waterUtility | Small water or sewer system (district, mutual or private) | 221310, 221320 | district, mutual, coop, LLC | FIN CRM FIELD ASSET LOG MAIL DESK PEOPLE INV +meterBilling +meetings +waterQuality +leadServiceLines +distributionMains +treatmentPlant | `common.asset`, `common.place`, `business.invoice`, `business.payment`, `business.customerRelationship`, `science.sample`, `science.measurement` | *serviceLocation*, *meter*, *meterRead*, *readRoute*, *rateSchedule*, *utilityBill*, *shutoffNotice*, *serviceLine* | P1 (customer accounts). SDWA monitoring, annual Consumer Confidence Report, operator certification, lead service line inventory, PUC rates if private | about 52,000 community water systems (older EPA count), about 83% serve 3,300 or fewer | 3 |
| electricCoop | Electric cooperative or small municipal power utility: distribution lines, meters, outages and member billing | 221122 | coop, district | FIN CRM FIELD ASSET LOG MAIL DESK +meterBilling +outageManagement +meetings | `common.asset`, `common.place`, `business.invoice`, `business.payment`, `business.customerRelationship`, `business.workEffort` | *serviceLocation*, *meter*, *meterRead*, *rateSchedule*, *utilityBill*, *outage*, *outageCall*, *restorationJob*, *feeder*, *capitalCredit* | P1 (member accounts; P2 with payroll). State commission or board rate rules, NERC only for bulk systems, OSHA line work (unverified detail) | 8,183 (221122, all distribution establishments; co-ops and municipal systems alone unverified) | 3 |
| solarInstaller | Residential and small commercial solar and battery installer | 238210, 238220 | LLC, S corp | FIN CRM WORK FIELD INV DOCS PEOPLE +estimating +interconnection +safety +tradePermits | `business.customerRelationship`, `business.pricing`, `business.project`, `business.inventory`, `common.agreement`, `industry.publicSector.permit`, `industry.construction.inspection` | *siteSurvey*, *systemDesign*, *interconnectionApplication*, *incentiveClaim*, *serialRegister* (panels, inverters) | P0; P2 payroll. Electrical licence, permits and inspections, utility interconnection, consumer financing disclosures (unverified) | about 11,000 installer businesses (IBISWorld 2026, unverified) | 2 |
| electrician | Electrical contractor (service and new work) | 238210 | sole, LLC, S corp | FIN CRM FIELD WORK INV BOOK DOCS SUBS PEOPLE +pricebook +estimating +tradePermits | `business.workEffort`, `business.invoice`, `business.inventory`, `business.customerRelationship`, `business.subscription`, `industry.publicSector.permit` | *serviceVisit*, *crew*, *route* (in *`business.fieldService`*), *pricebookTask*, *maintenancePlanVisit* | P0; P2 payroll. State licence, permits, OSHA electrical safety | about 115,600 entities (naics.com, undated) | 1 |
| cablingContractor | Low-voltage and network cabling contractor: data, fibre, security and AV wiring | 238210 | sole, LLC, S corp | FIN CRM FIELD WORK INV DOCS PEOPLE +estimating +jobCosting +cablePlant | `business.workEffort`, `business.invoice`, `business.inventory`, `business.customerRelationship`, `common.place`, `common.document` | *cableRun*, *testResult*, *termination*, *labelScheme*, *serviceVisit* (in *`business.fieldService`*) | P0; P2 payroll. State low-voltage licence where one is required (unverified by state) | 83,342 (238210, all electrical contractors, CBP 2023 via aggregator; the cabling share is unknown) | 2 |
| plumbingHvac | Plumbing, heating and air-conditioning contractor | 238220 | sole, LLC, S corp | FIN CRM FIELD WORK INV BOOK DOCS SUBS PEOPLE ASSET LOG +pricebook +estimating +tradePermits +tradeRecords | `business.workEffort`, `business.invoice`, `business.inventory`, `business.subscription`, `common.asset` (customer equipment), `business.customerRelationship` | *serviceVisit*, *crew*, *route*, *pricebookTask*, *customerEquipment*, *refrigerantLog* | P0; P2 payroll. Licence, permits, EPA 608 refrigerant certification and records, backflow tests | about 190,800 entities (naics.com, undated) | 1 |
| fireProtection | Fire protection contractor: sprinkler, alarm and extinguisher installation and the recurring inspections the fire code requires | 238220, 561621 | LLC, S corp | FIN CRM FIELD WORK INV DOCS PEOPLE +estimating +fireInspections +tradePermits | `business.workEffort`, `business.invoice`, `business.inventory`, `business.customerRelationship`, `common.place`, `common.asset`, `common.document` | *protectedSystem*, *inspectionSchedule*, *inspectionReport*, *deficiency*, *ahjSubmission*, *serviceVisit* (in *`business.fieldService`*) | P0; P2 payroll. NFPA 25 and NFPA 72 inspection intervals, state fire protection licences, reports to the local fire authority (unverified detail) | unverified (part of 238220's 111,207 and 561621's 7,151) | 2 |
| roofer | Roofing contractor (replacement, repair, storm work) | 238160 | sole, LLC, S corp | FIN CRM WORK FIELD INV DOCS PEOPLE +estimating +safety +tradePermits | `business.customerRelationship`, `business.project`, `business.pricing`, `common.agreement`, `common.media`, `industry.construction.inspection` | *roofMeasurement*, *insuranceClaim* (carrier, adjuster, scope, supplement), *materialOrder* | P0; P2 payroll. Licence, OSHA fall protection, storm-chasing and assignment-of-benefits rules by state (unverified) | unverified | 2 |
| homeBuilder | Custom and production home builder | 236115, 236117 | LLC, S corp | FIN CRM WORK DOCS INV PEOPLE +estimating +jobCosting +progressBilling +selections +jobsite +subcontractors +closeout | `construction.site`, `construction.bid`, `construction.changeOrder`, `construction.inspection`, `business.project`, `business.procurement`, `industry.realEstate.listing` (spec homes) | *costCode*, *jobBudgetLine*, *commitment*, *costEntry*, *drawRequest*, *lienWaiver*, *selection*, *lot* (land), *warrantyClaim* | P0; P2 payroll. Liens, licence, warranty statutes, construction lender draws | 77,455 residential builders, single and multifamily (2022 EC via NAHB) | 1 |
| landDeveloper | Land developer: buys raw land, gets approvals, builds streets and utilities, and sells finished lots to builders | 237210 | LLC, partner | FIN CRM WORK DOCS PEOPLE +jobCosting +listings +lotDevelopment | `construction.site`, `business.project`, `common.place`, `common.document`, `common.agreement`, `realEstate.property` | *tract*, *lot*, *entitlement*, *developmentPhase*, *lotTakedown*, *bondRelease* | P0. Subdivision approval, impact fees, improvement bonds, stormwater permits (unverified detail) | 4,441 (CBP 2023 via aggregator) | 3 |
| remodeler | Residential remodeler (the general contractor of businesses.md) | 236118 | sole, LLC, S corp | FIN CRM WORK DOCS INV PEOPLE +estimating +jobCosting +progressBilling +selections +jobsite +subcontractors +closeout | `construction.site`, `construction.bid`, `construction.changeOrder`, `construction.inspection`, `business.project`, `business.workEffort`, `business.procurement` | as businesses.md: *costCode*, *jobBudgetLine*, *commitment*, *costEntry*, *paymentSchedule*, *drawRequest*, *lienWaiver*, *selection* | P0; P2 payroll. Liens, home improvement contracts, EPA lead RRP, licence | 128,187 (2022 EC via NAHB) | 1 |
| specialtyTrade | Specialty trade contractor: painting, flooring, drywall, concrete, masonry, carpentry | 2381, 2383 | sole, LLC, S corp | FIN CRM WORK FIELD DOCS PEOPLE BUY +estimating +tradePermits +jobCosting +progressBilling +lienRights +safety +renovationCompliance +tradeProduction | `business.project`, `business.workEffort`, `business.pricing`, `business.invoice`, `construction.site`, `construction.inspection` | *costCode*, *lienWaiver*, *crew*, *takeoffLine* | P0; P2 payroll. Licence, liens, EPA lead RRP for painters, silica rule for concrete | unverified | 2 |
| siteContractor | Excavation, site work and small civil contractor | 238910, 237310, 237110 | LLC, S corp | FIN WORK FIELD ASSET PEOPLE DOCS LOG +estimating +jobCosting +progressBilling +safety +jobsite +subcontractors +publicWorks | `construction.site`, `construction.bid`, `construction.changeOrder`, `business.project`, `common.asset`, `industry.publicSector.permit` | *costCode*, *jobBudgetLine*, *equipmentHours*, *truckTicket*, *certifiedPayroll*, *locateTicket* | P2 (certified payroll). Davis-Bacon and state prevailing wage, 811 locates, stormwater SWPPP, FMCSA for trucks | unverified | 3 |
| commercialBuilder | Commercial general contractor (small and mid-size) | 236220 | LLC, S corp, C corp | FIN WORK DOCS PEOPLE INV LOG +estimating +jobCosting +progressBilling +submittals +safety +jobsite +subcontractors +publicWorks +closeout | `construction.site`, `construction.bid`, `construction.changeOrder`, `construction.inspection`, `business.project`, `business.procurement`, `common.document` | *costCode*, *commitment*, *payApplication* (schedule of values), *lienWaiver*, *rfi*, *submittal*, *drawingSheet*, *subcontractorCompliance* | P2. Certified payroll on public jobs, bonds, retainage law, liens, OSHA | unverified | 3 |
| machineShop | Machine and fabrication shop (job shop, contract machining, welding) | 332710, 3323 | sole, LLC, S corp | FIN INV BUY CRM PEOPLE ASSET LOG +jobQuoting +productionPlanning +shopFloor +quality +plantMaintenance +mfgCosting +qualitySystem +materialFlow +safety | `manufacturing.workCenter`, `manufacturing.routing`, `manufacturing.productionRun`, `manufacturing.qualityInspection`, `business.product` (`component` as BOM), `business.procurement`, `science.measurement` (calibration) | *partQuote*, *jobTraveler*, *operationTime*, *materialCert*, *gauge*, *firstArticle*, *`business.inventory.inventoryLot`* | P0; P2 payroll. ITAR and CUI work needs controls beyond P4 (CMMC, unverified); ISO 9001 or AS9100 as customer demand | 17,156 machine shops (CBP 2023 via aggregator, unconfirmed) | 1 |
| foodManufacturer | Small food maker: wholesale bakery, sauces, snacks, co-packer | 311 (311812, 311421, 311919) | sole, LLC, S corp | FIN INV BUY CRM SHOP PEOPLE LOG +formulation +productionPlanning +foodSafety +traceability +plantMaintenance +mfgCosting +qualitySystem +materialFlow | `business.product`, `business.inventory`, `business.procurement`, `business.order`, `manufacturing.productionRun`, `manufacturing.qualityInspection`, `business.shipment` | *formula*, *formulaLine*, *batchTicket*, *allergen*, *nutritionPanel*, *ccpReading*, *traceLot*, *`business.inventory.inventoryLot`* | P0; P2 payroll. FDA registration, FSMA preventive controls, FSMA 204 lots, allergen labelling, USDA FSIS if meat | 42,708 food and beverage plants (2022 CBP via USDA ERS) | 1 |
| retailBakery | Retail bakery: bagel, bread, pastry or donut shop baking on site, selling over the counter, by pre-order and wholesale to cafes and offices | 311811, 722515 | sole, LLC, S corp | FIN INV BUY POS SHOP CRM PEOPLE LOG +recipes +kitchenDisplay +bakePlan | `industry.hospitality.dining`, `industry.retail.pointOfSale`, `business.product`, `business.order`, `business.inventory` | *parLevel*, *bakeSheet*, *standingOrder*, *preOrder*, *allergen*, *dayOldMarkdown* | P0; P2 payroll. Retail food permit, allergen labels on packaged goods (FALCPA), sales tax on prepared food | US count unverified: 311811 counts bakeries selling to take home; bagel shops serving on site are 722515 | 1 |
| brewery | Craft brewery and taproom | 312120 | LLC, S corp | FIN INV BUY POS CRM PEOPLE LOG BOOK SHOP +formulation +cellar +excise | `business.inventory`, `business.procurement`, `industry.retail.pointOfSale`, `industry.hospitality.dining`, `business.order`, `manufacturing.productionRun` | *vessel*, *brewBatch*, *transfer*, *packagingRun*, *keg*, *distributorOrder*, *exciseReport* | P0; P2 payroll. TTB Brewer's Notice and Report of Operations, excise, state licence and three-tier, age check | 9,612 to 9,796 craft breweries (Brewers Association 2024) | 1 |
| craftDistillery | Craft distillery with tasting room | 312140 | LLC, S corp | FIN INV BUY POS CRM SHOP PEOPLE LOG BOOK +formulation +cellar +excise | `business.inventory`, `business.procurement`, `industry.retail.pointOfSale`, `manufacturing.productionRun` | *vessel*, *barrel*, *gauge* (proof gallons), *spiritLot*, *bottlingRun*, *exciseReport* | P0; P2 payroll. TTB DSP permit, monthly production, storage and processing reports, excise, labels, three-tier | about 2,700 (ACSA 2022); fell about 25% to Aug 2025 (total unverified) | 2 |
| apparelMaker | Small apparel and textile maker (cut and sew, private label, print on demand) | 315, 3149 | sole, LLC | FIN INV BUY SHOP CRM PEOPLE +productionPlanning +proofing +productDevelopment +wholesaleOrders +channelListings +techPacks +cutAndSew +seasonLines +printOnDemand | `business.product` (`variant` for size and colour), `business.inventory`, `business.procurement`, `business.order`, `manufacturing.productionRun` | *techPack*, *cutTicket*, *sizeRun*, *contractorBundle*, *fabricRoll* | P0; P2 payroll. FTC textile and care labels, CPSIA for children's wear, California garment piece-rate law | unverified | 2 |
| electronicsMaker | Small electronics maker: circuit boards, devices and instruments, built to order or as its own products | 334418, 334419, 334290, 334513 | LLC, S corp, C corp | FIN INV BUY CRM PEOPLE SHOP DESK ASSET +productionPlanning +shopFloor +quality +deviceRegistry +plantMaintenance +mfgCosting +qualitySystem +materialFlow +productDevelopment +safety | `manufacturing.workCenter`, `manufacturing.routing`, `manufacturing.productionRun`, `manufacturing.qualityInspection`, `business.product` (`component` as BOM), `business.procurement`, `common.asset` | *serialUnit*, *firmwareRelease*, *testRecord*, *rma*, *productCertification*, *componentLifecycle* | P0; P2 payroll. FCC equipment authorization for radio and digital devices (unverified detail); defence work as for machineShop | 3,163 (861 + 1,081 + 332 + 889 across the four codes, CBP 2023 via aggregator) | 2 |
| dentalLab | Dental laboratory: crowns, bridges, dentures, aligners and implant parts made to dentists' prescriptions | 339116 | sole, LLC, S corp | FIN INV BUY CRM PEOPLE +productionPlanning +quality +labCases +qualitySystem | `manufacturing.productionRun`, `manufacturing.qualityInspection`, `business.product`, `business.order`, `business.customerRelationship`, `common.document` | *labCase*, *labPrescription*, *shade*, *scanFile*, *remake*, *materialLot* | P1 (patient names on prescriptions; HIPAA as the dentist's business associate, unverified). FDA device registration for some labs (unverified) | 4,782 (CBP 2023 via aggregator) | 2 |
| productManufacturer | Manufacturer of its own product line made to stock and sold through distributors and retailers (hardware, fixtures, equipment, consumer products) | 332, 333, 335, 339 by product | LLC, S corp, C corp | FIN INV BUY CRM PEOPLE ASSET LOG DOCS +wholesaleOrders +warehouseOps +productionPlanning +shopFloor +quality +engineeringChanges +plantMaintenance +mfgCosting +qualitySystem +materialFlow +productDevelopment +safety | `manufacturing.workCenter`, `manufacturing.routing`, `manufacturing.productionRun`, `manufacturing.qualityInspection`, `business.product` (`component` as BOM), `business.order`, `business.inventory`, `business.procurement`, `common.asset` | *standardCost*, *maintenancePlan*, *correctiveAction*, *mrpSuggestion*, *productRevision*, *complianceDeclaration* | P0; P2 payroll. OSHA 300 logs, EPA and state air permits, RoHS, REACH, Prop 65, UL listings and country of origin by product | unverified | 1 |
| contractAssembler | Contract manufacturer: box build, cable harnesses and electromechanical assembly for other companies' products | by product (333, 334418, 335) | LLC, S corp | FIN INV BUY CRM PEOPLE ASSET DESK +jobQuoting +productionPlanning +shopFloor +quality +engineeringChanges +deviceRegistry | `manufacturing.workCenter`, `manufacturing.routing`, `manufacturing.productionRun`, `manufacturing.qualityInspection`, `business.product` (`component` as BOM), `business.procurement`, `common.asset` | *customerConsignment*, *engineeringChange*, *serialUnit*, *workInstruction* | P0; P2 payroll. ISO 9001, ISO 13485 for medical work, IPC/WHMA-A-620 for harnesses (customer demand); defence work as for machineShop | unverified: classified by product, so no code counts it | 2 |
| machineryBuilder | Custom machinery builder or automation integrator: special machines, conveyors, robot cells, installed and commissioned at the customer | 333249, 333999 | LLC, S corp | FIN INV BUY CRM PEOPLE DOCS WORK ASSET DESK +jobQuoting +productionPlanning +shopFloor +engineeringChanges +plantMaintenance +mfgCosting +materialFlow +productDevelopment +safety | `manufacturing.workCenter`, `manufacturing.routing`, `manufacturing.productionRun`, `manufacturing.qualityInspection`, `business.product` (`component` as BOM), `business.procurement`, `business.workEffort`, `common.document` | *engineeringChange*, *drawingRevision*, *acceptanceTest*, *punchItem*, *commissioning* | P0; P2 payroll. Machinery safety (OSHA, ANSI B11, RIA R15.06 for robot cells, unverified detail) | 2,942 (1,516 + 1,426) | 2 |
| panelBuilder | Control panel builder: industrial control and switchgear panels built to drawings, often with a UL 508A label | 335313, 335314 | LLC, S corp | FIN INV BUY CRM PEOPLE DOCS +jobQuoting +productionPlanning +quality +engineeringChanges +mfgCosting +qualitySystem +materialFlow | `manufacturing.workCenter`, `manufacturing.routing`, `manufacturing.productionRun`, `manufacturing.qualityInspection`, `business.product` (`component` as BOM), `business.procurement`, `common.document` | *engineeringChange*, *drawingRevision*, *ul508aLabel*, *sccrCalculation* | P0; P2 payroll. UL 508A shop listing and label control (unverified detail) | 1,153 (449 + 704) | 2 |
| specialtyVehicleBuilder | Builder of boats, trailers, truck bodies and vehicle upfits, built to order and sold direct or through dealers | 336612, 336212, 336214, 336211 | LLC, S corp | FIN INV BUY CRM PEOPLE SHOP DOCS WORK +productionPlanning +shopFloor +engineeringChanges +buildToOrder +mfgCosting +materialFlow +productDevelopment | `manufacturing.workCenter`, `manufacturing.routing`, `manufacturing.productionRun`, `manufacturing.qualityInspection`, `business.product` (`component` as BOM), `business.procurement`, `business.order`, `common.asset` | *buildSheet*, *optionRule*, *hullOrVin*, *originCertificate*, *dealer*, *warrantyRegistration* | P0; P2 payroll. NHTSA manufacturer rules, VINs and recalls for trailers and bodies; USCG hull numbers and capacity labels for boats (unverified detail) | 3,058 (930 + 569 + 704 + 855) | 2 |
| furnitureMaker | Furniture and cabinet maker (custom and small batch) | 337110, 337122 | sole, LLC, S corp | FIN INV BUY CRM SHOP WORK PEOPLE DOCS +jobQuoting +productionPlanning +proofing +mfgCosting +materialFlow | `business.product` (`component` as BOM), `business.inventory`, `manufacturing.routing`, `manufacturing.productionRun`, `business.project`, `business.order` | *cutList*, *sheetNest*, *finishSpec*, *installVisit* | P0; P2 payroll. TSCA Title VI formaldehyde, CPSC tip-over rule for clothing storage, CPSIA for children's furniture | unverified | 2 |
| plasticsMolder | Plastics molder or fabricator: injection, extrusion, thermoforming and machined plastic parts to customer order | 326199, 326121 | LLC, S corp | FIN INV BUY CRM PEOPLE ASSET LOG +jobQuoting +productionPlanning +shopFloor +quality +toolingRegister +plantMaintenance +mfgCosting +qualitySystem +materialFlow +safety | `manufacturing.workCenter`, `manufacturing.routing`, `manufacturing.productionRun`, `manufacturing.qualityInspection`, `business.product` (`component` as BOM), `business.procurement`, `common.asset`, `science.measurement` | *tool* (mold), *toolOwner*, *cycleCount*, *resinLot*, *processSheet*, *firstArticle* | P0; P2 payroll. ISO 9001 or IATF 16949 as customer demand; FDA for medical and food-contact parts (unverified detail) | 5,881 (5,546 + 335) | 2 |
| foundry | Small metal foundry: iron, aluminium and bronze castings from customer patterns | 331511, 331524, 331529 | LLC, S corp, family | FIN INV BUY CRM PEOPLE ASSET LOG +jobQuoting +productionPlanning +shopFloor +quality +toolingRegister +meltLog +safety +plantMaintenance +mfgCosting +qualitySystem +materialFlow | `manufacturing.workCenter`, `manufacturing.routing`, `manufacturing.productionRun`, `manufacturing.qualityInspection`, `business.product` (`component` as BOM), `business.procurement`, `common.asset`, `science.measurement`, `science.sample` | *tool* (pattern, core box), *heat*, *chargeLine*, *chemistryResult*, *testBar*, *materialCert* | P0; P2 payroll. OSHA silica and metal fume rules, air permits (unverified detail) | 770 (269 + 261 + 240) | 3 |
| countertopFabricator | Stone and quartz countertop fabricator: slab yard, templating, cutting and install | 327991 | sole, LLC, S corp | FIN CRM BOOK FIELD INV DOCS PEOPLE +estimating +slabYard | `business.inventory`, `business.workEffort`, `business.customerRelationship`, `common.place`, `common.document` | *slab*, *slabHold*, *remnant*, *templateVisit*, *layout*, *serviceVisit* (in *`business.fieldService`*) | P0; P2 payroll. OSHA respirable crystalline silica rule for engineered stone (unverified detail) | 2,163 (327991, all cut stone) | 2 |
| sawmill | Sawmill and planing mill: logs bought by scale, sawn, dried and sold as graded lumber | 321113, 321912 | family, LLC, S corp | FIN INV CRM PEOPLE ASSET LOG SHOP +scaleTickets +productionPlanning +lumberTally +safety +plantMaintenance | `business.inventory`, `business.order`, `business.shipment`, `manufacturing.productionRun`, `common.asset` | *logDeck*, *scaleTicket*, *kilnCharge*, *lumberTally*, *grade*, *timberTract* | P0; P2 payroll. OSHA sawmill standard, grading agency stamps (unverified detail) | 3,399 (2,691 + 708) | 2 |
| printShop | Commercial print, sign and screen-print shop | 323111, 323113, 339950 | sole, LLC, S corp | FIN INV BUY CRM SHOP PEOPLE +jobQuoting +productionPlanning +proofing | `business.product`, `business.pricing`, `business.order`, `business.inventory`, `manufacturing.workCenter`, `manufacturing.productionRun`, `common.media` | *printSpec* (stock, size, colours, finishing), *proof*, *artFile*, *pressRun*, *installVisit* | P0; P2 payroll. Few: state sign permits for installers, copyright on artwork (warnings) | unverified | 2 |
| smallBatchMaker | Small-batch consumer goods maker: soap, cosmetics, candles | 325611, 325620, 339999 | sole, LLC | FIN INV BUY SHOP POS CRM +formulation +traceability | `business.product`, `business.inventory`, `business.procurement`, `business.order`, `manufacturing.productionRun`, `science.chemistry.compound` | *formula*, *formulaLine*, *batchTicket*, *ingredientDeclaration*, *adverseEventReport*, *`business.inventory.inventoryLot`* | P0. MoCRA registration, product listing and adverse event records for cosmetics; true soap exempt; candle labelling (unverified) | unverified | 2 |

## Industry apps

Screen status: `has: <part>` names a component in `statenet/seed/4/component/`; `pattern: <type>` is a screen type of
screens.md that a new universal pattern would build; `missing` needs a new industry screen.

### +fieldBook
Fields, crop plans, field operations and input applications: the record of what was done where, when and with what.
Users: mixedFarm, grainFarm, produceFarm, dairyFarm, cattleRanch, vineyardWinery (blocks), greenhouseNursery (benches),
customAgServices (customers' fields), regenAgNonprofit (its demonstration farm).

Screens:
- fields — map — has: `industry.agriculture.field.fieldMap`
- field list — list report — has: `industry.agriculture.field.fieldList`
- field record — object page — has: `industry.agriculture.field.fieldDetail`
- soil tests — report — has: `industry.agriculture.field.soilChart`
- crop plan — calendar — has: `industry.agriculture.crop.plantingCalendar`
- plantings by stage — kanban — has: `industry.agriculture.crop.plantingBoard`
- record an operation or application — mobile task — missing
- application log for the regulator — report — pattern: report
- yields — report — has: `industry.agriculture.crop.yieldReport`
- enterprise costs per field — analytical list — pattern: analytical list

Models: `industry.agriculture.field.field`, `soilSample`, `industry.agriculture.crop.crop`, `planting`, `harvest`,
`common.asset.asset`; missing *`industry.agriculture.field.fieldOperation`*, *`inputApplication`*, *`cropPlan`*,
*`industry.agriculture.field.weatherReading`* (or a lens from `science.earth.station.reading`).

### +herdBook
Animals and groups, breeding and births, weights, treatments with withdrawal holds, movements and sales, milking for
dairies and daily flock records for poultry. Users: mixedFarm, dairyFarm, cattleRanch, poultryFarm, regenAgNonprofit.

Screens:
- herd and groups — card list — has: `industry.agriculture.livestock.herdCards`
- animal list — list report — has: `industry.agriculture.livestock.animalList`
- animal record — object page — has: `industry.agriculture.livestock.animalDetail`
- health calendar — calendar — has: `industry.agriculture.livestock.healthCalendar`
- chute-side entry (weight, treatment, tag scan) — mobile task — missing
- breeding and calving — calendar — pattern: calendar
- withdrawal holds — worklist — pattern: worklist
- milk shipments and components — report — missing
- flock daily sheet — transaction entry — pattern: transaction entry
- pedigree — hierarchy — has: `universal.hierarchy.tree`

Models: `industry.agriculture.livestock.herd`, `animal`, `healthEvent`; missing *`breedingEvent`*, *`birth`*,
*`weightRecord`*, *`feedingRecord`*, *`ration`*, *`animalMovement`*, *`vfdOrder`*, *`milkingRecord`*, *`milkShipment`*,
*`flockDaily`*; a withdrawal end date on `healthEvent`.

### +grainMarketing
Grain in bins, sales contracts (cash, forward, basis, hedge-to-arrive) and deliveries against them. Users: grainFarm,
mixedFarm.

Screens:
- bins — card list — missing
- contracts — list report — pattern: list report
- contract — object page — pattern: object page
- deliveries against contracts — reconciliation — pattern: reconciliation
- position (unsold, contracted, delivered) — overview — pattern: overview

Models: `common.agreement.agreement`, `business.inventory.movement`, `industry.agriculture.crop.harvest`; missing
*`industry.agriculture.crop.grainContract`*, *`grainBin`*, *`delivery`*. Records only; no price advice or trading.

### +traceability
Lots from receipt through production to shipment, with one-step-back and one-step-forward trace, recall lists and the
FSMA 204 key data elements. Users: produceFarm, poultryFarm, greenhouseNursery, foodManufacturer, smallBatchMaker.

Screens:
- lots — list report — pattern: list report
- lot — object page — pattern: object page
- trace forward and back — hierarchy — has: `universal.provenance.lineageGraph`
- recall — wizard — pattern: wizard
- lot labels — document view — has: `common.asset.labelPrint`
- receive or ship with lot scan — mobile task — pattern: mobile task

Models: `business.inventory.movement`, `business.shipment.shipment`, `manufacturing.productionRun.materialConsumption`,
`productionOutput`, `universal.provenance`; missing *`business.inventory.inventoryLot`*, *`traceEvent`* (critical
tracking event with its key data elements), *`recall`*.

### +cellar
Vessels (tanks, fermenters, barrels), bulk lots and the operations that move them: additions, transfers, blends,
packaging. Users: vineyardWinery, brewery, craftDistillery.

Screens:
- vessel map — map — has: `common.place.floorPlan`
- vessels — card list — missing
- lot — object page — pattern: object page
- cellar work orders — kanban — has: `industry.manufacturing.productionRun.runBoard`
- record an operation (transfer, addition, reading) — mobile task — missing
- lab readings (Brix, gravity, pH, ABV) — report — has: `science.measurement.seriesTable`
- fermentation curve — report — has: `science.measurement.liveChart`
- lot composition — hierarchy — has: `universal.provenance.lineageGraph`
- packaging runs — list report — has: `industry.manufacturing.productionRun.runList`

Models: `manufacturing.productionRun.productionRun`, `materialConsumption`, `productionOutput`,
`science.measurement.reading`, `common.place.place`; missing *`vessel`*, *`bulkLot`*, *`cellarOperation`*, *`blend`*,
*`barrel`*, *`gauge`*, *`packagingRun`*.

### +excise
Alcohol excise and operations reports from cellar and sales records: TTB wine, beer and spirits reports, the excise
return and state returns. Users: vineyardWinery, brewery, craftDistillery.

Screens:
- report periods — task list — pattern: task list
- report — document view — has: `universal.docs.report`
- taxable removals — analytical list — pattern: analytical list
- bonded inventory reconciliation — reconciliation — pattern: reconciliation
- state returns by state — list report — pattern: list report

Models: `business.tax.taxRate`, `business.tax.taxTotal`, `business.inventory.movement`; missing *`exciseReport`*,
*`exciseReportLine`*, *`bondedPremises`*. The report forms are drawn from the regulator's line definitions (unverified
whether TTB publishes them in a machine-readable form).

### +formulation
Formulas and recipes with ingredient lines, scaling to a batch size, cost per unit, allergens and nutrition or
ingredient declarations, and printed batch tickets. Users: foodManufacturer, brewery, craftDistillery,
smallBatchMaker.

Screens:
- formulas — list report — has: `universal.collection.tableList`
- formula — object page — pattern: object page
- formula lines — transaction entry — has: `business.product.billOfMaterials`
- scale and cost — report — has: `business.pricing.priceSimulator`
- batch ticket — document view — missing
- nutrition and label panel — document view — missing

Models: `business.product.product`, `business.product.component`, `science.chemistry.compound`; missing *`formula`*,
*`formulaLine`*, *`batchTicket`*, *`allergen`*, *`nutritionPanel`*, *`ingredientDeclaration`*.

### +foodSafety
The food safety plan (hazards, preventive controls, critical limits), monitoring logs against limits, corrective
actions, sanitation and supplier approval. It builds on LOG's checklists and readings with the plan structure on top.
Users: foodManufacturer, dairyFarm (milk house), brewery (optional).

Screens:
- plan — document view — has: `common.document.editor`
- hazards and controls — list report — pattern: list report
- monitoring entry — mobile task — pattern: mobile task
- readings against limits — report — has: `industry.manufacturing.qualityInspection.controlChart`
- corrective actions — kanban — has: `industry.manufacturing.qualityInspection.nonconformanceBoard`
- approved suppliers — list report — has: `business.procurement.supplierScorecard`

Models: `manufacturing.qualityInspection.inspectionPlan`, `inspectionResult`, `nonconformance`,
`business.procurement.supplier`; missing *`foodSafetyPlan`*, *`hazard`*, *`ccpReading`*, *`common.compliance`* (shared
with LOG).

### +estimating
Takeoffs and estimates by cost code or assembly, markup, alternates and proposals that become contracts and job
budgets. Users: homeBuilder, remodeler, specialtyTrade, siteContractor, commercialBuilder, roofer, solarInstaller,
electrician, plumbingHvac (larger jobs), landscaping (design and build).

Screens:
- bid packages — list report — has: `industry.construction.bid.bidPackageList`
- bids by stage — kanban — has: `industry.construction.bid.bidBoard`
- estimate lines — transaction entry — has: `industry.construction.bid.bidSheet`
- breakdown by division — report — has: `industry.construction.bid.bidBreakdown`
- assemblies — hierarchy — has: `business.product.billOfMaterials`
- takeoff on a plan — missing
- proposal — document view — has: `universal.docs.letter`

Models: `industry.construction.bid.bidPackage`, `bidLine`, `bidSummary`, `business.pricing.priceQuote`; missing
*`industry.construction.costing.costCode`*, *`assembly`*, *`takeoffLine`*, *`roofMeasurement`*.

### +jobCosting
Job budgets by cost code against commitments and actual costs, with forecasts and work-in-progress. Users: homeBuilder,
remodeler, siteContractor, commercialBuilder, specialtyTrade.

Screens:
- jobs — list report — has: `industry.construction.site.siteList`
- job — object page — has: `industry.construction.site.siteDetail`
- budget against committed and actual — analytical list — pattern: analytical list
- commitments (subcontracts, purchase orders) — list report — pattern: list report
- code a bill — transaction entry — pattern: transaction entry
- WIP report — report — pattern: report
- change impact — report — has: `industry.construction.changeOrder.changeImpact`
- change order log — list report — has: `industry.construction.changeOrder.changeOrderList`
- change orders by status — kanban — has: `industry.construction.changeOrder.changeOrderBoard`
- potential change orders (priced before the owner agrees) — worklist — pattern: worklist
- owner change orders against subcontractor change orders — analytical list — pattern: analytical list

Models: `business.project.project`, `industry.construction.changeOrder.changeOrder`, `approval`,
`business.procurement.requisition`; missing *`costCode`*, *`jobBudgetLine`*, *`commitment`*, *`costEntry`*,
*`equipmentHours`*, *`potentialChangeOrder`*, *`subcontractChangeOrder`*.

### +jobsite
The superintendent's record of the site: the daily log (weather, crews and headcount by subcontractor, deliveries,
work done, delays), site photos, inspections, the punch list, the three-week lookahead and meeting minutes. Users:
commercialBuilder, homeBuilder, remodeler, siteContractor.

Screens:
- daily log — create and edit form — has: `industry.construction.site.dailyLogForm`
- sites on a map — map — has: `industry.construction.site.siteMap`
- site photos by date and area — gallery — pattern: gallery
- site inspections — list report — has: `industry.construction.inspection.inspectionList`
- inspection — object page — has: `industry.construction.inspection.inspectionDetail`
- punch list — worklist — has: `industry.construction.inspection.punchList`
- three-week lookahead — calendar — pattern: calendar
- meeting minutes and action items — document view — pattern: document view

Models: `industry.construction.site.jobSite`, `dailyLog`, `industry.construction.inspection.siteInspection`,
`punchItem`; missing *`sitePhoto`*, *`lookaheadTask`*, *`meetingMinute`*.

### +subcontractors
The subs a general contractor builds with: prequalified, insured, invited to bid and levelled, held to a subcontract,
and paid on their own pay applications with retainage held. Users: commercialBuilder, homeBuilder, remodeler,
siteContractor.

Screens:
- subcontractors (trade, status, rating) — list report — pattern: list report
- prequalification — worklist — pattern: worklist
- certificates of insurance expiring — worklist — pattern: worklist
- bid invitations to subs — list report — pattern: list report
- bid leveling (sub bids line by line) — analytical list — pattern: analytical list
- subcontract (scope, value, retainage) — object page — pattern: object page
- sub pay applications in — transaction entry — pattern: transaction entry
- retainage held by sub — analytical list — pattern: analytical list

Models: `business.procurement.supplier`, `industry.construction.bid.bidPackage`, `bidLine`,
`common.agreement.agreement`; missing *`subcontractorCompliance`*, *`insuranceCertificate`*, *`prequalification`*,
*`subBid`*, *`subcontract`*, *`subPayApplication`*.

### +publicWorks
What public jobs require: weekly certified payroll (WH-347) at prevailing wage rates by trade classification, fringe
benefits and apprentice ratios, and the bid, performance and payment bonds within the bonding capacity. Users:
commercialBuilder, siteContractor.

Screens:
- certified payroll for a week (WH-347) — document view — pattern: document view
- certified payrolls by job and week — list report — pattern: list report
- prevailing wage rates by classification — list report — pattern: list report
- apprentice ratios and fringe benefits — analytical list — pattern: analytical list
- bonds (bid, performance, payment) — list report — pattern: list report
- bonding capacity and backlog — overview — pattern: overview

Models: `business.humanResources.employee`, `business.payroll.payRun`; missing *`certifiedPayroll`*,
*`wageDetermination`*, *`wageClassification`*, *`bond`*.

### +closeout
Handing the building over and standing behind it: the closeout checklist, O&M manuals and as-built drawings given to
the owner, warranties by building system, and the warranty claims that follow. Users: commercialBuilder, homeBuilder,
remodeler.

Screens:
- closeout checklist — task list — pattern: task list
- O&M manuals and as-builts — list report — pattern: list report
- warranties by system — list report — pattern: list report
- warranty claims — worklist — pattern: worklist
- warranty claim (item, visit, sub responsible) — object page — pattern: object page

Models: `common.document.document`, `industry.construction.inspection.punchItem`; missing *`closeoutItem`*,
*`warranty`*, *`warrantyClaim`*.

### +progressBilling
Payment schedules, draws and pay applications by schedule of values with retainage, and lien waivers collected before
paying subs. Users: homeBuilder, remodeler, siteContractor, commercialBuilder, specialtyTrade.

Screens:
- draws — list report — pattern: list report
- pay application lines — transaction entry — pattern: transaction entry
- pay application — document view — has: `business.invoice.printableInvoice`
- lien waivers due — worklist — pattern: worklist
- retainage — report — pattern: report
- approvals — worklist — has: `industry.construction.changeOrder.changeOrderApproval`

Models: `business.invoice.invoice`, `business.payment.payment`, `common.agreement.agreement`; missing
*`industry.construction.billing.paymentSchedule`*, *`drawRequest`* or *`payApplication`*, *`lienWaiver`*.

### +selections
Client choices by room and category against allowances, with overages turned into change orders and a client portal.
Users: homeBuilder, remodeler.

Screens:
- selections by room — card list — has: `business.product.catalogGrid`
- selection — object page — pattern: object page
- due dates — calendar — pattern: calendar
- client approvals — worklist — has: `universal.rule.approvalInbox`

Models: `business.product.product`, `industry.construction.changeOrder.changeOrder`; missing
*`industry.construction.selection.selection`*, *`allowance`*.

### +pricebook
Flat-rate tasks with parts and labour, tiered options (good, better, best) presented on site, and price updates from
supplier costs. Users: electrician, plumbingHvac.

Screens:
- tasks by category — hierarchy — has: `universal.hierarchy.tree`
- task — object page — pattern: object page
- options on site — card list — has: `business.subscription.planComparison`
- price update — wizard — has: `business.pricing.priceListGrid`
- financing offer (monthly payment per option, application) — card list — pattern: card list

Models: `business.pricing.priceList`, `priceComponent`, `business.product.product`; missing *`pricebookTask`*,
*`taskOption`*, *`financingOffer`*.

### +tradePermits
The contractor's side of a permit: the permits a job needs, applied for in each jurisdiction with its fee, and the
inspections booked and passed before the job closes. Users: plumbingHvac, electrician, roofer, specialtyTrade,
fireProtection, solarInstaller.

Screens:
- permits by status — kanban — has: `industry.publicSector.permit.permitBoard`
- permit (job, jurisdiction, fee, inspections) — object page — has: `industry.publicSector.permit.applicationDetail`
- inspections booked — calendar — has: `industry.publicSector.inspection.inspectionCalendar`
- failed inspections and corrections — worklist — has: `industry.publicSector.inspection.violationList`
- jurisdictions (fees, portals, rules) — list report — pattern: list report

Models: `industry.publicSector.permit.permitApplication`, `permitFee`, `industry.publicSector.inspection.inspection`,
`violation`; missing *`jurisdiction`*, *`jobPermit`*.

### +tradeRecords
The records plumbing and HVAC work must keep: refrigerant recovered, charged and reclaimed per unit and technician
(EPA Section 608), the yearly backflow test reports filed with the water authority, and gas pressure tests. Users:
plumbingHvac.

Screens:
- refrigerant log (per unit and technician) — transaction entry — pattern: transaction entry
- refrigerant cylinders and reclaim — list report — pattern: list report
- backflow tests due — worklist — pattern: worklist
- backflow test report — document view — pattern: document view
- gas pressure tests — list report — pattern: list report

Models: `common.asset.asset`, `common.place.place`; missing *`refrigerantLog`*, *`refrigerantCylinder`*,
*`backflowTest`*, *`pressureTest`*.

### +safety
Toolbox talks, job hazard analyses, inspections, incidents and the injury logs regulators require (OSHA 300, 300A, 301;
MSHA Part 50). It builds on LOG. Users: logging, aggregateQuarry, solarInstaller, roofer, siteContractor,
commercialBuilder, machineShop, electronicsMaker, machineryBuilder, plasticsMolder, productManufacturer,
specialtyTrade, oilGasOperator, `wasteHauler`.

Screens:
- incidents — list report — pattern: list report
- report an incident — wizard — has: `universal.composed.wizard`
- toolbox talk sign-in — mobile task — pattern: mobile task
- injury log and annual summary — report — pattern: report
- training records — list report — has: `industry.publicSector.license.licenseList`
- lockout/tagout procedures by machine — document view — pattern: document view
- safety data sheets — library — has: `common.document.library`
- environmental permits and reports — list report — pattern: list report

Models: `common.event.event`, `common.event.participation`, `business.humanResources.employee`; missing
*`common.compliance.incident`*, *`injuryCase`*, *`trainingRecord`*, *`hazardAnalysis`*, *`lotoProcedure`*,
*`environmentalPermit`*. Injury cases hold health
details: P2 at least.

### +interconnection
The steps after a solar sale: site survey, permit, utility interconnection application, inspection, permission to
operate, incentive claims. Users: solarInstaller.

Screens:
- projects by step — kanban — has: `industry.publicSector.permit.permitBoard`
- project — object page — has: `business.project.projectOverview`
- step progress — report — has: `industry.publicSector.permit.reviewProgress`
- site survey — mobile task — pattern: mobile task
- inspections — calendar — has: `industry.construction.inspection.inspectionCalendar`

Models: `industry.publicSector.permit.permitApplication`, `reviewStep`, `industry.construction.inspection.siteInspection`;
missing *`siteSurvey`*, *`systemDesign`*, *`interconnectionApplication`*, *`incentiveClaim`*.

### +productionPlanning
Work orders from sales orders or stock targets, material requirements from bills of materials, routings and a capacity
schedule by work center. Users: machineShop, foodManufacturer, apparelMaker, furnitureMaker, printShop,
productManufacturer and the other manufacturing rows that list it.

Screens:
- work orders — list report — has: `industry.manufacturing.productionRun.runList`
- work order — object page — has: `industry.manufacturing.productionRun.runDetail`
- schedule — gantt — has: `industry.manufacturing.productionRun.runSchedule`
- capacity load — report — has: `industry.manufacturing.workCenter.capacityLoad`
- routings — object page — has: `industry.manufacturing.routing.routingDetail`
- material requirements — worklist — pattern: worklist
- bill of materials — hierarchy — has: `business.product.billOfMaterials`

Models: `manufacturing.productionRun.productionRun`, `materialConsumption`, `productionOutput`,
`manufacturing.routing.routing`, `operationStep`, `manufacturing.workCenter.workCenter`, `capacity`,
`business.product.component`; missing *`materialRequirement`*, *`cutTicket`*, *`cutList`*.

### +shopFloor
The operator's screen: clock on and off operations, report good and scrap quantities, downtime and the job traveler.
Users: machineShop, furnitureMaker, printShop.

Screens:
- floor status — overview — has: `industry.manufacturing.workCenter.floorStatus`
- my jobs at this machine — mobile task — missing
- operation sequence — report — has: `industry.manufacturing.routing.operationSequence`
- job traveler — document view — missing
- downtime — list report — pattern: list report

Models: `manufacturing.workCenter.downtimeEvent`, `manufacturing.productionRun.productionOutput`,
`business.workEffort.timeEntry`; missing *`operationTime`*, *`jobTraveler`*.

### +quality
Inspection plans and results, nonconformances and corrective actions, gauge calibration, first article inspection and
certificates of conformance. Users: machineShop, foodManufacturer (with +foodSafety), furnitureMaker (optional).

Screens:
- inspection plans — card list — has: `industry.manufacturing.qualityInspection.planCards`
- results — list report — has: `industry.manufacturing.qualityInspection.resultList`
- control chart — report — has: `industry.manufacturing.qualityInspection.controlChart`
- nonconformances — kanban — has: `industry.manufacturing.qualityInspection.nonconformanceBoard`
- nonconformance — object page — has: `industry.manufacturing.qualityInspection.nonconformanceDetail`
- gauge calibration — list report — has: `science.measurement.calibrationLog`
- certificate of conformance — document view — missing

Models: `manufacturing.qualityInspection.inspectionPlan`, `inspectionResult`, `nonconformance`,
`science.measurement.calibration`, `science.instrument.instrument`; missing *`correctiveAction`*, *`firstArticle`*,
*`materialCert`*, *`certificateOfConformance`*.

### +jobQuoting
Quotes for made-to-order work from material, setup and run time per operation, outside processing and quantity breaks.
Users: machineShop, printShop, furnitureMaker.

Screens:
- quote requests — list report — has: `business.procurement.requisitions`
- quote — transaction entry — pattern: transaction entry
- quantity breaks — report — has: `business.pricing.priceSimulator`
- quote document — document view — has: `universal.docs.letter`
- win and loss — report — has: `business.customerRelationship.funnelChart`

Models: `business.pricing.priceQuote`, `manufacturing.routing.operationStep`, `manufacturing.workCenter.workCenter`;
missing *`partQuote`*, *`quoteOperation`*, *`printSpec`*.

### +proofing
Customer artwork and proofs with versions, comments on the image, approval or change requests before production.
Users: printShop, apparelMaker, furnitureMaker (shop drawings).

Screens:
- proofs awaiting customers — worklist — pattern: worklist
- proof with comments — document view — has: `common.document.compare`
- art files — card list — has: `common.media.gallery`
- approve or request changes — mobile task — has: `common.agreement.signaturePanel`

Models: `common.media.mediaItem`, `common.document.document`, `universal.note`; missing *`proof`*, *`proofVersion`*.

### +scaleTickets
The scale house: weigh trucks in and out, ticket each load with material, customer or supplier, hauler and price, and
send tickets to invoices or settlements. Users: aggregateQuarry, logging, grainFarm (at its own scale).

Screens:
- weigh in and out — transaction entry — missing
- today's tickets — list report — pattern: list report
- ticket — document view — missing
- trucks and haulers — list report — has: `business.procurement.supplierCard`
- loads by customer and material — analytical list — pattern: analytical list

Models: `business.inventory.movement`, `business.product.product`, `business.invoice.invoiceLine`; missing
*`loadTicket`*, *`truck`*, *`hauler`*, *`scale`*. Scale indicators connect through a device bridge (unverified for a
browser).

### +timberTracts
Timber tracts, cruises, stumpage contracts with landowners, harvest progress and landowner settlements from load
tickets. Users: logging.

Screens:
- tracts — map — has: `common.place.placeMap`
- tract — object page — pattern: object page
- harvest progress — kanban — pattern: kanban
- settlements — list report — has: `business.payment.payoutSchedule`

Models: `common.place.place`, `common.agreement.agreement`, `business.payment.payout`; missing *`timberTract`*,
*`timberCruise`*, *`stumpageContract`*, *`landownerSettlement`*.

### +catchLog
Trips, catch by species and area, landing tickets from dealers, crew shares and permits and quota balances. Users:
commercialFishing.

Screens:
- trips — list report — pattern: list report
- record catch at sea — mobile task — missing (works offline)
- landings and prices — report — pattern: report
- crew share settlement — transaction entry — has: `business.payroll.payRunWizard`
- permits and quota — card list — has: `industry.publicSector.license.licenseList`

Models: `common.asset.asset`, `science.taxon`, `business.payroll.payRun`; missing *`fishingTrip`*, *`catchRecord`*,
*`landingTicket`*, *`crewShare`*, *`fishingPermit`*, *`quotaAllocation`*.

### +wellBook
Wells and leases, daily production readings, run tickets, pumper routes and well work. Users: oilGasOperator.

Screens:
- wells — map — has: `common.asset.assetMap`
- well — object page — has: `science.earth.borehole.boreholeDetail`
- pumper route entry — mobile task — missing
- production — report — has: `science.earth.station.readingChart`
- run tickets — list report — pattern: list report
- regulator production report — document view — pattern: report

Models: `common.asset.asset`, `common.agreement.agreement`, `science.earth.borehole.borehole`,
`science.measurement.reading`; missing *`well`*, *`lease`*, *`productionReading`*, *`runTicket`*.

### +revenueDistribution
Division of interest by owner, monthly revenue runs from purchaser statements, owner checks and statements, joint
interest billing, severance tax and 1099s. Users: oilGasOperator.

Screens:
- owners — list report — has: `common.party.directory`
- division of interest — transaction entry — pattern: transaction entry
- revenue run — wizard — has: `business.payroll.payRunWizard`
- owner statement — document view — has: `business.invoice.statement`
- purchaser statement matching — reconciliation — has: `business.accounting.bankReconciliation`

Models: `common.party.party`, `business.payment.payout`, `business.accounting.journalEntry`; missing *`divisionOrder`*,
*`ownerInterest`*, *`revenueRun`*, *`jointInterestBill`*. Owner tax IDs are sensitive: P1 at least.

### +meterBilling
Service locations, meters and read routes, tiered rates, bills, payments, late notices and shutoffs. Users: waterUtility.

Screens:
- accounts — list report — pattern: list report
- account — object page — has: `business.customerRelationship.customerOverview`
- read route — mobile task — has: `business.shipment.deliveryMap`
- read review (high, low, zero) — worklist — pattern: worklist
- billing run — wizard — has: `universal.composed.wizard`
- rate schedule — report — has: `universal.quantity.rateTable`
- bill — document view — has: `business.invoice.printableInvoice`
- aging and shutoffs — report — has: `business.invoice.agingChart`

Models: `business.invoice.invoice`, `business.payment.payment`, `common.asset.asset`, `common.place.place`; missing
*`serviceLocation`*, *`meter`*, *`meterRead`*, *`readRoute`*, *`rateSchedule`*, *`utilityBill`*, *`shutoffNotice`*.

### +submittals
RFIs, submittals and drawings for commercial work: logs, ball-in-court, due dates and responses. Users:
commercialBuilder, siteContractor (public work).

Screens:
- RFIs — list report — pattern: list report
- RFI — object page — has: `business.support.caseThread`
- submittals by status — kanban — has: `universal.status.statusBoard`
- drawing sheets — document view — has: `common.document.reader`

Models: `common.document.document`, `business.support.supportCase` (as a pattern only); missing *`rfi`*, *`submittal`*,
*`drawingSheet`*.

### +cablePlant
Records a cabling job's plant: the runs and their labels per site, the test results that certify each run, and the
as-built drawings handed to the customer. Users: `cablingContractor`.
- sites — map — has: `common.place.placeMap`
- cable runs — list report — missing
- test results — import — missing (from the cable tester's export)
- certification report — report — missing
- as-built drawings — document view — has: `common.document.library`
- labels to print — list report — missing
- site network — hierarchy view — has: `universal.relationship.relationshipGraph`

Models: `common.place`, `common.document`, `common.asset`; missing *cableRun*, *testResult*, *termination*,
*labelScheme*.

### +deviceRegistry
Follows each unit an electronics maker builds after it ships: serial number, build, firmware and test results,
returns and repairs, and the certifications each product holds. Users: `electronicsMaker`.
- units — list report — has: `common.asset.register`
- unit page — object page — pattern: objectPage (history from `common.asset.assetHistory`)
- bill of materials — master-detail — has: `business.product.billOfMaterials`
- returns and repairs — worklist — has: `business.support.caseQueue`
- firmware releases — list report — missing
- certifications — list report — missing
- component obsolescence — analytical list — missing

Models: `common.asset`, `business.product` (component as BOM), `business.support`; missing *serialUnit*,
*firmwareRelease*, *testRecord*, *rma*, *productCertification*, *componentLifecycle*.

### +outageManagement
Runs outages on a power distribution system: outage calls by meter, the outage map, crews and restoration jobs, and
the reliability measures reported to the board or commission. Users: `electricCoop`.
- outage map — map — has: `common.place.placeMap`
- outage calls — worklist — has: `business.support.caseQueue`
- restoration jobs — kanban — has: `business.workEffort.taskBoard`
- crews on call — calendar — missing
- feeders and devices — hierarchy view — has: `universal.relationship.relationshipGraph`
- reliability (SAIDI, SAIFI) — overview — missing

Models: `common.place`, `common.asset`, `business.workEffort`, `business.support`; missing *outage*, *outageCall*,
*restorationJob*, *feeder*.

### +engineeringChanges
Keeps a build-to-print shop's engineering: drawings and their revisions, engineering changes against a bill of
materials, factory and site acceptance tests, and the punch list at commissioning. Users: `machineryBuilder`,
`panelBuilder`, `specialtyVehicleBuilder`, `contractAssembler`, `productManufacturer`.
- drawings — document view — has: `common.document.library`
- revision compare — document view — has: `common.document.compare`
- engineering changes — kanban — missing
- bill of materials — master-detail — has: `business.product.billOfMaterials`
- acceptance tests — task list — missing
- commissioning punch list — task list — has: `business.workEffort.taskBoard`

Models: `common.document`, `business.product` (component as BOM), `business.workEffort`; missing *engineeringChange*,
*drawingRevision*, *acceptanceTest*, *punchItem*.

### +buildToOrder
Sells and builds configured vehicles and boats: the options and rules a build may take, the build sheet sent to the
floor, serial or hull numbers and certificates of origin, dealer orders and warranty registrations. Users:
`specialtyVehicleBuilder`.
- configure a build — wizard — has: `universal.composed.wizard`
- options and rules — master-detail — has: `business.product.variantMatrix`
- build orders — kanban — has: `business.order.ordersBoard`
- build sheet — document view — missing
- units and certificates — list report — has: `common.asset.register`
- dealer orders — list report — missing
- warranty registrations — list report — missing

Models: `business.product`, `business.order`, `common.asset`; missing *buildSheet*, *optionRule*, *hullOrVin*,
*originCertificate*, *dealer*, *warrantyRegistration*.

### +plantMaintenance
Keeping the machines running: preventive maintenance by machine on hours or dates, work requests from the floor,
spare parts for maintenance, and overall equipment effectiveness from availability, performance and quality. Users:
`machineShop`, `electronicsMaker`, `machineryBuilder`, `plasticsMolder`, `foundry`, `sawmill`, `foodManufacturer`, `productManufacturer`.
- preventive maintenance schedule — calendar — pattern: calendar
- maintenance work requests — kanban — pattern: kanban
- maintenance work order — mobile task — pattern: mobile task
- spare parts — list report — pattern: list report
- OEE by machine — dashboard — missing

Models: `common.asset`, `manufacturing.workCenter` (downtimeEvent); missing *maintenancePlan*, *maintenanceRequest*,
*maintenanceOrder*, *sparePart*, *oeeReading*.

### +mfgCosting
What a product costs to make: standard costs rolled up from the bill and routing, actual against standard variances by
work order, work in progress value, overhead absorbed by machine or labour hour, and the cost of scrap. Users:
`machineShop`, `foodManufacturer`, `electronicsMaker`, `machineryBuilder`, `panelBuilder`, `specialtyVehicleBuilder`, `furnitureMaker`, `plasticsMolder`, `foundry`, `productManufacturer`.
- standard cost roll-up — hierarchy — missing
- variances by work order — analytical list — pattern: analytical list
- work in progress value — report — pattern: report
- overhead rates by work center — list report — pattern: list report
- cost of scrap — report — pattern: report

Models: `business.accounting`, `manufacturing.productionRun`; missing *standardCost*, *costVariance*, *wipBalance*,
*overheadRate*.

### +qualitySystem
Quality beyond the plant's own checks: corrective and preventive actions, incoming inspection, supplier corrective
action requests and ratings, customer complaints and returns, ISO 9001 document control and internal audits, and the
training matrix. Users: `machineShop`, `foodManufacturer`, `electronicsMaker`, `dentalLab`, `panelBuilder`, `plasticsMolder`, `foundry`, `productManufacturer`.
- corrective and preventive actions — kanban — pattern: kanban
- incoming inspection — worklist — pattern: worklist
- supplier corrective action requests — list report — pattern: list report
- supplier ratings — report — has: `business.procurement.supplierScorecard`
- customer complaints and returns — worklist — pattern: worklist
- controlled documents — library — has: `common.document.library`
- internal audits — checklist — pattern: checklist
- training matrix — matrix — missing

Models: `manufacturing.qualityInspection`, `common.document`; missing *correctiveAction*, *incomingInspection*,
*supplierCorrectiveAction*, *customerComplaint*, *internalAudit*, *trainingRequirement*.

### +materialFlow
Material where it is needed: the MRP run with suggested orders, outside processing sent out and tracked back,
kanban bins replenished on the floor, consignment stock at customers, and supplier delivery schedules. Users:
`machineShop`, `foodManufacturer`, `electronicsMaker`, `machineryBuilder`, `panelBuilder`, `specialtyVehicleBuilder`, `furnitureMaker`, `plasticsMolder`, `foundry`, `productManufacturer`.
- MRP run and suggested orders — worklist — missing
- outside processing out and back — kanban — pattern: kanban
- kanban bins — card list — pattern: card list
- consignment stock at customers — list report — pattern: list report
- supplier delivery schedules — calendar — pattern: calendar

Models: `business.procurement`, `business.inventory`; missing *mrpSuggestion*, *outsideProcessingOrder*,
*kanbanBin*, *consignmentStock*, *deliverySchedule*.

### +productDevelopment
New products and what they must comply with: new product introduction through stage gates, item revisions with
effective dates, product compliance declarations (RoHS, REACH, UL, Prop 65, country of origin) and product labels.
Users: `electronicsMaker`, `machineryBuilder`, `specialtyVehicleBuilder`, `productManufacturer`, `apparelMaker`.
- new product introductions by stage gate — kanban — pattern: kanban
- item revisions with effective dates — list report — pattern: list report
- compliance declarations by product — matrix — missing
- product labels — document view — pattern: document view

Models: `business.product`, `common.document`; missing *productProject*, *stageGate*, *productRevision*,
*complianceDeclaration*, *productLabel*.

### +toolingRegister
Keeps the tools a molder or foundry runs: molds, dies, patterns and core boxes, who owns each, where it is, its cycle
or shot count against its life, and its maintenance. Users: `plasticsMolder`, `foundry`.
- tools — list report — has: `common.asset.register`
- tool page — object page — pattern: objectPage (history from `common.asset.assetHistory`)
- tool locations — list report — has: `common.place.floorPlan`
- maintenance due — worklist — missing
- cycle counts — analytical list — missing

Models: `common.asset`, `common.place`; missing *tool*, *toolOwner*, *cycleCount*, *toolMaintenance*.

### +meltLog
Records a foundry's heats: the charge, the chemistry before the pour, pour temperatures, test bars and the material
certificates sent with castings. Users: `foundry`.
- heats — list report — has: `industry.manufacturing.productionRun.runList`
- heat entry — transaction entry — missing
- chemistry trend — analytical list — has: `industry.manufacturing.qualityInspection.controlChart`
- test bars — list report — has: `industry.manufacturing.qualityInspection.resultList`
- material certificates — document view — missing

Models: `manufacturing.productionRun`, `manufacturing.qualityInspection`, `science.sample`; missing *heat*,
*chargeLine*, *chemistryResult*, *testBar*, *materialCert*.

### +slabYard
Runs a countertop fabricator's yard and jobs: slabs by lot with photos, slabs held for customers, remnants, templating
visits, layouts and the install schedule. Users: `countertopFabricator`.
- slabs — card list — has: `business.product.catalogGrid`
- slab holds — list report — missing
- remnants — list report — has: `business.inventory.stockList`
- templating and installs — calendar — missing
- jobs — kanban — has: `business.workEffort.taskBoard`
- layout — document view — has: `common.document.library`

Models: `business.inventory`, `business.workEffort`, `common.document`; missing *slab*, *slabHold*, *remnant*,
*templateVisit*, *layout*.

### +lumberTally
Follows lumber through a sawmill: log decks by species, yield per run, kiln charges, grade tallies and the tally sheet
sent with each order. Users: `sawmill`.
- log decks — list report — has: `business.inventory.stockList`
- sawing runs — list report — has: `industry.manufacturing.productionRun.runList`
- kiln charges — kanban — has: `industry.manufacturing.productionRun.runBoard`
- grade tally — transaction entry — missing
- tally sheet — document view — missing
- yield by species — analytical list — missing

Models: `business.inventory`, `manufacturing.productionRun`; missing *logDeck*, *kilnCharge*, *lumberTally*, *grade*.

### +fieldCrews
Runs a farm labor contractor's crews: crews and their leaders, assignments by grower and field, piece-rate and hourly tickets, H-2A job orders, worker housing and transport. Users: `farmLaborContractor`.
- crews — list report — missing
- assignments by grower — calendar — missing
- fields — map — has: `common.place.placeMap`
- piece-rate tickets — transaction entry — missing
- time by crew — analytical list — has: `business.workEffort.timesheet`
- H-2A job orders — list report — missing
- worker housing — list report — missing

Models: `business.workEffort`, `common.place`, `common.agreement`; missing *crew*, *crewAssignment*, *pieceRateTicket*,
*h2aJobOrder*, *workerHousing*.

### +fireInspections
Keeps the inspections the fire code requires: each protected system and its inspection intervals, inspection reports with deficiencies, repair quotes, and reports sent to the fire authority. Users: `fireProtection`, `alarmCompany`.
- protected sites — map — has: `common.place.placeMap`
- systems — list report — has: `common.asset.register`
- inspections due — worklist — missing
- inspection report — form — missing
- deficiencies — kanban — missing
- repair quotes — list report — has: `business.procurement.quoteComparison`
- authority submissions — list report — missing

Models: `common.asset`, `common.place`, `business.workEffort`; missing *protectedSystem*, *inspectionSchedule*,
*inspectionReport*, *deficiency*, *ahjSubmission*.

### +lotDevelopment
Takes land to finished lots: tracts, approvals and their conditions, development phases with streets and utilities, lots and their sale to builders, and bond releases. Users: `landDeveloper`.
- tracts and lots — map — has: `common.place.placeMap`
- approvals — kanban — has: `industry.publicSector.permit.permitBoard`
- development phases — gantt — has: `business.workEffort.gantt`
- lots — list report — missing
- lot takedowns — list report — missing
- bonds and releases — list report — missing

Models: `common.place`, `business.project`, `common.agreement`; missing *tract*, *lot*, *entitlement*, *developmentPhase*,
*lotTakedown*, *bondRelease*.

### +labCases
Runs a dental lab's cases: intake from the dentist's prescription and scans, due dates, the case through each department, remakes, and invoices per case. Users: `dentalLab`.
- case intake — form — missing
- cases by due date — kanban — has: `industry.manufacturing.productionRun.runBoard`
- case page — object page — pattern: objectPage
- scan files — document view — has: `common.document.library`
- remakes — analytical list — has: `industry.manufacturing.qualityInspection.nonconformanceBoard`
- dentist accounts — list report — missing

Models: `manufacturing.productionRun`, `manufacturing.qualityInspection`, `common.document`; missing *labCase*,
*labPrescription*, *shade*, *scanFile*, *remake*.

### +bakePlan
Plans a retail bakery's day: par levels per product and weekday, the bake sheet from pars plus pre-orders and standing
wholesale orders, pre-orders for dozens and trays with pickup times, standing orders from cafes and offices and their
delivery run, day-old markdowns and waste, and allergen and ingredient labels. Users: `retailBakery`.
- bake sheet for a day — task list — pattern: task list
- par levels by weekday — transaction entry — pattern: transaction entry
- pre-orders by pickup time — calendar — missing
- pre-order (dozens, trays, pickup time) — create and edit form — pattern: create and edit form
- standing orders — list report — pattern: list report
- delivery run — mobile task — pattern: mobile task
- day-old and waste — mobile task — pattern: mobile task
- allergen and ingredient labels — document view — has: `common.asset.labelPrint`

Models: `business.order.order`, `business.order.orderLine`, `business.product.product`,
`industry.hospitality.dining.menuItem`; missing *parLevel*, *bakeSheet*, *standingOrder*, *preOrder*, *allergen*,
*dayOldMarkdown*.

### +customHire
The custom operator's book of work: customers and their fields, custom rates per acre, hour, bushel or load, job
tickets for planting, spraying, harvest and hauling with the acres done, bills split between landlord and tenant, and
machine cost per acre against the rate charged. Users: `customAgServices`.
- custom rates per acre, hour and bushel — list report — has: `business.pricing.priceListGrid`
- jobs requested by customer field — kanban — pattern: kanban
- customer fields on a map — map — has: `industry.agriculture.field.fieldMap`
- job ticket (acres, product, machine, operator) — mobile task — pattern: mobile task
- landlord and tenant split bills — transaction entry — pattern: transaction entry
- machine cost per acre against the rate — analytical list — pattern: analytical list

Models: `business.pricing.priceList`, `business.invoice`, `agriculture.field`, `common.asset`; missing *customRate*,
*customJobTicket*, *billingSplit*, *machineCostRate*.

### +aerialApplication
Aerial and drone application under FAA Part 137: the operator certificate and its exemptions, pilots and remote pilots
with their certificates and medicals, aircraft and drones with their inspections, flight logs by field with the product
and swath, drift and sensitive-site checks (hives, organic fields, schools) before each job, and the records Part 137
requires. Users: `customAgServices`.
- aircraft and drones with inspections due — list report — has: `common.asset.register`
- pilot and remote pilot certificates — list report — has: `industry.publicSector.license.licenseList`
- sensitive sites near a job (hives, organic fields, schools) — map — missing
- flight log by field (product, swath, acres, weather) — transaction entry — pattern: transaction entry
- pre-job drift checklist — checklist — pattern: checklist
- Part 137 records for the year — report — pattern: report

Models: `common.asset`, `common.compliance.credential`, `common.place`; missing *agOperatorCertificate*, *pilotRecord*
(sensitive), *applicationFlight*, *sensitiveSite*, *driftCheck*.

### +harvestRuns
Custom harvest crews that follow the crop: the run from south to north with its stops, bookings and acres per stop,
crew members and H-2A workers with their contracts, housing trailers and travel, oversize moves of combines and headers,
and the crew's hours and pay by stop. Users: `customAgServices`.
- harvest run stops by week — gantt — has: `business.workEffort.gantt`
- bookings and acres per stop — list report — pattern: list report
- crew and H-2A contracts — list report — pattern: list report
- crew housing and travel — list report — pattern: list report
- oversize moves and permits — worklist — pattern: worklist
- crew hours and pay by stop — analytical list — has: `business.workEffort.timesheet`

Models: `business.workEffort`, `business.humanResources.employee`, `business.payroll.payRun`; missing *harvestRun*,
*harvestStop*, *h2aContract*, *crewHousing*, *oversizePermit*.

### +fisheryReporting
What the fishery regulators require from each trip: the vessel trip report within its deadline, VMS declarations and
hail-outs, observer and monitoring coverage, protected species interactions, and the reports by fishery and permit for
the year. Users: `commercialFishing`.
- vessel trip reports due — worklist — pattern: worklist
- vessel trip report (area, gear, species, discards) — create and edit form — pattern: create and edit form
- trip declarations and hail-outs — list report — pattern: list report
- observer and monitoring coverage — calendar — pattern: calendar
- protected species interactions — list report — pattern: list report
- reports by fishery and permit — report — pattern: report

Models: `common.asset`, `science.taxon`; missing *vesselTripReport*, *tripDeclaration*, *observerCoverage*,
*speciesInteraction*.

### +vesselSafety
The vessel kept seaworthy and the crew trained: the Coast Guard dockside exam and its decal, safety gear with service
dates (liferaft, EPIRB, immersion suits, flares, extinguishers), monthly drills with crew sign-in, crew credentials
(merchant mariner credential, TWIC, drill conductor), haul-outs and engine hours, and the hull and P&I policies. Users:
`commercialFishing`.
- safety gear with service dates — worklist — pattern: worklist
- dockside exam and decal — checklist — pattern: checklist
- drill with crew sign-in — mobile task — pattern: mobile task
- crew credentials expiring — list report — has: `industry.publicSector.license.licenseList`
- haul-outs and engine hours — list report — has: `common.asset.assetHistory`
- hull and P&I policies — list report — has: `common.agreement.agreementsList`

Models: `common.asset`, `common.agreement`, `common.compliance.credential`; missing *safetyGear*, *dockExam*,
*safetyDrill*, *crewCredential* (sensitive), *haulOut*.

### +catchSales
Selling the catch: dealers and buyers with their price per pound by species and grade, the dealer settlement against the
landing tickets with deductions for ice, fuel and offloading, dock sales by the pound, and shares in a
community-supported fishery picked up each week. Users: `commercialFishing`.
- buyers and prices by species and grade — list report — has: `business.pricing.priceListGrid`
- dealer settlement against landing tickets — transaction entry — pattern: transaction entry
- dock sale by the pound — transaction entry — pattern: transaction entry
- fishery share pickups by week — calendar — pattern: calendar
- sales by species and buyer — analytical list — pattern: analytical list

Models: `business.order`, `business.pricing`, `business.subscription`, `science.taxon`; missing *buyerPrice*,
*dealerSettlement*, *dockSale*, *fisheryShare*.

### +fishingGear
Traps, pots, nets and lines: gear in the water by location and soak time, trap tags bought each year against the
allocation, buoy markings and the whale rules for gear (weak links, trawl lengths), gear lost and replaced, and gear
stock and repair. Users: `commercialFishing`.
- gear in the water by location — map — missing
- trap tags against the allocation — list report — pattern: list report
- gear marking and rule checks — checklist — pattern: checklist
- lost gear reports — worklist — pattern: worklist
- gear stock and repairs — list report — has: `business.inventory.stockList`

Models: `common.asset`, `business.inventory`, `common.place`; missing *gearSet*, *trapTag*, *gearMarking*, *lostGear*.

### +renovationCompliance
The records specialty trades keep for lead and silica: the EPA RRP firm certificate and certified renovators, the
Renovate Right pamphlet signed before work in pre-1978 homes, lead test results, containment and cleaning verification
with photos, and for concrete, masonry and drywall the silica exposure control plan with its Table 1 tasks and
respirator fit tests. Users: `specialtyTrade`.
- firm certificate and certified renovators — list report — has: `industry.publicSector.license.licenseList`
- pre-renovation pamphlet acknowledgement — document view — has: `common.agreement.signaturePanel`
- lead test results by job — list report — pattern: list report
- containment and cleaning verification with photos — mobile task — pattern: mobile task
- silica exposure control plan and Table 1 tasks — document view — pattern: document view
- respirator fit tests due — worklist — pattern: worklist

Models: `common.compliance.credential`, `common.document`, `common.agreement`; missing *rrpJobRecord*, *leadTest*,
*cleaningVerification*, *silicaControlPlan*, *fitTest* (sensitive).

### +tradeProduction
How a finish trade plans and runs its work: production rates per crew by task (square feet painted, laid or hung), the
color and finish schedule by room, flooring moisture and slab tests before install, concrete pours with ready-mix
orders, slump tests and cylinder breaks, and material ordered per job against the takeoff. Users: `specialtyTrade`.
- production rates by task and crew — analytical list — pattern: analytical list
- color and finish schedule by room — list report — pattern: list report
- moisture and slab tests before install — transaction entry — pattern: transaction entry
- concrete pours and ready-mix orders — calendar — pattern: calendar
- slump tests and cylinder breaks — list report — has: `industry.manufacturing.qualityInspection.resultList`
- material ordered against the takeoff — worklist — pattern: worklist

Models: `business.workEffort`, `business.procurement`, `construction.site`; missing *productionRate*, *finishSchedule*,
*moistureTest*, *concretePour*, *cylinderBreak*.

### +techPacks
The garment spec before production: the tech pack with flats, measurements by point of measure, grade rules across the
size run, the bill of fabric, trims and labels, proto, fit and pre-production samples with fit comments, and costing
per style. Users: `apparelMaker`.
- styles by season — list report — has: `business.product.productList`
- tech pack (flats, measurements, construction) — document view — pattern: document view
- points of measure and grade rules — transaction entry — missing
- fabric and trim bill of materials — hierarchy view — has: `business.product.billOfMaterials`
- samples and fit comments — kanban — pattern: kanban
- style costing — analytical list — pattern: analytical list

Models: `business.product` (`variant`), `business.product.component`, `common.media`; missing *techPack*,
*pointOfMeasure*, *gradeRule*, *garmentSample*, *styleCost*.

### +cutAndSew
Cutting and sewing: fabric rolls received with dye lots and shrinkage, markers and the cut ticket by size and color,
bundles sent to sewing contractors and received back, piece rates by operation with the hourly wage records California
law requires, and seconds. Users: `apparelMaker`.
- fabric rolls by dye lot — list report — has: `business.inventory.stockList`
- cut ticket by size and color — transaction entry — has: `business.product.variantMatrix`
- bundles out to contractors and back — kanban — pattern: kanban
- sewing contractors and their registrations — list report — pattern: list report
- piece work by operation and worker — transaction entry — pattern: transaction entry
- seconds and repairs — worklist — pattern: worklist

Models: `manufacturing.productionRun`, `business.inventory`, `business.payroll`; missing *fabricRoll*, *marker*,
*cutTicket*, *contractorBundle*, *pieceRateEntry*.

### +seasonLines
Selling a line wholesale by season: collections and delivery windows, line sheets with wholesale and retail prices,
showroom and trade show appointments, pre-orders taken until the cut-off that sets production quantities, and retailer
routing guides with their chargebacks. Users: `apparelMaker`.
- seasons and delivery windows — calendar — pattern: calendar
- line sheet with wholesale and retail prices — gallery — has: `business.product.catalogGrid`
- showroom and trade show appointments — calendar — has: `universal.screen.booking`
- pre-orders against the cut-off — analytical list — pattern: analytical list
- retailer routing guides and chargebacks — worklist — pattern: worklist

Models: `business.product`, `business.order`, `business.pricing.priceList`; missing *season*, *lineSheet*,
*preOrderBook*, *routingGuide*, *chargeback*.

### +printOnDemand
Printing blanks to order: designs and their mockups per product, orders routed to print in house or at a provider, the
print queue by method (DTG, DTF, screen, embroidery), blanks by style, size and color, and misprints and reprints.
Users: `apparelMaker`.
- designs and mockups — gallery — has: `common.media.gallery`
- print queue by method — kanban — has: `industry.manufacturing.productionRun.runBoard`
- order routing to print providers — list report — pattern: list report
- blanks by style, size and color — list report — has: `business.product.variantMatrix`
- misprints and reprints — worklist — pattern: worklist

Models: `business.order`, `business.product` (`variant`), `business.inventory`, `common.media`; missing *printDesign*,
*printJob*, *printProvider*, *misprint*.

### +leaseRecords
The land side of an operator: oil and gas leases with their primary term and expiration, delay rentals and shut-in
royalty payments due, depths and acreage held by production, surface use agreements and damages, rights of way, and the
title chain behind each tract. Users: `oilGasOperator`.
- leases and tracts — map — has: `common.place.placeMap`
- lease (term, royalty, clauses, held by production) — object page — pattern: object page
- expirations, rentals and shut-in payments — calendar — has: `common.agreement.renewalCalendar`
- surface use agreements and damages — list report — has: `common.agreement.agreementsList`
- title chain by tract — hierarchy view — has: `universal.hierarchy.tree`

Models: `common.agreement`, `common.place`, `common.party`; missing *oilGasLease*, *leaseObligation*,
*surfaceAgreement*, *titleLink*.

### +wellCompliance
What the state commission and EPA require of each well: drilling and workover permits, completion and plugging reports,
well tests and mechanical integrity tests, idle wells and plugging bonds, produced water hauled and disposed, spill and
release reports, and methane leak surveys with their repairs. Users: `oilGasOperator`.
- well permits by status — kanban — has: `industry.publicSector.permit.permitBoard`
- well tests and integrity tests due — worklist — pattern: worklist
- idle wells and plugging bonds — list report — pattern: list report
- produced water hauled and disposed — transaction entry — pattern: transaction entry
- spills and releases — list report — pattern: list report
- leak survey findings and repairs — mobile task — missing

Models: `common.asset`, `science.measurement`, `industry.publicSector.permit.permitApplication`; missing *wellPermit*,
*wellTest*, *pluggingBond*, *waterHaul*, *releaseReport*, *leakSurvey*.

### +jointOperations
Spending with partners: AFEs for drilling and workovers, partner elections to join or go non-consent, vendor field
tickets coded to wells and AFEs, cost against each AFE, lease operating statements per well, and joint interest bills
with partner balances. Users: `oilGasOperator`.
- AFEs by status — kanban — has: `universal.status.statusBoard`
- partner elections — worklist — has: `universal.rule.approvalInbox`
- vendor field tickets coded to wells — transaction entry — pattern: transaction entry
- cost against each AFE — analytical list — has: `business.budget.varianceChart`
- lease operating statement per well — report — pattern: report
- partner balances and joint interest bills — list report — has: `business.invoice.statement`

Models: `business.accounting.journalEntry`, `business.procurement`, `common.party`; missing *afe*, *partnerElection*,
*fieldTicket*, *leaseOperatingStatement*; *jointInterestBill* as in `+revenueDistribution`.

### +waterQuality
The monitoring the Safe Drinking Water Act requires: the sampling schedule by contaminant and site, bacteriological
samples with chain of custody, lab results against limits, daily chlorine residuals, violations with the public notice
each tier requires, and the annual Consumer Confidence Report. Users: `waterUtility`.
- sampling schedule by contaminant and site — calendar — pattern: calendar
- sample collection with chain of custody — mobile task — pattern: mobile task
- lab results against limits — list report — has: `science.assay.resultsTable`
- chlorine residuals by day — analytical list — has: `science.measurement.liveChart`
- violations and public notices — worklist — pattern: worklist
- consumer confidence report — document view — has: `universal.docs.report`

Models: `science.sample`, `science.measurement`, `common.document`; missing *monitoringSchedule*, *complianceSample*,
*contaminantLimit*, *waterViolation*, *publicNotice*, *confidenceReport*.

### +leadServiceLines
The lead service line inventory and its replacement: each service line by material on the system and customer sides,
how it was verified, the inventory filed with the state and published, notices to customers with lead or galvanized
lines, and the replacement plan with its work and funding. Users: `waterUtility`.
- service lines by material on a map — map — has: `common.place.placeMap`
- verify a service line (dig, camera, records) — mobile task — pattern: mobile task
- inventory for the state — report — pattern: report
- customer lead notices — list report — pattern: list report
- replacements by year and funding — gantt — has: `business.workEffort.gantt`

Models: `common.place`, `common.asset`; missing *serviceLine*, *lineVerification*, *leadNotice*, *lineReplacement*.

### +distributionMains
The pipe in the ground: mains, valves and hydrants on a map, main breaks with boil water notices, valve exercising and
hydrant flushing on their cycles, the cross-connection and backflow program, locate tickets, and the capital plan by
asset condition. Users: `waterUtility`.
- mains, valves and hydrants — map — has: `common.asset.assetMap`
- main breaks and boil water notices — worklist — pattern: worklist
- valve exercising and hydrant flushing — mobile task — pattern: mobile task
- backflow devices and annual tests — list report — pattern: list report
- locate tickets — worklist — has: `business.support.caseQueue`
- capital plan by asset condition — analytical list — pattern: analytical list

Models: `common.asset`, `common.place`, `business.workEffort`; missing *waterMain*, *valve*, *hydrant*, *mainBreak*,
*backflowDevice*, *locateTicket*.

### +treatmentPlant
The plant and the operators who run it: daily operating logs of flows, tank levels, pump hours and chemical feed,
chemical stock and deliveries, the monthly operating report to the state, operator certificates by grade with
continuing education, and the sanitary survey with its deficiencies. Users: `waterUtility`.
- daily operating log — transaction entry — has: `science.measurement.seriesTable`
- tank levels and pump hours — analytical list — has: `science.measurement.liveChart`
- chemical stock and deliveries — list report — has: `business.inventory.stockList`
- monthly operating report — document view — pattern: document view
- operator certificates by grade — list report — has: `industry.publicSector.license.licenseList`
- sanitary survey deficiencies — worklist — pattern: worklist

Models: `science.measurement`, `business.inventory`, `common.compliance.credential`; missing *plantLog*, *chemicalFeed*,
*operatingReport*, *waterOperatorCertificate*, *sanitarySurvey*.

## Notes
- A custom farming business (2026-12-13) takes jobs and bills by the acre in `+customHire`, records applications in
  `+chemicalApplications`, flies under Part 137 in `+aerialApplication`, follows the crop with crews in
  `+harvestRuns`, and pays its operators through PEOPLE.
- A commercial fishing vessel (2026-12-13) files trip reports and declarations in `+fisheryReporting`, keeps the
  boat and crew safe in `+vesselSafety`, sells to dealers, at the dock and through fishery shares in `+catchSales`
  with POS and SUBS, and tracks traps, tags and lost gear in `+fishingGear`.
- A specialty trade contractor (2026-12-13) costs jobs in `+jobCosting`, bills progress and retainage in
  `+progressBilling`, protects its lien rights in `+lienRights`, keeps OSHA records in `+safety`, lead and silica
  records in `+renovationCompliance`, and plans crews, finish schedules, pours and material in `+tradeProduction`
  with BUY.
- An apparel maker (2026-12-13) specs styles in `+techPacks`, cuts and sews with contractors and piece rates in
  `+cutAndSew`, sells by season in `+seasonLines` and `+wholesaleOrders`, lists online in `+channelListings`, prints
  to order in `+printOnDemand`, and keeps care labels and children's product declarations in `+productDevelopment`.
- An oil and gas operator (2026-12-13) keeps leases and title in `+leaseRecords`, permits, tests, bonds, water
  hauling and leak surveys in `+wellCompliance`, AFEs, field tickets and lease operating statements in
  `+jointOperations`, field safety in `+safety`, and its pumpers and vendors in PEOPLE and BUY.
- A water utility (2026-12-13) samples and reports in `+waterQuality`, inventories and replaces lead lines in
  `+leadServiceLines`, maintains mains, valves, hydrants and backflow in `+distributionMains`, logs the plant and its
  operators in `+treatmentPlant`, holds board meetings in `+meetings`, and keeps staff and chemical stock in PEOPLE
  and INV.
- A manufacturing company (2026-12-13) is `productManufacturer`, in Equipment builders: it sells through
  `+wholesaleOrders` and `+warehouseOps`, plans and builds in `+productionPlanning` and `+shopFloor`, keeps
  machines and OEE in `+plantMaintenance`, costs in `+mfgCosting`, quality beyond inspection in `+qualitySystem`,
  material in `+materialFlow`, products and compliance in `+productDevelopment`, and plant safety in `+safety`.
  The other manufacturing rows take the new apps that fit them.
- A construction company (2026-12-12) keeps the site record in `+jobsite` (daily log, photos, inspections, punch
  list, lookahead, minutes), logs change orders in `+jobCosting`, manages subs in `+subcontractors`, files certified
  payroll and bonds in `+publicWorks`, and hands over in `+closeout`.
- A plumbing business (2026-12-12) pulls permits and books inspections in `+tradePermits`, keeps refrigerant,
  backflow and gas test records in `+tradeRecords`, and as a `serviceTrade` business gets customer equipment, van
  stock, parts used, callbacks, on-call and call booking in FIELD and INV; financing is offered from `+pricebook`
  and commission is paid through the `tips` trait.
- Overlaps with businesses.md: `remodeler` is its general contractor and `mixedFarm` its farm; this catalog keeps their
  apps and missing models. Its WORK-plus-estimating "job costing" and "billing" apps are named here `+jobCosting` and
  `+progressBilling`.
- Shared candidates: `+safety` appears in six businesses here and builds on LOG; `+traceability` in five and likely in
  sector 42 and 44-45 lot-tracked businesses; `+estimating` in nine. A merge may promote them to shared codes.
  `+jobQuoting` and `+estimating` could be one app with construction and manufacturing modes; they are kept apart here
  because their lines differ (cost codes against operations).
- Placed elsewhere: landscaping (561730), pest control and cleaning go to sector 56; equine boarding (115210 support for
  animal production) behaves like a booking business and could join sector 71 or 81; retail bakeries (`retailBakery`) sell
  over the counter like a cafe but plan a bake each day and sell wholesale; NAICS places them in 311811 when they sell
  to take home and in 722515 (bagel and donut shops) when they serve on site, and the catalog files them by the first; tasting rooms and taprooms reuse the
  restaurant's apps.
- Left out as variants: sawmill (3211) is a manufacturing variant of logging with `+scaleTickets` and
  `+productionPlanning`; aquaculture (1125) is a variant of `+herdBook` with tanks as groups; meat processing adds USDA
  FSIS to `foodManufacturer`; cideries and meaderies are `vineyardWinery` without the vineyard.
- The trade contractors (electrician, plumbingHvac, roofer, specialtyTrade) depend on the missing
  *`business.fieldService`* subject behind FIELD; it is the main library prerequisite of this sector group.
- Defence work in machine shops (ITAR, CUI under DFARS 7012 and CMMC) needs controls beyond P4; setup should warn and
  refuse to claim fitness (unverified which controls apply to a hosted service).
- Counts from naics.com and IBISWorld count business entities, not CBP establishments, and give no year in the cited
  pages; they are upper-bound estimates.
- Technology here (added 2026-12-12): `cablingContractor` shares 238210 with `electrician` and its count includes
  every electrical contractor; `electronicsMaker` reuses the machine shop's production apps and adds
  `+deviceRegistry` for units in the field.
- Manufacturing coverage (added 2026-12-12): each of the 21 manufacturing subsectors has a business except 313
  (textile mills), 316 (leather), 322 (paper), 324 (petroleum) and 331's mills, which are mostly large plants, and
  334413 (semiconductor fabs), whose production systems no canned business replaces. Chip design without a fab is
  `chipDesignFirm` in sector 54. Precast concrete (327390, 1,821) is a variant of `plasticsMolder` with forms as tools
  and site deliveries as in `aggregateQuarry`. `contractAssembler` has no count: NAICS classes contract
  manufacturers by what they make.
- `electricCoop` shares `+meterBilling` with `waterUtility` and takes `+meetings` for the annual meeting and board
  elections; capital credits are its missing model.

## Sources
- Census NAICS 311811 definition (retail bakeries: baked on the premises, not for immediate consumption), fetched
  2026-12-12 through the UNT web archive of census.gov/epcd/naics02/def/ND311811.HTM.
- VantaInsights pages for 115115, 237210, 339116, 238220 and 561621 citing Census County Business Patterns 2023
  (secondary), fetched 2026-12-12.
- VantaInsights industry pages citing Census County Business Patterns 2023 (secondary), fetched 2026-12-12 at
  `https://vantainsights.com/industry/<code>.md` for 238210, 334418, 334419, 334290, 334513, 221122, 321113,
  321912, 326121, 326199, 327390, 327991, 331511, 331524, 331529, 333249, 333999, 335313, 335314, 336211, 336212,
  336214, 336612, 334413.
- USDA NASS, 2022 Census of Agriculture, US tables: https://www.nass.usda.gov/Publications/AgCensus/2022/Full_Report/Volume_1,_Chapter_1_US/
- USDA NASS, 2022 Census dairy highlights: https://data-origin.nass.usda.gov/Publications/Highlights/2024/Census22_HL_Dairy.pdf
- Agri-Pulse, dairy farms 2017 to 2022: https://agri-pulse.com/articles/20653-nearly-four-of-ten-dairy-farms-disappeared-in-five-years
- USDA NASS, 2022 Census vegetable highlights: https://data-origin.nass.usda.gov/Publications/Highlights/2024/Census22_HL_Vegetable.pdf
- NAHB Eye on Housing, remodelers and builders in the 2022 Economic Census: https://eyeonhousing.org/2025/07/residential-remodelers-outnumber-single-family-builders-in-the-u-s/
- naics.com, 238210 and 238220 entity counts: https://www.naics.com/%20naics-code-description/?code=238220
- naics.com, 113310 logging: https://www.naics.com/naics-code-description/?code=113310
- Vanta Insights, 332710 machine shops (CBP 2023 as cited): https://vantainsights.com/industry/332710-machine-shops
- USDA ERS, food and beverage manufacturing establishments 2022: https://www.ers.usda.gov/topics/food-markets-prices/processing-marketing/food-and-beverage-manufacturing
- Brewers Association, 2024 craft brewing figures: https://www.brewersassociation.org/association-news/brewers-association-reports-2024-u-s-craft-brewing-industry-figures/
- Distillery Trail, ACSA 2022 Craft Spirits Data Project: https://www.distillerytrail.com/blog/american-craft-spirits-sales-hit-7-5-billion-exports-up-58-number-active-distilleries-nears-2700-full-report/
- The Spirits Business, ACSA 2025 report: https://www.thespiritsbusiness.com/?p=898349
- IBISWorld, wineries in the US: https://www.ibisworld.com/united-states/number-of-businesses/wineries/289
- Wines and Vines, wineries by state (January 2024): https://winesandvines.com/statistics/winery
- USGS, Mineral Commodity Summaries 2026, crushed stone: https://pubs.usgs.gov/periodicals/mcs2026/mcs2026-stone-crushed.pdf
- USGS, aggregates time series data: https://www.usgs.gov/media/files/usgs-aggregates-time-series-data-state-type-and-end-use
- IPAA, independent producers: https://www.ipaa.org/independent-producers/
- EIA, public companies and oil and gas producers (2025): https://www.eia.gov/todayinenergy/detail.php?id=68184
- Census Statistical Abstract 2009, community water systems by size (EPA data): https://webarchive.library.unt.edu/eot2008/20090506224824/http://www.census.gov/compendia/statab/tables/09s0917.pdf
- EPA ECHO, drinking water dashboard help (size categories): https://echo.epa.gov/node/494
- IBISWorld, solar panel installation businesses: https://www.ibisworld.com/industry-statistics/number-of-businesses/solar-panel-installation-united-states/
- Census, County Business Patterns methodology (coverage excludes nonemployers): https://census.gov/programs-surveys/cbp/technical-documentation/methodology.html
- Regulatory points not cited above (TTB reports, MSHA Parts 46 and 50, FSMA 117 and 204, MoCRA, EPA 608, Davis-Bacon,
  CPSC tip-over rule, TSCA Title VI) are from general knowledge and are unverified in this research; the farm and
  contractor rules are cited in businesses.md.
