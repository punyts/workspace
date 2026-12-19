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
| caterer | Off-site caterer and banquet kitchen | 722320 | soleProprietor smallBusiness | FIN INV BUY CRM PEOPLE DOCS LOG BOOK +catering +recipes +cateringProduction +cateringStaff | `common.event`, `business.pricing` (quotes), `business.invoice`, `business.inventory`, `common.agreement` | eventOrder (banquet event order), eventOrderLine, headcountChange, depositSchedule, staffingRequest | P0 | 13,639 | 2 |
| resort | Resort: rooms with spa, golf, dining, pools and beaches, rentals and guest activities | 721110 | smallBusiness enterprise | FIN INV BUY POS SHOP CRM PEOPLE BOOK ASSET DOCS LOG MAIL MKT SUBS +frontDesk +kitchenDisplay +catering +spaRooms +spaPackages +spaTherapists +teeSheet +rentalCounter +resortActivities | `industry.hospitality.room`, `industry.hospitality.stay`, `industry.hospitality.reservation`, `industry.hospitality.dining`, `business.pricing`, `common.asset` | ratePlan, rateCalendar (inventory by night), guestProfile, groupBlock, activity, activitySession, spotBooking, guestItinerary | P2 | counted with hotels and motels (721110) | 2 |
| hotel | Independent hotel or motel | 721110 | smallBusiness enterprise | FIN INV BUY POS CRM PEOPLE ASSET LOG MAIL +frontDesk +kitchenDisplay +catering | `industry.hospitality.room`, `industry.hospitality.stay`, `industry.hospitality.reservation`, `business.pricing`, `common.asset` | ratePlan, rateCalendar (inventory by night), channelBooking, guestProfile, groupBlock, nightAudit, lostItem | P1 | 61,273 (hotels and motels) | 2 |
| bedAndBreakfast | Bed and breakfast inn, guesthouse, hostel | 721191 | soleProprietor smallBusiness | FIN CRM BOOK MAIL MKT +frontDesk +recipes | `industry.hospitality.room`, `industry.hospitality.stay`, `industry.hospitality.reservation` | ratePlan, channelBooking, guestProfile, bed (for hostel dorms), dietaryNote | P1 | 2,454 | 2 |
| campgroundRvPark | Campground, RV park, cabin resort | 721211 | soleProprietor smallBusiness | FIN INV POS CRM BOOK PEOPLE ASSET DOCS LOG MKT +siteRental +rentalCounter +campGate +campCabins +seasonalSites +campActivities +workampers | `industry.hospitality.reservation`, `industry.realEstate.property` (sites as units), `common.place`, `industry.retail.pointOfSale` | site (hookups, length, pets), seasonalContract, meterReading, siteRule | P0 | 5,529 | 2 |
| fitnessStudio | Fitness, yoga, pilates, barre or cycling studio | 713940 | soleProprietor smallBusiness enterprise | FIN POS CRM PEOPLE BOOK DOCS SUBS MKT INV +classes +gymMembers +personalTraining +fitnessAssessments +studioStaff | `business.subscription`, `common.membership`, `industry.retail.pointOfSale`, `business.customerRelationship` | classType, classSession, classBooking, classPack, checkIn, consent (waiver), appointment | P0 | 44,125 (with gyms) | 1 |
| gym | Membership gym or health club | 713940 | smallBusiness enterprise | FIN POS CRM PEOPLE BOOK DOCS SUBS ASSET MKT INV LOG +classes +gymMembers +personalTraining +fitnessAssessments +studioStaff +gymFloor | as fitnessStudio, plus `common.asset` | as fitnessStudio, plus accessCard, accessEvent, freeze, guestPass | P0 | in 713940 | 2 |
| martialArtsSchool | Martial arts school | 611620 | soleProprietor smallBusiness | FIN POS CRM BOOK DOCS SUBS MKT PEOPLE INV +classes +registration +studentProgress +studioStaff +gymMembers +playWaivers | `business.subscription`, `industry.education.enrolment`, `industry.education.student` (with guardian) | rank, rankAward (belt test), classSession, classBooking, consent | P1 (minors) | unverified (611620 not fetched) | 2 |
| danceStudio | Dance school with recitals | 611610 | soleProprietor smallBusiness | FIN POS CRM DOCS SUBS MKT +classes +registration +ticketing +productions | `industry.education.course`, `industry.education.enrolment`, `industry.education.student`, `business.subscription` | classSession, tuitionPlan, costume, costumeOrder, recitalRole | P1 (minors) | unverified (611610 not fetched) | 2 |
| golfCourse | Golf course or country club | 713910 | smallBusiness enterprise | FIN INV POS CRM PEOPLE SUBS ASSET +teeSheet +kitchenDisplay +catering +leagues +classes | `business.subscription`, `common.membership`, `industry.retail.pointOfSale`, `industry.hospitality.dining`, `common.asset` | teeTime, teeTimePlayer, round, handicapIndex (link only), memberAccount (house charge), cart | P0 | 11,077 | 3 |
| bowlingCenter | Bowling center | 713950 | smallBusiness | FIN INV POS CRM PEOPLE BOOK ASSET MKT LOG SUBS +leagues +kitchenDisplay +laneDesk +bowlingLeagues +laneMaintenance +partyBookings +gameCards +proShopDrilling | `industry.retail.pointOfSale`, `industry.hospitality.dining`, `common.asset` | lane (resource), partyPackage, league, team, score | P0 | 3,433 | 3 |
| familyEntertainmentCenter | Escape room, trampoline park, arcade, laser tag, mini golf | 713120 713990 | soleProprietor smallBusiness | FIN INV POS CRM PEOPLE BOOK DOCS SUBS MKT LOG ASSET +ticketing +kitchenDisplay +partyBookings +playWaivers +gameCards +attractionOps | `industry.retail.pointOfSale`, `business.subscription`, `common.event` | partyPackage, timedAdmission, consent (waiver with minors), gameCard (stored value), resource | P1 (waivers for minors) | 2,751 arcades; 24,295 all other amusement | 2 |
| theaterCompany | Theater, dance or music company (performing arts) | 711110 711120 711130 | nonProfit smallBusiness | FIN CRM PEOPLE DOCS SUBS MKT MAIL +ticketing +productions +fundraising +volunteers +grants | `business.fundraising`, `business.accounting` (fund), `business.subscription` (season subscriptions), `common.event`, `common.agreement` | production, performance, seatMap, castMember, rehearsal, contract rider, grant | P1 (donors) | 4,038 theater; 1,440 dance; 5,907 music groups | 2 |
| musicVenue | Music venue or club that books acts | 711310 | soleProprietor smallBusiness | FIN INV POS PEOPLE DOCS MKT CRM BUY LOG +ticketing +venueEvents +kitchenDisplay +restaurantOps +restrictedSales +venueMerch | `common.event`, `common.agreement`, `industry.retail.pointOfSale`, `business.payment` (payouts) | hold, offer, deal (guarantee, door split), settlement, advanceSheet | P0 | 4,615 (promoters with facilities) | 2 |
| eventOrganizer | Festival, fair, conference or event organizer | 711320 | soleProprietor smallBusiness nonProfit | FIN CRM PEOPLE DOCS MKT MAIL +ticketing +venueEvents +volunteers +registration | `common.event`, `common.agreement`, `common.place` (site maps), `business.marketing` | vendorBooth, vendorApplication, sponsorship, runOfShow, volunteerShift | P0 | 6,230 (promoters without facilities) | 2 |
| museum | Museum, historical site, nature center | 712110 712120 | nonProfit government | FIN POS SHOP CRM PEOPLE SUBS MKT +ticketing +collections +fundraising +volunteers +grants +classes | `business.fundraising`, `business.subscription` (members), `common.membership`, `industry.retail.pointOfSale`, `common.media` | collectionObject, objectLocation, loan, conditionReport, deaccession, timedEntrySlot, grant | P1 (donors) | 5,192 museums; 681 historical sites | 3 |
| sportsClub | Youth or adult amateur sports club or league | 713990 711211 | nonProfit smallBusiness | FIN CRM DOCS SUBS MAIL +registration +leagues +volunteers +fundraising +ticketing | `common.membership`, `business.subscription`, `common.event`, `industry.education.student` (guardian) | team, season, fixture, standing, rosterSpot, backgroundCheck (link), credential (coach) | P1 (minors; background checks under FCRA) | 3,473 sports teams; amateur clubs unverified | 2 |
| marina | Marina, boat storage and service yard | 713930 | smallBusiness | FIN INV POS CRM PEOPLE ASSET +siteRental +repairOrders | `industry.realEstate.property`, `industry.realEstate.lease`, `industry.retail.pointOfSale`, `common.asset` | slip, vessel, seasonalContract, meterReading (shore power), launchRequest, insuranceCertificate | P0 | 4,035 | 3 |
| hairSalon | Hair or beauty salon | 812112 | soleProprietor smallBusiness enterprise | FIN INV POS CRM PEOPLE BOOK LOG MKT DOCS SUBS +salon +boothRental +salonStateBoard | `industry.retail.pointOfSale`, `industry.retail.loyalty`, `business.product`, `business.inventory`, `business.payroll`, `common.agreement` | appointment, serviceOffering, commissionPlan, tipShare, clientFormula, boothRental, giftCard, credential | P0 | 77,602 | 1 |
| barbershop | Barbershop, walk-in first | 812111 | soleProprietor smallBusiness | FIN POS CRM PEOPLE BOOK LOG MKT INV SUBS +salon +boothRental +salonStateBoard | as hairSalon | as hairSalon, plus walkInQueueEntry | P0 | 7,728 | 1 |
| nailSalon | Nail salon | 812113 | soleProprietor smallBusiness | FIN INV POS CRM PEOPLE BOOK LOG MKT +salon +boothRental +salonStateBoard | as hairSalon | as hairSalon, plus pedicureTubLog (checklistRun), credential | P0 | 32,997 | 1 |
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
| membershipAssociation | Trade, professional, civic or fraternal association | 813910 813920 813410 | nonProfit | FIN CRM DOCS SUBS MKT MAIL PEOPLE +registration +meetings +fundraising +associationChapters +memberCertifications +conferenceExhibits +associationElections | `business.subscription` (dues), `common.membership`, `common.event`, `business.marketing`, `common.document` | duesTier, chapter, continuingEducationCredit, committee, election, ballot | P1 | 21,395 business; 11,660 professional; 27,666 civic and social | 2 |
| communityAssociation | Homeowners, condominium or cooperative association | 813990 | nonProfit | FIN DOCS MAIL BOOK DESK BUY ASSET +communityAssociation +meetings +associationCollections +associationResales +associationElections | `industry.realEstate.property` (units), `business.accounting` (fund: operating and reserve), `business.budget`, `business.invoice`, `common.document` | ownerAccount, assessment, assessmentSchedule, violation, architecturalRequest, reserveStudyItem, amenity (resource) | P1 | 367,000 to 370,000 associations (FCAR 2024); 15,496 employer establishments in 813990 (QCEW) | 2 |
| smallMunicipality | Town, village, city or township government | 921110 921120 921190 | government | FIN BUY PEOPLE DESK ASSET DOCS MAIL +permits +licensing +serviceRequests +publicRecords +meetings +meterBilling +grants | `industry.publicSector` (all four), `business.budget` (appropriation, encumbrance), `business.accounting` (fund), `common.asset`, `common.document` | ordinance, recordsRequest, retentionSchedule, agendaItem, motion, vote, taxParcel (link), receiptBatch | P2 (public records law, retention, audit trail) | 90,837 local governments (2022); municipalities and townships unverified | 3 |
| specialDistrict | Water, sewer, utility or other special district | 921190 (221310 when it runs the utility) | government | FIN BUY PEOPLE ASSET DESK FIELD +meterBilling +meetings +publicRecords +serviceRequests +grants +treatmentPlant +waterQuality +distributionMains +leadServiceLines | `business.accounting` (fund), `business.budget`, `common.asset`, `industry.publicSector.caseManagement` | serviceAccount, serviceAddress, meter, meterRead, rateSchedule, utilityBill, shutoffNotice, backflowTest | P2 | 39,555 special districts (2022) | 3 |
| publicLibrary | Public library system | 519210 | government nonProfit | FIN BUY PEOPLE MAIL +circulation +classes +volunteers +fundraising +meetings +publicRecords | `common.media`, `universal.collection`, `common.event`, `common.membership` | bibliographicRecord (link to MARC source), itemCopy, patron, loan, hold, fine, programSession, roomBooking | P1 (patron records are confidential by state law) | about 9,000 systems and 17,000 outlets (IMLS; 9,290 in FY2013) | 3 |
| parksDepartment | Parks and recreation department | 924120 (government; programs as 713990) | government | FIN POS PEOPLE BOOK DOCS ASSET MAIL +registration +classes +leagues +ticketing | `common.place`, `common.asset`, `common.event`, `industry.education.enrolment`, `industry.realEstate.maintenance` | facilityRental (pavilion, field), activitySession, waitlistEntry, scholarship, fieldClosure | P1 (minors) | unverified | 3 |
| volunteerFireDepartment | Volunteer or combination fire department | 922160 | government nonProfit | FIN PEOPLE ASSET LOG DOCS +incidents +volunteers +fundraising +grants +meetings | `common.asset` (apparatus, gear), `business.humanResources`, `common.event`, `business.fundraising` | incident, incidentUnit, responderAttendance, trainingRecord, credential, apparatusCheck, scbaTest, hydrant | P2 (P4 if EMS patient care reports are kept) | 27,126 registered departments, 69.8% volunteer and 15.5% mostly volunteer (USFA registry) | 3 |
| amusementPark | Amusement park, theme park or water park | 713110 | smallBusiness enterprise | FIN INV BUY POS SHOP CRM PEOPLE ASSET DOCS LOG MKT SUBS +ticketing +kitchenDisplay +gameCards +partyBookings +seasonPasses +rideOps +lifeguards +parkGuestServices +seasonalStaff | `industry.retail.pointOfSale`, `business.subscription` (season passes), `common.asset`, `common.event`, `industry.hospitality.dining` | seasonPass, datedTicket, ride, rideInspection, lifeguardRotation, rescueReport, lostChild, seasonalHire | P1 (state amusement ride inspection laws; injury reports; minors among seasonal staff) | unverified (713110) | 2 |
| skiResort | Ski area or ski resort with lifts, ski school and rentals | 713920 | smallBusiness enterprise | FIN INV BUY POS SHOP CRM PEOPLE ASSET DOCS LOG MKT SUBS +seasonPasses +rentalCounter +kitchenDisplay +frontDesk +liftOps +slopeOps +skiPatrol +skiSchool +seasonalStaff | `business.subscription` (season passes), `industry.retail.pointOfSale`, `common.asset`, `common.place` (trail map), `industry.hospitality.room` | liftTicket, lift, liftInspection, trailStatus, groomingPlan, snowmakingRun, patrolIncident, skiLesson, seasonalHire | P1 (ropeway inspections under ANSI B77 and state tramway boards; injury reports; minors in ski school) | unverified (713920) | 3 |
| casino | Casino or card room (casino hotels add +frontDesk) | 713210 721120 | smallBusiness enterprise | FIN INV BUY POS CRM PEOPLE ASSET DOCS LOG MKT +kitchenDisplay +casinoCage +gamingFloor +playerClub +casinoCompliance | `industry.retail.pointOfSale`, `common.asset` (slot machines, tables), `business.payment`, `business.customerRelationship`, `industry.hospitality.dining` | cageTransaction, fill, credit, dropCount, slotMeterRead, jackpotPayout, playerAccount, comp, selfExclusion, currencyTransactionReport | P2 (Title 31 CTR and SAR, W-2G with SSN, state gaming commission licences and surveillance records) | unverified (713210) | 3 |
| movieTheater | Movie theater or drive-in | 512131 512132 | smallBusiness enterprise | FIN INV BUY POS SHOP CRM PEOPLE ASSET LOG MKT SUBS +ticketing +kitchenDisplay +partyBookings +filmBooking +showtimes +projectionBooth | `industry.retail.pointOfSale`, `common.event`, `business.subscription` (movie clubs), `business.inventory`, `common.agreement` | filmBooking, filmTerms, filmRentSettlement, showtime, screen, contentKey, projectionCheck | P0 | unverified (512131) | 2 |
| zooAquarium | Zoo, aquarium or wildlife park | 712130 712190 | nonProfit government smallBusiness | FIN INV BUY POS SHOP CRM PEOPLE ASSET DOCS LOG MKT SUBS MAIL +ticketing +fundraising +volunteers +grants +classes +partyBookings +kitchenDisplay +zooHusbandry +animalCollection +aquariumLifeSupport +keeperSafety | `business.fundraising`, `business.subscription` (members), `common.membership`, `industry.retail.pointOfSale`, `industry.agriculture.livestock` (as a start for animal records), `science.taxon` | specimen, animalTransaction, wildlifePermit, keeperReport, diet, enrichmentRecord, lifeSupportSystem, waterTest, dangerousAnimalDrill | P1 (USDA Animal Welfare Act licence, CITES and USFWS permits, donors) | unverified (712130) | 3 |
| summerCamp | Summer camp, day or overnight | 721214 | nonProfit smallBusiness | FIN POS CRM PEOPLE BOOK DOCS LOG MKT MAIL +registration +studentHealth +fundraising +seasonalStaff +camperBunks +campDays +campParentPortal +campSafety | `industry.education.student` (with guardian), `industry.education.enrolment`, `common.event`, `business.payment` | camperSession, bunkAssignment, buddyRequest, activityPeriod, campStoreAccount, swimTest, campIncident, seasonalHire | P1 (minors, health forms and medications, staff background checks) | unverified (721214) | 2 |
| parkingOperator | Parking lot, garage and valet operator | 812930 | smallBusiness enterprise | FIN POS CRM PEOPLE ASSET FIELD LOG SUBS MKT +parkingFacilities +parkingPermits +parkingEnforcement +valetStand +parkingOwnerReports | `common.place`, `common.asset` (gates, pay stations), `business.subscription` (monthly parkers), `industry.retail.pointOfSale`, `common.agreement` | parkingFacility, parkingRate, parkingSession, monthlyPermit, accessCredential, citation, valetTicket, damageClaim, managementAgreement | P1 (licence plate reads are personal data in some states) | unverified (812930) | 2 |
| animalShelter | Animal shelter, humane society or rescue | 813312 812910 | nonProfit government | FIN INV POS CRM PEOPLE DOCS LOG MKT MAIL +fundraising +volunteers +grants +shelterIntake +shelterAnimals +petAdoptions +fosterNetwork +shelterMedical | `business.fundraising`, `personal.pets` (as a start), `common.agreement` (adoption contract), `business.inventory` | shelterAnimal, intakeRecord, strayHold, kennelAssignment, behaviorNote, adoptionApplication, adoptionContract, fosterPlacement, shelterTreatment | P1 (adopter and finder data; controlled drugs under DEA registration) | unverified (part of 813312) | 2 |
| cemetery | Cemetery, mausoleum or columbarium | 812220 | nonProfit smallBusiness government | FIN INV CRM PEOPLE DOCS ASSET LOG MKT +preneedTrust +funeralMemorials +cemeteryPlots +interments +perpetualCare +cemeteryMonuments | `common.place` (sections and plots), `common.agreement`, `common.document`, `business.accounting` (fund), `business.invoice` | plot, intermentRight, deed, interment, burialPermit, perpetualCareDeposit, foundationOrder, monumentPermit | P1 (perpetual care trust under state law, burial permits, decedent records) | unverified (812220) | 3 |
| laborUnion | Labor union local | 813930 | nonProfit | FIN CRM PEOPLE DOCS MAIL MKT +meetings +unionMembers +unionGrievances +contractBargaining +unionReporting | `common.membership`, `business.subscription` (dues), `common.agreement` (collective agreement), `common.event`, `business.accounting` | unionMember, duesCheckoff, initiationFee, grievance, grievanceStep, arbitration, bargainingProposal, officerElection, laborReport | P2 (union membership is special-category data in the EU; LMRDA reports; SSN on dues records) | unverified (813930) | 3 |
| politicalCampaign | Political campaign, PAC or party committee | 813940 | nonProfit | FIN CRM PEOPLE DOCS MKT MAIL +volunteers +campaignContributions +campaignFinanceReports +voterContact +gotvOps | `business.fundraising` (as a start), `business.marketing`, `common.event`, `common.party` | contribution, contributionLimit, contributorEmployer, expenditure, financeReport, voterRecord, walkList, contactAttempt, pollWatcher | P2 (FEC and state campaign finance law; voter file use limits; political opinions are special-category data in the EU) | unverified (813940) | 3 |
| talentAgency | Talent agency or artist management | 711410 | soleProprietor smallBusiness | FIN CRM PEOPLE DOCS MAIL MKT +talentRoster +castingSubmissions +talentBookings +talentTrust | `common.party`, `common.media` (headshots, reels), `common.agreement`, `business.payment` (payouts), `common.event` | talentClient, castingBreakdown, submission, audition, booking, dealMemo, commission, clientTrustLedger, workPermit | P1 (state talent agency licences, client trust funds, minors' work permits and Coogan accounts) | unverified (711410) | 3 |
| climbingGym | Climbing or bouldering gym | 713940 | smallBusiness | FIN POS CRM PEOPLE BOOK DOCS SUBS MKT INV LOG +gymMembers +classes +studioStaff +playWaivers +partyBookings +rentalCounter +routeSetting +belayChecks +wallSafety | as gym, plus `common.consent` (waivers) | wall, route, routeGrade, settingSession, belayCertification, autoBelayInspection, ropeLog, injuryReport | P1 (waivers with minors) | in 713940 | 3 |
| shoeWatchRepair | Shoe, leather goods and watch repair shop | 811430 811490 | soleProprietor smallBusiness | FIN INV BUY POS CRM +repairTicket +shoeRepairBench +watchService +unclaimedItems | `business.product`, `business.inventory`, `business.workEffort`, `business.order` | shoeRepairJob, watchServiceJob, movementCaliber, waterTest, unclaimedItem | P0 | unverified (811430) | 3 |
| creatorBusiness | Independent creator or influencer business: videos, streams, podcasts and posts paid by brand deals, platform payouts, merch and fan memberships | 711510 516210 | soleProprietor smallBusiness | FIN CRM DOCS MKT MAIL SHOP SUBS INV PEOPLE +mediaClearances +brandDeals +creatorCalendar +creatorPayouts +merchDrops +fanMemberships | `common.media`, `common.agreement`, `business.marketing`, `business.payment`, `business.subscription`, `business.product` | brandDeal, sponsoredDeliverable, usageRight, contentPiece, platformPayout, merchDrop, fanTier, memberPerk | P1 (FTC endorsement disclosure on every paid post; 1099 income from many platforms; COPPA for content aimed at children) | unverified (711510) | 2 |
| weddingVenue | Wedding and event venue: barn, estate, garden or banquet hall rented by the date with packages, in-house or preferred catering and day-of coordination | 531120 722320 | soleProprietor smallBusiness | FIN CRM BOOK DOCS PEOPLE INV POS MAIL MKT LOG ASSET +catering +cateringStaff +eventVendors +restrictedSales +venueDateHolds +venuePackages +venueDayOf +venueBarPackages | `common.event`, `common.place`, `common.agreement`, `business.pricing`, `business.invoice`, `business.inventory` | dateHold, venueTour, venueContract, venuePaymentSchedule, venuePackage, foodBeverageMinimum, dayOfTimeline, floorLayout, barTally | P1 (liquor licence and server cards; assembly occupancy and fire permits; deposits held as unearned revenue) | unverified (in 531120 and 722320) | 2 |
| ghostKitchen | Ghost kitchen or commissary kitchen: virtual brands sold only through delivery apps, and shared kitchen space rented by the hour to food trucks, caterers and food makers | 722513 311999 | soleProprietor smallBusiness | FIN INV BUY PEOPLE LOG MKT DOCS BOOK +kitchenDisplay +recipes +offPremise +restaurantOps +foodSafety +virtualBrands +deliveryPlatforms +kitchenRentals +kitchenMembers | `industry.hospitality.dining`, `business.order`, `business.inventory`, `business.invoice`, `common.agreement`, `common.place` | virtualBrand, brandMenu, platformListing, deliveryPayout, payoutAdjustment, kitchenStation, stationBooking, kitchenMember, storageLocker, memberPermit (sensitive: licence numbers) | P1 (the facility's health permit and each member's licence; food handler cards; delivery platform terms) | unverified | 2 |
| foodHall | Food hall operator: chef stalls under vendor leases with percentage rent, shared seating, dish return and a bar the operator runs | 531120 722410 | smallBusiness enterprise | FIN POS CRM PEOPLE ASSET DOCS LOG MKT BUY INV +commercialLeasing +restaurantOps +recipes +kitchenDisplay +offPremise +restrictedSales +hallVendors +hallSalesSettlement +hallCommons +hallPopups | `industry.realEstate.lease`, `industry.retail.pointOfSale`, `industry.hospitality.dining`, `common.place`, `common.agreement` | hallStall, vendorLicence, percentageRentRate, stallSales, vendorSettlement, commonAreaTask, dishReturn, popupResidency | P1 (liquor licence over shared seating; health permit per stall; sales tax collected for vendors) | unverified | 3 |
| outfitter | Hunting and fishing guide or outfitter: guided hunts, fishing and float trips with camps, gear, the client's licences and the harvest | 713990 487210 | soleProprietor smallBusiness | FIN CRM BOOK PEOPLE ASSET DOCS LOG INV MKT +playWaivers +rentalCounter +huntFishLicences +guidedTrips +guideLicensing +harvestRecords +huntCamps +guideDayPay | `common.event`, `common.asset`, `common.consent`, `industry.publicSector.license`, `business.invoice` | guidedTrip, tripClient, tagDraw, outfitterLicence, guideLicence, clientUseDays, harvestRecord, huntCamp, packAnimal, guideDay | P2 (state outfitter and guide licences; Forest Service and BLM special-use permits with client-day fees; game laws and harvest reporting; Coast Guard captain licence on boats) | unverified | 3 |
| minorLeagueTeam | Minor league or semi-pro sports team: home games in a leased ballpark or arena, tickets, sponsors, player contracts and game day | 711211 | smallBusiness | FIN INV BUY POS SHOP CRM PEOPLE ASSET DOCS LOG MKT SUBS +ticketing +kitchenDisplay +partyBookings +seasonalStaff +restrictedSales +teamSponsors +groupTicketSales +playerRoster +gameDayOps | `common.event`, `common.agreement`, `business.customerRelationship`, `business.subscription`, `industry.retail.pointOfSale` | sponsorAgreement, sponsorAsset, proofOfPerformance, groupOuting, ticketRep, playerContract, perDiem, hostFamily, gameDayScript, promotionNight | P1 (league rules on contracts and rosters; liquor licence at the ballpark; minors among game-day staff) | unverified (711211) | 3 |
| linenSupply | Linen and uniform supply: rented uniforms, mats, towels and restaurant and healthcare linens picked up soiled and delivered clean on weekly routes | 812332 | smallBusiness enterprise | FIN CRM PEOPLE ASSET FIELD LOG INV BUY DOCS +fleetCompliance +linenRoutes +garmentTracking +linenContracts +linenPlant | `common.asset`, `common.agreement`, `business.inventory`, `business.invoice`, `business.shipment` | routeStop, parLevel, soilPickup, cleanDelivery, trackedGarment, wearer, linenContract, lostGarmentCharge, washFormula, plantPoundage | P1 (OSHA bloodborne pathogens for healthcare linen; wastewater discharge permit; DOT rules for route trucks) | unverified (812332) | 3 |
| dogTrainer | Dog trainer: private lessons, group classes, board-and-train and behaviour cases | 812910 | soleProprietor smallBusiness | FIN CRM BOOK SUBS DOCS MKT PEOPLE +petCare +classes +petStays +petIncidents +petStaffPay +petOwnerApp +playWaivers +trainingPrograms +boardAndTrain +behaviorCases | `personal.pets`, `business.subscription`, `business.appointment`, `common.consent` | trainingPackage, behaviorIntake, trainingPlan, sessionNote, trainingVideo, boardTrainLog, behaviorCase, biteHistory | P0 (no licence in most states; bite records shared with vets) | in 812910 | 3 |
| petCrematory | Crematory and pet cremation service: a trade crematory cremating for partner funeral homes, and communal, partitioned and private pet cremation for vet clinics and owners, with urns and remains returned | 812220 | soleProprietor smallBusiness | FIN CRM PEOPLE DOCS LOG ASSET FIELD INV SHOP MKT +crematory +cremationCustody +petCremationOrders +vetPartnerPickups +remainsReturn | `common.agreement`, `common.party`, `personal.pets`, `business.order`, `business.invoice` | custodyEvent, cremationTag, coolerBay, petCremationCase, cremationBatch, partnerAccount, partnerPickup, keepsakeOrder, remainsReturn | P1 (state crematory licence and operator certification; next-of-kin authorization and waiting periods for human cases; air permit for each retort; a few states set pet cremation disclosure rules) | unverified (812220) | 3 |
| workingBand | Working band, DJ or entertainment act: wedding, corporate and club gigs, set lists, riders, members' splits and gear | 711130 711190 | soleProprietor smallBusiness | FIN CRM BOOK DOCS MKT MAIL ASSET INV +gigBookings +setLists +stageRiders +bandSplits +bandGear +merchDrops | `common.event`, `common.agreement`, `common.asset`, `business.payment`, `common.document` | gigInquiry, gigQuote, gigContract, song, setList, clientSongRequest, stagePlot, inputChannel, rider, gigSettlement, memberSplit, subPlayer, gearItem, loadList | P0 (no licence; venues pay performance rights; 1099s to members and subs paid as contractors) | unverified (711130, 711190) | 3 |
| vacationClub | Timeshare or vacation club: deeded weeks or points sold to owners, owner reservations at its resorts, annual maintenance fees and exchanges | 721110 531390 | smallBusiness enterprise | FIN CRM PEOPLE DOCS MAIL MKT ASSET LOG POS INV +frontDesk +associationCollections +timeshareSales +clubPoints +ownerReservations +maintenanceFees +clubExchanges | `industry.hospitality.reservation`, `industry.hospitality.room`, `common.agreement`, `business.invoice`, `business.subscription` | salesTour, timesharePurchase, rescissionPeriod, ownerContract, pointAllotment, useYear, pointChart, pointBanking, ownerReservation, guestCertificate, resortBudget, maintenanceFee, specialAssessment, exchangeDeposit, exchangeRequest | P2 (state timeshare acts: public offering statement, rescission period and licensed sales agents; telemarketing rules for tour marketing; owners' association assessments and liens) | unverified (721110, 531390) | 3 |
| esportsTeam | Esports organization | 711211 | smallBusiness | FIN CRM PEOPLE DOCS MKT +esports | `common.agreement`, `common.event` | scrim, sponsorDeliverable | P0 | not looked up | 3 |
| shootingRange | Indoor shooting range | 713990 | smallBusiness | FIN INV POS CRM PEOPLE BOOK DOCS +rangeLanes | `industry.retail.pointOfSale`, `common.asset` | laneBooking, leadSample | P1 | not looked up | 3 |
| iceRink | Ice rink | 713940 | smallBusiness government | FIN INV POS CRM PEOPLE BOOK ASSET +classes +leagues +iceTime | `common.asset`, `business.appointment` | iceSlot, resurfacing | P0 | not looked up | 3 |
| motorsportsTrack | Motorsports racetrack | 711212 | smallBusiness | FIN INV POS CRM PEOPLE DOCS +ticketing +raceEvents | `common.event` | raceEntry, techCheck, lap | P0 | not looked up | 3 |
| contractFoodService | Contract food service for cafeterias | 722310 | smallBusiness enterprise | FIN INV BUY PEOPLE LOG +recipes +contractDining | `business.inventory`, `common.agreement` | menuCycle, mealCount | P0 | not looked up | 2 |
| mobileBar | Mobile bar and bartending service | 722410 | soleProprietor | FIN CRM BOOK DOCS +mobileBarEvents | `common.event`, `business.pricing` | barPackage | P0 | not looked up | 3 |
| privateClub | Private social club | 813410 | nonProfit | FIN POS CRM PEOPLE SUBS MAIL +kitchenDisplay +clubHouse | `common.membership`, `business.subscription` | memberMinimum, guestPass | P0 | not looked up | 3 |
| transitAgency | Small transit agency | 485113 | government | FIN BUY PEOPLE ASSET DOCS +transitOps | `common.asset`, `common.place` | route, stop, boarding | P1 | not looked up | 2 |
| housingAuthority | Public housing authority | 925110 | government | FIN PEOPLE DOCS MAIL ASSET +housingAssistance | `industry.realEstate.property`, `common.party` | household, recertification, unitInspection | P3 | not looked up | 2 |
| healthDepartment | County health department | 923120 | government | FIN PEOPLE DOCS MAIL +publicHealth | `industry.publicSector.license`, `common.place` | foodInspection, violation | P3 | not looked up | 2 |
| airportAuthority | Small airport authority | 488119 | government | FIN BUY PEOPLE ASSET DOCS +airportOps | `common.asset`, `common.agreement` | airfieldCheck, hangarLease | P1 | not looked up | 3 |
| conservationDistrict | Soil and water conservation district | 924120 | government | FIN PEOPLE DOCS MAIL +costShare +conservationPractices | `common.place`, `common.agreement` | practice, treeOrder | P0 | not looked up | 3 |
| sportsComplex | Indoor sports complex | 713940 | smallBusiness | FIN POS CRM PEOPLE BOOK SUBS +leagues +registration +courtRentals | `common.asset`, `business.appointment` | courtBooking | P0 | not looked up | 3 |
| golfRange | Golf driving range | 713990 | soleProprietor smallBusiness | FIN POS CRM PEOPLE BOOK SUBS +classes +rangeBays | `industry.retail.pointOfSale` | bay, ballCard | P0 | not looked up | 3 |
| autoGlassShop | Auto glass repair and replacement | 811122 | soleProprietor smallBusiness | FIN INV BUY CRM FIELD BOOK +vehicleData +autoGlass | `business.order`, `industry.insurance.claim` | glassJob, calibration | P0 | not looked up | 2 |
| autoDetailing | Auto detailing | 811192 | soleProprietor smallBusiness | FIN POS CRM BOOK FIELD SUBS +detailing | `business.appointment`, `business.pricing` | detailPackage | P0 | not looked up | 3 |
| smallEngineRepair | Small engine and outdoor power equipment repair | 811310 | soleProprietor smallBusiness | FIN INV BUY POS CRM +repairOrders +smallEngines | `business.inventory` | equipmentUnit | P0 | not looked up | 3 |
| upholsteryShop | Upholstery shop | 811420 | soleProprietor | FIN INV CRM BOOK +upholsteryJobs | `business.order`, `business.pricing` | upholsteryJob | P0 | not looked up | 3 |
| pianoTechnician | Piano tuner and technician | 811490 | soleProprietor | FIN CRM BOOK FIELD +pianoService | `business.appointment` | piano, tuningRecord | P0 | not looked up | 3 |
| tailorAlterations | Tailor and alterations shop | 811490 | soleProprietor | FIN POS CRM BOOK +tailoring | `business.order` | measurement, alteration | P0 | not looked up | 3 |
| weddingOfficiant | Wedding officiant | 812990 | soleProprietor | FIN CRM BOOK DOCS +ceremonies | `common.event`, `common.document` | ceremony, licenseReturn | P0 | not looked up | 3 |
| photoBoothRental | Photo booth rental | 812990 | soleProprietor smallBusiness | FIN CRM BOOK ASSET +photoBooth | `common.event`, `common.asset` | boothEvent, printTemplate | P0 | not looked up | 3 |
| animalControl | Animal control agency | 924120 | government | FIN PEOPLE DOCS FIELD +animalControlCalls | `personal.pets`, `common.place` | call, bite, impound | P1 | not looked up | 3 |
| vfwPost | Veterans post or fraternal lodge | 813410 | nonProfit | FIN POS CRM SUBS MAIL +meetings +lodgeHall | `common.membership` | member, hallRental | P0 | not looked up | 3 |
| escapeRoom | Escape room | 713990 | soleProprietor smallBusiness | FIN POS CRM BOOK MKT +escapeRooms | `business.appointment` | roomSession, hint | P0 | not looked up | 3 |
| trampolinePark | Trampoline park | 713990 | smallBusiness | FIN POS CRM PEOPLE BOOK +jumpSessions | `business.appointment` | jumpSession, waiver | P0 | not looked up | 3 |
| paintballPark | Paintball and airsoft field | 713990 | smallBusiness | FIN INV POS CRM BOOK +fieldGames | `common.asset` | field, rentalKit | P0 | not looked up | 3 |
| dryStackStorage | Dry stack boat storage | 713930 | smallBusiness | FIN CRM ASSET BOOK +siteRental +dryStack | `common.asset` | rack, launchRequest | P0 | not looked up | 3 |
| huntingOutfitter | Hunting outfitter and lodge | 721214 | smallBusiness | FIN CRM PEOPLE BOOK DOCS +hunts | `business.appointment`, `common.compliance` | hunt, harvest | P1 | not looked up | 3 |
| pumpkinPatch | Pumpkin patch and corn maze | 713990 | soleProprietor | FIN POS CRM MKT +fallFestival | `common.event`, `industry.retail.pointOfSale` | ticketSlot | P0 | not looked up | 3 |
| communityTheatre | Community theatre | 711110 | nonProfit | FIN CRM PEOPLE MKT +ticketing +stageProductions | `common.event` | production, castCall | P0 | not looked up | 3 |
| rodeo | Rodeo producer | 711310 | smallBusiness | FIN CRM PEOPLE DOCS +ticketing +rodeoEvents | `common.event` | entry, draw, score | P0 | not looked up | 3 |
| dinerRestaurant | Diner | 722511 | soleProprietor smallBusiness | FIN INV BUY POS PEOPLE +kitchenDisplay +dinerLine | `industry.retail.pointOfSale` | prepItem, specialBoard | P0 | not looked up | 3 |
| pizzaDelivery | Pizza delivery shop | 722513 | smallBusiness | FIN INV POS PEOPLE +kitchenDisplay +pizzaDelivery | `industry.retail.pointOfSale`, `business.shipment` | delivery, driverBank | P0 | not looked up | 2 |
| bakeryCafeWholesale | Bakery café with wholesale | 722515 | smallBusiness | FIN INV POS SHOP +kitchenDisplay +cafeWholesale | `business.order` | wholesaleStanding | P0 | not looked up | 3 |
| barbecueCaterer | Barbecue restaurant and caterer | 722511 | smallBusiness | FIN INV POS PEOPLE BOOK +kitchenDisplay +pitRoom | `business.inventory` | smokerLoad | P0 | not looked up | 3 |
| motelOperator | Roadside motel | 721110 | soleProprietor smallBusiness | FIN CRM PEOPLE BOOK +motelDesk | `business.appointment` | room, nightAudit | P0 | not looked up | 3 |
| fleetWashing | Mobile car wash fleet service | 811192 | smallBusiness | FIN CRM FIELD SUBS +fleetWashing | `common.asset` | fleetVehicle, washVisit | P0 | not looked up | 3 |
| applianceRepair | Appliance repair | 811412 | soleProprietor smallBusiness | FIN INV CRM FIELD BOOK +applianceService | `business.support` | repairCall, part | P0 | not looked up | 2 |
| electionsOffice | County elections office | 921190 | government | FIN PEOPLE DOCS MAIL +elections | `common.party`, `common.compliance` | ballot, pollWorker | P2 | not looked up | 2 |
| courtClerk | County court clerk | 922110 | government | FIN PEOPLE DOCS +courtDocket | `industry.legal.filing` | case, docketEntry | P2 | not looked up | 3 |
| roadDepartment | County road department | 926120 | government | FIN BUY PEOPLE ASSET +roads | `common.asset`, `common.place` | roadSegment, potholeReport | P1 | not looked up | 2 |
| communityGarden | Community garden | 813990 | nonProfit | FIN CRM SUBS +gardenPlots | `common.place`, `common.membership` | plot, workHour | P0 | not looked up | 3 |
| cityClerk | City clerk's office | 921190 | government | FIN PEOPLE DOCS MAIL +clerkOffice | `common.document`, `common.compliance` | agenda, request | P2 | not looked up | 3 |
| countyAssessor | County assessor | 921130 | government | FIN PEOPLE DOCS +assessment | `common.place`, `industry.realEstate.property` | parcel, sale | P2 | not looked up | 3 |
| coroner | County coroner | 922190 | government | PEOPLE DOCS +deathInvestigation | `common.document` | case, property | P2 | not looked up | 3 |
| sharpeningShop | Lawn mower and saw sharpening shop | 811411 | soleProprietor | FIN POS CRM +sharpening | `business.order` | ticket | P0 | not looked up | 3 |
| hostel | Hostel | 721199 | smallBusiness | FIN POS CRM BOOK +hostelBeds | `business.appointment` | bed, locker | P0 | not looked up | 3 |
| axeThrowing | Axe throwing venue | 713990 | smallBusiness | FIN POS CRM BOOK +throwLanes | `business.appointment` | lane, briefing | P0 | not looked up | 3 |
| waterPark | Water park | 713110 | smallBusiness | FIN POS CRM PEOPLE +lifeguards | `common.place` | stand, rotation | P1 | not looked up | 3 |
| rvPark | RV park and campground | 721211 | smallBusiness | FIN POS CRM BOOK +siteRental +campsites | `common.place` | site, meter | P0 | not looked up | 3 |
| banquetHall | Banquet hall | 722320 | smallBusiness | FIN INV POS CRM PEOPLE BOOK +banquets | `common.event` | event, order | P1 | not looked up | 3 |
| cocktailBar | Cocktail bar | 722410 | smallBusiness | FIN INV POS PEOPLE +barProgram | `industry.retail.pointOfSale`, `business.pricing` | spec, pourCost | P0 | not looked up | 3 |
| shoeRepair | Shoe repair | 811430 | soleProprietor | FIN POS CRM +cobbler | `business.order` | tag, repair | P0 | not looked up | 3 |
| watchRepair | Watch and clock repair | 811490 | soleProprietor | FIN INV POS CRM +watchBench | `business.order` | movement, service | P0 | not looked up | 3 |
| computerRepair | Computer repair shop | 811212 | soleProprietor smallBusiness | FIN INV POS CRM +benchRepairs | `business.support` | intake, diagnostic | P0 | not looked up | 3 |
| fireMarshal | Fire marshal's office | 922160 | government | PEOPLE DOCS +fireCodeCases | `common.place`, `common.compliance` | inspection, citation | P2 | not looked up | 3 |
| policeEvidence | Police department property room | 922120 | government | PEOPLE DOCS +evidenceRoom | `common.compliance` | item, custody | P2 | not looked up | 3 |
| probationOffice | County probation office | 922150 | government | PEOPLE DOCS +supervision | `common.party`, `common.compliance` | contact, condition | P2 | not looked up | 3 |
| zoningOffice | Planning and zoning office | 925120 | government | PEOPLE DOCS MAIL +zoning | `common.place`, `common.compliance` | case, hearing | P2 | not looked up | 3 |
| taxidermist | Taxidermist | 811490 | soleProprietor | FIN CRM DOCS +specimens | `business.order`, `common.compliance` | specimen, tag | P0 | not looked up | 3 |
| goKartTrack | Go-kart track | 713990 | smallBusiness | FIN POS CRM PEOPLE +kartHeats | `business.appointment` | heat, kart | P0 | not looked up | 3 |
| arcade | Pinball and arcade bar | 713120 | smallBusiness | FIN POS PEOPLE ASSET +machineMeters | `common.asset` | machine, meter | P0 | not looked up | 3 |
| horseBoarding | Horse boarding stable | 713990 | smallBusiness | FIN CRM PEOPLE +stallBoard | `personal.pets`, `common.place` | stall, feed | P0 | not looked up | 3 |
| dogDaycare | Dog daycare | 812910 | smallBusiness | FIN BOOK POS +dogPlaygroups | `personal.pets`, `business.appointment` | playgroup, vaccine | P0 | not looked up | 3 |
| cigarLounge | Cigar lounge | 722410 | smallBusiness | FIN POS INV SUBS +humidorLockers | `common.membership`, `business.inventory` | locker, humidor | P0 | not looked up | 3 |
| brewpub | Brewpub | 722511 | smallBusiness | FIN POS INV PEOPLE +brewpubTaps | `business.product`, `industry.retail.pointOfSale` | tap, vessel | P0 | not looked up | 3 |
| sailingSchool | Sailing school | 611620 | smallBusiness | FIN BOOK ASSET +sailingLessons | `industry.education.student`, `common.asset` | level, checkout | P0 | not looked up | 3 |
| discGolf | Disc golf course | 713990 | nonProfit | FIN POS +discLeagues | `common.place`, `common.event` | hole, league | P0 | not looked up | 3 |
| racquetClub | Racquet club | 713940 | smallBusiness | FIN BOOK SUBS +courtBookings | `business.appointment`, `common.membership` | court, ladder | P0 | not looked up | 3 |
| laserTag | Laser tag arena | 713990 | smallBusiness | FIN POS BOOK +laserMissions | `common.event`, `common.place` | arena, score | P0 | not looked up | 3 |
| hauntedAttraction | Haunted attraction | 713990 | smallBusiness | FIN POS PEOPLE +hauntNights | `common.event`, `common.place` | zone, actor | P0 | not looked up | 3 |
| botanicalGarden | Botanical garden | 712130 | nonProfit | FIN POS SUBS PEOPLE +livingCollections | `common.place`, `common.asset` | bed, accession | P1 | not looked up | 3 |
| natureCenter | Nature center | 712190 | nonProfit | FIN BOOK PEOPLE +trailPrograms | `common.place`, `common.event` | trail, program | P0 | not looked up | 3 |
| fairgrounds | County fair and fairgrounds | 711310 | nonProfit | FIN POS PEOPLE +fairWeek | `common.event`, `common.place` | entry, midway | P1 | not looked up | 3 |
| massageStudio | Massage studio | 812199 | smallBusiness | FIN BOOK POS +massageBookings | `business.appointment`, `industry.healthcare.patient` | body, note | P0 | not looked up | 3 |
| carAudio | Car audio installer | 811198 | smallBusiness | FIN POS INV BOOK +audioInstalls | `business.order`, `business.support` | wiring, authorization | P0 | not looked up | 3 |
| instrumentRepair | Musical instrument repair | 811490 | soleProprietor smallBusiness | FIN POS +instrumentBench | `business.support`, `business.order` | tag, setup | P0 | not looked up | 3 |
| countyRecorder | County recorder | 921190 | government | FIN DOCS +recordings | `common.document`, `industry.legal.filing` | recording, index | P1 | not looked up | 3 |
| weightsMeasures | Weights and measures office | 926150 | government | FIN DOCS FIELD +deviceInspections | `common.compliance`, `common.asset` | scale, citation | P1 | not looked up | 3 |
| codeEnforcement | Code enforcement office | 921190 | government | FIN DOCS FIELD +codeCases | `common.compliance`, `common.place` | complaint, letter | P1 | not looked up | 3 |
| emergencyManagement | Emergency management office | 922190 | government | FIN DOCS PEOPLE +eocActivations | `common.event`, `common.asset` | request, shelter | P2 | not looked up | 3 |
| mosquitoControl | Mosquito control district | 926140 | government | FIN FIELD ASSET +sprayRuns | `common.place`, `common.compliance` | trap, spray | P1 | not looked up | 3 |
| publicDefender | Public defender office | 922130 | government | FIN DOCS PEOPLE +defenderCaseload | `industry.legal.filing`, `common.party` | case, deadline | P2 | not looked up | 3 |
| bingoHall | Charity bingo hall | 713290 | nonProfit | FIN POS +bingoSessions | `common.event`, `business.payment` | pack, payout | P1 | not looked up | 3 |
| horseRacetrack | Horse racetrack | 711212 | smallBusiness | FIN PEOPLE POS +raceCards | `common.event` | entry, claim | P2 | not looked up | 3 |
| archeryRange | Archery range | 713990 | soleProprietor smallBusiness | FIN POS BOOK +laneRental | `common.event`, `business.appointment` | score | P0 | not looked up | 3 |
| battingCages | Batting cages | 713990 | soleProprietor smallBusiness | FIN POS BOOK +cageRentals | `business.appointment` | cage | P0 | not looked up | 3 |
| billiardHall | Billiard hall | 713990 | soleProprietor smallBusiness | FIN POS +tableTime | `common.place`, `business.payment` | table, timer | P0 | not looked up | 3 |
| ropesCourse | Ropes course and zipline | 713990 | smallBusiness | FIN POS BOOK +courseBelays | `common.compliance`, `common.place` | element, inspection | P1 | not looked up | 3 |
| comedyClub | Comedy club | 711110 | smallBusiness | FIN POS BOOK +showLineups | `common.event`, `common.place` | lineup, table | P0 | not looked up | 3 |
| driveIn | Drive-in theater | 512132 | soleProprietor smallBusiness | FIN POS +carLot | `common.place`, `common.event` | spot | P0 | not looked up | 3 |
| cookingSchool | Cooking school | 611610 | smallBusiness | FIN BOOK INV +cookingClasses | `industry.education.student`, `business.inventory` | station, shopping | P0 | not looked up | 3 |
| soupKitchen | Soup kitchen | 624210 | nonProfit | FIN INV PEOPLE +mealService | `common.event`, `business.inventory` | guest | P0 | not looked up | 3 |
| juiceBar | Juice bar | 722515 | soleProprietor smallBusiness | FIN POS INV +juiceRecipes | `business.product` | blend | P0 | not looked up | 3 |
| iceCreamParlor | Ice cream parlor | 722515 | soleProprietor smallBusiness | FIN POS INV +scoopShop | `business.inventory` | cabinet | P0 | not looked up | 3 |
| dinnerTheater | Dinner theater | 711110 | smallBusiness | FIN POS BOOK +showDinners | `common.event` | meal | P0 | not looked up | 3 |
| engravingShop | Engraving shop | 811490 | soleProprietor smallBusiness | FIN POS +engravingJobs | `business.order` | proof | P0 | not looked up | 3 |
| rugCleaning | Rug cleaning plant | 812320 | smallBusiness | FIN LOG +rugPlant | `business.order`, `business.support` | intake | P0 | not looked up | 3 |
| petWasteRemoval | Pet waste removal | 562111 | soleProprietor smallBusiness | FIN FIELD SUBS +yardRoutes | `business.workEffort` | visit | P0 | not looked up | 3 |
| gutterCleaning | Gutter cleaning service | 561790 | soleProprietor smallBusiness | FIN FIELD +gutterJobs | `business.workEffort`, `common.place` | run | P0 | not looked up | 3 |
| taxCollector | County tax collector | 921130 | government | FIN DOCS +taxBills | `business.payment`, `common.compliance` | roll, notice | P2 | not looked up | 3 |
| buildingInspections | Building inspection department | 926150 | government | FIN DOCS FIELD +permitInspections | `common.compliance`, `common.place` | route, result | P1 | not looked up | 3 |
| irrigationDistrict | Irrigation district | 221310 | government | FIN FIELD ASSET +waterOrders | `common.place`, `business.order` | canal, order | P1 | not looked up | 3 |
| miniGolf | Miniature golf course | 713990 | soleProprietor smallBusiness | FIN POS +puttCourse | `common.place` | hole | P0 | not looked up | 3 |
| skatePark | Indoor skate park | 713940 | soleProprietor smallBusiness | FIN POS BOOK +skateSessions | `common.compliance`, `business.appointment` | session, waiver | P0 | not looked up | 3 |
| rollerRink | Roller skating rink | 713940 | soleProprietor smallBusiness | FIN POS BOOK +partyBookings | `common.event` | party | P0 | not looked up | 3 |
| huntingPreserve | Hunting preserve | 713990 | smallBusiness | FIN BOOK ASSET +preserveHunts | `common.place`, `business.appointment` | field, release | P1 | not looked up | 3 |
| planetarium | Planetarium | 712110 | nonProfit | FIN POS BOOK +domeShows | `common.event` | show | P1 | not looked up | 3 |
| historicHouse | Historic house museum | 712120 | nonProfit | FIN POS PEOPLE +houseTours | `common.event`, `common.place` | tour, room | P1 | not looked up | 3 |
| rowingClub | Rowing club | 713990 | nonProfit | FIN SUBS ASSET +boatLineups | `common.membership`, `common.asset` | lineup | P0 | not looked up | 3 |
| curlingClub | Curling club | 713990 | nonProfit | FIN SUBS +leagueDraws | `common.membership`, `common.event` | draw, sheet | P0 | not looked up | 3 |
| pickleballClub | Pickleball club | 713940 | smallBusiness | FIN SUBS BOOK +pickleCourts | `business.appointment`, `common.membership` | court | P0 | not looked up | 3 |
| sushiRestaurant | Sushi restaurant | 722511 | smallBusiness | FIN POS INV +fishCase | `business.inventory`, `common.compliance` | fish | P1 | not looked up | 3 |
| donutShop | Donut shop | 722515 | soleProprietor smallBusiness | FIN POS INV +fryPlan | `business.product` | fry | P0 | not looked up | 3 |
| glampingSite | Glamping site | 721211 | smallBusiness | FIN BOOK +glampSites | `common.place`, `business.appointment` | site, turn | P0 | not looked up | 3 |
| dudeRanch | Guest ranch | 721199 | smallBusiness | FIN BOOK ASSET +rideAssignments | `common.asset`, `business.appointment` | ride, horse | P1 | not looked up | 3 |
| boatyard | Boatyard | 811490 | smallBusiness | FIN ASSET BOOK +haulOuts | `common.asset`, `business.support` | haul, rack | P1 | not looked up | 3 |
| laundryPickup | Laundry pickup and delivery | 812320 | soleProprietor smallBusiness | FIN SUBS FIELD +washFoldRoutes | `business.order`, `business.shipment` | bag, route | P0 | not looked up | 3 |
| tanningSalon | Tanning salon | 812199 | soleProprietor smallBusiness | FIN POS SUBS +bedSessions | `business.appointment`, `common.membership` | bed | P0 | not looked up | 3 |
| lashStudio | Eyelash studio | 812112 | soleProprietor smallBusiness | FIN BOOK +lashSets | `business.appointment` | map | P0 | not looked up | 3 |
| youthSportsLeague | Youth sports league | 813410 | nonProfit | FIN PEOPLE BOOK +leagueSeason | `common.event`, `common.party` | game, field | P1 | not looked up | 3 |
| dmvOffice | Motor vehicle office | 926120 | government | FIN DOCS PEOPLE +dmvCounter | `common.party`, `common.compliance` | queue, title | P1 | not looked up | 3 |
| solidWasteDistrict | Solid waste district | 924110 | government | FIN ASSET +landfillScale | `business.payment`, `common.place` | scale, cell | P1 | not looked up | 3 |
| cornMaze | Corn maze | 713990 | soleProprietor smallBusiness | FIN POS +mazeSeason | `common.place`, `common.event` | maze | P0 | not looked up | 3 |
| skydivingCenter | Skydiving center | 713990 | smallBusiness | FIN BOOK ASSET +jumpManifest | `business.appointment`, `common.compliance` | load | P1 | not looked up | 3 |
| zipline | Zipline park | 713990 | smallBusiness | FIN BOOK +zipCourse | `common.place`, `common.compliance` | course | P1 | not looked up | 3 |
| triathlonOrganizer | Triathlon organizer | 711310 | smallBusiness | FIN PEOPLE +raceDay | `common.event` | wave, course | P1 | not looked up | 3 |
| fishingTournament | Fishing tournament | 711310 | soleProprietor smallBusiness | FIN +weighStation | `common.event` | weigh-in | P0 | not looked up | 3 |
| bridgeClub | Bridge club | 713990 | nonProfit | FIN SUBS +duplicateGames | `common.membership`, `common.event` | movement, score | P0 | not looked up | 3 |
| karaokeBar | Karaoke bar | 722410 | soleProprietor smallBusiness | FIN POS BOOK +karaokeNights | `business.appointment` | room | P0 | not looked up | 3 |
| ramenShop | Ramen shop | 722511 | soleProprietor smallBusiness | FIN POS INV +brothKitchen | `business.product` | broth | P0 | not looked up | 3 |
| steakhouse | Steakhouse | 722511 | smallBusiness | FIN POS INV +dryAging | `business.inventory` | aging | P1 | not looked up | 3 |
| beerGarden | Beer garden | 722410 | soleProprietor smallBusiness | FIN POS INV +tapWall | `business.inventory` | tap | P0 | not looked up | 3 |
| fishingLodge | Fishing lodge | 721214 | smallBusiness | FIN BOOK ASSET PEOPLE +lodgeDays | `business.appointment`, `common.asset` | guide | P1 | not looked up | 3 |
| extendedStay | Extended stay hotel | 721110 | smallBusiness | FIN BOOK PEOPLE +weeklyHousekeeping | `common.place`, `business.workEffort` | housekeeping | P1 | not looked up | 3 |
| clockRepair | Clock repair shop | 811490 | soleProprietor smallBusiness | FIN POS +clockWork | `business.support` | bench | P0 | not looked up | 3 |
| golfCartRepair | Golf cart service | 811310 | smallBusiness | FIN ASSET FIELD +cartService | `common.asset`, `business.support` | fleet | P1 | not looked up | 3 |
| catHotel | Cat boarding hotel | 812910 | soleProprietor smallBusiness | FIN BOOK +catSuites | `personal.pets`, `business.appointment` | suite | P0 | not looked up | 3 |
| dogWash | Self-serve dog wash | 812910 | soleProprietor smallBusiness | FIN POS BOOK +washBays | `personal.pets`, `business.appointment` | station | P0 | not looked up | 3 |
| detentionCenter | County detention center | 922140 | government | FIN PEOPLE DOCS +unitCounts | `common.party`, `common.place` | count | P2 | not looked up | 3 |
| harborMaster | Harbor master office | 926120 | government | FIN ASSET +mooringPermits | `common.place`, `common.asset` | mooring | P1 | not looked up | 3 |
| bookmobile | Library bookmobile | 519210 | government | FIN +bookmobileRoute | `common.place`, `common.event` | stop | P0 | not looked up | 3 |
| extensionOffice | Cooperative extension office | 926140 | government | FIN DOCS +soilLab | `common.place`, `common.document` | soil | P1 | not looked up | 3 |
| rageRoom | Rage room | 713990 | soleProprietor smallBusiness | FIN BOOK POS +smashRooms | `business.appointment` | room, crate | P0 | not looked up | 3 |
| snowTubing | Snow tubing park | 713920 | smallBusiness | FIN POS PEOPLE +tubingHill | `common.place`, `business.appointment` | lane, session | P1 | not looked up | 3 |
| dogShow | Dog show organizer | 711310 | smallBusiness | FIN PEOPLE DOCS +showRings | `common.event`, `common.party` | ring, entry | P1 | not looked up | 3 |
| butterflyHouse | Butterfly house | 712130 | smallBusiness | FIN POS INV +pupaRoom | `business.inventory`, `common.place` | pupa, release | P1 | not looked up | 3 |
| payLake | Pay fishing lake | 713990 | soleProprietor smallBusiness | FIN POS +payPonds | `common.place` | stocking, catch | P0 | not looked up | 3 |
| bubbleTea | Bubble tea shop | 722515 | soleProprietor smallBusiness | FIN POS INV +teaBar | `business.order`, `business.product` | pearl, queue | P0 | not looked up | 3 |
| oysterBar | Oyster bar | 722511 | smallBusiness | FIN POS INV +shellfishTags | `business.inventory`, `common.compliance` | tag, harvest | P1 | not looked up | 3 |
| dimSum | Dim sum restaurant | 722511 | smallBusiness | FIN POS PEOPLE +dimSumFloor | `business.order` | cart, card | P1 | not looked up | 3 |
| cottageColony | Lake cottage colony | 721199 | soleProprietor smallBusiness | FIN BOOK +cottageWeeks | `common.place`, `business.appointment` | cottage, week | P0 | not looked up | 3 |
| dollHospital | Doll hospital | 811490 | soleProprietor smallBusiness | FIN CRM +dollRepairs | `business.work` | repair, part | P0 | not looked up | 3 |
| outboardShop | Outboard motor shop | 811490 | smallBusiness | FIN INV CRM +outboardService | `business.work`, `common.asset` | motor, winterizing | P1 | not looked up | 3 |
| aquariumService | Aquarium maintenance service | 561790 | soleProprietor smallBusiness | FIN FIELD SUBS +tankRoutes | `common.asset`, `business.appointment` | tank, water | P0 | not looked up | 3 |
| diaperService | Cloth diaper service | 812332 | soleProprietor smallBusiness | FIN SUBS LOG +diaperRoutes | `business.shipment`, `common.membership` | swap, count | P0 | not looked up | 3 |
| floatSpa | Float spa | 812199 | soleProprietor smallBusiness | FIN BOOK POS +floatRooms | `business.appointment` | room, clean | P0 | not looked up | 3 |
| naturalBurial | Natural burial ground | 812220 | smallBusiness | FIN DOCS +burialMeadow | `common.place`, `common.agreement` | plot, marker | P1 | not looked up | 3 |
| chamberOfCommerce | Chamber of commerce | 813910 | nonProfit | FIN PEOPLE CRM SUBS +chamberMembers | `common.membership`, `common.event` | renewal, sponsor | P1 | not looked up | 3 |
| dispatchCenter | Emergency dispatch center | 922190 | government | PEOPLE DOCS +dispatchBoard | `common.place`, `common.event` | call, unit | P1 | not looked up | 3 |
| wildlifeOffice | Fish and wildlife office | 924120 | government | PEOPLE DOCS FIELD +wardenPatrols | `common.place`, `common.compliance` | patrol, license check | P1 | not looked up | 3 |
| weedDistrict | Weed control district | 924110 | government | PEOPLE FIELD +weedMapping | `common.place`, `common.compliance` | infestation, treatment | P1 | not looked up | 3 |
| vitalRecords | Vital records office | 921190 | government | PEOPLE DOCS POS +vitalCertificates | `common.document`, `common.party` | request, certificate | P1 | not looked up | 3 |
| pinballArcade | Pinball arcade | 713120 | soleProprietor smallBusiness | FIN ASSET POS +pinballMachines | `common.asset`, `common.place` | machine, fault | P0 | not looked up | 3 |
| dragStrip | Drag strip | 711212 | smallBusiness | FIN BOOK POS +testAndTune | `business.event` | time slip, elapsed | P1 | not looked up | 3 |
| dogPark | Membership dog park | 812910 | soleProprietor smallBusiness | FIN CRM +dogParkMembers | `common.party`, `common.place` | yard, vaccine | P0 | not looked up | 3 |
| pettingFarm | Petting farm | 712190 | soleProprietor smallBusiness | FIN BOOK POS +farmVisits | `common.asset`, `business.appointment` | barn, visit | P0 | not looked up | 3 |
| communityOrchestra | Community orchestra | 711130 | nonProfit | FIN PEOPLE BOOK +orchestraSeason | `common.party`, `business.event` | seat, rehearsal | P1 | not looked up | 3 |
| jazzClub | Jazz club | 722410 | smallBusiness | FIN BOOK POS PEOPLE +jazzNights | `business.event`, `business.appointment` | set, table | P1 | not looked up | 3 |
| wineBar | Wine bar | 722410 | smallBusiness | FIN INV POS +wineList | `business.product`, `business.inventory` | glass, open bottle | P1 | not looked up | 3 |
| taqueria | Taqueria | 722513 | soleProprietor smallBusiness | FIN INV POS +taqueriaLine | `business.product` | salsa, tortilla | P0 | not looked up | 3 |
| hotDogCart | Hot dog cart | 722330 | soleProprietor smallBusiness | FIN POS +cartDays | `common.place`, `business.product` | spot, tally | P0 | not looked up | 3 |
| supperClub | Supper club | 722511 | smallBusiness | FIN BOOK POS +supperNights | `business.appointment`, `business.product` | seating, fish fry | P1 | not looked up | 3 |
| treehouseRentals | Treehouse rentals | 721199 | soleProprietor smallBusiness | FIN BOOK +treehouseStays | `common.place`, `business.appointment` | treehouse, inspection | P0 | not looked up | 3 |
| houseboatRentals | Houseboat rentals | 721199 | smallBusiness | FIN BOOK ASSET +houseboatStays | `common.asset`, `business.appointment` | slip, checkout | P1 | not looked up | 3 |
| sewingMachineRepair | Sewing machine repair | 811412 | soleProprietor smallBusiness | FIN CRM +sewingRepairs | `business.work` | timing, repair | P0 | not looked up | 3 |
| phoneRepair | Phone repair shop | 811210 | soleProprietor smallBusiness | FIN INV POS +deviceRepairs | `business.work`, `business.inventory` | intake, part | P0 | not looked up | 3 |
| jewelryRepair | Jewelry repair | 811490 | soleProprietor smallBusiness | FIN CRM POS +jewelryJobs | `business.work` | sizing, envelope | P0 | not looked up | 3 |
| browBar | Brow bar | 812112 | soleProprietor smallBusiness | FIN BOOK POS +browClients | `business.appointment`, `common.party` | brow map | P0 | not looked up | 3 |
| petCemetery | Pet cemetery | 812220 | soleProprietor smallBusiness | FIN CRM +petPlots | `common.place`, `business.order` | plot, memorial | P0 | not looked up | 3 |
| historicalSociety | Historical society | 813410 | nonProfit | FIN PEOPLE DOCS +societyCollection | `common.asset`, `common.place` | artifact, tour | P1 | not looked up | 3 |
| landTrust | Land trust | 813312 | nonProfit | FIN DOCS PEOPLE +easements | `common.place`, `common.compliance` | easement, monitoring | P1 | not looked up | 3 |
| sheriffOffice | Sheriff's office | 922120 | government | PEOPLE DOCS +sheriffCivil | `common.party`, `common.place` | paper, patrol | P1 | not looked up | 3 |
| speedway | Speedway | 711212 | smallBusiness | FIN BOOK POS PEOPLE +raceNights | `business.event`, `common.party` | heat, car | P1 | not looked up | 3 |
| motocrossTrack | Motocross track | 711219 | smallBusiness | FIN BOOK POS +motoDays | `business.event`, `common.party` | moto, rider | P1 | not looked up | 3 |
| bmxTrack | BMX track | 711219 | nonProfit | FIN BOOK POS +bmxRaces | `business.event`, `common.party` | moto, rider | P1 | not looked up | 3 |
| lawnBowlingClub | Lawn bowling club | 713940 | nonProfit | FIN BOOK CRM +bowlsGreen | `business.event`, `common.party` | rink, end | P0 | not looked up | 3 |
| fencingClub | Fencing club | 713940 | smallBusiness | FIN BOOK CRM POS +fencingPools | `business.event`, `common.party` | bout, pool | P1 | not looked up | 3 |
| judoDojo | Judo dojo | 611620 | soleProprietor smallBusiness | FIN BOOK CRM POS +judoBelts | `common.party`, `business.appointment` | belt, class | P0 | not looked up | 3 |
| boxingGym | Boxing gym | 713940 | soleProprietor smallBusiness | FIN BOOK CRM POS +boxers | `common.party`, `business.event` | fighter, bout | P0 | not looked up | 3 |
| yogaRetreat | Yoga retreat center | 721214 | smallBusiness | FIN BOOK CRM POS +retreats | `business.event`, `common.place` | retreat, room | P1 | not looked up | 3 |
| yurtRental | Yurt rental | 721211 | soleProprietor smallBusiness | FIN BOOK CRM +yurtStays | `business.appointment`, `common.place` | yurt, stay | P0 | not looked up | 3 |
| bathhouse | Bathhouse | 812199 | smallBusiness | FIN BOOK POS +bathSessions | `business.appointment` | session, pool | P1 | not looked up | 3 |
| oxygenBar | Oxygen bar | 812199 | soleProprietor smallBusiness | FIN POS +oxygenStations | `business.appointment` | station, scent | P0 | not looked up | 3 |
| teaHouse | Tea house | 722515 | soleProprietor smallBusiness | FIN INV POS BOOK +teaService | `business.product`, `business.appointment` | tea, service | P0 | not looked up | 3 |
| keyCutter | Key and lock shop | 811490 | soleProprietor smallBusiness | FIN POS CRM +keySystems | `business.work`, `business.order` | key, master | P0 | not looked up | 3 |
| hookahLounge | Hookah lounge | 722410 | soleProprietor smallBusiness | FIN INV POS +hookahTables | `business.product` | table, coal | P0 | not looked up | 3 |
| pianoBar | Piano bar | 722410 | soleProprietor smallBusiness | FIN POS PEOPLE +pianoRequests | `business.event` | request, set | P0 | not looked up | 3 |
| hotSpring | Hot spring resort | 721110 | smallBusiness | FIN BOOK POS PEOPLE +springPools | `business.appointment`, `common.place` | pool, soak | P1 | not looked up | 3 |
| weddingChapel | Wedding chapel | 812990 | soleProprietor smallBusiness | FIN BOOK CRM POS +chapelCeremonies | `business.event`, `common.party` | ceremony, package | P0 | not looked up | 3 |
| shoeShine | Shoe shine stand | 812990 | soleProprietor smallBusiness | FIN POS +shineStand | `business.work` | shine, chair | P0 | not looked up | 3 |
| umbrellaRepair | Umbrella and luggage repair | 811430 | soleProprietor smallBusiness | FIN POS CRM +repairTickets | `business.work` | repair, ticket | P0 | not looked up | 3 |
| demolitionDerby | Demolition derby promoter | 711310 | soleProprietor smallBusiness | FIN BOOK POS DOCS +derbyNights | `business.event`, `common.party` | heat, car | P0 | not looked up | 3 |
| showCave | Show cave | 712190 | smallBusiness | FIN POS BOOK PEOPLE +caveTours | `industry.hospitality.reservation`, `common.place` | tour, station | P1 | not looked up | 3 |
| riverTubing | River tubing outfitter | 713990 | soleProprietor smallBusiness | FIN POS ASSET +tubeShuttles | `industry.retail.pointOfSale`, `common.asset` | tube rental, shuttle | P0 | not looked up | 3 |
| fishingPier | Fishing pier | 713990 | soleProprietor smallBusiness | FIN POS +pierPasses | `industry.retail.pointOfSale`, `business.subscription` | pass, catch | P0 | not looked up | 3 |
| poloClub | Polo club | 713990 | nonProfit | FIN SUBS BOOK +poloChukkers | `business.subscription`, `common.asset` | chukker, pony | P1 | not looked up | 3 |
| renaissanceFaire | Renaissance faire | 711310 | smallBusiness | FIN POS BOOK PEOPLE +faireGrounds | `common.place`, `business.order` | booth, performance | P1 | not looked up | 3 |
| carShowOrganizer | Car show organizer | 711310 | soleProprietor smallBusiness | FIN MKT +showEntries | `business.order`, `common.place` | entry, judging score | P0 | not looked up | 3 |
| iceFishingRentals | Ice fishing shanty rentals | 713990 | soleProprietor smallBusiness | FIN BOOK ASSET +shantyRentals | `industry.hospitality.reservation`, `common.asset` | shanty, ice reading | P0 | not looked up | 3 |
| boardGameCafe | Board game cafe | 722515 | smallBusiness | FIN POS INV BOOK +gameTables | `industry.hospitality.dining`, `industry.retail.pointOfSale` | game, table | P0 | not looked up | 3 |
| catCafe | Cat cafe | 722515 | smallBusiness | FIN POS BOOK +cafeCats | `industry.hospitality.reservation`, `common.asset` | cat, visit | P1 | not looked up | 3 |
| lobsterPound | Lobster pound | 722511 | soleProprietor smallBusiness | FIN POS INV +lobsterTanks | `business.inventory`, `industry.retail.pointOfSale` | tank, order | P0 | not looked up | 3 |
| mealPrep | Meal prep delivery | 722320 | smallBusiness | FIN INV SHOP SUBS +mealWeeks | `business.order`, `business.subscription` | menu week, production | P1 | not looked up | 3 |
| personalChef | Personal chef | 722320 | soleProprietor smallBusiness | FIN CRM BOOK +chefMenus | `business.customerRelationship`, `business.order` | menu, cook day | P0 | not looked up | 3 |
| farmStay | Farm stay | 721191 | soleProprietor smallBusiness | FIN BOOK POS +farmStays | `industry.hospitality.reservation`, `common.place` | stay, farm activity | P0 | not looked up | 3 |
| tinyHouseVillage | Tiny house village | 721199 | smallBusiness | FIN BOOK +tinyHouses | `industry.hospitality.reservation`, `common.place` | house, stay | P1 | not looked up | 3 |
| matchmaker | Matchmaking service | 812990 | soleProprietor smallBusiness | FIN CRM SUBS +introductions | `business.customerRelationship`, `business.subscription` | client profile, introduction | P2 | not looked up | 3 |
| partyEntertainer | Party entertainer agency | 711510 | soleProprietor smallBusiness | FIN CRM BOOK +partyShows | `industry.hospitality.reservation`, `business.workEffort` | party, performer | P0 | not looked up | 3 |
| dogBreeder | Dog breeder | 812910 | soleProprietor smallBusiness | FIN CRM DOCS +litters | `common.asset`, `business.order` | litter, deposit | P1 | not looked up | 3 |
| videoTransfer | Home video transfer service | 812921 | soleProprietor smallBusiness | FIN POS SHOP +tapeTransfers | `business.order`, `business.workEffort` | order, tape | P0 | not looked up | 3 |
| saltCave | Salt cave (halotherapy) | 812199 | soleProprietor smallBusiness | FIN BOOK POS SUBS +saltSessions | `industry.hospitality.reservation`, `business.subscription` | session, room | P0 | not looked up | 3 |
| repairCafe | Repair cafe | 813410 | nonProfit | MAIL +repairEvents | `business.workEffort`, `common.place` | repair, event | P0 | not looked up | 3 |
| bikeCoop | Community bike co-op | 813410 | nonProfit | FIN POS SUBS +bikeStands | `business.subscription`, `common.asset` | stand time, earn-a-bike hour | P0 | not looked up | 3 |
| floodControlDistrict | Flood control district | 924110 | government | FIN ASSET LOG DOCS +leveeReaches | `common.asset`, `science.measurement` | levee reach, gauge reading | P1 | not looked up | 3 |
| countySurveyor | County surveyor | 921190 | government | DOCS FIELD +surveyRecords | `common.document`, `common.place` | plat, monument | P1 | not looked up | 3 |
| cemeteryDistrict | Public cemetery district | 921190 | government | FIN DOCS FIELD +districtPlots | `common.place`, `common.agreement` | plot, interment | P1 | not looked up | 3 |
| rugbyClub | Rugby club | 711211 | nonProfit | FIN SUBS +rugbyFixtures | `business.subscription`, `common.place` | player, fixture | P1 | not looked up | 3 |
| dartsLeague | Darts league | 711310 | nonProfit | FIN SUBS +dartsMatches | `business.subscription` | match, standing | P0 | not looked up | 3 |
| publicObservatory | Public observatory | 712110 | nonProfit | FIN BOOK POS +viewingNights | `industry.hospitality.reservation`, `common.asset` | viewing night, telescope | P1 | not looked up | 3 |
| surfPark | Surf park (wave pool) | 713990 | smallBusiness | FIN BOOK POS SUBS +waveSessions | `industry.hospitality.reservation`, `business.subscription` | session, wave setting | P1 | not looked up | 3 |
| rcTrack | Radio-controlled car track | 713990 | soleProprietor smallBusiness | FIN POS +rcHeats | `industry.retail.pointOfSale`, `business.order` | heat, layout | P0 | not looked up | 3 |
| modelRailroadClub | Model railroad club | 813410 | nonProfit | FIN SUBS +operatingSessions | `business.subscription` | member, session | P0 | not looked up | 3 |
| popcornShop | Gourmet popcorn shop | 445292 | soleProprietor smallBusiness | FIN INV POS SHOP +popcornOrders | `business.product`, `business.order` | batch, fundraiser order | P0 | not looked up | 3 |
| shavedIce | Shaved ice stand | 722515 | soleProprietor smallBusiness | FIN INV POS BOOK +syrupStock | `industry.retail.pointOfSale`, `business.inventory` | syrup, event | P0 | not looked up | 3 |
| crepeCart | Crepe cart | 722330 | soleProprietor smallBusiness | FIN INV POS +crepeSpots | `industry.retail.pointOfSale`, `common.place` | spot, sale | P0 | not looked up | 3 |
| cookieShop | Cookie shop | 722515 | soleProprietor smallBusiness | FIN INV POS SHOP +cookieBakes | `business.product`, `business.order` | bake plan, custom order | P0 | not looked up | 3 |
| boardingHouse | Boarding house | 721310 | soleProprietor smallBusiness | FIN DOCS +boarderRooms | `common.place`, `common.agreement` | room, weekly rent | P1 | not looked up | 3 |
| workforceCamp | Workforce lodging camp | 721214 | smallBusiness | FIN BOOK POS PEOPLE +campRooms | `industry.hospitality.reservation`, `common.place` | room night, meal count | P1 | not looked up | 3 |
| weddingDj | Wedding DJ | 711510 | soleProprietor smallBusiness | FIN CRM BOOK +receptionTimelines | `business.project`, `business.customerRelationship` | timeline, request | P0 | not looked up | 3 |
| photoRestoration | Photo restoration | 812921 | soleProprietor smallBusiness | FIN POS SHOP +restorationJobs | `business.order`, `common.media` | job, proof | P0 | not looked up | 3 |
| chairCaner | Chair caning and seat weaving | 811420 | soleProprietor smallBusiness | FIN POS +chairSeats | `business.workEffort`, `business.order` | chair, quote | P0 | not looked up | 3 |
| knifeSharpening | Knife sharpening service | 811490 | soleProprietor smallBusiness | FIN CRM FIELD +sharpeningStops | `business.workEffort`, `common.place` | stop, blade | P0 | not looked up | 3 |
| stormwaterUtility | Stormwater utility | 924110 | government | FIN DOCS FIELD +imperviousArea | `common.place`, `business.invoice` | parcel, credit | P1 | not looked up | 3 |
| lakeManagementDistrict | Lake management district | 924120 | government | FIN DOCS FIELD +lakeTreatments | `common.place`, `science.measurement` | treatment, reading | P1 | not looked up | 3 |
| triviaHost | Pub trivia host | 711190 | soleProprietor smallBusiness | FIN CRM +triviaNights | `business.order`, `business.subscription` | night, standing | P0 | not looked up | 3 |
| ghostwriter | Ghostwriter | 711510 | soleProprietor smallBusiness | FIN CRM +ghostChapters | `business.project`, `common.document` | chapter, interview | P0 | not looked up | 3 |
| stuntCoordinator | Stunt coordinator | 711510 | soleProprietor smallBusiness | FIN CRM DOCS +stuntPlans | `business.project`, `common.compliance` | stunt, rehearsal | P1 | not looked up | 3 |
| animalActors | Animal actor agency | 711410 | smallBusiness | FIN CRM BOOK +animalBookings | `common.asset`, `business.order` | animal, booking | P1 | not looked up | 3 |
| llamaTrekking | Llama trekking | 713990 | soleProprietor smallBusiness | FIN BOOK ASSET +llamaTreks | `industry.hospitality.reservation`, `common.asset` | trek, llama | P0 | not looked up | 3 |
| pheasantPreserve | Pheasant hunting preserve | 713990 | smallBusiness | FIN BOOK INV +pheasantHunts | `industry.hospitality.reservation`, `common.place` | field, hunt | P1 | not looked up | 3 |
| insectarium | Insectarium | 712130 | nonProfit | FIN BOOK POS +insectExhibits | `common.asset`, `industry.hospitality.reservation` | exhibit, school visit | P1 | not looked up | 3 |
| snowshoeTours | Snowshoe tours | 713990 | soleProprietor smallBusiness | FIN BOOK +snowshoeTrips | `industry.hospitality.reservation`, `common.place` | tour, trail | P0 | not looked up | 3 |
| canyoneeringGuide | Canyoneering guide service | 713990 | soleProprietor smallBusiness | FIN BOOK ASSET +canyonTrips | `industry.hospitality.reservation`, `common.asset` | trip, harness | P1 | not looked up | 3 |
| bowRehair | Bow rehair shop | 811490 | soleProprietor smallBusiness | FIN POS +bowBench | `business.workEffort`, `business.inventory` | bow, hank | P0 | not looked up | 3 |
| typewriterRepair | Typewriter repair | 811212 | soleProprietor smallBusiness | FIN INV POS +typewriterBench | `business.workEffort`, `business.product` | machine, part | P0 | not looked up | 3 |
| penRepair | Fountain pen repair | 811490 | soleProprietor smallBusiness | FIN INV POS +penBench | `business.workEffort`, `business.inventory` | pen, nib | P0 | not looked up | 3 |
| waterMaster | Water master district | 924110 | government | FIN DOCS FIELD +ditchDiversions | `common.place`, `science.measurement` | diversion, ditch | P1 | not looked up | 3 |
| hospitalDistrict | Hospital taxing district | 923120 | government | FIN DOCS +districtLevy | `business.accounting`, `common.document` | levy, board meeting | P1 | not looked up | 3 |
| crossingGuards | School crossing guard program | 922190 | government | PEOPLE DOCS +guardPosts | `common.place`, `common.person` | post, shift | P1 | not looked up | 3 |
| birdObservatory | Bird observatory | 712190 | nonProfit | FIN BOOK DOCS +bandingStation | `science.measurement`, `common.place` | net check, band record | P1 | not looked up | 3 |
| iceClimbingGuide | Ice climbing guide service | 713990 | soleProprietor smallBusiness | FIN BOOK ASSET +iceClimbs | `industry.hospitality.reservation`, `common.asset` | climb, gear | P1 | not looked up | 3 |
| drumCorps | Drum and bugle corps | 711130 | nonProfit | FIN BOOK SUBS +corpsTour | `business.subscription`, `common.place` | member, show | P1 | not looked up | 3 |
| barbershopChorus | Barbershop chorus | 711130 | nonProfit | FIN SUBS +chorusSingers | `business.subscription` | singer, performance | P0 | not looked up | 3 |
| squareDanceClub | Square dance club | 813410 | nonProfit | FIN SUBS +squareDances | `business.subscription` | member, dance | P0 | not looked up | 3 |
| parkourGym | Parkour gym | 713940 | soleProprietor smallBusiness | FIN BOOK POS SUBS +parkourClasses | `business.subscription` | class, member | P0 | not looked up | 3 |
| footgolfCourse | Footgolf course | 713990 | soleProprietor smallBusiness | FIN BOOK POS +footgolfTees | `industry.hospitality.reservation`, `common.place` | tee time, hole | P0 | not looked up | 3 |
| shuffleboardClub | Shuffleboard club | 713990 | smallBusiness | FIN POS BOOK +shuffleCourts | `industry.hospitality.reservation`, `business.subscription` | court booking, bracket | P0 | not looked up | 3 |
| bocceClub | Bocce club | 713990 | nonProfit | FIN SUBS +bocceBracket | `business.subscription` | team, bracket | P0 | not looked up | 3 |
| croquetClub | Croquet club | 713990 | nonProfit | FIN SUBS BOOK +croquetLawns | `business.subscription` | member, lawn booking | P0 | not looked up | 3 |
| goClub | Go club | 813410 | nonProfit | FIN SUBS +goRatings | `business.subscription`, `science.measurement` | member, game | P0 | not looked up | 3 |
| scrabbleClub | Word game club | 813410 | nonProfit | FIN SUBS +wordGames | `business.subscription`, `science.measurement` | player, game | P0 | not looked up | 3 |
| mahjongParlor | Mahjong parlor | 713990 | soleProprietor smallBusiness | FIN POS BOOK +mahjongTables | `industry.retail.pointOfSale`, `industry.hospitality.reservation` | table, session | P0 | not looked up | 3 |
| pullTabs | Charitable gaming operator | 713290 | nonProfit | FIN POS DOCS +pullTabDeals | `common.compliance`, `business.payment` | deal, payout | P2 | not looked up | 3 |
| raffleOperator | Raffle and 50/50 operator | 713290 | nonProfit | FIN POS DOCS +raffleDraws | `common.compliance`, `business.payment` | draw, ticket sale | P1 | not looked up | 3 |
| offTrackBetting | Off-track betting parlor | 713290 | smallBusiness | FIN POS DOCS +wagerWindows | `business.payment`, `common.compliance` | race, wager | P2 | not looked up | 3 |
| tractorPull | Tractor pull association | 711310 | nonProfit | FIN BOOK +pullHooks | `business.subscription`, `science.measurement` | hook, class | P0 | not looked up | 3 |
| hennaArtist | Henna artist | 812199 | soleProprietor smallBusiness | FIN BOOK +hennaBookings | `business.order`, `business.customerRelationship` | booking, design | P0 | not looked up | 3 |
| muralist | Muralist | 711510 | soleProprietor smallBusiness | FIN CRM +muralWalls | `business.project`, `business.order` | wall, proof | P0 | not looked up | 3 |
| literaryAgent | Literary agent | 711410 | soleProprietor smallBusiness | FIN CRM DOCS +manuscriptSubs | `common.agreement`, `business.project` | manuscript, submission | P1 | not looked up | 3 |
| speakerBureau | Speaker bureau | 711410 | smallBusiness | FIN CRM BOOK +speakerEngagements | `business.order`, `common.agreement` | speaker, engagement | P1 | not looked up | 3 |
| tourManager | Concert tour manager | 711410 | soleProprietor smallBusiness | FIN CRM +tourAdvance | `business.project` | show, advance | P1 | not looked up | 3 |
| kavaBar | Kava bar | 722410 | soleProprietor smallBusiness | FIN INV POS +kavaTabs | `industry.retail.pointOfSale`, `business.inventory` | tab, root stock | P0 | not looked up | 3 |
| teaRoom | Afternoon tea room | 722511 | soleProprietor smallBusiness | FIN BOOK POS +teaSeatings | `industry.hospitality.reservation`, `industry.retail.pointOfSale` | seating, order | P0 | not looked up | 3 |
| fourHClub | 4-H club | 813410 | nonProfit | FIN SUBS +clubProjects | `business.subscription` | member, project | P0 | not looked up | 3 |
| gliderClub | Soaring club | 713990 | nonProfit | FIN ASSET SUBS +soaringFlights | `business.subscription`, `common.asset` | flight, glider | P1 | not looked up | 3 |
| dragonBoatClub | Dragon boat club | 713990 | nonProfit | FIN SUBS +dragonPractices | `business.subscription` | paddler, practice | P0 | not looked up | 3 |
| outriggerClub | Outrigger canoe club | 713990 | nonProfit | FIN SUBS +outriggerRaces | `business.subscription`, `common.asset` | crew, race | P0 | not looked up | 3 |
| rocketryClub | Model rocketry club | 813410 | nonProfit | FIN SUBS DOCS +rocketLaunches | `business.subscription`, `common.compliance` | launch, flight card | P0 | not looked up | 3 |
| birdingTours | Birding tour operator | 561520 | soleProprietor smallBusiness | FIN BOOK +birdingDays | `industry.hospitality.reservation`, `common.place` | tour, sighting | P0 | not looked up | 3 |
| stargazingTours | Dark sky stargazing tours | 561520 | soleProprietor smallBusiness | FIN BOOK +skyNights | `industry.hospitality.reservation`, `science.measurement` | night, booking | P0 | not looked up | 3 |
| foodTours | Walking food tour company | 561520 | soleProprietor smallBusiness | FIN BOOK +tasteWalks | `industry.hospitality.reservation`, `common.place` | tour, stop | P0 | not looked up | 3 |
| brewTours | Brewery bus tours | 561520 | soleProprietor smallBusiness | FIN BOOK +brewBusTours | `industry.hospitality.reservation`, `common.place` | tour, stop | P0 | not looked up | 3 |
| atvTours | ATV tour outfitter | 713990 | soleProprietor smallBusiness | FIN ASSET BOOK DOCS +atvRides | `industry.hospitality.reservation`, `common.asset` | ride, machine | P1 | not looked up | 3 |
| jeepTours | Backcountry jeep tours | 561520 | soleProprietor smallBusiness | FIN ASSET BOOK +jeepRuns | `industry.hospitality.reservation`, `common.asset` | tour, vehicle | P0 | not looked up | 3 |
| viaFerrata | Via ferrata guide service | 713990 | soleProprietor smallBusiness | FIN BOOK DOCS +ferrataClimbs | `industry.hospitality.reservation`, `common.compliance` | climb, gear | P1 | not looked up | 3 |
| silhouetteArtist | Silhouette cutting artist | 711510 | soleProprietor smallBusiness | FIN BOOK +silhouetteEvents | `business.order` | event, booking | P0 | not looked up | 3 |
| tintypeStudio | Tintype portrait studio | 541921 | soleProprietor smallBusiness | FIN BOOK POS +plateSittings | `industry.hospitality.reservation`, `business.order` | sitting, plate | P0 | not looked up | 3 |
| carWrapShop | Vehicle wrap shop | 811121 | smallBusiness | FIN CRM WORK +wrapJobs | `business.order`, `business.project` | wrap job, proof | P1 | not looked up | 3 |
| marineInstrumentRepair | Marine instrument repair | 811219 | soleProprietor smallBusiness | FIN CRM WORK +instrumentRepairs | `business.workEffort` | instrument, repair | P0 | not looked up | 3 |
| pinballRepair | Pinball and arcade repair | 811211 | soleProprietor smallBusiness | FIN CRM WORK +pinballCalls | `business.workEffort`, `common.asset` | machine, call | P0 | not looked up | 3 |
| jukeboxRepair | Jukebox restorer | 811211 | soleProprietor smallBusiness | FIN CRM WORK +jukeboxJobs | `business.workEffort`, `business.order` | jukebox, restoration | P0 | not looked up | 3 |
| vintageRadioRepair | Vintage radio repair | 811211 | soleProprietor smallBusiness | FIN CRM WORK +radioRepairs | `business.workEffort` | set, repair | P0 | not looked up | 3 |
| slotMachineRepair | Slot machine service company | 811211 | smallBusiness | FIN CRM WORK DOCS +slotCalls | `business.workEffort`, `common.compliance` | machine, call | P1 | not looked up | 3 |
| cameraRepair | Camera repair shop | 811211 | soleProprietor smallBusiness | FIN CRM WORK +cameraRepairs | `business.workEffort` | camera, estimate | P0 | not looked up | 3 |
| mannequinRepair | Mannequin repair and rental | 811490 | soleProprietor smallBusiness | FIN CRM WORK +mannequinJobs | `business.workEffort`, `common.asset` | mannequin, order | P0 | not looked up | 3 |
| moveManager | Senior move manager | 812990 | soleProprietor smallBusiness | FIN CRM BOOK +seniorMoves | `business.project`, `business.customerRelationship` | move, task | P0 | not looked up | 3 |
| theaterRigging | Theater rigging contractor | 238290 | smallBusiness | FIN CRM WORK DOCS +riggingInspections | `business.project`, `common.compliance` | venue, inspection | P1 | not looked up | 3 |
| laserShow | Laser show company | 711190 | smallBusiness | FIN CRM DOCS +laserShows | `business.project`, `common.compliance` | show, variance | P1 | not looked up | 3 |
| droneShow | Drone light show company | 711190 | smallBusiness | FIN ASSET DOCS +droneShows | `business.project`, `common.compliance` | show, waiver | P1 | not looked up | 3 |
| projectionMapping | Projection mapping studio | 711190 | smallBusiness | FIN CRM +projectionShows | `business.project` | show, content proof | P1 | not looked up | 3 |
| iceSculptor | Ice sculpture studio | 711510 | soleProprietor smallBusiness | FIN CRM +iceOrders | `business.order` | order, delivery | P0 | not looked up | 3 |
| sandSculptor | Sand sculpture company | 711510 | soleProprietor smallBusiness | FIN CRM +sandBuilds | `business.order`, `business.project` | event, build | P0 | not looked up | 3 |
| chainsawCarver | Chainsaw carver | 711510 | soleProprietor smallBusiness | FIN CRM SHOP +carvingCommissions | `business.order`, `business.product` | commission, piece | P0 | not looked up | 3 |
| ponyRides | Pony rides and petting zoo | 713990 | soleProprietor smallBusiness | FIN BOOK ASSET +ponyParties | `business.order`, `common.asset` | party, animal | P0 | not looked up | 3 |
| infraredSauna | Infrared sauna studio | 812199 | soleProprietor smallBusiness | FIN BOOK POS SUBS +saunaSessions | `business.subscription`, `industry.hospitality.reservation` | session, member | P0 | not looked up | 3 |
| hammam | Hammam and bathhouse | 812199 | smallBusiness | FIN BOOK POS +bathVisits | `industry.hospitality.reservation`, `industry.retail.pointOfSale` | visit, treatment | P0 | not looked up | 3 |
| meditationCenter | Meditation retreat center | 813110 | nonProfit | FIN BOOK +meditationRetreats | `industry.hospitality.reservation`, `business.subscription` | retreat, room | P0 | not looked up | 3 |
| monastery | Monastery with guesthouse | 813110 | nonProfit | FIN BOOK SHOP +guesthouseStays | `industry.hospitality.reservation`, `business.product` | guest, product order | P0 | not looked up | 3 |
| lawLibrary | County law library | 519120 | government | FIN DOCS +lawLibraryRequests | `common.document` | patron, request | P0 | not looked up | 3 |
| skiJumpClub | Ski jumping club | 711211 | nonProfit | FIN SUBS +jumpMeets | `business.subscription`, `science.measurement` | jumper, meet | P0 | not looked up | 3 |
| velodrome | Velodrome | 711310 | nonProfit | FIN BOOK SUBS +trackSessions | `business.subscription`, `industry.hospitality.reservation` | track session, race | P0 | not looked up | 3 |
| furStorage | Fur cleaning and storage | 812320 | soleProprietor smallBusiness | FIN CRM +furVault | `business.order`, `common.asset` | garment, vault | P0 | not looked up | 3 |
| headlightRestoration | Mobile headlight restoration | 811121 | soleProprietor smallBusiness | FIN CRM WORK +headlightJobs | `business.workEffort` | car, stop | P0 | not looked up | 3 |
| wetsuitRepair | Wetsuit and drysuit repair | 811490 | soleProprietor smallBusiness | FIN CRM WORK +suitRepairs | `business.workEffort` | suit, repair | P0 | not looked up | 3 |
| pinstriper | Pinstriping and lettering shop | 811121 | soleProprietor smallBusiness | FIN CRM +pinstripeJobs | `business.order`, `business.project` | design, job | P0 | not looked up | 3 |
| bouquetPreservation | Wedding bouquet preservation | 812990 | soleProprietor smallBusiness | FIN CRM +bouquetFrames | `business.order`, `business.project` | bouquet, frame | P0 | not looked up | 3 |
| facePainter | Face painting company | 711510 | soleProprietor smallBusiness | FIN CRM +facePaintEvents | `business.order` | event, artist | P0 | not looked up | 3 |
| santaPerformer | Santa and holiday performer | 711510 | soleProprietor smallBusiness | FIN CRM DOCS +santaVisits | `business.order`, `common.agreement` | visit, contract | P0 | not looked up | 3 |
| caricatureArtist | Caricature artist | 711510 | soleProprietor smallBusiness | FIN CRM +caricatureEvents | `business.order` | event, invoice | P0 | not looked up | 3 |
| reenactors | Living history and reenactment society | 711310 | nonProfit | FIN SUBS +reenactmentEvents | `business.subscription`, `business.project` | event, member | P0 | not looked up | 3 |
| powwow | Powwow committee | 711310 | nonProfit | FIN DOCS +powwowDancers | `business.project`, `business.order` | dancer, vendor | P0 | not looked up | 3 |
| highlandGames | Highland games society | 711310 | nonProfit | FIN SUBS +highlandResults | `business.project`, `business.subscription` | athlete, event | P0 | not looked up | 3 |
| ninjaGym | Ninja obstacle gym | 713940 | smallBusiness | FIN SUBS BOOK +ninjaClasses | `business.subscription`, `business.order` | class, member | P0 | not looked up | 3 |
| makerspace | Community makerspace | 713940 | nonProfit | FIN SUBS BOOK +makerspaceTools | `business.subscription`, `common.asset` | member, tool | P0 | not looked up | 3 |
| goldPanning | Gold panning attraction | 713990 | soleProprietor smallBusiness | FIN POS +panningSales | `industry.retail.pointOfSale`, `business.product` | bag, sale | P0 | not looked up | 3 |
| sleddingHill | Sledding hill | 713990 | smallBusiness | FIN POS SUBS +sledHill | `industry.retail.pointOfSale`, `business.subscription` | lane, pass | P0 | not looked up | 3 |
| slotCarRaceway | Slot car raceway | 713990 | soleProprietor smallBusiness | FIN POS BOOK +slotCarRaces | `business.order`, `industry.retail.pointOfSale` | race, party | P0 | not looked up | 3 |
| fireLookoutRental | Fire lookout tower rentals | 721199 | soleProprietor smallBusiness | FIN BOOK +lookoutStays | `industry.hospitality.reservation` | lookout, stay | P0 | not looked up | 3 |
| swimTeam | Swim club | 711211 | nonProfit | FIN SUBS +swimMeets | `business.subscription` | swimmer, meet | P0 | not looked up | 3 |
| yachtClub | Yacht club | 713930 | nonProfit | FIN SUBS +clubMoorings | `business.subscription`, `common.place` | member, mooring | P0 | not looked up | 3 |
| flyingClub | Flying club | 713990 | nonProfit | FIN SUBS BOOK ASSET +clubAircraft | `business.subscription`, `common.asset` | aircraft, booking | P1 | not looked up | 3 |
| astronomyClub | Astronomy club | 813410 | nonProfit | FIN SUBS ASSET +loanerScopes | `business.subscription`, `common.asset` | member, telescope | P0 | not looked up | 3 |
| hamRadioClub | Amateur radio club | 813410 | nonProfit | FIN SUBS +clubContacts | `business.subscription` | member, contact | P0 | not looked up | 3 |
| modelAviation | Model aviation club | 813410 | nonProfit | FIN SUBS +flyingFieldEvents | `business.subscription` | member, event | P0 | not looked up | 3 |
| dockDiving | Dock diving club | 711219 | nonProfit | FIN SUBS +dockJumps | `business.subscription`, `business.order` | dog, jump | P0 | not looked up | 3 |
| agilityClub | Dog agility club | 711219 | nonProfit | FIN SUBS +agilityTrials | `business.subscription`, `business.order` | trial, run | P0 | not looked up | 3 |
| herdingTrial | Sheepdog trial association | 711219 | nonProfit | FIN SUBS +herdingEntries | `business.subscription`, `business.order` | trial, entry | P0 | not looked up | 3 |
| gardenClub | Garden club | 813410 | nonProfit | FIN SUBS +gardenClubMeetings | `business.subscription` | member, meeting | P0 | not looked up | 3 |
| quiltGuild | Quilt guild | 813410 | nonProfit | FIN SUBS +quiltShowEntries | `business.subscription` | member, show entry | P0 | not looked up | 3 |
| watershedCouncil | Watershed council | 813312 | nonProfit | FIN DOCS +streamSamples | `business.project`, `science.measurement` | project, sample | P1 | not looked up | 3 |
| canineHydrotherapy | Canine hydrotherapy center | 812910 | soleProprietor smallBusiness | FIN BOOK +hydroSessions | `business.workEffort`, `business.customerRelationship` | dog, session | P0 | not looked up | 3 |
| officeCoffee | Office coffee service | 722310 | smallBusiness | FIN INV CRM +officeCoffeeRoute | `business.order`, `common.asset` | account, delivery | P0 | not looked up | 3 |
| sbdc | Small business development center | 926110 | government | FIN CRM +sbdcClients | `business.customerRelationship`, `business.workEffort` | client, session | P0 | not looked up | 3 |
| buildingDepartment | Building department | 926120 | government | FIN DOCS +buildingPermitDesk | `common.compliance`, `business.workEffort` | permit, inspection | P2 | not looked up | 3 |
| treeBoard | Urban forestry division | 924120 | government | FIN DOCS +streetTrees | `common.place`, `common.asset` | tree, work order | P1 | not looked up | 3 |
| historicCommission | Historic preservation commission | 925120 | government | FIN DOCS +preservationReviews | `common.compliance`, `common.place` | application, facade | P1 | not looked up | 3 |
| flyballClub | Flyball club | 711219 | nonProfit | FIN SUBS +flyballTournaments | `business.subscription` | team, tournament | P0 | not looked up | 3 |
| carillonSociety | Carillon guild | 813410 | nonProfit | FIN SUBS +carillonRecitals | `business.subscription` | member, recital | P0 | not looked up | 3 |
| cottonCandy | Cotton candy and concession cart | 722330 | soleProprietor smallBusiness | FIN INV POS +concessionEvents | `business.order`, `industry.retail.pointOfSale` | event, sale | P0 | not looked up | 3 |
| coffeeCart | Mobile espresso cart | 722330 | soleProprietor smallBusiness | FIN POS +espressoCartEvents | `industry.retail.pointOfSale`, `business.order` | event, sale | P0 | not looked up | 3 |
| pigRoast | Pig roast caterer | 722320 | soleProprietor smallBusiness | FIN CRM +pigRoastEvents | `business.order` | event, order | P0 | not looked up | 3 |
| puppetTheater | Puppet theater | 711110 | nonProfit | FIN BOOK POS +puppetShows | `business.order`, `industry.hospitality.reservation` | show, seat | P0 | not looked up | 3 |
| spearfishing | Spearfishing charter | 713990 | soleProprietor smallBusiness | FIN BOOK DOCS +spearTrips | `industry.hospitality.reservation`, `business.order` | trip, diver | P0 | not looked up | 3 |
| printmakingStudio | Community print studio | 713940 | nonProfit | FIN SUBS BOOK +pressBookings | `business.subscription`, `common.asset` | member, press booking | P0 | not looked up | 3 |
| alternatorRebuild | Starter and alternator rebuilder | 811118 | soleProprietor smallBusiness | FIN INV CRM WORK +rebuildUnits | `business.workEffort`, `business.inventory` | unit, core | P0 | not looked up | 3 |
| radiatorShop | Radiator shop | 811118 | soleProprietor smallBusiness | FIN CRM WORK +radiatorJobs | `business.workEffort` | radiator, job | P0 | not looked up | 3 |
| driveshaftShop | Driveshaft shop | 811118 | soleProprietor smallBusiness | FIN CRM WORK +driveshaftJobs | `business.workEffort` | shaft, order | P0 | not looked up | 3 |
| transmissionShop | Transmission repair shop | 811113 | smallBusiness | FIN CRM WORK +transmissionJobs | `business.workEffort`, `business.order` | vehicle, estimate | P0 | not looked up | 3 |
| injectorShop | Diesel injection shop | 811118 | soleProprietor smallBusiness | FIN INV CRM WORK +injectorTests | `business.workEffort` | injector, bench test | P0 | not looked up | 3 |
| motorRewind | Electric motor rewind shop | 811310 | smallBusiness | FIN CRM WORK DOCS +motorRepairs | `business.workEffort`, `common.document` | motor, test | P1 | not looked up | 3 |
| compressorService | Air compressor service | 811310 | smallBusiness | FIN CRM WORK +compressorService | `common.asset`, `business.workEffort` | compressor, service | P0 | not looked up | 3 |
| valveRepair | Industrial valve repair | 811310 | smallBusiness | FIN CRM WORK DOCS +valveRepairs | `business.workEffort`, `common.document` | valve, test | P1 | not looked up | 3 |
| gearboxRepair | Gearbox repair shop | 811310 | smallBusiness | FIN CRM WORK DOCS +gearboxTeardowns | `business.workEffort`, `common.document` | gearbox, teardown | P1 | not looked up | 3 |
| droneRepair | Drone repair shop | 811211 | soleProprietor smallBusiness | FIN CRM WORK +droneRepairs | `business.workEffort` | drone, repair | P0 | not looked up | 3 |
| psychic | Psychic reader | 812990 | soleProprietor smallBusiness | FIN BOOK +readingBookings | `business.order`, `business.customerRelationship` | client, reading | P0 | not looked up | 3 |
| balloonDecor | Balloon decor studio | 711510 | soleProprietor smallBusiness | FIN CRM +balloonEvents | `business.order` | event, order | P0 | not looked up | 3 |
| raceTiming | Race timing company | 711320 | soleProprietor smallBusiness | FIN CRM ASSET +raceResults | `business.order`, `common.asset` | race, result | P0 | not looked up | 3 |
| roadsideMowing | Roadside mowing contractor | 561730 | smallBusiness | FIN CRM WORK +mowingCycles | `business.workEffort`, `common.place` | segment, cycle | P0 | not looked up | 3 |
| municipalCourt | Municipal court | 922110 | government | FIN DOCS +municipalDocket | `common.document`, `business.workEffort` | case, payment | P2 | not looked up | 3 |
| drugCourt | Treatment court | 922110 | government | FIN DOCS +treatmentCourt | `business.workEffort`, `common.compliance` | participant, test | P2 | not looked up | 3 |
| treasurer | County treasurer | 921130 | government | FIN DOCS +treasurerCollections | `business.workEffort` | collection, deposit | P2 | not looked up | 3 |
| civilService | Civil service commission | 921190 | government | FIN DOCS +civilServiceExams | `business.workEffort`, `common.document` | exam, eligible list | P1 | not looked up | 3 |
| fleetDepartment | Municipal fleet department | 921190 | government | FIN ASSET +cityFleet | `common.asset`, `business.workEffort` | vehicle, service | P1 | not looked up | 3 |
| childSupport | Child support enforcement office | 923130 | government | FIN DOCS +supportCases | `business.workEffort`, `common.document` | case, payment | P2 | not looked up | 3 |
| stadiumAuthority | Stadium authority | 925120 | government | FIN DOCS +stadiumEvents | `common.place`, `common.agreement` | event, lease | P1 | not looked up | 3 |
| tollBridge | Toll bridge authority | 926120 | government | FIN DOCS +tollAccounts | `business.workEffort`, `common.asset` | account, crossing | P1 | not looked up | 3 |
| canalAuthority | Canal authority | 926120 | government | FIN DOCS +lockPassages | `common.place`, `business.workEffort` | lock, passage | P1 | not looked up | 3 |
| kennelClub | All-breed kennel club | 813410 | nonProfit | FIN SUBS +kennelShows | `business.subscription` | member, show | P0 | not looked up | 3 |
| retrieverClub | Retriever field trial club | 813410 | nonProfit | FIN SUBS +fieldTrials | `business.subscription` | trial, entry | P0 | not looked up | 3 |
| poultryFanciers | Poultry fanciers association | 813410 | nonProfit | FIN SUBS +poultryShows | `business.subscription` | show, entry | P0 | not looked up | 3 |
| catFanciers | Cat fanciers club | 813410 | nonProfit | FIN SUBS +catShows | `business.subscription` | show, entry | P0 | not looked up | 3 |
| barrelRacing | Barrel racing association | 813410 | nonProfit | FIN SUBS +barrelRuns | `business.subscription` | race, run | P0 | not looked up | 3 |
| juniorLivestockSale | Junior livestock show and sale | 711310 | nonProfit | FIN +juniorSale | `business.order` | exhibitor, lot | P0 | not looked up | 3 |
| fanConvention | Fan convention organizer | 711310 | smallBusiness | FIN CRM POS +conventionBadges | `business.order` | badge, vendor | P0 | not looked up | 3 |
| parasailing | Parasail operator | 713990 | soleProprietor smallBusiness | FIN BOOK +parasailFlights | `industry.hospitality.reservation` | flight, booking | P0 | not looked up | 3 |
| burialAtSea | Burial at sea service | 812220 | soleProprietor smallBusiness | FIN CRM +seaServices | `business.order` | service, voyage | P0 | not looked up | 3 |
| vintageAudio | Vintage audio restoration | 811211 | soleProprietor smallBusiness | FIN CRM WORK +hifiRepairs | `business.workEffort` | unit, repair | P0 | not looked up | 3 |
| mobileRvTech | Mobile RV technician | 811198 | soleProprietor smallBusiness | FIN CRM WORK +rvCalls | `business.workEffort` | rig, call | P0 | not looked up | 3 |
| torqueBolting | Industrial bolting service | 811310 | smallBusiness | FIN CRM WORK DOCS +boltingRecords | `business.workEffort`, `common.document` | joint, torque record | P1 | not looked up | 3 |
| tenantUnion | Tenant union | 813319 | nonProfit | FIN SUBS +tenantIssues | `business.subscription`, `business.workEffort` | member, issue | P0 | not looked up | 3 |
| prosecutor | District attorney's office | 922130 | government | FIN DOCS +prosecutionCases | `business.workEffort`, `common.document` | case, court date | P2 | not looked up | 3 |
| paroleBoard | Parole board | 922150 | government | FIN DOCS +paroleHearings | `business.workEffort`, `common.document` | hearing, decision | P2 | not looked up | 3 |
| liquorControl | Alcohol control board | 926150 | government | FIN DOCS +liquorLicenses | `common.compliance`, `business.workEffort` | license, inspection | P1 | not looked up | 3 |
| stateLottery | State lottery | 921130 | government | FIN +lotteryRetailers | `business.workEffort`, `business.customerRelationship` | retailer, draw | P1 | not looked up | 3 |
| racingCommission | Racing commission | 926150 | government | FIN DOCS +raceDays | `common.compliance` | license, race day | P1 | not looked up | 3 |
| economicDevelopment | Economic development corporation | 926110 | government | FIN CRM +edcProspects | `business.project`, `common.place` | site, prospect | P0 | not looked up | 3 |
| visitorsBureau | Convention and visitors bureau | 926110 | government | FIN CRM +groupLeads | `business.project`, `business.customerRelationship` | lead, partner | P0 | not looked up | 3 |
| leveeDistrict | Levee district | 924110 | government | FIN ASSET DOCS +leveeInspections | `common.asset`, `common.compliance` | levee reach, inspection | P1 | not looked up | 3 |
| portDistrict | Port district | 926120 | government | FIN ASSET +berthCalls | `common.place`, `common.agreement` | berth, call | P1 | not looked up | 3 |
| agingAgency | Area agency on aging | 923130 | government | FIN DOCS +agingServices | `business.workEffort` | provider, service unit | P1 | not looked up | 3 |
| ltcOmbudsman | Long-term care ombudsman | 923130 | government | FIN DOCS +ombudsmanCases | `business.workEffort`, `common.document` | complaint, visit | P2 | not looked up | 3 |
| brandInspector | Livestock brand inspection office | 926140 | government | FIN DOCS +brandInspections | `common.compliance` | inspection, brand | P1 | not looked up | 3 |
| rentBoard | Rent stabilization board | 925110 | government | FIN DOCS +rentPetitions | `business.workEffort`, `common.document` | petition, hearing | P1 | not looked up | 3 |
| raftingOutfitter | Whitewater rafting outfitter | 713990 | smallBusiness | FIN BOOK PEOPLE +raftTrips | `industry.hospitality.reservation`, `business.workEffort` | trip, guide | P0 | not looked up | 3 |
| bikePark | Mountain bike park | 713990 | smallBusiness | FIN SUBS POS +bikePasses | `business.subscription`, `business.order` | pass, trail | P0 | not looked up | 3 |
| boosterClub | School booster club | 813410 | nonProfit | FIN SUBS +boosterFunds | `business.subscription`, `business.project` | member, fundraiser | P0 | not looked up | 3 |
| pto | Parent teacher organization | 813410 | nonProfit | FIN SUBS +ptoEvents | `business.subscription`, `business.project` | family, event | P0 | not looked up | 3 |
| schoolFoundation | School district foundation | 813211 | nonProfit | FIN CRM +teacherGrants | `business.customerRelationship`, `business.project` | donor, grant | P0 | not looked up | 3 |
| communityFoundation | Community foundation | 813211 | nonProfit | FIN CRM DOCS +foundationGrants | `business.customerRelationship`, `common.agreement` | fund, grant | P1 | not looked up | 3 |
| commodityBoard | Commodity checkoff board | 813910 | nonProfit | FIN DOCS +checkoffProjects | `business.project`, `business.workEffort` | assessment, project | P1 | not looked up | 3 |
| culturalCenter | Cultural center | 712110 | nonProfit | FIN SUBS BOOK +culturalPrograms | `business.subscription`, `business.order` | program, member | P0 | not looked up | 3 |
| retreatCenter | Retreat center | 721214 | nonProfit | FIN BOOK +retreatGroups | `industry.hospitality.reservation` | group, cabin | P0 | not looked up | 3 |
| missionAgency | Mission sending agency | 813110 | nonProfit | FIN CRM +missionSupport | `business.customerRelationship` | missionary, supporter | P0 | not looked up | 3 |
| classicalEnsemble | Classical ensemble for events | 711130 | soleProprietor smallBusiness | FIN CRM +ensembleGigs | `business.order` | event, player | P0 | not looked up | 3 |
| mineralClub | Gem and mineral club | 813410 | nonProfit | FIN SUBS +mineralTrips | `business.subscription` | member, field trip | P0 | not looked up | 3 |
| autocrossClub | Autocross club | 813410 | nonProfit | FIN SUBS +autocrossRuns | `business.subscription` | event, run | P0 | not looked up | 3 |
| trackDayOrganizer | Track day organizer | 711320 | soleProprietor smallBusiness | FIN BOOK +trackDays | `business.order` | event, driver | P0 | not looked up | 3 |
| aircraftPaint | Aircraft paint shop | 811490 | smallBusiness | FIN CRM WORK +aircraftPaintJobs | `business.workEffort` | aircraft, job | P0 | not looked up | 3 |
| aircraftInterior | Aircraft interior shop | 811420 | smallBusiness | FIN CRM WORK +interiorJobs | `business.workEffort` | aircraft, job | P0 | not looked up | 3 |
| diveContractor | Commercial diving contractor | 238990 | smallBusiness | FIN CRM WORK DOCS +diveJobs | `business.project`, `common.compliance` | job, dive | P1 | not looked up | 3 |
| hullCleaning | Hull cleaning service | 811490 | soleProprietor smallBusiness | FIN CRM +hullCleanings | `business.workEffort`, `business.subscription` | boat, cleaning | P0 | not looked up | 3 |
| marineCanvas | Marine canvas shop | 314910 | soleProprietor smallBusiness | FIN CRM WORK +canvasJobs | `business.order` | boat, job | P0 | not looked up | 3 |
| marineElectronics | Marine electronics installer | 811211 | soleProprietor smallBusiness | FIN CRM WORK +helmInstalls | `business.workEffort` | boat, install | P0 | not looked up | 3 |
| boatWinterizing | Boat winterizing and shrink wrap service | 811490 | soleProprietor smallBusiness | FIN CRM WORK +winterizeJobs | `business.workEffort` | boat, service | P0 | not looked up | 3 |
| mooringService | Mooring service | 488390 | soleProprietor smallBusiness | FIN CRM WORK +mooringChecks | `common.asset`, `business.workEffort` | mooring, inspection | P0 | not looked up | 3 |
| draperyWorkroom | Drapery workroom | 314120 | soleProprietor smallBusiness | FIN CRM WORK +draperyOrders | `business.order` | order, window | P0 | not looked up | 3 |
| emissionsTesting | Emissions testing station | 811198 | soleProprietor smallBusiness | FIN POS +emissionsTests | `business.workEffort`, `common.compliance` | vehicle, test | P0 | not looked up | 3 |
| dieselShop | Diesel truck repair shop | 811111 | smallBusiness | FIN INV CRM WORK +dieselRepairs | `business.workEffort` | truck, repair order | P0 | not looked up | 3 |
| evRepair | Electric vehicle repair shop | 811111 | soleProprietor smallBusiness | FIN CRM WORK +evRepairs | `business.workEffort` | vehicle, repair | P0 | not looked up | 3 |
| classicCarRestoration | Classic car restoration shop | 811121 | smallBusiness | FIN CRM WORK +restorationBuilds | `business.project` | car, stage | P0 | not looked up | 3 |
| ignitionInterlock | Ignition interlock provider | 811198 | smallBusiness | FIN BOOK DOCS +interlockClients | `business.workEffort`, `common.compliance` | client, calibration | P1 | not looked up | 3 |
| electronicMonitoring | Electronic monitoring provider | 561621 | smallBusiness | FIN DOCS +monitorAlerts | `business.workEffort`, `common.compliance` | client, alert | P2 | not looked up | 3 |
| pretrialServices | Pretrial services agency | 922190 | government | FIN DOCS +pretrialCheckins | `business.workEffort`, `common.compliance` | defendant, check-in | P2 | not looked up | 3 |
| handbellChoir | Community handbell choir | 711130 | nonProfit | FIN SUBS +ringerSchedule | `business.subscription` | ringer, concert | P0 | not looked up | 3 |
| scienceCenter | Science center | 712110 | nonProfit | FIN SUBS POS +scienceVisits | `business.subscription`, `business.order` | visit, program | P0 | not looked up | 3 |
| bandInstrumentRental | School band instrument rental | 532289 | smallBusiness | FIN INV SUBS +bandRentals | `common.agreement`, `common.asset` | instrument, rental | P0 | not looked up | 3 |
| writersConference | Writers conference | 711310 | nonProfit | FIN BOOK +conferenceSessions | `business.order` | attendee, session | P0 | not looked up | 3 |
| bookFestival | Book festival | 711310 | nonProfit | FIN CRM +festivalAuthors | `business.project` | author, event | P0 | not looked up | 3 |
| businessImprovementDistrict | Business improvement district | 813910 | nonProfit | FIN DOCS +bidRequests | `business.workEffort` | property, service request | P0 | not looked up | 3 |
| mainStreetProgram | Main Street program | 813910 | nonProfit | FIN CRM +mainStreetEvents | `business.project` | business, event | P0 | not looked up | 3 |
| eventDecorator | Event decorator | 541490 | soleProprietor smallBusiness | FIN CRM WORK +decorEvents | `business.order` | event, decor | P0 | not looked up | 3 |
| droneRacingLeague | Drone racing league | 711219 | nonProfit | FIN SUBS +droneHeats | `business.subscription` | pilot, heat | P0 | not looked up | 3 |
| beekeepersAssociation | Beekeepers association | 813910 | nonProfit | FIN SUBS +swarmCalls | `business.subscription` | member, swarm call | P0 | not looked up | 3 |
| communitySailing | Community sailing center | 713990 | nonProfit | FIN SUBS BOOK +sailCheckouts | `business.subscription` | member, boat | P0 | not looked up | 3 |
| skiRacingClub | Ski racing club | 813410 | nonProfit | FIN SUBS +skiRaces | `business.subscription` | racer, race | P0 | not looked up | 3 |
| skiPatrol | Volunteer ski patrol | 813410 | nonProfit | FIN DOCS +patrolIncidents | `business.workEffort` | patroller, incident | P1 | not looked up | 3 |
| alumniAssociation | Alumni association | 813410 | nonProfit | FIN SUBS CRM +alumniEvents | `business.subscription`, `business.customerRelationship` | alumnus, event | P0 | not looked up | 3 |
| scoutTroop | Scout troop | 813410 | nonProfit | FIN SUBS +scoutRanks | `business.subscription` | scout, rank | P0 | not looked up | 3 |
| rescueSquad | Volunteer rescue squad | 621910 | nonProfit | FIN DOCS +squadCalls | `business.workEffort` | call, unit | P1 | not looked up | 3 |
| wrestlingClub | Youth wrestling club | 611620 | nonProfit | FIN SUBS +wrestlingMeets | `business.subscription` | wrestler, tournament | P0 | not looked up | 3 |
| cheerGym | All-star cheer gym | 611620 | smallBusiness | FIN SUBS BOOK +cheerTeams | `business.subscription` | athlete, team | P0 | not looked up | 3 |
| colorGuard | Winter guard | 711190 | nonProfit | FIN SUBS +guardShows | `business.subscription` | member, show | P0 | not looked up | 3 |
| pipeBand | Pipe band | 711130 | nonProfit | FIN SUBS +pipeGigs | `business.subscription` | piper, gig | P0 | not looked up | 3 |
| folkDanceSociety | Folk dance society | 813410 | nonProfit | FIN SUBS +folkDances | `business.subscription` | dancer, dance | P0 | not looked up | 3 |
| bluegrassAssociation | Bluegrass association | 813410 | nonProfit | FIN SUBS +bluegrassEvents | `business.subscription`, `business.project` | member, festival | P0 | not looked up | 3 |
| denominationOffice | Denominational regional office | 813110 | nonProfit | FIN DOCS +congregationReports | `business.customerRelationship` | congregation, report | P0 | not looked up | 3 |
| campusMinistry | Campus ministry | 813110 | nonProfit | FIN SUBS +campusGatherings | `business.subscription` | student, gathering | P0 | not looked up | 3 |
| prisonMinistry | Prison ministry | 813110 | nonProfit | FIN DOCS +prisonVisits | `business.workEffort` | volunteer, visit | P1 | not looked up | 3 |
| modelingAgency | Modeling agency | 711410 | smallBusiness | FIN CRM +modelBookings | `business.order` | model, booking | P0 | not looked up | 3 |
| intimacyCoordinator | Intimacy coordinator | 711510 | soleProprietor smallBusiness | FIN CRM DOCS +intimacyScenes | `business.workEffort` | production, scene | P0 | not looked up | 3 |
| extrasCasting | Background casting agency | 711410 | smallBusiness | FIN CRM +extrasCalls | `business.order` | shoot day, extra | P0 | not looked up | 3 |
| craftServices | Film craft services | 722320 | soleProprietor smallBusiness | FIN CRM +craftDays | `business.order` | production, shoot day | P0 | not looked up | 3 |
| costumeDesigner | Costume designer for productions | 711510 | soleProprietor smallBusiness | FIN CRM WORK +costumeBuilds | `business.project` | actor, costume | P0 | not looked up | 3 |
| makeupArtist | Makeup artist | 812199 | soleProprietor smallBusiness | FIN BOOK +makeupBookings | `industry.hospitality.reservation` | client, booking | P0 | not looked up | 3 |
| homeInventory | Home inventory service | 561990 | soleProprietor smallBusiness | FIN CRM DOCS +homeInventories | `common.document` | home, item | P0 | not looked up | 3 |
| dinosaurPark | Dinosaur park | 713990 | smallBusiness | FIN POS +dinoTickets | `business.order` | ticket, attraction | P0 | not looked up | 3 |
| mineTour | Historic mine tour | 712120 | smallBusiness | FIN BOOK POS +mineTours | `industry.hospitality.reservation` | tour, guest | P0 | not looked up | 3 |
| ghostTownAttraction | Ghost town attraction | 712120 | smallBusiness | FIN POS +ghostTownTickets | `business.order` | ticket, building | P0 | not looked up | 3 |
| murderMysteryDinner | Murder mystery dinner theater | 711110 | smallBusiness | FIN BOOK POS +mysteryShows | `industry.hospitality.reservation` | show, party | P0 | not looked up | 3 |
| magicTheater | Magic theater | 711110 | smallBusiness | FIN BOOK POS +magicShows | `industry.hospitality.reservation` | show, seat | P0 | not looked up | 3 |
| stageHypnotist | Stage hypnotist | 711510 | soleProprietor smallBusiness | FIN CRM +hypnoShows | `business.order` | show, client | P0 | not looked up | 3 |
| gunShowPromoter | Gun show promoter | 561920 | smallBusiness | FIN CRM +gunShowTables | `business.order` | show, table | P0 | not looked up | 3 |
| collectiblesShow | Coin and card show promoter | 561920 | soleProprietor smallBusiness | FIN CRM +cardShowTables | `business.order` | show, table | P0 | not looked up | 3 |
| consumerShowProducer | Home and boat show producer | 561920 | smallBusiness | FIN CRM +consumerShows | `business.order`, `business.project` | show, exhibitor | P0 | not looked up | 3 |
| stateFair | State fair | 711310 | government | FIN POS BOOK +fairVendors | `business.order`, `business.project` | fair, vendor | P0 | not looked up | 3 |
| monsterTruckShow | Monster truck show | 711212 | smallBusiness | FIN POS +monsterEvents | `business.order` | event, ticket | P0 | not looked up | 3 |
| mudBogPark | Mud bog park | 713990 | soleProprietor smallBusiness | FIN POS +mudEntries | `business.order` | event, entry | P0 | not looked up | 3 |
| airShow | Air show | 711310 | nonProfit | FIN POS CRM +airShowActs | `business.project`, `business.order` | performer, ticket | P0 | not looked up | 3 |
| balloonFestival | Hot air balloon festival | 711310 | nonProfit | FIN POS CRM +balloonLaunches | `business.project` | pilot, launch | P0 | not looked up | 3 |
| cyclingClub | Cycling club | 813410 | nonProfit | FIN SUBS +clubRides | `business.subscription` | member, ride | P0 | not looked up | 3 |
| runningClub | Running club | 813410 | nonProfit | FIN SUBS +groupRuns | `business.subscription` | member, run | P0 | not looked up | 3 |
| aquaticCenter | Municipal aquatic center | 713940 | government | FIN SUBS POS PEOPLE +aquaticPasses | `business.subscription` | pass, lane | P0 | not looked up | 3 |
| waterPoloClub | Water polo club | 813410 | nonProfit | FIN SUBS +poloTournaments | `business.subscription` | player, tournament | P0 | not looked up | 3 |
| paddlingClub | Paddling club | 813410 | nonProfit | FIN SUBS +paddleTrips | `business.subscription` | member, trip | P0 | not looked up | 3 |
| fossilPreparator | Fossil preparator | 712110 | soleProprietor smallBusiness | FIN CRM WORK +fossilJackets | `business.workEffort` | specimen, jacket | P1 | not looked up | 3 |
| foxHuntClub | Mounted hunt club | 713990 | nonProfit | FIN SUBS +huntMeets | `common.membership`, `common.event` | meet, fixture card | P0 | not looked up | 3 |
| stateWildlifeAgency | State wildlife agency | 924120 | government | FIN DOCS +tagDraws | `industry.publicSector.license` | tag draw, harvest report | P1 | not looked up | 3 |
| lockAndDam | Lock and dam operator | 488310 | government | FIN WORK DOCS +lockages | `common.asset` | lockage, vessel | P1 | not looked up | 3 |
| lighthouseSociety | Lighthouse preservation society | 712120 | nonProfit | FIN SUBS BOOK +lighthouseTours | `common.membership`, `common.event` | tour, keeper stay | P0 | not looked up | 3 |
| canalBoatHire | Canal boat hire | 532284 | smallBusiness | FIN BOOK +canalBoats | `industry.hospitality.reservation`, `common.asset` | boat, mooring | P0 | not looked up | 3 |
| waxMuseum | Wax museum | 712110 | smallBusiness | FIN POS +waxFigures | `common.asset` | figure, sitting | P0 | not looked up | 3 |
| travelingCarnival | Traveling carnival | 713990 | smallBusiness | FIN POS WORK +carnivalStops | `common.event`, `common.asset` | ride, lot layout | P1 | not looked up | 3 |
| beautyPageant | Pageant organizer | 711310 | smallBusiness | FIN BOOK DOCS +pageantScores | `common.event` | contestant, score | P1 | not looked up | 3 |
| spellingBee | Spelling bee organizer | 611710 | nonProfit | FIN BOOK +beeRounds | `common.event` | speller, round | P1 | not looked up | 3 |
| serviceClub | Service club | 813410 | nonProfit | FIN SUBS +serviceProjects | `common.membership`, `common.event` | project, meeting | P0 | not looked up | 3 |
| herbarium | Herbarium | 712120 | nonProfit | FIN DOCS +herbariumSheets | `common.dataset` | specimen, loan | P1 | not looked up | 3 |
| arboretum | Arboretum | 712130 | nonProfit | FIN SUBS POS +arboretumTrees | `common.membership`, `common.place` | accession, bed | P1 | not looked up | 3 |
| cryonicsProvider | Cryonics provider | 812990 | nonProfit | FIN SUBS DOCS +cryoDewars | `common.agreement` | patient, dewar | P2 | not looked up | 3 |
| funeralRemoval | Funeral removal service | 812210 | smallBusiness | FIN WORK DOCS +removalRuns | `business.workEffort` | removal call, decedent | P1 | not looked up | 3 |
| ashScattering | Ash scattering service | 812220 | soleProprietor smallBusiness | FIN BOOK DOCS +scatterings | `common.event` | scattering, location | P0 | not looked up | 3 |
| canineRehab | Canine rehabilitation center | 812910 | smallBusiness | FIN BOOK +canineRehab | `personal.pets` | session, gait | P1 | not looked up | 3 |
| equineMassage | Equine massage therapist | 812990 | soleProprietor smallBusiness | FIN BOOK +horseSessions | `personal.pets` | session, barn | P0 | not looked up | 3 |
| towerClockRestorer | Tower clock restorer | 811490 | soleProprietor smallBusiness | FIN CRM WORK +towerClocks | `business.workEffort`, `common.asset` | clock, movement | P1 | not looked up | 3 |
| ultimateClub | Ultimate frisbee club | 713940 | nonProfit | FIN SUBS BOOK +ultimateGames | `common.membership`, `common.event` | team, game | P0 | not looked up | 3 |
| simRacingCenter | Sim racing center | 713120 | smallBusiness | FIN BOOK POS +simRigs | `industry.hospitality.reservation` | rig, lap time | P0 | not looked up | 3 |
| snorkelTour | Snorkel tour operator | 487210 | smallBusiness | FIN BOOK POS +snorkelTrips | `industry.hospitality.reservation`, `industry.travel.route` | trip, gear size | P0 | not looked up | 3 |
| fronton | Jai alai fronton | 713210 | smallBusiness | FIN POS DOCS +frontonMatches | `common.event` | match, wager pool | P2 | not looked up | 3 |
| sportsbook | Sportsbook | 713290 | smallBusiness | FIN DOCS +betMarkets | `common.compliance` | market, bet slip | P2 | not looked up | 3 |
| fantasyLeague | Fantasy sports league host | 713990 | smallBusiness | FIN SUBS +fantasyRosters | `common.membership` | roster, matchup | P1 | not looked up | 3 |
| glacierTours | Glacier tour operator | 487990 | smallBusiness | FIN BOOK +glacierTrips | `industry.travel.route`, `industry.travel.reservation` | trip, crampon size | P0 | not looked up | 3 |
| stormChaseTours | Storm chasing tours | 561520 | smallBusiness | FIN BOOK +chaseTours | `industry.travel.reservation` | tour week, intercept | P0 | not looked up | 3 |
| snowcatSkiing | Snowcat skiing operator | 713920 | smallBusiness | FIN BOOK +catSkiing | `industry.hospitality.reservation` | cat, run | P0 | not looked up | 3 |
| lanternFestival | Lantern festival producer | 711310 | smallBusiness | FIN POS BOOK +lanternNights | `common.event` | lantern, launch site | P1 | not looked up | 3 |
| regattaCommittee | Sailing regatta committee | 711310 | nonProfit | FIN BOOK +regattaRaces | `common.event` | boat entry, race result | P1 | not looked up | 3 |
| cookOffCircuit | Barbecue cook-off circuit | 711310 | nonProfit | FIN BOOK +cookOffScores | `common.event` | team, turn-in score | P1 | not looked up | 3 |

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
Users: fullServiceRestaurant, quickServiceRestaurant, cafeCoffeeShop, foodTruck, hotel, resort, golfCourse, bowlingCenter,
musicVenue, familyEntertainmentCenter, `amusementPark`, `skiResort`, `casino`, `movieTheater`, `zooAquarium`,
`retailBakery`, `ghostKitchen`, `foodHall`, `minorLeagueTeam`.

Screens:
- station tickets, and the expo view of all stations by check — kanban — pattern: kanban
- 86 list (items out of stock) — list report — pattern: list report
- ticket times report — report — pattern: report
- stations and routing settings — settings — has: universal.composed.settingsPanel

Models: missing `industry.hospitality.dining` `station`, `kitchenTicket`, `kitchenTicketLine`, `routingRule`; uses
`menuItem` and the missing `check` and `checkLine`.

### +recipes
Menus, recipes with sub-recipes and yields, plate cost from supplier prices, allergens, prep lists and waste.
Users: fullServiceRestaurant, quickServiceRestaurant, cafeCoffeeShop, barNightclub (pour specs), foodTruck, caterer,
bedAndBreakfast, `retailBakery`, `ghostKitchen`, `foodHall`.

Screens:
- menus — list report — has: `universal.screen.recordTable` over `industry.hospitality.dining.menuItem`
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
- reservations — list report — has: `universal.screen.recordTable` over `industry.hospitality.reservation.reservation`
- covers by slot — calendar — has: `universal.screen.recordCalendar` over `industry.hospitality.reservation.reservation`
- reservation (party, time, table, notes) — object page — has: industry.hospitality.reservation.reservationDetail
- seat parties on the floor plan — map — has: `universal.screen.recordBoard` over `industry.hospitality.dining.restaurantTable`
- waitlist with quoted waits — worklist — pattern: worklist
- guest book (allergies, occasions, visits) — object page — pattern: object page
- book a table online — booking — has: universal.screen.booking
- slots, turn times and pacing — settings — has: universal.composed.settingsPanel

Models: uses `industry.hospitality.reservation.reservation`, `industry.hospitality.dining.restaurantTable`;
missing `partyWaitlistEntry`, `guestProfile`, `seatingSlot`.

### +restaurantOps
How a restaurant runs its shifts and its numbers: tip pools and tip-outs, labour against sales, the schedule built
against forecast covers, and the daily flash with prime cost. Users: fullServiceRestaurant, quickServiceRestaurant,
cafeCoffeeShop, barNightclub, musicVenue, `ghostKitchen`, `foodHall`.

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
app shows, and the handoff shelf. Users: fullServiceRestaurant, quickServiceRestaurant, cafeCoffeeShop, foodTruck,
`ghostKitchen`, `foodHall`.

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
Users: caterer, foodTruck (private events and catering), fullServiceRestaurant, hotel, resort, golfCourse, `groceryStore`,
`weddingVenue`.

Screens:
- event orders — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- event order with lines — transaction entry — pattern: transaction entry
- banquet event order sheet — document view — pattern: document view
- deposit and payment schedule — list report — has: `universal.screen.recordTotals` over `business.payment.payout` (as a start; needs inbound)
- staffing for an event — calendar — has: `universal.composed.shiftRoster`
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
Users: hotel, resort, bedAndBreakfast, `skiResort`, `vacationClub`.

Screens:
- room grid (rooms by night) — gantt — has: `universal.composed.roomGrid`
- reservations — list report — has: `universal.screen.recordTable` over `industry.hospitality.reservation.reservation`
- reservation — object page — has: industry.hospitality.reservation.reservationDetail
- arrivals calendar — calendar — has: `universal.screen.recordCalendar` over `industry.hospitality.reservation.reservation`
- check-in — wizard — has: industry.hospitality.stay.checkIn
- guest folio — transaction entry — has: industry.hospitality.stay.folio
- in-house guests — list report — has: `universal.screen.recordTable` over `industry.hospitality.stay.guestStay`
- housekeeping board — kanban — has: `universal.screen.recordBoard` over `industry.hospitality.room.room`
- rooms and room types — list report — has: `universal.screen.recordTable` over `industry.hospitality.room.room`, industry.hospitality.room.roomTypes
- rate calendar — report — pattern: report
- night audit — task list — pattern: task list
- booking engine for guests — booking — has: universal.screen.booking

Models: uses `industry.hospitality.room` and `stay`, `reservation` (room subtype); missing `ratePlan`,
`rateCalendar`, `channelBooking`, `guestProfile`, `groupBlock`, `nightAudit`, `bed`.

### +resortActivities
What guests do at a resort besides sleep: scheduled activities and classes with places to book, cabanas, beach chairs and
other numbered spots by day, each guest's plan for the stay, and the charges posted to the room.
Users: resort.

Screens:
- activity schedule — calendar — pattern: calendar
- book an activity — booking — has: universal.screen.booking
- guest itinerary — gantt — has: `universal.composed.guestItinerary`
- cabanas and beach chairs by day — drawing — has: `universal.composed.slotBoard`
- charges to the room — transaction entry — has: industry.hospitality.stay.folio

Models: uses `industry.hospitality.stay` and `reservation`; missing `activity`, `activitySession`, `spotBooking`,
`guestItinerary`.

### +siteRental
Rentable sites on a map with transient stays and seasonal contracts, and metered utilities billed per site.
Users: campgroundRvPark, marina.

Screens:
- site map with availability — map — has: `universal.screen.recordCards` over `common.place.place` (as a start; needs availability by date)
- site grid (sites by night) — gantt — has: `universal.composed.roomGrid`
- booking a site — booking — has: universal.screen.booking
- seasonal contracts — list report — has: `universal.screen.recordTable` over `industry.realEstate.lease.lease`
- meter reads round — mobile task — pattern: mobile task
- arrivals and departures — calendar — has: `universal.screen.recordCalendar` over `industry.hospitality.reservation.reservation`

Models: uses `industry.realEstate.property` (`unit` as a site or slip), `industry.realEstate.lease`,
`industry.hospitality.reservation`; missing `site` or `slip` subtypes of `unit`, `vessel`, `seasonalContract`,
`meterReading` (shared with +meterBilling), `siteRule`.

### +classes
Scheduled group classes with capacity, waitlists, packs and check-in, plus private lessons through BOOK.
Users: fitnessStudio, gym, martialArtsSchool, danceStudio, golfCourse, museum, publicLibrary, parksDepartment,
tutoringCenter, sportsInstruction, `zooAquarium`, `climbingGym`, `firearmsDealer`, `dogTrainer`.

Screens:
- class schedule — calendar — has: industry.education.course.weeklySchedule
- class types — card list — has: industry.education.course.courseCatalog
- class roster and check-in — mobile task — has: industry.education.enrolment.roster,
  industry.education.enrolment.takeAttendance
- book a class (member) — booking — has: universal.screen.booking
- packs and memberships — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- instructor substitutions — worklist — pattern: worklist
- rank progress (martial arts) — object page — pattern: object page

Models: uses `industry.education.course` (`classSection`, `classMeeting`), `industry.education.enrolment`
(`attendance`), `business.subscription`; missing `classType`, `classSession`, `classBooking`, `classPack`, `checkIn`,
`rank`, `rankAward` (the `business.class` subject of businesses.md).

### +registration
Enrolls people in seasons, camps and programs through forms: eligibility, guardians, waivers, fees with discounts and
scholarships, placement on rosters, and waitlists.
Users: martialArtsSchool, danceStudio, eventOrganizer, sportsClub, membershipAssociation, parksDepartment, `sportsInstruction`, `eventPlanner`, `summerCamp`, `equestrianCenter`.

Screens:
- program catalog — card list — has: industry.education.course.courseCatalog
- registration form — wizard — has: universal.composed.wizard
- registrations — list report — has: `universal.screen.recordBoard` over `industry.education.enrolment.enrolment`
- roster placement — kanban — pattern: list report (missing drag-free placement board)
- waitlist — worklist — pattern: worklist
- form builder — settings — pattern: settings

Models: uses `industry.education.enrolment`, `industry.education.student` (`guardian`), `business.invoice`; missing
`registrationForm`, `formSubmission` (shared with MKT's forms), `scholarship`, `waitlistEntry`, `consent`.

### +leagues
Teams, seasons, fixtures, results and standings, with officials and fields.
Users: sportsClub, bowlingCenter, golfCourse, parksDepartment.

Screens:
- seasons and divisions — list report — pattern: list report
- team roster — object page — pattern: object page
- fixture schedule — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- enter result or score — mobile task — pattern: mobile task
- standings — report — pattern: report
- field and lane allocation — gantt — has: `universal.composed.resourceDay`

Models: uses `common.event`, `common.place`, `common.party`; missing `league`, `season`, `division`, `team`,
`rosterSpot`, `fixture`, `result`, `standing`, `official`.

### +ticketing
Sells admissions to dated performances, sessions or timed entry: seat maps or general admission, price levels, holds,
scanning at the door, and season or member benefits.
Users: barNightclub, danceStudio, familyEntertainmentCenter, theaterCompany, musicVenue, eventOrganizer, museum,
sportsClub, parksDepartment, `amusementPark`, `movieTheater`, `zooAquarium`, `minorLeagueTeam`.

Screens:
- performances — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- seat map selection — booking — has: `universal.composed.slotBoard`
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
- season — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- production — object page — pattern: object page
- cast and crew — list report — has: `universal.screen.recordTable` over `business.humanResources.employee` (as a start)
- rehearsal calendar with conflicts — calendar — pattern: calendar
- run sheet — document view — has: universal.docs.report (as a start)
- production budget — report — has: business.budget.budgetGrid

Models: uses `business.project`, `business.workEffort`, `business.budget`, `common.event`; missing `production`,
`castMember`, `crewRole`, `rehearsal`, `conflict`, `runSheetCue`.

### +venueEvents
Books acts and rentals into a venue: holds on dates, offers, deals (guarantee, door split, bar minimum), advancing and
the night's settlement.
Users: barNightclub, musicVenue, eventOrganizer, theaterCompany (rentals).

Screens:
- holds calendar — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- offers pipeline — kanban — has: business.customerRelationship.pipelineBoard
- deal — object page — pattern: object page
- settlement — transaction entry — pattern: transaction entry
- advance sheet — document view — pattern: document view

Models: uses `common.event`, `common.agreement`, `business.payment.payout`; missing `hold`, `offer`, `deal`,
`settlement`, `settlementLine`, `advanceSheet`.

### +teeSheet
Tee times with players, carts and rates, member and guest rules, outings and rounds.
Users: golfCourse, resort (and municipal courses run by a parksDepartment).

Screens:
- tee sheet for a day — calendar — pattern: calendar (a slot grid by interval and course)
- book a tee time (public) — booking — has: universal.screen.booking
- check-in at the pro shop — register — pattern: register
- rounds played — analytical list — pattern: analytical list
- booking rules — settings — has: universal.rule.decisionTableEditor

Models: uses `business.pricing`, `common.membership`; missing `teeTime`, `teeTimePlayer`, `round`, `cart`,
`bookingWindowRule`.

### +fundraising
Donors and households, gifts, pledges, campaigns, acknowledgements and year-end statements; posts gifts to funds.
Users: theaterCompany, museum, sportsClub, religiousCongregation, smallCharity, membershipAssociation, publicLibrary,
volunteerFireDepartment, foodBank, homelessShelter, socialServices, `privateSchool`, `zooAquarium`, `summerCamp`, `animalShelter`, `privateCollege`, `regenAgNonprofit`, `creditCounseling`. The same app as the nonprofit's in businesses.md.

Screens:
- donor — object page — has: business.fundraising.donorOverview
- gifts — list report — has: business.fundraising.donationsList
- gift entry batch — transaction entry — pattern: transaction entry
- campaign progress — overview — has: business.fundraising.campaignThermometer, business.fundraising.campaignCard
- acknowledgements — worklist — has: business.fundraising.acknowledgements
- year-end giving statement — document view — pattern: document view
- pledges due — list report — pattern: list report

Models: uses `business.fundraising` (all), `business.accounting.fund`, `common.membership.householdMembership`;
missing `inKindGift`, `acknowledgement`, `givingStatement`, `recurringGift`, `grant`.

### +volunteers
Opportunities, shifts, sign-up, hours, waivers and screening status.
Users: theaterCompany, eventOrganizer, museum, sportsClub, religiousCongregation, smallCharity, publicLibrary,
volunteerFireDepartment, foodBank, homelessShelter, socialServices, hospice, `zooAquarium`, `politicalCampaign`, `animalShelter`, `thriftConsignment`, `regenAgNonprofit`, `farmersMarketOrganizer`.

Screens:
- opportunities — card list — has: universal.collection.cardList
- volunteers — list report — has: common.party.directory
- shift sign-up — booking — has: universal.screen.booking
- shift roster — calendar — has: `universal.composed.shiftRoster` (needs the `business.scheduling` resource calendar)
- hours log and approval — worklist — has: universal.rule.approvalInbox
- volunteer — object page — has: common.party.personProfile

Models: missing `business.volunteer` (`volunteer`, `volunteerOpportunity`, `volunteerShift`, `volunteerHours`),
`consent`, `credential` (screening and certifications).

### +grants
Grants applied for and awarded: pipeline, requirements and reports due, restricted funds; a grantmaker variant reviews
and pays applications.
Users: theaterCompany, museum, smallCharity, regenAgNonprofit, smallMunicipality, publicLibrary,
volunteerFireDepartment, `zooAquarium`, `animalShelter`, `specialDistrict`, `foodBank`, `farmersMarketOrganizer`, `creditCounseling`.

Screens:
- grant pipeline — kanban — has: business.customerRelationship.pipelineBoard
- grant — object page — pattern: object page
- requirements due — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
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
- farms on a map — map — has: `universal.screen.recordMap` over `industry.agriculture.field.field`
- farm visit notes — mobile task — pattern: mobile task
- transition plan by practice (cover crops, no-till, grazing, compost) — object page — pattern: object page
- cohorts and peer mentors — card list — pattern: card list
- field days and workshops — calendar — pattern: calendar
- workshop registration — create and edit form — pattern: create and edit form

Models: `common.party`, `common.event`; missing *enrolledFarm*, *farmVisit*, *transitionPlan*, *practice*, *cohort*,
*mentorPair*.

### +soilMonitoring
Measuring the land over years: soil carbon samples by depth with bulk density, infiltration and biology tests,
monitoring sites with photo points, biodiversity surveys, and each farm's baseline against its re-sampling. Users:
regenAgNonprofit.
- soil carbon samples by depth — transaction entry — pattern: transaction entry
- infiltration and biology tests — list report — pattern: list report
- monitoring sites with photo points — map — pattern: map
- biodiversity surveys (birds, pollinators, plants) — transaction entry — pattern: transaction entry
- baseline against re-sampling by farm — analytical list — pattern: analytical list
- lab results — list report — has: `universal.screen.recordTotals` over `industry.agriculture.field.soilSample`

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
- credit batches (MRV) — list report — pattern: list report
- credit buyers and payments shared to farmers — list report — pattern: list report
- impact report — document view — has: `universal.docs.report`

Models: missing *practiceAdoption*, *outcomeVerification*, *creditBatch*, *creditBuyer*, *creditShare*.

### +landAccess
Land held and land shared, and money earned: conservation easements with their monitoring visits, incubator plots and
farmland leased to new farmers, the CSA and farm stand, plant sales and a seed library, and unrelated business income.
Users: regenAgNonprofit.
- conservation easements — list report — pattern: list report
- easement monitoring visits — mobile task — pattern: mobile task
- incubator plots and farmland leases — map — pattern: map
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
- child check-in kiosk — mobile task — pattern: mobile task (label printing and security codes)
- attendance by service — analytical list — pattern: analytical list
- small groups — card list — has: universal.collection.cardList
- service plan and rota — calendar — has: `universal.screen.recordCalendar` over `common.event.event` (as a start)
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
- object images — card list — has: `universal.screen.recordCards` over `common.media.mediaItem`
- storage locations — hierarchy — has: `universal.screen.recordTree` over `common.place.place`
- loans — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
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
Users: petGroomingBoarding, dogWalkerPetSitter, vetClinic, `petStore`, `dogTrainer`.

Screens:
- pet — object page — pattern: object page (`personal.pets` screens are for an owner, not a business)
- kennel occupancy — gantt — has: `universal.composed.roomGrid`
- daycare check-in — mobile task — pattern: mobile task
- feeding and medication round — task list — pattern: task list
- vaccinations expiring — worklist — pattern: worklist
- report card — document view — has: `universal.composed.reportCard`
- walk visits on a map — map — has: `universal.screen.recordMap` over `business.shipment.shipment` (as a start) — for: walks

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
- delivery routes — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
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
- garments on a ticket — transaction entry — pattern: transaction entry
- prices by garment and service — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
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
- assembly to tickets — mobile task — pattern: mobile task
- conveyor slots — list report — pattern: list report
- bagging — worklist — pattern: worklist

Models: `business.workEffort`; missing *machineLoad*, *stationCount*, *reclean*, *rackSlot*, *assemblyScan*.

### +cleanerRoutes
Pickup and delivery: route customers with standing weekly pickups, a driver screen that scans bags at pickup and
drop-off, 24-hour drop lockers, and hotel valet and corporate accounts. Users: dryCleaner, laundromat.
- route customers and standing pickups — list report — pattern: list report
- driver's route with bag scans — mobile task — has: `universal.composed.routeLine`
- drop lockers — list report — pattern: list report
- hotel and corporate accounts — list report — pattern: list report

Models: `business.shipment`; missing *routeCustomer*, *bagScan*, *dropLocker*, *corporateAccount*.

### +alterations
Sewing and specialty work: alteration tickets with measurements and fittings, the seamstress queue, wedding gown
cleaning and preservation, leather, suede and rugs sent to specialists and tracked back, and household items. Users:
dryCleaner, `clothingBoutique`, `bridalShop`.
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
- solvent purchases and usage — register — pattern: list report
- weekly leak checks — checklist — pattern: checklist
- hazardous waste manifests — list report — pattern: list report
- boiler inspections — calendar — pattern: calendar
- machine maintenance — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`

Models: `common.asset`; missing *solventLog*, *leakCheck*, *wasteManifest*, *boilerInspection*.

### +arrangements
A funeral case from first call to disposition: decedent and informant, the services chosen against the General Price
List, the itemised statement, vital record fields, permits, merchandise and preneed contracts.
Users: funeralHome (cemeteries and crematories, 812220, as a later variant).

Screens:
- cases — list report — pattern: list report
- case — object page — pattern: object page
- arrangement conference — wizard — has: universal.composed.wizard
- General Price List — document view — pattern: document view
- statement of funeral goods and services selected — transaction entry — pattern: transaction entry
- service schedule — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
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
Users: autoRepair, mobileMechanic, autoBody, deviceRepair, marina, `tireShop`.

Screens:
- repair orders by stage — kanban — has: `universal.screen.recordBoard` over `industry.realEstate.maintenance.maintenanceRequest` (as a start)
- repair order — object page — pattern: object page
- inspection with photos — mobile task — pattern: mobile task
- estimate and authorisation — transaction entry — pattern: transaction entry
- technician board and clock — kanban — has: `universal.screen.recordBoard` over `industry.manufacturing.workCenter.workCenter` (as a start)
- canned jobs — list report — pattern: list report
- declined work follow-up — worklist — pattern: worklist
- customer vehicles — list report — pattern: list report
- vehicle with service history — object page — pattern: object page
- parts on the repair order (quoted, ordered, received) — worklist — pattern: worklist
- parts quotes from suppliers for a job — transaction entry — pattern: transaction entry
- cores owed and returned — list report — pattern: list report
- parts returns and warranty parts claims — list report — pattern: list report
- sublet work sent out — list report — pattern: list report
- flagged against clocked hours by technician — analytical list — pattern: analytical list
- send the inspection and estimate to the customer — wizard — has: `universal.composed.estimateSend`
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
mobileMechanic, autoBody, `tireShop`.
- decode a VIN or plate at check-in — create and edit form — pattern: create and edit form
- labor times by vehicle and job — list report — pattern: list report
- parts catalog by vehicle — list report — has: `universal.composed.partsCatalog`
- maintenance schedule by mileage — report — pattern: report

Models: missing *vinDecode*, *laborGuideEntry*, *catalogPart*, *maintenanceSchedule* (from licensed data sources).

### +shopCompliance
A repair shop's legal records: the state repair act record of each job (the written estimate, the authorization with
its time and method, replaced parts offered back), refrigerant recovered under EPA Section 609, waste oil, filter,
coolant and tire manifests, and state safety and emissions inspections where the shop is licensed for them.
Technician certifications (ASE, EPA 609) are LOG credentials. Users: autoRepair, mobileMechanic, autoBody, `tireShop`.
- repair act record by repair order — register — has: `universal.composed.repairAuthorizations`
- refrigerant recovered and recycled — register — pattern: register
- waste manifests (oil, filters, coolant, tires) — list report — pattern: list report
- state safety and emissions inspections — transaction entry — pattern: transaction entry

Models: missing *repairAuthorizationRecord*, *refrigerantRecovery*, *wasteManifest*, *stateInspection*.

### +fleetAccounts
Fleet customers: their vehicles, purchase orders and approval limits, preventive maintenance by vehicle, and one
statement a month. Users: autoRepair, mobileMechanic, carWash, `tireShop`.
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
- units and owners — list report — has: `universal.screen.recordBoard` over `industry.realEstate.property.unit`
- owner account ledger — transaction entry — has: business.invoice.statement
- assessment run — wizard — has: universal.composed.wizard
- violations — kanban — has: `universal.screen.recordTable` over `industry.publicSector.inspection.violation` (as a start)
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
- applications — list report — has: `universal.screen.recordTable` over `industry.publicSector.permit.permitApplication`
- application — object page — has: industry.publicSector.permit.applicationDetail
- review progress — worklist — has: industry.publicSector.permit.reviewProgress
- permits by stage — kanban — has: `universal.screen.recordBoard` over `industry.publicSector.permit.permitApplication`
- inspections — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.inspection.inspection`
- inspection result in the field — mobile task — has: industry.publicSector.inspection.inspectionDetail
- apply online (public) — wizard — has: universal.composed.wizard

Models: uses `industry.publicSector.permit` and `inspection`; missing `parcel` (link to the county's), `contractor
registration` (a `credential`), `certificateOfOccupancy`.

### +licensing
Business, pet, liquor and other licences the government issues, with renewals and fees.
Users: smallMunicipality.

Screens:
- licences — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- licence — object page — has: industry.publicSector.license.licenseDetail
- renewals due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- licence certificate — document view — has: industry.publicSector.license.licenseCard

Models: uses `industry.publicSector.license`; nothing main missing.

### +serviceRequests
Residents' requests and complaints (potholes, code enforcement) routed to departments, tracked to closure.
Users: smallMunicipality, specialDistrict, communityAssociation could reuse it for maintenance requests.

Screens:
- requests — list report — has: `universal.screen.recordTable` over `industry.publicSector.caseManagement.case`
- request — object page — has: industry.publicSector.caseManagement.caseDetail
- requests by stage — kanban — has: `universal.screen.recordBoard` over `industry.publicSector.caseManagement.case`
- requests map — map — has: `universal.screen.recordMap` over `industry.publicSector.caseManagement.serviceRequest`
- trend — analytical list — has: `universal.screen.recordChart` over `industry.publicSector.caseManagement.channelTotal`
- report a problem (public) — wizard — has: universal.composed.wizard

Models: uses `industry.publicSector.caseManagement`; nothing main missing.

### +publicRecords
Public records requests with statutory deadlines, fees, redaction and release; and retention schedules on the
government's records.
Users: smallMunicipality, specialDistrict, publicLibrary.

Screens:
- requests — list report — pattern: list report
- request — object page — pattern: object page
- deadlines — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline` (as a start)
- release package — document view — has: common.document.reader
- retention schedule — settings — pattern: list report

Models: uses `common.document`, `industry.publicSector.caseManagement` (a request as a case subtype); missing
`recordsRequest`, `responsiveDocument`, `redaction`, `retentionSchedule`, `exemptionCitation`.

### +meetings
Board and council meetings: notice deadlines, agendas, packets, minutes, motions and votes, published to the public.
Users: religiousCongregation, membershipAssociation, communityAssociation, smallMunicipality, specialDistrict,
publicLibrary, volunteerFireDepartment, `waterUtility`, `laborUnion`, `electricCoop`, `gasUtility`, `groceryCoop`.

Screens:
- meetings — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- agenda builder — object page — has: `universal.screen.recordCalendar` over `common.event.event`
- packet — document view — has: common.document.reader
- minutes — document view — has: common.document.editor
- motions and votes — transaction entry — pattern: transaction entry
- public meeting archive — list report — has: `universal.screen.recordTable` over `common.document.document`

Models: uses `common.event`, `common.document` (`minutes` kind); missing `agendaItem`, `motion`, `vote`,
`meetingNotice`, `ordinance`.

### +incidents
Fire and rescue incident records for national reporting, units and responders on each call, and response times.
Users: volunteerFireDepartment.

Screens:
- incidents — list report — pattern: list report
- incident report — wizard — has: universal.composed.wizard
- responders on a call — mobile task — pattern: mobile task
- incident map — map — has: `universal.screen.recordMap` over `industry.publicSector.caseManagement.serviceRequest` (as a start)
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
- cabin turnover board — kanban — has: `universal.screen.recordBoard` over `industry.hospitality.room.room`
- turnover checklist by cabin — checklist — pattern: checklist
- linen counts and laundry sent — transaction entry — pattern: transaction entry
- damage found after checkout — worklist — pattern: worklist
- cabins out for repair — list report — has: `universal.screen.recordTable` over `common.asset.asset`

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
- activity calendar — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- activity sign-ups — list report — has: `common.event.rsvpCard`
- pool and playground hours and closures — list report — pattern: list report
- weekly newsletter — document view — has: `common.document.editor`
- holiday weekend rates and minimum stays — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`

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
- club members and vehicles — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- sign up at the pay station — wizard — pattern: wizard
- plate reads matched to members — list report — pattern: list report
- failed payments and retries — worklist — pattern: worklist
- cancellation with save offer — wizard — pattern: wizard
- churn and visits per member — analytical list — pattern: analytical list

Models: `business.subscription`, `business.payment`; missing *clubVehicle*, *plateRead* (sensitive), *familyPlan*,
*cancellationSave*.

### +washTunnel
The tunnel and its menu: wash packages and add-ons, cars by hour and package, chemical titration and use per car, cost
per car, downtime events from the tunnel controller, and the water reclaim readings. Users: `carWash`.
- wash menu and add-ons — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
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
- detail packages — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- detail bays by hour — calendar — pattern: calendar
- drop-off condition with photos — gallery — pattern: gallery
- detailer's checklist — checklist — pattern: checklist
- pay per detail — report — pattern: report

Models: `business.appointment`, `common.media`; missing *detailPackage*, *detailJob*, *detailerPay*.

### +spaIntake
The guest's health before a treatment: the intake questionnaire with medical conditions, medications, pregnancy and
allergies, contraindications flagged against each service, signed consent for waxing, peels and massage, and the
therapist's treatment notes kept with the guest. Users: `daySpa`, `medSpa`.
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
- rooms and equipment — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- room turnover between treatments — kanban — pattern: kanban
- linen and robe counts — transaction entry — pattern: transaction entry
- tub and table cleaning log — checklist — pattern: checklist

Models: `business.appointment` (`resource`), `common.asset`; missing *treatmentRoom*, *roomTurnover*, *sanitationLog*.

### +spaPackages
Spa days, parties and gift cards: packages that chain treatments into an itinerary, bridal and group bookings with a
deposit and a host, membership credits banked each month, and gift cards sold online and redeemed in part. Users:
`daySpa`, `medSpa`.
- spa day itinerary — gantt — has: `universal.composed.guestItinerary`
- group and bridal bookings — object page — pattern: object page
- membership credits banked — list report — has: `business.subscription.usageChart`
- gift cards sold and redeemed — list report — pattern: list report
- packages and their services — list report — pattern: list report

Models: `business.subscription`, `business.order`; missing *spaPackage*, *spaItinerary*, *groupBooking*,
*membershipCredit*, *giftCard*.

### +spaTherapists
The therapists: massage and esthetics licences with expiry, continuing education hours, hands-on hours per day kept
under a limit, pay per treatment by length and level, and gratuities. Users: `daySpa`, `medSpa`, `acupunctureClinic`.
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
- mobile van route — map — has: `universal.screen.recordMap` over `business.shipment.shipment`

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
- day photos for owners — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`

Models: `business.subscription`, `common.media`; missing *temperamentEvaluation*, *playgroup*, *daycarePass*.

### +petStays
Overnight stays, in a kennel or at the owner's home: reservations with deposits, holiday rates and minimum nights,
belongings checked in, extras such as walks and baths added to the stay, and house sitting nights with plant and mail
duties. Users: `petGroomingBoarding`, `dogWalkerPetSitter`, `dogTrainer`.
- stay reservations with deposits — list report — has: `universal.screen.recordTable` over `industry.hospitality.reservation.reservation`
- stay calendar — calendar — has: `universal.screen.recordCalendar` over `industry.hospitality.reservation.reservation`
- belongings checked in — transaction entry — pattern: transaction entry
- extras added to a stay — transaction entry — pattern: transaction entry
- holiday rates and minimum nights — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- house sitting duties — checklist — pattern: checklist

Models: `industry.hospitality.reservation`, `business.pricing`; missing *petStay*, *stayBelonging*, *stayExtra*,
*houseSitDuty*.

### +petVisits
Walks and drop-in visits: the visit plan per client, the walker's day in route order, check-in and out with the
walk tracked on a map, the visit report with photos, pee and poo and notes, the meet and greet before the first visit,
and keys held. Users: `dogWalkerPetSitter`.
- walker's day in route order — mobile task — pattern: mobile task
- walk tracked on a map — map — has: `universal.composed.routeLine`
- visit report with photos — create and edit form — pattern: create and edit form
- meet and greets — calendar — pattern: calendar
- keys held and lockbox codes — list report — pattern: list report

Models: `business.shipment` (route), `common.media`; missing *visitPlan*, *walkTrack*, *visitReport*, *keyHolding*
(sensitive).

### +petIncidents
When something goes wrong with a pet in care: bites, fights, injuries, escapes and illness, the vet visit and who
pays, the owner told, the staff involved, and dogs restricted or banned after it. Users: `petGroomingBoarding`,
`dogWalkerPetSitter`, `dogTrainer`.
- incident reports — worklist — pattern: worklist
- incident with photos and vet visit — object page — pattern: object page
- owner notice — document view — has: `universal.docs.letter`
- restricted and banned pets — list report — pattern: list report
- incidents by type and staff — analytical list — pattern: analytical list

Models: `common.media`; missing *petIncident*, *vetTransport*, *petRestriction*.

### +petStaffPay
Pay for pet care staff: per walk or visit for walkers, commission per groom for groomers, hourly for kennel staff,
tips passed through, mileage between visits, and contractors paid on a 1099. Users: `petGroomingBoarding`,
`dogWalkerPetSitter`, `dogTrainer`.
- pay rules by staff member — list report — pattern: list report
- walks, visits and grooms per pay period — report — pattern: report
- tips passed through — report — pattern: report
- mileage between visits — list report — pattern: list report
- pay run — wizard — has: `business.payroll.payRunWizard`

Models: `business.payroll`; missing *petPayRule*, *visitPayLine*, *mileageEntry*.

### +petOwnerApp
The pet owner's side: their pets and vaccine uploads, booking walks, grooms, daycare and stays, report cards and photos
after each visit, packages and balances, and paying the invoice. Users: `petGroomingBoarding`,
`dogWalkerPetSitter`, `dogTrainer`.
- owner home with upcoming visits — overview — pattern: overview
- pets and vaccine uploads — list report — has: `common.media.uploader`
- book a walk, groom or stay — wizard — has: `universal.screen.booking`
- report cards and photos — library — has: `universal.screen.recordTable` over `common.document.document`
- packages, balance and invoices — list report — has: `business.invoice.invoicesList`

Models: `business.invoice`, `common.media`; missing *ownerAccount*, *vaccineUpload*.

### +tattooConsent
Release and age before the needle: the release form with health questions, photo ID scanned and the date of birth
checked, a guardian's consent and ID for a minor's piercing where the state allows, and each record kept for the years
the state requires. Users: `tattooStudio`.
- release with health questions — wizard — has: `universal.composed.wizard`
- photo ID and date of birth check — mobile task — has: `universal.composed.idCheck`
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
- reference images and drafts — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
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
- vend prices by machine and time of day — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- out of order and repair calls — worklist — pattern: worklist
- repair history and parts — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`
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
- per-pound rates, minimums and rush fees — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`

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
and the cremated remains released or held. Users: `funeralHome`, `petCrematory`.
- cremation authorizations and waiting periods — worklist — pattern: worklist
- retort schedule — calendar — pattern: calendar
- crematory log with ID disc — transaction entry — pattern: transaction entry
- cremated remains released or held — list report — pattern: list report
- unclaimed remains past the hold date — worklist — pattern: worklist

Models: `common.agreement`; missing *cremationAuthorization*, *retortRun*, *cremationDisc*, *remainsRelease*.

### +preneedTrust
Funerals sold ahead of need: preneed contracts with the goods and services chosen, funded by trust or insurance, the
share deposited in trust within the state's deadline, the annual trust report, cancellations with refunds, and
contracts converted at need. Users: `funeralHome`, `cemetery`.
- preneed contracts — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- contract with funding (trust or insurance) — object page — pattern: object page
- trust deposits due — worklist — pattern: worklist
- annual trust report — report — has: `universal.docs.report`
- conversions at need — list report — pattern: list report

Models: `common.agreement`, `business.trust`; missing *preneedContract*, *trustDeposit*, *insurancePolicyLink*,
*preneedConversion*.

### +funeralMemorials
The family's public side: the obituary written with the family and sent to papers, the online memorial with a
guestbook and the service's livestream, printed programs and prayer cards, flowers received, and aftercare letters in
the year after. Users: `funeralHome`, `cemetery`.
- obituary — document view — has: `common.document.editor`
- online memorial and guestbook — object page — pattern: object page
- printed programs and prayer cards — document view — pattern: document view
- flowers received and cards — list report — pattern: list report
- aftercare letters — calendar — pattern: calendar

Models: `common.document`, `common.media`; missing *obituary*, *memorialPage*, *guestbookEntry*, *aftercareTouch*.

### +gymMembers
Members at the door and on the books: check-in by card, key fob or phone with the access log, freezes, guest passes,
cancellations by the rules of the contract and state law, members not seen in three weeks, and trials that convert.
Users: `fitnessStudio`, `gym`, `climbingGym`, `martialArtsSchool`.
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
- body measurements over time — analytical list — has: `universal.screen.recordChart` over `personal.health.vital`
- fitness tests and goals — object page — pattern: object page

Models: `common.agreement`; missing *readinessQuestionnaire* (sensitive), *healthFlag* (sensitive),
*bodyMeasurement* (sensitive), *fitnessTest*.

### +gymFloor
The building and its equipment: machines with service records, issues reported by members, daily cleaning rounds,
lockers rented by the month, the towel service, and children checked into the kids' club. Users: `gym`.
- equipment and service records — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- issues reported by members — worklist — pattern: worklist
- cleaning rounds — checklist — pattern: checklist
- locker rentals — list report — pattern: list report
- kids' club check-in and out — mobile task — pattern: mobile task

Models: `common.asset`; missing *equipmentIssue*, *cleaningRound*, *lockerRental*, *kidsClubCheckIn*.

### +partyBookings
Birthday and group parties: party packages with guest counts, room and lane or attraction time, food and cake, the
deposit and the balance, the party host assigned, add-ons on the day, and field trips and corporate groups. Users:
`familyEntertainmentCenter`, `bowlingCenter`, `amusementPark`, `movieTheater`, `zooAquarium`, `climbingGym`,
`minorLeagueTeam`, `agritourismFarm`, `rollerRink`.
- party packages — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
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
`familyEntertainmentCenter`, `climbingGym`, `martialArtsSchool`, `outfitter`, `dogTrainer`, `agritourismFarm`, `equestrianCenter`.
- sign a waiver (kiosk or online) — wizard — has: `universal.composed.wizard`
- adult and minors on one waiver — object page — pattern: object page
- waiver lookup at check-in — mobile task — pattern: mobile task
- expired waivers — worklist — pattern: worklist
- waivers by date — list report — pattern: list report

Models: `common.agreement`; missing *playWaiver*, *waiverMinor* (sensitive), *waiverCheck*.

### +gameCards
The game card and prize counter: cards loaded with credits and bonus value, play by game, redemption tickets on the
card, prizes at the counter with ticket prices and stock, game meter reads and service, and payout percentage by game.
Users: `familyEntertainmentCenter`, `bowlingCenter`, `amusementPark`.
- card load and balance — transaction entry — pattern: transaction entry
- prize counter redemption — transaction entry — pattern: transaction entry
- prizes and ticket prices — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- game meters and service — list report — has: `universal.screen.recordTable` over `common.asset.asset`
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
- attraction downtime and repairs — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`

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
- weekly scores from the scoring system — list report — pattern: list report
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
- pinsetter repairs and parts — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- parts stocked — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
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

### +seasonPasses
Season passes and dated tickets for a park or a mountain: pass products by tier with blackout dates, the pass holder's
photo taken at first visit, dated tickets with capacity per day, scans at the gate or lift, and pass renewals with
an early price. Users: `amusementPark`, `skiResort`, `agritourismFarm`.
- pass products, tiers and blackout dates — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- pass holder with photo and visits — object page — pattern: object page
- dated ticket capacity by day — calendar — pattern: calendar
- gate and lift scans — mobile task — has: `universal.composed.passScan`
- renewals with the early price — worklist — has: `universal.screen.recordTable` over `business.subscription.subscription`

Models: `business.subscription`, `business.pricing`, `common.media`; missing *seasonPass*, *datedTicket*,
*passScan*, *blackoutDate*.

### +rideOps
Rides and slides from opening to close: the daily opening inspection by ride, operator sign-off, the state inspector's
annual permit, rider limits by height, hourly throughput and wait times, ride downtime with the cause, and the
manufacturer's service bulletins. Users: `amusementPark`.
- daily opening inspection by ride — checklist — pattern: checklist
- rides with permits and rider limits — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- throughput and wait times by hour — analytical list — pattern: analytical list
- ride downtime and causes — worklist — pattern: worklist
- manufacturer service bulletins — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`

Models: `common.asset`, `common.compliance.credential`; missing *ride*, *rideInspection*, *rideDowntime*,
*serviceBulletin*.

### +lifeguards
Lifeguards at pools, wave pools and slides: stand rotations by the quarter hour, certifications and in-service
training hours, the audits by a supervisor or an outside service, rescues and first aid reports, and water quality
readings logged through the day. Users: `amusementPark`, `waterPark`.
- stand rotation board — overview — pattern: overview
- certifications and in-service hours — list report — has: `universal.screen.recordTable` over `business.humanResources.employee`
- guard audits — checklist — pattern: checklist
- rescue and first aid reports — worklist — pattern: worklist
- water readings by pool — list report — has: `universal.screen.recordTable` over `science.measurement.reading`

Models: `business.humanResources`, `common.compliance.credential`, `science.measurement`; missing
*lifeguardRotation*, *guardAudit*, *rescueReport* (sensitive), *waterReading*.

### +parkGuestServices
The guest services window: lost children found and reunited, lost and found items, first aid visits, accessibility
passes with return times, and guest complaints with refunds or return tickets. Users: `amusementPark`.
- lost child reports and reunions — worklist — pattern: worklist
- lost and found — list report — pattern: list report
- first aid visits — create and edit form — pattern: create and edit form
- accessibility passes and return times — list report — pattern: list report
- complaints with refunds and return tickets — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`

Models: `business.support`, `business.payment`; missing *lostChild* (sensitive), *lostItem*, *firstAidVisit*
(sensitive), *accessPass*.

### +seasonalStaff
Hiring for a season: job postings and applications, offers, returning staff invited back, J-1 visa sponsors, staff
housing by bed, training days before opening, and the end-of-season bonus for those who stay. Users: `amusementPark`,
`skiResort`, `summerCamp`, `minorLeagueTeam`, `agritourismFarm`.
- applications by position — kanban — has: `business.customerRelationship.pipelineBoard`
- returning staff to invite back — worklist — pattern: worklist
- J-1 visa and sponsor paperwork — list report — pattern: list report
- staff housing by bed — overview — has: `universal.screen.recordBoard` over `industry.hospitality.room.room`
- training days before opening — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- end-of-season bonus — report — pattern: report

Models: `business.humanResources`, `common.event`; missing *seasonalHire*, *staffBed*, *visaSponsorship*
(sensitive), *seasonBonus*.

### +liftOps
Chairlifts, gondolas and surface lifts: the daily pre-opening check, the annual state tramway inspection, evacuation
drills, operator certifications, lift hours and ridership, and holds and stops with their cause. Users:
`skiResort`.
- daily pre-opening lift check — checklist — pattern: checklist
- lifts with inspections and certificates — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- evacuation drills — list report — pattern: list report
- ridership by lift and hour — analytical list — pattern: analytical list
- holds and stops — worklist — pattern: worklist

Models: `common.asset`, `common.compliance.credential`; missing *lift*, *liftInspection*, *liftStop*,
*evacuationDrill*.

### +slopeOps
The mountain each night and morning: the grooming plan by trail, snowmaking runs with water and hours, trail and
terrain park openings, the snow report published to guests, and avalanche control work. Users: `skiResort`.
- trail status map — map — has: `universal.screen.recordMap` over `common.place.place`
- grooming plan by trail — worklist — pattern: worklist
- snowmaking runs with water and hours — transaction entry — pattern: transaction entry
- morning snow report — document view — has: `common.document.editor`
- avalanche control log — list report — pattern: list report

Models: `common.place`, `science.measurement`; missing *trailStatus*, *groomingPlan*, *snowmakingRun*,
*snowReport*, *avalancheControl*.

### +skiPatrol
Ski patrol: the patrol roster by day, accident reports with the location on the mountain, transports to the clinic,
the end-of-day sweep by trail, closures and hazards marked, and patrol certifications. Users: `skiResort`.
- patrol roster by day — calendar — pattern: calendar
- accident report with location — create and edit form — has: `universal.composed.incidentLocation`
- transports to the clinic — list report — pattern: list report
- end-of-day sweep by trail — checklist — pattern: checklist
- patrol certifications — list report — has: `universal.screen.recordTable` over `business.humanResources.employee`

Models: `business.humanResources`, `common.place`, `common.compliance.credential`; missing *patrolIncident*
(sensitive), *sweepRun*, *hazardMarker*.

### +skiSchool
The ski and snowboard school: group lessons by level, private lessons booked to an instructor, children's programs
with check-in and out, the student's level card, and instructor hours and requests for pay. Users: `skiResort`.
- lessons by level and time — calendar — has: `industry.education.course.weeklySchedule`
- private lesson booking — calendar — has: `universal.screen.booking`
- children's program check-in and out — mobile task — pattern: mobile task
- student level card — object page — pattern: object page
- instructor hours and requests — report — pattern: report

Models: `industry.education.enrolment`, `business.appointment`; missing *skiLesson*, *skillLevel*,
*instructorRequest*.

### +casinoCage
The cage and the count room: the cage's bank by window, fills and credits to the tables, the drop from tables and
machines, the soft and hard count with variances, markers issued and repaid, and the daily cage balance. Users:
`casino`.
- cage bank by window — overview — pattern: overview
- fills and credits to tables — transaction entry — pattern: transaction entry
- soft count and hard count — transaction entry — pattern: transaction entry
- count variances — worklist — pattern: worklist
- markers issued and repaid — list report — pattern: list report
- daily cage balance — report — pattern: report

Models: `business.payment`, `business.accounting`; missing *cageTransaction*, *fill*, *credit*, *dropCount*,
*marker* (sensitive).

### +gamingFloor
The gaming floor: slot machines with meter reads and hold percentage, tables with their limits and games, the pit's
open tables by shift, jackpots paid with the W-2G above the threshold, and machine moves approved by the regulator.
Users: `casino`.
- floor map of machines and tables — map — has: `universal.screen.recordCards` over `common.place.place`
- slot meter reads and hold — analytical list — pattern: analytical list
- open tables by shift — overview — pattern: overview
- jackpot payouts with W-2G — worklist — pattern: worklist
- machine moves and approvals — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`

Models: `common.asset`, `common.place`; missing *slotMeterRead*, *gamingTable*, *jackpotPayout* (sensitive),
*machineMove*.

### +playerClub
The players' club: player accounts with tiers, points earned by play, comps given and redeemed, hosts and their
players, offers by mail, and the self-exclusion list checked before any offer. Users: `casino`.
- player account with play and tier — object page — has: `business.customerRelationship.customerOverview`
- comps given and redeemed — list report — pattern: list report
- host's players — worklist — pattern: worklist
- mailed offers — list report — has: `universal.screen.recordTable` over `business.marketing.campaign`
- self-exclusion list — list report — pattern: list report

Models: `business.customerRelationship`, `business.marketing`; missing *playerAccount*, *comp*, *pointLedger*,
*selfExclusion* (sensitive).

### +casinoCompliance
The casino's regulated records: currency transaction reports over 10,000 dollars, the multiple transaction log, the
suspicious activity review, employee gaming licences by renewal, surveillance logs, and the reports owed to the state
gaming commission. Users: `casino`.
- multiple transaction log — transaction entry — pattern: transaction entry
- currency transaction reports — list report — pattern: list report
- suspicious activity reviews — worklist — has: `universal.rule.approvalInbox`
- employee gaming licences — list report — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- surveillance log — list report — pattern: list report
- commission reports — report — has: `universal.docs.report`

Models: `common.compliance`, `common.compliance.credential`; missing *currencyTransactionReport* (sensitive),
*multipleTransactionLog* (sensitive), *suspiciousActivityReview* (sensitive), *surveillanceEntry*.

### +filmBooking
Booking films from distributors: titles on offer with release dates, the booking with its terms (a percentage by
week, a floor, or a flat fee), holdovers, box office by title reported each week, and the film rent settlement paid
to the distributor. Users: `movieTheater`.
- titles on offer with release dates — list report — pattern: list report
- booking with terms by week — object page — pattern: object page
- weekly box office by title — report — pattern: report
- film rent settlements — worklist — pattern: worklist
- distributors — list report — has: `business.procurement.supplierCard`

Models: `common.agreement`, `business.procurement`, `business.payment`; missing *filmBooking*, *filmTerms*,
*filmRentSettlement*.

### +showtimes
Programming the screens: showtimes by screen for the week, the formats (3D, large screen, captioned), run times with
trailers and cleaning gaps, showtimes published to the site and ticket partners, and seats sold by show. Users:
`movieTheater`.
- showtimes by screen and day — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- screens with seats and formats — list report — pattern: list report
- publish to the site and partners — list report — pattern: list report
- seats sold by show — analytical list — pattern: analytical list

Models: `common.event`, `common.place`; missing *showtime*, *screen*, *showFormat*.

### +projectionBooth
The booth and the auditoriums: content packages ingested to the server, decryption keys with their valid windows,
the daily projector and sound check, lamp or laser hours, assistive listening and caption devices handed out, and
cleaning turns between shows. Users: `movieTheater`.
- content packages and keys by window — list report — pattern: list report
- daily projector and sound check — checklist — pattern: checklist
- projector hours and service — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- assistive devices handed out — mobile task — pattern: mobile task
- cleaning turns between shows — worklist — pattern: worklist

Models: `common.asset`; missing *contentPackage*, *contentKey*, *projectionCheck*, *assistiveDevice*.

### +zooHusbandry
The keepers' daily work: the keeper report by area, diets prepared by animal, enrichment given and its response,
weights and behaviour notes, and animals moved between enclosures. Users: `zooAquarium`.
- keeper report by area — mobile task — pattern: mobile task
- diets by animal — list report — pattern: list report
- enrichment schedule and response — calendar — pattern: calendar
- weights and behaviour — list report — has: `universal.screen.recordTable` over `science.measurement.reading`
- enclosure moves — list report — pattern: list report

Models: `industry.agriculture.livestock`, `science.measurement`; missing *keeperReport*, *diet*,
*enrichmentRecord*, *enclosure*.

### +animalCollection
The collection register: each specimen with its taxon, identifiers and parents, births, deaths and necropsies,
acquisitions and transfers between institutions, loans for breeding programs, and the permits each move needs (USDA,
CITES, USFWS). Users: `zooAquarium`.
- specimen register — list report — has: `universal.screen.recordTable` over `industry.agriculture.livestock.animal`
- specimen record with lineage — object page — has: `industry.agriculture.livestock.animalDetail`
- acquisitions, transfers and loans — worklist — pattern: worklist
- permits by move — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- births and deaths by year — report — pattern: report

Models: `industry.agriculture.livestock`, `science.taxon`, `common.compliance.credential`; missing *specimen*,
*animalTransaction*, *wildlifePermit*, *necropsy*.

### +aquariumLifeSupport
Life support for tanks and pools: systems with pumps, filters and chillers, water tests by tank (temperature,
salinity, ammonia, nitrite), alarms with the response, water changes, and the service on each pump. Users:
`zooAquarium`.
- systems and tanks — hierarchy view — has: `universal.hierarchy.tree`
- water tests by tank — transaction entry — pattern: transaction entry
- trends by tank — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- alarms and responses — worklist — pattern: worklist
- pump and filter service — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`

Models: `common.asset`, `science.measurement`; missing *lifeSupportSystem*, *tank*, *waterTest*, *systemAlarm*.

### +keeperSafety
Safety around dangerous animals: the dangerous animal list with the protocols for each, lock checks before entering,
escape and code drills, incident reports with keepers or visitors, and keeper sign-off on training. Users:
`zooAquarium`.
- dangerous animals and protocols — list report — pattern: list report
- lock check before entry — checklist — pattern: checklist
- drills and their results — list report — pattern: list report
- incident reports — worklist — pattern: worklist
- training sign-off by keeper — list report — has: `universal.screen.recordTable` over `business.humanResources.employee`

Models: `business.humanResources`; missing *animalProtocol*, *lockCheck*, *dangerousAnimalDrill*, *zooIncident*
(sensitive).

### +camperBunks
Placing campers: sessions with their capacity by age and gender, bunk and cabin assignments, buddy requests honoured
where possible, counselors assigned to cabins, and cabin lists printed for opening day. Users: `summerCamp`.
- sessions with capacity — list report — pattern: list report
- cabin assignment board — kanban — pattern: kanban
- buddy requests — worklist — pattern: worklist
- counselors by cabin — list report — has: `industry.education.enrolment.roster`
- opening day cabin lists — document view — has: `common.document.reader`

Models: `industry.education.enrolment`, `industry.education.student`; missing *camperSession*, *bunkAssignment*,
*buddyRequest*.

### +campDays
The day at camp: activity periods, electives chosen by campers, staff on each activity area, attendance taken by
period, rainy-day plans, and the trip schedule with buses and counts. Users: `summerCamp`.
- daily schedule by period — calendar — has: `industry.education.course.weeklySchedule`
- electives chosen by campers — list report — pattern: list report
- attendance by period — mobile task — has: `industry.education.enrolment.takeAttendance`
- trips with buses and counts — list report — pattern: list report
- rainy-day plan — document view — has: `common.document.editor`

Models: `industry.education.enrolment`, `common.event`; missing *activityPeriod*, *electiveChoice*, *campTrip*.

### +campParentPortal
What parents see: forms due before camp, the packing list, daily photos, letters and emails to their camper, the
camp store account with a balance, and the bus or pickup plan. Users: `summerCamp`.
- forms due before camp — task list — pattern: task list
- daily photos — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- letters to a camper — create and edit form — has: `common.communication.composer`
- camp store account — list report — pattern: list report
- pickup and bus plan — create and edit form — pattern: create and edit form

Models: `common.media`, `common.communication`, `business.payment`; missing *campStoreAccount*, *camperLetter*,
*pickupPlan*.

### +campSafety
Safety at camp: swim tests with the band each camper earns, buddy checks at the waterfront, staff background checks
and certifications, incidents and injuries sent home, emergency drills, and the American Camp Association standards
checklist. Users: `summerCamp`.
- swim tests and bands — mobile task — pattern: mobile task
- waterfront buddy checks — checklist — pattern: checklist
- staff checks and certifications — list report — has: `universal.screen.recordTable` over `business.humanResources.employee`
- incidents and injuries — worklist — pattern: worklist
- accreditation standards checklist — checklist — pattern: checklist

Models: `business.humanResources`, `common.compliance.credential`; missing *swimTest*, *buddyCheck*, *campIncident*
(sensitive), *backgroundCheck* (sensitive).

### +parkingFacilities
Lots and garages: the facilities with spaces by level, rates by hour, day, event and early bird, gates and pay
stations with their faults, occupancy through the day, and event parking set up ahead. Users: `parkingOperator`.
- facilities with spaces and levels — list report — has: `universal.screen.recordTable` over `industry.realEstate.property.property`
- rates by facility — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- occupancy through the day — analytical list — pattern: analytical list
- gate and pay station faults — worklist — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- event parking plans — calendar — has: `universal.screen.recordCalendar` over `common.event.event`

Models: `common.place`, `common.asset`, `business.pricing`; missing *parkingFacility*, *parkingRate*,
*parkingSession*, *equipmentFault*.

### +parkingPermits
Monthly parkers and permits: accounts with vehicles and plates, access cards and tags issued and returned, the waitlist
for a full garage, monthly billing, and validations sold to merchants. Users: `parkingOperator`.
- monthly parker accounts — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- vehicles and plates — list report — pattern: list report
- access cards issued and returned — transaction entry — pattern: transaction entry
- garage waitlist — worklist — pattern: worklist
- merchant validations — list report — pattern: list report

Models: `business.subscription`, `business.invoice`; missing *monthlyPermit*, *accessCredential*, *parkingWaitlist*,
*validation*.

### +parkingEnforcement
Enforcing private lots: patrol rounds, plates checked against permits and paid sessions, notices and citations with
photos, boots and tows ordered, and appeals with their decision. Users: `parkingOperator`.
- patrol round with plate checks — mobile task — pattern: mobile task
- citations with photos — list report — pattern: list report
- boots and tows ordered — worklist — pattern: worklist
- appeals and decisions — worklist — has: `universal.rule.approvalInbox`

Models: `common.media`; missing *patrolRound*, *plateCheck* (sensitive), *citation*, *citationAppeal*.

### +valetStand
Valet parking: tickets with the car's condition and photos, keys tracked on the board, cars requested by text, the
runner's moves, tips pooled, and damage claims with the photos from drop-off. Users: `parkingOperator`.
- valet ticket with condition photos — mobile task — pattern: mobile task
- key board — overview — pattern: overview
- cars requested and runner queue — worklist — pattern: worklist
- tip pool by shift — report — pattern: report
- damage claims — worklist — has: `universal.screen.recordTable` over `industry.insurance.claim.claim`

Models: `common.media`, `business.payment`; missing *valetTicket*, *keyTag*, *valetTipPool*, *damageClaim*.

### +parkingOwnerReports
Parking run for property owners: management agreements with fees and revenue shares, monthly revenue and expense
statements by facility, deposits reconciled to tickets issued, audits of ticket counts, and the owner's share paid.
Users: `parkingOperator`.
- management agreements — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- monthly statement by facility — report — has: `business.accounting.incomeStatement`
- deposits against tickets issued — transaction entry — pattern: transaction entry
- ticket audits — worklist — pattern: worklist
- owner payouts — list report — has: `universal.screen.recordTotals` over `business.payment.payout`

Models: `common.agreement`, `business.accounting`, `business.payment`; missing *managementAgreement*,
*ownerStatement*, *ticketAudit*.

### +shelterIntake
Animals coming in: strays brought by finders or animal control, owner surrenders with the reason, transfers from
other shelters, the stray hold period before an animal can be adopted, and owners reclaiming lost pets. Users:
`animalShelter`.
- intake (stray, surrender or transfer) — wizard — has: `universal.composed.wizard`
- stray holds ending — worklist — pattern: worklist
- lost and found reports matched — list report — pattern: list report
- owner reclaims with fees — transaction entry — pattern: transaction entry
- intake and outcome counts — report — pattern: report

Models: `personal.pets`, `common.party`; missing *intakeRecord*, *strayHold*, *lostFoundReport*, *shelterOutcome*.

### +shelterAnimals
The animals in care: kennel assignments, behaviour assessments and notes, daily care rounds, length of stay, and the
animals ready for adoption, transfer or a rescue partner. Users: `animalShelter`.
- kennel board — overview — has: `universal.screen.recordBoard` over `industry.hospitality.room.room`
- animal with photos and notes — object page — pattern: object page
- behaviour assessments — create and edit form — pattern: create and edit form
- daily care rounds — checklist — pattern: checklist
- length of stay — analytical list — pattern: analytical list

Models: `personal.pets`, `common.media`; missing *shelterAnimal*, *kennelAssignment*, *behaviorNote*.

### +petAdoptions
Adopting out: animals listed on the site with photos, applications with references, meet-and-greets booked, the
adoption contract and fee, spay or neuter agreements followed up, and returns. Users: `animalShelter`.
- adoptable animals — gallery — has: `universal.collection.cardList`
- applications to review — worklist — has: `universal.rule.approvalInbox`
- meet-and-greet booking — calendar — has: `universal.screen.booking`
- adoption contract and fee — document view — has: `common.agreement.signaturePanel`
- returns and follow-ups — list report — pattern: list report

Models: `common.agreement`, `business.payment`; missing *adoptionApplication*, *adoptionContract*, *adoptionReturn*.

### +fosterNetwork
Foster homes: applications and home checks, animals placed with a foster, supplies and food handed out, vet
appointments the foster brings the animal to, and updates and photos from the foster. Users: `animalShelter`.
- foster homes — list report — has: `common.party.directory`
- placements — kanban — pattern: kanban
- supplies handed out — transaction entry — pattern: transaction entry
- foster updates and photos — list report — has: `universal.screen.recordCards` over `common.media.mediaItem`

Models: `common.party`, `business.inventory`; missing *fosterHome*, *fosterPlacement*, *fosterUpdate*.

### +shelterMedical
Shelter medicine: vaccines and deworming at intake, the spay and neuter schedule, treatments by day, rabies
certificates, and the controlled drug log kept for the DEA registration. Users: `animalShelter`.
- intake vaccines and tests — checklist — pattern: checklist
- surgery schedule — calendar — pattern: calendar
- treatments due today — worklist — has: `universal.screen.recordBoard` over `industry.healthcare.carePlan.activity`
- rabies certificates — list report — pattern: list report
- controlled drug log — transaction entry — pattern: transaction entry

Models: `personal.pets`, `business.inventory`; missing *shelterTreatment*, *surgeryAppointment*,
*controlledDrugEntry* (sensitive).

### +cemeteryPlots
The grounds: sections and plots on a map, plot owners and the rights of interment they hold, deeds issued and
transferred, niches and crypts, and plots available by price. Users: `cemetery`.
- plot map by section — map — has: `universal.composed.slotBoard`
- plot with owner and rights — object page — pattern: object page
- deeds issued and transferred — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- niches and crypts — list report — pattern: list report
- available plots by price — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`

Models: `common.place`, `common.agreement`, `business.pricing`; missing *plot*, *intermentRight*, *deed*.

### +interments
Burials and inurnments: the order from the funeral home, the burial permit checked, the opening and closing
scheduled with the crew, the grave located and marked, the vault delivered, and the interment record kept for good.
Users: `cemetery`.
- interment orders — list report — pattern: list report
- burial permit check — checklist — pattern: checklist
- openings and closings by day — calendar — pattern: calendar
- grave location and marking — mobile task — pattern: mobile task
- interment register — list report — pattern: list report

Models: `common.document`, `common.place`; missing *interment*, *burialPermit*, *intermentOrder*.

### +perpetualCare
The endowment care fund the state requires: the share of each plot sale deposited, income used for upkeep, the fund's
investments and balance, and the annual report to the state. Users: `cemetery`.
- deposits due from sales — worklist — pattern: worklist
- fund balance and income — overview — has: `industry.finance.position.valuationHistory`
- upkeep paid from income — list report — pattern: list report
- annual state report — report — has: `universal.docs.report`

Models: `business.accounting` (fund), `industry.finance.position`; missing *perpetualCareDeposit*,
*careFundReport*.

### +cemeteryMonuments
Markers and monuments: orders from families or monument dealers, the cemetery's rules on size and material, the
foundation poured, installation scheduled, and the dealer's permit fee. Users: `cemetery`.
- monument orders — list report — pattern: list report
- size and material rules by section — list report — pattern: list report
- foundations to pour — worklist — pattern: worklist
- installations — calendar — pattern: calendar
- dealer permits and fees — list report — pattern: list report

Models: `business.order`, `business.invoice`; missing *foundationOrder*, *monumentPermit*, *monumentRule*.

### +unionMembers
The local's members: members with their employer, classification and standing, dues by payroll checkoff or direct
payment, initiation fees, arrears and suspensions, and the shop stewards by workplace. Users: `laborUnion`.
- members with standing — list report — has: `common.party.directory`
- dues checkoff by employer — transaction entry — pattern: transaction entry
- arrears and suspensions — worklist — pattern: worklist
- stewards by workplace — list report — pattern: list report
- membership card — object page — pattern: object page

Models: `common.membership`, `business.subscription`, `business.payment`; missing *unionMember* (sensitive),
*duesCheckoff*, *initiationFee*, *steward*.

### +unionGrievances
Grievances under the contract: the grievance filed with the article it cites, each step with its deadline,
meetings with management, settlements, and cases taken to arbitration with the arbitrator's award. Users:
`laborUnion`.
- grievances by step — kanban — pattern: kanban
- grievance with steps and deadlines — object page — has: `universal.status.stepper`
- step deadlines — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- arbitration cases and awards — list report — pattern: list report

Models: `common.agreement`, `common.document`; missing *grievance* (sensitive), *grievanceStep*, *arbitration*.

### +contractBargaining
Bargaining the next contract: the current agreement by article, the bargaining survey of members, proposals and
counterproposals by article, the cost of each proposal, tentative agreements, and the ratification vote. Users:
`laborUnion`.
- agreement by article — document view — has: `universal.screen.recordTree` over `common.document.section`
- member survey results — report — pattern: report
- proposals and counters by article — list report — has: `universal.screen.recordDetail` over `common.document.document`
- proposal costing — analytical list — has: `business.pricing.priceSimulator`
- tentative agreements and ratification — worklist — pattern: worklist

Models: `common.agreement`, `common.document`; missing *bargainingProposal*, *tentativeAgreement*,
*ratificationVote*.

### +unionReporting
The union's legal records: the annual LM-2, LM-3 or LM-4 report to the Department of Labor, officer elections run
under the LMRDA with notice and secret ballot, officer bonds, the constitution and bylaws, and per-capita tax sent to
the international. Users: `laborUnion`.
- annual labor organization report — report — has: `universal.docs.report`
- officer elections with notice and ballots — wizard — has: `universal.composed.wizard`
- officer bonds — list report — pattern: list report
- per-capita tax to the international — transaction entry — pattern: transaction entry

Models: `business.accounting`, `common.document`; missing *laborReport*, *officerElection*, *officerBond*,
*perCapitaTax*.

### +campaignContributions
Contributions under campaign finance law: each gift with the donor's employer and occupation, the limit per election
checked before deposit, refunds and redesignations of excess gifts, in-kind gifts, and earmarked gifts through
conduits. Users: `politicalCampaign`.
- contributions — list report — has: `business.fundraising.donationsList`
- contribution entry with limit check — transaction entry — pattern: transaction entry
- over-limit and missing employer — worklist — pattern: worklist
- refunds and redesignations — list report — pattern: list report
- donor with giving by election — object page — has: `business.fundraising.donorOverview`

Models: `business.fundraising`, `common.party`; missing *contribution* (sensitive), *contributionLimit*,
*contributionRefund*.

### +campaignFinanceReports
The reports owed to the FEC or the state: report periods and due dates, receipts and expenditures itemized above the
threshold, debts and loans, 48-hour notices before an election, and the filed report. Users: `politicalCampaign`.
- report calendar — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- expenditures with purpose — list report — pattern: list report
- itemized receipts for the period — report — pattern: report
- 48-hour notices — worklist — pattern: worklist
- filed report — document view — has: `common.document.reader`

Models: `business.accounting`, `common.document`; missing *expenditure*, *financeReport*, *campaignDebt*.

### +voterContact
Talking to voters: the voter file by district, walk lists cut by turf, phone and text banks, each contact's result and
support score, and contacts by volunteer and day. Users: `politicalCampaign`.
- turf map — map — has: `universal.composed.turfMap`
- walk list for a canvasser — mobile task — pattern: mobile task
- phone bank script and results — transaction entry — pattern: transaction entry
- voter with contact history — object page — pattern: object page
- contacts by volunteer and day — analytical list — pattern: analytical list

Models: `common.party`, `common.place`; missing *voterRecord* (sensitive), *walkList*, *contactAttempt*.

### +gotvOps
Getting out the vote: supporters who have not yet voted, early and absentee ballots tracked, rides to the polls, poll
watchers by precinct, and election night results by precinct. Users: `politicalCampaign`.
- supporters not yet voted — worklist — pattern: worklist
- ballot tracking — list report — pattern: list report
- rides to the polls — worklist — pattern: worklist
- poll watchers by precinct — list report — pattern: list report
- results by precinct — analytical list — pattern: analytical list

Models: `common.party`; missing *ballotStatus*, *pollWatcher*, *precinctResult*.

### +talentRoster
The agency's clients: actors, models, musicians or speakers with headshots, reels and measurements, union status,
availability and conflicts, and minors with their work permits. Users: `talentAgency`.
- roster with photos — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- client with reels and measurements — object page — has: `common.party.personProfile`
- availability and conflicts — calendar — pattern: calendar
- minors' work permits — list report — pattern: list report

Models: `common.party`, `common.media`; missing *talentClient*, *workPermit* (sensitive), *availabilityHold*.

### +castingSubmissions
Casting work: breakdowns from casting directors, clients submitted with their materials, auditions and callbacks
scheduled, holds and avails, and the results by client. Users: `talentAgency`.
- breakdowns — list report — pattern: list report
- submissions — kanban — pattern: kanban
- auditions and callbacks — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- holds and avails — worklist — pattern: worklist

Models: `common.event`; missing *castingBreakdown*, *submission*, *audition*.

### +talentBookings
Bookings and deals: the booking with dates, rate and usage, the deal memo or contract, tour dates for managed artists,
the commission due, and invoices to the client or production. Users: `talentAgency`.
- bookings — list report — pattern: list report
- booking with deal memo — object page — has: `common.agreement.signaturePanel`
- tour dates — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- commissions due — report — pattern: report
- invoices to productions — list report — has: `business.invoice.invoicesList`

Models: `common.agreement`, `business.invoice`; missing *booking*, *dealMemo*, *commission*.

### +talentTrust
The client trust account state law requires: client earnings received, the commission taken, the client's share paid
within the deadline, set-asides for minors' Coogan accounts, and the 1099 per client at year end. Users:
`talentAgency`.
- trust receipts — transaction entry — pattern: transaction entry
- client ledger — list report — has: `universal.screen.recordTable` over `industry.finance.transaction.transaction`
- payouts due — worklist — has: `universal.screen.recordTotals` over `business.payment.payout`
- trust reconciliation — report — has: `universal.screen.recordTable` over `business.accounting.bankStatementLine`

Models: `business.payment`, `business.accounting`; missing *clientTrustLedger*, *cooganSetAside* (sensitive).

### +routeSetting
Routes on the walls: walls and their sections, routes and problems with grade, colour and setter, the setting
schedule that resets a section each week, routes stripped, and members' grades and comments. Users: `climbingGym`.
- walls and sections — hierarchy view — has: `universal.hierarchy.tree`
- routes with grade and setter — list report — pattern: list report
- setting schedule by section — calendar — pattern: calendar
- grade spread by wall — analytical list — pattern: analytical list
- members' grades and comments — list report — has: `universal.screen.recordBoard` over `business.support.feedback`

Models: `common.place`; missing *wall*, *route*, *routeGrade*, *settingSession*, *routeFeedback*.

### +belayChecks
Belay and lead checks: the belay test given at the desk, the tag or card earned, lead certifications, retests after
an unsafe catch, and staff who may give tests. Users: `climbingGym`.
- belay test — checklist — pattern: checklist
- belay and lead certifications — list report — pattern: list report
- retests due — worklist — pattern: worklist
- testers by staff member — list report — has: `universal.screen.recordTable` over `business.humanResources.employee`

Models: `common.compliance.credential`, `business.humanResources`; missing *belayCertification*, *belayTest*.

### +wallSafety
Safety on the walls: auto-belay inspections and their service dates, ropes and harnesses with their use and
retirement, hold cleaning and bolt checks, the mats checked each day, and injury reports. Users: `climbingGym`.
- auto-belay inspections — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- ropes and harnesses with retirement dates — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- daily floor and mat check — checklist — pattern: checklist
- hold cleaning and bolt checks — worklist — pattern: worklist
- injury reports — worklist — pattern: worklist

Models: `common.asset`; missing *autoBelayInspection*, *ropeLog*, *boltCheck*, *injuryReport* (sensitive).

### +shoeRepairBench
The shoe and leather bench: jobs ticketed by type (resole, heels, stretching, stitching, zippers, bag and belt
repair), materials used, jobs by bench and due date, and pairs on the ready shelf for pickup. Users:
`shoeWatchRepair`.
- repair menu with prices — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- jobs by due date — kanban — has: `business.workEffort.taskBoard`
- materials used — transaction entry — pattern: transaction entry
- ready shelf — worklist — pattern: worklist

Models: `business.workEffort`, `business.inventory`; missing *shoeRepairJob*, *repairMaterial*.

### +watchService
Watch service: the watch taken in with its brand, caliber and condition, the estimate approved, movement service and
parts by caliber, timing and water resistance results, and the service warranty. Users: `shoeWatchRepair`, `jewelryStore`.
- watch intake with photos — create and edit form — pattern: create and edit form
- parts by caliber — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- timing and water test results — transaction entry — pattern: transaction entry
- service warranties — list report — pattern: list report

Models: `business.inventory`, `common.media`; missing *watchServiceJob*, *movementCaliber*, *waterTest*.

### +unclaimedItems
Items never picked up: reminders sent at set intervals, the notice the state requires before disposal, items sold
or donated after the holding period, and the record of each. Users: `shoeWatchRepair`.
- items past due for pickup — worklist — pattern: worklist
- reminders and notices sent — list report — pattern: list report
- disposal after the holding period — transaction entry — pattern: transaction entry
- unclaimed items register — list report — pattern: list report

Models: `common.communication`; missing *unclaimedItem*, *disposalNotice*.

### +salonStateBoard
What the state board of cosmetology and barbering inspects: each stylist's, barber's and nail technician's licence
with its expiry and continuing education hours, the shop licence and its posted copies, state board inspections with
their findings and fines, disinfection of tools and stations with the registered disinfectant and its contact time,
and the pedicure spa cleaning log after each client, at night and each week. Users: `hairSalon`, `barbershop`,
`nailSalon`.
- licences by person (cosmetology, barber, nail technician) and hours — list report — pattern: list report
- shop licence and state board inspections with findings — object page — pattern: object page
- disinfection log by station and tool — checklist — pattern: checklist
- pedicure spa cleaning log (after each client, nightly, weekly) — mobile task — pattern: mobile task
- product safety data sheets and ventilation checks — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.document`, `common.asset` (stations, pedicure chairs); missing *boardLicence* (sensitive),
*shopInspection*, *disinfectionEntry*, *pedicureSpaCleaning*.

### +cateringProduction
From event orders to the truck: the week's production sheet totalled across every event from the banquet event
orders, prep by station and day, pack lists of food, smallwares and serving pieces per event, rentals ordered from
rental houses and returned with counts, and holding temperatures logged from the kitchen to the buffet. Users:
`caterer`.
- production sheet for the week (all events, by recipe) — report — pattern: report
- prep by station and day — task list — pattern: task list
- pack list for an event (food, smallwares, chafers, linens) — checklist — pattern: checklist
- rentals ordered and returned with counts and damages — list report — pattern: list report
- hot and cold holding temperatures in transit and on site — mobile task — pattern: mobile task
- load-out and return check — mobile task — pattern: mobile task

Models: `common.event.event`, `business.inventory`, `business.procurement`; missing *productionSheet*,
*packList*, *packListLine*, *rentalOrder*, *holdingTemperature*.

### +cateringStaff
The people who work each event: the call list of servers, bartenders, chefs and captains by role, offers and
confirmations by text, arrival and departure times on site, the service charge and gratuity shared among the event's
staff, and food handler and alcohol server cards with expiry. Users: `caterer`, `weddingVenue`.
- staff needed per event by role — worklist — pattern: worklist
- event call list and confirmations — list report — pattern: list report
- event staff calendar — calendar — pattern: calendar
- hours on site per event — transaction entry — pattern: transaction entry
- service charge and gratuity distribution — transaction entry — pattern: transaction entry
- food handler and alcohol server cards — list report — pattern: list report

Models: `business.humanResources.employee`, `common.event.event`; missing *eventShift*, *eventShiftOffer*,
*gratuityDistribution*, *serverCard* (sensitive).

### +associationCollections
Owners behind on assessments, collected the way state law sets out: late fees and interest by the governing
documents, the notice letters in their required order and waiting periods, payment plans, notice of intent to lien and
the lien recorded and released, accounts turned over to the attorney, and the board's approval at each step. Users:
`communityAssociation`, `vacationClub`.
- delinquent owners by age and stage — worklist — pattern: worklist
- owner collection case (letters, plan, lien, attorney) — object page — pattern: object page
- payment plans and their instalments — list report — pattern: list report
- liens recorded and released — list report — pattern: list report
- board approval to lien or refer — worklist — has: `universal.rule.approvalInbox`
- collection policy (fees, notices, waiting days) — create and edit form — pattern: create and edit form

Models: `business.invoice`, `business.payment`; missing *collectionCase*, *collectionNotice*, *paymentPlan*,
*assessmentLien*.

### +associationResales
When a unit sells: the resale disclosure package the buyer receives (governing documents, budget, reserve study,
insurance, pending violations), the estoppel or payoff letter with its statutory fee and deadline, rush fees, the
transfer and capital contribution charged at closing, and the new owner set up on the books. Users:
`communityAssociation`.
- resale and estoppel requests with due dates — worklist — pattern: worklist
- resale request (title company, unit, fees, documents) — object page — pattern: object page
- resale disclosure package — document view — has: `common.document.reader`
- estoppel letter with balance and open items — document view — pattern: document view
- transfer of ownership and new owner setup — wizard — has: `universal.composed.wizard`

Models: `industry.realEstate.property`, `common.document`, `business.invoice`; missing *resaleRequest*,
*estoppelLetter*, *ownershipTransfer*.

### +associationElections
Elections of the board and votes of the membership: nominations and candidate statements, who may vote and with what
weight (one per member, or per unit by share), ballots by mail or online with secrecy where the bylaws or state law
require it, proxies, quorum counted as votes arrive, inspectors of election, and results certified and kept. Users:
`communityAssociation`, `membershipAssociation`, `groceryCoop`.
- elections and votes with their dates — list report — pattern: list report
- nominations and candidate statements — kanban — pattern: kanban
- voters and their weight — list report — pattern: list report
- cast a ballot (online) — wizard — has: `universal.composed.wizard`
- proxies received — list report — pattern: list report
- quorum and tally — overview — pattern: overview
- certified results — document view — pattern: document view

Models: `common.membership`, `industry.realEstate.property` (unit weight); missing *election*, *candidate*,
*ballot* (sensitive), *proxy*, *voterWeight*.

### +associationChapters
The members and where they belong: member types and classes, chapters and sections with their officers, a member's
join date, lapse and reinstatement, the share of dues remitted to each chapter, chapter reports to the national
office, and the member directory members search. Users: `membershipAssociation`.
- members by type, chapter and standing — list report — pattern: list report
- member (type, chapter, dues history, committees) — object page — pattern: object page
- chapters and their officers — master-detail — pattern: master-detail
- dues shares remitted to chapters — transaction entry — pattern: transaction entry
- chapter annual reports — worklist — pattern: worklist
- member directory — list report — has: `common.party.directory`

Models: `common.membership`, `business.subscription`; missing *memberType*, *chapter*, *chapterOfficer*,
*duesRemittance*, *chapterReport*.

### +memberCertifications
Credentials the association grants and the learning behind them: continuing education credits from courses, the
annual meeting and approved outside providers, each member's transcript against the credits a cycle requires,
certification exams with eligibility and scores, certificates issued and renewed, and lapses. Users:
`membershipAssociation`.
- member transcript (credits by cycle) — object page — pattern: object page
- credits claimed for review — worklist — has: `universal.rule.approvalInbox`
- approved providers and courses — list report — pattern: list report
- certification exam candidates and scores — list report — pattern: list report
- certificates due for renewal — calendar — pattern: calendar
- certificate — document view — pattern: document view

Models: `industry.education.course`, `common.membership`; missing *creditClaim*, *creditCycle*, *approvedProvider*,
*certificationExam*, *examScore* (sensitive), *certificateAward*.

### +conferenceExhibits
The annual conference's trade show and sponsors: the exhibit hall floor plan with booths and prices, exhibitor
applications and contracts, booth assignment by priority points, sponsorship packages and the benefits owed to each
sponsor, the exhibitor service kit with its deadlines, and badges and leads scanned at booths. Users:
`membershipAssociation`.
- exhibit hall floor plan with booths — drawing — has: `universal.screen.recordCards` over `common.place.place`
- exhibitors and contracts — list report — pattern: list report
- booth assignment by priority points — worklist — pattern: worklist
- sponsorship packages and benefits owed — object page — pattern: object page
- exhibitor deadlines and service kit — checklist — pattern: checklist
- leads scanned at booths — mobile task — pattern: mobile task

Models: `common.event`, `common.agreement`, `common.place`; missing *booth*, *exhibitorContract*,
*sponsorshipPackage*, *sponsorBenefit*, *leadScan*.

### +venueMerch
Merchandise the touring act sells at the venue: counts in and out by item and size, comps and damaged pieces, sales by
card and cash, the venue's percentage of soft and hard goods (or the seller's fee when venue staff sell), and the merch
settlement signed with the tour manager. Users: `musicVenue`.
- count in by item and size — mobile task — pattern: mobile task
- count out, comps and damaged — mobile task — pattern: mobile task
- merch sales for the night — analytical list — pattern: analytical list
- merch settlement (gross, venue percent, taxes, net to artist) — transaction entry — pattern: transaction entry
- merch terms per deal — create and edit form — pattern: create and edit form

Models: `common.agreement`, `industry.retail.pointOfSale.saleReceipt`; missing *merchCount*, *merchItemSize*,
*merchSettlement*.

### +brandDeals
Sponsorships from brands and agencies: inbound offers and pitches, the rate card by platform and format, the deal with
its deliverables, drafts sent for brand approval, usage rights and exclusivity windows, FTC disclosure checked on each
post, and the invoice with net-60 terms chased until paid. Users: `creatorBusiness`.
- brand deal pipeline from pitch to paid — kanban — has: `business.customerRelationship.pipelineBoard`
- rate card by platform and format — list report — has: `industry.professionalServices.rateCard.rateCardEditor`
- deal with deliverables, usage rights and exclusivity — object page — pattern: object page
- drafts sent for brand approval — worklist — has: `universal.rule.approvalInbox`
- disclosure check on each sponsored post — checklist — pattern: checklist
- brand invoices past due — list report — has: `business.invoice.agingChart`

Models: `common.agreement`, `business.invoice`, `business.customerRelationship`; missing *brandDeal*,
*sponsoredDeliverable*, *usageRight*, *exclusivityWindow*.

### +creatorCalendar
The content itself: ideas, scripts and shoots, the edit, and the post scheduled per platform, with sponsored pieces
pinned to their brand dates, editors and thumbnail designers assigned, and views and watch time pulled back for each
piece. Users: `creatorBusiness`.
- content calendar across platforms — calendar — has: `universal.screen.recordCalendar` over `business.marketing.campaign`
- ideas to scripts to edit to posted — kanban — has: `business.workEffort.taskBoard`
- script and shot list — document view — has: `common.document.editor`
- footage, thumbnails and cuts — library — has: `universal.screen.recordTable` over `common.document.document`
- views and watch time by piece — analytical list — has: `universal.screen.recordChart` over `business.marketing.campaign`

Models: `common.media`, `business.marketing`, `business.workEffort`; missing *contentPiece*, *platformPost*,
*contentMetric*.

### +creatorPayouts
Money the platforms pay: ad revenue shares, creator funds, tips, gifts and subscriptions from each platform's monthly
statement, affiliate commissions by link, the payout matched to the bank deposit, and the 1099s each platform issues at
year end. Users: `creatorBusiness`.
- payouts by platform and month — analytical list — pattern: analytical list
- platform statement imported — create and edit form — has: `universal.collection.importExport`
- affiliate links and commissions — list report — pattern: list report
- payouts matched to deposits — worklist — has: `universal.screen.recordTable` over `business.accounting.bankStatementLine`
- income by stream (ads, brands, merch, members) — report — has: `business.accounting.incomeStatement`
- platform 1099s received — list report — pattern: list report

Models: `business.payment`, `business.accounting`; missing *platformPayout*, *affiliateLink*, *affiliateCommission*,
*platformTaxForm* (sensitive).

### +merchDrops
Merch sold to the audience: limited drops with a launch date and countdown, designs and mockups, print-on-demand items
with the supplier's base cost, preorders produced in one run, fulfilment by a partner warehouse, and profit per drop.
Users: `creatorBusiness`, `workingBand`.
- drops with launch dates — calendar — pattern: calendar
- designs and mockups — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- items with supplier base cost and margin — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- preorders for the production run — worklist — pattern: worklist
- profit per drop — report — pattern: report

Models: `business.product`, `business.order`, `business.pricing`; missing *merchDrop*, *podSupplier*,
*preorderRun*.

### +fanMemberships
Paying fans: tiers with their price and perks, members-only posts, early videos and live streams, the Discord or
community roles each tier grants, perks owed (shout-outs, signed items, calls) and sent, and churn by month. Users:
`creatorBusiness`.
- tiers with price and perks — list report — has: `business.subscription.planComparison`
- members by tier — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- members-only posts and streams — calendar — pattern: calendar
- perks owed and sent — worklist — pattern: worklist
- joins, upgrades and churn by month — analytical list — has: `business.subscription.usageChart`

Models: `business.subscription`, `common.membership`; missing *fanTier*, *memberPerk*, *perkFulfilment*.

### +venueDateHolds
Selling dates: inquiries with the date, guest count and budget, tours of the property, first and second holds on a date
with their expiry, the proposal, the signed contract with its payment schedule, and the balance due before the event.
Users: `weddingVenue`.
- available, held and booked dates — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- inquiries and tours — kanban — has: `business.customerRelationship.pipelineBoard`
- first and second holds expiring — worklist — pattern: worklist
- venue contract signed by both couples — document view — has: `common.agreement.signaturePanel`
- payment schedule and balances due — list report — has: `business.invoice.statement`

Models: `common.event`, `common.agreement`, `business.invoice`; missing *dateHold*, *venueTour*, *venueContract*,
*venuePaymentSchedule*.

### +venuePackages
What a date costs: packages by day of week and season, the food and beverage minimum, rental fees for the ceremony site
and the reception hall, add-ons (ceremony arbour, chiavari chairs, lighting, overnight suite), and the quote that turns
a guest count into a price. Users: `weddingVenue`.
- packages by day and season — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- food and beverage minimums by date — list report — pattern: list report
- add-ons and rental items — list report — has: `business.product.catalogGrid`
- quote from guest count and choices — wizard — has: `business.pricing.priceSimulator`
- package comparison for couples — document view — pattern: document view

Models: `business.pricing`, `business.product`; missing *venuePackage*, *foodBeverageMinimum*, *venueAddOn*.

### +venueDayOf
The day itself: the timeline from vendor arrival to last dance, the ceremony and reception layout with tables and
seating, the room flip between them, vendor arrivals checked in, the rain plan, and the walkthrough and damage notes
after load-out. Users: `weddingVenue`.
- day-of timeline — gantt — pattern: gantt
- ceremony and reception floor layout — drawing — has: `universal.screen.recordCards` over `common.place.place`
- final details meeting checklist — checklist — pattern: checklist
- vendor arrivals checked in — mobile task — pattern: mobile task
- after-event walkthrough and damage notes — mobile task — pattern: mobile task

Models: `common.event`, `common.place`; missing *dayOfTimeline*, *floorLayout*, *damageNote*.

### +venueBarPackages
The bar at events: bar packages per head (beer and wine, full, premium), consumption bars tallied by the bottle, the
signature drinks, the licensed bartenders and their server cards, last call and the guest count served, and the bar
total added to the final bill. Users: `weddingVenue`.
- bar packages per head — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- bottle counts for consumption bars — mobile task — has: `universal.screen.recordTable` over `business.inventory.stockCount`
- bartenders and server cards — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- last call and incident notes — checklist — pattern: checklist
- bar total for the final bill — transaction entry — pattern: transaction entry

Models: `business.pricing`, `business.inventory`; missing *barPackage*, *barTally*, *serverCard*.

### +virtualBrands
Several restaurants from one kitchen: each virtual brand with its name, logo and menu, items mapped to shared prep and
ingredients, which brands are listed on which delivery app, brands paused when a station is behind, and profit by
brand. Users: `ghostKitchen`.
- virtual brands and their menus — master-detail — pattern: master-detail
- brand items mapped to shared prep — list report — pattern: list report
- brand listings by delivery app — list report — pattern: list report
- brands paused and resumed by station — worklist — pattern: worklist
- profit by brand — analytical list — pattern: analytical list

Models: `industry.hospitality.dining`, `business.product`; missing *virtualBrand*, *brandMenu*, *platformListing*.

### +deliveryPlatforms
Money and standing on the delivery apps: weekly payouts by platform reconciled to the orders, commissions and marketing
fees, refunds and error charges disputed in time, promotions the platforms run, and ratings and order accuracy by brand.
Users: `ghostKitchen`.
- payouts reconciled to orders — worklist — has: `universal.screen.recordTable` over `business.accounting.bankStatementLine`
- commissions, fees and promotions by platform — analytical list — pattern: analytical list
- refunds and error charges to dispute — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- ratings and order accuracy by brand — report — pattern: report
- platform statement imported — create and edit form — has: `universal.collection.importExport`

Models: `business.order`, `business.payment`; missing *deliveryPayout*, *payoutAdjustment*, *platformRating*.

### +kitchenRentals
Kitchen time for rent: stations, ovens and prep tables booked by the hour, peak and off-peak rates, minimum monthly
hours by plan, cold, dry and freezer storage by the shelf, check-in and check-out with the cleaning check, and hours
billed to each member. Users: `ghostKitchen`.
- station bookings by hour — calendar — has: `universal.screen.recordCalendar` over `science.instrument.booking`
- kitchen floor with stations — drawing — has: `universal.screen.recordCards` over `common.place.place`
- rates by hour and plan — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- storage shelves and lockers — list report — pattern: list report
- check-out cleaning check — checklist — pattern: checklist
- hours billed by member — report — has: `business.subscription.usageChart`

Models: `common.place`, `business.subscription`, `business.pricing`; missing *kitchenStation*, *stationBooking*,
*storageLocker*.

### +kitchenMembers
The cooks who rent the kitchen: applications, the member agreement, each member's business licence, health permit,
food handler and manager cards and insurance certificate with their expiry, the inspector's visits, and members
suspended when a document lapses. Users: `ghostKitchen`.
- member applications — kanban — pattern: kanban
- member agreement — document view — has: `common.agreement.signaturePanel`
- permits, cards and insurance by member — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- documents expiring — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- health inspections of the facility — list report — has: `universal.screen.recordTable` over `industry.publicSector.inspection.violation`

Models: `common.agreement`, `industry.publicSector.license`; missing *kitchenMember*, *memberPermit* (sensitive),
*memberSuspension*.

### +hallVendors
The stalls and the chefs in them: stall plan with each stall's size and equipment, vendor licence agreements with the
term, base rent and percentage, buildout and opening checklist, the vendor's menu and prices approved for the hall, and
vendors renewed or replaced. Users: `foodHall`.
- stall plan — drawing — has: `universal.screen.recordCards` over `common.place.place`
- vendor agreements and terms — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- stall buildout and opening — checklist — pattern: checklist
- menus and prices approved — worklist — has: `universal.rule.approvalInbox`
- agreement renewals — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`

Models: `common.place`, `common.agreement`, `industry.realEstate.lease`; missing *hallStall*, *vendorLicence*,
*stallMenuApproval*.

### +hallSalesSettlement
Sales through the hall's shared point of sale: gross sales by stall, card fees, the percentage rent and common area
charge taken, sales tax remitted for the vendors, and the weekly settlement paid to each vendor with its statement.
Users: `foodHall`.
- gross sales by stall — analytical list — pattern: analytical list
- percentage rent and charges by stall — report — pattern: report
- weekly vendor settlement — transaction entry — pattern: transaction entry
- vendor settlement statement — document view — has: `business.invoice.statement`
- settlements paid — list report — has: `universal.screen.recordTotals` over `business.payment.payout`

Models: `industry.retail.pointOfSale`, `business.payment`; missing *stallSales*, *percentageRentRate*,
*vendorSettlement*.

### +hallCommons
The space the vendors share: seating cleaned on rounds, dish return and the dish machine, trash, grease trap and pest
service, the shared walk-in and its temperatures, and repairs asked for by vendors. Users: `foodHall`.
- seating and restroom rounds — mobile task — pattern: mobile task
- dish return and dish machine log — checklist — pattern: checklist
- grease trap, pest and hood service — calendar — pattern: calendar
- shared walk-in temperatures — report — has: `universal.screen.recordTotals` over `science.measurement.reading`
- repairs asked for by vendors — kanban — has: `universal.screen.recordBoard` over `industry.realEstate.maintenance.maintenanceRequest`

Models: `common.place`, `science.measurement`; missing *commonAreaTask*, *dishReturn*, *sharedCoolerReading*.

### +hallPopups
The rotating stall: pop-up and incubator chefs applying for a residency, the short agreement and fee, the residency
calendar, sales during the residency, and the chefs moved up to a permanent stall. Users: `foodHall`.
- pop-up applications — kanban — has: `business.customerRelationship.pipelineBoard`
- residency calendar — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- residency agreement and fee — document view — has: `common.agreement.signaturePanel`
- sales by residency — report — pattern: report

Models: `common.event`, `common.agreement`; missing *popupResidency*, *popupApplication*.

### +guidedTrips
Selling and running trips: hunts by species, unit and weapon, fishing and float trips by day, the client's draw results
and tags, deposits and balances, the trip with its guide, camp and dates, the client's gear list and travel, and the
trip report after. Users: `outfitter`.
- trips by season and species — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- inquiries to booked trips — kanban — has: `business.customerRelationship.pipelineBoard`
- client tag draws and results — list report — pattern: list report
- trip with clients, guide and camp — object page — pattern: object page
- deposits and balances due — list report — has: `business.invoice.statement`
- gear list and travel for clients — document view — has: `universal.docs.letter`

Models: `common.event`, `business.invoice`; missing *guidedTrip*, *tripClient*, *tagDraw*.

### +guideLicensing
The licences behind every trip: the state outfitter licence and its bond, each guide's licence, first aid and CPR,
the boat captain licence, Forest Service and BLM special-use permits with their operating plans, and the client days
used on federal land reported with the fee. Users: `outfitter`.
- outfitter and guide licences — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- licences and certifications expiring — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- special-use permits and operating plans — list report — pattern: list report
- client days by permit area — report — pattern: report
- client-day report and fee — document view — has: `universal.docs.report`

Models: `industry.publicSector.license`, `common.compliance`; missing *outfitterLicence*, *guideLicence* (sensitive),
*useDayReport*.

### +harvestRecords
What clients took: animals harvested with the tag, place and date, mandatory check-in or report to the state, CWD and
other samples, the trophy measured, the meat to the processor and the cape to the taxidermist, and fish kept or
released by species. Users: `outfitter`.
- harvest by client and tag — list report — pattern: list report
- harvest entry in the field — mobile task — pattern: mobile task
- harvest locations by unit — map — has: `universal.screen.recordMap` over `common.place.place`
- state check-in and samples — worklist — pattern: worklist
- processor and taxidermy handoffs — list report — pattern: list report
- fish kept and released by trip — report — pattern: report

Models: `industry.publicSector.license`, `common.place`; missing *harvestRecord*, *sampleSubmission*, *catchRecord*.

### +huntCamps
Camps and what runs them: tent and lodge camps with their beds, meals planned by client count, horses and mules with
their shoeing and vet care, boats, ATVs and trucks, gear and food packed in, and the camp closed at season end.
Users: `outfitter`.
- camp beds by trip — calendar — pattern: calendar
- meal plan and food pack list — checklist — pattern: checklist
- horses and mules with care — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- boats, ATVs and trucks — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- camp opening and closing — checklist — pattern: checklist

Models: `common.asset`, `common.place`; missing *huntCamp*, *packAnimal*, *campMealPlan*.

### +guideDayPay
Guides and camp staff paid by the day: days worked per trip, the day rate by role (guide, packer, cook, wrangler),
client tips passed through, gear allowances, and seasonal guides paid as employees or contractors. Users: `outfitter`.
- days worked by trip and role — list report — has: `business.workEffort.timesheet`
- day rates by role — list report — has: `universal.quantity.rateTable`
- tips passed through — transaction entry — pattern: transaction entry
- guide pay run — wizard — has: `business.payroll.payRunWizard`

Models: `business.payroll`, `business.workEffort`; missing *guideDay*, *guideTip*.

### +teamSponsors
Sponsorship sales and the promises kept: sponsor assets (outfield signs, in-game promotions, PA reads, jersey patches,
naming rights), packages and prices, the agreement, assets delivered game by game, the proof of performance with photos,
and renewals before next season. Users: `minorLeagueTeam`.
- sponsor assets and what is sold — list report — pattern: list report
- sponsor pipeline — kanban — has: `business.customerRelationship.pipelineBoard`
- sponsor agreement — document view — has: `common.agreement.signaturePanel`
- assets delivered by game — checklist — pattern: checklist
- proof of performance with photos — document view — has: `universal.slides.deck`
- renewals before next season — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`

Models: `common.agreement`, `business.customerRelationship`, `common.media`; missing *sponsorAgreement*,
*sponsorAsset*, *proofOfPerformance*.

### +groupTicketSales
Ticket reps selling outings: group outings for companies, churches, schools and youth teams, picnic areas and suites
with food, the reps' call lists and quotas, deposits, the group's ticket count and seats, and commission per rep.
Users: `minorLeagueTeam`.
- group leads by rep — kanban — has: `business.customerRelationship.pipelineBoard`
- picnic areas and suites by game — calendar — pattern: calendar
- group outing with seats and food — object page — pattern: object page
- rep calls and quotas — report — pattern: report
- rep commissions — list report — pattern: list report

Models: `business.customerRelationship`, `common.event`; missing *groupOuting*, *ticketRep*, *repQuota*.

### +playerRoster
The players: the roster within the league's limits, player contracts and the league's transactions (signings,
releases, call-ups), salary and per diem on road trips, host families who house players, and injuries and the injured
list. Users: `minorLeagueTeam`.
- active roster within league limits — list report — pattern: list report
- player contract — document view — has: `common.agreement.signaturePanel`
- league transactions — list report — has: `universal.provenance.historyTimeline`
- per diem on road trips — transaction entry — pattern: transaction entry
- host families and players placed — list report — pattern: list report
- injured list — worklist — pattern: worklist

Models: `common.agreement`, `business.payroll`; missing *playerContract*, *leagueTransaction*, *perDiem*,
*hostFamily*, *playerInjury* (sensitive).

### +gameDayOps
Running a home game: the minute-by-minute game-day script (anthem, first pitch, between-innings games), promotion
nights and giveaways with their counts, the mascot and on-field hosts, gate and stand staffing, the field crew, and the
post-game report of attendance and incidents. Users: `minorLeagueTeam`.
- home schedule with promotion nights — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- game-day script — gantt — pattern: gantt
- giveaways and counts — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- staffing by gate and stand — list report — pattern: list report
- post-game attendance and incidents — create and edit form — pattern: create and edit form

Models: `common.event`, `business.inventory`; missing *gameDayScript*, *promotionNight*, *gameReport*.

### +linenRoutes
Weekly routes: stops by day with their par levels, soiled goods counted at pickup and clean goods delivered to par, the
driver's handheld with signatures, add-ons and shortages, route sales of new accounts, and route revenue per driver.
Users: `linenSupply`.
- routes by day — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- stop with par levels — object page — pattern: object page
- pickup and delivery counts with signature — mobile task — pattern: mobile task
- shortages and add-ons — worklist — pattern: worklist
- revenue per route and driver — report — pattern: report

Models: `business.shipment`, `business.inventory`; missing *routeStop*, *parLevel*, *soilPickup*, *cleanDelivery*.

### +garmentTracking
Uniforms by wearer: each garment barcoded or RFID-tagged to a wearer at an account, sizes and emblems, lockers at the
customer's site, garments scanned in and out of the plant, repairs and replacements, and lost garments charged when a
wearer leaves. Users: `linenSupply`.
- wearers and their garments by account — master-detail — pattern: master-detail
- garment scanned in and out — mobile task — pattern: mobile task
- garment history — object page — has: `universal.provenance.historyTimeline`
- repairs and replacements — worklist — pattern: worklist
- lost garments to charge — list report — pattern: list report

Models: `common.asset`, `business.inventory`; missing *trackedGarment*, *wearer*, *garmentScan*.

### +linenContracts
Rental agreements: the contract by account with its term and auto-renewal, prices per piece or per wearer, the yearly
escalator, makeup and loss charges, the minimum weekly charge, and cancellations with the garments bought out at
replacement value. Users: `linenSupply`.
- contracts by account — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- prices per piece and wearer — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- yearly escalators due — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- cancellation and buyout — wizard — pattern: wizard
- weekly invoices by account — list report — has: `business.invoice.invoicesList`

Models: `common.agreement`, `business.pricing`, `business.invoice`; missing *linenContract*, *lostGarmentCharge*,
*garmentBuyout*.

### +linenPlant
The industrial laundry: soiled sort by category, wash formulas by soil and fabric with chemical use, pounds processed by
shift, the ironer and folders, healthcare linen handled under the bloodborne pathogens rule, and water and gas per
pound. Users: `linenSupply`.
- soil sort by category — worklist — pattern: worklist
- wash formulas and chemical use — list report — pattern: list report
- pounds by shift and machine — analytical list — pattern: analytical list
- healthcare linen handling log — checklist — pattern: checklist
- water and gas per pound — report — has: `universal.screen.recordTable` over `science.measurement.reading`

Models: `business.inventory`, `science.measurement`; missing *washFormula*, *plantPoundage*, *soilSort*.

### +trainingPrograms
Training sold as programs: puppy, obedience and behaviour packages with their sessions, the intake questionnaire, the
plan with goals per dog, session notes with video clips, homework for the owner, and sessions left on each package.
Users: `dogTrainer`.
- programs and packages — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- intake questionnaire — wizard — has: `universal.composed.wizard`
- training plan with goals — object page — pattern: object page
- session notes and video — create and edit form — pattern: create and edit form
- homework sent to owners — list report — pattern: list report
- sessions left by package — list report — has: `business.subscription.usageChart`

Models: `personal.pets`, `business.subscription`, `common.media`; missing *trainingPackage*, *behaviorIntake*,
*trainingPlan*, *sessionNote*.

### +boardAndTrain
Dogs that stay to train: the two- to four-week stay, the daily training log with skills worked and video sent to the
owner, the skill checklist at go-home, and the go-home lesson that hands the dog back with its commands. Users:
`dogTrainer`.
- dogs in board-and-train — kanban — pattern: kanban
- daily training log — mobile task — pattern: mobile task
- daily videos to owners — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- skill checklist at go-home — checklist — pattern: checklist

Models: `personal.pets`, `common.media`; missing *boardTrainLog*, *skillCheck*.

### +behaviorCases
Aggression, fear and reactivity cases: the bite history on the Dunbar scale, the vet referral and medication noted,
the management plan (muzzle, gates, triggers avoided), progress over sessions, and cases referred to a veterinary
behaviourist. Users: `dogTrainer`.
- behaviour cases — list report — pattern: list report
- bite history and triggers — object page — pattern: object page
- management and safety plan — document view — has: `common.document.editor`
- progress over sessions — report — pattern: report
- referrals to vets and behaviourists — worklist — pattern: worklist

Models: `personal.pets`, `common.document`; missing *behaviorCase*, *biteHistory* (sensitive), *behaviorReferral*.

### +cremationCustody
The chain of custody for every body and pet from pickup to return: a numbered tag or ID disc assigned at intake and
scanned at each handoff, the cooler bay it rests in, the retort and processor it passed through, the packaging of the
remains, and any break in the chain worked as an exception. Users: `petCrematory`.
- custody timeline for one case — object page — has: `universal.provenance.historyTimeline`
- tag scan at each handoff — mobile task — has: `universal.composed.custodyScan`
- cooler bays with cases waiting — list report — pattern: list report
- custody exceptions and missing scans — worklist — pattern: worklist
- custody certificate for the family or partner — document view — has: `universal.docs.letter`

Models: `common.document`; missing *custodyEvent*, *cremationTag*, *coolerBay*, *custodyException*.

### +petCremationOrders
Pet cremation cases: the pet with its species and weight, the cremation chosen (communal, partitioned or private),
the price by weight band and type, the owner's signed authorization for a private cremation, and communal cremations
run as batches with no remains returned. Users: `petCrematory`.
- pet cases by stage — kanban — pattern: kanban
- pet case with weight and cremation type — object page — pattern: object page
- prices by weight band and cremation type — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- owner authorization for a private cremation — document view — has: `common.agreement.signaturePanel`
- communal cremation batches — list report — pattern: list report

Models: `personal.pets`, `business.order`, `common.agreement`; missing *petCremationCase*, *cremationBatch*,
*weightBand*.

### +vetPartnerPickups
The partners that send cases: vet clinics with freezer pickups on a weekly route, funeral homes that send trade
cremations, each partner's account and price terms, requests they enter themselves, and the monthly statement billed
to each. Users: `petCrematory`.
- clinic pickup route — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- freezer pickup logged at the clinic — mobile task — pattern: mobile task
- partner clinics and funeral homes with terms — list report — has: `common.party.directory`
- pickup requests from partners — worklist — pattern: worklist
- monthly partner statements — document view — has: `business.invoice.statement`

Models: `common.party`, `business.invoice`; missing *partnerAccount*, *partnerPickup*, *partnerTerms*.

### +remainsReturn
Remains on their way home: urns and keepsakes chosen from the catalog, paw prints, fur clippings and engraving
ordered, remains ready for return to the clinic, funeral home or owner, the signature at handover, and the cremation
certificate. Users: `petCrematory`.
- urns and keepsakes — gallery — has: `business.product.catalogGrid`
- keepsake orders (paw print, fur clipping, engraving) — list report — pattern: list report
- remains ready for return — worklist — pattern: worklist
- return handed over with a signature — mobile task — pattern: mobile task
- certificate of cremation — document view — has: `universal.docs.letter`

Models: `business.order`, `business.product`; missing *keepsakeOrder*, *remainsReturn*.

### +gigBookings
Gigs from inquiry to the date: inquiries from planners and couples, quotes by package (hours, players, ceremony and
cocktail sets, DJ between sets), the contract with its deposit, holds on dates, and the balance chased before the
gig. Users: `workingBand`.
- inquiries pipeline — kanban — has: `business.customerRelationship.pipelineBoard`
- quote by package, hours and players — create and edit form — has: `business.pricing.priceSimulator`
- gig contract with deposit — document view — has: `common.agreement.signaturePanel`
- gig calendar with holds — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- balances due before the date — worklist — pattern: worklist

Models: `common.event`, `common.agreement`, `business.invoice`; missing *gigInquiry*, *gigQuote*, *gigContract*.

### +setLists
The music for each gig: the song library with key, tempo and lead singer, set lists built set by set, the client's
must-play and do-not-play lists and special dances, charts and lyric sheets, and the night's run of show.
Users: `workingBand`.
- song library with key, tempo and singer — list report — pattern: list report
- set list built set by set — master-detail — pattern: master-detail
- client must-play, do-not-play and special dances — create and edit form — pattern: create and edit form
- charts and lyric sheets — library — has: `universal.screen.recordTable` over `common.document.document`
- run of show for the night — task list — pattern: task list

Models: `common.event`, `common.document`; missing *song*, *setList*, *clientSongRequest*, *runOfShow*.

### +stageRiders
What the act needs at the venue: the stage plot, the input list for the sound engineer, the hospitality rider, load-in
and parking details, and the advance done with the venue or planner before each gig. Users: `workingBand`.
- stage plot — drawing — has: `universal.composed.stagePlot`
- input list by channel — list report — pattern: list report
- hospitality rider — document view — has: `common.document.editor`
- advance checklist per gig — checklist — pattern: checklist
- load-in, parking and contacts — object page — pattern: object page

Models: `common.event`, `common.document`; missing *stagePlot*, *inputChannel*, *rider*, *gigAdvance*.

### +bandSplits
The money after each gig: the fee settled against expenses (sound, travel, agent), subs paid at their rates, the rest
split among members by the band's agreement, payouts sent, and the year's totals for each member's 1099.
Users: `workingBand`.
- gig settlement — transaction entry — pattern: transaction entry
- split rules by member — create and edit form — has: `universal.rule.decisionTableEditor`
- sub players and their rates — list report — has: `common.party.directory`
- member payouts — list report — has: `universal.screen.recordTotals` over `business.payment.payout`
- year-end totals by member — report — pattern: report

Models: `business.payment`, `common.party`, `common.agreement`; missing *gigSettlement*, *memberSplit*, *subPlayer*.

### +bandGear
The gear the act carries: each piece with its serial and value for the insurance schedule, who owns it (the band or a
member), the load list packed for each gig, and repairs and replacements. Users: `workingBand`.
- gear register with serials — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- gear by owner (band or member) — list report — pattern: list report
- load list for a gig — checklist — pattern: checklist
- repairs and replacements — object page — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- insurance schedule — document view — has: `universal.docs.report`

Models: `common.asset`; missing *gearItem*, *loadList*, *gearOwner*.

### +timeshareSales
Selling ownership: tours booked from marketing offers, the tour taken to a sale or a no, the purchase contract with
the state's public offering statement, the rescission period watched before the sale closes, financing, and the
sales agents' commissions. Users: `vacationClub`.
- tours booked from marketing offers — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- tour to sale pipeline — kanban — has: `business.customerRelationship.pipelineBoard`
- purchase contract with offering statement — document view — has: `common.agreement.signaturePanel`
- sales in the rescission period — worklist — pattern: worklist
- agent commissions by period — report — pattern: report

Models: `common.agreement`, `business.customerRelationship`; missing *salesTour*, *timesharePurchase*,
*rescissionPeriod*, *salesCommission*.

### +clubPoints
Each owner's holding: deeded weeks or a points allotment by use year, the point chart that prices each resort,
season and unit size, points banked into the next year or borrowed from it, and points about to expire.
Users: `vacationClub`.
- owner contracts with weeks or points — list report — pattern: list report
- owner account by use year — object page — pattern: object page
- point chart by resort, season and unit size — report — has: `universal.quantity.rateTable`
- banking and borrowing requests — worklist — pattern: worklist
- points expiring this use year — report — pattern: report

Models: `common.agreement`, `common.party`; missing *ownerContract*, *pointAllotment*, *useYear*, *pointChart*,
*pointBanking*.

### +ownerReservations
Owners booking their stays: availability by resort and unit type, the home resort's priority window before the club
opens, the points charged on each reservation, a waitlist for full weeks, and guest certificates for friends who use
an owner's week. Users: `vacationClub`.
- availability by resort and unit type — calendar — has: `universal.screen.booking`
- reservation with points charged — object page — pattern: object page
- home resort priority windows — calendar — pattern: calendar
- waitlist for full weeks — worklist — pattern: worklist
- guest certificates — list report — pattern: list report

Models: `industry.hospitality.reservation`, `industry.hospitality.room`; missing *ownerReservation*,
*bookingWindow*, *guestCertificate*.

### +maintenanceFees
The yearly cost of ownership: each resort's budget and reserves set by the owners' association, the fee per week or
per thousand points, the annual billing run, autopay, owner statements and special assessments.
Users: `vacationClub`.
- resort budgets against actual — report — has: `business.budget.varianceChart`
- annual fee billing run — wizard — has: `universal.composed.wizard`
- owner statements — document view — has: `business.invoice.statement`
- autopay enrolments — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- special assessments — list report — pattern: list report

Models: `business.invoice`, `business.subscription`; missing *resortBudget*, *maintenanceFee*, *specialAssessment*.

### +clubExchanges
Trading a week for somewhere else: weeks deposited with an outside exchange company, exchange requests inside the club
between resorts, the exchange fee charged, and the confirmation sent to the owner. Users: `vacationClub`.
- weeks deposited with the exchange company — list report — pattern: list report
- exchange requests between resorts — kanban — pattern: kanban
- exchange fees — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- exchange confirmations — document view — has: `universal.docs.letter`

Models: `industry.hospitality.reservation`; missing *exchangeDeposit*, *exchangeRequest*, *exchangeFee*.

### +esports
Player contracts, the match schedule, scrim results and sponsor deliverables.
Users: esportsTeam.

Screens:
- player contracts — list report — pattern: list report
- match schedule — calendar — pattern: calendar
- scrim results — analytical list — pattern: analytical list
- sponsor deliverables — worklist — pattern: worklist

Models: uses `common.agreement`; missing `scrim`, `sponsorDeliverable`.

### +rangeLanes
Lanes booked, firearm rentals, waivers and lead exposure monitoring.
Users: shootingRange.

Screens:
- lanes by hour — calendar — has: `universal.composed.resourceDay`
- firearm rentals — mobile task — has: `universal.composed.assetCheckout`
- waivers with ID — mobile task — has: `universal.composed.idCheck`
- lead exposure monitoring — analytical list — has: `universal.composed.leadExposure`

Models: uses `common.asset`; missing `laneBooking`, `leadSample`.

### +iceTime
Ice time booked, the resurfacing and ice depth log, and skate rentals.
Users: iceRink.

Screens:
- ice schedule — calendar — has: `universal.composed.resourceDay`
- resurfacing and ice depth log — transaction entry — has: `universal.composed.iceResurfacingLog`
- skate rentals — list report — pattern: list report

Models: uses `common.asset`; missing `iceSlot`, `resurfacing`.

### +raceEvents
Entries, technical inspection, lap times and pit passes.
Users: motorsportsTrack.

Screens:
- technical inspection — checklist — pattern: checklist
- lap times — analytical list — pattern: analytical list
- pit passes — mobile task — has: `universal.composed.passScan`
- entries — list report — pattern: list report

Models: uses `common.event`; missing `raceEntry`, `techCheck`, `lap`.

### +contractDining
The menu cycle, meal counts by site and cost per meal against the contract.
Users: contractFoodService.

Screens:
- menu cycle — calendar — pattern: calendar
- meal counts by site — transaction entry — pattern: transaction entry
- cost per meal against contract — analytical list — pattern: analytical list

Models: uses `common.agreement`; missing `menuCycle`, `mealCount`.

### +mobileBarEvents
Drinks and quantities from the guest count, event licences and bartenders.
Users: mobileBar.

Screens:
- drink quantities from guest count — transaction entry — pattern: transaction entry
- event licences — list report — pattern: list report
- bartenders — calendar — pattern: calendar

Models: uses `common.event`; missing `barPackage`.

### +clubHouse
Member statements with food and beverage minimums, and guest passes.
Users: privateClub.

Screens:
- member statement with minimums — document view — pattern: document view
- guest passes — list report — pattern: list report

Models: uses `common.membership`; missing `memberMinimum`, `guestPass`.

### +transitOps
Route timetables, paratransit trips, ridership by stop and vehicle inspections.
Users: transitAgency.

Screens:
- route timetable — list report — pattern: list report
- paratransit trips — list report — pattern: list report
- ridership by stop — analytical list — pattern: analytical list
- vehicle inspections — checklist — pattern: checklist

Models: uses `common.place`; missing `route`, `stop`, `boarding`.

### +housingAssistance
The waitlist, rent worked out at recertification, unit inspections and payments to landlords.
Users: housingAuthority.

Screens:
- waitlist — list report — pattern: list report
- rent calculation at recertification — transaction entry — pattern: transaction entry
- unit inspection — mobile task — pattern: mobile task
- payments to landlords — list report — pattern: list report

Models: uses `industry.realEstate.property`; missing `household`, `recertification`, `unitInspection`.

### +publicHealth
Food establishment inspections scored, permits, case investigations and vaccine clinics.
Users: healthDepartment.

Screens:
- food establishment inspection — mobile task — has: `universal.composed.foodInspection`
- permits — list report — pattern: list report
- case investigations — worklist — pattern: worklist
- vaccine clinics — calendar — pattern: calendar

Models: uses `industry.publicSector.license`; missing `foodInspection`, `violation`.

### +airportOps
The daily airfield inspection, hangar leases, the fuel farm and notices.
Users: airportAuthority.

Screens:
- daily airfield inspection — checklist — has: `universal.composed.inspectionChecklist`
- hangar leases — list report — pattern: list report
- fuel farm — list report — has: `universal.composed.fuelOrders`
- notices to air missions — list report — pattern: list report

Models: uses `common.asset`; missing `airfieldCheck`, `hangarLease`.

### +conservationPractices
Practices installed on farms, the spring tree sale and erosion complaints.
Users: conservationDistrict.

Screens:
- practices installed — list report — pattern: list report
- spring tree sale orders — transaction entry — pattern: transaction entry
- erosion complaints — worklist — pattern: worklist

Models: uses `common.place`; missing `practice`, `treeOrder`.

### +courtRentals
Courts and fields booked by hour, tournament brackets and concessions.
Users: sportsComplex.

Screens:
- courts and fields by hour — calendar — has: `universal.composed.resourceDay`
- tournament bracket — hierarchy view — has: `universal.composed.tournamentBracket`
- concessions — point of sale register — pattern: point of sale register

Models: uses `common.asset`; missing `courtBooking`, `bracket`.

### +rangeBays
Bays booked by hour, ball cards and the picker's rounds.
Users: golfRange.

Screens:
- bays by hour — calendar — has: `universal.composed.resourceDay`
- ball cards — list report — pattern: list report
- ball picking rounds — worklist — pattern: worklist

Models: uses `industry.retail.pointOfSale`; missing `bay`, `ballCard`.

### +autoGlass
Glass parts by vehicle, insurance claims, mobile installs and camera calibration after replacement.
Users: autoGlassShop.

Screens:
- glass part by vehicle — object page — pattern: object page
- insurance claims — list report — pattern: list report
- mobile installs — map view — has: `universal.composed.routeLine`
- camera calibration after replacement — document view — pattern: document view

Models: uses `industry.insurance.claim`; missing `glassJob`, `calibration`.

### +detailing
Packages by vehicle size, before and after photos and ceramic coating warranties.
Users: autoDetailing.

Screens:
- packages by vehicle size — list report — pattern: list report
- before and after photos — card list — has: `universal.composed.visitProof`
- coating warranties — list report — pattern: list report

Models: uses `business.pricing`; missing `detailPackage`.

### +smallEngines
Units checked in by model and serial, parts by diagram and spring tune-ups.
Users: smallEngineRepair.

Screens:
- units checked in by model and serial — list report — pattern: list report
- parts by diagram — object page — has: `universal.composed.partsCatalog`
- spring tune-up schedule — calendar — pattern: calendar

Models: uses `business.inventory`; missing `equipmentUnit`.

### +upholsteryJobs
Yardage from the piece, fabric chosen and jobs in the shop.
Users: upholsteryShop.

Screens:
- yardage for a piece — transaction entry — pattern: transaction entry
- fabric chosen — list report — pattern: list report
- jobs in the shop — kanban — pattern: kanban

Models: uses `business.order`; missing `upholsteryJob`.

### +pianoService
Each piano's record with pitch and humidity at every tuning, and tunings due.
Users: pianoTechnician.

Screens:
- piano record with tunings — object page — pattern: object page
- tunings due — worklist — pattern: worklist

Models: uses `business.appointment`; missing `piano`, `tuningRecord`.

### +tailoring
Body measurements, alterations pinned and tickets ready for pickup.
Users: tailorAlterations.

Screens:
- measurements — create and edit form — has: `universal.composed.bodyMeasurements`
- alteration ticket — transaction entry — pattern: transaction entry
- ready for pickup — list report — pattern: list report

Models: uses `business.order`; missing `measurement`, `alteration`.

### +ceremonies
Ceremony scripts and marriage licences returned to the county by the deadline.
Users: weddingOfficiant.

Screens:
- ceremony script — document view — pattern: document view
- licences returned by the deadline — list report — pattern: list report

Models: uses `common.event`; missing `ceremony`, `licenseReturn`.

### +photoBooth
Print templates for an event, booths booked and the gallery after.
Users: photoBoothRental.

Screens:
- print template — document view — has: `universal.composed.printTemplate`
- booths booked — calendar — pattern: calendar
- event gallery — card list — pattern: card list

Models: uses `common.event`; missing `boothEvent`, `printTemplate`.

### +animalControlCalls
Calls for service, bite reports with quarantine dates and impounds.
Users: animalControl.

Screens:
- calls for service — worklist — pattern: worklist
- bite report and quarantine — create and edit form — pattern: create and edit form
- impounds — list report — pattern: list report

Models: uses `personal.pets`; missing `call`, `bite`, `impound`.

### +lodgeHall
Hall rentals and the canteen; members and meetings from the shared apps.
Users: vfwPost.

Screens:
- hall rentals — calendar — has: `universal.composed.resourceDay`
- canteen sales — point of sale register — pattern: point of sale register

Models: uses `common.membership`; missing `member`, `hallRental`.

### +escapeRooms
Rooms booked by slot, the game master's hint log and the reset checklist.
Users: escapeRoom.

Screens:
- hint log during a game — transaction entry — pattern: transaction entry
- room reset — checklist — pattern: checklist
- rooms by slot — calendar — has: `universal.composed.resourceDay`

Models: uses `business.appointment`; missing `roomSession`, `hint`.

### +jumpSessions
Jump sessions with capacity, waivers and court safety checks.
Users: trampolinePark.

Screens:
- sessions against capacity — overview — pattern: overview
- waivers — list report — has: `universal.composed.signatureRequest`
- court safety checks — checklist — pattern: checklist

Models: uses `business.appointment`; missing `jumpSession`, `waiver`.

### +fieldGames
Fields booked by group, rental kits and chronograph checks.
Users: paintballPark.

Screens:
- chronograph checks — transaction entry — pattern: transaction entry
- rental kits — mobile task — has: `universal.composed.assetCheckout`

Models: uses `common.asset`; missing `field`, `rentalKit`.

### +dryStack
Racks by boat size and launch requests for the forklift.
Users: dryStackStorage.

Screens:
- racks by boat size — overview — has: `universal.composed.rackMap`
- launch requests — worklist — pattern: worklist

Models: uses `common.asset`; missing `rack`, `launchRequest`.

### +hunts
Hunts by week with guides, tags and harvest records.
Users: huntingOutfitter.

Screens:
- harvest records — transaction entry — pattern: transaction entry
- tags by hunter — list report — pattern: list report
- hunts by week — calendar — pattern: calendar

Models: uses `business.appointment`; missing `hunt`, `harvest`.

### +fallFestival
Timed entry by weekend and the attractions' attendance.
Users: pumpkinPatch.

Screens:
- timed entry by weekend — calendar — pattern: calendar
- attractions attendance — analytical list — pattern: analytical list

Models: uses `common.event`; missing `ticketSlot`.

### +stageProductions
The rehearsal calendar by scene, who is called and the props list.
Users: communityTheatre.

Screens:
- rehearsal calls by scene — calendar — pattern: calendar
- props list — checklist — pattern: checklist

Models: uses `common.event`; missing `production`, `castCall`.

### +rodeoEvents
Entries, the draw of stock and the scores and times by event.
Users: rodeo.

Screens:
- draw of stock — list report — pattern: list report
- scores and times by event — analytical list — pattern: analytical list

Models: uses `common.event`; missing `entry`, `draw`, `score`.

### +dinerLine
The line's prep list by par and the specials board.
Users: dinerRestaurant.

Screens:
- prep list by par — checklist — pattern: checklist
- specials board — document view — pattern: document view

Models: uses `industry.retail.pointOfSale`; missing `prepItem`, `specialBoard`.

### +pizzaDelivery
Deliveries by driver and zone, the driver's bank at close and the dough plan.
Users: pizzaDelivery.

Screens:
- driver bank at close — transaction entry — pattern: transaction entry
- dough plan by forecast — transaction entry — pattern: transaction entry
- deliveries by zone — map view — has: `universal.composed.routeLine`

Models: uses `business.shipment`; missing `delivery`, `driverBank`.

### +cafeWholesale
Standing wholesale orders and the bake list made from them.
Users: bakeryCafeWholesale.

Screens:
- bake list from standing orders — list report — pattern: list report
- standing orders — list report — pattern: list report

Models: uses `business.order`; missing `wholesaleStanding`.

### +pitRoom
Smoker loads with meat temperatures and the yield after the cook.
Users: barbecueCaterer.

Screens:
- smoker loads with temperatures — transaction entry — pattern: transaction entry
- yield after the cook — analytical list — pattern: analytical list

Models: uses `business.inventory`; missing `smokerLoad`.

### +motelDesk
Rooms by status, housekeeping and the night audit.
Users: motelOperator.

Screens:
- night audit — document view — pattern: document view
- rooms by status — overview — has: `universal.composed.roomGrid`
- housekeeping — worklist — pattern: worklist

Models: uses `business.appointment`; missing `room`, `nightAudit`.

### +fleetWashing
Fleet vehicles washed by visit and billed per unit.
Users: fleetWashing.

Screens:
- fleet units washed per visit — transaction entry — pattern: transaction entry
- route — map view — has: `universal.composed.routeLine`

Models: uses `common.asset`; missing `fleetVehicle`, `washVisit`.

### +applianceService
Calls with the model and fault code, parts ordered and warranty claims to the maker.
Users: applianceRepair.

Screens:
- model and fault code — object page — pattern: object page
- parts on order — list report — pattern: list report
- warranty claims — worklist — pattern: worklist

Models: uses `business.support`; missing `repairCall`, `part`.

### +elections
Mail ballots tracked by status, poll workers by precinct and the canvass.
Users: electionsOffice.

Screens:
- mail ballot tracking — list report — pattern: list report
- poll workers by precinct — list report — pattern: list report
- canvass report — document view — pattern: document view

Models: uses `common.compliance`; missing `ballot`, `pollWorker`.

### +courtDocket
The docket by courtroom, filings received and fines collected.
Users: courtClerk.

Screens:
- docket by courtroom — list report — pattern: list report
- fines collected — transaction entry — pattern: transaction entry
- filings received — worklist — pattern: worklist

Models: uses `industry.legal.filing`; missing `case`, `docketEntry`.

### +roads
Road segments by condition, pothole reports and the plow routes.
Users: roadDepartment.

Screens:
- road condition by segment — map view — has: `universal.composed.roadCondition`
- pothole reports — worklist — pattern: worklist
- plow routes — map view — has: `universal.composed.routeLine`

Models: uses `common.place`; missing `roadSegment`, `potholeReport`.

### +gardenPlots
Plots on the map with their gardeners, the waitlist and work hours.
Users: communityGarden.

Screens:
- plots on the map — map view — has: `universal.composed.slotBoard`
- work hours — list report — pattern: list report
- waitlist — list report — pattern: list report

Models: uses `common.place`; missing `plot`, `workHour`.

### +clerkOffice
The council agenda and public records requests with their deadlines.
Users: cityClerk.

Screens:
- council agenda — document view — pattern: document view
- records requests — worklist — pattern: worklist

Models: uses `common.document`; missing `agenda`, `request`.

### +assessment
Parcels on the map and comparable sales behind a value.
Users: countyAssessor.

Screens:
- parcel map — map view — has: `universal.composed.siteMarks`
- sales comparison — document view — pattern: document view

Models: uses `industry.realEstate.property`; missing `parcel`, `sale`.

### +deathInvestigation
Cases by status and the decedent's property inventory.
Users: coroner.

Screens:
- property inventory — transaction entry — has: `universal.composed.propertyInventory`
- cases — list report — pattern: list report

Models: uses `common.document`; missing `case`, `property`.

### +sharpening
Tickets by item and the blades on the rack waiting.
Users: sharpeningShop.

Screens:
- sharpening tickets — list report — pattern: list report

Models: uses `business.order`; missing `ticket`.

### +hostelBeds
Beds by dorm and night and lockers assigned.
Users: hostel.

Screens:
- beds by dorm and night — calendar — pattern: calendar
- lockers — list report — pattern: list report

Models: uses `business.appointment`; missing `bed`, `locker`.

### +throwLanes
Lanes by hour, waivers and the coach's safety briefing.
Users: axeThrowing.

Screens:
- safety briefing — checklist — has: `universal.composed.safetyBriefing`
- lanes by hour — calendar — has: `universal.composed.resourceDay`
- waivers — list report — has: `universal.composed.signatureRequest`

Models: uses `business.appointment`; missing `lane`, `briefing`.

### +campsites
Sites on the map and electric meters read at monthly sites.
Users: rvPark.

Screens:
- electric meters by site — transaction entry — pattern: transaction entry
- sites on the map — map view — has: `universal.composed.slotBoard`

Models: uses `common.place`; missing `site`, `meter`.

### +banquets
The banquet event order with menu, room and timings.
Users: banquetHall.

Screens:
- banquet event order — document view — pattern: document view
- rooms by date — calendar — has: `universal.composed.resourceDay`

Models: uses `common.event`; missing `event`, `order`.

### +barProgram
Each cocktail's spec with its pour cost and price.
Users: cocktailBar.

Screens:
- pour cost by cocktail — analytical list — pattern: analytical list
- specs — list report — pattern: list report

Models: uses `business.pricing`; missing `spec`, `pourCost`.

### +cobbler
Repair tags by pair and work done.
Users: shoeRepair.

Screens:
- repair tags — list report — pattern: list report

Models: uses `business.order`; missing `tag`, `repair`.

### +watchBench
Each movement's service with timing before and after.
Users: watchRepair.

Screens:
- movement service — transaction entry — pattern: transaction entry
- jobs — kanban — pattern: kanban

Models: uses `business.order`; missing `movement`, `service`.

### +benchRepairs
Intake with passwords kept off the ticket and the diagnostics.
Users: computerRepair.

Screens:
- intake and diagnostics — create and edit form — has: `universal.composed.deviceIntake`
- bench queue — kanban — pattern: kanban

Models: uses `business.support`; missing `intake`, `diagnostic`.

### +fireCodeCases
Inspections with violations and their re-inspection dates.
Users: fireMarshal.

Screens:
- violations and re-inspections — worklist — pattern: worklist
- inspections by district — map view — pattern: map view

Models: uses `common.compliance`; missing `inspection`, `citation`.

### +evidenceRoom
Evidence items by location and their custody.
Users: policeEvidence.

Screens:
- evidence log — list report — pattern: list report
- custody transfers — mobile task — has: `universal.composed.custodyScan`

Models: uses `common.compliance`; missing `item`, `custody`.

### +supervision
Contacts due by supervision level and conditions met.
Users: probationOffice.

Screens:
- contacts due — worklist — pattern: worklist
- conditions — checklist — pattern: checklist

Models: uses `common.compliance`; missing `contact`, `condition`.

### +zoning
Zoning cases by stage to their hearing.
Users: zoningOffice.

Screens:
- zoning cases — kanban — has: `universal.composed.zoningCases`
- hearing notices — list report — pattern: list report

Models: uses `common.compliance`; missing `case`, `hearing`.

### +specimens
Specimens in by tag and licence, and their mount.
Users: taxidermist.

Screens:
- specimen log — list report — pattern: list report
- mounts in progress — kanban — pattern: kanban

Models: uses `common.compliance`; missing `specimen`, `tag`.

### +kartHeats
Heats by time with drivers and karts.
Users: goKartTrack.

Screens:
- heat schedule — list report — pattern: list report
- waivers — list report — has: `universal.composed.signatureRequest`

Models: uses `business.appointment`; missing `heat`, `kart`.

### +machineMeters
Coin and play meters by machine and its repairs.
Users: arcade.

Screens:
- meters by machine — transaction entry — pattern: transaction entry
- repairs — worklist — pattern: worklist

Models: uses `common.asset`; missing `machine`, `meter`.

### +stallBoard
Stalls with each horse's feed and turnout.
Users: horseBoarding.

Screens:
- stall board — overview — has: `universal.composed.slotBoard`
- board billing — list report — pattern: list report

Models: uses `personal.pets`; missing `stall`, `feed`.

### +dogPlaygroups
Dogs in each playgroup today and the vaccines on file.
Users: dogDaycare.

Screens:
- playgroup board — overview — has: `universal.composed.playgroupBoard`
- vaccine certificates — list report — has: `universal.composed.vaccineCertificate`

Models: uses `personal.pets`; missing `playgroup`, `vaccine`.

### +humidorLockers
Member lockers in the humidor and the cigars in stock.
Users: cigarLounge.

Screens:
- locker map — document view — has: `universal.composed.slotBoard`
- humidor inventory — list report — pattern: list report

Models: uses `common.membership`; missing `locker`, `humidor`.

### +brewpubTaps
The tap board by line and keg level and the vessels behind it.
Users: brewpub.

Screens:
- tap board — overview — has: `universal.composed.tapBoard`
- fermenting vessels — overview — pattern: overview

Models: uses `business.product`; missing `tap`, `vessel`.

### +sailingLessons
Each student's sailing levels and the checkout of a boat.
Users: sailingSchool.

Screens:
- sailing levels — list report — pattern: list report
- boat checkout — checklist — has: `universal.composed.yachtCheckout`

Models: uses `industry.education.student`; missing `level`, `checkout`.

### +discLeagues
The course map with tees and baskets and weekly league scores.
Users: discGolf.

Screens:
- course map — map view — has: `universal.composed.routeLine`
- league scores — list report — pattern: list report

Models: uses `common.place`; missing `hole`, `league`.

### +courtBookings
Courts by hour and the members' challenge ladder.
Users: racquetClub.

Screens:
- court grid — calendar — pattern: calendar
- challenge ladder — list report — pattern: list report

Models: uses `business.appointment`; missing `court`, `ladder`.

### +laserMissions
The arena map with bases and the scores of each mission.
Users: laserTag.

Screens:
- arena map — document view — has: `universal.composed.siteMarks`
- mission scores — list report — pattern: list report

Models: uses `common.event`; missing `arena`, `score`.

### +hauntNights
The route through the scare zones and the actors' call sheet.
Users: hauntedAttraction.

Screens:
- scare zones — document view — has: `universal.composed.routeLine`
- actor call sheet — list report — pattern: list report

Models: uses `common.event`; missing `zone`, `actor`.

### +livingCollections
Accessions planted by bed and the tree inventory.
Users: botanicalGarden.

Screens:
- bed plantings — map view — has: `universal.composed.slotBoard`
- tree inventory — list report — pattern: list report

Models: uses `common.place`; missing `bed`, `accession`.

### +trailPrograms
The trail map with stations and the roster of each program.
Users: natureCenter.

Screens:
- trail map — map view — has: `universal.composed.routeLine`
- program roster — list report — pattern: list report

Models: uses `common.event`; missing `trail`, `program`.

### +fairWeek
Exhibit entries by class and the midway map with rides and vendors.
Users: fairgrounds.

Screens:
- exhibit entries — list report — pattern: list report
- midway map — map view — has: `universal.composed.siteMarks`

Models: uses `common.event`; missing `entry`, `midway`.

### +massageBookings
Areas to work and avoid on a body chart and the session note.
Users: massageStudio.

Screens:
- body chart — document view — has: `universal.composed.bodySites`
- session note — create and edit form — has: `universal.composed.soapBodyNote`

Models: uses `business.appointment`; missing `body`, `note`.

### +audioInstalls
The wiring diagram of an install and the customer's authorization.
Users: carAudio.

Screens:
- wiring diagram — document view — has: `universal.composed.audioWiring`
- repair authorization — create and edit form — has: `universal.composed.repairAuthorizations`

Models: uses `business.order`; missing `wiring`, `authorization`.

### +instrumentBench
Repair tags on the bench and the setup sheet of each instrument.
Users: instrumentRepair.

Screens:
- repair tags — list report — pattern: list report
- setup sheet — document view — pattern: document view

Models: uses `business.support`; missing `tag`, `setup`.

### +recordings
Documents waiting to record and the grantor and grantee index.
Users: countyRecorder.

Screens:
- recording queue — worklist — pattern: worklist
- grantor and grantee index — list report — pattern: list report

Models: uses `common.document`; missing `recording`, `index`.

### +deviceInspections
Scale tests by device and the citations written.
Users: weightsMeasures.

Screens:
- scale tests — transaction entry — pattern: transaction entry
- citations — list report — pattern: list report

Models: uses `common.compliance`; missing `scale`, `citation`.

### +codeCases
Complaints on the map by status and the violation letters sent.
Users: codeEnforcement.

Screens:
- complaint map — map view — has: `universal.composed.siteMarks`
- violation letters — list report — pattern: list report

Models: uses `common.compliance`; missing `complaint`, `letter`.

### +eocActivations
Resource requests during an activation and shelter beds open.
Users: emergencyManagement.

Screens:
- resource requests — worklist — pattern: worklist
- shelter beds — overview — has: `universal.composed.slotBoard`

Models: uses `common.event`; missing `request`, `shelter`.

### +sprayRuns
Trap counts by week and the spray zones on the map.
Users: mosquitoControl.

Screens:
- trap counts — analytical list — pattern: analytical list
- spray zones — map view — has: `universal.composed.siteMarks`

Models: uses `common.place`; missing `trap`, `spray`.

### +defenderCaseload
Each attorney's caseload and the court deadlines.
Users: publicDefender.

Screens:
- caseload board — list report — pattern: list report
- court deadlines — calendar — pattern: calendar

Models: uses `industry.legal.filing`; missing `case`, `deadline`.

### +bingoSessions
Card packs sold by session and prize payouts.
Users: bingoHall.

Screens:
- card packs — list report — pattern: list report
- payout log — transaction entry — pattern: transaction entry

Models: uses `common.event`; missing `pack`, `payout`.

### +raceCards
Entries of each race and claiming slips.
Users: horseRacetrack.

Screens:
- race entries — list report — pattern: list report
- claiming slip — create and edit form — pattern: create and edit form

Models: uses `common.event`; missing `entry`, `claim`.

### +laneRental
Scores of a round by end and arrow.
Users: archeryRange.

Screens:
- target scores — transaction entry — has: `universal.composed.targetScores`

Models: uses `common.event`; missing `score`.

### +cageRentals
Cages by half hour.
Users: battingCages.

Screens:
- cage grid — calendar — pattern: calendar

Models: uses `business.appointment`; missing `cage`.

### +tableTime
Tables on the floor with their running timers.
Users: billiardHall.

Screens:
- table floor — document view — has: `universal.composed.slotBoard`
- table timers — overview — has: `universal.composed.tableTimers`

Models: uses `common.place`; missing `table`, `timer`.

### +courseBelays
The course layout of elements and the daily element inspection.
Users: ropesCourse.

Screens:
- course layout — document view — has: `universal.composed.routeLine`
- element inspection — checklist — has: `universal.composed.inspectionChecklist`

Models: uses `common.compliance`; missing `element`, `inspection`.

### +showLineups
The lineup of a show and tables seated.
Users: comedyClub.

Screens:
- lineup sheet — document view — pattern: document view
- table seating — document view — has: `universal.composed.tableSeating`

Models: uses `common.event`; missing `lineup`, `table`.

### +carLot
Car spots on the field facing the screens.
Users: driveIn.

Screens:
- car spots — document view — has: `universal.composed.slotBoard`

Models: uses `common.place`; missing `spot`.

### +cookingClasses
Students at their kitchen stations and the shopping list of a class.
Users: cookingSchool.

Screens:
- station assignments — document view — has: `universal.composed.kitchenStations`
- class shopping list — list report — pattern: list report

Models: uses `industry.education.student`; missing `station`, `shopping`.

### +mealService
Guests served by meal and day.
Users: soupKitchen.

Screens:
- guest counts — analytical list — pattern: analytical list

Models: uses `common.event`; missing `guest`.

### +juiceRecipes
Blend cards with their produce by weight.
Users: juiceBar.

Screens:
- blend cards — list report — pattern: list report

Models: uses `business.product`; missing `blend`.

### +scoopShop
Flavours in the dipping cabinet by pan and level.
Users: iceCreamParlor.

Screens:
- dipping cabinet — document view — has: `universal.composed.fillLevels`

Models: uses `business.inventory`; missing `cabinet`.

### +showDinners
Meal choices by table for a performance.
Users: dinnerTheater.

Screens:
- meal choices — list report — pattern: list report

Models: uses `common.event`; missing `meal`.

### +engravingJobs
The proof of an engraving for the customer.
Users: engravingShop.

Screens:
- engraving proof — document view — has: `universal.composed.engravingProof`

Models: uses `business.order`; missing `proof`.

### +rugPlant
The intake of each rug with its size, fibre and condition.
Users: rugCleaning.

Screens:
- rug intake — create and edit form — pattern: create and edit form

Models: uses `business.order`; missing `intake`.

### +yardRoutes
Yard visits by route day.
Users: petWasteRemoval.

Screens:
- yard visits — list report — pattern: list report

Models: uses `business.workEffort`; missing `visit`.

### +gutterJobs
Gutter runs and downspouts on the roof outline.
Users: gutterCleaning.

Screens:
- gutter runs — document view — has: `universal.composed.gutterRun`

Models: uses `business.workEffort`; missing `run`.

### +taxBills
The tax roll by parcel and delinquent notices to send.
Users: taxCollector.

Screens:
- tax roll — list report — pattern: list report
- delinquent notices — worklist — pattern: worklist

Models: uses `business.payment`; missing `roll`, `notice`.

### +permitInspections
An inspector's route for the day and the result of each inspection.
Users: buildingInspections.

Screens:
- inspection route — map view — has: `universal.composed.routeLine`
- inspection result — create and edit form — pattern: create and edit form

Models: uses `common.compliance`; missing `route`, `result`.

### +waterOrders
Canals and headgates on the map and water delivery orders.
Users: irrigationDistrict.

Screens:
- canal map — map view — has: `universal.composed.siteMarks`
- delivery orders — list report — pattern: list report

Models: uses `common.place`; missing `canal`, `order`.

### +puttCourse
The course layout with each hole's par and condition.
Users: miniGolf.

Screens:
- course layout — document view — has: `universal.composed.routeLine`

Models: uses `common.place`; missing `hole`.

### +skateSessions
Skaters checked in to a session with their waivers.
Users: skatePark.

Screens:
- session check-in — list report — pattern: list report

Models: uses `business.appointment`; missing `session`, `waiver`.

### +preserveHunts
Fields on the preserve map with the birds released for each hunt.
Users: huntingPreserve.

Screens:
- field map — map view — has: `universal.composed.siteMarks`

Models: uses `common.place`; missing `field`, `release`.

### +domeShows
Shows in the dome by day and seats sold.
Users: planetarium.

Screens:
- show schedule — calendar — pattern: calendar

Models: uses `common.event`; missing `show`.

### +houseTours
Docent tours by time and the rooms on the tour route.
Users: historicHouse.

Screens:
- tour route — document view — has: `universal.composed.routeLine`

Models: uses `common.event`; missing `tour`, `room`.

### +boatLineups
Crews by seat in each boat for a practice.
Users: rowingClub.

Screens:
- boat lineups — document view — has: `universal.composed.boatLineups`

Models: uses `common.membership`; missing `lineup`.

### +leagueDraws
Teams drawn to sheets by game and the scores by end.
Users: curlingClub.

Screens:
- draw board — document view — has: `universal.composed.curlingDraw`
- end scores — transaction entry — pattern: transaction entry

Models: uses `common.event`; missing `draw`, `sheet`.

### +pickleCourts
Courts by hour with open play and lessons.
Users: pickleballClub.

Screens:
- court bookings — calendar — pattern: calendar

Models: uses `business.appointment`; missing `court`.

### +fishCase
Fish received with its source, freeze date and use-by.
Users: sushiRestaurant.

Screens:
- fish log — list report — pattern: list report

Models: uses `common.compliance`; missing `fish`.

### +fryPlan
The fry plan of a morning by variety and dozen.
Users: donutShop.

Screens:
- fry plan — list report — pattern: list report

Models: uses `business.product`; missing `fry`.

### +glampSites
Tents and cabins on the site map by stay and turnover.
Users: glampingSite.

Screens:
- site map — map view — has: `universal.composed.slotBoard`

Models: uses `common.place`; missing `site`, `turn`.

### +rideAssignments
Guests matched to horses for each ride.
Users: dudeRanch.

Screens:
- ride assignments — list report — pattern: list report

Models: uses `common.asset`; missing `ride`, `horse`.

### +haulOuts
Haul-outs by tide and boats on the yard map.
Users: boatyard.

Screens:
- haul-out board — calendar — pattern: calendar
- yard map — map view — has: `universal.composed.slotBoard`

Models: uses `common.asset`; missing `haul`, `rack`.

### +washFoldRoutes
Bags picked up by route and weight.
Users: laundryPickup.

Screens:
- bag pickups — list report — pattern: list report

Models: uses `business.order`; missing `bag`, `route`.

### +bedSessions
Bed sessions by hour.
Users: tanningSalon.

Screens:
- bed schedule — calendar — pattern: calendar

Models: uses `business.appointment`; missing `bed`.

### +lashSets
The lash map of a client's set by zone and length.
Users: lashStudio.

Screens:
- lash map — document view — has: `universal.composed.lashMap`

Models: uses `business.appointment`; missing `map`.

### +leagueSeason
Games by field and Saturday and the rosters of each team.
Users: youthSportsLeague.

Screens:
- field schedule — calendar — pattern: calendar
- team rosters — list report — pattern: list report

Models: uses `common.event`; missing `game`, `field`.

### +dmvCounter
Customers waiting by service and the title transfers to process.
Users: dmvOffice.

Screens:
- counter queue — worklist — pattern: worklist
- title transfers — list report — pattern: list report

Models: uses `common.party`; missing `queue`, `title`.

### +landfillScale
Scale house tickets by hauler and the landfill cells being filled.
Users: solidWasteDistrict.

Screens:
- scale tickets — list report — pattern: list report
- cell map — map view — has: `universal.composed.siteMarks`

Models: uses `business.payment`; missing `scale`, `cell`.

### +mazeSeason
The maze with its checkpoints and exits.
Users: cornMaze.

Screens:
- maze map — map view — has: `universal.composed.routeLine`

Models: uses `common.place`; missing `maze`.

### +jumpManifest
Loads by aircraft with jumpers and their weights.
Users: skydivingCenter.

Screens:
- jump loads — list report — pattern: list report

Models: uses `business.appointment`; missing `load`.

### +zipCourse
The course of lines and platforms with each line's status.
Users: zipline.

Screens:
- zip course — document view — has: `universal.composed.routeLine`

Models: uses `common.place`; missing `course`.

### +raceDay
Swim waves by start time and the course of the three legs.
Users: triathlonOrganizer.

Screens:
- wave starts — list report — pattern: list report
- course map — map view — has: `universal.composed.routeLine`

Models: uses `common.event`; missing `wave`, `course`.

### +weighStation
Boats weighed in with their bags and standing.
Users: fishingTournament.

Screens:
- weigh-ins — list report — pattern: list report

Models: uses `common.event`; missing `weigh-in`.

### +duplicateGames
The table movement of a game and the scores by board.
Users: bridgeClub.

Screens:
- movement — document view — has: `universal.composed.boardMovement`
- board scores — transaction entry — pattern: transaction entry

Models: uses `common.event`; missing `movement`, `score`.

### +karaokeNights
Private rooms by hour.
Users: karaokeBar.

Screens:
- room bookings — calendar — pattern: calendar

Models: uses `business.appointment`; missing `room`.

### +brothKitchen
Broth batches by pot with start time and bowls left.
Users: ramenShop.

Screens:
- broth batches — list report — pattern: list report

Models: uses `business.product`; missing `broth`.

### +dryAging
The dry-aging cabinet with each cut's days.
Users: steakhouse.

Screens:
- aging cabinet — document view — has: `universal.composed.slotBoard`

Models: uses `business.inventory`; missing `aging`.

### +tapWall
Taps by line with the keg level.
Users: beerGarden.

Screens:
- tap list — list report — pattern: list report

Models: uses `business.inventory`; missing `tap`.

### +lodgeDays
Guests matched to guides and boats for the day.
Users: fishingLodge.

Screens:
- guide assignments — list report — pattern: list report

Models: uses `business.appointment`; missing `guide`.

### +weeklyHousekeeping
Rooms due service by housekeeper.
Users: extendedStay.

Screens:
- housekeeping board — kanban — pattern: kanban

Models: uses `business.workEffort`; missing `housekeeping`.

### +clockWork
Clocks on the bench by stage.
Users: clockRepair.

Screens:
- clock bench — kanban — pattern: kanban

Models: uses `business.support`; missing `bench`.

### +cartService
A course's cart fleet by battery and service.
Users: golfCartRepair.

Screens:
- cart fleet — overview — pattern: overview

Models: uses `common.asset`; missing `fleet`.

### +catSuites
Suites with the cat staying in each.
Users: catHotel.

Screens:
- suite board — document view — has: `universal.composed.slotBoard`

Models: uses `personal.pets`; missing `suite`.

### +washBays
Wash stations booked by hour.
Users: dogWash.

Screens:
- wash stations — calendar — pattern: calendar

Models: uses `business.appointment`; missing `station`.

### +unitCounts
Headcount by housing unit against capacity.
Users: detentionCenter.

Screens:
- unit headcount — overview — pattern: overview

Models: uses `common.place`; missing `count`.

### +mooringPermits
Moorings in the field with their permit holders.
Users: harborMaster.

Screens:
- mooring field — map view — has: `universal.composed.slotBoard`

Models: uses `common.place`; missing `mooring`.

### +bookmobileRoute
Stops on the bookmobile's route by day.
Users: bookmobile.

Screens:
- stops map — map view — has: `universal.composed.routeLine`

Models: uses `common.place`; missing `stop`.

### +soilLab
Soil tests received with their results.
Users: extensionOffice.

Screens:
- soil tests — list report — pattern: list report

Models: uses `common.document`; missing `soil`.

### +smashRooms
Rooms booked by session with the crates of breakables chosen.
Users: rageRoom.

Screens:
- room sessions — calendar — pattern: calendar

Models: uses `business.appointment`; missing `room`, `crate`.

### +tubingHill
Lanes on the hill with their status and the session tickets sold.
Users: snowTubing.

Screens:
- lane status — document view — has: `universal.composed.slotBoard`
- session tickets — analytical list — pattern: analytical list

Models: uses `common.place`; missing `lane`, `session`.

### +showRings
Rings by time with the breeds judged and the entries.
Users: dogShow.

Screens:
- ring schedule — calendar — pattern: calendar
- show entries — list report — pattern: list report

Models: uses `common.event`; missing `ring`, `entry`.

### +pupaRoom
Pupae in the emergence case by species and the release log.
Users: butterflyHouse.

Screens:
- emergence case — document view — has: `universal.composed.emergenceCase`
- release log — list report — pattern: list report

Models: uses `business.inventory`; missing `pupa`, `release`.

### +payPonds
Ponds with their stocking and the catch weighed out.
Users: payLake.

Screens:
- pond map — map view — has: `universal.composed.siteMarks`
- catch weigh-out — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `stocking`, `catch`.

### +teaBar
Tapioca pearl batches with their hold times and the drink queue.
Users: bubbleTea.

Screens:
- pearl batches — list report — pattern: list report
- drink queue — kanban — pattern: kanban

Models: uses `business.order`; missing `pearl`, `queue`.

### +shellfishTags
Shellfish tags kept by harvest area and date and today's oyster board.
Users: oysterBar.

Screens:
- shellfish tags — list report — pattern: list report
- oyster board — document view — has: `universal.composed.oysterMenuBoard`

Models: uses `common.compliance`; missing `tag`, `harvest`.

### +dimSumFloor
Carts on the floor and the stamps on each table's card.
Users: dimSum.

Screens:
- cart floor — document view — has: `universal.composed.dimSumCarts`
- table cards — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `cart`, `card`.

### +cottageWeeks
Cottages around the lake and the summer weeks booked.
Users: cottageColony.

Screens:
- cottage map — map view — has: `universal.composed.slotBoard`
- summer weeks — calendar — pattern: calendar

Models: uses `common.place`; missing `cottage`, `week`.

### +dollRepairs
Dolls admitted with their repairs by stage.
Users: dollHospital.

Screens:
- repair ward — kanban — pattern: kanban

Models: uses `business.work`; missing `repair`, `part`.

### +outboardService
Motors in for service by stage and the winterizing checklist.
Users: outboardShop.

Screens:
- motor service — kanban — pattern: kanban
- winterizing — checklist — pattern: checklist

Models: uses `business.work`; missing `motor`, `winterizing`.

### +tankRoutes
Client tanks on the route and each visit's water readings.
Users: aquariumService.

Screens:
- tank route — list report — pattern: list report
- water readings — analytical list — has: `universal.composed.waterReadingsChart`

Models: uses `common.asset`; missing `tank`, `water`.

### +diaperRoutes
Weekly swaps by family with diaper counts.
Users: diaperService.

Screens:
- weekly swaps — list report — pattern: list report

Models: uses `business.shipment`; missing `swap`, `count`.

### +floatRooms
Float rooms by session with the clean between.
Users: floatSpa.

Screens:
- float rooms — calendar — pattern: calendar

Models: uses `business.appointment`; missing `room`, `clean`.

### +burialMeadow
Plots in the meadow with their markers and the interment record.
Users: naturalBurial.

Screens:
- meadow plots — map view — has: `universal.composed.slotBoard`
- interment record — create and edit form — pattern: create and edit form

Models: uses `common.place`; missing `plot`, `marker`.

### +chamberMembers
Members by renewal month and the events with sponsors.
Users: chamberOfCommerce.

Screens:
- renewals — list report — pattern: list report
- event sponsors — list report — pattern: list report

Models: uses `common.membership`; missing `renewal`, `sponsor`.

### +dispatchBoard
Units by status on the map and the call log.
Users: dispatchCenter.

Screens:
- unit map — map view — has: `universal.composed.siteMarks`
- call log — list report — pattern: list report

Models: uses `common.event`; missing `call`, `unit`.

### +wardenPatrols
Patrol zones and the license checks made.
Users: wildlifeOffice.

Screens:
- patrol zones — map view — has: `universal.composed.siteMarks`
- license checks — list report — pattern: list report

Models: uses `common.compliance`; missing `patrol`, `license`, `check`.

### +weedMapping
Infestations by species on the district map and the treatments done.
Users: weedDistrict.

Screens:
- infestation map — map view — has: `universal.composed.siteMarks`
- treatments — list report — pattern: list report

Models: uses `common.place`; missing `infestation`, `treatment`.

### +vitalCertificates
Certificate requests by kind with identity checks and issue.
Users: vitalRecords.

Screens:
- request queue — worklist — pattern: worklist

Models: uses `common.document`; missing `request`, `certificate`.

### +pinballMachines
Machines on the floor by plays and the faults logged.
Users: pinballArcade.

Screens:
- machine floor — document view — has: `universal.composed.slotBoard`
- machine faults — list report — pattern: list report

Models: uses `common.asset`; missing `machine`, `fault`.

### +testAndTune
Time slips from the tower and elapsed times by round.
Users: dragStrip.

Screens:
- time slips — transaction entry — pattern: transaction entry
- elapsed times — analytical list — pattern: analytical list

Models: uses `business.event`; missing `time`, `slip`, `elapsed`.

### +dogParkMembers
The park's yards by dog size and the vaccine records due.
Users: dogPark.

Screens:
- park yards — document view — has: `universal.composed.dogParkYards`
- vaccine check — worklist — pattern: worklist

Models: uses `common.party`; missing `yard`, `vaccine`.

### +farmVisits
The barns and pens with their animals and the school visits booked.
Users: pettingFarm.

Screens:
- animal barns — document view — has: `universal.composed.pettingBarns`
- school visits — calendar — pattern: calendar

Models: uses `business.appointment`; missing `barn`, `visit`.

### +orchestraSeason
The seating of the orchestra by section and the rehearsal plan.
Users: communityOrchestra.

Screens:
- seating chart — document view — has: `universal.composed.orchestraSeating`
- rehearsal plan — calendar — pattern: calendar

Models: uses `business.event`; missing `seat`, `rehearsal`.

### +jazzNights
The tables by reservation and the sets of each night.
Users: jazzClub.

Screens:
- table map — document view — has: `universal.composed.slotBoard`
- set times — calendar — pattern: calendar

Models: uses `business.event`; missing `set`, `table`.

### +wineList
Wines by the glass and the open bottles by days open.
Users: wineBar.

Screens:
- by the glass — list report — pattern: list report
- open bottles — worklist — pattern: worklist

Models: uses `business.inventory`; missing `glass`, `open`, `bottle`.

### +taqueriaLine
The salsa bar wells to refill and the tortillas pressed by hour.
Users: taqueria.

Screens:
- salsa bar — document view — has: `universal.composed.fillLevels`
- tortilla counts — analytical list — pattern: analytical list

Models: uses `business.product`; missing `salsa`, `tortilla`.

### +cartDays
The cart's spots by day and the day's tally.
Users: hotDogCart.

Screens:
- cart spots — map view — has: `universal.composed.hotDogCartSpots`
- daily tally — transaction entry — pattern: transaction entry

Models: uses `business.product`; missing `spot`, `tally`.

### +supperNights
The evening's seatings and the Friday fish fry counts.
Users: supperClub.

Screens:
- seatings — calendar — pattern: calendar
- fish fry counts — analytical list — pattern: analytical list

Models: uses `business.appointment`; missing `seating`, `fish`, `fry`.

### +treehouseStays
The treehouses on the property and the tree inspections.
Users: treehouseRentals.

Screens:
- site map — map view — has: `universal.composed.slotBoard`
- tree inspections — checklist — has: `universal.composed.inspectionChecklist`

Models: uses `common.place`; missing `treehouse`, `inspection`.

### +houseboatStays
Houseboats by slip at the dock and the checkout walk-through.
Users: houseboatRentals.

Screens:
- dock slips — document view — has: `universal.composed.slotBoard`
- checkout — checklist — pattern: checklist

Models: uses `common.asset`; missing `slip`, `checkout`.

### +sewingRepairs
Hook timing and tension measured on a machine and the repair queue.
Users: sewingMachineRepair.

Screens:
- timing check — transaction entry — pattern: transaction entry
- repair queue — kanban — pattern: kanban

Models: uses `business.work`; missing `timing`, `repair`.

### +deviceRepairs
A device taken in with its faults and the replacement parts on hand.
Users: phoneRepair.

Screens:
- device intake — create and edit form — has: `universal.composed.deviceIntake`
- parts stock — list report — pattern: list report

Models: uses `business.work`; missing `intake`, `part`.

### +jewelryJobs
A ring sizing worked out and the job envelopes by stage.
Users: jewelryRepair.

Screens:
- ring sizing — create and edit form — pattern: create and edit form
- job envelopes — list report — pattern: list report

Models: uses `business.work`; missing `sizing`, `envelope`.

### +browClients
A client's brow mapped from face points.
Users: browBar.

Screens:
- brow map — document view — has: `universal.composed.browMapping`

Models: uses `common.party`; missing `brow`, `map`.

### +petPlots
Plots by section and the memorial stones ordered.
Users: petCemetery.

Screens:
- plot map — map view — has: `universal.composed.slotBoard`
- memorial orders — list report — pattern: list report

Models: uses `common.place`; missing `plot`, `memorial`.

### +societyCollection
Artifacts in the collection and the stops of the walking tour.
Users: historicalSociety.

Screens:
- collection catalog — list report — pattern: list report
- walking tour — map view — has: `universal.composed.routeLine`

Models: uses `common.asset`; missing `artifact`, `tour`.

### +easements
Conserved parcels on the map and the yearly monitoring visit.
Users: landTrust.

Screens:
- easement map — map view — has: `universal.composed.siteMarks`
- monitoring visit — create and edit form — pattern: create and edit form

Models: uses `common.place`; missing `easement`, `monitoring`.

### +sheriffCivil
Civil papers to serve by deadline and the patrol zones of the county.
Users: sheriffOffice.

Screens:
- civil papers — worklist — pattern: worklist
- patrol zones — map view — has: `universal.composed.siteMarks`

Models: uses `common.place`; missing `paper`, `patrol`.

### +raceNights
Race nights with the heats lined up and the points.
Users: speedway.

Screens:
- heat lineups — list report — pattern: list report
- points standings — analytical list — pattern: analytical list

Models: uses `business.event`; missing `heat`, `car`.

### +motoDays
Race days with motos by class and the riders signed in.
Users: motocrossTrack.

Screens:
- sign-in — transaction entry — pattern: transaction entry
- moto results — list report — pattern: list report

Models: uses `business.event`; missing `moto`, `rider`.

### +bmxRaces
Race nights with motos sheets by age and the points.
Users: bmxTrack.

Screens:
- moto sheets — list report — pattern: list report
- track map — document view — has: `universal.composed.routeLine`

Models: uses `business.event`; missing `moto`, `rider`.

### +bowlsGreen
Rinks on the green by session and the games scored end by end.
Users: lawnBowlingClub.

Screens:
- rink bookings — calendar — pattern: calendar
- game scorecard — transaction entry — pattern: transaction entry

Models: uses `business.event`; missing `rink`, `end`.

### +fencingPools
Pools of bouts with touches and the ratings.
Users: fencingClub.

Screens:
- pool sheet — transaction entry — pattern: transaction entry
- ratings — list report — pattern: list report

Models: uses `business.event`; missing `bout`, `pool`.

### +judoBelts
Students by belt with time in grade and the promotion tests.
Users: judoDojo.

Screens:
- belt ranks — list report — pattern: list report
- class schedule — calendar — pattern: calendar

Models: uses `common.party`; missing `belt`, `class`.

### +boxers
Fighters with their record and the bouts on a card.
Users: boxingGym.

Screens:
- fight card — document view — pattern: document view
- fighter records — list report — pattern: list report

Models: uses `business.event`; missing `fighter`, `bout`.

### +retreats
Retreats by week and the rooms given to each guest.
Users: yogaRetreat.

Screens:
- room assignment — document view — has: `universal.composed.roomGrid`
- retreat schedule — calendar — pattern: calendar

Models: uses `business.event`; missing `retreat`, `room`.

### +yurtStays
Yurts on the site map and the stays booked.
Users: yurtRental.

Screens:
- site map — map view — has: `universal.composed.slotBoard`
- stays — calendar — has: `universal.composed.roomGrid`

Models: uses `business.appointment`; missing `yurt`, `stay`.

### +bathSessions
Entry sessions by time and the pool temperatures.
Users: bathhouse.

Screens:
- sessions — calendar — pattern: calendar
- pool log — analytical list — pattern: analytical list

Models: uses `business.appointment`; missing `session`, `pool`.

### +oxygenStations
Stations in use with minutes left and the scents.
Users: oxygenBar.

Screens:
- station board — document view — has: `universal.composed.slotBoard`
- scent stock — list report — pattern: list report

Models: uses `business.appointment`; missing `station`, `scent`.

### +teaService
Tea services booked and the teas by steep time.
Users: teaHouse.

Screens:
- tea menu — document view — pattern: document view
- service bookings — calendar — pattern: calendar

Models: uses `business.appointment`; missing `tea`, `service`.

### +hookahTables
Tables with their pipes and the coal runs.
Users: hookahLounge.

Screens:
- table floor — document view — has: `universal.composed.slotBoard`
- flavour stock — list report — pattern: list report

Models: uses `business.product`; missing `table`, `coal`.

### +pianoRequests
Song requests with tips and the sets by player.
Users: pianoBar.

Screens:
- request queue — worklist — pattern: worklist
- player sets — calendar — pattern: calendar

Models: uses `business.event`; missing `request`, `set`.

### +springPools
Pools with temperature and the soak passes by time.
Users: hotSpring.

Screens:
- pool map — map view — pattern: map view
- soak passes — calendar — pattern: calendar

Models: uses `common.place`; missing `pool`, `soak`.

### +chapelCeremonies
Ceremonies by time slot with the package and licence.
Users: weddingChapel.

Screens:
- ceremony slots — calendar — pattern: calendar
- licence check — checklist — pattern: checklist

Models: uses `business.event`; missing `ceremony`, `package`.

### +shineStand
Chairs in use and the drop-off shines waiting.
Users: shoeShine.

Screens:
- drop-offs — worklist — pattern: worklist
- chair tally — list report — pattern: list report

Models: uses `business.work`; missing `shine`, `chair`.

### +repairTickets
Repair tickets by stage and the parts used.
Users: umbrellaRepair.

Screens:
- repair board — kanban — pattern: kanban
- parts used — list report — pattern: list report

Models: uses `business.work`; missing `repair`, `ticket`.

### +derbyNights
Cars through tech inspection and the heats.
Users: demolitionDerby.

Screens:
- tech inspection — checklist — pattern: checklist
- heat lineups — list report — pattern: list report

Models: uses `business.event`; missing `heat`, `car`.

### +caveTours
Tour times through the day and the cave route with its stops.
Users: showCave.

Screens:
- tour times — calendar — pattern: calendar
- cave route — map view — has: `universal.composed.routeLine`

Models: uses `industry.hospitality.reservation`; missing `tour`, `station`.

### +tubeShuttles
Tubes rented at the counter and the shuttle runs back from the take-out.
Users: riverTubing.

Screens:
- tube rentals — register — pattern: register
- shuttle runs — mobile task — pattern: mobile task

Models: uses `common.asset`; missing `tube`, `rental`, `shuttle`.

### +pierPasses
Day and season passes sold at the gate and the catch logged.
Users: fishingPier.

Screens:
- passes — register — pattern: register
- catch log — list report — pattern: list report

Models: uses `industry.retail.pointOfSale`; missing `pass`, `catch`.

### +poloChukkers
Chukkers on the calendar and the ponies each player brings.
Users: poloClub.

Screens:
- chukkers — calendar — pattern: calendar
- pony strings — list report — pattern: list report

Models: uses `business.subscription`; missing `chukker`, `pony`.

### +faireGrounds
Vendor booths on the grounds and the performance schedule.
Users: renaissanceFaire.

Screens:
- vendor booths — map view — has: `universal.composed.slotBoard`
- performances — calendar — pattern: calendar

Models: uses `common.place`; missing `booth`, `performance`.

### +showEntries
Entries by class and the judges' scores for each car.
Users: carShowOrganizer.

Screens:
- entries — list report — pattern: list report
- judging scores — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `entry`, `judging`, `score`.

### +shantyRentals
Shanties on the lake and the ice thickness readings.
Users: iceFishingRentals.

Screens:
- shanty map — map view — has: `universal.composed.slotBoard`
- ice readings — analytical list — pattern: analytical list

Models: uses `common.asset`; missing `shanty`, `ice`, `reading`.

### +gameTables
Tables and the time each party has played, and the game library.
Users: boardGameCafe.

Screens:
- table floor — document view — has: `universal.composed.slotBoard`
- game library — list report — pattern: list report

Models: uses `industry.hospitality.dining`; missing `game`, `table`.

### +cafeCats
Visits booked in the cat lounge and the cats up for adoption.
Users: catCafe.

Screens:
- lounge visits — calendar — pattern: calendar
- cats — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `cat`, `visit`.

### +lobsterTanks
Lobsters in each tank by size and the orders packed to ship.
Users: lobsterPound.

Screens:
- tanks — document view — has: `universal.composed.livestockTanks`
- shipping orders — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `tank`, `order`.

### +mealWeeks
The week's orders by meal and the production counts for the kitchen.
Users: mealPrep.

Screens:
- weekly orders — transaction entry — pattern: transaction entry
- production counts — report — pattern: report

Models: uses `business.order`; missing `menu`, `week`, `production`.

### +chefMenus
Each client's menu with their diet notes and the shopping for the cook day.
Users: personalChef.

Screens:
- client menu — document view — pattern: document view
- shopping list — checklist — pattern: checklist

Models: uses `business.customerRelationship`; missing `menu`, `cook`, `day`.

### +farmStays
Rooms by night and the farm chores guests can join.
Users: farmStay.

Screens:
- room nights — calendar — has: `universal.composed.roomGrid`
- farm activities — calendar — pattern: calendar

Models: uses `industry.hospitality.reservation`; missing `stay`, `farm`, `activity`.

### +tinyHouses
The houses on the site map and the stays booked.
Users: tinyHouseVillage.

Screens:
- site map — map view — has: `universal.composed.slotBoard`
- stays — calendar — pattern: calendar

Models: uses `industry.hospitality.reservation`; missing `house`, `stay`.

### +introductions
Each client's profile and the introductions from proposed to dated.
Users: matchmaker.

Screens:
- client profile — object page — pattern: object page
- introductions — kanban — pattern: kanban

Models: uses `business.customerRelationship`; missing `client`, `profile`, `introduction`.

### +partyShows
Parties booked and the performer sent to each.
Users: partyEntertainer.

Screens:
- party bookings — calendar — pattern: calendar
- performer assignments — worklist — pattern: worklist

Models: uses `business.workEffort`; missing `party`, `performer`.

### +litters
Litters with each puppy and the deposits waiting on a pick.
Users: dogBreeder.

Screens:
- litters — list report — pattern: list report
- deposits — worklist — pattern: worklist

Models: uses `business.order`; missing `litter`, `deposit`.

### +tapeTransfers
Orders moving through capture and delivery and the tapes in each order.
Users: videoTransfer.

Screens:
- order board — kanban — pattern: kanban
- tapes in order — checklist — pattern: checklist

Models: uses `business.order`; missing `order`, `tape`.

### +saltSessions
Sessions booked by room and the members' visit packs.
Users: saltCave.

Screens:
- sessions — calendar — pattern: calendar
- visit packs — list report — pattern: list report

Models: uses `business.subscription`; missing `session`, `room`.

### +repairEvents
Repair events on the calendar and the items brought in and fixed.
Users: repairCafe.

Screens:
- events — calendar — pattern: calendar
- repairs log — list report — pattern: list report

Models: uses `business.workEffort`; missing `repair`, `event`.

### +bikeStands
Repair stand time booked and the hours youth have earned toward a bike.
Users: bikeCoop.

Screens:
- stand bookings — calendar — pattern: calendar
- earn-a-bike hours — analytical list — pattern: analytical list

Models: uses `business.subscription`; missing `stand`, `time`, `earn-a-bike`, `hour`.

### +leveeReaches
Levee reaches inspected item by item and the river gauge readings.
Users: floodControlDistrict.

Screens:
- levee inspection — checklist — has: `universal.composed.inspectionChecklist`
- gauge readings — analytical list — has: `universal.composed.waterReadingsChart`

Models: uses `common.asset`; missing `levee`, `reach`, `gauge`, `reading`.

### +surveyRecords
Recorded plats and the section corner monuments by condition.
Users: countySurveyor.

Screens:
- recorded plat — document view — has: `universal.composed.surveyPlat`
- corner monuments — map view — pattern: map view

Models: uses `common.place`; missing `plat`, `monument`.

### +districtPlots
Plots by section and the interments scheduled.
Users: cemeteryDistrict.

Screens:
- plot map — map view — has: `universal.composed.slotBoard`
- interments — calendar — pattern: calendar

Models: uses `common.place`; missing `plot`, `interment`.

### +rugbyFixtures
The playing roster and the fixtures.
Users: rugbyClub.

Screens:
- roster — list report — pattern: list report
- fixtures — calendar — pattern: calendar

Models: uses `business.subscription`; missing `player`, `fixture`.

### +dartsMatches
The standings and each match's scoresheet.
Users: dartsLeague.

Screens:
- standings — report — pattern: report
- scoresheets — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `match`, `standing`.

### +viewingNights
Viewing nights and the telescope maintenance.
Users: publicObservatory.

Screens:
- viewing nights — calendar — pattern: calendar
- telescopes — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `viewing`, `night`, `telescope`.

### +waveSessions
Wave sessions by level and the wave settings of each.
Users: surfPark.

Screens:
- sessions — calendar — pattern: calendar
- wave settings — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `session`, `wave`, `setting`.

### +rcHeats
The track layout and the heat results of race night.
Users: rcTrack.

Screens:
- track layout — document view — has: `universal.composed.routeLine`
- heat results — report — pattern: report

Models: uses `business.order`; missing `heat`, `layout`.

### +operatingSessions
Members and the operating sessions on the layout.
Users: modelRailroadClub.

Screens:
- members — list report — pattern: list report
- operating sessions — calendar — pattern: calendar

Models: uses `business.subscription`; missing `member`, `session`.

### +popcornOrders
Batches by flavor and fundraiser orders by group.
Users: popcornShop.

Screens:
- batches — list report — pattern: list report
- fundraiser orders — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `batch`, `fundraiser`, `order`.

### +syrupStock
Syrup stock by flavor and the events booked.
Users: shavedIce.

Screens:
- syrups — list report — pattern: list report
- events — calendar — pattern: calendar

Models: uses `business.inventory`; missing `syrup`, `event`.

### +crepeSpots
Where the cart stands each day and the sales at the window.
Users: crepeCart.

Screens:
- spots — map view — has: `universal.composed.hotDogCartSpots`
- sales — register — pattern: register

Models: uses `industry.retail.pointOfSale`; missing `spot`, `sale`.

### +cookieBakes
The day's bake plan and the custom decorated orders.
Users: cookieShop.

Screens:
- bake plan — transaction entry — pattern: transaction entry
- custom orders — kanban — pattern: kanban

Models: uses `business.order`; missing `bake`, `plan`, `custom`, `order`.

### +boarderRooms
Rooms and boarders, and the weekly rent taken.
Users: boardingHouse.

Screens:
- rooms — list report — pattern: list report
- weekly rent — transaction entry — pattern: transaction entry

Models: uses `common.agreement`; missing `room`, `weekly`, `rent`.

### +campRooms
Rooms by night by crew and the meal counts for the kitchen.
Users: workforceCamp.

Screens:
- room nights — calendar — has: `universal.composed.roomGrid`
- meal counts — report — pattern: report

Models: uses `industry.hospitality.reservation`; missing `room`, `night`, `meal`, `count`.

### +receptionTimelines
The reception timeline and the couple's song requests.
Users: weddingDj.

Screens:
- timeline — document view — pattern: document view
- song requests — list report — pattern: list report

Models: uses `business.project`; missing `timeline`, `request`.

### +restorationJobs
Jobs by stage and the restored proof for the customer to mark.
Users: photoRestoration.

Screens:
- jobs — kanban — pattern: kanban
- proof — document view — has: `universal.composed.proofPins`

Models: uses `business.order`; missing `job`, `proof`.

### +chairSeats
Chairs in by stage and the quote by seat and material.
Users: chairCaner.

Screens:
- chairs — kanban — pattern: kanban
- quote — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `chair`, `quote`.

### +sharpeningStops
Restaurant and market stops on the route and the blades done at each.
Users: knifeSharpening.

Screens:
- route — map view — has: `universal.composed.routeLine`
- blades done — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `stop`, `blade`.

### +imperviousArea
Parcels with their impervious area and the fee credits applied for.
Users: stormwaterUtility.

Screens:
- parcels — map view — has: `universal.composed.siteMarks`
- credit applications — worklist — pattern: worklist

Models: uses `common.place`; missing `parcel`, `credit`.

### +lakeTreatments
Weed treatments on the lake map and the water quality readings.
Users: lakeManagementDistrict.

Screens:
- treatments — map view — pattern: map view
- water quality — analytical list — has: `universal.composed.waterReadingsChart`

Models: uses `science.measurement`; missing `treatment`, `reading`.

### +triviaNights
Trivia nights by venue and the season standings.
Users: triviaHost.

Screens:
- nights — calendar — pattern: calendar
- standings — report — pattern: report

Models: uses `business.order`; missing `night`, `standing`.

### +ghostChapters
Chapters by stage and the interviews with the client.
Users: ghostwriter.

Screens:
- chapters — kanban — pattern: kanban
- interviews — calendar — pattern: calendar

Models: uses `business.project`; missing `chapter`, `interview`.

### +stuntPlans
Rehearsals on the calendar and the safety briefing of each stunt.
Users: stuntCoordinator.

Screens:
- rehearsals — calendar — pattern: calendar
- safety checks — checklist — pattern: checklist

Models: uses `common.compliance`; missing `stunt`, `rehearsal`.

### +animalBookings
The animals with their skills and the bookings on set.
Users: animalActors.

Screens:
- animals — list report — pattern: list report
- bookings — calendar — pattern: calendar

Models: uses `common.asset`; missing `animal`, `booking`.

### +llamaTreks
Treks booked and the trails they walk.
Users: llamaTrekking.

Screens:
- treks — calendar — pattern: calendar
- trails — map view — has: `universal.composed.routeLine`

Models: uses `industry.hospitality.reservation`; missing `trek`, `llama`.

### +pheasantHunts
Fields released and hunted and the hunts booked.
Users: pheasantPreserve.

Screens:
- fields — map view — has: `universal.composed.siteMarks`
- hunts — calendar — pattern: calendar

Models: uses `industry.hospitality.reservation`; missing `field`, `hunt`.

### +insectExhibits
Exhibits with their care schedule and the school visits.
Users: insectarium.

Screens:
- exhibits — list report — pattern: list report
- school visits — calendar — pattern: calendar

Models: uses `common.asset`; missing `exhibit`, `school`, `visit`.

### +snowshoeTrips
Tours booked and the trails by condition.
Users: snowshoeTours.

Screens:
- tours — calendar — pattern: calendar
- trails — map view — has: `universal.composed.routeLine`

Models: uses `industry.hospitality.reservation`; missing `tour`, `trail`.

### +canyonTrips
Trips booked and the harnesses and ropes checked out to each.
Users: canyoneeringGuide.

Screens:
- trips — calendar — pattern: calendar
- gear checkout — list report — has: `universal.composed.assetCheckout`

Models: uses `industry.hospitality.reservation`; missing `trip`, `harness`.

### +bowBench
Bows in for rehair by stage and the horsehair on hand.
Users: bowRehair.

Screens:
- bench — kanban — pattern: kanban
- horsehair — list report — pattern: list report

Models: uses `business.workEffort`; missing `bow`, `hank`.

### +typewriterBench
Machines on the bench by stage and the parts by model.
Users: typewriterRepair.

Screens:
- bench — kanban — pattern: kanban
- parts — list report — has: `universal.composed.partsCatalog`

Models: uses `business.workEffort`; missing `machine`, `part`.

### +penBench
Pens on the bench by stage and the nib work done.
Users: penRepair.

Screens:
- bench — kanban — pattern: kanban
- nib work — list report — pattern: list report

Models: uses `business.workEffort`; missing `pen`, `nib`.

### +ditchDiversions
The ditches on the map and the water diverted against each right.
Users: waterMaster.

Screens:
- ditches — map view — has: `universal.composed.siteMarks`
- diversions — analytical list — pattern: analytical list

Models: uses `science.measurement`; missing `diversion`, `ditch`.

### +districtLevy
The levy and its spending by year and the board meetings.
Users: hospitalDistrict.

Screens:
- levy — report — pattern: report
- board meetings — calendar — pattern: calendar

Models: uses `business.accounting`; missing `levy`, `board`, `meeting`.

### +guardPosts
Crossing posts by school and the guards' shifts.
Users: crossingGuards.

Screens:
- posts — map view — pattern: map view
- shifts — calendar — has: `universal.composed.shiftRoster`

Models: uses `common.place`; missing `post`, `shift`.

### +bandingStation
Mist nets checked on their round and the birds banded.
Users: birdObservatory.

Screens:
- net round — mobile task — pattern: mobile task
- banding records — transaction entry — pattern: transaction entry

Models: uses `science.measurement`; missing `net`, `check`, `band`, `record`.

### +iceClimbs
Climbs booked by route and condition and the gear checked out.
Users: iceClimbingGuide.

Screens:
- climbs — calendar — pattern: calendar
- gear checkout — list report — has: `universal.composed.assetCheckout`

Models: uses `industry.hospitality.reservation`; missing `climb`, `gear`.

### +corpsTour
Members by section and the tour's shows on the route.
Users: drumCorps.

Screens:
- members — list report — pattern: list report
- tour — map view — has: `universal.composed.routeLine`

Models: uses `business.subscription`; missing `member`, `show`.

### +chorusSingers
Singers by part and the performances.
Users: barbershopChorus.

Screens:
- singers — list report — pattern: list report
- performances — calendar — pattern: calendar

Models: uses `business.subscription`; missing `singer`, `performance`.

### +squareDances
Members and the dances with their callers.
Users: squareDanceClub.

Screens:
- members — list report — pattern: list report
- dances — calendar — pattern: calendar

Models: uses `business.subscription`; missing `member`, `dance`.

### +parkourClasses
Classes by level and the members.
Users: parkourGym.

Screens:
- classes — calendar — pattern: calendar
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `class`, `member`.

### +footgolfTees
Tee times and the course with each hole.
Users: footgolfCourse.

Screens:
- tee times — calendar — pattern: calendar
- course — map view — has: `universal.composed.routeLine`

Models: uses `industry.hospitality.reservation`; missing `tee`, `time`, `hole`.

### +shuffleCourts
Court bookings and the tournament bracket.
Users: shuffleboardClub.

Screens:
- courts — calendar — pattern: calendar
- bracket — document view — has: `universal.composed.tournamentBracket`

Models: uses `industry.hospitality.reservation`; missing `court`, `booking`, `bracket`.

### +bocceBracket
Teams in the league and the playoff bracket.
Users: bocceClub.

Screens:
- teams — list report — pattern: list report
- bracket — document view — has: `universal.composed.tournamentBracket`

Models: uses `business.subscription`; missing `team`, `bracket`.

### +croquetLawns
Members and the lawn bookings.
Users: croquetClub.

Screens:
- members — list report — pattern: list report
- lawns — calendar — pattern: calendar

Models: uses `business.subscription`; missing `member`, `lawn`, `booking`.

### +goRatings
Members by rating and the games recorded.
Users: goClub.

Screens:
- members — list report — pattern: list report
- games — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `member`, `game`.

### +wordGames
Players by rating and the club games.
Users: scrabbleClub.

Screens:
- players — list report — pattern: list report
- games — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `player`, `game`.

### +mahjongTables
Each table with its players and time on the clock.
Users: mahjongParlor.

Screens:
- tables — document view — has: `universal.composed.slotBoard`
- sessions — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `table`, `session`.

### +pullTabDeals
Pull-tab deals in play and the payouts and reports.
Users: pullTabs.

Screens:
- deals — list report — pattern: list report
- reports — report — pattern: report

Models: uses `common.compliance`; missing `deal`, `payout`.

### +raffleDraws
Draws scheduled and the tickets sold for each.
Users: raffleOperator.

Screens:
- draws — calendar — pattern: calendar
- ticket sales — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `draw`, `ticket`, `sale`.

### +wagerWindows
Races on the card and the wagers by window.
Users: offTrackBetting.

Screens:
- races — calendar — pattern: calendar
- wagers — transaction entry — pattern: transaction entry

Models: uses `business.payment`; missing `race`, `wager`.

### +pullHooks
Each hook's distance by class and the pulls on the calendar.
Users: tractorPull.

Screens:
- hooks — transaction entry — pattern: transaction entry
- pulls — calendar — pattern: calendar

Models: uses `business.subscription`; missing `hook`, `class`.

### +hennaBookings
Bridal and event bookings and the designs chosen.
Users: hennaArtist.

Screens:
- bookings — calendar — pattern: calendar
- designs — list report — pattern: list report

Models: uses `business.order`; missing `booking`, `design`.

### +muralWalls
Each design proof marked by the client and the paint matched.
Users: muralist.

Screens:
- proof — document view — has: `universal.composed.proofPins`
- paint match — document view — has: `universal.composed.colorMatch`

Models: uses `business.project`; missing `wall`, `proof`.

### +manuscriptSubs
Manuscripts on submission and the editors at each stage.
Users: literaryAgent.

Screens:
- submissions — kanban — pattern: kanban
- clients — list report — pattern: list report

Models: uses `common.agreement`; missing `manuscript`, `submission`.

### +speakerEngagements
Speakers by topic and fee and the engagements booked.
Users: speakerBureau.

Screens:
- speakers — list report — pattern: list report
- engagements — calendar — pattern: calendar

Models: uses `business.order`; missing `speaker`, `engagement`.

### +tourAdvance
The tour's shows on the route and each show's advance.
Users: tourManager.

Screens:
- route — map view — has: `universal.composed.routeLine`
- advance — checklist — pattern: checklist

Models: uses `business.project`; missing `show`, `advance`.

### +kavaTabs
Tabs at the bar and the root on hand.
Users: kavaBar.

Screens:
- tabs — transaction entry — pattern: transaction entry
- stock — list report — pattern: list report

Models: uses `industry.retail.pointOfSale`; missing `tab`, `root`, `stock`.

### +teaSeatings
Seatings booked by table and the orders.
Users: teaRoom.

Screens:
- seatings — calendar — pattern: calendar
- orders — transaction entry — pattern: transaction entry

Models: uses `industry.hospitality.reservation`; missing `seating`, `order`.

### +clubProjects
Members and their projects through the fair.
Users: fourHClub.

Screens:
- members — list report — pattern: list report
- projects — kanban — pattern: kanban

Models: uses `business.subscription`; missing `member`, `project`.

### +soaringFlights
The day's tows and flights and the forecast at the field.
Users: gliderClub.

Screens:
- flights — transaction entry — pattern: transaction entry
- forecast — document view — has: `universal.composed.siteForecast`

Models: uses `business.subscription`; missing `flight`, `glider`.

### +dragonPractices
Paddlers by side and seat and the practices.
Users: dragonBoatClub.

Screens:
- paddlers — list report — pattern: list report
- practices — calendar — pattern: calendar

Models: uses `business.subscription`; missing `paddler`, `practice`.

### +outriggerRaces
Crews by canoe and the race calendar.
Users: outriggerClub.

Screens:
- crews — list report — pattern: list report
- races — calendar — pattern: calendar

Models: uses `business.subscription`; missing `crew`, `race`.

### +rocketLaunches
Launch days with their waivers and each flight card.
Users: rocketryClub.

Screens:
- launches — calendar — pattern: calendar
- flight cards — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `launch`, `flight`, `card`.

### +birdingDays
Tours booked and the stations along the trail.
Users: birdingTours.

Screens:
- tours — calendar — pattern: calendar
- trail — map view — has: `universal.composed.routeLine`

Models: uses `industry.hospitality.reservation`; missing `tour`, `sighting`.

### +skyNights
Nights booked and the sky conditions for each.
Users: stargazingTours.

Screens:
- nights — calendar — pattern: calendar
- conditions — analytical list — pattern: analytical list

Models: uses `industry.hospitality.reservation`; missing `night`, `booking`.

### +tasteWalks
Tours booked and the tasting stops on the route.
Users: foodTours.

Screens:
- tours — calendar — pattern: calendar
- route — map view — has: `universal.composed.routeLine`

Models: uses `industry.hospitality.reservation`; missing `tour`, `stop`.

### +brewBusTours
Tours booked and the brewery stops on the route.
Users: brewTours.

Screens:
- tours — calendar — pattern: calendar
- route — map view — has: `universal.composed.routeLine`

Models: uses `industry.hospitality.reservation`; missing `tour`, `stop`.

### +atvRides
Rides booked and the machines by ride with the waivers.
Users: atvTours.

Screens:
- rides — calendar — pattern: calendar
- machines — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `ride`, `machine`.

### +jeepRuns
Tours by route and the vehicles and guides assigned.
Users: jeepTours.

Screens:
- tours — calendar — pattern: calendar
- assignments — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `tour`, `vehicle`.

### +ferrataClimbs
Climbs booked with waivers and the harness sets issued.
Users: viaFerrata.

Screens:
- climbs — calendar — pattern: calendar
- gear — transaction entry — has: `universal.composed.assetCheckout`

Models: uses `industry.hospitality.reservation`; missing `climb`, `gear`.

### +silhouetteEvents
Events booked and the sitters cut at each.
Users: silhouetteArtist.

Screens:
- events — calendar — pattern: calendar
- sitters — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `event`, `booking`.

### +plateSittings
Sittings booked and the plates developed.
Users: tintypeStudio.

Screens:
- sittings — calendar — pattern: calendar
- plates — list report — pattern: list report

Models: uses `business.order`; missing `sitting`, `plate`.

### +wrapJobs
Each wrap proof marked by the client and the installs by bay.
Users: carWrapShop.

Screens:
- proofs — document view — has: `universal.composed.proofPins`
- installs — calendar — pattern: calendar

Models: uses `business.project`; missing `wrap`, `job`, `proof`.

### +instrumentRepairs
Compasses, barometers and clocks in for repair by stage.
Users: marineInstrumentRepair.

Screens:
- repairs — kanban — pattern: kanban
- customers — list report — pattern: list report

Models: uses `business.workEffort`; missing `instrument`, `repair`.

### +pinballCalls
The day's service calls on the route and the machines in the shop.
Users: pinballRepair.

Screens:
- route — map view — has: `universal.composed.routeLine`
- shop — kanban — pattern: kanban

Models: uses `business.workEffort`; missing `machine`, `call`.

### +jukeboxJobs
Machines in restoration by stage and the parts sold.
Users: jukeboxRepair.

Screens:
- jobs — kanban — pattern: kanban
- parts — list report — pattern: list report

Models: uses `business.workEffort`; missing `jukebox`, `restoration`.

### +radioRepairs
Sets in for repair by stage and the tubes in stock.
Users: vintageRadioRepair.

Screens:
- repairs — kanban — pattern: kanban
- tubes — list report — pattern: list report

Models: uses `business.workEffort`; missing `set`, `repair`.

### +slotCalls
Machines by floor location and the service calls.
Users: slotMachineRepair.

Screens:
- machines — list report — pattern: list report
- calls — worklist — pattern: worklist

Models: uses `business.workEffort`; missing `machine`, `call`.

### +cameraRepairs
Cameras and lenses in by stage and the estimates.
Users: cameraRepair.

Screens:
- repairs — kanban — pattern: kanban
- estimates — list report — pattern: list report

Models: uses `business.workEffort`; missing `camera`, `estimate`.

### +mannequinJobs
Mannequins in for refinishing and the rentals out.
Users: mannequinRepair.

Screens:
- jobs — kanban — pattern: kanban
- rentals — list report — pattern: list report

Models: uses `business.workEffort`; missing `mannequin`, `order`.

### +seniorMoves
Moves by date and each move's tasks.
Users: moveManager.

Screens:
- moves — calendar — pattern: calendar
- tasks — checklist — pattern: checklist

Models: uses `business.project`; missing `move`, `task`.

### +riggingInspections
Venues by fly system and the yearly inspections.
Users: theaterRigging.

Screens:
- venues — list report — pattern: list report
- inspections — worklist — pattern: worklist

Models: uses `common.compliance`; missing `venue`, `inspection`.

### +laserShows
Shows booked and the variances filed for each.
Users: laserShow.

Screens:
- shows — calendar — pattern: calendar
- variances — worklist — pattern: worklist

Models: uses `common.compliance`; missing `show`, `variance`.

### +droneShows
Shows booked and the wind forecast for each site.
Users: droneShow.

Screens:
- shows — calendar — pattern: calendar
- forecast — document view — has: `universal.composed.siteForecast`

Models: uses `business.project`; missing `show`, `waiver`.

### +projectionShows
Shows in work and each content proof marked by the client.
Users: projectionMapping.

Screens:
- shows — kanban — pattern: kanban
- proofs — document view — has: `universal.composed.proofPins`

Models: uses `business.project`; missing `show`, `content`, `proof`.

### +iceOrders
Sculptures ordered by event and the deliveries.
Users: iceSculptor.

Screens:
- orders — list report — pattern: list report
- deliveries — calendar — pattern: calendar

Models: uses `business.order`; missing `order`, `delivery`.

### +sandBuilds
Builds booked by event and the crew assigned.
Users: sandSculptor.

Screens:
- events — calendar — pattern: calendar
- crews — list report — pattern: list report

Models: uses `business.project`; missing `event`, `build`.

### +carvingCommissions
Commissions from stumps and logs and the pieces for sale.
Users: chainsawCarver.

Screens:
- commissions — kanban — pattern: kanban
- pieces — list report — pattern: list report

Models: uses `business.order`; missing `commission`, `piece`.

### +ponyParties
Parties booked and the animals going to each.
Users: ponyRides.

Screens:
- parties — calendar — pattern: calendar
- animals — list report — pattern: list report

Models: uses `business.order`; missing `party`, `animal`.

### +saunaSessions
The day's sessions across the sauna rooms and the members.
Users: infraredSauna.

Screens:
- day — document view — has: `universal.composed.resourceDay`
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `session`, `member`.

### +bathVisits
The day's treatments across attendants and rooms and the visits.
Users: hammam.

Screens:
- day — document view — has: `universal.composed.resourceDay`
- visits — transaction entry — pattern: transaction entry

Models: uses `industry.hospitality.reservation`; missing `visit`, `treatment`.

### +meditationRetreats
Retreats on the calendar and the rooms by night.
Users: meditationCenter.

Screens:
- retreats — calendar — pattern: calendar
- rooms — calendar — has: `universal.composed.roomGrid`

Models: uses `industry.hospitality.reservation`; missing `retreat`, `room`.

### +guesthouseStays
Guest rooms by night and the orders for the monastery's goods.
Users: monastery.

Screens:
- rooms — calendar — has: `universal.composed.roomGrid`
- orders — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `guest`, `product`, `order`.

### +lawLibraryRequests
Patron research requests and the self-help forms checked out.
Users: lawLibrary.

Screens:
- requests — list report — pattern: list report
- forms — transaction entry — pattern: transaction entry

Models: uses `common.document`; missing `patron`, `request`.

### +jumpMeets
Jumpers by hill size and the wind on the hill for each meet.
Users: skiJumpClub.

Screens:
- jumpers — list report — pattern: list report
- forecast — document view — has: `universal.composed.siteForecast`

Models: uses `business.subscription`; missing `jumper`, `meet`.

### +trackSessions
Track sessions by level and the race nights.
Users: velodrome.

Screens:
- sessions — calendar — pattern: calendar
- races — list report — pattern: list report

Models: uses `business.subscription`; missing `track`, `session`, `race`.

### +furVault
Garments in storage and the vault's temperature.
Users: furStorage.

Screens:
- garments — list report — pattern: list report
- vault — document view — has: `universal.composed.roomTemps`

Models: uses `business.order`; missing `garment`, `vault`.

### +headlightJobs
The day's stops and the jobs done.
Users: headlightRestoration.

Screens:
- route — map view — has: `universal.composed.routeLine`
- jobs — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `car`, `stop`.

### +suitRepairs
Suits in by stage and the intake.
Users: wetsuitRepair.

Screens:
- repairs — kanban — pattern: kanban
- intake — create and edit form — pattern: create and edit form

Models: uses `business.workEffort`; missing `suit`, `repair`.

### +pinstripeJobs
Jobs booked and each design proof marked by the owner.
Users: pinstriper.

Screens:
- jobs — calendar — pattern: calendar
- proofs — document view — has: `universal.composed.proofPins`

Models: uses `business.project`; missing `design`, `job`.

### +bouquetFrames
Bouquets in by stage and each shadow box drawn to size.
Users: bouquetPreservation.

Screens:
- orders — kanban — pattern: kanban
- frame — document view — has: `universal.composed.frameDesign`

Models: uses `business.order`; missing `bouquet`, `frame`.

### +facePaintEvents
Events booked and the artists sent to each.
Users: facePainter.

Screens:
- events — calendar — pattern: calendar
- artists — list report — pattern: list report

Models: uses `business.order`; missing `event`, `artist`.

### +santaVisits
Visits by night and each signed contract.
Users: santaPerformer.

Screens:
- visits — calendar — pattern: calendar
- contracts — document view — has: `universal.composed.agreementDocument`

Models: uses `business.order`; missing `visit`, `contract`.

### +caricatureEvents
Events booked and the invoices.
Users: caricatureArtist.

Screens:
- events — calendar — pattern: calendar
- invoices — list report — pattern: list report

Models: uses `business.order`; missing `event`, `invoice`.

### +reenactmentEvents
Events by season and the members with their kit.
Users: reenactors.

Screens:
- events — calendar — pattern: calendar
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `event`, `member`.

### +powwowDancers
Dancers by category and the vendor stalls on the grounds.
Users: powwow.

Screens:
- dancers — list report — pattern: list report
- vendors — document view — has: `universal.composed.slotBoard`

Models: uses `business.project`; missing `dancer`, `vendor`.

### +highlandResults
Athletes by class and the heavy event results.
Users: highlandGames.

Screens:
- athletes — list report — pattern: list report
- results — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `athlete`, `event`.

### +ninjaClasses
Classes by age and members checked in at the door.
Users: ninjaGym.

Screens:
- classes — calendar — pattern: calendar
- checkin — mobile task — has: `universal.composed.passScan`

Models: uses `business.subscription`; missing `class`, `member`.

### +makerspaceTools
Members cleared on each tool and the tool bookings.
Users: makerspace.

Screens:
- clearances — document view — has: `universal.composed.trainingMatrix`
- bookings — calendar — pattern: calendar

Models: uses `business.subscription`; missing `member`, `tool`.

### +panningSales
Paydirt bags sold and the gold vials.
Users: goldPanning.

Screens:
- sales — transaction entry — pattern: transaction entry
- vials — list report — pattern: list report

Models: uses `industry.retail.pointOfSale`; missing `bag`, `sale`.

### +sledHill
Lanes open and the passes scanned.
Users: sleddingHill.

Screens:
- lanes — document view — has: `universal.composed.slotBoard`
- passes — mobile task — has: `universal.composed.passScan`

Models: uses `industry.retail.pointOfSale`; missing `lane`, `pass`.

### +slotCarRaces
Parties booked and the race heats.
Users: slotCarRaceway.

Screens:
- parties — calendar — pattern: calendar
- races — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `race`, `party`.

### +lookoutStays
Lookouts by night and the guests.
Users: fireLookoutRental.

Screens:
- nights — calendar — has: `universal.composed.roomGrid`
- guests — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `lookout`, `stay`.

### +swimMeets
Swimmers by group and the meets.
Users: swimTeam.

Screens:
- swimmers — list report — pattern: list report
- meets — calendar — pattern: calendar

Models: uses `business.subscription`; missing `swimmer`, `meet`.

### +clubMoorings
The mooring field and the members.
Users: yachtClub.

Screens:
- moorings — document view — has: `universal.composed.slotBoard`
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `member`, `mooring`.

### +clubAircraft
Aircraft bookings and the maintenance due.
Users: flyingClub.

Screens:
- bookings — calendar — pattern: calendar
- maintenance — calendar — has: `universal.composed.maintenanceCalendar`

Models: uses `common.asset`; missing `aircraft`, `booking`.

### +loanerScopes
Star parties and the loaner telescopes out.
Users: astronomyClub.

Screens:
- events — calendar — pattern: calendar
- loans — mobile task — has: `universal.composed.assetCheckout`

Models: uses `business.subscription`; missing `member`, `telescope`.

### +clubContacts
Members and the contest log.
Users: hamRadioClub.

Screens:
- members — list report — pattern: list report
- log — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `member`, `contact`.

### +flyingFieldEvents
Members and the fun-flys at the field.
Users: modelAviation.

Screens:
- members — list report — pattern: list report
- events — calendar — pattern: calendar

Models: uses `business.subscription`; missing `member`, `event`.

### +dockJumps
Events and each dog's jumps.
Users: dockDiving.

Screens:
- events — calendar — pattern: calendar
- jumps — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `dog`, `jump`.

### +agilityTrials
Trials and each dog's runs.
Users: agilityClub.

Screens:
- trials — calendar — pattern: calendar
- runs — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `trial`, `run`.

### +herdingEntries
Trials and the entries for each.
Users: herdingTrial.

Screens:
- trials — calendar — pattern: calendar
- entries — list report — pattern: list report

Models: uses `business.subscription`; missing `trial`, `entry`.

### +gardenClubMeetings
Members and the meetings and tours.
Users: gardenClub.

Screens:
- members — list report — pattern: list report
- meetings — calendar — pattern: calendar

Models: uses `business.subscription`; missing `member`, `meeting`.

### +quiltShowEntries
Members and the quilts entered in the show.
Users: quiltGuild.

Screens:
- members — list report — pattern: list report
- entries — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `member`, `show`, `entry`.

### +streamSamples
Restoration projects and the stream samples against limits.
Users: watershedCouncil.

Screens:
- projects — list report — pattern: list report
- samples — document view — has: `universal.composed.waterReadingsChart`

Models: uses `science.measurement`; missing `project`, `sample`.

### +hydroSessions
Dogs on their plans and the day across pool and treadmill.
Users: canineHydrotherapy.

Screens:
- dogs — list report — pattern: list report
- day — document view — has: `universal.composed.resourceDay`

Models: uses `business.workEffort`; missing `dog`, `session`.

### +officeCoffeeRoute
The delivery route and the brewers placed at each account.
Users: officeCoffee.

Screens:
- route — map view — has: `universal.composed.routeLine`
- brewers — list report — pattern: list report

Models: uses `business.order`; missing `account`, `delivery`.

### +sbdcClients
Clients and their advising sessions.
Users: sbdc.

Screens:
- clients — list report — pattern: list report
- sessions — calendar — pattern: calendar

Models: uses `business.customerRelationship`; missing `client`, `session`.

### +buildingPermitDesk
Permits in review and the inspector's day.
Users: buildingDepartment.

Screens:
- permits — worklist — pattern: worklist
- route — map view — has: `universal.composed.routeLine`

Models: uses `common.compliance`; missing `permit`, `inspection`.

### +streetTrees
Street trees on the map and the work orders.
Users: treeBoard.

Screens:
- trees — map view — has: `universal.composed.siteMarks`
- orders — worklist — pattern: worklist

Models: uses `common.asset`; missing `tree`, `work`, `order`.

### +preservationReviews
Applications in review and each facade's condition.
Users: historicCommission.

Screens:
- applications — worklist — pattern: worklist
- facade — document view — has: `universal.composed.facadeSurvey`

Models: uses `common.compliance`; missing `application`, `facade`.

### +flyballTournaments
Tournaments and the bracket of each.
Users: flyballClub.

Screens:
- tournaments — calendar — pattern: calendar
- bracket — document view — has: `universal.composed.tournamentBracket`

Models: uses `business.subscription`; missing `team`, `tournament`.

### +carillonRecitals
Recitals by tower and the members.
Users: carillonSociety.

Screens:
- recitals — calendar — pattern: calendar
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `member`, `recital`.

### +concessionEvents
Events booked and the sales at each.
Users: cottonCandy.

Screens:
- events — calendar — pattern: calendar
- sales — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `event`, `sale`.

### +espressoCartEvents
Events booked and the payments taken.
Users: coffeeCart.

Screens:
- events — calendar — pattern: calendar
- sales — transaction entry — has: `universal.composed.tenderPanel`

Models: uses `industry.retail.pointOfSale`; missing `event`, `sale`.

### +pigRoastEvents
Events by date and the orders.
Users: pigRoast.

Screens:
- events — calendar — pattern: calendar
- orders — list report — pattern: list report

Models: uses `business.order`; missing `event`, `order`.

### +puppetShows
Shows by date and the seats chosen.
Users: puppetTheater.

Screens:
- shows — calendar — pattern: calendar
- seats — document view — has: `universal.composed.slotBoard`

Models: uses `business.order`; missing `show`, `seat`.

### +spearTrips
Trips by tide and the divers booked.
Users: spearfishing.

Screens:
- trips — calendar — pattern: calendar
- divers — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `trip`, `diver`.

### +pressBookings
Members and the day across the presses.
Users: printmakingStudio.

Screens:
- members — list report — pattern: list report
- day — document view — has: `universal.composed.resourceDay`

Models: uses `business.subscription`; missing `member`, `press`, `booking`.

### +rebuildUnits
Units on the bench and the cores in stock.
Users: alternatorRebuild.

Screens:
- units — kanban — pattern: kanban
- cores — list report — pattern: list report

Models: uses `business.workEffort`; missing `unit`, `core`.

### +radiatorJobs
Radiators and coolers in by stage and the estimates.
Users: radiatorShop.

Screens:
- jobs — kanban — pattern: kanban
- estimates — list report — pattern: list report

Models: uses `business.workEffort`; missing `radiator`, `job`.

### +driveshaftJobs
Shafts built and balanced by stage and the orders.
Users: driveshaftShop.

Screens:
- jobs — kanban — pattern: kanban
- orders — list report — pattern: list report

Models: uses `business.workEffort`; missing `shaft`, `order`.

### +transmissionJobs
Jobs by stage and each estimate sent to the customer.
Users: transmissionShop.

Screens:
- jobs — kanban — pattern: kanban
- estimates — document view — has: `universal.composed.estimateSend`

Models: uses `business.workEffort`; missing `vehicle`, `estimate`.

### +injectorTests
Injectors on the bench and the flow tests.
Users: injectorShop.

Screens:
- injectors — kanban — pattern: kanban
- tests — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `injector`, `bench`, `test`.

### +motorRepairs
Motors by stage and each test report.
Users: motorRewind.

Screens:
- motors — kanban — pattern: kanban
- tests — document view — has: `universal.composed.inspectionReport`

Models: uses `business.workEffort`; missing `motor`, `test`.

### +compressorService
Compressors by site and the service due.
Users: compressorService.

Screens:
- units — list report — pattern: list report
- service — calendar — has: `universal.composed.maintenanceCalendar`

Models: uses `common.asset`; missing `compressor`, `service`.

### +valveRepairs
Valves by stage and each one's test report.
Users: valveRepair.

Screens:
- valves — kanban — pattern: kanban
- tests — document view — has: `universal.composed.inspectionReport`

Models: uses `common.document`; missing `valve`, `test`.

### +gearboxTeardowns
Gearboxes by stage and each teardown report.
Users: gearboxRepair.

Screens:
- gearboxes — kanban — pattern: kanban
- teardown — document view — has: `universal.composed.inspectionReport`

Models: uses `business.workEffort`; missing `gearbox`, `teardown`.

### +droneRepairs
Drones in by stage and each intake.
Users: droneRepair.

Screens:
- repairs — kanban — pattern: kanban
- intake — document view — has: `universal.composed.deviceIntake`

Models: uses `business.workEffort`; missing `drone`, `repair`.

### +readingBookings
Readings booked by slot and the clients.
Users: psychic.

Screens:
- booking — create and edit form — has: `universal.composed.slotPicker`
- clients — list report — pattern: list report

Models: uses `business.order`; missing `client`, `reading`.

### +balloonEvents
Events by date and the orders.
Users: balloonDecor.

Screens:
- events — calendar — pattern: calendar
- orders — list report — pattern: list report

Models: uses `business.order`; missing `event`, `order`.

### +raceResults
Races booked and the results by bib.
Users: raceTiming.

Screens:
- races — calendar — pattern: calendar
- results — list report — pattern: list report

Models: uses `business.order`; missing `race`, `result`.

### +mowingCycles
Road segments and the mowing cycles.
Users: roadsideMowing.

Screens:
- segments — list report — pattern: list report
- schedule — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `segment`, `cycle`.

### +municipalDocket
The docket by day and the fines paid.
Users: municipalCourt.

Screens:
- docket — calendar — pattern: calendar
- payments — transaction entry — pattern: transaction entry

Models: uses `common.document`; missing `case`, `payment`.

### +treatmentCourt
Participants by phase and the tests scheduled.
Users: drugCourt.

Screens:
- participants — list report — pattern: list report
- tests — calendar — pattern: calendar

Models: uses `common.compliance`; missing `participant`, `test`.

### +treasurerCollections
Collections taken and the bank matched to the books.
Users: treasurer.

Screens:
- collections — transaction entry — pattern: transaction entry
- match — document view — has: `universal.composed.reconciliationMatcher`

Models: uses `business.workEffort`; missing `collection`, `deposit`.

### +civilServiceExams
Exams by date with the seats and the eligible lists.
Users: civilService.

Screens:
- seats — document view — has: `universal.composed.slotBoard`
- lists — list report — pattern: list report

Models: uses `business.workEffort`; missing `exam`, `eligible`, `list`.

### +cityFleet
Vehicles by department and the maintenance due.
Users: fleetDepartment.

Screens:
- vehicles — list report — pattern: list report
- maintenance — calendar — has: `universal.composed.maintenanceCalendar`

Models: uses `common.asset`; missing `vehicle`, `service`.

### +supportCases
Cases in work and the payments received.
Users: childSupport.

Screens:
- cases — worklist — pattern: worklist
- payments — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `case`, `payment`.

### +stadiumEvents
Events booked and the tenant leases.
Users: stadiumAuthority.

Screens:
- events — calendar — pattern: calendar
- leases — list report — pattern: list report

Models: uses `common.place`; missing `event`, `lease`.

### +tollAccounts
Accounts and the crossings charged.
Users: tollBridge.

Screens:
- accounts — list report — pattern: list report
- crossings — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `account`, `crossing`.

### +lockPassages
Locks and the passages by day.
Users: canalAuthority.

Screens:
- locks — list report — pattern: list report
- passages — calendar — pattern: calendar

Models: uses `common.place`; missing `lock`, `passage`.

### +kennelShows
Shows by date and the members.
Users: kennelClub.

Screens:
- shows — calendar — pattern: calendar
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `member`, `show`.

### +fieldTrials
Trials by date and the entries.
Users: retrieverClub.

Screens:
- trials — calendar — pattern: calendar
- entries — list report — pattern: list report

Models: uses `business.subscription`; missing `trial`, `entry`.

### +poultryShows
Shows and the birds entered.
Users: poultryFanciers.

Screens:
- shows — calendar — pattern: calendar
- entries — list report — pattern: list report

Models: uses `business.subscription`; missing `show`, `entry`.

### +catShows
Shows and the cats entered by ring.
Users: catFanciers.

Screens:
- shows — calendar — pattern: calendar
- entries — list report — pattern: list report

Models: uses `business.subscription`; missing `show`, `entry`.

### +barrelRuns
Races by date and the run times.
Users: barrelRacing.

Screens:
- races — calendar — pattern: calendar
- runs — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `race`, `run`.

### +juniorSale
Exhibitors' animals by lot and the buyers.
Users: juniorLivestockSale.

Screens:
- lots — list report — pattern: list report
- buyers — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `exhibitor`, `lot`.

### +conventionBadges
Badges sold and the vendor hall.
Users: fanConvention.

Screens:
- badges — transaction entry — pattern: transaction entry
- vendors — list report — pattern: list report

Models: uses `business.order`; missing `badge`, `vendor`.

### +parasailFlights
Flights booked and the wind by hour.
Users: parasailing.

Screens:
- flights — calendar — pattern: calendar
- forecast — document view — has: `universal.composed.siteForecast`

Models: uses `industry.hospitality.reservation`; missing `flight`, `booking`.

### +seaServices
Services booked and the sea by hour.
Users: burialAtSea.

Screens:
- services — calendar — pattern: calendar
- forecast — document view — has: `universal.composed.siteForecast`

Models: uses `business.order`; missing `service`, `voyage`.

### +hifiRepairs
Units in by stage and each intake.
Users: vintageAudio.

Screens:
- repairs — kanban — pattern: kanban
- intake — document view — has: `universal.composed.deviceIntake`

Models: uses `business.workEffort`; missing `unit`, `repair`.

### +rvCalls
Calls on the day's route and the jobs.
Users: mobileRvTech.

Screens:
- route — map view — has: `universal.composed.routeLine`
- jobs — kanban — pattern: kanban

Models: uses `business.workEffort`; missing `rig`, `call`.

### +boltingRecords
Joints by job and each torque record.
Users: torqueBolting.

Screens:
- joints — list report — pattern: list report
- records — transaction entry — pattern: transaction entry

Models: uses `common.document`; missing `joint`, `torque`, `record`.

### +tenantIssues
Members by building and the repair issues.
Users: tenantUnion.

Screens:
- members — list report — pattern: list report
- issues — kanban — pattern: kanban

Models: uses `business.workEffort`; missing `member`, `issue`.

### +prosecutionCases
Cases by stage and the court dates.
Users: prosecutor.

Screens:
- cases — kanban — pattern: kanban
- court — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `case`, `court`, `date`.

### +paroleHearings
Hearings by date and the decisions.
Users: paroleBoard.

Screens:
- hearings — calendar — pattern: calendar
- decisions — list report — pattern: list report

Models: uses `business.workEffort`; missing `hearing`, `decision`.

### +liquorLicenses
Licenses by renewal and the inspections.
Users: liquorControl.

Screens:
- licenses — list report — pattern: list report
- inspections — calendar — pattern: calendar

Models: uses `common.compliance`; missing `license`, `inspection`.

### +lotteryRetailers
Retailers and the draws.
Users: stateLottery.

Screens:
- retailers — list report — pattern: list report
- draws — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `retailer`, `draw`.

### +raceDays
Race days and the licensees.
Users: racingCommission.

Screens:
- days — calendar — pattern: calendar
- licensees — list report — pattern: list report

Models: uses `common.compliance`; missing `license`, `race`, `day`.

### +edcProspects
Prospects by stage and the sites on the parcel map.
Users: economicDevelopment.

Screens:
- prospects — kanban — pattern: kanban
- sites — document view — has: `universal.composed.siteMarks`

Models: uses `business.project`; missing `site`, `prospect`.

### +groupLeads
Group leads by stage and the member partners.
Users: visitorsBureau.

Screens:
- leads — kanban — pattern: kanban
- partners — list report — pattern: list report

Models: uses `business.project`; missing `lead`, `partner`.

### +leveeInspections
Reaches and each inspection's checklist.
Users: leveeDistrict.

Screens:
- reaches — list report — pattern: list report
- inspection — checklist — has: `universal.composed.inspectionChecklist`

Models: uses `common.compliance`; missing `levee`, `reach`, `inspection`.

### +berthCalls
Vessel calls by berth and the tenant leases.
Users: portDistrict.

Screens:
- calls — calendar — pattern: calendar
- leases — list report — pattern: list report

Models: uses `common.place`; missing `berth`, `call`.

### +agingServices
Contracted providers and the service units reported.
Users: agingAgency.

Screens:
- providers — list report — pattern: list report
- units — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `provider`, `service`, `unit`.

### +ombudsmanCases
Complaints in work and the facility visits.
Users: ltcOmbudsman.

Screens:
- complaints — worklist — pattern: worklist
- visits — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `complaint`, `visit`.

### +brandInspections
Inspections by date and the recorded brands.
Users: brandInspector.

Screens:
- inspections — calendar — pattern: calendar
- brands — list report — pattern: list report

Models: uses `common.compliance`; missing `inspection`, `brand`.

### +rentPetitions
Petitions by stage and the hearings.
Users: rentBoard.

Screens:
- petitions — kanban — pattern: kanban
- hearings — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `petition`, `hearing`.

### +raftTrips
Trips booked by launch and the guides assigned.
Users: raftingOutfitter.

Screens:
- trips — calendar — pattern: calendar
- guides — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `trip`, `guide`.

### +bikePasses
Passes sold and the trails open.
Users: bikePark.

Screens:
- passes — transaction entry — pattern: transaction entry
- trails — list report — pattern: list report

Models: uses `business.subscription`; missing `pass`, `trail`.

### +boosterFunds
Members and the fundraisers.
Users: boosterClub.

Screens:
- members — list report — pattern: list report
- fundraisers — calendar — pattern: calendar

Models: uses `business.subscription`; missing `member`, `fundraiser`.

### +ptoEvents
Events and the volunteers signed up.
Users: pto.

Screens:
- events — calendar — pattern: calendar
- volunteers — list report — pattern: list report

Models: uses `business.project`; missing `family`, `event`.

### +teacherGrants
Donors and the teacher grants by stage.
Users: schoolFoundation.

Screens:
- donors — list report — pattern: list report
- grants — kanban — pattern: kanban

Models: uses `business.customerRelationship`; missing `donor`, `grant`.

### +foundationGrants
Funds held and the grants in review.
Users: communityFoundation.

Screens:
- funds — list report — pattern: list report
- grants — worklist — pattern: worklist

Models: uses `common.agreement`; missing `fund`, `grant`.

### +checkoffProjects
Assessments collected and the funded projects.
Users: commodityBoard.

Screens:
- assessments — transaction entry — pattern: transaction entry
- projects — kanban — pattern: kanban

Models: uses `business.project`; missing `assessment`, `project`.

### +culturalPrograms
Programs by date and the members.
Users: culturalCenter.

Screens:
- programs — calendar — pattern: calendar
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `program`, `member`.

### +retreatGroups
Groups booked and the cabins they hold.
Users: retreatCenter.

Screens:
- groups — calendar — pattern: calendar
- cabins — document view — has: `universal.composed.slotBoard`

Models: uses `industry.hospitality.reservation`; missing `group`, `cabin`.

### +missionSupport
Missionaries and their supporters' gifts.
Users: missionAgency.

Screens:
- missionaries — list report — pattern: list report
- gifts — transaction entry — pattern: transaction entry

Models: uses `business.customerRelationship`; missing `missionary`, `supporter`.

### +ensembleGigs
Gigs by date and the players booked.
Users: classicalEnsemble.

Screens:
- gigs — calendar — pattern: calendar
- players — list report — pattern: list report

Models: uses `business.order`; missing `event`, `player`.

### +mineralTrips
Field trips and the members.
Users: mineralClub.

Screens:
- trips — calendar — pattern: calendar
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `member`, `field`, `trip`.

### +autocrossRuns
Events and the timed runs by class.
Users: autocrossClub.

Screens:
- events — calendar — pattern: calendar
- runs — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `event`, `run`.

### +trackDays
Track days and the drivers by group.
Users: trackDayOrganizer.

Screens:
- days — calendar — pattern: calendar
- drivers — list report — pattern: list report

Models: uses `business.order`; missing `event`, `driver`.

### +aircraftPaintJobs
Aircraft in the hangar by stage and the schemes.
Users: aircraftPaint.

Screens:
- jobs — kanban — pattern: kanban
- schemes — list report — pattern: list report

Models: uses `business.workEffort`; missing `aircraft`, `job`.

### +interiorJobs
Interiors by stage and the materials.
Users: aircraftInterior.

Screens:
- jobs — kanban — pattern: kanban
- materials — list report — pattern: list report

Models: uses `business.workEffort`; missing `aircraft`, `job`.

### +diveJobs
Jobs by date and the dive logs.
Users: diveContractor.

Screens:
- jobs — calendar — pattern: calendar
- dives — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `job`, `dive`.

### +hullCleanings
Boats by marina and the cleanings due.
Users: hullCleaning.

Screens:
- boats — list report — pattern: list report
- cleanings — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `boat`, `cleaning`.

### +canvasJobs
Jobs by stage and the patterns made.
Users: marineCanvas.

Screens:
- jobs — kanban — pattern: kanban
- patterns — list report — pattern: list report

Models: uses `business.order`; missing `boat`, `job`.

### +helmInstalls
Installs by stage and the boats.
Users: marineElectronics.

Screens:
- installs — kanban — pattern: kanban
- boats — list report — pattern: list report

Models: uses `business.workEffort`; missing `boat`, `install`.

### +winterizeJobs
Boats in the yard with their work and the jobs by stage.
Users: boatWinterizing.

Screens:
- yard — document view — has: `universal.composed.slotBoard`
- jobs — kanban — pattern: kanban

Models: uses `business.workEffort`; missing `boat`, `service`.

### +mooringChecks
Moorings by harbor and the inspections due.
Users: mooringService.

Screens:
- moorings — list report — pattern: list report
- inspections — calendar — pattern: calendar

Models: uses `common.asset`; missing `mooring`, `inspection`.

### +draperyOrders
Orders by stage and the windows measured.
Users: draperyWorkroom.

Screens:
- orders — kanban — pattern: kanban
- windows — list report — pattern: list report

Models: uses `business.order`; missing `order`, `window`.

### +emissionsTests
Tests by day and the results.
Users: emissionsTesting.

Screens:
- tests — transaction entry — pattern: transaction entry
- results — list report — pattern: list report

Models: uses `common.compliance`; missing `vehicle`, `test`.

### +dieselRepairs
Trucks in by bay and the repair orders.
Users: dieselShop.

Screens:
- bays — kanban — pattern: kanban
- orders — list report — pattern: list report

Models: uses `business.workEffort`; missing `truck`, `repair`, `order`.

### +evRepairs
Vehicles in by stage and the battery tests.
Users: evRepair.

Screens:
- repairs — kanban — pattern: kanban
- tests — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `vehicle`, `repair`.

### +restorationBuilds
Cars by stage and the hours logged.
Users: classicCarRestoration.

Screens:
- builds — kanban — pattern: kanban
- hours — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `car`, `stage`.

### +interlockClients
Calibrations booked by slot and the clients.
Users: ignitionInterlock.

Screens:
- booking — create and edit form — has: `universal.composed.slotPicker`
- clients — list report — pattern: list report

Models: uses `common.compliance`; missing `client`, `calibration`.

### +monitorAlerts
Alerts by urgency and the clients enrolled.
Users: electronicMonitoring.

Screens:
- alerts — worklist — pattern: worklist
- clients — list report — pattern: list report

Models: uses `common.compliance`; missing `client`, `alert`.

### +pretrialCheckins
Defendants on release and the check-ins due.
Users: pretrialServices.

Screens:
- defendants — list report — pattern: list report
- checkins — calendar — pattern: calendar

Models: uses `common.compliance`; missing `defendant`, `check-in`.

### +ringerSchedule
Rehearsals and concerts and the ringers.
Users: handbellChoir.

Screens:
- events — calendar — pattern: calendar
- ringers — list report — pattern: list report

Models: uses `business.subscription`; missing `ringer`, `concert`.

### +scienceVisits
School visits booked and the members.
Users: scienceCenter.

Screens:
- visits — calendar — pattern: calendar
- members — list report — pattern: list report

Models: uses `business.order`; missing `visit`, `program`.

### +bandRentals
Instruments checked out to students and the rentals.
Users: bandInstrumentRental.

Screens:
- checkout — create and edit form — has: `universal.composed.assetCheckout`
- rentals — list report — pattern: list report

Models: uses `common.agreement`; missing `instrument`, `rental`.

### +conferenceSessions
Sessions by day and the attendees.
Users: writersConference.

Screens:
- sessions — calendar — pattern: calendar
- attendees — list report — pattern: list report

Models: uses `business.order`; missing `attendee`, `session`.

### +festivalAuthors
Authors confirmed and the events by stage.
Users: bookFestival.

Screens:
- authors — list report — pattern: list report
- events — calendar — pattern: calendar

Models: uses `business.project`; missing `author`, `event`.

### +bidRequests
Service requests by block and the assessments.
Users: businessImprovementDistrict.

Screens:
- requests — worklist — pattern: worklist
- assessments — list report — pattern: list report

Models: uses `business.workEffort`; missing `property`, `service`, `request`.

### +mainStreetEvents
Downtown events and the business members.
Users: mainStreetProgram.

Screens:
- events — calendar — pattern: calendar
- members — list report — pattern: list report

Models: uses `business.project`; missing `business`, `event`.

### +decorEvents
Events by date and the decor packed.
Users: eventDecorator.

Screens:
- events — calendar — pattern: calendar
- decor — list report — pattern: list report

Models: uses `business.order`; missing `event`, `decor`.

### +droneHeats
Race days and the heat times.
Users: droneRacingLeague.

Screens:
- races — calendar — pattern: calendar
- heats — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `pilot`, `heat`.

### +swarmCalls
Members and the swarm calls.
Users: beekeepersAssociation.

Screens:
- members — list report — pattern: list report
- calls — worklist — pattern: worklist

Models: uses `business.subscription`; missing `member`, `swarm`, `call`.

### +sailCheckouts
Boats out by day and the members.
Users: communitySailing.

Screens:
- checkouts — transaction entry — pattern: transaction entry
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `member`, `boat`.

### +skiRaces
Races and the racers' results.
Users: skiRacingClub.

Screens:
- races — calendar — pattern: calendar
- results — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `racer`, `race`.

### +patrolIncidents
Shifts and each incident on the hill.
Users: skiPatrol.

Screens:
- shifts — calendar — pattern: calendar
- incident — create and edit form — has: `universal.composed.incidentLocation`

Models: uses `business.workEffort`; missing `patroller`, `incident`.

### +alumniEvents
Alumni and the reunions.
Users: alumniAssociation.

Screens:
- alumni — list report — pattern: list report
- events — calendar — pattern: calendar

Models: uses `business.subscription`; missing `alumnus`, `event`.

### +scoutRanks
Scouts and their rank requirements.
Users: scoutTroop.

Screens:
- scouts — list report — pattern: list report
- ranks — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `scout`, `rank`.

### +squadCalls
Units by status and the calls run.
Users: rescueSquad.

Screens:
- units — map view — has: `universal.composed.siteMarks`
- calls — list report — pattern: list report

Models: uses `business.workEffort`; missing `call`, `unit`.

### +wrestlingMeets
Wrestlers and each tournament's bracket.
Users: wrestlingClub.

Screens:
- wrestlers — list report — pattern: list report
- bracket — document view — has: `universal.composed.tournamentBracket`

Models: uses `business.subscription`; missing `wrestler`, `tournament`.

### +cheerTeams
Teams and the competitions.
Users: cheerGym.

Screens:
- teams — list report — pattern: list report
- competitions — calendar — pattern: calendar

Models: uses `business.subscription`; missing `athlete`, `team`.

### +guardShows
Shows and the members.
Users: colorGuard.

Screens:
- shows — calendar — pattern: calendar
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `member`, `show`.

### +pipeGigs
Gigs and competitions by date and the members.
Users: pipeBand.

Screens:
- gigs — calendar — pattern: calendar
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `piper`, `gig`.

### +folkDances
Dances by night and the callers booked.
Users: folkDanceSociety.

Screens:
- dances — calendar — pattern: calendar
- callers — list report — pattern: list report

Models: uses `business.subscription`; missing `dancer`, `dance`.

### +bluegrassEvents
Jams and festivals and the members.
Users: bluegrassAssociation.

Screens:
- events — calendar — pattern: calendar
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `member`, `festival`.

### +congregationReports
Congregations and their annual reports.
Users: denominationOffice.

Screens:
- congregations — list report — pattern: list report
- reports — worklist — pattern: worklist

Models: uses `business.customerRelationship`; missing `congregation`, `report`.

### +campusGatherings
Gatherings by week and the students.
Users: campusMinistry.

Screens:
- gatherings — calendar — pattern: calendar
- students — list report — pattern: list report

Models: uses `business.subscription`; missing `student`, `gathering`.

### +prisonVisits
Visits by facility and the volunteers cleared.
Users: prisonMinistry.

Screens:
- visits — calendar — pattern: calendar
- volunteers — list report — pattern: list report

Models: uses `business.workEffort`; missing `volunteer`, `visit`.

### +modelBookings
Bookings by date and the models.
Users: modelingAgency.

Screens:
- bookings — calendar — pattern: calendar
- models — list report — pattern: list report

Models: uses `business.order`; missing `model`, `booking`.

### +intimacyScenes
Productions and the scenes with their consents.
Users: intimacyCoordinator.

Screens:
- productions — list report — pattern: list report
- scenes — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `production`, `scene`.

### +extrasCalls
Shoot days and the extras booked.
Users: extrasCasting.

Screens:
- days — calendar — pattern: calendar
- extras — list report — pattern: list report

Models: uses `business.order`; missing `shoot`, `day`, `extra`.

### +craftDays
Shoot days and the crew counts.
Users: craftServices.

Screens:
- days — calendar — pattern: calendar
- counts — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `production`, `shoot`, `day`.

### +costumeBuilds
Costumes by stage and each actor's measurements.
Users: costumeDesigner.

Screens:
- costumes — kanban — pattern: kanban
- measurements — create and edit form — has: `universal.composed.bodyMeasurements`

Models: uses `business.project`; missing `actor`, `costume`.

### +makeupBookings
Bookings by date and the kits.
Users: makeupArtist.

Screens:
- bookings — calendar — pattern: calendar
- kits — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `client`, `booking`.

### +homeInventories
Homes inventoried and the items recorded.
Users: homeInventory.

Screens:
- homes — list report — pattern: list report
- items — transaction entry — pattern: transaction entry

Models: uses `common.document`; missing `home`, `item`.

### +dinoTickets
Tickets sold by day and the attractions open.
Users: dinosaurPark.

Screens:
- tickets — transaction entry — pattern: transaction entry
- attractions — list report — pattern: list report

Models: uses `business.order`; missing `ticket`, `attraction`.

### +mineTours
Tours by time and the guests booked.
Users: mineTour.

Screens:
- tours — calendar — pattern: calendar
- guests — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `tour`, `guest`.

### +ghostTownTickets
Tickets and the buildings to restore.
Users: ghostTownAttraction.

Screens:
- tickets — transaction entry — pattern: transaction entry
- buildings — list report — pattern: list report

Models: uses `business.order`; missing `ticket`, `building`.

### +mysteryShows
Shows by date and the parties booked.
Users: murderMysteryDinner.

Screens:
- shows — calendar — pattern: calendar
- parties — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `show`, `party`.

### +magicShows
Shows by date and the seats sold.
Users: magicTheater.

Screens:
- shows — calendar — pattern: calendar
- seats — document view — has: `universal.composed.slotBoard`

Models: uses `industry.hospitality.reservation`; missing `show`, `seat`.

### +hypnoShows
Shows booked and the clients.
Users: stageHypnotist.

Screens:
- shows — calendar — pattern: calendar
- clients — list report — pattern: list report

Models: uses `business.order`; missing `show`, `client`.

### +gunShowTables
Shows by date and the tables sold.
Users: gunShowPromoter.

Screens:
- shows — calendar — pattern: calendar
- tables — list report — pattern: list report

Models: uses `business.order`; missing `show`, `table`.

### +cardShowTables
Shows and the dealers' tables.
Users: collectiblesShow.

Screens:
- shows — calendar — pattern: calendar
- dealers — list report — pattern: list report

Models: uses `business.order`; missing `show`, `table`.

### +consumerShows
Shows and the exhibitors by stage.
Users: consumerShowProducer.

Screens:
- shows — calendar — pattern: calendar
- exhibitors — kanban — pattern: kanban

Models: uses `business.order`; missing `show`, `exhibitor`.

### +fairVendors
The fairgrounds map and the vendors by stage.
Users: stateFair.

Screens:
- grounds — document view — has: `universal.composed.siteMarks`
- vendors — kanban — pattern: kanban

Models: uses `business.project`; missing `fair`, `vendor`.

### +monsterEvents
Events by date and the tickets sold.
Users: monsterTruckShow.

Screens:
- events — calendar — pattern: calendar
- tickets — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `event`, `ticket`.

### +mudEntries
Events and the entries by class.
Users: mudBogPark.

Screens:
- events — calendar — pattern: calendar
- entries — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `event`, `entry`.

### +airShowActs
Performers by stage and the tickets sold.
Users: airShow.

Screens:
- acts — kanban — pattern: kanban
- tickets — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `performer`, `ticket`.

### +balloonLaunches
Pilots registered and the launches by morning.
Users: balloonFestival.

Screens:
- pilots — list report — pattern: list report
- launches — calendar — pattern: calendar

Models: uses `business.project`; missing `pilot`, `launch`.

### +clubRides
Rides by date and the members.
Users: cyclingClub.

Screens:
- rides — calendar — pattern: calendar
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `member`, `ride`.

### +groupRuns
Group runs and the members.
Users: runningClub.

Screens:
- runs — calendar — pattern: calendar
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `member`, `run`.

### +aquaticPasses
Passes sold and the lane bookings.
Users: aquaticCenter.

Screens:
- passes — transaction entry — pattern: transaction entry
- lanes — calendar — pattern: calendar

Models: uses `business.subscription`; missing `pass`, `lane`.

### +poloTournaments
Players and each tournament's bracket.
Users: waterPoloClub.

Screens:
- players — list report — pattern: list report
- bracket — document view — has: `universal.composed.tournamentBracket`

Models: uses `business.subscription`; missing `player`, `tournament`.

### +paddleTrips
Trips by date and the members.
Users: paddlingClub.

Screens:
- trips — calendar — pattern: calendar
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `member`, `trip`.

### +fossilJackets
Jackets on the bench by hours, and the museums waiting.
Users: fossilPreparator.

Screens:
- specimens — kanban — pattern: kanban
- hours — list report — has: `universal.screen.recordTable` over `business.workEffort.timeEntry`

Models: uses `business.workEffort`; missing `specimen`, `jacket`.

### +huntMeets
The season's meets, and the members riding.
Users: foxHuntClub.

Screens:
- meets — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- members — list report — has: `universal.screen.recordTable` over `common.membership.membership`

Models: uses `common.event`, `common.membership`; missing `meet`, `fixture`, `card`.

### +tagDraws
Licenses and tags drawn, and the harvests reported by unit.
Users: stateWildlifeAgency.

Screens:
- licenses — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- harvests — analytical list — pattern: analytical list

Models: uses `industry.publicSector.license`; missing `tag`, `draw`, `harvest`, `report`.

### +lockages
Vessels locked through by hour, and the gates' maintenance.
Users: lockAndDam.

Screens:
- lockages — list report — pattern: list report
- maintenance — calendar — has: `universal.screen.recordCalendar` over `common.asset.assetEvent`

Models: uses `common.asset`; missing `lockage`, `vessel`.

### +lighthouseTours
Tours and keeper stays booked, and the members.
Users: lighthouseSociety.

Screens:
- tours — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- members — list report — has: `universal.screen.recordTable` over `common.membership.membership`

Models: uses `common.event`, `common.membership`; missing `tour`, `keeper`, `stay`.

### +canalBoats
Boats by week, and the hires booked.
Users: canalBoatHire.

Screens:
- boats — calendar — has: `universal.composed.resourceDay`
- hires — list report — has: `universal.screen.recordTable` over `industry.hospitality.reservation.reservation`

Models: uses `industry.hospitality.reservation`; missing `boat`, `mooring`.

### +waxFigures
Figures by room, and the tickets sold by hour.
Users: waxMuseum.

Screens:
- figures — list report — has: `universal.screen.recordCards` over `common.asset.asset`
- tickets — analytical list — has: `universal.screen.recordChart` over `industry.retail.pointOfSale.saleReceipt`

Models: uses `common.asset`, `industry.retail.pointOfSale`; missing `figure`, `sitting`.

### +carnivalStops
The season's stops, and the rides laid out on each lot.
Users: travelingCarnival.

Screens:
- stops — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- lot — document view — has: `universal.composed.siteMarks`

Models: uses `common.event`; missing `ride`, `lot`, `layout`.

### +pageantScores
Contestants entered, and the judges' scores.
Users: beautyPageant.

Screens:
- contestants — list report — has: `universal.screen.recordCards` over `common.party.party`
- scores — list report — pattern: list report

Models: uses `common.party`; missing `contestant`, `score`.

### +beeRounds
Spellers by school, and each round's words.
Users: spellingBee.

Screens:
- spellers — list report — has: `universal.screen.recordTable` over `common.party.party`
- rounds — document view — has: `universal.composed.tournamentBracket`

Models: uses `common.party`; missing `speller`, `round`.

### +serviceProjects
Weekly meetings, the members, and the service projects.
Users: serviceClub.

Screens:
- meetings — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- projects — kanban — has: `universal.screen.recordBoard` over `business.project.project`

Models: uses `common.event`, `business.project`; missing `project`, `meeting`.

### +herbariumSheets
Specimen sheets by family, and the loans out.
Users: herbarium.

Screens:
- sheets — list report — pattern: list report
- loans — list report — has: `universal.screen.recordTable` over `personal.collections.loan`

Models: uses `personal.collections`; missing `specimen`, `loan`.

### +arboretumTrees
Trees by accession on the grounds, and the members.
Users: arboretum.

Screens:
- trees — map view — has: `universal.composed.siteMarks`
- members — list report — has: `universal.screen.recordTable` over `common.membership.membership`

Models: uses `common.membership`; missing `accession`, `bed`.

### +cryoDewars
Members' contracts, and the patients by dewar.
Users: cryonicsProvider.

Screens:
- contracts — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- dewars — document view — has: `universal.composed.slotBoard`

Models: uses `common.agreement`; missing `patient`, `dewar`.

### +removalRuns
Calls by stage, and the drivers' routes.
Users: funeralRemoval.

Screens:
- calls — kanban — has: `universal.screen.recordBoard` over `business.workEffort.workEffort`
- custody — document view — has: `universal.composed.custodyForm`

Models: uses `business.workEffort`; missing `removal`, `call`, `decedent`.

### +scatterings
Scatterings booked, and where each took place.
Users: ashScattering.

Screens:
- bookings — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- places — map view — has: `universal.composed.siteMarks`

Models: uses `common.event`; missing `scattering`, `location`.

### +canineRehab
Dogs' sessions, and each one's plan.
Users: canineRehab.

Screens:
- sessions — calendar — has: `universal.screen.recordCalendar` over `personal.pets.petCare`
- dogs — list report — has: `universal.screen.recordCards` over `personal.pets.pet`

Models: uses `personal.pets`; missing `session`, `gait`.

### +horseSessions
Sessions by barn, and the notes on each horse.
Users: equineMassage.

Screens:
- sessions — calendar — has: `universal.screen.recordCalendar` over `personal.calendar.appointment`
- horses — list report — has: `universal.screen.recordCards` over `personal.pets.pet`

Models: uses `personal.calendar`, `personal.pets`; missing `session`, `barn`.

### +towerClocks
Clocks under contract, and the winding and repair visits.
Users: towerClockRestorer.

Screens:
- clocks — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- visits — calendar — has: `universal.screen.recordCalendar` over `common.asset.assetEvent`

Models: uses `common.asset`; missing `clock`, `movement`.

### +ultimateGames
Teams and their games, and the members.
Users: ultimateClub.

Screens:
- games — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- bracket — document view — has: `universal.composed.tournamentBracket`

Models: uses `common.event`; missing `team`, `game`.

### +simRigs
Rigs by hour, and the lap times.
Users: simRacingCenter.

Screens:
- rigs — calendar — has: `universal.composed.resourceDay`
- laps — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `rig`, `lap`, `time`.

### +snorkelTrips
Trips by tide, and the guests' gear sizes.
Users: snorkelTour.

Screens:
- trips — calendar — has: `universal.screen.recordCalendar` over `industry.travel.route.scheduledDeparture`
- guests — list report — has: `universal.screen.recordTable` over `industry.travel.reservation.passenger`

Models: uses `industry.travel.route`, `industry.travel.reservation`; missing `trip`, `gear`, `size`.

### +frontonMatches
Matches by night, and the pools wagered.
Users: fronton.

Screens:
- matches — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- pools — analytical list — pattern: analytical list

Models: uses `common.event`; missing `match`, `wager`, `pool`.

### +betMarkets
Markets open, and the liability by market.
Users: sportsbook.

Screens:
- markets — list report — pattern: list report
- liability — analytical list — pattern: analytical list

Models: uses `common.compliance`; missing `market`, `bet`, `slip`.

### +fantasyRosters
Teams by league, and each week's matchups.
Users: fantasyLeague.

Screens:
- matchups — document view — has: `universal.composed.tournamentBracket`
- teams — list report — has: `universal.screen.recordTable` over `common.membership.membership`

Models: uses `common.membership`; missing `roster`, `matchup`.

### +glacierTrips
Trips by day, and the guests on each.
Users: glacierTours.

Screens:
- trips — calendar — has: `universal.screen.recordCalendar` over `industry.travel.route.scheduledDeparture`
- guests — list report — has: `universal.screen.recordTable` over `industry.travel.reservation.passenger`

Models: uses `industry.travel.route`, `industry.travel.reservation`; missing `trip`, `crampon`, `size`.

### +chaseTours
Tour weeks, and each day's route.
Users: stormChaseTours.

Screens:
- tours — calendar — has: `universal.screen.recordCalendar` over `industry.travel.route.scheduledDeparture`
- route — map view — has: `universal.composed.routeLine`

Models: uses `industry.travel.route`; missing `tour`, `week`, `intercept`.

### +catSkiing
Cats by day, and the guests and runs skied.
Users: snowcatSkiing.

Screens:
- days — calendar — has: `universal.composed.resourceDay`
- guests — list report — has: `universal.screen.recordTable` over `industry.hospitality.reservation.reservation`

Models: uses `industry.hospitality.reservation`; missing `cat`, `run`.

### +lanternNights
Festival nights by city, and the launch field laid out.
Users: lanternFestival.

Screens:
- nights — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- field — document view — has: `universal.composed.siteMarks`

Models: uses `common.event`; missing `lantern`, `launch`, `site`.

### +regattaRaces
Boats entered by class, and each race's finishes.
Users: regattaCommittee.

Screens:
- entries — list report — has: `universal.screen.recordTable` over `common.event.participation`
- races — list report — pattern: list report

Models: uses `common.event`; missing `boat`, `entry`, `race`, `result`.

### +cookOffScores
Contests on the circuit, and the teams' turn-in scores.
Users: cookOffCircuit.

Screens:
- contests — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- scores — list report — pattern: list report

Models: uses `common.event`; missing `team`, `turn-in`, `score`.

## Notes
- A crematory and pet cremation service (2026-12-13), new row `petCrematory`, keeps the chain of custody in
  `+cremationCustody`, takes communal, partitioned and private pet cases in `+petCremationOrders`, serves partner vet
  clinics and funeral homes in `+vetPartnerPickups` and returns urns, keepsakes and remains in `+remainsReturn`, and
  reuses `+crematory` for authorizations, the retort schedule and the log.
- A working band, DJ or entertainment act (2026-12-13), new row `workingBand`, books gigs in `+gigBookings`, plans the
  music in `+setLists`, advances venues with its plot and riders in `+stageRiders`, splits each gig's money among
  members and subs in `+bandSplits`, tracks its gear in `+bandGear`, and reuses `+merchDrops`.
- A timeshare or vacation club (2026-12-13), new row `vacationClub`, sells ownership in `+timeshareSales`, keeps weeks
  and points in `+clubPoints`, books owners in `+ownerReservations`, bills fees in `+maintenanceFees` and trades weeks
  in `+clubExchanges`, and reuses `+frontDesk` for stays and `+associationCollections` for unpaid fees. `hotel` and
  `vacationRentalHost` cover none of points, owner bookings or fees.
- A modeling and talent agency (2026-12-13) was not added: `talentAgency` already covers it, with models in its roster,
  minors' work permits in `+talentRoster`, castings in `+castingSubmissions` and commission in `+talentBookings`.
- A hostel or small inn (2026-12-13) was not added: `bedAndBreakfast` already covers inns, guesthouses and hostels, and
  `hotel` covers small inns under 721110; beds by dorm are rooms with beds in `+frontDesk`.
- A short-term vacation rental manager (2026-12-13) was not added: `vacationRentalHost` in catalog-sectors-51-55.md
  covers it.
- A creator or influencer business (2026-12-13), new row `creatorBusiness`, sells sponsorships in `+brandDeals`, plans
  and measures content in `+creatorCalendar`, reconciles platform and affiliate income in `+creatorPayouts`, sells merch
  in `+merchDrops` and paying fans in `+fanMemberships`, and reuses `+mediaClearances` for licensed music and footage.
- A wedding and event venue (2026-12-13), new row `weddingVenue`, sells and holds dates in `+venueDateHolds`, prices
  packages and minimums in `+venuePackages`, runs the day in `+venueDayOf` and the bar in `+venueBarPackages`, and
  reuses `+catering`, `+cateringStaff`, `+eventVendors` for preferred vendors and `+restrictedSales`.
- A ghost or commissary kitchen (2026-12-13), new row `ghostKitchen`, runs its brands in `+virtualBrands`, reconciles
  and disputes delivery app money in `+deliveryPlatforms`, rents stations and storage in `+kitchenRentals` and keeps its
  members' permits in `+kitchenMembers`, with `+kitchenDisplay`, `+recipes`, `+offPremise`, `+restaurantOps` and
  `+foodSafety` reused.
- A food hall operator (2026-12-13), new row `foodHall`, places vendors in `+hallVendors`, settles shared point-of-sale
  sales and percentage rent in `+hallSalesSettlement`, keeps shared seating and back of house in `+hallCommons` and
  rotates pop-up chefs in `+hallPopups`, and reuses `+commercialLeasing`, `+restaurantOps` and `+restrictedSales` for
  its bar.
- A hunting and fishing outfitter (2026-12-13), new row `outfitter`, books trips and tag draws in `+guidedTrips`, keeps
  licences, federal permits and client days in `+guideLicensing`, records the harvest in `+harvestRecords`, runs camps
  and stock in `+huntCamps` and pays guides by the day in `+guideDayPay`, with `+playWaivers`, `+rentalCounter` and
  `+huntFishLicences` reused.
- A minor league or semi-pro team (2026-12-13), new row `minorLeagueTeam`, sells and proves sponsorships in
  `+teamSponsors`, sells outings in `+groupTicketSales`, keeps players, contracts and host families in `+playerRoster`
  and runs home games in `+gameDayOps`, with `+ticketing`, `+kitchenDisplay`, `+partyBookings`, `+seasonalStaff` and
  `+restrictedSales` reused.
- A linen and uniform supplier (2026-12-13), new row `linenSupply`, runs weekly routes to par in `+linenRoutes`, tracks
  each uniform by wearer in `+garmentTracking`, bills rental agreements in `+linenContracts` and runs the industrial
  laundry in `+linenPlant`, and reuses `+fleetCompliance` for route trucks.
- A dog trainer (2026-12-13), new row `dogTrainer` (`petGroomingBoarding` has no training apps), sells programs in
  `+trainingPrograms`, logs board-and-train stays in `+boardAndTrain` and handles aggression cases in `+behaviorCases`,
  with `+petCare`, `+classes`, `+petStays`, `+petIncidents`, `+petStaffPay`, `+petOwnerApp` and `+playWaivers` reused.
- An escape room (2026-12-13) gets no new row: `familyEntertainmentCenter` already covers it.
- A martial arts school (2026-12-13) reuses `+studentProgress` for belt ranks and testing, `+studioStaff` for
  instructor pay and background checks, `+gymMembers` for check-in, freezes and contract cancellations, and
  `+playWaivers` for waivers signed by parents, and adds PEOPLE and INV for staff and uniforms and gear.
- A caterer (2026-12-13) totals production and packs events in `+cateringProduction`, staffs events and shares the
  service charge in `+cateringStaff`, and books tastings in BOOK.
- A hair salon (2026-12-13) keeps licences, state board inspections and disinfection logs in `+salonStateBoard`;
  the rest stays as reviewed on 2026-12-12.
- A barbershop (2026-12-13) shares `+salonStateBoard` with the hair salon, adds INV for retail and SUBS for cut
  memberships, and takes walk-ins through BOOK's `walkIns` trait.
- A nail salon (2026-12-13) keeps its pedicure spa cleaning log and safety data sheets in `+salonStateBoard` and adds
  MKT; its commission and daily guarantees are `+salon`'s commission plans.
- A community association (2026-12-13) collects delinquent assessments in `+associationCollections`, answers resale
  and estoppel requests in `+associationResales`, elects its board in `+associationElections`, and adds BUY for
  vendor contracts and ASSET for common elements behind the reserve study.
- A membership association (2026-12-13) keeps member types and chapters in `+associationChapters`, continuing
  education and certification in `+memberCertifications`, the trade show and sponsors in `+conferenceExhibits`, and
  elections in `+associationElections`, and adds PEOPLE for its staff.
- A special district (2026-12-13) that runs a water system reuses the water utility's `+treatmentPlant`,
  `+waterQuality`, `+distributionMains` and `+leadServiceLines`, takes customer requests in `+serviceRequests` and
  state and federal funding in `+grants`; billing stays in `+meterBilling`.
- A music venue (2026-12-13) settles touring merchandise in `+venueMerch`, runs the bar's tip pools and labour in
  `+restaurantOps`, checks ages at the door in `+restrictedSales`, and adds CRM for agents and promoters, BUY for
  bar purchasing and LOG for incident reports.
- An amusement or water park (2026-12-13), new row `amusementPark`, sells season passes and dated tickets in
  `+seasonPasses`, inspects rides and tracks downtime in `+rideOps`, rotates and audits lifeguards in `+lifeguards`,
  handles lost children, first aid and complaints in `+parkGuestServices`, and hires and houses its season in
  `+seasonalStaff`, with `+ticketing`, `+gameCards`, `+partyBookings` and `+kitchenDisplay` reused.
- A ski resort (2026-12-13), new row `skiResort`, inspects and runs lifts in `+liftOps`, grooms, makes snow and
  publishes the snow report in `+slopeOps`, records accidents and sweeps in `+skiPatrol`, teaches in `+skiSchool`,
  and shares `+seasonPasses` and `+seasonalStaff` with the park, with rentals in `+rentalCounter` and lodging in
  `+frontDesk`.
- A casino (2026-12-13), new row `casino`, runs the cage and count room in `+casinoCage`, slots, tables and jackpots
  in `+gamingFloor`, player tracking, comps and self-exclusion in `+playerClub`, and Title 31 and commission records
  in `+casinoCompliance`.
- A movie theater (2026-12-13), new row `movieTheater`, books films and settles film rent in `+filmBooking`,
  programs screens in `+showtimes`, keeps content keys, projector checks and assistive devices in
  `+projectionBooth`, and sells tickets and concessions through `+ticketing`, `+kitchenDisplay` and POS.
- A zoo or aquarium (2026-12-13), new row `zooAquarium`, records keeper reports, diets and enrichment in
  `+zooHusbandry`, keeps specimens, transfers and permits in `+animalCollection`, monitors tanks in
  `+aquariumLifeSupport`, and drills dangerous animal protocols in `+keeperSafety`, with the museum's ticketing,
  fundraising, volunteers, grants and classes.
- A summer camp (2026-12-13), new row `summerCamp`, places campers in cabins in `+camperBunks`, runs activity periods
  and trips in `+campDays`, serves parents in `+campParentPortal`, keeps swim tests, incidents and staff checks in
  `+campSafety`, and reuses `+registration`, `+studentHealth` and `+seasonalStaff`.
- A parking operator (2026-12-13), new row `parkingOperator`, runs lots, rates and occupancy in `+parkingFacilities`,
  monthly parkers in `+parkingPermits`, citations and appeals in `+parkingEnforcement`, valet in `+valetStand`, and
  owner statements and audits in `+parkingOwnerReports`.
- An animal shelter or rescue (2026-12-13), new row `animalShelter`, takes in animals in `+shelterIntake`, keeps
  kennels and behaviour in `+shelterAnimals`, adopts out in `+petAdoptions`, places fosters in `+fosterNetwork`, and
  keeps shelter medicine and the controlled drug log in `+shelterMedical`, with the charity's fundraising, volunteers
  and grants.
- A cemetery (2026-12-13), new row `cemetery`, maps plots and deeds in `+cemeteryPlots`, schedules burials in
  `+interments`, keeps the endowment care fund in `+perpetualCare`, and installs markers in `+cemeteryMonuments`,
  sharing `+preneedTrust` and `+funeralMemorials` with the funeral home.
- A labor union local (2026-12-13), new row `laborUnion`, keeps members and dues checkoff in `+unionMembers`,
  grievances and arbitration in `+unionGrievances`, bargaining in `+contractBargaining`, and LM reports and officer
  elections in `+unionReporting`, with meetings in `+meetings`.
- A political campaign or committee (2026-12-13), new row `politicalCampaign`, takes contributions within limits in
  `+campaignContributions`, files with the FEC or state in `+campaignFinanceReports`, canvasses and phone banks in
  `+voterContact`, and runs election day in `+gotvOps`, with `+volunteers`.
- A talent agency or artist manager (2026-12-13), new row `talentAgency`, keeps clients and work permits in
  `+talentRoster`, submits to casting in `+castingSubmissions`, books and invoices in `+talentBookings`, and keeps
  the client trust account in `+talentTrust`.
- A climbing gym (2026-12-13), new row `climbingGym` (the gym row does not cover route setting or belay checks), sets
  routes in `+routeSetting`, tests belayers in `+belayChecks`, and inspects auto-belays, ropes and holds in
  `+wallSafety`, sharing the gym's members, classes and instructor pay and the play center's waivers and parties.
- A shoe, leather and watch repair shop (2026-12-13), new row `shoeWatchRepair` (deviceRepair covers electronics
  only), works the bench in `+shoeRepairBench`, services watches in `+watchService`, and disposes of items never
  picked up in `+unclaimedItems`, with intake and pickup in `+repairTicket`.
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
  `+studioStaff` for class and trainer pay; the gym adds equipment, lockers and the kids' club in `+gymFloor`.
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
