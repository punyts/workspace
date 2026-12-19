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
| produceFarm | Vegetable and fruit farm, orchard, CSA, farm stand | 1112, 1113 | sole, family farm, LLC | FIN INV PEOPLE WORK LOG SHOP POS SUBS CRM +fieldBook +traceability +wholesaleOrders +fieldCrews +csaShares +produceSafety +crewPayBill | `agriculture.field`, `agriculture.crop`, `business.subscription`, `industry.retail.pointOfSale`, `business.order`, `business.shipment` | *fieldOperation*, *inputApplication*, *harvestLot*, *csaShare*, *pickupSite*, *`business.inventory.inventoryLot`* | P0; P2 payroll. FSMA Produce Safety, FSMA 204 lot records, WPS | about 69,000 vegetable farms (2022, measure unclear); fruit unverified | 1 |
| dairyFarm | Dairy farm (cows or goats, milk sold to a processor) | 112120 | family farm, LLC, coop member | FIN INV PEOPLE LOG ASSET +herdBook +fieldBook | `agriculture.livestock`, `agriculture.field`, `agriculture.crop`, `business.inventory`, `common.asset`, `science.measurement` | *milkingRecord*, *milkShipment* (bulk tank pickup, components, SCC), *breedingEvent*, *birth*, *ration*, *feedingRecord*, *vfdOrder* | P0; P2 payroll. Grade A PMO inspections, residue tests, withdrawal, VFD | 24,082 with milk sales (2022) | 2 |
| cattleRanch | Beef cow-calf or stocker ranch | 112111, 112112 | sole, family farm, LLC | FIN INV PEOPLE WORK LOG ASSET +herdBook +fieldBook | `agriculture.livestock`, `agriculture.field`, `business.order`, `business.inventory`, `common.asset` | *breedingEvent*, *birth*, *weightRecord*, *animalMovement*, *pastureMove*, *vfdOrder* | P0; P2 payroll. Animal disease traceability, VFD, withdrawal, brand laws by state | unverified | 2 |
| poultryFarm | Egg or pasture poultry farm | 112310, 112320 | sole, family farm, LLC | FIN INV PEOPLE LOG SHOP POS +herdBook +traceability +wholesaleOrders +eggSafety +eggPacking +poultryProcessing | `agriculture.livestock` (`herd` as flock), `business.inventory`, `business.order`, `industry.retail.pointOfSale` | *flockDaily* (eggs, mortality, feed, water), *eggGradeLot*, *`business.inventory.inventoryLot`* | P0. FDA Egg Safety Rule above 3,000 hens, state egg licences, NPIP (unverified detail) | unverified | 3 |
| vineyardWinery | Vineyard with winery, tasting room and wine club | 111332, 312130 | LLC, S corp, family | FIN INV POS SHOP CRM SUBS PEOPLE BOOK LOG +fieldBook +cellar +excise | `agriculture.field`, `agriculture.crop`, `business.subscription`, `industry.retail.pointOfSale`, `industry.retail.loyalty`, `industry.hospitality.reservation`, `business.inventory` | *vessel*, *bulkLot*, *cellarOperation*, *blend*, *bottlingRun*, *exciseReport*, *clubShipment*, *`business.inventory.inventoryLot`* | P0; P2 payroll. TTB permit, Report of Wine Premises Operations, excise, label approval, DtC shipping by state, age check | 6,894 wineries (2024, IBISWorld); vineyards unverified | 1 |
| greenhouseNursery | Greenhouse, nursery or flower grower (wholesale or retail) | 1114 | sole, LLC, S corp | FIN INV POS SHOP CRM PEOPLE LOG +fieldBook +traceability +livingStock +wholesaleOrders +greenhouseCrops +nurseryShipping | `agriculture.crop`, `agriculture.field` (benches and blocks as fields), `business.inventory`, `business.pricing`, `industry.retail.pointOfSale` | *plantLot* (container size, ready date), *availabilityList*, *inputApplication*, *phytoCertificate* | P0; P2 payroll. WPS, nursery licence, plant health certificates for interstate sales | unverified | 2 |
| customAgServices | Custom farming: planting, spraying, harvest, drone and aerial application | 1151 | sole, LLC | FIN CRM FIELD WORK INV LOG ASSET PEOPLE +fieldBook +chemicalApplications +customHire +aerialApplication +harvestRuns | `agriculture.field`, `business.workEffort`, `business.invoice`, `common.asset`, `business.customerRelationship` | *fieldOperation*, *inputApplication*, *applicatorLicence* (in *`common.compliance.credential`*), *acreRate* | P0; P2 payroll. Commercial applicator licence and records, FAA Part 137 for aerial and drone application | unverified | 2 |
| farmLaborContractor | Farm labor contractor: crews hired out to growers for planting, thinning and harvest, often with H-2A workers | 115115 | sole, LLC, S corp | FIN CRM PEOPLE LOG DOCS ASSET +staffing +fieldCrews +flcCompliance +crewPayBill | `business.customerRelationship`, `business.invoice`, `business.workEffort`, `common.place`, `common.asset`, `common.agreement` | *crew*, *crewAssignment*, *pieceRateTicket*, *h2aJobOrder*, *workerHousing*, *contractorRegistration* | P2 (worker identity and pay records). Federal and state farm labor contractor registration, H-2A housing and wage rules, field sanitation (unverified detail) | 650 (CBP 2023 via aggregator) | 3 |
| logging | Logging contractor (cut, skid, haul to mills) | 113310 | sole, LLC, S corp | FIN PEOPLE ASSET LOG DOCS FIELD +timberTracts +scaleTickets +safety +fleetCompliance +driverPay +millQuotas +harvestNotices | `common.asset`, `common.agreement`, `common.place`, `business.invoice`, `business.payment` | *timberTract*, *timberCruise*, *stumpageContract*, *loadTicket*, *landownerSettlement* | P0; P2 payroll. OSHA logging standard, state forestry BMPs and harvest notices (unverified detail) | about 8,100 entities (naics.com, year unstated) | 2 |
| commercialFishing | Commercial fishing vessel (owner-operator) | 1141 | sole, LLC | FIN PEOPLE ASSET LOG INV POS SUBS +catchLog +fisheryReporting +vesselSafety +catchSales +fishingGear | `common.asset` (vessel, gear), `business.order`, `business.invoice`, `business.payroll`, `science.taxon` (species) | *fishingTrip*, *catchRecord*, *landingTicket*, *crewShare*, *fishingPermit*, *quotaAllocation* | P0; P2 payroll. NOAA permits, vessel trip reports, dealer reports, catch shares, USCG safety | unverified (mostly nonemployers) | 3 |
| aggregateQuarry | Sand, gravel and crushed stone quarry with scale house | 212321, 212319 | LLC, S corp, family | FIN INV PEOPLE ASSET LOG CRM +scaleTickets +safety +mineTraining +mineReclamation +plantMaintenance +mineProduction +fleetCompliance +silicaControl +aggregateTesting | `business.inventory`, `business.product`, `business.pricing`, `business.invoice`, `common.asset`, `science.sample`, `science.earth.borehole` | *loadTicket*, *truck*, *hauler*, *stockpile*, *stockpileSurvey*, *gradationTest* | P0; P2 payroll. MSHA Part 46 training and Part 50 reports, scale certification, reclamation and stormwater permits | 3,500 crushed stone quarries, 1,400 companies (2025); 6,324 sand and gravel pits, 3,100 companies (2023) | 2 |
| oilGasOperator | Small independent oil and gas operator | 211120, 213112 | LLC, partner, S corp | FIN ASSET LOG DOCS FIELD PEOPLE BUY +wellBook +revenueDistribution +safety +leaseRecords +wellCompliance +jointOperations | `common.asset` (wells, equipment), `common.agreement` (leases), `common.place`, `business.accounting`, `business.payment`, `science.measurement` | *well*, *lease*, *divisionOrder*, *ownerInterest*, *productionReading*, *runTicket*, *jointInterestBill*, *revenueRun* | P1 (royalty owner tax IDs); P2 payroll. State production reports, severance tax, owner payment statutes, 1099s | about 9,000 independents (IPAA); about 12,000 producers (EIA 2025) | 3 |
| waterUtility | Small water or sewer system (district, mutual or private) | 221310, 221320 | district, mutual, coop, LLC | FIN CRM FIELD ASSET LOG MAIL DESK PEOPLE INV +meterBilling +meetings +waterQuality +leadServiceLines +distributionMains +treatmentPlant | `common.asset`, `common.place`, `business.invoice`, `business.payment`, `business.customerRelationship`, `science.sample`, `science.measurement` | *serviceLocation*, *meter*, *meterRead*, *readRoute*, *rateSchedule*, *utilityBill*, *shutoffNotice*, *serviceLine* | P1 (customer accounts). SDWA monitoring, annual Consumer Confidence Report, operator certification, lead service line inventory, PUC rates if private | about 52,000 community water systems (older EPA count), about 83% serve 3,300 or fewer | 3 |
| electricCoop | Electric cooperative or small municipal power utility: distribution lines, meters, outages and member billing | 221122 | coop, district | FIN CRM FIELD ASSET LOG MAIL DESK +meterBilling +outageManagement +meetings | `common.asset`, `common.place`, `business.invoice`, `business.payment`, `business.customerRelationship`, `business.workEffort` | *serviceLocation*, *meter*, *meterRead*, *rateSchedule*, *utilityBill*, *outage*, *outageCall*, *restorationJob*, *feeder*, *capitalCredit* | P1 (member accounts; P2 with payroll). State commission or board rate rules, NERC only for bulk systems, OSHA line work (unverified detail) | 8,183 (221122, all distribution establishments; co-ops and municipal systems alone unverified) | 3 |
| solarInstaller | Residential and small commercial solar and battery installer | 238210, 238220 | LLC, S corp | FIN CRM WORK FIELD INV DOCS PEOPLE +estimating +interconnection +safety +tradePermits | `business.customerRelationship`, `business.pricing`, `business.project`, `business.inventory`, `common.agreement`, `industry.publicSector.permit`, `industry.construction.inspection` | *siteSurvey*, *systemDesign*, *interconnectionApplication*, *incentiveClaim*, *serialRegister* (panels, inverters) | P0; P2 payroll. Electrical licence, permits and inspections, utility interconnection, consumer financing disclosures (unverified) | about 11,000 installer businesses (IBISWorld 2026, unverified) | 2 |
| electrician | Electrical contractor (service and new work) | 238210 | sole, LLC, S corp | FIN CRM FIELD WORK INV BOOK DOCS SUBS PEOPLE +pricebook +estimating +tradePermits +jobCosting +progressBilling +safety +submittals +tradeLicences | `business.workEffort`, `business.invoice`, `business.inventory`, `business.customerRelationship`, `business.subscription`, `industry.publicSector.permit` | *serviceVisit*, *crew*, *route* (in *`business.fieldService`*), *pricebookTask*, *maintenancePlanVisit* | P0; P2 payroll. State licence, permits, OSHA electrical safety | about 115,600 entities (naics.com, undated) | 1 |
| cablingContractor | Low-voltage and network cabling contractor: data, fibre, security and AV wiring | 238210 | sole, LLC, S corp | FIN CRM FIELD WORK INV DOCS PEOPLE +estimating +jobCosting +cablePlant | `business.workEffort`, `business.invoice`, `business.inventory`, `business.customerRelationship`, `common.place`, `common.document` | *cableRun*, *testResult*, *termination*, *labelScheme*, *serviceVisit* (in *`business.fieldService`*) | P0; P2 payroll. State low-voltage licence where one is required (unverified by state) | 83,342 (238210, all electrical contractors, CBP 2023 via aggregator; the cabling share is unknown) | 2 |
| plumbingHvac | Plumbing, heating and air-conditioning contractor | 238220 | sole, LLC, S corp | FIN CRM FIELD WORK INV BOOK DOCS SUBS PEOPLE ASSET LOG +pricebook +estimating +tradePermits +tradeRecords | `business.workEffort`, `business.invoice`, `business.inventory`, `business.subscription`, `common.asset` (customer equipment), `business.customerRelationship` | *serviceVisit*, *crew*, *route*, *pricebookTask*, *customerEquipment*, *refrigerantLog* | P0; P2 payroll. Licence, permits, EPA 608 refrigerant certification and records, backflow tests | about 190,800 entities (naics.com, undated) | 1 |
| fireProtection | Fire protection contractor: sprinkler, alarm and extinguisher installation and the recurring inspections the fire code requires | 238220, 561621 | LLC, S corp | FIN CRM FIELD WORK INV DOCS PEOPLE SUBS +estimating +fireInspections +tradePermits +jobCosting +progressBilling +submittals +safety +tradeLicences +sprinklerDesign +fireImpairments | `business.workEffort`, `business.invoice`, `business.inventory`, `business.customerRelationship`, `common.place`, `common.asset`, `common.document` | *protectedSystem*, *inspectionSchedule*, *inspectionReport*, *deficiency*, *ahjSubmission*, *serviceVisit* (in *`business.fieldService`*) | P0; P2 payroll. NFPA 25 and NFPA 72 inspection intervals, state fire protection licences, reports to the local fire authority (unverified detail) | unverified (part of 238220's 111,207 and 561621's 7,151) | 2 |
| roofer | Roofing contractor (replacement, repair, storm work) | 238160 | sole, LLC, S corp | FIN CRM WORK FIELD INV DOCS PEOPLE +estimating +safety +tradePermits +restorationClaims +jobCosting +roofMeasure +stormCanvass +roofWarranties | `business.customerRelationship`, `business.project`, `business.pricing`, `common.agreement`, `common.media`, `industry.construction.inspection` | *roofMeasurement*, *insuranceClaim* (carrier, adjuster, scope, supplement), *materialOrder* | P0; P2 payroll. Licence, OSHA fall protection, storm-chasing and assignment-of-benefits rules by state (unverified) | unverified | 2 |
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
| countertopFabricator | Stone and quartz countertop fabricator: slab yard, templating, cutting and install | 327991 | sole, LLC, S corp | FIN CRM BOOK FIELD INV DOCS PEOPLE +estimating +slabYard +shopFloor +safety +silicaControl | `business.inventory`, `business.workEffort`, `business.customerRelationship`, `common.place`, `common.document` | *slab*, *slabHold*, *remnant*, *templateVisit*, *layout*, *serviceVisit* (in *`business.fieldService`*) | P0; P2 payroll. OSHA respirable crystalline silica rule for engineered stone (unverified detail) | 2,163 (327991, all cut stone) | 2 |
| sawmill | Sawmill and planing mill: logs bought by scale, sawn, dried and sold as graded lumber | 321113, 321912 | family, LLC, S corp | FIN INV CRM PEOPLE ASSET LOG SHOP +scaleTickets +productionPlanning +lumberTally +safety +plantMaintenance | `business.inventory`, `business.order`, `business.shipment`, `manufacturing.productionRun`, `common.asset` | *logDeck*, *scaleTicket*, *kilnCharge*, *lumberTally*, *grade*, *timberTract* | P0; P2 payroll. OSHA sawmill standard, grading agency stamps (unverified detail) | 3,399 (2,691 + 708) | 2 |
| printShop | Commercial print, sign and screen-print shop | 323111, 323113, 339950 | sole, LLC, S corp | FIN INV BUY CRM SHOP PEOPLE FIELD POS +jobQuoting +productionPlanning +proofing +shopFloor +printOnDemand +tradePermits +printStorefronts +mailingServices | `business.product`, `business.pricing`, `business.order`, `business.inventory`, `manufacturing.workCenter`, `manufacturing.productionRun`, `common.media` | *printSpec* (stock, size, colours, finishing), *proof*, *artFile*, *pressRun*, *installVisit* | P0; P2 payroll. Few: state sign permits for installers, copyright on artwork (warnings) | unverified | 2 |
| smallBatchMaker | Small-batch consumer goods maker: soap, cosmetics, candles | 325611, 325620, 339999 | sole, LLC | FIN INV BUY SHOP POS CRM +formulation +traceability +wholesaleOrders +channelListings +cosmeticCompliance +craftMarkets | `business.product`, `business.inventory`, `business.procurement`, `business.order`, `manufacturing.productionRun`, `science.chemistry.compound` | *formula*, *formulaLine*, *batchTicket*, *ingredientDeclaration*, *adverseEventReport*, *`business.inventory.inventoryLot`* | P0. MoCRA registration, product listing and adverse event records for cosmetics; true soap exempt; candle labelling (unverified) | unverified | 2 |
| aquacultureFarm | Aquaculture farm: finfish in ponds, raceways or recirculating tanks (catfish, trout, tilapia, baitfish) or shellfish on leased beds (oysters, clams, mussels) | 112511, 112512, 112519 | sole, family farm, LLC | FIN INV PEOPLE LOG ASSET CRM SHOP POS +traceability +wholesaleOrders +fishStock +pondWater +aquaHealth +shellfishBeds | `agriculture.livestock` (`herd` as a lot of fish), `science.taxon` (species), `science.measurement`, `business.inventory`, `business.order`, `common.place`, `common.asset` | *fishLot*, *stockingEvent*, *growthSample*, *feedingRecord*, *waterReading*, *fishTreatment*, *shellfishLease*, *harvestTag* | P0; P2 payroll. State aquaculture and fish health permits, NPDES for larger concentrated aquatic animal production facilities, drugs limited to approved, INAD and extra-label use with withdrawal times, NSSP harvest tags and Vibrio time and temperature controls for shellfish | about 2,900 farms (2018 Census of Aquaculture; unverified) | 2 |
| metalMine | Small metal or industrial mineral mine with its mill: gold, silver or copper ore, or clay, gypsum, lime, talc and dimension stone (the aggregate quarry is its own row) | 212220, 212230, 212290, 212311, 212323, 212390 | LLC, S corp, C corp | FIN INV BUY PEOPLE ASSET LOG DOCS CRM +safety +scaleTickets +plantMaintenance +mineClaims +mineProduction +millRecovery +mineReclamation +mineTraining | `common.asset`, `common.place`, `common.agreement` (claims and leases), `science.sample`, `science.earth.borehole`, `science.measurement`, `business.inventory`, `business.invoice` | *miningClaim*, *mineShift*, *blastRecord*, *haulCycle*, *oreBlock*, *assay*, *millShift*, *concentrateShipment*, *smelterSettlement*, *reclamationBond*, *mineTrainingRecord* | P0; P2 payroll. MSHA Parts 46, 48 and 50 (training, accident reports, quarterly employment), BLM claim maintenance fees and Plan of Operations on federal land, state reclamation bonds, NPDES and tailings dam inspections, SEC S-K 1300 if public | unverified | 3 |
| powerProducer | Independent power producer owning and running solar, wind and battery farms, selling power under PPAs, to community solar subscribers or into the wholesale market | 221114, 221115 | LLC (project companies), partner, C corp | FIN ASSET LOG DOCS PEOPLE FIELD BUY CRM SUBS +safety +generationFleet +powerOfftake +renewableSiteOM +projectLandLeases +gridCompliance | `common.asset`, `common.place`, `common.agreement`, `science.measurement`, `business.invoice`, `business.subscription`, `business.workEffort` | *generationSite*, *generatingUnit* (inverter, turbine, battery), *meterInterval*, *curtailmentEvent*, *ppaContract*, *settlementStatement*, *recTransfer*, *subscriberCredit*, *landLease*, *decommissioningBond* | P1 (community solar subscribers); P2 payroll. FERC QF or market-based rate filings and Electric Quarterly Reports, NERC registration above size thresholds, ISO or RTO market rules, interconnection agreement duties, eagle take and wildlife monitoring for wind, decommissioning bonds | unverified | 3 |
| gasUtility | Natural gas distribution utility: a municipal, district or small private system with mains, services, meters, odorization, leak surveys and customer billing | 221210 | district, coop, LLC, C corp | FIN CRM FIELD ASSET LOG MAIL DESK PEOPLE INV +meterBilling +meetings +safety +gasLeakSurvey +gasIntegrity +gasQualification +gasEmergency +gasSupply | `common.asset`, `common.place`, `business.invoice`, `business.payment`, `business.customerRelationship`, `business.workEffort`, `science.measurement` | *serviceLocation*, *meter*, *gasMain*, *gasService*, *leakReport*, *odorantReading*, *cathodicReading*, *dimpThreat*, *coveredTask*, *operatorQualification*, *odorCall*, *gasPurchase*, *cityGateVolume* | P1 (customer accounts); P2 payroll. PHMSA 49 CFR 191 and 192 (leak surveys, DIMP, operator qualification, annual and incident reports, public awareness), Part 199 drug and alcohol testing, state commission rates and purchased gas adjustments if private | unverified | 3 |
| supplementMaker | Dietary supplement or small pharmaceutical manufacturer under GMP: capsules, tablets, powders and liquids for its own brand or as a contract manufacturer | 325412, 325411, 311999 | LLC, S corp, C corp | FIN INV BUY CRM PEOPLE LOG DOCS ASSET +formulation +productionPlanning +traceability +quality +qualitySystem +plantMaintenance +mfgCosting +materialFlow +wholesaleOrders +batchRecords +specTesting +gmpRooms +gmpRegulatory | `business.product`, `business.inventory`, `business.procurement`, `business.order`, `manufacturing.productionRun`, `manufacturing.qualityInspection`, `science.chemistry.compound`, `science.sample`, `common.document` | *masterRecord*, *batchRecord*, *batchStep*, *specification*, *identityTest*, *stabilityPull*, *retainSample*, *cleaningLog*, *envMonitoringResult*, *adverseEventReport* (sensitive), *facilityRegistration* | P1 (adverse event reports carry consumer health data); P2 payroll. 21 CFR 111 for supplements or 21 CFR 210 and 211 for drugs, FDA facility registration and drug listing, serious adverse event reports within 15 business days, structure-function claim notices | unverified | 2 |
| beverageBottler | Soft drink and bottled water plant: sodas, waters, juices and energy drinks bottled or canned for its own brands and as a co-packer, often with route delivery | 312111, 312112 | LLC, S corp, family | FIN INV BUY CRM PEOPLE LOG ASSET +formulation +productionPlanning +foodSafety +traceability +qualitySystem +plantMaintenance +mfgCosting +wholesaleOrders +warehouseOps +bottlingLines +sourceWater +syrupRoom +beverageRoutes | `business.product`, `business.inventory`, `business.order`, `business.shipment`, `manufacturing.productionRun`, `manufacturing.workCenter`, `science.sample`, `science.measurement` | *lineRun*, *fillCheck*, *changeover*, *waterSource*, *sourceWaterTest*, *syrupBatch*, *brixReading*, *deliveryRoute*, *routeSettlement*, *containerDeposit*, *coolerPlacement* | P0; P2 payroll. FDA food facility registration and FSMA preventive controls, bottled water rules (21 CFR 129 and 165.110) with source and finished water testing, state bottle deposit reports, DOT rules for route trucks | unverified | 2 |
| coffeeRoaster | Coffee roaster: buys green coffee, roasts and packs it for cafes, grocers and offices on wholesale accounts, online and by subscription, often with its own cafe | 311920 | sole, LLC, S corp | FIN INV BUY CRM SHOP SUBS POS PEOPLE LOG +foodSafety +traceability +productionPlanning +mfgCosting +wholesaleOrders +greenCoffee +roastProfiles +roastSchedule +cafeAccounts | `business.product`, `business.inventory`, `business.procurement`, `business.order`, `business.subscription`, `manufacturing.productionRun`, `science.measurement` | *greenLot*, *greenContract*, *cuppingScore*, *roastProfile*, *roastBatch*, *packRun*, *cafeEquipmentLoan*, *equipmentServiceVisit* | P0; P2 payroll. FDA food facility registration (many roasters are small or qualified facilities), labelling, organic and fair trade certification records | unverified | 2 |
| restorationContractor | Water, fire and mold damage restoration contractor: emergency mitigation and drying, smoke and mold cleanup, contents packout and the rebuild, mostly paid by property insurers | 238990, 562910 | sole, LLC, S corp, franchise | FIN CRM FIELD WORK INV DOCS PEOPLE ASSET LOG +estimating +jobCosting +tradePermits +safety +renovationCompliance +lossIntake +dryingLogs +restorationClaims +contentsPackout +moldRemediation | `business.workEffort`, `business.invoice`, `business.customerRelationship`, `business.project`, `common.asset` (drying equipment), `common.media`, `industry.insurance.claim`, `science.measurement` | *lossAssignment*, *dryingChamber*, *moistureReading*, *equipmentPlacement*, *claimEstimate*, *claimSupplement*, *contentsItem*, *packoutBox*, *moldProtocol*, *clearanceTest* | P1 (claim and policy numbers, homeowner details); P2 payroll. State mold assessor and remediator licences where they exist, EPA RRP for pre-1978 homes, asbestos survey before demolition, IICRC S500 and S520 as the trade's standard of care, assignment of benefits rules by state | unverified | 2 |
| poolBuilder | Swimming pool builder: concrete, fibreglass and vinyl in-ground pools and spas designed, permitted, built in phases with subs, started up and handed to service | 238990 | sole, LLC, S corp | FIN CRM WORK FIELD DOCS PEOPLE INV +estimating +jobCosting +progressBilling +tradePermits +selections +subcontractors +closeout +safety +poolEquipment +poolDesigns +poolBuilds +poolStartups | `business.customerRelationship`, `business.project`, `business.pricing`, `construction.site`, `construction.changeOrder`, `construction.inspection`, `common.agreement`, `common.media` | *poolDesign*, *poolOption*, *buildPhase*, *phaseInspection*, *startupVisit*, *poolWarranty* | P0; P2 payroll. State contractor licence, building permits with barrier, bonding and electrical inspections, Virginia Graeme Baker Act drain covers, HOA approvals | unverified | 2 |
| agritourismFarm | Agritourism farm: pick-your-own fields and orchards, a pumpkin patch and corn maze, hayrides and a farm market, with school field trips, festival weekends and weddings or farm dinners in the barn | 111219, 111339, 111421, 713990 | sole, family farm, LLC | FIN POS SHOP CRM PEOPLE BOOK INV LOG WORK MKT +fieldBook +produceSafety +seasonPasses +playWaivers +partyBookings +seasonalStaff +pickYourOwn +farmAttractions +farmEvents +farmFestivals | `agriculture.field`, `agriculture.crop`, `agriculture.livestock`, `industry.retail.pointOfSale`, `common.event`, `common.agreement`, `common.place`, `business.inventory` | *upickField*, *pickingDay*, *weighOut*, *mazeDesign*, *attractionInspection*, *animalContactStation*, *farmEventBooking*, *eventPackage*, *festivalDay*, *parkingField*, *vendorBooth* | P0; P2 payroll. State agritourism liability acts with posted warning signs, state amusement ride rules for hayrides and wagons in some states, animal contact hygiene at petting barns, FSMA Produce Safety for picked produce, local zoning, assembly and tent permits for events | about 28,600 farms with agritourism income (2017 Census of Agriculture) | 2 |
| equestrianCenter | Equestrian center: horse boarding, riding lessons and camps, lesson and lease horses, horses in training and for sale, and hosted horse shows and clinics | 112920, 713990 | sole, LLC, S corp, family | FIN CRM BOOK SUBS PEOPLE INV LOG ASSET POS DOCS +lessons +studentProgress +playWaivers +registration +horseBoarding +horseCare +lessonHorses +horseTraining +horseShows | `agriculture.livestock` (horses as animals), `business.subscription`, `business.invoice`, `common.event`, `common.agreement`, `common.media`, `common.place`, `business.inventory` | *horse*, *stall*, *boardContract*, *boardExtra*, *feedChart*, *farrierVisit*, *vaccination*, *cogginsTest*, *lessonHorseLoad*, *horseLease*, *trainingHorse*, *saleHorse*, *horseShow*, *showClass*, *showEntry*, *showResult* | P0; P2 payroll. State equine activity liability acts with posted warnings and signed releases, negative Coggins tests and health certificates for horses arriving and travelling, state stable or boarding licences in some states, USEF and breed association show rules and results reporting, care, custody and control insurance for boarded horses | unverified | 2 |
| wellDriller | Water well driller and pump service: drills, cases and develops domestic, farm and irrigation wells, sets pumps and pressure tanks and services them, tests well water and plugs old wells | 237110, 238910 | sole, LLC, S corp, family | FIN CRM FIELD WORK INV DOCS PEOPLE ASSET LOG +estimating +jobCosting +tradePermits +safety +pricebook +wellLogs +pumpService +wellWaterTests +drillRigs | `business.workEffort`, `business.invoice`, `business.customerRelationship`, `business.inventory`, `common.asset`, `common.place`, `industry.publicSector.permit`, `science.sample`, `science.assay`, `science.measurement` | *drillingLog*, *wellCompletionReport*, *casingRecord*, *yieldTest*, *wellPlugging*, *pumpInstall*, *pumpServiceCall*, *pumpWarrantyClaim*, *waterTestOrder*, *chlorinationVisit*, *rigHours*, *bitWear*, *rigReport* | P0; P2 payroll. State water well contractor and pump installer licences, well construction permits and completion reports (well logs) filed with the state, state well construction codes (setbacks, casing, grouting), plugging reports for abandoned wells, groundwater district rules for high-capacity wells, FMCSA for rig trucks | unverified | 2 |
| mapleHoneyProducer | Maple syrup and honey producer: a sugarbush with its tubing and sugarhouse, or an apiary with its honey house and hives rented to growers for pollination, selling syrup, honey and wax in bulk, wholesale, at markets and online | 111998, 112910 | sole, family farm, LLC | FIN INV CRM SHOP POS PEOPLE LOG ASSET +traceability +wholesaleOrders +craftMarkets +channelListings +sugarbush +sugarhouseBoils +apiaryHives +pollinationContracts +honeyExtraction | `agriculture.field` (sugarbush stands, apiary yards), `agriculture.livestock` (colonies as groups), `manufacturing.productionRun`, `business.inventory`, `business.order`, `common.agreement`, `common.place`, `science.measurement` | *tapSeason*, *tubingLine*, *sapRun*, *boilBatch*, *syrupGrade*, *syrupDrum*, *apiaryYard*, *colony*, *hiveInspection*, *miteCount*, *varroaTreatment*, *pollinationContract*, *hiveDrop*, *strengthCheck*, *honeySuper*, *extractionLot*, *bottlingRun* | P0; P2 payroll. State apiary registration and hive inspections, varroa treatments by their EPA pesticide labels, FDA food facility registration where it applies, honey and maple labelling and grade standards (USDA and state maple grading laws) | unverified | 3 |
| waterIceCompany | Bottled water and packaged ice company: spring or purified water bottled into jugs and cases under its source permits, five-gallon jugs delivered to homes and offices on standing orders with coolers rented by the month, and an ice plant bagging ice for stores' freezers on route delivery | 312112, 312113 | family, LLC, S corp | FIN INV BUY CRM SUBS PEOPLE LOG ASSET +foodSafety +traceability +qualitySystem +plantMaintenance +sourceWater +bottlingLines +fleetCompliance +driverPay +waterDelivery +coolerRentals +icePlant +iceMerchandisers | `business.product`, `business.inventory`, `business.subscription`, `business.shipment`, `manufacturing.productionRun`, `common.asset`, `common.agreement`, `science.sample`, `science.measurement` | *waterSource*, *sourceWaterTest*, *standingDelivery*, *bottleBalance*, *jugDeposit*, *coolerRental*, *coolerSanitizing*, *iceRun*, *iceBagLot*, *merchandiserPlacement*, *storeRestock* | P0; P2 payroll. FDA bottled water rules (21 CFR 129 and 165.110) with source and finished water testing, state bottled water and source permits, packaged ice under FDA current good manufacturing practice and state ice plant licences, the trade's packaged ice quality standard (voluntary), DOT rules for route trucks | unverified | 2 |
| millworkShop | Custom cabinet and architectural millwork shop: kitchen and bath cabinets for homeowners and builders, and casework, paneling and trim packages bid to general contractors, drawn as shop drawings for approval, cut on CNC, finished in its spray booth and installed by its own crews | 337110, 337212 | sole, LLC, S corp | FIN INV BUY CRM FIELD WORK PEOPLE DOCS +estimating +selections +submittals +progressBilling +jobCosting +productionPlanning +mfgCosting +safety +cabinetDesign +shopDrawings +cabinetProduction +finishRoom +millworkInstalls | `business.product` (`component` as BOM), `business.inventory`, `business.project`, `business.workEffort`, `manufacturing.productionRun`, `common.document`, `common.media`, `construction.changeOrder` | *roomMeasure*, *cabinetLayout*, *shopDrawingSet*, *drawingRevision*, *cutList*, *sheetNest*, *partLabel*, *finishSchedule*, *finishSample*, *vocUsage*, *installVisit*, *installPunchItem* | P0; P2 payroll. OSHA wood dust and machine guarding, spray booth fire code and air permits with VOC records (wood furniture NESHAP at larger shops), TSCA Title VI formaldehyde for composite panels, state contractor licence where installs need one, AWI or AWS quality grades named in commercial specs | unverified | 2 |
| christmasTreeFarm | Christmas tree farm, choose-and-cut and wholesale | 111421 | soleProprietor smallBusiness | FIN POS CRM PEOPLE LOG MKT +treeLots | `common.place`, `business.inventory`, `industry.retail.pointOfSale` | treeBlock, shearingPass, wholesaleLoad | P0 | not looked up | 3 |
| mushroomFarm | Specialty mushroom farm | 111411 | soleProprietor smallBusiness | FIN INV CRM PEOPLE LOG SHOP +growRooms | `business.inventory`, `business.order`, `business.subscription` | substrateBatch, growRoom, flush | P0 | not looked up | 3 |
| pollinationService | Beekeeper renting hives for crop pollination | 115210 | soleProprietor smallBusiness | FIN CRM DOCS LOG ASSET +hiveRentals | `common.asset`, `common.agreement`, `common.place` | hiveYard, hivePlacement, hiveInspection | P0 | not looked up | 3 |
| aerialApplicator | Aerial applicator (crop dusting) | 115112 | soleProprietor smallBusiness | FIN CRM PEOPLE ASSET LOG DOCS +aerialApplications | `common.asset`, `common.place`, `business.invoice` | applicationJob, applicationRecord, aircraftHours | P1 | not looked up | 3 |
| horseBreeder | Horse breeding farm | 112920 | soleProprietor smallBusiness | FIN CRM PEOPLE DOCS ASSET LOG +breedingShed | `personal.pets`, `common.agreement`, `business.invoice` | mare, cover, pregnancyCheck, foaling | P0 | not looked up | 3 |
| fishHatchery | Fish hatchery | 112511 | smallBusiness government | FIN INV PEOPLE ASSET LOG +hatchery | `business.inventory`, `common.asset` | eggTake, raceway, stocking | P0 | not looked up | 3 |
| oilfieldServices | Oilfield services: well servicing rigs, hot oil and roustabout crews | 213112 | smallBusiness | FIN INV PEOPLE ASSET LOG DOCS +fieldTickets | `common.asset`, `business.invoice`, `business.workEffort` | fieldTicket, rigHours | P1 | not looked up | 2 |
| pavingContractor | Paving and sealcoating contractor | 238990 | soleProprietor smallBusiness | FIN CRM PEOPLE BOOK FIELD DOCS +pavingJobs | `common.place`, `business.pricing`, `business.workEffort` | pavingJob, plantTicket | P0 | not looked up | 2 |
| concreteContractor | Concrete flatwork and foundation contractor | 238110 | smallBusiness | FIN CRM PEOPLE FIELD DOCS +pours | `business.workEffort`, `business.pricing` | pour, truckTicket, cylinderSet | P0 | not looked up | 2 |
| fenceContractor | Fence contractor | 238990 | soleProprietor smallBusiness | FIN CRM BOOK FIELD DOCS INV +fenceJobs | `common.place`, `business.pricing` | fenceRun, locateTicket | P0 | not looked up | 2 |
| paintingContractor | Painting contractor | 238320 | soleProprietor smallBusiness | FIN CRM PEOPLE BOOK FIELD DOCS +paintJobs | `business.pricing`, `business.workEffort` | paintArea, colorSelection | P0 | not looked up | 2 |
| glassGlazier | Glass and glazing contractor | 238150 | smallBusiness | FIN INV BUY CRM FIELD DOCS +glazingOrders | `business.order`, `business.procurement` | opening, glassUnit | P0 | not looked up | 3 |
| iceCreamMaker | Ice cream and frozen dessert maker | 311520 | smallBusiness | FIN INV BUY CRM SHOP LOG +frozenProduction | `business.inventory`, `business.product` | mixBatch, pasteurization | P0 | not looked up | 3 |
| meatProcessor | Meat processor, custom and inspected | 311612 | smallBusiness | FIN INV CRM PEOPLE LOG BOOK +meatPlant | `business.inventory`, `business.order` | carcass, cutSheet, ccpReading | P1 | not looked up | 2 |
| candleSoapMaker | Candle and soap maker | 325611 | soleProprietor | FIN INV SHOP POS CRM +craftBatches | `business.product`, `business.inventory` | recipe, curingBatch | P0 | not looked up | 3 |
| signMaker | Sign shop | 339950 | soleProprietor smallBusiness | FIN INV CRM FIELD DOCS +signJobs | `business.order`, `common.document` | signJob, signPermit | P0 | not looked up | 2 |
| appleOrchard | Apple orchard with pick-your-own and a cider press | 111331 | soleProprietor smallBusiness | FIN POS CRM PEOPLE MKT SHOP +orchardRows | `common.place`, `industry.retail.pointOfSale` | orchardBlock, pickDay, pressRun | P0 | not looked up | 3 |
| sodFarm | Sod and turf farm | 111421 | smallBusiness | FIN INV CRM PEOPLE LOG ASSET +turfFields | `common.place`, `business.order`, `business.shipment` | turfField, harvestCut | P0 | not looked up | 3 |
| hempFarm | Licensed hemp farm | 111998 | soleProprietor smallBusiness | FIN INV CRM DOCS LOG +hempCompliance | `common.place`, `common.compliance` | hempLot, thcTest | P1 | not looked up | 3 |
| goatDairy | Goat dairy and creamery | 112420 | soleProprietor smallBusiness | FIN INV CRM SHOP LOG +goatHerd | `business.inventory`, `personal.pets` | doe, kidding, milkTest | P0 | not looked up | 3 |
| feedlot | Cattle feedlot | 112112 | smallBusiness | FIN INV BUY PEOPLE LOG ASSET +feedlotPens | `business.inventory`, `common.place` | pen, ration, closeout | P1 | not looked up | 2 |
| hogFarm | Hog farm, farrow to finish | 112210 | smallBusiness | FIN INV BUY PEOPLE LOG +swineBarns | `business.inventory` | sow, litter, barnGroup | P1 | not looked up | 3 |
| pecanOrchard | Pecan and nut orchard | 111335 | smallBusiness | FIN INV CRM PEOPLE LOG +nutHarvest | `common.place`, `business.inventory` | nutLot, crackout | P0 | not looked up | 3 |
| cottonGin | Cotton gin | 115111 | smallBusiness | FIN INV PEOPLE LOG ASSET +ginning | `business.inventory`, `business.payment` | module, bale, classing | P1 | not looked up | 3 |
| drywallContractor | Drywall and plaster contractor | 238310 | smallBusiness | FIN CRM PEOPLE FIELD DOCS +drywallJobs | `business.pricing`, `business.workEffort` | boardTakeoff, finishLevel | P0 | not looked up | 3 |
| flooringInstaller | Flooring store and installer | 238330 | smallBusiness | FIN INV CRM FIELD POS DOCS +flooringJobs | `business.pricing`, `business.order` | roomMeasure, seamPlan | P0 | not looked up | 2 |
| insulationContractor | Insulation contractor | 238310 | smallBusiness | FIN INV CRM FIELD DOCS +insulationJobs | `business.pricing` | insulationArea, blowerDoorTest | P0 | not looked up | 3 |
| masonryContractor | Masonry contractor | 238140 | smallBusiness | FIN CRM PEOPLE FIELD DOCS +masonryJobs | `business.pricing` | wallArea, mortarTest | P0 | not looked up | 3 |
| steelErector | Structural steel erector | 238120 | smallBusiness | FIN PEOPLE FIELD DOCS ASSET +steelErection | `business.workEffort`, `common.compliance` | pick, boltCheck | P1 | not looked up | 3 |
| garageDoorCompany | Garage door sales and service | 238290 | soleProprietor smallBusiness | FIN INV CRM FIELD BOOK +doorService | `business.order`, `business.support` | doorOpening, springCycle | P0 | not looked up | 3 |
| deckBuilder | Deck and patio builder | 238990 | soleProprietor smallBusiness | FIN CRM FIELD DOCS BOOK +deckBuilds | `business.pricing` | deckPlan, framingMember | P0 | not looked up | 3 |
| kombuchaBrewer | Kombucha and fermented drinks brewer | 312111 | smallBusiness | FIN INV BUY CRM SHOP LOG +fermentation | `business.inventory`, `business.product` | fermentVessel, abvTest | P0 | not looked up | 3 |
| cidery | Cidery and meadery | 312130 | smallBusiness | FIN INV BUY POS CRM SHOP +ciderCellar | `business.inventory`, `common.compliance` | tank, excise | P1 | not looked up | 3 |
| chocolateMaker | Bean-to-bar chocolate maker | 311351 | soleProprietor smallBusiness | FIN INV BUY SHOP CRM +chocolateBatches | `business.product`, `business.inventory` | beanLot, roastProfile, temperCurve | P0 | not looked up | 3 |
| tortilleria | Tortilla factory | 311830 | smallBusiness | FIN INV BUY CRM LOG +tortillaPlant | `business.inventory`, `business.shipment` | masaBatch, routeOrder | P0 | not looked up | 3 |
| guitarMaker | Guitar and instrument maker | 339992 | soleProprietor smallBusiness | FIN INV CRM SHOP DOCS +luthierBuilds | `business.order`, `business.product` | buildSpec, woodSet | P0 | not looked up | 3 |
| potteryStudio | Pottery studio and ceramics maker | 327110 | soleProprietor smallBusiness | FIN INV POS SHOP CRM +classes +kilnFirings | `business.product` | kilnLoad, glaze | P0 | not looked up | 3 |
| palletMaker | Pallet maker and recycler | 321920 | smallBusiness | FIN INV BUY CRM LOG +palletShop | `business.product`, `business.inventory` | palletSpec, heatTreatment | P0 | not looked up | 3 |
| readyMixPlant | Ready-mix concrete plant | 327320 | smallBusiness | FIN INV CRM PEOPLE LOG ASSET +concreteDispatch | `business.order`, `business.shipment` | mixDesign, batchTicket | P1 | not looked up | 2 |
| trailerManufacturer | Utility and cargo trailer maker | 336214 | smallBusiness | FIN INV BUY CRM PEOPLE DOCS +trailerBuilds | `business.product`, `common.compliance` | trailerBuild, vinPlate | P1 | not looked up | 3 |
| jewelryMaker | Jewelry maker and goldsmith | 339910 | soleProprietor smallBusiness | FIN INV POS SHOP CRM +benchWork | `business.product`, `business.inventory` | metalLot, casting | P0 | not looked up | 3 |
| medicalDeviceMaker | Medical device maker | 339112 | smallBusiness | FIN INV BUY PEOPLE DOCS +deviceQuality | `business.product`, `common.compliance` | deviceHistory, udi, requirement | P2 | not looked up | 3 |
| mattressMaker | Mattress maker | 337910 | smallBusiness | FIN INV BUY CRM LOG +mattressPlant | `business.product`, `common.compliance` | lawTag, buildSpec | P1 | not looked up | 3 |
| cheeseMaker | Farmstead cheese maker | 311513 | soleProprietor smallBusiness | FIN INV BUY SHOP CRM +cheeseMake | `business.product`, `business.inventory` | make, wheel, cave | P0 | not looked up | 3 |
| cosmeticsMaker | Small-batch cosmetics maker | 325620 | soleProprietor smallBusiness | FIN INV BUY SHOP +cosmeticBatches | `business.product`, `common.compliance` | formula, stabilityTest | P1 | not looked up | 3 |
| demolitionContractor | Demolition contractor | 238910 | smallBusiness | FIN PEOPLE FIELD DOCS ASSET +demolitionJobs | `common.compliance`, `business.workEffort` | survey, disposal | P1 | not looked up | 3 |
| irrigationContractor | Irrigation contractor | 238220 | smallBusiness | FIN INV CRM FIELD BOOK +irrigationJobs | `business.pricing`, `business.support` | zone, backflowTest | P0 | not looked up | 3 |
| boatBuilder | Small boat builder | 336612 | smallBusiness | FIN INV BUY CRM DOCS +boatBuilds | `business.product`, `business.order` | hull, option | P1 | not looked up | 3 |
| aerospacePartsMaker | Aerospace parts machine shop | 336413 | smallBusiness | FIN INV BUY PEOPLE DOCS +aeroParts | `business.product`, `common.compliance` | firstArticle, characteristic | P2 | not looked up | 3 |
| elevatorContractor | Elevator service contractor | 238290 | smallBusiness | FIN INV PEOPLE FIELD DOCS +elevatorService | `common.asset`, `common.compliance` | unit, test | P1 | not looked up | 3 |
| timberlandManager | Timberland manager | 113110 | smallBusiness | FIN PEOPLE DOCS +timberCruise | `common.place`, `business.inventory` | stand, plot | P1 | not looked up | 3 |
| outsourcingCompounder | Outsourcing compounding pharmacy | 325412 | smallBusiness | FIN INV BUY PEOPLE DOCS +compounding | `business.product`, `common.compliance` | cleanroom, sample | P3 | not looked up | 3 |
| mapleSugarhouse | Maple sugarhouse | 111998 | soleProprietor smallBusiness | FIN INV SHOP CRM +mapleBoils | `common.place`, `business.product` | tapLine, boil | P0 | not looked up | 3 |
| apiary | Beekeeping and honey | 112910 | soleProprietor smallBusiness | FIN INV SHOP CRM +hiveYards | `business.inventory`, `common.place` | hive, inspection | P0 | not looked up | 3 |
| fiberFarm | Alpaca and fiber farm | 112990 | soleProprietor smallBusiness | FIN INV SHOP CRM +fiberFlock | `business.inventory` | animal, fleece | P0 | not looked up | 3 |
| cabinetShop | Custom cabinet shop | 337110 | smallBusiness | FIN INV BUY CRM DOCS +cabinetJobs | `business.order`, `business.product` | job, drawing | P0 | not looked up | 3 |
| screenPrinter | Screen printer and apparel decorator | 323113 | smallBusiness | FIN INV BUY CRM SHOP +screenPrinting | `business.order` | job, screen | P0 | not looked up | 3 |
| packagedIceMaker | Packaged ice maker | 312113 | smallBusiness | FIN INV PEOPLE LOG ASSET +iceRoutes | `business.shipment`, `common.asset` | merchandiser, route | P0 | not looked up | 3 |
| spiceBlender | Spice and seasoning blender | 311942 | smallBusiness | FIN INV BUY CRM LOG +blendRoom | `business.product`, `common.compliance` | blend, allergen | P1 | not looked up | 3 |
| petFoodMaker | Small pet food maker | 311111 | smallBusiness | FIN INV BUY SHOP LOG +petFoodBatches | `business.product` | recipe, analysis | P1 | not looked up | 3 |
| awningMaker | Canvas and awning maker | 314910 | soleProprietor smallBusiness | FIN INV CRM FIELD +awningJobs | `business.order` | frame, measure | P0 | not looked up | 3 |
| weldingShop | Welding and fabrication shop | 332312 | smallBusiness | FIN INV BUY PEOPLE DOCS +weldShop | `common.compliance`, `business.workEffort` | procedure, welder | P1 | not looked up | 3 |
| tileInstaller | Tile installer | 238340 | soleProprietor smallBusiness | FIN CRM FIELD BOOK +tileJobs | `business.pricing` | room, layout | P0 | not looked up | 3 |
| oysterFarm | Oyster farm | 112512 | soleProprietor smallBusiness | FIN INV CRM LOG +oysterLeases | `business.inventory`, `common.compliance` | lease, gear, tag | P1 | not looked up | 3 |
| flowerFarm | Cut flower farm | 111422 | soleProprietor smallBusiness | FIN INV CRM SHOP +stemHarvest | `business.inventory` | bed, stem | P0 | not looked up | 3 |
| surfboardShaper | Surfboard shaper | 339920 | soleProprietor | FIN INV CRM SHOP +customBoards | `business.order`, `business.product` | board, shape | P0 | not looked up | 3 |
| saddlery | Saddle maker | 316998 | soleProprietor | FIN INV CRM SHOP +saddleOrders | `business.order` | fit, tree | P0 | not looked up | 3 |
| dockBuilder | Dock and seawall builder | 237990 | smallBusiness | FIN CRM FIELD DOCS +dockJobs | `business.pricing`, `common.compliance` | dock, permit | P0 | not looked up | 3 |
| farrier | Farrier | 115210 | soleProprietor | FIN CRM BOOK +shoeingRounds | `personal.pets` | horse, shoeing | P0 | not looked up | 3 |
| cranberryGrower | Cranberry grower | 111334 | smallBusiness | FIN PEOPLE ASSET +cranberryBog | `common.place`, `business.workEffort` | bed, harvest | P1 | not looked up | 3 |
| hopFarm | Hop farm | 111998 | soleProprietor smallBusiness | FIN PEOPLE ASSET SHOP +hopYard | `common.place`, `business.product` | trellis, kiln | P1 | not looked up | 3 |
| hydroponicGrower | Hydroponic leafy greens grower | 111419 | smallBusiness | FIN INV CRM LOG +greensTowers | `business.product`, `common.place` | tower, dosing | P1 | not looked up | 3 |
| riceFarm | Rice farm | 111160 | smallBusiness | FIN ASSET PEOPLE +paddyFields | `common.place`, `business.workEffort` | flood, dryer | P1 | not looked up | 3 |
| sheepRanch | Sheep ranch | 112410 | soleProprietor smallBusiness | FIN ASSET +lambingShed | `common.asset`, `business.product` | lambing, fleece | P0 | not looked up | 3 |
| knifeMaker | Custom knife maker | 332215 | soleProprietor smallBusiness | FIN INV SHOP CRM +bladeOrders | `business.product`, `business.order` | blade, heatTreat | P0 | not looked up | 3 |
| stainedGlassStudio | Stained glass studio | 327215 | soleProprietor smallBusiness | FIN INV CRM +glassPanels | `business.order`, `business.product` | cartoon, cut | P0 | not looked up | 3 |
| bicycleFrameBuilder | Bicycle frame builder | 336991 | soleProprietor smallBusiness | FIN INV CRM +frameBuilds | `business.order`, `business.product` | geometry, fit | P0 | not looked up | 3 |
| hotSauceMaker | Hot sauce maker | 311941 | soleProprietor smallBusiness | FIN INV SHOP +sauceBatches | `business.product`, `common.compliance` | ph, process | P1 | not looked up | 3 |
| pastaMaker | Fresh pasta maker | 311824 | soleProprietor smallBusiness | FIN INV SHOP CRM +pastaRuns | `business.product`, `business.inventory` | drying, allergen | P0 | not looked up | 3 |
| rugMaker | Hand-tufted rug maker | 314110 | soleProprietor smallBusiness | FIN INV CRM +rugOrders | `business.order`, `business.product` | design, yarn | P0 | not looked up | 3 |
| leatherGoodsMaker | Leather goods maker | 316990 | soleProprietor smallBusiness | FIN INV SHOP +leatherCuts | `business.product`, `business.inventory` | hide, pattern | P0 | not looked up | 3 |
| orthoticsLab | Orthotics lab | 339113 | smallBusiness | FIN INV CRM DOCS +orthoticOrders | `business.order`, `industry.healthcare.patient` | prescription, cast | P1 | not looked up | 3 |
| bookBindery | Book bindery | 323120 | smallBusiness | FIN INV CRM +bindingJobs | `business.order`, `business.workEffort` | binding, job | P1 | not looked up | 3 |
| modularHomePlant | Modular home plant | 321991 | smallBusiness | FIN INV BUY PEOPLE +modulePlant | `business.workEffort`, `business.product` | module, station | P2 | not looked up | 3 |
| ornamentalIron | Ornamental iron shop | 332323 | smallBusiness | FIN INV FIELD +railingJobs | `business.order`, `business.product` | railing, install | P1 | not looked up | 3 |
| cooperage | Barrel cooperage | 321920 | smallBusiness | FIN INV CRM LOG +barrelBuilds | `business.product`, `business.order` | barrel, toast | P1 | not looked up | 3 |
| windFarmOperator | Wind farm operator | 221115 | smallBusiness | FIN ASSET PEOPLE DOCS +turbineFleet | `common.asset`, `common.place` | turbine, availability | P2 | not looked up | 3 |
| waterproofingContractor | Basement waterproofing contractor | 238390 | smallBusiness | FIN FIELD CRM +basementJobs | `business.order`, `common.place` | drain, moisture | P1 | not looked up | 3 |
| testAndBalance | Test and balance contractor | 238220 | smallBusiness | FIN FIELD DOCS +airBalance | `common.compliance`, `common.place` | airflow, diffuser | P1 | not looked up | 3 |
| blueberryFarm | Blueberry farm | 111334 | soleProprietor smallBusiness | FIN PEOPLE SHOP +berryPicking | `common.place`, `business.workEffort` | row, picker | P0 | not looked up | 3 |
| citrusGrove | Citrus grove | 111310 | smallBusiness | FIN PEOPLE ASSET +groveBlocks | `common.place`, `business.product` | freeze, packout | P1 | not looked up | 3 |
| bisonRanch | Bison ranch | 112990 | soleProprietor smallBusiness | FIN ASSET +bisonHerd | `common.asset` | roundup | P0 | not looked up | 3 |
| wormFarm | Vermicompost worm farm | 112990 | soleProprietor smallBusiness | FIN SHOP +wormBeds | `business.product`, `common.asset` | bed, feeding | P0 | not looked up | 3 |
| microgreensGrower | Microgreens grower | 111419 | soleProprietor smallBusiness | FIN SHOP CRM +trayRacks | `business.product`, `business.order` | tray, standing | P0 | not looked up | 3 |
| vineyardManager | Vineyard management company | 115112 | smallBusiness | FIN PEOPLE FIELD +vineBlocks | `common.place`, `business.workEffort` | prune, brix | P1 | not looked up | 3 |
| hayProducer | Hay producer | 111940 | soleProprietor smallBusiness | FIN ASSET CRM +hayBales | `business.inventory`, `business.product` | stack, test | P0 | not looked up | 3 |
| firewoodDealer | Firewood dealer | 113310 | soleProprietor smallBusiness | FIN LOG +cordDeliveries | `business.order`, `business.shipment` | cord, delivery | P0 | not looked up | 3 |
| neonShop | Neon sign shop | 339950 | soleProprietor smallBusiness | FIN INV CRM +neonJobs | `business.order`, `business.product` | tube, transformer | P0 | not looked up | 3 |
| kayakBuilder | Kayak builder | 336612 | smallBusiness | FIN INV CRM +kayakBuilds | `business.product`, `business.order` | layup, deck | P1 | not looked up | 3 |
| sailLoft | Sail loft | 314910 | soleProprietor smallBusiness | FIN INV CRM +sailOrders | `business.order` | sail, measurement | P0 | not looked up | 3 |
| artFoundry | Art bronze foundry | 331525 | smallBusiness | FIN INV CRM +castings | `business.order`, `business.workEffort` | wax, patina | P1 | not looked up | 3 |
| lureMaker | Fishing lure maker | 339920 | soleProprietor smallBusiness | FIN INV SHOP +lureRuns | `business.product` | scheme | P0 | not looked up | 3 |
| labelConverter | Label printer and converter | 323111 | smallBusiness | FIN INV CRM +labelPress | `business.order`, `business.product` | die, press | P1 | not looked up | 3 |
| precastPlant | Precast concrete plant | 327390 | smallBusiness | FIN INV PEOPLE +precastPours | `business.workEffort`, `business.product` | form, cylinder | P1 | not looked up | 3 |
| gearShop | Gear cutting shop | 333612 | smallBusiness | FIN INV BUY +gearJobs | `business.product`, `common.compliance` | inspection | P1 | not looked up | 3 |
| harnessMaker | Wire harness maker | 335931 | smallBusiness | FIN INV BUY +harnessBuilds | `business.product` | board, test | P1 | not looked up | 3 |
| contractSterilizer | Contract sterilizer | 561990 | smallBusiness | FIN LOG DOCS +sterileLoads | `common.compliance`, `business.order` | cycle, indicator | P2 | not looked up | 3 |
| renderingPlant | Rendering plant | 311613 | smallBusiness | FIN PEOPLE LOG +renderRoutes | `business.shipment`, `business.workEffort` | barrel, route | P1 | not looked up | 3 |
| binErector | Grain bin erector | 238290 | smallBusiness | FIN FIELD +binBuilds | `business.order`, `business.workEffort` | ring, anchor | P1 | not looked up | 3 |
| almondOrchard | Almond orchard | 111335 | smallBusiness | FIN PEOPLE ASSET +shakeBlocks | `common.place`, `business.workEffort` | shake, huller | P1 | not looked up | 3 |
| potatoFarm | Potato farm | 111211 | smallBusiness | FIN ASSET PEOPLE +potatoStorage | `business.inventory`, `common.place` | storage, grade | P1 | not looked up | 3 |
| lavenderFarm | Lavender farm | 111998 | soleProprietor smallBusiness | FIN SHOP +lavenderStill | `business.product` | still | P0 | not looked up | 3 |
| gameBirdFarm | Game bird farm | 112390 | soleProprietor smallBusiness | FIN ASSET CRM +birdPens | `common.asset`, `business.order` | pen, hatch | P0 | not looked up | 3 |
| crawfishFarm | Crawfish farm | 112512 | soleProprietor smallBusiness | FIN ASSET +pondTraps | `common.place`, `business.product` | trap, pond | P0 | not looked up | 3 |
| peachOrchard | Peach orchard | 111339 | smallBusiness | FIN PEOPLE SHOP +peachBlocks | `common.place`, `business.workEffort` | chill, thinning | P1 | not looked up | 3 |
| sugarbeetGrower | Sugar beet grower | 111991 | smallBusiness | FIN ASSET +beetHarvest | `business.shipment` | pile, tare | P1 | not looked up | 3 |
| oliveGrove | Olive grove and mill | 111339 | smallBusiness | FIN SHOP INV +oliveMill | `business.product` | press, lot | P1 | not looked up | 3 |
| jerkyMaker | Jerky maker | 311612 | smallBusiness | FIN INV SHOP DOCS +jerkyBatches | `business.product`, `common.compliance` | smokehouse | P1 | not looked up | 3 |
| teaBlender | Tea blender | 311920 | soleProprietor smallBusiness | FIN INV SHOP +teaBlends | `business.product` | blend | P0 | not looked up | 3 |
| violinWorkshop | Violin workshop | 339992 | soleProprietor smallBusiness | FIN INV CRM +violinBuilds | `business.product`, `business.order` | build, plate | P0 | not looked up | 3 |
| glassblowingStudio | Glassblowing studio | 327212 | soleProprietor smallBusiness | FIN POS BOOK +hotShop | `business.appointment`, `business.product` | furnace, annealer | P0 | not looked up | 3 |
| tentMaker | Event tent maker | 314910 | smallBusiness | FIN INV CRM +tentPanels | `business.order`, `business.product` | panel, cut | P1 | not looked up | 3 |
| trussPlant | Roof truss plant | 321214 | smallBusiness | FIN INV PEOPLE +trussOrders | `business.order`, `business.product` | truss, bundle | P1 | not looked up | 3 |
| springMaker | Spring maker | 332613 | smallBusiness | FIN INV BUY +springLots | `business.product`, `common.compliance` | load test | P1 | not looked up | 3 |
| crateMaker | Export crate maker | 321920 | smallBusiness | FIN INV LOG +crateJobs | `business.order` | crate, stamp | P1 | not looked up | 3 |
| embroideryShop | Embroidery shop | 314999 | soleProprietor smallBusiness | FIN INV CRM +stitchJobs | `business.order` | hoop, stitch | P0 | not looked up | 3 |
| sheetMetalShop | Sheet metal shop | 332322 | smallBusiness | FIN INV BUY +ductFittings | `business.order`, `business.product` | flat, brake | P1 | not looked up | 3 |
| seedCleaner | Seed cleaning plant | 115114 | smallBusiness | FIN INV LOG +seedCleaning | `business.inventory`, `common.compliance` | lot, germ | P1 | not looked up | 3 |
| windowMaker | Window manufacturer | 321911 | smallBusiness | FIN INV PEOPLE +windowOrders | `business.order`, `business.product` | cut list, glass | P1 | not looked up | 3 |
| garlicFarm | Garlic farm | 111219 | soleProprietor smallBusiness | FIN SHOP +garlicCuring | `business.product`, `business.inventory` | cure, seed | P0 | not looked up | 3 |
| strawberryFarm | Strawberry farm | 111333 | soleProprietor smallBusiness | FIN POS PEOPLE +berryField | `common.place`, `business.product` | frost, picking | P0 | not looked up | 3 |
| tomatoGreenhouse | Greenhouse tomato grower | 111419 | smallBusiness | FIN PEOPLE INV +greenhouseRows | `common.place`, `business.product` | bay, truss | P1 | not looked up | 3 |
| turkeyFarm | Turkey farm | 112330 | smallBusiness | FIN ASSET +turkeyFlocks | `common.asset`, `business.order` | flock, processing | P1 | not looked up | 3 |
| alpacaFarm | Alpaca farm | 112990 | soleProprietor smallBusiness | FIN SHOP ASSET +alpacaHerd | `common.asset`, `business.product` | shearing, fleece | P0 | not looked up | 3 |
| deerFarm | Deer farm | 112990 | soleProprietor smallBusiness | FIN ASSET +deerPaddocks | `common.asset`, `common.place` | paddock, velvet | P0 | not looked up | 3 |
| peanutSheller | Peanut buying point | 115114 | smallBusiness | FIN INV LOG +peanutBuying | `business.inventory`, `business.payment` | grade | P1 | not looked up | 3 |
| tofuMaker | Tofu maker | 311999 | smallBusiness | FIN INV SHOP +tofuBatches | `business.product`, `common.compliance` | batch | P1 | not looked up | 3 |
| charcuterieMaker | Charcuterie maker | 311612 | smallBusiness | FIN INV SHOP +dryingRoom | `business.product`, `common.compliance` | drying, loss | P1 | not looked up | 3 |
| pickleMaker | Pickle maker | 311421 | soleProprietor smallBusiness | FIN INV SHOP +brineCrocks | `business.product`, `common.compliance` | brine, ph | P0 | not looked up | 3 |
| saltMaker | Sea salt maker | 311942 | soleProprietor smallBusiness | FIN INV SHOP +saltWorks | `business.product` | pan | P0 | not looked up | 3 |
| archeryBowMaker | Bow maker | 339920 | soleProprietor smallBusiness | FIN INV CRM +bowBuilds | `business.order`, `business.product` | build, draw | P0 | not looked up | 3 |
| pipeOrganBuilder | Pipe organ builder | 339992 | smallBusiness | FIN PEOPLE CRM +organWork | `business.order`, `business.product` | stop, voicing | P1 | not looked up | 3 |
| shedBuilder | Storage shed builder | 321992 | smallBusiness | FIN INV CRM +shedOrders | `business.order`, `business.product` | elevation | P1 | not looked up | 3 |
| cardboardBoxPlant | Corrugated box plant | 322211 | smallBusiness | FIN INV PEOPLE +boxOrders | `business.order`, `business.product` | blank, corrugator | P1 | not looked up | 3 |
| hydraulicHoseShop | Hydraulic hose shop | 332999 | soleProprietor smallBusiness | FIN INV POS +hoseBuilds | `business.order` | assembly | P0 | not looked up | 3 |
| powderCoater | Powder coating shop | 332812 | smallBusiness | FIN INV CRM +coatJobs | `business.order`, `common.compliance` | rack, cure | P1 | not looked up | 3 |
| platingShop | Electroplating shop | 332813 | smallBusiness | FIN INV DOCS +platingTanks | `business.order`, `common.compliance` | tank, titration | P1 | not looked up | 3 |
| concreteBlockPlant | Concrete block plant | 327331 | smallBusiness | FIN INV PEOPLE +blockCuring | `business.product`, `common.compliance` | kiln, strength | P1 | not looked up | 3 |
| eyeglassLab | Optical lab | 339115 | smallBusiness | FIN INV +opticalLabJobs | `business.order` | job, trace | P1 | not looked up | 3 |
| rabbitry | Rabbitry | 112930 | soleProprietor smallBusiness | FIN ASSET +rabbitHerd | `common.asset`, `business.product` | hutch, litter | P0 | not looked up | 3 |
| ginsengGrower | Ginseng grower | 111998 | soleProprietor smallBusiness | FIN INV +ginsengBeds | `common.place`, `business.product` | shade bed, dig | P0 | not looked up | 3 |
| tobaccoFarm | Tobacco farm | 111910 | smallBusiness | FIN PEOPLE INV +tobaccoCure | `common.place`, `business.product` | barn tier, grade | P1 | not looked up | 3 |
| embryoTransfer | Cattle embryo transfer service | 115210 | smallBusiness | FIN BOOK ASSET +embryoFlushes | `common.asset`, `business.appointment` | flush, recipient | P1 | not looked up | 3 |
| spawnLab | Mushroom spawn lab | 111411 | soleProprietor smallBusiness | FIN INV SHOP +spawnRuns | `business.product`, `business.inventory` | culture, bag | P0 | not looked up | 3 |
| logHomeBuilder | Log home builder | 236115 | smallBusiness | FIN PEOPLE CRM +logHomes | `business.order`, `common.place` | log, course | P1 | not looked up | 3 |
| poleBarnBuilder | Pole barn builder | 236220 | smallBusiness | FIN PEOPLE CRM +poleBarns | `business.order` | post, truss | P1 | not looked up | 3 |
| stairBuilder | Stair and railing builder | 238350 | soleProprietor smallBusiness | FIN CRM +stairJobs | `business.order` | rise, tread | P0 | not looked up | 3 |
| epoxyFloors | Epoxy floor coating contractor | 238330 | soleProprietor smallBusiness | FIN CRM FIELD +floorCoats | `business.work`, `common.place` | coat, moisture | P0 | not looked up | 3 |
| directionalBoring | Directional boring contractor | 237130 | smallBusiness | FIN ASSET PEOPLE +boreJobs | `business.work`, `common.place` | bore, locate | P1 | not looked up | 3 |
| towerCrew | Tower erection crew | 237130 | smallBusiness | FIN PEOPLE ASSET +towerWork | `business.work`, `common.compliance` | climb, antenna | P1 | not looked up | 3 |
| brickPlant | Brick plant | 327121 | smallBusiness | FIN INV PEOPLE +brickFiring | `business.product`, `common.compliance` | kiln car, firing | P1 | not looked up | 3 |
| fishSmokehouse | Fish smokehouse | 311710 | smallBusiness | FIN INV SHOP +smokeRuns | `business.product`, `common.compliance` | rack, temperature | P1 | not looked up | 3 |
| sakeBrewery | Sake brewery | 312120 | smallBusiness | FIN INV SHOP +sakeBatches | `business.product`, `common.compliance` | polish, mash | P1 | not looked up | 3 |
| candyKitchen | Candy kitchen | 311340 | soleProprietor smallBusiness | FIN INV POS +candyBatches | `business.product` | batch, temperature | P0 | not looked up | 3 |
| woodenToyMaker | Wooden toy maker | 339930 | soleProprietor smallBusiness | FIN INV SHOP +toyBench | `business.product`, `business.order` | part, finish | P0 | not looked up | 3 |
| rodBuilder | Fishing rod builder | 339920 | soleProprietor smallBusiness | FIN CRM +rodBuilds | `business.order`, `business.product` | guide spacing | P0 | not looked up | 3 |
| milliner | Milliner | 315990 | soleProprietor smallBusiness | FIN CRM SHOP +hatOrders | `business.order`, `common.party` | fitting, block | P0 | not looked up | 3 |
| bootMaker | Custom boot maker | 316210 | soleProprietor smallBusiness | FIN CRM +bootOrders | `business.order`, `common.party` | last, measure | P0 | not looked up | 3 |
| smallHydro | Small hydro plant | 221111 | smallBusiness | FIN ASSET DOCS +hydroPlant | `common.asset`, `common.compliance` | flow, head | P1 | not looked up | 3 |
| quailFarm | Quail farm | 112390 | soleProprietor smallBusiness | FIN ASSET SHOP +quailFlock | `common.asset`, `business.product` | brooder, hatch | P0 | not looked up | 3 |
| elkRanch | Elk ranch | 112990 | smallBusiness | FIN ASSET +elkHerd | `common.asset`, `common.place` | velvet, pasture | P1 | not looked up | 3 |
| shrimpFarm | Inland shrimp farm | 112512 | smallBusiness | FIN ASSET INV +shrimpTanks | `common.asset`, `business.product` | tank, water | P1 | not looked up | 3 |
| truffleOrchard | Truffle orchard | 111339 | soleProprietor smallBusiness | FIN ASSET +truffleGround | `common.place`, `business.product` | tree, hunt | P0 | not looked up | 3 |
| wildRiceHarvester | Wild rice harvester | 111199 | soleProprietor smallBusiness | FIN INV +wildRice | `common.place`, `business.product` | bed, green rice | P0 | not looked up | 3 |
| sorghumMill | Sorghum syrup mill | 311999 | soleProprietor smallBusiness | FIN INV SHOP +sorghumCooks | `business.product` | pan, brix | P0 | not looked up | 3 |
| canoeBuilder | Wooden canoe builder | 336612 | soleProprietor smallBusiness | FIN CRM +canoeBuilds | `business.order` | station, plank | P0 | not looked up | 3 |
| gunsmith | Gunsmith | 332994 | soleProprietor smallBusiness | FIN CRM DOCS +gunsmithBench | `business.work`, `common.compliance` | job, barrel | P1 | not looked up | 3 |
| mosaicStudio | Mosaic studio | 339999 | soleProprietor smallBusiness | FIN CRM +mosaicWork | `business.order` | cartoon, tessera | P0 | not looked up | 3 |
| letterpressPrinter | Letterpress printer | 323111 | soleProprietor smallBusiness | FIN CRM +pressJobs | `business.order` | form, run | P0 | not looked up | 3 |
| patternShop | Foundry pattern shop | 333511 | smallBusiness | FIN CRM INV +patternWork | `business.order`, `business.product` | pattern, shrink | P1 | not looked up | 3 |
| pcbAssembler | Circuit board assembler | 334418 | smallBusiness | FIN INV PEOPLE +boardBuilds | `business.order`, `business.product` | placement, reflow | P1 | not looked up | 3 |
| saunaBuilder | Barrel sauna maker | 321992 | soleProprietor smallBusiness | FIN CRM SHOP +saunaKits | `business.order`, `business.product` | bench, heater | P0 | not looked up | 3 |
| playgroundInstaller | Playground installer | 238990 | smallBusiness | FIN CRM PEOPLE +playgroundJobs | `business.work`, `common.compliance` | fall zone, audit | P1 | not looked up | 3 |
| seawallContractor | Seawall contractor | 237990 | smallBusiness | FIN PEOPLE ASSET +seawallJobs | `business.work`, `common.place` | section, tide | P1 | not looked up | 3 |
| cleanroomBuilder | Cleanroom builder | 236210 | smallBusiness | FIN PEOPLE DOCS +cleanroomJobs | `business.work`, `common.compliance` | class, particle | P1 | not looked up | 3 |
| sprayFoamInsulator | Spray foam insulator | 238310 | soleProprietor smallBusiness | FIN CRM FIELD +foamJobs | `business.work` | takeoff, thickness | P0 | not looked up | 3 |
| sidingContractor | Siding contractor | 238170 | smallBusiness | FIN CRM PEOPLE +sidingJobs | `business.work`, `business.order` | elevation, square | P1 | not looked up | 3 |
| tannery | Tannery | 316110 | smallBusiness | FIN INV PEOPLE +hideLots | `business.product`, `common.compliance` | hide, drum | P1 | not looked up | 3 |
| bellFoundry | Bell foundry | 331529 | soleProprietor smallBusiness | FIN CRM +bellCasting | `business.order`, `business.product` | profile, partial | P0 | not looked up | 3 |
| cricketFarm | Cricket farm | 112990 | soleProprietor smallBusiness | FIN INV SHOP +cricketBins | `common.asset`, `business.product` | bin, harvest | P0 | not looked up | 3 |
| seaweedFarm | Seaweed farm | 112519 | smallBusiness | FIN ASSET INV +kelpLines | `common.place`, `business.product` | longline, harvest | P1 | not looked up | 3 |
| birchSyrup | Birch syrup maker | 111998 | soleProprietor smallBusiness | FIN INV SHOP +mapleBoils | `common.place`, `business.product` | tap, sap | P0 | not looked up | 3 |
| saffronGrower | Saffron grower | 111998 | soleProprietor smallBusiness | FIN INV SHOP +saffronBeds | `common.place`, `business.product` | bed, pick | P0 | not looked up | 3 |
| mossFarm | Moss and fern farm | 111422 | soleProprietor smallBusiness | FIN INV SHOP +trayRacks | `business.product`, `common.place` | tray, order | P0 | not looked up | 3 |
| snailFarm | Snail farm | 112990 | soleProprietor smallBusiness | FIN INV SHOP +snailPens | `common.asset`, `business.product` | pen, clutch | P0 | not looked up | 3 |
| duckFarm | Duck farm | 112390 | smallBusiness | FIN ASSET SHOP +duckFlocks | `common.asset`, `business.product` | flock, egg | P1 | not looked up | 3 |
| tilapiaFarm | Tilapia farm | 112511 | smallBusiness | FIN ASSET INV +tilapiaTanks | `common.asset`, `business.product` | tank, water | P1 | not looked up | 3 |
| sturgeonCaviar | Sturgeon caviar farm | 112511 | smallBusiness | FIN ASSET INV DOCS +sturgeonStock | `common.asset`, `business.product`, `common.compliance` | fish, tin | P1 | not looked up | 3 |
| quinoaGrower | Quinoa grower | 111199 | smallBusiness | FIN ASSET INV +quinoaFields | `common.place`, `business.product` | field, lot | P1 | not looked up | 3 |
| wasabiGrower | Wasabi grower | 111419 | soleProprietor smallBusiness | FIN INV SHOP +wasabiBeds | `common.place`, `business.product` | bed, rhizome | P0 | not looked up | 3 |
| peatHarvester | Peat harvester | 212390 | smallBusiness | FIN ASSET INV DOCS +peatBog | `common.place`, `common.compliance` | field, stockpile | P1 | not looked up | 3 |
| gravelPit | Gravel pit | 212321 | smallBusiness | FIN ASSET INV DOCS +pitTickets | `common.place`, `business.order` | ticket, pile | P1 | not looked up | 3 |
| terrazzoContractor | Terrazzo contractor | 238340 | smallBusiness | FIN CRM DOCS PEOPLE +terrazzoFloors | `business.project`, `business.order` | pour, mix | P1 | not looked up | 3 |
| plasterer | Plasterer | 238310 | soleProprietor smallBusiness | FIN CRM DOCS +plasterJobs | `business.project`, `business.order` | wall, coat | P0 | not looked up | 3 |
| pondBuilder | Pond and water feature builder | 238990 | smallBusiness | FIN CRM DOCS +pondBuilds | `business.project`, `business.order` | pond, liner | P1 | not looked up | 3 |
| pileDriver | Pile driving contractor | 238910 | smallBusiness | FIN ASSET DOCS PEOPLE +pileLogs | `business.project`, `common.compliance` | pile, blow | P1 | not looked up | 3 |
| broomMaker | Broom maker | 339994 | soleProprietor smallBusiness | FIN INV SHOP +broomShop | `business.product`, `business.inventory` | broomcorn, order | P0 | not looked up | 3 |
| meadery | Meadery | 312130 | soleProprietor smallBusiness | FIN INV SHOP DOCS POS +meadBatches | `business.product`, `common.compliance` | batch, gravity | P1 | not looked up | 3 |
| shingleMill | Cedar shingle mill | 321113 | smallBusiness | FIN ASSET INV +shingleMill | `business.product`, `business.inventory` | block, bundle | P1 | not looked up | 3 |
| pistachioOrchard | Pistachio orchard | 111335 | smallBusiness | FIN ASSET INV PEOPLE +pistachioBlocks | `common.place`, `business.product` | block, huller load | P1 | not looked up | 3 |
| catfishFarm | Catfish farm | 112511 | smallBusiness | FIN ASSET INV PEOPLE +catfishPonds | `common.asset`, `business.product` | pond, oxygen reading | P1 | not looked up | 3 |
| hazelnutOrchard | Hazelnut orchard | 111335 | soleProprietor smallBusiness | FIN ASSET INV +hazelnutRows | `common.place`, `business.product` | row, sweep | P0 | not looked up | 3 |
| chickHatchery | Chick hatchery | 112340 | smallBusiness | FIN INV SHOP LOG +hatchSettings | `business.product`, `business.order` | setting, hatch | P1 | not looked up | 3 |
| sheepShearer | Sheep shearer | 115210 | soleProprietor smallBusiness | FIN CRM BOOK +shearingRuns | `business.customerRelationship`, `business.invoice` | flock visit, clip tally | P0 | not looked up | 3 |
| cattleAiTechnician | Cattle artificial insemination technician | 115210 | soleProprietor smallBusiness | FIN CRM INV +aiBreedings | `business.customerRelationship`, `business.inventory` | breeding, semen straw | P0 | not looked up | 3 |
| mintDistillery | Peppermint and spearmint grower with still | 111998 | smallBusiness | FIN ASSET INV +mintStills | `common.place`, `business.product` | still run, oil drum | P1 | not looked up | 3 |
| dimensionStoneQuarry | Dimension stone quarry | 212311 | smallBusiness | FIN ASSET INV PEOPLE LOG +stoneBlocks | `business.inventory`, `common.place` | block, bench | P1 | not looked up | 3 |
| feeDigMine | Gem fee-dig mine | 212390 | soleProprietor smallBusiness | FIN POS +feeDigs | `industry.retail.pointOfSale`, `business.product` | dig pass, find | P0 | not looked up | 3 |
| biogasDigester | Farm biogas digester | 221117 | smallBusiness | FIN ASSET LOG +digesterFeed | `common.asset`, `science.measurement` | feedstock load, gas reading | P1 | not looked up | 3 |
| lineStriping | Parking lot striping contractor | 238990 | soleProprietor smallBusiness | FIN CRM WORK +stripingJobs | `business.project`, `business.order` | layout, stall | P0 | not looked up | 3 |
| lightningProtection | Lightning protection installer | 238210 | smallBusiness | FIN CRM WORK DOCS +lightningSystems | `business.project`, `common.document` | air terminal, down conductor | P1 | not looked up | 3 |
| shotcreteContractor | Shotcrete and gunite contractor | 238110 | smallBusiness | FIN CRM WORK PEOPLE +shotcreteShoots | `business.project`, `business.order` | shoot, thickness check | P1 | not looked up | 3 |
| tennisCourtBuilder | Tennis and pickleball court builder | 238990 | smallBusiness | FIN CRM WORK +courtBuilds | `business.project`, `business.order` | court, coat | P1 | not looked up | 3 |
| artificialTurf | Artificial turf installer | 238990 | smallBusiness | FIN CRM WORK +turfInstalls | `business.project`, `business.order` | area, install | P1 | not looked up | 3 |
| windowFilm | Window film installer | 238150 | soleProprietor smallBusiness | FIN CRM WORK INV +filmJobs | `business.order`, `business.inventory` | window, film roll | P0 | not looked up | 3 |
| closetInstaller | Closet and garage storage installer | 238350 | smallBusiness | FIN CRM WORK INV +closetDesigns | `business.project`, `business.order` | design, panel | P1 | not looked up | 3 |
| radonMitigation | Radon mitigation contractor | 238990 | soleProprietor smallBusiness | FIN CRM WORK DOCS +radonSystems | `business.project`, `science.measurement` | system, radon test | P0 | not looked up | 3 |
| geothermalDriller | Geothermal loop driller | 237110 | smallBusiness | FIN WORK ASSET PEOPLE +loopFields | `business.project`, `science.earth.borehole` | bore, loop | P1 | not looked up | 3 |
| hydroExcavation | Hydro excavation contractor | 238910 | smallBusiness | FIN WORK ASSET PEOPLE +vacDigs | `business.workEffort`, `common.asset` | dig, locate ticket | P1 | not looked up | 3 |
| perfumer | Independent perfumer | 325620 | soleProprietor smallBusiness | FIN INV SHOP +perfumeFormulas | `business.product`, `business.inventory` | formula, maceration | P0 | not looked up | 3 |
| jamMaker | Jam and preserves maker | 311421 | soleProprietor smallBusiness | FIN INV SHOP DOCS +jamBatches | `business.product`, `common.compliance` | batch, jar lot | P0 | not looked up | 3 |
| vinegarMaker | Craft vinegar maker | 311941 | soleProprietor smallBusiness | FIN INV SHOP +vinegarBarrels | `business.product`, `business.inventory` | barrel, acidity | P0 | not looked up | 3 |
| ropeMaker | Rope and cordage maker | 314994 | smallBusiness | FIN INV BUY CRM +ropeLays | `business.product`, `business.order` | lay, break test | P1 | not looked up | 3 |
| drumMaker | Custom drum maker | 339992 | soleProprietor smallBusiness | FIN INV SHOP CRM +drumBuilds | `business.order`, `business.product` | shell, finish | P0 | not looked up | 3 |
| snowboardMaker | Snowboard and ski maker | 339920 | smallBusiness | FIN INV SHOP +boardPresses | `business.product`, `business.order` | shape, press | P1 | not looked up | 3 |
| cueMaker | Custom pool cue maker | 339920 | soleProprietor smallBusiness | FIN INV SHOP CRM +cueOrders | `business.order`, `business.product` | cue, inlay | P0 | not looked up | 3 |
| flagMaker | Flag and banner maker | 314999 | smallBusiness | FIN INV SHOP CRM +flagProofs | `business.order`, `business.product` | design proof, order | P1 | not looked up | 3 |
| recordPressing | Vinyl record pressing plant | 334614 | smallBusiness | FIN INV BUY CRM PEOPLE +pressRuns | `business.order`, `manufacturing.productionRun` | press run, test pressing | P1 | not looked up | 3 |
| avocadoGrove | Avocado grove | 111339 | smallBusiness | FIN ASSET INV PEOPLE +avocadoPicks | `common.place`, `business.product` | block, bin | P1 | not looked up | 3 |
| emuFarm | Emu farm | 112990 | soleProprietor smallBusiness | FIN INV SHOP +emuPens | `common.asset`, `business.product` | pen, oil batch | P0 | not looked up | 3 |
| clamFarm | Clam farm | 112512 | soleProprietor smallBusiness | FIN ASSET INV LOG +clamBeds | `common.place`, `business.product` | bag, harvest tag | P1 | not looked up | 3 |
| troutFarm | Trout farm | 112511 | smallBusiness | FIN ASSET INV +troutRaceways | `common.asset`, `business.product` | raceway, reading | P1 | not looked up | 3 |
| cherryOrchard | Cherry orchard | 111339 | smallBusiness | FIN ASSET PEOPLE +cherryRows | `common.place`, `business.product` | row, lug | P1 | not looked up | 3 |
| wildMushroomForager | Wild mushroom forager | 113210 | soleProprietor smallBusiness | FIN INV +forageFinds | `common.place`, `business.product` | patch, sale | P0 | not looked up | 3 |
| horseTrainer | Horse trainer | 115210 | soleProprietor smallBusiness | FIN CRM BOOK +horsesInTraining | `common.asset`, `business.invoice` | horse, session | P0 | not looked up | 3 |
| cottonFarm | Cotton farm | 111920 | smallBusiness | FIN ASSET INV PEOPLE +cottonModules | `common.place`, `business.product` | field, module | P1 | not looked up | 3 |
| dateGrove | Date palm grove | 111339 | smallBusiness | FIN ASSET PEOPLE +palmWork | `common.place`, `business.product` | palm, pollination | P1 | not looked up | 3 |
| aquaponicsFarm | Aquaponics farm | 111419 | soleProprietor smallBusiness | FIN INV SHOP +aquaponicLoop | `common.asset`, `science.measurement` | tank, tower | P0 | not looked up | 3 |
| placerMine | Small placer gold mine | 212220 | soleProprietor smallBusiness | FIN ASSET LOG +placerClaims | `common.place`, `common.compliance` | claim, cleanup | P1 | not looked up | 3 |
| districtHeating | District heating utility | 221330 | smallBusiness | FIN ASSET FIELD +heatMeters | `common.asset`, `business.invoice` | meter, plant output | P1 | not looked up | 3 |
| acousticalCeiling | Acoustical ceiling contractor | 238310 | smallBusiness | FIN CRM WORK +ceilingGrids | `business.project`, `business.order` | grid, tile | P1 | not looked up | 3 |
| firestopContractor | Firestop contractor | 238310 | smallBusiness | FIN WORK DOCS +firestopLog | `business.project`, `common.compliance` | penetration, system | P1 | not looked up | 3 |
| bathRefinishing | Bathtub refinisher | 238390 | soleProprietor smallBusiness | FIN CRM WORK +tubJobs | `business.workEffort`, `business.order` | job, cure | P0 | not looked up | 3 |
| stormShelterInstaller | Storm shelter installer | 238990 | smallBusiness | FIN CRM WORK DOCS +shelterInstalls | `business.project`, `common.document` | shelter, registration | P1 | not looked up | 3 |
| evChargerInstaller | EV charger installer | 238210 | smallBusiness | FIN CRM WORK DOCS +chargerInstalls | `business.project`, `industry.publicSector.permit` | site survey, permit | P1 | not looked up | 3 |
| generatorInstaller | Standby generator installer | 238210 | smallBusiness | FIN CRM WORK SUBS +generatorService | `business.project`, `business.subscription` | install, service plan | P1 | not looked up | 3 |
| backflowTester | Backflow tester | 238220 | soleProprietor smallBusiness | FIN CRM FIELD +backflowTests | `common.asset`, `common.compliance` | assembly, test | P0 | not looked up | 3 |
| gutterInstaller | Seamless gutter installer | 238170 | soleProprietor smallBusiness | FIN CRM WORK +gutterInstalls | `business.project`, `business.order` | run, quote | P0 | not looked up | 3 |
| foundationRepair | Foundation repair contractor | 238110 | smallBusiness | FIN CRM WORK DOCS +pierRepairs | `business.project`, `science.measurement` | pier, elevation | P1 | not looked up | 3 |
| hardscapeContractor | Hardscape contractor | 238990 | smallBusiness | FIN CRM WORK +hardscapeJobs | `business.project`, `business.order` | area, takeoff | P1 | not looked up | 3 |
| granolaMaker | Granola maker | 311230 | soleProprietor smallBusiness | FIN INV SHOP DOCS +granolaBatches | `business.product`, `common.compliance` | batch, order | P0 | not looked up | 3 |
| nutButterMaker | Nut butter maker | 311911 | soleProprietor smallBusiness | FIN INV SHOP DOCS +nutBatches | `business.product`, `common.compliance` | batch, allergen check | P0 | not looked up | 3 |
| dumplingMaker | Dumpling maker | 311991 | smallBusiness | FIN INV SHOP +dumplingRuns | `business.product`, `business.order` | production, order | P1 | not looked up | 3 |
| longarmQuilter | Longarm quilting service | 314999 | soleProprietor smallBusiness | FIN CRM SHOP +quiltQueue | `business.order`, `business.workEffort` | quilt, pantograph | P0 | not looked up | 3 |
| cornholeBoardMaker | Cornhole board maker | 339920 | soleProprietor smallBusiness | FIN INV SHOP +boardSets | `business.order`, `business.product` | set, wrap proof | P0 | not looked up | 3 |
| dogTreatBakery | Dog treat bakery | 311111 | soleProprietor smallBusiness | FIN INV SHOP POS +treatBakes | `business.product`, `business.order` | bake, order | P0 | not looked up | 3 |
| medalMaker | Medal and award maker | 339910 | smallBusiness | FIN INV SHOP CRM +medalRuns | `business.order`, `business.product` | design, run | P1 | not looked up | 3 |
| walnutHuller | Walnut huller and dryer | 115114 | smallBusiness | FIN INV +hullerLots | `business.order`, `business.product` | grower lot, dryer bin | P1 | not looked up | 3 |
| bambooGrower | Bamboo grower | 111998 | soleProprietor smallBusiness | FIN INV SHOP +bambooGroves | `common.place`, `business.product` | grove, culm order | P0 | not looked up | 3 |
| camelDairy | Camel dairy | 112990 | soleProprietor smallBusiness | FIN ASSET INV +camelMilkings | `common.asset`, `science.measurement` | camel, milking | P1 | not looked up | 3 |
| ostrichFarm | Ostrich farm | 112390 | soleProprietor smallBusiness | FIN ASSET INV SHOP +ostrichPens | `common.asset`, `business.product` | pen, egg | P0 | not looked up | 3 |
| pearlFarm | Freshwater pearl farm | 112512 | soleProprietor smallBusiness | FIN ASSET INV +pearlLines | `common.place`, `business.product` | line, harvest grade | P1 | not looked up | 3 |
| spongeDiver | Sponge diver | 114112 | soleProprietor smallBusiness | FIN INV +spongeDives | `common.place`, `business.product` | dive, sponge lot | P0 | not looked up | 3 |
| frogFarm | Frog farm | 112519 | soleProprietor smallBusiness | FIN ASSET INV +frogPonds | `common.place`, `common.asset` | pond, sale | P0 | not looked up | 3 |
| gourdFarm | Gourd farm | 111219 | soleProprietor smallBusiness | FIN INV SHOP +gourdFields | `common.place`, `business.product` | field, crafter order | P0 | not looked up | 3 |
| sunflowerFarm | Sunflower farm | 111120 | soleProprietor smallBusiness | FIN POS BOOK +sunflowerVisits | `common.place`, `industry.hospitality.reservation` | field, visit | P0 | not looked up | 3 |
| figOrchard | Fig orchard | 111339 | smallBusiness | FIN ASSET PEOPLE +figPackouts | `common.place`, `business.product` | row, packout | P1 | not looked up | 3 |
| kiwiVineyard | Kiwifruit grower | 111339 | smallBusiness | FIN ASSET INV +kiwiStorage | `common.place`, `business.inventory` | block, storage bin | P1 | not looked up | 3 |
| pawpawGrower | Pawpaw grower | 111339 | soleProprietor smallBusiness | FIN INV SHOP +pawpawRows | `common.place`, `business.product` | row, sale | P0 | not looked up | 3 |
| persimmonFarm | Persimmon farm | 111339 | soleProprietor smallBusiness | FIN INV SHOP +persimmonDrying | `common.place`, `business.product` | row, drying batch | P0 | not looked up | 3 |
| jojobaFarm | Jojoba farm | 111998 | smallBusiness | FIN ASSET INV +jojobaHarvest | `common.place`, `business.product` | field, harvest | P1 | not looked up | 3 |
| guayuleFarm | Guayule farm | 111998 | smallBusiness | FIN ASSET INV +guayuleBatches | `common.place`, `business.product` | field, extraction batch | P1 | not looked up | 3 |
| willowGrower | Basket willow grower | 111998 | soleProprietor smallBusiness | FIN INV SHOP +willowBeds | `common.place`, `business.product` | bed, bundle | P0 | not looked up | 3 |
| pineResin | Pine resin tapper | 113210 | soleProprietor smallBusiness | FIN INV +resinTrees | `common.place`, `business.product` | tree, collection | P0 | not looked up | 3 |
| pineStrawBaler | Pine straw baler | 113210 | soleProprietor smallBusiness | FIN INV +strawTracts | `common.place`, `business.product` | tract, bale count | P0 | not looked up | 3 |
| saltwaterDisposal | Saltwater disposal well | 213112 | smallBusiness | FIN ASSET FIELD DOCS +disposalTickets | `common.asset`, `common.compliance` | truck ticket, tank level | P2 | not looked up | 3 |
| pumiceQuarry | Pumice quarry | 212399 | smallBusiness | FIN INV ASSET +pumiceLoads | `common.place`, `business.order` | face, load | P1 | not looked up | 3 |
| fossilQuarry | Commercial fossil quarry | 212399 | soleProprietor smallBusiness | FIN INV SHOP +fossilFinds | `common.place`, `business.product` | grid square, specimen | P1 | not looked up | 3 |
| solarFarmOperator | Solar farm operator | 221114 | smallBusiness | FIN ASSET FIELD +arrayOutput | `common.asset`, `science.measurement` | row, output | P1 | not looked up | 3 |
| dredgingContractor | Dredging contractor | 237990 | smallBusiness | FIN ASSET WORK DOCS +dredgeJobs | `business.project`, `science.measurement` | sounding, job | P1 | not looked up | 3 |
| stuccoContractor | Stucco contractor | 238140 | smallBusiness | FIN CRM WORK +stuccoJobs | `business.project`, `business.order` | wall, job | P1 | not looked up | 3 |
| concreteCutting | Concrete cutting and coring | 238990 | soleProprietor smallBusiness | FIN CRM WORK +coreTickets | `business.workEffort`, `business.order` | cut, ticket | P0 | not looked up | 3 |
| lowVoltageContractor | Low voltage cabling contractor | 238210 | smallBusiness | FIN CRM WORK +cableRuns | `business.project`, `business.order` | run, job | P1 | not looked up | 3 |
| smartHomeInstaller | Home automation installer | 238210 | soleProprietor smallBusiness | FIN CRM WORK SUBS +homeDevices | `business.project`, `common.asset` | device, job | P1 | not looked up | 3 |
| boilerService | Boiler service contractor | 238220 | smallBusiness | FIN CRM FIELD SUBS +boilerPlans | `common.asset`, `business.subscription` | boiler, service plan | P1 | not looked up | 3 |
| thatcher | Thatcher | 238160 | soleProprietor smallBusiness | FIN CRM WORK +thatchJobs | `business.project`, `business.order` | roof, job | P0 | not looked up | 3 |
| dryStoneWaller | Dry stone waller | 238140 | soleProprietor smallBusiness | FIN CRM WORK +wallRuns | `business.project`, `business.order` | wall run, quote | P0 | not looked up | 3 |
| timberFramer | Timber framer | 238130 | smallBusiness | FIN CRM WORK +frameBents | `business.project`, `business.order` | bent, joint | P1 | not looked up | 3 |
| strawBaleBuilder | Straw bale builder | 236115 | soleProprietor smallBusiness | FIN CRM WORK +baleWalls | `business.project`, `science.measurement` | wall, moisture reading | P1 | not looked up | 3 |
| pretzelBakery | Pretzel bakery | 311812 | soleProprietor smallBusiness | FIN INV SHOP +pretzelBakes | `business.product`, `business.order` | bake, order | P0 | not looked up | 3 |
| tamaleMaker | Tamale maker | 311991 | soleProprietor smallBusiness | FIN INV SHOP +tamaleBatches | `business.product`, `business.order` | batch, order | P0 | not looked up | 3 |
| pierogiMaker | Pierogi maker | 311991 | soleProprietor smallBusiness | FIN INV SHOP POS +pierogiBatches | `business.product`, `business.order` | batch, market sale | P0 | not looked up | 3 |
| salsaMaker | Salsa maker | 311421 | soleProprietor smallBusiness | FIN INV SHOP DOCS +salsaBatches | `business.product`, `common.compliance` | batch, order | P0 | not looked up | 3 |
| babyFoodMaker | Baby food maker | 311422 | smallBusiness | FIN INV SHOP DOCS SUBS +babyFoodBatches | `business.product`, `business.subscription` | batch, subscription | P1 | not looked up | 3 |
| charcoalMaker | Lump charcoal maker | 325194 | soleProprietor smallBusiness | FIN INV SHOP +charcoalBurns | `business.product`, `business.order` | kiln burn, bag | P0 | not looked up | 3 |
| biocharProducer | Biochar producer | 325998 | smallBusiness | FIN INV DOCS +biocharBatches | `business.product`, `science.measurement` | batch, lab result | P1 | not looked up | 3 |
| lapidary | Lapidary and stone cutter | 339910 | soleProprietor smallBusiness | FIN INV SHOP +stoneCuts | `business.product`, `business.order` | stone, cut | P0 | not looked up | 3 |
| globeMaker | Globe maker | 339999 | soleProprietor smallBusiness | FIN INV SHOP +globeOrders | `business.order`, `business.product` | gore, order | P0 | not looked up | 3 |
| paperMarbler | Paper marbler | 322299 | soleProprietor smallBusiness | FIN INV SHOP +marbledSheets | `business.product`, `business.order` | sheet, order | P0 | not looked up | 3 |
| letterCarver | Stone letter carver | 327991 | soleProprietor smallBusiness | FIN CRM SHOP +inscriptions | `business.order`, `business.workEffort` | inscription, proof | P0 | not looked up | 3 |
| gildedSigns | Gilded sign maker | 339950 | soleProprietor smallBusiness | FIN CRM SHOP +giltSigns | `business.order`, `business.workEffort` | sign, job | P0 | not looked up | 3 |
| teddyBearMaker | Teddy bear maker | 339930 | soleProprietor smallBusiness | FIN INV SHOP +bearOrders | `business.order`, `business.product` | bear, pattern | P0 | not looked up | 3 |
| puppetMaker | Puppet maker | 339930 | soleProprietor smallBusiness | FIN CRM SHOP +puppetBuilds | `business.order`, `business.project` | build, commission | P0 | not looked up | 3 |
| maskMaker | Theatrical mask maker | 339999 | soleProprietor smallBusiness | FIN CRM SHOP +maskOrders | `business.order`, `business.product` | mask, mold | P0 | not looked up | 3 |
| kiltMaker | Kilt maker | 315250 | soleProprietor smallBusiness | FIN CRM SHOP +kiltOrders | `business.order`, `business.customerRelationship` | kilt, measurement | P0 | not looked up | 3 |
| clogMaker | Clog maker | 316210 | soleProprietor smallBusiness | FIN CRM SHOP +clogOrders | `business.order`, `business.customerRelationship` | pair, tracing | P0 | not looked up | 3 |
| buttonMaker | Button maker | 339993 | soleProprietor smallBusiness | FIN INV SHOP +buttonRuns | `business.product`, `business.order` | run, order | P0 | not looked up | 3 |
| naturalDyer | Natural dye studio | 313310 | soleProprietor smallBusiness | FIN INV SHOP +dyeLots | `business.product`, `business.order` | dye lot, shade | P0 | not looked up | 3 |
| feltMaker | Felt maker | 313230 | soleProprietor smallBusiness | FIN INV SHOP +feltOrders | `business.order`, `business.inventory` | order, fleece | P0 | not looked up | 3 |
| basketMaker | Basket maker | 321999 | soleProprietor smallBusiness | FIN INV SHOP +basketCommissions | `business.order`, `business.inventory` | commission, material | P0 | not looked up | 3 |
| tipiMaker | Tipi and tent maker | 314910 | soleProprietor smallBusiness | FIN CRM SHOP +tipiCovers | `business.order`, `business.product` | cover, order | P0 | not looked up | 3 |
| boatCoverMaker | Boat cover maker | 314910 | soleProprietor smallBusiness | FIN CRM SHOP +coverJobs | `business.order`, `business.workEffort` | pattern, job | P0 | not looked up | 3 |
| pistachioProcessor | Pistachio huller and processor | 115114 | smallBusiness | FIN INV DOCS +pistachioLots | `business.order`, `business.product` | grower load, lot | P1 | not looked up | 3 |
| oliveMill | Olive mill | 311225 | smallBusiness | FIN INV DOCS +oliveMilling | `business.order`, `business.product` | grower lot, oil tank | P1 | not looked up | 3 |
| cottonseedOil | Cottonseed oil mill | 311224 | smallBusiness | FIN INV DOCS +cottonseedLoads | `business.order`, `business.product` | seed load, meal sale | P1 | not looked up | 3 |
| flaxFarm | Flax farm | 111120 | smallBusiness | FIN ASSET INV +flaxBins | `common.place`, `business.inventory` | field, bin | P1 | not looked up | 3 |
| elderberryFarm | Elderberry farm | 111334 | soleProprietor smallBusiness | FIN INV SHOP +elderberryRows | `common.place`, `business.product` | row, syrup batch | P0 | not looked up | 3 |
| aroniaFarm | Aronia berry farm | 111334 | soleProprietor smallBusiness | FIN INV +aroniaHarvest | `common.place`, `business.product` | row, harvest | P0 | not looked up | 3 |
| lotusFarm | Lotus root farm | 111219 | soleProprietor smallBusiness | FIN INV +lotusPonds | `common.place`, `business.product` | pond, harvest | P0 | not looked up | 3 |
| taroFarm | Taro farm | 111219 | soleProprietor smallBusiness | FIN INV +taroPatches | `common.place`, `business.product` | patch, poi order | P0 | not looked up | 3 |
| vanillaGrower | Vanilla grower | 111998 | soleProprietor smallBusiness | FIN INV SHOP +vanillaVines | `common.place`, `business.product` | vine, curing batch | P1 | not looked up | 3 |
| cacaoFarm | Cacao farm | 111998 | soleProprietor smallBusiness | FIN INV SHOP +cacaoFerments | `common.place`, `business.product` | block, ferment | P1 | not looked up | 3 |
| coffeeFarm | Coffee farm | 111998 | smallBusiness | FIN INV PEOPLE +cherryPicks | `common.place`, `business.product` | block, cherry pick | P1 | not looked up | 3 |
| teaGarden | Tea garden | 111998 | soleProprietor smallBusiness | FIN INV SHOP +teaFlushes | `common.place`, `business.product` | row, processing batch | P1 | not looked up | 3 |
| indigoFarm | Indigo farm | 111998 | soleProprietor smallBusiness | FIN INV SHOP +indigoVats | `common.place`, `business.product` | field, vat | P0 | not looked up | 3 |
| silkwormFarm | Silkworm farm | 112990 | soleProprietor smallBusiness | FIN INV SHOP +silkRearing | `common.asset`, `business.product` | rearing tray, cocoon lot | P0 | not looked up | 3 |
| fiberMill | Fiber mini mill | 313110 | smallBusiness | FIN INV SHOP CRM +fleeceRuns | `business.order`, `business.workEffort` | fleece, run | P1 | not looked up | 3 |
| angoraRabbitry | Angora rabbitry | 112930 | soleProprietor smallBusiness | FIN ASSET SHOP +angoraHutches | `common.asset`, `business.product` | rabbit, harvest | P0 | not looked up | 3 |
| reindeerFarm | Reindeer farm | 112990 | soleProprietor smallBusiness | FIN ASSET BOOK +reindeerVisits | `common.asset`, `industry.hospitality.reservation` | animal, appearance | P0 | not looked up | 3 |
| pigeonLoft | Racing pigeon loft | 112390 | soleProprietor smallBusiness | FIN ASSET +loftRaces | `common.asset`, `science.measurement` | bird, race | P0 | not looked up | 3 |
| leechFarm | Medicinal leech farm | 112519 | soleProprietor smallBusiness | FIN INV DOCS +leechShipments | `business.product`, `common.compliance` | tank, shipment | P1 | not looked up | 3 |
| blackSoldierFly | Black soldier fly farm | 112990 | smallBusiness | FIN INV +larvaeBins | `business.product`, `science.measurement` | bin, harvest | P1 | not looked up | 3 |
| abaloneFarm | Abalone farm | 112512 | smallBusiness | FIN ASSET INV +abaloneTanks | `common.asset`, `science.measurement` | tank, reading | P1 | not looked up | 3 |
| seaUrchinDiver | Sea urchin diver | 114112 | soleProprietor smallBusiness | FIN INV DOCS +urchinLandings | `business.product`, `common.compliance` | dive, landing | P1 | not looked up | 3 |
| geoduckDiver | Geoduck farm | 112512 | smallBusiness | FIN ASSET INV +geoduckRows | `common.place`, `business.product` | tube row, harvest | P1 | not looked up | 3 |
| burlCutter | Burl and figured wood dealer | 113310 | soleProprietor smallBusiness | FIN INV SHOP +burlSlabs | `common.place`, `business.product` | tree, slab | P0 | not looked up | 3 |
| cedarShakes | Cedar shake mill | 321113 | smallBusiness | FIN INV +shakeBundles | `business.product`, `business.order` | bolt, bundle | P1 | not looked up | 3 |
| horseLogging | Horse logging | 113310 | soleProprietor smallBusiness | FIN ASSET +horseLogLoads | `common.place`, `common.asset` | stand, load | P0 | not looked up | 3 |
| wreathMaker | Holiday wreath maker | 339999 | smallBusiness | FIN INV SHOP +wreathOrders | `business.order`, `business.product` | order, tip bundle | P0 | not looked up | 3 |
| sphagnumHarvester | Sphagnum moss harvester | 113210 | soleProprietor smallBusiness | FIN INV DOCS +mossBogs | `common.place`, `common.compliance` | bog, bale | P1 | not looked up | 3 |
| turquoiseMine | Turquoise mine | 212399 | soleProprietor smallBusiness | FIN INV SHOP +turquoiseLots | `common.place`, `business.product` | vein, rough lot | P1 | not looked up | 3 |
| microgridOperator | Microgrid operator | 221118 | smallBusiness | FIN ASSET +microgridLoad | `common.asset`, `science.measurement` | asset, load | P1 | not looked up | 3 |
| landfillGas | Landfill gas plant | 221117 | smallBusiness | FIN ASSET FIELD DOCS +gasWells | `common.asset`, `science.measurement` | well, reading | P2 | not looked up | 3 |
| cisternBuilder | Rainwater cistern installer | 238220 | soleProprietor smallBusiness | FIN CRM WORK +cisternSystems | `business.project`, `business.order` | system, zone | P0 | not looked up | 3 |
| houseLifting | House lifting contractor | 238910 | smallBusiness | FIN CRM WORK DOCS +houseLifts | `business.project`, `science.measurement` | beam, lift | P2 | not looked up | 3 |
| houseMover | Structural mover | 238910 | smallBusiness | FIN CRM WORK DOCS +structureMoves | `business.project`, `industry.publicSector.permit` | move, route permit | P2 | not looked up | 3 |
| waterTowerPainter | Water tower painter | 238320 | smallBusiness | FIN CRM WORK DOCS +towerCoatings | `business.project`, `common.compliance` | tank, inspection | P1 | not looked up | 3 |
| steeplejack | Steeplejack | 238990 | soleProprietor smallBusiness | FIN CRM WORK +steepleJobs | `business.project`, `common.place` | scaffold, job | P1 | not looked up | 3 |
| chairmaker | Windsor chairmaker | 337122 | soleProprietor smallBusiness | FIN CRM SHOP +chairCommissions | `business.order`, `business.product` | chair, class | P0 | not looked up | 3 |
| decoyCarver | Decoy carver | 339999 | soleProprietor smallBusiness | FIN INV SHOP +decoyCommissions | `business.order`, `business.product` | decoy, show | P0 | not looked up | 3 |
| kimchiMaker | Kimchi maker | 311421 | soleProprietor smallBusiness | FIN INV SHOP DOCS +kimchiBatches | `business.product`, `common.compliance` | batch, order | P0 | not looked up | 3 |
| misoMaker | Miso maker | 311941 | soleProprietor smallBusiness | FIN INV SHOP DOCS +misoVats | `business.product`, `common.compliance` | vat, order | P0 | not looked up | 3 |
| tempehMaker | Tempeh maker | 311991 | soleProprietor smallBusiness | FIN INV SHOP DOCS +tempehBatches | `business.product`, `common.compliance` | batch, order | P0 | not looked up | 3 |
| toffeeMaker | Toffee maker | 311340 | soleProprietor smallBusiness | FIN INV SHOP +toffeeBatches | `business.product`, `business.order` | batch, order | P0 | not looked up | 3 |
| baklavaBakery | Baklava bakery | 311812 | soleProprietor smallBusiness | FIN INV SHOP POS +baklavaTrays | `business.product`, `business.order` | tray, order | P0 | not looked up | 3 |
| mochiMaker | Mochi maker | 311991 | soleProprietor smallBusiness | FIN INV SHOP +mochiBatches | `business.product`, `business.order` | batch, order | P0 | not looked up | 3 |
| paletaMaker | Paleta maker | 311520 | soleProprietor smallBusiness | FIN INV SHOP POS +paletaRuns | `business.product`, `business.order` | run, cart route | P0 | not looked up | 3 |
| lingonberryFarm | Lingonberry farm | 111334 | soleProprietor smallBusiness | FIN INV +lingonberryRows | `common.place`, `business.product` | row, harvest | P0 | not looked up | 3 |
| seaBuckthornFarm | Sea buckthorn farm | 111334 | soleProprietor smallBusiness | FIN INV SHOP +buckthornRows | `common.place`, `business.product` | row, juice batch | P0 | not looked up | 3 |
| haskapFarm | Haskap berry farm | 111334 | soleProprietor smallBusiness | FIN INV +haskapRows | `common.place`, `business.product` | row, pick | P0 | not looked up | 3 |
| breadfruitGrove | Breadfruit grove | 111339 | soleProprietor smallBusiness | FIN INV SHOP +breadfruitRows | `common.place`, `business.product` | tree row, flour batch | P0 | not looked up | 3 |
| waterChestnutFarm | Water chestnut farm | 111219 | soleProprietor smallBusiness | FIN INV +chestnutPaddies | `common.place`, `business.product` | paddy, harvest | P0 | not looked up | 3 |
| madderGrower | Dye plant grower | 111998 | soleProprietor smallBusiness | FIN INV SHOP +dyeBeds | `common.place`, `business.product` | bed, root lot | P0 | not looked up | 3 |
| teaselGrower | Fuller's teasel grower | 111998 | soleProprietor smallBusiness | FIN INV +teaselOrders | `common.place`, `business.order` | field, mill order | P0 | not looked up | 3 |
| loofahFarm | Loofah farm | 111998 | soleProprietor smallBusiness | FIN INV SHOP +loofahBeds | `common.place`, `business.product` | trellis bed, cure lot | P0 | not looked up | 3 |
| guineaFowlFarm | Guinea fowl farm | 112390 | soleProprietor smallBusiness | FIN ASSET SHOP +guineaPens | `common.asset`, `business.product` | pen, keet order | P0 | not looked up | 3 |
| peafowlBreeder | Peafowl breeder | 112390 | soleProprietor smallBusiness | FIN ASSET SHOP +peafowlPens | `common.asset`, `business.order` | pen, sale | P0 | not looked up | 3 |
| donkeyDairy | Donkey dairy | 112990 | soleProprietor smallBusiness | FIN ASSET SHOP +jennyMilkings | `common.asset`, `business.product` | jenny, milking | P0 | not looked up | 3 |
| alligatorFarm | Alligator farm | 112990 | smallBusiness | FIN ASSET DOCS +gatorPens | `common.asset`, `common.compliance` | pen, tag | P1 | not looked up | 3 |
| smeltFisher | Smelt and baitfish fisher | 114111 | soleProprietor smallBusiness | FIN INV DOCS +smeltHauls | `business.product`, `common.compliance` | haul, sale | P1 | not looked up | 3 |
| garnetMine | Garnet mine | 212399 | soleProprietor smallBusiness | FIN INV +garnetLots | `common.place`, `business.product` | pit, abrasive lot | P1 | not looked up | 3 |
| opalMine | Fee-dig opal mine | 212399 | soleProprietor smallBusiness | FIN POS BOOK +opalDigs | `common.place`, `industry.retail.pointOfSale` | dig day, find | P0 | not looked up | 3 |
| lithiumBrine | Lithium brine operation | 212390 | smallBusiness | FIN ASSET DOCS +brineWells | `common.asset`, `science.measurement` | well, pond reading | P2 | not looked up | 3 |
| pelletMill | Wood pellet mill | 321999 | smallBusiness | FIN INV DOCS +pelletLoads | `business.product`, `business.order` | load in, bag lot | P1 | not looked up | 3 |
| smokestackRepair | Smokestack and chimney contractor | 238990 | smallBusiness | FIN CRM WORK DOCS +stackJobs | `business.project`, `common.compliance` | stack, inspection | P1 | not looked up | 3 |
| rammedEarth | Rammed earth builder | 236115 | smallBusiness | FIN CRM WORK DOCS +earthWalls | `business.project`, `science.measurement` | wall, test | P1 | not looked up | 3 |
| hummusMaker | Hummus and dips maker | 311991 | soleProprietor smallBusiness | FIN INV SHOP DOCS +hummusBatches | `business.product`, `common.compliance` | batch, order | P0 | not looked up | 3 |
| mustardMaker | Mustard maker | 311941 | soleProprietor smallBusiness | FIN INV SHOP DOCS +mustardBatches | `business.product`, `common.compliance` | batch, order | P0 | not looked up | 3 |
| sauerkrautMaker | Sauerkraut maker | 311421 | soleProprietor smallBusiness | FIN INV SHOP DOCS +krautCrocks | `business.product`, `common.compliance` | crock, order | P0 | not looked up | 3 |
| noodleMaker | Fresh noodle maker | 311824 | soleProprietor smallBusiness | FIN INV SHOP DOCS +noodleBatches | `business.product`, `business.order` | batch, route | P0 | not looked up | 3 |
| flourMill | Stone flour mill | 311211 | smallBusiness | FIN INV DOCS +flourLots | `business.product`, `common.compliance` | grain load, flour lot | P1 | not looked up | 3 |
| buckwheatMill | Buckwheat and specialty grain mill | 311211 | soleProprietor smallBusiness | FIN INV SHOP +buckwheatOrders | `business.product`, `business.order` | grain load, order | P0 | not looked up | 3 |
| maltHouse | Craft malt house | 311213 | smallBusiness | FIN INV DOCS +maltBatches | `business.product`, `business.order` | bin, batch | P1 | not looked up | 3 |
| churroCart | Churro cart | 722330 | soleProprietor smallBusiness | FIN POS +churroStops | `industry.retail.pointOfSale`, `common.place` | stop, sale | P0 | not looked up | 3 |
| gelatinMaker | Bone broth and gelatin maker | 311999 | smallBusiness | FIN INV DOCS +brothLots | `business.product`, `common.compliance` | kettle batch, lot | P1 | not looked up | 3 |
| glueMaker | Hide glue maker | 325520 | soleProprietor smallBusiness | FIN INV SHOP +hideGlueBatches | `business.product`, `business.order` | batch, order | P0 | not looked up | 3 |
| featherProcessor | Feather and down processor | 313210 | smallBusiness | FIN INV DOCS +downLots | `business.product`, `common.compliance` | bale, wash lot | P1 | not looked up | 3 |
| fellmonger | Sheepskin tannery | 316110 | smallBusiness | FIN INV +skinLots | `business.product`, `business.order` | skin lot, order | P1 | not looked up | 3 |
| incenseMaker | Incense maker | 325998 | soleProprietor smallBusiness | FIN INV SHOP +incenseBatches | `business.product`, `common.compliance` | batch, order | P0 | not looked up | 3 |
| essentialOilDistiller | Essential oil distiller | 325199 | soleProprietor smallBusiness | FIN INV SHOP DOCS +stillRuns | `business.product`, `science.measurement` | still run, lot | P1 | not looked up | 3 |
| tinctureMaker | Herbal tincture maker | 325411 | soleProprietor smallBusiness | FIN INV SHOP DOCS +tinctureBatches | `business.product`, `common.compliance` | batch, order | P1 | not looked up | 3 |
| dollhouseMaker | Dollhouse and miniatures maker | 339930 | soleProprietor smallBusiness | FIN CRM SHOP +dollhouseOrders | `business.order`, `business.product` | commission, kit | P0 | not looked up | 3 |
| boneArticulator | Skeleton articulator | 339999 | soleProprietor smallBusiness | FIN CRM DOCS +specimenOrders | `business.order`, `common.compliance` | specimen, permit | P1 | not looked up | 3 |
| riggingShop | Sailboat rigging shop | 336612 | soleProprietor smallBusiness | FIN CRM WORK INV +rigJobs | `business.workEffort`, `business.order` | boat, rig job | P0 | not looked up | 3 |
| propellerShop | Propeller repair shop | 336611 | soleProprietor smallBusiness | FIN CRM WORK +propJobs | `business.workEffort`, `business.order` | prop, job | P0 | not looked up | 3 |
| cylinderTesting | Gas cylinder testing facility | 811310 | smallBusiness | FIN DOCS +cylinderTests | `common.asset`, `common.compliance` | cylinder, test | P2 | not looked up | 3 |
| solarRecycler | Solar panel recycler | 562920 | smallBusiness | FIN DOCS +panelLoads | `business.order`, `common.compliance` | load in, material lot | P1 | not looked up | 3 |
| textileRecycler | Textile recycler | 562920 | smallBusiness | FIN INV +textileBales | `business.order`, `business.product` | bale in, grade | P0 | not looked up | 3 |
| carpetRecycler | Carpet recycler | 562920 | smallBusiness | FIN INV +carpetLoads | `business.order`, `business.product` | load in, fiber lot | P0 | not looked up | 3 |
| honeyPacker | Honey packer | 311999 | smallBusiness | FIN INV DOCS +honeyDrums | `business.product`, `common.compliance` | drum, lot | P1 | not looked up | 3 |
| pomegranateFarm | Pomegranate farm | 111339 | soleProprietor smallBusiness | FIN INV +pomegranateRows | `common.place`, `business.product` | row, pick | P0 | not looked up | 3 |
| jujubeFarm | Jujube orchard | 111339 | soleProprietor smallBusiness | FIN INV SHOP +jujubeRows | `common.place`, `business.product` | row, sale | P0 | not looked up | 3 |
| gojiFarm | Goji berry farm | 111334 | soleProprietor smallBusiness | FIN INV SHOP +gojiRows | `common.place`, `business.product` | row, dry lot | P0 | not looked up | 3 |
| currantFarm | Currant and gooseberry farm | 111334 | soleProprietor smallBusiness | FIN INV +currantRows | `common.place`, `business.product` | row, pick | P0 | not looked up | 3 |
| mulberryFarm | Mulberry farm | 111339 | soleProprietor smallBusiness | FIN INV SHOP +mulberryRows | `common.place`, `business.product` | row, order | P0 | not looked up | 3 |
| pineNutHarvester | Pine nut harvester | 113210 | soleProprietor smallBusiness | FIN INV DOCS +pineNutSacks | `common.place`, `common.compliance` | permit area, sack | P1 | not looked up | 3 |
| horseradishFarm | Horseradish farm | 111219 | soleProprietor smallBusiness | FIN INV +horseradishFields | `common.place`, `business.order` | field, root sale | P0 | not looked up | 3 |
| gingerFarm | Ginger and turmeric farm | 111419 | soleProprietor smallBusiness | FIN INV SHOP +gingerBeds | `common.place`, `business.product` | bed, harvest | P0 | not looked up | 3 |
| chileFarm | Chile farm and roaster | 111219 | soleProprietor smallBusiness | FIN INV POS +chileRoasts | `common.place`, `industry.retail.pointOfSale` | field, roast order | P0 | not looked up | 3 |
| sweetPotatoFarm | Sweet potato farm | 111211 | smallBusiness | FIN INV +sweetPotatoRooms | `common.place`, `business.product` | field, storage room | P1 | not looked up | 3 |
| artichokeFarm | Artichoke farm | 111219 | smallBusiness | FIN INV +artichokeBlocks | `common.place`, `business.product` | block, pack | P0 | not looked up | 3 |
| asparagusFarm | Asparagus farm | 111219 | soleProprietor smallBusiness | FIN INV PEOPLE +asparagusCuts | `common.place`, `business.product` | bed, cutting | P0 | not looked up | 3 |
| watercressFarm | Watercress farm | 111219 | soleProprietor smallBusiness | FIN INV DOCS +cressBeds | `common.place`, `science.measurement` | bed, water test | P1 | not looked up | 3 |
| sproutGrower | Sprout and microgreen grower | 111419 | soleProprietor smallBusiness | FIN INV DOCS +sproutLots | `business.product`, `common.compliance` | tray lot, order | P1 | not looked up | 3 |
| edibleFlowerFarm | Edible flower farm | 111419 | soleProprietor smallBusiness | FIN INV SHOP +edibleFlowerBays | `common.place`, `business.order` | bay, chef order | P0 | not looked up | 3 |
| peonyFarm | Peony farm | 111422 | soleProprietor smallBusiness | FIN INV SHOP +peonyFields | `common.place`, `business.order` | field, stem order | P0 | not looked up | 3 |
| tulipBulbFarm | Tulip and bulb farm | 111422 | smallBusiness | FIN INV SHOP BOOK +bulbOrders | `common.place`, `business.order` | field, bulb order | P0 | not looked up | 3 |
| orchidGrower | Orchid grower | 111422 | smallBusiness | FIN INV +orchidBays | `common.place`, `business.product` | bay, lot | P0 | not looked up | 3 |
| cactusNursery | Cactus and succulent nursery | 111421 | soleProprietor smallBusiness | FIN INV SHOP +succulentBays | `common.place`, `business.product` | bay, order | P0 | not looked up | 3 |
| aquaticPlantNursery | Aquatic plant nursery | 111421 | soleProprietor smallBusiness | FIN INV SHOP +pondPlants | `common.place`, `business.product` | pond, order | P0 | not looked up | 3 |
| squabFarm | Squab farm | 112390 | soleProprietor smallBusiness | FIN ASSET SHOP +squabPens | `common.asset`, `business.product` | pair, sale | P0 | not looked up | 3 |
| tropicalFishFarm | Tropical fish farm | 112511 | smallBusiness | FIN INV +fishPonds | `business.product`, `science.measurement` | pond, shipment | P1 | not looked up | 3 |
| nightcrawlerPicker | Nightcrawler and bait worm dealer | 112990 | soleProprietor smallBusiness | FIN INV +crawlerFlats | `business.product`, `business.order` | flat, route | P0 | not looked up | 3 |
| scallopDiver | Scallop diver | 114112 | soleProprietor smallBusiness | FIN INV DOCS +scallopLandings | `business.product`, `common.compliance` | dive, landing | P1 | not looked up | 3 |
| sapphireMine | Sapphire mine | 212399 | soleProprietor smallBusiness | FIN INV POS +sapphireStones | `common.place`, `business.product` | gravel bucket, stone | P0 | not looked up | 3 |
| corsetMaker | Corset maker | 315250 | soleProprietor smallBusiness | FIN CRM SHOP +corsetFittings | `business.order`, `business.product` | commission, fitting | P0 | not looked up | 3 |
| hosieryMill | Sock and hosiery mill | 315120 | smallBusiness | FIN INV +knitRuns | `business.product`, `business.order` | knit run, order | P1 | not looked up | 3 |
| badgeMaker | Pin and badge maker | 339910 | smallBusiness | FIN CRM +pinOrders | `business.order`, `business.project` | order, proof | P0 | not looked up | 3 |
| stampMaker | Rubber stamp and seal maker | 339940 | soleProprietor smallBusiness | FIN CRM +stampOrders | `business.order`, `business.project` | order, proof | P0 | not looked up | 3 |
| casketMaker | Casket maker | 339995 | smallBusiness | FIN INV CRM +casketOrders | `business.order`, `business.product` | casket, funeral home order | P0 | not looked up | 3 |
| enamelist | Enamel artist | 339910 | soleProprietor smallBusiness | FIN SHOP +enamelFirings | `business.product`, `business.order` | piece, firing | P0 | not looked up | 3 |
| harpMaker | Harp maker | 339992 | soleProprietor smallBusiness | FIN CRM SHOP +harpOrders | `business.order`, `business.product` | harp, rental | P0 | not looked up | 3 |
| bagpipeMaker | Bagpipe maker | 339992 | soleProprietor smallBusiness | FIN CRM SHOP +pipeOrders | `business.order`, `business.product` | set, order | P0 | not looked up | 3 |
| fluteMaker | Flute maker | 339992 | soleProprietor smallBusiness | FIN CRM SHOP +fluteOrders | `business.order`, `business.product` | flute, order | P0 | not looked up | 3 |
| loomMaker | Loom and spinning wheel maker | 333249 | soleProprietor smallBusiness | FIN CRM SHOP +loomOrders | `business.order`, `business.product` | loom, order | P0 | not looked up | 3 |
| spurMaker | Bit and spur maker | 339999 | soleProprietor smallBusiness | FIN CRM SHOP +spurOrders | `business.order`, `business.product` | set, order | P0 | not looked up | 3 |
| cupolaMaker | Cupola and weather vane maker | 332323 | soleProprietor smallBusiness | FIN CRM SHOP +cupolaOrders | `business.order`, `business.product` | order, install | P0 | not looked up | 3 |
| mulchYard | Mulch and landscape supply yard | 444220 | smallBusiness | FIN INV POS +mulchLoads | `industry.retail.pointOfSale`, `business.order` | load, delivery | P0 | not looked up | 3 |
| concretePolishing | Polished concrete contractor | 238990 | smallBusiness | FIN CRM WORK +polishJobs | `business.project` | floor, job | P0 | not looked up | 3 |
| boatLiftInstaller | Boat lift installer | 238990 | soleProprietor smallBusiness | FIN CRM WORK +liftInstalls | `business.project`, `common.asset` | lift, service call | P0 | not looked up | 3 |
| erosionControl | Erosion control contractor | 238990 | smallBusiness | FIN CRM WORK DOCS +erosionSites | `business.project`, `common.compliance` | site, inspection | P1 | not looked up | 3 |
| hydroseeding | Hydroseeding contractor | 238990 | soleProprietor smallBusiness | FIN CRM WORK +hydroseedJobs | `business.project` | job, tank load | P0 | not looked up | 3 |
| pipeBursting | Trenchless sewer contractor | 237110 | smallBusiness | FIN CRM WORK DOCS +sewerLines | `business.project`, `common.document` | line, camera inspection | P1 | not looked up | 3 |
| flagpoleInstaller | Flagpole installer | 238990 | soleProprietor smallBusiness | FIN CRM WORK +flagpoleJobs | `business.project`, `business.workEffort` | pole, service call | P0 | not looked up | 3 |
| quinceOrchard | Quince orchard | 111339 | soleProprietor smallBusiness | FIN INV SHOP +quinceRows | `common.place`, `business.product` | row, sale | P0 | not looked up | 3 |
| macadamiaFarm | Macadamia nut farm | 111335 | soleProprietor smallBusiness | FIN INV +macadamiaBlocks | `common.place`, `business.product` | block, harvest | P0 | not looked up | 3 |
| lycheeFarm | Lychee and longan farm | 111339 | soleProprietor smallBusiness | FIN INV SHOP +lycheeRows | `common.place`, `business.product` | row, pack | P0 | not looked up | 3 |
| dragonFruitFarm | Dragon fruit farm | 111339 | soleProprietor smallBusiness | FIN INV SHOP +pitayaRows | `common.place`, `business.product` | trellis row, harvest | P0 | not looked up | 3 |
| passionFruitFarm | Passion fruit farm | 111339 | soleProprietor smallBusiness | FIN INV SHOP +passionFruitRows | `common.place`, `business.product` | trellis row, order | P0 | not looked up | 3 |
| broomcornFarm | Broomcorn farm | 111998 | soleProprietor smallBusiness | FIN INV +broomcornLots | `common.place`, `business.product` | field, brush lot | P0 | not looked up | 3 |
| starfruitFarm | Carambola grove | 111339 | soleProprietor smallBusiness | FIN INV +carambolaBlocks | `common.place`, `business.product` | block, pack | P0 | not looked up | 3 |
| mangoGrove | Mango grove | 111339 | soleProprietor smallBusiness | FIN INV SHOP +mangoBlocks | `common.place`, `business.product` | block, sale | P0 | not looked up | 3 |
| papayaFarm | Papaya farm | 111339 | soleProprietor smallBusiness | FIN INV +papayaBlocks | `common.place`, `business.product` | block, harvest | P0 | not looked up | 3 |
| bananaFarm | Banana farm | 111339 | soleProprietor smallBusiness | FIN INV SHOP +bananaBunches | `common.place`, `business.product` | mat, bunch | P0 | not looked up | 3 |
| kumquatGrove | Kumquat grove | 111320 | soleProprietor smallBusiness | FIN INV SHOP +kumquatRows | `common.place`, `business.product` | row, order | P0 | not looked up | 3 |
| guavaFarm | Guava farm | 111339 | soleProprietor smallBusiness | FIN INV SHOP +guavaSales | `common.place`, `business.product` | block, sale | P0 | not looked up | 3 |
| yuzuGrove | Yuzu grove | 111320 | soleProprietor smallBusiness | FIN INV SHOP +yuzuRows | `common.place`, `business.product` | row, order | P0 | not looked up | 3 |
| sugarcaneFarm | Sugarcane farm | 111930 | soleProprietor smallBusiness | FIN INV +caneLoads | `common.place`, `business.product` | field, mill load | P1 | not looked up | 3 |
| lentilFarm | Lentil and pulse farm | 111130 | soleProprietor smallBusiness | FIN INV +pulseFields | `common.place`, `business.product` | field, settlement | P1 | not looked up | 3 |
| steviaFarm | Stevia farm | 111998 | soleProprietor smallBusiness | FIN INV +steviaLots | `common.place`, `business.product` | field, dry lot | P0 | not looked up | 3 |
| waterBuffaloDairy | Water buffalo dairy | 112120 | smallBusiness | FIN INV +buffaloHerd | `common.asset`, `business.product` | cow, milking | P1 | not looked up | 3 |
| sheepDairy | Sheep dairy | 112410 | soleProprietor smallBusiness | FIN INV +ewesInMilk | `common.asset`, `business.product` | ewe, milking | P1 | not looked up | 3 |
| muleBreeder | Mule breeder | 112920 | soleProprietor smallBusiness | FIN ASSET DOCS +muleFoals | `common.asset`, `business.order` | foal, sale | P0 | not looked up | 3 |
| gooseFarm | Goose farm | 112390 | soleProprietor smallBusiness | FIN INV SHOP +gooseOrders | `common.asset`, `business.order` | flock, order | P0 | not looked up | 3 |
| yakRanch | Yak ranch | 112990 | soleProprietor smallBusiness | FIN ASSET SHOP +yakOrders | `common.asset`, `business.order` | animal, meat order | P0 | not looked up | 3 |
| turtleFarm | Turtle farm | 112519 | soleProprietor smallBusiness | FIN INV DOCS +turtleShipments | `common.asset`, `common.compliance` | pond, shipment | P1 | not looked up | 3 |
| queenBreeder | Queen bee breeder | 112910 | soleProprietor smallBusiness | FIN INV SHOP +queenOrders | `common.asset`, `business.order` | mating nuc, order | P0 | not looked up | 3 |
| sundialMaker | Sundial maker | 339999 | soleProprietor smallBusiness | FIN CRM SHOP +sundialOrders | `business.order`, `business.product` | dial, order | P0 | not looked up | 3 |
| musicBoxMaker | Music box maker | 339992 | soleProprietor smallBusiness | FIN CRM SHOP +musicBoxOrders | `business.order`, `business.product` | movement, order | P0 | not looked up | 3 |
| carouselCarver | Carousel figure carver | 339999 | soleProprietor smallBusiness | FIN CRM +carouselFigures | `business.project`, `business.order` | figure, restoration | P0 | not looked up | 3 |
| pewterer | Pewter caster | 339910 | soleProprietor smallBusiness | FIN INV SHOP +pewterCastings | `business.product`, `business.order` | casting, order | P0 | not looked up | 3 |
| tinsmith | Tinsmith | 332322 | soleProprietor smallBusiness | FIN CRM +tinsmithOrders | `business.order`, `business.project` | piece, pattern | P0 | not looked up | 3 |
| wheelwright | Wheelwright | 336999 | soleProprietor smallBusiness | FIN CRM +wheelOrders | `business.order`, `business.project` | wheel, order | P0 | not looked up | 3 |
| coppersmith | Coppersmith | 332322 | soleProprietor smallBusiness | FIN CRM SHOP +copperOrders | `business.order`, `business.project` | piece, pattern | P0 | not looked up | 3 |
| inkMaker | Ink maker | 325910 | soleProprietor smallBusiness | FIN INV SHOP +inkBatches | `business.product`, `common.compliance` | batch, order | P1 | not looked up | 3 |
| lampworkBeads | Lampwork bead maker | 339910 | soleProprietor smallBusiness | FIN INV SHOP +beadSets | `business.product`, `business.order` | bead set, order | P0 | not looked up | 3 |
| signPainter | Hand sign painter | 339950 | soleProprietor smallBusiness | FIN CRM +paintedSigns | `business.order`, `business.project` | sign, permit | P0 | not looked up | 3 |
| jigsawMaker | Wooden jigsaw puzzle maker | 339930 | soleProprietor smallBusiness | FIN INV SHOP +puzzleOrders | `business.product`, `business.order` | design, order | P0 | not looked up | 3 |
| cakeDecorator | Custom cake studio | 311811 | soleProprietor smallBusiness | FIN CRM SHOP +cakeOrders | `business.order` | cake, tasting | P0 | not looked up | 3 |
| hammockMaker | Hammock maker | 314999 | soleProprietor smallBusiness | FIN INV SHOP +hammockOrders | `business.product`, `business.order` | hammock, order | P0 | not looked up | 3 |
| windChimeMaker | Wind chime maker | 339999 | soleProprietor smallBusiness | FIN INV SHOP +chimeOrders | `business.product`, `business.order` | chime, order | P0 | not looked up | 3 |
| birdhouseMaker | Birdhouse and feeder maker | 321999 | soleProprietor smallBusiness | FIN INV SHOP +birdhouseCuts | `business.product`, `business.order` | design, order | P0 | not looked up | 3 |
| manureHauler | Manure application contractor | 115112 | smallBusiness | FIN CRM WORK +manureLoads | `business.workEffort`, `common.place` | field, load | P1 | not looked up | 3 |
| prescribedBurn | Prescribed burn contractor | 115310 | smallBusiness | FIN CRM DOCS +burnUnits | `business.project`, `common.compliance` | burn unit, burn | P1 | not looked up | 3 |
| terraceBuilder | Farm terrace and waterway builder | 238910 | smallBusiness | FIN CRM WORK +terraceJobs | `business.project`, `common.place` | farm, job | P0 | not looked up | 3 |
| jointSealant | Joint sealant contractor | 238390 | smallBusiness | FIN CRM WORK +sealantJobs | `business.project` | job, takeoff | P0 | not looked up | 3 |
| dockLeveler | Loading dock equipment service | 238290 | smallBusiness | FIN CRM WORK +dockService | `common.asset`, `business.workEffort` | dock, service | P0 | not looked up | 3 |
| overheadCrane | Overhead crane installer | 238290 | smallBusiness | FIN CRM WORK DOCS +overheadCranes | `common.asset`, `business.workEffort` | crane, service | P1 | not looked up | 3 |
| millwright | Industrial millwright | 238290 | smallBusiness | FIN CRM WORK +millwrightMoves | `business.project` | move, pick | P1 | not looked up | 3 |
| postTensioning | Post-tensioning contractor | 238110 | smallBusiness | FIN CRM WORK DOCS +stressingRecords | `business.project`, `common.document` | pour, stressing | P1 | not looked up | 3 |
| greenRoof | Green roof installer | 238160 | smallBusiness | FIN CRM WORK +greenRoofs | `business.project` | roof, visit | P0 | not looked up | 3 |
| fireproofing | Spray fireproofing contractor | 238310 | smallBusiness | FIN CRM WORK DOCS +fireproofingJobs | `business.project`, `common.compliance` | floor, inspection | P1 | not looked up | 3 |
| sportFloor | Gym floor contractor | 238330 | smallBusiness | FIN CRM WORK +gymFloors | `business.project` | floor, job | P0 | not looked up | 3 |
| anodizing | Anodizing shop | 332813 | smallBusiness | FIN CRM WORK +anodizeLots | `business.order`, `business.workEffort` | lot, tank | P1 | not looked up | 3 |
| galvanizing | Hot-dip galvanizer | 332812 | smallBusiness | FIN CRM WORK DOCS +galvanizeOrders | `business.order`, `common.document` | order, kettle load | P1 | not looked up | 3 |
| metalStamping | Metal stamping shop | 332119 | smallBusiness | FIN INV CRM +stampingRuns | `business.order`, `business.product` | die run, order | P0 | not looked up | 3 |
| waterjet | Waterjet cutting service | 332710 | soleProprietor smallBusiness | FIN CRM WORK +waterjetJobs | `business.order` | job, nest | P0 | not looked up | 3 |
| gasketCutter | Gasket cutter | 339991 | soleProprietor smallBusiness | FIN INV CRM +gasketOrders | `business.order`, `business.product` | order, sheet | P0 | not looked up | 3 |
| dieShop | Tool and die shop | 333514 | smallBusiness | FIN CRM WORK +dieBuilds | `business.order`, `business.project` | die, repair | P0 | not looked up | 3 |
| printing3d | 3D printing service | 332999 | soleProprietor smallBusiness | FIN CRM WORK +printJobs | `business.order` | job, quote | P0 | not looked up | 3 |
| sandblasting | Sandblasting and media blasting shop | 332812 | soleProprietor smallBusiness | FIN CRM WORK +blastJobs | `business.order` | job, quote | P0 | not looked up | 3 |
| challengeCoin | Challenge coin maker | 339910 | soleProprietor smallBusiness | FIN CRM SHOP +coinOrders | `business.order` | design, order | P0 | not looked up | 3 |
| bookPrinter | Short-run book printer | 323117 | smallBusiness | FIN CRM WORK +bookRuns | `business.order`, `business.workEffort` | title, press run | P0 | not looked up | 3 |
| avIntegrator | Audiovisual integrator | 238210 | smallBusiness | FIN CRM WORK +avProjects | `business.project` | room, project | P1 | not looked up | 3 |
| palletRacking | Pallet racking installer | 238290 | smallBusiness | FIN CRM WORK DOCS +rackInspections | `business.project`, `common.compliance` | warehouse, inspection | P1 | not looked up | 3 |
| coolingTower | Cooling tower service | 238220 | smallBusiness | FIN CRM WORK +towerReadings | `common.asset`, `science.measurement` | tower, reading | P1 | not looked up | 3 |
| ropeAccess | Rope access contractor | 238990 | smallBusiness | FIN CRM WORK PEOPLE +ropeTechs | `business.project`, `common.compliance` | job, technician | P1 | not looked up | 3 |
| parkingRestoration | Parking garage restoration contractor | 238990 | smallBusiness | FIN CRM WORK +garageRepairs | `business.project` | deck, repair | P0 | not looked up | 3 |
| lineClearance | Utility line clearance contractor | 238990 | smallBusiness | FIN CRM WORK +clearanceCircuits | `business.workEffort`, `common.place` | circuit, crew | P1 | not looked up | 3 |
| guardrailInstaller | Guardrail installer | 237310 | smallBusiness | FIN CRM WORK +guardrailJobs | `business.project` | job, daily log | P0 | not looked up | 3 |
| trafficControl | Traffic control and flagging company | 237310 | smallBusiness | FIN CRM PEOPLE +trafficSetups | `business.workEffort` | job, setup | P0 | not looked up | 3 |
| greenhouseBuilder | Greenhouse builder | 236220 | smallBusiness | FIN CRM WORK +greenhouseBuilds | `business.project` | greenhouse, job | P1 | not looked up | 3 |
| pondManagement | Lake and pond management company | 115310 | smallBusiness | FIN CRM WORK +pondTreatments | `business.workEffort`, `science.measurement` | pond, treatment | P1 | not looked up | 3 |
| forestryMulching | Forestry mulching and land clearing | 115310 | smallBusiness | FIN CRM WORK +clearingJobs | `business.project`, `common.place` | tract, job | P0 | not looked up | 3 |
| bullTestStation | Bull test station | 112111 | smallBusiness | FIN INV +bullTests | `business.inventory`, `science.measurement` | bull, weigh day | P1 | not looked up | 3 |
| rodeoStockContractor | Rodeo stock contractor | 112111 | smallBusiness | FIN INV CRM +buckingStock | `common.asset`, `business.order` | animal, rodeo | P0 | not looked up | 3 |
| dewatering | Dewatering contractor | 238910 | smallBusiness | FIN CRM WORK DOCS +dewateringWells | `business.project`, `science.measurement` | well, reading | P1 | not looked up | 3 |
| siteFurnishing | Bollard and site furnishing installer | 238990 | smallBusiness | FIN CRM WORK +siteFurnishings | `business.project` | site, install | P0 | not looked up | 3 |
| safeRoom | Safe room builder | 236118 | smallBusiness | FIN CRM WORK +safeRoomBuilds | `business.project` | room, build | P0 | not looked up | 3 |
| ballisticGlazing | Bullet-resistant glazing contractor | 238150 | smallBusiness | FIN CRM WORK DOCS +ballisticOpenings | `business.project`, `common.document` | opening, rating | P1 | not looked up | 3 |
| storeFixtures | Store fixture installer | 238390 | smallBusiness | FIN CRM WORK +fixtureRollouts | `business.project` | store, rollout | P0 | not looked up | 3 |
| railroadContractor | Railroad track contractor | 237990 | smallBusiness | FIN CRM WORK DOCS +trackJobs | `business.project`, `common.compliance` | milepost, job | P1 | not looked up | 3 |
| elevatorInspector | Elevator inspection firm | 541350 | smallBusiness | FIN CRM DOCS +liftInspections | `common.asset`, `common.compliance` | elevator, inspection | P1 | not looked up | 3 |
| containerModifier | Shipping container modifier | 332311 | smallBusiness | FIN INV CRM +containerBuilds | `business.order`, `business.inventory` | container, build | P0 | not looked up | 3 |
| drumReconditioner | Drum and tote reconditioner | 332439 | smallBusiness | FIN INV CRM DOCS +drumLoads | `business.inventory`, `business.order` | drum, load | P0 | not looked up | 3 |
| forgeShop | Open-die forge shop | 332111 | smallBusiness | FIN CRM WORK DOCS +forgeOrders | `business.order`, `common.document` | forging, heat | P1 | not looked up | 3 |
| dieCaster | Die caster | 331523 | smallBusiness | FIN INV CRM WORK +castingRuns | `business.order`, `business.workEffort` | die, shot | P1 | not looked up | 3 |
| metalSpinning | Metal spinning shop | 332119 | soleProprietor smallBusiness | FIN CRM WORK +spinningOrders | `business.order` | order, chuck | P0 | not looked up | 3 |
| rollForming | Roll forming shop | 332322 | smallBusiness | FIN INV CRM +rollFormRuns | `business.order`, `business.inventory` | profile, coil | P0 | not looked up | 3 |
| tubeBending | Tube bending shop | 332996 | soleProprietor smallBusiness | FIN CRM WORK +bendOrders | `business.order` | part, bend | P0 | not looked up | 3 |
| laserCutter | Laser cutting service | 332710 | soleProprietor smallBusiness | FIN CRM WORK +laserJobs | `business.order` | job, nest | P0 | not looked up | 3 |
| laserEngraver | Laser engraving shop | 339950 | soleProprietor smallBusiness | FIN CRM SHOP +engraveOrders | `business.order` | order, proof | P0 | not looked up | 3 |
| coilWinder | Coil and transformer winder | 335311 | smallBusiness | FIN INV CRM WORK +coilOrders | `business.order`, `business.workEffort` | coil, test | P1 | not looked up | 3 |
| rotomolder | Rotational molder | 326199 | smallBusiness | FIN INV CRM +rotoRuns | `business.order`, `business.product` | mold, cycle | P0 | not looked up | 3 |
| thermoformer | Thermoformer | 326199 | smallBusiness | FIN INV CRM +thermoRuns | `business.order`, `business.product` | tool, run | P0 | not looked up | 3 |
| foamFabricator | Foam fabricator | 326150 | smallBusiness | FIN INV CRM +foamOrders | `business.order`, `business.inventory` | order, bun | P0 | not looked up | 3 |
| rubberMolder | Custom rubber molder | 326299 | smallBusiness | FIN INV CRM +rubberRuns | `business.order` | compound, press run | P0 | not looked up | 3 |
| compositeShop | Composite fabricator | 326199 | smallBusiness | FIN INV CRM WORK +layupJobs | `business.order`, `business.workEffort` | part, layup | P1 | not looked up | 3 |
| scenicShop | Theatrical scenery shop | 339999 | smallBusiness | FIN CRM WORK +sceneryBuilds | `business.project` | show, piece | P0 | not looked up | 3 |
| churchFurniture | Church furniture maker | 337127 | soleProprietor smallBusiness | FIN CRM WORK +pewOrders | `business.order`, `business.project` | church, order | P0 | not looked up | 3 |
| mascotMaker | Mascot costume maker | 315990 | soleProprietor smallBusiness | FIN CRM SHOP +mascotOrders | `business.order` | costume, fitting | P0 | not looked up | 3 |
| burialVault | Burial vault maker | 327390 | smallBusiness | FIN INV CRM +vaultSettings | `business.order`, `business.inventory` | vault, service | P0 | not looked up | 3 |
| customCrush | Custom crush winery | 312130 | smallBusiness | FIN INV CRM DOCS +crushLots | `business.order`, `business.inventory` | client lot, tank | P1 | not looked up | 3 |
| meterServices | Utility meter contractor | 238210 | smallBusiness | FIN CRM WORK +meterRoutes | `business.workEffort`, `common.asset` | meter, route | P0 | not looked up | 3 |
| poleInspection | Utility pole inspection contractor | 238990 | smallBusiness | FIN CRM WORK DOCS +poleResults | `common.asset`, `common.document` | pole, result | P1 | not looked up | 3 |
| utilityLocator | Utility locating service | 238910 | smallBusiness | FIN CRM WORK +locateTickets | `business.workEffort` | ticket, locate | P1 | not looked up | 3 |
| cathodicProtection | Cathodic protection contractor | 238990 | smallBusiness | FIN CRM WORK DOCS +cpSurveys | `common.asset`, `science.measurement` | test station, reading | P1 | not looked up | 3 |
| leakDetection | Water leak detection service | 238990 | smallBusiness | FIN CRM WORK +leakSurveys | `business.workEffort` | survey, leak | P0 | not looked up | 3 |
| hydrantService | Hydrant and valve maintenance contractor | 237110 | smallBusiness | FIN CRM WORK +hydrantService | `common.asset`, `business.workEffort` | hydrant, service | P0 | not looked up | 3 |
| sewerInspection | Sewer video inspection contractor | 237110 | smallBusiness | FIN CRM WORK DOCS +sewerSegments | `common.asset`, `common.document` | segment, defect | P1 | not looked up | 3 |
| cabinetRefacing | Cabinet refacing company | 238350 | soleProprietor smallBusiness | FIN CRM WORK +refaceJobs | `business.project`, `business.order` | kitchen, door order | P0 | not looked up | 3 |
| concreteLifting | Concrete lifting contractor | 238110 | soleProprietor smallBusiness | FIN CRM WORK +slabLifts | `business.project` | slab, job | P0 | not looked up | 3 |
| crawlSpace | Crawl space encapsulation contractor | 238990 | soleProprietor smallBusiness | FIN CRM WORK +crawlSpaces | `business.project`, `science.measurement` | home, reading | P0 | not looked up | 3 |
| septicDesigner | Septic system designer | 541330 | soleProprietor smallBusiness | FIN CRM DOCS +septicDesigns | `business.project`, `common.compliance` | lot, perc test | P1 | not looked up | 3 |
| sunroomBuilder | Sunroom builder | 236118 | smallBusiness | FIN CRM WORK +sunroomBuilds | `business.project` | room, build | P0 | not looked up | 3 |
| commercialRefrigeration | Commercial refrigeration contractor | 238220 | smallBusiness | FIN CRM WORK +coolerService | `common.asset`, `business.workEffort` | unit, service | P0 | not looked up | 3 |
| ammoniaRefrigeration | Industrial ammonia refrigeration contractor | 238220 | smallBusiness | FIN CRM WORK DOCS +ammoniaSystems | `common.asset`, `common.compliance` | system, inspection | P1 | not looked up | 3 |
| trailBuilder | Trail builder | 237990 | smallBusiness | FIN CRM WORK +trailSegments | `business.project` | trail, segment | P0 | not looked up | 3 |
| dyeHouse | Garment dye house | 313310 | smallBusiness | FIN INV CRM WORK +garmentDyeLots | `business.order`, `business.workEffort` | lot, recipe | P1 | not looked up | 3 |
| knitMill | Knitting mill | 313240 | smallBusiness | FIN INV CRM +knitOrders | `business.order`, `business.inventory` | style, yarn | P0 | not looked up | 3 |
| petAccessoryMaker | Pet accessory maker | 339999 | soleProprietor smallBusiness | FIN INV SHOP +petGoods | `business.product`, `business.order` | product, order | P0 | not looked up | 3 |
| birdSeedPacker | Wild bird seed packer | 311119 | smallBusiness | FIN INV CRM +seedBlends | `business.product`, `business.inventory` | blend, batch | P0 | not looked up | 3 |
| tonerRemanufacturer | Toner cartridge remanufacturer | 333318 | smallBusiness | FIN INV CRM +tonerCores | `business.inventory`, `business.order` | core, order | P0 | not looked up | 3 |
| vestmentMaker | Vestment and paraments maker | 315990 | soleProprietor smallBusiness | FIN CRM SHOP +vestmentOrders | `business.order` | order, fitting | P0 | not looked up | 3 |
| limeSpreader | Ag lime spreading contractor | 115112 | smallBusiness | FIN CRM WORK +limeLoads | `business.workEffort`, `common.place` | field, load | P0 | not looked up | 3 |
| packingHouse | Fruit packinghouse | 115114 | smallBusiness | FIN INV CRM +packoutLots | `business.inventory`, `business.order` | grower lot, pack | P1 | not looked up | 3 |
| targetedGrazing | Targeted grazing service | 115210 | soleProprietor smallBusiness | FIN CRM +grazingSites | `business.workEffort`, `common.place` | site, herd move | P0 | not looked up | 3 |
| mobileSlaughter | Mobile slaughter unit | 311611 | smallBusiness | FIN CRM DOCS +killDays | `business.workEffort`, `business.order` | farm, kill day | P1 | not looked up | 3 |
| deerProcessor | Deer processor | 311611 | soleProprietor smallBusiness | FIN CRM POS +deerOrders | `business.order` | deer, order | P0 | not looked up | 3 |
| indoorAirQuality | Indoor air quality testing firm | 541620 | soleProprietor smallBusiness | FIN CRM DOCS +airTests | `science.measurement`, `business.workEffort` | site, sample | P1 | not looked up | 3 |
| weatherizationProgram | Weatherization assistance program | 238310 | nonProfit | FIN DOCS +weatherizedHomes | `business.project`, `common.compliance` | home, measure | P1 | not looked up | 3 |
| windowRestoration | Historic window restorer | 238350 | soleProprietor smallBusiness | FIN CRM WORK +sashJobs | `business.project` | window, sash | P0 | not looked up | 3 |
| decorativePainter | Decorative painter | 238320 | soleProprietor smallBusiness | FIN CRM WORK +finishJobs | `business.project`, `business.order` | job, finish | P0 | not looked up | 3 |
| centralVacuum | Central vacuum installer | 238290 | soleProprietor smallBusiness | FIN CRM WORK +vacInstalls | `business.workEffort` | home, install | P0 | not looked up | 3 |
| garageFloorCoating | Garage floor coating contractor | 238330 | soleProprietor smallBusiness | FIN CRM WORK +garageCoats | `business.project` | garage, coat | P0 | not looked up | 3 |
| atticCleanup | Attic cleanup and insulation company | 238310 | soleProprietor smallBusiness | FIN CRM WORK +atticJobs | `business.project` | attic, job | P0 | not looked up | 3 |
| finishCarpenter | Finish carpenter | 238350 | soleProprietor smallBusiness | FIN CRM WORK +trimJobs | `business.project` | house, trim package | P0 | not looked up | 3 |
| treestandMaker | Treestand and blind maker | 339920 | smallBusiness | FIN INV SHOP +standOrders | `business.product`, `business.order` | model, order | P0 | not looked up | 3 |
| gameCallMaker | Game call maker | 339920 | soleProprietor smallBusiness | FIN INV SHOP +callOrders | `business.product`, `business.order` | call, order | P0 | not looked up | 3 |
| trailCameraMaker | Trail camera maker | 334310 | smallBusiness | FIN INV SHOP +cameraReturns | `business.product`, `business.order` | model, return | P0 | not looked up | 3 |
| yogurtMaker | Yogurt maker | 311511 | smallBusiness | FIN INV CRM +yogurtBatches | `business.product`, `business.inventory` | batch, case | P1 | not looked up | 3 |
| crackerMaker | Cracker bakery | 311821 | smallBusiness | FIN INV CRM +crackerRuns | `business.product`, `business.order` | run, order | P0 | not looked up | 3 |
| saladDressingMaker | Salad dressing maker | 311941 | smallBusiness | FIN INV CRM +dressingBatches | `business.product`, `business.inventory` | recipe, batch | P1 | not looked up | 3 |
| freezeDriedFoods | Freeze-dried food maker | 311423 | smallBusiness | FIN INV SHOP +freezeDryRuns | `business.product`, `business.inventory` | batch, pouch | P0 | not looked up | 3 |
| proteinBarMaker | Protein bar maker | 311340 | smallBusiness | FIN INV CRM +barRuns | `business.product`, `business.order` | flavor, run | P0 | not looked up | 3 |
| cerealMaker | Granola and cereal maker | 311230 | smallBusiness | FIN INV CRM +cerealBatches | `business.product`, `business.inventory` | blend, batch | P0 | not looked up | 3 |
| livestockEquipmentMaker | Livestock handling equipment maker | 333111 | smallBusiness | FIN INV CRM +chuteOrders | `business.order`, `business.product` | chute, order | P0 | not looked up | 3 |
| nutRoaster | Nut roaster | 311911 | soleProprietor smallBusiness | FIN INV POS +nutRoasts | `business.product`, `business.inventory` | nut, batch | P0 | not looked up | 3 |
| outdoorKitchenBuilder | Outdoor kitchen builder | 238990 | soleProprietor smallBusiness | FIN CRM WORK +outdoorKitchens | `business.project` | kitchen, build | P0 | not looked up | 3 |
| gazeboMaker | Gazebo and pergola maker | 321992 | smallBusiness | FIN INV CRM +gazeboOrders | `business.order`, `business.product` | kit, order | P0 | not looked up | 3 |
| golfCourseBuilder | Golf course builder | 237990 | smallBusiness | FIN CRM WORK +courseBuilds | `business.project` | course, hole | P1 | not looked up | 3 |
| beddingMaker | Bedding and linens maker | 314120 | smallBusiness | FIN INV SHOP +beddingOrders | `business.product`, `business.order` | product, order | P0 | not looked up | 3 |
| kioskMaker | Kiosk maker | 337215 | smallBusiness | FIN INV CRM +kioskBuilds | `business.order`, `business.project` | kiosk, build | P0 | not looked up | 3 |
| blowMolder | Blow molder | 326160 | smallBusiness | FIN INV CRM +bottleRuns | `business.order`, `business.workEffort` | mold, run | P0 | not looked up | 3 |
| screwMachineShop | Swiss screw machine shop | 332721 | smallBusiness | FIN INV CRM +swissJobs | `business.order`, `business.workEffort` | part, job | P0 | not looked up | 3 |
| wireFormer | Wire forming shop | 332618 | smallBusiness | FIN INV CRM +wireJobs | `business.order` | part, job | P0 | not looked up | 3 |
| moldMaker | Injection mold maker | 333511 | smallBusiness | FIN CRM WORK +moldBuilds | `business.project`, `business.order` | mold, build | P0 | not looked up | 3 |
| urethaneCaster | Urethane caster | 326299 | smallBusiness | FIN INV CRM +urethaneJobs | `business.order` | part, pour | P0 | not looked up | 3 |
| plantBreeder | Plant breeding company | 541714 | smallBusiness | FIN DOCS +breedingTrials | `business.project`, `science.measurement` | line, trial | P1 | not looked up | 3 |
| herbFarm | Herb farm | 111998 | soleProprietor smallBusiness | FIN INV POS +herbHarvests | `business.product`, `business.inventory` | crop, harvest | P0 | not looked up | 3 |
| riceMill | Rice mill | 311212 | smallBusiness | FIN INV CRM +riceLots | `business.inventory`, `business.order` | load, lot | P0 | not looked up | 3 |
| seedCertification | Seed certification agency | 813910 | nonProfit | FIN DOCS +seedFields | `common.compliance`, `science.measurement` | field, lot | P1 | not looked up | 3 |
| lawnTreatment | Lawn treatment company | 561730 | smallBusiness | FIN CRM SUBS +lawnApplications | `business.subscription`, `business.workEffort` | lawn, application | P0 | not looked up | 3 |
| cleanroomCertifier | Cleanroom certification company | 541380 | smallBusiness | FIN CRM DOCS +cleanroomTests | `common.compliance`, `science.measurement` | room, test | P1 | not looked up | 3 |
| labEquipmentService | Lab equipment certification service | 811219 | smallBusiness | FIN CRM WORK DOCS +cabinetCerts | `common.asset`, `common.compliance` | cabinet, certification | P1 | not looked up | 3 |
| labAnimalBreeder | Laboratory animal breeder | 112990 | smallBusiness | FIN INV DOCS +colonyOrders | `business.inventory`, `business.order` | colony, order | P1 | not looked up | 3 |
| industrialGasDistributor | Industrial gas distributor | 424690 | smallBusiness | FIN INV CRM +cylinderRoutes | `business.inventory`, `common.asset` | cylinder, delivery | P1 | not looked up | 3 |
| dryIceMaker | Dry ice maker | 325120 | smallBusiness | FIN INV CRM +dryIceOrders | `business.order`, `business.inventory` | order, pellet run | P0 | not looked up | 3 |
| geophysicalSurvey | Geophysical survey firm | 541360 | smallBusiness | FIN CRM DOCS +geoScans | `business.project`, `science.measurement` | site, scan line | P1 | not looked up | 3 |
| vibrationMonitoring | Construction vibration and noise monitoring firm | 541620 | smallBusiness | FIN CRM DOCS +vibrationSites | `science.measurement`, `common.compliance` | site, monitor | P1 | not looked up | 3 |
| ambientAirMonitoring | Ambient air monitoring contractor | 541620 | smallBusiness | FIN DOCS +airStations | `science.measurement`, `common.asset` | station, reading | P1 | not looked up | 3 |
| ldarContractor | Leak detection and repair contractor | 541620 | smallBusiness | FIN CRM DOCS +ldarReadings | `common.compliance`, `science.measurement` | component, reading | P1 | not looked up | 3 |
| thermography | Infrared thermography service | 541380 | soleProprietor smallBusiness | FIN CRM DOCS +irSurveys | `business.workEffort`, `common.document` | survey, finding | P0 | not looked up | 3 |
| confinedSpaceRescue | Confined space rescue standby service | 561990 | smallBusiness | FIN PEOPLE DOCS +rescueStandbys | `business.workEffort`, `common.compliance` | standby, rescuer | P1 | not looked up | 3 |
| agRetailer | Ag fertilizer and crop protection retailer | 424910 | smallBusiness | FIN INV CRM +cropBookings | `business.order`, `business.inventory` | grower, booking | P1 | not looked up | 3 |
| landLeveling | Precision land leveling contractor | 115112 | smallBusiness | FIN CRM WORK +levelJobs | `business.workEffort`, `common.place` | field, job | P0 | not looked up | 3 |
| backgrounder | Stocker cattle backgrounder | 112112 | smallBusiness | FIN INV +stockerLots | `business.inventory` | lot, weigh-in | P0 | not looked up | 3 |
| woolPool | Wool marketing pool | 424590 | nonProfit | FIN INV +woolBales | `business.inventory`, `business.order` | grower, bale | P0 | not looked up | 3 |
| seafoodProcessor | Seafood processor | 311710 | smallBusiness | FIN INV CRM DOCS +seafoodLots | `business.inventory`, `common.compliance` | lot, pack | P1 | not looked up | 3 |
| batteryStorageDeveloper | Battery storage developer | 221118 | smallBusiness | FIN DOCS +storageSites | `business.project` | site, interconnection | P1 | not looked up | 3 |
| solarOm | Solar operations and maintenance contractor | 238210 | smallBusiness | FIN CRM WORK +solarOmTickets | `business.workEffort`, `common.asset` | array, ticket | P0 | not looked up | 3 |
| windTurbineService | Wind turbine service company | 811310 | smallBusiness | FIN CRM WORK +turbineOrders | `business.workEffort`, `common.asset` | turbine, work order | P1 | not looked up | 3 |
| turbineBladeRepair | Wind turbine blade repair company | 811310 | smallBusiness | FIN CRM WORK +bladeRepairs | `business.workEffort` | blade, repair | P1 | not looked up | 3 |
| buildingAutomation | Building automation contractor | 238210 | smallBusiness | FIN CRM WORK +bmsProjects | `business.project`, `business.subscription` | building, point | P0 | not looked up | 3 |
| submetering | Utility submetering company | 561990 | smallBusiness | FIN SUBS +submeterBills | `business.subscription`, `science.measurement` | unit, read | P0 | not looked up | 3 |
| loadBankTesting | Load bank testing service | 811310 | soleProprietor smallBusiness | FIN CRM DOCS +loadBankTests | `common.asset`, `common.compliance` | generator, test | P0 | not looked up | 3 |
| substationContractor | Substation contractor | 237130 | smallBusiness | FIN CRM WORK +substationJobs | `business.project` | substation, task | P1 | not looked up | 3 |
| powerLineContractor | Power line contractor | 237130 | smallBusiness | FIN PEOPLE WORK +lineJobs | `business.project`, `business.workEffort` | line, crew | P1 | not looked up | 3 |
| plasticFabricator | Acrylic and plastic fabricator | 326199 | smallBusiness | FIN INV CRM +acrylicJobs | `business.order` | part, job | P0 | not looked up | 3 |
| reclaimedLumber | Reclaimed lumber mill | 321999 | smallBusiness | FIN INV SHOP +reclaimedLots | `business.inventory`, `business.order` | lot, order | P0 | not looked up | 3 |
| woodenwareMaker | Woodenware maker | 321999 | soleProprietor smallBusiness | FIN INV SHOP +boardOrders | `business.product`, `business.order` | product, order | P0 | not looked up | 3 |
| camperVanBuilder | Camper van builder | 336214 | smallBusiness | FIN CRM WORK +vanBuilds | `business.project`, `business.order` | van, build | P0 | not looked up | 3 |
| tireRetreader | Tire retreader | 326212 | smallBusiness | FIN INV CRM +retreadOrders | `business.order`, `business.inventory` | casing, retread | P0 | not looked up | 3 |
| chillerService | Chiller service contractor | 238220 | smallBusiness | FIN CRM WORK +chillerVisits | `common.asset`, `business.workEffort` | chiller, service | P0 | not looked up | 3 |
| refrigerantReclaimer | Refrigerant reclaimer | 562920 | smallBusiness | FIN INV DOCS +reclaimBatches | `business.inventory`, `common.compliance` | cylinder, batch | P1 | not looked up | 3 |
| steamTrapSurvey | Steam trap survey company | 541380 | soleProprietor smallBusiness | FIN CRM DOCS +trapSurveys | `common.asset`, `science.measurement` | trap, test | P0 | not looked up | 3 |
| pumpRepair | Industrial pump repair shop | 811310 | smallBusiness | FIN INV CRM WORK +pumpRepairs | `business.workEffort` | pump, repair | P0 | not looked up | 3 |
| conveyorBeltService | Conveyor belt service company | 811310 | smallBusiness | FIN INV CRM WORK +beltSplices | `business.workEffort` | belt, splice | P0 | not looked up | 3 |
| scadaIntegrator | Industrial controls integrator | 541330 | smallBusiness | FIN CRM WORK +controlsProjects | `business.project` | system, task | P0 | not looked up | 3 |
| arcFlashStudy | Arc flash study engineer | 541330 | soleProprietor smallBusiness | FIN CRM DOCS +arcFlashStudies | `business.project`, `common.compliance` | facility, study | P1 | not looked up | 3 |
| oilAnalysisLab | Oil analysis lab | 541380 | smallBusiness | FIN DOCS +oilSamples | `science.measurement` | sample, result | P0 | not looked up | 3 |
| lubricationService | Industrial lubrication service | 811310 | soleProprietor smallBusiness | FIN CRM WORK +lubeRoutes | `business.workEffort`, `common.asset` | machine, lube point | P0 | not looked up | 3 |
| boilerInspector | Boiler and pressure vessel inspector | 541990 | soleProprietor smallBusiness | FIN DOCS +vesselInspections | `common.compliance`, `common.asset` | vessel, inspection | P1 | not looked up | 3 |
| ditchCompany | Mutual ditch company | 221310 | nonProfit | FIN DOCS +ditchShares | `business.subscription`, `common.place` | share, headgate | P0 | not looked up | 3 |
| grazingAssociation | Grazing association | 813910 | nonProfit | FIN DOCS +grazingAllotments | `business.subscription`, `common.place` | member, allotment | P0 | not looked up | 3 |
| consultingForester | Consulting forester | 115310 | soleProprietor smallBusiness | FIN CRM DOCS +timberCruises | `business.project`, `common.place` | tract, cruise | P0 | not looked up | 3 |
| logScalingBureau | Log scaling bureau | 115310 | smallBusiness | FIN DOCS +logScales | `science.measurement`, `business.order` | load, scale | P0 | not looked up | 3 |
| stormwaterInspector | Stormwater inspection firm | 541620 | soleProprietor smallBusiness | FIN CRM DOCS +swpppInspections | `common.compliance` | site, inspection | P1 | not looked up | 3 |
| greenInfrastructure | Green infrastructure contractor | 237990 | smallBusiness | FIN CRM WORK +bioswaleBuilds | `business.project` | site, feature | P0 | not looked up | 3 |
| ecologicalRestoration | Ecological restoration contractor | 237990 | smallBusiness | FIN CRM WORK DOCS +restorationSites | `business.project`, `common.compliance` | site, monitoring | P1 | not looked up | 3 |
| invasiveSpeciesControl | Invasive species control contractor | 561730 | smallBusiness | FIN CRM DOCS +invasiveTreatments | `business.workEffort`, `common.compliance` | site, treatment | P1 | not looked up | 3 |
| wildfireMitigation | Wildfire mitigation contractor | 561730 | soleProprietor smallBusiness | FIN CRM WORK +defensibleSpace | `business.project` | property, assessment | P0 | not looked up | 3 |
| floodBarrierInstaller | Flood barrier installer | 238990 | soleProprietor smallBusiness | FIN CRM WORK +floodBarriers | `business.project` | building, barrier | P0 | not looked up | 3 |
| silversmith | Silversmith | 339910 | soleProprietor smallBusiness | FIN INV SHOP +silverCommissions | `business.product`, `business.order` | piece, commission | P0 | not looked up | 3 |
| customShirtmaker | Custom shirtmaker | 315220 | soleProprietor smallBusiness | FIN CRM +shirtOrders | `business.order` | client, shirt | P0 | not looked up | 3 |
| bespokeShoemaker | Bespoke shoemaker | 316210 | soleProprietor smallBusiness | FIN CRM +shoeCommissions | `business.order` | client, pair | P0 | not looked up | 3 |
| seedPotatoGrower | Certified seed potato grower | 111211 | smallBusiness | FIN INV DOCS +seedPotatoLots | `industry.agriculture.crop`, `common.compliance` | seed lot, field test | P1 | not looked up | 3 |
| treeSeedNursery | Forest seedling nursery | 111421 | smallBusiness | FIN INV CRM +seedlingBeds | `business.inventory`, `business.order` | seed lot, bed | P1 | not looked up | 3 |
| retainingWallBuilder | Retaining wall builder | 238990 | smallBusiness | FIN CRM WORK +wallJobs | `industry.construction.bid`, `industry.construction.site` | wall, course | P0 | not looked up | 3 |
| modularHomeSetter | Modular home set crew | 238130 | smallBusiness | FIN WORK DOCS +moduleSets | `industry.construction.site` | module, crane pick | P1 | not looked up | 3 |
| heatTreater | Commercial heat treater | 332811 | smallBusiness | FIN CRM DOCS +furnaceLoads | `industry.manufacturing.workCenter`, `industry.manufacturing.qualityInspection` | furnace load, recipe | P1 | not looked up | 3 |
| cleanroomGarmentLaundry | Cleanroom garment processor | 812332 | smallBusiness | FIN CRM INV +garmentCycles | `common.asset`, `business.order` | garment, particle count | P1 | not looked up | 3 |
| ruralWaterDistrict | Rural water district | 221310 | government | FIN DOCS SUBS +waterReads | `common.asset` | meter, read, main break | P1 | not looked up | 3 |
| siloBuilder | Silo builder | 236220 | smallBusiness | FIN CRM WORK +siloBuilds | `industry.construction.bid`, `industry.construction.site` | silo, stave course | P1 | not looked up | 3 |
| domeKitMaker | Geodesic dome kit maker | 321992 | smallBusiness | FIN INV CRM SHOP +domeKits | `business.order`, `industry.manufacturing.productionRun` | strut, hub | P1 | not looked up | 3 |
| harpsichordMaker | Harpsichord maker | 339992 | soleProprietor smallBusiness | FIN CRM WORK +harpsichords | `business.workEffort`, `business.order` | instrument, voicing | P1 | not looked up | 3 |
| handPapermaker | Hand papermaker | 322120 | soleProprietor smallBusiness | FIN INV SHOP +paperBatches | `business.inventory`, `business.order` | vat, sheet batch | P0 | not looked up | 3 |
| timberCruiser | Timber cruiser | 115310 | soleProprietor smallBusiness | FIN CRM DOCS +cruisePlots | `common.place` | plot, tree tally | P1 | not looked up | 3 |
| agingInPlaceRemodeler | Aging-in-place remodeler | 236118 | smallBusiness | FIN CRM WORK +homeAccess | `business.pricing`, `business.workEffort` | grab bar, ramp | P0 | not looked up | 3 |
| tropicalFishBreeder | Tropical fish breeder | 112511 | soleProprietor smallBusiness | FIN INV CRM +fishSpawns | `business.inventory` | tank, spawn | P1 | not looked up | 3 |
| reptileBreeder | Reptile breeder | 112990 | soleProprietor smallBusiness | FIN INV SHOP +reptileClutches | `personal.pets`, `business.order` | clutch, morph | P1 | not looked up | 3 |
| dairyHerdTesting | Dairy herd testing association | 541940 | nonProfit | FIN DOCS SUBS +milkTestDays | `industry.agriculture.livestock` | test day, component | P1 | not looked up | 3 |
| biodieselPlant | Biodiesel plant | 325199 | smallBusiness | FIN INV DOCS +biodieselBatches | `industry.manufacturing.productionRun`, `common.compliance` | feedstock load, batch | P1 | not looked up | 3 |
| ethanolPlant | Ethanol plant | 325193 | smallBusiness | FIN INV DOCS +ethanolTanks | `industry.manufacturing.productionRun` | grain receipt, tank | P1 | not looked up | 3 |
| kilnDryingService | Lumber kiln drying service | 321999 | smallBusiness | FIN WORK +kilnCharges | `industry.manufacturing.workCenter` | charge, moisture reading | P1 | not looked up | 3 |
| railTiePlant | Railroad tie plant | 321114 | smallBusiness | FIN INV CRM +tieCharges | `industry.manufacturing.productionRun`, `business.order` | tie, treating cylinder | P1 | not looked up | 3 |
| fiberSplicing | Fiber splicing crew | 238210 | smallBusiness | FIN WORK +spliceCases | `business.workEffort` | splice case, test | P1 | not looked up | 3 |
| dasInstaller | In-building wireless installer | 238210 | smallBusiness | FIN CRM WORK +dasSurveys | `business.project` | antenna, signal survey | P1 | not looked up | 3 |
| accessControlIntegrator | Access control integrator | 238210 | smallBusiness | FIN CRM WORK +doorControllers | `business.project`, `common.asset` | door, credential | P1 | not looked up | 3 |
| nurseCallInstaller | Nurse call installer | 238210 | smallBusiness | FIN WORK +callStations | `business.project`, `common.asset` | station, room | P1 | not looked up | 3 |
| popDisplayMaker | Point-of-purchase display maker | 337215 | smallBusiness | FIN CRM DOCS +popDisplays | `business.order`, `business.project` | display, proof | P1 | not looked up | 3 |
| animatronicsStudio | Animatronics studio | 339999 | smallBusiness | FIN CRM WORK +animatronics | `business.project` | figure, motion cue | P1 | not looked up | 3 |
| themedEnvironments | Themed environment builder | 238990 | smallBusiness | FIN CRM WORK +themedBuilds | `business.project`, `industry.construction.site` | scenic element | P1 | not looked up | 3 |
| groutingContractor | Grouting contractor | 238910 | smallBusiness | FIN WORK DOCS +groutHoles | `industry.construction.site` | hole, take | P1 | not looked up | 3 |
| caissonDriller | Caisson driller | 238910 | smallBusiness | FIN WORK DOCS +caissonShafts | `industry.construction.site` | shaft, log | P1 | not looked up | 3 |
| softStoryRetrofit | Soft-story retrofit contractor | 238190 | smallBusiness | FIN CRM WORK DOCS +retrofits | `industry.construction.site`, `industry.publicSector.permit` | frame, permit | P1 | not looked up | 3 |
| cloudSeeding | Cloud seeding company | 541990 | smallBusiness | FIN DOCS +seedingFlights | `common.agreement` | flight, seeding event | P1 | not looked up | 3 |
| snowmakingContractor | Snowmaking contractor | 238220 | smallBusiness | FIN WORK +snowGuns | `common.asset`, `business.project` | gun, hydrant | P1 | not looked up | 3 |
| iceRoadBuilder | Ice road builder | 237310 | smallBusiness | FIN WORK DOCS +iceRoads | `business.workEffort` | ice thickness, segment | P1 | not looked up | 3 |

## Industry apps

Screen status: `has: <part>` names a component in `statenet/seed/4/component/`; `pattern: <type>` is a screen type of
screens.md that a new universal pattern would build; `missing` needs a new industry screen.

### +fieldBook
Fields, crop plans, field operations and input applications: the record of what was done where, when and with what.
Users: mixedFarm, grainFarm, produceFarm, dairyFarm, cattleRanch, vineyardWinery (blocks), greenhouseNursery (benches),
customAgServices (customers' fields), regenAgNonprofit (its demonstration farm), `agritourismFarm`.

Screens:
- fields — map — has: `universal.screen.recordMap` over `industry.agriculture.field.field`
- field list — list report — has: `industry.agriculture.field.fieldList`
- field record — object page — has: `industry.agriculture.field.fieldDetail`
- soil tests — report — has: `universal.screen.recordTotals` over `industry.agriculture.field.soilSample`
- crop plan — calendar — has: `universal.screen.recordCalendar` over `industry.agriculture.crop.planting`
- plantings by stage — kanban — has: `universal.screen.recordBoard` over `industry.agriculture.crop.planting`
- record an operation or application — mobile task — pattern: mobile task
- application log for the regulator — report — pattern: report
- yields — report — has: `universal.screen.recordTotals` over `industry.agriculture.crop.harvest`
- enterprise costs per field — analytical list — pattern: analytical list

Models: `industry.agriculture.field.field`, `soilSample`, `industry.agriculture.crop.crop`, `planting`, `harvest`,
`common.asset.asset`; missing *`industry.agriculture.field.fieldOperation`*, *`inputApplication`*, *`cropPlan`*,
*`industry.agriculture.field.weatherReading`* (or a lens from `science.earth.station.reading`).

### +herdBook
Animals and groups, breeding and births, weights, treatments with withdrawal holds, movements and sales, milking for
dairies and daily flock records for poultry. Users: mixedFarm, dairyFarm, cattleRanch, poultryFarm, regenAgNonprofit.

Screens:
- herd and groups — card list — has: `universal.screen.recordCards` over `industry.agriculture.livestock.herd`
- animal list — list report — has: `universal.screen.recordTable` over `industry.agriculture.livestock.animal`
- animal record — object page — has: `industry.agriculture.livestock.animalDetail`
- health calendar — calendar — has: `universal.screen.recordCalendar` over `industry.agriculture.livestock.healthEvent`
- chute-side entry (weight, treatment, tag scan) — mobile task — pattern: mobile task
- breeding and calving — calendar — pattern: calendar
- withdrawal holds — worklist — pattern: worklist
- milk shipments and components — report — pattern: report
- flock daily sheet — transaction entry — pattern: transaction entry
- pedigree — hierarchy — has: `universal.hierarchy.tree`

Models: `industry.agriculture.livestock.herd`, `animal`, `healthEvent`; missing *`breedingEvent`*, *`birth`*,
*`weightRecord`*, *`feedingRecord`*, *`ration`*, *`animalMovement`*, *`vfdOrder`*, *`milkingRecord`*, *`milkShipment`*,
*`flockDaily`*; a withdrawal end date on `healthEvent`.

### +grainMarketing
Grain in bins, sales contracts (cash, forward, basis, hedge-to-arrive) and deliveries against them. Users: grainFarm,
mixedFarm.

Screens:
- bins — card list — has: `universal.composed.binCards`
- contracts — list report — pattern: list report
- contract — object page — pattern: object page
- deliveries against contracts — reconciliation — pattern: reconciliation
- position (unsold, contracted, delivered) — overview — pattern: overview

Models: `common.agreement.agreement`, `business.inventory.movement`, `industry.agriculture.crop.harvest`; missing
*`industry.agriculture.crop.grainContract`*, *`grainBin`*, *`delivery`*. Records only; no price advice or trading.

### +traceability
Lots from receipt through production to shipment, with one-step-back and one-step-forward trace, recall lists and the
FSMA 204 key data elements. Users: produceFarm, poultryFarm, greenhouseNursery, foodManufacturer, smallBatchMaker,
`aquacultureFarm`, `supplementMaker`, `beverageBottler`, `coffeeRoaster`, `foodDistributor`, `medicalSupplyDistributor`, `chemicalDistributor`, `contractPackager`, `mapleHoneyProducer`, `waterIceCompany`.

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
- vessel map — map — has: `universal.screen.recordCards` over `common.place.place`
- vessels — card list — pattern: card list
- lot — object page — pattern: object page
- cellar work orders — kanban — has: `universal.screen.recordBoard` over `industry.manufacturing.productionRun.productionRun`
- record an operation (transfer, addition, reading) — mobile task — pattern: mobile task
- lab readings (Brix, gravity, pH, ABV) — report — has: `universal.screen.recordTable` over `science.measurement.reading`
- fermentation curve — report — has: `universal.screen.recordTotals` over `science.measurement.reading`
- lot composition — hierarchy — has: `universal.provenance.lineageGraph`
- packaging runs — list report — has: `universal.screen.recordTable` over `industry.manufacturing.productionRun.productionRun`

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
ingredient declarations, and printed batch tickets. Users: foodManufacturer, brewery, craftDistillery, smallBatchMaker,
`supplementMaker`, `beverageBottler`.

Screens:
- formulas — list report — has: `universal.collection.tableList`
- formula — object page — pattern: object page
- formula lines — transaction entry — has: `universal.screen.recordTree` over `business.product.component`
- scale and cost — report — has: `business.pricing.priceSimulator`
- batch ticket — document view — has: `universal.composed.batchRecord`
- nutrition and label panel — document view — pattern: document view

Models: `business.product.product`, `business.product.component`, `science.chemistry.compound`; missing *`formula`*,
*`formulaLine`*, *`batchTicket`*, *`allergen`*, *`nutritionPanel`*, *`ingredientDeclaration`*.

### +foodSafety
The food safety plan (hazards, preventive controls, critical limits), monitoring logs against limits, corrective
actions, sanitation and supplier approval. It builds on LOG's checklists and readings with the plan structure on top.
Users: foodManufacturer, dairyFarm (milk house), brewery (optional), `beverageBottler`, `coffeeRoaster`, `ghostKitchen`, `waterIceCompany`.

Screens:
- plan — document view — has: `common.document.editor`
- hazards and controls — list report — pattern: list report
- monitoring entry — mobile task — pattern: mobile task
- readings against limits — report — has: `universal.screen.recordTotals` over `industry.manufacturing.qualityInspection.inspectionResult`
- corrective actions — kanban — has: `universal.screen.recordBoard` over `industry.manufacturing.qualityInspection.nonconformance`
- approved suppliers — list report — has: `business.procurement.supplierScorecard`

Models: `manufacturing.qualityInspection.inspectionPlan`, `inspectionResult`, `nonconformance`,
`business.procurement.supplier`; missing *`foodSafetyPlan`*, *`hazard`*, *`ccpReading`*, *`common.compliance`* (shared
with LOG).

### +estimating
Takeoffs and estimates by cost code or assembly, markup, alternates and proposals that become contracts and job budgets.
Users: homeBuilder, remodeler, specialtyTrade, siteContractor, commercialBuilder, roofer, solarInstaller, electrician,
plumbingHvac (larger jobs), landscaping (design and build), `restorationContractor`, `poolBuilder`, `cablingContractor`, `fireProtection`, `countertopFabricator`, `treeService`, `wellDriller`, `millworkShop`.

Screens:
- bid packages — list report — has: `industry.construction.bid.bidPackageList`
- bids by stage — kanban — has: `universal.screen.recordBoard` over `industry.construction.bid.bidPackage`
- estimate lines — transaction entry — has: `industry.construction.bid.bidSheet`
- breakdown by division — report — has: `industry.construction.bid.bidBreakdown`
- assemblies — hierarchy — has: `universal.screen.recordTree` over `business.product.component`
- takeoff on a plan — has: `universal.composed.planTakeoff`
- proposal — document view — has: `universal.docs.letter`

Models: `industry.construction.bid.bidPackage`, `bidLine`, `bidSummary`, `business.pricing.priceQuote`; missing
*`industry.construction.costing.costCode`*, *`assembly`*, *`takeoffLine`*, *`roofMeasurement`*.

### +jobCosting
Job budgets by cost code against commitments and actual costs, with forecasts and work-in-progress. Users: homeBuilder,
remodeler, siteContractor, commercialBuilder, specialtyTrade, `restorationContractor`, `poolBuilder`, `electrician`,
`fireProtection`, `roofer`, `cablingContractor`, `landDeveloper`, `wellDriller`, `millworkShop`.

Screens:
- jobs — list report — has: `universal.screen.recordTable` over `industry.construction.site.jobSite`
- job — object page — has: `industry.construction.site.siteDetail`
- budget against committed and actual — analytical list — pattern: analytical list
- commitments (subcontracts, purchase orders) — list report — pattern: list report
- code a bill — transaction entry — pattern: transaction entry
- WIP report — report — pattern: report
- change impact — report — has: `universal.screen.recordTotals` over `industry.construction.changeOrder.changeOrder`
- change order log — list report — has: `industry.construction.changeOrder.changeOrderList`
- change orders by status — kanban — has: `universal.screen.recordBoard` over `industry.construction.changeOrder.changeOrder`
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
- sites on a map — map — has: `universal.screen.recordMap` over `industry.construction.site.jobSite`
- site photos by date and area — gallery — pattern: gallery
- site inspections — list report — has: `universal.screen.recordTable` over `industry.construction.inspection.siteInspection`
- inspection — object page — has: `industry.construction.inspection.inspectionDetail`
- punch list — worklist — has: `industry.construction.inspection.punchList`
- three-week lookahead — calendar — pattern: calendar
- meeting minutes and action items — document view — pattern: document view

Models: `industry.construction.site.jobSite`, `dailyLog`, `industry.construction.inspection.siteInspection`,
`punchItem`; missing *`sitePhoto`*, *`lookaheadTask`*, *`meetingMinute`*.

### +subcontractors
The subs a general contractor builds with: prequalified, insured, invited to bid and levelled, held to a subcontract,
and paid on their own pay applications with retainage held. Users: commercialBuilder, homeBuilder, remodeler,
siteContractor, `poolBuilder`.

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
Handing the building over and standing behind it: the closeout checklist, O&M manuals and as-built drawings given to the
owner, warranties by building system, and the warranty claims that follow. Users: commercialBuilder, homeBuilder,
remodeler, `poolBuilder`.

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
paying subs. Users: homeBuilder, remodeler, siteContractor, commercialBuilder, specialtyTrade, `poolBuilder`,
`electrician`, `fireProtection`, `millworkShop`.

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
Users: homeBuilder, remodeler, `poolBuilder`, `millworkShop`.

Screens:
- selections by room — card list — has: `business.product.catalogGrid`
- selection — object page — pattern: object page
- due dates — calendar — pattern: calendar
- client approvals — worklist — has: `universal.rule.approvalInbox`

Models: `business.product.product`, `industry.construction.changeOrder.changeOrder`; missing
*`industry.construction.selection.selection`*, *`allowance`*.

### +pricebook
Flat-rate tasks with parts and labour, tiered options (good, better, best) presented on site, and price updates from
supplier costs. Users: electrician, plumbingHvac, `wellDriller`, `handymanService`.

Screens:
- tasks by category — hierarchy — has: `universal.hierarchy.tree`
- task — object page — pattern: object page
- options on site — card list — has: `business.subscription.planComparison`
- price update — wizard — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- financing offer (monthly payment per option, application) — card list — pattern: card list

Models: `business.pricing.priceList`, `priceComponent`, `business.product.product`; missing *`pricebookTask`*,
*`taskOption`*, *`financingOffer`*.

### +tradePermits
The contractor's side of a permit: the permits a job needs, applied for in each jurisdiction with its fee, and the
inspections booked and passed before the job closes. Users: plumbingHvac, electrician, roofer, specialtyTrade,
fireProtection, solarInstaller, `restorationContractor`, `poolBuilder`, `printShop`, `wellDriller`.

Screens:
- permits by status — kanban — has: `universal.screen.recordBoard` over `industry.publicSector.permit.permitApplication`
- permit (job, jurisdiction, fee, inspections) — object page — has: `industry.publicSector.permit.applicationDetail`
- inspections booked — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.inspection.inspection`
- failed inspections and corrections — worklist — has: `universal.screen.recordTable` over `industry.publicSector.inspection.violation`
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
commercialBuilder, machineShop, electronicsMaker, machineryBuilder, plasticsMolder, productManufacturer, specialtyTrade,
oilGasOperator, `wasteHauler`, `metalMine`, `powerProducer`, `gasUtility`, `restorationContractor`, `poolBuilder`,
`electrician`, `fireProtection`, `countertopFabricator`, `foundry`, `sawmill`, `wellDriller`, `millworkShop`.

Screens:
- incidents — list report — pattern: list report
- report an incident — wizard — has: `universal.composed.wizard`
- toolbox talk sign-in — mobile task — pattern: mobile task
- injury log and annual summary — report — pattern: report
- training records — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- lockout/tagout procedures by machine — document view — pattern: document view
- safety data sheets — library — has: `universal.screen.recordTable` over `common.document.document`
- environmental permits and reports — list report — pattern: list report

Models: `common.event.event`, `common.event.participation`, `business.humanResources.employee`; missing
*`common.compliance.incident`*, *`injuryCase`*, *`trainingRecord`*, *`hazardAnalysis`*, *`lotoProcedure`*,
*`environmentalPermit`*. Injury cases hold health
details: P2 at least.

### +interconnection
The steps after a solar sale: site survey, permit, utility interconnection application, inspection, permission to
operate, incentive claims. Users: solarInstaller.

Screens:
- projects by step — kanban — has: `universal.screen.recordBoard` over `industry.publicSector.permit.permitApplication`
- project — object page — has: `business.project.projectOverview`
- step progress — report — has: `industry.publicSector.permit.reviewProgress`
- site survey — mobile task — pattern: mobile task
- inspections — calendar — has: `universal.screen.recordCalendar` over `industry.construction.inspection.siteInspection`

Models: `industry.publicSector.permit.permitApplication`, `reviewStep`, `industry.construction.inspection.siteInspection`;
missing *`siteSurvey`*, *`systemDesign`*, *`interconnectionApplication`*, *`incentiveClaim`*.

### +productionPlanning
Work orders from sales orders or stock targets, material requirements from bills of materials, routings and a capacity
schedule by work center. Users: machineShop, foodManufacturer, apparelMaker, furnitureMaker, printShop, `millworkShop`,
productManufacturer and the other manufacturing rows that list it.

Screens:
- work orders — list report — has: `universal.screen.recordTable` over `industry.manufacturing.productionRun.productionRun`
- work order — object page — has: `industry.manufacturing.productionRun.runDetail`
- schedule — gantt — has: `universal.screen.recordCalendar` over `industry.manufacturing.productionRun.productionRun`
- capacity load — report — has: `universal.screen.recordTotals` over `industry.manufacturing.workCenter.capacity`
- routings — object page — has: `industry.manufacturing.routing.routingDetail`
- material requirements — worklist — pattern: worklist
- bill of materials — hierarchy — has: `universal.screen.recordTree` over `business.product.component`

Models: `manufacturing.productionRun.productionRun`, `materialConsumption`, `productionOutput`,
`manufacturing.routing.routing`, `operationStep`, `manufacturing.workCenter.workCenter`, `capacity`,
`business.product.component`; missing *`materialRequirement`*, *`cutTicket`*, *`cutList`*.

### +shopFloor
The operator's screen: clock on and off operations, report good and scrap quantities, downtime and the job traveler.
Users: machineShop, furnitureMaker, printShop, `countertopFabricator`, `electronicsMaker`, `productManufacturer`, `contractAssembler`, `machineryBuilder`, `specialtyVehicleBuilder`, `plasticsMolder`, `foundry`.

Screens:
- floor status — overview — has: `universal.screen.recordBoard` over `industry.manufacturing.workCenter.workCenter`
- my jobs at this machine — mobile task — pattern: mobile task
- operation sequence — report — has: `industry.manufacturing.routing.operationSequence`
- job traveler — document view — pattern: document view
- downtime — list report — pattern: list report

Models: `manufacturing.workCenter.downtimeEvent`, `manufacturing.productionRun.productionOutput`,
`business.workEffort.timeEntry`; missing *`operationTime`*, *`jobTraveler`*.

### +quality
Inspection plans and results, nonconformances and corrective actions, gauge calibration, first article inspection and
certificates of conformance. Users: machineShop, foodManufacturer (with +foodSafety), furnitureMaker (optional),
`supplementMaker`, `electronicsMaker`, `dentalLab`, `productManufacturer`, `contractAssembler`, `panelBuilder`, `plasticsMolder`, `foundry`.

Screens:
- inspection plans — card list — has: `universal.screen.recordCards` over `industry.manufacturing.qualityInspection.inspectionPlan`
- results — list report — has: `universal.screen.recordTable` over `industry.manufacturing.qualityInspection.inspectionResult`
- control chart — report — has: `universal.screen.recordTotals` over `industry.manufacturing.qualityInspection.inspectionResult`
- nonconformances — kanban — has: `universal.screen.recordBoard` over `industry.manufacturing.qualityInspection.nonconformance`
- nonconformance — object page — has: `industry.manufacturing.qualityInspection.nonconformanceDetail`
- gauge calibration — list report — has: `universal.screen.recordTable` over `science.measurement.calibration`
- certificate of conformance — document view — has: `universal.composed.conformanceCertificate`

Models: `manufacturing.qualityInspection.inspectionPlan`, `inspectionResult`, `nonconformance`,
`science.measurement.calibration`, `science.instrument.instrument`; missing *`correctiveAction`*, *`firstArticle`*,
*`materialCert`*, *`certificateOfConformance`*.

### +jobQuoting
Quotes for made-to-order work from material, setup and run time per operation, outside processing and quantity breaks.
Users: machineShop, printShop, furnitureMaker, `contractAssembler`, `machineryBuilder`, `panelBuilder`, `plasticsMolder`, `foundry`.

Screens:
- quote requests — list report — has: `universal.screen.recordTable` over `business.procurement.requisition`
- quote — transaction entry — pattern: transaction entry
- quantity breaks — report — has: `business.pricing.priceSimulator`
- quote document — document view — has: `universal.docs.letter`
- win and loss — report — has: `universal.screen.recordTotals` over `business.customerRelationship.pipelineStage`

Models: `business.pricing.priceQuote`, `manufacturing.routing.operationStep`, `manufacturing.workCenter.workCenter`;
missing *`partQuote`*, *`quoteOperation`*, *`printSpec`*.

### +proofing
Customer artwork and proofs with versions, comments on the image, approval or change requests before production.
Users: printShop, apparelMaker, furnitureMaker (shop drawings).

Screens:
- proofs awaiting customers — worklist — pattern: worklist
- proof with comments — document view — has: `universal.screen.recordDetail` over `common.document.document`
- art files — card list — has: `universal.screen.recordCards` over `common.media.mediaItem`
- approve or request changes — mobile task — has: `common.agreement.signaturePanel`

Models: `common.media.mediaItem`, `common.document.document`, `universal.note`; missing *`proof`*, *`proofVersion`*.

### +scaleTickets
The scale house: weigh trucks in and out, ticket each load with material, customer or supplier, hauler and price, and
send tickets to invoices or settlements. Users: aggregateQuarry, logging, grainFarm (at its own scale), `metalMine`, `sawmill`, `scrapYard`.

Screens:
- weigh in and out — transaction entry — pattern: transaction entry
- today's tickets — list report — pattern: list report
- ticket — document view — has: `universal.composed.paperForm`
- trucks and haulers — list report — has: `business.procurement.supplierCard`
- loads by customer and material — analytical list — pattern: analytical list

Models: `business.inventory.movement`, `business.product.product`, `business.invoice.invoiceLine`; missing
*`loadTicket`*, *`truck`*, *`hauler`*, *`scale`*. Scale indicators connect through a device bridge (unverified for a
browser).

### +timberTracts
Timber tracts, cruises, stumpage contracts with landowners, harvest progress and landowner settlements from load
tickets. Users: logging.

Screens:
- tracts — map — has: `universal.screen.recordMap` over `common.place.place`
- tract — object page — pattern: object page
- harvest progress — kanban — pattern: kanban
- settlements — list report — has: `universal.screen.recordTotals` over `business.payment.payout`

Models: `common.place.place`, `common.agreement.agreement`, `business.payment.payout`; missing *`timberTract`*,
*`timberCruise`*, *`stumpageContract`*, *`landownerSettlement`*.

### +catchLog
Trips, catch by species and area, landing tickets from dealers, crew shares and permits and quota balances. Users:
commercialFishing.

Screens:
- trips — list report — pattern: list report
- record catch at sea — mobile task — pattern: mobile task (works offline)
- landings and prices — report — pattern: report
- crew share settlement — transaction entry — has: `business.payroll.payRunWizard`
- permits and quota — card list — has: `universal.screen.recordTable` over `industry.publicSector.license.license`

Models: `common.asset.asset`, `science.taxon`, `business.payroll.payRun`; missing *`fishingTrip`*, *`catchRecord`*,
*`landingTicket`*, *`crewShare`*, *`fishingPermit`*, *`quotaAllocation`*.

### +wellBook
Wells and leases, daily production readings, run tickets, pumper routes and well work. Users: oilGasOperator.

Screens:
- wells — map — has: `universal.screen.recordMap` over `common.asset.asset`
- well — object page — has: `science.earth.borehole.boreholeDetail`
- pumper route entry — mobile task — pattern: mobile task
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
- purchaser statement matching — reconciliation — has: `universal.screen.recordTable` over `business.accounting.bankStatementLine`

Models: `common.party.party`, `business.payment.payout`, `business.accounting.journalEntry`; missing *`divisionOrder`*,
*`ownerInterest`*, *`revenueRun`*, *`jointInterestBill`*. Owner tax IDs are sensitive: P1 at least.

### +meterBilling
Service locations, meters and read routes, tiered rates, bills, payments, late notices and shutoffs. Users:
waterUtility, `gasUtility`, `electricCoop`, `smallMunicipality`, `specialDistrict`.

Screens:
- accounts — list report — pattern: list report
- account — object page — has: `business.customerRelationship.customerOverview`
- read route — mobile task — has: `universal.screen.recordMap` over `business.shipment.shipment`
- read review (high, low, zero) — worklist — pattern: worklist
- billing run — wizard — has: `universal.composed.wizard`
- rate schedule — report — has: `universal.quantity.rateTable`
- bill — document view — has: `business.invoice.printableInvoice`
- aging and shutoffs — report — has: `business.invoice.agingChart`
- meters on a map — map view — pattern: map view

Models: `business.invoice.invoice`, `business.payment.payment`, `common.asset.asset`, `common.place.place`; missing
*`serviceLocation`*, *`meter`*, *`meterRead`*, *`readRoute`*, *`rateSchedule`*, *`utilityBill`*, *`shutoffNotice`*.

### +submittals
RFIs, submittals and drawings for commercial work: logs, ball-in-court, due dates and responses. Users:
commercialBuilder, siteContractor (public work), `electrician`, `fireProtection`, `millworkShop`.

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
- sites — map — has: `universal.screen.recordMap` over `common.place.place`
- cable runs — list report — pattern: list report
- test results — import — has: `universal.composed.importMapper` (from the cable tester's export)
- certification report — report — pattern: report
- as-built drawings — document view — has: `universal.screen.recordTable` over `common.document.document`
- labels to print — list report — pattern: list report
- site network — hierarchy view — has: `universal.relationship.relationshipGraph`

Models: `common.place`, `common.document`, `common.asset`; missing *cableRun*, *testResult*, *termination*,
*labelScheme*.

### +deviceRegistry
Follows each unit an electronics maker builds after it ships: serial number, build, firmware and test results,
returns and repairs, and the certifications each product holds. Users: `electronicsMaker`, `contractAssembler`.
- units — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- unit page — object page — pattern: objectPage (history from `common.asset.assetHistory`)
- bill of materials — master-detail — has: `universal.screen.recordTree` over `business.product.component`
- returns and repairs — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- firmware releases — list report — pattern: list report
- certifications — list report — pattern: list report
- component obsolescence — analytical list — pattern: analytical list

Models: `common.asset`, `business.product` (component as BOM), `business.support`; missing *serialUnit*,
*firmwareRelease*, *testRecord*, *rma*, *productCertification*, *componentLifecycle*.

### +outageManagement
Runs outages on a power distribution system: outage calls by meter, the outage map, crews and restoration jobs, and
the reliability measures reported to the board or commission. Users: `electricCoop`.
- outage map — map — has: `universal.screen.recordMap` over `common.place.place`
- outage calls — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- restoration jobs — kanban — has: `business.workEffort.taskBoard`
- crews on call — calendar — pattern: calendar
- feeders and devices — hierarchy view — has: `universal.relationship.relationshipGraph`
- reliability (SAIDI, SAIFI) — overview — pattern: overview

Models: `common.place`, `common.asset`, `business.workEffort`, `business.support`; missing *outage*, *outageCall*,
*restorationJob*, *feeder*.

### +engineeringChanges
Keeps a build-to-print shop's engineering: drawings and their revisions, engineering changes against a bill of
materials, factory and site acceptance tests, and the punch list at commissioning. Users: `machineryBuilder`,
`panelBuilder`, `specialtyVehicleBuilder`, `contractAssembler`, `productManufacturer`.
- drawings — document view — has: `universal.screen.recordTable` over `common.document.document`
- revision compare — document view — has: `universal.screen.recordDetail` over `common.document.document`
- engineering changes — kanban — pattern: kanban
- bill of materials — master-detail — has: `universal.screen.recordTree` over `business.product.component`
- acceptance tests — task list — pattern: task list
- commissioning punch list — task list — has: `business.workEffort.taskBoard`

Models: `common.document`, `business.product` (component as BOM), `business.workEffort`; missing *engineeringChange*,
*drawingRevision*, *acceptanceTest*, *punchItem*.

### +buildToOrder
Sells and builds configured vehicles and boats: the options and rules a build may take, the build sheet sent to the
floor, serial or hull numbers and certificates of origin, dealer orders and warranty registrations. Users:
`specialtyVehicleBuilder`.
- configure a build — wizard — has: `universal.composed.wizard`
- options and rules — master-detail — has: `universal.screen.recordTable` over `business.product.variant`
- build orders — kanban — has: `business.order.ordersBoard`
- build sheet — document view — pattern: document view
- units and certificates — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- dealer orders — list report — pattern: list report
- warranty registrations — list report — pattern: list report

Models: `business.product`, `business.order`, `common.asset`; missing *buildSheet*, *optionRule*, *hullOrVin*,
*originCertificate*, *dealer*, *warrantyRegistration*.

### +plantMaintenance
Keeping the machines running: preventive maintenance by machine on hours or dates, work requests from the floor, spare
parts for maintenance, and overall equipment effectiveness from availability, performance and quality. Users:
`machineShop`, `electronicsMaker`, `machineryBuilder`, `plasticsMolder`, `foundry`, `sawmill`, `foodManufacturer`,
`productManufacturer`, `metalMine`, `supplementMaker`, `beverageBottler`, `aggregateQuarry`, `waterIceCompany`.
- preventive maintenance schedule — calendar — pattern: calendar
- maintenance work requests — kanban — pattern: kanban
- maintenance work order — mobile task — pattern: mobile task
- spare parts — list report — pattern: list report
- OEE by machine — dashboard — pattern: list report

Models: `common.asset`, `manufacturing.workCenter` (downtimeEvent); missing *maintenancePlan*, *maintenanceRequest*,
*maintenanceOrder*, *sparePart*, *oeeReading*.

### +mfgCosting
What a product costs to make: standard costs rolled up from the bill and routing, actual against standard variances by
work order, work in progress value, overhead absorbed by machine or labour hour, and the cost of scrap. Users:
`machineShop`, `foodManufacturer`, `electronicsMaker`, `machineryBuilder`, `panelBuilder`, `specialtyVehicleBuilder`,
`furnitureMaker`, `plasticsMolder`, `foundry`, `productManufacturer`, `supplementMaker`, `beverageBottler`,
`coffeeRoaster`, `millworkShop`.
- standard cost roll-up — hierarchy — pattern: hierarchy
- variances by work order — analytical list — pattern: analytical list
- work in progress value — report — pattern: report
- overhead rates by work center — list report — pattern: list report
- cost of scrap — report — pattern: report

Models: `business.accounting`, `manufacturing.productionRun`; missing *standardCost*, *costVariance*, *wipBalance*,
*overheadRate*.

### +qualitySystem
Quality beyond the plant's own checks: corrective and preventive actions, incoming inspection, supplier corrective
action requests and ratings, customer complaints and returns, ISO 9001 document control and internal audits, and the
training matrix. Users: `machineShop`, `foodManufacturer`, `electronicsMaker`, `dentalLab`, `panelBuilder`,
`plasticsMolder`, `foundry`, `productManufacturer`, `supplementMaker`, `beverageBottler`, `waterIceCompany`.
- corrective and preventive actions — kanban — pattern: kanban
- incoming inspection — worklist — pattern: worklist
- supplier corrective action requests — list report — pattern: list report
- supplier ratings — report — has: `business.procurement.supplierScorecard`
- customer complaints and returns — worklist — pattern: worklist
- controlled documents — library — has: `universal.screen.recordTable` over `common.document.document`
- internal audits — checklist — pattern: checklist
- training matrix — matrix — has: `universal.composed.trainingMatrix`

Models: `manufacturing.qualityInspection`, `common.document`; missing *correctiveAction*, *incomingInspection*,
*supplierCorrectiveAction*, *customerComplaint*, *internalAudit*, *trainingRequirement*.

### +materialFlow
Material where it is needed: the MRP run with suggested orders, outside processing sent out and tracked back, kanban
bins replenished on the floor, consignment stock at customers, and supplier delivery schedules. Users: `machineShop`,
`foodManufacturer`, `electronicsMaker`, `machineryBuilder`, `panelBuilder`, `specialtyVehicleBuilder`, `furnitureMaker`,
`plasticsMolder`, `foundry`, `productManufacturer`, `supplementMaker`.
- MRP run and suggested orders — worklist — pattern: worklist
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
- compliance declarations by product — matrix — pattern: matrix
- product labels — document view — pattern: document view

Models: `business.product`, `common.document`; missing *productProject*, *stageGate*, *productRevision*,
*complianceDeclaration*, *productLabel*.

### +toolingRegister
Keeps the tools a molder or foundry runs: molds, dies, patterns and core boxes, who owns each, where it is, its cycle
or shot count against its life, and its maintenance. Users: `plasticsMolder`, `foundry`.
- tools — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- tool page — object page — pattern: objectPage (history from `common.asset.assetHistory`)
- tool locations — list report — has: `universal.screen.recordCards` over `common.place.place`
- maintenance due — worklist — has: `universal.composed.maintenanceCalendar`
- cycle counts — analytical list — pattern: analytical list

Models: `common.asset`, `common.place`; missing *tool*, *toolOwner*, *cycleCount*, *toolMaintenance*.

### +meltLog
Records a foundry's heats: the charge, the chemistry before the pour, pour temperatures, test bars and the material
certificates sent with castings. Users: `foundry`.
- heats — list report — has: `universal.screen.recordTable` over `industry.manufacturing.productionRun.productionRun`
- heat entry — transaction entry — pattern: transaction entry
- chemistry trend — analytical list — has: `universal.screen.recordTotals` over `industry.manufacturing.qualityInspection.inspectionResult`
- test bars — list report — has: `universal.screen.recordTable` over `industry.manufacturing.qualityInspection.inspectionResult`
- material certificates — document view — has: `universal.composed.conformanceCertificate`

Models: `manufacturing.productionRun`, `manufacturing.qualityInspection`, `science.sample`; missing *heat*,
*chargeLine*, *chemistryResult*, *testBar*, *materialCert*.

### +slabYard
Runs a countertop fabricator's yard and jobs: slabs by lot with photos, slabs held for customers, remnants, templating
visits, layouts and the install schedule. Users: `countertopFabricator`.
- slabs — card list — has: `business.product.catalogGrid`
- slab holds — list report — pattern: list report
- remnants — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- templating and installs — calendar — pattern: calendar
- jobs — kanban — has: `business.workEffort.taskBoard`
- layout — document view — has: `universal.screen.recordTable` over `common.document.document`

Models: `business.inventory`, `business.workEffort`, `common.document`; missing *slab*, *slabHold*, *remnant*,
*templateVisit*, *layout*.

### +lumberTally
Follows lumber through a sawmill: log decks by species, yield per run, kiln charges, grade tallies and the tally sheet
sent with each order. Users: `sawmill`.
- log decks — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- sawing runs — list report — has: `universal.screen.recordTable` over `industry.manufacturing.productionRun.productionRun`
- kiln charges — kanban — has: `universal.screen.recordBoard` over `industry.manufacturing.productionRun.productionRun`
- grade tally — transaction entry — pattern: transaction entry
- tally sheet — document view — pattern: document view
- yield by species — analytical list — pattern: analytical list

Models: `business.inventory`, `manufacturing.productionRun`; missing *logDeck*, *kilnCharge*, *lumberTally*, *grade*.

### +fieldCrews
Runs a farm labor contractor's crews: crews and their leaders, assignments by grower and field, piece-rate and hourly
tickets, H-2A job orders, worker housing and transport. Users: `farmLaborContractor`, `produceFarm`.
- crews — list report — pattern: list report
- assignments by grower — calendar — has: `universal.composed.shiftRoster`
- fields — map — has: `universal.screen.recordMap` over `common.place.place`
- piece-rate tickets — transaction entry — pattern: transaction entry
- time by crew — analytical list — has: `business.workEffort.timesheet`
- H-2A job orders — list report — pattern: list report
- worker housing — list report — pattern: list report

Models: `business.workEffort`, `common.place`, `common.agreement`; missing *crew*, *crewAssignment*, *pieceRateTicket*,
*h2aJobOrder*, *workerHousing*.

### +fireInspections
Keeps the inspections the fire code requires: each protected system and its inspection intervals, inspection reports with deficiencies, repair quotes, and reports sent to the fire authority. Users: `fireProtection`, `alarmCompany`.
- protected sites — map — has: `universal.screen.recordMap` over `common.place.place`
- systems — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- inspections due — worklist — pattern: worklist
- inspection report — form — has: `universal.composed.fireInspectionReport`
- deficiencies — kanban — pattern: kanban
- repair quotes — list report — has: `universal.screen.recordChart` over `business.procurement.quote`
- authority submissions — list report — pattern: list report

Models: `common.asset`, `common.place`, `business.workEffort`; missing *protectedSystem*, *inspectionSchedule*,
*inspectionReport*, *deficiency*, *ahjSubmission*.

### +lotDevelopment
Takes land to finished lots: tracts, approvals and their conditions, development phases with streets and utilities, lots and their sale to builders, and bond releases. Users: `landDeveloper`.
- tracts and lots — map — has: `universal.screen.recordMap` over `common.place.place`
- approvals — kanban — has: `universal.screen.recordBoard` over `industry.publicSector.permit.permitApplication`
- development phases — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- lots — list report — pattern: list report
- lot takedowns — list report — pattern: list report
- bonds and releases — list report — pattern: list report

Models: `common.place`, `business.project`, `common.agreement`; missing *tract*, *lot*, *entitlement*, *developmentPhase*,
*lotTakedown*, *bondRelease*.

### +labCases
Runs a dental lab's cases: intake from the dentist's prescription and scans, due dates, the case through each department, remakes, and invoices per case. Users: `dentalLab`.
- case intake — form — pattern: checklist
- cases by due date — kanban — has: `universal.screen.recordBoard` over `industry.manufacturing.productionRun.productionRun`
- case page — object page — pattern: objectPage
- scan files — document view — has: `universal.screen.recordTable` over `common.document.document`
- remakes — analytical list — has: `universal.screen.recordBoard` over `industry.manufacturing.qualityInspection.nonconformance`
- dentist accounts — list report — pattern: list report

Models: `manufacturing.productionRun`, `manufacturing.qualityInspection`, `common.document`; missing *labCase*,
*labPrescription*, *shade*, *scanFile*, *remake*.

### +bakePlan
Plans a retail bakery's day: par levels per product and weekday, the bake sheet from pars plus pre-orders and standing
wholesale orders, pre-orders for dozens and trays with pickup times, standing orders from cafes and offices and their
delivery run, day-old markdowns and waste, and allergen and ingredient labels. Users: `retailBakery`.
- bake sheet for a day — task list — pattern: task list
- par levels by weekday — transaction entry — pattern: transaction entry
- pre-orders by pickup time — calendar — pattern: calendar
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
- custom rates per acre, hour and bushel — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- jobs requested by customer field — kanban — pattern: kanban
- customer fields on a map — map — has: `universal.screen.recordMap` over `industry.agriculture.field.field`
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
- aircraft and drones with inspections due — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- pilot and remote pilot certificates — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- sensitive sites near a job (hives, organic fields, schools) — map — has: `universal.composed.siteMarks`
- flight log by field (product, swath, acres, weather) — transaction entry — pattern: transaction entry
- pre-job drift checklist — checklist — pattern: checklist
- Part 137 records for the year — report — pattern: report

Models: `common.asset`, `common.compliance.credential`, `common.place`; missing *agOperatorCertificate*, *pilotRecord*
(sensitive), *applicationFlight*, *sensitiveSite*, *driftCheck*.

### +harvestRuns
Custom harvest crews that follow the crop: the run from south to north with its stops, bookings and acres per stop,
crew members and H-2A workers with their contracts, housing trailers and travel, oversize moves of combines and headers,
and the crew's hours and pay by stop. Users: `customAgServices`.
- harvest run stops by week — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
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
`commercialFishing`, `ferryOperator`, `boatCharter`.
- safety gear with service dates — worklist — pattern: worklist
- dockside exam and decal — checklist — pattern: checklist
- drill with crew sign-in — mobile task — pattern: mobile task
- crew credentials expiring — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- haul-outs and engine hours — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- hull and P&I policies — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`

Models: `common.asset`, `common.agreement`, `common.compliance.credential`; missing *safetyGear*, *dockExam*,
*safetyDrill*, *crewCredential* (sensitive), *haulOut*.

### +catchSales
Selling the catch: dealers and buyers with their price per pound by species and grade, the dealer settlement against the
landing tickets with deductions for ice, fuel and offloading, dock sales by the pound, and shares in a
community-supported fishery picked up each week. Users: `commercialFishing`.
- buyers and prices by species and grade — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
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
- gear in the water by location — map — has: `universal.composed.gearMap`
- trap tags against the allocation — list report — pattern: list report
- gear marking and rule checks — checklist — pattern: checklist
- lost gear reports — worklist — pattern: worklist
- gear stock and repairs — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`

Models: `common.asset`, `business.inventory`, `common.place`; missing *gearSet*, *trapTag*, *gearMarking*, *lostGear*.

### +renovationCompliance
The records specialty trades keep for lead and silica: the EPA RRP firm certificate and certified renovators, the
Renovate Right pamphlet signed before work in pre-1978 homes, lead test results, containment and cleaning verification
with photos, and for concrete, masonry and drywall the silica exposure control plan with its Table 1 tasks and
respirator fit tests. Users: `specialtyTrade`, `restorationContractor`, `handymanService`.
- firm certificate and certified renovators — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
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
- slump tests and cylinder breaks — list report — has: `universal.screen.recordTable` over `industry.manufacturing.qualityInspection.inspectionResult`
- material ordered against the takeoff — worklist — pattern: worklist

Models: `business.workEffort`, `business.procurement`, `construction.site`; missing *productionRate*, *finishSchedule*,
*moistureTest*, *concretePour*, *cylinderBreak*.

### +techPacks
The garment spec before production: the tech pack with flats, measurements by point of measure, grade rules across the
size run, the bill of fabric, trims and labels, proto, fit and pre-production samples with fit comments, and costing
per style. Users: `apparelMaker`.
- styles by season — list report — has: `universal.screen.recordTable` over `business.product.product`
- tech pack (flats, measurements, construction) — document view — pattern: document view
- points of measure and grade rules — transaction entry — pattern: transaction entry
- fabric and trim bill of materials — hierarchy view — has: `universal.screen.recordTree` over `business.product.component`
- samples and fit comments — kanban — pattern: kanban
- style costing — analytical list — pattern: analytical list

Models: `business.product` (`variant`), `business.product.component`, `common.media`; missing *techPack*,
*pointOfMeasure*, *gradeRule*, *garmentSample*, *styleCost*.

### +cutAndSew
Cutting and sewing: fabric rolls received with dye lots and shrinkage, markers and the cut ticket by size and color,
bundles sent to sewing contractors and received back, piece rates by operation with the hourly wage records California
law requires, and seconds. Users: `apparelMaker`.
- fabric rolls by dye lot — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- cut ticket by size and color — transaction entry — has: `universal.screen.recordTable` over `business.product.variant`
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
Users: `apparelMaker`, `printShop`.
- designs and mockups — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- print queue by method — kanban — has: `universal.screen.recordBoard` over `industry.manufacturing.productionRun.productionRun`
- order routing to print providers — list report — pattern: list report
- blanks by style, size and color — list report — has: `universal.screen.recordTable` over `business.product.variant`
- misprints and reprints — worklist — pattern: worklist

Models: `business.order`, `business.product` (`variant`), `business.inventory`, `common.media`; missing *printDesign*,
*printJob*, *printProvider*, *misprint*.

### +leaseRecords
The land side of an operator: oil and gas leases with their primary term and expiration, delay rentals and shut-in
royalty payments due, depths and acreage held by production, surface use agreements and damages, rights of way, and the
title chain behind each tract. Users: `oilGasOperator`.
- leases and tracts — map — has: `universal.screen.recordMap` over `common.place.place`
- lease (term, royalty, clauses, held by production) — object page — pattern: object page
- expirations, rentals and shut-in payments — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- surface use agreements and damages — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- title chain by tract — hierarchy view — has: `universal.hierarchy.tree`

Models: `common.agreement`, `common.place`, `common.party`; missing *oilGasLease*, *leaseObligation*,
*surfaceAgreement*, *titleLink*.

### +wellCompliance
What the state commission and EPA require of each well: drilling and workover permits, completion and plugging reports,
well tests and mechanical integrity tests, idle wells and plugging bonds, produced water hauled and disposed, spill and
release reports, and methane leak surveys with their repairs. Users: `oilGasOperator`.
- well permits by status — kanban — has: `universal.screen.recordBoard` over `industry.publicSector.permit.permitApplication`
- well tests and integrity tests due — worklist — pattern: worklist
- idle wells and plugging bonds — list report — pattern: list report
- produced water hauled and disposed — transaction entry — pattern: transaction entry
- spills and releases — list report — pattern: list report
- leak survey findings and repairs — mobile task — has: `universal.composed.leakSurvey`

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
each tier requires, and the annual Consumer Confidence Report. Users: `waterUtility`, `specialDistrict`.
- sampling schedule by contaminant and site — calendar — pattern: calendar
- sample collection with chain of custody — mobile task — pattern: mobile task
- lab results against limits — list report — has: `universal.screen.recordTable` over `science.assay.well`
- chlorine residuals by day — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- violations and public notices — worklist — pattern: worklist
- consumer confidence report — document view — has: `universal.docs.report`

Models: `science.sample`, `science.measurement`, `common.document`; missing *monitoringSchedule*, *complianceSample*,
*contaminantLimit*, *waterViolation*, *publicNotice*, *confidenceReport*.

### +leadServiceLines
The lead service line inventory and its replacement: each service line by material on the system and customer sides,
how it was verified, the inventory filed with the state and published, notices to customers with lead or galvanized
lines, and the replacement plan with its work and funding. Users: `waterUtility`, `specialDistrict`.
- service lines by material on a map — map — has: `universal.screen.recordMap` over `common.place.place`
- verify a service line (dig, camera, records) — mobile task — pattern: mobile task
- inventory for the state — report — pattern: report
- customer lead notices — list report — pattern: list report
- replacements by year and funding — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`

Models: `common.place`, `common.asset`; missing *serviceLine*, *lineVerification*, *leadNotice*, *lineReplacement*.

### +distributionMains
The pipe in the ground: mains, valves and hydrants on a map, main breaks with boil water notices, valve exercising and
hydrant flushing on their cycles, the cross-connection and backflow program, locate tickets, and the capital plan by
asset condition. Users: `waterUtility`, `specialDistrict`.
- mains, valves and hydrants — map — has: `universal.screen.recordMap` over `common.asset.asset`
- main breaks and boil water notices — worklist — pattern: worklist
- valve exercising and hydrant flushing — mobile task — pattern: mobile task
- backflow devices and annual tests — list report — pattern: list report
- locate tickets — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- capital plan by asset condition — analytical list — pattern: analytical list

Models: `common.asset`, `common.place`, `business.workEffort`; missing *waterMain*, *valve*, *hydrant*, *mainBreak*,
*backflowDevice*, *locateTicket*.

### +treatmentPlant
The plant and the operators who run it: daily operating logs of flows, tank levels, pump hours and chemical feed,
chemical stock and deliveries, the monthly operating report to the state, operator certificates by grade with
continuing education, and the sanitary survey with its deficiencies. Users: `waterUtility`, `specialDistrict`.
- daily operating log — transaction entry — has: `universal.screen.recordTable` over `science.measurement.reading`
- tank levels and pump hours — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- chemical stock and deliveries — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- monthly operating report — document view — pattern: document view
- operator certificates by grade — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- sanitary survey deficiencies — worklist — pattern: worklist

Models: `science.measurement`, `business.inventory`, `common.compliance.credential`; missing *plantLog*, *chemicalFeed*,
*operatingReport*, *waterOperatorCertificate*, *sanitarySurvey*.

### +fishStock
Fish on the farm by lot: lots stocked into ponds, raceways and tanks with species, count and size, daily feed by unit,
mortality picked, growth samples that update the biomass estimate, feed conversion, grading and splits between units,
and harvests out to buyers or the processor. Users: `aquacultureFarm`.
- ponds, raceways and tanks with their lots — overview — pattern: overview
- stock or split a lot of fish — create and edit form — pattern: create and edit form
- daily feed and mortality by unit — transaction entry — has: `universal.screen.recordTable` over `science.measurement.reading`
- growth samples and biomass by lot — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- harvests to buyers and the processor — list report — pattern: list report

Models: `agriculture.livestock`, `science.taxon`, `science.measurement`, `business.inventory`; missing *fishLot*,
*stockingEvent*, *feedingRecord*, *mortalityRecord*, *growthSample*, *fishHarvest*.

### +pondWater
Water quality where the fish live: dissolved oxygen, temperature, pH, ammonia and nitrite by pond or tank, read from
probes or by hand on night rounds, low oxygen alarms with the aerators run, water exchanges, and the discharge
monitoring a permit requires. Users: `aquacultureFarm`.
- night oxygen round by pond — mobile task — pattern: mobile task
- readings by pond against limits — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- low oxygen alarms and aerator runs — worklist — pattern: worklist
- ponds and aerators on the farm map — map — has: `universal.screen.recordMap` over `common.place.place`
- discharge monitoring report — report — has: `universal.docs.report`

Models: `science.measurement`, `common.place`, `common.asset`; missing *waterReading*, *waterLimit*, *oxygenAlarm*,
*aeratorRun*, *dischargeSample*.

### +aquaHealth
Fish and shellfish health: disease cases by lot, vet and lab diagnoses, treatments with the drug, its status (approved,
INAD or extra-label) and the withdrawal date that holds the lot from harvest, fish health certificates for moving live
fish, and the farm's biosecurity checks. Users: `aquacultureFarm`.
- disease cases by lot — worklist — pattern: worklist
- fish treatment with its withdrawal hold — create and edit form — pattern: create and edit form
- lots on withdrawal hold — list report — pattern: list report
- fish health certificates for live shipments — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- farm biosecurity checklist — checklist — pattern: checklist

Models: `agriculture.livestock`, `science.sample`, `common.compliance.credential`; missing *fishCase*, *fishTreatment*,
*withdrawalHold*, *fishHealthCertificate*, *biosecurityCheck*.

### +shellfishBeds
Shellfish on leased beds: lease sites with their state terms and rent, seed planted by bed and gear, the harvest area's
open or closed status after rain, harvest tags with the area, date and dealer number, and the time from harvest to
cooling that Vibrio rules limit. Users: `aquacultureFarm`.
- leases and beds on a map — map — has: `universal.screen.recordMap` over `common.place.place`
- seed and gear by bed — list report — pattern: list report
- harvest area open or closed — worklist — pattern: worklist
- print harvest tags for a lot — document view — has: `common.asset.labelPrint`
- harvest to cooling time — checklist — pattern: checklist
- lease renewals and rent due — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`

Models: `common.place`, `common.agreement`, `business.inventory`; missing *shellfishLease*, *shellfishBed*,
*seedPlanting*, *harvestAreaStatus*, *harvestTag*, *coolingRecord*.

### +mineClaims
The ground a mine holds: unpatented claims with their annual BLM maintenance fees, patented and private land, mineral
leases with royalties owed to owners, and the permits to mine (Plan of Operations, state mining permit, air and water)
with their conditions and renewals. Users: `metalMine`.
- claims and leases on a map — map — has: `universal.screen.recordMap` over `common.place.place`
- claim maintenance fees due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- mineral leases and royalties owed — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- royalty statement to an owner — document view — has: `business.invoice.statement`
- mining permits and their conditions — worklist — pattern: worklist

Models: `common.place`, `common.agreement`, `industry.publicSector.permit`; missing *miningClaim*, *mineralLease*,
*royaltyPayment*, *permitCondition*.

### +mineProduction
The mine by shift: the shift report of crews, equipment hours and delays, drill and blast records with the pattern and
explosives used, haul cycles from each face or bench, ore and waste tonnes, grade control that sends each load to the
mill, a stockpile or the waste dump, and the explosives magazine record. Users: `metalMine`, `aggregateQuarry`.
- mine shift report — transaction entry — pattern: transaction entry
- drill and blast record — create and edit form — pattern: create and edit form
- ore and waste tonnes by face — analytical list — pattern: analytical list
- grade control blocks on the pit plan — drawing — has: `universal.composed.gradeControl`
- explosives magazine daily record — list report — pattern: list report

Models: `common.asset`, `science.sample`, `science.earth.borehole`, `business.inventory`; missing *mineShift*,
*blastRecord*, *haulCycle*, *oreBlock*, *magazineRecord*.

### +millRecovery
The mill or process plant: tonnes milled per shift, head grade from the assay lab, recovery and reagent use, the lab's
samples and results, concentrate or doré shipped, and the smelter or refiner settlement priced against metal prices with
penalties and deductions. Users: `metalMine`.
- mill shift with tonnes and grade — transaction entry — has: `universal.screen.recordTable` over `science.measurement.reading`
- recovery and reagents by day — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- assay lab samples and results — list report — has: `universal.screen.recordTable` over `science.assay.well`
- concentrate and doré shipments — list report — pattern: list report
- smelter settlement against a shipment — object page — pattern: object page

Models: `science.measurement`, `science.sample`, `science.assay`, `business.shipment`, `business.invoice`; missing
*millShift*, *assay*, *reagentUse*, *concentrateShipment*, *smelterSettlement*.

### +mineReclamation
Putting the land back: disturbed acres by area against the reclamation plan, the bond posted and its release stages,
concurrent reclamation work, discharge and groundwater sampling, and tailings and water dam inspections with their
findings. Users: `metalMine`, `aggregateQuarry`.
- disturbed and reclaimed acres on a map — map — has: `universal.screen.recordMap` over `common.place.place`
- reclamation bond and its release stages — object page — pattern: object page
- discharge and groundwater samples — list report — has: `universal.screen.recordTable` over `science.assay.well`
- tailings dam inspection — mobile task — pattern: mobile task
- reclamation work plan — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`

Models: `common.place`, `science.sample`, `business.workEffort`; missing *disturbedArea*, *reclamationBond*,
*bondRelease*, *damInspection*.

### +mineTraining
MSHA training and the inspector: new miner, experienced miner, annual refresher and task training under Part 48 or Part
46 with a 5000-23 certificate for each, the training plan the district approves, contractors' training checked at the
gate, and inspector visits with citations, abatement deadlines and contested penalties. Users: `metalMine`,
`aggregateQuarry`.
- miner training due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- record a training session with certificates — create and edit form — pattern: create and edit form
- contractor training check at the gate — mobile task — pattern: mobile task
- citations and abatement deadlines — worklist — has: `universal.screen.recordTable` over `industry.publicSector.inspection.violation`
- mine training plan — document view — has: `common.document.editor`

Models: `common.compliance.credential`, `industry.publicSector.inspection`; missing *mineTrainingRecord*,
*trainingPlan*, *mshaCitation*, *abatement*.

### +generationFleet
Every site and what it makes: solar, wind and battery sites with their units, live output against expected from
irradiance or wind speed, availability and lost energy by cause, curtailment ordered by the grid operator, and monthly
performance reports to owners and lenders. Users: `powerProducer`.
- generation sites with live output — map — has: `universal.screen.recordMap` over `common.asset.asset`
- output against expected by site — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- inverters, turbines and batteries with availability — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- lost energy and curtailment by cause — report — pattern: report
- monthly performance report for owners and lenders — document view — has: `universal.docs.report`

Models: `common.asset`, `common.place`, `science.measurement`; missing *generationSite*, *generatingUnit*,
*meterInterval*, *lostEnergy*, *curtailmentEvent*.

### +powerOfftake
Selling the power: power purchase agreements with their price, escalator and delivery terms, monthly invoices from
revenue meter data, ISO or RTO settlement statements reconciled to the meter, renewable energy certificates issued and
transferred in the registry, and community solar subscribers with their bill credits. Users: `powerProducer`.
- power purchase agreements — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- offtaker invoice from meter data — object page — has: `business.invoice.printableInvoice`
- market settlement against the meter — analytical list — pattern: analytical list
- energy certificates issued and transferred — list report — pattern: list report
- community solar subscribers and credits — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`

Models: `common.agreement`, `business.invoice`, `business.subscription`, `science.measurement`; missing *ppaContract*,
*settlementStatement*, *recBatch*, *recTransfer*, *subscriberCredit*.

### +renewableSiteOM
Keeping the farms running: corrective work orders from alarms on inverters, trackers and turbines, scheduled maintenance
by unit, vegetation management and module washing, spare parts by site, and warranty claims to equipment makers against
their availability guarantees. Users: `powerProducer`.
- unit alarms turned into work orders — worklist — pattern: worklist
- technician work order at the unit — mobile task — pattern: mobile task
- scheduled maintenance and mowing by site — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- spares by site — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- warranty claims to equipment makers — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- unit maintenance history — object page — has: `universal.screen.recordTable` over `common.asset.assetEvent`

Models: `common.asset`, `business.workEffort`, `business.inventory`; missing *unitAlarm*, *siteWorkOrder*,
*vegetationVisit*, *equipmentWarrantyClaim*.

### +projectLandLeases
The land under the farms: landowner leases and easements with rent by acre or by megawatt-hour and its escalation,
payments to each landowner, crop damage paid during work, setbacks and neighbour agreements, and the decommissioning
plan with its bond. Users: `powerProducer`.
- leases on a map by landowner — map — has: `universal.screen.recordMap` over `common.place.place`
- leases, easements and escalations — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- landowner payment run — report — has: `universal.screen.recordTotals` over `business.payment.payout`
- crop damage and neighbour payments — list report — pattern: list report
- decommissioning plan and bond — object page — pattern: object page

Models: `common.agreement`, `common.place`, `business.payment`; missing *landLease*, *landownerPayment*,
*cropDamageClaim*, *decommissioningBond*.

### +gridCompliance
What the grid and regulators require of a generator: the interconnection agreement's obligations, FERC filings (QF
self-certification or market-based rate and quarterly reports), NERC registration and standards where size requires it,
wildlife and eagle monitoring at wind farms with fatality surveys, and the filing calendar. Users: `powerProducer`.
- generator filing calendar — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- interconnection obligations by site — checklist — pattern: checklist
- reliability standards and their evidence — list report — pattern: list report
- wildlife fatality survey at a turbine — mobile task — pattern: mobile task
- electric quarterly report — document view — has: `universal.docs.report`

Models: `common.document`, `common.place`; missing *regulatoryFiling*, *interconnectionObligation*,
*complianceEvidence*, *fatalitySurvey*.

### +gasLeakSurvey
Finding and fixing leaks: leak surveys by area on their required cycles (business districts yearly, other areas every
few years), leaks found and graded 1 to 3 with their repair or recheck deadlines, odorant level checks across the
system, and the leak record kept for the life of the pipe. Users: `gasUtility`.
- leak survey areas due — calendar — pattern: calendar
- walk a leak survey with detector readings — mobile task — has: `universal.composed.leakSurvey`
- graded leaks by repair deadline — worklist — pattern: worklist
- leaks on the system map — map — has: `universal.screen.recordMap` over `common.asset.asset`
- odorant level checks — list report — has: `universal.screen.recordTable` over `science.measurement.reading`

Models: `common.asset`, `common.place`, `science.measurement`; missing *leakSurveyArea*, *leakSurvey*, *leakReport*,
*leakRepair*, *odorantReading*.

### +gasIntegrity
The distribution integrity management plan: the pipe inventory by material, age and pressure, threats ranked by risk
with their measures, cathodic protection reads on test stations and rectifiers, pipe of known concern, excavation
damages counted, and the PHMSA annual report built from the records. Users: `gasUtility`.
- gas pipe by material and age — analytical list — pattern: analytical list
- integrity threats ranked by risk — list report — pattern: list report
- cathodic protection read round — mobile task — pattern: mobile task
- test stations and rectifiers on a map — map — has: `universal.screen.recordMap` over `common.asset.asset`
- annual report to PHMSA — document view — has: `universal.docs.report`

Models: `common.asset`, `science.measurement`; missing *gasMain*, *gasService*, *dimpThreat*, *riskMeasure*,
*cathodicReading*, *phmsaAnnualReport*.

### +gasQualification
The people allowed to work on the pipe: covered tasks under the operator qualification plan, each worker's and
contractor's evaluations with requalification dates, abnormal operating conditions training, and drug and alcohol
testing under Part 199 with random selection. Users: `gasUtility`.
- covered tasks and who is qualified — list report — pattern: list report
- requalifications due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- record a qualification evaluation — create and edit form — pattern: create and edit form
- random test selection and results — worklist — pattern: worklist
- contractor qualification check — object page — pattern: object page

Models: `common.compliance.credential`, `business.humanResources`; missing *coveredTask*, *operatorQualification*,
*qualificationEvaluation*, *drugTestSelection* (sensitive), *drugTestResult* (sensitive).

### +gasEmergency
Gas emergencies and damage prevention: odor and emergency calls with response times, the crew sent and what it found,
locate tickets marked before digging, excavation damages with their cause, incident reports to PHMSA and the state, and
the public awareness program's mailings to customers, excavators and officials. Users: `gasUtility`.
- odor and emergency calls — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- emergency response times by month — report — pattern: report
- locate tickets before digging — worklist — pattern: worklist
- excavation damages and incidents — list report — pattern: list report
- public awareness mailings — list report — pattern: list report

Models: `business.support`, `common.place`, `business.workEffort`; missing *odorCall*, *locateTicket*,
*excavationDamage*, *pipelineIncident*, *awarenessMailing*.

### +gasSupply
Buying the gas: supply contracts with the marketer and the pipeline it comes through, monthly nominations and city gate
volumes, gas bought against gas sold with lost and unaccounted-for gas, storage, and the purchased gas adjustment that
passes cost into rates. Users: `gasUtility`.
- gas supply contracts — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- nominations by month — transaction entry — pattern: transaction entry
- city gate volumes against sales — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- lost and unaccounted-for gas — report — pattern: report
- purchased gas adjustment — create and edit form — has: `business.pricing.priceSimulator`

Models: `common.agreement`, `science.measurement`, `business.pricing`; missing *gasPurchase*, *nomination*,
*cityGateVolume*, *gasAdjustment*.

### +batchRecords
Batch records under GMP: the master manufacturing record for each product and size, the batch record issued from it with
each step, weighing checked by a second person, in-process checks, yield reconciliation, deviations, and quality's
review and release. Users: `supplementMaker`.
- master manufacturing records — library — has: `universal.screen.recordTable` over `common.document.document`
- batch step with weigh and verify — mobile task — pattern: mobile task
- batches awaiting quality release — worklist — has: `universal.rule.approvalInbox`
- batch yield reconciliation — report — pattern: report
- batch deviations — kanban — has: `universal.screen.recordBoard` over `industry.manufacturing.qualityInspection.nonconformance`
- completed batch record — document view — pattern: document view

Models: `manufacturing.productionRun`, `manufacturing.qualityInspection`, `common.document`; missing *masterRecord*,
*batchRecord*, *batchStep*, *weighVerification*, *yieldReconciliation*, *deviation*.

### +specTesting
Specifications and the tests against them: a specification for each component and finished product, identity testing of
every incoming dietary ingredient, supplier certificates of analysis checked against the specification, finished product
tests at outside labs, stability pulls on schedule, and retained samples kept past expiry. Users: `supplementMaker`.
- specifications by material and product — list report — pattern: list report
- incoming identity test — create and edit form — pattern: create and edit form
- results against specification — list report — has: `universal.screen.recordTable` over `science.assay.well`
- stability pulls due — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- retained samples by lot — list report — pattern: list report

Models: `science.sample`, `science.assay`, `business.procurement`; missing *specification*, *identityTest*,
*supplierCoa*, *stabilityStudy*, *stabilityPull*, *retainSample*.

### +gmpRooms
Rooms and equipment fit for production: room and equipment status (clean, in use, dirty), cleaning logs with the next
allowed use, line clearance before each batch, environmental monitoring of air and surfaces, temperature and humidity by
room, and excursions investigated. Users: `supplementMaker`.
- rooms and equipment by status — overview — has: `universal.screen.recordCards` over `common.place.place`
- cleaning log and line clearance — checklist — pattern: checklist
- environmental monitoring results — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- temperature and humidity by room — list report — has: `universal.screen.recordTable` over `science.measurement.reading`
- room excursions to investigate — worklist — pattern: worklist

Models: `common.place`, `common.asset`, `science.measurement`; missing *roomStatus*, *cleaningLog*, *lineClearance*,
*envMonitoringResult*, *excursion*.

### +gmpRegulatory
What FDA expects beyond the plant floor: facility registration and its renewal, drug listings and labels,
structure-function claim notifications, consumer complaints that may be adverse events with the serious ones reported
within 15 business days, FDA inspections with 483 observations and responses, and recalls. Users: `supplementMaker`.
- registrations and listings due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- label and claim review — worklist — has: `universal.rule.approvalInbox`
- adverse event reports — worklist — pattern: worklist
- inspection observations and responses — list report — has: `universal.screen.recordTable` over `industry.publicSector.inspection.violation`
- recall with its affected lots — object page — pattern: object page

Models: `common.document`, `industry.publicSector.inspection`; missing *facilityRegistration*, *drugListing*,
*claimNotification*, *adverseEventReport* (sensitive), *inspectionObservation*, *recall*.

### +bottlingLines
The filling line by run: the run against its work order, fill level, cap torque, carbonation and seal checks on their
intervals, date codes, rejects and downtime by cause, changeovers between flavours and sizes with their rinse steps, and
line efficiency by shift. Users: `beverageBottler`, `waterIceCompany`.
- filling lines and runs today — overview — has: `universal.screen.recordBoard` over `industry.manufacturing.productionRun.productionRun`
- in-line fill and carbonation checks — transaction entry — has: `universal.screen.recordTable` over `science.measurement.reading`
- downtime and rejects by cause — analytical list — pattern: analytical list
- flavour changeover checklist — checklist — pattern: checklist
- line efficiency by shift — report — pattern: report

Models: `manufacturing.productionRun`, `manufacturing.workCenter`, `science.measurement`; missing *lineRun*,
*fillCheck*, *downtimeEvent*, *changeover*.

### +sourceWater
The water itself: springs and wells with their source protection, source water tests on the schedule bottled water rules
set, treatment steps (filtration, reverse osmosis, ozone, UV) with their readings, finished water tests, and the annual
chemical, radiological and microbial testing. Users: `beverageBottler`, `waterIceCompany`.
- springs and wells with protection areas — map — has: `universal.screen.recordMap` over `common.place.place`
- source and finished water tests — list report — has: `universal.screen.recordTable` over `science.assay.well`
- treatment readings by step — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- water testing schedule — calendar — pattern: calendar
- bottled water quality report — document view — has: `universal.docs.report`

Models: `common.place`, `science.sample`, `science.assay`, `science.measurement`; missing *waterSource*,
*sourceWaterTest*, *treatmentReading*, *testingSchedule*.

### +syrupRoom
Syrups and blends before the line: sugar and concentrate received by lot, syrup batches made from the formula and scaled
to the tank, Brix and acidity checked against the target, blend tanks and their cleaning, and each syrup lot handed to a
run. Users: `beverageBottler`.
- syrup batch ticket — transaction entry — pattern: transaction entry
- brix and acidity against target — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- blend tanks and their status — overview — pattern: overview
- blend tank cleaning log — checklist — pattern: checklist
- syrup lots by filling run — list report — pattern: list report

Models: `manufacturing.productionRun`, `business.inventory`, `science.measurement`; missing *syrupBatch*, *brixReading*,
*blendTank*, *tankCleaning*.

### +beverageRoutes
Direct store delivery: routes to stores, offices and homes, presell orders taken by the rep, the driver's handheld for
delivery, returns and credits, empties and deposits on returnable bottles and jugs, coolers and dispensers placed at
accounts, route settlement at day end, and state deposit reports. Users: `beverageBottler`.
- delivery routes and stops — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- presell order at the store — mobile task — pattern: mobile task
- driver delivery with returns and empties — mobile task — pattern: mobile task
- route settlement at day end — transaction entry — pattern: transaction entry
- coolers and dispensers at accounts — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- container deposit report by state — report — pattern: report

Models: `business.order`, `business.shipment`, `common.asset`, `business.payment`; missing *deliveryRoute*,
*presellOrder*, *routeSettlement*, *containerDeposit*, *coolerPlacement*.

### +greenCoffee
Green coffee bought and held: contracts with importers by origin, lot and price, offer and pre-shipment samples cupped
and scored, lots arriving at the warehouse and released by the bag, moisture and density on arrival, and the landed cost
per pound. Users: `coffeeRoaster`.
- green lots by origin and warehouse — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- importer contracts and positions — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- cupping session with scores — transaction entry — pattern: transaction entry
- green coffee warehouse releases — worklist — pattern: worklist
- landed cost per pound by lot — report — pattern: report

Models: `business.inventory`, `business.procurement`, `common.agreement`; missing *greenLot*, *greenContract*,
*coffeeSample*, *cuppingScore*, *warehouseRelease*.

### +roastProfiles
Roasting by the profile: a profile per coffee and roast level, each batch logged with green weight in, roasted weight
out, charge and drop temperatures and development time, roast curves imported from the roaster's logging software, and
production cupping that approves or rejects the batch. Users: `coffeeRoaster`.
- roast profiles by coffee — library — pattern: library
- roast curve against its profile — analytical list — has: `universal.composed.roastCurve`
- batch log at the roaster — transaction entry — pattern: transaction entry
- production cupping and approval — worklist — has: `universal.rule.approvalInbox`
- weight loss by coffee — report — pattern: report

Models: `manufacturing.productionRun`, `science.measurement`; missing *roastProfile*, *roastBatch*, *roastCurve*,
*productionCupping*.

### +roastSchedule
What to roast today: the roast plan from wholesale orders, subscriptions and web orders against roasted stock, batches
sized to the roaster, blends, bagging by size with roast date labels, and packed stock by freshness. Users:
`coffeeRoaster`.
- roast plan from orders and subscriptions — worklist — pattern: worklist
- roast day by roaster — calendar — pattern: calendar
- bagging run with roast date labels — mobile task — has: `common.asset.labelPrint`
- packed coffee by roast date — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- blends and their components — object page — has: `universal.screen.recordTree` over `business.product.component`

Models: `manufacturing.productionRun`, `business.order`, `business.subscription`, `business.inventory`; missing
*roastPlan*, *packRun*, *roastDateLabel*.

### +cafeAccounts
The cafes a roaster supplies: accounts with their standing orders and pricing, espresso machines and grinders loaned or
leased to them, barista training sessions, service visits for the equipment, and volume by account against the equipment
agreement. Users: `coffeeRoaster`.
- cafe account with volume and orders — object page — has: `business.customerRelationship.customerOverview`
- espresso equipment loaned to accounts — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- service visit for an espresso machine — mobile task — pattern: mobile task
- barista training sessions — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- volume against equipment agreements — analytical list — pattern: analytical list

Models: `business.customerRelationship`, `common.asset`, `common.agreement`; missing *cafeEquipmentLoan*,
*equipmentServiceVisit*, *baristaTraining*.

### +lossIntake
The emergency line: first notice of loss taken around the clock with the cause, affected rooms, policy and carrier,
assignments from insurer and third-party administrator programs with their response time rules, the on-call crew
dispatched, and the work authorization signed at the door. Users: `restorationContractor`.
- first notice of loss call — wizard — has: `universal.composed.wizard`
- new losses by response deadline — worklist — pattern: worklist
- on-call crew rotation — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- crews dispatched to losses — map — pattern: map
- work authorization at the door — mobile task — has: `common.agreement.signaturePanel`

Models: `business.customerRelationship`, `industry.insurance.claim`, `common.agreement`; missing *lossAssignment*,
*programRule*, *workAuthorization*, *onCallShift*.

### +dryingLogs
Drying a structure to standard: drying chambers by room, moisture readings on each mapped point every day until it
reaches the dry standard, temperature and humidity inside and out, dehumidifiers and air movers placed and removed with
the days each ran for billing, and the drying report for the adjuster. Users: `restorationContractor`.
- moisture map of the affected rooms — drawing — has: `universal.composed.siteMarks`
- daily readings by drying chamber — transaction entry — has: `universal.screen.recordTable` over `science.measurement.reading`
- drying progress against the dry standard — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- drying equipment placed by job — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- drying report for the adjuster — document view — has: `universal.docs.report`

Models: `science.measurement`, `common.asset`, `common.place`; missing *dryingChamber*, *moisturePoint*,
*moistureReading*, *equipmentPlacement*.

### +restorationClaims
Getting paid by the insurer: the estimate in the carrier's line item format, photos and the drying report attached,
supplements for hidden damage, the adjuster's approvals and reductions, the deductible collected from the owner,
certificates of completion, and payment checks with mortgage company endorsements. Users: `restorationContractor`,
`roofer`.
- claims by carrier and stage — kanban — has: `business.customerRelationship.pipelineBoard`
- claim with estimate and photos — object page — pattern: object page
- supplements awaiting the adjuster — worklist — has: `universal.rule.approvalInbox`
- certificate of completion — document view — has: `common.agreement.signaturePanel`
- claim receivables by carrier — analytical list — has: `business.invoice.agingChart`

Models: `industry.insurance.claim`, `business.invoice`, `common.media`; missing *claimEstimate*, *claimSupplement*,
*deductibleCollection*, *completionCertificate*, *mortgageEndorsement*.

### +contentsPackout
Contents moved out and back: every item inventoried with photos by room, packed in numbered boxes, cleaned or restored,
stored at the warehouse, the total loss list priced for the adjuster, and the pack-back to the owner. Users:
`restorationContractor`.
- inventory contents by room with photos — mobile task — pattern: mobile task
- packout boxes and storage locations — list report — pattern: list report
- contents being cleaned — kanban — has: `business.workEffort.taskBoard`
- priced total loss list — report — pattern: report
- pack-back checklist — checklist — pattern: checklist

Models: `business.inventory`, `common.media`, `common.place`; missing *contentsItem*, *packoutBox*, *contentsCleaning*,
*totalLossItem*.

### +moldRemediation
Mold work by protocol: the assessor's protocol, containment and negative air set up and checked, removal by area, the
daily log, and the clearance testing or post-remediation verification that closes the job, with the assessor and
remediator licences a state requires kept apart. Users: `restorationContractor`.
- remediation protocol by area — object page — pattern: object page
- containment setup and checks — checklist — pattern: checklist
- daily remediation log — transaction entry — pattern: transaction entry
- clearance test results — list report — has: `universal.screen.recordTable` over `science.assay.well`
- mold assessor and remediator licences — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`

Models: `science.sample`, `science.assay`, `common.compliance.credential`; missing *moldProtocol*, *containmentCheck*,
*remediationLog*, *clearanceTest*.

### +poolDesigns
Selling a pool by its design: the site measured with setbacks, easements and access, the pool's shape, depths and
features drawn on the plan, options priced from the builder's list (spa, water features, lighting, decking, automation),
the proposal with financing, and the signed contract. Users: `poolBuilder`.
- pool drawn on the site plan — drawing — has: `universal.composed.poolPlan`
- site visit with measurements and photos — mobile task — pattern: mobile task
- pool options priced — create and edit form — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- pool proposal with financing — document view — pattern: document view
- signed pool contract — document view — has: `common.agreement.signaturePanel`

Models: `business.pricing`, `common.agreement`, `common.media`, `construction.site`; missing *poolDesign*, *poolOption*,
*siteMeasurement*, *poolProposal*.

### +poolBuilds
Building the pool by phase: layout, excavation, steel, plumbing and electrical, shotcrete or shell set, tile and coping,
decking, equipment set, and plaster or liner, each phase scheduled with its sub or crew, the inspections that gate the
next phase, phase photos shared with the owner, and the draw billed when a phase is done. Users: `poolBuilder`.
- pool builds by phase — kanban — has: `business.workEffort.taskBoard`
- phase schedule across builds — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- phase completion with photos — mobile task — has: `common.media.uploader`
- inspections that gate the next phase — worklist — pattern: worklist
- owner's pool build page — object page — pattern: object page

Models: `business.project`, `construction.site`, `construction.inspection`, `common.media`; missing *buildPhase*,
*phaseInspection*, *phasePhoto*.

### +poolStartups
Handing the pool over: the startup with fill, brushing and chemistry over the first weeks, the owner's orientation on
equipment and safety, barrier, drain cover and alarm checks, warranty registration for the shell and equipment, warranty
claims, and the hand-off to a service plan. Users: `poolBuilder`.
- startup visits over the first weeks — calendar — pattern: calendar
- startup chemistry by visit — transaction entry — has: `universal.screen.recordTable` over `science.measurement.reading`
- barrier and drain cover checks — checklist — pattern: checklist
- shell and equipment warranties and claims — list report — pattern: list report
- hand-off to a service plan — create and edit form — pattern: create and edit form

Models: `science.measurement`, `common.agreement`, `business.subscription`; missing *startupVisit*, *barrierCheck*,
*poolWarranty*, *poolWarrantyClaim*.

### +csaShares
Selling the season ahead as CSA shares: share types (full, half, fruit, an egg add-on) with their prices and payment
plans, members signed up for a pickup site and day, the weekly box planned from what is ready in the field, holds and
swaps for vacation weeks, and the pickup checklist at each site. Users: `produceFarm`.
- share types and season prices — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- members by pickup site and day — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- weekly box planned from the harvest — transaction entry — pattern: transaction entry
- vacation holds and share swaps — worklist — pattern: worklist
- pickup checklist at the site — checklist — pattern: checklist

Models: `business.subscription`, `business.pricing`, `agriculture.crop`; missing *csaShare*, *pickupSite*,
*shareWeekBox*, *shareHold*.

### +produceSafety
The FSMA Produce Safety Rule's records: agricultural water sources tested and assessed, worker hygiene and food safety
training, toilets and handwash stations checked, harvest bins, tools and the pack shed cleaned and sanitized, animal
intrusion seen in a field, biological soil amendments with their application intervals, and cooler temperatures, ready
for the state inspector or a GAP audit. Users: `produceFarm`, `agritourismFarm`.
- agricultural water sources and test results — list report — has: `universal.screen.recordTable` over `science.assay.well`
- pack shed cleaning and sanitizing log — checklist — pattern: checklist
- animal intrusion seen in a field — mobile task — pattern: mobile task
- worker food safety training — list report — pattern: list report
- produce cooler temperatures — transaction entry — has: `universal.screen.recordTable` over `science.measurement.reading`
- GAP audit binder — document view — has: `universal.screen.recordTable` over `common.document.document`

Models: `science.sample`, `science.assay`, `science.measurement`, `common.compliance.credential`; missing *waterSource*,
*waterAssessment*, *sanitationLog*, *intrusionSighting*, *soilAmendmentRecord*.

### +greenhouseCrops
Growing to a ready date: crops scheduled back from the week they must ship, with sow, stick, transplant and spacing
dates; plugs and liners ordered from propagators; bench and floor space booked by week; growth regulator and pinch
treatments; house climate readings; and the weekly availability made from what is finishing. Users: `greenhouseNursery`.
- crop schedule back from the ship week — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- bench space booked by week — overview — has: `universal.screen.recordCards` over `common.place.place`
- plug and liner orders from propagators — list report — pattern: list report
- house temperature and humidity — report — has: `universal.screen.recordTable` over `science.measurement.reading`
- weekly availability list — list report — pattern: list report
- pinch, spacing and growth regulator tasks — checklist — pattern: checklist

Models: `agriculture.crop`, `common.place`, `science.measurement`, `business.procurement`; missing *plantLot*,
*cropSchedule*, *benchBooking*, *youngPlantOrder*, *availabilityList*.

### +nurseryShipping
Plants leaving the nursery: the state nursery licence and its yearly inspection, quarantine rules by destination state
checked on each order (Japanese beetle, boxwood blight, fire ant), phytosanitary and plant health certificates, orders
pulled and tagged with care labels, trucks loaded with shipping carts, and the carts and racks each customer owes back.
Users: `greenhouseNursery`.
- nursery licence and inspections — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- quarantine check by destination state — worklist — has: `universal.rule.approvalInbox`
- plant health certificate for a shipment — document view — pattern: document view
- orders to pull and tag — mobile task — pattern: mobile task
- truck loads by route and day — calendar — pattern: calendar
- shipping carts owed by customer — list report — has: `universal.screen.recordTable` over `common.asset.asset`

Models: `business.shipment`, `common.asset`, `common.compliance.credential`; missing *phytoCertificate*,
*quarantineRule*, *shippingCart*, *cartBalance*.

### +millQuotas
Selling wood to the mills: each mill's price sheet by product and specification (sawlogs, pulpwood, chips, poles),
weekly quotas and mills on wood restriction, loads routed to the best paying mill within haul distance, mill settlement
statements matched to the logger's tickets, and haul rates per ton by distance. Users: `logging`.
- mill price sheets by product — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- weekly quotas and restrictions by mill — calendar — pattern: calendar
- loads delivered against quota — analytical list — pattern: analytical list
- mill settlement matched to tickets — worklist — pattern: worklist
- haul rates by distance — list report — pattern: list report

Models: `business.pricing`, `business.invoice`, `common.place`; missing *millPriceSheet*, *millQuota*, *millSettlement*,
*haulRate*.

### +harvestNotices
The rules a harvest must meet: harvest notices and permits filed with the state forester or county, streamside
management zones and stream crossings on the tract map, best management practice inspections during and after the job,
trained logger credentials (SFI, Master Logger) for each crew, and the certified wood claims a mill asks for. Users:
`logging`.
- harvest notices filed by tract — list report — has: `universal.screen.recordTable` over `industry.publicSector.permit.permitApplication`
- streamside zones and stream crossings — map — has: `universal.screen.recordMap` over `common.place.place`
- BMP inspection on the tract — mobile task — pattern: mobile task
- trained logger credentials by crew — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- certified wood claims by load — report — pattern: report

Models: `common.place`, `industry.publicSector.permit`, `common.compliance.credential`; missing *harvestNotice*,
*bmpInspection*, *streamsideZone*, *certifiedWoodClaim*.

### +eggSafety
The FDA Egg Safety Rule for flocks of 3,000 hens or more: the written Salmonella Enteritidis prevention plan, chicks
from monitored breeders, rodent and fly control by house, environmental swabs at 40 to 45 weeks and after a molt with
egg tests when one is positive, cleaning and disinfection between flocks, eggs held at 45 °F, and the NPIP status and
state egg licence. Users: `poultryFarm`.
- SE prevention plan — document view — has: `common.document.editor`
- environmental swabs and egg tests by house — list report — has: `universal.screen.recordTable` over `science.assay.well`
- rodent and fly monitoring by house — transaction entry — pattern: transaction entry
- egg cooler temperatures — transaction entry — has: `universal.screen.recordTable` over `science.measurement.reading`
- house cleanout between flocks — checklist — pattern: checklist
- NPIP status and egg licences — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`

Models: `science.sample`, `science.assay`, `science.measurement`, `common.compliance.credential`; missing
*sePreventionPlan*, *environmentalSwab*, *pestMonitoring*, *flockCleanout*.

### +eggPacking
Eggs from the house to the case: daily collection by house, washing, candling and grading by size and grade, pack and
sell-by dates on cartons, case labels with the lot, checks and loss by flock, and graded eggs by customer. Users:
`poultryFarm`.
- daily egg collection by house — transaction entry — pattern: transaction entry
- grading run by size and grade — transaction entry — pattern: transaction entry
- pack lots with carton dates — list report — pattern: list report
- case label for a lot — document view — pattern: document view
- checks and loss by flock — analytical list — pattern: analytical list

Models: `business.inventory`, `agriculture.livestock`; missing *eggCollection*, *eggGradeLot*, *packLot*, *caseLabel*.

### +poultryProcessing
Meat birds processed for sale: processing days booked on the farm or at a USDA or state plant, birds counted against the
federal exemption limits (1,000 or 20,000 birds a year), dressed weights and cuts by batch, freezer stock by cut, and
preorders for whole birds and cuts filled from a batch. Users: `poultryFarm`.
- processing days booked — calendar — pattern: calendar
- birds counted against the exemption limit — report — pattern: report
- dressed weights and cuts by batch — transaction entry — pattern: transaction entry
- freezer stock by cut — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- preorders filled from a batch — worklist — pattern: worklist

Models: `agriculture.livestock`, `business.inventory`, `business.order`; missing *processingBatch*, *exemptionTally*,
*dressedWeight*.

### +flcCompliance
The rules a farm labor contractor works under: the federal MSPA certificate and state licences with their surety bond,
each vehicle and driver authorized to carry workers with insurance and inspections, the disclosure of terms each worker
receives in their language, field sanitation units placed and serviced, heat illness and pesticide safety (WPS) training
by worker, and the records a Wage and Hour investigator asks for. Users: `farmLaborContractor`.
- contractor certificate, licences and bond — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- vehicles and drivers authorized to carry workers — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- worker disclosures by language — document view — has: `common.agreement.signaturePanel`
- field sanitation units placed and serviced — map — has: `universal.screen.recordMap` over `common.place.place`
- heat illness and pesticide safety training by worker — list report — pattern: list report
- training and authorizations due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`

Models: `common.compliance.credential`, `common.asset`, `common.agreement`; missing *contractorRegistration*,
*vehicleAuthorization*, *workerDisclosure* (sensitive), *sanitationUnit*, *wpsTraining*.

### +crewPayBill
Piece-rate pay and grower bills: tickets turned into pay at the piece or hourly rate, the makeup to minimum wage or the
H-2A adverse effect wage rate, paid rest and recovery time, the three-fourths guarantee across a contract, wage
statements in the worker's language, and for a contractor the bill to each grower at the rate plus its commission.
Users: `farmLaborContractor`, `produceFarm`.
- piece-rate tickets to pay by crew — worklist — pattern: worklist
- minimum wage and AEWR makeup — report — pattern: report
- three-fourths guarantee by contract — analytical list — pattern: analytical list
- wage statement by worker — document view — pattern: document view
- grower bill from tickets — document view — has: `business.invoice.printableInvoice`

Models: `business.workEffort`, `business.invoice`; missing *pieceRateTicket*, *wageMakeup*, *guaranteeTally*,
*wageStatement* (sensitive).

### +tradeLicences
Who may do the work: each worker's state licence or certification (journeyman and master electrician, NICET levels,
sprinkler fitter, extinguisher technician), continuing education hours toward renewal, apprentices' hours logged by work
type toward their exam, the apprentice-to-journeyman ratio checked on each crew, and the qualifier who holds the company
licence. Users: `electrician`, `fireProtection`.
- licences and certifications by worker — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- renewals and CE hours due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- apprentice hours by work type — transaction entry — has: `business.workEffort.timesheet`
- apprentice ratio check by crew — worklist — pattern: worklist
- company licence and its qualifier — object page — pattern: object page

Models: `common.compliance.credential`, `business.humanResources.partySkill`, `business.workEffort.timeEntry`; missing
*tradeLicence* (sensitive), *ceCredit*, *apprenticeHours*, *crewRatio*.

### +sprinklerDesign
Designing a sprinkler system for approval: the water supply flow test, the hazard classification of each area, the
layout drawn on the building plan, hydraulic calculations that prove the supply meets the demand, and shop drawings with
calculations sent to the fire authority and the insurer for plan review, revised until approved. Users:
`fireProtection`.
- water supply flow test — create and edit form — pattern: create and edit form
- hazard classification by area — list report — pattern: list report
- sprinkler layout on the building plan — drawing — has: `universal.composed.sprinklerLayout`
- hydraulic calculation report — report — pattern: report
- plan review submissions and comments — kanban — has: `universal.status.statusBoard`

Models: `common.document`, `industry.publicSector.permit`; missing *flowTest*, *hazardArea*, *sprinklerLayout*,
*hydraulicCalc*, *planReview*.

### +fireImpairments
Systems out of service: an impairment logged when a sprinkler, standpipe or alarm system is shut down, the fire
authority, the insurer and the owner notified, a fire watch posted with its rounds, the system restored and tested, and
the notices closed. Users: `fireProtection`.
- open impairments by site — worklist — pattern: worklist
- impairment notice to the authority and insurer — document view — pattern: document view
- fire watch rounds — mobile task — pattern: mobile task
- restore and test checklist — checklist — pattern: checklist
- impairment history by system — list report — pattern: list report

Models: `common.asset`, `common.place`; missing *impairment*, *impairmentNotice*, *fireWatchRound*.

### +roofMeasure
From the roof to the material order: the aerial or drone measurement report with facets, pitch, squares and waste, the
roof drawn with its penetrations and flashing, the material list for the chosen system (shingles, underlayment, drip
edge, vents), the supplier order with rooftop delivery, and the dumpster for the tear-off. Users: `roofer`.
- aerial measurement reports — library — has: `universal.screen.recordTable` over `common.document.document`
- roof diagram with facets and pitch — drawing — has: `universal.composed.roofPlan`
- material list for the roof system — transaction entry — pattern: transaction entry
- supplier orders with rooftop delivery — list report — pattern: list report
- dumpster drops by job — calendar — pattern: calendar

Models: `common.media`, `business.procurement`; missing *roofMeasurement*, *roofFacet*, *materialOrder*, *dumpsterDrop*.

### +stormCanvass
Working a storm: hail and wind swaths on the map, territories assigned to canvassers, doors knocked with the result,
free roof inspections booked, signed contingency agreements with the state's cancellation notice, and each rep's
commission from the jobs that close. Users: `roofer`.
- hail swath and canvass territories — map — has: `universal.screen.recordMap` over `common.place.place`
- door knock results — mobile task — pattern: mobile task
- roof inspections booked — calendar — pattern: calendar
- signed contingency agreements — document view — has: `common.agreement.signaturePanel`
- rep commissions by job — report — pattern: report

Models: `common.place`, `common.agreement`, `business.customerRelationship`; missing *stormEvent*, *canvassTerritory*,
*doorKnock*, *contingencyAgreement*, *repCommission*.

### +roofWarranties
Standing behind the roof: the manufacturer's system warranty registered after the final inspection, the company's
workmanship warranty, leak calls under warranty with their repairs, and yearly maintenance inspections for commercial
roofs. Users: `roofer`.
- roof warranties registered by job — list report — pattern: list report
- manufacturer warranty registration — create and edit form — pattern: create and edit form
- leak calls under warranty — worklist — pattern: worklist
- commercial roof inspections due — calendar — pattern: calendar
- roof inspection with photos — mobile task — has: `common.media.uploader`

Models: `common.agreement`, `common.media`; missing *roofWarranty*, *leakCall*, *roofInspection*.

### +printStorefronts
Branded ordering for business clients: a storefront per company with its approved items and templates, business cards
and forms filled in by employees on a locked template, a manager's approval, orders by cost center, and printed items
kept in stock for the client and released on order. Users: `printShop`.
- storefronts by client — list report — pattern: list report
- approved items and templates — gallery — has: `business.product.catalogGrid`
- business card on a locked template — create and edit form — pattern: create and edit form
- orders waiting for a manager's approval — worklist — has: `universal.rule.approvalInbox`
- print spend by cost center — analytical list — pattern: analytical list
- client-owned stock released on order — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`

Models: `business.product`, `business.order`, `business.inventory`; missing *storefront*, *printTemplate*,
*costCenterOrder*.

### +mailingServices
Mailing what was printed: mailing lists received and cleaned (address correction, duplicates, change of address), postal
presort for the best rate, Every Door Direct Mail carrier routes, postage the client deposits before the drop, and the
postal statement for each mailing. Users: `printShop`.
- mailing lists received and cleaned — create and edit form — has: `universal.collection.importExport`
- EDDM carrier routes — map — has: `universal.screen.recordMap` over `common.place.place`
- postage deposits by client — list report — pattern: list report
- mail drops by date — calendar — pattern: calendar
- postal statement for a mailing — document view — pattern: document view

Models: `business.order`, `business.payment`, `common.place`; missing *mailingList* (sensitive), *presortRun*,
*postageDeposit*, *postalStatement*.

### +cosmeticCompliance
The rules for what a maker sells: the MoCRA facility registration and product listings, safety substantiation for each
cosmetic, adverse event reports kept and serious ones sent to FDA within 15 business days, labels checked (ingredients
in descending order, net quantity, warnings, the candle fire safety label), and which products are true soap and exempt.
Users: `smallBatchMaker`.
- facility registration and product listings — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- safety substantiation by product — object page — pattern: object page
- adverse event reports — worklist — pattern: worklist
- label check against the rules — checklist — pattern: checklist
- products classed as soap, cosmetic or candle — list report — pattern: list report

Models: `business.product`, `common.compliance.credential`, `science.chemistry.compound`; missing *productListing*,
*safetySubstantiation*, *adverseEventReport* (sensitive), *labelCheck*.

### +craftMarkets
Selling at markets and craft fairs: applications with their deadlines and booth fees, the stock packed for each show,
sales at the booth, and each market's fees and travel against its sales. Users: `smallBatchMaker`, `mapleHoneyProducer`.
- market and craft fair applications — list report — pattern: list report
- shows on the calendar — calendar — pattern: calendar
- stock packed for a show — checklist — pattern: checklist
- profit by market — analytical list — pattern: analytical list

Models: `business.inventory`, `business.order`; missing *craftMarket*, *marketApplication*, *showPacking*.

### +silicaControl
Respirable crystalline silica under the OSHA and MSHA rules: the written exposure control plan, wet cutting and dust
collection checked each shift, air monitoring by worker and task against the action level and the limit, respirators
fitted and tested, and medical exams for workers above the action level. Users: `countertopFabricator`,
`aggregateQuarry`.
- silica exposure control plan — document view — has: `common.document.editor`
- air monitoring results by task — list report — has: `universal.screen.recordTable` over `science.assay.well`
- wet methods and dust collection checks — checklist — pattern: checklist
- respirator fit tests — list report — pattern: list report
- silica medical exams due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`

Models: `science.sample`, `science.assay`, `common.compliance.credential`; missing *exposureControlPlan*,
*silicaSample*, *respiratorFitTest*, *silicaMedicalExam* (sensitive).

### +aggregateTesting
Stone that meets its specification: gradation tests by sieve for each product, the DOT source approval and quality
control plan, stockpile tonnage from drone or ground surveys against the book, and test certificates sent to customers
on public jobs. Users: `aggregateQuarry`.
- gradation tests by product — list report — has: `universal.screen.recordTable` over `science.assay.well`
- gradation against the specification band — report — pattern: report
- DOT source approval and QC plan — document view — has: `universal.screen.recordTable` over `common.document.document`
- stockpile surveys against the book — analytical list — pattern: analytical list
- test certificates for a job — document view — pattern: document view

Models: `science.sample`, `science.assay`, `business.inventory`; missing *gradationTest*, *stockpileSurvey*,
*sourceApproval*.

### +pickYourOwn
Pick-your-own fields and orchards: which crops are ripe and which rows are open each day, the picking report posted for
customers, containers handed out and weighed out at the stand with the price per pound or per container, and the
pounds picked by row against what was left. Users: `agritourismFarm`.
- open rows and ripe crops by day — calendar — pattern: calendar
- picking report for the website — create and edit form — pattern: create and edit form
- weigh-out at the picking stand — transaction entry — pattern: transaction entry
- u-pick prices by crop and container — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- pounds picked by row and day — analytical list — pattern: analytical list

Models: `agriculture.field`, `agriculture.crop`, `industry.retail.pointOfSale`; missing *upickField*, *pickingDay*,
*weighOut*.

### +farmAttractions
The attractions on a farm: the corn maze, hayrides, petting barn, jumping pillow and slides, with the maze design, the
opening inspection of wagons, hitches, tractors and play equipment each day, handwash checks at the animal contact
areas, the agritourism warning signs posted where the law asks, and lost guests and weather closures logged. Users:
`agritourismFarm`.
- corn maze design and its paths — drawing — has: `universal.composed.routeLine`
- attractions open today and their capacity — overview — pattern: overview
- opening inspection of wagons and play equipment — checklist — pattern: checklist
- animal contact areas and handwash checks — mobile task — pattern: mobile task
- incidents, lost guests and weather closures — list report — pattern: list report
- warning signs posted by location — map — has: `universal.screen.recordMap` over `common.place.place`

Models: `common.asset`, `common.place`, `agriculture.livestock`; missing *mazeDesign*, *attractionInspection*,
*animalContactStation*.

### +farmEvents
Weddings, farm dinners and private events in the barn or orchard: dates held and contracted, packages with guest
counts, tables and tents, the approved caterers and vendors, deposits and the balance, the event's setup and timeline,
and the assembly or tent permit an event needs. Users: `agritourismFarm`.
- event dates held and booked — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- event inquiries to contracts — kanban — has: `business.customerRelationship.pipelineBoard`
- event contract and signature — document view — has: `common.agreement.signaturePanel`
- approved caterers and vendors — list report — pattern: list report
- deposits and balances due — worklist — pattern: worklist
- event day setup and timeline — checklist — pattern: checklist

Models: `common.event`, `common.agreement`, `business.invoice`; missing *farmEventBooking*, *eventPackage*.

### +farmFestivals
Festival weekends in the fall and spring: gate counts by hour, parking fields and their fill, shuttles, food and craft
vendors with their booth fees, staff and volunteers per shift, and each day's takings against the weather. Users:
`agritourismFarm`.
- festival days with weather and gate counts — report — pattern: report
- parking fields and their fill — map — has: `universal.screen.recordMap` over `common.place.place`
- food and craft vendor booths and fees — list report — pattern: list report
- shifts per festival day — calendar — pattern: calendar
- takings by day against the weather — analytical list — pattern: analytical list

Models: `common.event`, `common.place`, `industry.retail.pointOfSale`; missing *festivalDay*, *parkingField*,
*vendorBooth*.

### +horseBoarding
Boarding horses for their owners: stalls and paddocks on a barn plan, board types (full, partial, pasture, self-care),
the board contract with its release and care terms, monthly board billed with extras such as blanketing, holding for
the vet or farrier, supplements and shavings, and the waitlist for stalls. Users: `equestrianCenter`.
- stalls and paddocks on the barn plan — map — has: `universal.screen.recordCards` over `common.place.place`
- boarders and their horses — list report — pattern: list report
- board contract and release — document view — has: `common.agreement.signaturePanel`
- extras charged to a boarder this month — transaction entry — pattern: transaction entry
- monthly board invoices — list report — has: `business.invoice.invoicesList`
- stall waitlist — worklist — pattern: worklist

Models: `common.place`, `common.agreement`, `business.invoice`, `business.subscription`; missing *stall*,
*boardContract*, *boardExtra*.

### +horseCare
Each horse's care: the feed chart by stall posted in the feed room, turnout groups and paddock rotation, farrier and vet
visits with their charges passed to owners, vaccines and deworming on schedule, negative Coggins tests and health
certificates for horses arriving or travelling, and injuries and lameness noted by staff. Users: `equestrianCenter`.
- horse record with owner, vet and farrier — object page — pattern: object page
- feed chart by stall — report — pattern: report
- turnout groups and paddocks — kanban — pattern: kanban
- farrier and vet visits — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- vaccines, deworming and Coggins due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- daily barn check and injuries — mobile task — pattern: mobile task

Models: `agriculture.livestock`, `common.event`, `science.measurement`; missing *horse*, *feedChart*, *farrierVisit*,
*vaccination*, *cogginsTest*.

### +lessonHorses
The school horses that carry the lessons: which horse each rider gets, rides and hours per horse per day and week
against its limit, days off, soundness notes and retirement, and lease horses ridden by one student for a monthly fee.
Users: `equestrianCenter`.
- horse assignments for today's lessons — worklist — pattern: worklist
- rides per horse against the weekly limit — analytical list — pattern: analytical list
- riders matched to horses by level — master-detail — pattern: master-detail
- soundness notes and days off — list report — pattern: list report
- half and full leases — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`

Models: `agriculture.livestock`, `business.workEffort`, `common.agreement`; missing *lessonHorseLoad*, *horseLease*.

### +horseTraining
Horses in training and for sale: training horses on a monthly fee with rides logged by the trainer, progress notes and
videos sent to owners, sale horses listed with video and price, prepurchase exams, and the sale commission split with
the owner. Users: `equestrianCenter`.
- horses in training and their trainers — list report — pattern: list report
- training ride logged at the barn — mobile task — pattern: mobile task
- progress videos for owners — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- sale horses with price and video — gallery — pattern: gallery
- sale offers, vet checks and commission — object page — pattern: object page

Models: `agriculture.livestock`, `common.media`, `common.agreement`, `business.invoice`; missing *trainingHorse*,
*trainingRide*, *saleHorse*, *saleCommission*.

### +horseShows
Hosting horse shows and clinics: the prize list with divisions and classes, entries with Coggins and membership numbers
checked, stalls and shavings sold to riders who haul in, the ring schedule and order of go, results and points, prize
money, and the results file sent to USEF or the breed association. Users: `equestrianCenter`.
- prize list of divisions and classes — hierarchy view — has: `universal.hierarchy.tree`
- show entries with the Coggins check — worklist — pattern: worklist
- show stalls sold to haul-ins — list report — pattern: list report
- ring schedule and order of go — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- class results and points — list report — pattern: list report
- prize money and the results file — report — pattern: report

Models: `common.event`, `agriculture.livestock`, `business.invoice`, `business.payment`; missing *horseShow*,
*showClass*, *showEntry*, *showResult*.

### +wellLogs
The record of each well drilled: the permit and its setbacks from septic systems and property lines, the drilling log of
strata by depth, casing and screen set, grout and seal, the static water level and the yield test, the location, and
the completion report filed with the state; old wells plugged with their plugging reports. Users: `wellDriller`.
- wells drilled on a map — map — has: `universal.screen.recordMap` over `common.place.place`
- drilling log of strata by depth — drawing — has: `universal.composed.depthLog`
- casing, grout and yield test — create and edit form — pattern: create and edit form
- completion reports due to the state — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- wells plugged and their reports — list report — pattern: list report

Models: `common.place`, `industry.publicSector.permit`, `science.measurement`; missing *drillingLog*,
*wellCompletionReport*, *casingRecord*, *yieldTest*, *wellPlugging*.

### +pumpService
Pumps and pressure tanks: the pump sized from the well's depth and yield and the house's demand against the pump curve,
the pump and tank set, no-water calls dispatched as emergencies, pull jobs with the pump hoist truck, parts carried on
the truck, and manufacturer warranties claimed. Users: `wellDriller`.
- pump sizing from depth, yield and demand — create and edit form — pattern: create and edit form
- no-water calls — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- pump pull job on site — mobile task — pattern: mobile task
- pumps and tanks installed by well — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- pump warranty claims — list report — pattern: list report

Models: `common.asset`, `business.workEffort`, `business.inventory`; missing *pumpInstall*, *pumpServiceCall*,
*pumpWarrantyClaim*.

### +wellWaterTests
Water tests for a well: the samples a home sale, a lender or a new well needs (coliform bacteria, nitrate, arsenic,
lead), bottles taken to a certified lab with chain of custody, results against the drinking water limits, shock
chlorination and a retest when bacteria show, and treatment equipment quoted from the results. Users: `wellDriller`.
- test orders by reason — list report — pattern: list report
- sample collection and chain of custody — mobile task — pattern: mobile task
- lab results against limits — report — has: `universal.screen.recordTable` over `science.assay.well`
- chlorination and retest follow-ups — worklist — pattern: worklist
- results letter to the owner — document view — has: `universal.docs.letter`

Models: `science.sample`, `science.assay`, `common.place`; missing *waterTestOrder*, *chlorinationVisit*.

### +drillRigs
The drill rigs and their crews: rig hours and feet drilled per day, bits and hammers with their wear, drilling mud,
water and fuel used, rig moves between sites with the support truck, and the daily rig report the driller fills in.
Users: `wellDriller`.
- daily rig report — mobile task — pattern: mobile task
- feet and hours by rig — analytical list — pattern: analytical list
- bits and hammers with their wear — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- rig schedule across jobs — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- rig service history — object page — has: `universal.screen.recordTable` over `common.asset.assetEvent`

Models: `common.asset`, `business.workEffort`, `science.measurement`; missing *rigHours*, *bitWear*, *rigReport*.

### +sugarbush
The sugarbush: stands of maple on a map, taps set by stand, the tubing lines and their vacuum readings, leaks walked and
fixed, sap runs by day with the weather that made them, and the sugar content of the sap. Users: `mapleHoneyProducer`.
- stands and tubing lines on a map — map — has: `universal.screen.recordMap` over `common.place.place`
- taps set by stand this season — list report — pattern: list report
- vacuum readings by mainline — report — has: `universal.screen.recordTotals` over `science.measurement.reading`
- leak walk through a stand — mobile task — pattern: mobile task
- sap runs by day with weather and sugar — analytical list — pattern: analytical list

Models: `agriculture.field`, `science.measurement`, `common.place`; missing *tapSeason*, *tubingLine*, *sapRun*.

### +sugarhouseBoils
The sugarhouse: sap concentrated by reverse osmosis, each boil with its sap in and syrup out, density and grade by the
grading kit, syrup filled into drums or bottles as a lot, drums sold to packers by weight and grade, and the season's
yield per tap. Users: `mapleHoneyProducer`.
- boils by day — list report — pattern: list report
- record a boil with sap in, syrup out and density — transaction entry — pattern: transaction entry
- syrup grade and colour by lot — report — pattern: report
- drums in stock by grade — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- yield per tap by season — analytical list — pattern: analytical list

Models: `manufacturing.productionRun`, `business.inventory`, `science.measurement`; missing *boilBatch*, *syrupGrade*,
*syrupDrum*.

### +apiaryHives
The hives: apiary yards on a map with their state registrations, colonies by yard, inspections of brood, queen and
temperament, mite counts and the varroa treatments applied by label, feeding, splits and swarms caught, and winter
losses. Users: `mapleHoneyProducer`.
- apiary yards on a map — map — has: `universal.screen.recordMap` over `common.place.place`
- colonies by yard — list report — pattern: list report
- hive inspection in the yard — mobile task — pattern: mobile task
- mite counts and treatments — report — has: `universal.screen.recordTable` over `science.measurement.reading`
- winter losses by yard — analytical list — pattern: analytical list
- apiary registrations — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`

Models: `agriculture.livestock`, `common.place`, `science.measurement`; missing *apiaryYard*, *colony*,
*hiveInspection*, *miteCount*, *varroaTreatment*.

### +pollinationContracts
Hives rented to growers for pollination: contracts by crop with the hive count, the strength standard and the price
per hive, the dates moved in and out, hive drops placed in the orchard, strength checks the grower can see, and the
invoice per contract. Users: `mapleHoneyProducer`.
- pollination contracts by crop — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- moves in and out by date — calendar — pattern: calendar
- hive drops in the grower's orchard — map — has: `universal.screen.recordMap` over `common.place.place`
- strength checks for the grower — report — pattern: report
- invoices per contract — list report — has: `business.invoice.invoicesList`

Models: `common.agreement`, `business.invoice`, `common.place`; missing *pollinationContract*, *hiveDrop*,
*strengthCheck*.

### +honeyExtraction
The honey house: supers pulled by yard, extraction runs with the weight and moisture of each lot, honey by floral
source, bottling runs with their lot codes and labels, wax rendered and sold, and bulk drums sold to packers. Users:
`mapleHoneyProducer`.
- supers pulled by yard — list report — pattern: list report
- extraction run with weight and moisture — transaction entry — pattern: transaction entry
- honey lots by floral source — list report — pattern: list report
- bottling run with lot codes — checklist — pattern: checklist
- honey and wax in stock — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`

Models: `manufacturing.productionRun`, `business.inventory`, `science.measurement`; missing *honeySuper*,
*extractionLot*, *bottlingRun*.

### +waterDelivery
Home and office water: accounts on standing orders by frequency and route day, the jugs each account holds and the
deposits behind them, skips, extras and vacation holds, the driver's handheld with jugs in and out at each stop, and
returned jugs inspected, washed and retired after their trips. Users: `waterIceCompany`.
- home and office accounts on standing orders — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- route day stops with jugs due — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- driver stop with jugs in and out — mobile task — pattern: mobile task
- jug balance and deposits by account — analytical list — pattern: analytical list
- skips, extras and vacation holds — worklist — pattern: worklist
- returned jugs washed and retired — checklist — pattern: checklist

Models: `business.subscription`, `business.shipment`, `business.invoice`; missing *standingDelivery*, *bottleBalance*,
*jugDeposit*, *jugRetirement*.

### +coolerRentals
Water coolers and dispensers rented to homes and offices: each unit by serial with its account, the rental agreement
and monthly fee, sanitizing visits on their interval, swaps and repairs, and units picked up when an account cancels.
Users: `waterIceCompany`.
- coolers and dispensers by account — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- cooler with sanitizing and repairs — object page — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- cooler rental agreement — document view — has: `common.agreement.signaturePanel`
- sanitizing visits due — calendar — pattern: calendar
- swaps and pickups on cancellation — worklist — pattern: worklist

Models: `common.asset`, `common.agreement`, `business.subscription`; missing *coolerRental*, *coolerSanitizing*,
*coolerSwap*.

### +icePlant
The ice plant: ice machines and baggers by run, bags made by size, the freezer warehouse and its temperatures, machine
cleaning and sanitizing on schedule, water tests for the ice, and lot codes on each pallet for a recall. Users:
`waterIceCompany`.
- ice machines and baggers today — overview — has: `universal.screen.recordBoard` over `industry.manufacturing.productionRun.productionRun`
- bags made by size and lot — transaction entry — pattern: transaction entry
- freezer warehouse temperatures — analytical list — has: `universal.screen.recordTable` over `science.measurement.reading`
- ice machine cleaning and sanitizing — checklist — pattern: checklist
- ice water tests — list report — has: `universal.screen.recordTable` over `science.assay.well`
- bagged ice in the freezer — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`

Models: `manufacturing.productionRun`, `business.inventory`, `science.measurement`, `science.sample`; missing
*iceRun*, *iceBagLot*, *freezerReading*.

### +iceMerchandisers
Ice in stores: freezer merchandisers placed at grocers, gas stations and liquor stores, each store's par by bag size,
the driver's restock with bags counted in, hot-weather and holiday surges planned ahead, out-of-ice calls, and
merchandisers serviced or pulled. Users: `waterIceCompany`.
- merchandisers at stores — map — has: `universal.screen.recordMap` over `common.asset.asset`
- store pars by bag size — list report — pattern: list report
- driver restock with bags counted — mobile task — pattern: mobile task
- hot-weather and holiday surge plan — calendar — pattern: calendar
- out-of-ice calls — worklist — pattern: worklist
- sales by store and week — report — pattern: report

Models: `common.asset`, `business.order`, `business.shipment`; missing *merchandiserPlacement*, *storePar*,
*storeRestock*.

### +cabinetDesign
Kitchen and bath design: the room measured on site, the cabinet layout drawn in plan and elevation, door style, wood,
finish and hardware chosen, design revisions with their prices, and the client's sign-off before shop drawings.
Users: `millworkShop`.
- field measure of the room — mobile task — pattern: mobile task
- cabinet layout in plan and elevation — drawing — has: `universal.composed.cabinetPlan`
- door style, wood and finish choices — gallery — has: `business.product.catalogGrid`
- design revisions with prices — list report — pattern: list report
- client sign-off on the design — document view — has: `common.agreement.signaturePanel`

Models: `business.product`, `common.media`, `common.agreement`; missing *roomMeasure*, *cabinetLayout*,
*designRevision*.

### +shopDrawings
Shop drawings for millwork packages: the sheet set for each job, revisions and clouds, submittal to the architect
or builder, approval stamps and comments, field dimensions confirmed before release, and the release to the shop.
Users: `millworkShop`.
- drawing sets by job — list report — pattern: list report
- drawing sheet with revisions — document view — has: `universal.screen.recordDetail` over `common.document.document`
- submitted, approved and returned — kanban — has: `universal.status.statusBoard`
- field dimensions to confirm — worklist — pattern: worklist
- release to the shop — checklist — pattern: checklist

Models: `common.document`, `business.project`; missing *shopDrawingSet*, *drawingRevision*, *fieldDimension*.

### +cabinetProduction
From approved drawings to boxes: cut lists and sheet nests for the CNC, edgebanding and parts labels, parts tracked
by cabinet through machining, assembly and hardware, remakes for damaged parts, and boxes ready to ship by job.
Users: `millworkShop`.
- cut lists and sheet nests by job — list report — pattern: list report
- parts labels for the CNC run — document view — has: `common.asset.labelPrint`
- cabinets through machining and assembly — kanban — has: `business.workEffort.taskBoard`
- remakes for damaged parts — worklist — pattern: worklist
- sheet goods and hardware on hand — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`

Models: `manufacturing.productionRun`, `business.inventory`, `business.product`; missing *cutList*, *sheetNest*,
*partLabel*, *remake*.

### +finishRoom
The finish room: the finish schedule by job and colour, finish samples approved by the client or architect, spray
booth runs, coatings used with their VOC content for the air permit, and booth filter changes and cleaning.
Users: `millworkShop`.
- finish schedule by job — calendar — pattern: calendar
- finish samples for approval — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- coatings used and VOC by month — analytical list — pattern: analytical list
- spray booth filters and cleaning — checklist — pattern: checklist
- air permit VOC report — document view — has: `universal.docs.report`

Models: `common.media`, `business.inventory`, `science.measurement`; missing *finishSchedule*, *finishSample*,
*vocUsage*.

### +millworkInstalls
Installs: deliveries staged at the house or jobsite, install crews scheduled by job, the installer's checklist with
photos, punch items and damage found at walkthrough, and the sign-off that closes the job for final billing.
Users: `millworkShop`.
- installs by crew and week — calendar — pattern: calendar
- delivery and staging at the jobsite — mobile task — pattern: mobile task
- installer checklist with photos — checklist — has: `common.media.uploader`
- punch items and damage — worklist — pattern: worklist
- install sign-off — document view — has: `common.agreement.signaturePanel`

Models: `business.workEffort`, `common.media`, `common.agreement`; missing *installVisit*, *installPunchItem*.

### +treeLots
Tree blocks by planting year and variety, shearing and spraying passes, tags sold on the lot, cut-your-own days and wholesale loads.
Users: christmasTreeFarm.

Screens:
- blocks by planting year and variety — map view — has: `universal.composed.slotBoard`
- shearing and spraying passes — worklist — pattern: worklist
- tree tags sold at the lot — point of sale register — pattern: point of sale register
- wholesale loads by bale count — list report — pattern: list report
- choose-and-cut day passes — booking — has: `universal.screen.booking`

Models: uses `common.place`, `business.inventory`; missing `treeBlock`, `shearingPass`, `wholesaleLoad`.

### +growRooms
Substrate batches inoculated and moved through incubation and fruiting rooms, room climate, flushes harvested and standing orders from restaurants.
Users: mushroomFarm.

Screens:
- substrate batches — transaction entry — pattern: transaction entry
- grow room climate over the day — analytical list — has: `universal.composed.growRoomClimate`
- flushes harvested by room — analytical list — pattern: analytical list
- restaurant standing orders — list report — pattern: list report
- spent substrate sold or composted — list report — pattern: list report

Models: uses `business.inventory`, `business.order`; missing `substrateBatch`, `growRoom`, `climateReading`, `flush`.

### +hiveRentals
Hives placed on growers' fields under pollination contracts, inspections of each hive, mite treatments and the night moves between crops.
Users: pollinationService.

Screens:
- hive placements on growers' fields — map view — has: `universal.composed.hivePlacements`
- hive inspection (brood, queen, mites) — mobile task — pattern: mobile task
- pollination contracts — document view — has: `universal.composed.agreementDocument`
- truck loads moved at night — list report — pattern: list report
- mite treatments — transaction entry — pattern: transaction entry

Models: uses `common.asset`, `common.agreement`; missing `hiveYard`, `hivePlacement`, `hiveInspection`, `miteTreatment`.

### +aerialApplications
Spray jobs on the grower's field map with sensitive sites, the application record each flight leaves, aircraft hours and per-acre billing.
Users: aerialApplicator.

Screens:
- spray job on the field map — map view — has: `universal.composed.siteMarks`
- application record for a flight — create and edit form — pattern: create and edit form
- aircraft hours and inspections — list report — pattern: list report
- pilot licences and endorsements — list report — pattern: list report
- billing by acre — transaction entry — pattern: transaction entry

Models: uses `common.asset`, `common.place`; missing `applicationJob`, `applicationRecord`, `aircraftHours`.

### +breedingShed
Mares' cycles, covers and pregnancy checks, the stallion's book, foaling watch, registrations and board.
Users: horseBreeder.

Screens:
- covers and pregnancy checks by mare — object page — pattern: object page
- foaling watch — worklist — pattern: worklist
- stallion book — list report — pattern: list report
- foal registrations — create and edit form — pattern: create and edit form
- board and breeding fees — transaction entry — pattern: transaction entry

Models: uses `common.agreement`, `business.invoice`; missing `mare`, `cover`, `pregnancyCheck`, `foaling`, `stallionBook`.

### +hatchery
Egg takes and incubation, the fish in each raceway with feed rates, fish health, and the stocking trips that leave.
Users: fishHatchery.

Screens:
- egg takes and incubation — transaction entry — pattern: transaction entry
- raceway inventory and feed rate — list report — pattern: list report
- fish health log — transaction entry — pattern: transaction entry
- stocking trips — list report — pattern: list report
- feed orders — list report — pattern: list report

Models: uses `business.inventory`; missing `eggTake`, `raceway`, `racewayCount`, `stockingTrip`.

### +fieldTickets
The field ticket a crew writes at the well, rig schedules, crew hours, safety meetings and invoices built from tickets.
Users: oilfieldServices.

Screens:
- field ticket signed at the well — mobile task — has: `universal.composed.fieldTicket`
- rig schedule — calendar — has: `universal.composed.ganttChart`
- crew hours — transaction entry — has: `universal.composed.timeClock`
- tailgate safety meetings — checklist — pattern: checklist
- invoices from tickets — transaction entry — pattern: transaction entry

Models: uses `business.invoice`, `business.workEffort`; missing `fieldTicket`, `rigHours`, `safetyMeeting`.

### +pavingJobs
A lot measured on the map, tonnage estimated from area and depth, plant tickets per truck, striping drawn and crews scheduled.
Users: pavingContractor.

Screens:
- measure a lot — map view — has: `universal.composed.propertyMeasure`
- asphalt estimate from area and depth — transaction entry — pattern: transaction entry
- plant tickets by truck — list report — has: `universal.composed.paperForm`
- striping layout — document view — has: `universal.composed.stripingLayout`
- crew schedule — calendar — pattern: calendar

Models: uses `common.place`, `business.pricing`; missing `pavingJob`, `plantTicket`, `stripingPlan`.

### +pours
Pours scheduled, the pour log with truck tickets, slump and cylinders taken, cylinder breaks against the specified strength, and takeoffs.
Users: concreteContractor.

Screens:
- pour schedule — calendar — pattern: calendar
- pour log with truck tickets and cylinders — mobile task — pattern: mobile task
- cylinder breaks against spec — analytical list — has: `universal.composed.cylinderBreaks`
- takeoff from plans — transaction entry — has: `universal.composed.planTakeoff`
- crews — list report — pattern: list report

Models: uses `business.workEffort`; missing `pour`, `truckTicket`, `cylinderSet`, `cylinderBreak`.

### +fenceJobs
The fence drawn on the lot with gates and posts, materials from the layout, utility locate tickets and installs.
Users: fenceContractor.

Screens:
- fence layout on the lot — document view — has: `universal.composed.fenceLayout`
- materials quote from the layout — transaction entry — pattern: transaction entry
- utility locate tickets — list report — pattern: list report
- install schedule — calendar — pattern: calendar

Models: uses `common.place`, `business.pricing`; missing `fenceRun`, `gate`, `locateTicket`.

### +paintJobs
Room-by-room estimates in surface area, coats, gallons and hours, the colour schedule, lead-safe records and crews.
Users: paintingContractor.

Screens:
- room-by-room estimate — transaction entry — pattern: transaction entry
- colour schedule by room and surface — list report — pattern: list report
- lead-safe work records — checklist — pattern: checklist
- crew schedule — calendar — pattern: calendar

Models: uses `business.pricing`; missing `paintArea`, `colorSelection`, `leadSafeRecord`.

### +glazingOrders
Openings measured on site, the glass ordered by opening with size and make-up, shop drawings and installs.
Users: glassGlazier.

Screens:
- site measure — mobile task — pattern: mobile task
- glass order by opening — transaction entry — pattern: transaction entry
- shop drawings — document view — pattern: document view
- installs — calendar — pattern: calendar

Models: uses `business.order`; missing `opening`, `glassUnit`.

### +frozenProduction
Mix batches, the pasteurizer log, flavour costing and freezer stock.
Users: iceCreamMaker.

Screens:
- mix batches — transaction entry — has: `universal.composed.batchRecord`
- pasteurizer log — transaction entry — pattern: transaction entry
- flavour costing — analytical list — pattern: analytical list
- freezer stock — list report — pattern: list report

Models: uses `business.inventory`; missing `mixBatch`, `pasteurization`.

### +meatPlant
The kill sheet, the customer's cut sheet, hang time, the HACCP readings and labels.
Users: meatProcessor.

Screens:
- kill sheet — transaction entry — pattern: transaction entry
- cut sheet — create and edit form — has: `universal.composed.cutSheet`
- hang time by carcass — list report — pattern: list report
- HACCP critical limits — transaction entry — pattern: transaction entry
- processing appointments — calendar — pattern: calendar

Models: uses `business.inventory`, `business.order`; missing `carcass`, `cutSheet`, `ccpReading`.

### +craftBatches
Soap recipes with the lye worked out, the curing rack, the wholesale line sheet and market sales.
Users: candleSoapMaker.

Screens:
- soap recipe with lye calculator — transaction entry — pattern: transaction entry
- curing rack — list report — pattern: list report
- wholesale line sheet — document view — pattern: document view
- market day sales — point of sale register — pattern: point of sale register

Models: uses `business.product`; missing `recipe`, `curingBatch`.

### +signJobs
Proofs with the customer's comments, the sign drawn on the building elevation for the permit, material nests and installs.
Users: signMaker.

Screens:
- proof with comments — document view — has: `universal.composed.proofPins`
- sign on the building elevation — document view — has: `universal.composed.signElevation`
- material nest — document view — has: `universal.composed.nestingSheet`
- install schedule — calendar — pattern: calendar

Models: uses `business.order`; missing `signJob`, `signPermit`.

### +orchardRows
Rows by variety and rootstock, picking days by variety, pressing runs and the farm stand.
Users: appleOrchard.

Screens:
- rows by variety and rootstock — map view — has: `universal.composed.slotBoard`
- what is ripe to pick this week — list report — pattern: list report
- cider pressing runs — transaction entry — pattern: transaction entry
- farm stand sales — point of sale register — pattern: point of sale register

Models: uses `common.place`; missing `orchardBlock`, `pickDay`, `pressRun`.

### +turfFields
Fields by grass and readiness, the harvest cut by pallet and delivery loads to landscapers.
Users: sodFarm.

Screens:
- fields by grass and readiness — list report — pattern: list report
- harvest by pallet — transaction entry — pattern: transaction entry
- delivery loads — map view — has: `universal.composed.routeLine`

Models: uses `business.order`; missing `turfField`, `harvestCut`.

### +hempCompliance
Lots planted under the licence, pre-harvest THC sampling and lot disposition.
Users: hempFarm.

Screens:
- lots under the licence — list report — pattern: list report
- pre-harvest THC tests — analytical list — pattern: analytical list
- lot disposition — worklist — pattern: worklist

Models: uses `common.compliance`; missing `hempLot`, `thcTest`.

### +goatHerd
Does by milk yield, kidding season and the bulk tank tests.
Users: goatDairy.

Screens:
- milk yield by doe — analytical list — pattern: analytical list
- kidding season — calendar — pattern: calendar
- bulk tank tests — list report — pattern: list report

Models: uses `business.inventory`; missing `doe`, `kidding`, `milkTest`.

### +feedlotPens
Pens with head counts and days on feed, the feed call, ration mixes and closeouts by lot.
Users: feedlot.

Screens:
- pens with head and days on feed — list report — pattern: list report
- the morning feed call — mobile task — pattern: mobile task
- closeout by lot — document view — pattern: document view
- ration mixes — transaction entry — has: `universal.composed.feedMix`

Models: uses `business.inventory`; missing `pen`, `ration`, `closeout`.

### +swineBarns
Sows by parity and litter, barn groups through nursery and finishing, and loads to the packer.
Users: hogFarm.

Screens:
- sow cards by parity — object page — pattern: object page
- barn groups and mortality — analytical list — pattern: analytical list
- loads to the packer — list report — pattern: list report

Models: uses `business.inventory`; missing `sow`, `litter`, `barnGroup`.

### +nutHarvest
Harvest lots by variety with the crack-out yield, the buyer's price and the orchard spray log.
Users: pecanOrchard.

Screens:
- harvest lots with crack-out yield — transaction entry — pattern: transaction entry
- spray log — transaction entry — pattern: transaction entry
- buyers — list report — pattern: list report

Models: uses `business.inventory`; missing `nutLot`, `crackout`.

### +ginning
Modules received by grower, bales ginned and their classing, and the grower's settlement.
Users: cottonGin.

Screens:
- modules received by grower — list report — has: `universal.composed.paperForm`
- bales and classing — list report — pattern: list report
- grower settlement — document view — has: `universal.composed.grainSettlement`

Models: uses `business.payment`; missing `module`, `bale`, `classing`.

### +drywallJobs
Board takeoff by room, finish levels and the crews hanging and finishing.
Users: drywallContractor.

Screens:
- board takeoff by room — transaction entry — pattern: transaction entry
- finish level by area — list report — pattern: list report
- crews — calendar — has: `universal.composed.shiftRoster`

Models: uses `business.pricing`; missing `boardTakeoff`, `finishLevel`.

### +flooringJobs
Rooms measured with the seam plan and waste, moisture tests and installs.
Users: flooringInstaller.

Screens:
- seam plan and waste — document view — has: `universal.composed.seamPlan`
- moisture tests — transaction entry — pattern: transaction entry
- rooms measured — document view — has: `universal.composed.floorSketch`
- installs — calendar — pattern: calendar

Models: uses `business.pricing`; missing `roomMeasure`, `seamPlan`.

### +insulationJobs
Areas by R-value and depth, the certificate left in the attic and blower door tests.
Users: insulationContractor.

Screens:
- areas by R-value — transaction entry — pattern: transaction entry
- insulation certificate — document view — has: `universal.composed.insulationCertificate`
- blower door tests — list report — pattern: list report

Models: uses `business.pricing`; missing `insulationArea`, `blowerDoorTest`.

### +masonryJobs
Units and mortar from the wall area, the daily pour of grout and the mason's scaffold checks.
Users: masonryContractor.

Screens:
- units and mortar from wall area — transaction entry — pattern: transaction entry
- scaffold checks — checklist — pattern: checklist
- crews — calendar — pattern: calendar

Models: uses `business.pricing`; missing `wallArea`, `mortarTest`.

### +steelErection
The pick list for the crane by piece and weight, bolt tension checks and the erection sequence.
Users: steelErector.

Screens:
- crane picks by piece and weight — list report — has: `universal.composed.pickPlan`
- bolt tension checks — checklist — pattern: checklist
- erection sequence — calendar — has: `universal.composed.ganttChart`

Models: uses `business.workEffort`; missing `pick`, `boltCheck`.

### +doorService
Door openings measured with the spring worked out from door weight, and service calls.
Users: garageDoorCompany.

Screens:
- opening and spring sizing — transaction entry — pattern: transaction entry
- service calls — worklist — pattern: worklist
- quotes — transaction entry — has: `universal.composed.estimateSend`

Models: uses `business.order`; missing `doorOpening`, `springCycle`.

### +deckBuilds
The deck framing plan with joists and footings, the material list and permits.
Users: deckBuilder.

Screens:
- framing plan — document view — has: `universal.composed.deckFraming`
- material list from the plan — transaction entry — pattern: transaction entry
- permits — list report — pattern: list report

Models: uses `business.pricing`; missing `deckPlan`, `framingMember`.

### +fermentation
Vessels with day, pH and brix, alcohol tests before release and kegs out to accounts.
Users: kombuchaBrewer.

Screens:
- vessels by day, pH and brix — list report — pattern: list report
- alcohol test before release — transaction entry — pattern: transaction entry
- kegs at accounts — list report — pattern: list report

Models: uses `business.inventory`; missing `fermentVessel`, `abvTest`.

### +ciderCellar
Tanks from juice to bottling, the excise tax return and the tasting room.
Users: cidery.

Screens:
- tanks from juice to bottle — list report — pattern: list report
- excise tax return — document view — pattern: document view
- tasting room — point of sale register — pattern: point of sale register

Models: uses `common.compliance`; missing `tank`, `excise`.

### +chocolateBatches
Bean lots by origin, roast and conche runs, the temper curve and bars wrapped.
Users: chocolateMaker.

Screens:
- bean lots by origin — list report — pattern: list report
- roast and conche runs — transaction entry — pattern: transaction entry
- temper curve — analytical list — pattern: analytical list

Models: uses `business.product`; missing `beanLot`, `roastProfile`, `temperCurve`.

### +tortillaPlant
Masa batches by nixtamal cook, dozens packed by line and route orders to stores.
Users: tortilleria.

Screens:
- nixtamal cooks — transaction entry — pattern: transaction entry
- dozens packed by line — analytical list — pattern: analytical list
- route orders — list report — pattern: list report

Models: uses `business.inventory`; missing `masaBatch`, `routeOrder`.

### +luthierBuilds
Each commission's build spec, wood sets by species and grade, and builds in the shop.
Users: guitarMaker.

Screens:
- build spec of a commission — create and edit form — pattern: create and edit form
- wood sets by species and grade — list report — pattern: list report
- builds in the shop — kanban — pattern: kanban

Models: uses `business.order`; missing `buildSpec`, `woodSet`.

### +kilnFirings
Kiln loads with the firing schedule, glaze recipes and the shelves of work waiting to fire.
Users: potteryStudio.

Screens:
- kiln firing schedule — transaction entry — pattern: transaction entry
- glaze recipes — list report — pattern: list report
- work waiting to fire — list report — pattern: list report

Models: uses `business.product`; missing `kilnLoad`, `glaze`.

### +palletShop
Pallet specs by customer, heat treatment for export and cores bought back.
Users: palletMaker.

Screens:
- pallet spec by customer — document view — pattern: document view
- heat treatment log — transaction entry — pattern: transaction entry
- cores bought back — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `palletSpec`, `heatTreatment`.

### +concreteDispatch
Mix designs, batch tickets with water added, and trucks dispatched to pours.
Users: readyMixPlant.

Screens:
- mix designs — list report — pattern: list report
- batch ticket — document view — has: `universal.composed.batchTicket`
- truck dispatch board — kanban — pattern: kanban

Models: uses `business.order`; missing `mixDesign`, `batchTicket`.

### +trailerBuilds
Build sheets by model, the VIN and certification label, and dealer orders.
Users: trailerManufacturer.

Screens:
- certification label — document view — has: `universal.composed.paperForm`
- build sheet — document view — pattern: document view
- dealer orders — list report — pattern: list report

Models: uses `common.compliance`; missing `trailerBuild`, `vinPlate`.

### +benchWork
Metal by weight in and out of the bench, castings and custom commissions.
Users: jewelryMaker.

Screens:
- metal by weight at the bench — transaction entry — pattern: transaction entry
- casting tree — transaction entry — pattern: transaction entry
- custom commissions — kanban — pattern: kanban

Models: uses `business.inventory`; missing `metalLot`, `casting`.

### +deviceQuality
The device history record of each lot, the UDI label and the trace from requirement to test.
Users: medicalDeviceMaker.

Screens:
- device history record — document view — pattern: document view
- UDI label — document view — has: `universal.composed.paperForm`
- requirement to test trace — list report — pattern: list report

Models: uses `common.compliance`; missing `deviceHistory`, `udi`, `requirement`.

### +mattressPlant
Build sheets by model and the law tag sewn on each mattress.
Users: mattressMaker.

Screens:
- law tag — document view — has: `universal.composed.paperForm`
- build sheet — document view — pattern: document view

Models: uses `business.product`; missing `lawTag`, `buildSpec`.

### +cheeseMake
The make sheet of each vat, wheels aging in the cave and their turning.
Users: cheeseMaker.

Screens:
- make sheet of a vat — transaction entry — pattern: transaction entry
- wheels aging in the cave — list report — pattern: list report

Models: uses `business.product`; missing `make`, `wheel`, `cave`.

### +cosmeticBatches
The ingredient list in label order and stability tests by week and condition.
Users: cosmeticsMaker.

Screens:
- ingredient list in label order — document view — pattern: document view
- stability tests — analytical list — pattern: analytical list
- batches — list report — has: `universal.composed.batchRecord`

Models: uses `business.product`; missing `formula`, `stabilityTest`.

### +demolitionJobs
The hazardous materials survey before work, and loads hauled off by manifest.
Users: demolitionContractor.

Screens:
- hazardous materials survey — document view — pattern: document view
- loads by manifest — list report — has: `universal.composed.wasteManifest`

Models: uses `common.compliance`; missing `survey`, `disposal`.

### +irrigationJobs
Zones with heads and run times, and the yearly backflow tests sent to the water utility.
Users: irrigationContractor.

Screens:
- zones with heads and run times — document view — has: `universal.composed.siteMarks`
- backflow tests — list report — pattern: list report

Models: uses `business.support`; missing `zone`, `backflowTest`.

### +boatBuilds
Options picked for each hull and the capacity plate.
Users: boatBuilder.

Screens:
- options by hull — create and edit form — pattern: create and edit form
- capacity plate — document view — has: `universal.composed.capacityPlate`

Models: uses `business.order`; missing `hull`, `option`.

### +aeroParts
The first article inspection by characteristic and the certificate of conformance.
Users: aerospacePartsMaker.

Screens:
- first article inspection — transaction entry — pattern: transaction entry
- certificate of conformance — document view — has: `universal.composed.conformanceCertificate`

Models: uses `common.compliance`; missing `firstArticle`, `characteristic`.

### +elevatorService
Units by building with their yearly and five-year tests.
Users: elevatorContractor.

Screens:
- tests by unit — list report — pattern: list report
- callbacks — worklist — pattern: worklist

Models: uses `common.asset`; missing `unit`, `test`.

### +timberCruise
Stands on the map and cruise plots with volume by species.
Users: timberlandManager.

Screens:
- stands on the map — map view — has: `universal.composed.slotBoard`
- cruise plots — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `stand`, `plot`.

### +compounding
Cleanroom air and surface samples, and batch records.
Users: outsourcingCompounder.

Screens:
- cleanroom monitoring — analytical list — pattern: analytical list
- batch records — document view — has: `universal.composed.batchRecord`

Models: uses `common.compliance`; missing `cleanroom`, `sample`.

### +mapleBoils
Taps by mainline in the sugarbush and the boil log with sap sugar and syrup made.
Users: mapleSugarhouse, `birchSyrup`.

Screens:
- taps by mainline — map view — has: `universal.composed.tapLines`
- boil log — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `tapLine`, `boil`.

### +hiveYards
Hive inspections by yard, honey extracted by lot and pollination contracts.
Users: apiary.

Screens:
- hive inspections — transaction entry — pattern: transaction entry
- honey extracted by lot — list report — pattern: list report

Models: uses `business.inventory`; missing `hive`, `inspection`.

### +fiberFlock
Each animal's fleece by year with micron and weight, and yarn made from it.
Users: fiberFarm.

Screens:
- fleece by animal and year — analytical list — pattern: analytical list
- yarn lots — list report — pattern: list report

Models: uses `business.inventory`; missing `animal`, `fleece`.

### +cabinetJobs
Shop drawings out for approval and the cut list.
Users: cabinetShop.

Screens:
- shop drawings for approval — worklist — pattern: worklist
- cut list — list report — has: `universal.composed.cutSheet`

Models: uses `business.order`; missing `job`, `drawing`.

### +screenPrinting
Screens and ink colours per job and the sizes run.
Users: screenPrinter.

Screens:
- screens and colours per job — document view — pattern: document view
- art proofs — document view — has: `universal.composed.proofPins`

Models: uses `business.order`; missing `job`, `screen`.

### +iceRoutes
Freezers at stores with bags left and routes to fill them.
Users: packagedIceMaker.

Screens:
- freezers at stores — list report — pattern: list report
- routes — map view — has: `universal.composed.routeLine`

Models: uses `business.shipment`; missing `merchandiser`, `route`.

### +blendRoom
Which blends carry which allergens, and lot trace.
Users: spiceBlender.

Screens:
- allergens by blend — analytical list — pattern: analytical list
- lot trace — document view — has: `universal.composed.lotTrace`

Models: uses `common.compliance`; missing `blend`, `allergen`.

### +petFoodBatches
The guaranteed analysis of each recipe as it goes on the bag.
Users: petFoodMaker.

Screens:
- guaranteed analysis — document view — pattern: document view
- batches — list report — has: `universal.composed.batchRecord`

Models: uses `business.product`; missing `recipe`, `analysis`.

### +awningJobs
Awning frames measured on site with projection and drop.
Users: awningMaker.

Screens:
- awning measurements — document view — has: `universal.composed.awningMeasure`
- installs — calendar — pattern: calendar

Models: uses `business.order`; missing `frame`, `measure`.

### +weldShop
Welding procedures and each welder's qualifications with their continuity.
Users: weldingShop.

Screens:
- welding procedures — list report — pattern: list report
- welder qualifications — list report — pattern: list report

Models: uses `common.compliance`; missing `procedure`, `welder`.

### +tileJobs
The tile layout with the cut lines and tile counted with waste.
Users: tileInstaller.

Screens:
- tile layout — document view — has: `universal.composed.tileLayout`
- quotes — transaction entry — has: `universal.composed.estimateSend`

Models: uses `business.pricing`; missing `room`, `layout`.

### +oysterLeases
Bags and cages on the lease by grade, and the shellfish tag on every bag sold.
Users: oysterFarm.

Screens:
- shellfish harvest tag — document view — has: `universal.composed.paperForm`
- gear on the lease — map view — has: `universal.composed.leaseGear`

Models: uses `common.compliance`; missing `lease`, `gear`, `tag`.

### +stemHarvest
Stems cut by bed and variety, and buckets out to florists.
Users: flowerFarm.

Screens:
- stems cut by bed — transaction entry — pattern: transaction entry
- florist orders — list report — pattern: list report

Models: uses `business.inventory`; missing `bed`, `stem`.

### +customBoards
The board's outline and dimensions for a custom order.
Users: surfboardShaper.

Screens:
- board shape and dimensions — document view — has: `universal.composed.boardShape`
- orders in the shop — kanban — pattern: kanban

Models: uses `business.order`; missing `board`, `shape`.

### +saddleOrders
Horse and rider measurements for a saddle and its tree.
Users: saddlery.

Screens:
- saddle fitting — create and edit form — pattern: create and edit form
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `fit`, `tree`.

### +dockJobs
The dock layout with pilings and the shoreline permit.
Users: dockBuilder.

Screens:
- dock layout — document view — has: `universal.composed.dockLayout`
- permits — list report — pattern: list report

Models: uses `business.pricing`; missing `dock`, `permit`.

### +shoeingRounds
Each horse's shoeing by foot and the round of barns.
Users: farrier.

Screens:
- shoeing by foot — transaction entry — pattern: transaction entry
- barn rounds — map view — has: `universal.composed.routeLine`

Models: uses `personal.pets`; missing `horse`, `shoeing`.

### +cranberryBog
The beds of the marsh on a map and the harvest of each bed by barrel.
Users: cranberryGrower.

Screens:
- bog bed map — map view — has: `universal.composed.slotBoard`
- harvest by bed — list report — pattern: list report

Models: uses `common.place`; missing `bed`, `harvest`.

### +hopYard
Varieties on the trellis rows and each kiln load dried to moisture.
Users: hopFarm.

Screens:
- trellis rows — map view — has: `universal.composed.slotBoard`
- kiln drying log — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `trellis`, `kiln`.

### +greensTowers
Nutrient dosing by reservoir and the grow towers by crop and harvest day.
Users: hydroponicGrower.

Screens:
- nutrient dosing — transaction entry — pattern: transaction entry
- grow towers — overview — has: `universal.composed.slotBoard`

Models: uses `business.product`; missing `tower`, `dosing`.

### +paddyFields
Flood depth by field and the dryer receipts of each load.
Users: riceFarm.

Screens:
- flood levels by field — analytical list — pattern: analytical list
- dryer receipts — list report — pattern: list report

Models: uses `common.place`; missing `flood`, `dryer`.

### +lambingShed
Each ewe's lambing in the shed and the fleece of each shearing.
Users: sheepRanch.

Screens:
- lambing record — transaction entry — pattern: transaction entry
- fleece records — list report — pattern: list report

Models: uses `common.asset`; missing `lambing`, `fleece`.

### +bladeOrders
The blade drawn to the order and the heat treat of each steel.
Users: knifeMaker.

Screens:
- blade specification — document view — has: `universal.composed.bladeSpec`
- heat treat log — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `blade`, `heatTreat`.

### +glassPanels
The cartoon of each panel and the glass cut list by colour.
Users: stainedGlassStudio.

Screens:
- panel cartoon — document view — has: `universal.composed.panelCartoon`
- glass cut list — list report — pattern: list report

Models: uses `business.order`; missing `cartoon`, `cut`.

### +frameBuilds
The frame geometry drawn to the rider and the fit it came from.
Users: bicycleFrameBuilder.

Screens:
- frame geometry — document view — has: `universal.composed.frameGeometry`
- rider fit — create and edit form — pattern: create and edit form

Models: uses `business.order`; missing `geometry`, `fit`.

### +sauceBatches
The pH of each batch and the scheduled process the label is filed under.
Users: hotSauceMaker.

Screens:
- pH log — transaction entry — pattern: transaction entry
- scheduled process — document view — pattern: document view

Models: uses `common.compliance`; missing `ph`, `process`.

### +pastaRuns
Pasta in the drying room by shape and the allergens of each recipe.
Users: pastaMaker.

Screens:
- drying room — analytical list — pattern: analytical list
- allergen matrix — analytical list — pattern: analytical list

Models: uses `business.product`; missing `drying`, `allergen`.

### +rugOrders
The rug design with its colours and the yarn each colour needs.
Users: rugMaker.

Screens:
- rug design — document view — has: `universal.composed.rugDesign`
- yarn by colour — list report — pattern: list report

Models: uses `business.order`; missing `design`, `yarn`.

### +leatherCuts
Pattern pieces nested on a hide and hides in stock by weight.
Users: leatherGoodsMaker.

Screens:
- pieces nested on a hide — document view — has: `universal.composed.nestingSheet`
- hides in stock — list report — pattern: list report

Models: uses `business.product`; missing `hide`, `pattern`.

### +orthoticOrders
The orthotic prescription from the clinic and casts waiting to be milled.
Users: orthoticsLab.

Screens:
- orthotic prescription — document view — pattern: document view
- casts to mill — worklist — pattern: worklist

Models: uses `business.order`; missing `prescription`, `cast`.

### +bindingJobs
The binding specification of each job and its traveler through the bindery.
Users: bookBindery.

Screens:
- binding specification — document view — pattern: document view
- job traveler — document view — pattern: document view

Models: uses `business.order`; missing `binding`, `job`.

### +modulePlant
Modules moving through the line by station and the shop drawings of each.
Users: modularHomePlant.

Screens:
- modules by station — kanban — has: `universal.composed.moduleStations`
- shop drawings — list report — pattern: list report

Models: uses `business.workEffort`; missing `module`, `station`.

### +railingJobs
The railing elevation measured on site, with pickets and posts.
Users: ornamentalIron.

Screens:
- railing elevation — document view — has: `universal.composed.railingElevation`

Models: uses `business.order`; missing `railing`, `install`.

### +barrelBuilds
The specification of each barrel and toast levels by order.
Users: cooperage.

Screens:
- barrel specification — document view — pattern: document view
- toast levels by order — list report — pattern: list report

Models: uses `business.order`; missing `barrel`, `toast`.

### +turbineFleet
The turbines on the site plan by status and availability by month.
Users: windFarmOperator.

Screens:
- turbine layout — map view — has: `universal.composed.siteMarks`
- turbine availability — analytical list — pattern: analytical list

Models: uses `common.asset`; missing `turbine`, `availability`.

### +basementJobs
The basement plan with the drain and sump and moisture readings before and after.
Users: waterproofingContractor.

Screens:
- basement plan — document view — has: `universal.composed.basementPlan`
- moisture tests — list report — pattern: list report

Models: uses `business.order`; missing `drain`, `moisture`.

### +airBalance
The diffusers on the floor plan and the airflow report against design.
Users: testAndBalance.

Screens:
- diffuser plan — document view — has: `universal.composed.siteMarks`
- airflow report — document view — pattern: document view

Models: uses `common.compliance`; missing `airflow`, `diffuser`.

### +berryPicking
Rows by ripeness for the pickers and each picker's tickets.
Users: blueberryFarm.

Screens:
- rows by ripeness — map view — has: `universal.composed.berryRows`
- picker tickets — list report — pattern: list report

Models: uses `common.place`; missing `row`, `picker`.

### +groveBlocks
Freeze watch temperatures by block and the packout report of each pick.
Users: citrusGrove.

Screens:
- freeze watch — analytical list — pattern: analytical list
- packout report — document view — pattern: document view

Models: uses `common.place`; missing `freeze`, `packout`.

### +bisonHerd
The roundup sheet of each animal through the chute.
Users: bisonRanch.

Screens:
- roundup sheet — transaction entry — pattern: transaction entry

Models: uses `common.asset`; missing `roundup`.

### +wormBeds
Feedings and harvests by worm bed.
Users: wormFarm.

Screens:
- bed feedings — list report — pattern: list report

Models: uses `business.product`; missing `bed`, `feeding`.

### +trayRacks
Trays on the racks by crop and harvest day and the standing orders of restaurants.
Users: microgreensGrower, `mossFarm`.

Screens:
- tray racks — overview — pattern: overview
- standing orders — list report — pattern: list report

Models: uses `business.product`; missing `tray`, `standing`.

### +vineBlocks
Pruning progress by block and the brix samples toward harvest.
Users: vineyardManager.

Screens:
- pruning progress — analytical list — pattern: analytical list
- brix samples — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `prune`, `brix`.

### +hayBales
Bale stacks in the barns by cutting and the forage tests of each lot.
Users: hayProducer.

Screens:
- bale stacks — map view — has: `universal.composed.baleStack`
- forage tests — list report — pattern: list report

Models: uses `business.inventory`; missing `stack`, `test`.

### +cordDeliveries
Cord orders by delivery day and wood.
Users: firewoodDealer.

Screens:
- cord orders — list report — pattern: list report

Models: uses `business.order`; missing `cord`, `delivery`.

### +neonJobs
The tube layout of a sign with its colours, lengths and transformers.
Users: neonShop.

Screens:
- tube layout — document view — has: `universal.composed.tubeLayout`

Models: uses `business.order`; missing `tube`, `transformer`.

### +kayakBuilds
The layup of each hull and the deck layout with hatches and fittings.
Users: kayakBuilder.

Screens:
- hull layup — transaction entry — pattern: transaction entry
- deck layout — document view — has: `universal.composed.deckLayout`

Models: uses `business.product`; missing `layup`, `deck`.

### +sailOrders
The sail plan of an order and the boat's rig measurements.
Users: sailLoft.

Screens:
- sail plan — document view — has: `universal.composed.sailPlan`
- rig measurements — create and edit form — pattern: create and edit form

Models: uses `business.order`; missing `sail`, `measurement`.

### +castings
Each sculpture from wax to bronze by stage and the patina recorded.
Users: artFoundry.

Screens:
- wax to bronze — kanban — pattern: kanban
- patina record — create and edit form — has: `universal.composed.patinaRecord`

Models: uses `business.workEffort`; missing `wax`, `patina`.

### +lureRuns
Paint schemes by lure body and run.
Users: lureMaker.

Screens:
- paint schemes — list report — pattern: list report

Models: uses `business.product`; missing `scheme`.

### +labelPress
The die layout across the web and the press check of a run.
Users: labelConverter.

Screens:
- die layout — document view — has: `universal.composed.dieLayout`
- press check — checklist — pattern: checklist

Models: uses `business.order`; missing `die`, `press`.

### +precastPours
Forms booked by pour day and the cylinder breaks of each pour.
Users: precastPlant.

Screens:
- form schedule — calendar — pattern: calendar
- cylinder breaks — list report — has: `universal.composed.cylinderBreaks`

Models: uses `business.workEffort`; missing `form`, `cylinder`.

### +gearJobs
The inspection of a cut gear against its drawing.
Users: gearShop.

Screens:
- gear inspection — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `inspection`.

### +harnessBuilds
The formboard of a harness and the continuity test of each build.
Users: harnessMaker.

Screens:
- harness formboard — document view — has: `universal.composed.harnessBoard`
- continuity test — checklist — pattern: checklist

Models: uses `business.product`; missing `board`, `test`.

### +sterileLoads
The cycle record of each load and biological indicators by lot.
Users: contractSterilizer.

Screens:
- cycle record — document view — pattern: document view
- biological indicators — list report — pattern: list report

Models: uses `common.compliance`; missing `cycle`, `indicator`.

### +renderRoutes
Grease barrels by restaurant and fill and the driver's route.
Users: renderingPlant.

Screens:
- grease barrels — list report — pattern: list report
- route — map view — has: `universal.composed.routeLine`

Models: uses `business.shipment`; missing `barrel`, `route`.

### +binBuilds
The bin elevation with its rings and the anchor bolt check.
Users: binErector.

Screens:
- bin elevation — document view — has: `universal.composed.ringCourses`
- anchor bolt check — checklist — pattern: checklist

Models: uses `business.workEffort`; missing `ring`, `anchor`.

### +shakeBlocks
Blocks by shake and sweep day on the orchard map and the huller receipts of each load.
Users: almondOrchard.

Screens:
- shake schedule map — map view — has: `universal.composed.slotBoard`
- huller receipts — list report — pattern: list report

Models: uses `common.place`; missing `shake`, `huller`.

### +potatoStorage
Pile temperatures by storage bay and the grade-out of each truckload.
Users: potatoFarm.

Screens:
- storage temperatures — analytical list — pattern: analytical list
- grade-out — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `storage`, `grade`.

### +lavenderStill
Each still run with its bundles in and oil out.
Users: lavenderFarm.

Screens:
- still runs — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `still`.

### +birdPens
Flight pens by species and count and the hatch log of each setting.
Users: gameBirdFarm.

Screens:
- flight pens — map view — has: `universal.composed.slotBoard`
- hatch log — list report — pattern: list report

Models: uses `common.asset`; missing `pen`, `hatch`.

### +pondTraps
Trap lines by pond and the catch of each run.
Users: crawfishFarm.

Screens:
- trap lines — map view — has: `universal.composed.gearMap`
- catch by run — list report — pattern: list report

Models: uses `common.place`; missing `trap`, `pond`.

### +peachBlocks
Chill hours toward bloom and the thinning crews by block.
Users: peachOrchard.

Screens:
- chill hours — analytical list — pattern: analytical list
- thinning crews — list report — pattern: list report

Models: uses `common.place`; missing `chill`, `thinning`.

### +beetHarvest
Truck tickets at the receiving pile with their tare and sugar.
Users: sugarbeetGrower.

Screens:
- pile tickets — list report — pattern: list report

Models: uses `business.shipment`; missing `pile`, `tare`.

### +oliveMill
Each pressing with its fruit, yield and free acidity.
Users: oliveGrove.

Screens:
- press log — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `press`, `lot`.

### +jerkyBatches
The smokehouse log of each batch with its temperatures and water activity.
Users: jerkyMaker.

Screens:
- smokehouse log — analytical list — pattern: analytical list

Models: uses `common.compliance`; missing `smokehouse`.

### +teaBlends
The blend sheet of a tea with its leaves and botanicals by weight.
Users: teaBlender.

Screens:
- blend sheet — document view — pattern: document view

Models: uses `business.product`; missing `blend`.

### +violinBuilds
Instruments on the bench by build stage and the plate tuning of each.
Users: violinWorkshop.

Screens:
- bench board — kanban — pattern: kanban
- plate tuning — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `build`, `plate`.

### +hotShop
Bench time at the furnace by gaffer and the annealer loads.
Users: glassblowingStudio.

Screens:
- bench schedule — calendar — pattern: calendar
- annealer loads — list report — pattern: list report

Models: uses `business.appointment`; missing `furnace`, `annealer`.

### +tentPanels
The panel cutting layout of a tent top on the roll.
Users: tentMaker.

Screens:
- panel cutting layout — document view — has: `universal.composed.nestingSheet`

Models: uses `business.order`; missing `panel`, `cut`.

### +trussOrders
The truss profile of an order and the bundles loaded for the job.
Users: trussPlant.

Screens:
- truss profile — document view — has: `universal.composed.trussProfile`
- bundle loads — list report — pattern: list report

Models: uses `business.order`; missing `truss`, `bundle`.

### +springLots
The load test of a spring lot against its rate.
Users: springMaker.

Screens:
- load test — analytical list — pattern: analytical list

Models: uses `common.compliance`; missing `load`, `test`.

### +crateJobs
The crate drawing of an order with its skids and stamp.
Users: crateMaker.

Screens:
- crate drawing — document view — has: `universal.composed.crateDrawing`

Models: uses `business.order`; missing `crate`, `stamp`.

### +stitchJobs
Logos placed in the hoop on a garment and the stitch-out sheet of a run.
Users: embroideryShop.

Screens:
- hoop placement — document view — has: `universal.composed.embroideryPlacement`
- stitch-out sheet — document view — pattern: document view

Models: uses `business.order`; missing `hoop`, `stitch`.

### +ductFittings
The flat pattern of a fitting and the brake schedule of the shop.
Users: sheetMetalShop.

Screens:
- flat pattern — document view — has: `universal.composed.flatPattern`
- brake schedule — list report — pattern: list report

Models: uses `business.order`; missing `flat`, `brake`.

### +seedCleaning
Each lot cleaned with its shrink and the germination tests.
Users: seedCleaner.

Screens:
- cleaning log — list report — pattern: list report
- germination tests — list report — pattern: list report

Models: uses `business.inventory`; missing `lot`, `germ`.

### +windowOrders
The cut list of an order and the glass sizes to order.
Users: windowMaker.

Screens:
- cut list — list report — pattern: list report
- glass order — list report — pattern: list report

Models: uses `business.order`; missing `cut`, `list`, `glass`.

### +garlicCuring
Racks in the curing barn by variety and the seed garlic kept back.
Users: garlicFarm.

Screens:
- curing barn — document view — has: `universal.composed.curingBarn`
- seed stock — list report — pattern: list report

Models: uses `business.inventory`; missing `cure`, `seed`.

### +berryField
Overnight temperatures against the frost sprinklers and the u-pick tally by field.
Users: strawberryFarm.

Screens:
- frost watch — analytical list — pattern: analytical list
- u-pick tally — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `frost`, `picking`.

### +greenhouseRows
Bays and rows of the greenhouse and the trusses picked in each.
Users: tomatoGreenhouse.

Screens:
- bay map — map view — has: `universal.composed.slotBoard`
- truss harvest — list report — pattern: list report

Models: uses `common.place`; missing `bay`, `truss`.

### +turkeyFlocks
A barn's flock weights against target and the processing slots booked.
Users: turkeyFarm.

Screens:
- flock record — analytical list — pattern: analytical list
- processing slots — calendar — pattern: calendar

Models: uses `common.asset`; missing `flock`, `processing`.

### +alpacaHerd
The shearing day order and each fleece's grade.
Users: alpacaFarm.

Screens:
- shearing day — list report — pattern: list report
- fleece grades — transaction entry — pattern: transaction entry

Models: uses `common.asset`; missing `shearing`, `fleece`.

### +deerPaddocks
Paddocks in rotation and the velvet harvested by stag.
Users: deerFarm.

Screens:
- paddock rotation — map view — has: `universal.composed.paddockRotation`
- velvet harvest — list report — pattern: list report

Models: uses `common.place`; missing `paddock`, `velvet`.

### +peanutBuying
The grade sheet of each load bought.
Users: peanutSheller.

Screens:
- load grades — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `grade`.

### +tofuBatches
Each batch from soak to press with its yield.
Users: tofuMaker.

Screens:
- batch log — list report — pattern: list report

Models: uses `business.product`; missing `batch`.

### +dryingRoom
Salami hung in the drying room and each lot's weight loss toward target.
Users: charcuterieMaker.

Screens:
- drying room — document view — has: `universal.composed.slotBoard`
- weight loss — analytical list — pattern: analytical list

Models: uses `common.compliance`; missing `drying`, `loss`.

### +brineCrocks
Fermenting tanks with their brine and the pH trace of each.
Users: pickleMaker.

Screens:
- brine tanks — overview — pattern: overview
- ferment log — analytical list — pattern: analytical list

Models: uses `common.compliance`; missing `brine`, `ph`.

### +saltWorks
The evaporation pans with brine depth and days to harvest.
Users: saltMaker.

Screens:
- evaporation pans — document view — has: `universal.composed.saltPans`

Models: uses `business.product`; missing `pan`.

### +bowBuilds
Bows by build stage and the draw weight test of each.
Users: archeryBowMaker.

Screens:
- bow bench — kanban — pattern: kanban
- draw weight test — analytical list — pattern: analytical list

Models: uses `business.order`; missing `build`, `draw`.

### +organWork
The stop list of an instrument and the voicing of each rank.
Users: pipeOrganBuilder.

Screens:
- stop list — document view — pattern: document view
- pipe voicing — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `stop`, `voicing`.

### +shedOrders
The elevation of a shed as ordered and the build queue.
Users: shedBuilder.

Screens:
- shed elevation — document view — has: `universal.composed.shedElevation`
- build queue — list report — pattern: list report

Models: uses `business.order`; missing `elevation`.

### +boxOrders
The die-cut blank of a box and the corrugator schedule.
Users: cardboardBoxPlant.

Screens:
- box blank — document view — has: `universal.composed.boxBlank`
- corrugator schedule — list report — pattern: list report

Models: uses `business.order`; missing `blank`, `corrugator`.

### +hoseBuilds
The spec of a hose assembly with fittings and crimp.
Users: hydraulicHoseShop.

Screens:
- hose assembly — create and edit form — pattern: create and edit form

Models: uses `business.order`; missing `assembly`.

### +coatJobs
Parts hung on racks in the oven and the cure profile of a run.
Users: powderCoater.

Screens:
- oven racks — document view — has: `universal.composed.slotBoard`
- cure profile — analytical list — pattern: analytical list

Models: uses `business.order`; missing `rack`, `cure`.

### +platingTanks
The tank line with each bath and the titrations due.
Users: platingShop.

Screens:
- tank line — document view — has: `universal.composed.platingLine`
- titrations — list report — pattern: list report

Models: uses `common.compliance`; missing `tank`, `titration`.

### +blockCuring
Kiln loads and the strength of each lot over its curing days.
Users: concreteBlockPlant.

Screens:
- kiln loads — list report — pattern: list report
- strength gain — analytical list — pattern: analytical list

Models: uses `business.product`; missing `kiln`, `strength`.

### +opticalLabJobs
Lens jobs by stage and the frame tracing of a job.
Users: eyeglassLab.

Screens:
- lens jobs — kanban — pattern: kanban
- frame trace — document view — has: `universal.composed.bodySites`

Models: uses `business.order`; missing `job`, `trace`.

### +rabbitHerd
Hutches in the barn by doe and the litters due.
Users: rabbitry.

Screens:
- hutch rows — document view — has: `universal.composed.slotBoard`
- kindling dates — calendar — pattern: calendar

Models: uses `common.asset`; missing `hutch`, `litter`.

### +ginsengBeds
Beds under shade cloth by planting year and the roots dug.
Users: ginsengGrower.

Screens:
- shade beds — map view — has: `universal.composed.slotBoard`
- root dig — list report — pattern: list report

Models: uses `common.place`; missing `shade`, `bed`, `dig`.

### +tobaccoCure
Sticks hung in the curing barn by tier and the leaf grades sold.
Users: tobaccoFarm.

Screens:
- barn tiers — document view — has: `universal.composed.tobaccoBarnTiers`
- leaf grades — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `barn`, `tier`, `grade`.

### +embryoFlushes
The flush results of each donor cow and the recipients synced for transfer.
Users: embryoTransfer.

Screens:
- flush results — list report — pattern: list report
- recipient sync — calendar — pattern: calendar

Models: uses `common.asset`; missing `flush`, `recipient`.

### +spawnRuns
Spawn bags on the shelves by stage and the lineage of each culture.
Users: spawnLab.

Screens:
- spawn shelves — document view — has: `universal.composed.spawnShelves`
- culture lineage — list report — pattern: list report

Models: uses `business.inventory`; missing `culture`, `bag`.

### +logHomes
A wall's logs course by course and the build stage of each home.
Users: logHomeBuilder.

Screens:
- wall courses — document view — has: `universal.composed.logCourses`
- build stages — kanban — pattern: kanban

Models: uses `business.order`; missing `log`, `course`.

### +poleBarns
The post layout of a barn and the quote by size and options.
Users: poleBarnBuilder.

Screens:
- post layout — document view — has: `universal.composed.postLayout`
- barn quote — create and edit form — pattern: create and edit form

Models: uses `business.order`; missing `post`, `truss`.

### +stairJobs
The stair in section with rise and tread and the railing parts list.
Users: stairBuilder.

Screens:
- stair section — document view — has: `universal.composed.stairSection`
- railing parts — list report — pattern: list report

Models: uses `business.order`; missing `rise`, `tread`.

### +floorCoats
A garage floor job by coat with cure times and the slab moisture test.
Users: epoxyFloors.

Screens:
- coat schedule — list report — pattern: list report
- moisture test — transaction entry — pattern: transaction entry

Models: uses `business.work`; missing `coat`, `moisture`.

### +boreJobs
The bore profile under a road with depth by rod and the locate tickets.
Users: directionalBoring.

Screens:
- bore profile — document view — has: `universal.composed.boreProfile`
- locate tickets — list report — pattern: list report

Models: uses `business.work`; missing `bore`, `locate`.

### +towerWork
The tower elevation with antennas by height and the climb safety checklist.
Users: towerCrew.

Screens:
- tower elevation — document view — has: `universal.composed.towerAntennaStack`
- climb checklist — checklist — pattern: checklist

Models: uses `business.work`; missing `climb`, `antenna`.

### +brickFiring
The setting of bricks on a kiln car and the firing curve of a kiln.
Users: brickPlant.

Screens:
- kiln car setting — document view — has: `universal.composed.kilnCarSetting`
- firing curve — analytical list — pattern: analytical list

Models: uses `business.product`; missing `kiln`, `car`, `firing`.

### +smokeRuns
Racks in the smoker by lot and the temperature log of a run.
Users: fishSmokehouse.

Screens:
- smoker racks — document view — has: `universal.composed.slotBoard`
- smoke temperatures — analytical list — pattern: analytical list

Models: uses `common.compliance`; missing `rack`, `temperature`.

### +sakeBatches
Rice polishing by lot and the mash readings by day.
Users: sakeBrewery.

Screens:
- rice polishing — list report — pattern: list report
- mash readings — analytical list — pattern: analytical list

Models: uses `business.product`; missing `polish`, `mash`.

### +candyBatches
Batches by candy with their cook temperatures and the pieces made.
Users: candyKitchen.

Screens:
- cook batches — list report — pattern: list report

Models: uses `business.product`; missing `batch`, `temperature`.

### +toyBench
The cut list of a toy and the orders by finish stage.
Users: woodenToyMaker.

Screens:
- toy cut list — document view — has: `universal.composed.nestingSheet`
- finish stages — kanban — pattern: kanban

Models: uses `business.order`; missing `part`, `finish`.

### +rodBuilds
The guide spacing of a custom rod and the builds on order.
Users: rodBuilder.

Screens:
- guide spacing — document view — has: `universal.composed.guideSpacing`
- rod orders — list report — pattern: list report

Models: uses `business.order`; missing `guide`, `spacing`.

### +hatOrders
A client's head measurements and the hats by blocking stage.
Users: milliner.

Screens:
- head fitting — create and edit form — pattern: create and edit form
- blocking stages — kanban — pattern: kanban

Models: uses `business.order`; missing `fitting`, `block`.

### +bootOrders
A foot tracing with its measurements and the boots on the bench.
Users: bootMaker.

Screens:
- foot tracing — document view — has: `universal.composed.bodySites`
- boot bench — kanban — pattern: kanban

Models: uses `business.order`; missing `last`, `measure`.

### +hydroPlant
River flow and output by day and the intake to turbine profile.
Users: smallHydro.

Screens:
- flow and output — analytical list — pattern: analytical list
- penstock profile — document view — has: `universal.composed.penstockProfile`

Models: uses `common.asset`; missing `flow`, `head`.

### +quailFlock
Brooder pens by hatch week and the hatch rate of each setting.
Users: quailFarm.

Screens:
- brooder pens — document view — has: `universal.composed.quailBrooderPens`
- hatch rates — analytical list — pattern: analytical list

Models: uses `common.asset`; missing `brooder`, `hatch`.

### +elkHerd
Velvet antler cut by bull and the pastures the herd moves through.
Users: elkRanch.

Screens:
- velvet harvest — transaction entry — pattern: transaction entry
- pasture rotation — map view — has: `universal.composed.paddockRotation`

Models: uses `common.asset`; missing `velvet`, `pasture`.

### +shrimpTanks
Raceway tanks by stocking date and the water readings of each tank.
Users: shrimpFarm.

Screens:
- raceway tanks — document view — has: `universal.composed.slotBoard`
- tank water — analytical list — has: `universal.composed.waterReadingsChart`

Models: uses `common.asset`; missing `tank`, `water`.

### +truffleGround
Inoculated trees in their grid and the dog hunts with the finds.
Users: truffleOrchard.

Screens:
- tree grid — document view — has: `universal.composed.slotBoard`
- dog hunts — list report — pattern: list report

Models: uses `common.place`; missing `tree`, `hunt`.

### +wildRice
The lake beds by ripeness and the green rice bought from ricers.
Users: wildRiceHarvester.

Screens:
- lake beds — map view — has: `universal.composed.slotBoard`
- green rice buys — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `bed`, `green`, `rice`.

### +sorghumCooks
The evaporator pan from juice to syrup and the brix by cook.
Users: sorghumMill.

Screens:
- evaporator pan — document view — has: `universal.composed.sorghumEvaporator`
- juice brix — analytical list — pattern: analytical list

Models: uses `business.product`; missing `pan`, `brix`.

### +canoeBuilds
The station molds along a hull and the build log of each canoe.
Users: canoeBuilder.

Screens:
- hull stations — document view — has: `universal.composed.canoeStations`
- build log — list report — pattern: list report

Models: uses `business.order`; missing `station`, `plank`.

### +gunsmithBench
Repair and build jobs by stage and the barrel measurements of a job.
Users: gunsmith.

Screens:
- bench jobs — kanban — pattern: kanban
- barrel measurements — create and edit form — pattern: create and edit form

Models: uses `business.work`; missing `job`, `barrel`.

### +mosaicWork
The full-size cartoon of a mosaic by color and the commissions by stage.
Users: mosaicStudio.

Screens:
- mosaic cartoon — document view — has: `universal.composed.mosaicCartoon`
- commissions — kanban — pattern: kanban

Models: uses `business.order`; missing `cartoon`, `tessera`.

### +pressJobs
A locked-up form in the chase and the job ticket of a run.
Users: letterpressPrinter.

Screens:
- press form — document view — has: `universal.composed.letterpressForm`
- job ticket — create and edit form — pattern: create and edit form

Models: uses `business.order`; missing `form`, `run`.

### +patternWork
A pattern with shrink and draft allowances and the patterns kept for customers.
Users: patternShop.

Screens:
- pattern drawing — document view — has: `universal.composed.castingPattern`
- pattern storage — list report — pattern: list report

Models: uses `business.product`; missing `pattern`, `shrink`.

### +boardBuilds
Parts placed on a board by reference and the reflow oven profile.
Users: pcbAssembler.

Screens:
- board placement — document view — has: `universal.composed.pcbPlacement`
- reflow profile — analytical list — pattern: analytical list

Models: uses `business.order`; missing `placement`, `reflow`.

### +saunaKits
A sauna plan with benches and heater clearance and the kits on order.
Users: saunaBuilder.

Screens:
- sauna plan — document view — has: `universal.composed.saunaPlan`
- kit orders — list report — pattern: list report

Models: uses `business.order`; missing `bench`, `heater`.

### +playgroundJobs
Play equipment with its fall zones and the safety audit of a site.
Users: playgroundInstaller.

Screens:
- fall zones — document view — has: `universal.composed.siteMarks`
- safety audit — checklist — pattern: checklist

Models: uses `business.work`; missing `fall`, `zone`, `audit`.

### +seawallJobs
The wall in section with tie-backs and the low-tide work windows.
Users: seawallContractor.

Screens:
- wall section — document view — has: `universal.composed.seawallSection`
- tide windows — calendar — pattern: calendar

Models: uses `business.work`; missing `section`, `tide`.

### +cleanroomJobs
Rooms by cleanliness class with pressures and the particle counts at sign-off.
Users: cleanroomBuilder.

Screens:
- room classes — document view — has: `universal.composed.cleanroomLayout`
- particle counts — analytical list — pattern: analytical list

Models: uses `business.work`; missing `class`, `particle`.

### +foamJobs
The board feet of foam by area and the thickness checks on the wall.
Users: sprayFoamInsulator.

Screens:
- foam takeoff — create and edit form — pattern: create and edit form
- thickness checks — transaction entry — pattern: transaction entry

Models: uses `business.work`; missing `takeoff`, `thickness`.

### +sidingJobs
Each wall of the house with its openings and the material order.
Users: sidingContractor.

Screens:
- wall elevations — document view — has: `universal.composed.sidingElevation`
- material order — list report — pattern: list report

Models: uses `business.order`; missing `elevation`, `square`.

### +hideLots
Hide lots by source and the drums by tanning stage.
Users: tannery.

Screens:
- hide lots — list report — pattern: list report
- drum stages — kanban — pattern: kanban

Models: uses `business.product`; missing `hide`, `drum`.

### +bellCasting
The profile of a bell in section and the partials heard at tuning.
Users: bellFoundry.

Screens:
- bell profile — document view — has: `universal.composed.bellProfile`
- tuning partials — analytical list — pattern: analytical list

Models: uses `business.product`; missing `profile`, `partial`.

### +cricketBins
Rearing bins by hatch date and the harvest weight of each bin.
Users: cricketFarm.

Screens:
- rearing bins — analytical list — pattern: analytical list
- bin harvests — list report — pattern: list report

Models: uses `business.product`; missing `bin`, `harvest`.

### +kelpLines
The longlines on the lease and the wet weight cut from each.
Users: seaweedFarm.

Screens:
- lease longlines — map view — has: `universal.composed.leaseGear`
- line harvests — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `longline`, `harvest`.

### +saffronBeds
Corm beds and the daily flower pick dried to threads.
Users: saffronGrower.

Screens:
- corm beds — document view — has: `universal.composed.slotBoard`
- flower picks — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `bed`, `pick`.

### +snailPens
Breeding pens by clutch and the pens ready to purge and sell.
Users: snailFarm.

Screens:
- breeding pens — analytical list — pattern: analytical list
- purge and sale — worklist — pattern: worklist

Models: uses `common.asset`; missing `pen`, `clutch`.

### +duckFlocks
Flocks by barn with daily eggs and the processing dates.
Users: duckFarm.

Screens:
- barn flocks — analytical list — pattern: analytical list
- processing schedule — calendar — pattern: calendar

Models: uses `common.asset`; missing `flock`, `egg`.

### +tilapiaTanks
Grow-out tanks by cohort and the water readings of each.
Users: tilapiaFarm.

Screens:
- grow-out tanks — analytical list — pattern: analytical list
- tank water — analytical list — has: `universal.composed.waterReadingsChart`

Models: uses `common.asset`; missing `tank`, `water`.

### +sturgeonStock
Tagged fish by maturity scan and the caviar tins by lot and permit.
Users: sturgeonCaviar.

Screens:
- maturity scans — list report — pattern: list report
- caviar lots — list report — pattern: list report

Models: uses `common.asset`; missing `fish`, `tin`.

### +quinoaFields
Fields by variety and the cleaned lots with saponin test.
Users: quinoaGrower.

Screens:
- fields by variety — map view — pattern: map view
- cleaned lots — list report — pattern: list report

Models: uses `business.product`; missing `field`, `lot`.

### +wasabiBeds
Shaded beds by planting and the rhizomes sold by grade.
Users: wasabiGrower.

Screens:
- shade beds — document view — has: `universal.composed.slotBoard`
- rhizome grades — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `bed`, `rhizome`.

### +peatBog
Bog fields milled and the stockpiles with restoration duties.
Users: peatHarvester.

Screens:
- bog fields — map view — has: `universal.composed.slotBoard`
- stockpiles — list report — pattern: list report

Models: uses `common.place`; missing `field`, `stockpile`.

### +pitTickets
Scale tickets by truck and the stockpiles by product.
Users: gravelPit.

Screens:
- scale tickets — transaction entry — pattern: transaction entry
- product piles — analytical list — pattern: analytical list

Models: uses `business.order`; missing `ticket`, `pile`.

### +terrazzoFloors
The floor pattern by divider strip and the mix of each pour.
Users: terrazzoContractor.

Screens:
- floor pattern — document view — has: `universal.composed.terrazzoFloor`
- pour log — list report — pattern: list report

Models: uses `business.project`; missing `pour`, `mix`.

### +plasterJobs
Walls by room and the coats applied with their cure times.
Users: plasterer.

Screens:
- room walls — checklist — pattern: checklist
- coat cure — list report — pattern: list report

Models: uses `business.project`; missing `wall`, `coat`.

### +pondBuilds
The pond outline with depths and the liner size worked from it.
Users: pondBuilder.

Screens:
- pond plan — document view — has: `universal.composed.pondLinerPlan`
- build quote — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `pond`, `liner`.

### +pileLogs
The pile plan by number and the driving record of each pile.
Users: pileDriver.

Screens:
- pile plan — document view — has: `universal.composed.siteMarks`
- driving record — transaction entry — has: `universal.composed.depthLog`

Models: uses `business.project`; missing `pile`, `blow`.

### +broomShop
Broomcorn stock by hurl length and the broom orders by style.
Users: broomMaker.

Screens:
- broomcorn stock — list report — pattern: list report
- broom orders — kanban — pattern: kanban

Models: uses `business.product`; missing `broomcorn`, `order`.

### +meadBatches
Ferments by honey and the gravity readings to bottling.
Users: meadery.

Screens:
- ferment batches — list report — pattern: list report
- gravity readings — analytical list — pattern: analytical list

Models: uses `business.product`; missing `batch`, `gravity`.

### +shingleMill
Cedar blocks bought and shingle bundles by grade.
Users: shingleMill.

Screens:
- block receipts — transaction entry — pattern: transaction entry
- bundle grades — analytical list — pattern: analytical list

Models: uses `business.inventory`; missing `block`, `bundle`.

### +pistachioBlocks
Orchard blocks by variety and the loads delivered to the huller.
Users: pistachioOrchard.

Screens:
- orchard blocks — map view — has: `universal.composed.slotBoard`
- huller loads — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `block`, `huller`, `load`.

### +catfishPonds
Night oxygen readings by pond and the fish stocked and harvested from each.
Users: catfishFarm.

Screens:
- pond oxygen — analytical list — has: `universal.composed.waterReadingsChart`
- pond inventory — analytical list — pattern: analytical list

Models: uses `common.asset`; missing `pond`, `oxygen`, `reading`.

### +hazelnutRows
Rows by variety and pollinizer and the nuts swept from the orchard floor.
Users: hazelnutOrchard.

Screens:
- orchard rows — document view — has: `universal.composed.slotBoard`
- sweep harvests — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `row`, `sweep`.

### +hatchSettings
Eggs set by incubator and the chicks hatched and shipped from each setting.
Users: chickHatchery.

Screens:
- incubator settings — list report — pattern: list report
- hatch results — analytical list — pattern: analytical list

Models: uses `business.order`; missing `setting`, `hatch`.

### +shearingRuns
The shearing run from farm to farm and the tally of sheep shorn at each.
Users: sheepShearer.

Screens:
- shearing run — map view — has: `universal.composed.routeLine`
- clip tally — transaction entry — pattern: transaction entry

Models: uses `business.invoice`; missing `flock`, `visit`, `clip`, `tally`.

### +aiBreedings
Straws in the semen tank by bull and the cows bred at each farm.
Users: cattleAiTechnician.

Screens:
- semen tank — document view — has: `universal.composed.slotBoard`
- breedings — list report — pattern: list report

Models: uses `business.inventory`; missing `breeding`, `semen`, `straw`.

### +mintStills
Still runs by field and the oil drums filled and sold.
Users: mintDistillery.

Screens:
- still runs — transaction entry — pattern: transaction entry
- oil drums — list report — pattern: list report

Models: uses `business.product`; missing `still`, `run`, `oil`, `drum`.

### +stoneBlocks
Blocks cut on each bench and the block yard by size and grade.
Users: dimensionStoneQuarry.

Screens:
- bench plan — document view — has: `universal.composed.gradeControl`
- block yard — list report — pattern: list report

Models: uses `business.inventory`; missing `block`, `bench`.

### +feeDigs
Dig passes and buckets sold at the gate and the finds cut or set.
Users: feeDigMine.

Screens:
- dig passes — register — pattern: register
- finds to cut — list report — pattern: list report

Models: uses `industry.retail.pointOfSale`; missing `dig`, `pass`, `find`.

### +digesterFeed
Feedstock loads into the digester and the gas and power it made.
Users: biogasDigester.

Screens:
- feedstock loads — transaction entry — pattern: transaction entry
- gas and power — analytical list — pattern: analytical list

Models: uses `science.measurement`; missing `feedstock`, `load`, `gas`, `reading`.

### +stripingJobs
The striping layout of each lot and the jobs booked for nights and weekends.
Users: lineStriping.

Screens:
- lot layout — document view — has: `universal.composed.stripingLayout`
- job schedule — calendar — pattern: calendar

Models: uses `business.project`; missing `layout`, `stall`.

### +lightningSystems
The air terminals, conductors and ground rods on each roof and the certification inspection.
Users: lightningProtection.

Screens:
- protection plan — document view — has: `universal.composed.siteMarks`
- certification inspection — checklist — pattern: checklist

Models: uses `business.project`; missing `air`, `terminal`, `down`, `conductor`.

### +shotcreteShoots
Each shoot with its yards placed and the thickness checks taken on the shell.
Users: shotcreteContractor.

Screens:
- shoot log — list report — pattern: list report
- thickness checks — analytical list — pattern: analytical list

Models: uses `business.project`; missing `shoot`, `thickness`, `check`.

### +courtBuilds
The court drawn with its lines, net, fence and slope, and the surface coats applied.
Users: tennisCourtBuilder.

Screens:
- court layout — document view — has: `universal.composed.courtLayout`
- surface coats — list report — pattern: list report

Models: uses `business.project`; missing `court`, `coat`.

### +turfInstalls
The yard measured for turf and the installs booked.
Users: artificialTurf.

Screens:
- yard measure — map view — has: `universal.composed.propertyMeasure`
- install schedule — calendar — pattern: calendar

Models: uses `business.project`; missing `area`, `install`.

### +filmJobs
A quote by window and film, and the film rolls on hand.
Users: windowFilm.

Screens:
- film quote — transaction entry — pattern: transaction entry
- film rolls — list report — pattern: list report

Models: uses `business.order`; missing `window`, `film`, `roll`.

### +closetDesigns
The closet run drawn with its widths and the panels it cuts, and the installs booked.
Users: closetInstaller.

Screens:
- closet design — document view — has: `universal.composed.cabinetPlan`
- install schedule — calendar — pattern: calendar

Models: uses `business.project`; missing `design`, `panel`.

### +radonSystems
The suction point and pipe run on the basement plan and the radon tests before and after.
Users: radonMitigation.

Screens:
- system plan — document view — has: `universal.composed.basementPlan`
- radon tests — analytical list — pattern: analytical list

Models: uses `science.measurement`; missing `system`, `radon`, `test`.

### +loopFields
The bores of each loop field and the log of each bore.
Users: geothermalDriller.

Screens:
- loop field — document view — has: `universal.composed.siteMarks`
- bore log — document view — has: `universal.composed.depthLog`

Models: uses `science.earth.borehole`; missing `bore`, `loop`.

### +vacDigs
Digs by locate ticket and the spoil dumped from each truck.
Users: hydroExcavation.

Screens:
- dig tickets — worklist — pattern: worklist
- spoil dumps — list report — pattern: list report

Models: uses `business.workEffort`; missing `dig`, `locate`, `ticket`.

### +perfumeFormulas
Formulas by note and the batches macerating until they are ready.
Users: perfumer.

Screens:
- formulas — transaction entry — pattern: transaction entry
- macerating batches — list report — pattern: list report

Models: uses `business.product`; missing `formula`, `maceration`.

### +jamBatches
The batch record of each cook and the jar lots on hand.
Users: jamMaker.

Screens:
- batch record — document view — has: `universal.composed.batchRecord`
- jar lots — list report — pattern: list report

Models: uses `business.product`; missing `batch`, `jar`, `lot`.

### +vinegarBarrels
Acidity of each barrel over its weeks and the bottlings drawn off.
Users: vinegarMaker.

Screens:
- barrel acidity — analytical list — pattern: analytical list
- bottlings — list report — pattern: list report

Models: uses `business.product`; missing `barrel`, `acidity`.

### +ropeLays
Orders by construction and diameter and the break tests of each lay.
Users: ropeMaker.

Screens:
- rope orders — list report — pattern: list report
- break tests — analytical list — pattern: analytical list

Models: uses `business.order`; missing `lay`, `break`, `test`.

### +drumBuilds
Custom kits moving from shell to finish to hardware.
Users: drumMaker.

Screens:
- build board — kanban — pattern: kanban
- shell stock — list report — pattern: list report

Models: uses `business.order`; missing `shell`, `finish`.

### +boardPresses
The board shape of each model and the press schedule.
Users: snowboardMaker.

Screens:
- board shape — document view — has: `universal.composed.boardShape`
- press schedule — calendar — pattern: calendar

Models: uses `business.product`; missing `shape`, `press`.

### +cueOrders
Each cue order with its woods, inlays and joint, and the work on it.
Users: cueMaker.

Screens:
- cue order — object page — pattern: object page
- wood stock — list report — pattern: list report

Models: uses `business.order`; missing `cue`, `inlay`.

### +flagProofs
Design proofs for the customer to mark up and the orders in production.
Users: flagMaker.

Screens:
- design proof — document view — has: `universal.composed.proofPins`
- orders — list report — pattern: list report

Models: uses `business.order`; missing `design`, `proof`, `order`.

### +pressRuns
Press runs by title and the test pressings waiting on the label.
Users: recordPressing.

Screens:
- press runs — list report — pattern: list report
- test pressings — worklist — pattern: worklist

Models: uses `manufacturing.productionRun`; missing `press`, `run`, `test`, `pressing`.

### +avocadoPicks
Grove blocks by variety and the bins picked to the packer.
Users: avocadoGrove.

Screens:
- grove blocks — map view — has: `universal.composed.slotBoard`
- picked bins — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `block`, `bin`.

### +emuPens
Birds by pen and the emu oil batches rendered.
Users: emuFarm.

Screens:
- pens — list report — pattern: list report
- oil batches — list report — pattern: list report

Models: uses `business.product`; missing `pen`, `oil`, `batch`.

### +clamBeds
Clam bags on the lease by grade and the tag on each harvested bag.
Users: clamFarm.

Screens:
- lease bags — document view — has: `universal.composed.leaseGear`
- harvest tags — document view — has: `universal.composed.paperForm`

Models: uses `common.place`; missing `bag`, `harvest`, `tag`.

### +troutRaceways
Fish in each raceway by size and the water readings.
Users: troutFarm.

Screens:
- raceway stock — analytical list — pattern: analytical list
- water readings — analytical list — has: `universal.composed.waterReadingsChart`

Models: uses `common.asset`; missing `raceway`, `reading`.

### +cherryRows
Rows by variety and the lugs picked by each crew.
Users: cherryOrchard.

Screens:
- orchard rows — document view — has: `universal.composed.slotBoard`
- crew picks — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `row`, `lug`.

### +forageFinds
Patches found on a map and the pounds sold to restaurants.
Users: wildMushroomForager.

Screens:
- patches — map view — pattern: map view
- sales — list report — pattern: list report

Models: uses `business.product`; missing `patch`, `sale`.

### +horsesInTraining
Horses in training for their owners and the sessions on the calendar.
Users: horseTrainer.

Screens:
- horses — list report — pattern: list report
- sessions — calendar — pattern: calendar

Models: uses `common.asset`; missing `horse`, `session`.

### +cottonModules
Fields by variety and the modules built and hauled to the gin.
Users: cottonFarm.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- module tickets — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `field`, `module`.

### +palmWork
Palms by block and the pollination and bunch work due on each.
Users: dateGrove.

Screens:
- palms — list report — pattern: list report
- palm work — worklist — pattern: worklist

Models: uses `common.place`; missing `palm`, `pollination`.

### +aquaponicLoop
Fish tank water readings and the grow towers by crop.
Users: aquaponicsFarm.

Screens:
- tank water — analytical list — has: `universal.composed.waterReadingsChart`
- grow towers — document view — has: `universal.composed.slotBoard`

Models: uses `science.measurement`; missing `tank`, `tower`.

### +placerClaims
Claims on the map and the gold weighed at each cleanup.
Users: placerMine.

Screens:
- claims — map view — pattern: map view
- cleanups — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `claim`, `cleanup`.

### +heatMeters
Customer heat meters and the plant's output by day.
Users: districtHeating.

Screens:
- heat meters — list report — pattern: list report
- plant output — analytical list — pattern: analytical list

Models: uses `common.asset`; missing `meter`, `plant`, `output`.

### +ceilingGrids
The ceiling grid on the room plan with cut tiles, and the jobs.
Users: acousticalCeiling.

Screens:
- ceiling grid — document view — has: `universal.composed.tileLayout`
- jobs — calendar — pattern: calendar

Models: uses `business.project`; missing `grid`, `tile`.

### +firestopLog
Each penetration sealed with its listed system and the inspection.
Users: firestopContractor.

Screens:
- penetrations — mobile task — pattern: mobile task
- inspection — checklist — pattern: checklist

Models: uses `common.compliance`; missing `penetration`, `system`.

### +tubJobs
Jobs booked and the prep and cure checks on each.
Users: bathRefinishing.

Screens:
- jobs — calendar — pattern: calendar
- prep and cure — checklist — pattern: checklist

Models: uses `business.workEffort`; missing `job`, `cure`.

### +shelterInstalls
Installs booked and each shelter registered with the county.
Users: stormShelterInstaller.

Screens:
- installs — calendar — pattern: calendar
- registration — create and edit form — pattern: create and edit form

Models: uses `business.project`; missing `shelter`, `registration`.

### +chargerInstalls
The site survey with panel capacity and the permits on each job.
Users: evChargerInstaller.

Screens:
- site survey — create and edit form — pattern: create and edit form
- permits — worklist — pattern: worklist

Models: uses `business.project`; missing `site`, `survey`, `permit`.

### +generatorService
Installs and the yearly service plans on each generator.
Users: generatorInstaller.

Screens:
- installs — calendar — pattern: calendar
- service plans — list report — pattern: list report

Models: uses `business.subscription`; missing `install`, `service`, `plan`.

### +backflowTests
Assemblies due for their yearly test and the test reports.
Users: backflowTester.

Screens:
- due tests — worklist — pattern: worklist
- test report — create and edit form — pattern: create and edit form

Models: uses `common.compliance`; missing `assembly`, `test`.

### +gutterInstalls
Gutter runs on the roof and the quote from their lengths.
Users: gutterInstaller.

Screens:
- gutter runs — document view — has: `universal.composed.gutterRun`
- quote — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `run`, `quote`.

### +pierRepairs
Piers on the footprint and the floor elevations before and after.
Users: foundationRepair.

Screens:
- pier plan — document view — has: `universal.composed.siteMarks`
- elevations — analytical list — pattern: analytical list

Models: uses `business.project`; missing `pier`, `elevation`.

### +hardscapeJobs
The yard measured by area and the pavers and base it takes.
Users: hardscapeContractor.

Screens:
- yard measure — map view — has: `universal.composed.propertyMeasure`
- material takeoff — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `area`, `takeoff`.

### +granolaBatches
The batch record of each bake and the wholesale orders.
Users: granolaMaker.

Screens:
- batch record — document view — has: `universal.composed.batchRecord`
- orders — list report — pattern: list report

Models: uses `business.product`; missing `batch`, `order`.

### +nutBatches
Batches by nut and the allergen cleanouts between them.
Users: nutButterMaker.

Screens:
- batches — list report — pattern: list report
- allergen cleanouts — checklist — pattern: checklist

Models: uses `common.compliance`; missing `batch`, `allergen`, `check`.

### +dumplingRuns
Daily production by filling and the wholesale orders.
Users: dumplingMaker.

Screens:
- production — transaction entry — pattern: transaction entry
- orders — list report — pattern: list report

Models: uses `business.order`; missing `production`, `order`.

### +quiltQueue
Quilts in the queue by stage and the price by size and pattern.
Users: longarmQuilter.

Screens:
- quilt queue — kanban — pattern: kanban
- pricing — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `quilt`, `pantograph`.

### +boardSets
Custom sets by stage and the wrap proof for each.
Users: cornholeBoardMaker.

Screens:
- orders — kanban — pattern: kanban
- wrap proof — document view — has: `universal.composed.proofPins`

Models: uses `business.order`; missing `set`, `wrap`, `proof`.

### +treatBakes
Bakes by recipe and the wholesale orders to pet shops.
Users: dogTreatBakery.

Screens:
- bakes — list report — pattern: list report
- wholesale orders — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `bake`, `order`.

### +medalRuns
Design proofs for each event and the runs in production.
Users: medalMaker.

Screens:
- design proof — document view — has: `universal.composed.proofPins`
- runs — list report — pattern: list report

Models: uses `business.order`; missing `design`, `run`.

### +hullerLots
Grower loads hulled and dried and each lot traced to the packer.
Users: walnutHuller.

Screens:
- hulling runs — transaction entry — pattern: transaction entry
- lot trace — document view — has: `universal.composed.lotTrace`

Models: uses `business.order`; missing `grower`, `lot`, `dryer`, `bin`.

### +bambooGroves
Groves by species and the culm and plant orders.
Users: bambooGrower.

Screens:
- groves — map view — has: `universal.composed.slotBoard`
- orders — list report — pattern: list report

Models: uses `common.place`; missing `grove`, `culm`, `order`.

### +camelMilkings
The herd and the milk weighed from each camel.
Users: camelDairy.

Screens:
- herd — list report — pattern: list report
- milkings — transaction entry — pattern: transaction entry

Models: uses `common.asset`; missing `camel`, `milking`.

### +ostrichPens
Birds by pen and the eggs in the incubator by set date.
Users: ostrichFarm.

Screens:
- pens — list report — pattern: list report
- incubation — calendar — pattern: calendar

Models: uses `common.asset`; missing `pen`, `egg`.

### +pearlLines
Mussel lines on the lease and the pearls graded at harvest.
Users: pearlFarm.

Screens:
- lease lines — document view — has: `universal.composed.leaseGear`
- grading — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `line`, `harvest`, `grade`.

### +spongeDives
Each dive with its catch and the sponge lots sold by grade.
Users: spongeDiver.

Screens:
- dive log — transaction entry — pattern: transaction entry
- sponge lots — list report — pattern: list report

Models: uses `business.product`; missing `dive`, `sponge`, `lot`.

### +frogPonds
Ponds by stage of frog and the sales to labs and restaurants.
Users: frogFarm.

Screens:
- ponds — list report — pattern: list report
- sales — list report — pattern: list report

Models: uses `common.asset`; missing `pond`, `sale`.

### +gourdFields
Fields by gourd variety and the orders from crafters.
Users: gourdFarm.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- crafter orders — list report — pattern: list report

Models: uses `common.place`; missing `field`, `crafter`, `order`.

### +sunflowerVisits
Fields in bloom and the timed visits sold for each weekend.
Users: sunflowerFarm.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- visits — calendar — pattern: calendar

Models: uses `industry.hospitality.reservation`; missing `field`, `visit`.

### +figPackouts
Rows by variety and the packouts each day.
Users: figOrchard.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- packouts — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `row`, `packout`.

### +kiwiStorage
Vine blocks by variety and the bins in cold storage by sugar reading.
Users: kiwiVineyard.

Screens:
- blocks — map view — has: `universal.composed.slotBoard`
- cold storage — list report — pattern: list report

Models: uses `business.inventory`; missing `block`, `storage`, `bin`.

### +pawpawRows
Rows by cultivar and the fruit and pulp sold.
Users: pawpawGrower.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- sales — list report — pattern: list report

Models: uses `business.product`; missing `row`, `sale`.

### +persimmonDrying
Rows by variety and the batches hung to dry by day.
Users: persimmonFarm.

Screens:
- rows — list report — pattern: list report
- drying batches — list report — pattern: list report

Models: uses `business.product`; missing `row`, `drying`, `batch`.

### +jojobaHarvest
Fields of shrubs and the seed harvested from each.
Users: jojobaFarm.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- harvests — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `field`, `harvest`.

### +guayuleBatches
Fields by stand age and the rubber extraction batches.
Users: guayuleFarm.

Screens:
- fields — map view — pattern: map view
- extraction batches — list report — pattern: list report

Models: uses `business.product`; missing `field`, `extraction`, `batch`.

### +willowBeds
Beds by variety and the bundles cut and sold.
Users: willowGrower.

Screens:
- beds — document view — has: `universal.composed.slotBoard`
- bundles — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `bed`, `bundle`.

### +resinTrees
Tapped trees in the stand and the resin collected each round.
Users: pineResin.

Screens:
- tapped trees — map view — has: `universal.composed.siteMarks`
- collections — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `tree`, `collection`.

### +strawTracts
Tracts raked under lease and the bales counted from each.
Users: pineStrawBaler.

Screens:
- tracts — map view — pattern: map view
- bale counts — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `tract`, `bale`, `count`.

### +disposalTickets
Trucks unloaded by ticket and the tank and injection levels.
Users: saltwaterDisposal.

Screens:
- truck tickets — transaction entry — has: `universal.composed.fieldTicket`
- tank levels — analytical list — pattern: analytical list

Models: uses `common.compliance`; missing `truck`, `ticket`, `tank`, `level`.

### +pumiceLoads
The faces being worked and each load weighed out.
Users: pumiceQuarry.

Screens:
- faces — map view — pattern: map view
- scale tickets — transaction entry — has: `universal.composed.paperForm`

Models: uses `business.order`; missing `face`, `load`.

### +fossilFinds
Specimens found by grid square and the specimens prepared for sale.
Users: fossilQuarry.

Screens:
- quarry grid — document view — has: `universal.composed.testPitGrid`
- specimens — list report — pattern: list report

Models: uses `business.product`; missing `grid`, `square`, `specimen`.

### +arrayOutput
Panel rows due for cleaning and the output by day.
Users: solarFarmOperator.

Screens:
- array cleaning — document view — has: `universal.composed.panelArrayCleaning`
- output — analytical list — pattern: analytical list

Models: uses `common.asset`; missing `row`, `output`.

### +dredgeJobs
Depths sounded before and after and the jobs by stage.
Users: dredgingContractor.

Screens:
- soundings — map view — has: `universal.composed.siteMarks`
- jobs — list report — pattern: list report

Models: uses `business.project`; missing `sounding`, `job`.

### +stuccoJobs
Each wall in elevation with its area and the jobs booked.
Users: stuccoContractor.

Screens:
- elevations — document view — has: `universal.composed.sidingElevation`
- jobs — calendar — pattern: calendar

Models: uses `business.project`; missing `wall`, `job`.

### +coreTickets
Cuts and cores marked on the floor and the ticket for each job.
Users: concreteCutting.

Screens:
- cut plan — document view — pattern: document view
- tickets — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `cut`, `ticket`.

### +cableRuns
Cable runs and drops on the floor plan and the jobs by stage.
Users: lowVoltageContractor.

Screens:
- cable runs — document view — has: `universal.composed.floorPlan`
- jobs — kanban — pattern: kanban

Models: uses `business.project`; missing `run`, `job`.

### +homeDevices
Devices by room and the installs booked.
Users: smartHomeInstaller.

Screens:
- devices — list report — pattern: list report
- installs — calendar — pattern: calendar

Models: uses `business.project`; missing `device`, `job`.

### +boilerPlans
Boilers by building and the service visits due.
Users: boilerService.

Screens:
- boilers — list report — pattern: list report
- service due — worklist — pattern: worklist

Models: uses `business.subscription`; missing `boiler`, `service`, `plan`.

### +thatchJobs
Each roof measured for reed and the jobs booked.
Users: thatcher.

Screens:
- roof measure — document view — has: `universal.composed.roofPlan`
- jobs — calendar — pattern: calendar

Models: uses `business.project`; missing `roof`, `job`.

### +wallRuns
Wall runs on the property and the quote by length and height.
Users: dryStoneWaller.

Screens:
- wall runs — map view — has: `universal.composed.fenceLayout`
- quote — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `wall`, `run`, `quote`.

### +frameBents
The bents of each frame and the joinery by stage.
Users: timberFramer.

Screens:
- bents — document view — has: `universal.composed.trussProfile`
- joinery — kanban — pattern: kanban

Models: uses `business.project`; missing `bent`, `joint`.

### +baleWalls
The wall plan and the moisture readings in the bales.
Users: strawBaleBuilder.

Screens:
- wall plan — document view — pattern: document view
- moisture — document view — has: `universal.composed.siteMarks`

Models: uses `business.project`; missing `wall`, `moisture`, `reading`.

### +pretzelBakes
The day's bake plan and the wholesale orders.
Users: pretzelBakery.

Screens:
- bake plan — transaction entry — pattern: transaction entry
- wholesale orders — list report — pattern: list report

Models: uses `business.order`; missing `bake`, `order`.

### +tamaleBatches
Batches by filling and the holiday preorders.
Users: tamaleMaker.

Screens:
- batches — transaction entry — pattern: transaction entry
- preorders — list report — pattern: list report

Models: uses `business.order`; missing `batch`, `order`.

### +pierogiBatches
Batches by filling and the sales at each market.
Users: pierogiMaker.

Screens:
- batches — transaction entry — pattern: transaction entry
- market sales — list report — pattern: list report

Models: uses `business.product`; missing `batch`, `market`, `sale`.

### +salsaBatches
The batch record with pH of each run and the store orders.
Users: salsaMaker.

Screens:
- batch record — document view — has: `universal.composed.batchRecord`
- orders — list report — pattern: list report

Models: uses `business.product`; missing `batch`, `order`.

### +babyFoodBatches
The batch record of each run and the weekly subscriptions.
Users: babyFoodMaker.

Screens:
- batch record — document view — has: `universal.composed.batchRecord`
- subscriptions — list report — pattern: list report

Models: uses `business.subscription`; missing `batch`, `subscription`.

### +charcoalBurns
Each kiln burn with its wood and yield and the bags sold.
Users: charcoalMaker.

Screens:
- kiln burns — transaction entry — pattern: transaction entry
- bags — list report — pattern: list report

Models: uses `business.product`; missing `kiln`, `burn`, `bag`.

### +biocharBatches
Batches by feedstock and the lab results of each.
Users: biocharProducer.

Screens:
- batches — transaction entry — pattern: transaction entry
- lab results — analytical list — pattern: analytical list

Models: uses `science.measurement`; missing `batch`, `lab`, `result`.

### +stoneCuts
Rough and cut stones in stock and the custom cuts by stage.
Users: lapidary.

Screens:
- stones — list report — pattern: list report
- custom cuts — kanban — pattern: kanban

Models: uses `business.order`; missing `stone`, `cut`.

### +globeOrders
The gores laid flat for each globe and the orders by stage.
Users: globeMaker.

Screens:
- gores — document view — pattern: document view
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `gore`, `order`.

### +marbledSheets
Sheets by pattern in stock and the binders' orders.
Users: paperMarbler.

Screens:
- sheets — list report — pattern: list report
- orders — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `sheet`, `order`.

### +inscriptions
The inscription proof marked by the client and the commissions.
Users: letterCarver.

Screens:
- proof — document view — has: `universal.composed.proofPins`
- commissions — kanban — pattern: kanban

Models: uses `business.order`; missing `inscription`, `proof`.

### +giltSigns
Each sign drawn to scale and the jobs by stage.
Users: gildedSigns.

Screens:
- sign drawing — document view — has: `universal.composed.signElevation`
- jobs — kanban — pattern: kanban

Models: uses `business.order`; missing `sign`, `job`.

### +bearOrders
Pattern pieces by bear and the orders by stage.
Users: teddyBearMaker.

Screens:
- pattern pieces — list report — pattern: list report
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `bear`, `pattern`.

### +puppetBuilds
Builds by stage and the commissions from theaters.
Users: puppetMaker.

Screens:
- builds — kanban — pattern: kanban
- commissions — list report — pattern: list report

Models: uses `business.project`; missing `build`, `commission`.

### +maskOrders
Masks in work by stage and the molds on the shelf.
Users: maskMaker.

Screens:
- masks — kanban — pattern: kanban
- molds — list report — pattern: list report

Models: uses `business.order`; missing `mask`, `mold`.

### +kiltOrders
Each customer's measurements and the kilts in work.
Users: kiltMaker.

Screens:
- measurements — create and edit form — has: `universal.composed.bodyMeasurements`
- kilts — kanban — pattern: kanban

Models: uses `business.order`; missing `kilt`, `measurement`.

### +clogOrders
Each foot traced and the pairs in work.
Users: clogMaker.

Screens:
- foot tracing — document view — has: `universal.composed.bodySites`
- pairs — kanban — pattern: kanban

Models: uses `business.order`; missing `pair`, `tracing`.

### +buttonRuns
Runs by material and the orders from designers.
Users: buttonMaker.

Screens:
- runs — list report — pattern: list report
- orders — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `run`, `order`.

### +dyeLots
Each dye lot with its recipe and the shades matched to a sample.
Users: naturalDyer.

Screens:
- dye lots — transaction entry — pattern: transaction entry
- shade match — document view — has: `universal.composed.colorMatch`

Models: uses `business.product`; missing `dye`, `lot`, `shade`.

### +feltOrders
Orders by stage and the wool on hand by breed.
Users: feltMaker.

Screens:
- orders — kanban — pattern: kanban
- wool — list report — pattern: list report

Models: uses `business.order`; missing `order`, `fleece`.

### +basketCommissions
Commissions by stage and the weaving material on hand.
Users: basketMaker.

Screens:
- commissions — kanban — pattern: kanban
- material — list report — pattern: list report

Models: uses `business.order`; missing `commission`, `material`.

### +tipiCovers
Cover panels nested on the canvas roll and the orders.
Users: tipiMaker.

Screens:
- panel nesting — document view — has: `universal.composed.nestingSheet`
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `cover`, `order`.

### +coverJobs
The cover patterned flat from the boat and the jobs by stage.
Users: boatCoverMaker.

Screens:
- pattern — document view — pattern: document view
- jobs — kanban — pattern: kanban

Models: uses `business.order`; missing `pattern`, `job`.

### +pistachioLots
Grower loads received by weight and each lot traced to its buyer.
Users: pistachioProcessor.

Screens:
- receiving — transaction entry — has: `universal.composed.paperForm`
- lot trace — document view — has: `universal.composed.lotTrace`

Models: uses `business.order`; missing `grower`, `load`, `lot`.

### +oliveMilling
Grower lots milled with their oil yield and the oil in each tank.
Users: oliveMill.

Screens:
- milling — transaction entry — pattern: transaction entry
- oil tanks — list report — pattern: list report

Models: uses `business.order`; missing `grower`, `lot`, `oil`, `tank`.

### +cottonseedLoads
Seed loads weighed in and the oil and meal sold.
Users: cottonseedOil.

Screens:
- seed loads — transaction entry — has: `universal.composed.paperForm`
- sales — list report — pattern: list report

Models: uses `business.order`; missing `seed`, `load`, `meal`, `sale`.

### +flaxBins
Fields by variety and the seed held in each bin.
Users: flaxFarm.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- bins — document view — has: `universal.composed.fillLevels`

Models: uses `business.inventory`; missing `field`, `bin`.

### +elderberryRows
Rows by cultivar and the syrup batches made.
Users: elderberryFarm.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- syrup batches — list report — pattern: list report

Models: uses `business.product`; missing `row`, `syrup`, `batch`.

### +aroniaHarvest
Rows by planting year and the harvest by row.
Users: aroniaFarm.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- harvest — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `row`, `harvest`.

### +lotusPonds
Ponds by planting and the roots dug and sold.
Users: lotusFarm.

Screens:
- ponds — map view — has: `universal.composed.slotBoard`
- harvest — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `pond`, `harvest`.

### +taroPatches
Wetland patches by planting and the poi and corm orders.
Users: taroFarm.

Screens:
- patches — map view — has: `universal.composed.slotBoard`
- orders — list report — pattern: list report

Models: uses `common.place`; missing `patch`, `poi`, `order`.

### +vanillaVines
Vines by greenhouse bay and the beans curing by batch.
Users: vanillaGrower.

Screens:
- greenhouse bays — document view — has: `universal.composed.slotBoard`
- curing batches — list report — pattern: list report

Models: uses `business.product`; missing `vine`, `curing`, `batch`.

### +cacaoFerments
Blocks of trees and the fermentation boxes turned each day.
Users: cacaoFarm.

Screens:
- blocks — map view — has: `universal.composed.slotBoard`
- ferments — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `block`, `ferment`.

### +cherryPicks
Blocks by variety and the cherry weighed per picker.
Users: coffeeFarm.

Screens:
- blocks — map view — has: `universal.composed.slotBoard`
- picks — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `block`, `cherry`, `pick`.

### +teaFlushes
Rows by cultivar and each flush processed by batch.
Users: teaGarden.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- batches — list report — pattern: list report

Models: uses `business.product`; missing `row`, `processing`, `batch`.

### +indigoVats
Fields by planting and the vats fermenting the leaf.
Users: indigoFarm.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- vats — list report — pattern: list report

Models: uses `business.product`; missing `field`, `vat`.

### +silkRearing
Trays of worms by instar and the cocoon lots reeled.
Users: silkwormFarm.

Screens:
- rearing trays — list report — pattern: list report
- cocoon lots — list report — pattern: list report

Models: uses `business.product`; missing `rearing`, `tray`, `cocoon`, `lot`.

### +fleeceRuns
Customers' fleeces by stage from wash to spin.
Users: fiberMill.

Screens:
- fleeces — kanban — pattern: kanban
- runs — list report — pattern: list report

Models: uses `business.workEffort`; missing `fleece`, `run`.

### +angoraHutches
Each hutch's rabbit and the wool harvested from each.
Users: angoraRabbitry.

Screens:
- hutches — document view — has: `universal.composed.slotBoard`
- wool — transaction entry — pattern: transaction entry

Models: uses `common.asset`; missing `rabbit`, `harvest`.

### +reindeerVisits
The herd and the holiday appearances booked.
Users: reindeerFarm.

Screens:
- herd — list report — pattern: list report
- appearances — calendar — pattern: calendar

Models: uses `common.asset`; missing `animal`, `appearance`.

### +loftRaces
Birds by band in the loft and their race results.
Users: pigeonLoft.

Screens:
- birds — list report — pattern: list report
- race results — analytical list — pattern: analytical list

Models: uses `common.asset`; missing `bird`, `race`.

### +leechShipments
Tanks by stage and the shipments to hospitals.
Users: leechFarm.

Screens:
- tanks — list report — pattern: list report
- shipments — list report — pattern: list report

Models: uses `business.product`; missing `tank`, `shipment`.

### +larvaeBins
Larvae bins by day and the meal and frass sold.
Users: blackSoldierFly.

Screens:
- bins — analytical list — pattern: analytical list
- harvests — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `bin`, `harvest`.

### +abaloneTanks
Tanks by cohort and the water readings.
Users: abaloneFarm.

Screens:
- tanks — list report — pattern: list report
- water — analytical list — has: `universal.composed.waterReadingsChart`

Models: uses `common.asset`; missing `tank`, `reading`.

### +urchinLandings
Each dive's catch and the landings sold to the processor.
Users: seaUrchinDiver.

Screens:
- dives — transaction entry — pattern: transaction entry
- landings — list report — pattern: list report

Models: uses `business.product`; missing `dive`, `landing`.

### +geoduckRows
Tubes planted row by row on the lease and the harvest.
Users: geoduckDiver.

Screens:
- lease rows — document view — has: `universal.composed.leaseGear`
- harvest — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `tube`, `row`, `harvest`.

### +burlSlabs
Trees tagged on the tract and the slabs cut and sold.
Users: burlCutter.

Screens:
- tagged trees — map view — has: `universal.composed.siteMarks`
- slabs — list report — pattern: list report

Models: uses `business.product`; missing `tree`, `slab`.

### +shakeBundles
Bolts bought and the bundles split by grade.
Users: cedarShakes.

Screens:
- bolts — transaction entry — pattern: transaction entry
- bundles — list report — pattern: list report

Models: uses `business.product`; missing `bolt`, `bundle`.

### +horseLogLoads
Trees marked in the stand and the loads skidded out.
Users: horseLogging.

Screens:
- stand — map view — has: `universal.composed.siteMarks`
- loads — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `stand`, `load`.

### +wreathOrders
Orders by size and the balsam tips bought.
Users: wreathMaker.

Screens:
- orders — transaction entry — pattern: transaction entry
- tips — list report — pattern: list report

Models: uses `business.order`; missing `order`, `tip`, `bundle`.

### +mossBogs
Bog areas permitted and the bales harvested.
Users: sphagnumHarvester.

Screens:
- bogs — map view — pattern: map view
- bales — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `bog`, `bale`.

### +turquoiseLots
Workings on the claim and the rough sold by grade.
Users: turquoiseMine.

Screens:
- workings — map view — pattern: map view
- rough lots — list report — pattern: list report

Models: uses `business.product`; missing `vein`, `rough`, `lot`.

### +microgridLoad
Generation and load by hour and the assets in service.
Users: microgridOperator.

Screens:
- load — analytical list — pattern: analytical list
- assets — list report — pattern: list report

Models: uses `common.asset`; missing `asset`, `load`.

### +gasWells
Each gas well's readings and the wells due tuning.
Users: landfillGas.

Screens:
- readings — analytical list — pattern: analytical list
- well tuning — worklist — pattern: worklist

Models: uses `common.compliance`; missing `well`, `reading`.

### +cisternSystems
The yard's irrigation zones fed by the tank and the installs.
Users: cisternBuilder.

Screens:
- zones — document view — has: `universal.composed.siteMarks`
- installs — calendar — pattern: calendar

Models: uses `business.project`; missing `system`, `zone`.

### +houseLifts
The beams sized for the lift and the jobs by stage.
Users: houseLifting.

Screens:
- beam check — document view — has: `universal.composed.beamCheck`
- jobs — kanban — pattern: kanban

Models: uses `business.project`; missing `beam`, `lift`.

### +structureMoves
The route of the move and the permits it needs.
Users: houseMover.

Screens:
- route — map view — has: `universal.composed.routeLine`
- permits — worklist — pattern: worklist

Models: uses `business.project`; missing `move`, `route`, `permit`.

### +towerCoatings
Tanks due for inspection and the coating jobs.
Users: waterTowerPainter.

Screens:
- inspections — worklist — pattern: worklist
- jobs — list report — pattern: list report

Models: uses `business.project`; missing `tank`, `inspection`.

### +steepleJobs
The scaffold on the steeple face and the jobs.
Users: steeplejack.

Screens:
- scaffold — document view — has: `universal.composed.scaffoldElevation`
- jobs — kanban — pattern: kanban

Models: uses `business.project`; missing `scaffold`, `job`.

### +chairCommissions
Chairs commissioned by stage and the chairmaking classes.
Users: chairmaker.

Screens:
- commissions — kanban — pattern: kanban
- classes — calendar — pattern: calendar

Models: uses `business.order`; missing `chair`, `class`.

### +decoyCommissions
Decoys in work and the shows entered.
Users: decoyCarver.

Screens:
- decoys — kanban — pattern: kanban
- shows — calendar — pattern: calendar

Models: uses `business.order`; missing `decoy`, `show`.

### +kimchiBatches
The batch record of each ferment and the store orders.
Users: kimchiMaker.

Screens:
- batch record — document view — has: `universal.composed.batchRecord`
- orders — list report — pattern: list report

Models: uses `business.product`; missing `batch`, `order`.

### +misoVats
Vats by months aged and the orders.
Users: misoMaker.

Screens:
- vats — list report — pattern: list report
- orders — list report — pattern: list report

Models: uses `business.product`; missing `vat`, `order`.

### +tempehBatches
The batch record of each incubation and the orders.
Users: tempehMaker.

Screens:
- batch record — document view — has: `universal.composed.batchRecord`
- orders — list report — pattern: list report

Models: uses `business.product`; missing `batch`, `order`.

### +toffeeBatches
Batches cooked and the gift orders.
Users: toffeeMaker.

Screens:
- batches — transaction entry — pattern: transaction entry
- gift orders — list report — pattern: list report

Models: uses `business.order`; missing `batch`, `order`.

### +baklavaTrays
Trays baked by kind and the holiday orders.
Users: baklavaBakery.

Screens:
- trays — transaction entry — pattern: transaction entry
- orders — list report — pattern: list report

Models: uses `business.order`; missing `tray`, `order`.

### +mochiBatches
Batches by filling and the store orders.
Users: mochiMaker.

Screens:
- batches — transaction entry — pattern: transaction entry
- orders — list report — pattern: list report

Models: uses `business.order`; missing `batch`, `order`.

### +paletaRuns
Runs by flavor and the carts' routes.
Users: paletaMaker.

Screens:
- runs — transaction entry — pattern: transaction entry
- cart routes — map view — has: `universal.composed.routeLine`

Models: uses `business.product`; missing `run`, `cart`, `route`.

### +lingonberryRows
Rows by cultivar and the berries raked by row.
Users: lingonberryFarm.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- harvest — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `row`, `harvest`.

### +buckthornRows
Rows by cultivar and the juice and oil batches pressed.
Users: seaBuckthornFarm.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- batches — list report — pattern: list report

Models: uses `business.product`; missing `row`, `juice`, `batch`.

### +haskapRows
Rows by cultivar and pollinator and the pick by day.
Users: haskapFarm.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- picks — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `row`, `pick`.

### +breadfruitRows
Tree rows by variety and the fruit milled into flour.
Users: breadfruitGrove.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- flour batches — list report — pattern: list report

Models: uses `business.product`; missing `tree`, `row`, `flour`, `batch`.

### +chestnutPaddies
Flooded paddies by planting and the corms dug.
Users: waterChestnutFarm.

Screens:
- paddies — map view — has: `universal.composed.slotBoard`
- harvest — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `paddy`, `harvest`.

### +dyeBeds
Beds of madder, woad and weld and the dried roots and leaf sold.
Users: madderGrower.

Screens:
- beds — map view — has: `universal.composed.slotBoard`
- lots — list report — pattern: list report

Models: uses `business.product`; missing `bed`, `root`, `lot`.

### +teaselOrders
Fields by year and the heads sorted for the woollen mills.
Users: teaselGrower.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- orders — list report — pattern: list report

Models: uses `business.order`; missing `field`, `mill`, `order`.

### +loofahBeds
Trellis beds and the gourds peeled and dried by lot.
Users: loofahFarm.

Screens:
- beds — map view — has: `universal.composed.slotBoard`
- cure lots — list report — pattern: list report

Models: uses `business.product`; missing `trellis`, `bed`, `cure`, `lot`.

### +guineaPens
Birds by pen and the keet orders.
Users: guineaFowlFarm.

Screens:
- pens — document view — has: `universal.composed.slotBoard`
- keet orders — list report — pattern: list report

Models: uses `common.asset`; missing `pen`, `keet`, `order`.

### +peafowlPens
Breeding birds by pen and the chicks sold by color.
Users: peafowlBreeder.

Screens:
- pens — document view — has: `universal.composed.slotBoard`
- sales — list report — pattern: list report

Models: uses `common.asset`; missing `pen`, `sale`.

### +jennyMilkings
Jennies in milk and the milk made into soap and skin care.
Users: donkeyDairy.

Screens:
- milkings — transaction entry — pattern: transaction entry
- products — list report — pattern: list report

Models: uses `common.asset`; missing `jenny`, `milking`.

### +gatorPens
Animals by pen and size and the hides and meat tagged for sale.
Users: alligatorFarm.

Screens:
- pens — list report — pattern: list report
- tags — worklist — pattern: worklist

Models: uses `common.compliance`; missing `pen`, `tag`.

### +smeltHauls
Each net haul by species and the sales to bait shops.
Users: smeltFisher.

Screens:
- hauls — transaction entry — pattern: transaction entry
- sales — list report — pattern: list report

Models: uses `business.product`; missing `haul`, `sale`.

### +garnetLots
Pits on the claim and the abrasive and gem lots sold by grade.
Users: garnetMine.

Screens:
- pits — map view — pattern: map view
- lots — list report — pattern: list report

Models: uses `business.product`; missing `pit`, `abrasive`, `lot`.

### +opalDigs
Dig days booked and the finds weighed out.
Users: opalMine.

Screens:
- dig days — calendar — pattern: calendar
- finds — transaction entry — pattern: transaction entry

Models: uses `industry.retail.pointOfSale`; missing `dig`, `day`, `find`.

### +brineWells
Brine wells and the evaporation pond readings.
Users: lithiumBrine.

Screens:
- wells — list report — pattern: list report
- ponds — analytical list — pattern: analytical list

Models: uses `science.measurement`; missing `well`, `pond`, `reading`.

### +pelletLoads
Sawdust loads weighed in and the bagged lots sold.
Users: pelletMill.

Screens:
- loads in — transaction entry — has: `universal.composed.paperForm`
- lots — list report — pattern: list report

Models: uses `business.product`; missing `load`, `in`, `bag`, `lot`.

### +stackJobs
The scaffold up the stack and the inspections due.
Users: smokestackRepair.

Screens:
- scaffold — document view — has: `universal.composed.scaffoldElevation`
- inspections — worklist — pattern: worklist

Models: uses `business.project`; missing `stack`, `inspection`.

### +earthWalls
Wall lifts placed and the soil mix tests.
Users: rammedEarth.

Screens:
- lifts — transaction entry — pattern: transaction entry
- tests — analytical list — pattern: analytical list

Models: uses `business.project`; missing `wall`, `test`.

### +hummusBatches
The batch record of each run and the store orders.
Users: hummusMaker.

Screens:
- batch record — document view — has: `universal.composed.batchRecord`
- orders — list report — pattern: list report

Models: uses `business.product`; missing `batch`, `order`.

### +mustardBatches
The batch record of each grind and the orders.
Users: mustardMaker.

Screens:
- batch record — document view — has: `universal.composed.batchRecord`
- orders — list report — pattern: list report

Models: uses `business.product`; missing `batch`, `order`.

### +krautCrocks
Crocks by days fermented and the orders.
Users: sauerkrautMaker.

Screens:
- crocks — list report — pattern: list report
- orders — list report — pattern: list report

Models: uses `business.product`; missing `crock`, `order`.

### +noodleBatches
The batch record of each mix and the restaurant delivery route.
Users: noodleMaker.

Screens:
- batch record — document view — has: `universal.composed.batchRecord`
- route — map view — has: `universal.composed.routeLine`

Models: uses `business.order`; missing `batch`, `route`.

### +flourLots
Grain loads weighed in and each flour lot traced to its bakery.
Users: flourMill.

Screens:
- grain in — transaction entry — has: `universal.composed.paperForm`
- lot trace — document view — has: `universal.composed.lotTrace`

Models: uses `business.product`; missing `grain`, `load`, `flour`, `lot`.

### +buckwheatOrders
Grain bought from growers and the groats and flour orders.
Users: buckwheatMill.

Screens:
- grain — list report — pattern: list report
- orders — list report — pattern: list report

Models: uses `business.order`; missing `grain`, `load`, `order`.

### +maltBatches
Barley in each bin and each batch through steep, germination and kiln.
Users: maltHouse.

Screens:
- bins — document view — has: `universal.composed.fillLevels`
- batches — kanban — pattern: kanban

Models: uses `business.product`; missing `bin`, `batch`.

### +churroStops
The day's stops on the route and the sales at each.
Users: churroCart.

Screens:
- route — map view — has: `universal.composed.routeLine`
- sales — transaction entry — pattern: transaction entry

Models: uses `industry.retail.pointOfSale`; missing `stop`, `sale`.

### +brothLots
Kettle batches and each lot traced to its buyers.
Users: gelatinMaker.

Screens:
- batches — list report — pattern: list report
- lot trace — document view — has: `universal.composed.lotTrace`

Models: uses `business.product`; missing `kettle`, `batch`, `lot`.

### +hideGlueBatches
Batches by gram strength and the orders from luthiers and restorers.
Users: glueMaker.

Screens:
- batches — list report — pattern: list report
- orders — list report — pattern: list report

Models: uses `business.order`; missing `batch`, `order`.

### +downLots
Raw bales bought and the washed lots by fill power.
Users: featherProcessor.

Screens:
- bales — transaction entry — pattern: transaction entry
- wash lots — list report — pattern: list report

Models: uses `business.product`; missing `bale`, `wash`, `lot`.

### +skinLots
Skins bought by lot and their stage through the tannery.
Users: fellmonger.

Screens:
- skin lots — kanban — pattern: kanban
- orders — list report — pattern: list report

Models: uses `business.product`; missing `skin`, `lot`, `order`.

### +incenseBatches
The batch record of each blend and the shop orders.
Users: incenseMaker.

Screens:
- batch record — document view — has: `universal.composed.batchRecord`
- orders — list report — pattern: list report

Models: uses `business.product`; missing `batch`, `order`.

### +stillRuns
Each still run's plant and yield and the oil lots for sale.
Users: essentialOilDistiller.

Screens:
- still runs — transaction entry — pattern: transaction entry
- lots — list report — pattern: list report

Models: uses `business.product`; missing `still`, `run`, `lot`.

### +tinctureBatches
The batch record of each maceration and the orders.
Users: tinctureMaker.

Screens:
- batch record — document view — has: `universal.composed.batchRecord`
- orders — list report — pattern: list report

Models: uses `common.compliance`; missing `batch`, `order`.

### +dollhouseOrders
Commissioned houses by stage and the kits sold.
Users: dollhouseMaker.

Screens:
- commissions — kanban — pattern: kanban
- kits — list report — pattern: list report

Models: uses `business.order`; missing `commission`, `kit`.

### +specimenOrders
Specimens in work for museums and schools and their permits.
Users: boneArticulator.

Screens:
- specimens — kanban — pattern: kanban
- permits — worklist — pattern: worklist

Models: uses `business.order`; missing `specimen`, `permit`.

### +rigJobs
Rig jobs by boat and the wire and fittings used.
Users: riggingShop.

Screens:
- jobs — kanban — pattern: kanban
- parts — list report — pattern: list report

Models: uses `business.workEffort`; missing `boat`, `rig`, `job`.

### +propJobs
Props in for repair and pitch and their stage.
Users: propellerShop.

Screens:
- props — kanban — pattern: kanban
- customers — list report — pattern: list report

Models: uses `business.workEffort`; missing `prop`, `job`.

### +cylinderTests
Cylinders by serial and their hydrostatic test results.
Users: cylinderTesting.

Screens:
- cylinders — list report — pattern: list report
- tests — checklist — pattern: checklist

Models: uses `common.compliance`; missing `cylinder`, `test`.

### +panelLoads
Panel loads weighed in and the glass, aluminum and silicon sold.
Users: solarRecycler.

Screens:
- loads — transaction entry — has: `universal.composed.paperForm`
- materials — list report — pattern: list report

Models: uses `common.compliance`; missing `load`, `in`, `material`, `lot`.

### +textileBales
Bales weighed in and the grades sorted for resale.
Users: textileRecycler.

Screens:
- bales in — transaction entry — has: `universal.composed.paperForm`
- grades — list report — pattern: list report

Models: uses `business.product`; missing `bale`, `in`, `grade`.

### +carpetLoads
Carpet loads weighed in and the fiber and pad lots sold.
Users: carpetRecycler.

Screens:
- loads in — transaction entry — has: `universal.composed.paperForm`
- lots — list report — pattern: list report

Models: uses `business.product`; missing `load`, `in`, `fiber`, `lot`.

### +honeyDrums
Drums bought from beekeepers by weight and each packed lot traced to its buyer.
Users: honeyPacker.

Screens:
- drums in — transaction entry — has: `universal.composed.paperForm`
- lot trace — document view — has: `universal.composed.lotTrace`

Models: uses `business.product`; missing `drum`, `lot`.

### +pomegranateRows
Rows by variety and the fruit picked and packed.
Users: pomegranateFarm.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- packout — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `row`, `pick`.

### +jujubeRows
Rows by cultivar and the fresh and dried fruit sold.
Users: jujubeFarm.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- sales — list report — pattern: list report

Models: uses `business.product`; missing `row`, `sale`.

### +gojiRows
Rows by planting and the berries dried by lot.
Users: gojiFarm.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- dry lots — list report — pattern: list report

Models: uses `business.product`; missing `row`, `dry`, `lot`.

### +currantRows
Rows of currants and gooseberries and the pick by day.
Users: currantFarm.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- picks — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `row`, `pick`.

### +mulberryRows
Rows by variety and the fruit and leaf orders.
Users: mulberryFarm.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- orders — list report — pattern: list report

Models: uses `business.product`; missing `row`, `order`.

### +pineNutSacks
Permit areas and the cone and nut sacks gathered.
Users: pineNutHarvester.

Screens:
- permits — list report — pattern: list report
- sacks — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `permit`, `area`, `sack`.

### +horseradishFields
Fields by planting and the roots sold to processors.
Users: horseradishFarm.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- sales — list report — pattern: list report

Models: uses `business.order`; missing `field`, `root`, `sale`.

### +gingerBeds
Beds of ginger and turmeric and the harvest by bed.
Users: gingerFarm.

Screens:
- beds — map view — has: `universal.composed.slotBoard`
- harvest — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `bed`, `harvest`.

### +chileRoasts
Fields by variety and the roasting orders at the stand.
Users: chileFarm.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- roasts — transaction entry — pattern: transaction entry

Models: uses `industry.retail.pointOfSale`; missing `field`, `roast`, `order`.

### +sweetPotatoRooms
Fields by variety and the roots curing and stored by room.
Users: sweetPotatoFarm.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- storage — list report — pattern: list report

Models: uses `business.product`; missing `field`, `storage`, `room`.

### +artichokeBlocks
Blocks by planting year and the packs shipped.
Users: artichokeFarm.

Screens:
- blocks — map view — has: `universal.composed.slotBoard`
- packs — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `block`, `pack`.

### +asparagusCuts
Beds by crown year and the spears cut each day.
Users: asparagusFarm.

Screens:
- beds — map view — has: `universal.composed.slotBoard`
- cuttings — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `bed`, `cutting`.

### +cressBeds
Spring-fed beds and the water tests on each.
Users: watercressFarm.

Screens:
- beds — list report — pattern: list report
- water tests — analytical list — pattern: analytical list

Models: uses `science.measurement`; missing `bed`, `water`, `test`.

### +sproutLots
Seed lots sprouted with their test results and the orders.
Users: sproutGrower.

Screens:
- lots — list report — pattern: list report
- orders — list report — pattern: list report

Models: uses `common.compliance`; missing `tray`, `lot`, `order`.

### +edibleFlowerBays
Greenhouse bays by variety and the chefs' orders.
Users: edibleFlowerFarm.

Screens:
- bays — document view — has: `universal.composed.slotBoard`
- orders — list report — pattern: list report

Models: uses `business.order`; missing `bay`, `chef`, `order`.

### +peonyFields
Fields by variety and the stems cut and held in the cooler.
Users: peonyFarm.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- stem orders — list report — pattern: list report

Models: uses `business.order`; missing `field`, `stem`, `order`.

### +bulbOrders
Fields in bloom by variety and the bulb orders for fall.
Users: tulipBulbFarm.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- bulb orders — list report — pattern: list report

Models: uses `business.order`; missing `field`, `bulb`, `order`.

### +orchidBays
Bays of plants by stage and the lots ready to ship.
Users: orchidGrower.

Screens:
- bays — document view — has: `universal.composed.slotBoard`
- lots — list report — pattern: list report

Models: uses `business.product`; missing `bay`, `lot`.

### +succulentBays
Greenhouse bays by genus and the web orders.
Users: cactusNursery.

Screens:
- bays — document view — has: `universal.composed.slotBoard`
- orders — list report — pattern: list report

Models: uses `business.order`; missing `bay`, `order`.

### +pondPlants
Growing ponds by plant and the orders for pond builders.
Users: aquaticPlantNursery.

Screens:
- ponds — list report — pattern: list report
- orders — list report — pattern: list report

Models: uses `business.product`; missing `pond`, `order`.

### +squabPens
Breeding pairs by pen and the squab sold to restaurants.
Users: squabFarm.

Screens:
- pairs — list report — pattern: list report
- sales — transaction entry — pattern: transaction entry

Models: uses `common.asset`; missing `pair`, `sale`.

### +fishPonds
Ponds by species and the boxes shipped to wholesalers.
Users: tropicalFishFarm.

Screens:
- ponds — list report — pattern: list report
- shipments — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `pond`, `shipment`.

### +crawlerFlats
Flats in the cooler and the bait shops on the route.
Users: nightcrawlerPicker.

Screens:
- flats — list report — pattern: list report
- route — map view — has: `universal.composed.routeLine`

Models: uses `business.order`; missing `flat`, `route`.

### +scallopLandings
Each day's dives and the landings sold.
Users: scallopDiver.

Screens:
- dives — transaction entry — pattern: transaction entry
- landings — list report — pattern: list report

Models: uses `business.product`; missing `dive`, `landing`.

### +sapphireStones
Gravel buckets sold and the stones heat-treated and cut.
Users: sapphireMine.

Screens:
- buckets — transaction entry — pattern: transaction entry
- stones — list report — pattern: list report

Models: uses `business.product`; missing `gravel`, `bucket`, `stone`.

### +corsetFittings
Each client's measurements and the corsets in work.
Users: corsetMaker.

Screens:
- measurements — document view — has: `universal.composed.bodyMeasurements`
- commissions — kanban — pattern: kanban

Models: uses `business.order`; missing `commission`, `fitting`.

### +knitRuns
Knit runs by style and the wholesale orders.
Users: hosieryMill.

Screens:
- runs — transaction entry — pattern: transaction entry
- orders — list report — pattern: list report

Models: uses `business.product`; missing `knit`, `run`, `order`.

### +pinOrders
Each design proof marked by the client and the orders in production.
Users: badgeMaker.

Screens:
- proofs — document view — has: `universal.composed.proofPins`
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `order`, `proof`.

### +stampOrders
Each stamp proof approved by the client and the orders.
Users: stampMaker.

Screens:
- proofs — document view — has: `universal.composed.proofPins`
- orders — list report — pattern: list report

Models: uses `business.order`; missing `order`, `proof`.

### +casketOrders
Caskets in production and the funeral home orders.
Users: casketMaker.

Screens:
- production — kanban — pattern: kanban
- orders — list report — pattern: list report

Models: uses `business.order`; missing `casket`, `funeral`, `home`, `order`.

### +enamelFirings
Pieces in work and the kiln firings.
Users: enamelist.

Screens:
- pieces — kanban — pattern: kanban
- firings — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `piece`, `firing`.

### +harpOrders
Harps on order by stage and the rental harps out.
Users: harpMaker.

Screens:
- orders — kanban — pattern: kanban
- rentals — list report — pattern: list report

Models: uses `business.order`; missing `harp`, `rental`.

### +pipeOrders
Sets on order by stage and the reeds and parts sold.
Users: bagpipeMaker.

Screens:
- orders — kanban — pattern: kanban
- parts — list report — pattern: list report

Models: uses `business.order`; missing `set`, `order`.

### +fluteOrders
Flutes on order by stage and the waiting list.
Users: fluteMaker.

Screens:
- orders — kanban — pattern: kanban
- waiting list — list report — pattern: list report

Models: uses `business.order`; missing `flute`, `order`.

### +loomOrders
Looms and wheels on order and the parts shipped.
Users: loomMaker.

Screens:
- orders — kanban — pattern: kanban
- parts — list report — pattern: list report

Models: uses `business.order`; missing `loom`, `order`.

### +spurOrders
Custom sets on order with their engraving and the shows sold at.
Users: spurMaker.

Screens:
- orders — kanban — pattern: kanban
- shows — calendar — pattern: calendar

Models: uses `business.order`; missing `set`, `order`.

### +cupolaOrders
Orders by size and the installs scheduled.
Users: cupolaMaker.

Screens:
- orders — list report — pattern: list report
- installs — calendar — pattern: calendar

Models: uses `business.order`; missing `order`, `install`.

### +mulchLoads
Loads sold by weight and the deliveries scheduled.
Users: mulchYard.

Screens:
- loads — transaction entry — has: `universal.composed.paperForm`
- deliveries — calendar — pattern: calendar

Models: uses `business.order`; missing `load`, `delivery`.

### +polishJobs
Floors by job with their grind passes and the schedule.
Users: concretePolishing.

Screens:
- jobs — kanban — pattern: kanban
- schedule — calendar — pattern: calendar

Models: uses `business.project`; missing `floor`, `job`.

### +liftInstalls
Lifts installed by dock and the spring and fall service calls.
Users: boatLiftInstaller.

Screens:
- lifts — list report — pattern: list report
- service — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `lift`, `service`, `call`.

### +erosionSites
Sites with their controls and the weekly inspections.
Users: erosionControl.

Screens:
- sites — list report — pattern: list report
- inspections — worklist — pattern: worklist

Models: uses `common.compliance`; missing `site`, `inspection`.

### +hydroseedJobs
Jobs by acre and the tank loads sprayed.
Users: hydroseeding.

Screens:
- jobs — calendar — pattern: calendar
- loads — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `job`, `tank`, `load`.

### +sewerLines
Lines scoped on camera and the bursting and lining jobs.
Users: pipeBursting.

Screens:
- inspections — list report — pattern: list report
- jobs — kanban — pattern: kanban

Models: uses `business.project`; missing `line`, `camera`, `inspection`.

### +flagpoleJobs
Poles installed and the halyard and light service calls.
Users: flagpoleInstaller.

Screens:
- installs — list report — pattern: list report
- service — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `pole`, `service`, `call`.

### +quinceRows
Rows by variety and the fruit and paste sold.
Users: quinceOrchard.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- sales — list report — pattern: list report

Models: uses `business.product`; missing `row`, `sale`.

### +macadamiaBlocks
Blocks by variety and the nut-in-husk weighed in by block.
Users: macadamiaFarm.

Screens:
- blocks — map view — has: `universal.composed.slotBoard`
- harvest — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `block`, `harvest`.

### +lycheeRows
Rows by cultivar and the fruit packed by grade.
Users: lycheeFarm.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- packout — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `row`, `pack`.

### +pitayaRows
Trellis rows by variety and each flush harvested.
Users: dragonFruitFarm.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- harvest — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `trellis`, `row`, `harvest`.

### +passionFruitRows
Trellis rows by vine and the fruit orders.
Users: passionFruitFarm.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- orders — list report — pattern: list report

Models: uses `business.product`; missing `trellis`, `row`, `order`.

### +broomcornLots
Fields by planting and the brush lots sold to broom makers.
Users: broomcornFarm.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- lots — list report — pattern: list report

Models: uses `business.product`; missing `field`, `brush`, `lot`.

### +carambolaBlocks
Blocks by variety and the fruit packed for market.
Users: starfruitFarm.

Screens:
- blocks — map view — has: `universal.composed.slotBoard`
- packout — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `block`, `pack`.

### +mangoBlocks
Blocks by cultivar and the fruit sold by the box.
Users: mangoGrove.

Screens:
- blocks — map view — has: `universal.composed.slotBoard`
- sales — list report — pattern: list report

Models: uses `business.product`; missing `block`, `sale`.

### +papayaBlocks
Blocks by planting and the harvest by grade.
Users: papayaFarm.

Screens:
- blocks — map view — has: `universal.composed.slotBoard`
- harvest — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `block`, `harvest`.

### +bananaBunches
Mats by block and the bunches cut and ripened.
Users: bananaFarm.

Screens:
- blocks — list report — pattern: list report
- bunches — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `mat`, `bunch`.

### +kumquatRows
Rows by variety and the holiday orders.
Users: kumquatGrove.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- orders — list report — pattern: list report

Models: uses `business.product`; missing `row`, `order`.

### +guavaSales
Blocks and the fruit and pulp sold.
Users: guavaFarm.

Screens:
- blocks — list report — pattern: list report
- sales — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `block`, `sale`.

### +yuzuRows
Rows by planting year and the chef orders.
Users: yuzuGrove.

Screens:
- rows — document view — has: `universal.composed.slotBoard`
- orders — list report — pattern: list report

Models: uses `business.product`; missing `row`, `order`.

### +caneLoads
Fields by variety and ratoon and the loads weighed at the mill.
Users: sugarcaneFarm.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- tickets — document view — has: `universal.composed.paperForm`

Models: uses `business.product`; missing `field`, `mill`, `load`.

### +pulseFields
Fields by crop and the loads settled with the elevator.
Users: lentilFarm.

Screens:
- fields — list report — pattern: list report
- settlements — document view — has: `universal.composed.grainSettlement`

Models: uses `business.product`; missing `field`, `settlement`.

### +steviaLots
Fields cut and the leaf dried by lot.
Users: steviaFarm.

Screens:
- fields — list report — pattern: list report
- lots — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `field`, `dry`, `lot`.

### +buffaloHerd
Cows by lactation and the milk to the cheese room.
Users: waterBuffaloDairy.

Screens:
- herd — list report — pattern: list report
- milk — transaction entry — pattern: transaction entry

Models: uses `common.asset`; missing `cow`, `milking`.

### +ewesInMilk
Ewes by lactation and the milk by day.
Users: sheepDairy.

Screens:
- ewes — list report — pattern: list report
- milk — transaction entry — pattern: transaction entry

Models: uses `common.asset`; missing `ewe`, `milking`.

### +muleFoals
Foals by dam and the papers for each one sold.
Users: muleBreeder.

Screens:
- foals — list report — pattern: list report
- certificates — document view — has: `universal.composed.paperForm`

Models: uses `common.asset`; missing `foal`, `sale`.

### +gooseOrders
Flocks by hatch and the holiday orders.
Users: gooseFarm.

Screens:
- flocks — list report — pattern: list report
- orders — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `flock`, `order`.

### +yakOrders
The herd and each customer's cut sheet.
Users: yakRanch.

Screens:
- herd — list report — pattern: list report
- cuts — document view — has: `universal.composed.cutSheet`

Models: uses `business.order`; missing `animal`, `meat`, `order`.

### +turtleShipments
Ponds by stock and the certificate for each shipment.
Users: turtleFarm.

Screens:
- ponds — list report — pattern: list report
- certificates — document view — has: `universal.composed.paperForm`

Models: uses `common.compliance`; missing `pond`, `shipment`.

### +queenOrders
Mating nucs by graft and the queens shipped.
Users: queenBreeder.

Screens:
- nucs — list report — pattern: list report
- orders — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `mating`, `nuc`, `order`.

### +sundialOrders
Orders by stage and each dial's engraving proof.
Users: sundialMaker.

Screens:
- orders — kanban — pattern: kanban
- proof — document view — has: `universal.composed.engravingProof`

Models: uses `business.order`; missing `dial`, `order`.

### +musicBoxOrders
Boxes on order by stage and the movements in stock.
Users: musicBoxMaker.

Screens:
- orders — kanban — pattern: kanban
- movements — list report — pattern: list report

Models: uses `business.order`; missing `movement`, `order`.

### +carouselFigures
Figures in work by stage and the restorations quoted.
Users: carouselCarver.

Screens:
- figures — kanban — pattern: kanban
- quotes — list report — pattern: list report

Models: uses `business.project`; missing `figure`, `restoration`.

### +pewterCastings
Castings poured by mold and the wholesale orders.
Users: pewterer.

Screens:
- castings — transaction entry — pattern: transaction entry
- orders — list report — pattern: list report

Models: uses `business.product`; missing `casting`, `order`.

### +tinsmithOrders
Orders by stage and each piece's flat pattern.
Users: tinsmith.

Screens:
- orders — kanban — pattern: kanban
- patterns — document view — has: `universal.composed.flatPattern`

Models: uses `business.order`; missing `piece`, `pattern`.

### +wheelOrders
Wheels in work by stage and the orders.
Users: wheelwright.

Screens:
- wheels — kanban — pattern: kanban
- orders — list report — pattern: list report

Models: uses `business.order`; missing `wheel`, `order`.

### +copperOrders
Commissions by stage and the flat patterns cut for each.
Users: coppersmith.

Screens:
- orders — kanban — pattern: kanban
- patterns — document view — has: `universal.composed.flatPattern`

Models: uses `business.order`; missing `piece`, `pattern`.

### +inkBatches
Each batch's formula and lots and the orders shipped.
Users: inkMaker.

Screens:
- batches — document view — has: `universal.composed.batchRecord`
- orders — list report — pattern: list report

Models: uses `business.product`; missing `batch`, `order`.

### +beadSets
Sets made by color and the orders.
Users: lampworkBeads.

Screens:
- sets — list report — pattern: list report
- orders — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `bead`, `set`, `order`.

### +paintedSigns
Signs by stage and each wall sign drawn for its permit.
Users: signPainter.

Screens:
- signs — kanban — pattern: kanban
- elevation — document view — has: `universal.composed.signElevation`

Models: uses `business.project`; missing `sign`, `permit`.

### +puzzleOrders
Designs in work and the custom orders.
Users: jigsawMaker.

Screens:
- designs — kanban — pattern: kanban
- orders — list report — pattern: list report

Models: uses `business.product`; missing `design`, `order`.

### +cakeOrders
Cakes due by day and the tastings booked.
Users: cakeDecorator.

Screens:
- orders — calendar — pattern: calendar
- tastings — list report — pattern: list report

Models: uses `business.order`; missing `cake`, `tasting`.

### +hammockOrders
Hammocks woven by style and the orders.
Users: hammockMaker.

Screens:
- stock — list report — pattern: list report
- orders — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `hammock`, `order`.

### +chimeOrders
Chimes in work by stage and the wholesale orders.
Users: windChimeMaker.

Screens:
- chimes — kanban — pattern: kanban
- orders — list report — pattern: list report

Models: uses `business.product`; missing `chime`, `order`.

### +birdhouseCuts
Each design's parts cut from the boards and the orders.
Users: birdhouseMaker.

Screens:
- cuts — document view — has: `universal.composed.nestingSheet`
- orders — list report — pattern: list report

Models: uses `business.product`; missing `design`, `order`.

### +manureLoads
Fields spread on each farm and the loads applied.
Users: manureHauler.

Screens:
- fields — map view — pattern: map view
- loads — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `field`, `load`.

### +burnUnits
Burns planned and the hourly weather at each unit.
Users: prescribedBurn.

Screens:
- burns — calendar — pattern: calendar
- forecast — document view — has: `universal.composed.siteForecast`

Models: uses `common.compliance`; missing `burn`, `unit`, `burn`.

### +terraceJobs
Jobs by stage and the cost-share paperwork.
Users: terraceBuilder.

Screens:
- jobs — kanban — pattern: kanban
- cost share — list report — pattern: list report

Models: uses `business.project`; missing `farm`, `job`.

### +sealantJobs
Jobs by stage and the joints measured on each plan.
Users: jointSealant.

Screens:
- jobs — kanban — pattern: kanban
- takeoff — document view — has: `universal.composed.planTakeoff`

Models: uses `business.project`; missing `job`, `takeoff`.

### +dockService
Docks by site and the planned maintenance.
Users: dockLeveler.

Screens:
- docks — list report — pattern: list report
- service — calendar — has: `universal.composed.maintenanceCalendar`

Models: uses `common.asset`; missing `dock`, `service`.

### +overheadCranes
Cranes at each plant and the inspections and service due.
Users: overheadCrane.

Screens:
- cranes — list report — pattern: list report
- service — calendar — has: `universal.composed.maintenanceCalendar`

Models: uses `common.asset`; missing `crane`, `service`.

### +millwrightMoves
Machine moves by stage and each pick drawn against the crane chart.
Users: millwright.

Screens:
- moves — kanban — pattern: kanban
- pick — document view — has: `universal.composed.pickPlan`

Models: uses `business.project`; missing `move`, `pick`.

### +stressingRecords
Pours by date and the stressing records.
Users: postTensioning.

Screens:
- pours — calendar — pattern: calendar
- stressing — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `pour`, `stressing`.

### +greenRoofs
Roofs in work and the maintenance visits.
Users: greenRoof.

Screens:
- projects — kanban — pattern: kanban
- visits — calendar — pattern: calendar

Models: uses `business.project`; missing `roof`, `visit`.

### +fireproofingJobs
Floors sprayed by job and the thickness inspections.
Users: fireproofing.

Screens:
- jobs — kanban — pattern: kanban
- inspections — worklist — pattern: worklist

Models: uses `common.compliance`; missing `floor`, `inspection`.

### +gymFloors
Each court's lines drawn and the refinishing jobs.
Users: sportFloor.

Screens:
- lines — document view — has: `universal.composed.courtLayout`
- jobs — calendar — pattern: calendar

Models: uses `business.project`; missing `floor`, `job`.

### +anodizeLots
Lots by stage and the tank line.
Users: anodizing.

Screens:
- lots — kanban — pattern: kanban
- tanks — document view — has: `universal.composed.platingLine`

Models: uses `business.order`; missing `lot`, `tank`.

### +galvanizeOrders
Kettle loads by day and each order's certificate.
Users: galvanizing.

Screens:
- loads — transaction entry — pattern: transaction entry
- certs — document view — has: `universal.composed.conformanceCertificate`

Models: uses `business.order`; missing `order`, `kettle`, `load`.

### +stampingRuns
Press runs by die and the customer orders.
Users: metalStamping.

Screens:
- runs — kanban — pattern: kanban
- orders — list report — pattern: list report

Models: uses `business.order`; missing `die`, `run`, `order`.

### +waterjetJobs
Jobs by stage and the parts nested on each plate.
Users: waterjet.

Screens:
- jobs — kanban — pattern: kanban
- nest — document view — has: `universal.composed.nestingSheet`

Models: uses `business.order`; missing `job`, `nest`.

### +gasketOrders
Orders and the gaskets nested on each sheet.
Users: gasketCutter.

Screens:
- orders — list report — pattern: list report
- nest — document view — has: `universal.composed.nestingSheet`

Models: uses `business.order`; missing `order`, `sheet`.

### +dieBuilds
Dies in build by stage and the repairs.
Users: dieShop.

Screens:
- dies — kanban — pattern: kanban
- repairs — list report — pattern: list report

Models: uses `business.project`; missing `die`, `repair`.

### +printJobs
Prints by stage and the quotes.
Users: printing3d.

Screens:
- jobs — kanban — pattern: kanban
- quotes — list report — pattern: list report

Models: uses `business.order`; missing `job`, `quote`.

### +blastJobs
Jobs by stage and the quotes.
Users: sandblasting.

Screens:
- jobs — kanban — pattern: kanban
- quotes — list report — pattern: list report

Models: uses `business.order`; missing `job`, `quote`.

### +coinOrders
Orders by stage and the art proofs.
Users: challengeCoin.

Screens:
- orders — kanban — pattern: kanban
- proofs — list report — pattern: list report

Models: uses `business.order`; missing `design`, `order`.

### +bookRuns
Titles in production and each run's sheets on the parent sheet.
Users: bookPrinter.

Screens:
- runs — kanban — pattern: kanban
- paper — document view — has: `universal.composed.nestingSheet`

Models: uses `business.order`; missing `title`, `press`, `run`.

### +avProjects
Projects by stage and each room's signal flow.
Users: avIntegrator.

Screens:
- projects — kanban — pattern: kanban
- signal — document view — has: `universal.composed.signalFlow`

Models: uses `business.project`; missing `room`, `project`.

### +rackInspections
Installs by stage and the rack inspections.
Users: palletRacking.

Screens:
- installs — kanban — pattern: kanban
- inspections — checklist — has: `universal.composed.inspectionChecklist`

Models: uses `common.compliance`; missing `warehouse`, `inspection`.

### +towerReadings
Towers by site and the water readings against limits.
Users: coolingTower.

Screens:
- towers — list report — pattern: list report
- readings — document view — has: `universal.composed.waterReadingsChart`

Models: uses `science.measurement`; missing `tower`, `reading`.

### +ropeTechs
Jobs by date and each technician's certifications.
Users: ropeAccess.

Screens:
- jobs — calendar — pattern: calendar
- certifications — document view — has: `universal.composed.trainingMatrix`

Models: uses `common.compliance`; missing `job`, `technician`.

### +garageRepairs
Repairs by level and the project stages.
Users: parkingRestoration.

Screens:
- repairs — list report — pattern: list report
- projects — kanban — pattern: kanban

Models: uses `business.project`; missing `deck`, `repair`.

### +clearanceCircuits
Circuits trimmed on the map and the crews by day.
Users: lineClearance.

Screens:
- circuits — map view — pattern: map view
- crews — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `circuit`, `crew`.

### +guardrailJobs
Jobs by stage and the daily logs.
Users: guardrailInstaller.

Screens:
- jobs — kanban — pattern: kanban
- logs — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `job`, `daily`, `log`.

### +trafficSetups
Jobs by date and the flaggers sent to each.
Users: trafficControl.

Screens:
- jobs — calendar — pattern: calendar
- crews — list report — pattern: list report

Models: uses `business.workEffort`; missing `job`, `setup`.

### +greenhouseBuilds
Builds by stage and the crews by week.
Users: greenhouseBuilder.

Screens:
- builds — kanban — pattern: kanban
- crews — calendar — pattern: calendar

Models: uses `business.project`; missing `greenhouse`, `job`.

### +pondTreatments
Ponds on the route and each water test with the treatment to add.
Users: pondManagement.

Screens:
- ponds — list report — pattern: list report
- test — document view — has: `universal.composed.waterTestDose`

Models: uses `science.measurement`; missing `pond`, `treatment`.

### +clearingJobs
Jobs by stage and the acres cleared by day.
Users: forestryMulching.

Screens:
- jobs — kanban — pattern: kanban
- acres — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `tract`, `job`.

### +bullTests
Bulls on test and their gains at each weigh day.
Users: bullTestStation.

Screens:
- bulls — list report — pattern: list report
- weighs — transaction entry — pattern: transaction entry

Models: uses `science.measurement`; missing `bull`, `weigh`, `day`.

### +buckingStock
The bucking stock and the rodeos they go to.
Users: rodeoStockContractor.

Screens:
- stock — list report — pattern: list report
- rodeos — calendar — pattern: calendar

Models: uses `common.asset`; missing `animal`, `rodeo`.

### +dewateringWells
Wells by site and the drawdown readings against limits.
Users: dewatering.

Screens:
- wells — list report — pattern: list report
- readings — document view — has: `universal.composed.waterReadingsChart`

Models: uses `science.measurement`; missing `well`, `reading`.

### +siteFurnishings
Installs by stage and each site's layout.
Users: siteFurnishing.

Screens:
- installs — kanban — pattern: kanban
- layout — document view — has: `universal.composed.sitePlan`

Models: uses `business.project`; missing `site`, `install`.

### +safeRoomBuilds
Builds by stage and the quotes.
Users: safeRoom.

Screens:
- builds — kanban — pattern: kanban
- quotes — list report — pattern: list report

Models: uses `business.project`; missing `room`, `build`.

### +ballisticOpenings
Openings by job with their ratings and the installs by stage.
Users: ballisticGlazing.

Screens:
- openings — list report — pattern: list report
- installs — kanban — pattern: kanban

Models: uses `business.project`; missing `opening`, `rating`.

### +fixtureRollouts
Store rollouts by week and each store's crew.
Users: storeFixtures.

Screens:
- rollouts — calendar — pattern: calendar
- stores — list report — pattern: list report

Models: uses `business.project`; missing `store`, `rollout`.

### +trackJobs
Jobs by milepost and the daily track logs.
Users: railroadContractor.

Screens:
- jobs — list report — pattern: list report
- logs — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `milepost`, `job`.

### +liftInspections
Inspections due by month and each inspection report.
Users: elevatorInspector.

Screens:
- due — calendar — pattern: calendar
- reports — document view — has: `universal.composed.inspectionReport`

Models: uses `common.compliance`; missing `elevator`, `inspection`.

### +containerBuilds
Builds by stage and the containers in the yard.
Users: containerModifier.

Screens:
- builds — kanban — pattern: kanban
- yard — list report — pattern: list report

Models: uses `business.order`; missing `container`, `build`.

### +drumLoads
Drums received by load and the reconditioned stock.
Users: drumReconditioner.

Screens:
- loads — transaction entry — pattern: transaction entry
- stock — list report — pattern: list report

Models: uses `business.inventory`; missing `drum`, `load`.

### +forgeOrders
Orders by stage and each heat's certificate.
Users: forgeShop.

Screens:
- orders — kanban — pattern: kanban
- certs — document view — has: `universal.composed.conformanceCertificate`

Models: uses `business.order`; missing `forging`, `heat`.

### +castingRuns
Runs by machine and the scrap by shift.
Users: dieCaster.

Screens:
- runs — kanban — pattern: kanban
- scrap — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `die`, `shot`.

### +spinningOrders
Orders by stage and the chucks on the shelf.
Users: metalSpinning.

Screens:
- orders — kanban — pattern: kanban
- chucks — list report — pattern: list report

Models: uses `business.order`; missing `order`, `chuck`.

### +rollFormRuns
Runs by profile and the coils in stock.
Users: rollForming.

Screens:
- runs — kanban — pattern: kanban
- coils — list report — pattern: list report

Models: uses `business.order`; missing `profile`, `coil`.

### +bendOrders
Orders by stage and each part's bends.
Users: tubeBending.

Screens:
- orders — kanban — pattern: kanban
- bends — list report — pattern: list report

Models: uses `business.order`; missing `part`, `bend`.

### +laserJobs
Jobs by stage and the parts nested on each sheet.
Users: laserCutter.

Screens:
- jobs — kanban — pattern: kanban
- nest — document view — has: `universal.composed.nestingSheet`

Models: uses `business.order`; missing `job`, `nest`.

### +engraveOrders
Orders by stage and each proof marked by the customer.
Users: laserEngraver.

Screens:
- orders — kanban — pattern: kanban
- proofs — document view — has: `universal.composed.proofPins`

Models: uses `business.order`; missing `order`, `proof`.

### +coilOrders
Orders by stage and the test results.
Users: coilWinder.

Screens:
- orders — kanban — pattern: kanban
- tests — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `coil`, `test`.

### +rotoRuns
Runs by arm and the molds.
Users: rotomolder.

Screens:
- runs — kanban — pattern: kanban
- molds — list report — pattern: list report

Models: uses `business.order`; missing `mold`, `cycle`.

### +thermoRuns
Runs by machine and the sheet in stock.
Users: thermoformer.

Screens:
- runs — kanban — pattern: kanban
- sheet — list report — pattern: list report

Models: uses `business.order`; missing `tool`, `run`.

### +foamOrders
Orders by stage and the foam buns in stock.
Users: foamFabricator.

Screens:
- orders — kanban — pattern: kanban
- buns — list report — pattern: list report

Models: uses `business.order`; missing `order`, `bun`.

### +rubberRuns
Press runs by compound and the orders.
Users: rubberMolder.

Screens:
- runs — kanban — pattern: kanban
- orders — list report — pattern: list report

Models: uses `business.order`; missing `compound`, `press`, `run`.

### +layupJobs
Parts by stage and each cure's log.
Users: compositeShop.

Screens:
- parts — kanban — pattern: kanban
- cures — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `part`, `layup`.

### +sceneryBuilds
Shows in build by load-in date and the pieces.
Users: scenicShop.

Screens:
- shows — calendar — pattern: calendar
- pieces — kanban — pattern: kanban

Models: uses `business.project`; missing `show`, `piece`.

### +pewOrders
Orders by stage and the measurements of each sanctuary.
Users: churchFurniture.

Screens:
- orders — kanban — pattern: kanban
- measures — create and edit form — pattern: create and edit form

Models: uses `business.order`; missing `church`, `order`.

### +mascotOrders
Costumes by stage and the fittings.
Users: mascotMaker.

Screens:
- costumes — kanban — pattern: kanban
- fittings — calendar — pattern: calendar

Models: uses `business.order`; missing `costume`, `fitting`.

### +vaultSettings
Vaults set at each service and the stock in the yard.
Users: burialVault.

Screens:
- services — calendar — pattern: calendar
- stock — list report — pattern: list report

Models: uses `business.order`; missing `vault`, `service`.

### +crushLots
Client lots by stage and the tanks they sit in.
Users: customCrush.

Screens:
- lots — kanban — pattern: kanban
- tanks — list report — pattern: list report

Models: uses `business.order`; missing `client`, `lot`, `tank`.

### +meterRoutes
The day's meter route and the exchanges done.
Users: meterServices.

Screens:
- route — map view — has: `universal.composed.routeLine`
- exchanges — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `meter`, `route`.

### +poleResults
Poles inspected by circuit and the rejects.
Users: poleInspection.

Screens:
- poles — list report — pattern: list report
- rejects — worklist — pattern: worklist

Models: uses `common.asset`; missing `pole`, `result`.

### +locateTickets
Tickets by due time and the locates marked.
Users: utilityLocator.

Screens:
- tickets — worklist — pattern: worklist
- locates — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `ticket`, `locate`.

### +cpSurveys
Test stations and their potentials against the criterion.
Users: cathodicProtection.

Screens:
- stations — list report — pattern: list report
- readings — document view — has: `universal.composed.waterReadingsChart`

Models: uses `science.measurement`; missing `test`, `station`, `reading`.

### +leakSurveys
Surveys by area and the leaks found.
Users: leakDetection.

Screens:
- surveys — list report — pattern: list report
- leaks — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `survey`, `leak`.

### +hydrantService
Hydrants on the map and the flushing and exercising done.
Users: hydrantService.

Screens:
- hydrants — map view — pattern: map view
- service — transaction entry — pattern: transaction entry

Models: uses `common.asset`; missing `hydrant`, `service`.

### +sewerSegments
Segments televised and the defects coded.
Users: sewerInspection.

Screens:
- segments — list report — pattern: list report
- defects — transaction entry — pattern: transaction entry

Models: uses `common.document`; missing `segment`, `defect`.

### +refaceJobs
Jobs by stage and the door orders.
Users: cabinetRefacing.

Screens:
- jobs — kanban — pattern: kanban
- doors — list report — pattern: list report

Models: uses `business.project`; missing `kitchen`, `door`, `order`.

### +slabLifts
Estimates and the jobs by day.
Users: concreteLifting.

Screens:
- estimates — list report — pattern: list report
- jobs — calendar — pattern: calendar

Models: uses `business.project`; missing `slab`, `job`.

### +crawlSpaces
Jobs by stage and the moisture readings on the plan.
Users: crawlSpace.

Screens:
- jobs — kanban — pattern: kanban
- moisture — document view — has: `universal.composed.siteMarks`

Models: uses `business.project`; missing `home`, `reading`.

### +septicDesigns
Designs by stage and each lot's system on the site plan.
Users: septicDesigner.

Screens:
- designs — kanban — pattern: kanban
- plan — document view — has: `universal.composed.sitePlan`

Models: uses `business.project`; missing `lot`, `perc`, `test`.

### +sunroomBuilds
Builds by stage and the quotes.
Users: sunroomBuilder.

Screens:
- builds — kanban — pattern: kanban
- quotes — list report — pattern: list report

Models: uses `business.project`; missing `room`, `build`.

### +coolerService
Walk-ins and cases by site and the maintenance due.
Users: commercialRefrigeration.

Screens:
- units — list report — pattern: list report
- maintenance — calendar — has: `universal.composed.maintenanceCalendar`

Models: uses `common.asset`; missing `unit`, `service`.

### +ammoniaSystems
Plants' systems and the compliance inspections due.
Users: ammoniaRefrigeration.

Screens:
- systems — list report — pattern: list report
- inspections — calendar — pattern: calendar

Models: uses `common.compliance`; missing `system`, `inspection`.

### +trailSegments
Projects by stage and the segments built by week.
Users: trailBuilder.

Screens:
- projects — kanban — pattern: kanban
- segments — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `trail`, `segment`.

### +garmentDyeLots
Lots by stage and each lot's batch record.
Users: dyeHouse.

Screens:
- lots — kanban — pattern: kanban
- batch — document view — has: `universal.composed.batchRecord`

Models: uses `business.order`; missing `lot`, `recipe`.

### +knitOrders
Orders by machine and the yarn in stock.
Users: knitMill.

Screens:
- orders — kanban — pattern: kanban
- yarn — list report — pattern: list report

Models: uses `business.order`; missing `style`, `yarn`.

### +petGoods
Products and the wholesale orders.
Users: petAccessoryMaker.

Screens:
- products — list report — pattern: list report
- orders — kanban — pattern: kanban

Models: uses `business.product`; missing `product`, `order`.

### +seedBlends
Each blend's mix and the bags packed.
Users: birdSeedPacker.

Screens:
- mix — document view — has: `universal.composed.feedMix`
- packed — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `blend`, `batch`.

### +tonerCores
Empty cores received and the orders shipped.
Users: tonerRemanufacturer.

Screens:
- cores — transaction entry — pattern: transaction entry
- orders — list report — pattern: list report

Models: uses `business.inventory`; missing `core`, `order`.

### +vestmentOrders
Orders by stage and the fabrics.
Users: vestmentMaker.

Screens:
- orders — kanban — pattern: kanban
- fabrics — list report — pattern: list report

Models: uses `business.order`; missing `order`, `fitting`.

### +limeLoads
Fields by grower and the tons spread.
Users: limeSpreader.

Screens:
- fields — list report — pattern: list report
- loads — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `field`, `load`.

### +packoutLots
Grower lots received and the packout by grade.
Users: packingHouse.

Screens:
- lots — list report — pattern: list report
- packout — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `grower`, `lot`, `pack`.

### +grazingSites
Sites under contract and the herd moves.
Users: targetedGrazing.

Screens:
- sites — list report — pattern: list report
- moves — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `site`, `herd`, `move`.

### +killDays
Farm stops by date and the animals harvested.
Users: mobileSlaughter.

Screens:
- stops — calendar — pattern: calendar
- animals — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `farm`, `kill`, `day`.

### +deerOrders
Deer checked in and the cut orders.
Users: deerProcessor.

Screens:
- checkin — transaction entry — pattern: transaction entry
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `deer`, `order`.

### +airTests
Sites tested and each room's readings.
Users: indoorAirQuality.

Screens:
- sites — list report — pattern: list report
- readings — transaction entry — pattern: transaction entry

Models: uses `science.measurement`; missing `site`, `sample`.

### +weatherizedHomes
Homes by stage and the insulation certificate left in each attic.
Users: weatherizationProgram.

Screens:
- homes — kanban — pattern: kanban
- certificate — document view — has: `universal.composed.insulationCertificate`

Models: uses `business.project`; missing `home`, `measure`.

### +sashJobs
Jobs by stage and the sashes in the shop.
Users: windowRestoration.

Screens:
- jobs — kanban — pattern: kanban
- sashes — list report — pattern: list report

Models: uses `business.project`; missing `window`, `sash`.

### +finishJobs
Jobs by stage and each finish's color formula.
Users: decorativePainter.

Screens:
- jobs — kanban — pattern: kanban
- colors — document view — has: `universal.composed.colorMatch`

Models: uses `business.project`; missing `job`, `finish`.

### +vacInstalls
Installs on the calendar and the service calls.
Users: centralVacuum.

Screens:
- installs — calendar — pattern: calendar
- calls — list report — pattern: list report

Models: uses `business.workEffort`; missing `home`, `install`.

### +garageCoats
Quotes and the jobs by day.
Users: garageFloorCoating.

Screens:
- quotes — list report — pattern: list report
- jobs — calendar — pattern: calendar

Models: uses `business.project`; missing `garage`, `coat`.

### +atticJobs
Jobs by stage and the insulation certificate left.
Users: atticCleanup.

Screens:
- jobs — kanban — pattern: kanban
- certificate — document view — has: `universal.composed.insulationCertificate`

Models: uses `business.project`; missing `attic`, `job`.

### +trimJobs
Houses by stage and the trim takeoff.
Users: finishCarpenter.

Screens:
- jobs — kanban — pattern: kanban
- takeoff — list report — pattern: list report

Models: uses `business.project`; missing `house`, `trim`, `package`.

### +standOrders
Models and the dealer orders.
Users: treestandMaker.

Screens:
- models — list report — pattern: list report
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `model`, `order`.

### +callOrders
Calls in stock and the orders.
Users: gameCallMaker.

Screens:
- stock — list report — pattern: list report
- orders — kanban — pattern: kanban

Models: uses `business.product`; missing `call`, `order`.

### +cameraReturns
Orders by dealer and the warranty returns.
Users: trailCameraMaker.

Screens:
- orders — list report — pattern: list report
- returns — worklist — pattern: worklist

Models: uses `business.order`; missing `model`, `return`.

### +yogurtBatches
Batches by culture and the cases shipped.
Users: yogurtMaker.

Screens:
- batches — transaction entry — pattern: transaction entry
- shipments — list report — pattern: list report

Models: uses `business.inventory`; missing `batch`, `case`.

### +crackerRuns
Runs by line and the store orders.
Users: crackerMaker.

Screens:
- runs — calendar — pattern: calendar
- orders — list report — pattern: list report

Models: uses `business.order`; missing `run`, `order`.

### +dressingBatches
Recipes and each batch's record.
Users: saladDressingMaker.

Screens:
- recipes — list report — pattern: list report
- batch — document view — has: `universal.composed.batchRecord`

Models: uses `business.product`; missing `recipe`, `batch`.

### +freezeDryRuns
Dryer runs and the pouches in stock.
Users: freezeDriedFoods.

Screens:
- runs — transaction entry — pattern: transaction entry
- stock — list report — pattern: list report

Models: uses `business.inventory`; missing `batch`, `pouch`.

### +barRuns
Production runs and the retailer orders.
Users: proteinBarMaker.

Screens:
- runs — calendar — pattern: calendar
- orders — list report — pattern: list report

Models: uses `business.order`; missing `flavor`, `run`.

### +cerealBatches
Batches baked and the bags in stock.
Users: cerealMaker.

Screens:
- batches — transaction entry — pattern: transaction entry
- stock — list report — pattern: list report

Models: uses `business.inventory`; missing `blend`, `batch`.

### +chuteOrders
Orders by stage and the models.
Users: livestockEquipmentMaker.

Screens:
- orders — kanban — pattern: kanban
- models — list report — pattern: list report

Models: uses `business.order`; missing `chute`, `order`.

### +nutRoasts
Batches roasted and the tins in stock.
Users: nutRoaster.

Screens:
- batches — transaction entry — pattern: transaction entry
- stock — list report — pattern: list report

Models: uses `business.inventory`; missing `nut`, `batch`.

### +outdoorKitchens
Builds by stage and the appliance orders.
Users: outdoorKitchenBuilder.

Screens:
- builds — kanban — pattern: kanban
- appliances — list report — pattern: list report

Models: uses `business.project`; missing `kitchen`, `build`.

### +gazeboOrders
Orders by stage and the kits.
Users: gazeboMaker.

Screens:
- orders — kanban — pattern: kanban
- kits — list report — pattern: list report

Models: uses `business.order`; missing `kit`, `order`.

### +courseBuilds
Each hole on the course map and the phases.
Users: golfCourseBuilder.

Screens:
- holes — document view — has: `universal.composed.routeLine`
- phases — kanban — pattern: kanban

Models: uses `business.project`; missing `course`, `hole`.

### +beddingOrders
Products and the wholesale orders.
Users: beddingMaker.

Screens:
- products — list report — pattern: list report
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `product`, `order`.

### +kioskBuilds
Builds by stage and the parts.
Users: kioskMaker.

Screens:
- builds — kanban — pattern: kanban
- parts — list report — pattern: list report

Models: uses `business.order`; missing `kiosk`, `build`.

### +bottleRuns
Runs by machine and the orders.
Users: blowMolder.

Screens:
- runs — calendar — pattern: calendar
- orders — list report — pattern: list report

Models: uses `business.order`; missing `mold`, `run`.

### +swissJobs
Jobs by machine and the quotes.
Users: screwMachineShop.

Screens:
- jobs — kanban — pattern: kanban
- quotes — list report — pattern: list report

Models: uses `business.order`; missing `part`, `job`.

### +wireJobs
Jobs by stage and the wire stock.
Users: wireFormer.

Screens:
- jobs — kanban — pattern: kanban
- stock — list report — pattern: list report

Models: uses `business.order`; missing `part`, `job`.

### +moldBuilds
Molds on the time line and the trials.
Users: moldMaker.

Screens:
- builds — document view — has: `universal.composed.ganttChart`
- trials — list report — pattern: list report

Models: uses `business.project`; missing `mold`, `build`.

### +urethaneJobs
Jobs by stage and the pours.
Users: urethaneCaster.

Screens:
- jobs — kanban — pattern: kanban
- pours — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `part`, `pour`.

### +breedingTrials
Lines in trial and the scores by plot.
Users: plantBreeder.

Screens:
- lines — list report — pattern: list report
- scores — transaction entry — pattern: transaction entry

Models: uses `science.measurement`; missing `line`, `trial`.

### +herbHarvests
Harvests by week and the bunches in stock.
Users: herbFarm.

Screens:
- harvests — calendar — pattern: calendar
- stock — list report — pattern: list report

Models: uses `business.inventory`; missing `crop`, `harvest`.

### +riceLots
Paddy loads weighed in and the milled lots.
Users: riceMill.

Screens:
- tickets — document view — has: `universal.composed.paperForm`
- lots — list report — pattern: list report

Models: uses `business.inventory`; missing `load`, `lot`.

### +seedFields
Fields inspected and the lots tested.
Users: seedCertification.

Screens:
- fields — list report — pattern: list report
- lots — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `field`, `lot`.

### +lawnApplications
The day's lawn stops and the applications made.
Users: lawnTreatment.

Screens:
- route — map view — has: `universal.composed.routeLine`
- applications — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `lawn`, `application`.

### +cleanroomTests
Rooms due for certification and the particle counts.
Users: cleanroomCertifier.

Screens:
- rooms — calendar — pattern: calendar
- counts — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `room`, `test`.

### +cabinetCerts
Hoods and cabinets due and each certification report.
Users: labEquipmentService.

Screens:
- due — calendar — pattern: calendar
- report — document view — has: `universal.composed.inspectionReport`

Models: uses `common.compliance`; missing `cabinet`, `certification`.

### +colonyOrders
Colonies by room and the research orders.
Users: labAnimalBreeder.

Screens:
- colonies — list report — pattern: list report
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `colony`, `order`.

### +cylinderRoutes
Cylinders out by customer and the deliveries.
Users: industrialGasDistributor.

Screens:
- cylinders — list report — pattern: list report
- deliveries — calendar — pattern: calendar

Models: uses `common.asset`; missing `cylinder`, `delivery`.

### +dryIceOrders
Orders by delivery day and the runs.
Users: dryIceMaker.

Screens:
- orders — calendar — pattern: calendar
- runs — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `order`, `pellet`, `run`.

### +geoScans
Projects by stage and the scan lines run.
Users: geophysicalSurvey.

Screens:
- projects — kanban — pattern: kanban
- lines — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `site`, `scan`, `line`.

### +vibrationSites
Monitors by site and the noise contours.
Users: vibrationMonitoring.

Screens:
- monitors — list report — pattern: list report
- contours — document view — has: `universal.composed.noiseContours`

Models: uses `science.measurement`; missing `site`, `monitor`.

### +airStations
Stations and their readings by hour.
Users: ambientAirMonitoring.

Screens:
- stations — list report — pattern: list report
- readings — transaction entry — pattern: transaction entry

Models: uses `science.measurement`; missing `station`, `reading`.

### +ldarReadings
Components monitored and the leaks to repair.
Users: ldarContractor.

Screens:
- readings — transaction entry — pattern: transaction entry
- repairs — worklist — pattern: worklist

Models: uses `common.compliance`; missing `component`, `reading`.

### +irSurveys
Surveys by date and each report.
Users: thermography.

Screens:
- surveys — calendar — pattern: calendar
- report — document view — has: `universal.composed.inspectionReport`

Models: uses `business.workEffort`; missing `survey`, `finding`.

### +rescueStandbys
Standbys booked and each rescuer's training.
Users: confinedSpaceRescue.

Screens:
- standbys — calendar — pattern: calendar
- training — document view — has: `universal.composed.trainingMatrix`

Models: uses `business.workEffort`; missing `standby`, `rescuer`.

### +cropBookings
Growers' bookings and the product in the shed.
Users: agRetailer.

Screens:
- bookings — list report — pattern: list report
- stock — list report — pattern: list report

Models: uses `business.order`; missing `grower`, `booking`.

### +levelJobs
Fields by stage and the acres leveled.
Users: landLeveling.

Screens:
- fields — kanban — pattern: kanban
- acres — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `field`, `job`.

### +stockerLots
Lots by pen and the weigh-ins.
Users: backgrounder.

Screens:
- lots — list report — pattern: list report
- weights — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `lot`, `weigh-in`.

### +woolBales
Growers' consignments and the bales sold.
Users: woolPool.

Screens:
- consignments — list report — pattern: list report
- bales — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `grower`, `bale`.

### +seafoodLots
Lots received and each lot's trace.
Users: seafoodProcessor.

Screens:
- lots — transaction entry — pattern: transaction entry
- trace — document view — has: `universal.composed.lotTrace`

Models: uses `business.inventory`; missing `lot`, `pack`.

### +storageSites
Sites by stage and the interconnection milestones.
Users: batteryStorageDeveloper.

Screens:
- sites — kanban — pattern: kanban
- milestones — calendar — pattern: calendar

Models: uses `business.project`; missing `site`, `interconnection`.

### +solarOmTickets
Tickets by site and each array's panels.
Users: solarOm.

Screens:
- tickets — worklist — pattern: worklist
- array — document view — has: `universal.composed.panelArrayCleaning`

Models: uses `business.workEffort`; missing `array`, `ticket`.

### +turbineOrders
Turbines by status on the site and the work orders.
Users: windTurbineService.

Screens:
- turbines — document view — has: `universal.composed.siteMarks`
- orders — list report — pattern: list report

Models: uses `business.workEffort`; missing `turbine`, `work`, `order`.

### +bladeRepairs
Turbines by status on the site and the blade repairs.
Users: turbineBladeRepair.

Screens:
- turbines — document view — has: `universal.composed.siteMarks`
- repairs — kanban — pattern: kanban

Models: uses `business.workEffort`; missing `blade`, `repair`.

### +bmsProjects
Projects by stage and the service agreements.
Users: buildingAutomation.

Screens:
- projects — kanban — pattern: kanban
- agreements — list report — pattern: list report

Models: uses `business.project`; missing `building`, `point`.

### +submeterBills
Properties and the unit reads billed.
Users: submetering.

Screens:
- properties — list report — pattern: list report
- reads — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `unit`, `read`.

### +loadBankTests
Generators due and each test report.
Users: loadBankTesting.

Screens:
- due — calendar — pattern: calendar
- report — document view — has: `universal.composed.inspectionReport`

Models: uses `common.compliance`; missing `generator`, `test`.

### +substationJobs
Jobs by stage and the outages scheduled.
Users: substationContractor.

Screens:
- jobs — kanban — pattern: kanban
- outages — calendar — pattern: calendar

Models: uses `business.project`; missing `substation`, `task`.

### +lineJobs
Jobs by circuit and the crews.
Users: powerLineContractor.

Screens:
- jobs — list report — pattern: list report
- crews — calendar — pattern: calendar

Models: uses `business.project`; missing `line`, `crew`.

### +acrylicJobs
Jobs by stage and the sheet stock.
Users: plasticFabricator.

Screens:
- jobs — kanban — pattern: kanban
- sheets — list report — pattern: list report

Models: uses `business.order`; missing `part`, `job`.

### +reclaimedLots
Salvaged lots and the orders milled.
Users: reclaimedLumber.

Screens:
- lots — list report — pattern: list report
- orders — kanban — pattern: kanban

Models: uses `business.inventory`; missing `lot`, `order`.

### +boardOrders
Products and the orders.
Users: woodenwareMaker.

Screens:
- products — list report — pattern: list report
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `product`, `order`.

### +vanBuilds
Builds by stage and the options chosen.
Users: camperVanBuilder.

Screens:
- builds — kanban — pattern: kanban
- options — list report — pattern: list report

Models: uses `business.project`; missing `van`, `build`.

### +retreadOrders
Casings received by fleet and the retreads shipped.
Users: tireRetreader.

Screens:
- casings — transaction entry — pattern: transaction entry
- orders — list report — pattern: list report

Models: uses `business.order`; missing `casing`, `retread`.

### +chillerVisits
Chillers by site and the service visits due.
Users: chillerService.

Screens:
- chillers — list report — pattern: list report
- visits — calendar — pattern: calendar

Models: uses `common.asset`; missing `chiller`, `service`.

### +reclaimBatches
Cylinders received and the batches reclaimed.
Users: refrigerantReclaimer.

Screens:
- cylinders — transaction entry — pattern: transaction entry
- batches — list report — pattern: list report

Models: uses `common.compliance`; missing `cylinder`, `batch`.

### +trapSurveys
Traps tested by plant and the failed ones.
Users: steamTrapSurvey.

Screens:
- traps — list report — pattern: list report
- failed — worklist — pattern: worklist

Models: uses `common.asset`; missing `trap`, `test`.

### +pumpRepairs
Pumps in by stage and the parts.
Users: pumpRepair.

Screens:
- repairs — kanban — pattern: kanban
- parts — list report — pattern: list report

Models: uses `business.workEffort`; missing `pump`, `repair`.

### +beltSplices
Service calls by plant and the belts in stock.
Users: conveyorBeltService.

Screens:
- calls — worklist — pattern: worklist
- belts — list report — pattern: list report

Models: uses `business.workEffort`; missing `belt`, `splice`.

### +controlsProjects
Projects on the time line and the panels built.
Users: scadaIntegrator.

Screens:
- plan — document view — has: `universal.composed.ganttChart`
- panels — list report — pattern: list report

Models: uses `business.project`; missing `system`, `task`.

### +arcFlashStudies
Studies by stage and the panels labeled.
Users: arcFlashStudy.

Screens:
- studies — kanban — pattern: kanban
- panels — list report — pattern: list report

Models: uses `common.compliance`; missing `facility`, `study`.

### +oilSamples
Samples received and the results flagged.
Users: oilAnalysisLab.

Screens:
- samples — transaction entry — pattern: transaction entry
- flagged — worklist — pattern: worklist

Models: uses `science.measurement`; missing `sample`, `result`.

### +lubeRoutes
Lube routes by plant and the points done.
Users: lubricationService.

Screens:
- routes — list report — pattern: list report
- points — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `machine`, `lube`, `point`.

### +vesselInspections
Vessels due and each inspection report.
Users: boilerInspector.

Screens:
- due — calendar — pattern: calendar
- report — document view — has: `universal.composed.inspectionReport`

Models: uses `common.compliance`; missing `vessel`, `inspection`.

### +ditchShares
Shareholders' water on the canal map and the assessments.
Users: ditchCompany.

Screens:
- canal — document view — has: `universal.composed.siteMarks`
- assessments — list report — pattern: list report

Models: uses `business.subscription`; missing `share`, `headgate`.

### +grazingAllotments
Members' head counts and the pasture moves.
Users: grazingAssociation.

Screens:
- members — list report — pattern: list report
- moves — calendar — pattern: calendar

Models: uses `business.subscription`; missing `member`, `allotment`.

### +timberCruises
Tracts and the timber sales by stage.
Users: consultingForester.

Screens:
- tracts — list report — pattern: list report
- sales — kanban — pattern: kanban

Models: uses `business.project`; missing `tract`, `cruise`.

### +logScales
Loads scaled on each ticket and the mills.
Users: logScalingBureau.

Screens:
- tickets — document view — has: `universal.composed.paperForm`
- mills — list report — pattern: list report

Models: uses `science.measurement`; missing `load`, `scale`.

### +swpppInspections
Sites due and each inspection checklist.
Users: stormwaterInspector.

Screens:
- sites — calendar — pattern: calendar
- checklist — create and edit form — has: `universal.composed.inspectionChecklist`

Models: uses `common.compliance`; missing `site`, `inspection`.

### +bioswaleBuilds
Projects by stage and the plantings.
Users: greenInfrastructure.

Screens:
- projects — kanban — pattern: kanban
- plantings — list report — pattern: list report

Models: uses `business.project`; missing `site`, `feature`.

### +restorationSites
Projects by stage and the monitoring visits.
Users: ecologicalRestoration.

Screens:
- projects — kanban — pattern: kanban
- visits — calendar — pattern: calendar

Models: uses `business.project`; missing `site`, `monitoring`.

### +invasiveTreatments
Treatments by site and the sensitive sites near each job.
Users: invasiveSpeciesControl.

Screens:
- treatments — list report — pattern: list report
- sensitive — document view — has: `universal.composed.siteMarks`

Models: uses `business.workEffort`; missing `site`, `treatment`.

### +defensibleSpace
Each property's trees surveyed and the jobs by stage.
Users: wildfireMitigation.

Screens:
- trees — document view — has: `universal.composed.siteMarks`
- jobs — kanban — pattern: kanban

Models: uses `business.project`; missing `property`, `assessment`.

### +floodBarriers
Jobs by stage and the barriers in stock.
Users: floodBarrierInstaller.

Screens:
- jobs — kanban — pattern: kanban
- stock — list report — pattern: list report

Models: uses `business.project`; missing `building`, `barrier`.

### +silverCommissions
Commissions by stage and the stock.
Users: silversmith.

Screens:
- commissions — kanban — pattern: kanban
- stock — list report — pattern: list report

Models: uses `business.order`; missing `piece`, `commission`.

### +shirtOrders
Orders by stage and each client's measurements.
Users: customShirtmaker.

Screens:
- orders — kanban — pattern: kanban
- measurements — create and edit form — has: `universal.composed.bodyMeasurements`

Models: uses `business.order`; missing `client`, `shirt`.

### +shoeCommissions
Pairs by stage and each client's foot tracings.
Users: bespokeShoemaker.

Screens:
- pairs — kanban — pattern: kanban
- tracings — create and edit form — has: `universal.composed.bodySites`

Models: uses `business.order`; missing `client`, `pair`.

### +seedPotatoLots
Seed lots by generation, and the field tests for each.
Users: seedPotatoGrower.

Screens:
- lots — list report — pattern: list report
- tests — list report — has: `universal.screen.recordTable` over `industry.agriculture.field.soilSample`

Models: uses `industry.agriculture.field`; missing `seed`, `lot`, `field`, `test`.

### +seedlingBeds
Seedling beds by species, and the lifts ordered.
Users: treeSeedNursery.

Screens:
- beds — list report — pattern: list report
- orders — kanban — has: `universal.screen.recordBoard` over `business.order.order`

Models: uses `business.order`; missing `seed`, `lot`, `bed`.

### +wallJobs
Bids out, and the wall sections built by course.
Users: retainingWallBuilder.

Screens:
- bids — kanban — has: `universal.screen.recordBoard` over `industry.construction.bid.bidPackage`
- logs — list report — has: `universal.screen.recordTable` over `industry.construction.site.dailyLog`

Models: uses `industry.construction.bid`, `industry.construction.site`; missing `wall`, `course`.

### +moduleSets
Set days by site, and the modules picked in order.
Users: modularHomeSetter.

Screens:
- sets — calendar — has: `universal.screen.recordCalendar` over `industry.construction.site.jobSite`
- modules — document view — has: `universal.composed.moduleStations`

Models: uses `industry.construction.site`; missing `module`, `crane`, `pick`.

### +furnaceLoads
Furnace loads by furnace, and each load's certificate.
Users: heatTreater.

Screens:
- loads — calendar — has: `universal.screen.recordCalendar` over `industry.manufacturing.workCenter.capacity`
- certs — document view — has: `universal.composed.conformanceCertificate`

Models: uses `industry.manufacturing.workCenter`; missing `furnace`, `load`, `recipe`.

### +garmentCycles
Garments by customer and cycle, and the particle counts.
Users: cleanroomGarmentLaundry.

Screens:
- garments — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- counts — list report — pattern: list report

Models: uses `common.asset`; missing `garment`, `particle`, `count`.

### +waterReads
Meter reads by route, and the main breaks fixed.
Users: ruralWaterDistrict.

Screens:
- reads — list report — has: `universal.composed.waterReadingsChart`
- breaks — map view — has: `universal.composed.incidentLocation`

Models: uses `common.asset`; missing `meter`, `read`, `main`, `break`.

### +siloBuilds
Bids by farm, and each silo's courses laid.
Users: siloBuilder.

Screens:
- bids — kanban — has: `universal.screen.recordBoard` over `industry.construction.bid.bidPackage`
- logs — list report — has: `universal.screen.recordTable` over `industry.construction.site.dailyLog`

Models: uses `industry.construction.bid`, `industry.construction.site`; missing `silo`, `stave`, `course`.

### +domeKits
Kits by frequency and size, and the struts cut for each.
Users: domeKitMaker.

Screens:
- orders — list report — has: `universal.screen.recordTable` over `business.order.order`
- struts — document view — has: `universal.composed.cutSheet`

Models: uses `business.order`; missing `strut`, `hub`.

### +harpsichords
Instruments on the bench, and the commissions waiting.
Users: harpsichordMaker.

Screens:
- bench — kanban — has: `universal.screen.recordBoard` over `business.workEffort.workEffort`
- commissions — list report — has: `universal.screen.recordTable` over `business.order.order`

Models: uses `business.workEffort`, `business.order`; missing `instrument`, `voicing`.

### +paperBatches
Sheets by fibre and weight, and the orders.
Users: handPapermaker.

Screens:
- stock — list report — has: `universal.screen.recordCards` over `business.inventory.inventoryItem`
- orders — list report — has: `universal.screen.recordTable` over `business.order.order`

Models: uses `business.inventory`, `business.order`; missing `vat`, `sheet`, `batch`.

### +cruisePlots
Stands cruised by plot, and the volumes tallied.
Users: timberCruiser.

Screens:
- plots — map view — has: `universal.composed.siteMarks`
- tally — list report — pattern: list report

Models: uses `common.place`; missing `plot`, `tree`, `tally`.

### +homeAccess
Home assessments, and the ramps and bath changes built.
Users: agingInPlaceRemodeler.

Screens:
- quotes — kanban — has: `universal.screen.recordBoard` over `business.pricing.priceQuote`
- ramps — document view — has: `universal.composed.rampSlope`

Models: uses `business.pricing`; missing `grab`, `bar`, `ramp`.

### +fishSpawns
Tanks by species and spawn, and the stores' orders.
Users: tropicalFishBreeder.

Screens:
- tanks — document view — has: `universal.composed.reptileRack`
- orders — list report — has: `universal.screen.recordTable` over `business.order.order`

Models: uses `business.order`; missing `tank`, `spawn`.

### +reptileClutches
Animals by rack, and the clutches incubating.
Users: reptileBreeder.

Screens:
- racks — document view — has: `universal.composed.reptileRack`
- clutches — calendar — pattern: calendar

Models: uses `business.order`; missing `clutch`, `morph`.

### +milkTestDays
Test days by farm, and each cow's milk results.
Users: dairyHerdTesting.

Screens:
- tests — calendar — has: `universal.screen.recordCalendar` over `industry.agriculture.livestock.healthEvent`
- cows — list report — has: `universal.screen.recordTable` over `industry.agriculture.livestock.animal`

Models: uses `industry.agriculture.livestock`; missing `test`, `day`, `component`.

### +biodieselBatches
Feedstock in by load, and the batches tested.
Users: biodieselPlant.

Screens:
- loads — list report — has: `universal.composed.fieldTicket`
- batches — list report — has: `universal.screen.recordTable` over `industry.manufacturing.productionRun.productionRun`

Models: uses `industry.manufacturing.productionRun`; missing `feedstock`, `load`, `batch`.

### +ethanolTanks
Grain received, and the tanks by level.
Users: ethanolPlant.

Screens:
- receipts — list report — has: `universal.composed.fieldTicket`
- tanks — document view — has: `universal.composed.fillLevels`

Models: uses `industry.manufacturing.productionRun`; missing `grain`, `receipt`, `tank`.

### +kilnCharges
Charges by kiln, and the moisture readings.
Users: kilnDryingService.

Screens:
- charges — calendar — has: `universal.screen.recordCalendar` over `industry.manufacturing.workCenter.capacity`
- readings — analytical list — pattern: analytical list

Models: uses `industry.manufacturing.workCenter`; missing `charge`, `moisture`, `reading`.

### +tieCharges
Ties by treating charge, and the railroads' orders.
Users: railTiePlant.

Screens:
- charges — list report — has: `universal.screen.recordTable` over `industry.manufacturing.productionRun.productionRun`
- orders — list report — has: `universal.screen.recordTable` over `business.order.order`

Models: uses `industry.manufacturing.productionRun`, `business.order`; missing `tie`, `treating`, `cylinder`.

### +spliceCases
Splice cases by route, and the test results.
Users: fiberSplicing.

Screens:
- cases — document view — has: `universal.composed.spliceMap`
- jobs — kanban — has: `universal.screen.recordBoard` over `business.workEffort.workEffort`

Models: uses `business.workEffort`; missing `splice`, `case`, `test`.

### +dasSurveys
Buildings surveyed for signal, and the antennas placed.
Users: dasInstaller.

Screens:
- survey — document view — has: `universal.composed.floorPlan`
- projects — kanban — has: `universal.screen.recordBoard` over `business.project.project`

Models: uses `business.project`; missing `antenna`, `signal`, `survey`.

### +doorControllers
Doors by building, and the badges issued.
Users: accessControlIntegrator.

Screens:
- doors — document view — has: `universal.composed.floorPlan`
- badges — list report — has: `universal.screen.recordTable` over `common.access.grant`

Models: uses `common.access`; missing `door`, `credential`.

### +callStations
Stations by room on each floor, and the projects.
Users: nurseCallInstaller.

Screens:
- stations — document view — has: `universal.composed.floorPlan`
- projects — kanban — has: `universal.screen.recordBoard` over `business.project.project`

Models: uses `business.project`; missing `station`, `room`.

### +popDisplays
Displays by stage, and the dielines approved.
Users: popDisplayMaker.

Screens:
- jobs — kanban — has: `universal.screen.recordBoard` over `business.order.order`
- dielines — document view — has: `universal.composed.boxBlank`

Models: uses `business.order`; missing `display`, `proof`.

### +animatronics
Figures in the shop by stage, and their motion cues.
Users: animatronicsStudio.

Screens:
- figures — kanban — has: `universal.screen.recordBoard` over `business.project.project`
- cues — list report — pattern: list report

Models: uses `business.project`; missing `figure`, `motion`, `cue`.

### +themedBuilds
Projects by phase, and the scenic elements on each.
Users: themedEnvironments.

Screens:
- projects — list report — has: `universal.composed.ganttChart`
- elements — list report — has: `universal.screen.recordTable` over `business.project.projectTask`

Models: uses `business.project`; missing `scenic`, `element`.

### +groutHoles
Holes drilled on the grid, and the grout each took.
Users: groutingContractor.

Screens:
- holes — document view — has: `universal.composed.testPitGrid`
- logs — list report — has: `universal.screen.recordTable` over `industry.construction.site.dailyLog`

Models: uses `industry.construction.site`; missing `hole`, `take`.

### +caissonShafts
Shafts drilled, and each one's boring log.
Users: caissonDriller.

Screens:
- shafts — list report — has: `universal.screen.recordTable` over `industry.construction.site.dailyLog`
- logs — document view — has: `universal.composed.depthLog`

Models: uses `industry.construction.site`; missing `shaft`, `log`.

### +retrofits
Buildings by permit stage, and the frames installed.
Users: softStoryRetrofit.

Screens:
- permits — kanban — has: `universal.screen.recordBoard` over `industry.publicSector.permit.permitApplication`
- frames — document view — has: `universal.composed.floorPlan`

Models: uses `industry.publicSector.permit`; missing `frame`, `permit`.

### +seedingFlights
Flights by storm, and the seeding events on each.
Users: cloudSeeding.

Screens:
- flights — list report — pattern: list report
- events — map view — pattern: map view

Models: uses `common.agreement`; missing `flight`, `seeding`, `event`.

### +snowGuns
Guns by trail, and the hours they ran.
Users: snowmakingContractor.

Screens:
- guns — map view — has: `universal.composed.siteMarks`
- hours — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`

Models: uses `common.asset`; missing `gun`, `hydrant`.

### +iceRoads
Road segments by ice thickness, and the loads allowed.
Users: iceRoadBuilder.

Screens:
- segments — map view — has: `universal.composed.routeLine`
- readings — list report — pattern: list report

Models: uses `business.workEffort`; missing `ice`, `thickness`, `segment`.

## Notes
- A bottled water and packaged ice company (2026-12-13), new row `waterIceCompany`, delivers jugs to homes and offices
  on standing orders in `+waterDelivery`, rents and sanitizes coolers in `+coolerRentals`, bags ice in `+icePlant`
  and restocks stores' freezers in `+iceMerchandisers`, and reuses `+sourceWater`, `+bottlingLines`,
  `+fleetCompliance` and `+driverPay` with the plant apps. `beverageBottler` covers 312112 as a soda and co-pack
  plant with store presell routes; it has no home delivery subscriptions, cooler rentals or ice (312113).
- A custom cabinet and millwork shop (2026-12-13), new row `millworkShop`, designs kitchens in `+cabinetDesign`, draws
  and submits millwork packages in `+shopDrawings`, cuts and assembles in `+cabinetProduction`, sprays and logs VOC
  in `+finishRoom`, installs in `+millworkInstalls`, and reuses `+estimating`, `+selections`, `+submittals`,
  `+progressBilling` and `+jobCosting`. `furnitureMaker` stays the furniture and small-batch row; neither it,
  `countertopFabricator` nor `smallBatchMaker` covered shop drawings sent for approval, finishing or installs.
- A sawmill and lumber producer (2026-12-13) gets no new row: `sawmill` already covers 321113 with
  `+scaleTickets` and `+lumberTally`. A sign maker gets no new row: `printShop` covers 339950, fabricates channel
  letters through `+shopFloor` and `+productionPlanning`, and installs with FIELD and `+tradePermits`.
- An agritourism farm (2026-12-13), new row `agritourismFarm`, opens rows to pickers in `+pickYourOwn`, runs its corn
  maze, hayrides and petting barn in `+farmAttractions`, books weddings and farm dinners in `+farmEvents` and fall
  weekends in `+farmFestivals`, and reuses `+fieldBook`, `+produceSafety`, `+seasonPasses`, `+playWaivers`,
  `+partyBookings` (field trips) and `+seasonalStaff`.
- An equestrian center (2026-12-13), new row `equestrianCenter`, boards horses in `+horseBoarding`, keeps feed charts,
  farrier, vet and Coggins records in `+horseCare`, limits school horses' work in `+lessonHorses`, trains and sells
  horses in `+horseTraining`, hosts shows in `+horseShows`, and reuses `+lessons`, `+studentProgress`, `+playWaivers`
  and `+registration` (camps).
- A water well driller (2026-12-13), new row `wellDriller`, records each well and its state completion report in
  `+wellLogs`, sets and services pumps in `+pumpService`, tests well water in `+wellWaterTests`, runs its rigs in
  `+drillRigs`, and reuses `+estimating`, `+jobCosting`, `+tradePermits`, `+safety` and `+pricebook`.
- A maple syrup and honey producer (2026-12-13), new row `mapleHoneyProducer`, runs taps and tubing in `+sugarbush`,
  boils and grades syrup in `+sugarhouseBoils`, keeps hives in `+apiaryHives`, rents them out in
  `+pollinationContracts`, extracts and bottles honey in `+honeyExtraction`, and reuses `+traceability`,
  `+wholesaleOrders`, `+craftMarkets` and `+channelListings`; neither `smallBatchMaker` nor `produceFarm` covered it.
  Cideries and meaderies get no row: they stay `vineyardWinery` without the vineyard.
- A produce farm (2026-12-13) sells CSA shares in `+csaShares`, keeps FSMA Produce Safety records in `+produceSafety`,
  sells to grocers and restaurants in `+wholesaleOrders`, and runs harvest crews in `+fieldCrews` with piece-rate pay in
  `+crewPayBill`.
- A greenhouse or nursery (2026-12-13) keeps plants as living stock in `+livingStock`, schedules crops to a ship week in
  `+greenhouseCrops`, sells to garden centers and landscapers in `+wholesaleOrders`, and ships under nursery licences
  and plant health certificates in `+nurseryShipping`.
- A logging contractor (2026-12-13) sells to mills against price sheets and quotas in `+millQuotas`, files harvest
  notices and BMP inspections in `+harvestNotices`, and runs its log trucks and contract haulers through
  `+fleetCompliance` and `+driverPay`.
- A poultry farm (2026-12-13) keeps its SE prevention plan and egg tests in `+eggSafety`, grades and packs eggs in
  `+eggPacking`, processes meat birds against the exemption limits in `+poultryProcessing`, and sells to stores in
  `+wholesaleOrders`.
- A farm labor contractor (2026-12-13) keeps its MSPA registration, vehicles, disclosures and field sanitation in
  `+flcCompliance` and turns piece-rate tickets into pay and grower bills in `+crewPayBill`.
- An electrician (2026-12-13) runs commercial jobs with `+jobCosting`, `+progressBilling`, `+submittals` and `+safety`,
  and keeps workers' licences, CE hours and apprentice ratios in `+tradeLicences`.
- A fire protection contractor (2026-12-13) sells inspection contracts with SUBS, designs and submits sprinkler systems
  in `+sprinklerDesign`, handles impairments and fire watch in `+fireImpairments`, runs installs with `+jobCosting`,
  `+progressBilling`, `+submittals` and `+safety`, and keeps NICET and fitter licences in `+tradeLicences`.
- A roofer (2026-12-13) measures roofs and orders material in `+roofMeasure`, works storms in `+stormCanvass`, bills
  insurers in `+restorationClaims`, registers warranties in `+roofWarranties`, and costs jobs in `+jobCosting`.
- A print shop (2026-12-13) runs the press floor in `+shopFloor`, prints apparel in `+printOnDemand`, sells to business
  clients through `+printStorefronts`, mails in `+mailingServices`, installs signs with FIELD and `+tradePermits`, and
  sells at the counter with POS.
- A small-batch maker (2026-12-13) keeps MoCRA listings, adverse events and label checks in `+cosmeticCompliance`, sells
  at markets in `+craftMarkets`, to shops in `+wholesaleOrders` and on marketplaces in `+channelListings`.
- A countertop fabricator (2026-12-13) runs its saws and CNC in `+shopFloor`, and keeps its silica plan, air monitoring
  and medical exams in `+silicaControl` with `+safety`.
- An aggregate quarry (2026-12-13) takes the mine apps for MSHA training, reclamation, crusher maintenance and blasts
  (`+mineTraining`, `+mineReclamation`, `+plantMaintenance`, `+mineProduction`), tests gradation and surveys stockpiles
  in `+aggregateTesting`, keeps silica records in `+silicaControl`, and runs its trucks in `+fleetCompliance`.
- An aquaculture farm (2026-12-13), new row `aquacultureFarm`, keeps lots, feed and biomass in `+fishStock`, water
  quality and oxygen alarms in `+pondWater`, treatments and withdrawal holds in `+aquaHealth`, shellfish leases and
  harvest tags in `+shellfishBeds`, and sells through `+traceability` and `+wholesaleOrders`.
- A metal or mineral mine (2026-12-13), new row `metalMine`, holds its ground in `+mineClaims`, runs shifts, blasts and
  haulage in `+mineProduction`, the mill and smelter settlements in `+millRecovery`, its bond and dams in
  `+mineReclamation`, and MSHA training and citations in `+mineTraining`, with `+safety`, `+scaleTickets` and
  `+plantMaintenance`.
- An independent power producer (2026-12-13), new row `powerProducer`, watches its solar, wind and battery sites in
  `+generationFleet`, sells under PPAs, markets and community solar in `+powerOfftake` with SUBS, maintains the units in
  `+renewableSiteOM`, pays landowners in `+projectLandLeases`, and files with FERC, NERC and wildlife agencies in
  `+gridCompliance`.
- A natural gas utility (2026-12-13), new row `gasUtility`, bills through `+meterBilling`, surveys and grades leaks in
  `+gasLeakSurvey`, keeps its DIMP plan and cathodic reads in `+gasIntegrity`, qualifies and tests workers in
  `+gasQualification`, answers odor calls and locates in `+gasEmergency`, and buys gas in `+gasSupply`.
- A supplement or pharmaceutical maker under GMP (2026-12-13), new row `supplementMaker`, runs batch records in
  `+batchRecords`, specifications, identity and stability testing in `+specTesting`, room status and environmental
  monitoring in `+gmpRooms`, and registrations, claims, adverse events and recalls in `+gmpRegulatory`, on the
  manufacturing apps.
- A beverage bottler (2026-12-13), new row `beverageBottler`, runs its filling lines in `+bottlingLines`, tests its
  springs and wells in `+sourceWater`, makes syrups in `+syrupRoom`, and delivers, settles routes and reports deposits
  in `+beverageRoutes`, with `+foodSafety`, `+traceability` and `+warehouseOps`.
- A coffee roaster (2026-12-13), new row `coffeeRoaster`, buys and cups green coffee in `+greenCoffee`, roasts by
  profile in `+roastProfiles`, plans roasts and bagging in `+roastSchedule`, and supplies cafes with equipment and
  training in `+cafeAccounts`, selling through `+wholesaleOrders`, SHOP and SUBS.
- A restoration contractor (2026-12-13), new row `restorationContractor`, takes losses around the clock in
  `+lossIntake`, dries to standard in `+dryingLogs`, bills insurers in `+restorationClaims`, packs out contents in
  `+contentsPackout`, and works mold by protocol in `+moldRemediation`, with `+estimating`, `+jobCosting` and
  `+renovationCompliance` for the rebuild.
- A pool builder (2026-12-13), new row `poolBuilder`, sells by design in `+poolDesigns`, builds by phase in
  `+poolBuilds`, starts up and hands over in `+poolStartups`, and takes the builder apps (`+estimating`,
  `+progressBilling`, `+subcontractors`, `+closeout`) and `+poolEquipment`.
- A sign shop (2026-12-13) gets no new row: `printShop` covers 339950. A sheet metal and HVAC duct fabricator gets no
  new row: `machineShop` covers 3323, and duct installation is `plumbingHvac`.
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
