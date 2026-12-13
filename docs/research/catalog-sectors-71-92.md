# Catalog: recreation, accommodation and food, other services, public administration

Status: research (2026-12-12).

This catalog lists the canned businesses of [business-blocks.md](../design/business-blocks.md) for NAICS sectors 71
(arts, entertainment and recreation), 72 (accommodation and food services), 81 (other services) and 92 (public
administration, for small governments). Each row names the shared apps and industry apps the business takes, the
library subjects in `statenet/seed/4` it uses, the main models the library lacks, its regulated level (P0 to P4, from
the design's "Regulated data" table) and a build priority. App codes are those of the shared list; a `+name` is an
industry app, described under "Industry apps". Model and subject names follow
[businesses.md](businesses.md); its restaurant, salon, fitness studio, nonprofit and auto repair blueprints are reused
here and not repeated. Establishment counts are the BLS Quarterly Census of Employment and Wages (QCEW) 2023 annual
average of private establishments for the 6-digit NAICS code, which counts employers only (no sole proprietors without
staff); the Census County Business Patterns API required a key and was not used. Public bodies are counted from the
Census of Governments and sector registries. Regulatory points are warnings for setup, never compliance claims, and are
given for the United States.

Level notes: the level is what the business's real data needs. PEOPLE with in-house payroll raises any business to P2,
as the design's table says; the levels below assume payroll goes to a provider. Priority: 1 build soon, 2 later, 3
last, judged by commonness, reuse of shared and industry apps, and regulation.

## Businesses

| id | business | NAICS | forms | apps | library subjects | missing models | level | US establishments | priority |
|---|---|---|---|---|---|---|---|---|---|
| fullServiceRestaurant | Table-service restaurant | 722511 | smallBusiness enterprise | FIN INV BUY POS CRM PEOPLE LOG MKT +kitchenDisplay +recipes +catering +reservations +restaurantOps +offPremise | `industry.hospitality.dining`, `industry.hospitality.reservation`, `industry.retail.pointOfSale`, `industry.retail.loyalty`, `business.inventory`, `business.procurement`, `business.payroll` | check, checkLine, modifierGroup, kitchenTicket, recipe, recipeLine, shift, tipPool, giftCard, reading | P0 | 262,155 | 1 |
| quickServiceRestaurant | Counter-service and fast-casual restaurant | 722513 | soleProprietor smallBusiness enterprise | FIN INV BUY POS SHOP PEOPLE LOG MKT +kitchenDisplay +recipes +restaurantOps +offPremise | as fullServiceRestaurant, plus `industry.retail.cart`, `business.order` | as above, plus orderAheadSlot, deliveryPlatformOrder | P0 | 263,503 | 1 |
| cafeCoffeeShop | Cafe, coffee, juice or ice cream shop | 722515 | soleProprietor smallBusiness | FIN INV POS SHOP CRM PEOPLE LOG +kitchenDisplay +recipes +restaurantOps +offPremise | `industry.hospitality.dining`, `industry.retail.pointOfSale`, `industry.retail.loyalty`, `business.product`, `business.inventory` | check, modifierGroup, recipe, giftCard, tipPool, shift | P0 | 80,027 | 1 |
| barNightclub | Bar, tavern, brewpub taproom or nightclub | 722410 | soleProprietor smallBusiness | FIN INV BUY POS PEOPLE LOG MKT +recipes +ticketing +venueEvents +reservations +restaurantOps | `industry.hospitality.dining`, `industry.retail.pointOfSale`, `business.inventory`, `business.procurement`, `common.event` | tab (open check with card on file), pourSpec, idCheck, incident, shift, tipPool | P0 | 42,680 | 2 |
| foodTruck | Mobile food vendor | 722330 | soleProprietor smallBusiness | FIN INV POS SHOP LOG MKT PEOPLE +truckStops +catering +recipes +kitchenDisplay +offPremise | `industry.hospitality.dining`, `industry.retail.pointOfSale`, `industry.retail.storefront` (opening hours), `common.place` | stop (place, window), commissaryVisit, permitHeld (credential), recipe | P0 | 10,918 (employers; most are nonemployers) | 2 |
| caterer | Off-site caterer and banquet kitchen | 722320 | soleProprietor smallBusiness | FIN INV BUY CRM PEOPLE DOCS LOG +catering +recipes | `common.event`, `business.pricing` (quotes), `business.invoice`, `business.inventory`, `common.agreement` | eventOrder (banquet event order), eventOrderLine, headcountChange, depositSchedule, staffingRequest | P0 | 13,639 | 2 |
| hotel | Independent hotel or motel | 721110 | smallBusiness enterprise | FIN INV BUY POS CRM PEOPLE ASSET LOG MAIL +frontDesk +kitchenDisplay +catering | `industry.hospitality.room`, `industry.hospitality.stay`, `industry.hospitality.reservation`, `business.pricing`, `common.asset` | ratePlan, rateCalendar (inventory by night), channelBooking, guestProfile, groupBlock, nightAudit, lostItem | P1 | 61,273 (hotels and motels) | 2 |
| bedAndBreakfast | Bed and breakfast inn, guesthouse, hostel | 721191 | soleProprietor smallBusiness | FIN CRM BOOK MAIL MKT +frontDesk +recipes | `industry.hospitality.room`, `industry.hospitality.stay`, `industry.hospitality.reservation` | ratePlan, channelBooking, guestProfile, bed (for hostel dorms), dietaryNote | P1 | 2,454 | 2 |
| campgroundRvPark | Campground, RV park, cabin resort | 721211 | soleProprietor smallBusiness | FIN INV POS CRM BOOK PEOPLE ASSET DOCS LOG MKT +siteRental +rentalCounter +campGate +campCabins +seasonalSites +campActivities +workampers | `industry.hospitality.reservation`, `industry.realEstate.property` (sites as units), `common.place`, `industry.retail.pointOfSale` | site (hookups, length, pets), seasonalContract, meterReading, siteRule | P0 | 5,529 | 2 |
| fitnessStudio | Fitness, yoga, pilates, barre or cycling studio | 713940 | soleProprietor smallBusiness enterprise | FIN POS CRM PEOPLE BOOK DOCS SUBS MKT INV +classes +gymMembers +personalTraining +fitnessAssessments +instructorPay | `business.subscription`, `common.membership`, `industry.retail.pointOfSale`, `business.customerRelationship` | classType, classSession, classBooking, classPack, checkIn, consent (waiver), appointment | P0 | 44,125 (with gyms) | 1 |
| gym | Membership gym or health club | 713940 | smallBusiness enterprise | FIN POS CRM PEOPLE BOOK DOCS SUBS ASSET MKT INV LOG +classes +gymMembers +personalTraining +fitnessAssessments +instructorPay +gymFloor | as fitnessStudio, plus `common.asset` | as fitnessStudio, plus accessCard, accessEvent, freeze, guestPass | P0 | in 713940 | 2 |
| martialArtsSchool | Martial arts school | 611620 | soleProprietor smallBusiness | FIN POS CRM BOOK DOCS SUBS MKT +classes +registration | `business.subscription`, `industry.education.enrolment`, `industry.education.student` (with guardian) | rank, rankAward (belt test), classSession, classBooking, consent | P1 (minors) | unverified (611620 not fetched) | 2 |
| danceStudio | Dance school with recitals | 611610 | soleProprietor smallBusiness | FIN POS CRM DOCS SUBS MKT +classes +registration +ticketing +productions | `industry.education.course`, `industry.education.enrolment`, `industry.education.student`, `business.subscription` | classSession, tuitionPlan, costume, costumeOrder, recitalRole | P1 (minors) | unverified (611610 not fetched) | 2 |
| golfCourse | Golf course or country club | 713910 | smallBusiness enterprise | FIN INV POS CRM PEOPLE SUBS ASSET +teeSheet +kitchenDisplay +catering +leagues +classes | `business.subscription`, `common.membership`, `industry.retail.pointOfSale`, `industry.hospitality.dining`, `common.asset` | teeTime, teeTimePlayer, round, handicapIndex (link only), memberAccount (house charge), cart | P0 | 11,077 | 3 |
| bowlingCenter | Bowling center | 713950 | smallBusiness | FIN INV POS CRM PEOPLE BOOK ASSET MKT LOG SUBS +leagues +kitchenDisplay +laneDesk +bowlingLeagues +laneMaintenance +partyBookings +gameCards +proShopDrilling | `industry.retail.pointOfSale`, `industry.hospitality.dining`, `common.asset` | lane (resource), partyPackage, league, team, score | P0 | 3,433 | 3 |
| familyEntertainmentCenter | Escape room, trampoline park, arcade, laser tag, mini golf | 713120 713990 | soleProprietor smallBusiness | FIN INV POS CRM PEOPLE BOOK DOCS SUBS MKT LOG ASSET +ticketing +kitchenDisplay +partyBookings +playWaivers +gameCards +attractionOps | `industry.retail.pointOfSale`, `business.subscription`, `common.event` | partyPackage, timedAdmission, consent (waiver with minors), gameCard (stored value), resource | P1 (waivers for minors) | 2,751 arcades; 24,295 all other amusement | 2 |
| theaterCompany | Theater, dance or music company (performing arts) | 711110 711120 711130 | nonProfit smallBusiness | FIN CRM PEOPLE DOCS SUBS MKT MAIL +ticketing +productions +fundraising +volunteers +grants | `business.fundraising`, `business.accounting` (fund), `business.subscription` (season subscriptions), `common.event`, `common.agreement` | production, performance, seatMap, castMember, rehearsal, contract rider, grant | P1 (donors) | 4,038 theater; 1,440 dance; 5,907 music groups | 2 |
| musicVenue | Music venue or club that books acts | 711310 | soleProprietor smallBusiness | FIN INV POS PEOPLE DOCS MKT +ticketing +venueEvents +kitchenDisplay | `common.event`, `common.agreement`, `industry.retail.pointOfSale`, `business.payment` (payouts) | hold, offer, deal (guarantee, door split), settlement, advanceSheet | P0 | 4,615 (promoters with facilities) | 2 |
| eventOrganizer | Festival, fair, conference or event organizer | 711320 | soleProprietor smallBusiness nonProfit | FIN CRM PEOPLE DOCS MKT MAIL +ticketing +venueEvents +volunteers +registration | `common.event`, `common.agreement`, `common.place` (site maps), `business.marketing` | vendorBooth, vendorApplication, sponsorship, runOfShow, volunteerShift | P0 | 6,230 (promoters without facilities) | 2 |
| museum | Museum, historical site, nature center | 712110 712120 | nonProfit government | FIN POS SHOP CRM PEOPLE SUBS MKT +ticketing +collections +fundraising +volunteers +grants +classes | `business.fundraising`, `business.subscription` (members), `common.membership`, `industry.retail.pointOfSale`, `common.media` | collectionObject, objectLocation, loan, conditionReport, deaccession, timedEntrySlot, grant | P1 (donors) | 5,192 museums; 681 historical sites | 3 |
| sportsClub | Youth or adult amateur sports club or league | 713990 711211 | nonProfit smallBusiness | FIN CRM DOCS SUBS MAIL +registration +leagues +volunteers +fundraising +ticketing | `common.membership`, `business.subscription`, `common.event`, `industry.education.student` (guardian) | team, season, fixture, standing, rosterSpot, backgroundCheck (link), credential (coach) | P1 (minors; background checks under FCRA) | 3,473 sports teams; amateur clubs unverified | 2 |
| marina | Marina, boat storage and service yard | 713930 | smallBusiness | FIN INV POS CRM PEOPLE ASSET +siteRental +repairOrders | `industry.realEstate.property`, `industry.realEstate.lease`, `industry.retail.pointOfSale`, `common.asset` | slip, vessel, seasonalContract, meterReading (shore power), launchRequest, insuranceCertificate | P0 | 4,035 | 3 |
| hairSalon | Hair or beauty salon | 812112 | soleProprietor smallBusiness enterprise | FIN INV POS CRM PEOPLE BOOK LOG MKT DOCS SUBS +salon +boothRental | `industry.retail.pointOfSale`, `industry.retail.loyalty`, `business.product`, `business.inventory`, `business.payroll`, `common.agreement` | appointment, serviceOffering, commissionPlan, tipShare, clientFormula, boothRental, giftCard, credential | P0 | 77,602 | 1 |
| barbershop | Barbershop, walk-in first | 812111 | soleProprietor smallBusiness | FIN POS CRM PEOPLE BOOK LOG MKT +salon +boothRental | as hairSalon | as hairSalon, plus walkInQueueEntry | P0 | 7,728 | 1 |
| nailSalon | Nail salon | 812113 | soleProprietor smallBusiness | FIN INV POS CRM PEOPLE BOOK LOG +salon +boothRental | as hairSalon | as hairSalon, plus pedicureTubLog (checklistRun), credential | P0 | 32,997 | 1 |
| daySpa | Day spa, massage, esthetics, waxing | 812199 | soleProprietor smallBusiness | FIN INV POS CRM PEOPLE BOOK DOCS LOG SUBS MKT +salon +spaIntake +spaRooms +spaPackages +spaTherapists | as hairSalon, plus `business.subscription` (memberships) | appointment, room (resource), intakeForm, consent, package | P1 (health intake notes) | 29,933 (other personal care, shared with tattoo) | 2 |
| tattooStudio | Tattoo and piercing studio | 812199 | soleProprietor smallBusiness | FIN POS CRM BOOK DOCS LOG INV PEOPLE MKT +boothRental +tattooConsent +tattooDesigns +studioSterilization +tattooArtistPay | `industry.retail.pointOfSale`, `common.agreement`, `common.media`, `business.customerRelationship` | appointment, deposit, consent (procedure release), ageVerification, sterilizationLog, credential | P1 (ID, health questions, consent retention) | in 812199 | 2 |
| dryCleaner | Dry cleaner with pickup and delivery | 812320 | soleProprietor smallBusiness | FIN POS CRM PEOPLE FIELD SUBS LOG +laundryOrders +garmentIntake +cleaningPlant +cleanerRoutes +alterations +cleanerCompliance | `industry.retail.pointOfSale`, `business.order`, `business.shipment` (routes), `business.subscription` | garmentTicket, garment, rackSlot, deliveryRoute, damageClaim | P0 | 15,498 | 2 |
| laundromat | Coin laundry with wash-and-fold | 812310 | soleProprietor smallBusiness | FIN POS CRM ASSET FIELD PEOPLE INV SUBS LOG +laundryOrders +cleanerRoutes +laundryMachines +laundryCollections +washFoldStation | `industry.retail.pointOfSale`, `common.asset`, `business.order` | machine (as asset with meter), machineCollection (coin or card counts), washFoldOrder | P0 | 9,905 | 3 |
| petGroomingBoarding | Pet grooming, daycare and boarding | 812910 | soleProprietor smallBusiness | FIN INV POS CRM PEOPLE BOOK SUBS LOG DOCS MKT +petCare +groomingSalon +petDaycare +petStays +petIncidents +petStaffPay +petOwnerApp | `personal.pets` (pet model as a start), `industry.retail.pointOfSale`, `business.subscription`, `business.customerRelationship` | pet (owned by a customer), vaccinationRecord, kennel, boardingStay, feedingPlan, medicationDose, reportCard | P0 | 25,822 (pet care, shared) | 2 |
| dogWalkerPetSitter | Dog walker or pet sitter | 812910 | soleProprietor | FIN CRM BOOK FIELD SUBS PEOPLE DOCS LOG +petCare +petVisits +petStays +petIncidents +petStaffPay +petOwnerApp | `personal.pets`, `business.subscription`, `business.invoice` | pet, visit, route, homeAccess (sensitive: keys, codes), visitReport | P1 (home access codes) | in 812910 | 2 |
| funeralHome | Funeral home, cremation provider | 812210 | soleProprietor smallBusiness | FIN INV CRM PEOPLE DOCS LOG ASSET MKT +arrangements +firstCalls +funeralPrepRoom +crematory +preneedTrust +funeralMemorials | `common.agreement`, `common.document`, `business.product` (merchandise), `business.invoice`, `business.pricing` (price lists) | decedentCase, informant, generalPriceList, goodsAndServicesStatement, vitalRecord, dispositionPermit, preneedContract, trustDeposit | P2 (decedent SSN, preneed trust) | 13,892 | 3 |
| autoRepair | General auto repair shop | 811111 | soleProprietor smallBusiness enterprise | FIN INV BUY POS CRM PEOPLE BOOK LOG +repairOrders +vehicleData +shopCompliance +fleetAccounts | `business.product`, `business.inventory`, `business.procurement`, `business.pricing`, `business.workEffort`, `business.invoice`, `common.asset` | vehicle, repairOrder, jobLine, vehicleInspection, inspectionItem, authorization, cannedJob, core | P0 | 86,018 | 2 |
| mobileMechanic | Mobile mechanic: maintenance and repairs at the customer's home or workplace, from a van | 811111 | soleProprietor smallBusiness | FIN INV BUY CRM BOOK FIELD LOG +repairOrders +vehicleData +shopCompliance +fleetAccounts | as autoRepair | as autoRepair | P0 | US count unverified: shares 811111 with repair shops | 2 |
| autoBody | Collision and body shop | 811121 | smallBusiness | FIN INV BUY CRM PEOPLE DOCS LOG +repairOrders +vehicleData +shopCompliance | as autoRepair, plus `industry.insurance.claim` (the shop's view of a claim) | as autoRepair, plus estimateSupplement, insurerProgram, rentalCarHandoff, photoSet | P0 | 35,584 | 3 |
| carWash | Car wash with wash club | 811192 | smallBusiness | FIN POS CRM PEOPLE ASSET SUBS LOG MKT INV BOOK +washClubs +washTunnel +washDamage +detailShop +fleetAccounts | `business.subscription`, `industry.retail.pointOfSale`, `common.asset` | washPackage, plateRead (link to club member), tunnelEvent, damageClaim, waterReading | P1 (plate reads are personal data in some states) | 19,151 | 2 |
| deviceRepair | Phone, computer and appliance repair | 811210 811412 | soleProprietor smallBusiness | FIN INV BUY POS CRM FIELD BOOK +repairOrders | `business.product`, `business.inventory`, `business.workEffort`, `common.asset` | serviceItem (device with serial), repairOrder, jobLine, authorization, warrantyClaim, passcodeHandling | P1 (customer data on devices) | 16,464 (electronic equipment); 811412 unverified | 2 |
| regenAgNonprofit | Regenerative agriculture nonprofit: a demonstration farm, farmer programs, soil monitoring, cost-share and land access | 813312 813319 | nonProfit | FIN CRM PEOPLE DOCS MKT MAIL POS SUBS +fundraising +volunteers +grants +programs +fieldBook +herdBook +farmerPrograms +soilMonitoring +costShare +impactCredits +landAccess | `business.fundraising`, `business.accounting` (fund, fundLine), `business.budget`, `industry.agriculture.field`, `industry.agriculture.crop`, `industry.agriculture.livestock`, `common.agreement` | enrolledFarm, farmVisit, transitionPlan, soilCarbonSample, monitoringSite, costShareContract, practiceVerification, creditBatch, conservationEasement, incubatorPlot | P1; P2 payroll. 2 CFR 200 for federal awards, 1099 for farmer payments, UBIT on earned income | unverified (part of 813312) | 2 |
| religiousCongregation | Church, synagogue, mosque or temple | 813110 | nonProfit | FIN CRM DOCS MAIL MKT +congregation +fundraising +volunteers +meetings | `business.fundraising`, `business.accounting` (fund), `common.membership.householdMembership`, `common.event`, `common.communication` | memberRecord (stage, sacraments), attendance, childCheckIn, smallGroup, serviceRota, pledgeCampaign, givingStatement | P1 (religion is special-category data in the EU) | 356,642 congregations (US Religion Census 2020); 25,826 employer establishments (QCEW) | 2 |
| smallCharity | Small charity or advocacy nonprofit | 813219 813311 813312 813319 | nonProfit | FIN CRM PEOPLE DOCS MKT MAIL +fundraising +volunteers +grants +programs | `business.fundraising`, `business.accounting` (fund, fundLine), `business.budget`, `business.marketing`, `common.membership.householdMembership`, `common.event` | volunteer, volunteerShift, volunteerHours, grant, grantRequirement, inKindGift, acknowledgement, program, serviceRecord | P1 | 40,552 (sum of the four codes) | 1 |
| membershipAssociation | Trade, professional, civic or fraternal association | 813910 813920 813410 | nonProfit | FIN CRM DOCS SUBS MKT MAIL +registration +meetings +fundraising | `business.subscription` (dues), `common.membership`, `common.event`, `business.marketing`, `common.document` | duesTier, chapter, continuingEducationCredit, committee, election, ballot | P1 | 21,395 business; 11,660 professional; 27,666 civic and social | 2 |
| communityAssociation | Homeowners, condominium or cooperative association | 813990 | nonProfit | FIN DOCS MAIL BOOK DESK +communityAssociation +meetings | `industry.realEstate.property` (units), `business.accounting` (fund: operating and reserve), `business.budget`, `business.invoice`, `common.document` | ownerAccount, assessment, assessmentSchedule, violation, architecturalRequest, reserveStudyItem, amenity (resource) | P1 | 367,000 to 370,000 associations (FCAR 2024); 15,496 employer establishments in 813990 (QCEW) | 2 |
| smallMunicipality | Town, village, city or township government | 921110 921120 921190 | government | FIN BUY PEOPLE DESK ASSET DOCS MAIL +permits +licensing +serviceRequests +publicRecords +meetings +utilityBilling +grants | `industry.publicSector` (all four), `business.budget` (appropriation, encumbrance), `business.accounting` (fund), `common.asset`, `common.document` | ordinance, recordsRequest, retentionSchedule, agendaItem, motion, vote, taxParcel (link), receiptBatch | P2 (public records law, retention, audit trail) | 90,837 local governments (2022); municipalities and townships unverified | 3 |
| specialDistrict | Water, sewer, utility or other special district | 921190 (221310 when it runs the utility) | government | FIN BUY PEOPLE ASSET DESK FIELD +utilityBilling +meetings +publicRecords | `business.accounting` (fund), `business.budget`, `common.asset`, `industry.publicSector.caseManagement` | serviceAccount, serviceAddress, meter, meterRead, rateSchedule, utilityBill, shutoffNotice, backflowTest | P2 | 39,555 special districts (2022) | 3 |
| publicLibrary | Public library system | 519210 | government nonProfit | FIN BUY PEOPLE MAIL +circulation +classes +volunteers +fundraising +meetings +publicRecords | `common.media`, `universal.collection`, `common.event`, `common.membership` | bibliographicRecord (link to MARC source), itemCopy, patron, loan, hold, fine, programSession, roomBooking | P1 (patron records are confidential by state law) | about 9,000 systems and 17,000 outlets (IMLS; 9,290 in FY2013) | 3 |
| parksDepartment | Parks and recreation department | 924120 (government; programs as 713990) | government | FIN POS PEOPLE BOOK DOCS ASSET MAIL +registration +classes +leagues +ticketing | `common.place`, `common.asset`, `common.event`, `industry.education.enrolment`, `industry.realEstate.maintenance` | facilityRental (pavilion, field), activitySession, waitlistEntry, scholarship, fieldClosure | P1 (minors) | unverified | 3 |
| volunteerFireDepartment | Volunteer or combination fire department | 922160 | government nonProfit | FIN PEOPLE ASSET LOG DOCS +incidents +volunteers +fundraising +grants +meetings | `common.asset` (apparatus, gear), `business.humanResources`, `common.event`, `business.fundraising` | incident, incidentUnit, responderAttendance, trainingRecord, credential, apparatusCheck, scbaTest, hydrant | P2 (P4 if EMS patient care reports are kept) | 27,126 registered departments, 69.8% volunteer and 15.5% mostly volunteer (USFA registry) | 3 |

## Industry apps

### +salon
The stylist's side of a salon: each client's card with past services, photos, colour formulas, allergies and patch
tests; the back bar each service uses up; commission plans and tip sharing; and the numbers each stylist is judged by.
Users: hairSalon, barbershop, nailSalon, daySpa.

Screens:
- client card (services, photos, preferences) — object page — pattern: object page
- colour formulas (brand, shade, developer, timing) — transaction entry — pattern: transaction entry
- allergies and patch tests — list report — pattern: list report
- back bar used per service — transaction entry — pattern: transaction entry
- back bar cost by service — analytical list — pattern: analytical list
- commission plans (service tiers, retail rate, back bar deduction) — object page — pattern: object page
- tip sharing with assistants — transaction entry — pattern: transaction entry
- stylist performance (rebook rate, retention, average ticket, retail per ticket, productivity) — overview — pattern: overview

Models: uses `industry.retail.pointOfSale.saleReceipt`, `business.inventory.movement`; missing `serviceRecord`,
`clientFormula`, `patchTest`, `backBarUsage`, `commissionPlan`, `commissionTier`, `tipShare`.

### +boothRental
Chairs and rooms rented to independent stylists and artists: the renters and their agreements, the rent charged weekly
or monthly and collected, late rent, and which chair each renter holds. Users: hairSalon, barbershop, nailSalon,
tattooStudio.

Screens:
- renters — list report — pattern: list report
- renter (agreement, chair, rent, deposit) — object page — pattern: object page
- chairs and rooms (held, free) — card list — pattern: card list
- rent charges and payments — list report — has: business.invoice.invoicesList
- late rent — worklist — pattern: worklist

Models: uses `common.agreement.agreement`, `business.invoice.invoice`, `business.payment.payment`; missing
`boothRental`, `rentCharge`.

### +kitchenDisplay
Routes fired order lines to kitchen and bar stations, times them, bumps them when done, and keeps the 86 list.
Users: fullServiceRestaurant, quickServiceRestaurant, cafeCoffeeShop, foodTruck, hotel, golfCourse, bowlingCenter,
musicVenue, familyEntertainmentCenter.

Screens:
- station tickets — kanban — missing
- expo view (all stations, by check) — kanban — missing
- 86 list (items out of stock) — list report — pattern: list report
- ticket times report — report — pattern: report
- stations and routing settings — settings — has: universal.composed.settingsPanel

Models: missing `industry.hospitality.dining` `station`, `kitchenTicket`, `kitchenTicketLine`, `routingRule`; uses
`menuItem` and the missing `check` and `checkLine`.

### +recipes
Menus, recipes with sub-recipes and yields, plate cost from supplier prices, allergens, prep lists and waste.
Users: fullServiceRestaurant, quickServiceRestaurant, cafeCoffeeShop, barNightclub (pour specs), foodTruck, caterer,
bedAndBreakfast.

Screens:
- menus — list report — has: industry.hospitality.dining.menuList
- menu item — object page — has: industry.hospitality.dining.menuCard
- recipe with lines and cost — transaction entry — pattern: transaction entry (`business.product.billOfMaterials` lacks
  yield and waste)
- prep list for a day — task list — pattern: task list
- waste log — mobile task — pattern: mobile task
- food cost by item — analytical list — pattern: analytical list
- modifier groups (no onions, medium rare, add a side) — list report — pattern: list report
- count by storage area (walk-in, dry, bar; cases and each) — mobile task — pattern: mobile task
- actual against theoretical usage (variance by item) — analytical list — pattern: analytical list
- bar inventory and pour cost — analytical list — pattern: analytical list
- supplier invoice prices into recipe costs — reconciliation — pattern: reconciliation

Models: uses `industry.hospitality.dining.menu`, `menuItem`, `business.inventory.inventoryItem`,
`business.procurement.supplierProduct`; missing `recipe`, `recipeLine`, `prepList`, `wasteEntry`, `pourSpec`,
`modifierGroup`, `modifier`, `storageArea`, `usageVariance`.

### +reservations
Tables booked by party size and time: covers per slot and pacing, the floor plan parties are seated on, the walk-in
waitlist with quoted waits, and a guest book of allergies, occasions and regulars. Users: fullServiceRestaurant,
barNightclub.

Screens:
- reservations — list report — has: industry.hospitality.reservation.reservationList
- covers by slot — calendar — has: industry.hospitality.reservation.reservationCalendar
- reservation (party, time, table, notes) — object page — has: industry.hospitality.reservation.reservationDetail
- seat parties on the floor plan — map — has: industry.hospitality.dining.floorBoard
- waitlist with quoted waits — worklist — pattern: worklist
- guest book (allergies, occasions, visits) — object page — pattern: object page
- book a table online — booking — has: universal.screen.booking
- slots, turn times and pacing — settings — has: universal.composed.settingsPanel

Models: uses `industry.hospitality.reservation.reservation`, `industry.hospitality.dining.restaurantTable`;
missing `partyWaitlistEntry`, `guestProfile`, `seatingSlot`.

### +restaurantOps
How a restaurant runs its shifts and its numbers: tip pools and tip-outs, labour against sales, the schedule built
against forecast covers, and the daily flash with prime cost. Users: fullServiceRestaurant, quickServiceRestaurant,
cafeCoffeeShop, barNightclub.

Screens:
- tip pools and tip-outs (by role and hours) — transaction entry — pattern: transaction entry
- tip credit and minimum wage check — analytical list — pattern: analytical list
- labour against sales by hour — analytical list — pattern: analytical list
- sales and covers forecast — analytical list — pattern: analytical list
- schedule against forecast — calendar — pattern: calendar
- daily flash (sales, prime cost, labour and food percent) — overview — pattern: overview

Models: uses `industry.retail.pointOfSale.saleReceipt`, `business.humanResources.employee`; missing `tipPool`,
`tipOut`, `salesForecast`, `flashReport`.

### +offPremise
Orders eaten elsewhere: online ordering with pickup slots, the orders delivery apps send in one queue, the menu each
app shows, and the handoff shelf. Users: fullServiceRestaurant, quickServiceRestaurant, cafeCoffeeShop, foodTruck.

Screens:
- order online — checkout — has: universal.screen.bagAndCheckout
- pickup slots and lead times — settings — pattern: settings
- delivery app orders (one queue) — worklist — pattern: worklist
- menus per delivery app (items, prices, availability) — list report — pattern: list report
- pickup and handoff shelf — kanban — pattern: kanban

Models: uses `industry.hospitality.dining.menuItem`, `business.order.order`; missing `orderAheadSlot`,
`deliveryPlatformOrder`, `platformMenu`.

### +catering
Event orders for off-site and private events: quote, menu per head, headcount changes, deposits, staffing and the
banquet event order sheet.
Users: caterer, foodTruck (private events and catering), fullServiceRestaurant, hotel, golfCourse, `groceryStore`.

Screens:
- event orders — calendar — has: common.event.eventCalendar
- event order with lines — transaction entry — pattern: transaction entry
- banquet event order sheet — document view — missing
- deposit and payment schedule — list report — has: business.payment.payoutSchedule (as a start; needs inbound)
- staffing for an event — calendar — missing
- pipeline of inquiries — kanban — has: business.customerRelationship.pipelineBoard

Models: uses `common.event.event`, `business.pricing.priceQuote`, `business.invoice.invoice`, `common.agreement`;
missing `eventOrder`, `eventOrderLine`, `headcountChange`, `depositSchedule`, `staffingRequest`.

### +truckStops
Where a mobile vendor sells: the week's stops with their hours, the public "where we are today" page and map, planning
stops by permit, fee and past sales, festival and market applications, and the commissary visits many cities require.
Users: foodTruck.

Screens:
- stop schedule (the week, by day) — calendar — pattern: calendar
- where we are today (map, hours, menu) — overview — pattern: map
- stop planner (places, permits, fees, past sales) — list report — pattern: list report
- stop with its sales — object page — pattern: object page
- festival and market applications — kanban — has: business.customerRelationship.pipelineBoard
- commissary visits — list report — pattern: list report
- log a commissary visit — form — pattern: form

Models: uses `common.place`, `common.event.event`; missing `stop`, `commissaryVisit`, `permitHeld`,
`eventApplication`.

### +frontDesk
A property management system for rooms and beds: reservations by night, rate plans, check-in and out, folios, night
audit, housekeeping, and channel bookings from online travel agencies.
Users: hotel, bedAndBreakfast.

Screens:
- room grid (rooms by night) — gantt — missing
- reservations — list report — has: industry.hospitality.reservation.reservationList
- reservation — object page — has: industry.hospitality.reservation.reservationDetail
- arrivals calendar — calendar — has: industry.hospitality.reservation.reservationCalendar
- check-in — wizard — has: industry.hospitality.stay.checkIn
- guest folio — transaction entry — has: industry.hospitality.stay.folio
- in-house guests — list report — has: industry.hospitality.stay.stayList
- housekeeping board — kanban — has: industry.hospitality.room.housekeepingBoard
- rooms and room types — list report — has: industry.hospitality.room.roomList, industry.hospitality.room.roomTypes
- rate calendar — report — missing
- night audit — task list — pattern: task list
- booking engine for guests — booking — has: universal.screen.booking

Models: uses `industry.hospitality.room` and `stay`, `reservation` (room subtype); missing `ratePlan`,
`rateCalendar`, `channelBooking`, `guestProfile`, `groupBlock`, `nightAudit`, `bed`.

### +siteRental
Rentable sites on a map with transient stays and seasonal contracts, and metered utilities billed per site.
Users: campgroundRvPark, marina.

Screens:
- site map with availability — map — has: common.place.floorPlan (as a start; needs availability by date)
- site grid (sites by night) — gantt — missing
- booking a site — booking — has: universal.screen.booking
- seasonal contracts — list report — has: industry.realEstate.lease.leaseList
- meter reads round — mobile task — pattern: mobile task
- arrivals and departures — calendar — has: industry.hospitality.reservation.reservationCalendar

Models: uses `industry.realEstate.property` (`unit` as a site or slip), `industry.realEstate.lease`,
`industry.hospitality.reservation`; missing `site` or `slip` subtypes of `unit`, `vessel`, `seasonalContract`,
`meterReading` (shared with +utilityBilling), `siteRule`.

### +classes
Scheduled group classes with capacity, waitlists, packs and check-in, plus private lessons through BOOK.
Users: fitnessStudio, gym, martialArtsSchool, danceStudio, golfCourse, museum, publicLibrary, parksDepartment,
tutoringCenter, sportsInstruction.

Screens:
- class schedule — calendar — has: industry.education.course.weeklySchedule
- class types — card list — has: industry.education.course.courseCatalog
- class roster and check-in — mobile task — has: industry.education.enrolment.roster,
  industry.education.enrolment.takeAttendance
- book a class (member) — booking — has: universal.screen.booking
- packs and memberships — list report — has: business.subscription.subscriptionsList
- instructor substitutions — worklist — pattern: worklist
- rank progress (martial arts) — object page — pattern: object page

Models: uses `industry.education.course` (`classSection`, `classMeeting`), `industry.education.enrolment`
(`attendance`), `business.subscription`; missing `classType`, `classSession`, `classBooking`, `classPack`, `checkIn`,
`rank`, `rankAward` (the `business.class` subject of businesses.md).

### +registration
Enrolls people in seasons, camps and programs through forms: eligibility, guardians, waivers, fees with discounts and
scholarships, placement on rosters, and waitlists.
Users: martialArtsSchool, danceStudio, eventOrganizer, sportsClub, membershipAssociation, parksDepartment, `sportsInstruction`, `eventPlanner`.

Screens:
- program catalog — card list — has: industry.education.course.courseCatalog
- registration form — wizard — has: universal.composed.wizard
- registrations — list report — has: industry.education.enrolment.enrolmentBoard
- roster placement — kanban — pattern: list report (missing drag-free placement board)
- waitlist — worklist — pattern: worklist
- form builder — settings — missing

Models: uses `industry.education.enrolment`, `industry.education.student` (`guardian`), `business.invoice`; missing
`registrationForm`, `formSubmission` (shared with MKT's forms), `scholarship`, `waitlistEntry`, `consent`.

### +leagues
Teams, seasons, fixtures, results and standings, with officials and fields.
Users: sportsClub, bowlingCenter, golfCourse, parksDepartment.

Screens:
- seasons and divisions — list report — pattern: list report
- team roster — object page — pattern: object page
- fixture schedule — calendar — has: common.event.eventCalendar
- enter result or score — mobile task — pattern: mobile task
- standings — report — missing
- field and lane allocation — gantt — missing

Models: uses `common.event`, `common.place`, `common.party`; missing `league`, `season`, `division`, `team`,
`rosterSpot`, `fixture`, `result`, `standing`, `official`.

### +ticketing
Sells admissions to dated performances, sessions or timed entry: seat maps or general admission, price levels, holds,
scanning at the door, and season or member benefits.
Users: barNightclub, danceStudio, familyEntertainmentCenter, theaterCompany, musicVenue, eventOrganizer, museum,
sportsClub, parksDepartment.

Screens:
- performances — calendar — has: common.event.eventCalendar
- seat map selection — booking — missing
- buy tickets (public) — checkout — has: business.order.checkoutWizard
- box office sale — register — pattern: register
- scan at the door — mobile task — pattern: mobile task
- sales by performance — analytical list — pattern: analytical list
- ticket confirmation — document view — has: business.order.confirmation

Models: uses `common.event.event`, `common.event.participation`, `business.order`, `business.pricing`; missing
`performance`, `seatMap`, `seat`, `priceLevel`, `ticket`, `ticketScan`, `timedEntrySlot`, `seasonPackage`.

### +productions
Plans a production or show: season, cast and crew, rehearsals, conflicts, run sheet and production budget.
Users: theaterCompany, danceStudio (recitals), eventOrganizer (run of show), musicVenue (advancing).

Screens:
- season — gantt — has: business.workEffort.gantt
- production — object page — pattern: object page
- cast and crew — list report — has: business.humanResources.staffDirectory (as a start)
- rehearsal calendar with conflicts — calendar — missing
- run sheet — document view — has: universal.docs.report (as a start)
- production budget — report — has: business.budget.budgetGrid

Models: uses `business.project`, `business.workEffort`, `business.budget`, `common.event`; missing `production`,
`castMember`, `crewRole`, `rehearsal`, `conflict`, `runSheetCue`.

### +venueEvents
Books acts and rentals into a venue: holds on dates, offers, deals (guarantee, door split, bar minimum), advancing and
the night's settlement.
Users: barNightclub, musicVenue, eventOrganizer, theaterCompany (rentals).

Screens:
- holds calendar — calendar — has: common.event.eventCalendar
- offers pipeline — kanban — has: business.customerRelationship.pipelineBoard
- deal — object page — pattern: object page
- settlement — transaction entry — pattern: transaction entry
- advance sheet — document view — missing

Models: uses `common.event`, `common.agreement`, `business.payment.payout`; missing `hold`, `offer`, `deal`,
`settlement`, `settlementLine`, `advanceSheet`.

### +teeSheet
Tee times with players, carts and rates, member and guest rules, outings and rounds.
Users: golfCourse (and municipal courses run by a parksDepartment).

Screens:
- tee sheet for a day — calendar — missing (a slot grid by interval and course)
- book a tee time (public) — booking — has: universal.screen.booking
- check-in at the pro shop — register — pattern: register
- rounds played — analytical list — pattern: analytical list
- booking rules — settings — has: universal.rule.decisionTableEditor

Models: uses `business.pricing`, `common.membership`; missing `teeTime`, `teeTimePlayer`, `round`, `cart`,
`bookingWindowRule`.

### +fundraising
Donors and households, gifts, pledges, campaigns, acknowledgements and year-end statements; posts gifts to funds.
Users: theaterCompany, museum, sportsClub, religiousCongregation, smallCharity, membershipAssociation, publicLibrary,
volunteerFireDepartment, foodBank, homelessShelter, socialServices, `privateSchool`. The same app as the nonprofit's in businesses.md.

Screens:
- donor — object page — has: business.fundraising.donorOverview
- gifts — list report — has: business.fundraising.donationsList
- gift entry batch — transaction entry — pattern: transaction entry
- campaign progress — overview — has: business.fundraising.campaignThermometer, business.fundraising.campaignCard
- acknowledgements — worklist — has: business.fundraising.acknowledgements
- year-end giving statement — document view — missing
- pledges due — list report — pattern: list report

Models: uses `business.fundraising` (all), `business.accounting.fund`, `common.membership.householdMembership`;
missing `inKindGift`, `acknowledgement`, `givingStatement`, `recurringGift`, `grant`.

### +volunteers
Opportunities, shifts, sign-up, hours, waivers and screening status.
Users: theaterCompany, eventOrganizer, museum, sportsClub, religiousCongregation, smallCharity, publicLibrary,
volunteerFireDepartment, foodBank, homelessShelter, socialServices, hospice.

Screens:
- opportunities — card list — has: universal.collection.cardList
- volunteers — list report — has: common.party.directory
- shift sign-up — booking — has: universal.screen.booking
- shift roster — calendar — missing (needs the `business.scheduling` resource calendar)
- hours log and approval — worklist — has: universal.rule.approvalInbox
- volunteer — object page — has: common.party.personProfile

Models: missing `business.volunteer` (`volunteer`, `volunteerOpportunity`, `volunteerShift`, `volunteerHours`),
`consent`, `credential` (screening and certifications).

### +grants
Grants applied for and awarded: pipeline, requirements and reports due, restricted funds; a grantmaker variant reviews
and pays applications.
Users: theaterCompany, museum, smallCharity, regenAgNonprofit, smallMunicipality, publicLibrary,
volunteerFireDepartment.

Screens:
- grant pipeline — kanban — has: business.customerRelationship.pipelineBoard
- grant — object page — pattern: object page
- requirements due — calendar — has: common.agreement.renewalCalendar
- grant report — document view — has: universal.docs.report
- spending against award — report — has: business.budget.varianceChart

Models: uses `common.agreement` (a funding grant is its subtype, per statenet-library.md), `business.accounting.fund`,
`business.budget`; missing `grant`, `grantRequirement`, `grantReport`.

### +programs
Programs, people served, service records and outcome measures for funder reports.
Users: smallCharity, regenAgNonprofit.

Screens:
- programs — list report — pattern: list report
- service record entry — mobile task — pattern: mobile task
- outcomes — analytical list — pattern: analytical list

Models: missing `business.program` (`program`, `serviceRecord`, `outcomeMeasure`).

### +farmerPrograms
Work with farmers: enrolled farms and the acres they bring, technical assistance visits, transition plans by
practice, cohorts and peer mentors, and field days and workshops with registration. Users: regenAgNonprofit.
- enrolled farms and acres — list report — pattern: list report
- farms on a map — map — has: `industry.agriculture.field.fieldMap`
- farm visit notes — mobile task — pattern: mobile task
- transition plan by practice (cover crops, no-till, grazing, compost) — object page — missing
- cohorts and peer mentors — card list — pattern: card list
- field days and workshops — calendar — pattern: calendar
- workshop registration — create and edit form — pattern: create and edit form

Models: `common.party`, `common.event`; missing *enrolledFarm*, *farmVisit*, *transitionPlan*, *practice*, *cohort*,
*mentorPair*.

### +soilMonitoring
Measuring the land over years: soil carbon samples by depth with bulk density, infiltration and biology tests,
monitoring sites with photo points, biodiversity surveys, and each farm's baseline against its re-sampling. Users:
regenAgNonprofit.
- soil carbon samples by depth — transaction entry — missing
- infiltration and biology tests — list report — pattern: list report
- monitoring sites with photo points — map — missing
- biodiversity surveys (birds, pollinators, plants) — transaction entry — pattern: transaction entry
- baseline against re-sampling by farm — analytical list — missing
- lab results — list report — has: `industry.agriculture.field.soilChart`

Models: `industry.agriculture.field.soilSample`; missing *soilCarbonSample*, *infiltrationTest*, *monitoringSite*,
*photoPoint*, *biodiversitySurvey*.

### +costShare
Money passed to farmers and the federal rules that come with it: cost-share applications, contracts by practice,
practice verification before payment, payments with 1099s, and for federal awards drawdowns, time and effort records,
the indirect cost rate and subaward monitoring. Users: regenAgNonprofit.
- cost-share applications — worklist — has: `universal.rule.approvalInbox`
- cost-share contract by practice — object page — pattern: object page
- verify a practice before payment — mobile task — pattern: mobile task
- payments to farmers and 1099s — list report — pattern: list report
- federal drawdowns — list report — pattern: list report
- time and effort records — transaction entry — pattern: transaction entry
- indirect cost rate — report — pattern: report
- subaward monitoring — worklist — pattern: worklist

Models: `business.accounting` (fund), `common.agreement`; missing *costShareApplication*, *costShareContract*,
*practiceVerification*, *farmerPayment*, *drawdown*, *timeEffortRecord*, *indirectRate*, *subaward*.

### +impactCredits
What the work changed: practice adoption across enrolled acres, outcome verification on each farm, carbon and
ecosystem service credits measured, reported and verified with buyer payments shared back to farmers, and the impact
report. Users: regenAgNonprofit.
- practice adoption across acres — report — pattern: report
- outcome verification by farm — checklist — pattern: checklist
- credit batches (MRV) — list report — missing
- credit buyers and payments shared to farmers — list report — pattern: list report
- impact report — document view — has: `universal.docs.report`

Models: missing *practiceAdoption*, *outcomeVerification*, *creditBatch*, *creditBuyer*, *creditShare*.

### +landAccess
Land held and land shared, and money earned: conservation easements with their monitoring visits, incubator plots and
farmland leased to new farmers, the CSA and farm stand, plant sales and a seed library, and unrelated business income.
Users: regenAgNonprofit.
- conservation easements — list report — pattern: list report
- easement monitoring visits — mobile task — pattern: mobile task
- incubator plots and farmland leases — map — missing
- seed library — list report — pattern: list report
- earned income and UBIT — report — pattern: report

Models: `common.agreement`, `common.place`; missing *conservationEasement*, *easementVisit*, *incubatorPlot*,
*farmLease*, *seedLot*, *ubitLine*.

### +congregation
Members and households through their stages, attendance, child check-in with matching security labels, small groups,
volunteer rotas for services, and pastoral care notes.
Users: religiousCongregation.

Screens:
- directory — list report — has: common.party.directory
- household — object page — has: common.party.personProfile (as a start)
- child check-in kiosk — mobile task — missing (label printing and security codes)
- attendance by service — analytical list — pattern: analytical list
- small groups — card list — has: universal.collection.cardList
- service plan and rota — calendar — has: common.event.agenda (as a start)
- care notes — activity — has: universal.note.notesThread

Models: uses `common.membership.householdMembership`, `common.party`, `common.event`, `universal.note`; missing
`memberRecord`, `attendance` (business scope), `childCheckIn`, `authorizedPickup`, `smallGroup`, `serviceRota`,
`careNote` (sensitive).

### +collections
A museum's objects: accession, location, condition, loans in and out, images, provenance and deaccession.
Users: museum.

Screens:
- objects — list report — pattern: list report
- object record — object page — pattern: object page
- object images — card list — has: common.media.gallery
- storage locations — hierarchy — has: common.place.placeTree
- loans — list report — has: common.agreement.agreementsList
- provenance — activity — has: universal.provenance.historyTimeline
- object labels — document view — has: common.asset.labelPrint

Models: uses `common.media`, `common.place`, `common.agreement`, `universal.provenance`; missing `collectionObject`,
`accession`, `objectLocation`, `conditionReport`, `loan`, `deaccession` (aligned with Spectrum and CIDOC-CRM where
licences allow; unverified).

### +circulation
A library's catalog, patrons, loans, holds, renewals and fines, with room booking and programs through other apps.
Users: publicLibrary.

Screens:
- catalog search — list report — has: universal.classification.facetFilter
- item record — object page — pattern: object page
- check out and in — register — pattern: register
- holds to pull — worklist — pattern: worklist
- patron account — object page — pattern: object page
- overdue notices — worklist — pattern: worklist

Models: uses `common.media`, `universal.identifier`; missing `bibliographicRecord`, `itemCopy`, `patron`, `loan`,
`hold`, `fine`. Catalog records come from MARC sources under their own terms (unverified which allow redistribution).

### +petCare
Pets and their owners, vaccinations with expiry, grooming notes, daycare check-in, boarding stays by kennel, feeding
and medication, and report cards to owners.
Users: petGroomingBoarding, dogWalkerPetSitter, vetClinic, `petStore`.

Screens:
- pet — object page — pattern: object page (`personal.pets` screens are for an owner, not a business)
- kennel occupancy — gantt — missing
- daycare check-in — mobile task — pattern: mobile task
- feeding and medication round — task list — pattern: task list
- vaccinations expiring — worklist — pattern: worklist
- report card — document view — missing
- walk visits on a map — map — has: business.shipment.deliveryMap (as a start) — for: walks

Models: uses `personal.pets.pet` as a base; missing `pet` (business scope, owned by a customer), `vaccinationRecord`,
`kennel`, `boardingStay`, `feedingPlan`, `medicationDose`, `groomingNote`, `reportCard`, `homeAccess` (sensitive).

### +laundryOrders
Garment tickets and wash-and-fold orders: tag, process, rack, notify by text when ready, pick up or deliver, damage
claims with the refund from a depreciation table, unclaimed orders past their hold date, and house accounts billed
monthly. Users: dryCleaner, laundromat.

Screens:
- intake (ticket and tags) — transaction entry — pattern: transaction entry
- orders by stage — kanban — has: business.order.ordersBoard
- rack lookup — mobile task — pattern: mobile task
- delivery routes — map — has: business.shipment.deliveryMap
- pickup at counter — register — pattern: register
- ready notices by text — list report — pattern: list report
- damage claim with depreciation — object page — pattern: object page
- unclaimed past the hold date — worklist — pattern: worklist
- house accounts billed monthly — list report — has: `business.invoice.statement`

Models: uses `business.order`, `business.shipment`; missing `garmentTicket`, `garment`, `rackSlot`, `washFoldOrder`,
`damageClaim`, `depreciationTable`, `readyNotice`, `unclaimedNotice`, `houseAccount`.

### +garmentIntake
Each garment at the counter: prices by garment type and service, upcharges for delicate fabrics and trims, stains and
damage noted with photos, the customer's starch, hanger or box preferences, and a barcode or heat-seal tag per
garment. Users: dryCleaner.
- garments on a ticket — transaction entry — missing
- prices by garment and service — list report — has: `business.pricing.priceListGrid`
- upcharges — list report — pattern: list report
- stain and damage photos — gallery — pattern: gallery
- customer preferences — create and edit form — pattern: create and edit form
- print garment tags — document view — pattern: document view

Models: `business.pricing`; missing *garment*, *garmentTicket*, *garmentService*, *upcharge*, *stainNote*,
*cleaningPreference*.

### +cleaningPlant
The plant behind the counter: machine loads by fabric and colour, pieces by station and presser, inspection with
re-cleans, assembly that matches garments to their ticket with conveyor slots, and bagging. Users: dryCleaner.
- machine loads — kanban — pattern: kanban
- pieces by station and presser — report — pattern: report
- inspection and re-cleans — worklist — pattern: worklist
- assembly to tickets — mobile task — missing
- conveyor slots — list report — pattern: list report
- bagging — worklist — pattern: worklist

Models: `business.workEffort`; missing *machineLoad*, *stationCount*, *reclean*, *rackSlot*, *assemblyScan*.

### +cleanerRoutes
Pickup and delivery: route customers with standing weekly pickups, a driver screen that scans bags at pickup and
drop-off, 24-hour drop lockers, and hotel valet and corporate accounts. Users: dryCleaner, laundromat.
- route customers and standing pickups — list report — pattern: list report
- driver's route with bag scans — mobile task — missing
- drop lockers — list report — pattern: list report
- hotel and corporate accounts — list report — pattern: list report

Models: `business.shipment`; missing *routeCustomer*, *bagScan*, *dropLocker*, *corporateAccount*.

### +alterations
Sewing and specialty work: alteration tickets with measurements and fittings, the seamstress queue, wedding gown
cleaning and preservation, leather, suede and rugs sent to specialists and tracked back, and household items. Users:
dryCleaner, `clothingBoutique`.
- alteration ticket with measurements — create and edit form — pattern: create and edit form
- fittings — calendar — pattern: calendar
- seamstress queue — kanban — pattern: kanban
- wedding gown preservation — list report — pattern: list report
- sent to specialists and back — worklist — pattern: worklist
- household items (drapes, comforters, rugs) — list report — pattern: list report

Models: missing *alterationTicket*, *measurement*, *fitting*, *outsideCleaning*, *householdItem*.

### +cleanerCompliance
Solvents and equipment: perc purchases and usage, weekly leak checks under EPA's dry cleaning rules, hazardous waste
manifests for still bottoms and filters, boiler inspections and machine maintenance. Users: dryCleaner.
- solvent purchases and usage — register — missing
- weekly leak checks — checklist — pattern: checklist
- hazardous waste manifests — list report — pattern: list report
- boiler inspections — calendar — pattern: calendar
- machine maintenance — list report — has: `common.asset.assetHistory`

Models: `common.asset`; missing *solventLog*, *leakCheck*, *wasteManifest*, *boilerInspection*.

### +arrangements
A funeral case from first call to disposition: decedent and informant, the services chosen against the General Price
List, the itemised statement, vital record fields, permits, merchandise and preneed contracts.
Users: funeralHome (cemeteries and crematories, 812220, as a later variant).

Screens:
- cases — list report — pattern: list report
- case — object page — pattern: object page
- arrangement conference — wizard — has: universal.composed.wizard
- General Price List — document view — missing
- statement of funeral goods and services selected — transaction entry — pattern: transaction entry
- service schedule — calendar — has: common.event.eventCalendar
- case tasks — task list — pattern: task list
- authorizations and signatures — document view — has: common.agreement.signaturePanel

Models: uses `common.agreement`, `common.document`, `business.product`, `business.pricing.priceList`,
`business.invoice`; missing `decedentCase`, `informant`, `generalPriceList`, `goodsAndServicesStatement`,
`vitalRecord`, `dispositionPermit`, `preneedContract`, `trustDeposit` (shares `business.trust`).

### +repairOrders
Repair orders for anything a customer brings in or a mechanic goes out to: check-in, the vehicle or item and its
service history, inspection with photos, estimate, authorisation, technician assignment and clock, parts, invoice and
declined work. businesses.md calls it the shop floor; it is renamed here, since `+shopFloor` is the machine shop's
operator screen (catalog-sectors-11-33.md).
Users: autoRepair, mobileMechanic, autoBody, deviceRepair, marina.

Screens:
- repair orders by stage — kanban — has: industry.realEstate.maintenance.requestBoard (as a start)
- repair order — object page — pattern: object page
- inspection with photos — mobile task — pattern: mobile task
- estimate and authorisation — transaction entry — pattern: transaction entry
- technician board and clock — kanban — has: industry.manufacturing.workCenter.floorStatus (as a start)
- canned jobs — list report — pattern: list report
- declined work follow-up — worklist — pattern: worklist
- customer vehicles — list report — pattern: list report
- vehicle with service history — object page — pattern: object page
- parts on the repair order (quoted, ordered, received) — worklist — pattern: worklist
- parts quotes from suppliers for a job — transaction entry — missing
- cores owed and returned — list report — pattern: list report
- parts returns and warranty parts claims — list report — pattern: list report
- sublet work sent out — list report — pattern: list report
- flagged against clocked hours by technician — analytical list — pattern: analytical list
- send the inspection and estimate to the customer — wizard — missing
- customer approval by text or link — result — pattern: result
- status updates and pickup notice — list report — has: `common.communication.threadView`
- pay by link — checkout — pattern: checkout
- service reminders by date and mileage — worklist — pattern: worklist
- comebacks (back for the same fault) — worklist — pattern: worklist
- repair warranties and network warranty claims — list report — pattern: list report

Models: uses `business.workEffort` (`timeEntry`), `business.inventory`, `business.invoice`, `business.pricing`;
missing `repairOrder`, `jobLine`, `inspectionItem`, `authorization`, `cannedJob`, `core`, `serviceItem`, and
`vehicle` in the new `industry.automotive`; also *partsQuote*, *partsReturn*, *subletOrder*, *serviceReminder*,
*comeback*, *repairWarranty*, *warrantyClaim*.

### +vehicleData
What a vehicle shop looks up instead of typing: the VIN decoded at check-in, the plate looked up, labor times from a
guide, parts from a catalog by vehicle, and the maker's maintenance schedule by mileage. Users: autoRepair,
mobileMechanic, autoBody.
- decode a VIN or plate at check-in — create and edit form — missing
- labor times by vehicle and job — list report — missing
- parts catalog by vehicle — list report — missing
- maintenance schedule by mileage — report — pattern: report

Models: missing *vinDecode*, *laborGuideEntry*, *catalogPart*, *maintenanceSchedule* (from licensed data sources).

### +shopCompliance
A repair shop's legal records: the state repair act record of each job (the written estimate, the authorization with
its time and method, replaced parts offered back), refrigerant recovered under EPA Section 609, waste oil, filter,
coolant and tire manifests, and state safety and emissions inspections where the shop is licensed for them.
Technician certifications (ASE, EPA 609) are LOG credentials. Users: autoRepair, mobileMechanic, autoBody.
- repair act record by repair order — register — missing
- refrigerant recovered and recycled — register — pattern: register
- waste manifests (oil, filters, coolant, tires) — list report — pattern: list report
- state safety and emissions inspections — transaction entry — pattern: transaction entry

Models: missing *repairAuthorizationRecord*, *refrigerantRecovery*, *wasteManifest*, *stateInspection*.

### +fleetAccounts
Fleet customers: their vehicles, purchase orders and approval limits, preventive maintenance by vehicle, and one
statement a month. Users: autoRepair, mobileMechanic, carWash.
- fleet accounts — list report — has: `common.party.directory`
- fleet vehicles and maintenance due — list report — pattern: list report
- work over the approval limit — worklist — has: `universal.rule.approvalInbox`
- purchase orders by fleet — list report — pattern: list report
- monthly fleet statement — document view — has: `business.invoice.statement`

Models: `common.party`, `business.invoice`; missing *fleetAccount*, *fleetApprovalLimit*.

### +communityAssociation
An association's owners and units, assessments and their ledger, violations with notices and hearings, architectural
requests, and amenity reservations through BOOK.
Users: communityAssociation.

Screens:
- units and owners — list report — has: industry.realEstate.property.unitBoard
- owner account ledger — transaction entry — has: business.invoice.statement
- assessment run — wizard — has: universal.composed.wizard
- violations — kanban — has: industry.publicSector.inspection.violationList (as a start)
- architectural requests — worklist — has: universal.rule.approvalInbox
- reserve fund — report — has: business.budget.varianceChart
- owner portal home — overview — pattern: overview

Models: uses `industry.realEstate.property`, `business.accounting.fund`, `business.invoice`, `business.budget`;
missing `ownerAccount`, `assessment`, `assessmentSchedule`, `violation` (association scope), `architecturalRequest`,
`reserveStudyItem`, `amenity`.

### +permits
Building and use permits: applications, plan review steps, fees, inspections and issued permits.
Users: smallMunicipality.

Screens:
- applications — list report — has: industry.publicSector.permit.applicationList
- application — object page — has: industry.publicSector.permit.applicationDetail
- review progress — worklist — has: industry.publicSector.permit.reviewProgress
- permits by stage — kanban — has: industry.publicSector.permit.permitBoard
- inspections — calendar — has: industry.publicSector.inspection.inspectionCalendar
- inspection result in the field — mobile task — has: industry.publicSector.inspection.inspectionDetail
- apply online (public) — wizard — has: universal.composed.wizard

Models: uses `industry.publicSector.permit` and `inspection`; missing `parcel` (link to the county's), `contractor
registration` (a `credential`), `certificateOfOccupancy`.

### +licensing
Business, pet, liquor and other licences the government issues, with renewals and fees.
Users: smallMunicipality.

Screens:
- licences — list report — has: industry.publicSector.license.licenseList
- licence — object page — has: industry.publicSector.license.licenseDetail
- renewals due — calendar — has: industry.publicSector.license.renewalCalendar
- licence certificate — document view — has: industry.publicSector.license.licenseCard

Models: uses `industry.publicSector.license`; nothing main missing.

### +serviceRequests
Residents' requests and complaints (potholes, code enforcement) routed to departments, tracked to closure.
Users: smallMunicipality, specialDistrict, communityAssociation could reuse it for maintenance requests.

Screens:
- requests — list report — has: industry.publicSector.caseManagement.caseList
- request — object page — has: industry.publicSector.caseManagement.caseDetail
- requests by stage — kanban — has: industry.publicSector.caseManagement.caseBoard
- requests map — map — has: industry.publicSector.caseManagement.requestMap
- trend — analytical list — has: industry.publicSector.caseManagement.requestTrend
- report a problem (public) — wizard — has: universal.composed.wizard

Models: uses `industry.publicSector.caseManagement`; nothing main missing.

### +publicRecords
Public records requests with statutory deadlines, fees, redaction and release; and retention schedules on the
government's records.
Users: smallMunicipality, specialDistrict, publicLibrary.

Screens:
- requests — list report — pattern: list report
- request — object page — pattern: object page
- deadlines — calendar — has: industry.legal.filing.deadlineCalendar (as a start)
- release package — document view — has: common.document.reader
- retention schedule — settings — pattern: list report

Models: uses `common.document`, `industry.publicSector.caseManagement` (a request as a case subtype); missing
`recordsRequest`, `responsiveDocument`, `redaction`, `retentionSchedule`, `exemptionCitation`.

### +meetings
Board and council meetings: notice deadlines, agendas, packets, minutes, motions and votes, published to the public.
Users: religiousCongregation, membershipAssociation, communityAssociation, smallMunicipality, specialDistrict,
publicLibrary, volunteerFireDepartment, `waterUtility`.

Screens:
- meetings — calendar — has: common.event.eventCalendar
- agenda builder — object page — has: common.event.agenda
- packet — document view — has: common.document.reader
- minutes — document view — has: common.document.editor
- motions and votes — transaction entry — pattern: transaction entry
- public meeting archive — list report — has: common.document.library

Models: uses `common.event`, `common.document` (`minutes` kind); missing `agendaItem`, `motion`, `vote`,
`meetingNotice`, `ordinance`.

### +utilityBilling
Water, sewer and trash accounts: service addresses, meters and reads, rate schedules, bills, payments, late fees and
shutoff notices.
Users: smallMunicipality, specialDistrict.

Screens:
- accounts — list report — pattern: list report
- account — object page — pattern: object page
- read route — mobile task — pattern: mobile task
- billing run — wizard — has: universal.composed.wizard
- bill — document view — has: business.invoice.printableInvoice
- delinquencies and shutoffs — worklist — pattern: worklist
- meters on a map — map — has: common.asset.assetMap

Models: uses `business.invoice`, `business.payment`, `common.asset` (meters); missing `serviceAccount`,
`serviceAddress`, `meter`, `meterRead`, `rateSchedule`, `utilityBill`, `shutoffNotice`.

### +incidents
Fire and rescue incident records for national reporting, units and responders on each call, and response times.
Users: volunteerFireDepartment.

Screens:
- incidents — list report — pattern: list report
- incident report — wizard — has: universal.composed.wizard
- responders on a call — mobile task — pattern: mobile task
- incident map — map — has: industry.publicSector.caseManagement.requestMap (as a start)
- response statistics — analytical list — pattern: analytical list

Models: missing `incident` (business scope; `common.compliance.incident` is a workplace incident), `incidentUnit`,
`responderAttendance`, `incidentExport` to the national system (NERIS replacing NFIRS; unverified dates).

### +campGate
The office and the gate: arrivals checked in with vehicle and trailer length, plates and gate passes, pets registered
with breed and rabies certificate, late arrivals after hours with a key drop, park rules signed, and violations of quiet
hours, fires and speed with warnings and evictions. Users: `campgroundRvPark`.
- today's arrivals with site and rig length — worklist — pattern: worklist
- check-in with vehicle, plates and gate pass — wizard — pattern: wizard
- pets and rabies certificates — list report — pattern: list report
- after-hours arrivals and key drops — list report — pattern: list report
- park rules signed — document view — has: `common.agreement.signaturePanel`
- rule violations, warnings and evictions — worklist — pattern: worklist

Models: `industry.hospitality.reservation`, `common.agreement`; missing *gatePass*, *rigProfile*, *campPet*,
*afterHoursArrival*, *ruleViolation*.

### +campCabins
Cabins, yurts and glamping tents: turnovers between guests with a cleaning checklist, linen counts, damage found after
checkout and charged to the card on file, propane and firewood stocked, and the cabins taken out for repairs. Users:
`campgroundRvPark`.
- cabin turnover board — kanban — has: `industry.hospitality.room.housekeepingBoard`
- turnover checklist by cabin — checklist — pattern: checklist
- linen counts and laundry sent — transaction entry — pattern: transaction entry
- damage found after checkout — worklist — pattern: worklist
- cabins out for repair — list report — has: `common.asset.register`

Models: `industry.hospitality.room`, `common.asset`; missing *cabinTurnover*, *linenCount*, *checkoutDamage*.

### +seasonalSites
Seasonal and annual campers: the waitlist for seasonal sites, renewals with deposits each fall, the season's fee in
installments, golf carts and sheds registered to a site, winter storage of trailers, and the site's metered electric
billed monthly. Users: `campgroundRvPark`.
- seasonal waitlist — worklist — pattern: worklist
- renewals and deposits for next season — list report — pattern: list report
- season fee installments — list report — has: `business.invoice.invoicesList`
- golf carts and sheds by site — list report — pattern: list report
- winter storage of trailers — list report — pattern: list report
- electric billed from meter reads — report — pattern: report

Models: `industry.realEstate.lease`, `business.invoice`; missing *seasonalWaitlistEntry*, *seasonRenewal*,
*siteAccessory*, *winterStorage*, *electricCharge*.

### +campActivities
The activity schedule for guests: hayrides, crafts, movie nights and themed weekends with sign-ups, pool and
playground hours with closures, the weekly newsletter, and holiday weekend rates and minimum stays. Users:
`campgroundRvPark`.
- activity calendar — calendar — has: `common.event.eventCalendar`
- activity sign-ups — list report — has: `common.event.rsvpCard`
- pool and playground hours and closures — list report — pattern: list report
- weekly newsletter — document view — has: `common.document.editor`
- holiday weekend rates and minimum stays — list report — has: `business.pricing.priceListGrid`

Models: `common.event`, `business.pricing`; missing *campActivity*, *amenityClosure*, *minimumStayRule*.

### +workampers
Seasonal staff who work for a site: the agreement of hours per week in exchange for a free site and a wage, hours
logged against it, the site they hold, duties by week, and the season's hiring from applications. Users:
`campgroundRvPark`.
- workamper applications — list report — pattern: list report
- workamper agreement (hours, site, wage) — object page — pattern: object page
- hours logged against the agreement — transaction entry — has: `business.workEffort.timesheet`
- duties by week — calendar — pattern: calendar
- hours owed and site value — report — pattern: report

Models: `business.humanResources`, `business.workEffort`; missing *workamperAgreement*, *workamperApplication*,
*siteCompensation*.

### +washClubs
The unlimited wash club: members with their plates read at the entrance, family plans with extra vehicles, monthly
billing with failed card retries, plate changes, cancellations with save offers as automatic renewal laws require, and
churn and visits per member. Users: `carWash`.
- club members and vehicles — list report — has: `business.subscription.subscriptionsList`
- sign up at the pay station — wizard — pattern: wizard
- plate reads matched to members — list report — missing
- failed payments and retries — worklist — pattern: worklist
- cancellation with save offer — wizard — pattern: wizard
- churn and visits per member — analytical list — pattern: analytical list

Models: `business.subscription`, `business.payment`; missing *clubVehicle*, *plateRead* (sensitive), *familyPlan*,
*cancellationSave*.

### +washTunnel
The tunnel and its menu: wash packages and add-ons, cars by hour and package, chemical titration and use per car, cost
per car, downtime events from the tunnel controller, and the water reclaim readings. Users: `carWash`.
- wash menu and add-ons — list report — has: `business.pricing.priceListGrid`
- cars by hour and package — analytical list — pattern: analytical list
- chemical titration and use per car — transaction entry — pattern: transaction entry
- cost per car — report — pattern: report
- tunnel downtime events — list report — pattern: list report
- water reclaim readings — transaction entry — pattern: transaction entry

Models: `business.inventory`, `common.asset`; missing *washPackage*, *carCount*, *chemicalTitration*, *tunnelEvent*,
*waterReading*.

### +washDamage
Damage claims at the wash: the claim with photos from the entrance cameras, pre-existing damage noted by the attendant,
the excluded-vehicle list (aftermarket parts, loose trim), the decision and payout, and claims by cause. Users:
`carWash`.
- damage claims — worklist — pattern: worklist
- claim with entrance camera photos — object page — pattern: object page
- pre-existing damage noted at the loader — mobile task — pattern: mobile task
- excluded vehicles and parts — list report — pattern: list report
- claims by cause and payout — analytical list — pattern: analytical list

Models: `common.media`; missing *washDamageClaim*, *preExistingDamage*, *washExclusion*.

### +detailShop
Detailing beside the tunnel: detail packages from interior to ceramic coating, booked by bay and time, the vehicle's
condition on drop-off with photos, the detailer's checklist, and pay per detail. Users: `carWash`.
- detail packages — list report — has: `business.pricing.priceListGrid`
- detail bays by hour — calendar — pattern: calendar
- drop-off condition with photos — gallery — pattern: gallery
- detailer's checklist — checklist — pattern: checklist
- pay per detail — report — pattern: report

Models: `business.appointment`, `common.media`; missing *detailPackage*, *detailJob*, *detailerPay*.

### +spaIntake
The guest's health before a treatment: the intake questionnaire with medical conditions, medications, pregnancy and
allergies, contraindications flagged against each service, signed consent for waxing, peels and massage, and the
therapist's treatment notes kept with the guest. Users: `daySpa`.
- intake questionnaire before the visit — wizard — has: `universal.composed.wizard`
- contraindications flagged by service — worklist — pattern: worklist
- treatment consent — document view — has: `common.agreement.signaturePanel`
- treatment notes (SOAP for massage) — create and edit form — pattern: create and edit form
- guest health history — object page — pattern: object page

Models: `common.agreement`; missing *spaIntakeForm* (sensitive), *contraindication*, *treatmentNote* (sensitive).

### +spaRooms
Rooms and equipment behind the bookings: treatment rooms by type, couples rooms, the steam room, pedicure chairs and
hydrotherapy tubs, turnover time between treatments, linens and robes, and cleaning logs for tubs and tables. Users:
`daySpa`.
- rooms by hour — calendar — pattern: calendar
- rooms and equipment — list report — has: `common.asset.register`
- room turnover between treatments — kanban — pattern: kanban
- linen and robe counts — transaction entry — pattern: transaction entry
- tub and table cleaning log — checklist — pattern: checklist

Models: `business.appointment` (`resource`), `common.asset`; missing *treatmentRoom*, *roomTurnover*, *sanitationLog*.

### +spaPackages
Spa days, parties and gift cards: packages that chain treatments into an itinerary, bridal and group bookings with a
deposit and a host, membership credits banked each month, and gift cards sold online and redeemed in part. Users:
`daySpa`.
- spa day itinerary — gantt — missing
- group and bridal bookings — object page — pattern: object page
- membership credits banked — list report — has: `business.subscription.usageChart`
- gift cards sold and redeemed — list report — pattern: list report
- packages and their services — list report — pattern: list report

Models: `business.subscription`, `business.order`; missing *spaPackage*, *spaItinerary*, *groupBooking*,
*membershipCredit*, *giftCard*.

### +spaTherapists
The therapists: massage and esthetics licences with expiry, continuing education hours, hands-on hours per day kept
under a limit, pay per treatment by length and level, and gratuities. Users: `daySpa`.
- licences and expiry — list report — pattern: list report
- continuing education hours — list report — pattern: list report
- hands-on hours per day — report — pattern: report
- pay per treatment by length and level — list report — pattern: list report
- gratuities by therapist — report — pattern: report

Models: `business.humanResources`, `business.payroll`; missing *therapistLicence*, *ceCredit*, *treatmentPayRate*.

### +groomingSalon
The grooming table: appointments sized by breed and coat, the groom ticket with the cut, blade and shampoo, before and
after photos, behaviour flags and muzzle notes, mobile grooming vans by route, and the groomer's day. Users:
`petGroomingBoarding`.
- groomer's day by table — calendar — pattern: calendar
- groom ticket (cut, blade, shampoo, add-ons) — transaction entry — pattern: transaction entry
- before and after photos — gallery — pattern: gallery
- behaviour flags and handling notes — list report — pattern: list report
- grooming durations by breed and size — list report — pattern: list report
- mobile van route — map — has: `business.shipment.deliveryMap`

Models: `business.appointment`, `common.media`; missing *groomTicket*, *groomStyle*, *behaviourFlag*,
*breedDuration*.

### +petDaycare
Dogs in daycare: the temperament evaluation before the first day, playgroups by size and play style, capacity per
room and staff ratio, daycare packages and passes used, and naps, feedings and photos posted for owners. Users:
`petGroomingBoarding`.
- temperament evaluations — worklist — pattern: worklist
- playgroups by size and play style — kanban — pattern: kanban
- capacity and staff ratio by room — report — pattern: report
- daycare passes used — list report — has: `business.subscription.usageChart`
- day photos for owners — gallery — has: `common.media.gallery`

Models: `business.subscription`, `common.media`; missing *temperamentEvaluation*, *playgroup*, *daycarePass*.

### +petStays
Overnight stays, in a kennel or at the owner's home: reservations with deposits, holiday rates and minimum nights,
belongings checked in, extras such as walks and baths added to the stay, and house sitting nights with plant and mail
duties. Users: `petGroomingBoarding`, `dogWalkerPetSitter`.
- stay reservations with deposits — list report — has: `industry.hospitality.reservation.reservationList`
- stay calendar — calendar — has: `industry.hospitality.reservation.reservationCalendar`
- belongings checked in — transaction entry — pattern: transaction entry
- extras added to a stay — transaction entry — pattern: transaction entry
- holiday rates and minimum nights — list report — has: `business.pricing.priceListGrid`
- house sitting duties — checklist — pattern: checklist

Models: `industry.hospitality.reservation`, `business.pricing`; missing *petStay*, *stayBelonging*, *stayExtra*,
*houseSitDuty*.

### +petVisits
Walks and drop-in visits: the visit plan per client, the walker's day in route order, check-in and out with the
walk tracked on a map, the visit report with photos, pee and poo and notes, the meet and greet before the first visit,
and keys held. Users: `dogWalkerPetSitter`.
- walker's day in route order — mobile task — pattern: mobile task
- walk tracked on a map — map — missing
- visit report with photos — create and edit form — pattern: create and edit form
- meet and greets — calendar — pattern: calendar
- keys held and lockbox codes — list report — pattern: list report

Models: `business.shipment` (route), `common.media`; missing *visitPlan*, *walkTrack*, *visitReport*, *keyHolding*
(sensitive).

### +petIncidents
When something goes wrong with a pet in care: bites, fights, injuries, escapes and illness, the vet visit and who
pays, the owner told, the staff involved, and dogs restricted or banned after it. Users: `petGroomingBoarding`,
`dogWalkerPetSitter`.
- incident reports — worklist — pattern: worklist
- incident with photos and vet visit — object page — pattern: object page
- owner notice — document view — has: `universal.docs.letter`
- restricted and banned pets — list report — pattern: list report
- incidents by type and staff — analytical list — pattern: analytical list

Models: `common.media`; missing *petIncident*, *vetTransport*, *petRestriction*.

### +petStaffPay
Pay for pet care staff: per walk or visit for walkers, commission per groom for groomers, hourly for kennel staff,
tips passed through, mileage between visits, and contractors paid on a 1099. Users: `petGroomingBoarding`,
`dogWalkerPetSitter`.
- pay rules by staff member — list report — pattern: list report
- walks, visits and grooms per pay period — report — pattern: report
- tips passed through — report — pattern: report
- mileage between visits — list report — pattern: list report
- pay run — wizard — has: `business.payroll.payRunWizard`

Models: `business.payroll`; missing *petPayRule*, *visitPayLine*, *mileageEntry*.

### +petOwnerApp
The pet owner's side: their pets and vaccine uploads, booking walks, grooms, daycare and stays, report cards and photos
after each visit, packages and balances, and paying the invoice. Users: `petGroomingBoarding`,
`dogWalkerPetSitter`.
- owner home with upcoming visits — overview — pattern: overview
- pets and vaccine uploads — list report — has: `common.media.uploader`
- book a walk, groom or stay — wizard — has: `universal.screen.booking`
- report cards and photos — library — has: `common.document.library`
- packages, balance and invoices — list report — has: `business.invoice.invoicesList`

Models: `business.invoice`, `common.media`; missing *ownerAccount*, *vaccineUpload*.

### +tattooConsent
Release and age before the needle: the release form with health questions, photo ID scanned and the date of birth
checked, a guardian's consent and ID for a minor's piercing where the state allows, and each record kept for the years
the state requires. Users: `tattooStudio`.
- release with health questions — wizard — has: `universal.composed.wizard`
- photo ID and date of birth check — mobile task — missing
- guardian consent for a minor's piercing — document view — has: `common.agreement.signaturePanel`
- releases by client and date — list report — pattern: list report
- records past their retention date — worklist — pattern: worklist

Models: `common.agreement`; missing *bodyArtRelease* (sensitive), *ageVerification* (sensitive), *guardianConsent*
(sensitive).

### +tattooDesigns
Custom work from idea to the last session: the consultation with placement and size, reference images, design drafts
with revisions and approval, the deposit taken toward the final session, multi-session pieces, and aftercare
instructions sent after each one. Users: `tattooStudio`.
- consultation requests — worklist — pattern: worklist
- reference images and drafts — gallery — has: `common.media.gallery`
- design approval — document view — has: `common.agreement.signaturePanel`
- deposits held toward sessions — list report — pattern: list report
- multi-session piece — object page — pattern: object page
- aftercare instructions — document view — has: `universal.docs.letter`

Models: `common.media`, `business.payment`; missing *tattooDesign*, *designRevision*, *tattooDeposit*, *pieceSession*.

### +studioSterilization
The health department's records: autoclave cycles with time, temperature and pressure, monthly spore tests and their
lab results, single-use needles and ink lots by client, sharps containers and medical waste pickups, and bloodborne
pathogen training per artist. Users: `tattooStudio`.
- autoclave cycles — transaction entry — pattern: transaction entry
- spore tests and lab results — list report — pattern: list report
- needle and ink lots by client — list report — pattern: list report
- sharps and medical waste pickups — list report — pattern: list report
- bloodborne pathogen training and artist licences — list report — pattern: list report

Models: `business.inventory` (lots), `common.asset`; missing *autoclaveCycle*, *sporeTest*, *lotUse*, *wastePickup*,
*artistLicence*.

### +tattooArtistPay
Artists paid by split: the commission percentage per artist, deposits credited to the artist who did the work, shop
minimums, tips, and the settlement at the end of the day or week, alongside the booth renters in `+boothRental`.
Users: `tattooStudio`.
- splits by artist — list report — pattern: list report
- sessions and deposits per artist — report — pattern: report
- daily or weekly settlement — transaction entry — pattern: transaction entry
- tips by artist — report — pattern: report

Models: `business.payroll`, `business.payment`; missing *artistSplit*, *artistSettlement*.

### +laundryMachines
The washers and dryers: each machine with its size, vend price per cycle and time, status from the card system, out
of order tags, repair calls and parts, and the turns and utility cost per machine. Users: `laundromat`.
- machine floor with status — overview — pattern: overview
- vend prices by machine and time of day — list report — has: `business.pricing.priceListGrid`
- out of order and repair calls — worklist — pattern: worklist
- repair history and parts — list report — has: `common.asset.assetHistory`
- turns and utility cost per machine — analytical list — pattern: analytical list

Models: `common.asset`, `business.pricing`; missing *laundryMachine*, *vendPrice*, *machineTurn*, *outOfOrderTag*.

### +laundryCollections
The money in the machines: coin and bill collections counted against the meters, the bill changer and soap vending,
card and app reloads with bonus value, refunds for failed cycles, and the deposit to the bank. Users: `laundromat`.
- collection round by machine — mobile task — pattern: mobile task
- collection counts against meters — transaction entry — pattern: transaction entry
- card and app balances with bonus value — list report — pattern: list report
- refunds for failed cycles — worklist — pattern: worklist
- revenue per machine and day — analytical list — pattern: analytical list

Models: `business.payment`; missing *machineCollection*, *meterRead*, *storedValueCard*, *cycleRefund*.

### +washFoldStation
Wash-and-fold by the pound: the bag weighed in, the customer's detergent, temperature and folding preferences, the
attendant's queue, pounds per hour per attendant, and minimums and rush fees. Users: `laundromat`.
- weigh-in at the counter — transaction entry — pattern: transaction entry
- customer preferences — create and edit form — pattern: create and edit form
- folding queue — kanban — pattern: kanban
- pounds per hour by attendant — report — pattern: report
- per-pound rates, minimums and rush fees — list report — has: `business.pricing.priceListGrid`

Models: `business.order`, `business.pricing`; missing *washFoldWeighIn*, *laundryPreference*, *foldingTask*.

### +firstCalls
From the call to the funeral home's care: the first call with the place of death and the next of kin, removal teams
dispatched with the vehicle, the transfer, an ID tag on the decedent, the chain of custody through cooler, prep room and
chapel, and releases from hospitals and the medical examiner. Users: `funeralHome`.
- first call intake — wizard — pattern: wizard
- removals dispatched — kanban — pattern: kanban
- chain of custody by decedent — object page — pattern: object page
- cooler and refrigeration log — checklist — pattern: checklist
- medical examiner and hospital releases — worklist — pattern: worklist

Models: `common.asset` (vehicles), `common.place`; missing *firstCall*, *removal*, *custodyEvent* (sensitive),
*decedentTag*, *releaseAuthorization*.

### +funeralPrepRoom
The preparation room: authorization to embalm, the embalming report with fluids and case notes, restorative work,
dressing and cosmetics, identification viewing by the family, and OSHA formaldehyde monitoring and exposure records.
Users: `funeralHome`.
- authorization to embalm — document view — has: `common.agreement.signaturePanel`
- embalming report — create and edit form — pattern: create and edit form
- prep room queue — kanban — pattern: kanban
- identification viewing — calendar — pattern: calendar
- formaldehyde monitoring and exposure — list report — pattern: list report

Models: `common.agreement`; missing *embalmingReport* (sensitive), *embalmingAuthorization*, *formaldehydeSample*.

### +crematory
Cremations from authorization to the urn: the cremation authorization signed by the legal next of kin, the state's
waiting period and the medical examiner's clearance, the retort schedule, the crematory log with the metal ID disc,
and the cremated remains released or held. Users: `funeralHome`.
- cremation authorizations and waiting periods — worklist — pattern: worklist
- retort schedule — calendar — pattern: calendar
- crematory log with ID disc — transaction entry — pattern: transaction entry
- cremated remains released or held — list report — pattern: list report
- unclaimed remains past the hold date — worklist — pattern: worklist

Models: `common.agreement`; missing *cremationAuthorization*, *retortRun*, *cremationDisc*, *remainsRelease*.

### +preneedTrust
Funerals sold ahead of need: preneed contracts with the goods and services chosen, funded by trust or insurance, the
share deposited in trust within the state's deadline, the annual trust report, cancellations with refunds, and
contracts converted at need. Users: `funeralHome`.
- preneed contracts — list report — has: `common.agreement.agreementsList`
- contract with funding (trust or insurance) — object page — pattern: object page
- trust deposits due — worklist — pattern: worklist
- annual trust report — report — has: `universal.docs.report`
- conversions at need — list report — pattern: list report

Models: `common.agreement`, `business.trust`; missing *preneedContract*, *trustDeposit*, *insurancePolicyLink*,
*preneedConversion*.

### +funeralMemorials
The family's public side: the obituary written with the family and sent to papers, the online memorial with a
guestbook and the service's livestream, printed programs and prayer cards, flowers received, and aftercare letters in
the year after. Users: `funeralHome`.
- obituary — document view — has: `common.document.editor`
- online memorial and guestbook — object page — pattern: object page
- printed programs and prayer cards — document view — pattern: document view
- flowers received and cards — list report — pattern: list report
- aftercare letters — calendar — pattern: calendar

Models: `common.document`, `common.media`; missing *obituary*, *memorialPage*, *guestbookEntry*, *aftercareTouch*.

### +gymMembers
Members at the door and on the books: check-in by card, key fob or phone with the access log, freezes, guest passes,
cancellations by the rules of the contract and state law, members not seen in three weeks, and trials that convert.
Users: `fitnessStudio`, `gym`.
- front desk check-in — mobile task — pattern: mobile task
- access log by door — list report — pattern: list report
- freezes and cancellations — worklist — pattern: worklist
- guest passes and trials — list report — pattern: list report
- members not seen in three weeks — worklist — pattern: worklist
- membership mix and attrition — analytical list — pattern: analytical list

Models: `business.subscription`, `common.membership`; missing *accessCard* (sensitive), *accessEvent*, *freeze*,
*guestPass*, *cancellationRequest*.

### +personalTraining
One-on-one and small-group training: session packs sold and used, the trainer's calendar, workout plans by client,
session notes, and packs about to run out for renewal. Users: `fitnessStudio`, `gym`.
- trainer calendar — calendar — pattern: calendar
- session packs and sessions left — list report — has: `business.subscription.usageChart`
- workout plan by client — object page — pattern: object page
- session notes — create and edit form — pattern: create and edit form
- packs about to run out — worklist — pattern: worklist

Models: `business.subscription`, `business.appointment`; missing *sessionPack*, *workoutPlan*, *trainingSession*.

### +fitnessAssessments
Health screening and progress: the PAR-Q readiness questionnaire and waiver at joining, injuries and conditions flagged
to trainers, body measurements and composition over time, and fitness tests with goals. Users: `fitnessStudio`,
`gym`.
- readiness questionnaire and waiver — wizard — has: `universal.composed.wizard`
- conditions flagged to trainers — list report — pattern: list report
- body measurements over time — analytical list — has: `personal.health.vitalsChart`
- fitness tests and goals — object page — pattern: object page

Models: `common.agreement`; missing *readinessQuestionnaire* (sensitive), *healthFlag* (sensitive),
*bodyMeasurement* (sensitive), *fitnessTest*.

### +instructorPay
Instructors and trainers paid: a base rate per class with a bonus by headcount, a trainer's share of each session,
substitutes paid instead of the scheduled instructor, certifications such as CPR and group fitness with expiry, and the
pay period's totals. Users: `fitnessStudio`, `gym`.
- pay rates by instructor and class — list report — pattern: list report
- classes taught and headcount — report — pattern: report
- substitutes paid — list report — pattern: list report
- certifications and expiry — worklist — pattern: worklist
- pay period totals — report — pattern: report

Models: `business.payroll`; missing *instructorPayRate*, *classPayLine*, *fitnessCertification*.

### +gymFloor
The building and its equipment: machines with service records, issues reported by members, daily cleaning rounds,
lockers rented by the month, the towel service, and children checked into the kids' club. Users: `gym`.
- equipment and service records — list report — has: `common.asset.register`
- issues reported by members — worklist — pattern: worklist
- cleaning rounds — checklist — pattern: checklist
- locker rentals — list report — pattern: list report
- kids' club check-in and out — mobile task — pattern: mobile task

Models: `common.asset`; missing *equipmentIssue*, *cleaningRound*, *lockerRental*, *kidsClubCheckIn*.

### +partyBookings
Birthday and group parties: party packages with guest counts, room and lane or attraction time, food and cake, the
deposit and the balance, the party host assigned, add-ons on the day, and field trips and corporate groups. Users:
`familyEntertainmentCenter`, `bowlingCenter`.
- party packages — list report — has: `business.pricing.priceListGrid`
- book a party (public) — wizard — has: `universal.screen.booking`
- party rooms by hour — calendar — pattern: calendar
- party sheet (guests, food, host, add-ons) — object page — pattern: object page
- deposits and balances due — worklist — pattern: worklist
- groups, field trips and corporate events — list report — pattern: list report

Models: `business.appointment`, `business.order`; missing *partyPackage*, *partyBooking*, *partyHost*,
*partyAddOn*.

### +playWaivers
Waivers for play at your own risk: signed online or at a kiosk before arrival, adults signing for their minors, the
waiver found at check-in by name or phone, renewals each year, and the waivers kept for the limitation period. Users:
`familyEntertainmentCenter`.
- sign a waiver (kiosk or online) — wizard — has: `universal.composed.wizard`
- adult and minors on one waiver — object page — pattern: object page
- waiver lookup at check-in — mobile task — pattern: mobile task
- expired waivers — worklist — pattern: worklist
- waivers by date — list report — pattern: list report

Models: `common.agreement`; missing *playWaiver*, *waiverMinor* (sensitive), *waiverCheck*.

### +gameCards
The game card and prize counter: cards loaded with credits and bonus value, play by game, redemption tickets on the
card, prizes at the counter with ticket prices and stock, game meter reads and service, and payout percentage by game.
Users: `familyEntertainmentCenter`, `bowlingCenter`.
- card load and balance — transaction entry — pattern: transaction entry
- prize counter redemption — transaction entry — pattern: transaction entry
- prizes and ticket prices — list report — has: `business.inventory.stockList`
- game meters and service — list report — has: `common.asset.register`
- earnings and payout by game — analytical list — pattern: analytical list

Models: `business.inventory`, `common.asset`; missing *gameCard*, *cardLoad*, *ticketBalance*, *prizeRedemption*,
*gameMeterRead*.

### +attractionOps
Running the attractions: trampoline courts, go-karts, laser tag arenas, escape rooms and mini golf with their capacity
per session, the daily safety inspection before opening as state amusement ride laws require, escape room resets
between games, and injury reports. Users: `familyEntertainmentCenter`.
- sessions and capacity by attraction — calendar — pattern: calendar
- daily safety inspection — checklist — pattern: checklist
- escape room reset between games — checklist — pattern: checklist
- injury reports — worklist — pattern: worklist
- attraction downtime and repairs — list report — has: `common.asset.assetHistory`

Models: `common.asset`, `business.appointment` (`resource`); missing *attraction*, *attractionSession*,
*rideInspection*, *roomReset*, *injuryReport* (sensitive).

### +laneDesk
The control desk: lanes assigned to open play by the game or the hour, timers and lane status, shoe rental by size,
bumpers and ramps, lane reservations, and lane use by hour and day. Users: `bowlingCenter`.
- lane board with status and timers — overview — pattern: overview
- assign lanes by game or hour — transaction entry — pattern: transaction entry
- shoe rental by size — transaction entry — pattern: transaction entry
- lane reservations — calendar — pattern: calendar
- lane use by hour and day — analytical list — pattern: analytical list

Models: `business.appointment` (`resource`), `business.inventory`; missing *lane*, *laneSession*, *shoeRental*.

### +bowlingLeagues
The league secretary's work: weekly scores imported from the scoring system, averages and handicaps, the prize fund
with its weekly dues and payout, USBC sanctioning and member fees, lineage owed to the center, and bowlers' awards.
Users: `bowlingCenter`.
- weekly scores from the scoring system — list report — missing
- averages and handicaps — report — pattern: report
- prize fund dues and payout — transaction entry — pattern: transaction entry
- USBC sanctioning and member fees — list report — pattern: list report
- lineage owed by league — report — pattern: report

Models: `business.payment`; missing *bowlerAverage*, *handicapRule*, *prizeFund*, *lineageCharge*, *sanctionMember*.

### +laneMaintenance
Lanes and pinsetters: the oil pattern applied each day, the lane machine's runs, pinsetter calls and repairs by lane,
parts stocked, and the resurfacing schedule. Users: `bowlingCenter`.
- oil pattern by day and lane — calendar — pattern: calendar
- pinsetter calls by lane — worklist — pattern: worklist
- pinsetter repairs and parts — list report — has: `common.asset.assetHistory`
- parts stocked — list report — has: `business.inventory.stockList`
- resurfacing schedule — list report — pattern: list report

Models: `common.asset`, `business.inventory`; missing *oilPattern*, *pinsetterCall*, *laneResurface*.

### +proShopDrilling
The pro shop: the bowler's hand measurements and span, balls ordered and drilled to a layout, resurfacing and plug
work, and balls ready for pickup. Users: `bowlingCenter`.
- bowler's hand measurements — object page — pattern: object page
- drilling orders and layouts — kanban — pattern: kanban
- resurfacing and plug work — list report — pattern: list report
- balls ready for pickup — worklist — pattern: worklist

Models: `business.order`; missing *handMeasurement*, *drillLayout*, *ballService*.

## Notes
- A campground or RV park (2026-12-13) checks guests, rigs, pets and rules in `+campGate`, turns over cabins in
  `+campCabins`, keeps seasonal campers, carts, winter storage and electric billing in `+seasonalSites`, runs the
  activity calendar in `+campActivities`, trades sites for hours in `+workampers`, and rents kayaks, bikes and carts
  in `+rentalCounter`, with water and pool checks in LOG.
- A car wash (2026-12-13) sells the wash club with plate reads in `+washClubs`, runs the menu, car counts, chemicals
  and reclaim water in `+washTunnel`, settles damage claims in `+washDamage`, books detailing in `+detailShop`, and
  bills fleets monthly in `+fleetAccounts`.
- A day spa (2026-12-13) takes health intake, contraindications and treatment notes in `+spaIntake`, schedules rooms
  and equipment with sanitation logs in `+spaRooms`, sells spa days, group bookings, membership credits and gift cards
  in `+spaPackages`, and keeps therapist licences, hands-on limits and pay in `+spaTherapists`.
- A pet groomer and boarding kennel (2026-12-13) grooms in `+groomingSalon`, runs daycare playgroups in `+petDaycare`,
  books stays in `+petStays`, records bites and injuries in `+petIncidents`, pays staff in `+petStaffPay`, and serves
  owners in `+petOwnerApp`; the dog walker and pet sitter shares the last four and walks in `+petVisits`.
- A tattoo studio (2026-12-13) keeps releases, ID and minors' consent in `+tattooConsent`, takes custom work from
  consultation to aftercare in `+tattooDesigns`, keeps autoclave, spore test, lot and waste records in
  `+studioSterilization`, and settles artist splits in `+tattooArtistPay`, with jewelry in INV.
- A laundromat (2026-12-13) runs its machines in `+laundryMachines`, counts collections, card balances and refunds in
  `+laundryCollections`, weighs and folds by the pound in `+washFoldStation`, and runs pickup and delivery in
  `+cleanerRoutes` with plans in SUBS.
- A funeral home (2026-12-13) takes first calls and keeps the chain of custody in `+firstCalls`, records embalming
  and formaldehyde monitoring in `+funeralPrepRoom`, runs cremations in `+crematory`, sells preneed and keeps trust
  deposits in `+preneedTrust`, and publishes obituaries and memorials in `+funeralMemorials`.
- A fitness studio and a gym (2026-12-13) share `+gymMembers` for check-in, freezes and cancellations,
  `+personalTraining` for session packs, `+fitnessAssessments` for health screening and progress, and
  `+instructorPay` for class and trainer pay; the gym adds equipment, lockers and the kids' club in `+gymFloor`.
- A family entertainment center (2026-12-13) books parties in `+partyBookings`, keeps waivers with minors in
  `+playWaivers`, runs game cards and the prize counter in `+gameCards`, inspects and runs attractions in
  `+attractionOps`, and fires food orders in `+kitchenDisplay`.
- A bowling center (2026-12-13) runs open play and shoes in `+laneDesk`, keeps averages, handicaps, prize funds and
  sanctioning in `+bowlingLeagues`, oils lanes and fixes pinsetters in `+laneMaintenance`, drills balls in
  `+proShopDrilling`, and shares `+partyBookings` and `+gameCards` with the family entertainment center.
- A dry cleaner (2026-12-13) takes garments in `+garmentIntake`, cleans and assembles in `+cleaningPlant`, runs
  routes and lockers in `+cleanerRoutes`, sews and sends out specialty work in `+alterations`, keeps solvent,
  waste and boiler records in `+cleanerCompliance` with LOG, and handles claims, unclaimed orders and house accounts
  in `+laundryOrders`.
- A regenerative agriculture nonprofit (2026-12-13) is `regenAgNonprofit`: the nonprofit apps, the demonstration
  farm in `+fieldBook` and `+herdBook`, farmers in `+farmerPrograms`, soil and ecology in `+soilMonitoring`,
  regranting and federal rules in `+costShare`, outcomes and credits in `+impactCredits`, and easements, incubator
  plots and earned income in `+landAccess`, with the CSA in SUBS and the farm stand in POS.
- An auto repair shop (2026-12-13) decodes VINs and looks up labor and parts in `+vehicleData`, tracks parts, cores,
  sublets, flagged hours, customer approvals by text, service reminders and comebacks in `+repairOrders`, pays
  technicians flat rate in PEOPLE (the `flatRate` trait), keeps the state repair act record and waste manifests in
  `+shopCompliance` with certifications in LOG, and bills fleets monthly in `+fleetAccounts`.
- A restaurant (2026-12-12) books tables in `+reservations` instead of BOOK, orders by seat and course and splits
  checks in POS (the `tables` trait), sets modifiers and runs food and bar costing in `+recipes`, pools tips and
  reads labour and the flash in `+restaurantOps`, and takes online and delivery-app orders in `+offPremise`.
- A hair salon (2026-12-12) keeps client cards, colour formulas, back bar, commission plans, tip sharing and stylist
  performance in `+salon`, rents chairs in `+boothRental`, books processing time, stylist levels, add-ons and
  rebooking through BOOK (the `salon` trait), and sells packages and memberships in SUBS; the barbershop and nail
  salon add the walk-in queue (the `walkIns` trait).
- A food truck (`foodTruck`) sells from stops (`+truckStops`), books private events and catering through
  `+catering` rather than BOOK's appointments, bills those events on account (so it lacks the `counterSales` trait
  and has `quotes`), and pays staff and tips through PEOPLE (2026-12-12).
- A mobile mechanic (`mobileMechanic`, added 2026-12-12) is the repair shop without the building: FIELD for
  dispatch, routes and payment at the door, BOOK for online booking, and `+repairOrders` for the job; no POS, bays or
  technician board.
- **Placed here from other sectors.** martialArtsSchool (611620) and danceStudio (611610) are sector 61; publicLibrary
  is 519210 (sector 51); parksDepartment and the public bodies sit in 92 only as government units. The sector 61 and 51
  agents should not list them again, or the merge keeps one row.
- **Left to other sectors.** Bakery-cafe (311811, sector 31; reuses +recipes and +kitchenDisplay); locksmith (561622,
  sector 56); event venue and banquet hall (531120, sector 53; reuses +venueEvents and +catering); short-term rental
  manager (531311 or 721199; overlaps the property manager); art gallery (459920, retail; needs a consignment app);
  veterinary clinic (541940, sector 54; reuses +petCare's pet and vaccination models); school district office (611110,
  sector 61; reuses +meetings and +publicRecords with FIN's fund ledger); summer camp (721214, 3,259 establishments;
  reuses +registration and +classes with health forms for minors); county government (reuses this sector's apps plus
  property tax billing); labor union (813930, 12,935; dues check-off, grievances in DESK, DOL OLMS reports; P2 since
  union membership is special-category data); grantmaking foundation (813211, 11,533; the grantmaker side of +grants);
  cemetery and crematory (812220, 4,409; plots and interment rights); ski area (713920, 417).
- **Overlaps with businesses.md.** fullServiceRestaurant, hairSalon, fitnessStudio, smallCharity and autoRepair are its
  restaurant, salon, fitness studio, nonprofit and auto repair. Its "kitchen", "classes", "fundraising, volunteers" and
  "shop floor" apps are this catalog's `+kitchenDisplay` (with `+recipes` split off), `+classes`, `+fundraising`
  `+volunteers` and `+repairOrders`. It lists grants and programs as nonprofit apps; here they are `+grants` and
  `+programs`.
- **Candidates for shared apps.** BOOK needs a walk-in queue screen (barbershop, nail salon, restaurant host stand,
  auto service lane) rather than a separate app. `+registration` and MKT both need a form builder with submissions;
  one model should serve both. `+frontDesk`, `+siteRental` and `+teeSheet` all need a resource-by-time grid; one
  composed component (the design's resource calendar) serves them and `+petCare`'s kennels.
- **Shared missing models across these sectors.** `consent` (waivers) in 12 businesses; `credential` in nearly all
  (food handler cards, cosmetology, funeral director, tattoo artist, coach screening, firefighter certifications);
  `giftCard` or stored value in restaurants, salons, family entertainment and golf; `resource` from
  `business.appointment` for lanes, rooms, sites, kennels and courts.
- **Regulatory warnings for setup** (all unverified beyond the cited pages): food safety under state adoptions of the
  FDA Food Code; liquor licences, dram shop liability and ID checks by state; PCI DSS for all card takers; state
  cosmetology, barbering and body art licensing and sanitation logs; FTC Funeral Rule (General Price List; amendments
  proposed in 2020 and 2022, none adopted in the sources found) and state preneed trust laws; FCRA for coach and
  volunteer background checks; state library patron confidentiality laws; state public records and open meeting laws
  with retention schedules; GASB fund reporting for governments (small towns often keep cash-basis books); HOA records
  access and collection rules by state; automatic renewal laws for memberships and wash clubs.
- **Counts.** QCEW counts private employer establishments covered by unemployment insurance, so congregations
  (largely exempt), nonemployer food trucks, sole stylists and HOAs without staff are undercounted; the other sources
  given beside them are better measures of how many exist.

## Sources
- BLS QCEW 2023 annual averages, United States, all industries:
  [data.bls.gov/cew/data/api/2023/a/area/US000.csv](https://data.bls.gov/cew/data/api/2023/a/area/US000.csv) and
  [722511](https://data.bls.gov/cew/data/api/2023/a/industry/722511.csv).
- Census of Governments 2022: [Census story](https://census.gov/library/stories/2023/08/2022-census-of-governments.html),
  [St. Louis Fed breakdown](https://www.stlouisfed.org/publications/regional-economist/2024/march/local-governments-us-number-type),
  [special districts by function](https://www.census.gov/content/dam/Census/library/visualizations/2023/econ/special-district-governments-by-function.pdf).
- USFA National Fire Department Registry: [summary](https://apps.usfa.fema.gov/registry/summary),
  [2024 summary](https://www.usfa.fema.gov/downloads/pdf/registry-summary-2024.pdf).
- Congregations: [Hartford Institute fast facts](https://hirr.hartfordinternational.edu/?p=40),
  [US Religion Census 2020 overview](https://www.usreligioncensus.org/sites/default/files/2023-10/Intro-NationalOverview-Grammich.pdf).
- Community associations: [FCAR 2023 Statistical Review](https://foundation.caionline.org/wp-content/uploads/2024/01/2023StatsReviewDigital-002.pdf),
  [CAI 2024 release](https://www.caionline.org/condominiums-homeowners-associations-to-see-continued-growth-in-2024/).
- Public libraries: [IMLS Public Libraries Survey](https://www.imls.gov/PLS),
  [FY2013 documentation](https://www.IMLS.gov/sites/default/files/fy2013_pls_data_file_documentation.pdf).
- Funeral Rule: [FTC Funeral Rule](https://www.ftc.gov/funeralrule),
  [Complying with the Funeral Rule](https://ftc.gov/business-guidance/resources/complying-funeral-rule),
  [2022 advance notice](https://www.govinfo.gov/content/pkg/FR-2022-11-02/pdf/2022-23832.pdf).
- Small government accounting: [South Dakota small city guidance](https://legislativeaudit.sd.gov/resources/municipalities/SmallCityGuidance/QuickBooks/Narrative%20on%20QuickBooks%20Records%207-14-2021.docx),
  [gWorks, a vendor](https://www.gworks.com/resource/6-reasons-gworks-is-the-best-choice-for-small-municipal-governments),
  [MIP, a vendor](https://www.mip.com/solutions/government/).
- Vendor feature sets (named for features only): [Gingr](https://www.gingrapp.com/features),
  [Planning Center check-in](https://www.planningcenter.com/use-cases/chms),
  [Breeze check-in](https://breezechms.com/blog/check-in-systems-for-churches),
  [Cloudbeds on G2](https://www.g2.com/products/cloudbeds/features),
  [Campspot](https://software.campspot.com/campground-management-system/),
  [FareHarbor](https://fareharbor.com/solutions/tours).
- Workspace: [business-blocks.md](../design/business-blocks.md), [businesses.md](businesses.md),
  [apps.md](apps.md), [screens.md](screens.md), [statenet-library.md](../design/statenet-library.md),
  `statenet/seed/4/model`, `statenet/seed/4/component`, `statenet/seed/4/bundle`.
