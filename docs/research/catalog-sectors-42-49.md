# Catalog: wholesale, retail, transportation and warehousing

Status: research (2026-12-12).

This catalog lists the canned businesses of [business-blocks.md](../design/business-blocks.md) for NAICS sectors 42
(wholesale trade), 44-45 (retail trade) and 48-49 (transportation and warehousing) that a sole proprietor, small or
mid-size organization commonly runs, plus a marina (sector 71) because it runs on the same rental and fleet apps. It
matches the retail shop and auto repair shop of [businesses.md](businesses.md), the apps of [apps.md](apps.md) and the
screen types of [screens.md](screens.md), and names library parts as they are in `statenet/seed/4` today. Missing
models are in italics. Establishment counts are the 2023 annual average of private establishments in the BLS Quarterly
Census of Employment and Wages (QCEW), which counts employer establishments only and uses NAICS 2022; owner-operators
without employees (most of trucking, couriers, taxi drivers and online sellers) are left out. NAICS 2022 dropped the
nonstore retail codes, so online-only stores have no code of their own. "Unverified" marks a count or rule the sources
did not settle. Every regulatory point is a warning setup shows, never a compliance claim.

## Businesses

Forms: sole (sole proprietor), partner (partnership), LLC, S corp, C corp, nonprofit, coop. Library subjects drop the
`industry.` prefix where the scope is plain: `retail.pointOfSale` is `industry.retail.pointOfSale`, `travel.carrier` is
`industry.travel.carrier`; `retail` alone means all four retail subjects (storefront, cart, pointOfSale, loyalty).
`business.*` and `common.*` names are in full. Levels follow the "Regulated data" table of business-blocks.md: "P0; P2
payroll" means the business runs at P0 until it keeps employee pay records.

| id | business | NAICS | forms | apps | library subjects | missing models | level | US establishments | priority |
|---|---|---|---|---|---|---|---|---|---|
| retailShop | Independent shop: gift, book, hobby, toy, music, beauty supply, variety (the retail shop of businesses.md) | 459420, 459210, 459120, 459140, 456120, 455219 | sole, LLC, S corp | FIN INV BUY POS SHOP CRM PEOPLE MKT SUBS +storeReceiving +shrinkControl +storeLoyalty +specialOrders +cashierShifts +storeEvents | `retail`, `business.product`, `business.pricing`, `business.inventory`, `business.order`, `business.shipment`, `business.procurement`, `business.tax`, `business.marketing` | *giftCard*, *receiptLine*, *tenderLine*, *stockTransfer*, *inventoryReservation*, *specialOrder* | P0; P2 payroll. PCI DSS, sales tax nexus, marketing consent | 63,893 (455219 adds 61,843, mostly chains) | 1 |
| clothingBoutique | Clothing, shoe and accessory boutique, often with alterations | 458110, 458210 | sole, LLC, S corp | FIN INV BUY POS SHOP CRM PEOPLE MKT BOOK +channelListings +storeReceiving +shrinkControl +storeLoyalty +specialOrders +cashierShifts +storeEvents +apparelBuying +clienteling +salesFloor +alterations | `retail`, `business.product` (variant), `business.pricing`, `business.inventory`, `business.order`, `business.shipment` | *giftCard*, *receiptLine*, *stockTransfer*, *sizeRun*, *alterationTicket* | P0; P2 payroll. PCI, nexus, textile and care labelling | 99,029 | 1 |
| groceryStore | Independent supermarket or specialty food market (butcher, fish, produce, bakery, deli, coffee) | 445110, 445230, 445240, 445250, 445291, 445298 | LLC, S corp, coop | FIN INV BUY POS SHOP CRM PEOPLE LOG MKT +freshDepartment +storeReceiving +shrinkControl +storeLoyalty +cashierShifts +shelfPlanograms +storePickDelivery +restrictedSales +vendorRebates +weeklyAd +lotteryBook +benefitTenders +catering | `retail`, `business.product`, `business.pricing`, `business.inventory`, `business.procurement`, `hospitality.dining` (deli menu) | *`business.inventory.inventoryLot`*, *scaleItem*, *shrinkEntry*, *recipe*, *ebtTender* | P0; P2 payroll. Food code, SNAP and WIC authorisation, weights and measures, age-restricted sales, PCI | 84,085 | 2 |
| convenienceStore | Convenience store with or without fuel pumps | 445131, 457110, 457120 | sole, LLC, S corp | FIN INV BUY POS CRM PEOPLE LOG ASSET +fuelSite +freshDepartment +storeReceiving +shrinkControl +storeLoyalty +cashierShifts +shelfPlanograms +storePickDelivery +restrictedSales +vendorRebates +lotteryBook +benefitTenders | `retail.pointOfSale`, `retail.loyalty`, `business.product`, `business.inventory`, `business.procurement`, `common.asset` | *fuelTank*, *tankReading*, *fuelDelivery*, *pumpPrice*, *ageCheck*, *lotteryPack* | P0; P2 payroll. Tobacco 21, alcohol licence, EPA underground tank rules (40 CFR 280), lottery | 145,703 | 2 |
| liquorStore | Beer, wine and spirits shop | 445320 | sole, LLC, S corp | FIN INV BUY POS SHOP CRM PEOPLE LOG SUBS MKT +storeReceiving +shrinkControl +storeLoyalty +specialOrders +cashierShifts +shelfPlanograms +storeEvents +storePickDelivery +restrictedSales +vendorRebates +weeklyAd +liquorBuying +bottleAllocations | `retail`, `business.product`, `business.inventory`, `business.procurement`, `business.pricing` | *ageCheck*, *caseDiscount*, *allocation* (limited bottles) | P0; P2 payroll. State licensing and three-tier rules, age checks at sale and delivery | 33,956 | 2 |
| pharmacy | Independent community pharmacy with a front store | 456110 | LLC, S corp | FIN INV BUY POS CRM PEOPLE LOG DOCS +pharmacyDispensing +rxControlled +rxReconciliation +drugSupply +pharmacyServices +rxPortal | `retail.pointOfSale`, `healthcare.patient`, `healthcare.claim`, `business.inventory`, `business.procurement` | *prescription*, *fill*, *drugProduct* (NDC), *controlledSubstanceEntry*, *payerPlan*, *remittance* | P4. HIPAA, DEA records (21 CFR 1304), state PDMP, DSCSA, state board of pharmacy | 64,369 | 3 |
| dmeSupplier | Home medical equipment supplier: wheelchairs, beds, oxygen and supplies sold or rented to patients and billed to insurers | 456199 (2017: 446199), 532283 | LLC, S corp | FIN INV BUY POS CRM PEOPLE DESK FIELD +claimsBilling +medicalRentals +dmeDocumentation +dmeResupply +dmeAccreditation | `business.inventory`, `common.asset`, `business.invoice`, `business.customerRelationship`, `industry.healthcare` | *patientRental*, *prescriptionOrder*, *certificateOfNeed*, *rentalBilling*, *deliverySetup*, *equipmentService* | P3 (patient health records; HIPAA). Medicare supplier standards and accreditation (unverified detail) | 1,998 (532283) and a part of 446199's 10,170 (CBP 2023 via aggregator) | 2 |
| florist | Florist with walk-in sales, deliveries and event work | 459310 | sole, LLC | FIN INV BUY POS SHOP CRM PEOPLE WORK BOOK SUBS MKT +dispatch +freshDepartment +cashierShifts +wireOrders +floralRecipes +floralEvents | `retail`, `business.product`, `business.inventory`, `business.shipment`, `business.project` | *`business.inventory.inventoryLot`* (stems), *recipe* (arrangement), *stop*, *wireOrder*, *occasionReminder* | P0; P2 payroll | 12,476 | 2 |
| jewelryStore | Jewelry and watch shop with repairs, custom work and gold buying | 458310 | sole, LLC, S corp | FIN INV BUY POS SHOP CRM PEOPLE BOOK +repairTicket +usedGoods +storeReceiving +shrinkControl +cashierShifts +specialOrders +clienteling +storeEvents +goldBuying +amlMonitoring +watchService +protectionPlans +customJewelry +jewelryAppraisals +layaways | `retail`, `business.product`, `business.inventory`, `business.workEffort` | *serialItem*, *appraisal*, *layaway*, *metalPurchase*, *sellerIdRecord* | P1; P2 payroll. FinCEN AML programme for dealers in precious metals (31 CFR 1027), secondhand dealer laws, PCI | 20,163 | 2 |
| hardwareStore | Hardware store or small home center with trade accounts, key cutting and tool rental | 444140, 444110 | sole, LLC, S corp, coop member | FIN INV BUY POS SHOP CRM PEOPLE +rentalCounter +storeReceiving +shrinkControl +storeLoyalty +specialOrders +cashierShifts +shelfPlanograms +storePickDelivery +tradeAccounts +restrictedSales +vendorRebates +weeklyAd +paintDesk +repairTicket | `retail`, `business.product`, `business.pricing`, `business.inventory`, `business.procurement`, `business.invoice` | *houseAccount*, *giftCard*, *rentalItem*, *rentalContract*, *specialOrder* | P0; P2 payroll. PCI, nexus | 24,945 | 1 |
| lumberYard | Lumber yard or building supply dealer selling to contractors on account, with yard deliveries | 444190, 444110 (2022: 444180, 444110) | LLC, S corp, family | FIN INV BUY POS CRM SHOP PEOPLE LOG +dispatch +materialTakeoff +rentalCounter +lienRights +jobsiteDelivery +projectSales +commodityPricing +fabShops | `retail.pointOfSale`, `business.inventory`, `business.order`, `business.pricing`, `business.customerRelationship`, `business.shipment` | *jobAccount*, *takeoff*, *specialOrder*, *deliveryTicket*, *creditLimit*, *lienNotice* | P0; P2 payroll. Mechanics' lien notice rules for suppliers (unverified by state) | 32,567 (26,733 + 5,834, CBP 2023 via aggregator, not QCEW) | 2 |
| gardenCenter | Nursery and garden center, often with delivery and planting | 444240 | sole, LLC | FIN INV BUY POS SHOP CRM PEOPLE +dispatch +storeReceiving +shrinkControl +storeLoyalty +specialOrders +cashierShifts +storeEvents +tradeAccounts +restrictedSales +livingStock +growerPrebooks +designBuild | `retail`, `business.product`, `business.inventory`, `business.shipment`, `agriculture.crop` | *`business.inventory.inventoryLot`* (plants), *plantLoss*, *seasonalBuy*, *stop* | P0; P2 payroll. State licence to sell restricted-use pesticides (unverified per state) | 13,832 | 2 |
| furnitureStore | Furniture or mattress store with special orders and delivery | 449110 | sole, LLC, S corp | FIN INV BUY POS SHOP CRM PEOPLE BOOK +dispatch +storeReceiving +shrinkControl +specialOrders +cashierShifts +tradeAccounts +clienteling +salesFloor +furnitureClaims | `retail`, `business.product`, `business.order`, `business.inventory`, `business.shipment`, `business.support` | *specialOrder*, *customerDeposit*, *stop*, *serviceClaim* | P0; P2 payroll. Financing is referred to a lender; holding credit applications would make it P2 | 23,161 | 2 |
| electronicsStore | Electronics, phone and computer store with repair and trade-in | 449210 (811210 for repair only) | sole, LLC | FIN INV BUY POS SHOP CRM PEOPLE BOOK +repairTicket +usedGoods +storeReceiving +shrinkControl +cashierShifts +storeLoyalty +specialOrders +carrierActivations +protectionPlans +deviceTradeIns | `retail`, `business.product`, `business.inventory`, `business.workEffort` | *serialItem* (IMEI), *deviceTradeIn*, *sellerIdRecord*, *warranty* | P1; P2 payroll. Secondhand dealer laws for device buyback, customer data on repaired devices | 43,515 (includes appliance stores) | 2 |
| petStore | Pet supply store with grooming and autoship | 459910 | sole, LLC | FIN INV BUY POS SHOP CRM PEOPLE BOOK SUBS +storeReceiving +shrinkControl +storeLoyalty +specialOrders +cashierShifts +shelfPlanograms +storeEvents +storePickDelivery +vendorRebates +weeklyAd +liveAnimals +petCare | `retail`, `business.product`, `business.inventory`, `business.subscription`, `personal.pets` | *`business.appointment`*, *liveAnimal* (care log), *autoship* | P0; P2 payroll. State pet shop and animal care laws | 11,186 | 2 |
| sportingGoods | Sporting goods, bike, outdoor or gun shop with service and rentals | 459110 | sole, LLC, S corp | FIN INV BUY POS SHOP CRM PEOPLE BOOK +repairTicket +rentalCounter +firearmsBook +usedGoods +storeReceiving +shrinkControl +cashierShifts +storeLoyalty +specialOrders +storeEvents +restrictedSales +fflCompliance +layaways +teamUniforms +huntFishLicences | `retail`, `business.product`, `business.inventory`, `common.asset` | *rentalItem*, *firearm*, *firearmTransfer*, *teamOrder* | P0; P2 with firearms (ATF Form 4473 and acquisition and disposition records) | 25,006 | 2 |
| thriftConsignment | Thrift, consignment, resale and antiques shop | 459510 | sole, LLC, nonprofit | FIN INV POS SHOP CRM PEOPLE +usedGoods +channelListings +cashierShifts +storeLoyalty +volunteers +donationIntake +thriftProcessing +dealerBooths | `retail`, `business.product`, `business.inventory`, `business.payment` | *consignor*, *consignmentItem*, *consignmentSplit*, *consignorStatement*, *sellerIdRecord* | P1; P2 payroll. Secondhand dealer laws, CPSC rules on reselling recalled products | 18,997 | 2 |
| vehicleDealer | Independent used car, powersports, RV or boat dealer | 441120, 441222, 441210 (441110 franchise) | sole, LLC, S corp | FIN INV CRM PEOPLE DOCS ASSET +vehicleSales +partsLookup +repairTicket | `business.customerRelationship`, `business.order`, `business.invoice`, `common.agreement`, `travel.carrier` (vehicle, partly) | *vehicleUnit* (VIN), *deal*, *tradeIn*, *titleTask*, *floorPlanLine*, *buyersGuide*, *creditApplication* | P2. GLBA Safeguards Rule, FTC Used Car Rule, IRS Form 8300, OFAC, state titling | 34,498 | 2 |
| autoPartsStore | Auto parts store with commercial delivery to shops | 441330 | LLC, S corp | FIN INV BUY POS SHOP CRM PEOPLE +partsLookup +dispatch +storeReceiving +shrinkControl +cashierShifts +storeLoyalty +specialOrders +tradeAccounts +rentalCounter +partsCores +partsStocking | `retail`, `business.product`, `business.procurement`, `business.inventory`, `business.shipment`, `business.invoice` | *vehicleApplication* (fitment), *interchange*, *coreCharge*, *commercialAccount* | P0; P2 payroll. Used oil and battery take-back (state), PCI | 39,781 | 2 |
| fuelDealer | Heating oil and propane dealer with automatic delivery and tank service | 457210 | LLC, S corp, coop | FIN INV CRM PEOPLE FIELD SUBS ASSET +fuelDelivery +dispatch +fleetCompliance | `business.inventory`, `business.shipment`, `business.subscription`, `common.asset` | *customerTank*, *degreeDayReading*, *deliveryTicket*, *pricePlan*, *tankLease* | P2 (CDL drivers). Hazmat transport (49 CFR 172, unverified detail), propane safety codes | 7,696 | 3 |
| onlineStore | Online-only brand or reseller selling on its own site and marketplaces | 44–45 by what it sells (NAICS 2022 classes online sellers with stores; was 454110) | sole, LLC, S corp | FIN INV BUY SHOP CRM MKT MAIL DESK SUBS +channelListings +warehouseOps +parcelShipping +returnsDisputes +ecomProfit +productContent +demandPlanning | `retail.cart`, `business.product`, `business.pricing`, `business.order`, `business.shipment`, `business.subscription`, `business.support`, `business.marketing` | *channelListing*, *settlement*, *settlementLine*, *inventoryReservation*, *returnLabel* | P0; P2 payroll. PCI, nexus and marketplace facilitator laws, FTC Mail Order Rule, automatic renewal laws | unverified | 1 |
| foodDistributor | Food and beverage distributor to restaurants, grocers and institutions (broadline, produce, meat, beer, wine) | 4244, 424810, 424820 | LLC, S corp, C corp | FIN INV BUY CRM PEOPLE SHOP LOG +wholesaleOrders +warehouseOps +dispatch +routeService +traceability +fleetCompliance | `business.customerRelationship`, `business.order`, `business.pricing`, `business.inventory`, `business.procurement`, `business.shipment` | *creditLimit*, *customerContract*, *`business.inventory.inventoryLot`*, *catchWeight*, *traceEvent*, *kegDeposit* | P0; P2 payroll and CDL drivers. FSMA sanitary transportation (21 CFR 1 subpart O), FSMA 204 traceability, PACA licence for produce, state three-tier alcohol rules | 58,375 | 1 |
| durableGoodsDistributor | Industrial, MRO, electrical, plumbing, HVAC and machinery distributor | 423840, 423830, 423710, 423720, 423610, 423690 | LLC, S corp, C corp | FIN INV BUY CRM PEOPLE SHOP WORK +wholesaleOrders +warehouseOps +dispatch | `business.customerRelationship`, `business.order`, `business.pricing`, `business.inventory`, `business.procurement`, `business.shipment`, `common.asset` | *creditLimit*, *customerContract*, *serialItem*, *backorder*, *rentalUnit* | P0; P2 payroll. EPA refrigerant sales restrictions for HVAC (unverified detail) | 102,558 | 1 |
| steelServiceCenter | Steel and metals service center: stocks bar, plate, sheet, tube and structurals, cuts to size and delivers by flatbed | 423510 | LLC, S corp, C corp | FIN INV BUY CRM PEOPLE +wholesaleOrders +warehouseOps +metalsPricing +metalProcessing +heatTrace +millBuying +flatbedLoads +lienRights | `business.customerRelationship`, `business.order`, `business.pricing`, `business.inventory`, `business.procurement`, `business.shipment`, `manufacturing.workCenter` | *metalItem*, *surcharge*, *processingOrder*, *remnant*, *heat*, *millTestReport*, *millOrder*, *flatbedLoad* | P0; P2 payroll. Buy America and DFARS specialty metals rules for public and defense jobs, Section 232 tariffs | unverified | 2 |
| buildingMaterialsDistributor | Building materials distributor selling to contractors only: lumber and panels, drywall, roofing, masonry, concrete products, rebar and insulation, delivered to jobsites | 423310, 423320, 423390 | LLC, S corp, C corp | FIN INV BUY CRM PEOPLE LOG DOCS +wholesaleOrders +warehouseOps +materialTakeoff +lienRights +jobsiteDelivery +projectSales +commodityPricing +fabShops | `business.customerRelationship`, `business.order`, `business.pricing`, `business.inventory`, `business.procurement`, `business.shipment` | *jobAccount*, *preliminaryNotice*, *lienWaiver*, *deliveryWindow*, *projectBid*, *marketPrice*, *rebateClaim*, *fabOrder* | P0; P2 payroll. Mechanics' lien and preliminary notice rules by state, Miller Act and state bond claims on public jobs | unverified | 2 |
| medicalSupplyDistributor | Drug, medical device and supply distributor | 424210, 423450 | LLC, S corp, C corp | FIN INV BUY CRM PEOPLE LOG DOCS +wholesaleOrders +warehouseOps +traceability | `business.order`, `business.inventory`, `business.procurement`, `business.shipment`, `business.customerRelationship` | *transactionInformation* (DSCSA), *serialNumber*, *licenceVerification*, *controlledOrder*, *suspectProduct* | P2. DSCSA, DEA registration and suspicious order reporting, state wholesale licences | 57,206 | 3 |
| consumerGoodsWholesaler | Brand or wholesaler selling apparel, gifts, toys and goods to retailers | 424310, 424340, 423920, 423990, 424990 | sole, LLC, S corp | FIN INV BUY CRM SHOP MKT +wholesaleOrders +channelListings +repCommissions +tradeDocs | `business.product`, `business.pricing`, `business.order`, `business.inventory`, `business.shipment`, `business.marketing` | *lineSheet*, *prepack*, *ediDocument*, *chargeback*, *retailerAccount* | P0; P2 payroll. CPSIA for children's products, California Prop 65 (unverified scope) | 39,146 | 2 |
| manufacturersRep | Independent sales agency selling for manufacturers on commission | 425120 | sole, LLC, S corp | FIN CRM WORK DOCS MAIL PEOPLE MKT +repCommissions +repTerritory +repQuotes +principalReporting | `business.customerRelationship`, `business.order`, `common.agreement` | *principal* (a party role), *commissionRate*, *commissionStatement*, *commissionLine*, *territory* | P0 | 122,460 (all wholesale agents and brokers) | 2 |
| importExportTrader | Trading company importing or exporting goods for resale | by product in 423, 424; 425120 | sole, LLC, S corp | FIN INV BUY CRM PEOPLE DOCS +tradeDocs +wholesaleOrders +warehouseOps +demandPlanning +overseasSourcing +customsCompliance | `business.order`, `business.procurement`, `business.shipment`, `common.agreement`, `universal.quantity`, `universal.classification` | *tradeShipment*, *landedCostLine*, *customsEntry*, *letterOfCredit*, *screeningResult* | P1. CBP entry and record keeping, EAR and OFAC screening | unverified | 2 |
| itReseller | Computer and network equipment reseller or value-added reseller: hardware, software licences, warranties and installs | 423430 | LLC, S corp | FIN INV BUY CRM PEOPLE SHOP DESK WORK +wholesaleOrders +warehouseOps +renewals | `business.customerRelationship`, `business.order`, `business.pricing`, `business.inventory`, `business.procurement`, `common.agreement`, `common.asset` | *dealRegistration*, *vendorProgram*, *serialEntitlement*, *creditLimit* | P0; P2 payroll. Export controls on some network and encryption equipment (unverified detail) | 6,677 (CBP 2023 via aggregator, not QCEW) | 2 |
| truckingCompany | Truckload, LTL, local or specialized freight carrier, from owner-operator to mid-size fleet | 484110, 484121, 484122, 484220, 484230 | sole, LLC, S corp, C corp | FIN CRM PEOPLE ASSET LOG DOCS +loadManagement +dispatch +fleetCompliance +tripPlanning +driverPay +fuelCosts +carrierSafety +freightSales +driverRecruiting | `business.shipment`, `business.invoice`, `business.payment`, `business.payroll`, `common.asset`, `travel.carrier` | *load*, *stop*, *rateConfirmation*, *billOfLading*, *proofOfDelivery*, *settlement*, *fuelPurchase*, *iftaReturn*, *driverQualificationFile*, *dvir* | P2. FMCSA hours of service and ELDs (49 CFR 395), driver qualification (391), drug and alcohol testing and Clearinghouse (382), IFTA, IRP, UCR | 171,026 employer; 787,189 active FMCSA carriers | 2 |
| courierDelivery | Courier, same-day and last-mile delivery | 492110, 492210 | sole, LLC, S corp | FIN CRM PEOPLE ASSET SHOP +dispatch +routeService +driverPay +courierRates +courierCustody +lastMileRoutes | `business.shipment`, `business.pricing`, `business.invoice`, `common.asset` | *deliveryJob*, *stop*, *proofOfDelivery*, *zoneRate*, *driverPay* | P0; P2 payroll. Worker classification of contract drivers; FMCSA rules only for commercial vehicles | 23,290 | 1 |
| movingCompany | Local and interstate household and office mover with storage | 484210 | sole, LLC, S corp | FIN CRM PEOPLE ASSET FIELD DOCS +moveEstimating +dispatch +fleetCompliance | `business.shipment`, `business.invoice`, `common.agreement`, `common.asset`, `common.place`, `business.support` | *moveSurvey*, *moveInventoryItem*, *estimate* (binding or not), *billOfLading*, *valuationOption*, *storageLot* | P1; P2 payroll and CDL drivers. FMCSA household goods rules (49 CFR 375), state tariffs | 10,130 | 2 |
| freightBroker | Freight broker, forwarder or non-asset 3PL | 488510 | sole, LLC, S corp | FIN CRM PEOPLE DOCS +loadManagement +tradeDocs +freightSales | `business.shipment`, `business.customerRelationship`, `business.invoice`, `business.payment`, `business.procurement` | *load*, *carrierProfile*, *carrierVetting*, *rateConfirmation*, *customerQuote*, *cargoClaim* | P1; P2 payroll. FMCSA broker authority, $75,000 financial security (49 CFR 387.307), transaction records (49 CFR 371.3) | 24,206 (includes forwarders and customs brokers) | 2 |
| warehouse3pl | Public warehouse, cold storage and 3PL fulfilment | 493110, 493120, 493130, 493190 | LLC, S corp, C corp | FIN INV CRM PEOPLE ASSET LOG +warehouseOps +channelListings | `business.inventory`, `business.shipment`, `business.invoice`, `common.place` | *client*, *advanceShipNotice*, *putawayTask*, *pickWave*, *storageCharge*, *handlingCharge* | P0; P2 payroll. FDA food facility registration and FSMA where food is stored (unverified per site) | 22,049 | 2 |
| towingCompany | Towing and roadside service with an impound lot | 488410 | sole, LLC, S corp | FIN CRM PEOPLE ASSET LOG +dispatch +impoundLot +fleetCompliance | `business.shipment`, `common.asset`, `common.place`, `travel.carrier` | *towJob*, *motorClubCall*, *impoundRecord*, *storageFee*, *lienNotice* | P1; P2 with CDL drivers. State towing and storage rate rules, lien sale procedures | 10,667 | 2 |
| taxiFleet | Taxi or car service fleet that dispatches or leases vehicles to drivers | 485310 | LLC, S corp, coop | FIN CRM PEOPLE ASSET LOG DOCS +rideDispatch +charterBooking +taxiDrivers +taxiVehicles +rideAccounts | `travel.carrier`, `travel.fare`, `travel.reservation`, `common.asset` | *ride*, *driverShift*, *driverLease*, *fareMeterReading*, *permit* | P1; P2 with background checks (FCRA). Local medallions and permits, ADA | 3,092 | 3 |
| limoAndCharter | Limousine, charter bus and sightseeing operator | 485320, 485510, 487110, 487210 | sole, LLC, S corp | FIN CRM PEOPLE ASSET LOG DOCS +charterBooking +fleetCompliance +driverPay +rideAccounts +tourDepartures +chauffeurDispatch | `travel.carrier`, `travel.reservation`, `travel.fare`, `business.invoice`, `common.asset` | *tripQuote*, *charterTrip*, *farmOut*, *chauffeurAssignment*, *gratuity* | P2 for buses (passenger carrier rules, CDL drug testing); P1 for limousines | 9,312 | 2 |
| ferryOperator | Small ferry or water taxi: scheduled sailings for passengers and vehicles | 483114, 483212 | LLC, S corp, district | FIN POS CRM PEOPLE ASSET LOG DOCS SUBS +sailings +fleetCompliance +vesselSafety +ferryPasses +maritimeSecurity | `travel.carrier`, `travel.reservation`, `travel.fare`, `common.asset`, `business.invoice` | *sailing*, *vesselDeck*, *passengerManifest*, *crewCredential*, *vesselInspection* | P1 (passenger names on manifests); USCG inspection, crew credentials and drug testing (unverified detail) | 496 (197 + 299, CBP 2023 via aggregator, not QCEW) | 3 |
| schoolBusContractor | School bus and student transport contractor | 485410 | LLC, S corp, C corp | FIN PEOPLE ASSET LOG +busRoutes +fleetCompliance +charterBooking +driverRecruiting +busDriverTraining +studentRiders +busCoverage | `travel.route`, `education.student`, `education.enrolment`, `common.asset` | *routeStop*, *rider*, *routeRun*, *districtContract*, *preTripInspection* | P2. Student records under the district's FERPA terms (minors), CDL drug testing, state school bus rules | 4,214 (includes employee buses) | 3 |
| airCharter | Air charter and air taxi operator, with FBO services | 481211, 481219 (488119 FBO) | LLC, S corp | FIN CRM PEOPLE ASSET LOG DOCS +flightOps +charterBooking +aircraftShop +fboDesk +fuelFarm +fboBilling +charterCrewTraining +aviationSafety +managedAircraft | `travel.carrier`, `travel.reservation`, `common.asset` | *aircraft*, *flightLeg*, *crewDutyPeriod*, *maintenanceItem*, *squawk*, *flightRelease* | P2. FAA Part 135 duty and maintenance records, 14 CFR 120 drug testing, pilot medicals | 4,042 | 3 |
| aviationServices | Airport services operator (fixed-base operator): fuel, hangars and tie-downs, ramp services and a crew lounge | 488119, 488190 | LLC, S corp, district | FIN POS CRM PEOPLE ASSET INV LOG DOCS +fboDesk +fuelFarm +fboBilling +lineTraining +aircraftShop | `common.asset`, `business.inventory`, `retail.pointOfSale`, `realEstate.lease`, `common.place` | *aircraft* (tail number), *fuelOrder*, *hangarLease*, *rampService*, *arrival* | P0; P2 payroll. FAA fuel quality checks and airport sponsor rules (unverified detail) | 6,610 (2,373 + 4,237, CBP 2023 via aggregator) | 3 |
| nemtProvider | Non-emergency medical transport: wheelchair and ambulatory rides to appointments, mostly booked by Medicaid trip brokers | 485991 | LLC, S corp | FIN PEOPLE ASSET LOG DESK +rideDispatch +fleetCompliance +brokerTrips | `travel.carrier`, `common.asset`, `common.place`, `business.invoice` | *brokerTrip*, *eligibility*, *tripLog*, *riderSignature*, *brokerInvoice* | P3 (rider health details; HIPAA as a broker's business associate, unverified). State Medicaid provider enrolment (unverified detail) | 3,920 (485991, all special needs transport) | 2 |
| marina | Marina with slips, dry storage, fuel dock, rentals and boat service | 713930 | sole, LLC, S corp | FIN POS CRM PEOPLE ASSET BOOK DOCS +slipRentals +rentalCounter +repairTicket | `retail.pointOfSale`, `realEstate.lease`, `common.place`, `common.asset`, `software.betaProgram` (waitlist) | *slip*, *vessel*, *slipContract*, *launchRequest*, *utilityReading* | P0; P2 payroll. Fuel dock spill rules, marina lien laws (unverified detail) | 4,035 | 3 |
| musicStore | Music store selling instruments and gear, with school band and orchestra rentals, a repair shop and lesson rooms | 459140 (611610 lessons, 811490 repair) | sole, LLC, S corp | FIN INV BUY POS SHOP CRM PEOPLE BOOK SUBS +storeReceiving +shrinkControl +storeLoyalty +specialOrders +cashierShifts +storeEvents +repairTicket +usedGoods +lessons +instrumentRentals +schoolBandPrograms +rentalInstrumentPool | `retail`, `business.product`, `business.inventory`, `business.subscription`, `common.asset`, `common.agreement` | *rentToOwnContract*, *rentalEquity*, *schoolAccount*, *bandInstrumentList*, *rentalInstrument* | P0; P1 rental contracts with cards and bank accounts on file; P2 payroll. PCI DSS, state rent-to-own disclosure laws (unverified which reach instrument rentals) | unverified | 2 |
| firearmsDealer | Gun shop under a federal firearms licence: new and used guns, ammunition, transfers for guns bought online, NFA items, gunsmithing, an indoor range and carry classes | 459110 (713990 range, 811490 gunsmithing) | sole, LLC, S corp | FIN INV BUY POS SHOP CRM PEOPLE BOOK DOCS SUBS +storeReceiving +shrinkControl +storeLoyalty +specialOrders +cashierShifts +restrictedSales +firearmsBook +usedGoods +repairTicket +classes +fflCompliance +nfaTransfers +gunRange | `retail`, `business.product`, `business.inventory`, `common.agreement`, `common.asset`, `industry.publicSector.license` | *firearm*, *firearmTransfer*, *nfaApplication*, *taxStamp*, *rangeLane*, *rangeWaiver*, *theftLossReport*, *traceRequest* | P2. ATF Form 4473 and acquisition and disposition records (27 CFR 478), NFA transfers and special occupational tax (27 CFR 479), state waiting periods and permits, OSHA lead standard for ranges | unverified | 2 |
| beerWineDistributor | Beer and wine wholesaler in the three-tier system: brand rights from brewers, wineries and importers, presell reps, route delivery to licensed retailers and bars, kegs and state reports | 424810, 424820 | LLC, S corp, family | FIN INV BUY CRM PEOPLE SHOP LOG ASSET +wholesaleOrders +warehouseOps +dispatch +fleetCompliance +supplierBrands +wholesalePricePostings +presellRoutes +kegFleet +distributorExcise | `business.customerRelationship`, `business.order`, `business.pricing`, `business.inventory`, `business.shipment`, `business.tax`, `common.agreement`, `common.asset` | *brandFranchise*, *territory*, *pricePosting*, *retailerLicence*, *depletionReport*, *keg*, *kegDeposit*, *exciseReturn* | P0; P2 payroll and CDL drivers. TTB wholesaler basic permit, state wholesaler licences, tied-house and credit laws, price posting states, beer franchise laws | unverified | 2 |
| tireShop | Tire dealer: tires sold and mounted, alignments and quick service, seasonal tire storage, and fleet and commercial truck tire service | 441340 (2017: 441320) | sole, LLC, S corp, franchise | FIN INV BUY POS SHOP CRM PEOPLE BOOK LOG FIELD +storeReceiving +cashierShifts +repairOrders +vehicleData +shopCompliance +fleetAccounts +tireQuotes +tireRegistrations +tireWarranties +tireHotel +scrapTires | `retail.pointOfSale`, `business.product`, `business.inventory`, `business.workEffort`, `business.invoice`, `business.tax` | *tireSize*, *tireFitment*, *tireIdentificationNumber*, *roadHazardPlan*, *storedTireSet*, *scrapTireManifest* | P0; P2 payroll. NHTSA tire registration (49 CFR 574.8), state scrap tire fees and manifests, state repair act records | unverified | 2 |
| chemicalDistributor | Chemical distributor: industrial and specialty chemicals bought in bulk, repacked into drums, totes and pails, blended to order and delivered as hazardous materials | 424690 | LLC, S corp, C corp | FIN INV BUY CRM PEOPLE SHOP LOG DOCS ASSET +wholesaleOrders +warehouseOps +dispatch +fleetCompliance +traceability +sdsLibrary +hazmatShipping +chemicalRepack +chemicalRegulatory +containerReturns | `business.order`, `business.inventory`, `business.procurement`, `business.shipment`, `common.document`, `common.asset` | *safetyDataSheet*, *hazmatShippingPaper*, *repackBatch*, *certificateOfAnalysis*, *endUseStatement*, *returnableContainer*, *tierTwoReport* | P0; P2 payroll and CDL hazmat drivers. OSHA Hazard Communication (29 CFR 1910.1200), DOT hazardous materials (49 CFR 171–180), EPA TSCA and EPCRA Tier II, DEA List I chemicals | unverified | 2 |
| vendingOperator | Vending machine operator: snack, drink and coffee machines and micro markets placed at host locations and serviced on routes | 445132 (2017: 454210) | sole, LLC, S corp | FIN INV BUY CRM PEOPLE LOG ASSET +vendingMachines +vendingRoutes +vendingLocations +vendingCollections +microMarkets | `business.inventory`, `business.product`, `business.payment`, `common.asset`, `common.place`, `common.agreement` | *vendingMachine*, *machineColumn*, *dexRead*, *routeVisit*, *locationCommission*, *cashCollection*, *microMarket* | P0; P2 payroll. FDA vending calorie disclosure for operators of 20 or more machines (21 CFR 101.8), sales tax on vended food by state, PCI for cashless readers | unverified | 2 |
| bridalShop | Bridal salon: wedding gowns ordered from designers by appointment, bridesmaid and mother-of-the-bride orders, accessories, alterations and trunk shows | 458110 | sole, LLC, S corp | FIN INV BUY POS SHOP CRM PEOPLE BOOK MKT +storeReceiving +cashierShifts +storeEvents +clienteling +alterations +bridalAppointments +gownOrders +bridalParties +designerLines | `retail`, `business.product` (variant), `business.order`, `business.payment`, `common.event`, `common.agreement` | *bridalAppointment*, *gownOrder*, *measurementSet*, *bridalParty*, *partyMemberOrder*, *designerAccount*, *sampleGown* | P0; P2 payroll. PCI DSS, deposit and no-cancellation terms under state consumer law (unverified detail) | unverified | 3 |
| artGallery | Art gallery or dealer: artworks consigned by artists or owned, exhibitions and openings, sales to collectors, art fairs and the secondary market | 459920 (2017: 453920) | sole, LLC, S corp | FIN INV CRM PEOPLE SHOP MKT MAIL DOCS +artInventory +artistConsignments +galleryExhibitions +collectorSales +artFairs | `business.product`, `business.inventory`, `business.customerRelationship`, `common.media`, `common.agreement`, `common.event` | *artwork*, *edition*, *provenanceEntry*, *artistConsignment*, *artistPayout*, *exhibition*, *collector*, *artHold*, *fairBooth* | P0; P2 payroll. State artist consignment laws (proceeds held in trust for the artist), sales tax and resale certificates, IRS Form 8300 for cash over $10,000 | unverified | 3 |
| evChargingOperator | Electric vehicle charging operator: public and fleet chargers at host sites, sessions sold by the kWh or the minute, uptime held to grant terms, roaming with other networks | 457120 (unverified: the NAICS index may place charging stations in 811198; a store or garage that adds chargers stays under its own code) | LLC, C corp | FIN CRM PEOPLE ASSET FIELD SUBS DESK +chargerSites +chargerNetwork +chargingSessions +chargingIncentives +siteEnergy | `common.asset`, `common.place`, `common.agreement`, `business.subscription`, `business.invoice`, `business.payment` | *charger*, *chargerPort*, *chargingSession*, *siteHostAgreement*, *roamingSettlement*, *uptimeReport*, *utilityAccount*, *gridIncentive* | P0; P1 payment cards and driver accounts; P2 payroll. NEVI minimum standards (23 CFR 680: 97% port uptime, data reporting), NIST Handbook 44 and 130 for selling electricity by the kWh, PCI DSS | unverified | 3 |
| marketplaceOperator | Two-sided online marketplace operator: independent sellers list goods or services, buyers pay the platform, the platform keeps a take rate and pays sellers out, and runs trust and safety between them | 425120 (business-to-business electronic markets); a retail marketplace classes under 455219 or the retail class of what it sells (unverified) | LLC, C corp | FIN CRM PEOPLE DESK MKT MAIL DOCS SUBS +returnsDisputes +productContent +sellerOnboarding +marketListings +sellerPayouts +trustSafety +buyerProtection +marketplaceMetrics | `business.customerRelationship`, `business.product`, `business.order`, `business.payment`, `business.support`, `business.subscription`, `common.party`, `common.agreement` | *marketSeller*, *sellerVerification*, *marketListing*, *listingReview*, *takeRateSchedule*, *sellerPayout*, *payoutHold*, *safetyReport*, *enforcementAction*, *protectionClaim* | P1; P2 payroll. INFORM Consumers Act (verify and disclose high-volume third-party sellers), marketplace facilitator sales tax laws, Form 1099-K for seller payouts, money transmission handled through a licensed payment facilitator, DMCA takedowns, PCI DSS, KYC on sellers (sensitive identity data) | unverified | 2 |
| subscriptionBox | Subscription box company: a curated box of products shipped each cycle to subscribers, with sourced and sampled items, recurring billing, kitting each cycle's boxes, and churn managed by cohort | 44–45 by what the box holds (NAICS 2022 classes online sellers with stores; was 454110) | sole, LLC, S corp | FIN INV BUY SHOP CRM MKT MAIL DESK SUBS PEOPLE LOG +warehouseOps +parcelShipping +returnsDisputes +demandPlanning +boxCuration +boxBillingCycles +boxKitting +boxChurn +boxPreferences | `business.subscription`, `business.product`, `business.inventory`, `business.order`, `business.shipment`, `business.payment`, `business.marketing` | *boxCycle*, *boxVariant*, *curatedItem*, *brandSampleDeal*, *billingCycle*, *subscriptionSkip*, *kitBuildPlan*, *cancellationReason*, *saveOffer*, *subscriberProfile* | P0; P1 card on file; P2 payroll. Automatic renewal laws and the FTC negative option rule (clear terms, consent, online cancellation), FTC Mail Order Rule, PCI DSS, sales tax nexus | unverified | 2 |
| farmersMarketOrganizer | Farmers market organizer: recruits and vets producer vendors, assigns stalls and collects stall fees, runs market days through the season, and runs a SNAP token and incentive program at the market booth | 711320, 813910 (nonprofit market associations; unverified) | nonprofit, LLC, coop | FIN CRM PEOPLE MKT MAIL DOCS +volunteers +grants +marketVendors +stallFees +marketDays +marketTokens | `common.party`, `common.place`, `common.event`, `common.agreement`, `business.invoice`, `business.payment` | *marketVendor*, *producerVerification*, *vendorPermit*, *stall*, *stallAssignment*, *stallFee*, *marketDay*, *marketTokenIssue*, *tokenRedemption*, *incentiveMatch* | P0; P2 payroll. USDA FNS authorisation of the market as a SNAP retailer and EBT settlement, GusNIP incentive grant reporting, vendors' health department and cottage food permits, certified scales, local event and street-use permits | unverified | 3 |
| boatCharter | Boat rental and fishing charter: licensed captains run private and shared fishing and sightseeing trips, and a rental fleet goes out by the hour or day to renters who carry a boater card | 487210, 532284 | sole, LLC, S corp | FIN CRM PEOPLE ASSET BOOK DOCS POS MKT +vesselSafety +rentalCounter +fishingTrips +charterCaptains +charterFuel +boatLivery +charterCatch | `common.asset`, `common.agreement`, `common.event`, `industry.travel.reservation`, `retail.pointOfSale`, `common.compliance.credential` | *charterVessel*, *fishingTrip*, *tripSeat*, *weatherCall*, *captainLicence*, *drugTestRecord*, *fuelLog*, *liveryCheckout*, *boaterCard*, *catchReport*, *forHireLogbookEntry* | P0; P2 payroll. USCG captain's licences (OUPV six-pack or Master) and the 46 CFR 16 drug testing program, USCG inspection for vessels carrying more than six passengers, state livery and boater education laws, federal and state for-hire logbooks and charter permits, passenger fishing licences | unverified | 3 |
| jansanDistributor | Packaging and janitorial supply distributor: paper, can liners, cleaning chemicals, dispensers and floor machines plus stock and custom printed packaging, sold on rep routes and standing orders to facilities, restaurants and plants, with stock kept at customer sites | 424130, 423850 | LLC, S corp, C corp | FIN INV BUY CRM PEOPLE SHOP LOG ASSET +wholesaleOrders +warehouseOps +dispatch +presellRoutes +sdsLibrary +vmiAccounts +customPackaging +dispenserPlacements +shipDebitClaims | `business.customerRelationship`, `business.order`, `business.pricing`, `business.inventory`, `business.procurement`, `business.shipment`, `common.agreement`, `common.asset` | *creditLimit*, *customerContract*, *vmiLocation*, *printJob*, *dispenserPlacement*, *shipDebitClaim* | P0; P2 payroll and CDL drivers. OSHA hazard communication (SDS sent with cleaning chemicals), EPA FIFRA registered disinfectants and state pesticide dealer licences (unverified by state), DOT limited quantity hazmat | unverified | 2 |
| groceryCoop | Cooperative grocery owned by its members: shoppers buy equity shares, get member discounts and patronage dividends, elect the board and lend to the co-op for expansions | 445110 | coop | FIN INV BUY POS SHOP CRM PEOPLE LOG MKT MAIL DOCS +freshDepartment +storeReceiving +shrinkControl +storeLoyalty +cashierShifts +shelfPlanograms +storePickDelivery +restrictedSales +vendorRebates +benefitTenders +coopMembers +patronageDividends +coopMemberPerks +memberLoans +associationElections +meetings | `retail`, `business.product`, `business.pricing`, `business.inventory`, `business.procurement`, `business.tax`, `common.membership` | *memberOwner* (sensitive), *equityShare*, *patronageAllocation*, *memberLoan* (sensitive), *scaleItem*, *ebtTender* | P1; P2 payroll. State cooperative statute and bylaws, IRS Subchapter T patronage and Form 1099-PATR, state securities exemptions for member loans and preferred shares (unverified), food code, SNAP and WIC authorisation, PCI | unverified (about 300 retail food co-ops, sector estimate) | 3 |
| seafoodWholesaler | Seafood wholesaler | 424460 | smallBusiness | FIN INV BUY CRM PEOPLE LOG SHOP +seafoodTrade | `business.inventory`, `business.pricing`, `business.shipment` | seafoodLot, dailyPrice | P0 | not looked up | 2 |
| flowerWholesaler | Wholesale florist | 424930 | smallBusiness | FIN INV BUY CRM LOG SHOP +flowerWholesale | `business.inventory`, `business.order` | boxLot, prebook | P0 | not looked up | 3 |
| farmEquipmentDealer | Farm equipment dealer | 423820 | smallBusiness | FIN INV BUY POS CRM PEOPLE +repairOrders +equipmentDealer | `business.inventory`, `business.order`, `common.asset` | wholeGood, tradeAppraisal, floorPlanNote | P0 | not looked up | 2 |
| rvDealer | RV dealer | 441210 | smallBusiness | FIN INV BUY CRM PEOPLE DOCS +repairOrders +rvSales | `business.inventory`, `business.order` | rvUnit, walkthrough, warrantyClaim | P1 | not looked up | 3 |
| boatDealer | Boat dealer | 441222 | smallBusiness | FIN INV BUY CRM PEOPLE DOCS +repairOrders +siteRental +boatSales | `business.inventory`, `business.order` | boatUnit, seaTrial | P0 | not looked up | 3 |
| bikeShop | Bicycle shop | 459110 | soleProprietor smallBusiness | FIN INV BUY POS CRM BOOK +bikeShop | `industry.retail.pointOfSale`, `business.inventory` | bikeFit, repairTicket | P0 | not looked up | 2 |
| bookstore | Independent bookstore | 459210 | soleProprietor smallBusiness | FIN INV BUY POS SHOP CRM MKT +bookstore | `industry.retail.pointOfSale`, `business.inventory`, `common.event` | specialOrder, authorEvent, publisherReturn | P0 | not looked up | 2 |
| hobbyGameStore | Hobby, game and card store | 459120 | soleProprietor smallBusiness | FIN INV BUY POS SHOP CRM MKT +hobbyStore | `industry.retail.pointOfSale`, `business.inventory` | buylistEntry, gameNight, preorder | P0 | not looked up | 3 |
| applianceStore | Appliance store with delivery and install | 449210 | smallBusiness | FIN INV BUY POS CRM FIELD +applianceDelivery | `industry.retail.pointOfSale`, `business.shipment` | delivery, rebateClaim, protectionPlan | P0 | not looked up | 3 |
| paintStore | Paint store | 444120 | smallBusiness | FIN INV BUY POS CRM FIELD +paintCounter | `industry.retail.pointOfSale`, `business.inventory` | tintFormula, vocLimit | P0 | not looked up | 3 |
| butcherShop | Butcher shop | 445240 | soleProprietor smallBusiness | FIN INV BUY POS CRM SHOP +butcherCounter | `industry.retail.pointOfSale`, `business.inventory` | carcassBreakdown, scaleLabel | P0 | not looked up | 2 |
| cannabisDispensary | Cannabis dispensary | 459991 | smallBusiness | FIN INV BUY POS CRM PEOPLE LOG +dispensary | `industry.retail.pointOfSale`, `business.inventory`, `common.compliance` | purchaseLimit, trackingPackage | P1 | not looked up | 2 |
| quiltShop | Fabric and quilt shop | 459130 | soleProprietor | FIN INV BUY POS SHOP CRM +classes +quiltShop | `industry.retail.pointOfSale`, `business.inventory` | fabricBolt, longarmJob | P0 | not looked up | 3 |
| farmSupplyStore | Farm and ranch supply store | 444240 | smallBusiness | FIN INV BUY POS CRM SUBS +farmSupply | `industry.retail.pointOfSale`, `business.inventory` | feedMix, chargeAccount | P0 | not looked up | 2 |
| freightForwarder | Freight forwarder and ocean consolidator | 488510 | smallBusiness | FIN CRM PEOPLE DOCS LOG +forwarding | `business.shipment`, `common.document` | houseBill, consolidation | P0 | not looked up | 2 |
| customsBroker | Customs broker | 488510 | smallBusiness | FIN CRM PEOPLE DOCS +customsEntries | `business.shipment`, `common.document`, `common.compliance` | entry, entryLine | P1 | not looked up | 2 |
| coldStorageWarehouse | Cold storage warehouse | 493120 | smallBusiness enterprise | FIN INV PEOPLE ASSET LOG +coldStorage | `business.inventory`, `common.asset` | coldRoom, temperatureReading | P0 | not looked up | 2 |
| motorcoachCharter | Motorcoach charter company | 485510 | smallBusiness | FIN CRM PEOPLE ASSET LOG BOOK +charters | `business.pricing`, `common.asset` | charter, charterQuote | P0 | not looked up | 3 |
| repairStation | Aircraft repair station | 488190 | smallBusiness | FIN INV BUY CRM PEOPLE ASSET DOCS +repairStationWork | `common.asset`, `common.compliance` | taskCard, directive | P1 | not looked up | 2 |
| helicopterTours | Helicopter tour operator | 487990 | smallBusiness | FIN CRM PEOPLE ASSET BOOK +tourFlights | `common.asset`, `business.appointment` | tourFlight, seatWeight | P0 | not looked up | 3 |
| micromobilityOperator | Bike and scooter share operator | 485999 | smallBusiness | FIN CRM PEOPLE ASSET FIELD SUBS +micromobility | `common.asset`, `common.place` | vehicle, rebalanceTask | P0 | not looked up | 3 |
| carHauler | Car hauler | 484220 | soleProprietor smallBusiness | FIN CRM ASSET LOG DOCS +carHauling | `business.shipment`, `common.asset` | vehicleShipment, loadPosition | P0 | not looked up | 3 |
| grainElevator | Country grain elevator | 424510 | smallBusiness | FIN INV PEOPLE LOG ASSET +grainCenter | `business.inventory`, `business.payment` | loadIn, bin, contract | P1 | not looked up | 2 |
| produceWholesaler | Produce wholesaler on a terminal market | 424480 | smallBusiness | FIN INV BUY CRM LOG +produceTerminal | `business.inventory`, `business.pricing` | lotReceipt, inspection | P0 | not looked up | 3 |
| scrapMetalBuyer | Industrial scrap metal broker | 423930 | smallBusiness | FIN INV CRM LOG +scrapAccounts | `business.inventory`, `business.pricing` | scrapGrade, rollOff | P0 | not looked up | 3 |
| textbookDistributor | School book and supply distributor | 424920 | smallBusiness | FIN INV BUY CRM LOG +schoolOrders | `business.order`, `business.shipment` | adoption, schoolOrder | P0 | not looked up | 3 |
| motorcycleDealer | Motorcycle and powersports dealer | 441227 | smallBusiness | FIN INV BUY POS CRM PEOPLE +powersports | `business.inventory`, `business.order` | unit, prepCheck | P0 | not looked up | 3 |
| mattressStore | Mattress store | 449110 | smallBusiness | FIN INV POS CRM SHOP +sleepShop | `industry.retail.pointOfSale`, `business.shipment` | comfortTrial, delivery | P0 | not looked up | 3 |
| opticalShop | Optical shop | 456130 | soleProprietor smallBusiness | FIN INV POS CRM BOOK +eyewear | `industry.retail.pointOfSale`, `industry.healthcare.patient` | lensOrder, measurement | P1 | not looked up | 3 |
| vapeShop | Vape and tobacco shop | 459991 | soleProprietor smallBusiness | FIN INV BUY POS +tobaccoCounter | `industry.retail.pointOfSale`, `common.compliance` | ageCheck, flavorBan | P1 | not looked up | 3 |
| goldBuyer | Gold and coin buyer | 423940 | soleProprietor smallBusiness | FIN INV POS CRM +goldBuys | `industry.retail.pointOfSale`, `business.pricing` | meltLot, spotPrice | P1 | not looked up | 3 |
| nurseryWholesale | Wholesale plant nursery | 424930 | smallBusiness | FIN INV CRM PEOPLE LOG +plantAvailability | `business.inventory`, `business.order` | plantLot, cartLoad | P0 | not looked up | 3 |
| fuelJobber | Petroleum jobber supplying stations | 424720 | smallBusiness | FIN INV PEOPLE LOG ASSET +stationSupply | `business.inventory`, `business.shipment` | tankReading, rack | P1 | not looked up | 3 |
| airportShuttle | Airport shuttle | 485999 | smallBusiness | FIN CRM PEOPLE ASSET BOOK +shuttleRuns | `business.appointment`, `common.place` | shuttleRun, flightWatch | P0 | not looked up | 3 |
| containerDrayage | Container drayage | 484110 | smallBusiness | FIN PEOPLE ASSET LOG DOCS +drayage | `business.shipment` | container, freeTime | P1 | not looked up | 3 |
| pipelineOperator | Small pipeline operator | 486210 | smallBusiness enterprise | FIN PEOPLE ASSET DOCS +pipelineIntegrity | `common.asset`, `common.compliance` | segment, patrol | P2 | not looked up | 3 |
| parcelLocker | Parcel locker network | 492110 | smallBusiness | FIN CRM ASSET LOG +lockers | `business.shipment`, `common.asset` | locker, pickupCode | P0 | not looked up | 3 |
| bareboatCharter | Bareboat charter base | 487210 | smallBusiness | FIN CRM ASSET BOOK DOCS +yachtCharters | `common.asset`, `business.appointment` | yacht, checkOut | P0 | not looked up | 3 |
| avionicsShop | Avionics installation shop | 488190 | smallBusiness | FIN INV BUY CRM DOCS +avionicsInstalls | `common.asset` | install, wiring | P1 | not looked up | 3 |
| feedMill | Feed mill selling to farms | 311119 | smallBusiness | FIN INV BUY PEOPLE LOG +feedMilling | `business.inventory`, `business.order` | formula, medicatedFeed | P1 | not looked up | 3 |
| propaneDealer | Propane dealer | 457210 | smallBusiness | FIN INV CRM PEOPLE ASSET LOG +propaneRoutes | `common.asset`, `business.shipment` | tank, degreeDay | P0 | not looked up | 2 |
| autoAuction | Auto auction | 423110 | smallBusiness | FIN CRM PEOPLE DOCS +autoAuctions | `business.order` | lane, runList | P1 | not looked up | 3 |
| swapMeet | Flea market and swap meet | 531120 | smallBusiness | FIN POS CRM +stallRentals | `common.place` | stall, vendorDay | P0 | not looked up | 3 |
| tankTruckCarrier | Tank truck carrier | 484230 | smallBusiness | FIN PEOPLE ASSET LOG DOCS +tankerLoads | `business.shipment`, `common.compliance` | compartment, washout | P1 | not looked up | 3 |
| heavyHaul | Heavy haul and oversize carrier | 484230 | smallBusiness | FIN PEOPLE ASSET DOCS +oversizeLoads | `business.shipment`, `common.compliance` | permit, axle | P1 | not looked up | 3 |
| livestockHauler | Livestock hauler | 484220 | soleProprietor smallBusiness | FIN PEOPLE ASSET LOG +livestockLoads | `business.shipment` | load, head | P0 | not looked up | 3 |
| taxiCompany | Taxi company | 485310 | smallBusiness | FIN PEOPLE ASSET +cabShifts | `common.asset` | shift, lease | P0 | not looked up | 3 |
| bargeLine | Inland barge line | 483211 | smallBusiness | FIN PEOPLE ASSET LOG +towboats | `business.shipment`, `common.asset` | tow, barge | P1 | not looked up | 3 |
| shortLineRailroad | Short line railroad | 482112 | smallBusiness | FIN PEOPLE ASSET LOG +railOps | `business.shipment`, `common.asset` | car, switch | P1 | not looked up | 3 |
| marineTerminal | Marine cargo terminal | 488310 | smallBusiness | FIN PEOPLE ASSET LOG +berths | `common.place`, `business.shipment` | berth, vessel | P1 | not looked up | 3 |
| fboOperator | Airport FBO | 488119 | smallBusiness | FIN POS CRM PEOPLE ASSET +fboRamp | `common.place` | aircraft, uplift | P0 | not looked up | 3 |
| salvageYard | Auto salvage yard | 423140 | smallBusiness | FIN INV POS CRM +salvageRows | `business.inventory`, `common.place` | vehicle, row | P0 | not looked up | 3 |
| thriftStore | Thrift store | 459510 | nonProfit | FIN INV POS PEOPLE +thriftFloor | `industry.retail.pointOfSale` | donation, tag | P0 | not looked up | 3 |
| packagingDistributor | Packaging distributor | 424130 | smallBusiness | FIN INV BUY CRM LOG +packagingSupply | `business.inventory`, `business.order` | item, reorder | P0 | not looked up | 3 |
| seedCompany | Seed company | 424910 | smallBusiness | FIN INV CRM LOG +seedLots | `business.inventory`, `common.compliance` | seedLot, germination | P1 | not looked up | 3 |
| beerDistributor | Beer distributor | 424810 | smallBusiness | FIN INV PEOPLE LOG +beerRoutes | `business.pricing`, `business.inventory` | posting, keg | P1 | not looked up | 3 |
| electricalSupply | Electrical supply house | 423610 | smallBusiness | FIN INV BUY CRM LOG +counterSupply | `business.inventory` | reel, quote | P0 | not looked up | 3 |
| consignmentBoutique | Consignment boutique | 459510 | soleProprietor smallBusiness | FIN INV POS CRM +consignment | `industry.retail.pointOfSale` | consignor, payout | P0 | not looked up | 3 |
| framingShop | Picture framing shop | 459999 | soleProprietor smallBusiness | FIN INV POS CRM +frameOrders | `business.order` | frame, mat | P0 | not looked up | 3 |
| portableStorage | Portable storage containers | 493190 | smallBusiness | FIN CRM ASSET LOG +containerPlacements | `common.asset`, `common.place` | container, placement | P0 | not looked up | 3 |
| hotShotCarrier | Hot shot carrier | 484110 | soleProprietor | FIN ASSET LOG DOCS +hotShotLoads | `business.shipment` | load, deadhead | P0 | not looked up | 3 |
| crossDock | Cross-dock operator | 493110 | smallBusiness | FIN PEOPLE LOG ASSET +crossDockDoors | `business.shipment`, `common.place` | door, transfer | P1 | not looked up | 3 |
| medicalCourier | Medical specimen courier | 492110 | smallBusiness | FIN PEOPLE LOG +specimenRuns | `business.shipment`, `common.compliance` | specimen, cooler | P1 | not looked up | 3 |
| airCargoAgent | Air cargo handling agent | 488119 | smallBusiness | FIN PEOPLE LOG DOCS +cargoBuildup | `business.shipment`, `common.compliance` | uld, waybill | P2 | not looked up | 3 |
| harborTug | Harbor tug company | 488330 | smallBusiness | FIN PEOPLE ASSET +tugJobs | `common.asset`, `business.workEffort` | assist, berth | P1 | not looked up | 3 |
| aircraftFerry | Aircraft ferry service | 481219 | soleProprietor smallBusiness | FIN DOCS +ferryFlights | `business.shipment`, `common.asset` | leg, weight | P0 | not looked up | 3 |
| intermodalRamp | Intermodal ramp | 488210 | smallBusiness | FIN PEOPLE ASSET LOG +rampLots | `business.shipment`, `common.asset` | chassis, gate | P2 | not looked up | 3 |
| wineImporter | Wine importer | 424820 | smallBusiness | FIN INV BUY LOG DOCS +importLots | `business.inventory`, `common.compliance` | label, entry | P1 | not looked up | 3 |
| coffeeImporter | Green coffee importer | 424490 | smallBusiness | FIN INV BUY LOG CRM +greenLots | `business.inventory`, `business.product` | cupping, position | P1 | not looked up | 3 |
| candyTobaccoWholesaler | Candy and tobacco wholesaler | 424940 | smallBusiness | FIN INV BUY LOG +routeSales | `business.inventory`, `common.compliance` | stamp, route | P1 | not looked up | 3 |
| restaurantEquipmentDealer | Restaurant equipment dealer | 423440 | smallBusiness | FIN INV BUY CRM +kitchenProjects | `business.order`, `business.product` | layout, schedule | P1 | not looked up | 3 |
| hvacDistributor | HVAC parts distributor | 423730 | smallBusiness | FIN INV BUY POS +counterSales | `business.product`, `business.support` | crossRef, warranty | P1 | not looked up | 3 |
| antiqueMall | Antique mall | 459510 | smallBusiness | FIN POS INV +boothRent | `common.place`, `business.payment` | booth, dealer | P1 | not looked up | 3 |
| fabricStore | Fabric store | 459130 | smallBusiness | FIN POS INV +cuttingCounter | `business.inventory`, `industry.retail.pointOfSale` | bolt, cut | P0 | not looked up | 3 |
| uniformStore | Scrubs and uniform store | 458110 | smallBusiness | FIN POS INV CRM +groupAccounts | `business.order`, `common.party` | allowance, size | P1 | not looked up | 3 |
| fireworksStand | Fireworks stand operator | 459999 | smallBusiness | FIN POS INV +fireworksStands | `common.compliance`, `business.inventory` | permit, magazine | P1 | not looked up | 3 |
| monumentDealer | Headstone and monument dealer | 459999 | smallBusiness | FIN CRM +monumentOrders | `business.order`, `common.agreement` | stone, approval | P0 | not looked up | 3 |
| hairReplacementStudio | Wig and hair replacement studio | 456199 | soleProprietor smallBusiness | FIN POS CRM BOOK +wigFitting | `business.order`, `business.appointment` | fitting, system | P0 | not looked up | 3 |
| popupRetailer | Seasonal pop-up retailer | 455219 | smallBusiness | FIN POS INV +popupLeases | `common.place`, `common.agreement` | site, lease | P1 | not looked up | 3 |
| livestockAuction | Livestock auction market | 424520 | smallBusiness | FIN PEOPLE CRM +saleBarn | `business.order`, `business.payment` | consignment, buyer | P1 | not looked up | 3 |
| shipChandler | Ship chandler | 423860 | smallBusiness | FIN INV BUY LOG +vesselOrders | `business.order`, `business.shipment` | provision, delivery | P1 | not looked up | 3 |
| airAmbulance | Air ambulance | 481219 | smallBusiness | FIN PEOPLE ASSET DOCS +flightMissions | `industry.healthcare.encounter`, `common.asset` | mission, weight | P2 | not looked up | 3 |
| intercityBus | Intercity bus line | 485210 | smallBusiness | FIN PEOPLE ASSET POS +busRuns | `business.appointment`, `common.asset` | seat, baggage | P1 | not looked up | 3 |
| railcarRepair | Railcar repair shop | 488210 | smallBusiness | FIN INV PEOPLE +carRepairs | `common.asset`, `business.support` | badOrder, billing | P1 | not looked up | 3 |
| starRoute | Contract mail route | 491110 | soleProprietor smallBusiness | FIN ASSET +mailRoutes | `business.shipment` | route, trip | P0 | not looked up | 3 |
| logHauler | Log trucking | 484220 | smallBusiness | FIN ASSET PEOPLE +logLoads | `business.shipment` | load, scale | P1 | not looked up | 3 |
| pilotCar | Pilot car escort service | 488490 | soleProprietor smallBusiness | FIN DOCS +escortJobs | `business.shipment`, `common.compliance` | route, permit | P0 | not looked up | 3 |
| bondedWarehouse | Bonded warehouse | 493190 | smallBusiness | FIN INV LOG DOCS +bondedGoods | `business.inventory`, `common.compliance` | bond, withdrawal | P2 | not looked up | 3 |
| wineStorage | Wine storage warehouse | 493190 | smallBusiness | FIN INV SUBS +wineLockers | `business.inventory`, `common.membership` | locker, pull | P0 | not looked up | 3 |
| fastenerDistributor | Fastener distributor | 423710 | smallBusiness | FIN INV BUY LOG +binService | `business.inventory`, `business.order` | bin, vmi | P1 | not looked up | 3 |
| bakerySupply | Bakery supply distributor | 424490 | smallBusiness | FIN INV BUY LOG +bakeryRoutes | `business.order` | standing | P1 | not looked up | 3 |
| plumbingSupply | Plumbing supply house | 423720 | smallBusiness | FIN INV BUY POS +branchCounter | `business.order`, `business.shipment` | drop, return | P1 | not looked up | 3 |
| rxLab | Wholesale optical lab | 423460 | smallBusiness | FIN INV CRM +lensJobs | `business.order`, `business.workEffort` | surfacing | P1 | not looked up | 3 |
| petSupply | Pet supply distributor | 424990 | smallBusiness | FIN INV BUY LOG +petRoutes | `business.inventory`, `industry.retail.pointOfSale` | audit | P1 | not looked up | 3 |
| skiShop | Ski and snowboard shop | 459110 | smallBusiness | FIN POS INV +tuneBench | `business.support`, `business.order` | binding, lease | P0 | not looked up | 3 |
| aquariumStore | Aquarium store | 459910 | smallBusiness | FIN POS INV +tankRoom | `business.inventory`, `personal.pets` | tank, water | P0 | not looked up | 3 |
| yarnShop | Yarn shop | 459130 | soleProprietor smallBusiness | FIN POS INV +yarnKits | `business.product` | kit | P0 | not looked up | 3 |
| mobilityDealer | Mobility scooter and lift dealer | 456199 | smallBusiness | FIN POS INV CRM +mobilityFittings | `business.order`, `industry.healthcare.patient` | seating | P1 | not looked up | 3 |
| hotTubDealer | Hot tub dealer | 459999 | smallBusiness | FIN POS INV FIELD +spaDeliveries | `business.order`, `business.shipment` | site, path | P0 | not looked up | 3 |
| kitchenBathShowroom | Kitchen and bath showroom | 444180 | smallBusiness | FIN INV CRM +showroomSelections | `business.order`, `business.product` | selection, fixture | P1 | not looked up | 3 |
| comicShop | Comic book shop | 459120 | soleProprietor smallBusiness | FIN POS INV SUBS +pullBoxes | `common.membership`, `business.inventory` | pull | P0 | not looked up | 3 |
| armoredCarrier | Armored car service | 492110 | smallBusiness | FIN PEOPLE ASSET +armoredRoutes | `business.shipment`, `common.compliance` | stop, bag | P2 | not looked up | 3 |
| bikeCourier | Bike courier | 492210 | soleProprietor smallBusiness | FIN PEOPLE +bikeDispatch | `business.shipment` | dispatch | P0 | not looked up | 3 |
| furnitureDelivery | White-glove furniture delivery | 484210 | smallBusiness | FIN PEOPLE ASSET +whiteGlove | `business.shipment` | load, stop | P1 | not looked up | 3 |
| reeferCarrier | Refrigerated trucking | 484230 | smallBusiness | FIN ASSET PEOPLE +reeferLoads | `business.shipment`, `common.compliance` | temp | P1 | not looked up | 3 |
| stevedoring | Stevedoring company | 488320 | smallBusiness | FIN PEOPLE ASSET +vesselWork | `business.shipment`, `business.workEffort` | stow, gang | P2 | not looked up | 3 |
| lumberWholesaler | Lumber wholesaler | 423310 | smallBusiness | FIN INV LOG +lumberYardTally | `business.inventory` | tally | P1 | not looked up | 3 |
| tileDistributor | Tile distributor | 423320 | smallBusiness | FIN INV CRM LOG +tileLots | `business.inventory`, `business.order` | lot, sample | P1 | not looked up | 3 |
| beautySupplyDistributor | Salon supply distributor | 424210 | smallBusiness | FIN INV CRM LOG +salonRoutes | `business.order` | route, color | P1 | not looked up | 3 |
| tireWholesaler | Tire wholesaler | 423130 | smallBusiness | FIN INV LOG +tireRacks | `business.inventory` | rack | P1 | not looked up | 3 |
| paperDistributor | Paper distributor | 424110 | smallBusiness | FIN INV LOG +paperOrders | `business.order`, `business.inventory` | sheet, cut | P1 | not looked up | 3 |
| dollarStore | Discount variety store | 455219 | smallBusiness | FIN POS INV +shelfPlans | `business.inventory` | planogram | P1 | not looked up | 3 |
| tackleShop | Bait and tackle shop | 459110 | soleProprietor smallBusiness | FIN POS INV +baitTanks | `business.inventory` | bait, tank | P0 | not looked up | 3 |
| partySupplyStore | Party supply store | 459420 | soleProprietor smallBusiness | FIN POS INV +balloonOrders | `business.order` | balloon | P0 | not looked up | 3 |
| shoeStore | Shoe store | 458210 | smallBusiness | FIN POS INV +sizeRuns | `business.inventory` | size run | P0 | not looked up | 3 |
| nutritionStore | Nutrition store | 456191 | soleProprietor smallBusiness | FIN POS INV SUBS +nutritionShelf | `business.inventory`, `common.membership` | expiry | P0 | not looked up | 3 |
| cellPhoneStore | Cell phone store | 449210 | smallBusiness | FIN POS INV +phoneCounter | `business.order`, `business.product` | trade-in | P1 | not looked up | 3 |
| surplusStore | Surplus and salvage store | 455219 | soleProprietor smallBusiness | FIN POS INV +palletLots | `business.inventory` | pallet | P0 | not looked up | 3 |
| flooringStore | Flooring store | 449121 | smallBusiness | FIN POS INV CRM +floorMeasures | `business.order` | measure, seam | P1 | not looked up | 3 |
| teaShop | Tea shop | 445298 | soleProprietor smallBusiness | FIN POS INV +tinWall | `business.inventory` | tin | P0 | not looked up | 3 |
| proShop | Golf pro shop and fitting | 459110 | soleProprietor smallBusiness | FIN POS INV +clubFittings | `business.order` | fitting | P0 | not looked up | 3 |
| dumpTruckHauler | Dump truck hauler | 484220 | smallBusiness | FIN ASSET PEOPLE +haulDay | `business.shipment` | ticket | P1 | not looked up | 3 |
| paratransit | Paratransit provider | 485991 | smallBusiness | FIN PEOPLE ASSET +demandRides | `business.appointment`, `common.party` | manifest, run | P1 | not looked up | 3 |
| waterTaxi | Water taxi | 487210 | soleProprietor smallBusiness | FIN POS ASSET +harborTaxi | `common.place` | landing | P0 | not looked up | 3 |
| sightseeingTrolley | Sightseeing trolley | 487110 | smallBusiness | FIN POS ASSET +trolleyTours | `common.place`, `common.event` | loop, departure | P1 | not looked up | 3 |
| truckStop | Truck stop | 457110 | smallBusiness | FIN POS INV PEOPLE +travelCenter | `common.place`, `business.inventory` | island, parking | P1 | not looked up | 3 |
| pianoMover | Piano mover | 484210 | soleProprietor smallBusiness | FIN PEOPLE +pianoMoves | `business.shipment` | survey | P0 | not looked up | 3 |
| packAndShip | Pack and ship store | 561431 | soleProprietor smallBusiness | FIN POS +shipCounter | `business.shipment` | package | P0 | not looked up | 3 |
| giftWholesaler | Gift wholesaler | 424990 | smallBusiness | FIN INV CRM LOG +giftMarket | `business.order` | market, showroom | P1 | not looked up | 3 |
| toyWholesaler | Toy wholesaler | 423920 | smallBusiness | FIN INV LOG +toyCases | `business.inventory` | case pack | P1 | not looked up | 3 |
| industrialSupply | Industrial supply house | 423840 | smallBusiness | FIN INV CRM LOG +cribBins | `business.inventory`, `business.order` | bin | P1 | not looked up | 3 |
| computerRefurbisher | Computer refurbisher | 423430 | smallBusiness | FIN INV DOCS +refurbLots | `business.inventory`, `common.compliance` | wipe, grade | P1 | not looked up | 3 |
| meatWholesaler | Meat wholesaler | 424470 | smallBusiness | FIN INV LOG +boxedBeef | `business.inventory` | box | P1 | not looked up | 3 |
| dairyDistributor | Dairy distributor | 424430 | smallBusiness | FIN INV LOG +dairyRoutes | `business.shipment` | crate | P1 | not looked up | 3 |
| cheeseShop | Cheese shop | 445298 | soleProprietor smallBusiness | FIN POS INV +cheeseCounter | `business.inventory` | case | P0 | not looked up | 3 |
| wineShop | Wine shop | 445320 | soleProprietor smallBusiness | FIN POS INV +wineBins | `business.inventory` | bin | P0 | not looked up | 3 |
| giftShop | Gift shop with local makers | 459420 | soleProprietor smallBusiness | FIN POS INV +makerConsignment | `business.payment` | payout | P0 | not looked up | 3 |
| babyStore | Baby store | 458110 | soleProprietor smallBusiness | FIN POS INV CRM +babyRegistries | `business.order` | registry | P0 | not looked up | 3 |
| poolSupplyStore | Pool supply store | 459999 | soleProprietor smallBusiness | FIN POS INV +poolWaterLab | `business.order` | water test | P0 | not looked up | 3 |
| fireplaceStore | Fireplace and stove store | 444180 | smallBusiness | FIN POS INV FIELD +stoveInstalls | `business.order` | venting | P1 | not looked up | 3 |
| vacuumStore | Vacuum and sewing store | 449210 | soleProprietor smallBusiness | FIN POS INV +machineRepairs | `business.support` | repair | P0 | not looked up | 3 |
| lightingShowroom | Lighting showroom | 444180 | smallBusiness | FIN INV POS CRM +lightingQuotes | `business.product`, `business.order` | fixture, quote | P1 | not looked up | 3 |
| beautySupply | Beauty supply store | 456120 | smallBusiness | FIN INV POS +beautyStock | `business.product`, `business.inventory` | shade, reorder | P1 | not looked up | 3 |
| dancewearShop | Dancewear shop | 458110 | soleProprietor smallBusiness | FIN INV POS +studioOrders | `business.order`, `common.party` | studio order, size | P0 | not looked up | 3 |
| runningStore | Running store | 459110 | smallBusiness | FIN INV POS CRM +shoeFitting | `business.product`, `common.party` | gait, fit | P1 | not looked up | 3 |
| tackShop | Tack shop | 459110 | soleProprietor smallBusiness | FIN INV POS +tackRoom | `business.product`, `business.inventory` | saddle, fitting | P0 | not looked up | 3 |
| beadShop | Bead shop | 459130 | soleProprietor smallBusiness | FIN INV POS +beadCounter | `business.product`, `business.appointment` | bin, class | P0 | not looked up | 3 |
| rugGallery | Rug gallery | 449121 | smallBusiness | FIN INV POS +rugStock | `business.product` | origin, trial | P1 | not looked up | 3 |
| homeDealer | Manufactured home dealer | 459930 | smallBusiness | FIN INV CRM DOCS +homeLot | `business.product`, `common.place` | lot, floor plan | P1 | not looked up | 3 |
| refillShop | Refill shop | 445298 | soleProprietor smallBusiness | FIN INV POS +refillCounter | `business.product`, `business.inventory` | dispenser, weight | P0 | not looked up | 3 |
| kitchenStore | Kitchenware store | 449129 | smallBusiness | FIN INV POS BOOK +kitchenShop | `business.product`, `business.appointment` | class, sharpening | P1 | not looked up | 3 |
| seaplaneOperator | Seaplane operator | 481219 | smallBusiness | FIN BOOK ASSET +floatFlights | `common.asset`, `business.appointment` | hop, balance | P1 | not looked up | 3 |
| balloonRides | Hot air balloon rides | 487990 | smallBusiness | FIN BOOK +balloonFlights | `business.appointment`, `common.place` | launch, wind | P1 | not looked up | 3 |
| carriageTours | Horse-drawn carriage tours | 487110 | soleProprietor smallBusiness | FIN BOOK ASSET +carriageRides | `common.asset`, `business.appointment` | horse, route | P0 | not looked up | 3 |
| whaleWatch | Whale watching cruise | 487210 | smallBusiness | FIN BOOK POS +whaleTrips | `common.event`, `common.place` | sighting | P1 | not looked up | 3 |
| mobileFueling | Mobile fueling service | 457210 | smallBusiness | FIN ASSET LOG +fuelRoutes | `business.order`, `business.shipment` | route, gallons | P1 | not looked up | 3 |
| foodImporter | Specialty food importer | 424490 | smallBusiness | FIN INV LOG DOCS +specialtyImports | `business.shipment`, `business.inventory` | container, best-by | P1 | not looked up | 3 |
| eggGrader | Egg grader and distributor | 424440 | smallBusiness | FIN INV LOG +eggGrading | `business.inventory`, `business.shipment` | grade, pallet | P1 | not looked up | 3 |
| jewelryWholesaler | Jewelry wholesaler | 423940 | smallBusiness | FIN INV CRM +jewelryMemo | `business.order`, `business.product` | memo, line | P1 | not looked up | 3 |
| clothingGrader | Used clothing grader | 424310 | smallBusiness | FIN INV PEOPLE LOG +ragSort | `business.inventory` | grade, bale | P1 | not looked up | 3 |
| skateShop | Skate shop | 459110 | soleProprietor smallBusiness | FIN INV POS +skateBuilds | `business.product`, `business.order` | deck, setup | P0 | not looked up | 3 |
| coinDealer | Coin dealer | 459999 | soleProprietor smallBusiness | FIN INV POS +coinDesk | `business.product`, `business.inventory` | grade, offer | P0 | not looked up | 3 |
| stampDealer | Stamp dealer | 459999 | soleProprietor smallBusiness | FIN INV SHOP +stampStock | `business.product`, `business.inventory` | album, approval | P0 | not looked up | 3 |
| reptileStore | Reptile store | 459910 | soleProprietor smallBusiness | FIN INV POS +reptileRoom | `common.asset`, `business.inventory` | enclosure, feeding | P0 | not looked up | 3 |
| fishMarket | Fish market | 445250 | smallBusiness | FIN INV POS +fishCounter | `business.product`, `business.inventory` | ice case, landing | P1 | not looked up | 3 |
| farmStand | Farm stand | 445230 | soleProprietor smallBusiness | FIN INV +standDay | `business.product` | harvest, honor box | P0 | not looked up | 3 |
| kiteShop | Kite shop | 459120 | soleProprietor smallBusiness | FIN INV POS +kiteBench | `business.product`, `business.work` | frame, repair | P0 | not looked up | 3 |
| flyShop | Fly fishing shop | 459110 | soleProprietor smallBusiness | FIN INV POS +flyCounter | `business.product`, `common.place` | fly bin, river | P0 | not looked up | 3 |
| hearingAidCenter | Hearing aid dispenser | 456199 | smallBusiness | FIN BOOK CRM +hearingFits | `common.party`, `business.appointment` | audiogram, fitting | P1 | not looked up | 3 |
| wigShop | Wig and hairpiece shop | 456120 | soleProprietor smallBusiness | FIN BOOK CRM +wigFitting | `business.order`, `common.party` | head, cap | P0 | not looked up | 3 |
| scrubsShop | Medical scrubs shop | 458110 | soleProprietor smallBusiness | FIN INV POS +scrubOrders | `business.order` | facility, embroidery | P0 | not looked up | 3 |
| trophyShop | Trophy and award shop | 459999 | soleProprietor smallBusiness | FIN INV POS +awardOrders | `business.order` | plate, team | P0 | not looked up | 3 |
| horseTrailerDealer | Horse trailer dealer | 441228 | smallBusiness | FIN INV CRM +trailerLot | `business.product`, `business.inventory` | floor plan, lot | P1 | not looked up | 3 |
| forkliftDealer | Forklift dealer | 423830 | smallBusiness | FIN INV CRM FIELD +forkliftFleet | `business.product`, `common.asset` | capacity, service | P1 | not looked up | 3 |
| usedTruckDealer | Used truck dealer | 441120 | smallBusiness | FIN INV CRM +truckLot | `business.product`, `business.inventory` | spec, recon | P1 | not looked up | 3 |
| horseTransport | Horse transport | 484220 | smallBusiness | FIN PEOPLE ASSET +horseHauls | `business.order`, `common.place` | stall, stop | P1 | not looked up | 3 |
| hazmatCarrier | Hazardous materials carrier | 484230 | smallBusiness | FIN PEOPLE ASSET DOCS +hazmatLoads | `business.order`, `common.compliance` | placard, paper | P1 | not looked up | 3 |
| boatTransporter | Boat transporter | 484220 | smallBusiness | FIN PEOPLE ASSET +boatHauls | `business.order`, `common.place` | trailer, route | P1 | not looked up | 3 |
| exportCrating | Export crating service | 488991 | smallBusiness | FIN PEOPLE CRM +crateBuilds | `business.order` | crate, quote | P1 | not looked up | 3 |
| heatingOilDealer | Heating oil dealer | 457210 | smallBusiness | FIN PEOPLE CRM +oilDeliveries | `business.order`, `common.place` | degree day, route | P1 | not looked up | 3 |
| mailboxStore | Mailbox and shipping store | 492110 | soleProprietor smallBusiness | FIN POS CRM +mailboxes | `business.order`, `common.party` | box, package | P0 | not looked up | 3 |
| beekeepingSupply | Beekeeping supply store | 459999 | soleProprietor smallBusiness | FIN INV POS CRM +beePackages | `business.product`, `business.order` | package, order | P1 | not looked up | 3 |
| homebrewSupply | Homebrew supply store | 459999 | soleProprietor smallBusiness | FIN INV POS CRM +brewKits | `business.product`, `business.order` | grain, recipe | P0 | not looked up | 3 |
| modelTrainShop | Model train shop | 459120 | soleProprietor smallBusiness | FIN INV POS CRM +trainShop | `business.product`, `business.order` | scale, reservation | P0 | not looked up | 3 |
| recordStore | Record store | 459999 | soleProprietor smallBusiness | FIN INV POS CRM +recordBins | `business.product`, `business.inventory` | grade, buy | P0 | not looked up | 3 |
| pianoDealer | Piano dealer | 459140 | smallBusiness | FIN INV POS CRM +pianoFloor | `business.product`, `business.order` | piano, rental | P1 | not looked up | 3 |
| surfShop | Surf shop | 459110 | soleProprietor smallBusiness | FIN INV POS BOOK +surfShop | `business.product`, `business.appointment` | board, lesson | P0 | not looked up | 3 |
| roofingDistributor | Roofing distributor | 423330 | smallBusiness | FIN INV CRM +roofDrops | `business.order`, `business.inventory` | drop, bundle | P1 | not looked up | 3 |
| labSupply | Laboratory supply distributor | 423490 | smallBusiness | FIN INV CRM DOCS +labSupply | `business.order`, `business.inventory`, `common.compliance` | lot, cold chain | P1 | not looked up | 3 |
| milkHauler | Milk hauler | 484220 | smallBusiness | FIN ASSET PEOPLE DOCS +milkRoute | `business.order`, `common.compliance` | pickup, sample | P1 | not looked up | 3 |
| grainHauler | Grain hauler | 484220 | smallBusiness | FIN ASSET PEOPLE +grainLoads | `business.order` | load, elevator | P1 | not looked up | 3 |
| petTransport | Pet transport service | 485991 | soleProprietor smallBusiness | FIN CRM BOOK DOCS +petTrips | `business.order`, `common.party` | trip, pet | P0 | not looked up | 3 |
| flatbedCarrier | Flatbed carrier | 484121 | smallBusiness | FIN ASSET PEOPLE DOCS +flatbedSecurement | `business.order`, `common.compliance` | load, securement | P1 | not looked up | 3 |
| riverCruise | River cruise operator | 483212 | smallBusiness | FIN BOOK CRM PEOPLE +riverSailings | `business.event`, `business.order` | sailing, cabin | P1 | not looked up | 3 |
| hayBroker | Hay broker | 424910 | soleProprietor smallBusiness | FIN INV CRM +hayLots | `business.order`, `business.product` | lot, test | P0 | not looked up | 3 |
| roadSaltDealer | Road salt dealer | 424690 | smallBusiness | FIN INV CRM +saltPiles | `business.order`, `business.inventory` | pile, storm order | P1 | not looked up | 3 |
| waterDelivery | Bottled water delivery | 424490 | smallBusiness | FIN INV CRM PEOPLE +waterRoute | `business.order`, `common.party` | bottle, deposit | P1 | not looked up | 3 |
| koiPondStore | Koi and pond store | 459910 | soleProprietor smallBusiness | FIN INV POS CRM +koiTanks | `business.product`, `business.inventory` | fish, tank | P0 | not looked up | 3 |
| wheelchairVan | Wheelchair van transport | 485991 | smallBusiness | FIN BOOK PEOPLE DOCS +mobilityRides | `business.appointment`, `common.party` | ride, rider | P1 | not looked up | 3 |
| pedicab | Pedicab company | 487110 | soleProprietor smallBusiness | FIN PEOPLE POS +pedicabs | `business.order`, `common.asset` | cab, shift | P0 | not looked up | 3 |
| airboatTours | Airboat tour operator | 487210 | smallBusiness | FIN BOOK POS PEOPLE +airboatTours | `business.event`, `business.appointment` | tour, seat | P1 | not looked up | 3 |
| firearmsDistributor | Firearms distributor | 423910 | smallBusiness | FIN INV BUY CRM LOG +dealerLicences | `business.inventory`, `business.order`, `common.compliance` | dealer licence, serial record | P2 | not looked up | 3 |
| floralSupplyWholesaler | Floral supply wholesaler | 424930 | smallBusiness | FIN INV BUY CRM +floralSupplies | `business.inventory`, `business.order` | supply item, standing order | P1 | not looked up | 3 |
| magicShop | Magic shop | 451120 | soleProprietor smallBusiness | FIN INV POS BOOK +magicLessons | `industry.retail.pointOfSale`, `business.product` | trick, lesson | P0 | not looked up | 3 |
| bonsaiNursery | Bonsai nursery | 444220 | soleProprietor smallBusiness | FIN INV POS BOOK +bonsaiTrees | `business.product`, `common.asset` | tree, workshop | P0 | not looked up | 3 |
| oliveOilShop | Olive oil and vinegar tasting shop | 445299 | soleProprietor smallBusiness | FIN INV POS SHOP +tastingFusti | `industry.retail.pointOfSale`, `business.inventory` | fusti, bottling | P0 | not looked up | 3 |
| safeDealer | Safe and vault dealer | 423420 | smallBusiness | FIN INV CRM FIELD +safeInstalls | `business.order`, `business.workEffort` | safe, install | P1 | not looked up | 3 |
| telescopeShop | Telescope and astronomy shop | 443142 | soleProprietor smallBusiness | FIN INV POS SHOP BOOK +starParties | `business.product`, `business.workEffort` | star party, repair | P0 | not looked up | 3 |
| luggageShop | Luggage shop with repairs | 448320 | soleProprietor smallBusiness | FIN INV POS +bagRepairs | `industry.retail.pointOfSale`, `business.workEffort` | bag, repair | P0 | not looked up | 3 |
| tobacconist | Tobacconist | 453991 | soleProprietor smallBusiness | FIN INV POS +pipeBlends | `industry.retail.pointOfSale`, `business.inventory` | humidor, blend | P1 | not looked up | 3 |
| marineTowing | Marine towing and salvage | 488330 | smallBusiness | FIN CRM ASSET SUBS +towCalls | `business.workEffort`, `business.subscription` | tow call, member | P1 | not looked up | 3 |
| dogSledTours | Dog sled tours | 487990 | smallBusiness | FIN BOOK PEOPLE ASSET +sledTeams | `industry.hospitality.reservation`, `common.asset` | team, dog | P1 | not looked up | 3 |
| segwayTours | Segway and e-bike tours | 487110 | soleProprietor smallBusiness | FIN BOOK ASSET DOCS +rideTours | `industry.hospitality.reservation`, `common.asset` | tour, rider | P0 | not looked up | 3 |
| droneDelivery | Drone delivery operator | 492110 | smallBusiness | FIN ASSET LOG +droneDrops | `business.shipment`, `common.asset` | flight, drop | P1 | not looked up | 3 |
| yachtDelivery | Yacht delivery captain | 483112 | soleProprietor smallBusiness | FIN CRM DOCS +passages | `business.workEffort`, `common.agreement` | passage, leg | P0 | not looked up | 3 |
| touristRailroad | Tourist railroad | 487110 | nonProfit | FIN BOOK POS PEOPLE ASSET +trainRuns | `industry.hospitality.reservation`, `common.asset` | train run, car seat | P1 | not looked up | 3 |
| artSupplyWholesaler | Art supply wholesaler | 424120 | smallBusiness | FIN INV BUY CRM +artSupplies | `business.inventory`, `business.order` | item, order | P1 | not looked up | 3 |
| musicalInstrumentWholesaler | Musical instrument wholesaler | 423990 | smallBusiness | FIN INV BUY CRM +instrumentDealers | `business.inventory`, `business.order` | serial, dealer order | P1 | not looked up | 3 |
| bicycleDistributor | Bicycle distributor | 423910 | smallBusiness | FIN INV BUY CRM +preseasonOrders | `business.inventory`, `business.order` | preseason order, dealer | P1 | not looked up | 3 |
| hamRadioStore | Amateur radio store | 443142 | soleProprietor smallBusiness | FIN INV POS SHOP +radioBench | `business.product`, `business.workEffort` | radio, repair | P0 | not looked up | 3 |
| hatShop | Hat shop | 448150 | soleProprietor smallBusiness | FIN INV POS +hatShaping | `industry.retail.pointOfSale`, `business.workEffort` | hat, shaping | P0 | not looked up | 3 |
| lingerieBoutique | Lingerie boutique | 448120 | soleProprietor smallBusiness | FIN INV POS BOOK +braFittings | `industry.retail.pointOfSale`, `business.inventory` | fitting, size | P1 | not looked up | 3 |
| christmasStore | Christmas store | 453220 | soleProprietor smallBusiness | FIN INV POS SHOP +ornamentOrders | `business.inventory`, `business.order` | ornament, personalization | P0 | not looked up | 3 |
| outdoorPowerDealer | Outdoor power equipment dealer | 444210 | smallBusiness | FIN INV POS CRM +mowerService | `business.workEffort`, `business.product` | unit, part | P1 | not looked up | 3 |
| westernWear | Western wear store | 448140 | soleProprietor smallBusiness | FIN INV POS +bootWall | `industry.retail.pointOfSale`, `business.inventory` | boot, hat | P0 | not looked up | 3 |
| craftStore | Craft store | 451120 | smallBusiness | FIN INV POS BOOK +craftClasses | `industry.retail.pointOfSale`, `business.product` | class, item | P1 | not looked up | 3 |
| snowmobileTours | Snowmobile tours | 487990 | smallBusiness | FIN BOOK ASSET +sledTours | `industry.hospitality.reservation`, `common.asset` | tour, sled | P1 | not looked up | 3 |
| jetBoatTours | Jet boat tours | 487210 | smallBusiness | FIN BOOK ASSET +jetDepartures | `industry.hospitality.reservation`, `common.asset` | departure, manifest | P1 | not looked up | 3 |
| wineTours | Wine tour shuttle | 487110 | soleProprietor smallBusiness | FIN BOOK +wineryStops | `industry.hospitality.reservation`, `common.place` | tour, winery stop | P0 | not looked up | 3 |
| partyBus | Party bus operator | 485320 | smallBusiness | FIN BOOK ASSET DOCS +busBookings | `industry.hospitality.reservation`, `common.asset` | booking, bus | P1 | not looked up | 3 |
| luggageStorage | Luggage storage | 493190 | soleProprietor smallBusiness | FIN POS +bagCheck | `industry.retail.pointOfSale`, `business.inventory` | bag, tag | P0 | not looked up | 3 |
| meteoriteDealer | Meteorite dealer | 423940 | soleProprietor smallBusiness | FIN INV SHOP DOCS +meteoriteSpecimens | `business.product`, `common.document` | specimen, certificate | P0 | not looked up | 3 |
| rockShop | Rock and mineral shop | 453998 | soleProprietor smallBusiness | FIN INV POS +rockBins | `industry.retail.pointOfSale`, `business.inventory` | specimen, sale | P0 | not looked up | 3 |
| bullionDealer | Bullion dealer | 423940 | smallBusiness | FIN INV DOCS +bullionTrades | `business.payment`, `business.inventory` | trade, vault holding | P2 | not looked up | 3 |
| tireRecycler | Tire recycler | 423930 | smallBusiness | FIN FIELD DOCS +tirePickups | `business.shipment`, `common.compliance` | pickup, bale | P1 | not looked up | 3 |
| duneBuggyTours | Dune buggy tours | 487110 | smallBusiness | FIN BOOK ASSET +buggyTours | `industry.hospitality.reservation`, `common.asset` | tour, buggy | P1 | not looked up | 3 |
| fineArtShipper | Fine art shipper | 488510 | smallBusiness | FIN CRM DOCS +artShipments | `business.shipment`, `common.asset` | crate, shipment | P1 | not looked up | 3 |
| buildingReuseStore | Building materials reuse store | 453310 | nonProfit | FIN INV POS +reuseDonations | `business.inventory`, `industry.retail.pointOfSale` | donation, item | P0 | not looked up | 3 |
| yachtBroker | Yacht broker | 441222 | soleProprietor smallBusiness | FIN CRM DOCS +yachtListings | `business.order`, `common.agreement` | listing, offer | P1 | not looked up | 3 |
| pyrotechnics | Fireworks display company | 453998 | smallBusiness | FIN DOCS PEOPLE +fireworkShows | `business.project`, `common.compliance` | show, permit | P2 | not looked up | 3 |
| backlineRental | Backline rental | 532490 | smallBusiness | FIN INV CRM +backlineOrders | `common.asset`, `business.order` | order, stage | P1 | not looked up | 3 |
| geodeShop | Geode and fossil shop | 453998 | soleProprietor smallBusiness | FIN INV POS +specimenSales | `industry.retail.pointOfSale`, `business.inventory` | specimen, sale | P0 | not looked up | 3 |
| lumberBroker | Lumber broker | 423310 | soleProprietor smallBusiness | FIN CRM DOCS +lumberOrders | `business.order`, `business.customerRelationship` | mill, order | P1 | not looked up | 3 |
| fertilizerDealer | Farm fertilizer dealer | 424910 | smallBusiness | FIN INV CRM +fertilizerOrders | `business.order`, `business.inventory` | order, application | P1 | not looked up | 3 |
| irrigationDealer | Farm irrigation dealer | 423820 | smallBusiness | FIN INV CRM WORK +pivotService | `business.order`, `business.workEffort` | pivot, service call | P1 | not looked up | 3 |
| cattleBuyer | Cattle order buyer | 424520 | soleProprietor smallBusiness | FIN CRM DOCS +cattleOrders | `business.order`, `business.product` | order, load | P1 | not looked up | 3 |
| fuelHauler | Fuel tanker carrier | 484220 | smallBusiness | FIN ASSET PEOPLE DOCS +fuelDrops | `business.order`, `common.compliance` | load, delivery | P2 | not looked up | 3 |
| chassisPool | Container chassis pool | 532411 | smallBusiness | FIN ASSET +chassisBoard | `common.asset`, `business.order` | chassis, rental | P1 | not looked up | 3 |
| containerDepot | Empty container depot | 493190 | smallBusiness | FIN ASSET DOCS +depotGate | `common.asset`, `business.order` | container, gate move | P1 | not looked up | 3 |
| truckWash | Truck wash | 811192 | smallBusiness | FIN POS +truckWashes | `industry.retail.pointOfSale`, `business.order` | wash, fleet account | P0 | not looked up | 3 |
| waterVending | Water vending machine operator | 454210 | soleProprietor smallBusiness | FIN ASSET DOCS +vendingWater | `common.asset`, `science.measurement` | machine, service visit | P1 | not looked up | 3 |
| watchDealer | Pre-owned watch dealer | 448310 | soleProprietor smallBusiness | FIN INV POS DOCS +watchStock | `business.inventory`, `business.order` | watch, sale | P1 | not looked up | 3 |
| sneakerReseller | Sneaker reseller | 448210 | soleProprietor smallBusiness | FIN INV POS +sneakerStock | `business.inventory`, `business.order` | pair, sale | P0 | not looked up | 3 |
| mastectomyBoutique | Mastectomy and post-surgery boutique | 446199 | soleProprietor smallBusiness | FIN INV BOOK POS DOCS +postSurgeryFittings | `business.order`, `business.customerRelationship` | fitting, claim | P1 | not looked up | 3 |
| listBroker | Mailing list broker | 425120 | soleProprietor smallBusiness | FIN CRM +listOrders | `business.order`, `common.agreement` | list, order | P1 | not looked up | 3 |
| terrariumMaker | Terrarium shop | 453998 | soleProprietor smallBusiness | FIN INV BOOK POS +terrariumWorkshops | `business.product`, `business.order` | workshop, sale | P0 | not looked up | 3 |
| mapDealer | Antique map dealer | 453310 | soleProprietor smallBusiness | FIN INV SHOP DOCS +mapStock | `business.inventory`, `business.order` | map, sale | P0 | not looked up | 3 |
| stationeryStore | Stationery store | 453210 | soleProprietor smallBusiness | FIN INV POS +stationeryStock | `business.inventory`, `business.order` | item, sale | P0 | not looked up | 3 |
| needlepointShop | Needlepoint shop | 451130 | soleProprietor smallBusiness | FIN INV POS +needlepointFinishing | `business.inventory`, `business.order` | canvas, finishing | P0 | not looked up | 3 |
| pipeShop | Pipe tobacconist | 453991 | soleProprietor smallBusiness | FIN INV POS +tobacconistBlends | `business.inventory`, `industry.retail.pointOfSale` | blend, sale | P1 | not looked up | 3 |
| petBakery | Dog bakery | 445291 | soleProprietor smallBusiness | FIN INV POS +dogBakeryCase | `business.product`, `business.order` | treat, cake order | P0 | not looked up | 3 |
| restaurantSupply | Restaurant equipment dealer | 423440 | smallBusiness | FIN INV CRM +restaurantEquipment | `business.order`, `business.inventory` | quote, delivery | P1 | not looked up | 3 |
| weldingSupply | Welding and gas supply | 424690 | smallBusiness | FIN INV CRM +cylinderRentals | `common.asset`, `business.order` | cylinder, delivery | P1 | not looked up | 3 |
| signSupply | Sign supply distributor | 423990 | smallBusiness | FIN INV CRM +signSupplyOrders | `business.inventory`, `business.order` | roll, order | P0 | not looked up | 3 |
| aircraftDetailing | Aircraft detailing | 488190 | soleProprietor smallBusiness | FIN CRM WORK +aircraftDetailJobs | `business.workEffort` | aircraft, job | P0 | not looked up | 3 |
| pedalPub | Pedal pub tours | 487110 | smallBusiness | FIN BOOK DOCS +pedalTours | `industry.hospitality.reservation`, `business.order` | tour, waiver | P1 | not looked up | 3 |
| weddingCarHire | Vintage wedding car hire | 485320 | soleProprietor smallBusiness | FIN BOOK +weddingCars | `industry.hospitality.reservation`, `common.asset` | car, booking | P0 | not looked up | 3 |
| antlerBuyer | Shed antler buyer | 424590 | soleProprietor smallBusiness | FIN INV +antlerLots | `business.inventory`, `business.order` | lot, purchase | P0 | not looked up | 3 |
| furBuyer | Raw fur buyer | 424590 | soleProprietor smallBusiness | FIN INV +peltLots | `business.inventory`, `business.order` | pelt, lot | P0 | not looked up | 3 |
| returnPallets | Returns pallet reseller | 423990 | soleProprietor smallBusiness | FIN INV +returnLots | `business.inventory`, `business.order` | pallet, order | P0 | not looked up | 3 |
| closeoutStore | Bin store | 452319 | soleProprietor smallBusiness | FIN INV POS +binStoreDays | `business.inventory`, `industry.retail.pointOfSale` | pallet, sale | P0 | not looked up | 3 |
| metaphysical | Metaphysical shop | 453998 | soleProprietor smallBusiness | FIN INV POS BOOK +crystalStock | `business.inventory`, `business.order` | stock, reading | P0 | not looked up | 3 |
| transload | Rail transload terminal | 488210 | smallBusiness | FIN CRM +transloadCars | `business.order`, `common.asset` | railcar, move | P1 | not looked up | 3 |
| ftz | Foreign trade zone operator | 493190 | smallBusiness | FIN INV DOCS +zoneAdmissions | `business.inventory`, `common.compliance` | admission, withdrawal | P2 | not looked up | 3 |
| lineHandlers | Ship line handling service | 488320 | smallBusiness | FIN CRM PEOPLE +lineCalls | `business.workEffort` | ship call, crew | P0 | not looked up | 3 |
| bearingDistributor | Bearing and power transmission distributor | 423840 | smallBusiness | FIN INV CRM +bearingCounter | `business.inventory`, `business.order` | part, order | P0 | not looked up | 3 |
| truckAccessories | Truck accessories shop | 441330 | soleProprietor smallBusiness | FIN INV POS WORK +truckUpfits | `business.order`, `business.workEffort` | install, part | P0 | not looked up | 3 |
| autoTint | Window tint and paint protection shop | 811121 | soleProprietor smallBusiness | FIN BOOK POS +tintBookings | `business.order` | vehicle, booking | P0 | not looked up | 3 |
| trailerHitch | Hitch and trailer repair shop | 811198 | soleProprietor smallBusiness | FIN INV CRM WORK +hitchJobs | `business.workEffort` | trailer, job | P0 | not looked up | 3 |
| workBootTruck | Mobile work boot truck | 448210 | soleProprietor smallBusiness | FIN INV POS +bootTruckStops | `industry.retail.pointOfSale`, `business.inventory` | stop, sale | P0 | not looked up | 3 |
| waterTruck | Construction water truck service | 484220 | smallBusiness | FIN CRM ASSET +waterTruckLoads | `business.workEffort`, `common.asset` | truck, load | P0 | not looked up | 3 |
| safeMover | Safe and heavy equipment mover | 484210 | smallBusiness | FIN CRM WORK +safeMoves | `business.order` | move, crew | P0 | not looked up | 3 |
| mortuaryTransport | Mortuary transport service | 485991 | smallBusiness | FIN CRM +removalCalls | `business.workEffort` | removal, call | P1 | not looked up | 3 |
| truckDispatcher | Truck dispatch service | 488510 | soleProprietor smallBusiness | FIN CRM +dispatchLoads | `business.order` | load, carrier | P0 | not looked up | 3 |
| nuclearPharmacy | Nuclear pharmacy | 446110 | smallBusiness | FIN INV DOCS +radioDoses | `business.order`, `common.compliance` | dose, delivery | P2 | not looked up | 3 |
| ltcPharmacy | Long-term care pharmacy | 446110 | smallBusiness | FIN INV DOCS +facilityOrders | `business.order`, `business.workEffort` | resident, order | P2 | not looked up | 3 |
| specialtyPharmacy | Specialty pharmacy | 446110 | smallBusiness | FIN INV DOCS +specialtyReferrals | `business.order`, `business.workEffort` | patient, referral | P2 | not looked up | 3 |
| wastewaterOperator | Contract wastewater operator | 221320 | smallBusiness | FIN DOCS +plantReadings | `common.compliance`, `science.measurement` | plant, reading | P1 | not looked up | 3 |
| biosolids | Biosolids land application contractor | 562219 | smallBusiness | FIN CRM DOCS +biosolidsLoads | `common.compliance`, `business.workEffort` | field, load | P1 | not looked up | 3 |
| transferStation | Waste transfer station | 562111 | smallBusiness | FIN DOCS +transferLoads | `business.order`, `business.workEffort` | load, haul out | P0 | not looked up | 3 |
| mrf | Materials recovery facility | 562920 | smallBusiness | FIN INV +mrfBales | `business.inventory` | load, bale | P0 | not looked up | 3 |
| glassRecycler | Glass recycler | 562920 | smallBusiness | FIN INV +culletLoads | `business.inventory`, `business.order` | load, cullet | P0 | not looked up | 3 |
| batteryRecycler | Battery recycler | 562920 | smallBusiness | FIN INV DOCS +batteryPickups | `business.inventory`, `common.compliance` | pickup, shipment | P1 | not looked up | 3 |
| solventRecycler | Solvent recycler | 562211 | smallBusiness | FIN INV DOCS +solventDrums | `business.order`, `common.compliance` | drum, manifest | P1 | not looked up | 3 |
| copierDealer | Copier dealer | 423420 | smallBusiness | FIN INV CRM +copierLeases | `common.agreement`, `common.asset` | machine, meter read | P0 | not looked up | 3 |
| twoWayRadio | Two-way radio dealer | 423690 | smallBusiness | FIN INV CRM +radioFleets | `business.order`, `common.asset` | radio, programming | P0 | not looked up | 3 |
| laundryEquipment | Commercial laundry equipment dealer | 423850 | smallBusiness | FIN INV CRM +laundryInstalls | `business.order`, `common.asset` | machine, install | P0 | not looked up | 3 |
| posDealer | Point of sale dealer | 423430 | smallBusiness | FIN INV CRM +posInstalls | `business.order`, `common.asset` | site, install | P0 | not looked up | 3 |
| aircraftParts | Used aircraft parts dealer | 423860 | smallBusiness | FIN INV DOCS +partsTrace | `business.inventory`, `common.document` | part, trace | P1 | not looked up | 3 |
| wildBirdStore | Wild bird supply store | 453910 | soleProprietor smallBusiness | FIN INV POS +birdStoreSales | `industry.retail.pointOfSale`, `business.inventory` | product, sale | P0 | not looked up | 3 |
| yachtProvisioning | Yacht provisioning service | 424490 | soleProprietor smallBusiness | FIN CRM +provisionOrders | `business.order` | order, delivery | P0 | not looked up | 3 |
| charterBroker | Private jet charter broker | 488190 | smallBusiness | FIN CRM +charterTrips | `business.order` | trip, quote | P0 | not looked up | 3 |
| grainInspection | Official grain inspection agency | 488999 | smallBusiness | FIN DOCS +grainGrades | `science.measurement`, `common.document` | sample, certificate | P1 | not looked up | 3 |
| safetySupplyDistributor | Safety supply distributor | 423990 | smallBusiness | FIN INV CRM +safetyOrders | `business.order`, `business.inventory` | account, order | P0 | not looked up | 3 |
| churchSupplyStore | Church supply store | 453998 | soleProprietor smallBusiness | FIN INV POS +churchSupplies | `industry.retail.pointOfSale`, `business.inventory` | item, order | P0 | not looked up | 3 |
| mailOrderPharmacy | Mail order pharmacy | 446110 | smallBusiness | FIN INV DOCS +rxShipments | `business.order` | prescription, shipment | P2 | not looked up | 3 |
| officeFurnitureDealer | Office furniture dealer | 423210 | smallBusiness | FIN INV CRM +furnitureProjects | `business.order` | project, order | P0 | not looked up | 3 |
| nvocc | Ocean freight consolidator | 488510 | smallBusiness | FIN CRM DOCS +oceanBookings | `business.order`, `common.document` | booking, container | P1 | not looked up | 3 |
| groundHandler | Airport ground handler | 488119 | smallBusiness | FIN PEOPLE +groundTurns | `business.workEffort` | flight, turn | P1 | not looked up | 3 |
| aircraftDeicing | Aircraft deicing service | 488119 | smallBusiness | FIN DOCS +deiceLog | `business.workEffort`, `common.compliance` | aircraft, treatment | P1 | not looked up | 3 |
| shipRepairYard | Ship repair yard | 336611 | smallBusiness | FIN CRM WORK +vesselRepairs | `business.project` | vessel, work item | P1 | not looked up | 3 |
| officeRelocation | Office relocation company | 484210 | smallBusiness | FIN CRM +officeMoves | `business.project` | move, floor | P0 | not looked up | 3 |
| reverseLogistics | Returns processing center | 493190 | smallBusiness | FIN INV +returnsDesk | `business.inventory`, `business.order` | return, grade | P0 | not looked up | 3 |
| inventoryLiquidator | Inventory liquidator | 423990 | smallBusiness | FIN INV CRM +liquidationLots | `business.inventory`, `business.order` | lot, buyer | P0 | not looked up | 3 |
| cookingOilCollector | Used cooking oil collector | 562119 | soleProprietor smallBusiness | FIN CRM +fryerOilPickups | `business.workEffort` | restaurant, pickup | P0 | not looked up | 3 |
| offRoadShop | Off-road outfitter | 441310 | soleProprietor smallBusiness | FIN INV CRM WORK +offRoadBuilds | `business.order`, `business.workEffort` | vehicle, build | P0 | not looked up | 3 |
| halloweenStore | Seasonal Halloween store | 453998 | soleProprietor smallBusiness | FIN INV POS +seasonalSales | `industry.retail.pointOfSale`, `business.inventory` | item, sale | P0 | not looked up | 3 |
| generalStore | Rural general store | 452319 | soleProprietor smallBusiness | FIN INV POS +generalSales | `industry.retail.pointOfSale`, `business.inventory` | item, sale | P0 | not looked up | 3 |
| productionTrailers | Production trailer rental | 532120 | smallBusiness | FIN CRM +trailerBookings | `common.agreement`, `common.asset` | trailer, booking | P0 | not looked up | 3 |
| pictureCars | Picture car supplier | 532111 | soleProprietor smallBusiness | FIN CRM +pictureCarBookings | `business.order`, `common.asset` | car, booking | P0 | not looked up | 3 |
| oversizePermits | Oversize load permit service | 488510 | smallBusiness | FIN CRM DOCS +oversizePermitLoads | `common.compliance`, `business.order` | load, permit | P1 | not looked up | 3 |
| fuelCardProvider | Fleet fuel card provider | 522320 | smallBusiness | FIN DOCS +fuelCards | `common.agreement` | card, transaction | P2 | not looked up | 3 |
| telematicsProvider | Fleet telematics provider | 517919 | smallBusiness | FIN SUBS DESK +telematicsAlerts | `business.subscription`, `common.asset` | vehicle, alert | P0 | not looked up | 3 |
| suspensionShop | Truck spring and suspension shop | 811118 | soleProprietor smallBusiness | FIN INV CRM WORK +springRepairs | `business.workEffort` | truck, repair | P0 | not looked up | 3 |
| boatDetailing | Boat detailing service | 811192 | soleProprietor smallBusiness | FIN CRM +boatDetails | `business.workEffort` | boat, detail | P0 | not looked up | 3 |
| storageAuctioneer | Storage unit auction service | 561990 | smallBusiness | FIN CRM +unitAuctions | `business.order` | unit, bid | P0 | not looked up | 3 |
| cuttingToolDistributor | Cutting tool distributor | 423830 | smallBusiness | FIN INV CRM +toolOrders | `business.order`, `business.inventory` | account, order | P0 | not looked up | 3 |
| containerDistributor | Industrial container distributor | 423840 | smallBusiness | FIN INV CRM +containerOrders | `business.order`, `business.inventory` | container, order | P0 | not looked up | 3 |
| dentalSupplyDistributor | Dental supply distributor | 423450 | smallBusiness | FIN INV CRM +dentalOrders | `business.order` | office, order | P0 | not looked up | 3 |
| diamondDealer | Wholesale diamond dealer | 423940 | smallBusiness | FIN INV CRM +diamondMemos | `business.inventory`, `business.order` | stone, memo | P1 | not looked up | 3 |
| sneakerResale | Sneaker resale shop | 448210 | soleProprietor smallBusiness | FIN INV POS SHOP +sneakerResales | `industry.retail.pointOfSale`, `business.inventory` | pair, sale | P0 | not looked up | 3 |
| sourcingAgent | Overseas sourcing agent | 425120 | smallBusiness | FIN CRM DOCS +sourcingOrders | `business.order` | product, factory | P0 | not looked up | 3 |
| preshipmentInspection | Pre-shipment inspection company | 541380 | smallBusiness | FIN CRM DOCS +shipmentInspections | `common.compliance` | order, inspection | P1 | not looked up | 3 |
| airportParking | Off-airport parking lot | 812930 | smallBusiness | FIN BOOK POS +parkingStays | `industry.hospitality.reservation` | car, stay | P0 | not looked up | 3 |
| employeeShuttle | Employee shuttle operator | 485999 | smallBusiness | FIN PEOPLE +employeeShuttleRuns | `business.workEffort`, `common.agreement` | route, run | P0 | not looked up | 3 |
| vanpool | Vanpool program | 485999 | nonProfit | FIN SUBS +vanpoolRiders | `business.subscription`, `common.asset` | van, rider | P0 | not looked up | 3 |
| carShare | Car sharing host fleet | 532111 | soleProprietor smallBusiness | FIN BOOK +carTrips | `industry.hospitality.reservation`, `common.asset` | car, trip | P0 | not looked up | 3 |
| motorcycleRental | Motorcycle rental | 532111 | soleProprietor smallBusiness | FIN BOOK +bikeRentals | `industry.hospitality.reservation`, `common.asset` | bike, rental | P0 | not looked up | 3 |
| exoticCarRental | Exotic car rental | 532111 | soleProprietor smallBusiness | FIN BOOK DOCS +exoticRentals | `industry.hospitality.reservation`, `common.asset` | car, rental | P0 | not looked up | 3 |
| designatedDriver | Designated driver service | 485990 | soleProprietor smallBusiness | FIN BOOK +driveHomes | `business.order` | ride, driver | P0 | not looked up | 3 |
| produceBroker | Produce broker | 424480 | smallBusiness | FIN CRM DOCS +produceLots | `business.order`, `business.shipment` | lot, grower | P1 | not looked up | 3 |
| batteryStore | Battery and bulb store | 449210 | smallBusiness | FIN POS INV +batteryCores | `business.inventory`, `industry.retail.pointOfSale` | core, recycling drum | P0 | not looked up | 3 |
| wheelchairVanDealer | Wheelchair van dealer | 441110 | smallBusiness | FIN CRM INV DOCS +vanFittings | `business.inventory`, `business.customerRelationship` | conversion, fitting | P1 | not looked up | 3 |
| autoTransporter | Car carrier | 484230 | smallBusiness | FIN CRM DOCS +carLoads | `business.shipment` | vehicle, condition | P1 | not looked up | 3 |
| craneGameRoute | Crane game route operator | 713120 | smallBusiness | FIN WORK INV +clawMachines | `common.asset` | machine, collection | P0 | not looked up | 3 |
| aerialTramway | Aerial tramway | 487990 | smallBusiness | FIN POS DOCS +tramCabins | `industry.travel.route`, `common.asset` | cabin, rope inspection | P1 | not looked up | 3 |
| medPackPharmacy | Medication packaging pharmacy | 456110 | smallBusiness | FIN DOCS SUBS +medPouches | `business.order`, `personal.health` | pouch, pass time | P1 | not looked up | 3 |
| vetPharmacy | Veterinary pharmacy | 456110 | smallBusiness | FIN SHOP DOCS +petScripts | `business.order`, `personal.pets` | prescription, vet approval | P1 | not looked up | 3 |
| religiousBookstore | Religious bookstore | 451211 | smallBusiness | FIN POS INV +churchOrders | `business.inventory`, `industry.retail.pointOfSale` | title, church account | P0 | not looked up | 3 |
| abrasivesDistributor | Abrasives distributor | 423840 | smallBusiness | FIN INV CRM +abrasiveOrders | `business.inventory`, `business.order` | grit, belt size | P0 | not looked up | 3 |
| hydrogenStation | Hydrogen fueling station | 457110 | smallBusiness | FIN POS +hydrogenFills | `common.asset` | dispenser, fill | P1 | not looked up | 3 |

## Industry apps

Screen status: `has:` names a component part in `statenet/seed/4/component/`; `pattern:` names a screen type a new
universal pattern from screens.md would build; `missing` means neither fits.

### +freshDepartment
Perishables: receiving with lot and use-by date, scale items (PLU) and labels, production plans for deli and bakery
from recipe yields, shrink and waste entries, markdowns near expiry, temperature readings through LOG. Users:
groceryStore, florist, convenienceStore (food service), `groceryCoop`.

Screens:
- department overview — overview — pattern: overview
- scale items — list report — has: `universal.screen.recordTable` over `business.product.product`
- price and date labels — document view — has: `common.asset.labelPrint` (needs a product label variant)
- production plan — transaction entry — pattern: transaction entry
- shrink and waste entry — mobile task — pattern: mobile task
- expiring stock — worklist — pattern: worklist
- markdowns — create and edit form — has: `business.pricing.promotionEditor`

Models: `business.product.product`, `business.inventory.movement`, `business.pricing.promotion`; missing
*`business.inventory.inventoryLot`*, *scaleItem*, *shrinkEntry*, *recipe* (business scope; `personal.recipes.recipe`
is household), *productionBatch*.

### +fuelSite
Fuel at a convenience store: tanks, daily stick or gauge readings, deliveries checked against the bill of lading, pump
price changes, wetstock reconciliation (book against measured, variance), tank tests logged through LOG. Users:
convenienceStore.

Screens:
- tanks — overview — pattern: overview
- tank reading — mobile task — pattern: mobile task
- fuel deliveries — list report — pattern: list report
- price change — transaction entry — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- wetstock reconciliation — reconciliation — pattern: reconciliation
- variance by day — analytical list — pattern: analytical list

Models: `common.asset.asset` (tank), `business.inventory.movement`; missing *fuelTank*, *tankReading*, *fuelDelivery*,
*pumpPrice*, *wetstockDay*.

### +pharmacyDispensing
Prescription intake (e-prescription or paper), data entry, drug utilization review, PDMP and prescriber checks, fill,
pharmacist verification, claim adjudication with prior authorizations and rejections, transfers, pickup with
counselling and signature, refills and reminders. Users: pharmacy. Overlaps
`+claimsBilling` and `+patientChart` in catalog-sectors-56-62.md.

Screens:
- prescription queue — worklist — pattern: worklist
- patient profile — object page — has: `industry.healthcare.patient.patientChart`
- fill entry — transaction entry — pattern: transaction entry
- pharmacist verification — worklist — has: `universal.rule.approvalInbox`
- will-call pickup — point of sale register — pattern: register
- claims — list report — has: `industry.healthcare.claim.claimList`
- refill due — calendar — pattern: calendar
- drug utilization review (interactions, allergies, duplicates, dose) — worklist — has: `universal.composed.drugReview`
- PDMP lookup before a controlled fill — object page — pattern: object page
- prescriber check (DEA, NPI) — object page — pattern: object page
- prior authorizations — worklist — pattern: worklist
- rejected claims to resolve — worklist — pattern: worklist
- prescription transfers in and out — create and edit form — pattern: create and edit form
- counselling record — create and edit form — pattern: create and edit form

Models: `industry.healthcare.patient.patient`, `industry.healthcare.claim.claim`, `claimLine`; missing *prescription*,
*fill*, *drugProduct* (NDC), *counsellingRecord*, *drugReview*, *pdmpQuery*, *prescriber*, *priorAuthorization*,
*claimRejection*, *rxTransfer*.

### +rxControlled
The DEA records and the board of pharmacy: the Schedule II perpetual inventory, CSOS and Form 222 orders, the
biennial inventory, theft and loss reports, destruction through a reverse distributor, the pseudoephedrine logbook at
the counter, licences of pharmacists and technicians, and the board's inspection self-assessment. Users: pharmacy.
- Schedule II perpetual inventory — register — pattern: register
- CSOS and Form 222 orders — list report — pattern: list report
- biennial inventory — transaction entry — pattern: transaction entry
- theft or loss report (DEA 106) — wizard — pattern: wizard
- destruction through a reverse distributor — list report — pattern: list report
- pseudoephedrine logbook (CMEA) — register — has: `universal.composed.restrictedSaleLog`
- pharmacist and technician licences — list report — pattern: list report
- board inspection self-assessment — checklist — pattern: checklist

Models: `business.inventory`; missing *controlledSubstanceEntry*, *deaOrderForm*, *controlledInventory*,
*lossReport*, *destructionRecord*, *pseLogEntry*, *staffLicence*, *selfAssessment*.

### +rxReconciliation
Getting paid by the benefit managers: remittances (835) checked against claims, DIR fees, MAC underpayment appeals,
PBM audits and the payer contracts with their rates. Users: pharmacy.
- remittances against claims (835) — reconciliation — has: `universal.composed.reconciliationMatcher`
- DIR fees by payer — report — pattern: report
- underpaid claims and MAC appeals — worklist — pattern: worklist
- PBM audits — worklist — pattern: worklist
- payer contracts and rates — list report — pattern: list report

Models: `industry.healthcare.claim`; missing *payerPlan*, *remittance*, *dirFee*, *macAppeal*, *pbmAudit*,
*payerContract*.

### +drugSupply
Drugs from the wholesaler to the shelf: the daily order with cost and AWP from the price file, DSCSA transaction
records, suspect product quarantine, recalls, expired stock pulls and returns for credit. Users: pharmacy.
- daily wholesaler order — transaction entry — pattern: transaction entry
- drug price file (cost, AWP) — list report — pattern: list report
- DSCSA transaction records (T3) — list report — pattern: list report
- suspect product quarantine — worklist — pattern: worklist
- recalls — worklist — pattern: worklist
- expired stock pulls and returns for credit — list report — pattern: list report

Models: `business.procurement`, `business.inventory`; missing *drugPrice*, *dscsaTransaction*, *quarantineCase*,
*drugRecall*, *returnCredit*.

### +pharmacyServices
Care beyond the fill: immunizations with consent and state registry reports, medication therapy management,
medication synchronization, compounding with master formulas and batch records, and point-of-care tests. Users:
pharmacy.
- immunization with consent — transaction entry — pattern: transaction entry
- state immunization registry reports — list report — pattern: list report
- medication therapy management — object page — pattern: object page
- medication synchronization — calendar — pattern: calendar
- compounding master formulas — list report — pattern: list report
- compounding batch record (USP 795, 797) — transaction entry — has: `universal.composed.batchRecord`
- point-of-care tests — list report — pattern: list report

Models: `personal.health` (immunization); missing *immunizationConsent*, *registryReport*, *mtmReview*,
*medSyncPlan*, *masterFormula*, *compoundBatch*, *pointOfCareTest*.

### +rxPortal
The patient's side and beyond the counter: refill requests online or by text, auto-refill enrolment, delivery with
a signature on arrival, and blister packs and cycle fills for long-term care facilities with their billing. Users:
pharmacy.
- request a refill — create and edit form — pattern: create and edit form
- auto-refill enrolment — settings — pattern: settings
- deliveries on a route — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- signature on delivery — mobile task — pattern: mobile task
- care home cycle fills and blister packs — kanban — pattern: kanban
- care home billing — list report — pattern: list report

Models: `business.shipment`; missing *refillRequest*, *autoRefill*, *rxDelivery*, *facilityCycleFill*.

### +repairTicket
A customer's item taken in for repair: intake with serial, condition and photos; estimate and authorisation; parts;
bench work and time; status messages; pickup with payment; warranty. Users: jewelryStore, electronicsStore,
sportingGoods, vehicleDealer (service), marina, hardwareStore (small engines, screens, sharpening), musicStore (band instruments),
firearmsDealer (gunsmithing), `shoeWatchRepair`. It is the small
form of `+repairOrders` (catalog-sectors-71-92.md) and the auto repair "shop floor" of businesses.md; a merge should
decide whether auto repair's repair order is a subtype.

Screens:
- intake — wizard — has: `universal.composed.wizard`
- tickets by status — kanban — has: `business.workEffort.taskBoard`
- ticket — object page — pattern: object page
- estimate and approval — document view — has: `common.agreement.signaturePanel`
- bench queue — worklist — pattern: worklist
- condition photos — card list — has: `common.media.uploader`
- customer status — activity view — has: `business.order.orderTimeline`

Models: `business.workEffort.workEffort`, `timeEntry`, `business.invoice.invoice`, `business.order.order`; missing
*repairTicket*, *repairItem* (customer-owned, with serial), *authorization*, *warrantyClaim*.

### +usedGoods
Goods bought from the public and goods taken on consignment: seller identity and hold periods for secondhand dealer
laws, police report exports, consignment intake with splits, aging markdown schedules, consignor payouts and statements.
Users: thriftConsignment, jewelryStore, electronicsStore, sportingGoods, musicStore, firearmsDealer, `pawnShop`. Pawn lending is sector 52.

Screens:
- buy counter — transaction entry — pattern: transaction entry
- seller — object page — has: `common.party.personProfile`
- items on hold — worklist — pattern: worklist
- consignors — list report — has: `common.party.directory`
- consignment intake — transaction entry — pattern: transaction entry
- markdown schedule — create and edit form — has: `business.pricing.promotionEditor`
- payout run — wizard — has: `universal.screen.recordTotals` over `business.payment.payout`
- police report export — import and mapping — has: `universal.collection.importExport`

Models: `common.party.party`, `business.payment.payout`, `business.product.product`; missing *purchaseFromPublic*,
*sellerIdRecord* (sensitive), *holdPeriod*, *consignor*, *consignmentItem*, *consignmentSplit*, *consignorStatement*.

### +vehicleSales
Selling vehicles, boats and powersports units: units in stock by VIN or hull number with reconditioning costs, pricing,
deals (price, trade-in, fees, taxes, financing), add-on products, signed documents, title and registration tasks,
floor plan payoffs, the FTC buyer's guide. Users: vehicleDealer.

Screens:
- units — card list — has: `business.product.catalogGrid`
- unit — object page — pattern: object page
- deal desk — transaction entry — has: `universal.composed.dealWorksheet`
- F&I menu of add-on products — card list — pattern: object page
- payment calculator — create and edit form — has: `business.pricing.priceSimulator`
- deals by stage — kanban — has: `business.customerRelationship.pipelineBoard`
- deal documents — document view — has: `common.agreement.signaturePanel`
- title and registration — task list — pattern: task list
- floor plan — reconciliation — pattern: reconciliation

Models: `business.customerRelationship.opportunity`, `common.agreement.agreement`, `business.invoice.invoice`;
`industry.travel.carrier.vehicle` is a carrier's fleet vehicle and does not fit a retail unit. Missing *vehicleUnit*,
*reconditioningCost*, *deal*, *tradeIn*, *addOnProduct*, *titleTask*, *floorPlanLine*, *creditApplication* (sensitive).

### +partsLookup
Finding a part by year, make, model and engine or by VIN: fitment, interchange, stock across stores and suppliers,
quotes, core charges. Users: autoPartsStore, vehicleDealer, and the auto repair shop of businesses.md.

Screens:
- vehicle selector — create and edit form — has: `universal.collection.form`
- parts found — card list — has: `business.product.catalogGrid`
- part with fitment — object page — has: `business.product.productPage`
- stock by location — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- supplier prices — list report — has: `universal.screen.recordChart` over `business.procurement.quote`
- cores — list report — has: `universal.screen.recordTable` over `business.inventory.movement`

Models: `business.product.product`, `business.procurement.supplierProduct`; missing *vehicleApplication* (fitment),
*interchange*, *coreCharge*, *customerVehicle* (the `industry.automotive` vehicle of businesses.md).

### +firearmsBook
The acquisition and disposition record, tracking of each transfer's ATF Form 4473 and background check result,
multiple-sale reports, holds and inventory reconciliation. It tracks the process; the form itself stays the
regulator's (whether an electronic 4473 needs approval is unverified). Users: sportingGoods, firearmsDealer, `pawnShop`.

Screens:
- acquisition and disposition book — list report — pattern: list report
- firearm — object page — pattern: object page
- transfer — wizard — has: `universal.composed.wizard`
- pending checks — worklist — pattern: worklist
- book against stock — reconciliation — pattern: reconciliation

Models: `business.inventory.movement`; missing *firearm* (serial), *firearmAcquisition*, *firearmDisposition*,
*firearmTransfer* (sensitive), *backgroundCheckResult*.

### +channelListings
One product list published to marketplaces and other storefronts, stock synced with buffers, marketplace orders taken
in, fees and settlements reconciled to the ledger, account health on each marketplace, repricing, marketplace ad spend
and reimbursement claims for lost stock. Users: onlineStore, clothingBoutique, thriftConsignment,
consumerGoodsWholesaler, warehouse3pl (client channels), retailShop as an option, `apparelMaker`, `smallBatchMaker`, `pawnShop`, `mapleHoneyProducer`.

Screens:
- listings — list report — has: `universal.screen.recordTable` over `business.product.product`
- listing per channel — object page — pattern: object page
- channel connections — list report — has: `universal.screen.recordTable` over `industry.software.connection.connection`
- marketplace orders — kanban — has: `business.order.ordersBoard`
- settlement — reconciliation — pattern: reconciliation
- sales by channel — analytical list — pattern: analytical list
- account health (defects, late shipments, cancellations) — dashboard — pattern: dashboard
- repricing rules — list report — pattern: list report
- marketplace ad spend and ACoS — report — pattern: report
- marketplace fees by order — list report — pattern: list report
- reimbursement claims for lost or damaged stock — worklist — pattern: worklist

Models: `business.product.product`, `variant`, `business.order.order`, `business.payment.payout`,
`industry.retail.storefront.storeChannel`; missing *channelListing*, *channelOrderRef*, *settlement*, *settlementLine*
(fee), *stockBuffer*, *accountHealth*, *repricingRule*, *adSpend*, *reimbursementClaim*.

### +parcelShipping
Getting parcels out and stock to outside warehouses: shipping labels with rates compared across carriers, batch label
printing, packing slips, and inbound shipments to a 3PL or marketplace fulfilment warehouse with the stock held there.
Users: onlineStore, `subscriptionBox`.
- buy a label with rates compared — transaction entry — pattern: transaction entry
- batch labels for the day's orders — worklist — pattern: worklist
- packing slip — document view — pattern: document view
- inbound shipments to a 3PL or marketplace warehouse — list report — pattern: list report
- stock held at outside warehouses — list report — pattern: list report

Models: `business.shipment`; missing *shippingLabel*, *carrierRate*, *packingSlip*, *inboundShipment*,
*outsideStock*.

### +returnsDisputes
What comes back and what is disputed: a return portal with a prepaid label, inspection and disposition, refund,
exchange or store credit, return reasons by product, fraud review of risky orders, and chargeback disputes with their
evidence. Users: onlineStore, `marketplaceOperator`, `subscriptionBox`.
- return portal with a prepaid label — wizard — pattern: wizard
- inspect and dispose (restock, refurbish, write off) — mobile task — pattern: mobile task
- refund, exchange or store credit — transaction entry — pattern: transaction entry
- return reasons by product — analytical list — pattern: analytical list
- risky orders to review — worklist — pattern: worklist
- chargeback disputes with evidence — object page — pattern: object page

Models: `business.order`, `business.payment`; missing *returnLabel*, *returnInspection*, *storeCredit*, *fraudReview*,
*chargeback*.

### +ecomProfit
What each order earned and what is owed: settlements matched to bank deposits, profit per order and SKU after product
cost, shipping, fees and ad spend, landed cost of imported stock, sales tax nexus by state with what marketplaces
collect, and payouts in other currencies. Users: onlineStore.
- settlements matched to deposits — reconciliation — pattern: reconciliation
- profit per order and SKU — analytical list — pattern: analytical list
- landed cost of imported stock — transaction entry — pattern: transaction entry
- sales tax nexus by state — map — pattern: map
- marketplace facilitator collections — report — pattern: report
- payouts by currency — list report — pattern: list report

Models: `business.accounting`, `business.payment.payout`; missing *orderProfit*, *landedCost*, *nexusThreshold*,
*facilitatorCollection*, *fxPayout*.

### +productContent
The catalogue's content: product information to complete per channel, bundles, preorders and backorders, review and
question moderation, gift cards and store credit, and search merchandising. Users: onlineStore, `marketplaceOperator`.
- product readiness by channel (attributes, images, SEO) — worklist — pattern: worklist
- bundles — list report — pattern: list report
- preorders and backorders — list report — pattern: list report
- reviews and questions to moderate — worklist — pattern: worklist
- gift cards and store credit — list report — pattern: list report
- search merchandising (boosts, synonyms, pins) — settings — pattern: settings

Models: `business.product`; missing *productAttribute*, *productReadiness*, *bundle*, *preorder*, *productReview*,
*giftCard*, *searchRule*.

### +demandPlanning
Buying ahead of demand: a forecast by SKU with supplier lead times and minimum order quantities, purchase orders and
containers in transit from overseas, and stockout and overstock by weeks of cover. Users: onlineStore,
`importExportTrader`, `subscriptionBox`.
- forecast by SKU — analytical list — pattern: analytical list
- suggested orders with lead times and MOQs — worklist — pattern: worklist
- containers in transit — list report — pattern: list report
- stockout and overstock by weeks of cover — report — pattern: report

Models: `business.procurement`, `business.inventory`; missing *demandForecast*, *supplierLeadTime*, *container*,
*coverReport*.

### +metalsPricing
Selling steel by weight: items stocked in pieces and bundles and sold by the foot, pound or hundredweight, with
theoretical and actual weights, prices built from base plus extras for grade, size, finish and cutting, the monthly
mill and alloy surcharges, and quotes that hold for days. Users: steelServiceCenter.
- metal items (grade, shape, size, weight per foot) — list report — pattern: list report
- order line in pieces, feet and weight — transaction entry — pattern: transaction entry
- base prices and extras — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- monthly mill and alloy surcharges — list report — pattern: list report
- quotes with a hold date — list report — pattern: list report
- theoretical against actual weight — report — pattern: report

Models: `business.pricing` (priceList, priceComponent); missing *metalItem*, *unitConversion*, *priceExtra*,
*surcharge*, *quoteHold*.

### +metalProcessing
Cutting to size: processing work orders for saw cutting, shearing, burning, slitting and cut-to-length, the machine
schedule, nesting parts on plate, remnants with their sizes so drops get sold, and processing charges on the order.
Users: steelServiceCenter.
- processing work orders — kanban — pattern: kanban
- machine schedule — gantt — has: `universal.composed.ganttChart`
- nest parts on plate — drawing — has: `universal.composed.nestingSheet`
- remnants by size — list report — pattern: list report
- processing charges — list report — pattern: list report
- cut list at the saw — mobile task — pattern: mobile task

Models: `manufacturing.workCenter`; missing *processingOrder*, *machineSchedule*, *nest*, *remnant*,
*processingCharge*.

### +heatTrace
Where the metal came from: heat numbers from the mill receipt through cutting to the shipment, the mill test report
for each heat sent with the order, cert packets, and country of melt for Buy America and DFARS jobs. Users:
steelServiceCenter.
- heats — list report — pattern: list report
- heat trace from receipt to shipment — tree — has: `universal.composed.lotTrace`
- mill test reports — library — has: `universal.screen.recordTable` over `common.document.document`
- cert packet for an order — document view — pattern: document view
- country of melt by heat — report — pattern: report

Models: `common.document`; missing *heat*, *millTestReport*, *certPacket*.

### +millBuying
Buying from mills and selling scrap: mill orders with their rolling schedule, import tonnage with Section 232 and
tariff costs, price escalation clauses, and offcuts weighed and sold to scrap dealers. Users: steelServiceCenter.
- mill orders — list report — pattern: list report
- mill rolling schedule — calendar — pattern: calendar
- import tonnage and tariff costs — report — pattern: report
- price escalation clauses — list report — pattern: list report
- scrap sales by weight — transaction entry — pattern: transaction entry

Models: `business.procurement`; missing *millOrder*, *rollingSchedule*, *importTonnage*, *escalationClause*,
*scrapSale*.

### +flatbedLoads
Shipping steel: loads built by weight to the truck's capacity, bundle tags, the bill of lading with weights, scale
tickets, will-call pickups from the yard, and how a load is unloaded at the jobsite. Users: steelServiceCenter.
- build loads by weight — kanban — pattern: kanban
- bundle tags — document view — pattern: document view
- bill of lading with weights — document view — pattern: document view
- scale tickets — list report — pattern: list report
- will-call pickups — worklist — pattern: worklist
- deliveries on a map — map — has: `universal.screen.recordMap` over `business.shipment.shipment`

Models: `business.shipment`; missing *flatbedLoad*, *bundleTag*, *billOfLading*, *scaleTicket*, *unloadMethod*.

### +wholesaleOrders
The B2B order desk: customer price lists and contracts, credit limits and holds, orders by phone, rep or portal,
standing orders, backorders and substitutions, quotes, rebates, a customer reorder portal and statements. Users:
foodDistributor, durableGoodsDistributor, medicalSupplyDistributor, consumerGoodsWholesaler, importExportTrader,
steelServiceCenter, productManufacturer, buildingMaterialsDistributor, `apparelMaker`, `beerWineDistributor`, `chemicalDistributor`, `produceFarm`, `poultryFarm`, `greenhouseNursery`, `smallBatchMaker`, `aquacultureFarm`, `supplementMaker`, `beverageBottler`, `coffeeRoaster`, `itReseller`, `mapleHoneyProducer`, `jansanDistributor`.

Screens:
- order entry — transaction entry — pattern: transaction entry
- orders by status — kanban — has: `business.order.ordersBoard`
- customer account — object page — has: `business.customerRelationship.customerOverview`
- customer prices — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- credit holds — worklist — has: `universal.rule.approvalInbox`
- quotes — list report — pattern: list report
- backorders — list report — pattern: list report
- reorder portal — card list — has: `business.product.catalogGrid`
- statements — document view — has: `business.invoice.statement`

Models: `business.order.order`, `orderLine`, `business.pricing.priceList`, `priceComponent`, `priceQuote`,
`business.invoice.invoice`, `paymentTerm`, `business.customerRelationship.customer`; missing *creditLimit*,
*customerContract*, *standingOrder*, *backorder*, *substitution*, *rebateAgreement*.

### +warehouseOps
Receiving against orders and advance ship notices, putaway to bins, replenishment, pick waves, packing and shipping,
cycle counts, lots and serials on scanner screens; for a 3PL, client accounts with storage and handling charges.
Users: foodDistributor, durableGoodsDistributor, medicalSupplyDistributor, steelServiceCenter, productManufacturer,
buildingMaterialsDistributor, warehouse3pl,
onlineStore (larger), beerWineDistributor, chemicalDistributor, `importExportTrader`, `beverageBottler`, `itReseller`, `contractPackager`, `subscriptionBox`, `jansanDistributor`.

Screens:
- receiving — mobile task — pattern: mobile task
- warehouse floor — map view — has: `business.inventory.warehouseFloor`
- locations and bins — hierarchy view — has: `universal.screen.recordTree` over `common.place.place`
- pick and pack — list report — has: `business.shipment.pickPackList`
- pick by scan — mobile task — pattern: mobile task
- cycle count — reconciliation — has: `universal.screen.recordTable` over `business.inventory.stockCount`
- stock — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- movements — list report — has: `universal.screen.recordTable` over `business.inventory.movement`
- dock appointments — calendar — pattern: calendar
- client charges — list report — has: `business.invoice.invoicesList`

Models: `business.inventory.enterpriseInventoryItem` (place, bin, lot, serial), `movement`, `stockCount`,
`business.shipment.shipment`, `package`, `common.place.place`; missing *goodsReceipt*, *advanceShipNotice*,
*putawayTask*, *pickWave*, *pickTask*, *replenishmentRule*, *storageCharge*, *client* (3PL),
*`business.inventory.inventoryLot`*.

### +repCommissions
Principals and rep agreements with rates by product line and territory, orders booked, commission statements imported
from principals, expected against paid, payouts to sub-reps. Users: manufacturersRep, consumerGoodsWholesaler,
durableGoodsDistributor (outside reps). It overlaps *`business.payroll.commissionPlan`* of businesses.md, which pays
staff; this one is receivable from principals.

Screens:
- principals — list report — has: `common.party.directory`
- agreements — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- booked orders — kanban — has: `business.order.ordersBoard`
- statement import — import and mapping — has: `universal.collection.importExport`
- expected against paid — reconciliation — pattern: reconciliation
- sub-rep payouts — list report — has: `universal.screen.recordTotals` over `business.payment.payout`
- territories — map view — has: `universal.screen.recordMap` over `common.place.place`

Models: `common.agreement.agreement`, `agreementTerm`, `business.order.order`, `business.payment.payout`; missing
*commissionRate*, *commissionStatement*, *commissionLine*, *territory*.

### +tradeDocs
International shipments: commercial invoice, packing list, HS classification, origin, Incoterms, landed cost
allocation (duty, freight, insurance), hand-off to a customs broker, letters of credit, denied party screening, export
filings. Users: importExportTrader, consumerGoodsWholesaler, freightBroker (forwarders).

Screens:
- trade shipment — object page — pattern: object page
- commercial invoice and packing list — document view — has: `business.invoice.printableInvoice`
- HS codes — create and edit form — has: `universal.classification.codePicker`
- landed cost — transaction entry — pattern: transaction entry
- screening hits — worklist — pattern: worklist
- container tracking — activity view — has: `business.shipment.tracking`
- letter of credit documents — task list — pattern: task list

Models: `business.shipment.shipment`, `shipmentItem`, `business.invoice.invoice`, `common.agreement.agreement`,
`universal.classification.classification`, `universal.quantity.exchangeRate`; missing *tradeShipment*,
*hsClassification* (a reference set), *landedCostLine*, *customsEntry*, *letterOfCredit*, *screeningResult*.

### +dispatch
Ad hoc jobs (deliveries, pickups, tows, service runs) assigned to drivers and vehicles on a board and a map, ETAs, a
driver's phone screen with status, photos and signature proof of delivery, customer notices. Users: florist,
gardenCenter, furnitureStore, autoPartsStore, fuelDealer, foodDistributor, durableGoodsDistributor, truckingCompany,
courierDelivery, movingCompany, towingCompany, `junkRemoval`, `beerWineDistributor`, `chemicalDistributor`, `lumberYard`, `locksmith`, `jansanDistributor`. `+routeService` (catalog-sectors-56-62.md) covers recurring stops on
fixed routes; `+emsRun` reuses the same board.

Screens:
- dispatch board — kanban — has: `business.shipment.dispatchBoard`
- live map — map view — has: `universal.screen.recordMap` over `business.shipment.shipment`
- jobs on a map with a list — map view — pattern: map
- job — object page — pattern: object page
- driver's run — mobile task — pattern: mobile task
- proof of delivery — mobile task — pattern: mobile task (needs the signature component)
- customer tracking — activity view — has: `business.shipment.tracking`
- vehicles — kanban — has: `universal.screen.recordBoard` over `industry.travel.carrier.vehicle`

Models: `business.shipment.shipment`, `routeSegment`, `package`, `industry.travel.carrier.vehicle`,
`common.asset.asset`; missing *deliveryJob*, *stop*, *proofOfDelivery*, *driverStatusEvent*, *vehicleLocation*.

### +busRoutes
Fixed passenger routes: ordered stops, riders assigned to stops, route sheets, runs with ridership per stop, contract
billing per route. Users: schoolBusContractor; NEMT and employee shuttles belong here too. Recurring freight stops use
`+routeService`.

Screens:
- routes — list report — pattern: list report
- route map — map view — has: `universal.screen.recordMap` over `industry.travel.route.route`
- stops on a map with a list — map view — pattern: map
- departures — list report — has: `universal.screen.recordTable` over `industry.travel.route.scheduledDeparture`
- riders — list report — has: `industry.education.enrolment.roster`
- ridership — mobile task — has: `industry.education.enrolment.takeAttendance`
- route sheet — document view — has: `universal.docs.report`

Models: `industry.travel.route.route`, `scheduledDeparture`, `industry.education.student.student`,
`industry.education.enrolment.attendance`; missing *routeStop*, *rider*, *routeRun*, *runStopEvent*,
*districtContract*.

### +loadManagement
A freight load from tender to payment: quote, rate confirmation, stops, bill of lading, proof of delivery,
accessorials, freight invoices, factoring, driver and owner-operator settlements; for a broker, carrier sourcing,
vetting (authority, insurance, safety record) and margin. Users: truckingCompany, freightBroker.

Screens:
- loads — list report — pattern: list report
- load — object page — pattern: object page
- load entry — transaction entry — pattern: transaction entry
- rate confirmation — document view — has: `common.agreement.signaturePanel`
- load documents — card list — has: `universal.screen.recordTable` over `common.document.document`
- freight invoices — list report — has: `business.invoice.invoicesList`
- receivables aging — report — has: `business.invoice.agingChart`
- settlement statement — document view — has: `business.payroll.payslipView` (fits the shape; needs its own model)
- carrier vetting — worklist — pattern: worklist
- lane margins — analytical list — pattern: analytical list

Models: `business.shipment.shipment`, `shipmentItem`, `routeSegment`, `business.invoice.invoice`,
`business.payment.payment`, `common.agreement.agreement`, `business.procurement.supplier`; missing *load*, *stop*,
*rateConfirmation*, *billOfLading*, *proofOfDelivery*, *accessorialCharge*, *settlement*, *settlementLine*,
*carrierProfile* (DOT and MC numbers, insurance expiry), *factoringAssignment*.

### +tripPlanning
Loads made into trips: a truck, trailer and driver assigned across several stops, drivers available with hours of
service left, empty miles, the trailer pool, dock appointments, detention time from arrival and departure, and check
calls with ETAs to customers. Users: truckingCompany.
- plan a trip (truck, trailer, driver, stops) — gantt — pattern: list report
- drivers available with hours left — list report — pattern: list report
- trailer pool and locations — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- dock appointments — calendar — pattern: calendar
- detention time by stop — worklist — pattern: worklist
- check calls and ETAs — activity view — pattern: activity view

Models: `business.shipment` (routeSegment), `common.asset`; missing *trip*, *tripAssignment*, *hosAvailability*,
*trailer*, *dockAppointment*, *detentionEvent*, *checkCall*.

### +driverPay
Paying drivers and owner-operators: pay rules per mile, percentage, hour, stop and detention, owner-operator lease
agreements (49 CFR 376), deductions and escrow, cash advances, and 1099s. Users: truckingCompany, `courierDelivery`,
`limoAndCharter`, `logging`, `waterIceCompany`.
- pay rules by driver — list report — pattern: list report
- owner-operator lease — document view — has: `common.agreement.signaturePanel`
- deductions and escrow — list report — pattern: list report
- cash advances — list report — pattern: list report
- settlement run — wizard — pattern: wizard
- 1099s for owner-operators — list report — pattern: list report

Models: `business.payroll`, `common.agreement`; missing *payRule*, *ownerOperatorLease*, *settlementDeduction*,
*escrowBalance*, *cashAdvance*.

### +fuelCosts
What the miles cost: fuel card transactions, the fuel surcharge table against the DOE diesel index, tolls, cost and
revenue per mile by truck, and the empty mile percentage. Users: truckingCompany.
- fuel card transactions — list report — pattern: list report
- fuel surcharge table (DOE index) — list report — pattern: list report
- tolls — list report — pattern: list report
- cost and revenue per mile by truck — analytical list — pattern: analytical list
- empty miles — report — pattern: report

Models: `common.asset`; missing *fuelPurchase*, *fuelSurchargeTable*, *tollCharge*, *mileCost*.

### +carrierSafety
The safety program: CSA BASIC scores, the accident register (390.15), DataQs challenges, camera and telematics events
with coaching, and cargo and insurance claims. Users: truckingCompany.
- CSA BASIC scores — dashboard — pattern: list report
- accident register — list report — pattern: list report
- DataQs challenges — worklist — pattern: worklist
- safety events and coaching — worklist — pattern: worklist
- cargo claims (over, short, damaged) — kanban — pattern: kanban
- insurance claims — list report — pattern: list report

Models: missing *csaScore*, *accident*, *dataQsChallenge*, *safetyEvent*, *coachingSession*, *cargoClaim*,
*insuranceClaim*.

### +freightSales
Winning freight: contract rates by customer and lane, bid responses to shipper RFPs, trucks posted and loads searched
on load boards, EDI tenders and status messages (204, 214, 210), and a customer portal for tracking and documents.
Users: truckingCompany, freightBroker.
- contract rates by lane — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- RFP bid responses — list report — pattern: list report
- load board posts and searches — worklist — pattern: worklist
- EDI tenders to accept — worklist — has: `universal.rule.approvalInbox`
- EDI messages — list report — pattern: list report
- customer portal (tracking, documents) — overview — pattern: overview

Models: `business.pricing`; missing *laneRate*, *rfpBid*, *loadBoardPost*, *ediTender*, *ediMessage*.

### +driverRecruiting
Finding and keeping drivers: applications to the 391.21 standard, previous employer safety history checks, road tests,
orientation, and turnover with the reasons drivers leave. Users: truckingCompany,
`schoolBusContractor`.
- driver applications — kanban — has: `business.customerRelationship.pipelineBoard`
- previous employer checks — worklist — pattern: worklist
- road test — mobile task — pattern: mobile task
- orientation — task list — pattern: task list
- turnover and exit reasons — report — pattern: report

Models: `business.humanResources`; missing *driverApplication*, *employmentVerification*, *roadTest*,
*orientationPlan*, *exitReason*.

### +fleetCompliance
Motor carrier compliance: driver qualification files, licence and medical certificate expiry, drug and alcohol testing
and Clearinghouse queries, hours of service imported from ELD providers with violations, vehicle inspection reports
and defects, roadside inspections, IFTA mileage and fuel by jurisdiction, IRP and UCR. It builds on LOG's credentials.
Users: truckingCompany, movingCompany, towingCompany, fuelDealer, foodDistributor, limoAndCharter, schoolBusContractor, `wasteHauler`,
`beerWineDistributor`, `chemicalDistributor`, `logging`, `aggregateQuarry`, `ferryOperator`, `nemtProvider`, `linenSupply`, `waterIceCompany`.
Air charter uses `+flightOps`.

Screens:
- driver file — object page — pattern: object page
- expiring credentials — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- vehicle inspection — mobile task — pattern: mobile task
- defects to repair — kanban — has: `universal.screen.recordBoard` over `industry.realEstate.maintenance.maintenanceRequest`
- hours of service violations — worklist — pattern: worklist
- IFTA quarter — report — pattern: report
- vehicles — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- maintenance history — activity view — has: `universal.screen.recordTable` over `common.asset.assetEvent`

Models: `common.asset.asset`, `assetEvent`, `business.humanResources.employee`, `industry.travel.carrier.vehicle`,
*`common.compliance`* (credential, planned); missing *driverQualificationFile*, *medicalCertificate* (health,
sensitive), *drugTest* (sensitive), *hosLogDay* (imported), *dvir*, *defect*, *roadsideInspection*, *fuelPurchase*,
*jurisdictionMileage*, *iftaReturn*.

### +moveEstimating
A household move: survey in person or by video, inventory by room with cube sheet weights, binding or non-binding
estimate under 49 CFR 375, order for service, bill of lading, valuation choice, crew and truck schedule, storage, claims.
Users: movingCompany.

Screens:
- survey — mobile task — pattern: mobile task
- room inventory — transaction entry — pattern: transaction entry
- estimate — document view — has: `business.invoice.printableInvoice`
- moves — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- crews — gantt — has: `universal.screen.recordCalendar` over `industry.professionalServices.utilization.staffingAssignment`
- storage vaults — map view — has: `universal.screen.recordCards` over `common.place.place`
- claims — kanban — has: `universal.screen.recordTable` over `business.support.supportCase`

Models: `common.agreement.agreement`, `business.invoice.invoice`, `common.place.place`, `business.support.supportCase`;
missing *moveJob*, *moveSurvey*, *moveInventoryItem*, *estimate*, *billOfLading* (shared with `+loadManagement`),
*valuationOption*, *storageLot*.

### +rideDispatch
On-demand and booked rides: call taking, assignment to the nearest driver, meter or zone fares, driver shifts and
vehicle leases, account billing for corporate and medical accounts, permits. Users: taxiFleet, `nemtProvider`.

Screens:
- call taking — booking — has: `industry.travel.reservation.bookTrip`
- live map — map view — has: `universal.screen.recordMap` over `business.shipment.shipment`
- rides by status — kanban — has: `universal.screen.recordBoard` over `industry.travel.reservation.booking`
- driver's ride — mobile task — pattern: mobile task
- shift sheets — list report — pattern: list report
- driver leases — list report — pattern: list report
- account invoices — list report — has: `business.invoice.invoicesList`

Models: `industry.travel.reservation.booking`, `passenger`, `industry.travel.carrier.vehicle`, `industry.travel.fare.fare`;
missing *ride*, *driverShift*, *driverLease*, *fareMeterReading*, *permit*.

### +charterBooking
Charter trips: quotes for multi-leg trips by time and distance and vehicle class, deposits, contracts, driver or
chauffeur assignment, manifests, farm-out to partner operators, gratuity, final invoice. Users: limoAndCharter,
airCharter, taxiFleet (booked rides), `schoolBusContractor` (field trips and athletics). `+travelBooking`
(catalog-sectors-56-62.md) sells others' trips; this one runs the operator's own vehicles.

Screens:
- quote builder — transaction entry — pattern: transaction entry
- trip — object page — has: `industry.travel.reservation.trip`
- trips — calendar — has: `universal.screen.recordCalendar` over `industry.hospitality.reservation.reservation`
- vehicle availability — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- manifests — list report — has: `industry.travel.reservation.bookingList`
- fleet — kanban — has: `universal.screen.recordBoard` over `industry.travel.carrier.vehicle`
- contract — document view — has: `common.agreement.signaturePanel`

Models: `industry.travel.reservation.booking`, `passenger`, `segment`, `industry.travel.carrier.vehicle`,
`industry.travel.fare.fare`, `common.agreement.agreement`; missing *tripQuote*, *charterTrip*, *farmOut*,
*chauffeurAssignment*, *gratuity*.

### +impoundLot
Impounded and stored vehicles: intake with photos, daily storage fees, notices to owners and lienholders, release
against identity and payment, lien sale. Users: towingCompany.

Screens:
- lot — map view — has: `universal.screen.recordCards` over `common.place.place`
- vehicles held — list report — pattern: list report
- intake — mobile task — pattern: mobile task
- release — wizard — has: `universal.composed.wizard`
- lien sale steps — task list — pattern: task list
- notices — create and edit form — has: `common.communication.composer`

Models: `common.place.place`, `business.invoice.invoice`; missing *impoundRecord*, *towedVehicle*, *storageFee*,
*lienNotice*, *releaseRecord*.

### +slipRentals
Slips and dry storage spaces by size, seasonal and transient rentals, contracts with proof of insurance, power meter
readings, launch requests, liveaboards, waitlist. Users: marina.

Screens:
- slips — kanban — has: `universal.screen.recordBoard` over `industry.realEstate.property.unit`
- dock map — map view — has: `universal.screen.recordCards` over `common.place.place`
- contracts — list report — has: `universal.screen.recordTable` over `industry.realEstate.lease.lease`
- rent schedule — calendar — has: `universal.screen.recordCalendar` over `industry.realEstate.lease.rentCharge`
- transient booking — booking — has: `universal.screen.booking`
- launch requests — kanban — has: `business.workEffort.taskBoard`
- waitlist — list report — has: `universal.screen.recordTable` over `industry.software.betaProgram.waitlistEntry`
- meter readings — mobile task — pattern: mobile task

Models: `industry.realEstate.lease.lease`, `rentCharge`, `tenant`, `industry.realEstate.property.unit`,
`common.place.place`, `industry.software.betaProgram.waitlistEntry`; missing *slip*, *vessel*, *slipContract* (a lease
subtype), *launchRequest*, *utilityReading*, insurance proof as a *`common.compliance`* credential.

### +flightOps
Charter flight operations: aircraft and their hours, crew duty and rest limits, flight releases, maintenance due by
hours, cycles and date, squawks, passenger manifests and weights, FBO fuel sales. Quotes come from `+charterBooking`.
Users: airCharter.

Screens:
- aircraft — kanban — has: `universal.screen.recordBoard` over `industry.travel.carrier.vehicle`
- trip schedule — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- crew duty — analytical list — pattern: analytical list
- flight release — wizard — has: `universal.composed.wizard`
- maintenance due — worklist — pattern: worklist
- aircraft log — activity view — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- squawks — kanban — has: `universal.screen.recordBoard` over `industry.manufacturing.qualityInspection.nonconformance`

Models: `industry.travel.carrier.vehicle`, `common.asset.asset`, `assetEvent`, `industry.travel.reservation.booking`;
missing *aircraft* (a vehicle subtype), *flightLeg*, *crewDutyPeriod*, *maintenanceItem* (interval by hours, cycles or
date), *squawk*, *flightRelease*.

### +fuelDelivery
Delivered heating fuel and propane: customer tanks with size and usage factor, automatic delivery forecast from degree
days or tank monitors, will-call orders, budget payment plans, price plans (capped, prebuy), metered delivery tickets,
tank leases and safety checks. Users: fuelDealer.

Screens:
- tank customers — list report — pattern: list report
- deliveries due — worklist — pattern: worklist
- delivery map — map view — has: `universal.screen.recordMap` over `business.shipment.shipment`
- delivery ticket — mobile task — pattern: mobile task
- budget plans — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- tank levels — analytical list — pattern: analytical list
- safety checks — list report — has: `universal.screen.recordTable` over `industry.construction.inspection.siteInspection`

Models: `common.asset.asset`, `business.subscription.subscription`, `business.shipment.shipment`; missing
*customerTank*, *degreeDayReading*, *deliveryTicket*, *pricePlan*, *tankLease*, *safetyCheck*.

### +rentalCounter
Items rented by the hour or day (tools, bikes, skis, boats, equipment): availability, reservations, check-out with
deposit and contract, check-in with condition and damage, late fees, maintenance between rentals. Users:
hardwareStore, lumberYard, sportingGoods, marina; equipment rental (sector 53) would reuse it, `campgroundRvPark`,
`autoPartsStore` (loaner tools), `skiResort`, `climbingGym`, `boatCharter`, `outfitter`.

Screens:
- availability — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- rental items — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- check-out — point of sale register — pattern: register
- check-in — mobile task — pattern: mobile task
- contract — document view — has: `common.agreement.signaturePanel`
- reservations — booking — has: `universal.screen.booking`
- maintenance — activity view — has: `universal.screen.recordTable` over `common.asset.assetEvent`

Models: `common.asset.asset`, `assetEvent`, `common.agreement.agreement`, `business.payment.payment`; missing
*rentalItem* (an asset role), *rentalReservation*, *rentalContract*, *conditionReport*, *damageCharge*, *depositHold*.

### +renewals
Keeps a reseller's recurring revenue: the warranties, support contracts and software licences sold with each
customer's equipment, their renewal dates and quotes, and the deal registrations it holds with vendors. Users:
`itReseller`, `itServicesMsp`.
- renewal calendar — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- contracts and licences — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- customer equipment — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- renewal quotes — worklist — pattern: worklist
- deal registrations — list report — pattern: list report
- vendor programs — list report — pattern: list report

Models: `common.agreement`, `common.asset`, `business.subscription`; missing *dealRegistration*, *vendorProgram*,
*serialEntitlement*.

### +sailings
Sells and runs a ferry's scheduled sailings: the timetable, tickets by sailing against passenger and vehicle deck
space, the passenger manifest, crew on each sailing and vessel inspections. Users: `ferryOperator`.
- timetable — calendar — pattern: calendar
- book a sailing — booking — pattern: object page
- sailing load — overview — pattern: overview
- passenger manifest — list report — pattern: list report
- crew assignments — list report — pattern: list report
- vessels and inspections — list report — has: `universal.screen.recordTable` over `common.asset.asset`

Models: `travel.carrier`, `travel.reservation`, `travel.fare`, `common.asset`; missing *sailing*, *vesselDeck*,
*passengerManifest*, *crewCredential*, *vesselInspection*.

### +materialTakeoff
Sells to contractors on account: material lists priced from plans, job accounts, special orders, and delivery tickets for the yard trucks. Users: `lumberYard`, `buildingMaterialsDistributor`.
- takeoff quote — transaction entry — pattern: transaction entry
- job accounts — list report — pattern: list report
- special orders — kanban — has: `business.order.ordersBoard`
- delivery tickets — list report — has: `business.shipment.pickPackList`
- yard deliveries — map — has: `universal.screen.recordMap` over `business.shipment.shipment`

Models: `business.order`, `business.pricing`, `business.shipment`; missing *jobAccount*, *takeoff*, *specialOrder*,
*deliveryTicket*.

### +lienRights
Getting paid on construction jobs: credit applications with personal guarantees, credit limits by job, preliminary
notice deadlines by state and job, lien waivers exchanged for payments, joint check agreements, bond claims on public
jobs and lien filing deadlines. Users: `lumberYard`, `buildingMaterialsDistributor`, `steelServiceCenter`, `specialtyTrade`.
- credit application with guarantee — wizard — pattern: wizard
- credit limits by job — list report — pattern: list report
- preliminary notices due — worklist — pattern: worklist
- lien waivers (conditional, unconditional) — document view — has: `common.agreement.signaturePanel`
- joint check agreements — list report — pattern: list report
- bond claims on public jobs — list report — pattern: list report
- lien filing deadlines — calendar — pattern: calendar

Models: `common.agreement`, `business.invoice`; missing *creditApplication*, *jobCreditLimit*, *preliminaryNotice*,
*lienWaiver*, *jointCheckAgreement*, *bondClaim*, *lienDeadline*.

### +jobsiteDelivery
Material to the jobsite: deliveries by truck type (flatbed, boom, truck-mounted forklift, conveyor), stocking floors
and loading roofs, delivery windows agreed with the superintendent, photos and a signature at the drop, pickups of
returns and restocking charges. Users: `lumberYard`, `buildingMaterialsDistributor`.
- deliveries by truck type — gantt — pattern: list report
- delivery windows with the superintendent — calendar — pattern: calendar
- stocking and roof loading instructions — document view — pattern: document view
- photos and signature at the drop — mobile task — pattern: mobile task
- jobsite return pickups — worklist — pattern: worklist
- restocking charges — list report — pattern: list report

Models: `business.shipment`, `common.asset`; missing *deliveryWindow*, *truckType*, *stockingInstruction*,
*dropPhoto*, *returnPickup*, *restockingCharge*.

### +projectSales
Selling by project: the projects and the contractors bidding each, quotes with price protection and escalation,
submittal packages for specified products, materials released against the job order in phases, and job-to-date
shipped against the quote. Users: `lumberYard`, `buildingMaterialsDistributor`.
- projects and bidders — list report — pattern: list report
- project quote with price protection — transaction entry — pattern: transaction entry
- submittal package — document view — has: `universal.screen.recordTable` over `common.document.document`
- phased releases against the job order — worklist — pattern: worklist
- shipped to date against the quote — report — pattern: report

Models: `business.pricing.priceQuote`, `business.order`; missing *project*, *projectBid*, *priceProtection*,
*submittalPackage*, *jobRelease*.

### +commodityPricing
Prices that move: weekly market price updates that reprice open quotes, prices by customer tier and job, margin
erosion, vendor and manufacturer rebate claims, and buying group programs. Users: `lumberYard`,
`buildingMaterialsDistributor`.
- market price updates — transaction entry — pattern: transaction entry
- open quotes to reprice — worklist — pattern: worklist
- prices by tier and job — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- margin erosion — report — pattern: report
- rebate claims — list report — pattern: list report
- buying group programs — list report — pattern: list report

Models: `business.pricing`; missing *marketPrice*, *repriceTask*, *rebateProgram*, *rebateClaim*, *buyingGroup*.

### +fabShops
The yard's shops: truss and wall panel design and production, the door and millwork shop for prehung doors, and
rebar cut and bend. Users: `lumberYard`, `buildingMaterialsDistributor`.
- truss and wall panel queue — kanban — pattern: kanban
- truss design and layout — drawing — has: `universal.composed.trussLayout`
- prehung doors and millwork orders — list report — pattern: list report
- rebar cut and bend list — transaction entry — pattern: transaction entry
- shop schedule — calendar — pattern: calendar

Models: `manufacturing.productionRun`; missing *fabOrder*, *trussDesign*, *doorOrder*, *rebarBendList*.

### +medicalRentals
Runs home medical equipment for patients: prescriptions and certificates of need, rentals billed month by month, deliveries and setup, equipment service and returns. Users: `dmeSupplier`.
- patient orders — worklist — pattern: worklist
- rentals by patient — list report — pattern: list report
- equipment — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- deliveries and setups — calendar — pattern: calendar
- monthly rental billing — list report — pattern: list report
- service history — object page — pattern: objectPage (history from `common.asset.assetHistory`)

Models: `common.asset`, `business.invoice`, `industry.healthcare`; missing *patientRental*, *prescriptionOrder*,
*certificateOfNeed*, *rentalBilling*, *deliverySetup*.

### +fboDesk
Runs an airport services desk: arrivals by tail number, fuel orders, ramp services, hangar and tie-down leases, and the crew's requests. Users: `aviationServices`, `airCharter`.
- arrivals and departures — list report — pattern: list report
- fuel orders — kanban — has: `universal.composed.fuelOrders`
- ramp services — task list — has: `business.workEffort.taskBoard`
- hangars and tie-downs — list report — has: `universal.screen.recordCards` over `common.place.place`
- leases — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- fuel stock — overview — has: `business.inventory.stockTile`

Models: `common.asset`, `common.place`, `common.agreement`, `business.inventory`; missing *aircraft*, *fuelOrder*,
*hangarLease*, *rampService*, *arrival*.

### +brokerTrips
Runs a medical transport company's broker work: trips imported from brokers, eligibility, the trip log with rider signatures, and billing back to each broker. Users: `nemtProvider`.
- broker trips — import — pattern: import
- trips today — worklist — pattern: worklist
- trip log — list report — pattern: list report
- rider signatures — form — has: `universal.composed.riderSignature`
- broker billing — list report — pattern: list report

Models: `travel.carrier`, `common.place`, `business.invoice`; missing *brokerTrip*, *eligibility*, *tripLog*,
*riderSignature*, *brokerInvoice*.

### +storeReceiving
Goods coming into a store and going back to vendors: purchase orders and direct store deliveries checked in case by case
against the invoice, short, damaged and wrong items noted for credit, vendor credits chased until paid, returns to
vendor under an authorisation number, and invoice cost changes that move the retail price. Users: `retailShop`,
`clothingBoutique`, `hardwareStore`, `liquorStore`, `convenienceStore`, `furnitureStore`, `groceryStore`,
`gardenCenter`, `petStore`, `musicStore`, `firearmsDealer`, `bridalShop`, `tireShop`, `autoPartsStore`,
`electronicsStore`, `jewelryStore`, `sportingGoods`, `groceryCoop`.
- deliveries due today by vendor — worklist — pattern: worklist
- check-in case by case against the invoice — mobile task — has: `universal.composed.receivingCheck`
- shorts, damages and credits owed — list report — pattern: list report
- return to vendor with an authorisation — create and edit form — pattern: create and edit form
- cost changes to approve — worklist — has: `universal.rule.approvalInbox`
- vendor fill rate and credits — report — has: `business.procurement.supplierScorecard`

Models: `business.procurement`, `business.inventory.movement`, `business.product.product`; missing *receivingCheck*,
*directStoreDelivery*, *vendorCredit*, *vendorReturn*, *costChange*.

### +shrinkControl
Where stock goes missing: cycle counts by section, the annual physical count, damage, spoilage, theft and internal-use
write-offs with a reason, shrink by department against its target, theft incident reports with photos, and high-shrink
items to lock up or move. Users: `retailShop`, `clothingBoutique`, `hardwareStore`, `liquorStore`, `convenienceStore`,
`furnitureStore`, `groceryStore`, `gardenCenter`, `petStore`, `musicStore`, `firearmsDealer`, `autoPartsStore`,
`electronicsStore`, `jewelryStore`, `sportingGoods`, `groceryCoop`.
- cycle count by section — mobile task — has: `universal.screen.recordTable` over `business.inventory.stockCount`
- write-off with a reason — transaction entry — pattern: transaction entry
- shrink by department against target — analytical list — pattern: analytical list
- theft incident report with photos — create and edit form — pattern: create and edit form
- high-shrink items — worklist — pattern: worklist
- count variances to approve — worklist — has: `universal.rule.approvalInbox`

Models: `business.inventory`, `business.inventory.movement`; missing *countSession*, *shrinkEntry*, *shrinkTarget*,
*theftIncident* (sensitive).

### +storeLoyalty
A store's own loyalty and stored value: members found by phone number, points and punch cards (buy twelve bags, get one
free), tiers and rewards, birthday offers, gift cards sold and redeemed, store credit from returns, and the liability of
unredeemed balances. Users: `retailShop`, `clothingBoutique`, `hardwareStore`, `liquorStore`, `convenienceStore`,
`groceryStore`, `gardenCenter`, `petStore`, `musicStore`, `firearmsDealer`, `autoPartsStore`, `electronicsStore`,
`sportingGoods`, `thriftConsignment`, `groceryCoop`.
- members and their points — list report — pattern: list report
- member with purchases and rewards — object page — has: `business.customerRelationship.customerOverview`
- frequent buyer programs by vendor — create and edit form — pattern: create and edit form
- rewards and birthday offers — create and edit form — has: `business.pricing.promotionEditor`
- gift cards and store credit — list report — pattern: list report
- unredeemed balances — report — pattern: report

Models: `retail.loyalty`, `business.customerRelationship`, `business.pricing.promotion`; missing *giftCard*,
*storeCredit*, *punchCard*, *loyaltyLedgerEntry*.

### +specialOrders
Items a customer orders that the store does not stock: the request with vendor and part, style or ISBN, a deposit, the
order placed with the vendor, the arrival and the customer told, pickup or delivery against the balance, and orders left
uncollected. Custom upholstery takes fabric and finish choices. Users: `retailShop` (books and preorders),
`clothingBoutique`, `hardwareStore`, `liquorStore`, `furnitureStore`, `gardenCenter`, `petStore`, `musicStore`,
`firearmsDealer`, `autoPartsStore`, `electronicsStore`, `jewelryStore`, `sportingGoods`.
- special order with a deposit — create and edit form — pattern: create and edit form
- special orders by status — kanban — has: `business.order.ordersBoard`
- to order from vendors — worklist — pattern: worklist
- arrived but customer not told — worklist — pattern: worklist
- uncollected orders and deposits — list report — pattern: list report
- order timeline — object page — has: `business.order.orderTimeline`

Models: `business.order.order`, `business.payment.payment`, `business.procurement`; missing *specialOrder*,
*customerDeposit*, *orderChoice* (fabric, finish, size).

### +cashierShifts
Cash at the registers: opening floats, safe drops during a shift, the closing count by denomination, over and short by
cashier, the safe count and the bank deposit, and voids, no-sales and refunds by cashier for review. Users:
`retailShop`, `clothingBoutique`, `hardwareStore`, `liquorStore`, `convenienceStore`, `furnitureStore`, `groceryStore`,
`gardenCenter`, `petStore`, `musicStore`, `firearmsDealer`, `bridalShop`, `tireShop`, `autoPartsStore`,
`electronicsStore`, `florist`, `jewelryStore`, `sportingGoods`, `thriftConsignment`, `pawnShop`, `groceryCoop`.
- open and close a till — mobile task — pattern: mobile task
- safe drops in a shift — transaction entry — pattern: transaction entry
- over and short by cashier — analytical list — pattern: analytical list
- bank deposits against the bank — report — has: `universal.screen.recordTable` over `business.accounting.bankStatementLine`
- voids, no-sales and refunds to review — worklist — pattern: worklist

Models: `retail.pointOfSale`, `business.payment`; missing *tillCount*, *safeDrop*, *bankDeposit*, *registerException*.

### +shelfPlanograms
What goes where on the shelves: planograms by section and fixture, resets with the tasks that do them, shelf tags
printed for each change, holes and facings found on a store walk, end caps and displays sold to vendors, and new and
discontinued items. Users: `hardwareStore`, `liquorStore`, `convenienceStore`, `groceryStore`, `petStore`, `groceryCoop`.
- planogram by fixture — drawing — has: `universal.composed.planogram`
- resets and their tasks — task list — has: `business.workEffort.taskBoard`
- shelf tags to print — document view — has: `common.asset.labelPrint`
- holes and out-of-stocks on a store walk — mobile task — pattern: mobile task
- end caps and vendor displays — calendar — pattern: calendar
- new and discontinued items — list report — has: `universal.screen.recordTable` over `business.product.product`

Models: `business.product`, `common.place`; missing *planogram*, *fixture*, *resetTask*, *shelfTag*,
*endCapAgreement*.

### +storeEvents
Events that bring people into a store: author signings, game nights and tournaments, wine tastings, trunk shows,
gardening workshops, adoption days and puppy classes, with tickets or RSVPs, capacity, vendor partners, and the sales
made at each event. Users: `retailShop`, `clothingBoutique`, `liquorStore`, `gardenCenter`, `petStore`, `musicStore`
(clinics and recitals), `bridalShop` (trunk shows), `jewelryStore` (trunk shows), `sportingGoods` (clinics and group
rides).
- in-store events — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- event with tickets or RSVPs — object page — pattern: object page
- attendees and check-in — list report — pattern: list report
- vendor partners and samples poured — list report — has: `common.party.directory`
- sales by event — report — pattern: report

Models: `common.event.event`, `participation`, `retail.pointOfSale`; missing *storeEvent*, *eventTicket*,
*eventPartner*.

### +storePickDelivery
Online and phone orders filled from the store's shelves: pick lists by aisle, substitutions the customer approves, bags
staged by temperature, curbside handoff when the customer arrives, local delivery windows, and an ID check at the door
for alcohol and tobacco. Users: `groceryStore`, `liquorStore`, `convenienceStore`, `hardwareStore`, `petStore`, `groceryCoop`.
- orders to pick by window — worklist — pattern: worklist
- pick by aisle — mobile task — has: `business.shipment.pickPackList`
- substitutions to approve — worklist — pattern: worklist
- curbside arrivals — kanban — pattern: kanban
- delivery windows — calendar — pattern: calendar
- driver's handoff with an ID check — mobile task — has: `universal.composed.idCheck`

Models: `retail.cart`, `business.order.order`, `business.shipment.shipment`; missing *pickTask*, *substitution*,
*deliveryWindow*, *handoffCheck* (sensitive).

### +tradeAccounts
Charge accounts for contractors, landscapers and designers: authorised buyers and job names, purchase order numbers
required at the counter, credit limits and holds, trade price tiers, monthly statements, and terms with late charges.
lumberYard's *jobAccount* is the same record. Users: `hardwareStore`, `gardenCenter`, `furnitureStore` (designer trade
program), `autoPartsStore` (commercial accounts of repair shops).
- trade accounts — list report — has: `common.party.directory`
- account with buyers and jobs — object page — pattern: object page
- charges over limit or on hold — worklist — has: `universal.rule.approvalInbox`
- trade price tiers — transaction entry — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- monthly statements — document view — has: `business.invoice.statement`
- trade receivables by age — analytical list — has: `business.invoice.agingChart`

Models: `business.customerRelationship`, `business.invoice`, `business.pricing`; missing *houseAccount*,
*authorisedBuyer*, *jobName*, *creditLimit*.

### +restrictedSales
Products the law limits by age or licence: the restricted item list with its rule (tobacco and vapes at 21, alcohol,
spray paint, butane and knives by state, restricted-use pesticides to licensed applicators), ID scans with the result
kept and the image not, refusals and manager overrides, seller training and its expiry, and compliance checks by police
or the state. Users: `liquorStore`, `convenienceStore`, `groceryStore`, `hardwareStore`, `gardenCenter`,
`firearmsDealer` (ammunition and handgun ages), `sportingGoods`, `musicVenue`, `weddingVenue`, `foodHall`, `minorLeagueTeam`, `groceryCoop`.
- restricted items and their rules — list report — has: `universal.rule.decisionTableEditor`
- ID check at the register — mobile task — has: `universal.composed.idCheck`
- refusals and overrides — list report — pattern: list report
- seller training and expiry — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- compliance checks and results — list report — pattern: list report
- pesticide sales to licensed applicators — list report — pattern: list report

Models: `retail.pointOfSale`, `business.product`; missing *restrictedRule*, *ageCheck* (sensitive), *refusal*,
*sellerCertification*, *complianceCheck*, *applicatorSale* (sensitive).

### +vendorRebates
Money vendors pay a store back: manufacturer scan data programs for tobacco and drinks, buy-downs and temporary price
reductions, co-op and warehouse rebates, frequent buyer reimbursements and display allowances, each claimed and tracked
until paid. Users: `convenienceStore`, `groceryStore`, `liquorStore`, `hardwareStore`, `petStore`, `groceryCoop`.
- rebate programs — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- scan data file for a week — create and edit form — has: `universal.collection.importExport`
- claims due — worklist — pattern: worklist
- rebates earned against paid — report — pattern: report
- program dates and renewals — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`

Models: `common.agreement`, `retail.pointOfSale`; missing *rebateProgram*, *scanDataFile*, *rebateClaim*, *buyDown*.

### +weeklyAd
A store's prices by the week: the ad or circular items and their prices, vendor-funded deals, price changes with start
and end dates sent to the registers, shelf signs for the week, and how ad items sold. Users: `groceryStore`,
`liquorStore`, `hardwareStore`, `petStore`.
- ad weeks — calendar — has: `universal.screen.recordCalendar` over `business.marketing.campaign`
- ad items and prices — transaction entry — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- price changes to the registers — worklist — pattern: worklist
- shelf signs for the week — document view — has: `common.asset.labelPrint`
- ad sales by item — analytical list — has: `universal.screen.recordChart` over `business.marketing.campaign`

Models: `business.pricing.promotion`, `business.marketing`; missing *adWeek*, *adItem*, *priceChangeBatch*.

### +apparelBuying
Buying a boutique's seasons: the plan by season and category, open-to-buy left to spend, market orders from line sheets
with size runs and ship windows, cancel dates, sell-through by style and size, and the markdown cadence that clears a
season. Users: `clothingBoutique`.
- season plan by category — transaction entry — pattern: transaction entry
- open-to-buy by month — analytical list — pattern: analytical list
- market order with size runs — transaction entry — has: `universal.screen.recordTable` over `business.product.variant`
- ship windows and cancel dates — calendar — pattern: calendar
- sell-through by style and size — analytical list — pattern: analytical list
- markdown cadence — create and edit form — has: `business.pricing.promotionEditor`

Models: `business.product` (variant), `business.procurement`, `business.pricing.promotion`; missing *seasonPlan*,
*openToBuy*, *sizeRun*, *marketOrder*.

### +clienteling
The salesperson's book of customers: sizes, styles, rooms and past purchases, wish lists, notes from fittings and design
visits, follow-ups after a sale, new arrivals sent to the clients they suit, and styling and design appointments. Users:
`clothingBoutique`, `furnitureStore`, `bridalShop`, `jewelryStore`.
- my clients — list report — pattern: list report
- client with sizes and purchases — object page — has: `business.customerRelationship.customerOverview`
- follow-ups due — worklist — pattern: worklist
- new arrivals sent to clients — create and edit form — has: `common.communication.composer`
- wish lists — list report — pattern: list report
- styling and design appointments — calendar — has: `universal.screen.recordCalendar` over `common.event.event`

Models: `business.customerRelationship`, `common.communication`; missing *clientProfile* (sizes, rooms),
*wishListItem*, *clientFollowUp*.

### +salesFloor
Commissioned floor sales: the up rotation that gives the next customer to the next salesperson, quotes and room
packages, sales written against sales delivered, commission paid on delivery, spiffs on vendor items, and protection
plans and financing referrals sold. Users: `furnitureStore`, `clothingBoutique`.
- up rotation — kanban — pattern: kanban
- quote with a room package — transaction entry — pattern: transaction entry
- written and delivered by salesperson — analytical list — pattern: analytical list
- commissions and spiffs — report — pattern: report
- protection plans and financing referrals — list report — pattern: list report

Models: `business.order`, `business.pricing.priceQuote`, `common.party`; missing *upRotation*, *salesQuote*,
*salesCommission*, *spiff*, *financingReferral*.

### +furnitureClaims
What goes wrong after a furniture sale: pieces inspected before delivery, damage found on arrival or at the home, claims
to the vendor with photos, protection plan claims for stains and tears, the repair tech's home visit, replacement
orders, and customer cases closed. Users: `furnitureStore`.
- inspection before delivery — checklist — pattern: checklist
- claims by status — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- claim with photos — object page — has: `common.media.uploader`
- vendor claims and credits — list report — pattern: list report
- protection plan claims — list report — pattern: list report
- repair tech home visits — calendar — pattern: calendar

Models: `business.support.supportCase`, `business.procurement`; missing *serviceClaim*, *vendorClaim*,
*protectionPlan*, *techVisit*.

### +paintDesk
The paint counter: color matches from a chip or sample, formulas tinted and kept by customer and job so a gallon can be
matched again, mistints marked down, base and colorant stock, and contractors' color schedules. Users:
`hardwareStore`.
- color match and formula — create and edit form — has: `universal.composed.colorMatch`
- formulas by customer and job — list report — pattern: list report
- mistints for sale — list report — pattern: list report
- base and colorant stock — overview — has: `business.inventory.stockTile`
- contractor color schedule — document view — pattern: document view

Models: `business.product`, `business.inventory`; missing *paintFormula*, *colorMatch*, *mistint*, *colorSchedule*.

### +liquorBuying
Buying under three-tier rules: distributor orders against the state's monthly price postings, case and mixed-case
discounts, quantity deals that change each month, bottle deposits and empties returned, the credit terms the state
sets, and invoices due by distributor. Users: `liquorStore`.
- monthly price postings by distributor — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- order by distributor — transaction entry — pattern: transaction entry
- quantity deals this month — worklist — pattern: worklist
- deposits and empties — transaction entry — pattern: transaction entry
- distributor invoices due under state terms — list report — pattern: list report

Models: `business.procurement`, `business.pricing`; missing *pricePosting*, *quantityDeal*, *caseDiscount*,
*bottleDeposit*.

### +bottleAllocations
Limited bottles: allocations from distributors by month, the customers waiting for each bottle, raffles and
one-per-customer rules, holds for the best customers, and bottles sold against the list. Users: `liquorStore`.
- allocations by distributor — list report — pattern: list report
- waitlist by bottle — list report — has: `universal.screen.recordTable` over `industry.software.betaProgram.waitlistEntry`
- raffle entries and draw — wizard — has: `universal.composed.wizard`
- holds awaiting pickup — worklist — pattern: worklist
- allocated bottles sold by customer — report — pattern: report

Models: `business.inventory`, `industry.software.betaProgram.waitlistEntry`; missing *allocation*, *bottleWaitlist*,
*raffleEntry*, *allocationHold*.

### +lotteryBook
Lottery at the counter: scratch-off packs received, activated and settled by game and bin, the daily ticket count by
bin, online sales and cashes from the terminal report, the weekly sweep the state draws, and missing tickets. Users:
`convenienceStore`, `groceryStore`.
- packs by bin — overview — pattern: overview
- daily bin count — mobile task — pattern: mobile task
- pack activation and settlement — list report — pattern: list report
- terminal report against the weekly sweep — report — pattern: report
- missing tickets and variances — worklist — pattern: worklist

Models: `business.inventory`, `business.payment`; missing *lotteryPack*, *binCount*, *lotterySettlement*,
*lotterySweep*.

### +benefitTenders
Government food benefits at the register: SNAP and WIC eligible items flagged, the state's approved WIC product list
loaded, split tenders, EBT settlement against the processor, SNAP and WIC authorisations and their renewals, and benefit
sales by day. Users: `groceryStore`, `convenienceStore`, `groceryCoop`.
- benefit-eligible items — list report — has: `universal.screen.recordTable` over `business.product.product`
- WIC approved product list load — create and edit form — has: `universal.collection.importExport`
- EBT settlement against the processor — report — pattern: report
- SNAP and WIC authorisations — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- benefit sales by day — analytical list — pattern: analytical list

Models: `retail.pointOfSale`, `business.product`; missing *ebtTender*, *wicApprovedItem*, *benefitAuthorisation*,
*ebtSettlement*.

### +livingStock
Plants as living inventory: lots by size and container, watering and care rounds by bench, plants lost and why, plants
potted up or moved to the sale area, and the one-year guarantee on trees and shrubs with its replacements. Users:
`gardenCenter`, `greenhouseNursery`.
- benches and their plants — overview — has: `universal.screen.recordCards` over `common.place.place`
- care rounds by bench — checklist — pattern: checklist
- plant loss with a reason — mobile task — pattern: mobile task
- pot-ups and moves — transaction entry — pattern: transaction entry
- guarantee claims and replacements — list report — pattern: list report
- plant loss by category — analytical list — pattern: analytical list

Models: `business.inventory.movement`, `agriculture.crop`, `common.place`; missing *`business.inventory.inventoryLot`*
(plants), *plantLoss*, *careRound*, *plantGuarantee*.

### +growerPrebooks
Buying a garden season ahead: prebook orders with growers for spring, fall mums and Christmas trees, deliveries by
week, availability lists that change weekly, early-order discounts, and sell-through by season. Users: `gardenCenter`.
- prebooks by grower and season — list report — pattern: list report
- deliveries by week — calendar — pattern: calendar
- grower availability list load — create and edit form — has: `universal.collection.importExport`
- early-order discounts — transaction entry — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- sell-through by season — analytical list — pattern: analytical list

Models: `business.procurement`, `business.product`; missing *seasonalBuy*, *prebookLine*, *availabilityList*.

### +liveAnimals
Animals a pet store keeps and sells: fish, birds, reptiles and small animals by tank or cage, where each came from as
state law asks, daily care and feeding, health checks and vet visits, losses, sales with a care sheet and health
guarantee, and the records an inspector asks for. Users: `petStore`.
- tanks and cages — overview — has: `universal.screen.recordCards` over `common.place.place`
- daily care and feeding — checklist — pattern: checklist
- animal with source and health — object page — has: `industry.agriculture.livestock.animalDetail`
- losses and vet visits — list report — pattern: list report
- sale with care sheet and guarantee — document view — pattern: document view
- records for the inspector — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `personal.pets`, `industry.agriculture.livestock`; missing *liveAnimal*, *animalSource*, *careEntry*,
*healthGuarantee*.

### +fuelFarm
Aviation fuel quality and stock: Jet A and avgas tanks, daily sumps and filter checks on tanks and refuelers, receipts
tested before they are accepted, refueler truck inspections, fuel stock reconciled each day, and the records the airport
sponsor and the fuel supplier audit. Users: `aviationServices`, `airCharter`.
- tanks and refuelers — overview — has: `business.inventory.stockTile`
- daily sumps and filter checks — checklist — pattern: checklist
- fuel receipt test before acceptance — mobile task — pattern: mobile task
- refueler inspections — list report — has: `universal.screen.recordTable` over `industry.construction.inspection.siteInspection`
- daily fuel reconciliation — report — pattern: report
- filter changes and tank cleanings due — calendar — pattern: calendar

Models: `common.asset`, `business.inventory.movement`; missing *fuelTank*, *fuelQualityCheck*, *fuelReceipt*,
*refuelerInspection*.

### +fboBilling
What an FBO charges a visiting aircraft: fuel by the gallon with contract prices from fuel card programs, ramp and
facility fees waived with a minimum fuel purchase, landing, overnight, hangar and de-ice fees, tax exemptions for
commercial and government flights, and invoices to operators and flight departments. Users: `aviationServices`,
`airCharter`.
- ticket for a departing aircraft — transaction entry — pattern: transaction entry
- fees and waivers by aircraft size — create and edit form — has: `universal.quantity.rateTable`
- contract fuel programs — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- tax-exempt fuel to document — worklist — pattern: worklist
- operator invoices — list report — has: `business.invoice.invoicesList`

Models: `business.invoice`, `business.pricing`, `common.agreement`; missing *fuelTicket*, *feeWaiver*,
*contractFuelProgram*, *fuelTaxExemption*.

### +lineTraining
Line service staff and ramp safety: fueler training and recurrent checks, towing and marshalling sign-offs, fire safety
training at certificated airports, ramp incidents and hangar rash, and who may do which task on the ramp. Users:
`aviationServices`.
- line staff qualifications — report — pattern: report
- training due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- sign-off on a towing or fueling task — mobile task — pattern: mobile task
- ramp incident report — create and edit form — pattern: create and edit form
- ramp incidents by type — analytical list — pattern: analytical list

Models: `business.humanResources`; missing *lineQualification*, *lineTrainingRecord*, *rampIncident*.

### +aircraftShop
An FBO's maintenance shop: work orders on based and transient aircraft, squawks, annual and 100-hour inspections, parts
ordered with their traceability tags, mechanic hours, and the return-to-service entry a certificated mechanic signs.
Users: `aviationServices`, `airCharter`, `flightSchool`.
- aircraft work orders by status — kanban — has: `business.workEffort.taskBoard`
- work order with squawks — object page — pattern: object page
- inspections due on based aircraft — worklist — pattern: worklist
- parts with traceability tags — list report — pattern: list report
- mechanic hours — transaction entry — has: `business.workEffort.timesheet`
- return-to-service entry — document view — has: `common.agreement.signaturePanel`

Models: `common.asset`, `business.workEffort`, `business.invoice`; missing *aircraft* (shared with `+flightOps`),
*aircraftWorkOrder*, *squawk*, *partTag*, *returnToService*.

### +taxiDrivers
The drivers of a taxi fleet: applications with background checks and driving records, city chauffeur licences and their
expiry, drug tests where the city requires them, training, the weekly lease or commission with fuel and tolls, and
settlements paid to each driver. Users: `taxiFleet`.
- applicants and their checks — kanban — has: `business.customerRelationship.pipelineBoard`
- driver with licences — object page — has: `common.party.personProfile`
- chauffeur licences expiring — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- weekly lease ledger by driver — transaction entry — pattern: transaction entry
- driver settlements — list report — has: `universal.screen.recordTotals` over `business.payment.payout`

Models: `common.party`, `business.payment.payout`; missing *driverApplication*, *backgroundCheck* (sensitive),
*chauffeurLicence* (sensitive), *driverLease*, *driverSettlement*.

### +taxiVehicles
The cabs: city inspections and permits by vehicle, meter calibration and seals, wheelchair-accessible vehicles kept in
service, maintenance and downtime, accidents with photos and insurance claims, and cameras and partitions where the city
requires them. Users: `taxiFleet`.
- cabs and permits — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- inspections and meter seals due — calendar — pattern: calendar
- cab with maintenance and downtime — object page — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- accident report with photos — create and edit form — has: `common.media.uploader`
- insurance claims — list report — has: `universal.screen.recordTable` over `industry.insurance.claim.claim`
- accessible cabs in service — report — pattern: report

Models: `common.asset`, `industry.travel.carrier.vehicle`; missing *permit*, *meterCalibration*, *vehicleInspection*,
*accidentReport*.

### +rideAccounts
Rides billed to someone other than the rider: corporate accounts with authorised riders, paper and app vouchers,
paratransit and municipal contract trips, hospital and school accounts, card payments settled to drivers, and monthly
account invoices. Users: `taxiFleet`, `limoAndCharter`.
- ride accounts and riders — list report — has: `common.party.directory`
- vouchers to reconcile — worklist — pattern: worklist
- contract trip rates — create and edit form — has: `universal.quantity.rateTable`
- card payments owed to drivers — report — pattern: report
- monthly account invoice — document view — has: `business.invoice.printableInvoice`

Models: `industry.travel.fare.fare`, `business.invoice`, `common.agreement`; missing *rideAccount*, *rideVoucher*,
*contractTrip*, *cardSettlement*.

### +repTerritory
A rep's work in the field: accounts by territory and line, call plans and visit reports, samples and catalogs handed
out, trade shows with booth costs and leads, joint calls with principals, and the line card each account buys. Users:
`manufacturersRep`.
- accounts by territory — map — has: `universal.screen.recordMap` over `common.place.place`
- call plan for the week — calendar — pattern: calendar
- visit report — mobile task — pattern: mobile task
- samples and literature on hand — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- trade shows and leads — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- line card by account — report — pattern: report

Models: `business.customerRelationship`, `common.place`, `common.event`; missing *callPlan*, *visitReport*,
*sampleIssue*, *tradeShow*.

### +repQuotes
Quoting for principals: projects registered with each principal to protect the rep's commission, specifications won
with engineers and architects, quotes from principals' price books, quotes to follow up, and won and lost by line.
Users: `manufacturersRep`.
- project registrations — list report — pattern: list report
- specifications by project — kanban — has: `business.customerRelationship.pipelineBoard`
- quote from a principal's price book — transaction entry — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- quotes to follow up — worklist — pattern: worklist
- won and lost by line — analytical list — has: `universal.screen.recordTotals` over `business.customerRelationship.pipelineStage`

Models: `business.pricing.priceQuote`, `business.customerRelationship`; missing *projectRegistration*,
*specification*, *principalPriceBook*.

### +principalReporting
What a rep tells its principals: monthly sales by account and line, point-of-sale reports from distributors, forecasts,
line review decks, and each principal's history with the agency. Users: `manufacturersRep`.
- sales by principal and account — analytical list — pattern: analytical list
- distributor point-of-sale load — create and edit form — has: `universal.collection.importExport`
- forecast by principal — transaction entry — pattern: transaction entry
- line review deck — document view — has: `universal.slides.deck`
- principal with sales history — object page — pattern: object page

Models: `business.order`, `common.agreement`; missing *salesReport*, *posReport*, *salesForecast*, *lineReview*.

### +instrumentRentals
Band and orchestra instruments rented by the month, mostly to students: the rent-to-own contract with its monthly rate,
equity credited toward purchase, the optional maintenance and damage plan, card or bank autopay, buyouts and early
purchase discounts, returns and exchanges for a size up, and past-due accounts recovered or sent to collection. Users:
`musicStore`.
- rental contract signed by a parent — wizard — has: `universal.composed.wizard`
- rental accounts with equity to date — list report — pattern: list report
- autopay failures and past due — worklist — pattern: worklist
- buyout quote and early purchase — create and edit form — has: `business.pricing.priceSimulator`
- returns, exchanges and size-ups — transaction entry — pattern: transaction entry
- rental revenue and equity owed — report — pattern: report

Models: `common.agreement.agreement`, `business.subscription`, `business.payment.payment`; missing *rentToOwnContract*,
*rentalEquity*, *maintenancePlan*, *rentalReturn*, *buyoutQuote*.

### +schoolBandPrograms
Selling to school music programs: schools and their band and orchestra directors, the instrument and book list per
school and grade, rental nights at the start of the year, the educational rep's weekly school route that delivers
rentals, picks up repairs and takes orders, and school purchase orders and bids. Users: `musicStore`.
- schools and directors — list report — has: `common.party.directory`
- instrument and book list by school and grade — object page — pattern: object page
- rental night sign-ups — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- the rep's school route this week — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- school purchase orders and bids — list report — pattern: list report

Models: `common.party`, `business.order.order`, `common.event.event`; missing *schoolAccount*, *bandDirector*,
*bandInstrumentList*, *schoolRouteStop*, *schoolBid*.

### +rentalInstrumentPool
The instruments kept for rental: each by serial with its make and grade (new, rerent, second rerent), times rented,
refurbishment between renters (pads, cleaning, sanitising) and its cost, the pool needed by instrument before rental
season, and instruments retired or sold used. Users: `musicStore`.
- rental pool by instrument and grade — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- instrument with rental and repair history — object page — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- refurbishment queue before re-rent — kanban — has: `business.workEffort.taskBoard`
- pool needed for rental season — analytical list — pattern: analytical list
- instruments retired and sold used — list report — pattern: list report

Models: `common.asset.asset`, `assetEvent`, `business.inventory`; missing *rentalInstrument*, *rentalGrade*,
*refurbishment*, *poolForecast*.

### +fflCompliance
The licence's duties beyond the bound book: the federal firearms licence and any special occupational tax renewed, the
ATF compliance inspection with its findings and the answers sent, theft and loss reports, trace requests answered by
their deadline, transfers in for guns bought online with the selling licensee's copy of the licence kept, and the
records sent to ATF when the business closes. `+firearmsBook` keeps the acquisition and disposition record and each
Form 4473. Users: `firearmsDealer`, `sportingGoods`, `pawnShop`.
- licences and renewals — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- inspection findings and answers — worklist — pattern: worklist
- theft and loss report — create and edit form — pattern: create and edit form
- trace requests due — worklist — pattern: worklist
- transfers in for online sales — list report — pattern: list report
- licensee copies on file — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `industry.publicSector.license`, `common.document`; missing *fflLicence*, *complianceInspection*,
*theftLossReport*, *traceRequest*, *transferIn*.

### +nfaTransfers
Suppressors, short-barreled rifles and machine guns under the National Firearms Act: dealer-to-dealer transfers in,
Form 4 applications for customers with fingerprints and photos, trusts and their responsible persons, the months-long
wait tracked by application, the item held until the tax stamp is approved, and the customer told. Users:
`firearmsDealer`.
- NFA items in stock — list report — pattern: list report
- Form 4 application — wizard — has: `universal.composed.wizard`
- applications waiting by days pending — worklist — pattern: worklist
- trust with responsible persons — object page — pattern: object page
- approved stamps ready for pickup — worklist — pattern: worklist

Models: `business.inventory`, `common.party`; missing *nfaItem*, *nfaApplication* (sensitive), *gunTrust*,
*responsiblePerson* (sensitive), *taxStamp*.

### +gunRange
The indoor range: lanes booked by the hour or walked in, waivers and range rules signed before shooting, memberships
with lane time, rental guns with ammunition bought at the range, range safety officers on each shift, and lead
exposure: air and blood lead monitoring for staff, cleaning logs and ventilation checks. Users: `firearmsDealer`.
- lanes now and booked — calendar — has: `universal.screen.booking`
- check-in with waiver and range rules — mobile task — pattern: mobile task
- rental guns out on lanes — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- range safety officers by shift — calendar — pattern: calendar
- lead monitoring and cleaning log — list report — has: `universal.screen.recordTable` over `science.measurement.reading`
- ventilation checks — checklist — pattern: checklist

Models: `common.asset`, `business.subscription`, `common.agreement`; missing *rangeLane*, *laneBooking*, *rangeWaiver*,
*bloodLeadResult* (sensitive), *ventilationCheck*.

### +supplierBrands
The brands a distributor holds: the distribution agreement with each brewer, winery and importer, the territory and
accounts each covers, state franchise law protections and terminations, state brand and label registrations before a
product ships, supplier-funded programs and their claims, and depletion reports sent to suppliers each month. Users:
`beerWineDistributor`.
- suppliers and distribution agreements — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- territory by brand — map — has: `universal.screen.recordMap` over `common.place.place`
- brand registrations by state — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- supplier programs and claims — worklist — pattern: worklist
- depletion report to a supplier — report — has: `universal.docs.report`

Models: `common.agreement`, `business.product`; missing *brandFranchise*, *territory*, *brandRegistration*,
*supplierProgram*, *depletionReport*.

### +wholesalePricePostings
Prices to retailers under state rules: the monthly price posting filed with the state and held for its period, the
quantity discounts the posting allows, retailer licences checked before a sale, the credit law that puts a retailer on
cash only when an invoice runs past its days, and the cash-only list shared with the state. `+liquorBuying` is the
retailer's side of the same postings. Users: `beerWineDistributor`.
- price posting for next month — transaction entry — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- postings filed and in force — list report — pattern: list report
- retailer licences and expiry — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- retailers past their credit days — worklist — pattern: worklist
- cash-only list — list report — pattern: list report

Models: `business.pricing.priceList`, `business.invoice`; missing *pricePosting*, *postingPeriod*, *retailerLicence*,
*creditLawStatus*.

### +presellRoutes
Reps who sell ahead of the truck: each rep's accounts by day, the visit with the order taken on a handheld, shelf and
cooler checks, displays and cold box placements, chain resets and features, and what each account bought against last
year. Users: `beerWineDistributor`, `jansanDistributor`.
- my accounts today — mobile task — pattern: mobile task
- order at the account — transaction entry — pattern: transaction entry
- displays and placements with photos — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- chain resets and features — calendar — pattern: calendar
- account sales against last year — analytical list — pattern: analytical list

Models: `business.customerRelationship`, `business.order.order`; missing *repRoute*, *accountVisit*,
*displayPlacement*, *chainReset*.

### +kegFleet
Kegs as returnable assets: kegs out by account, deposits charged and credited, empties picked up against full ones
delivered, kegs lost or held too long, keg ownership by brewer, and draft line cleaning for accounts where the state
lets the distributor do it. Users: `beerWineDistributor`.
- kegs out by account — list report — pattern: list report
- keg deposit ledger — transaction entry — pattern: transaction entry
- empty kegs to pick up — worklist — pattern: worklist
- kegs missing and aged — analytical list — pattern: analytical list
- draft line cleanings — calendar — pattern: calendar

Models: `common.asset`, `business.payment`; missing *keg*, *kegDeposit*, *kegMovement*, *lineCleaning*.

### +distributorExcise
The state's reports: excise tax returns by month from gallons sold by product class, sales to retailers and to other
wholesalers, out-of-state and exempt sales, the state's monthly wholesaler report, and the records the TTB wholesaler
permit requires. `+excise` (catalog-sectors-11-33.md) is the producer's federal return. Users:
`beerWineDistributor`.
- excise return for a month — wizard — has: `universal.composed.wizard`
- gallons by class and state — analytical list — pattern: analytical list
- exempt and out-of-state sales — list report — pattern: list report
- filings and due dates — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- permit and licence records — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `business.tax`, `common.document`; missing *exciseReturn*, *gallonageByClass*, *exemptSale*.

### +tireQuotes
Selling tires: the size from the plate or the sidewall, load and speed ratings, good, better and best options across
brands with mounting, balancing, valve stems, TPMS service and disposal fees in the price, the quote texted to the
customer, and stock across the shop and the distributor's warehouse with same-day delivery. Users: `tireShop`.
- tire size and vehicle lookup — create and edit form — has: `universal.collection.form`
- good, better and best options — card list — has: `business.product.catalogGrid`
- tire quote with fees — document view — has: `business.invoice.printableInvoice`
- stock here and at the distributor — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- tire quotes not yet sold — worklist — pattern: worklist

Models: `business.product.product`, `business.pricing.priceQuote`, `business.inventory`; missing *tireSize*,
*tireFitment*, *tireFeeLine*.

### +tireRegistrations
The tire identification number of each tire sold, registered with the maker as federal rules require of independent
dealers (the registration form given or the number sent electronically), recall lookups by number, customers to contact
under a recall, and tires too old by their DOT date to sell. Users: `tireShop`.
- tire numbers captured at mounting — mobile task — pattern: mobile task
- registrations to send — worklist — pattern: worklist
- recall lookup by tire number — list report — pattern: list report
- customers under a recall — list report — has: `common.party.directory`
- aged tires by DOT date — analytical list — pattern: analytical list

Models: `business.product`, `business.inventory`; missing *tireIdentificationNumber*, *tireRegistration*, *tireRecall*.

### +tireWarranties
Road hazard plans sold with tires and the claims against them, maker mileage warranties prorated by tread left,
adjustment claims sent to the maker with the tire held for inspection, and credits received. Users: `tireShop`.
- road hazard plans sold — list report — pattern: list report
- adjustment with tread depth — create and edit form — pattern: create and edit form
- adjustment claims to makers — worklist — pattern: worklist
- tires held for the maker's inspection — list report — pattern: list report
- credits received against claims — report — pattern: report

Models: `common.agreement`, `business.invoice`; missing *roadHazardPlan*, *tireAdjustment*, *treadDepthReading*,
*makerCredit*.

### +tireHotel
Seasonal tire storage: winter and summer sets stored for customers, each set tagged with its rack, tread depth and
condition, the changeovers booked each spring and autumn, storage fees billed per season, and sets left unclaimed.
Users: `tireShop`.
- stored sets by rack — hierarchy view — has: `universal.screen.recordTree` over `common.place.place`
- set with tread and photos — object page — pattern: object page
- changeover season bookings — calendar — has: `universal.screen.booking`
- storage fees by season — list report — has: `business.invoice.invoicesList`
- unclaimed sets — worklist — pattern: worklist

Models: `common.place`, `business.invoice`; missing *storedTireSet*, *rackLocation*, *changeoverBooking*.

### +scrapTires
Used tires leaving the shop: the state tire fee collected on each new tire and remitted, scrap tires counted into the
trailer, the registered hauler's manifest signed at each pickup, casings sold for retreading, and the annual report to
the state. `+shopCompliance` keeps the shop's other waste manifests. Users: `tireShop`.
- tire fees collected and remitted — report — pattern: report
- scrap pickup with the hauler's manifest — create and edit form — has: `common.agreement.signaturePanel`
- manifests by hauler — list report — pattern: list report
- casings sold for retreading — list report — pattern: list report
- annual scrap tire report — document view — has: `universal.docs.report`

Models: `business.tax`, `business.shipment`; missing *tireFee*, *scrapTireManifest*, *casingSale*.

### +sdsLibrary
Safety data sheets: an SDS for each product in the GHS format, from the maker or written for the distributor's own
blends and repacks, sent to each customer with the first shipment and again when revised, the record of what was sent
to whom, and GHS labels printed for drums, totes and pails. Users: `chemicalDistributor`, `jansanDistributor`.
- safety data sheets by product — library — has: `universal.screen.recordTable` over `common.document.document`
- SDS for a blend — create and edit form — has: `common.document.editor`
- revisions to send to customers — worklist — pattern: worklist
- SDS sent by customer — list report — pattern: list report
- GHS container labels — document view — has: `common.asset.labelPrint`

Models: `common.document`, `business.product`; missing *safetyDataSheet*, *sdsRevision*, *sdsDistribution*, *ghsLabel*.

### +hazmatShipping
Hazardous materials on the road: each product's UN number, hazard class and packing group, shipping papers with
emergency response information, placards for the load, segregation of mixed loads, hazmat training for each employee
every three years, and the PHMSA registration. Users: `chemicalDistributor`.
- hazmat data by product — list report — pattern: list report
- shipping papers for a load — document view — pattern: document view
- load segregation and placards — checklist — pattern: checklist
- hazmat training by employee — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- PHMSA registration and renewals — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`

Models: `business.shipment`, `business.product`; missing *hazmatClassification*, *hazmatShippingPaper*,
*placardRequirement*, *hazmatTraining*.

### +chemicalRepack
Repackaging and blending: bulk chemicals from railcars and tankers drawn into drums, totes and pails, blends made to a
formula, each batch with its lot, the quality checks and the certificate of analysis sent with it, and yields and
losses. Users: `chemicalDistributor`.
- repack and blend orders — kanban — has: `universal.screen.recordBoard` over `industry.manufacturing.productionRun.productionRun`
- batch record with lot — object page — has: `industry.manufacturing.productionRun.runDetail`
- quality checks by batch — list report — has: `universal.screen.recordTable` over `industry.manufacturing.qualityInspection.inspectionResult`
- certificate of analysis — document view — pattern: document view
- yields and losses by product — analytical list — pattern: analytical list

Models: `business.inventory`, `business.product`; missing *repackBatch*, *blendFormula*, *certificateOfAnalysis*,
*batchYield*.

### +chemicalRegulatory
Rules that follow chemicals: DEA List I chemicals with buyer checks, suspicious order reports and records; end-use
statements for regulated and export-controlled products; TSCA import certifications; the EPCRA Tier II report of what
was stored on site each year; and customer licences and permits checked before a sale. Users: `chemicalDistributor`.
- regulated products and their rules — list report — has: `universal.rule.decisionTableEditor`
- orders held for review — worklist — has: `universal.rule.approvalInbox`
- end-use statements on file — library — has: `universal.screen.recordTable` over `common.document.document`
- suspicious order reports — list report — pattern: list report
- Tier II report for the year — wizard — has: `universal.composed.wizard`

Models: `common.document`, `business.order`; missing *regulatedChemicalRule*, *endUseStatement*,
*suspiciousOrderReport*, *tierTwoReport*, *customerPermit*.

### +containerReturns
Returnable containers: totes, drums and cylinders out at customers by serial, deposits charged and refunded, pickups of
empties, cleaning and inspection before refill with each container's retest date, and containers lost or overdue billed
to the customer. Users: `chemicalDistributor`.
- containers out by customer — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- container with fills and retests — object page — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- empty totes and drums to pick up — worklist — pattern: worklist
- cleaning and inspection before refill — checklist — pattern: checklist
- overdue and lost containers — analytical list — pattern: analytical list

Models: `common.asset`, `business.payment`; missing *returnableContainer*, *containerDeposit*, *containerRetest*.

### +vendingMachines
Each machine and what is in it: machines by type and serial with their location, coils and columns with the product
and price in each, the cashless reader and its telemetry, DEX reads of sales and errors, faults and service calls,
calorie disclosures for the products shown, and machines refurbished or moved. Users: `vendingOperator`.
- machines by location — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- machine with coils and prices — object page — pattern: object page
- telemetry faults and sold-out coils — worklist — pattern: worklist
- machine service and move history — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- price change across machines — transaction entry — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- calorie signs by machine — document view — has: `common.asset.labelPrint`

Models: `common.asset.asset`, `business.product`; missing *vendingMachine*, *machineColumn*, *dexRead*, *cashlessReader*.

### +vendingRoutes
Servicing machines on routes: routes by driver and day, the pre-kit picked in the warehouse from what telemetry says
each machine needs, the stop with fill counts, products pulled past their date, cleaning, and the van's stock. Users:
`vendingOperator`.
- routes by driver and day — calendar — pattern: calendar
- pre-kit by machine — worklist — has: `business.shipment.pickPackList`
- the stop: fill, pull and clean — mobile task — pattern: mobile task
- route map for today — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- van stock — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`

Models: `business.inventory`, `business.shipment`; missing *vendingRoute*, *routeVisit*, *preKit*, *productPull*.

### +vendingLocations
The places that host machines: location accounts with their contacts, the placement agreement and its commission rate,
commission statements and payments each month, new locations from lead to install, and locations that lose money.
Users: `vendingOperator`.
- host locations — list report — has: `common.party.directory`
- placement agreement — document view — has: `common.agreement.signaturePanel`
- commission statements — list report — has: `universal.screen.recordTotals` over `business.payment.payout`
- new locations to install — kanban — has: `business.customerRelationship.pipelineBoard`
- profit by location — analytical list — pattern: analytical list

Models: `common.agreement`, `business.payment.payout`, `common.place`; missing *hostLocation*, *placementAgreement*,
*locationCommission*.

### +vendingCollections
The cash in the machines: coin and bill collections by machine, counted in the count room against DEX sales, cashless
settlements from the processor, variances by machine and driver, and the bank deposit. `+laundryCollections`
(catalog-sectors-71-92.md) does the same for a laundromat; a merge should decide whether one app serves both. Users:
`vendingOperator`.
- collections by machine — transaction entry — pattern: transaction entry
- count room against DEX sales — reconciliation — pattern: reconciliation
- cashless settlements — list report — has: `universal.screen.recordTable` over `business.payment.payment`
- variances by machine and driver — analytical list — pattern: analytical list
- deposits against the bank — report — has: `universal.screen.recordTable` over `business.accounting.bankStatementLine`

Models: `business.payment`, `business.accounting`; missing *cashCollection*, *countRoomCount*, *cashlessSettlement*,
*collectionVariance*.

### +microMarkets
Unattended markets in break rooms: the self-checkout kiosk, the market's layout and fixtures, fresh food with use-by
dates, shrink found at each visit's count, and theft reports from the cameras. Users: `vendingOperator`.
- markets and kiosks — list report — pattern: list report
- market layout with fixtures — drawing — has: `universal.composed.floorPlan`
- fresh food by use-by date — worklist — pattern: worklist
- count and shrink at a visit — mobile task — has: `universal.screen.recordTable` over `business.inventory.stockCount`
- sales and shrink by market — analytical list — pattern: analytical list

Models: `business.inventory`, `retail.pointOfSale`; missing *microMarket*, *marketKiosk*, *freshItemDate*,
*marketShrink*.

### +bridalAppointments
The bride's appointment: booked online with the wedding date, budget, party size and the styles she likes, the stylist
assigned, gowns pulled before she arrives, gowns tried and favourites noted, the outcome (said yes, coming back, lost),
and the close rate by stylist. Users: `bridalShop`.
- bridal appointments by stylist — calendar — has: `universal.screen.booking`
- bride with wedding date and favourites — object page — has: `business.customerRelationship.customerOverview`
- gowns to pull before she arrives — worklist — pattern: worklist
- try-on photos — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- close rate by stylist — analytical list — pattern: analytical list

Models: `business.customerRelationship`, `common.event`; missing *bridalAppointment*, *gownTryOn*, *appointmentOutcome*.

### +gownOrders
The gown ordered from the designer: measurements taken and the size chosen from the designer's chart, the order signed
with its no-cancellation terms and the deposit, the ship date checked against the wedding date with rush fees, the
arrival inspected, the balance due before alterations, and pickup. Users: `bridalShop`.
- gown order with size and deposit — create and edit form — pattern: create and edit form
- signed order terms — document view — has: `common.agreement.signaturePanel`
- orders by ship date against wedding date — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- arrived gowns to inspect — worklist — pattern: worklist
- balances due before alterations — list report — pattern: list report

Models: `business.order.order`, `common.agreement`, `business.payment.payment`; missing *gownOrder*, *measurementSet*,
*designerSizeChart*, *rushFee*.

### +bridalParties
Bridesmaids and the wedding party: a party linked to the bride, the dress style and colour chosen, each member's size
and payment, the order placed when everyone has paid or the deadline passes, members far away ordering by phone, and
pickups by member. Users: `bridalShop`.
- wedding parties by order deadline — list report — pattern: list report
- party with members, sizes and payments — master-detail — pattern: master-detail
- members not yet paid — worklist — pattern: worklist
- party order to the designer — transaction entry — pattern: transaction entry
- pickups by member — checklist — pattern: checklist

Models: `business.order`, `business.payment`; missing *bridalParty*, *partyMemberOrder*.

### +designerLines
The designers a salon carries: its account with each, sample gowns bought and their cost, minimums to keep a line,
exclusivity by radius, discontinued styles, trunk shows booked with a designer, and the sample sale that clears old
samples. Users: `bridalShop`.
- designers and their terms — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- sample gowns on the floor — gallery — has: `business.product.catalogGrid`
- purchases against line minimums — analytical list — pattern: analytical list
- trunk shows by designer — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- samples for the sample sale — worklist — pattern: worklist

Models: `common.agreement`, `business.product`, `business.procurement`; missing *designerAccount*, *sampleGown*,
*lineMinimum*.

### +artInventory
The works a gallery holds: each artwork with images, title, date, medium, dimensions and edition, owned or consigned,
its location in the gallery, storage, on loan or out on approval, condition reports, provenance, framing and crating,
and the price history. `+collections` (catalog-sectors-71-92.md) is a museum's permanent collection. Users:
`artGallery`.
- artworks by artist — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- artwork with provenance and condition — object page — pattern: object page
- where each work is — map — has: `universal.screen.recordMap` over `common.place.place`
- out on approval and on loan — worklist — pattern: worklist
- provenance history — report — has: `universal.provenance.historyTimeline`

Models: `business.product`, `business.inventory`, `common.media`; missing *artwork*, *edition*, *provenanceEntry*,
*conditionReport*, *artworkLocation*.

### +artistConsignments
The artists a gallery represents: the consignment agreement with its split, term and exclusivity, works received and
returned with a receipt, sale proceeds held in trust for the artist as state consignment laws require, artist payouts
within the days the law or the agreement sets, statements, and production costs advanced against sales. Users:
`artGallery`.
- represented artists — list report — has: `common.party.directory`
- consignment agreement — document view — has: `common.agreement.signaturePanel`
- works received and returned — transaction entry — pattern: transaction entry
- artist payouts due — worklist — has: `universal.screen.recordTotals` over `business.payment.payout`
- artist statement — document view — has: `business.invoice.statement`

Models: `common.agreement`, `business.payment.payout`, `common.party`; missing *artistConsignment*, *consignmentReceipt*,
*artistPayout*, *trustBalance*, *artistAdvance*.

### +galleryExhibitions
Shows on the walls: the exhibition calendar, the checklist of works with prices, installation and lighting tasks,
the opening with invitations and RSVPs, the press release and price list, works lent by collectors for the show, and
sales by exhibition. Users: `artGallery`.
- exhibition calendar — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- exhibition checklist with prices — object page — pattern: object page
- installation tasks — task list — has: `business.workEffort.taskBoard`
- opening invitations and RSVPs — list report — pattern: list report
- sales by exhibition — report — pattern: report

Models: `common.event.event`, `participation`, `business.workEffort`; missing *exhibition*, *exhibitionChecklist*,
*exhibitionLoan*.

### +collectorSales
Selling to collectors: collectors with their interests and what they own, holds and reserves on works, invoices with
discounts, sales tax or a resale certificate, payment by installments, shipping and crating, the certificate of
authenticity, and the resale royalty owed where a law or agreement requires one. Users: `artGallery`.
- collectors and their interests — list report — has: `common.party.directory`
- collector with purchases and holds — object page — has: `business.customerRelationship.customerOverview`
- holds and reserves expiring — worklist — pattern: worklist
- artwork invoice with installments — create and edit form — has: `business.invoice.printableInvoice`
- shipping and crating — list report — has: `business.shipment.tracking`
- certificate of authenticity — document view — pattern: document view

Models: `business.customerRelationship`, `business.invoice`, `business.shipment`; missing *collector*, *artHold*,
*installmentPlan*, *certificateOfAuthenticity*, *resaleCertificate*.

### +artFairs
Art fairs: applications with their deadlines and fees, the booth plan and the works chosen for it, shipping, crating and
insurance to and from the fair, staff and travel, sales and holds made at the fair, and each fair's cost against its
sales. Users: `artGallery`.
- fairs and application deadlines — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- booth plan with works — drawing — has: `universal.screen.recordCards` over `common.place.place`
- fair shipping and insurance — list report — pattern: list report
- sales and holds at the fair — transaction entry — pattern: transaction entry
- fair cost against sales — report — pattern: report

Models: `common.event`, `business.shipment`, `business.budget`; missing *fairApplication*, *fairBooth*, *fairCost*.

### +chargerSites
Where chargers go: sites from lead to energised, the site host agreement with its revenue share or rent, utility
service and make-ready work, permits, the installation project, and sites by status on a map. Users:
`evChargingOperator`.
- sites by status — map — has: `universal.screen.recordMap` over `common.place.place`
- site from lead to energised — kanban — has: `business.customerRelationship.pipelineBoard`
- site host agreement — document view — has: `common.agreement.signaturePanel`
- permits and utility applications — list report — has: `universal.screen.recordBoard` over `industry.publicSector.permit.permitApplication`
- installation schedule — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`

Models: `common.place`, `common.agreement`, `business.project`; missing *chargingSite*, *siteHostAgreement*,
*makeReadyProject*, *utilityApplication*.

### +chargerNetwork
The chargers as a fleet: each charger and port with its model, firmware and status from the network over OCPP, faults
and remote resets, uptime by port against the 97% that grant rules require, technician dispatch and repairs, and the
uptime report filed with the state. Users: `evChargingOperator`.
- chargers and ports by status — list report — has: `universal.status.statusBoard`
- charger with faults and repairs — object page — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- faults to reset or dispatch — worklist — pattern: worklist
- uptime by port against target — analytical list — pattern: analytical list
- quarterly uptime report — document view — has: `universal.docs.report`

Models: `common.asset.asset`, `assetEvent`; missing *charger*, *chargerPort*, *chargerFault*, *uptimeReport*.

### +chargingSessions
Selling the charge: price plans by the kWh, the minute or the session with idle fees, sessions with energy delivered
and the receipt, members and fleet accounts billed monthly, roaming partners whose drivers charge on the network and
the settlement with each, and refunds for failed sessions. Users: `evChargingOperator`.
- sessions today — list report — pattern: list report
- price plans and idle fees — create and edit form — has: `universal.quantity.rateTable`
- fleet accounts and monthly bills — list report — has: `business.invoice.invoicesList`
- roaming settlement by partner — reconciliation — pattern: reconciliation
- failed sessions to refund — worklist — pattern: worklist

Models: `business.subscription`, `business.invoice`, `business.payment`; missing *chargingSession*, *chargingPricePlan*,
*roamingPartner*, *roamingSettlement*.

### +chargingIncentives
Money that pays for chargers: federal and state grants with their milestones and reimbursement claims, utility make-ready
rebates, low carbon fuel credits earned from the energy dispensed and sold, tax credits by site, and the data each
program requires reported on time. Users: `evChargingOperator`.
- grants and programs — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- reimbursement claim for a milestone — wizard — has: `universal.composed.wizard`
- fuel credits earned and sold — analytical list — pattern: analytical list
- program reports due — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- incentives by site — report — pattern: report

Models: `common.agreement`, `business.invoice`; missing *gridIncentive*, *grantMilestone*, *fuelCredit*,
*programReport*.

### +siteEnergy
Electricity behind the chargers: the utility account and rate for each site, monthly bills with demand charges, load
management that caps power at peak, solar and batteries where a site has them, and energy cost against session revenue
by site. Users: `evChargingOperator`.
- utility accounts and rates — list report — has: `universal.quantity.rateTable`
- utility bills with demand charges — list report — pattern: list report
- site load today — report — has: `universal.screen.recordTotals` over `science.measurement.reading`
- load limits by site — create and edit form — pattern: create and edit form
- energy cost against revenue — analytical list — pattern: analytical list

Models: `common.place`, `business.invoice`; missing *utilityAccount*, *utilityBill*, *demandCharge*, *loadLimit*.

### +partsCores
Cores and returns at an auto parts store: core charges on alternators, starters, batteries and calipers refunded when
the old part comes back, cores sorted and sent back to suppliers for credit, warranty and defective parts taken back
from customers and returned to the vendor, the credits those returns earn, and used oil, oil filters and lead
batteries taken from the public with the state fee and the hauler's pickup. Users: `autoPartsStore`.
- core return at the counter against the sale — transaction entry — pattern: transaction entry
- cores on hand by supplier to send back — worklist — pattern: worklist
- warranty and defective return with the failure — create and edit form — pattern: create and edit form
- vendor credits owed for cores and warranty — list report — pattern: list report
- used oil and battery take-back with hauler pickups — list report — pattern: list report
- core bank by part number — analytical list — pattern: analytical list

Models: `business.inventory.movement`, `business.procurement`; missing *coreCharge*, *coreReturn*, *warrantyReturn*,
*coreCredit*, *takeBackEntry*, *haulerPickup*.

### +partsStocking
What each parts store stocks: lost sales when a part was asked for and not on the shelf, coverage of the vehicles
registered around the store, stocking and destocking lists from the supplier's program, store-to-store transfers and
the hub's daily runs, and slow and obsolete parts returned under the supplier's stock adjustment allowance. Users:
`autoPartsStore`.
- lost sales by part and vehicle — analytical list — pattern: analytical list
- coverage against vehicles registered nearby — report — pattern: report
- stocking and destocking list to approve — worklist — has: `universal.rule.approvalInbox`
- store-to-store transfers and hub runs — list report — pattern: list report
- slow and obsolete parts for stock adjustment — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`

Models: `business.inventory`, `business.product.product`, `business.procurement`; missing *lostSale*,
*vehiclePopulation*, *stockingList*, *storeTransfer*, *stockAdjustmentAllowance*.

### +carrierActivations
A phone store's wireless carrier work as an authorised dealer or prepaid agent: new lines and upgrades activated with
the customer's number ported in, devices sold on carrier instalment plans, prepaid refills and bill payments, activation
commissions and spiffs from the carrier, chargebacks when a line cancels inside the window, and the carrier's monthly
commission statement checked against the store's activations. Users: `electronicsStore`.
- activation with port-in and device — wizard — has: `universal.composed.wizard`
- activations by rep and carrier — analytical list — pattern: analytical list
- carrier commission statement against activations — report — pattern: report
- chargebacks for early cancels — worklist — pattern: worklist
- prepaid refills and bill payments — list report — pattern: list report

Models: `retail.pointOfSale`, `business.payment`; missing *lineActivation*, *portRequest* (sensitive),
*carrierCommission*, *activationChargeback*, *prepaidRefill*.

### +protectionPlans
Protection plans sold with goods: the plan sold on each serial number with its provider, term and price, the store's
commission or the plan's cost, claims filed with the provider for a cracked screen, a broken prong or a lost stone, the
repair or replacement done, and plans that lapse or are cancelled for a refund. Users: `electronicsStore`,
`jewelryStore`.
- plans sold by serial and provider — list report — pattern: list report
- plan attach rate by salesperson — analytical list — pattern: analytical list
- plan claim with photos and the provider's decision — create and edit form — pattern: create and edit form
- plan claims in progress — kanban — has: `universal.screen.recordBoard` over `industry.insurance.claim.claim`
- provider remittance against plans sold — report — pattern: report

Models: `retail.pointOfSale`, `business.product.product`, `common.agreement`; missing *protectionPlan*, *planProvider*,
*planClaim*, *planCancellation*.

### +deviceTradeIns
Phones, tablets and laptops bought back or traded in: the IMEI or serial checked for a blacklist, a carrier lock and an
activation lock, the device graded by condition, the offer from the grade table, the data wiped with a certificate kept,
and devices refurbished for the shelf or sold in lots to wholesale buyers. Users: `electronicsStore`.
- trade-in check of IMEI, locks and blacklist — mobile task — pattern: mobile task
- grade table and offers by model — transaction entry — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- data wipe certificates — list report — pattern: list report
- devices to refurbish or sell in lots — kanban — pattern: kanban
- wholesale lot sales against cost — report — pattern: report

Models: `business.inventory`, `business.product.product`; missing *deviceTradeIn*, *imeiCheck*, *deviceGrade*,
*wipeCertificate*, *wholesaleLot*.

### +wireOrders
Orders passed between florists through relay networks: incoming orders from the network with the sender's card message
and delivery date, outgoing orders sent to a filling florist in another city, the network's fees and the filler's share,
rejected and reassigned orders, and the monthly clearinghouse statement reconciled order by order. Users: `florist`.
- incoming wire orders to accept — worklist — pattern: worklist
- send an order to a filling florist — create and edit form — pattern: create and edit form
- florists by city and network — list report — has: `common.party.directory`
- clearinghouse statement against orders — report — pattern: report
- rejected and reassigned orders — list report — pattern: list report

Models: `business.order.order`, `business.payment`; missing *wireOrder*, *relayNetwork*, *fillingFlorist*,
*clearinghouseStatement*.

### +floralRecipes
What goes into each design: the recipe of stems, greens and hard goods for every arrangement, its price from the shop's
markup on flowers and on hard goods, its cost at the day's stem prices, the design board for the day's orders, and the
production plan for Valentine's Day and Mother's Day with stems ordered from the wholesaler to match. Users: `florist`.
- arrangement recipe with stems and hard goods — master-detail — pattern: master-detail
- price from markup against stem cost — create and edit form — has: `business.pricing.priceSimulator`
- design board for today's orders — kanban — has: `business.order.ordersBoard`
- holiday production plan by design — transaction entry — pattern: transaction entry
- stem order to the wholesaler from the plan — list report — has: `universal.screen.recordTable` over `business.procurement.requisition`

Models: `business.product`, `business.procurement`; missing *floralRecipe*, *recipeStem*, *markupRule*,
*holidayPlan*.

### +floralEvents
Weddings, funerals and corporate work: the consultation with the colours and flowers chosen, the proposal priced piece
by piece from the recipes, the signed contract and its deposit, each event's pieces built and loaded by venue, vases and
arches lent and returned, and standing weekly arrangements for offices, hotels and restaurants. Users: `florist`.
- consultation inspiration photos — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- wedding proposal priced piece by piece — transaction entry — pattern: transaction entry
- contract and deposit — document view — has: `common.agreement.signaturePanel`
- events by date with their pieces — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- vases and arches lent and returned — list report — pattern: list report
- standing weekly arrangements — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`

Models: `business.project`, `common.agreement`, `business.subscription`; missing *floralEvent*, *eventPiece*,
*floralLoanItem*, *standingArrangement*.

### +dmeDocumentation
The papers each equipment claim needs: the standard written order, the face-to-face notes showing medical need, the
certificate of medical necessity for oxygen, prior authorization for power mobility and other listed items, proof of
delivery, and the capped rental months that end in ownership. Claims wait until every paper is in, and audit requests
are answered with the order's file. Users: `dmeSupplier`.
- papers due by order — checklist — pattern: checklist
- orders held for missing papers — worklist — pattern: worklist
- prior authorizations and their answers — list report — pattern: list report
- capped rental months and oxygen cycles — analytical list — pattern: analytical list
- audit request deadlines — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- the order's file — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `industry.healthcare`, `common.document`; missing *standardWrittenOrder* (sensitive), *faceToFaceNote*
(sensitive), *priorAuthorization* (sensitive), *deliveryProof*, *cappedRentalPeriod*, *auditRequest*.

### +dmeResupply
Supplies sent on a schedule: CPAP masks and filters, diabetic test strips, ostomy and incontinence supplies replaced at
the intervals the payer allows, the patient reached before each shipment to confirm need and use, CPAP usage data
downloaded, shipments packed and sent, and patients who stop answering. Users: `dmeSupplier`.
- resupply due by patient and item — worklist — pattern: worklist
- outreach call with need and use confirmed — create and edit form — pattern: create and edit form
- replacement intervals by item and payer — create and edit form — has: `universal.rule.decisionTableEditor`
- CPAP usage by patient — analytical list — has: `business.subscription.usageChart`
- resupply shipments to pack — list report — has: `business.shipment.pickPackList`
- patients not reached — list report — pattern: list report

Models: `industry.healthcare`, `business.shipment`, `business.subscription`; missing *resupplySchedule* (sensitive),
*replacementInterval*, *outreachContact* (sensitive), *usageDownload* (sensitive).

### +dmeAccreditation
Staying a Medicare equipment supplier: the accreditation and its survey, the supplier standards and the surety bond,
state licences by location, equipment cleaned and tracked between patients, recalls by serial number, complaints logged
and answered in the time allowed, and staff training on infection control and equipment setup. Users: `dmeSupplier`.
- accreditation, bond and licences by location — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- renewals and survey dates — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- equipment cleaning between patients — mobile task — pattern: mobile task
- recalls by serial number — worklist — pattern: worklist
- patient complaints and answers — kanban — has: `universal.screen.recordTable` over `business.support.supportCase`
- staff training by role — list report — pattern: list report

Models: `industry.publicSector.license`, `common.asset`, `business.support`; missing *supplierAccreditation*,
*suretyBond*, *cleaningRecord*, *equipmentRecall*, *patientComplaint* (sensitive).

### +customJewelry
Custom pieces from sketch to pickup: the customer's design brief and inspiration, loose diamonds and gems pulled on memo
from dealers with the date they go back, the CAD render the customer approves, wax and casting sent to the caster,
setting and finishing at the bench, the deposit and balance, and memo stones returned or bought. Users:
`jewelryStore`.
- design brief with inspiration photos — object page — pattern: object page
- stones on memo and their return dates — list report — pattern: list report
- CAD render to approve — document view — has: `common.agreement.signaturePanel`
- custom jobs by stage — kanban — has: `business.workEffort.taskBoard`
- casting and setting sent out — list report — pattern: list report
- memo stones to return or buy — worklist — pattern: worklist

Models: `business.workEffort`, `business.order.order`, `common.agreement`; missing *customJob*, *designBrief*,
*memoStone*, *memoAgreement*, *castingOrder*.

### +jewelryAppraisals
Appraisals and grading: each piece described with its metal and weight, stones measured and graded, lab reports from
GIA or IGI attached, photos, the value for insurance replacement or an estate, the signed appraisal document, and
reappraisals offered every few years to customers whose pieces have risen in value. Users: `jewelryStore`.
- appraisal intake with measurements and grades — create and edit form — pattern: create and edit form
- graded stones with lab reports — list report — pattern: list report
- appraisal photos — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- appraisal document — document view — has: `universal.docs.letter`
- reappraisals due — worklist — pattern: worklist

Models: `common.document`, `business.product`; missing *appraisal*, *gemstoneGrade*, *labReport*, *appraisalValue*.

### +layaways
Goods held for a customer who pays over time: the layaway opened with a deposit, the payment schedule and payments
taken, reminders before each payment, the item held in back stock, pickup on the last payment, and layaways cancelled
under the store's policy with its fee and refund. Users: `jewelryStore`, `sportingGoods`.
- open a layaway with a deposit — transaction entry — pattern: transaction entry
- layaways by status — list report — pattern: list report
- layaway payments due and late — worklist — pattern: worklist
- layaway policy and fees — create and edit form — pattern: create and edit form
- layaway balances outstanding — report — pattern: report

Models: `business.payment.payment`, `business.order.order`, `business.inventory`; missing *layaway*,
*layawayPayment*, *layawayPolicy*.

### +teamUniforms
Uniforms and gear for teams, schools and leagues: the team's order with each player's size, name and number,
decoration by screen print or embroidery done in house or sent out, the art proof the coach approves, the school or
league account billed against its purchase order, and orders handed out by team. Users: `sportingGoods`.
- team order with sizes, names and numbers — transaction entry — pattern: transaction entry
- art proof for the coach — document view — has: `common.agreement.signaturePanel`
- team orders by stage — kanban — has: `business.order.ordersBoard`
- decoration jobs sent out — list report — pattern: list report
- school and league accounts — list report — has: `common.party.directory`
- team order handout by player — checklist — pattern: checklist

Models: `business.order.order`, `business.product` (variant), `business.customerRelationship`; missing *teamOrder*,
*playerLine*, *decorationJob*, *artProof*.

### +huntFishLicences
Hunting and fishing licences sold as an agent of the state wildlife agency: licences, tags and stamps issued through the
state's system, the state's sweep of fees from the store's bank account, the commission the store keeps, voided sales,
and harvest check-ins where the store is a check station. Users: `sportingGoods`, `outfitter`.
- licence and tag sales by day — list report — pattern: list report
- state sweep against licence sales — report — has: `universal.screen.recordTable` over `business.accounting.bankStatementLine`
- voided licences to report — worklist — pattern: worklist
- harvest check-in at the counter — create and edit form — pattern: create and edit form
- agent agreement and bond — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`

Models: `retail.pointOfSale`, `common.agreement`; missing *licenceSale* (sensitive), *agentSweep*, *harvestCheckIn*.

### +donationIntake
Donated goods coming in: the drop-off door with a count by category, the donor's receipt for taxes with no value set by
the shop, home pickups on a truck route, donation bins and drives, and goods refused under the shop's rules or a CPSC
recall. Users: `thriftConsignment`.
- drop-off count by category — mobile task — pattern: mobile task
- donor receipts — document view — has: `universal.docs.letter`
- home pickups on a route — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- donation bins and drives — list report — pattern: list report
- refused and recalled items — list report — pattern: list report

Models: `common.party`, `business.shipment`; missing *donation*, *donorReceipt*, *donationPickup*, *donationBin*.

### +thriftProcessing
From the sorting room to the floor and out: goods sorted, priced and tagged by the hour, colour tags that rotate each
week with that week's discount, unsold goods pulled after their weeks, and salvage sold by the pound to textile, book
and metal buyers. Users: `thriftConsignment`.
- production by sorter and hour — analytical list — pattern: analytical list
- price guide by category — transaction entry — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- tag colour of the week — calendar — has: `universal.screen.recordCalendar` over `business.marketing.campaign`
- pulls of goods past their weeks — worklist — pattern: worklist
- salvage loads by the pound — list report — pattern: list report
- sell-through by tag colour — report — pattern: report

Models: `business.inventory`, `business.pricing`; missing *processingBatch*, *tagRotation*, *salvageLoad*.

### +dealerBooths
An antique or vintage mall's dealers: booths and cases rented by size, each item tagged with the dealer's code and sold
at the mall's registers, sales less commission netted against rent each month, the dealer's check and statement, the
hours dealers work the floor, and a waitlist for booths. Users: `thriftConsignment`.
- booths and cases on a floor plan — map — has: `universal.screen.recordCards` over `common.place.place`
- dealers and their agreements — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- sales by dealer code — analytical list — pattern: analytical list
- monthly dealer statement net of rent — document view — has: `business.invoice.statement`
- dealer checks — wizard — has: `universal.screen.recordTotals` over `business.payment.payout`
- booth waitlist — list report — has: `universal.screen.recordTable` over `industry.software.betaProgram.waitlistEntry`

Models: `common.place`, `common.agreement`, `business.payment.payout`; missing *dealerBooth*, *mallDealer*,
*dealerSale*, *dealerSettlement*.

### +courierRates
How a courier prices and bills: zone and mileage rates by service level (rush, same day, scheduled), weight and size
breaks, waiting time, after-hours and fuel surcharges, account price lists, orders taken online or by phone and priced
as they are entered, and invoices to accounts weekly or monthly. Users: `courierDelivery`.
- rates by zone and service level — transaction entry — has: `universal.quantity.rateTable`
- surcharges and waiting time — create and edit form — pattern: create and edit form
- delivery order with its price — transaction entry — pattern: transaction entry
- account price lists — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- account invoices by cycle — list report — has: `business.invoice.invoicesList`

Models: `business.pricing`, `business.invoice`; missing *zoneRate*, *serviceLevel*, *accessorialCharge*,
*fuelSurcharge*.

### +courierCustody
Deliveries that need a chain of custody: lab specimens, pharmacy orders, court filings and bank bags scanned at every
hand-off, temperature kept and logged for specimens and cold medicines, signatures from the authorised receiver, drivers
trained for HIPAA and bloodborne pathogens, and exceptions reported to the client. Users: `courierDelivery`.
- custody scan at each hand-off — mobile task — has: `universal.composed.custodyScan`
- temperature by tote — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- custody history by item — activity view — has: `universal.provenance.historyTimeline`
- custody exceptions to report — worklist — pattern: worklist
- driver training and expiry — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`

Models: `business.shipment.package`, `business.humanResources.employee`; missing *custodyScan*, *toteTemperature*,
*custodyException*, *courierTraining*.

### +lastMileRoutes
Routes run under contract for a national carrier or a retailer: the day's manifest imported, packages loaded onto each
route, delivery and exception scans, the carrier's scorecard of on-time delivery, damage and complaints, and the
contract settlement per stop or package checked against what was delivered. Users: `courierDelivery`.
- manifest import from the carrier — create and edit form — has: `universal.collection.importExport`
- packages and stops by route — list report — pattern: list report
- delivery exceptions — worklist — pattern: worklist
- carrier scorecard by driver — analytical list — pattern: analytical list
- contract settlement against deliveries — report — pattern: report

Models: `business.shipment.shipment`, `business.shipment.package`; missing *carrierManifest*, *routeAssignment*,
*deliveryException*, *carrierScorecard*, *contractSettlement*.

### +chauffeurDispatch
The day's rides for a limousine or car service: runs by vehicle and chauffeur, inbound flights tracked so pickups move
with delays, the chauffeur's status from on the way to on location, passenger on board and done, wait time and extra
stops added to the bill, names for the greeter sign, and rides farmed in from partner operators. Users:
`limoAndCharter`.
- today's runs by chauffeur — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- flights tracked for airport pickups — worklist — pattern: worklist
- chauffeur's ride with status — mobile task — pattern: mobile task
- vehicles on a live map — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- wait time and extra stops to bill — worklist — pattern: worklist
- rides farmed in from partners — list report — pattern: list report

Models: `industry.travel.reservation.booking`, `industry.travel.carrier.vehicle`; missing *chauffeurRun*,
*flightWatch*, *chauffeurStatus*, *waitTimeCharge*, *farmIn*.

### +charterCrewTraining
Who may fly which trip under Part 135: pilot certificates and medicals with their expiry, initial and recurrent ground
and flight training, the 135.293 and 135.297 checks and the 135.299 line check, aircraft and area qualifications, the
drug and alcohol testing program under part 120, and the records the FAA inspector reviews. Users: `airCharter`.
- pilots and their currency — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- checks and training due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- training event with grades and sign-off — create and edit form — pattern: create and edit form
- drug and alcohol tests and the random pool — list report — pattern: list report
- pilots qualified for a trip — report — pattern: report

Models: `business.humanResources.employee`, `industry.publicSector.license`; missing *pilotCertificate* (sensitive),
*airmanMedical* (sensitive), *checkRide*, *crewTrainingEvent*, *aviationDrugTest* (sensitive).

### +aviationSafety
A charter operator's safety management system: a flight risk assessment before every trip, hazard and safety reports
from anyone, risks assessed and mitigated, safety meetings and audits, and the measures the director of safety reviews.
Users: `airCharter`.
- flight risk assessment for a trip — create and edit form — pattern: create and edit form
- hazard and safety reports — kanban — has: `universal.screen.recordTable` over `business.support.supportCase`
- risk register with mitigations — analytical list — pattern: analytical list
- safety audits and findings — task list — pattern: task list
- safety measures by month — report — pattern: report

Models: `business.support`, `universal.rule`; missing *flightRiskAssessment*, *hazardReport*, *safetyRisk*,
*safetyAudit*.

### +managedAircraft
Aircraft owned by clients and flown by the operator: the management agreement, charter revenue shared with the owner,
the owner's own flights billed at cost, hangar, crew, insurance and maintenance passed through each month, federal
excise tax on charter and owner flights, and the owner's statement. Users: `airCharter`.
- managed aircraft and agreements — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- owner and charter flights by aircraft — list report — pattern: list report
- monthly costs to pass through — transaction entry — pattern: transaction entry
- federal excise tax by flight — report — pattern: report
- aircraft owner statement — document view — has: `business.invoice.statement`

Models: `common.agreement`, `common.asset`, `business.invoice`; missing *managementAgreement*, *ownerFlight*,
*passThroughCost*, *charterExciseTax*, *aircraftOwnerStatement*.

### +busDriverTraining
School bus drivers trained and certified: the state school bus certificate with its classroom and behind-the-wheel
hours, annual in-service training, the physical and drug tests, student management and special needs training,
trainers' sign-offs, and drivers kept off routes until a requirement is met. Users: `schoolBusContractor`.
- driver certification by state requirement — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- classroom and behind-the-wheel hours by driver — report — pattern: report
- in-service sessions and sign-in — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- certifications expiring — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- drivers held off routes — worklist — pattern: worklist

Models: `business.humanResources.employee`, `industry.publicSector.license`; missing *busDriverCertificate*,
*trainingHours*, *inServiceSession*.

### +studentRiders
Students on the bus beyond the route sheet: riders with special transport needs from their plan (wheelchair lift, car
seat or harness, an aide, door-to-door), behaviour incidents written up and sent to the school, parent notices of late
buses and stop changes, the youngest riders handed only to a listed adult, and camera footage requests. Users:
`schoolBusContractor`.
- riders with special transport needs — list report — pattern: list report
- bus behaviour incident write-up — create and edit form — pattern: create and edit form
- incidents sent to schools — worklist — pattern: worklist
- late bus and stop change notices — create and edit form — has: `common.communication.composer`
- camera footage requests — list report — pattern: list report

Models: `industry.education.student`, `industry.education.enrolment`; missing *riderNeed* (sensitive), *busIncident*
(sensitive), *authorisedAdult* (sensitive), *parentNotice*, *footageRequest*.

### +busCoverage
Filling every run each morning and afternoon: drivers who called out, spare drivers and licensed office staff put on
open routes, spare buses swapped in for buses down, runs doubled up or late, and coverage reported to the district with
the penalties its contract sets for missed runs. Users: `schoolBusContractor`.
- driver call-outs today — worklist — pattern: worklist
- coverage board by route — kanban — has: `universal.status.statusBoard`
- spare buses and buses down — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- missed and late runs for the district — report — pattern: report
- penalties under the contract — list report — pattern: list report

Models: `industry.travel.route`, `common.asset`, `business.humanResources.employee`; missing *callOut*, *runCoverage*,
*busSwap*, *missedRun*, *contractPenalty*.

### +ferryPasses
Ferry fares beyond the single ticket: commuter books and monthly passes, resident and island discounts with proof of
address, vehicle fares by length, freight and truck reservations, group and school rates, and passes counted at the
gate. Users: `ferryOperator`.
- fares by passenger, vehicle length and freight — transaction entry — has: `universal.quantity.rateTable`
- passes and commuter books — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- resident discount with proof of address — create and edit form — pattern: create and edit form
- pass scans at the gate — mobile task — has: `universal.composed.passScan`
- freight and truck reservations — calendar — pattern: calendar

Models: `travel.fare`, `business.subscription`; missing *ferryPass*, *residentDiscount* (sensitive), *vehicleFare*,
*freightReservation*, *passScan*.

### +maritimeSecurity
Vessel and terminal security under the Maritime Transportation Security Act: the approved security plan and the
security officers, MARSEC levels set by the Coast Guard, passenger and vehicle screening by level, TWIC cards held by
crew and terminal staff, security drills and exercises, and incidents reported. Users: `ferryOperator`.
- security plan and its amendments — library — has: `universal.screen.recordTable` over `common.document.document`
- MARSEC level and screening by sailing — checklist — pattern: checklist
- TWIC cards by person — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- security drills and exercises — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- security incidents — kanban — has: `universal.screen.recordTable` over `business.support.supportCase`

Models: `common.document`, `industry.publicSector.license`; missing *securityPlan*, *marsecLevel*, *screeningRecord*,
*twicCard* (sensitive), *securityDrill*, *securityIncident*.

### +overseasSourcing
Buying from factories abroad: suppliers and their audits, samples requested and approved, purchase orders with a deposit
and balance in the supplier's currency, production milestones, pre-shipment inspections with the defects found, and
payments wired at the day's exchange rate. Users: `importExportTrader`.
- factory scorecards with audits — report — has: `business.procurement.supplierScorecard`
- samples and approvals — kanban — pattern: kanban
- purchase order with deposit and balance — object page — pattern: object page
- production milestones by order — gantt — has: `business.project.milestoneTimeline`
- pre-shipment inspection with defects — mobile task — pattern: mobile task
- supplier payments in currency — list report — has: `universal.screen.recordTable` over `business.payment.payment`

Models: `business.procurement`, `business.payment`, `universal.quantity.exchangeRate`; missing *factoryAudit*,
*sampleRequest*, *productionMilestone*, *preShipmentInspection*, *supplierDeposit*.

### +customsCompliance
Duty and the records an importer of record keeps: importer security filings sent before loading, entries from the
customs broker checked against the invoice and classification, duty, Section 301 and antidumping rates by product,
post-summary corrections, drawback claims on goods exported again, export licences under the EAR, and the five-year
record kept for audits. Users: `importExportTrader`.
- importer security filings by shipment — worklist — pattern: worklist
- broker entries against invoice and HS code — report — pattern: report
- duty and extra tariff rates by product — create and edit form — has: `universal.rule.decisionTableEditor`
- drawback claims — list report — pattern: list report
- export licences and their use — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- entry records kept five years — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `universal.classification`, `business.shipment`, `common.document`; missing *importerSecurityFiling*,
*entryReview*, *tariffRate*, *drawbackClaim*, *exportLicence*.

### +sellerOnboarding
Brings sellers onto the marketplace: the application, identity and business verification with tax forms, the INFORM
Act check and annual recertification for high-volume sellers, seller tiers and plans, and the health score that keeps a
seller selling. Users: `marketplaceOperator`.
- seller applications to approve — worklist — has: `universal.rule.approvalInbox`
- identity and business verification with tax forms — wizard — has: `universal.composed.wizard`
- high-volume sellers due for INFORM recertification — worklist — pattern: worklist
- seller tiers and plans — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- seller health score — object page — pattern: object page

Models: `common.party`, `business.customerRelationship`, `business.subscription`; missing *marketSeller*,
*sellerVerification* (sensitive), *informRecertification*, *sellerHealthScore*.

### +marketListings
The listings sellers publish: new and changed listings in a review queue, the prohibited and restricted items rules,
the category tree with its required attributes, listing quality, and how search ranks and boosts listings. Users:
`marketplaceOperator`.
- listings to review — worklist — pattern: worklist
- prohibited and restricted items rules — create and edit form — has: `universal.rule.decisionTableEditor`
- category tree with required attributes — hierarchy view — has: `universal.hierarchy.tree`
- listing quality by seller — analytical list — pattern: analytical list
- search ranking and boosts — create and edit form — pattern: create and edit form

Models: `business.product`, `universal.classification`; missing *marketListing*, *listingReview*, *prohibitedItemRule*,
*searchBoost*.

### +sellerPayouts
Money owed to sellers: the take rate and fee schedule by category and plan, each order split into seller proceeds and
platform fees, payouts on their schedule, holds and rolling reserves on risky sellers, payouts reconciled to the payment
processor, and Form 1099-K for each seller. Users: `marketplaceOperator`.
- take rate and fee schedule by category — create and edit form — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- order splits into proceeds and fees — list report — pattern: list report
- payout schedule — calendar — has: `universal.screen.recordTotals` over `business.payment.payout`
- holds and rolling reserves — worklist — pattern: worklist
- payouts reconciled to the processor — report — has: `universal.screen.recordTable` over `business.accounting.bankStatementLine`
- 1099-K by seller — document view — has: `universal.docs.report`

Models: `business.payment`, `business.pricing`, `business.accounting`; missing *takeRateSchedule*, *orderSplit*,
*sellerPayout*, *payoutHold*, *sellerTaxForm* (sensitive).

### +trustSafety
Keeps the marketplace safe: reports from buyers and sellers, fraud and counterfeit signals, enforcement actions from a
warning to a ban, appeals against them, intellectual property takedown notices with counter-notices, and the
enforcement totals published each year. Users: `marketplaceOperator`.
- reports and flags to triage — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- fraud and counterfeit signals by account — analytical list — pattern: analytical list
- enforcement action on an account — object page — pattern: object page
- appeals — kanban — pattern: kanban
- takedown notice and counter-notice deadlines — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- enforcement totals by year — report — pattern: report

Models: `business.support`, `common.party`; missing *safetyReport*, *riskSignal*, *enforcementAction*,
*enforcementAppeal*, *takedownNotice*.

### +buyerProtection
Disputes between buyers and sellers: a buyer opens a claim for an item not received or not as described, the seller has
a window to answer in the message thread, the platform decides, refunds the buyer and recovers from the seller, and
tracks claim rates by seller. Users: `marketplaceOperator`.
- open a protection claim — wizard — pattern: wizard
- claims awaiting a seller answer — worklist — pattern: worklist
- buyer and seller message thread — document view — has: `common.communication.threadView`
- claim decision with refund and seller recovery — transaction entry — pattern: transaction entry
- claim rate by seller — analytical list — pattern: analytical list

Models: `business.order`, `business.payment`, `common.communication`; missing *protectionClaim*, *claimDecision*,
*sellerRecovery*.

### +marketplaceMetrics
How the marketplace is doing: gross merchandise value and net revenue at the take rate, liquidity (listings that sell
and how fast), buyer and seller cohorts, and supply and demand by category and region. Users: `marketplaceOperator`.
- GMV, take rate and net revenue — overview — pattern: overview
- liquidity by category — analytical list — pattern: analytical list
- buyer and seller cohorts — report — pattern: report
- supply and demand by region — map — has: `universal.screen.recordMap` over `common.place.place`

Models: `business.order`, `business.payment`, `common.place`; missing *marketplaceKpi*, *cohortSnapshot*.

### +boxCuration
Plans what goes in each cycle's box: the theme, the items chosen against a cost per box, variants by subscriber
profile (size, skin type, diet), samples and full-size products sourced from brands on promotion deals, and the reveal
content for subscribers. Users: `subscriptionBox`.
- cycle themes on the calendar — calendar — has: `universal.screen.recordCalendar` over `business.marketing.campaign`
- items for a box against cost per box — master-detail — has: `universal.screen.recordTree` over `business.product.component`
- box variants by subscriber profile — create and edit form — has: `universal.rule.decisionTableEditor`
- brand sample and promotion deals — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- reveal content and item cards — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`

Models: `business.product`, `business.marketing`, `common.agreement`; missing *boxCycle*, *boxVariant*, *curatedItem*,
*brandSampleDeal*.

### +boxBillingCycles
Charges subscribers on the cycle: the billing date and the cut-off for each cycle, monthly and prepaid plans, skips and
pauses, gift subscriptions, failed cards retried, and cancellation online with the renewal notices the automatic
renewal laws require. Users: `subscriptionBox`.
- billing date and cut-off by cycle — calendar — pattern: calendar
- subscribers by plan — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- skips, pauses and gift subscriptions — list report — pattern: list report
- failed cards to retry — worklist — pattern: worklist
- renewal notices and online cancellation — worklist — has: `universal.docs.letter`

Models: `business.subscription`, `business.payment`; missing *billingCycle*, *subscriptionSkip*, *giftSubscription*,
*renewalNotice*.

### +boxKitting
Builds each cycle's boxes: the build plan by variant from the cycle's billed count, items received against it, kitting
stations assembling boxes by variant, short items with substitutes, and the ship window by carrier. Users:
`subscriptionBox`.
- build plan by variant — report — pattern: report
- items received against the build plan — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- kitting stations by variant — kanban — has: `universal.screen.recordBoard` over `industry.manufacturing.productionRun.productionRun`
- short items and substitutes — worklist — pattern: worklist
- ship window by carrier — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`

Models: `business.inventory`, `business.product`, `business.shipment`; missing *kitBuildPlan*, *kitSubstitution*,
*shipWindow*.

### +boxChurn
Who stays and who leaves: retention by signup cohort and cycle, cancellation reasons, save offers made at cancellation
and their take-up, lifetime value against acquisition cost, and win-back campaigns to lapsed subscribers. Users:
`subscriptionBox`.
- retention by signup cohort — analytical list — pattern: analytical list
- cancellation reasons — report — pattern: report
- save offers and take-up — list report — has: `business.pricing.promotionEditor`
- lifetime value against acquisition cost — report — has: `business.subscription.usageChart`
- win-back campaigns — list report — has: `universal.screen.recordChart` over `business.marketing.campaign`

Models: `business.subscription`, `business.marketing`; missing *cancellationReason*, *saveOffer*, *retentionCohort*.

### +boxPreferences
What each subscriber wants: the profile quiz at signup, ratings of past items, items already received so none repeat,
and add-ons bought into the next box. Users: `subscriptionBox`.
- profile quiz at signup — wizard — has: `universal.composed.wizard`
- subscriber profile with past boxes — object page — has: `business.customerRelationship.customerOverview`
- ratings of past items — analytical list — pattern: analytical list
- add-ons for the next box — list report — has: `business.product.catalogGrid`

Models: `business.customerRelationship`, `business.product`; missing *subscriberProfile*, *itemRating*, *boxAddOn*.

### +marketVendors
The market's vendors: applications each season, producer verification that vendors grow or make what they sell with
farm visits, product categories and the mix the market wants, vendor permits (health department, cottage food,
certified scales) and insurance certificates. Users: `farmersMarketOrganizer`.
- vendor applications for the season — worklist — has: `universal.rule.approvalInbox`
- producer verification with a farm visit — checklist — pattern: checklist
- vendors by product category — list report — has: `common.party.directory`
- vendor permits and insurance expiring — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- vendor rules agreement — document view — has: `common.agreement.signaturePanel`

Models: `common.party`, `common.agreement`, `common.compliance.credential`; missing *marketVendor*,
*producerVerification*, *vendorPermit*.

### +stallFees
Stalls and what vendors pay for them: the stall map with sizes and power, season and daily stall assignments, fees by
the day, the season or a share of sales, invoices and payments, and vendor balances owed. Users:
`farmersMarketOrganizer`.
- stall map with sizes and power — drawing — has: `universal.screen.recordCards` over `common.place.place`
- stall assignments for the season — list report — pattern: list report
- stall fee schedule — create and edit form — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- vendor invoices and payments — list report — has: `business.invoice.invoicesList`
- vendor balances owed — report — has: `business.invoice.agingChart`

Models: `common.place`, `business.invoice`, `business.payment`; missing *stall*, *stallAssignment*, *stallFee*,
*salesShareReport*.

### +marketDays
Runs each market day of the season: the season calendar, vendor check-in and the day's stall layout, the setup and
breakdown checklist, weather calls and cancellations sent to vendors, shopper counts, and the day's report. Users:
`farmersMarketOrganizer`.
- market days in the season — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- vendor check-in for the day — mobile task — pattern: mobile task
- setup and breakdown checklist — checklist — pattern: checklist
- weather call to vendors — create and edit form — has: `common.communication.composer`
- shopper counts and day report — report — pattern: report

Models: `common.event`, `common.place`, `common.communication`; missing *marketDay*, *vendorCheckIn*, *shopperCount*.

### +marketTokens
The market's SNAP program: EBT cards run at the market booth for tokens, incentive tokens matched from a grant (Double
Up or a GusNIP project) up to a daily cap, vendors turning tokens in after the market for reimbursement, the EBT
settlement against the processor, the market's FNS authorisation, and the grant's reports. Users:
`farmersMarketOrganizer`.
- token issue at the market booth — transaction entry — pattern: transaction entry
- incentive match against the daily cap — create and edit form — has: `universal.rule.decisionTableEditor`
- vendor token redemption and reimbursement — list report — has: `universal.screen.recordTotals` over `business.payment.payout`
- EBT settlement against the processor — report — has: `universal.screen.recordTable` over `business.accounting.bankStatementLine`
- FNS authorisation and renewal — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- incentive grant report — document view — has: `universal.docs.report`

Models: `business.payment`, `business.accounting`, `common.agreement`; missing *marketTokenIssue*, *tokenRedemption*,
*incentiveMatch*, *ebtSettlement*.

### +fishingTrips
Books the boats' trips: private charters and shared trips sold by the seat, half-day, full-day and overnight trips by
boat, deposits and balances, weather calls with rebooking or refunds, and passengers' fishing licences and waivers.
Users: `boatCharter`.
- trips by boat — calendar — has: `universal.screen.recordCalendar` over `industry.hospitality.reservation.reservation`
- book a private or shared trip — wizard — has: `universal.screen.booking`
- seats left on shared trips — list report — pattern: list report
- weather call with rebooking or refund — worklist — pattern: worklist
- passenger manifest with licences and waivers — checklist — has: `common.agreement.signaturePanel`

Models: `industry.travel.reservation`, `common.event`, `common.agreement`; missing *fishingTrip*, *tripSeat*,
*weatherCall*, *passengerLicence*.

### +charterCaptains
The captains and deckhands: Coast Guard licences (six-pack or Master) and their renewals with medical certificates, the
drug testing program with random selections, crew assigned to each trip, and crew pay with day rates and tips. Users:
`boatCharter`.
- captains' licences and medical certificates — list report — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- random drug test selections — worklist — pattern: worklist
- crew assigned to trips — calendar — has: `universal.screen.recordCalendar` over `industry.professionalServices.utilization.staffingAssignment`
- crew day rates and tips — report — has: `business.payroll.payRunWizard`

Models: `common.compliance.credential`, `business.payroll`, `business.humanResources`; missing *captainLicence*
(sensitive), *drugTestRecord* (sensitive), *tripCrewAssignment*.

### +charterFuel
Fuel the boats burn: fuel taken at the dock by boat, gallons and engine hours per trip, burn per hour against the
boat's normal, fuel cost per trip, and the fuel surcharge set from the price per gallon. Users: `boatCharter`.
- fuel taken by boat — transaction entry — pattern: transaction entry
- gallons and engine hours per trip — list report — has: `universal.screen.recordTable` over `science.measurement.reading`
- burn per hour against normal — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- fuel surcharge by price per gallon — create and edit form — has: `universal.quantity.rateTable`

Models: `common.asset`, `science.measurement`; missing *fuelLog*, *fuelSurcharge*.

### +boatLivery
Rental boats out to renters: the renter's boater education card checked, the orientation checklist before leaving the
dock, the area map with no-go zones, boats out on the water with their due-back times, and damage and fuel on return.
Users: `boatCharter`.
- boater card check — create and edit form — pattern: create and edit form
- orientation checklist before departure — checklist — pattern: checklist
- area map with no-go zones — map — has: `universal.composed.noGoZones`
- boats out and due back — worklist — has: `universal.status.statusBoard`
- return with damage and fuel — mobile task — pattern: mobile task

Models: `common.asset`, `common.agreement`, `common.place`; missing *liveryCheckout*, *boaterCard* (sensitive),
*returnInspection*.

### +charterCatch
What each trip caught: catch by species with photos for marketing, the season's size and bag limits by species, the
for-hire logbook filed after each trip with the federal and state agencies, and charter permits with their renewals.
Users: `boatCharter`.
- catch report with photos — mobile task — has: `common.media.uploader`
- size and bag limits by species — list report — has: `universal.rule.decisionTableEditor`
- for-hire logbook entries to file — worklist — pattern: worklist
- charter permits and renewals — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- catch gallery — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`

Models: `common.media`, `common.compliance.credential`; missing *catchReport*, *speciesLimit*, *forHireLogbookEntry*.

### +vmiAccounts
Stock the distributor keeps at a customer's site: each closet, kitchen or line with its par levels by item, the rep's
count on a handheld, the replenishment order made from count against par, what each site used by month, and usage
reports the facility manager reviews against budget. Users: `jansanDistributor`.
- customer sites with their par levels — master-detail — pattern: master-detail
- count a supply closet against par — mobile task — has: `universal.screen.recordTable` over `business.inventory.stockCount`
- replenishment orders from counts — worklist — pattern: worklist
- usage by site and month — analytical list — pattern: analytical list
- usage against budget for the facility manager — report — pattern: report

Models: `business.inventory`, `business.order.order`, `common.place`; missing *vmiLocation*, *parLevel*,
*siteCount*, *usageBudget*.

### +customPackaging
Printed boxes, bags, labels and cups made for one customer: the spec with size, board and print colors, artwork and
proofs approved by the customer, plates and dies charged once and kept on file, the run placed with a converter with its
minimum and overrun allowance, and the finished stock held for the customer and released against a blanket order.
Users: `jansanDistributor`.
- packaging specs by customer — list report — pattern: list report
- artwork proof for approval — document view — has: `universal.screen.recordDetail` over `common.document.document`
- plates and dies on file — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- print runs at converters — kanban — pattern: kanban
- customer-owned stock and blanket releases — object page — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`

Models: `business.product`, `business.procurement`, `common.document`, `common.asset`; missing *packagingSpec*,
*artworkProof*, *printJob*, *plateOrDie*, *blanketOrder*.

### +dispenserPlacements
Towel, tissue and soap dispensers and floor machines placed at customers: each unit installed by location, the
agreement that loans it against refill purchases, refills bought against the commitment, units pulled when a customer
leaves, and floor machine repairs and loaners. Users: `jansanDistributor`.
- dispensers placed by customer and location — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- loan agreement with refill commitment — object page — has: `common.agreement.signaturePanel`
- refills bought against commitment — report — pattern: report
- units to pull back — worklist — pattern: worklist
- floor machine repairs and loaners — kanban — pattern: kanban

Models: `common.asset`, `common.agreement`, `business.order`; missing *dispenserPlacement*, *refillCommitment*,
*equipmentRepair*.

### +shipDebitClaims
Manufacturer special pricing for a customer contract: the agreement with contract cost by item and customer, sales
billed below list cost, the ship-and-debit claim filed with the manufacturer for the difference, claims paid or
rejected, and contracts that end. Users: `jansanDistributor`.
- special pricing agreements by manufacturer — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- contract cost by item and customer — create and edit form — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- claims to file from contract sales — worklist — pattern: worklist
- claims paid and rejected — report — pattern: report
- contract end dates — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`

Models: `common.agreement`, `business.pricing`, `business.order.order`; missing *specialPricingAgreement*,
*shipDebitClaim*, *claimRejection*.

### +coopMembers
The member-owners of a cooperative grocery: joining with the equity share paid at once or in installments, the
household on one membership, the member number looked up at the register, equity paid to date, members gone inactive,
and equity refunded when a member withdraws as the bylaws allow. Users: `groceryCoop`.
- member-owners and equity paid — list report — pattern: list report
- join the co-op with an installment plan — wizard — has: `universal.composed.wizard`
- member with household and purchases — object page — has: `business.customerRelationship.customerOverview`
- installments due and overdue — worklist — pattern: worklist
- withdrawals and equity refunds — worklist — pattern: worklist
- equity by class and year — report — pattern: report

Models: `common.membership`, `business.payment`; missing *memberOwner* (sensitive), *equityShare*,
*equityInstallment*, *memberWithdrawal*.

### +patronageDividends
Profit returned to members by what they bought: purchases by member for the year from the register, the patronage
dividend the board declares, each member's allocation split into the cash part and the part retained as equity, the
written notices of allocation, Form 1099-PATR, and retained patronage revolved out in later years. Users: `groceryCoop`.
- member purchases for the year — analytical list — pattern: analytical list
- declare the dividend and allocate — wizard — has: `universal.composed.wizard`
- allocations by member — list report — pattern: list report
- notices of allocation and 1099-PATR — document view — has: `business.invoice.printableInvoice`
- retained patronage to revolve — report — pattern: report
- dividend checks and store credit paid — list report — has: `universal.screen.recordTable` over `business.payment.payment`

Models: `business.tax`, `business.payment`, `retail.pointOfSale`; missing *patronageAllocation*,
*patronageNotice* (sensitive), *retainedPatronage*.

### +coopMemberPerks
What membership earns at the register: the member discount and member sale days, member-only prices on items, the
income-qualified food access program with its larger discount and equity help, and working members' hours that earn a
discount. Users: `groceryCoop`.
- member discounts and sale days — create and edit form — has: `business.pricing.promotionEditor`
- member-only prices — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- food access enrolment and renewal — worklist — pattern: worklist
- working member hours — calendar — pattern: calendar
- discounts given by program — report — pattern: report

Models: `business.pricing`, `common.membership`, `retail.pointOfSale`; missing *memberDiscount*,
*foodAccessEnrolment* (sensitive), *workingMemberShift*.

### +memberLoans
Money members lend for a new store or a remodel: the campaign with its goal and terms, member loans and preferred
shares by term and rate, notes signed, interest paid each year, and principal repaid when due. The campaign stays inside
the state securities exemption the co-op relies on. Users: `groceryCoop`.
- campaign with goal and pledges — overview — pattern: overview
- member loans and preferred shares — list report — pattern: list report
- sign a member loan note — wizard — has: `common.agreement.signaturePanel`
- interest due by year — report — pattern: report
- principal repayments due — calendar — pattern: calendar

Models: `common.agreement`, `business.payment`, `business.accounting`; missing *loanCampaign*, *memberLoan* (sensitive),
*preferredShare*, *loanRepayment*.

### +seafoodTrade
Receiving temperatures, the daily price list by species, country-of-origin labels and lot trace.
Users: seafoodWholesaler.

Screens:
- receiving check with temperatures — mobile task — has: `universal.composed.receivingCheck`
- daily price list — document view — pattern: document view
- origin and catch method labels — document view — has: `universal.composed.paperForm`
- lot trace — hierarchy view — has: `universal.composed.lotTrace`

Models: uses `business.inventory`, `business.pricing`; missing `seafoodLot`, `dailyPrice`.

### +flowerWholesale
Box lots received with stem counts, the daily availability sheet, florists' standing orders and holiday pre-books.
Users: flowerWholesaler.

Screens:
- box lots received with stem counts — transaction entry — pattern: transaction entry
- daily availability sheet — document view — pattern: document view
- standing orders by florist — list report — pattern: list report
- holiday pre-books — list report — pattern: list report

Models: uses `business.inventory`; missing `boxLot`, `prebook`.

### +equipmentDealer
Whole goods, trade-in appraisals, floor plan curtailments, parts and service.
Users: farmEquipmentDealer.

Screens:
- whole goods in stock — list report — pattern: list report
- trade-in appraisal — create and edit form — pattern: create and edit form
- floor plan curtailments — list report — pattern: list report
- parts — list report — has: `universal.composed.partsCatalog`

Models: uses `business.inventory`; missing `wholeGood`, `tradeAppraisal`, `floorPlanNote`.

### +rvSales
Units, deals, the walk-through at delivery and warranty claims to the maker.
Users: rvDealer.

Screens:
- units in stock — list report — pattern: list report
- deal — transaction entry — has: `universal.composed.dealWorksheet`
- delivery walk-through — checklist — has: `universal.composed.rvWalkthrough`
- warranty claims to the maker — worklist — pattern: worklist

Models: uses `business.order`; missing `rvUnit`, `walkthrough`, `warrantyClaim`.

### +boatSales
Boats in stock, deals, sea trials and boat show orders; slips and service from the marina apps.
Users: boatDealer.

Screens:
- boats in stock — list report — pattern: list report
- deal — transaction entry — has: `universal.composed.dealWorksheet`
- sea trial — mobile task — has: `universal.composed.seaTrial`
- boat show orders — list report — pattern: list report

Models: uses `business.order`; missing `boatUnit`, `seaTrial`.

### +bikeShop
Bike fits with measurements, repair tickets, rentals and serials registered.
Users: bikeShop.

Screens:
- bike fit — create and edit form — pattern: create and edit form
- repair tickets — worklist — pattern: worklist
- rentals — list report — pattern: list report
- serials registered — list report — pattern: list report

Models: uses `industry.retail.pointOfSale`; missing `bikeFit`, `repairTicket`.

### +bookstore
Special orders, author events, consigned local authors and returns to publishers.
Users: bookstore.

Screens:
- special orders — worklist — pattern: worklist
- author events — calendar — pattern: calendar
- local author consignment — list report — pattern: list report
- returns to publishers — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `specialOrder`, `authorEvent`, `publisherReturn`.

### +hobbyStore
The card buylist with cash and credit prices, game nights and preorders.
Users: hobbyGameStore.

Screens:
- card buylist — transaction entry — pattern: transaction entry
- game nights — calendar — pattern: calendar
- preorders — list report — pattern: list report

Models: uses `business.inventory`; missing `buylistEntry`, `gameNight`, `preorder`.

### +applianceDelivery
Deliveries and haul-aways, installs, protection plans and maker rebates.
Users: applianceStore.

Screens:
- delivery and haul-away route — map view — has: `universal.composed.routeLine`
- install checklist — checklist — pattern: checklist
- protection plans sold — list report — pattern: list report
- maker rebates — list report — pattern: list report

Models: uses `business.shipment`; missing `delivery`, `rebateClaim`, `protectionPlan`.

### +paintCounter
Tint formulas, contractor job accounts and VOC limits by region.
Users: paintStore.

Screens:
- tint formula — transaction entry — has: `universal.composed.colorMatch`
- contractor job accounts — list report — pattern: list report
- VOC limits by product and region — list report — pattern: list report

Models: uses `business.inventory`; missing `tintFormula`, `vocLimit`.

### +butcherCounter
Whole animals broken down with their yield, custom cut orders and scale labels.
Users: butcherShop.

Screens:
- carcass breakdown and yield — transaction entry — pattern: transaction entry
- custom cut orders — create and edit form — has: `universal.composed.cutSheet`
- scale labels — document view — has: `universal.composed.paperForm`

Models: uses `business.inventory`; missing `carcassBreakdown`, `scaleLabel`.

### +dispensary
The customer's purchase limits today, the state tracking sync, the menu, ID checks and cash drops.
Users: cannabisDispensary.

Screens:
- purchase limit check — mobile task — pattern: mobile task
- state tracking sync — list report — pattern: list report
- menu — card list — pattern: object page
- ID check — mobile task — has: `universal.composed.idCheck`
- cash drops — transaction entry — has: `universal.composed.cashCount`

Models: uses `industry.retail.pointOfSale`, `common.compliance`; missing `purchaseLimit`, `trackingPackage`.

### +quiltShop
Fabric cut from the bolt by the yard, the longarm quilting queue and the block-of-the-month club.
Users: quiltShop.

Screens:
- cut from the bolt — mobile task — pattern: mobile task
- longarm quilting queue — worklist — pattern: worklist
- block-of-the-month club — list report — pattern: list report

Models: uses `business.inventory`; missing `fabricBolt`, `longarmJob`.

### +farmSupply
Custom feed mixes, restricted-use pesticides, vaccines kept cold and charge accounts.
Users: farmSupplyStore.

Screens:
- custom feed mix — transaction entry — has: `universal.composed.feedMix`
- restricted-use pesticide sales — list report — has: `universal.composed.restrictedSaleLog`
- vaccine cooler temperatures — transaction entry — pattern: transaction entry
- charge accounts — list report — pattern: list report

Models: uses `business.inventory`; missing `feedMix`, `chargeAccount`.

### +forwarding
House bills of lading, container bookings, consolidations and shipment milestones.
Users: freightForwarder.

Screens:
- house bill of lading — document view — pattern: document view
- container bookings — list report — pattern: list report
- consolidation into a container — transaction entry — has: `universal.composed.consolidationPlan`
- shipment milestones — list report — pattern: list report

Models: uses `business.shipment`; missing `houseBill`, `consolidation`.

### +customsEntries
Entry summaries with duty by line, classification, security filings and bonds.
Users: customsBroker.

Screens:
- entry summary with duty by line — transaction entry — pattern: transaction entry
- classification — object page — has: `universal.classification.codePicker`
- security filings — list report — pattern: list report
- bonds — list report — pattern: list report

Models: uses `common.compliance`; missing `entry`, `entryLine`, `bond`.

### +coldStorage
Room temperatures and alarms, pallet positions, blast freezing and lot rotation.
Users: coldStorageWarehouse.

Screens:
- room temperatures and alarms — overview — has: `universal.composed.roomTemps`
- pallet positions — list report — has: `universal.composed.binCards`
- blast freezing — worklist — pattern: worklist
- lot rotation — hierarchy view — has: `universal.composed.lotTrace`

Models: uses `business.inventory`; missing `coldRoom`, `temperatureReading`.

### +charters
Quotes from miles and hours, trip itineraries, drivers' duty and coach inspections.
Users: motorcoachCharter.

Screens:
- charter quote — transaction entry — pattern: transaction entry
- trip itinerary — object page — pattern: object page
- drivers' duty — list report — pattern: list report
- coach inspections — checklist — pattern: checklist

Models: uses `business.pricing`; missing `charter`, `charterQuote`.

### +repairStationWork
Work orders with task cards signed by mechanic and inspector, airworthiness directives, parts trace and return to service.
Users: repairStation.

Screens:
- task cards — worklist — pattern: worklist
- airworthiness directives — list report — pattern: list report
- parts trace — hierarchy view — has: `universal.composed.lotTrace`
- return to service — document view — pattern: document view
- tool calibration — list report — pattern: list report

Models: uses `common.asset`, `common.compliance`; missing `taskCard`, `directive`.

### +tourFlights
Weight and balance by seat, the manifest, flights today and safety briefings signed.
Users: helicopterTours.

Screens:
- weight and balance by seat — transaction entry — has: `universal.composed.weightBalance`
- manifest — list report — pattern: list report
- flights today — list report — pattern: list report
- safety briefing signed — mobile task — has: `universal.composed.signatureRequest`

Models: uses `common.asset`; missing `tourFlight`, `seatWeight`.

### +micromobility
The fleet on the map, rebalancing tasks, battery swaps and parking complaints.
Users: micromobilityOperator.

Screens:
- fleet on the map — map view — has: `universal.composed.fleetMap`
- rebalancing tasks — worklist — pattern: worklist
- battery swaps — worklist — pattern: worklist
- parking complaints — list report — pattern: list report

Models: uses `common.asset`, `common.place`; missing `vehicle`, `rebalanceTask`.

### +carHauling
The condition report at pickup, the load plan on the trailer, dispatch and delivery receipts.
Users: carHauler.

Screens:
- condition report at pickup — mobile task — has: `universal.composed.conditionReport`
- load plan on the trailer — document view — has: `universal.composed.haulerLoad`
- dispatch board — kanban — pattern: kanban
- delivery receipt — mobile task — has: `universal.composed.riderSignature`

Models: uses `business.shipment`; missing `vehicleShipment`, `loadPosition`.

### +grainCenter
Loads in with moisture and discounts, bins by grade, contracts and settlements.
Users: grainElevator.

Screens:
- load in with moisture and discounts — transaction entry — pattern: transaction entry
- bins by grade — list report — has: `universal.composed.fillLevels`
- grower contracts — list report — pattern: list report
- settlements — document view — has: `universal.composed.grainSettlement`

Models: uses `business.inventory`; missing `loadIn`, `bin`, `contract`.

### +produceTerminal
Lots received with condition, the day's prices by count and grade, and federal inspections.
Users: produceWholesaler.

Screens:
- lots received with condition — transaction entry — has: `universal.composed.receivingCheck`
- prices by count and grade — document view — pattern: document view
- federal inspections — list report — pattern: list report

Models: uses `business.pricing`; missing `lotReceipt`, `inspection`.

### +scrapAccounts
Roll-offs at industrial accounts, grades priced off the market, and mill shipments.
Users: scrapMetalBuyer.

Screens:
- roll-offs at accounts — map view — has: `universal.composed.rollOffs`
- grade prices off the market — list report — pattern: list report
- mill shipments — list report — pattern: list report

Models: uses `business.pricing`; missing `scrapGrade`, `rollOff`.

### +schoolOrders
Adoptions by school and course, orders built from them, and back-to-school shipping.
Users: textbookDistributor.

Screens:
- adoptions by school and course — list report — pattern: list report
- back-to-school shipping — list report — pattern: list report

Models: uses `business.order`; missing `adoption`, `schoolOrder`.

### +powersports
Units with their pre-delivery inspection, deals and accessories.
Users: motorcycleDealer.

Screens:
- pre-delivery inspection — checklist — pattern: checklist
- deal — transaction entry — has: `universal.composed.dealWorksheet`
- accessories — list report — has: `universal.composed.partsCatalog`

Models: uses `business.order`; missing `unit`, `prepCheck`.

### +sleepShop
Comfort trials and returns, deliveries with haul-away and the sleep profile that picks a model.
Users: mattressStore.

Screens:
- sleep profile — wizard — pattern: transaction entry
- comfort trials and returns — worklist — pattern: worklist
- deliveries — map view — has: `universal.composed.routeLine`

Models: uses `industry.retail.pointOfSale`; missing `comfortTrial`, `delivery`.

### +eyewear
Lens orders with the prescription and fit measurements, lab jobs and dispensing.
Users: opticalShop.

Screens:
- lens order with fit measurements — create and edit form — pattern: create and edit form
- lab jobs — worklist — pattern: worklist
- frame boards — list report — pattern: list report

Models: uses `industry.retail.pointOfSale`; missing `lensOrder`, `measurement`.

### +tobaccoCounter
Age checks at the register, products allowed by local rules and the licence.
Users: vapeShop.

Screens:
- age check — mobile task — has: `universal.composed.idCheck`
- products allowed by local rule — list report — pattern: list report
- licences — list report — pattern: list report

Models: uses `common.compliance`; missing `ageCheck`, `flavorBan`.

### +goldBuys
Gold bought by karat and weight against spot, holds for the police and melt lots.
Users: goldBuyer.

Screens:
- buy by karat and weight — transaction entry — pattern: transaction entry
- police holds — list report — pattern: list report
- melt lots — list report — pattern: list report

Models: uses `business.pricing`; missing `meltLot`, `spotPrice`.

### +plantAvailability
Plant lots by size and block, the availability list and Danish cart loads.
Users: nurseryWholesale.

Screens:
- availability by size — list report — pattern: list report
- cart loads — document view — has: `universal.composed.cartLoad`
- lots by block — map view — has: `universal.composed.slotBoard`

Models: uses `business.inventory`; missing `plantLot`, `cartLoad`.

### +stationSupply
Station tank readings, loads lifted at the rack and the delivery forecast.
Users: fuelJobber.

Screens:
- station tank readings — analytical list — pattern: analytical list
- rack liftings — list report — pattern: list report
- fuel orders — list report — has: `universal.composed.fuelOrders`

Models: uses `business.inventory`; missing `tankReading`, `rack`.

### +shuttleRuns
Runs grouped by flight times, flight delays watched and the driver's manifest.
Users: airportShuttle.

Screens:
- runs grouped by flight — list report — pattern: list report
- manifest — list report — pattern: list report
- flights watched — list report — pattern: list report

Models: uses `business.appointment`; missing `shuttleRun`, `flightWatch`.

### +drayage
Containers out with their free time ending, chassis and terminal appointments.
Users: containerDrayage.

Screens:
- containers by last free day — worklist — pattern: worklist
- terminal appointments — calendar — pattern: calendar
- chassis — list report — pattern: list report

Models: uses `business.shipment`; missing `container`, `freeTime`.

### +pipelineIntegrity
Segments with their patrol and leak surveys, digs and the integrity plan.
Users: pipelineOperator.

Screens:
- segments and patrols — map view — has: `universal.composed.pipelinePatrols`
- leak surveys — list report — has: `universal.composed.leakSurvey`
- excavation digs — worklist — pattern: worklist

Models: uses `common.asset`; missing `segment`, `patrol`.

### +lockers
Lockers and door use by site, parcels waiting and expired returns.
Users: parcelLocker.

Screens:
- doors free by locker — overview — pattern: overview
- parcels waiting — list report — pattern: list report
- expired returns — worklist — pattern: worklist

Models: uses `business.shipment`; missing `locker`, `pickupCode`.

### +yachtCharters
Yachts booked by week, the check-out walkthrough and the skipper's résumé.
Users: bareboatCharter.

Screens:
- yachts by week — calendar — has: `universal.composed.resourceDay`
- check-out walkthrough — checklist — has: `universal.composed.yachtCheckout`
- skipper résumé — create and edit form — pattern: create and edit form

Models: uses `common.asset`; missing `yacht`, `checkOut`.

### +avionicsInstalls
Panel layouts for installs, wiring checks and the weight and balance change.
Users: avionicsShop.

Screens:
- panel layout — document view — has: `universal.composed.panelLayout`
- wiring checks — checklist — pattern: checklist
- weight and balance change — transaction entry — has: `universal.composed.weightBalance`

Models: uses `common.asset`; missing `install`, `wiring`.

### +feedMilling
Formulas with the medicated feed records, mixes and bulk deliveries.
Users: feedMill.

Screens:
- medicated feed record — transaction entry — pattern: transaction entry
- formulas — transaction entry — has: `universal.composed.feedMix`
- bulk deliveries — map view — has: `universal.composed.routeLine`

Models: uses `business.order`; missing `formula`, `medicatedFeed`.

### +propaneRoutes
Tanks forecast by degree days, delivery routes and tank leak checks.
Users: propaneDealer.

Screens:
- tanks forecast by degree days — analytical list — pattern: analytical list
- delivery routes — map view — has: `universal.composed.routeLine`
- leak checks — checklist — pattern: checklist

Models: uses `common.asset`; missing `tank`, `degreeDay`.

### +autoAuctions
Run lists by lane, condition grades and arbitration claims after the sale.
Users: autoAuction.

Screens:
- run list by lane — list report — pattern: list report
- condition report — mobile task — has: `universal.composed.conditionReport`
- arbitration claims — worklist — pattern: worklist

Models: uses `business.order`; missing `lane`, `runList`.

### +stallRentals
Stalls rented by day on the map and vendors' tax permits.
Users: swapMeet.

Screens:
- stalls by day — map view — has: `universal.composed.slotBoard`
- vendor tax permits — list report — pattern: list report

Models: uses `common.place`; missing `stall`, `vendorDay`.

### +tankerLoads
Compartments loaded by product, the hazmat bill of lading and washout certificates.
Users: tankTruckCarrier.

Screens:
- compartment loading — document view — has: `universal.composed.compartmentLoad`
- hazmat bill of lading — document view — pattern: document view
- washout certificates — list report — pattern: list report

Models: uses `business.shipment`; missing `compartment`, `washout`.

### +oversizeLoads
State permits along the route and the load diagram with axle weights.
Users: heavyHaul.

Screens:
- permits by state — list report — pattern: list report
- load diagram — document view — has: `universal.composed.loadDiagram`

Models: uses `business.shipment`; missing `permit`, `axle`.

### +livestockLoads
Loads by head and weight with the hours on the trailer.
Users: livestockHauler.

Screens:
- haul manifest — transaction entry — pattern: transaction entry
- routes — map view — has: `universal.composed.routeLine`

Models: uses `business.shipment`; missing `load`, `head`.

### +cabShifts
Each shift with the meter, the lease and fuel.
Users: taxiCompany.

Screens:
- shift with meter and lease — transaction entry — pattern: transaction entry
- cabs — list report — pattern: list report

Models: uses `common.asset`; missing `shift`, `lease`.

### +towboats
The tow made up by barge and cargo, and the trip log.
Users: bargeLine.

Screens:
- tow make-up — document view — has: `universal.composed.towMakeup`
- trip log — list report — pattern: list report

Models: uses `business.shipment`; missing `tow`, `barge`.

### +railOps
The switch list for the crew and car hire by day.
Users: shortLineRailroad.

Screens:
- switch list — list report — pattern: list report
- car hire — analytical list — pattern: analytical list

Models: uses `business.shipment`; missing `car`, `switch`.

### +berths
Vessels by berth and day with their gangs.
Users: marineTerminal.

Screens:
- berth schedule — calendar — pattern: calendar
- gangs ordered — list report — pattern: list report

Models: uses `common.place`; missing `berth`, `vessel`.

### +fboRamp
Aircraft parked on the ramp and fuel uplifts.
Users: fboOperator.

Screens:
- aircraft on the ramp — overview — has: `universal.composed.slotBoard`
- fuel uplifts — list report — has: `universal.composed.fuelOrders`

Models: uses `common.place`; missing `aircraft`, `uplift`.

### +salvageRows
Vehicles set by row in the yard and parts pulled.
Users: salvageYard.

Screens:
- vehicles by row — map view — has: `universal.composed.slotBoard`
- parts pulled — list report — pattern: list report

Models: uses `business.inventory`; missing `vehicle`, `row`.

### +thriftFloor
Donations taken in by weight and the colour tag rotation.
Users: thriftStore.

Screens:
- donations taken in — transaction entry — pattern: transaction entry
- colour tag rotation — calendar — pattern: calendar

Models: uses `industry.retail.pointOfSale`; missing `donation`, `tag`.

### +packagingSupply
Items held for each customer below their reorder point.
Users: packagingDistributor.

Screens:
- reorder points — analytical list — pattern: analytical list
- customer orders — list report — pattern: list report

Models: uses `business.inventory`; missing `item`, `reorder`.

### +seedLots
Seed lots with germination tests and the tag.
Users: seedCompany.

Screens:
- germination tests — list report — pattern: list report
- lots — list report — pattern: list report

Models: uses `business.inventory`; missing `seedLot`, `germination`.

### +beerRoutes
State price postings and keg deposits out at accounts.
Users: beerDistributor.

Screens:
- price postings — list report — pattern: list report
- keg deposits — list report — pattern: list report

Models: uses `business.pricing`; missing `posting`, `keg`.

### +counterSupply
Wire reels with the length left and job quotes.
Users: electricalSupply.

Screens:
- wire reels — list report — pattern: list report
- job quotes — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `reel`, `quote`.

### +consignment
Items by consignor with their split and payouts.
Users: consignmentBoutique.

Screens:
- consignor payouts — document view — pattern: document view
- items by consignor — list report — pattern: list report

Models: uses `industry.retail.pointOfSale`; missing `consignor`, `payout`.

### +frameOrders
The frame, mats and glass picked for a piece, drawn to scale.
Users: framingShop.

Screens:
- frame design — document view — has: `universal.composed.frameDesign`
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `frame`, `mat`.

### +containerPlacements
Containers by customer site and the moves booked.
Users: portableStorage.

Screens:
- containers by site — map view — has: `universal.composed.containerPlacements`
- moves — calendar — pattern: calendar

Models: uses `common.asset`; missing `container`, `placement`.

### +hotShotLoads
Loads with loaded and empty miles and the rate per mile.
Users: hotShotCarrier.

Screens:
- loads with deadhead — list report — pattern: list report
- rate confirmations — document view — has: `universal.composed.agreementDocument`

Models: uses `business.shipment`; missing `load`, `deadhead`.

### +crossDockDoors
Inbound and outbound trailers by dock door and the check of each receipt.
Users: crossDock.

Screens:
- dock door board — overview — has: `universal.composed.slotBoard`
- receiving check — checklist — has: `universal.composed.receivingCheck`

Models: uses `business.shipment`; missing `door`, `transfer`.

### +specimenRuns
Each hand-off scanned and the cooler temperatures along the run.
Users: medicalCourier.

Screens:
- custody scan — mobile task — has: `universal.composed.custodyScan`
- cooler temperatures — analytical list — pattern: analytical list

Models: uses `business.shipment`; missing `specimen`, `cooler`.

### +cargoBuildup
The pallet built for the flight and the air waybills on it.
Users: airCargoAgent.

Screens:
- ULD build-up — document view — has: `universal.composed.nestingSheet`
- air waybills — list report — pattern: list report

Models: uses `business.shipment`; missing `uld`, `waybill`.

### +tugJobs
Ship assists by tug and time and the berths they serve.
Users: harborTug.

Screens:
- ship assists — worklist — pattern: worklist
- berth schedule — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `assist`, `berth`.

### +ferryFlights
The legs of each delivery flight and the weight and balance of the aircraft.
Users: aircraftFerry.

Screens:
- ferry legs — list report — pattern: list report
- weight and balance — document view — has: `universal.composed.weightBalance`

Models: uses `business.shipment`; missing `leg`, `weight`.

### +rampLots
Chassis in the pool by condition and each in-gate of a container.
Users: intermodalRamp.

Screens:
- chassis pool — list report — pattern: list report
- in-gate — transaction entry — pattern: transaction entry

Models: uses `business.shipment`; missing `chassis`, `gate`.

### +importLots
Label approvals by wine and the customs entry of each container.
Users: wineImporter.

Screens:
- label approvals — list report — pattern: list report
- entry summary — document view — pattern: document view

Models: uses `common.compliance`; missing `label`, `entry`.

### +greenLots
The cupping scores of each lot and lots by position, afloat or in the warehouse.
Users: coffeeImporter.

Screens:
- cupping scores — transaction entry — pattern: transaction entry
- lot positions — list report — pattern: list report

Models: uses `business.inventory`; missing `cupping`, `position`.

### +routeSales
Tax stamps on hand by roll and restricted sales by store.
Users: candyTobaccoWholesaler.

Screens:
- tax stamp inventory — list report — pattern: list report
- restricted sale log — list report — has: `universal.composed.restrictedSaleLog`

Models: uses `common.compliance`; missing `stamp`, `route`.

### +kitchenProjects
The kitchen layout of a project and its equipment schedule.
Users: restaurantEquipmentDealer.

Screens:
- kitchen layout — document view — has: `universal.composed.kitchenLayout`
- equipment schedule — list report — pattern: list report

Models: uses `business.order`; missing `layout`, `schedule`.

### +counterSales
Part cross references by brand and the warranty claims at the counter.
Users: hvacDistributor.

Screens:
- part cross reference — list report — pattern: list report
- warranty claims — list report — pattern: list report

Models: uses `business.product`; missing `crossRef`, `warranty`.

### +boothRent
Booths on the floor plan by dealer and each dealer's sales and rent.
Users: antiqueMall.

Screens:
- booth map — map view — has: `universal.composed.slotBoard`
- dealer sales — list report — pattern: list report

Models: uses `common.place`; missing `booth`, `dealer`.

### +cuttingCounter
Cuts at the counter and the yards left on each bolt.
Users: fabricStore.

Screens:
- fabric cut — transaction entry — pattern: transaction entry
- bolt inventory — list report — pattern: list report

Models: uses `business.inventory`; missing `bolt`, `cut`.

### +groupAccounts
Employer allowances by employee and the measurements for a fitting.
Users: uniformStore.

Screens:
- employer allowances — list report — pattern: list report
- body measurements — create and edit form — has: `universal.composed.bodyMeasurements`

Models: uses `business.order`; missing `allowance`, `size`.

### +fireworksStands
The permit of each stand and what goes in and out of the magazine.
Users: fireworksStand.

Screens:
- stand permits — list report — pattern: list report
- magazine log — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `permit`, `magazine`.

### +monumentOrders
The stone layout with its lettering and cemetery approvals by order.
Users: monumentDealer.

Screens:
- stone layout — document view — has: `universal.composed.stoneLayout`
- cemetery approvals — worklist — pattern: worklist

Models: uses `business.order`; missing `stone`, `approval`.

### +popupLeases
Pop-up sites by season with the lease and its dates.
Users: popupRetailer.

Screens:
- pop-up sites — list report — pattern: list report

Models: uses `common.place`; missing `site`, `lease`.

### +saleBarn
The sale order of the day's consignments and each buyer's invoice.
Users: livestockAuction.

Screens:
- consignment sale order — document view — pattern: document view
- buyer invoices — list report — pattern: list report

Models: uses `business.order`; missing `consignment`, `buyer`.

### +vesselOrders
The provision order of a vessel and deliveries alongside.
Users: shipChandler.

Screens:
- provision order — transaction entry — pattern: transaction entry
- deliveries alongside — list report — pattern: list report

Models: uses `business.order`; missing `provision`, `delivery`.

### +flightMissions
Missions flown by aircraft and the weight and balance of each.
Users: airAmbulance.

Screens:
- mission log — list report — pattern: list report
- weight and balance — document view — has: `universal.composed.weightBalance`

Models: uses `common.asset`; missing `mission`, `weight`.

### +busRuns
Seats sold on a coach and the baggage tags of a run.
Users: intercityBus.

Screens:
- coach seat map — document view — has: `universal.composed.slotBoard`
- baggage tags — list report — pattern: list report

Models: uses `business.appointment`; missing `seat`, `baggage`.

### +carRepairs
Bad-ordered cars to repair and the repair billing of each.
Users: railcarRepair.

Screens:
- bad-ordered cars — worklist — pattern: worklist
- repair billing — document view — pattern: document view

Models: uses `business.support`; missing `badOrder`, `billing`.

### +mailRoutes
Trip times against the contract schedule.
Users: starRoute.

Screens:
- trip times — list report — pattern: list report

Models: uses `business.shipment`; missing `route`, `trip`.

### +logLoads
Load tickets by landing and mill and each scale ticket.
Users: logHauler.

Screens:
- load tickets — list report — pattern: list report
- scale ticket — document view — has: `universal.composed.paperForm`

Models: uses `business.shipment`; missing `load`, `scale`.

### +escortJobs
The escort route with its clearances and the route permits.
Users: pilotCar.

Screens:
- escort route — map view — has: `universal.composed.routeLine`
- route permits — list report — pattern: list report

Models: uses `business.shipment`; missing `route`, `permit`.

### +bondedGoods
Goods in bond by entry and each withdrawal.
Users: bondedWarehouse.

Screens:
- in-bond log — list report — pattern: list report
- withdrawal — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `bond`, `withdrawal`.

### +wineLockers
Pull requests from members and the racks they come from.
Users: wineStorage.

Screens:
- pull requests — worklist — pattern: worklist
- rack map — map view — has: `universal.composed.rackMap`

Models: uses `business.inventory`; missing `locker`, `pull`.

### +binService
Customer bins managed by the distributor and their counts.
Users: fastenerDistributor.

Screens:
- managed bins — list report — pattern: list report
- bin cards — list report — has: `universal.composed.binCards`

Models: uses `business.inventory`; missing `bin`, `vmi`.

### +bakeryRoutes
Standing orders by customer and weekday.
Users: bakerySupply.

Screens:
- standing order grid — analytical list — pattern: analytical list

Models: uses `business.order`; missing `standing`.

### +branchCounter
Jobsite drops by contractor and returns credited at the counter.
Users: plumbingSupply.

Screens:
- jobsite drops — list report — pattern: list report
- return credit — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `drop`, `return`.

### +lensJobs
Lens jobs waiting by surfacing step.
Users: rxLab.

Screens:
- surfacing queue — worklist — pattern: worklist

Models: uses `business.workEffort`; missing `surfacing`.

### +petRoutes
The shelf audit of a store on the route.
Users: petSupply.

Screens:
- shelf audit — mobile task — pattern: mobile task

Models: uses `business.inventory`; missing `audit`.

### +tuneBench
The binding release check of a skier and season leases.
Users: skiShop.

Screens:
- binding release check — create and edit form — pattern: create and edit form
- season leases — list report — pattern: list report

Models: uses `business.support`; missing `binding`, `lease`.

### +tankRoom
Livestock tanks in the fish room and the water tests of each.
Users: aquariumStore.

Screens:
- livestock tanks — overview — has: `universal.composed.livestockTanks`
- water tests — transaction entry — has: `universal.composed.waterTestDose`

Models: uses `business.inventory`; missing `tank`, `water`.

### +yarnKits
Project kits with their yarn and pattern.
Users: yarnShop.

Screens:
- project kits — list report — pattern: list report

Models: uses `business.product`; missing `kit`.

### +mobilityFittings
The seating assessment of a customer.
Users: mobilityDealer.

Screens:
- seating assessment — create and edit form — pattern: create and edit form

Models: uses `business.order`; missing `seating`.

### +spaDeliveries
The site check before delivery and the path from the truck to the pad.
Users: hotTubDealer.

Screens:
- site check — checklist — pattern: checklist
- delivery path — document view — has: `universal.composed.routeLine`

Models: uses `business.order`; missing `site`, `path`.

### +showroomSelections
The client's selections and the fixture schedule of the job.
Users: kitchenBathShowroom.

Screens:
- selections — list report — has: `universal.composed.selections`
- fixture schedule — list report — pattern: list report

Models: uses `business.order`; missing `selection`, `fixture`.

### +pullBoxes
Each subscriber's pull list and this week's books.
Users: comicShop.

Screens:
- subscriber pulls — list report — pattern: list report

Models: uses `common.membership`; missing `pull`.

### +armoredRoutes
Stops on a truck's route and the bag manifest of each.
Users: armoredCarrier.

Screens:
- route stops — map view — has: `universal.composed.routeLine`
- bag manifest — list report — pattern: list report

Models: uses `business.shipment`; missing `stop`, `bag`.

### +bikeDispatch
Jobs by rider on the dispatch board.
Users: bikeCourier.

Screens:
- dispatch board — kanban — pattern: kanban

Models: uses `business.shipment`; missing `dispatch`.

### +whiteGlove
The truck's load plan and the stops of the day.
Users: furnitureDelivery.

Screens:
- truck load plan — document view — has: `universal.composed.nestingSheet`
- delivery stops — list report — pattern: list report

Models: uses `business.shipment`; missing `load`, `stop`.

### +reeferLoads
The temperature trace of a load from pickup to delivery.
Users: reeferCarrier.

Screens:
- reefer temperature trace — analytical list — pattern: analytical list

Models: uses `common.compliance`; missing `temp`.

### +vesselWork
The stowage plan of a vessel's holds and the gangs ordered for a shift.
Users: stevedoring.

Screens:
- stowage plan — document view — has: `universal.composed.stowagePlan`
- gang orders — list report — pattern: list report

Models: uses `business.shipment`; missing `stow`, `gang`.

### +lumberYardTally
The tally of a unit by length and piece.
Users: lumberWholesaler.

Screens:
- unit tally — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `tally`.

### +tileLots
Stock by shade lot and the samples checked out to designers.
Users: tileDistributor.

Screens:
- shade lots — list report — pattern: list report
- sample checkouts — list report — pattern: list report

Models: uses `business.inventory`; missing `lot`, `sample`.

### +salonRoutes
The color order of a salon by shade.
Users: beautySupplyDistributor.

Screens:
- salon color order — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `route`, `color`.

### +tireRacks
Tire sizes by rack in the warehouse.
Users: tireWholesaler.

Screens:
- rack map — map view — has: `universal.composed.slotBoard`

Models: uses `business.inventory`; missing `rack`.

### +paperOrders
Press sheets cut down from parent sheets for an order.
Users: paperDistributor.

Screens:
- cut-down sheet — document view — has: `universal.composed.nestingSheet`

Models: uses `business.order`; missing `sheet`, `cut`.

### +shelfPlans
The planogram of a bay with its facings.
Users: dollarStore.

Screens:
- bay planogram — document view — has: `universal.composed.planogram`

Models: uses `business.inventory`; missing `planogram`.

### +baitTanks
Live bait by tank with counts and water checks.
Users: tackleShop.

Screens:
- bait tanks — overview — has: `universal.composed.baitTanks`

Models: uses `business.inventory`; missing `bait`, `tank`.

### +balloonOrders
Balloon orders by pickup time.
Users: partySupplyStore.

Screens:
- balloon orders — list report — pattern: list report

Models: uses `business.order`; missing `balloon`.

### +sizeRuns
A style's stock across its size run.
Users: shoeStore.

Screens:
- size run — analytical list — pattern: analytical list

Models: uses `business.inventory`; missing `size`, `run`.

### +nutritionShelf
Products nearing their best-by date.
Users: nutritionStore.

Screens:
- best-by list — worklist — pattern: worklist

Models: uses `business.inventory`; missing `expiry`.

### +phoneCounter
The trade-in grading of a phone.
Users: cellPhoneStore.

Screens:
- trade-in grading — create and edit form — pattern: create and edit form

Models: uses `business.order`; missing `trade-in`.

### +palletLots
Pallet lots bought with their cost and sell-through.
Users: surplusStore.

Screens:
- pallet lots — list report — pattern: list report

Models: uses `business.inventory`; missing `pallet`.

### +floorMeasures
The room measure of a job with its seams.
Users: flooringStore.

Screens:
- room measure — document view — has: `universal.composed.roomMeasure`

Models: uses `business.order`; missing `measure`, `seam`.

### +tinWall
Tins on the wall by tea and level.
Users: teaShop.

Screens:
- tin wall — document view — has: `universal.composed.fillLevels`

Models: uses `business.inventory`; missing `tin`.

### +clubFittings
The launch numbers of a fitting by club.
Users: proShop.

Screens:
- fitting results — analytical list — pattern: analytical list

Models: uses `business.order`; missing `fitting`.

### +haulDay
Haul tickets by truck and job with tons and loads.
Users: dumpTruckHauler.

Screens:
- haul tickets — list report — pattern: list report

Models: uses `business.shipment`; missing `ticket`.

### +demandRides
The day's manifest of rides and the runs by vehicle.
Users: paratransit.

Screens:
- ride manifest — list report — pattern: list report
- vehicle runs — calendar — pattern: calendar

Models: uses `business.appointment`; missing `manifest`, `run`.

### +harborTaxi
Landings around the harbor with the next boat at each.
Users: waterTaxi.

Screens:
- landings map — map view — has: `universal.composed.routeLine`

Models: uses `common.place`; missing `landing`.

### +trolleyTours
The trolley loop with its stops and the departures of the day.
Users: sightseeingTrolley.

Screens:
- trolley loop — map view — has: `universal.composed.routeLine`
- departures — list report — pattern: list report

Models: uses `common.place`; missing `loop`, `departure`.

### +travelCenter
Fuel islands by lane and the truck parking reserved for the night.
Users: truckStop.

Screens:
- fuel islands — document view — has: `universal.composed.fuelIslands`
- truck parking — list report — pattern: list report

Models: uses `common.place`; missing `island`, `parking`.

### +pianoMoves
The move survey of a piano with stairs, turns and crew.
Users: pianoMover.

Screens:
- move survey — create and edit form — pattern: create and edit form

Models: uses `business.shipment`; missing `survey`.

### +shipCounter
Packages shipped today by carrier and service.
Users: packAndShip.

Screens:
- shipment log — list report — pattern: list report

Models: uses `business.shipment`; missing `package`.

### +giftMarket
Orders written at market and the showroom layout.
Users: giftWholesaler.

Screens:
- market orders — list report — pattern: list report
- showroom layout — document view — has: `universal.composed.showroomLayout`

Models: uses `business.order`; missing `market`, `showroom`.

### +toyCases
Items by case pack with stock and inner packs.
Users: toyWholesaler.

Screens:
- case packs — list report — pattern: list report

Models: uses `business.inventory`; missing `case`, `pack`.

### +cribBins
The bins of a customer's tool crib with their levels.
Users: industrialSupply.

Screens:
- tool crib bins — document view — has: `universal.composed.slotBoard`

Models: uses `business.inventory`; missing `bin`.

### +refurbLots
Drives wiped with their certificates and the cosmetic grade of each unit.
Users: computerRefurbisher.

Screens:
- wipe certificates — list report — pattern: list report
- unit grading — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `wipe`, `grade`.

### +boxedBeef
Boxed cuts in the cooler by weight and pack date.
Users: meatWholesaler.

Screens:
- boxed cuts — list report — pattern: list report

Models: uses `business.inventory`; missing `box`.

### +dairyRoutes
The crates out and back by stop.
Users: dairyDistributor.

Screens:
- crate returns — transaction entry — pattern: transaction entry

Models: uses `business.shipment`; missing `crate`.

### +cheeseCounter
The cheese case with each wheel's place and age.
Users: cheeseShop.

Screens:
- cheese case — document view — has: `universal.composed.displayCase`

Models: uses `business.inventory`; missing `case`.

### +wineBins
The bins of the shop by region with bottles left.
Users: wineShop.

Screens:
- wine bins — document view — has: `universal.composed.slotBoard`

Models: uses `business.inventory`; missing `bin`.

### +makerConsignment
Each maker's sales and payout for the month.
Users: giftShop.

Screens:
- maker payouts — list report — pattern: list report

Models: uses `business.payment`; missing `payout`.

### +babyRegistries
A registry with items wanted and bought.
Users: babyStore.

Screens:
- registry — list report — pattern: list report

Models: uses `business.order`; missing `registry`.

### +poolWaterLab
The water test of a customer's sample with what to add.
Users: poolSupplyStore.

Screens:
- water test — create and edit form — has: `universal.composed.waterTestDose`

Models: uses `business.order`; missing `water`, `test`.

### +stoveInstalls
The venting layout of an install with clearances.
Users: fireplaceStore.

Screens:
- venting layout — document view — has: `universal.composed.ventingLayout`

Models: uses `business.order`; missing `venting`.

### +machineRepairs
Machines in for repair by status.
Users: vacuumStore.

Screens:
- repair tickets — worklist — pattern: worklist

Models: uses `business.support`; missing `repair`.

### +lightingQuotes
Fixtures chosen room by room for a builder's house and the quote.
Users: lightingShowroom.

Screens:
- room fixtures — list report — has: `universal.composed.selections`
- lighting quote — document view — pattern: document view

Models: uses `business.order`; missing `fixture`, `quote`.

### +beautyStock
Hair color by shade on the wall and the reorder list.
Users: beautySupply.

Screens:
- color wall — document view — has: `universal.composed.hairColorWall`
- reorder list — list report — pattern: list report

Models: uses `business.inventory`; missing `shade`, `reorder`.

### +studioOrders
Recital costume orders by studio and class with sizes.
Users: dancewearShop.

Screens:
- costume orders — list report — pattern: list report

Models: uses `business.order`; missing `studio`, `order`, `size`.

### +shoeFitting
A runner's fit session and the foot pressure scan.
Users: runningStore.

Screens:
- fit session — create and edit form — pattern: create and edit form
- foot scan — document view — has: `universal.composed.footPressureScan`

Models: uses `common.party`; missing `gait`, `fit`.

### +tackRoom
Consigned saddles by seat size and the saddle fittings booked.
Users: tackShop.

Screens:
- consigned saddles — list report — pattern: list report
- saddle fittings — calendar — pattern: calendar

Models: uses `business.inventory`; missing `saddle`, `fitting`.

### +beadCounter
The bead wall by color and size and the classes this month.
Users: beadShop.

Screens:
- bead wall — document view — has: `universal.composed.slotBoard`
- class calendar — calendar — pattern: calendar

Models: uses `business.inventory`; missing `bin`, `class`.

### +rugStock
Rugs by origin and size and the rugs out on home trial.
Users: rugGallery.

Screens:
- rug stock — list report — pattern: list report
- home trials — list report — pattern: list report

Models: uses `business.inventory`; missing `origin`, `trial`.

### +homeLot
Homes on the sales lot and the floor plan of a model.
Users: homeDealer.

Screens:
- sales lot — map view — has: `universal.composed.homeSalesLot`
- floor plan — document view — has: `universal.composed.modelFloorPlan`

Models: uses `business.product`; missing `lot`, `floor`, `plan`.

### +refillCounter
Bulk dispensers by fill level and the refill sales by weight.
Users: refillShop.

Screens:
- dispenser levels — document view — has: `universal.composed.fillLevels`
- refill sales — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `dispenser`, `weight`.

### +kitchenShop
Cooking demo classes and the knife sharpening tickets.
Users: kitchenStore.

Screens:
- demo classes — calendar — pattern: calendar
- sharpening tickets — list report — pattern: list report

Models: uses `business.appointment`; missing `class`, `sharpening`.

### +floatFlights
Scheduled hops between lakes and the weight and balance of a flight.
Users: seaplaneOperator.

Screens:
- lake hops — map view — has: `universal.composed.routeLine`
- weight and balance — document view — has: `universal.composed.weightAndBalance`

Models: uses `business.appointment`; missing `hop`, `balance`.

### +balloonFlights
Launch sites with the morning winds and the passenger manifest.
Users: balloonRides.

Screens:
- launch sites — map view — has: `universal.composed.launchSites`
- balloon manifest — list report — pattern: list report

Models: uses `business.appointment`; missing `launch`, `wind`.

### +carriageRides
Each horse's working hours against limits and the tour route.
Users: carriageTours.

Screens:
- horse hours — analytical list — pattern: analytical list
- carriage route — map view — has: `universal.composed.routeLine`

Models: uses `common.asset`; missing `horse`, `route`.

### +whaleTrips
Sightings plotted for a trip and the season tally by species.
Users: whaleWatch.

Screens:
- sighting chart — map view — has: `universal.composed.routeLine`
- species tally — analytical list — pattern: analytical list

Models: uses `common.event`; missing `sighting`.

### +fuelRoutes
The night's fueling route of fleet yards and gallons by truck.
Users: mobileFueling.

Screens:
- fueling route — map view — has: `universal.composed.routeLine`
- gallons delivered — list report — pattern: list report

Models: uses `business.shipment`; missing `route`, `gallons`.

### +specialtyImports
Containers on the water and the lots with best-by dates.
Users: foodImporter.

Screens:
- container tracker — list report — pattern: list report
- best-by lots — list report — pattern: list report

Models: uses `business.shipment`; missing `container`, `best-by`.

### +eggGrading
Eggs graded by size from each farm and the pallets packed.
Users: eggGrader.

Screens:
- grading results — analytical list — pattern: analytical list
- pallet pack — document view — has: `universal.composed.eggPalletPack`

Models: uses `business.inventory`; missing `grade`, `pallet`.

### +jewelryMemo
Pieces out on memo to stores and the line sheet.
Users: jewelryWholesaler.

Screens:
- memo goods — list report — pattern: list report
- line sheet — document view — has: `universal.composed.jewelryLineSheet`

Models: uses `business.order`; missing `memo`, `line`.

### +ragSort
Bales in the yard by grade and the sort line's output by station.
Users: clothingGrader.

Screens:
- bale yard — document view — has: `universal.composed.baleYard`
- sort stations — analytical list — pattern: analytical list

Models: uses `business.inventory`; missing `grade`, `bale`.

### +skateBuilds
Complete setups built to order with deck, trucks and wheels.
Users: skateShop.

Screens:
- setup builder — create and edit form — pattern: create and edit form

Models: uses `business.order`; missing `deck`, `setup`.

### +coinDesk
Coins graded at the counter and the offers made on collections.
Users: coinDealer.

Screens:
- coin grading — transaction entry — pattern: transaction entry
- buy offers — list report — pattern: list report

Models: uses `business.inventory`; missing `grade`, `offer`.

### +stampStock
An album page with its spaces filled and the approval books sent out.
Users: stampDealer.

Screens:
- album page — document view — has: `universal.composed.stampAlbumPage`
- approval books — list report — pattern: list report

Models: uses `business.inventory`; missing `album`, `approval`.

### +reptileRoom
Enclosures on the rack with heat and humidity and the feeding log.
Users: reptileStore.

Screens:
- enclosure rack — document view — has: `universal.composed.reptileRack`
- feeding log — transaction entry — pattern: transaction entry

Models: uses `common.asset`; missing `enclosure`, `feeding`.

### +fishCounter
Fish laid out in the ice case and the boat landings bought.
Users: fishMarket.

Screens:
- ice case — document view — has: `universal.composed.displayCase`
- boat landings — list report — pattern: list report

Models: uses `business.inventory`; missing `ice`, `case`, `landing`.

### +standDay
What was picked for the stand today and the honor box takings.
Users: farmStand.

Screens:
- harvest board — list report — pattern: list report
- honor box tally — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `harvest`, `honor`, `box`.

### +kiteBench
A kite's frame and sail with its measurements and the repairs in the shop.
Users: kiteShop.

Screens:
- kite frame — document view — has: `universal.composed.kiteFrame`
- kite repairs — list report — pattern: list report

Models: uses `business.product`; missing `frame`, `repair`.

### +flyCounter
The fly bins by pattern and size and the river flows this week.
Users: flyShop.

Screens:
- fly bins — document view — has: `universal.composed.slotBoard`
- river report — analytical list — pattern: analytical list

Models: uses `business.inventory`; missing `fly`, `bin`, `river`.

### +hearingFits
A client's audiogram by ear and the fitting follow-ups due.
Users: hearingAidCenter.

Screens:
- audiogram — analytical list — has: `universal.composed.audiogram`
- fitting follow-ups — worklist — pattern: worklist

Models: uses `common.party`; missing `audiogram`, `fitting`.

### +wigFitting
A client's head measurements for a cap and the wigs on order.
Users: wigShop, `hairReplacementStudio`.

Screens:
- head measurements — create and edit form — pattern: create and edit form
- wig orders — kanban — pattern: kanban

Models: uses `business.order`; missing `head`, `cap`.

### +scrubOrders
Group orders by facility and the embroidery proof of a logo and name.
Users: scrubsShop.

Screens:
- facility orders — list report — pattern: list report
- embroidery proof — document view — has: `universal.composed.embroideryPlacement`

Models: uses `business.order`; missing `facility`, `embroidery`.

### +awardOrders
The engraved plate layout and the team orders by season.
Users: trophyShop.

Screens:
- plate layout — document view — has: `universal.composed.trophyPlateLayout`
- team orders — list report — pattern: list report

Models: uses `business.order`; missing `plate`, `team`.

### +trailerLot
A trailer's floor plan with stalls and tack room and the trailers on the lot.
Users: horseTrailerDealer.

Screens:
- trailer floor plan — document view — has: `universal.composed.horseTrailerPlan`
- lot stock — list report — pattern: list report

Models: uses `business.inventory`; missing `floor`, `plan`, `lot`.

### +forkliftFleet
The load chart of a truck by load center and the service contracts.
Users: forkliftDealer.

Screens:
- load chart — analytical list — pattern: analytical list
- service plans — list report — pattern: list report

Models: uses `common.asset`; missing `capacity`, `service`.

### +truckLot
A truck's spec sheet and the trucks by reconditioning stage.
Users: usedTruckDealer.

Screens:
- spec sheet — document view — pattern: document view
- recon stages — kanban — pattern: kanban

Models: uses `business.inventory`; missing `spec`, `recon`.

### +horseHauls
Horses in the van stall by stall and the stops of a haul.
Users: horseTransport.

Screens:
- van stalls — document view — has: `universal.composed.slotBoard`
- haul stops — map view — has: `universal.composed.routeLine`

Models: uses `business.order`; missing `stall`, `stop`.

### +hazmatLoads
The placard check before a load and its shipping paper.
Users: hazmatCarrier.

Screens:
- placard check — checklist — pattern: checklist
- shipping paper — document view — pattern: document view

Models: uses `common.compliance`; missing `placard`, `paper`.

### +boatHauls
A boat on the hydraulic trailer with its overall height and width and the route of a haul.
Users: boatTransporter.

Screens:
- trailer load — document view — has: `universal.composed.boatTrailerLoad`
- transport route — map view — has: `universal.composed.routeLine`

Models: uses `business.order`; missing `trailer`, `route`.

### +crateBuilds
A crate drawing around the machine and the quote by size and wood.
Users: exportCrating.

Screens:
- crate drawing — document view — has: `universal.composed.exportCrateDrawing`
- crate quote — create and edit form — pattern: create and edit form

Models: uses `business.order`; missing `crate`, `quote`.

### +oilDeliveries
Degree days that drive automatic deliveries and the day's route.
Users: heatingOilDealer.

Screens:
- degree days — analytical list — pattern: analytical list
- delivery route — map view — has: `universal.composed.routeLine`

Models: uses `business.order`; missing `degree`, `day`, `route`.

### +mailboxes
The wall of rented boxes and the packages held for box holders.
Users: mailboxStore.

Screens:
- mailbox wall — document view — has: `universal.composed.slotBoard`
- package log — list report — pattern: list report

Models: uses `common.party`; missing `box`, `package`.

### +beePackages
Package bees and nucs reserved for spring pickup.
Users: beekeepingSupply.

Screens:
- package reservations — list report — pattern: list report
- pickup day — mobile task — pattern: mobile task

Models: uses `business.order`; missing `package`, `order`.

### +brewKits
Grain milled to a recipe and the kits built for customers.
Users: homebrewSupply.

Screens:
- recipe grain bill — transaction entry — has: `universal.composed.batchRecord`
- kit orders — worklist — pattern: worklist

Models: uses `business.order`; missing `grain`, `recipe`.

### +trainShop
Stock by scale and maker and the preorders customers hold.
Users: modelTrainShop.

Screens:
- stock by scale — analytical list — pattern: analytical list
- preorders — list report — pattern: list report

Models: uses `business.order`; missing `scale`, `reservation`.

### +recordBins
Used records bought by grade and the bins they go into.
Users: recordStore.

Screens:
- used buys — transaction entry — pattern: transaction entry
- bin stock — list report — pattern: list report

Models: uses `business.inventory`; missing `grade`, `buy`.

### +pianoFloor
Pianos on the floor and the rent-to-own contracts.
Users: pianoDealer.

Screens:
- showroom floor — document view — has: `universal.composed.roomStaging`
- rent-to-own — list report — pattern: list report

Models: uses `business.order`; missing `piano`, `rental`.

### +surfShop
Rental boards out and the lessons booked by tide.
Users: surfShop.

Screens:
- board rentals — worklist — has: `universal.composed.fleetStatusBoard`
- lesson schedule — calendar — pattern: calendar

Models: uses `business.appointment`; missing `board`, `lesson`.

### +roofDrops
Rooftop deliveries by job and the bundles landed on each roof.
Users: roofingDistributor.

Screens:
- rooftop drops — calendar — pattern: calendar
- bundle count — mobile task — pattern: mobile task

Models: uses `business.order`; missing `drop`, `bundle`.

### +labSupply
Reagents by lot and expiry and cold-chain shipments.
Users: labSupply.

Screens:
- reagent lots — list report — pattern: list report
- cold shipments — worklist — pattern: worklist

Models: uses `business.inventory`; missing `lot`, `cold`, `chain`.

### +milkRoute
The farm pickup route with tank readings and samples.
Users: milkHauler.

Screens:
- farm route — map view — has: `universal.composed.routeLine`
- tank pickup — mobile task — has: `universal.composed.custodyScan`

Models: uses `business.order`; missing `pickup`, `sample`.

### +grainLoads
Loads from farm bins to elevators with the scale tickets.
Users: grainHauler.

Screens:
- load board — list report — pattern: list report
- settlement — document view — has: `universal.composed.grainSettlement`

Models: uses `business.order`; missing `load`, `elevator`.

### +petTrips
Trips by route with the pets aboard and their papers.
Users: petTransport.

Screens:
- trip manifest — list report — pattern: list report
- trip route — map view — has: `universal.composed.routeLine`

Models: uses `business.order`; missing `trip`, `pet`.

### +flatbedSecurement
Loads with the securement plan and tie-downs for each.
Users: flatbedCarrier.

Screens:
- securement plan — document view — has: `universal.composed.securementPlan`
- load board — list report — pattern: list report

Models: uses `business.order`; missing `load`, `securement`.

### +riverSailings
Sailings by date and the cabins booked on each deck.
Users: riverCruise.

Screens:
- cabin plan — document view — has: `universal.composed.slotBoard`
- sailings — calendar — pattern: calendar

Models: uses `business.event`; missing `sailing`, `cabin`.

### +hayLots
Hay lots by test and the loads matched to buyers.
Users: hayBroker.

Screens:
- hay lots — list report — pattern: list report
- load matching — worklist — pattern: worklist

Models: uses `business.order`; missing `lot`, `test`.

### +saltPiles
Salt piles by yard and the orders to load before a storm.
Users: roadSaltDealer.

Screens:
- salt piles — analytical list — pattern: analytical list
- storm orders — worklist — pattern: worklist

Models: uses `business.order`; missing `pile`, `storm`, `order`.

### +waterRoute
Home and office stops with bottles out and deposits held.
Users: waterDelivery.

Screens:
- delivery stops — map view — has: `universal.composed.routeLine`
- bottle deposits — list report — pattern: list report

Models: uses `business.order`; missing `bottle`, `deposit`.

### +koiTanks
Koi by tank and variety with the water of each tank.
Users: koiPondStore.

Screens:
- koi tanks — analytical list — has: `universal.composed.livestockTanks`
- tank water — analytical list — has: `universal.composed.waterTestDose`

Models: uses `business.inventory`; missing `fish`, `tank`.

### +mobilityRides
Rides by rider with the mobility needs and the day sheet.
Users: wheelchairVan.

Screens:
- day sheet — calendar — pattern: calendar
- rider needs — document view — pattern: document view

Models: uses `business.appointment`; missing `ride`, `rider`.

### +pedicabs
Cabs rented to riders by shift and the fares they took.
Users: pedicab.

Screens:
- cab checkout — worklist — has: `universal.composed.fleetStatusBoard`
- shift fares — list report — pattern: list report

Models: uses `common.asset`; missing `cab`, `shift`.

### +airboatTours
Tours by departure with seats sold and the boat and captain.
Users: airboatTours.

Screens:
- departures — calendar — pattern: calendar
- tour route — map view — has: `universal.composed.routeLine`

Models: uses `business.event`; missing `tour`, `seat`.

### +dealerLicences
Dealer licences checked before shipping and the record of each serial in and out.
Users: firearmsDistributor.

Screens:
- dealer licences — worklist — pattern: worklist
- serial record — list report — pattern: list report

Models: uses `common.compliance`; missing `dealer`, `licence`, `serial`, `record`.

### +floralSupplies
Supplies by kind and the standing orders of each florist.
Users: floralSupplyWholesaler.

Screens:
- supply stock — list report — pattern: list report
- standing orders — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `supply`, `item`, `standing`, `order`.

### +magicLessons
Tricks and props in stock and the lessons booked at the counter.
Users: magicShop.

Screens:
- tricks in stock — list report — pattern: list report
- lessons — calendar — pattern: calendar

Models: uses `business.product`; missing `trick`, `lesson`.

### +bonsaiTrees
Each tree with its styling and repotting history, and the workshops.
Users: bonsaiNursery.

Screens:
- tree record — object page — pattern: object page
- workshops — calendar — pattern: calendar

Models: uses `business.product`; missing `tree`, `workshop`.

### +tastingFusti
The fusti on the tasting wall by fill level and the bottles filled at the counter.
Users: oliveOilShop.

Screens:
- tasting wall — document view — has: `universal.composed.fillLevels`
- bottles filled — list report — pattern: list report

Models: uses `business.inventory`; missing `fusti`, `bottling`.

### +safeInstalls
Safe deliveries and installs and the lockouts and combination changes on service.
Users: safeDealer.

Screens:
- install schedule — calendar — pattern: calendar
- service calls — worklist — pattern: worklist

Models: uses `business.workEffort`; missing `safe`, `install`.

### +starParties
Star parties on the calendar and the scopes in for collimation and repair.
Users: telescopeShop.

Screens:
- star parties — calendar — pattern: calendar
- scope repairs — kanban — pattern: kanban

Models: uses `business.workEffort`; missing `star`, `party`, `repair`.

### +bagRepairs
Bags in for wheels, handles and zips, and the warranty claims sent to makers.
Users: luggageShop.

Screens:
- repair board — kanban — pattern: kanban
- warranty claims — worklist — pattern: worklist

Models: uses `business.workEffort`; missing `bag`, `repair`.

### +pipeBlends
The buyer's age checked at the counter and the house pipe blends weighed out.
Users: tobacconist.

Screens:
- age check — mobile task — has: `universal.composed.idCheck`
- house blends — list report — pattern: list report

Models: uses `industry.retail.pointOfSale`; missing `humidor`, `blend`.

### +towCalls
Tow calls on the water and the tow invoiced or covered by membership.
Users: marineTowing.

Screens:
- tow calls — map view — pattern: map view
- tow invoices — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `tow`, `call`, `member`.

### +sledTeams
The dogs in each team by position and the tours booked.
Users: dogSledTours.

Screens:
- dog teams — list report — pattern: list report
- tour bookings — calendar — pattern: calendar

Models: uses `industry.hospitality.reservation`; missing `team`, `dog`.

### +rideTours
Tours booked and the safety briefing each group signs before riding.
Users: segwayTours.

Screens:
- tour bookings — calendar — pattern: calendar
- safety briefing — mobile task — has: `universal.composed.safetyBriefing`

Models: uses `industry.hospitality.reservation`; missing `tour`, `rider`.

### +droneDrops
Airspace checked for each route and the deliveries flown by state.
Users: droneDelivery.

Screens:
- route airspace — map view — has: `universal.composed.airspaceCheck`
- delivery board — kanban — pattern: kanban

Models: uses `business.shipment`; missing `flight`, `drop`.

### +passages
Each passage by leg with its fuel and hours, and the yacht checked over at handover.
Users: yachtDelivery.

Screens:
- passage legs — list report — pattern: list report
- handover check — mobile task — has: `universal.composed.yachtCheckout`

Models: uses `business.workEffort`; missing `passage`, `leg`.

### +trainRuns
Train runs on the calendar and seats sold by car.
Users: touristRailroad.

Screens:
- train runs — calendar — pattern: calendar
- seats by car — document view — has: `universal.composed.slotBoard`

Models: uses `industry.hospitality.reservation`; missing `train`, `run`, `car`, `seat`.

### +artSupplies
Supplies by line and the orders of each store and school.
Users: artSupplyWholesaler.

Screens:
- stock — list report — pattern: list report
- orders — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `item`, `order`.

### +instrumentDealers
Dealer orders and the serials shipped against them.
Users: musicalInstrumentWholesaler.

Screens:
- dealer orders — transaction entry — pattern: transaction entry
- serials — list report — pattern: list report

Models: uses `business.order`; missing `serial`, `dealer`, `order`.

### +preseasonOrders
Preseason orders by dealer and the dealer accounts.
Users: bicycleDistributor.

Screens:
- preseason orders — transaction entry — pattern: transaction entry
- dealers — list report — pattern: list report

Models: uses `business.order`; missing `preseason`, `order`, `dealer`.

### +radioBench
Radios in stock and the sets on the repair bench.
Users: hamRadioStore.

Screens:
- stock — list report — pattern: list report
- repairs — kanban — pattern: kanban

Models: uses `business.workEffort`; missing `radio`, `repair`.

### +hatShaping
Hats by size in stock and those in for steaming and shaping.
Users: hatShop.

Screens:
- stock — list report — pattern: list report
- shaping — kanban — pattern: kanban

Models: uses `business.inventory`; missing `hat`, `shaping`.

### +braFittings
Fittings booked and stock by band and cup size.
Users: lingerieBoutique.

Screens:
- fittings — calendar — pattern: calendar
- size stock — analytical list — pattern: analytical list

Models: uses `business.inventory`; missing `fitting`, `size`.

### +ornamentOrders
Seasonal stock by line and ornaments being personalized.
Users: christmasStore.

Screens:
- seasonal stock — analytical list — pattern: analytical list
- personalization — kanban — pattern: kanban

Models: uses `business.inventory`; missing `ornament`, `personalization`.

### +mowerService
Mowers and saws in for service and the parts that fit each model.
Users: outdoorPowerDealer.

Screens:
- service board — kanban — pattern: kanban
- parts lookup — list report — has: `universal.composed.partsCatalog`

Models: uses `business.workEffort`; missing `unit`, `part`.

### +bootWall
Boots in stock by size and width and hats in for shaping.
Users: westernWear.

Screens:
- boot stock — analytical list — pattern: analytical list
- hat shaping — kanban — pattern: kanban

Models: uses `business.inventory`; missing `boot`, `hat`.

### +craftClasses
Classes on the calendar and the stock by department.
Users: craftStore.

Screens:
- classes — calendar — pattern: calendar
- stock — list report — pattern: list report

Models: uses `business.product`; missing `class`, `item`.

### +sledTours
Tours booked and each sled out, due back or in repair.
Users: snowmobileTours.

Screens:
- tours — calendar — pattern: calendar
- sled fleet — document view — has: `universal.composed.fleetStatusBoard`

Models: uses `common.asset`; missing `tour`, `sled`.

### +jetDepartures
Departures on the calendar and the passenger manifest of each.
Users: jetBoatTours.

Screens:
- departures — calendar — pattern: calendar
- manifests — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `departure`, `manifest`.

### +wineryStops
Winery stops on the route and the tours booked.
Users: wineTours.

Screens:
- tour route — map view — has: `universal.composed.routeLine`
- bookings — calendar — pattern: calendar

Models: uses `industry.hospitality.reservation`; missing `tour`, `winery`, `stop`.

### +busBookings
Bookings and each bus out, due back or being cleaned.
Users: partyBus.

Screens:
- bookings — calendar — pattern: calendar
- bus fleet — document view — has: `universal.composed.fleetStatusBoard`

Models: uses `industry.hospitality.reservation`; missing `booking`, `bus`.

### +bagCheck
Bags tagged in and out at the counter and those held overnight.
Users: luggageStorage.

Screens:
- bag check — mobile task — pattern: mobile task
- bags held — list report — pattern: list report

Models: uses `industry.retail.pointOfSale`; missing `bag`, `tag`.

### +meteoriteSpecimens
Specimens by classification and the certificate of each.
Users: meteoriteDealer.

Screens:
- specimens — list report — pattern: list report
- certificates — list report — pattern: list report

Models: uses `business.product`; missing `specimen`, `certificate`.

### +rockBins
Specimens by bin on the wall and the sales.
Users: rockShop.

Screens:
- bins — document view — has: `universal.composed.slotBoard`
- sales — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `specimen`, `sale`.

### +bullionTrades
Buys and sells at the day's spot and the metal held in the vault.
Users: bullionDealer.

Screens:
- trades — transaction entry — pattern: transaction entry
- vault holdings — analytical list — pattern: analytical list

Models: uses `business.inventory`; missing `trade`, `vault`, `holding`.

### +tirePickups
Pickups from tire shops on the route and the bales shipped.
Users: tireRecycler.

Screens:
- pickups — map view — has: `universal.composed.routeLine`
- bales out — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `pickup`, `bale`.

### +buggyTours
Tours booked and each buggy out, due back or in repair.
Users: duneBuggyTours.

Screens:
- tours — calendar — pattern: calendar
- buggy fleet — document view — has: `universal.composed.fleetStatusBoard`

Models: uses `industry.hospitality.reservation`; missing `tour`, `buggy`.

### +artShipments
The crate drawn for each piece and the shipments by stage.
Users: fineArtShipper.

Screens:
- crate drawing — document view — has: `universal.composed.crateDrawing`
- shipments — list report — pattern: list report

Models: uses `business.shipment`; missing `crate`, `shipment`.

### +reuseDonations
Donation pickups on the route and the items priced for the floor.
Users: buildingReuseStore.

Screens:
- pickups — map view — has: `universal.composed.routeLine`
- items — list report — pattern: list report

Models: uses `business.inventory`; missing `donation`, `item`.

### +yachtListings
Boats listed and the offers through survey to close.
Users: yachtBroker.

Screens:
- listings — list report — pattern: list report
- offers — kanban — pattern: kanban

Models: uses `common.agreement`; missing `listing`, `offer`.

### +fireworkShows
Shows booked and the permits and site checks for each.
Users: pyrotechnics.

Screens:
- shows — calendar — pattern: calendar
- permits — worklist — pattern: worklist

Models: uses `common.compliance`; missing `show`, `permit`.

### +backlineOrders
The stage plot of each show and the gear out.
Users: backlineRental.

Screens:
- stage plot — document view — has: `universal.composed.stagePlot`
- gear out — list report — has: `universal.composed.assetCheckout`

Models: uses `common.asset`; missing `order`, `stage`.

### +specimenSales
Specimens in stock and the geodes cracked to order.
Users: geodeShop.

Screens:
- stock — list report — pattern: list report
- sales — transaction entry — pattern: transaction entry

Models: uses `industry.retail.pointOfSale`; missing `specimen`, `sale`.

### +lumberOrders
Orders by mill and buyer and the cars and trucks shipped.
Users: lumberBroker.

Screens:
- orders — kanban — pattern: kanban
- shipments — list report — pattern: list report

Models: uses `business.order`; missing `mill`, `order`.

### +fertilizerOrders
Orders by field and the custom applications scheduled.
Users: fertilizerDealer.

Screens:
- orders — list report — pattern: list report
- applications — calendar — pattern: calendar

Models: uses `business.order`; missing `order`, `application`.

### +pivotService
Pivots sold by farm and the service calls.
Users: irrigationDealer.

Screens:
- pivots — list report — pattern: list report
- service calls — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `pivot`, `service`, `call`.

### +cattleOrders
Feedlot orders filled and each load weighed at the sale.
Users: cattleBuyer.

Screens:
- orders — list report — pattern: list report
- loads — transaction entry — has: `universal.composed.paperForm`

Models: uses `business.order`; missing `order`, `load`.

### +fuelDrops
The day's station drops on the route and each load's papers.
Users: fuelHauler.

Screens:
- route — map view — has: `universal.composed.routeLine`
- loads — list report — pattern: list report

Models: uses `business.order`; missing `load`, `delivery`.

### +chassisBoard
Each chassis out, due back or in repair and the truckers renting.
Users: chassisPool.

Screens:
- chassis — document view — has: `universal.composed.fleetStatusBoard`
- rentals — list report — pattern: list report

Models: uses `common.asset`; missing `chassis`, `rental`.

### +depotGate
Containers in the yard by line and the gate moves in and out.
Users: containerDepot.

Screens:
- yard — list report — pattern: list report
- gate moves — transaction entry — pattern: transaction entry

Models: uses `common.asset`; missing `container`, `gate`, `move`.

### +truckWashes
Washes by bay and the fleet accounts billed.
Users: truckWash.

Screens:
- washes — transaction entry — pattern: transaction entry
- fleet accounts — list report — pattern: list report

Models: uses `industry.retail.pointOfSale`; missing `wash`, `fleet`, `account`.

### +vendingWater
The day's machines on the route and each one's filter changes and water tests.
Users: waterVending.

Screens:
- route — map view — has: `universal.composed.routeLine`
- tests — analytical list — pattern: analytical list

Models: uses `common.asset`; missing `machine`, `service`, `visit`.

### +watchStock
Watches in stock with their papers and the sales.
Users: watchDealer.

Screens:
- stock — list report — pattern: list report
- sales — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `watch`, `sale`.

### +sneakerStock
Pairs in stock by size and the sales by channel.
Users: sneakerReseller.

Screens:
- stock — list report — pattern: list report
- sales — analytical list — pattern: analytical list

Models: uses `business.inventory`; missing `pair`, `sale`.

### +postSurgeryFittings
Fittings booked and the insurance claims for each.
Users: mastectomyBoutique.

Screens:
- fittings — calendar — pattern: calendar
- claims — list report — pattern: list report

Models: uses `business.order`; missing `fitting`, `claim`.

### +listOrders
Lists by source and count and the rental orders.
Users: listBroker.

Screens:
- lists — list report — pattern: list report
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `list`, `order`.

### +terrariumWorkshops
Workshops booked and the plants and glass in stock.
Users: terrariumMaker.

Screens:
- workshops — calendar — pattern: calendar
- stock — list report — pattern: list report

Models: uses `business.product`; missing `workshop`, `sale`.

### +mapStock
The stock searched by region and date and the sales.
Users: mapDealer.

Screens:
- catalog — list report — has: `universal.composed.facetedSearch`
- sales — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `map`, `sale`.

### +stationeryStock
Pens, paper and cards in stock and the sales.
Users: stationeryStore.

Screens:
- stock — list report — pattern: list report
- sales — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `item`, `sale`.

### +needlepointFinishing
Painted canvases in stock and the pieces sent out for finishing.
Users: needlepointShop.

Screens:
- canvases — list report — pattern: list report
- finishing — kanban — pattern: kanban

Models: uses `business.order`; missing `canvas`, `finishing`.

### +tobacconistBlends
House blends in stock and the sales with age checks.
Users: pipeShop.

Screens:
- blends — list report — pattern: list report
- sales — transaction entry — has: `universal.composed.idCheck`

Models: uses `industry.retail.pointOfSale`; missing `blend`, `sale`.

### +dogBakeryCase
The case with what is left and the birthday cake orders.
Users: petBakery.

Screens:
- case — document view — has: `universal.composed.displayCase`
- orders — calendar — pattern: calendar

Models: uses `business.product`; missing `treat`, `cake`, `order`.

### +restaurantEquipment
Quotes by stage and the day's deliveries.
Users: restaurantSupply.

Screens:
- quotes — list report — pattern: list report
- route — map view — has: `universal.composed.routeLine`

Models: uses `business.order`; missing `quote`, `delivery`.

### +cylinderRentals
Cylinders out to each customer and the route.
Users: weldingSupply.

Screens:
- cylinders — mobile task — has: `universal.composed.assetCheckout`
- route — map view — has: `universal.composed.routeLine`

Models: uses `common.asset`; missing `cylinder`, `delivery`.

### +signSupplyOrders
Vinyl and substrate stock and the shop orders.
Users: signSupply.

Screens:
- stock — list report — pattern: list report
- orders — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `roll`, `order`.

### +aircraftDetailJobs
Aircraft on the ramp to detail and the jobs.
Users: aircraftDetailing.

Screens:
- ramp — document view — has: `universal.composed.slotBoard`
- jobs — worklist — pattern: worklist

Models: uses `business.workEffort`; missing `aircraft`, `job`.

### +pedalTours
Tours booked and the stops on each route.
Users: pedalPub.

Screens:
- tours — calendar — pattern: calendar
- route — map view — has: `universal.composed.routeLine`

Models: uses `industry.hospitality.reservation`; missing `tour`, `waiver`.

### +weddingCars
Bookings by date and the cars.
Users: weddingCarHire.

Screens:
- bookings — calendar — pattern: calendar
- cars — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `car`, `booking`.

### +antlerLots
Antlers bought by weight and the lots sold.
Users: antlerBuyer.

Screens:
- purchases — document view — has: `universal.composed.paperForm`
- lots — list report — pattern: list report

Models: uses `business.inventory`; missing `lot`, `purchase`.

### +peltLots
Pelts bought and the lots shipped to auction.
Users: furBuyer.

Screens:
- purchases — transaction entry — pattern: transaction entry
- lots — list report — pattern: list report

Models: uses `business.inventory`; missing `pelt`, `lot`.

### +returnLots
Pallets bought by load and the buyer orders.
Users: returnPallets.

Screens:
- pallets — list report — pattern: list report
- orders — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `pallet`, `order`.

### +binStoreDays
Pallets put out by day and the sales.
Users: closeoutStore.

Screens:
- pallets — list report — pattern: list report
- sales — transaction entry — pattern: transaction entry

Models: uses `industry.retail.pointOfSale`; missing `pallet`, `sale`.

### +crystalStock
Crystals and books in stock and the readings booked.
Users: metaphysical.

Screens:
- stock — list report — pattern: list report
- readings — calendar — pattern: calendar

Models: uses `business.inventory`; missing `stock`, `reading`.

### +transloadCars
Railcars on the spur and the loads moved to trucks.
Users: transload.

Screens:
- railcars — list report — pattern: list report
- moves — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `railcar`, `move`.

### +zoneAdmissions
Goods admitted to the zone and the withdrawals.
Users: ftz.

Screens:
- admissions — list report — pattern: list report
- withdrawals — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `admission`, `withdrawal`.

### +lineCalls
Ship calls by tide and the crews sent.
Users: lineHandlers.

Screens:
- calls — calendar — pattern: calendar
- crews — list report — pattern: list report

Models: uses `business.workEffort`; missing `ship`, `call`, `crew`.

### +bearingCounter
Parts found by size and the counter orders.
Users: bearingDistributor.

Screens:
- search — document view — has: `universal.composed.facetedSearch`
- orders — list report — pattern: list report

Models: uses `business.inventory`; missing `part`, `order`.

### +truckUpfits
Installs on the calendar and the parts on order.
Users: truckAccessories.

Screens:
- installs — calendar — pattern: calendar
- parts — list report — pattern: list report

Models: uses `business.workEffort`; missing `install`, `part`.

### +tintBookings
Bookings by slot and the jobs.
Users: autoTint.

Screens:
- booking — create and edit form — has: `universal.composed.slotPicker`
- jobs — kanban — pattern: kanban

Models: uses `business.order`; missing `vehicle`, `booking`.

### +hitchJobs
Jobs by stage and the parts in stock.
Users: trailerHitch.

Screens:
- jobs — kanban — pattern: kanban
- parts — list report — pattern: list report

Models: uses `business.workEffort`; missing `trailer`, `job`.

### +bootTruckStops
The day's stops at job sites and the sales.
Users: workBootTruck.

Screens:
- route — map view — has: `universal.composed.routeLine`
- sales — transaction entry — pattern: transaction entry

Models: uses `industry.retail.pointOfSale`; missing `stop`, `sale`.

### +waterTruckLoads
Trucks by job and the loads hauled.
Users: waterTruck.

Screens:
- trucks — list report — pattern: list report
- loads — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `truck`, `load`.

### +safeMoves
Moves by date and the crews.
Users: safeMover.

Screens:
- moves — calendar — pattern: calendar
- crews — list report — pattern: list report

Models: uses `business.order`; missing `move`, `crew`.

### +removalCalls
Calls in by time and the removals done.
Users: mortuaryTransport.

Screens:
- calls — worklist — pattern: worklist
- removals — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `removal`, `call`.

### +dispatchLoads
Loads booked for each carrier and the rate confirmations.
Users: truckDispatcher.

Screens:
- loads — kanban — pattern: kanban
- carriers — list report — pattern: list report

Models: uses `business.order`; missing `load`, `carrier`.

### +radioDoses
Doses ordered by hour and the deliveries.
Users: nuclearPharmacy.

Screens:
- doses — worklist — pattern: worklist
- deliveries — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `dose`, `delivery`.

### +facilityOrders
Orders from each facility and the drug reviews.
Users: ltcPharmacy.

Screens:
- orders — worklist — pattern: worklist
- review — document view — has: `universal.composed.drugReview`

Models: uses `business.workEffort`; missing `resident`, `order`.

### +specialtyReferrals
Referrals by stage and the shipments.
Users: specialtyPharmacy.

Screens:
- referrals — kanban — pattern: kanban
- shipments — list report — pattern: list report

Models: uses `business.workEffort`; missing `patient`, `referral`.

### +plantReadings
Plants and their effluent readings against the permit.
Users: wastewaterOperator.

Screens:
- plants — list report — pattern: list report
- readings — document view — has: `universal.composed.waterReadingsChart`

Models: uses `common.compliance`; missing `plant`, `reading`.

### +biosolidsLoads
Approved fields and the loads applied.
Users: biosolids.

Screens:
- fields — list report — pattern: list report
- loads — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `field`, `load`.

### +transferLoads
Loads weighed in at the scale house and the trailers hauled out.
Users: transferStation.

Screens:
- tickets — document view — has: `universal.composed.paperForm`
- hauls — list report — pattern: list report

Models: uses `business.order`; missing `load`, `haul`, `out`.

### +mrfBales
Inbound loads weighed and the bales sold.
Users: mrf.

Screens:
- tickets — document view — has: `universal.composed.paperForm`
- bales — list report — pattern: list report

Models: uses `business.inventory`; missing `load`, `bale`.

### +culletLoads
Loads received and the cullet shipped.
Users: glassRecycler.

Screens:
- loads — transaction entry — pattern: transaction entry
- shipments — list report — pattern: list report

Models: uses `business.inventory`; missing `load`, `cullet`.

### +batteryPickups
Pickups by account and each shipment's manifest.
Users: batteryRecycler.

Screens:
- pickups — list report — pattern: list report
- manifest — document view — has: `universal.composed.wasteManifest`

Models: uses `common.compliance`; missing `pickup`, `shipment`.

### +solventDrums
Drums picked up by route and each manifest.
Users: solventRecycler.

Screens:
- drums — list report — pattern: list report
- manifest — document view — has: `universal.composed.wasteManifest`

Models: uses `common.compliance`; missing `drum`, `manifest`.

### +copierLeases
Machines under lease and the meter reads billed.
Users: copierDealer.

Screens:
- machines — list report — pattern: list report
- reads — transaction entry — pattern: transaction entry

Models: uses `common.agreement`; missing `machine`, `meter`, `read`.

### +radioFleets
Customer radio fleets and the programming orders.
Users: twoWayRadio.

Screens:
- fleets — list report — pattern: list report
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `radio`, `programming`.

### +laundryInstalls
Installs by stage and the machines in the field.
Users: laundryEquipment.

Screens:
- installs — kanban — pattern: kanban
- machines — list report — pattern: list report

Models: uses `business.order`; missing `machine`, `install`.

### +posInstalls
Installs on the calendar and the support tickets.
Users: posDealer.

Screens:
- installs — calendar — pattern: calendar
- tickets — worklist — pattern: worklist

Models: uses `business.order`; missing `site`, `install`.

### +partsTrace
Parts in stock and each part's trace back to birth.
Users: aircraftParts.

Screens:
- parts — list report — pattern: list report
- trace — document view — has: `universal.composed.lotTrace`

Models: uses `common.document`; missing `part`, `trace`.

### +birdStoreSales
Seed and feeders in stock and the sales.
Users: wildBirdStore.

Screens:
- stock — list report — pattern: list report
- sales — transaction entry — pattern: transaction entry

Models: uses `industry.retail.pointOfSale`; missing `product`, `sale`.

### +provisionOrders
Orders by delivery date and the items.
Users: yachtProvisioning.

Screens:
- orders — calendar — pattern: calendar
- items — list report — pattern: list report

Models: uses `business.order`; missing `order`, `delivery`.

### +charterTrips
Trips by stage and the operator quotes.
Users: charterBroker.

Screens:
- trips — kanban — pattern: kanban
- quotes — list report — pattern: list report

Models: uses `business.order`; missing `trip`, `quote`.

### +grainGrades
Samples graded and the certificates issued.
Users: grainInspection.

Screens:
- samples — transaction entry — pattern: transaction entry
- certificates — list report — pattern: list report

Models: uses `science.measurement`; missing `sample`, `certificate`.

### +safetyOrders
Orders and the stock.
Users: safetySupplyDistributor.

Screens:
- orders — list report — pattern: list report
- stock — list report — pattern: list report

Models: uses `business.order`; missing `account`, `order`.

### +churchSupplies
Stock and the parish orders.
Users: churchSupplyStore.

Screens:
- stock — list report — pattern: list report
- orders — kanban — pattern: kanban

Models: uses `industry.retail.pointOfSale`; missing `item`, `order`.

### +rxShipments
Prescriptions by stage and the shipments.
Users: mailOrderPharmacy.

Screens:
- scripts — kanban — pattern: kanban
- shipments — list report — pattern: list report

Models: uses `business.order`; missing `prescription`, `shipment`.

### +furnitureProjects
Projects by stage and each floor's layout.
Users: officeFurnitureDealer.

Screens:
- projects — kanban — pattern: kanban
- layout — document view — has: `universal.composed.floorPlan`

Models: uses `business.order`; missing `project`, `order`.

### +oceanBookings
Bookings by sailing and the bills of lading.
Users: nvocc.

Screens:
- bookings — list report — pattern: list report
- bills — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `booking`, `container`.

### +groundTurns
Flights by turn and each cargo pallet built.
Users: groundHandler.

Screens:
- turns — transaction entry — pattern: transaction entry
- pallets — document view — has: `universal.composed.nestingSheet`

Models: uses `business.workEffort`; missing `flight`, `turn`.

### +deiceLog
Aircraft treated and the fluid used.
Users: aircraftDeicing.

Screens:
- treatments — transaction entry — pattern: transaction entry
- fluid — list report — pattern: list report

Models: uses `business.workEffort`; missing `aircraft`, `treatment`.

### +vesselRepairs
Vessels in the yard on the time line and the work items.
Users: shipRepairYard.

Screens:
- plan — document view — has: `universal.composed.ganttChart`
- items — list report — pattern: list report

Models: uses `business.project`; missing `vessel`, `work`, `item`.

### +officeMoves
Moves by date and each floor's plan.
Users: officeRelocation.

Screens:
- moves — calendar — pattern: calendar
- plan — document view — has: `universal.composed.floorPlan`

Models: uses `business.project`; missing `move`, `floor`.

### +returnsDesk
Returns received against the RMA and the grades.
Users: reverseLogistics.

Screens:
- receiving — document view — has: `universal.composed.receivingCheck`
- grades — list report — pattern: list report

Models: uses `business.inventory`; missing `return`, `grade`.

### +liquidationLots
Lots bought and the buyers.
Users: inventoryLiquidator.

Screens:
- lots — list report — pattern: list report
- buyers — list report — pattern: list report

Models: uses `business.inventory`; missing `lot`, `buyer`.

### +fryerOilPickups
The day's restaurant stops and the gallons collected.
Users: cookingOilCollector.

Screens:
- route — map view — has: `universal.composed.routeLine`
- pickups — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `restaurant`, `pickup`.

### +offRoadBuilds
Builds by bay and the parts on order.
Users: offRoadShop.

Screens:
- builds — kanban — pattern: kanban
- parts — list report — pattern: list report

Models: uses `business.order`; missing `vehicle`, `build`.

### +seasonalSales
Stock and the sales by day.
Users: halloweenStore.

Screens:
- stock — list report — pattern: list report
- sales — transaction entry — pattern: transaction entry

Models: uses `industry.retail.pointOfSale`; missing `item`, `sale`.

### +generalSales
Stock and the sales.
Users: generalStore.

Screens:
- stock — list report — pattern: list report
- sales — transaction entry — pattern: transaction entry

Models: uses `industry.retail.pointOfSale`; missing `item`, `sale`.

### +trailerBookings
Trailers by status and the shows booked.
Users: productionTrailers.

Screens:
- fleet — document view — has: `universal.composed.fleetStatusBoard`
- bookings — calendar — pattern: calendar

Models: uses `common.asset`; missing `trailer`, `booking`.

### +pictureCarBookings
Cars on hand and the productions booked.
Users: pictureCars.

Screens:
- cars — list report — pattern: list report
- bookings — calendar — pattern: calendar

Models: uses `business.order`; missing `car`, `booking`.

### +oversizePermitLoads
Permits by state and each load's axle weights.
Users: oversizePermits.

Screens:
- permits — worklist — pattern: worklist
- load — document view — has: `universal.composed.loadDiagram`

Models: uses `common.compliance`; missing `load`, `permit`.

### +fuelCards
Cards by fleet and the transactions.
Users: fuelCardProvider.

Screens:
- cards — list report — pattern: list report
- transactions — transaction entry — pattern: transaction entry

Models: uses `common.agreement`; missing `card`, `transaction`.

### +telematicsAlerts
Alerts by fleet and the devices installed.
Users: telematicsProvider.

Screens:
- alerts — worklist — pattern: worklist
- devices — list report — pattern: list report

Models: uses `business.subscription`; missing `vehicle`, `alert`.

### +springRepairs
Trucks in by bay and the parts.
Users: suspensionShop.

Screens:
- repairs — kanban — pattern: kanban
- parts — list report — pattern: list report

Models: uses `business.workEffort`; missing `truck`, `repair`.

### +boatDetails
Details by marina and day and the boats.
Users: boatDetailing.

Screens:
- details — calendar — pattern: calendar
- boats — list report — pattern: list report

Models: uses `business.workEffort`; missing `boat`, `detail`.

### +unitAuctions
Units listed by facility and the bids.
Users: storageAuctioneer.

Screens:
- units — list report — pattern: list report
- bids — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `unit`, `bid`.

### +toolOrders
Orders and the vending machines restocked.
Users: cuttingToolDistributor.

Screens:
- orders — list report — pattern: list report
- vending — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `account`, `order`.

### +containerOrders
Drums, totes and pails in stock and the orders.
Users: containerDistributor.

Screens:
- stock — list report — pattern: list report
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `container`, `order`.

### +dentalOrders
Office orders and the stock.
Users: dentalSupplyDistributor.

Screens:
- orders — list report — pattern: list report
- stock — list report — pattern: list report

Models: uses `business.order`; missing `office`, `order`.

### +diamondMemos
Stones with their grading reports and the memos out.
Users: diamondDealer.

Screens:
- grading — document view — has: `universal.composed.paperForm`
- memos — list report — pattern: list report

Models: uses `business.inventory`; missing `stone`, `memo`.

### +sneakerResales
Pairs in stock with their checks and the sales.
Users: sneakerResale.

Screens:
- stock — list report — pattern: list report
- sales — transaction entry — pattern: transaction entry

Models: uses `industry.retail.pointOfSale`; missing `pair`, `sale`.

### +sourcingOrders
Orders by stage and the factories.
Users: sourcingAgent.

Screens:
- orders — kanban — pattern: kanban
- factories — list report — pattern: list report

Models: uses `business.order`; missing `product`, `factory`.

### +shipmentInspections
Inspections booked and each report.
Users: preshipmentInspection.

Screens:
- bookings — calendar — pattern: calendar
- report — document view — has: `universal.composed.inspectionReport`

Models: uses `common.compliance`; missing `order`, `inspection`.

### +parkingStays
Reservations by day and the cars on the lot.
Users: airportParking.

Screens:
- reservations — calendar — pattern: calendar
- cars — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `car`, `stay`.

### +employeeShuttleRuns
Runs by route and the riders counted.
Users: employeeShuttle.

Screens:
- runs — list report — pattern: list report
- riders — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `route`, `run`.

### +vanpoolRiders
Vans and their riders.
Users: vanpool.

Screens:
- vans — list report — pattern: list report
- riders — list report — pattern: list report

Models: uses `business.subscription`; missing `van`, `rider`.

### +carTrips
Cars by status and the trips booked.
Users: carShare.

Screens:
- fleet — document view — has: `universal.composed.fleetStatusBoard`
- trips — calendar — pattern: calendar

Models: uses `industry.hospitality.reservation`; missing `car`, `trip`.

### +bikeRentals
Bikes by status and the rentals.
Users: motorcycleRental.

Screens:
- fleet — document view — has: `universal.composed.fleetStatusBoard`
- rentals — calendar — pattern: calendar

Models: uses `industry.hospitality.reservation`; missing `bike`, `rental`.

### +exoticRentals
Cars by status and the rentals with deposits.
Users: exoticCarRental.

Screens:
- fleet — document view — has: `universal.composed.fleetStatusBoard`
- rentals — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `car`, `rental`.

### +driveHomes
Rides tonight and the driver pairs.
Users: designatedDriver.

Screens:
- rides — worklist — pattern: worklist
- drivers — list report — pattern: list report

Models: uses `business.order`; missing `ride`, `driver`.

### +produceLots
Lots offered by grower, and the trucks sent.
Users: produceBroker.

Screens:
- lots — list report — pattern: list report
- loads — kanban — has: `universal.screen.recordBoard` over `business.shipment.shipment`

Models: uses `business.shipment`; missing `lot`, `grower`.

### +batteryCores
Batteries by size, and the cores sent for recycling.
Users: batteryStore.

Screens:
- stock — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- drums — document view — has: `universal.composed.fillLevels`

Models: uses `business.inventory`; missing `core`, `recycling`, `drum`.

### +vanFittings
Vans by conversion, and the buyers' seating fittings.
Users: wheelchairVanDealer.

Screens:
- vans — list report — has: `universal.screen.recordCards` over `business.inventory.inventoryItem`
- buyers — kanban — has: `universal.screen.recordBoard` over `business.customerRelationship.opportunity`

Models: uses `business.inventory`, `business.customerRelationship`; missing `conversion`, `fitting`.

### +carLoads
Cars on each load, and their condition at pickup.
Users: autoTransporter.

Screens:
- loads — document view — has: `universal.composed.loadDiagram`
- conditions — document view — has: `universal.composed.conditionReport`

Models: uses `business.shipment`; missing `vehicle`, `condition`.

### +clawMachines
Machines by location, and the cash and prizes on each visit.
Users: craneGameRoute.

Screens:
- machines — map view — has: `universal.composed.siteMarks`
- collections — list report — has: `universal.composed.cashCount`

Models: uses `common.asset`; missing `machine`, `collection`.

### +tramCabins
Departures by hour, and the rope and cabin inspections.
Users: aerialTramway.

Screens:
- departures — list report — has: `universal.screen.recordTable` over `industry.travel.route.scheduledDeparture`
- inspections — list report — has: `universal.composed.inspectionChecklist`

Models: uses `industry.travel.route`; missing `cabin`, `rope`, `inspection`.

### +medPouches
Patients' pouch runs by date, and the medication lists.
Users: medPackPharmacy.

Screens:
- runs — calendar — has: `universal.screen.recordCalendar` over `business.order.order`
- meds — list report — has: `universal.screen.recordTable` over `personal.health.medication`

Models: uses `business.order`, `personal.health`; missing `pouch`, `pass`, `time`.

### +petScripts
Prescriptions waiting on the vet, and the refills shipped.
Users: vetPharmacy.

Screens:
- approvals — kanban — has: `universal.screen.recordBoard` over `business.order.order`
- refills — list report — has: `universal.screen.recordTable` over `business.shipment.shipment`

Models: uses `business.order`, `business.shipment`; missing `prescription`, `vet`, `approval`.

### +churchOrders
Titles in stock, and the church accounts' orders.
Users: religiousBookstore.

Screens:
- stock — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- orders — list report — has: `universal.screen.recordTable` over `business.order.order`

Models: uses `business.inventory`, `business.order`; missing `title`, `church`, `account`.

### +abrasiveOrders
Belts and discs by grit, and the shops' orders.
Users: abrasivesDistributor.

Screens:
- stock — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- orders — list report — has: `universal.screen.recordTable` over `business.order.order`

Models: uses `business.inventory`, `business.order`; missing `grit`, `belt`, `size`.

### +hydrogenFills
Fills by dispenser, and the storage pressure.
Users: hydrogenStation.

Screens:
- fills — list report — has: `universal.screen.recordTable` over `industry.retail.pointOfSale.saleReceipt`
- storage — document view — has: `universal.composed.fillLevels`

Models: uses `industry.retail.pointOfSale`; missing `dispenser`, `fill`.

## Notes
- A packaging and janitorial supply distributor (2026-12-13), new row `jansanDistributor`, keeps stock at customer
  sites in `+vmiAccounts`, makes custom printed packaging in `+customPackaging`, loans dispensers and services floor
  machines in `+dispenserPlacements`, claims manufacturer contract pricing in `+shipDebitClaims`, sells on rep routes
  in `+presellRoutes`, sends SDS for its chemicals in `+sdsLibrary`, and takes standing orders in `+wholesaleOrders`
  with `+warehouseOps` and `+dispatch`. durableGoodsDistributor lists no janitorial or packaging line.
- A cooperative grocery (2026-12-13), new row `groceryCoop`, keeps member-owners and equity in `+coopMembers`, returns
  profit in `+patronageDividends`, gives member discounts and food access in `+coopMemberPerks`, raises member loans in
  `+memberLoans`, elects its board in `+associationElections` and holds board and annual meetings in `+meetings` (both
  catalog-sectors-71-92.md, whose Users lines do not list it yet), and takes groceryStore's store apps. groceryStore
  lists coop as a form but has no member ownership.
- A shoe store (2026-12-13) gets no row: clothingBoutique covers 458210 with size runs in `+apparelBuying`, special
  orders in `+specialOrders` and customers' sizes and fittings in `+clienteling`.
- A moving and storage company (2026-12-13) gets no row: `movingCompany` (484210) has storage lots, and `warehouse3pl`
  covers 493190.
- A food truck commissary or vending route (2026-12-13) gets no row: `ghostKitchen` rents commissary kitchen time to
  food trucks, `foodTruck` logs commissary visits in `+truckStops`, and `vendingOperator` runs vending routes.
- A two-sided online marketplace operator (2026-12-13), new row `marketplaceOperator`, verifies sellers in
  `+sellerOnboarding`, reviews listings in `+marketListings`, keeps its take rate and pays sellers in `+sellerPayouts`,
  enforces in `+trustSafety`, settles buyer claims in `+buyerProtection`, reads GMV and liquidity in
  `+marketplaceMetrics`, and takes `+returnsDisputes` and `+productContent`.
- A subscription box company (2026-12-13), new row `subscriptionBox`, plans each box in `+boxCuration`, bills by
  cycle in `+boxBillingCycles`, assembles boxes in `+boxKitting`, manages churn in `+boxChurn`, keeps subscriber
  profiles in `+boxPreferences`, and takes `+warehouseOps`, `+parcelShipping`, `+returnsDisputes` and
  `+demandPlanning`. onlineStore sells boxes through SUBS but has no curation, cycles or kitting.
- A farmers market organizer (2026-12-13), new row `farmersMarketOrganizer`, vets vendors in `+marketVendors`,
  assigns stalls and bills fees in `+stallFees`, runs the season in `+marketDays`, runs its SNAP token and incentive
  program in `+marketTokens`, and takes `+volunteers` and `+grants`.
- A boat rental and fishing charter (2026-12-13), new row `boatCharter`, books trips in `+fishingTrips`, keeps
  captains' licences and drug tests in `+charterCaptains`, logs fuel in `+charterFuel`, sends out rental boats in
  `+boatLivery`, reports catch and logbooks in `+charterCatch`, and takes `+vesselSafety` and `+rentalCounter`.
- An auto parts store (2026-12-13) refunds cores and returns warranty parts in `+partsCores`, stocks by lost sales and
  vehicle coverage in `+partsStocking`, bills repair shops on `+tradeAccounts`, lends loaner tools through
  `+rentalCounter`, and takes the shared retail apps.
- An electronics store (2026-12-13) activates carrier lines in `+carrierActivations`, sells protection plans in
  `+protectionPlans`, checks and wipes traded-in devices in `+deviceTradeIns`, books repairs in BOOK, and takes the
  shared retail apps.
- A florist (2026-12-13) sends and fills relay orders in `+wireOrders`, prices designs and plans holidays in
  `+floralRecipes`, sells weddings, funerals and standing arrangements in `+floralEvents`, sends occasion reminders
  through MKT, and counts tills in `+cashierShifts`.
- A home medical equipment supplier (2026-12-13) holds claims until the papers are in with `+dmeDocumentation`, ships
  supplies on schedule in `+dmeResupply`, keeps its accreditation, bond, cleaning and recalls in `+dmeAccreditation`,
  and gains BUY and POS for purchasing and walk-in sales.
- A jewelry store (2026-12-13) makes custom pieces with memo stones in `+customJewelry`, writes appraisals in
  `+jewelryAppraisals`, takes layaways in `+layaways`, buys scrap gold in `+goldBuying` and keeps its precious metals
  AML program in `+amlMonitoring` (both catalog-sectors-51-55.md), services watches in `+watchService`
  (catalog-sectors-71-92.md), and takes `+protectionPlans`, `+clienteling`, trunk shows in `+storeEvents` and the
  shared retail apps. The Users lines of the borrowed apps in other files do not list it yet.
- A sporting goods store (2026-12-13) outfits teams in `+teamUniforms`, sells licences and tags as a state agent in
  `+huntFishLicences`, takes layaways in `+layaways`, keeps its licence in `+fflCompliance` when it sells guns,
  ammunition age checks in `+restrictedSales`, trade-ins and ski swaps in `+usedGoods`, and the shared retail apps.
- A thrift, consignment or antiques shop (2026-12-13) takes donations in `+donationIntake`, sorts, tags and sells
  salvage in `+thriftProcessing`, runs an antique mall's dealers in `+dealerBooths`, and schedules volunteers in
  `+volunteers` (catalog-sectors-71-92.md), with `+cashierShifts` and `+storeLoyalty`.
- A courier (2026-12-13) prices and bills by zone in `+courierRates`, carries specimens and filings with a chain of
  custody in `+courierCustody`, runs contracted carrier routes in `+lastMileRoutes`, and pays contract drivers in
  `+driverPay`.
- A limousine and charter operator (2026-12-13) runs the day's rides with flight tracking in `+chauffeurDispatch`,
  pays chauffeurs in `+driverPay`, bills corporate accounts in `+rideAccounts`, and runs sightseeing departures in
  `+tourDepartures` (catalog-sectors-56-62.md).
- An air charter operator (2026-12-13) trains and checks its Part 135 crews in `+charterCrewTraining`, runs its safety
  management system in `+aviationSafety`, flies clients' aircraft in `+managedAircraft`, and takes the FBO apps
  (`+aircraftShop`, `+fboDesk`, `+fuelFarm`, `+fboBilling`) for its FBO services.
- A school bus contractor (2026-12-13) certifies drivers in `+busDriverTraining`, handles special needs riders,
  incidents and parent notices in `+studentRiders`, covers every run in `+busCoverage`, books field trips in
  `+charterBooking` and hires in `+driverRecruiting`.
- A ferry operator (2026-12-13) sells passes and freight space in `+ferryPasses`, keeps its MTSA security plan in
  `+maritimeSecurity`, keeps vessels and crew fit in `+vesselSafety` (catalog-sectors-11-33.md) and sells passes on
  SUBS.
- An import and export trader (2026-12-13) sources from factories abroad in `+overseasSourcing`, files and checks
  duty, tariffs and drawback in `+customsCompliance`, plans containers in `+demandPlanning`, receives in
  `+warehouseOps` and gains PEOPLE.
- A music store with instrument rentals and repairs (2026-12-13), new row `musicStore`, rents band instruments
  rent-to-own in `+instrumentRentals`, sells to schools on the rep's route in `+schoolBandPrograms`, keeps the rental
  fleet in `+rentalInstrumentPool`, repairs in `+repairTicket`, teaches in `+lessons` (catalog-sectors-56-62.md) and
  takes trade-ins in `+usedGoods`, with the shared retail apps. `retailShop` still lists 459140 for a gear-only shop.
- A firearms dealer (2026-12-13), new row `firearmsDealer`, keeps its book and 4473s in `+firearmsBook`, its licence,
  inspections, traces and online-sale transfers in `+fflCompliance`, suppressors and Form 4s in `+nfaTransfers`, its
  range in `+gunRange`, carry classes in `+classes` (catalog-sectors-71-92.md), gunsmithing in `+repairTicket` and
  ammunition age checks in `+restrictedSales`, with the shared retail apps. `sportingGoods` stays the general shop
  that sells some guns.
- A beer and wine distributor (2026-12-13), new row `beerWineDistributor`, holds brand rights and territories in
  `+supplierBrands`, files price postings and enforces credit laws in `+wholesalePricePostings`, presells on routes in
  `+presellRoutes`, tracks kegs in `+kegFleet` and files state excise in `+distributorExcise`, on the shared
  distributor apps. `foodDistributor` keeps beer and wine as a line of a broadline house.
- A tire shop (2026-12-13), new row `tireShop`, quotes tires in `+tireQuotes`, registers tire numbers and checks
  recalls in `+tireRegistrations`, sells road hazard plans and files adjustments in `+tireWarranties`, stores seasonal
  sets in `+tireHotel` and remits tire fees in `+scrapTires`, with the auto repair apps of catalog-sectors-71-92.md
  for its service bays.
- A chemical distributor (2026-12-13), new row `chemicalDistributor`, sends safety data sheets in `+sdsLibrary`,
  ships under DOT rules in `+hazmatShipping`, repacks and blends in `+chemicalRepack`, screens regulated orders and
  files Tier II in `+chemicalRegulatory` and tracks totes and drums in `+containerReturns`, on the shared distributor
  apps and `+traceability` (catalog-sectors-11-33.md).
- A vending machine operator (2026-12-13), new row `vendingOperator`, keeps machines and telemetry in
  `+vendingMachines`, services them in `+vendingRoutes`, pays host commissions in `+vendingLocations`, counts cash in
  `+vendingCollections` and runs break room markets in `+microMarkets`.
- A bridal shop (2026-12-13), new row `bridalShop`, books brides in `+bridalAppointments`, orders gowns in
  `+gownOrders`, orders for bridesmaids in `+bridalParties`, manages designers and samples in `+designerLines`, and
  alters in `+alterations` (catalog-sectors-71-92.md), with `+clienteling`, trunk shows in `+storeEvents` and the
  shared retail apps.
- An art gallery or dealer (2026-12-13), new row `artGallery`, keeps works in `+artInventory`, artists and their trust
  money in `+artistConsignments`, shows in `+galleryExhibitions`, collectors and invoices in `+collectorSales` and
  fairs in `+artFairs`.
- An EV charging network operator (2026-12-13), new row `evChargingOperator` under 457120 (the index entry is
  unverified), builds sites in `+chargerSites`, runs chargers and uptime in `+chargerNetwork`, sells sessions and
  settles roaming in `+chargingSessions`, claims grants and fuel credits in `+chargingIncentives` and manages power
  cost in `+siteEnergy`.
- Not added (2026-12-13), already covered: a bookstore is `retailShop` (459210), a bike shop with service is
  `sportingGoods`, a boat or RV dealer is `vehicleDealer` (441222, 441210), a propane dealer is `fuelDealer` and a
  small airport or FBO is `aviationServices`.
- A gift, book or hobby shop (2026-12-13) is `retailShop`: it receives and returns to vendors in `+storeReceiving`,
  counts and writes off in `+shrinkControl`, runs points and gift cards in `+storeLoyalty`, takes preorders in
  `+specialOrders`, closes tills in `+cashierShifts`, holds signings and game nights in `+storeEvents`, and sells
  subscription boxes and pull lists in SUBS.
- A clothing boutique (2026-12-13) buys its seasons in `+apparelBuying`, keeps its client book in `+clienteling`,
  pays floor commission in `+salesFloor`, alters in `+alterations` (catalog-sectors-71-92.md) and books stylings in
  BOOK, with the shared retail apps for receiving, shrink, loyalty, special orders, tills and trunk shows.
- A hardware store (2026-12-13) runs contractor charge accounts in `+tradeAccounts`, mixes paint in `+paintDesk`,
  repairs small engines and screens in `+repairTicket`, checks spray paint and butane buyers in `+restrictedSales`,
  claims co-op rebates in `+vendorRebates`, resets shelves in `+shelfPlanograms`, prints its circular in `+weeklyAd`
  and fills online orders in `+storePickDelivery`, with the shared retail apps.
- A liquor store (2026-12-13) buys against state price postings in `+liquorBuying`, hands out limited bottles in
  `+bottleAllocations`, checks ages in `+restrictedSales`, pours tastings in `+storeEvents`, delivers with an ID
  check in `+storePickDelivery`, runs a wine club in SUBS and its specials in `+weeklyAd`, with the shared retail apps.
- A convenience store (2026-12-13) sells lottery in `+lotteryBook`, takes SNAP in `+benefitTenders`, claims tobacco
  scan data in `+vendorRebates`, checks ages in `+restrictedSales`, runs food service in `+freshDepartment` (now on
  its row) and keeps coolers in ASSET, with the shared retail apps.
- A furniture store (2026-12-13) sells on commission in `+salesFloor`, follows clients in `+clienteling`, takes
  custom orders with deposits in `+specialOrders`, serves designers in `+tradeAccounts`, handles damage and
  protection plan claims in `+furnitureClaims` and books design visits in BOOK.
- A grocery store (2026-12-13) takes SNAP and WIC in `+benefitTenders`, prices by the week in `+weeklyAd`, fills
  online orders in `+storePickDelivery`, claims vendor money in `+vendorRebates`, checks ages in `+restrictedSales`,
  sells lottery in `+lotteryBook` and party trays in `+catering` (catalog-sectors-71-92.md), with the shared retail
  apps.
- A garden center (2026-12-13) keeps plants alive and guaranteed in `+livingStock`, prebooks with growers in
  `+growerPrebooks`, plants landscapes in `+designBuild` (catalog-sectors-56-62.md), serves landscapers in
  `+tradeAccounts`, records restricted-use pesticide sales in `+restrictedSales` and holds workshops in `+storeEvents`.
- A pet store (2026-12-13) keeps live animals in `+liveAnimals`, grooms in `+petCare` (catalog-sectors-71-92.md),
  runs frequent buyer programs in `+storeLoyalty` and adoption days in `+storeEvents`, with the shared retail apps.
- An FBO (2026-12-13) is `aviationServices`: it checks fuel quality in `+fuelFarm`, bills fuel and fees in
  `+fboBilling`, trains line staff and records ramp incidents in `+lineTraining`, and maintains aircraft in
  `+aircraftShop`.
- A taxi fleet (2026-12-13) qualifies and settles drivers in `+taxiDrivers`, keeps cabs inspected and insured in
  `+taxiVehicles`, bills corporate, voucher and contract rides in `+rideAccounts`, and takes booked rides in
  `+charterBooking` (its Users line already named it; the row now lists it).
- A manufacturers' rep agency (2026-12-13) works its territory in `+repTerritory`, registers projects and quotes in
  `+repQuotes`, reports to principals in `+principalReporting`, and has PEOPLE and MKT for staff and trade shows.
- A construction supply company (2026-12-13) is `lumberYard` for a yard with a counter, or the new
  `buildingMaterialsDistributor` for a contractor-only wholesaler. Both keep lien rights in `+lienRights`, deliver
  in `+jobsiteDelivery`, sell by project in `+projectSales`, price commodities and claim rebates in
  `+commodityPricing`, and run truss, door and rebar shops in `+fabShops`; the yard also rents tools in
  `+rentalCounter`.
- A trucking company (2026-12-13) plans trips in `+tripPlanning`, pays drivers and owner-operators in `+driverPay`,
  knows fuel and cost per mile in `+fuelCosts`, runs its safety program in `+carrierSafety`, wins freight in
  `+freightSales` (shared with the broker), and recruits drivers in `+driverRecruiting`.
- An online retailer (2026-12-13) is `onlineStore`: it now uses `+warehouseOps`, ships parcels and stocks outside
  warehouses in `+parcelShipping`, handles returns, fraud and chargebacks in `+returnsDisputes`, runs the
  marketplaces in `+channelListings`, knows its profit, landed cost and tax nexus in `+ecomProfit`, keeps product
  content and reviews in `+productContent`, and plans buying in `+demandPlanning`.
- A steel supply company (2026-12-13) is `steelServiceCenter` (423510): it takes orders in `+wholesaleOrders`,
  prices by weight with extras and surcharges in `+metalsPricing`, cuts in `+metalProcessing`, traces heats and
  mill test reports in `+heatTrace`, buys from mills and sells scrap in `+millBuying`, and ships flatbed loads in
  `+flatbedLoads`.
- A pharmacy (2026-12-13) checks and fills in `+pharmacyDispensing`, keeps DEA and board records in `+rxControlled`,
  reconciles PBM payments in `+rxReconciliation`, orders and tracks drugs in `+drugSupply`, gives shots, MTM, med
  sync and compounds in `+pharmacyServices`, and takes refills, delivers and serves care homes in `+rxPortal`.
- Counts: 44 businesses, 91 industry apps. The table merges 6-digit industries where the software is the same:
  specialty food markets into groceryStore, gas stations into convenienceStore, beer and wine distributors into
  foodDistributor, sightseeing transport (487) into limoAndCharter, powersports, RV and boat dealers into
  vehicleDealer.
- retailShop's count sums 459420 gift (19,834), 459210 book (8,068), 459120 hobby and toy (12,323), 459140 music
  (3,776) and 456120 cosmetics and beauty supply (19,892).
- Reused from other catalogs: `+traceability` (catalog-sectors-11-33.md) serves foodDistributor and
  medicalSupplyDistributor; `+routeService` (catalog-sectors-56-62.md) serves foodDistributor and courierDelivery.
  `+alterations`, `+petCare` and `+catering` (catalog-sectors-71-92.md) and `+designBuild` (catalog-sectors-56-62.md)
  serve clothingBoutique, petStore, groceryStore and gardenCenter; their Users lines there do not yet name them.
  `+excise` (catalog-sectors-11-33.md) fits beer and wine distributors' state reports and should be checked in a
  merge. `+scaleTickets` would serve a scrap recycler (423930, 8,039 establishments), which this catalog leaves out.
- `+repairTicket` overlaps `+repairOrders` and the auto repair shop of businesses.md; `+dispatch` overlaps `+routeService`
  and `+emsRun`; `+busRoutes` would serve NEMT (485991, 4,122 establishments), which belongs with health care (P4);
  `+charterBooking` differs from `+travelBooking`. `+repCommissions` is receivable commission, not
  *`business.payroll.commissionPlan`*.
- Placed elsewhere: pawn shops (522298, sector 52), car and equipment rental (532111, 532120 and the 5324 group, sector
  53), tour operators that resell trips (561520, sector 56), electronics repair only (811210, sector 81), auto repair
  (811111, businesses.md), new car franchise dealers (441110, 21,190 establishments, mostly beyond mid-size and served
  by dealer management systems).
- Age-restricted sales (tobacco, alcohol, some knives and spray paint) and licence-restricted pesticide sales are
  `+restrictedSales`, used by convenienceStore, liquorStore, groceryStore, hardwareStore and gardenCenter.
- The `industry.travel` vertical models passenger carriers (`vehicle` has seats); trucking, towing and fuel delivery
  need a freight vehicle (power unit, trailer, GVWR, plate by jurisdiction), either as a subtype of
  `industry.travel.carrier.vehicle` or in a new `industry.logistics` vertical holding *load*, *stop*,
  *billOfLading*, *proofOfDelivery* and *settlement*, which `+loadManagement`, `+dispatch` and `+moveEstimating` share.
- *`business.inventory.inventoryLot`*, *giftCard*, *receiptLine* and *stockTransfer* recur across retail here as in
  businesses.md; *creditLimit* and *customerContract* recur across every distributor.
- FMCSA's 787,189 figure counts interstate carriers and intrastate hazmat carriers with recent activity (December 2023);
  about 95 percent run 10 or fewer trucks (ATA via FleetOwner; sources differ between 91 and 99 percent).
- FSMA 204 traceability compliance dates were extended after January 2026 (unverified final date).

## Sources
- VantaInsights pages for 444110, 444190, 532283, 446199, 485991, 488119 and 488190 citing Census County Business
  Patterns 2023 (secondary), fetched 2026-12-12.
- VantaInsights, 483114 and 483212 pages citing Census County Business Patterns 2023 (secondary), fetched 2026-12-12:
  https://vantainsights.com/industry/483114.md, https://vantainsights.com/industry/483212.md
- VantaInsights, 423430 page citing Census County Business Patterns 2023 (secondary), fetched 2026-12-12:
  https://vantainsights.com/industry/423430.md
- BLS QCEW open data, 2023 annual averages by NAICS industry, US private ownership:
  https://data.bls.gov/cew/data/api/2023/a/industry/{NAICS}.csv (fetched 2026-12-12)
- Census Bureau, 2022 Economic Census first look (retail trade 1,040,277 establishments):
  https://census.gov/newsroom/press-releases/2024/2022-economic-census-first-look.html
- BLS, NAICS 2022 update and retail trade: https://www.bls.gov/opub/mlr/2023/article/the-naics-2022-update-and-its-effect-on-bls-employment-estimates-in-the-retail-trade-sector.htm
- FMCSA 2024 Pocket Guide to Large Truck and Bus Statistics: https://www.fmcsa.dot.gov/safety/data-and-statistics/2024-pocket-guide-large-truck-and-bus-statistics
- FleetOwner, Trucking by the numbers: https://www.fleetowner.com/research/truck-by-numbers/media-gallery/55338098/trucking-by-the-numbers-2025-overview-carrier-composition-costs-and-impact
- 49 CFR 387.307, broker financial security: https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-387/subpart-C/section-387.307
- FMCSA broker registration: https://www.fmcsa.dot.gov/registration/broker-registration
- 49 CFR Part 375, household goods: https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-375 and 49 CFR 375.213: https://www.law.cornell.edu/cfr/text/49/375.213
- FDA, DSCSA exemptions: https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act
- FDA, FSMA sanitary transportation rule: https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-sanitary-transportation-human-and-animal-food
- Not checked here and stated from the regulations' names only: Tobacco 21, 40 CFR 280, 31 CFR 1027, FTC Used Car Rule,
  GLBA Safeguards Rule, IRS Form 8300, 49 CFR 391, 382 and 395, IFTA, IRP, UCR, 14 CFR 120 and Part 135, PACA, CPSIA,
  ATF Form 4473, FERPA, 49 CFR 371.3.
