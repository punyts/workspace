# Catalog: support services, education, health care and social assistance

Status: research (2026-12-12).

This catalog covers the businesses of NAICS 56 (administrative and support, waste management and remediation), 61
(educational services) and 62 (health care and social assistance) that a sole proprietor, small or mid-size
organization runs and that canned apps can serve. Each row names the shared apps (codes from
[businesses.md](businesses.md)) and the industry apps (`+name`) it takes, the library subjects in `statenet/seed/4`
it uses, the models still missing, its regulated level from [business-blocks.md](../design/business-blocks.md)
("Regulated data") and a US establishment count. Counts are the 2024 annual average of private employer
establishments from the BLS Quarterly Census of Employment and Wages (QCEW) open data API, US total, ownership code 5;
they count worksites with payroll, not firms, and leave out nonemployer sole proprietors, which dominate lessons,
tutoring, cleaning and courses. Hospitals, universities and other enterprise-scale businesses are out of scope.

## Businesses

| id | business | NAICS | forms | apps | library subjects | missing models | level | US establishments | priority |
|---|---|---|---|---|---|---|---|---|---|
| cleaningService | house cleaning and janitorial (carpet and window variants) | 561720, 561740 | sole, LLC, S corp | FIN CRM PEOPLE BOOK FIELD WORK DOCS LOG INV +cleaningPlans +visitQuality +janitorialContracts +cleanerPay +specialtyCleans +cleaningSupplies | `business.customerRelationship`, `business.invoice`, `business.payment`, `business.workEffort`, `common.place`, `common.agreement` | fieldService (serviceLocation, recurringPlan, visit, crew, route), visitChecklist, tipPool, quote by home size | P0; P2 with in-house payroll | 83,174 + 6,954 | 1 |
| landscaping | landscaping and lawn care | 561730 | sole, LLC, S corp | FIN CRM PEOPLE FIELD WORK INV ASSET DOCS SUBS +chemicalApplications +estimating +maintenanceContracts +designBuild +snowRemoval +crewCosting +irrigationCare +propertyMeasure | `business.workEffort`, `business.project`, `business.inventory`, `common.asset`, `common.place`, `business.subscription` | fieldService, chemicalApplication, seasonal contract, snow event | P0; P2 with payroll; state applicator licence | 123,133 | 1 |
| pestControl | pest control | 561710 | sole, LLC, S corp | FIN CRM PEOPLE FIELD SUBS INV DOCS LOG +chemicalApplications +pestPrograms +termiteWork +ipmDevices +specialtyPest +pestSales +pestTechs | `business.subscription`, `business.inventory`, `common.agreement`, `common.place`, `business.workEffort` | fieldService, chemicalApplication, trap/bait station, termite bond (agreement subtype) | P0; P2 with payroll; FIFRA applicator records (40 CFR 171), state use records | 17,606 | 1 |
| poolService | pool and spa cleaning | 561790 | sole, LLC | FIN CRM PEOPLE FIELD SUBS INV LOG +chemicalApplications +waterChemistry +poolRoutes +poolEquipment +poolSeasons +commercialPools +poolTechs | `business.subscription`, `common.place`, `business.inventory`, `common.asset` | fieldService, waterReading (common.compliance reading), equipment on site | P0 | 20,997 (561790, all other building services; pool share unverified) | 2 |
| securityGuard | security guard and patrol company | 561612 | LLC, corp | FIN CRM PEOPLE FIELD DOCS LOG ASSET +guardTour +guardLicensing +guardShifts +postBilling | `business.humanResources`, `business.payroll`, `common.place`, `common.agreement`, `business.invoice` | shift, post, postOrder, checkpoint, tourScan, incidentReport, credential | P2: guard licences, background checks, I-9 | 17,262 | 2 |
| alarmCompany | Alarm installer and monitoring company: intrusion, fire and camera systems installed and monitored for a monthly fee | 561621 | LLC, S corp | FIN CRM SUBS FIELD DESK INV PEOPLE LOG +alarmMonitoring +fireInspections +alarmInstalls +alarmAccounts | `business.subscription`, `business.customerRelationship`, `common.asset`, `common.place`, `business.workEffort` | monitoredAccount, zone, signal, dispatchCall, alarmPermit, callList | P2 (premises access codes and call lists). State alarm licences, city false-alarm permits and fines (unverified detail) | 7,151 (CBP 2023 via aggregator) | 2 |
| staffingAgency | temporary staffing and placement | 561320, 561311 | LLC, corp | FIN CRM PEOPLE DOCS MAIL +staffing +tempOnboarding +tempPayBill | `business.customerRelationship`, `business.humanResources`, `business.payroll`, `business.workEffort`, `industry.professionalServices.rateCard` | jobOrder, candidate, submission, placement, assignment timesheet, bill/pay rate | P2: SSNs, I-9, FCRA background checks, E-Verify | 97,214 + 27,264 | 2 |
| callCenter | call center and telephone answering service | 561422, 561421 | LLC, corp | FIN CRM PEOPLE DESK MAIL SUBS +contactCenter +agentScheduling +outboundCampaigns +onCallSchedules | `business.support`, `common.communication`, `business.customerRelationship`, `business.subscription` | callRecord, campaign, script, disposition, qaScore, clientAccount | P1: TCPA, call recording consent; P4 for medical answering | 12,350 + 3,270 | 2 |
| collectionAgency | Collection agency: collects overdue consumer and business debts for creditors on contingency | 561440 | LLC, corp | FIN CRM PEOPLE DESK MAIL DOCS +contactCenter +debtCollection +collectionCompliance +creditReporting +legalCollections +collectorCommissions | `business.customerRelationship`, `business.payment`, `common.agreement`, `common.document` | placement, debtorAccount, contactAttempt, dispute, paymentPlan, remittance | P2 (debtor financial records). FDCPA and Regulation F contact rules, state collection licences (unverified detail) | 2,877 (CBP 2023 via aggregator) | 3 |
| contractPackager | Contract packager and kitter: packs, labels and assembles kits and displays for brands, with their materials | 561910 | LLC, S corp | FIN INV BUY CRM PEOPLE LOG +warehouseOps +productionPlanning +traceability +kitting | `business.inventory`, `business.product`, `business.order`, `business.shipment`, `manufacturing.productionRun` | client, clientMaterial, kitBom, packJob, unitCharge, labourStandard | P0; P2 payroll. FDA registration and lot records for food, drug and cosmetic packing (unverified per client) | 1,972 (CBP 2023 via aggregator) | 2 |
| travelAgency | travel agency and tour operator | 561510, 561520 | sole, LLC | FIN CRM DOCS MAIL MKT +travelBooking +groupTravel +tourDepartures +travellerProfiles +advisorCommissions | `industry.travel.reservation`, `industry.travel.fare`, `business.customerRelationship`, `business.invoice` | trip itinerary, supplierBooking, commission, traveller documents | P1: passport numbers sensitive, PCI, seller of travel registration (CA, FL, WA, HI) | 13,523 + 3,480 | 2 |
| eventPlanner | event and wedding planner | 561920 | sole, LLC | FIN CRM WORK DOCS BOOK MAIL PEOPLE INV +eventPlanning +registration +plannerProposals +eventVendors +eventDesign | `common.event`, `business.project`, `business.budget`, `common.agreement`, `business.procurement` | vendorBooking, runOfShow, guest, seatingTable | P0 | 8,006 (561920; planners also coded 812990, unverified) | 2 |
| wasteHauler | waste and recycling hauler (septic and portable toilet variant) | 562111, 562991 | LLC, corp | FIN CRM PEOPLE SUBS FIELD ASSET LOG +routeService +fleetCompliance +safety +rollOffs +haulerBilling +septicPumping | `business.subscription`, `common.asset`, `common.place`, `business.invoice`, `industry.travel.carrier` | container, stop, serviceEvent, weightTicket, disposalSite, driver file | P2: DOT driver files, drug and alcohol testing; state hauler permits | 10,929 + 4,547 | 2 |
| junkRemoval | junk removal and hauling | 562119, 562111 | sole, LLC | FIN CRM BOOK FIELD POS PEOPLE ASSET +dispatch +junkQuotes +junkDisposal | `business.customerRelationship`, `business.invoice`, `business.payment`, `common.place` | fieldService, loadSize quote, disposal ticket | P0 | 2,435 (562119; most junk removal unverified) | 1 |
| documentShredding | document shredding and destruction | 561990 | LLC, corp | FIN CRM SUBS FIELD DOCS LOG PEOPLE INV POS +routeService +shredCustody +shredCompliance +paperBales | `business.subscription`, `common.asset`, `common.document`, `common.agreement` | container, stop, chainOfCustody, certificateOfDestruction | P1: FACTA disposal rule, HIPAA BAAs with clients (unverified scope), NAID AAA certification | 21,903 (561990, all other support services; shredding share unverified) | 2 |
| privateSchool | private K-12 school | 611110 | nonprofit, religious, LLC | FIN SUBS CRM PEOPLE MAIL DOCS LOG +studentRecords +schoolAdmissions +schoolTuition +studentHealth +schoolDismissal +fundraising | `industry.education.student`, `industry.education.course`, `industry.education.enrolment`, `industry.education.grade`, `business.fundraising` | application, tuitionPlan, reportCard, immunizationRecord, pickupAuthorization | P2: minors, staff background checks, immunization records; FERPA only with federal funds; COPPA for under-13 users | 21,852 | 2 |
| tutoringCenter | tutoring, test prep and language school | 611691, 611630 | sole, LLC, franchise | FIN CRM PEOPLE BOOK SUBS MAIL +lessons +classes +studioTuition +studioStaff +learningPlans | `business.subscription`, `industry.education.student`, `industry.education.grade`, `business.customerRelationship` | lessonSeries, lessonPack, progressNote, assessment | P1: minors, COPPA when children log in | 11,451 + 2,074 | 1 |
| drivingSchool | driving school | 611692 | sole, LLC | FIN CRM PEOPLE BOOK ASSET DOCS LOG +lessons +courses +studioStaff +driverEdHours +dmvCertificates | `industry.education.student`, `common.asset`, `business.subscription`, `common.agreement` | lessonSeries, vehicle, permit record, behind-the-wheel log, DMV certificate | P1: learner permit numbers, state DMV and education department licensing | 2,781 | 2 |
| musicLessons | music, art and private lesson studio | 611610 | sole, LLC | FIN CRM BOOK SUBS POS MAIL PEOPLE +lessons +studioShows +studentProgress +studioTuition +studioStaff +rentals | `business.subscription`, `common.event`, `industry.education.student`, `business.payment` | lessonSeries, makeupCredit, lessonPack, recital | P1: minors | 16,080 (611610, fine arts schools incl. dance) | 1 |
| danceStudio | dance studio | 611610 | sole, LLC | FIN CRM SUBS POS DOCS MAIL PEOPLE BOOK INV +classes +registration +ticketing +studioShows +studentProgress +studioTuition +studioStaff | `business.subscription`, `common.event`, `industry.education.course`, `industry.education.enrolment` | classSession, classPack, checkIn, waiver, costume order, recital | P1: minors, waivers | in 611610 above | 1 |
| sportsInstruction | martial arts, swim and sports instruction | 611620 | sole, LLC, franchise | FIN CRM SUBS POS DOCS MAIL PEOPLE BOOK INV +classes +registration +studioShows +studentProgress +studioTuition +studioStaff | `business.subscription`, `industry.education.enrolment`, `industry.education.grade`, `common.membership` | classSession, checkIn, waiver, rank/level promotion | P1: minors, waivers, autorenewal law | 21,468 | 1 |
| vocationalSchool | coding bootcamp, trade, cosmetology or computer training school | 611519, 611420, 611511 | LLC, corp, nonprofit | FIN CRM PEOPLE SUBS DOCS MAIL +studentRecords +courses +financialAidPackaging +collegeCompliance +clockHours +careerPlacement | `industry.education.*` (all four), `business.subscription`, `common.agreement` | application, clockHours, tuitionPlan, placement outcome, certificate | P2: SSNs, FERPA with Title IV aid, state postsecondary authorization | 6,782 + 4,322 + 2,000 | 2 |
| onlineCourse | online course creator | 611699 | sole, LLC | FIN SHOP SUBS MKT MAIL CRM +courses +courseLaunches +courseCommunity | `business.product`, `business.order`, `business.subscription`, `business.marketing` | module, lesson, progress, quiz, certificate | P0; P1 with real customers; COPPA if aimed at under-13s | 12,243 (611699; fit unverified, mostly nonemployers) | 1 |
| childCare | daycare, preschool and after-school program | 624410 | sole (home daycare), LLC, nonprofit, religious | FIN SUBS CRM PEOPLE MAIL DOCS LOG +childCare +schoolAdmissions +studentHealth +childcareSubsidy +childcareLicensing +earlyLearning +cacfpMeals | `industry.education.student` (child, guardian), `industry.education.enrolment`, `business.subscription`, `business.humanResources` | checkIn with authorized pickup, ratio, dailyReport, mealRecord (CACFP), subsidy authorization, immunizationRecord | P2: minors, state child care licensing, CCDBG background checks, CACFP records | 78,926 | 2 |
| doctorOffice | primary care and specialist physician office | 621111 | PC/PLLC, LLC | FIN CRM PEOPLE BOOK LOG DOCS INV +patientChart +claimsBilling +patientPortal +prescribing +ordersReferrals +careQuality +telehealth +practiceCompliance | `industry.healthcare.*` (all four), `business.invoice`, `business.payment` | coverage, eligibilityCheck, clinical (condition, medicationRequest, observation), charge, remittance | P4: HIPAA, EPCS, CLIA waiver, Medicare/Medicaid billing | 224,051 | 3 |
| dentalOffice | general dental office | 621210 | PC/PLLC, DSO-owned | FIN CRM PEOPLE BOOK LOG DOCS INV SUBS +patientChart +dentalChart +claimsBilling +patientPortal +prescribing +practiceCompliance | `industry.healthcare.*`, `business.invoice`, `business.payment` | toothCondition, perioReading, treatmentPhase, recall, dentalClaim (837D), image | P4: HIPAA, state dental board, radiograph retention | 136,040 (incl. specialists) | 3 |
| orthodontist | orthodontic practice | 621210 | PC/PLLC | FIN CRM PEOPLE BOOK DOCS +patientChart +dentalChart +orthoTreatment +claimsBilling +patientPortal +practiceCompliance | `industry.healthcare.*`, `business.payment`, `common.agreement` | treatmentContract with payment plan, appliance, adjustment visit | P4: HIPAA, minors | in 621210 (count unverified) | 3 |
| optometrist | optometry office with optical shop | 621320 | PC/PLLC, LLC | FIN CRM PEOPLE BOOK POS INV +patientChart +eyeCare +claimsBilling +patientPortal +prescribing +ordersReferrals +practiceCompliance | `industry.healthcare.*`, `business.product`, `business.inventory`, `industry.retail.pointOfSale` | eyeExam (refraction), prescription, opticalOrder, vision plan coverage | P4: HIPAA, vision plan billing, FTC Eyeglass and Contact Lens Rules | 21,438 | 3 |
| chiropractor | chiropractic office | 621310 | sole, PC/PLLC | FIN CRM BOOK SUBS DOCS +patientChart +claimsBilling +patientPortal +ordersReferrals +practiceCompliance | `industry.healthcare.patient`, `industry.healthcare.encounter`, `industry.healthcare.carePlan`, `business.subscription` | soapNote, visit plan, care package, coverage | P4: HIPAA, Medicare documentation (cash practices may not be covered entities, unverified) | 39,387 | 3 |
| therapyPractice | physical, occupational and speech therapy practice | 621340 | PC/PLLC, LLC | FIN CRM PEOPLE BOOK DOCS +patientChart +claimsBilling +patientPortal +ordersReferrals +telehealth +practiceCompliance | `industry.healthcare.*`, `business.humanResources` | plan of care with certification, functional outcome, home exercise program, school contract (speech) | P4: HIPAA, Medicare therapy rules; FERPA for school-contracted speech work | 51,724 | 3 |
| mentalHealthPractice | counseling, psychology and psychiatry practice | 621330, 621112 | sole, PC/PLLC, group | FIN CRM BOOK DOCS MAIL +patientChart +claimsBilling +patientPortal +prescribing +telehealth +practiceCompliance | `industry.healthcare.patient`, `industry.healthcare.encounter`, `industry.healthcare.carePlan`, `industry.healthcare.claim` | psychotherapyNote (separate under HIPAA), assessment score, telehealth session, superbill | P4: HIPAA psychotherapy notes, 42 CFR Part 2 where SUD is treated, state minor-consent rules | 46,404 + 15,789 | 3 |
| substanceUseTreatment | outpatient and residential substance use treatment | 621420, 623220 | nonprofit, LLC | FIN CRM PEOPLE BOOK DOCS LOG +patientChart +claimsBilling +caseManagement +residentCare +prescribing +telehealth +practiceCompliance | `industry.healthcare.*`, `industry.publicSector.caseManagement`, `common.agreement` | Part 2 consent, drug screen, level of care (ASAM), dosing record (OTP) | P4: 42 CFR Part 2, HIPAA, DEA for opioid treatment programs, state licensing | 17,556 + 10,166 | 3 |
| urgentCare | urgent care clinic | 621493, 621111 | LLC, PC | FIN CRM PEOPLE BOOK INV LOG +patientChart +claimsBilling +patientPortal +prescribing +ordersReferrals +telehealth +practiceCompliance | `industry.healthcare.*`, `business.inventory` | walk-in queue, triage, coverage, occupational medicine employer account | P4: HIPAA, CLIA, EMTALA does not apply (unverified for all states) | 9,130 (621493; many coded 621111, unverified) | 3 |
| medicalLab | clinical and reference laboratory | 621511 | LLC, corp | FIN CRM PEOPLE INV ASSET LOG DOCS +clinicalLab +claimsBilling +practiceCompliance +labAccreditation +labClients | `industry.healthcare.patient`, `industry.healthcare.claim`, `science.sample`, `science.assay`, `science.instrument` | testOrder, specimen, result, qcRun, correctedReport | P4 (and P3): CLIA, CAP, HIPAA | 21,784 | 3 |
| ambulance | ambulance and medical transport | 621910 | LLC, nonprofit, municipal | FIN PEOPLE ASSET INV LOG FIELD +emsRun +claimsBilling +practiceCompliance +emsCrew +emsDrugBoxes +emsQuality +emsBilling | `industry.healthcare.patient`, `industry.healthcare.encounter`, `common.asset`, `industry.travel.carrier` | run, patientCareReport (NEMSIS), crew credential, vehicle check, physician certification statement | P4: HIPAA, NEMSIS state reporting, Medicare ambulance fee schedule | 5,820 | 3 |
| homeHealth | home health agency | 621610 | LLC, nonprofit | FIN PEOPLE FIELD LOG DOCS +homeCare +patientChart +claimsBilling | `industry.healthcare.*`, `business.humanResources`, `business.payroll` | visit with EVV, OASIS assessment, plan of care (485), episode | P4: HIPAA, Medicare CoPs, OASIS, EVV | 51,628 (incl. home hospice) | 3 |
| hospice | hospice | 621610, 623110 | nonprofit, LLC | FIN PEOPLE FIELD LOG DOCS +homeCare +patientChart +claimsBilling +volunteers | `industry.healthcare.*`, `business.fundraising` | benefit period, interdisciplinary team meeting, bereavement contact, level of care | P4: HIPAA, Medicare hospice CoPs (42 CFR 418) | in 621610 (Medicare hospice count unverified) | 3 |
| assistedLiving | assisted living and memory care | 623312 | LLC, nonprofit | FIN CRM PEOPLE INV LOG DOCS +residentCare +caregiverCompliance +seniorLivingSales +careLevels +residentLife +seniorLivingCompliance | `industry.healthcare.patient`, `industry.healthcare.carePlan`, `industry.realEstate.lease`, `industry.hospitality.room` | resident, bed, admission, medicationAdministration (eMAR), ADL record, incident, service level charge | P4: state licensing, health records (HIPAA where billing electronically, unverified) | 21,802 | 3 |
| nursingHome | skilled nursing facility | 623110 | LLC, nonprofit, corp | FIN PEOPLE INV LOG DOCS +residentCare +patientChart +claimsBilling | `industry.healthcare.*`, `industry.hospitality.room` | MDS assessment, eMAR, bed, census, staffing ratio | P4: HIPAA, CMS requirements, MDS, PBJ staffing reports | 20,113 | 3 |
| medSpa | medical spa | 812199, 621111 | LLC, PC (state corporate practice rules) | FIN CRM PEOPLE BOOK POS INV SUBS DOCS +patientChart +spaIntake +spaPackages +spaTherapists +aestheticTreatments +medSpaSupervision | `business.subscription`, `industry.retail.pointOfSale`, `business.inventory`, `industry.healthcare.patient` | treatment record, before/after photo, injectable lot, good-faith exam, appointment | P4: medical board supervision, health data (state law; HIPAA if billing insurance) | 31,986 (812199; med spa share unverified) | 3 |
| seniorHomeCare | non-medical senior home care | 624120 | sole, LLC, franchise | FIN CRM PEOPLE FIELD DOCS LOG +homeCare +homeCareIntake +homeCareBilling +caregiverPay +caregiverCompliance | `business.humanResources`, `business.payroll`, `industry.healthcare.carePlan`, `common.place` | visit with EVV, care task, caregiver match, credential | P2 private pay; P4 when billing Medicaid (EVV, HIPAA) | 1,019,682 (624120; inflated by households in consumer-directed programs, agency count unverified) | 2 |
| adultDayCare | adult day services center | 624120 | nonprofit, LLC | FIN CRM PEOPLE LOG DOCS +residentCare +caseManagement +homeCareBilling +caregiverCompliance +residentLife +cacfpMeals +dayCenterTransport | `industry.healthcare.carePlan`, `industry.education.enrolment` (attendance pattern), `business.invoice` | participant attendance, transport run, medication record, Medicaid waiver authorization | P4: Medicaid waivers, health records, state licensing | in 624120 (count unverified) | 3 |
| foodBank | food bank and food pantry | 624210 | nonprofit | FIN PEOPLE INV ASSET CRM DOCS MAIL +foodDistribution +volunteers +fundraising +grants +partnerAgencies +tefapCompliance +foodRescue | `business.inventory`, `business.fundraising`, `business.accounting` (fund), `common.party` | donationReceipt by weight, partnerAgency, agencyOrder, clientVisit, TEFAP record | P1: client records, USDA TEFAP rules | 4,113 | 2 |
| homelessShelter | homeless and domestic violence shelter | 624221 | nonprofit | FIN PEOPLE DOCS LOG +caseManagement +volunteers +fundraising | `industry.publicSector.caseManagement`, `industry.healthcare.carePlan`, `business.fundraising`, `common.place` | bed, stay, intake assessment, HMIS export, grant | P2: HUD HMIS privacy standards, VAWA confidentiality (comparable database for DV) | 4,279 | 2 |
| socialServices | family and individual social services nonprofit | 624190, 624110 | nonprofit | FIN PEOPLE DOCS MAIL +caseManagement +volunteers +fundraising | `industry.publicSector.caseManagement`, `industry.healthcare.carePlan`, `business.fundraising`, `business.budget` | intake, eligibility, referral, service record, outcome, grant | P2: special-category data, minors; P4 if clinical services or Part 2 | 44,932 + 14,156 | 2 |
| ambulatorySurgery | ambulatory surgery center: same-day surgery, endoscopy and pain procedures | 621493 | LLC, physician partnership, hospital joint venture | FIN CRM PEOPLE BOOK INV BUY LOG DOCS ASSET +patientChart +claimsBilling +ordersReferrals +practiceCompliance +surgeryCases +periopRecords +sterileProcessing +ascAccreditation | `industry.healthcare.*`, `business.inventory`, `business.procurement`, `common.asset`, `common.compliance` | surgicalCase, blockTime, periopRecord, implantLog, sterilizerLoad, privilegeGrant | P4: HIPAA, Medicare Conditions for Coverage (42 CFR 416), state ASC licence, AAAHC or Joint Commission accreditation | in 621493 with urgent care (about 6,000 Medicare-certified ASCs, unverified) | 3 |
| imagingCenter | outpatient imaging center: MRI, CT, X-ray, ultrasound and mammography | 621512 | LLC, radiology group, joint venture | FIN CRM PEOPLE BOOK LOG DOCS ASSET +patientChart +claimsBilling +ordersReferrals +patientPortal +practiceCompliance +imagingOrders +readingWorklist +modalityQuality +breastImaging | `industry.healthcare.*`, `common.asset`, `science.instrument`, `common.compliance` | imagingOrder, priorAuthorization, imagingStudy, radiologyReport, doseRecord, mammographyResult | P4: HIPAA, MQSA for mammography, ACR accreditation to bill advanced imaging, state radiation control | unverified (621512) | 3 |
| dialysisCenter | outpatient dialysis center: in-center hemodialysis and home dialysis training | 621492 | LLC, corp, nonprofit | FIN PEOPLE BOOK INV BUY LOG DOCS ASSET +patientChart +claimsBilling +practiceCompliance +dialysisTreatments +dialysisWater +esrdReporting +dialysisCareTeam | `industry.healthcare.*`, `business.inventory`, `common.asset`, `science.measurement` | chairShift, treatmentRunSheet, waterTest, machineDisinfection, adequacyResult, esrdSubmission | P4: HIPAA, Medicare ESRD Conditions for Coverage (42 CFR 494), EQRS reporting, ESRD quality incentive program | unverified (621492; about 7,500 Medicare-certified facilities, unverified) | 3 |
| hearingClinic | audiology and hearing aid clinic: hearing tests, hearing aid fitting, sales and repair | 621340, 456199 | sole, LLC, PC | FIN CRM BOOK POS INV DOCS MAIL SUBS +patientChart +claimsBilling +patientPortal +practiceCompliance +audiograms +hearingAidFittings +hearingAidCare | `industry.healthcare.*`, `business.inventory`, `industry.retail.pointOfSale`, `business.appointment`, `common.asset` | audiogram, hearingAidOrder, fittingSession, trialPeriod, hearingDevice, deviceRepair | P4: HIPAA, state audiologist and hearing aid dispenser licences, FDA over-the-counter hearing aid rule, state trial-period refund laws | unverified (audiologists in 621340, dispensers in 456199) | 2 |
| plasmaCenter | plasma and blood donation center: paid source plasma or volunteer blood collection | 621991 | corp, nonprofit (blood) | FIN PEOPLE BOOK INV LOG DOCS ASSET MKT +donorScreening +donationFloor +donorCompensation +plasmaUnits | `industry.healthcare.patient` (donor), `business.inventory`, `common.asset`, `common.compliance`, `science.sample` | donor, donorEligibility, deferral, donation, adverseReaction, plasmaUnit, donorPayment | P4: FDA 21 CFR 600–640 and 606 records, CLIA for donor testing, PPTA standards; HIPAA coverage unverified | unverified (621991, blood and organ banks; about 1,200 plasma centers, unverified) | 3 |
| privateCollege | small private college: liberal arts, religious or career college granting degrees | 611310 | nonprofit, for-profit corp | FIN CRM PEOPLE SUBS MAIL DOCS LOG INV +studentRecords +fundraising +courses +collegeAdmissions +financialAidPackaging +courseRegistration +campusHousing +collegeCompliance | `industry.education.*` (all four), `business.fundraising`, `business.subscription`, `industry.hospitality.room`, `common.agreement` | collegeApplication, isirRecord, aidPackage, courseSection, degreeAudit, housingAssignment, cleryIncident | P2: FERPA, Title IV aid rules with GLBA safeguards, Clery Act, Title IX, state authorization and accreditation | unverified (611310 includes universities) | 3 |
| flightSchool | flight school: private, instrument and commercial pilot training under Part 61 or Part 141 | 611512 | LLC, S corp | FIN CRM BOOK ASSET PEOPLE DOCS LOG SUBS +aircraftShop +flightTraining +aircraftScheduling +pilotRecords | `industry.education.*`, `common.asset`, `common.compliance`, `business.appointment` | trainingSyllabus, lessonGrade, stageCheck, endorsement, aircraftBooking, hobbsReading, studentPilotFile | P2: TSA flight training security program (citizenship checks), FAA Part 61 and 141 records, pilot medicals | unverified (611512) | 2 |
| privateInvestigator | private investigator: surveillance, background, insurance and legal investigations | 561611 | sole, LLC | FIN CRM DOCS MAIL PEOPLE ASSET +investigationCases +surveillanceLogs +investigatorReports +investigatorLicensing | `common.document`, `common.media`, `common.agreement`, `business.workEffort`, `common.compliance` | investigationCase, investigationSubject, surveillanceLog, evidenceItem, dataSearch, piLicence | P2: subject records, GLBA and DPPA permissible purpose for data searches, FCRA for employment checks, state PI licences | 5,780 | 2 |
| locksmith | locksmith: lockouts, rekeying, master key systems, safes and car keys | 561622 | sole, LLC | FIN CRM BOOK FIELD POS INV PEOPLE ASSET +dispatch +lockoutCalls +keySystems +autoKeys | `business.fieldService`, `business.inventory`, `industry.retail.pointOfSale`, `common.place` | lockoutCall, ownershipCheck, keySystem, keyIssue, transponderJob | P1: proof of ownership before entry; key codes and master key records sensitive; state locksmith licences in some states (list unverified) | 4,274 | 2 |
| peoProvider | professional employer organization and payroll provider: co-employs client staff and runs their payroll, benefits and workers' compensation | 561330, 541214 | corp, LLC | FIN CRM PEOPLE DOCS MAIL DESK +clientPayroll +coEmployment +peoBenefits +workersCompPrograms +peoInvoicing +peoCompliance | `business.payroll`, `business.humanResources`, `business.invoice`, `industry.insurance.policy`, `common.agreement`, `common.compliance` | clientServiceAgreement, worksiteEmployee, benefitEnrolment, wcClassCode, peoInvoice, peoRegistration | P2: SSNs, bank accounts, benefit enrolments (HIPAA for the health plan), IRS certified PEO status, state PEO licences | unverified (561330; payroll bureaus in 541214 also sit with bookkeepingTaxFirm) | 2 |
| scrapYard | recycling center and scrap metal yard: buys scrap and recyclables by weight, sorts, bales and sells to mills | 423930, 562920 | sole, LLC, S corp | FIN CRM PEOPLE INV POS ASSET LOG +scaleTickets +scrapPurchases +scrapPricing +scrapSales +recyclingCompliance | `business.inventory`, `industry.retail.pointOfSale`, `common.asset`, `business.order`, `business.pricing`, `common.compliance` | scrapTicket, sellerIdentity, gradePrice, outboundLoad, millSettlement, redemptionClaim | P2: seller ID, photos and thumbprints under state scrap metal laws, catalytic converter rules; stormwater permits | unverified (423930 and 562920) | 2 |
| auctionHouse | auction house and auctioneer: estate, equipment, art and online auctions on consignment | 561990 | sole, LLC | FIN CRM POS SHOP MAIL DOCS PEOPLE INV +auctionConsignments +auctionCatalog +auctionBidding +auctionSettlement | `business.order`, `business.product`, `common.agreement`, `common.media`, `business.payment` | consignment, auctionLot, auctionSale, bidderRegistration, bid, consignorSettlement | P1: auctioneer licences in many states, consignor proceeds in escrow, sales tax on buyer's premium, card data through POS | in 561990 (auction share unverified) | 2 |
| treeService | tree service and arborist: pruning, removals, stump grinding and plant health care | 561730 | sole, LLC, S corp | FIN CRM PEOPLE FIELD WORK ASSET DOCS INV SUBS +estimating +crewCosting +chemicalApplications +treeAssessments +treeRemovals +plantHealthCare | `business.fieldService`, `common.place`, `common.asset`, `business.workEffort`, `common.compliance` | treeRecord, riskAssessment, removalPlan, craneLift, utilityClearance, phcProgram | P1: OSHA tree care and crane rules, ISA arborist certification, state applicator licence for plant health care, town removal permits | in 561730 with landscaping (tree share unverified) | 2 |
| handymanService | handyman service: small repairs and odd jobs by the hour or from a flat-rate menu, punch lists for home sellers, landlords and property managers | 236118, 238990 | sole, LLC, franchise | FIN CRM BOOK FIELD WORK INV POS PEOPLE DOCS +pricebook +renovationCompliance +handymanJobs +punchListJobs +handymanBilling +handymanScope +propertyManagerWork | `business.fieldService`, `business.workEffort`, `business.invoice`, `business.payment`, `common.place`, `common.media` | handymanJob, punchListItem, timeEntry, materialsRun, workOrderLimit, scopeCheck | P1: state contractor licence limits by job value, permits, EPA RRP in pre-1978 homes | unverified (mostly nonemployers; 236118 and 238990 also count other trades) | 1 |
| coachingPractice | coaching practice: life, business, career and executive coaching sold as session packages, with assessments and group programs | 611699, 812990 | sole, LLC | FIN CRM BOOK SUBS DOCS MAIL MKT +courseCommunity +coachingPackages +coachingSessions +coachingAssessments +sponsoredCoaching +coachCredentials | `business.subscription`, `business.customerRelationship`, `business.appointment`, `common.agreement`, `business.invoice` | coachingPackage, coachingSession, coachingGoal, assessmentLicence, sponsorEngagement, coachingHoursLog | P1: confidential session notes; coaching is unlicensed (ICF credentials are voluntary) | in 611699 above (mostly nonemployers, unverified) | 2 |
| acupunctureClinic | acupuncture and massage therapy clinic: acupuncture, herbal medicine and clinical massage, paid by insurance, auto and workers' compensation claims, HSA and FSA cards or cash | 621399 | sole, PC/PLLC, LLC | FIN CRM BOOK SUBS POS INV DOCS MAIL PEOPLE +patientChart +claimsBilling +patientPortal +practiceCompliance +spaTherapists +acupunctureTreatments +herbalDispensary +clinicalMassage +superbillsHsa | `industry.healthcare.patient`, `industry.healthcare.encounter`, `industry.healthcare.claim`, `business.inventory`, `business.subscription` | tcmAssessment, pointPrescription, herbalFormula, massagePrescription, injuryCase, superbill | P4: HIPAA when billing insurance; state acupuncture and massage licences, clean needle technique | 39,156 (621399, all other health practitioners; the acupuncture and massage share unverified) | 2 |
| birthCenter | birth center and midwifery practice: prenatal care, births at the center or at home, and newborn and postpartum care by certified and licensed midwives | 621498, 621399 | LLC, nonprofit, PC/PLLC, sole (home birth midwife) | FIN CRM PEOPLE BOOK INV LOG DOCS ASSET +patientChart +claimsBilling +patientPortal +practiceCompliance +ordersReferrals +prescribing +prenatalCare +laborBirth +newbornCare +birthTransfers +maternityPackages | `industry.healthcare.*`, `business.inventory`, `common.asset`, `common.agreement` | prenatalVisit, riskScreen, laborRecord, birthRecord, newbornExam, transferOfCare, globalPackage | P4: HIPAA, state birth center licensing and midwifery boards, birth registration with vital records, CABC accreditation | unverified (621498 counts all other outpatient centers; AABC cites about 400 birth centers, unverified) | 3 |
| fertilityClinic | fertility clinic: IUI and IVF cycles, an embryology and andrology lab, cryostorage of eggs, sperm and embryos, egg and sperm donors and gestational carriers | 621410, 621111 | PC/PLLC, LLC, clinic network | FIN CRM PEOPLE BOOK INV BUY LOG DOCS ASSET +patientChart +claimsBilling +patientPortal +practiceCompliance +ordersReferrals +prescribing +telehealth +labAccreditation +ivfCycles +embryologyLab +cryoStorage +thirdPartyReproduction +fertilityFinancing +artReporting | `industry.healthcare.*`, `science.sample`, `science.instrument`, `common.asset`, `common.agreement`, `business.inventory` | treatmentCycle, follicleScan, oocyte, embryo, cryoSpecimen, tankPosition, donorEligibility, carrierAgreement, cycleReport | P4 (sensitive): HIPAA, FDA 21 CFR 1271 donor eligibility, CDC and SART cycle reporting, CLIA and CAP lab accreditation | unverified (about 450 clinics report cycles to CDC, unverified; 621410 is mostly family planning) | 3 |
| homeOrganizer | home organizer and home stager: decluttering and organizing by the hour or project, moves and downsizing, and furnished staging of homes for sale | 812990, 561990 | sole, LLC | FIN CRM BOOK WORK INV ASSET DOCS PEOPLE MKT +organizingProjects +declutterOutflow +stagingInventory +stagingContracts | `business.workEffort`, `business.customerRelationship`, `business.invoice`, `common.asset`, `common.media`, `common.agreement` | organizingAssessment, roomPlan, outflowItem, stagingPiece, stagingContract, destage | P0 | unverified (812990 and 561990 count many other services) | 2 |
| executiveSearch | executive search firm: retained searches for senior hires, a position specification, research into target companies, a candidate slate presented to the client, and the fee paid as retainers in thirds | 561312 | sole, LLC, partnership, S corp | FIN CRM PEOPLE DOCS MAIL +billableExpenses +searchMandates +searchResearch +candidateSlates +offLimitsLists +searchFees | `business.customerRelationship`, `industry.professionalServices.engagement`, `common.party`, `common.agreement`, `business.invoice` | searchMandate, positionSpec, targetCompany, prospect, slateCandidate, offLimitsEntry, retainerInstallment | P1: candidate records, FCRA for background and reference checks run by a third party, state employment agency licences in a few states (list unverified) | unverified (561312) | 2 |
| creditCounseling | credit counseling and debt management agency: budget and credit counseling, debt management plans with creditor concessions, monthly disbursements to creditors, bankruptcy counseling certificates and HUD housing counseling | 812990, 541990 | nonprofit, LLC (in states that allow it) | FIN CRM PEOPLE BOOK DOCS MAIL +grants +fundraising +budgetCounseling +debtManagementPlans +dmpDisbursements +housingCounseling +counselorCertification | `business.customerRelationship`, `business.payment`, `industry.finance.account`, `common.agreement`, `common.consent`, `common.compliance` | counselingSession, clientBudget, debtManagementPlan, creditorProposal, clientDeposit, creditorDisbursement, housingCounselingCase, counselorCertificate | P2: client financial records and credit reports (GLBA, FCRA permissible purpose); state debt management licences and trust account rules, EOUST approval for bankruptcy certificates, HUD housing counseling program rules and 9902 reporting (detail unverified) | unverified (812990 counts many other services) | 2 |
| bailBonds | bail bond agency: bonds written for defendants for a premium, collateral and indemnitors, check-ins and court dates, forfeitures with recovery agents, under a surety's powers and a state bail licence | 812990 | sole, LLC, S corp | FIN CRM PEOPLE DOCS MAIL ASSET +bondWriting +bondCollateral +defendantCheckIns +bondForfeitures +suretyPowers | `business.customerRelationship`, `business.payment`, `common.agreement`, `common.asset`, `common.event`, `common.compliance` | bailBond, defendant, indemnitor, collateralItem, checkIn, courtDate, forfeiture, recoveryAssignment, suretyPower | P2: defendant and indemnitor identity and financial records; state bail agent licences and premium rules, recovery agent rules by state, some states ban commercial bail (list unverified) | unverified (812990 counts many other services) | 3 |
| recordsStorage | records storage center: client boxes stored by barcode and shelf, retrievals and refiles with delivery, scanning on demand, retention schedules, and destruction at the end of retention | 493190, 561990 | LLC, corp | FIN CRM SUBS FIELD DOCS LOG PEOPLE ASSET +routeService +shredCustody +shredCompliance +recordsBoxes +boxRetrievals +recordsRetention +recordsBilling | `common.asset`, `common.place`, `common.document`, `business.subscription`, `business.invoice`, `common.agreement` | recordsBox, shelfLocation, boxIndex, retrievalRequest, retentionSeries, legalHold, destructionAuthorization, activityFee | P1: client records held in custody, HIPAA BAAs with medical clients (unverified scope), NAID AAA certification for destruction | unverified (493190 counts other warehousing; records share unverified) | 2 |
| septicService | Septic pumping, inspection and installation | 562991 | soleProprietor smallBusiness | FIN CRM BOOK FIELD DOCS +septicRoutes | `common.place`, `business.workEffort` | septicSystem, septicInspection | P0 | not looked up | 2 |
| portableToilets | Portable toilet rental | 562991 | smallBusiness | FIN CRM FIELD ASSET LOG +unitRentals | `common.asset`, `common.place` | unitPlacement, eventOrder | P0 | not looked up | 3 |
| snowRemoval | Snow plowing and removal | 561730 | soleProprietor smallBusiness | FIN CRM FIELD SUBS PEOPLE +snowEvents | `common.place`, `business.workEffort` | stormEvent, siteVisit | P0 | not looked up | 2 |
| windowCleaning | Window cleaning | 561790 | soleProprietor smallBusiness | FIN CRM BOOK FIELD SUBS +windowJobs | `business.pricing` | paneCount | P0 | not looked up | 3 |
| carpetCleaning | Carpet and upholstery cleaning | 561740 | soleProprietor smallBusiness | FIN CRM BOOK FIELD SUBS +carpetJobs | `business.pricing` | roomArea | P0 | not looked up | 3 |
| chimneySweep | Chimney sweep and inspector | 561790 | soleProprietor | FIN CRM BOOK FIELD +chimneyInspections | `common.document` | chimney, chimneyInspection | P0 | not looked up | 3 |
| eventStaffing | Event staffing agency | 561320 | smallBusiness | FIN CRM PEOPLE DOCS +eventShifts | `business.humanResources`, `common.event` | eventShift | P2 | not looked up | 3 |
| tourOperator | Tour operator | 561520 | smallBusiness | FIN CRM PEOPLE DOCS BOOK MKT +tours | `common.event`, `business.appointment` | departure, supplierBooking | P0 | not looked up | 2 |
| charterSchool | Charter school | 611110 | nonProfit | FIN CRM PEOPLE DOCS MAIL +registration +charterEnrolment | `industry.education.student`, `industry.education.enrolment` | lotteryApplication, seat | P2 | not looked up | 2 |
| languageSchool | Language school | 611630 | smallBusiness | FIN CRM DOCS SUBS +classes +registration +languageLevels | `industry.education.student`, `industry.education.course` | placement, levelProgress | P1 | not looked up | 3 |
| testPrepCenter | Test prep center | 611691 | soleProprietor smallBusiness | FIN CRM BOOK DOCS SUBS +testPrep | `industry.education.student` | practiceTest, hourPackage | P1 | not looked up | 3 |
| swimSchool | Swim school | 611620 | smallBusiness | FIN POS CRM PEOPLE BOOK SUBS +classes +swimLessons | `industry.education.student`, `business.subscription` | swimSkill, makeUpCredit | P1 | not looked up | 2 |
| codingBootcamp | Coding bootcamp | 611519 | smallBusiness | FIN CRM PEOPLE DOCS SUBS +classes +registration +bootcamp | `industry.education.student` | cohort, outcome | P1 | not looked up | 3 |
| physicalTherapy | Physical therapy clinic | 621340 | smallBusiness | FIN CRM PEOPLE BOOK DOCS +rehabTherapy | `industry.healthcare.patient`, `industry.healthcare.encounter` | planOfCare, exerciseSet, timedUnit | P3 | not looked up | 1 |
| podiatryPractice | Podiatry practice | 621391 | smallBusiness | FIN CRM PEOPLE BOOK DOCS +footCare | `industry.healthcare.patient`, `industry.healthcare.encounter` | footExam | P3 | not looked up | 2 |
| dermatologyPractice | Dermatology practice | 621111 | smallBusiness | FIN CRM PEOPLE BOOK DOCS +skinChecks | `industry.healthcare.patient`, `industry.healthcare.encounter` | lesion, biopsy | P3 | not looked up | 1 |
| occupationalHealth | Occupational health clinic | 621999 | smallBusiness | FIN CRM PEOPLE BOOK DOCS +employerServices | `industry.healthcare.patient`, `common.party` | dotExam, drugTest, employerAccount | P3 | not looked up | 2 |
| sleepCenter | Sleep center | 621512 | smallBusiness | FIN CRM PEOPLE BOOK DOCS +sleepStudies | `industry.healthcare.patient`, `industry.healthcare.encounter` | sleepStudy, cpapUsage | P3 | not looked up | 3 |
| speechTherapy | Speech and language therapy practice | 621340 | soleProprietor smallBusiness | FIN CRM BOOK DOCS +speechSessions | `industry.healthcare.patient`, `industry.healthcare.encounter` | goal, trial | P3 | not looked up | 2 |
| abaProvider | Applied behaviour analysis provider | 621330 | smallBusiness | FIN CRM PEOPLE BOOK DOCS +abaSessions | `industry.healthcare.patient`, `industry.healthcare.encounter` | target, trial, authorization | P3 | not looked up | 2 |
| mobilePhlebotomy | Mobile phlebotomy | 621511 | soleProprietor smallBusiness | FIN CRM BOOK FIELD DOCS +mobileDraws | `industry.healthcare.patient` | drawOrder, tube | P3 | not looked up | 3 |
| oralSurgery | Oral surgery practice | 621210 | smallBusiness | FIN INV CRM PEOPLE BOOK DOCS +oralSurgeryCases | `industry.healthcare.patient`, `industry.healthcare.encounter` | implant, sedation | P3 | not looked up | 2 |
| groupHome | Group home for adults with disabilities | 623210 | nonProfit smallBusiness | FIN CRM PEOPLE DOCS LOG +residentialSupports | `industry.healthcare.patient`, `business.humanResources` | supportPlan, fireDrill | P3 | not looked up | 2 |
| prostheticsClinic | Orthotics and prosthetics clinic | 621399 | smallBusiness | FIN INV CRM BOOK DOCS +orthoticsProsthetics | `industry.healthcare.patient`, `industry.healthcare.encounter` | limbMeasurement, device | P3 | not looked up | 3 |
| refractiveSurgery | Laser eye surgery center | 621493 | smallBusiness | FIN CRM PEOPLE BOOK DOCS +refractiveCases | `industry.healthcare.patient`, `industry.healthcare.encounter` | eyeMeasurement, procedure | P3 | not looked up | 3 |
| schoolDistrict | Small school district | 611110 | government | FIN BUY PEOPLE DOCS MAIL ASSET +registration +districtOps | `industry.education.student`, `business.humanResources` | busRoute, substituteRequest | P2 | not looked up | 3 |
| pressureWashing | Pressure washing | 561790 | soleProprietor | FIN CRM BOOK FIELD +washJobs | `business.pricing` | surface | P0 | not looked up | 3 |
| hoodCleaning | Kitchen exhaust hood cleaning | 561790 | smallBusiness | FIN CRM BOOK FIELD DOCS +hoodService | `common.compliance` | hoodSystem, cleaningReport | P0 | not looked up | 3 |
| mailingHouse | Direct mail house | 561431 | smallBusiness | FIN INV CRM LOG +mailings | `business.marketing`, `business.shipment` | mailing, postageStatement | P0 | not looked up | 3 |
| courtReportingSchool | Court reporting school | 611519 | smallBusiness | FIN CRM DOCS +classes +speedBuilding | `industry.education.student` | speedTest | P1 | not looked up | 3 |
| cdlSchool | Truck driving school | 611519 | smallBusiness | FIN CRM PEOPLE ASSET DOCS +registration +cdlTraining | `industry.education.student`, `common.asset` | skillsTest, behindWheelHour | P1 | not looked up | 2 |
| nursingSchool | Practical nursing school | 611519 | smallBusiness | FIN CRM PEOPLE DOCS +classes +registration +clinicals | `industry.education.student` | clinicalHour, competency | P2 | not looked up | 3 |
| homeschoolCoop | Homeschool co-op | 611710 | nonProfit | FIN CRM DOCS +classes +homeschool | `industry.education.student` | portfolio, attendanceDay | P0 | not looked up | 3 |
| midwifery | Home birth midwifery practice | 621399 | soleProprietor smallBusiness | FIN CRM BOOK DOCS +homeBirth | `industry.healthcare.patient`, `industry.healthcare.encounter` | prenatalVisit, birthRecord | P3 | not looked up | 3 |
| allergyClinic | Allergy and asthma clinic | 621111 | smallBusiness | FIN CRM PEOPLE BOOK DOCS +allergyCare | `industry.healthcare.patient`, `industry.healthcare.encounter` | skinTest, vialSet | P3 | not looked up | 3 |
| woundCareClinic | Wound care center | 621498 | smallBusiness | FIN CRM PEOPLE BOOK DOCS +woundCare | `industry.healthcare.patient`, `industry.healthcare.encounter` | wound, measurement | P3 | not looked up | 3 |
| cardiacRehab | Cardiac rehabilitation program | 621498 | smallBusiness | FIN CRM PEOPLE BOOK DOCS +cardiacSessions | `industry.healthcare.patient` | session, vitals | P3 | not looked up | 3 |
| infusionCenter | Infusion center | 621498 | smallBusiness | FIN INV CRM PEOPLE BOOK DOCS +infusions | `industry.healthcare.patient` | infusion, chair | P3 | not looked up | 3 |
| audiologyPractice | Audiology practice | 621340 | smallBusiness | FIN INV CRM BOOK DOCS +hearingTests | `industry.healthcare.patient`, `industry.healthcare.encounter` | audiogram | P3 | not looked up | 3 |
| medicalTranscription | Medical scribe service | 561410 | smallBusiness | FIN CRM PEOPLE DOCS +scribing | `common.document` | note, turnaround | P2 | not looked up | 3 |
| doulaPractice | Doula practice | 621399 | soleProprietor | FIN CRM BOOK DOCS +doulaCare | `industry.healthcare.patient` | birthPlan, onCall | P1 | not looked up | 3 |
| memoryCare | Memory care community | 623312 | smallBusiness | FIN CRM PEOPLE DOCS LOG +memoryCareUnit | `industry.healthcare.patient` | behaviorLog, wanderRisk | P3 | not looked up | 3 |
| fosterAgency | Foster care agency | 624110 | nonProfit | FIN CRM PEOPLE DOCS +fosterCare | `common.party`, `common.compliance` | placement, homeStudy | P3 | not looked up | 3 |
| mealsOnWheels | Home-delivered meals program | 624120 | nonProfit | FIN PEOPLE LOG +mealRoutes | `common.party` | client, mealRoute | P1 | not looked up | 2 |
| refugeeResettlement | Refugee resettlement office | 624190 | nonProfit | FIN PEOPLE DOCS +resettlement | `common.party`, `common.compliance` | arrival, coreService | P3 | not looked up | 3 |
| blindsInstaller | Window blinds and shutters | 238390 | soleProprietor | FIN INV CRM BOOK FIELD +windowTreatments | `business.order` | windowMeasure | P0 | not looked up | 3 |
| processServer | Process server | 561990 | soleProprietor | FIN CRM FIELD DOCS +serviceOfProcess | `industry.legal.filing` | attempt, affidavit | P1 | not looked up | 3 |
| chessClub | Chess school and club | 611699 | soleProprietor | FIN CRM SUBS +classes +chessEvents | `industry.education.student`, `common.event` | rating, pairing | P0 | not looked up | 3 |
| medicalWaste | Medical waste hauler | 562112 | smallBusiness | FIN PEOPLE ASSET LOG DOCS +sharpsRoutes | `common.compliance`, `business.shipment` | pickup, container | P1 | not looked up | 3 |
| drugTesting | Drug testing collection site | 621511 | smallBusiness | FIN CRM PEOPLE DOCS +specimenCollections | `common.compliance` | specimen, custody | P2 | not looked up | 3 |
| cosmetologySchool | Cosmetology school | 611511 | smallBusiness | FIN CRM PEOPLE DOCS +classes +cosmetologyHours | `industry.education.student` | clockHour, service | P1 | not looked up | 3 |
| afterSchool | After-school program | 624410 | smallBusiness | FIN CRM PEOPLE SUBS +afterSchool | `industry.education.student` | pickup, authorization | P1 | not looked up | 3 |
| pediatricPractice | Pediatric practice | 621111 | smallBusiness | FIN CRM PEOPLE BOOK DOCS +pediatrics | `industry.healthcare.patient`, `industry.healthcare.encounter` | growth, immunization | P3 | not looked up | 3 |
| personalCareAgency | Personal care agency | 624120 | smallBusiness | FIN CRM PEOPLE DOCS +personalCare | `industry.healthcare.patient` | visit, task | P2 | not looked up | 3 |
| soberLiving | Sober living home | 623220 | smallBusiness | FIN CRM DOCS +recoveryHouse | `common.party` | resident, chore | P1 | not looked up | 3 |
| workforceBoard | Workforce development center | 624310 | nonProfit | FIN CRM PEOPLE DOCS +placements | `common.party` | participant, placement | P1 | not looked up | 3 |
| lactationConsultant | Lactation consultant | 621399 | soleProprietor | FIN CRM BOOK DOCS +lactation | `industry.healthcare.patient` | feeding, weight | P1 | not looked up | 3 |
| occupationalTherapy | Occupational therapy practice | 621340 | smallBusiness | FIN CRM BOOK DOCS +otGoals | `industry.healthcare.patient` | goal, attainment | P2 | not looked up | 3 |
| dumpsterRental | Roll-off dumpster rental | 562111 | smallBusiness | FIN CRM ASSET LOG +dumpsterSwaps | `common.asset`, `business.shipment` | container, swap | P0 | not looked up | 3 |
| moldRemediation | Mold remediation contractor | 562910 | smallBusiness | FIN FIELD DOCS +moldJobs | `common.compliance`, `common.place` | containment, clearance | P1 | not looked up | 3 |
| asbestosAbatement | Asbestos abatement contractor | 562910 | smallBusiness | FIN FIELD DOCS PEOPLE +abatementJobs | `common.compliance`, `business.workEffort` | air, waste | P1 | not looked up | 3 |
| traumaCleanup | Trauma scene cleanup | 561790 | smallBusiness | FIN FIELD DOCS +sceneJobs | `business.workEffort`, `common.compliance` | scene, waste | P1 | not looked up | 3 |
| professionalGuardian | Professional guardian | 624190 | soleProprietor smallBusiness | FIN DOCS +wardCare | `common.party`, `business.payment` | accounting, visit | P1 | not looked up | 3 |
| aslInterpreting | Sign language interpreting agency | 541930 | smallBusiness | FIN PEOPLE BOOK +interpreting | `business.appointment`, `common.party` | assignment, certification | P1 | not looked up | 3 |
| respiteCare | Respite care provider | 624120 | nonProfit | FIN PEOPLE BOOK +respiteStays | `business.appointment`, `industry.healthcare.patient` | stay, care | P1 | not looked up | 3 |
| supervisedVisitation | Supervised visitation center | 624190 | nonProfit | FIN PEOPLE BOOK DOCS +familyVisits | `common.party`, `business.appointment` | visit, observation | P1 | not looked up | 3 |
| orthoPractice | Orthopedic practice | 621111 | smallBusiness | FIN BOOK PEOPLE DOCS +orthoClinic | `industry.healthcare.patient`, `industry.healthcare.encounter` | motion, injection | P2 | not looked up | 3 |
| equineVet | Equine veterinarian | 541940 | soleProprietor smallBusiness | FIN BOOK INV +farmCalls | `personal.pets`, `industry.healthcare.encounter` | lameness, coggins | P1 | not looked up | 3 |
| diabetesEducation | Diabetes education program | 621999 | smallBusiness | FIN BOOK PEOPLE +glucoseClasses | `industry.healthcare.patient`, `industry.education.student` | glucose, class | P1 | not looked up | 3 |
| radiationOncology | Radiation oncology center | 621111 | smallBusiness | FIN BOOK PEOPLE DOCS +treatmentCourses | `industry.healthcare.patient`, `industry.healthcare.encounter` | fraction, simulation | P2 | not looked up | 3 |
| cordBloodBank | Cord blood bank | 621991 | smallBusiness | FIN INV CRM DOCS +cordUnits | `business.inventory`, `common.compliance` | kit, dewar | P2 | not looked up | 3 |
| weightClinic | Medical weight loss clinic | 621399 | smallBusiness | FIN BOOK POS +weightPrograms | `industry.healthcare.patient`, `industry.healthcare.encounter` | composition, visit | P1 | not looked up | 3 |
| concussionClinic | Concussion clinic | 621340 | smallBusiness | FIN BOOK DOCS +concussionCare | `industry.healthcare.patient`, `industry.healthcare.encounter` | symptom, return | P1 | not looked up | 3 |
| mobileXray | Mobile X-ray service | 621512 | smallBusiness | FIN PEOPLE ASSET +portableExams | `industry.healthcare.encounter`, `business.workEffort` | request, route | P1 | not looked up | 3 |
| adultEducation | Adult education center | 611710 | nonProfit | FIN PEOPLE BOOK +gedClasses | `industry.education.student`, `business.appointment` | readiness, hours | P1 | not looked up | 3 |
| montessoriSchool | Montessori school | 611110 | smallBusiness | FIN PEOPLE BOOK +classroomWork | `industry.education.student` | lesson, report | P1 | not looked up | 3 |
| bartendingSchool | Bartending school | 611519 | soleProprietor smallBusiness | FIN BOOK +mixologyClasses | `industry.education.student` | practical, test | P0 | not looked up | 3 |
| amtSchool | Aviation maintenance school | 611512 | smallBusiness | FIN PEOPLE DOCS +amtHours | `industry.education.student`, `common.compliance` | signoff, hours | P1 | not looked up | 3 |
| graffitiRemoval | Graffiti removal service | 561790 | smallBusiness | FIN FIELD +graffitiCalls | `business.workEffort`, `common.place` | report, photo | P0 | not looked up | 3 |
| answeringService | Telephone answering service | 561421 | smallBusiness | FIN PEOPLE +callTaking | `business.support`, `common.party` | message, script | P1 | not looked up | 3 |
| duiSchool | DUI education program | 611699 | smallBusiness | FIN BOOK DOCS +duiClasses | `industry.education.student`, `common.compliance` | certificate | P1 | not looked up | 3 |
| corporateTrainer | Corporate training company | 611430 | smallBusiness | FIN BOOK CRM +trainingRuns | `industry.education.student` | cohort | P1 | not looked up | 3 |
| cprTraining | CPR and first aid training | 611699 | soleProprietor smallBusiness | FIN BOOK +cprClasses | `industry.education.student`, `common.compliance` | skills, card | P0 | not looked up | 3 |
| testingCenter | Exam testing center | 611710 | smallBusiness | FIN BOOK PEOPLE +examSeats | `industry.education.student`, `business.appointment` | seat, proctor | P1 | not looked up | 3 |
| musicTherapy | Music therapy practice | 621340 | soleProprietor smallBusiness | FIN BOOK +therapySessions | `industry.healthcare.patient` | session, goal | P0 | not looked up | 3 |
| endodontist | Endodontist | 621210 | smallBusiness | FIN BOOK PEOPLE +rootCanals | `industry.healthcare.patient`, `industry.healthcare.encounter` | length, tooth | P1 | not looked up | 3 |
| visionTherapy | Vision therapy clinic | 621320 | soleProprietor smallBusiness | FIN BOOK +visionExercises | `industry.healthcare.patient` | homework | P0 | not looked up | 3 |
| hyperbaricCenter | Hyperbaric medicine center | 621498 | smallBusiness | FIN BOOK PEOPLE +diveSessions | `industry.healthcare.encounter`, `business.appointment` | dive, chamber | P1 | not looked up | 3 |
| veinClinic | Vein clinic | 621111 | smallBusiness | FIN BOOK +veinTreatments | `industry.healthcare.patient`, `industry.healthcare.encounter` | map, trial | P1 | not looked up | 3 |
| cardiology | Cardiology practice | 621111 | smallBusiness | FIN BOOK PEOPLE DOCS +heartClinic | `industry.healthcare.patient`, `industry.healthcare.encounter` | holter, echo | P2 | not looked up | 3 |
| painClinic | Pain management clinic | 621111 | smallBusiness | FIN BOOK DOCS +painCare | `industry.healthcare.patient`, `common.agreement` | diary, agreement | P1 | not looked up | 3 |
| seniorCenter | Senior center | 624120 | nonProfit | FIN PEOPLE BOOK +seniorActivities | `common.event`, `common.party` | activity, meal | P1 | not looked up | 3 |
| mentoringProgram | Youth mentoring program | 624110 | nonProfit | FIN PEOPLE +mentorMatches | `common.party` | match | P1 | not looked up | 3 |
| diaperBank | Diaper bank | 624210 | nonProfit | FIN INV LOG +diaperDistribution | `business.inventory`, `business.order` | partner | P0 | not looked up | 3 |
| legalAid | Legal aid society | 541110 | nonProfit | FIN DOCS PEOPLE +legalAidIntake | `industry.legal.filing`, `common.party` | conflict, eligibility | P1 | not looked up | 3 |
| headStart | Head Start program | 624410 | nonProfit | FIN PEOPLE BOOK DOCS +headStartClasses | `industry.education.student`, `common.party` | visit, screening | P1 | not looked up | 3 |
| transitionalHousing | Transitional housing program | 624229 | nonProfit | FIN PEOPLE +housingUnits | `common.party`, `industry.realEstate.property` | goal, unit | P1 | not looked up | 3 |
| representativePayee | Representative payee service | 624190 | nonProfit | FIN DOCS +payeeAccounts | `common.party`, `business.payment` | budget | P1 | not looked up | 3 |
| parkingEnforcement | Parking enforcement contractor | 561990 | smallBusiness | FIN PEOPLE FIELD +parkingCitations | `common.compliance`, `common.place` | chalk, appeal | P1 | not looked up | 3 |
| ductCleaning | Air duct cleaning | 561790 | soleProprietor smallBusiness | FIN FIELD +ductJobs | `business.workEffort`, `common.place` | register | P0 | not looked up | 3 |
| lifeguardService | Lifeguard staffing service | 561990 | smallBusiness | FIN PEOPLE +guardDecks | `business.workEffort`, `common.compliance` | rotation, rescue | P1 | not looked up | 3 |
| vehicleRepossession | Vehicle recovery agency | 561491 | smallBusiness | FIN PEOPLE DOCS +recoveries | `common.asset`, `business.support` | assignment, condition | P1 | not looked up | 3 |
| weldingSchool | Welding school | 611519 | smallBusiness | FIN BOOK +weldCerts | `industry.education.student`, `common.compliance` | plate, bend | P1 | not looked up | 3 |
| realEstateSchool | Real estate school | 611699 | soleProprietor smallBusiness | FIN BOOK +licensingCourses | `industry.education.student` | hours | P0 | not looked up | 3 |
| musicConservatory | Community music conservatory | 611610 | nonProfit | FIN BOOK PEOPLE +juries | `industry.education.student`, `common.event` | jury | P1 | not looked up | 3 |
| gymnasticsAcademy | Gymnastics academy | 611620 | smallBusiness | FIN BOOK SUBS +skillLevels | `industry.education.student` | skill | P0 | not looked up | 3 |
| gastroenterology | Gastroenterology practice | 621111 | smallBusiness | FIN BOOK PEOPLE +scopeSuite | `industry.healthcare.encounter`, `business.appointment` | scope, prep | P1 | not looked up | 3 |
| pulmonaryClinic | Pulmonary clinic | 621111 | smallBusiness | FIN BOOK +lungTests | `industry.healthcare.encounter` | spirometry | P1 | not looked up | 3 |
| entClinic | Ear, nose and throat clinic | 621111 | smallBusiness | FIN BOOK +entVisits | `industry.healthcare.encounter` | tympanogram | P1 | not looked up | 3 |
| rheumatology | Rheumatology practice | 621111 | smallBusiness | FIN BOOK +jointExams | `industry.healthcare.patient`, `industry.healthcare.encounter` | joint | P1 | not looked up | 3 |
| telehealthPractice | Telehealth practice | 621111 | smallBusiness | FIN BOOK +virtualVisits | `industry.healthcare.encounter`, `business.appointment` | queue | P1 | not looked up | 3 |
| mobileDentist | Mobile school dentistry | 621210 | smallBusiness | FIN BOOK PEOPLE +schoolDental | `industry.healthcare.patient` | roster, consent | P1 | not looked up | 3 |
| periodontist | Periodontist | 621210 | smallBusiness | FIN BOOK +perioCharts | `industry.healthcare.patient`, `industry.healthcare.encounter` | pocket | P1 | not looked up | 3 |
| bloodBank | Community blood center | 621991 | nonProfit | FIN INV PEOPLE +bloodSupply | `business.inventory`, `common.event` | type, drive | P2 | not looked up | 3 |
| adoptionAgency | Adoption agency | 624110 | nonProfit | FIN DOCS +homeStudies | `common.party`, `common.compliance` | home study | P1 | not looked up | 3 |
| habitatAffiliate | Home building affiliate | 624229 | nonProfit | FIN PEOPLE +buildDays | `business.workEffort`, `common.party` | build, sweat | P1 | not looked up | 3 |
| veteransServices | Veterans service organization | 624190 | nonProfit | FIN DOCS +vetClaims | `common.party`, `common.document` | claim | P1 | not looked up | 3 |
| dayHabilitation | Day habilitation program | 624120 | nonProfit | FIN PEOPLE BOOK +dayProgram | `common.party`, `business.appointment` | activity | P1 | not looked up | 3 |
| clothingCloset | Community clothing closet | 624210 | nonProfit | FIN INV +closetVisits | `business.inventory`, `common.party` | visit | P0 | not looked up | 3 |
| parkingValet | Valet parking service | 812930 | smallBusiness | FIN PEOPLE POS +valetKeys | `common.asset`, `business.workEffort` | key, ticket | P1 | not looked up | 3 |
| k9Detection | Detection dog service | 561612 | soleProprietor smallBusiness | FIN PEOPLE +k9Sweeps | `business.workEffort`, `common.compliance` | sweep | P0 | not looked up | 3 |
| tenantScreening | Tenant screening service | 561450 | smallBusiness | FIN DOCS +screenings | `common.party`, `common.document` | report | P1 | not looked up | 3 |
| holidayLighting | Holiday lighting installer | 561790 | smallBusiness | FIN FIELD PEOPLE +lightingJobs | `business.workEffort`, `common.place` | plan, takedown | P1 | not looked up | 3 |
| beeRemoval | Bee removal service | 561710 | soleProprietor smallBusiness | FIN FIELD +hiveCalls | `business.workEffort` | removal | P0 | not looked up | 3 |
| wildlifeRemoval | Wildlife removal service | 561710 | soleProprietor smallBusiness | FIN FIELD +trapRuns | `business.workEffort`, `common.compliance` | trap | P0 | not looked up | 3 |
| phlebotomySchool | Phlebotomy school | 611519 | soleProprietor smallBusiness | FIN BOOK +clinicalSticks | `industry.education.student` | stick | P0 | not looked up | 3 |
| motorcycleSchool | Motorcycle training school | 611692 | smallBusiness | FIN BOOK ASSET +rangeCourses | `industry.education.student` | range | P1 | not looked up | 3 |
| scubaSchool | Scuba school | 611620 | soleProprietor smallBusiness | FIN BOOK ASSET +diveCerts | `industry.education.student` | skills | P0 | not looked up | 3 |
| artSchool | Community art school | 611610 | nonProfit | FIN BOOK +studioClasses | `industry.education.student`, `common.place` | studio | P0 | not looked up | 3 |
| preschool | Preschool | 624410 | smallBusiness | FIN BOOK PEOPLE +preschoolDay | `industry.education.student`, `common.party` | daily sheet | P1 | not looked up | 3 |
| urologyPractice | Urology practice | 621111 | smallBusiness | FIN BOOK +urologyVisits | `industry.healthcare.encounter` | diary | P1 | not looked up | 3 |
| neurologyPractice | Neurology practice | 621111 | smallBusiness | FIN BOOK +neuroFollowUp | `industry.healthcare.encounter` | seizure | P1 | not looked up | 3 |
| plasticSurgery | Plastic surgery practice | 621111 | smallBusiness | FIN BOOK +surgeryQuotes | `industry.healthcare.encounter`, `business.order` | quote | P1 | not looked up | 3 |
| obgynPractice | Obstetrics practice | 621111 | smallBusiness | FIN BOOK +prenatalCare | `industry.healthcare.patient`, `industry.healthcare.encounter` | prenatal | P1 | not looked up | 3 |
| denturist | Denture clinic | 621210 | soleProprietor smallBusiness | FIN BOOK +dentureWork | `industry.healthcare.patient`, `business.order` | case | P0 | not looked up | 3 |
| sportsMedicine | Sports medicine clinic | 621111 | smallBusiness | FIN BOOK +returnToSport | `industry.healthcare.encounter` | return | P1 | not looked up | 3 |
| travelClinic | Travel health clinic | 621999 | soleProprietor smallBusiness | FIN BOOK +tripPrep | `industry.healthcare.encounter` | trip | P0 | not looked up | 3 |
| rentalAssistance | Emergency rental assistance | 624229 | nonProfit | FIN DOCS +rentRelief | `common.party`, `business.payment` | application | P1 | not looked up | 3 |
| jobTraining | Job training program | 624310 | nonProfit | FIN PEOPLE +jobPlacements | `common.party` | placement | P1 | not looked up | 3 |
| mattressRecycler | Mattress recycler | 562920 | smallBusiness | FIN PEOPLE LOG +teardownLine | `business.inventory` | teardown, material | P1 | not looked up | 3 |
| ewasteRecycler | Electronics recycler | 562920 | smallBusiness | FIN INV LOG DOCS +ewasteIntake | `business.inventory`, `common.compliance` | gaylord, commodity | P1 | not looked up | 3 |
| greaseTrapPumping | Grease trap pumping | 562991 | smallBusiness | FIN FIELD LOG +trapRoutes | `common.place`, `common.compliance` | trap, manifest | P1 | not looked up | 3 |
| mosquitoService | Mosquito control service | 561710 | soleProprietor smallBusiness | FIN FIELD SUBS +yardSprays | `common.place`, `business.appointment` | yard, treatment | P0 | not looked up | 3 |
| binCleaning | Trash bin cleaning | 561790 | soleProprietor smallBusiness | FIN FIELD SUBS +binWash | `business.appointment` | route, bin | P0 | not looked up | 3 |
| fingerprinting | Fingerprinting service | 561990 | soleProprietor smallBusiness | FIN BOOK +printAppointments | `business.appointment`, `common.party` | appointment, submission | P0 | not looked up | 3 |
| barberSchool | Barber school | 611511 | smallBusiness | FIN PEOPLE DOCS +barberHours | `common.party`, `common.compliance` | hours, clinic floor | P1 | not looked up | 3 |
| groomingSchool | Dog grooming school | 611519 | soleProprietor smallBusiness | FIN PEOPLE BOOK +groomCourse | `common.party` | skill, dog | P0 | not looked up | 3 |
| hvacSchool | HVAC trade school | 611519 | smallBusiness | FIN PEOPLE DOCS +hvacTraining | `common.party`, `common.compliance` | lab, certification | P1 | not looked up | 3 |
| firearmsTraining | Firearms safety school | 611699 | soleProprietor smallBusiness | FIN BOOK DOCS +qualCourse | `common.party`, `common.compliance` | course, qualification | P0 | not looked up | 3 |
| droneSchool | Drone pilot school | 611519 | soleProprietor smallBusiness | FIN BOOK PEOPLE +droneTraining | `common.party` | flight, maneuver | P0 | not looked up | 3 |
| stemCenter | STEM learning center | 611699 | smallBusiness | FIN BOOK PEOPLE +stemSessions | `business.appointment`, `common.party` | session, robot | P1 | not looked up | 3 |
| pediatricDentist | Pediatric dentist | 621210 | smallBusiness | FIN BOOK DOCS +kidsDental | `business.appointment`, `common.party` | chart, recall | P1 | not looked up | 3 |
| naturopath | Naturopathic clinic | 621399 | soleProprietor smallBusiness | FIN BOOK DOCS +naturopathVisits | `business.appointment`, `common.party` | intake | P0 | not looked up | 3 |
| ivHydration | IV hydration lounge | 621399 | soleProprietor smallBusiness | FIN BOOK POS +ivLounge | `business.appointment` | chair, session | P0 | not looked up | 3 |
| hairRestoration | Hair restoration clinic | 621111 | smallBusiness | FIN BOOK DOCS +graftPlans | `business.appointment`, `common.party` | graft, zone | P1 | not looked up | 3 |
| seniorRides | Volunteer senior ride program | 624120 | nonProfit | FIN PEOPLE BOOK +rideMatching | `business.appointment`, `common.party` | ride, driver | P0 | not looked up | 3 |
| literacyCouncil | Literacy council | 624190 | nonProfit | FIN PEOPLE +tutorPairs | `common.party` | tutor, learner | P0 | not looked up | 3 |
| advocateProgram | Court appointed advocate program | 624110 | nonProfit | FIN PEOPLE DOCS +advocateCases | `common.party`, `common.document` | case, visit | P1 | not looked up | 3 |
| furnitureBank | Furniture bank | 624221 | nonProfit | FIN INV PEOPLE LOG +furnitureShowroom | `business.inventory`, `business.appointment` | donation, referral | P0 | not looked up | 3 |
| birdControl | Bird control service | 561710 | smallBusiness | FIN FIELD CRM +birdJobs | `business.work`, `common.place` | netting, visit | P1 | not looked up | 3 |
| lotSweeper | Parking lot sweeping service | 561790 | smallBusiness | FIN FIELD ASSET +lotSweeps | `business.work`, `common.place` | lot, debris | P1 | not looked up | 3 |
| dryerVentCleaning | Dryer vent cleaner | 561790 | soleProprietor smallBusiness | FIN FIELD +ventJobs | `business.work` | airflow | P0 | not looked up | 3 |
| solarPanelCleaning | Solar panel cleaner | 561790 | soleProprietor smallBusiness | FIN FIELD CRM +panelWash | `business.work`, `common.asset` | array, output | P0 | not looked up | 3 |
| sharpsMailback | Sharps mail-back service | 562112 | smallBusiness | FIN PEOPLE DOCS +sharpsReturns | `business.work`, `common.compliance` | kiosk, container | P1 | not looked up | 3 |
| hoardingCleanout | Hoarding cleanout | 562119 | smallBusiness | FIN PEOPLE CRM +cleanouts | `business.work`, `common.party` | room, keep | P1 | not looked up | 3 |
| nannyAgency | Nanny agency | 561311 | smallBusiness | FIN CRM PEOPLE +nannyPlacements | `common.party`, `business.order` | match, placement | P1 | not looked up | 3 |
| linemanSchool | Line worker school | 611519 | smallBusiness | FIN PEOPLE BOOK +lineworkTraining | `common.party`, `common.compliance` | climb, pole | P1 | not looked up | 3 |
| culinarySchool | Culinary school | 611519 | smallBusiness | FIN PEOPLE BOOK INV +kitchenClasses | `common.party` | practical, station | P1 | not looked up | 3 |
| englishSchool | English language school | 611630 | smallBusiness | FIN BOOK PEOPLE +eslClasses | `common.party` | placement, level | P1 | not looked up | 3 |
| reentryHouse | Reentry house | 623220 | nonProfit | FIN PEOPLE DOCS +reentryResidents | `common.party`, `common.compliance` | curfew, goal | P1 | not looked up | 3 |
| foodPantry | Food pantry | 624210 | nonProfit | FIN INV PEOPLE +pantryDays | `business.inventory`, `common.party` | shelf, visit | P1 | not looked up | 3 |
| handTherapy | Hand therapy clinic | 621340 | smallBusiness | FIN BOOK +handTherapyCases | `common.party`, `business.appointment` | splint, grip | P1 | not looked up | 3 |
| prosthetist | Prosthetics and orthotics clinic | 621399 | smallBusiness | FIN BOOK CRM +orthoticsProsthetics | `common.party`, `business.order` | limb, socket | P1 | not looked up | 3 |
| laserEyeCenter | Laser eye surgery center | 621320 | smallBusiness | FIN BOOK DOCS +lasikCases | `common.party`, `business.appointment` | cornea, surgery day | P1 | not looked up | 3 |
| geneticCounselor | Genetic counseling practice | 621999 | soleProprietor smallBusiness | FIN BOOK DOCS +pedigreeCases | `common.party` | pedigree, result | P0 | not looked up | 3 |
| lymphedemaClinic | Lymphedema clinic | 621340 | smallBusiness | FIN BOOK INV +lymphedemaCases | `common.party`, `business.order` | volume, garment | P1 | not looked up | 3 |
| mohsSurgery | Skin cancer surgery practice | 621111 | smallBusiness | FIN BOOK +mohsCases | `common.party` | stage, margin | P1 | not looked up | 3 |
| equipmentLoanCloset | Medical equipment loan closet | 624120 | nonProfit | INV PEOPLE +equipmentLoans | `common.asset`, `common.party` | loan, return | P0 | not looked up | 3 |
| travelNurseAgency | Travel nurse agency | 561320 | smallBusiness | FIN PEOPLE CRM DOCS +nurseAssignments | `common.party`, `common.compliance` | assignment, credential | P1 | not looked up | 3 |
| goosePatrol | Goose control service | 561710 | soleProprietor smallBusiness | FIN CRM FIELD +gooseSites | `business.work`, `common.place` | site, visit | P0 | not looked up | 3 |
| actingSchool | Acting school | 611610 | smallBusiness | FIN BOOK CRM PEOPLE +actingClasses | `business.appointment`, `common.party` | class, showcase | P1 | not looked up | 3 |
| outdoorSchool | Outdoor school | 611699 | smallBusiness | FIN BOOK CRM PEOPLE DOCS +outdoorWeeks | `business.event`, `common.party` | group, trip | P1 | not looked up | 3 |
| familySafetyShelter | Family violence shelter | 624221 | nonProfit | FIN PEOPLE DOCS +safeHouse | `common.party`, `common.compliance` | resident, advocacy | P1 | not looked up | 3 |
| methadoneClinic | Opioid treatment program | 621420 | smallBusiness | FIN BOOK PEOPLE DOCS +doseWindow | `common.party`, `common.compliance` | dose, take-home | P1 | not looked up | 3 |
| cryotherapy | Cryotherapy studio | 812199 | soleProprietor smallBusiness | FIN BOOK POS CRM +cryoSessions | `business.appointment`, `common.party` | session, chamber | P0 | not looked up | 3 |
| credentialing | Provider credentialing service | 561110 | smallBusiness | FIN CRM DOCS +credentialing | `common.party`, `common.compliance` | provider, payer | P1 | not looked up | 3 |
| boatingSafety | Boating safety course | 611699 | soleProprietor smallBusiness | FIN BOOK CRM +boaterClasses | `business.event`, `common.party` | class, card | P0 | not looked up | 3 |
| hunterEducation | Hunter education course | 611699 | nonProfit | FIN BOOK CRM DOCS +hunterEd | `business.event`, `common.party` | class, field day | P0 | not looked up | 3 |
| bariatricClinic | Bariatric clinic | 621111 | smallBusiness | FIN BOOK CRM DOCS +weightPathway | `business.appointment`, `common.party` | weigh-in, pathway | P1 | not looked up | 3 |
| sleepDentist | Dental sleep medicine practice | 621210 | smallBusiness | FIN BOOK CRM DOCS +sleepAppliances | `business.appointment`, `common.party` | appliance, titration | P1 | not looked up | 3 |
| eyeBank | Eye bank | 621991 | nonProfit | FIN DOCS PEOPLE +corneaTissue | `common.compliance`, `business.inventory` | tissue, surgeon | P1 | not looked up | 3 |
| tissueBank | Tissue bank | 621991 | nonProfit | FIN INV DOCS +graftStock | `common.compliance`, `business.inventory` | graft, lot | P1 | not looked up | 3 |
| spermBank | Sperm bank | 621991 | smallBusiness | FIN INV CRM DOCS +donorVials | `common.party`, `business.inventory` | donor, vial | P1 | not looked up | 3 |
| toxicologyLab | Toxicology lab | 621511 | smallBusiness | FIN CRM DOCS +toxSpecimens | `business.work`, `common.compliance` | specimen, panel | P1 | not looked up | 3 |
| pathologyLab | Pathology lab | 621511 | smallBusiness | FIN CRM DOCS +pathCases | `business.work`, `common.compliance` | case, slide | P1 | not looked up | 3 |
| scoliosisClinic | Scoliosis bracing clinic | 621340 | smallBusiness | FIN BOOK DOCS +spineCurves | `business.appointment`, `common.party` | curve, brace | P1 | not looked up | 3 |
| conventionServices | Convention services contractor | 561920 | smallBusiness | FIN CRM PEOPLE DOCS +showFloor | `business.event`, `business.order` | booth, order | P1 | not looked up | 3 |
| estateSaleCompany | Estate sale company | 561990 | smallBusiness | FIN POS CRM +estateSales | `business.event`, `business.inventory` | item, sale | P1 | not looked up | 3 |
| organProcurement | Organ procurement organization | 621991 | nonProfit | FIN PEOPLE DOCS +donorReferrals | `common.compliance`, `common.party` | referral, match | P1 | not looked up | 3 |
| virtualAssistant | Virtual assistant agency | 561110 | soleProprietor smallBusiness | FIN CRM +vaTasks | `business.workEffort`, `business.invoice` | client task, hours | P1 | not looked up | 3 |
| conciergeService | Personal concierge service | 561990 | soleProprietor smallBusiness | FIN CRM SUBS +conciergeRequests | `business.workEffort`, `business.subscription` | request, vendor | P1 | not looked up | 3 |
| bedBugHeat | Bed bug heat treatment | 561710 | smallBusiness | FIN CRM FIELD +heatTreatments | `business.workEffort`, `science.measurement` | treatment, sensor reading | P1 | not looked up | 3 |
| tankCleaning | Industrial tank cleaning | 562998 | smallBusiness | FIN FIELD PEOPLE LOG +tankEntries | `business.workEffort`, `common.compliance` | entry permit, tank | P2 | not looked up | 3 |
| surfSchool | Surf school | 611620 | soleProprietor smallBusiness | FIN BOOK DOCS +surfLessons | `industry.hospitality.reservation`, `business.subscription` | lesson, skill | P0 | not looked up | 3 |
| circusSchool | Circus arts school | 611610 | smallBusiness | FIN BOOK SUBS DOCS +aerialClasses | `business.subscription`, `common.asset` | class, rigging point | P1 | not looked up | 3 |
| massageSchool | Massage therapy school | 611519 | smallBusiness | FIN BOOK DOCS PEOPLE +massageClinic | `business.subscription`, `common.compliance` | clinic hour, student | P1 | not looked up | 3 |
| ocularist | Ocularist (custom artificial eyes) | 621399 | soleProprietor smallBusiness | FIN CRM BOOK DOCS +eyeProstheses | `business.customerRelationship`, `business.order` | prosthesis, fitting | P2 | not looked up | 3 |
| dietitian | Dietitian practice | 621399 | soleProprietor smallBusiness | FIN CRM BOOK DOCS +mealPlans | `business.customerRelationship`, `science.measurement` | meal plan, weigh-in | P2 | not looked up | 3 |
| mobileMammography | Mobile mammography unit | 621512 | smallBusiness | FIN BOOK DOCS PEOPLE +coachSites | `industry.hospitality.reservation`, `common.place` | site day, screening | P2 | not looked up | 3 |
| tmsClinic | Transcranial magnetic stimulation clinic | 621112 | smallBusiness | FIN BOOK DOCS +tmsCourses | `business.customerRelationship`, `science.measurement` | course, session | P2 | not looked up | 3 |
| equineTherapy | Equine-assisted therapy center | 621340 | nonProfit | FIN BOOK DOCS PEOPLE +riderSessions | `business.customerRelationship`, `common.asset` | session, horse | P2 | not looked up | 3 |
| mobileAnesthesia | Mobile anesthesia group | 621111 | smallBusiness | FIN BOOK DOCS LOG +anesthesiaCases | `business.workEffort`, `common.compliance` | case, drug count | P2 | not looked up | 3 |
| petFoodPantry | Pet food pantry | 624210 | nonProfit | INV CRM +petPantry | `business.inventory`, `business.customerRelationship` | distribution, donor | P1 | not looked up | 3 |
| youthShelter | Runaway and homeless youth shelter | 624221 | nonProfit | FIN DOCS PEOPLE +youthBeds | `common.place`, `business.customerRelationship` | bed, case note | P3 | not looked up | 3 |
| exhibitInstaller | Trade show exhibit installer | 561920 | smallBusiness | FIN CRM PEOPLE +boothInstalls | `business.project`, `business.workEffort` | booth, labor call | P1 | not looked up | 3 |
| roofSoftWash | Roof soft wash | 561790 | soleProprietor smallBusiness | FIN CRM FIELD +roofWashes | `business.workEffort`, `business.order` | roof, job | P0 | not looked up | 3 |
| deckRestoration | Deck restoration | 561790 | soleProprietor smallBusiness | FIN CRM FIELD +deckStains | `business.workEffort`, `business.order` | deck, quote | P0 | not looked up | 3 |
| eventCleanup | Event cleanup crews | 561720 | smallBusiness | FIN PEOPLE +eventCrews | `business.workEffort`, `science.measurement` | event, tonnage | P1 | not looked up | 3 |
| auctioneerSchool | Auctioneer school | 611699 | soleProprietor smallBusiness | FIN BOOK DOCS +bidCalling | `business.subscription`, `common.compliance` | student, bid call | P1 | not looked up | 3 |
| sewingSchool | Sewing school | 611610 | soleProprietor smallBusiness | FIN BOOK POS +sewingClasses | `business.subscription`, `common.asset` | class, machine | P0 | not looked up | 3 |
| blacksmithSchool | Blacksmithing school | 611610 | soleProprietor smallBusiness | FIN BOOK +forgeClasses | `business.subscription`, `common.asset` | class, forge | P1 | not looked up | 3 |
| woodworkingSchool | Woodworking school | 611610 | soleProprietor smallBusiness | FIN BOOK +shopSignoffs | `business.subscription`, `common.compliance` | class, machine sign-off | P1 | not looked up | 3 |
| yogaTeacherTraining | Yoga teacher training | 611699 | soleProprietor smallBusiness | FIN BOOK SUBS +teacherHours | `business.subscription`, `common.compliance` | module, contact hour | P0 | not looked up | 3 |
| forkliftTraining | Forklift training | 611519 | soleProprietor smallBusiness | FIN BOOK DOCS +operatorEvals | `common.compliance`, `business.customerRelationship` | evaluation, certificate | P1 | not looked up | 3 |
| neuropsychology | Neuropsychology practice | 621330 | soleProprietor smallBusiness | FIN BOOK DOCS +testBatteries | `business.customerRelationship`, `science.measurement` | test score, report | P2 | not looked up | 3 |
| mobileUltrasound | Mobile ultrasound service | 621512 | smallBusiness | FIN BOOK DOCS +scanVisits | `business.workEffort`, `common.place` | visit, study | P2 | not looked up | 3 |
| eatingDisorderClinic | Eating disorder clinic | 621420 | smallBusiness | FIN BOOK DOCS +recoveryPlans | `business.customerRelationship`, `science.measurement` | meal plan, weight | P2 | not looked up | 3 |
| homeInfusion | Home infusion pharmacy | 621610 | smallBusiness | FIN INV DOCS +infusionDeliveries | `business.shipment`, `business.customerRelationship` | delivery, nurse visit | P2 | not looked up | 3 |
| neuroRehab | Neurological rehab clinic | 621340 | smallBusiness | FIN BOOK DOCS +rehabDay | `business.customerRelationship`, `science.measurement` | therapy, outcome score | P2 | not looked up | 3 |
| warmingCenter | Warming center | 624221 | nonProfit | DOCS PEOPLE +warmingCots | `common.place`, `business.customerRelationship` | cot, nightly count | P2 | not looked up | 3 |
| communityFridge | Community fridge network | 624210 | nonProfit | INV +fridgeRestocks | `common.place`, `business.inventory` | fridge, restock | P0 | not looked up | 3 |
| hospitalityHouse | Hospital hospitality house | 624229 | nonProfit | FIN BOOK DOCS +familyRooms | `industry.hospitality.reservation`, `business.customerRelationship` | room night, referral | P2 | not looked up | 3 |
| leadAbatement | Lead abatement contractor | 562910 | smallBusiness | FIN CRM WORK DOCS +leadJobs | `business.project`, `common.compliance` | reading, job | P2 | not looked up | 3 |
| oilRecycler | Used oil collector | 562920 | smallBusiness | FIN FIELD DOCS +oilPickups | `business.shipment`, `common.compliance` | pickup, manifest | P1 | not looked up | 3 |
| crimeSceneCleaner | Crime and trauma scene cleaner | 562910 | smallBusiness | FIN DOCS FIELD +traumaJobs | `business.workEffort`, `common.compliance` | job, waste manifest | P2 | not looked up | 3 |
| signatureGatherer | Petition signature gatherer | 561990 | smallBusiness | FIN PEOPLE +petitionSheets | `business.workEffort`, `common.place` | sheet, turf | P1 | not looked up | 3 |
| bookIndexer | Book indexer | 561410 | soleProprietor smallBusiness | FIN CRM DOCS +indexProjects | `business.project`, `common.document` | project, entry | P0 | not looked up | 3 |
| stutteringClinic | Stuttering clinic | 621340 | soleProprietor smallBusiness | FIN BOOK DOCS +fluencySessions | `business.customerRelationship`, `science.measurement` | session, fluency score | P2 | not looked up | 3 |
| lowVisionClinic | Low vision clinic | 621320 | soleProprietor smallBusiness | FIN BOOK DOCS +visionAids | `business.customerRelationship`, `common.asset` | exam, device loan | P2 | not looked up | 3 |
| guideDogSchool | Guide dog school | 624120 | nonProfit | FIN DOCS PEOPLE +guideDogs | `common.asset`, `business.customerRelationship` | dog, skill | P1 | not looked up | 3 |
| tattooRemoval | Tattoo removal clinic | 621399 | soleProprietor smallBusiness | FIN BOOK DOCS +removalSessions | `business.customerRelationship`, `business.workEffort` | tattoo, session | P1 | not looked up | 3 |
| milkBank | Donor milk bank | 621991 | nonProfit | INV DOCS +milkBatches | `business.inventory`, `common.compliance` | donor, batch | P2 | not looked up | 3 |
| poisonCenter | Poison control center | 621999 | nonProfit | DOCS PEOPLE +exposureCalls | `business.customerRelationship`, `business.workEffort` | call, follow-up | P2 | not looked up | 3 |
| crisisLine | Crisis line | 624190 | nonProfit | DOCS PEOPLE +crisisShifts | `business.workEffort`, `common.person` | shift, call | P2 | not looked up | 3 |
| paraglidingSchool | Paragliding school | 611620 | soleProprietor smallBusiness | FIN BOOK DOCS +paraglideStudents | `business.subscription`, `science.measurement` | student, flight | P1 | not looked up | 3 |
| freedivingSchool | Freediving school | 611620 | soleProprietor smallBusiness | FIN BOOK +freediveCourses | `business.subscription`, `science.measurement` | course, dive | P1 | not looked up | 3 |
| passportExpediter | Passport and visa expediter | 561599 | soleProprietor smallBusiness | FIN CRM DOCS +passportRuns | `common.document`, `business.workEffort` | application, courier run | P1 | not looked up | 3 |
| falconryAbatement | Falconry bird abatement | 561710 | soleProprietor smallBusiness | FIN CRM ASSET +falconSites | `business.workEffort`, `common.asset` | site visit, bird | P1 | not looked up | 3 |
| choirSchool | Children's choir | 611610 | nonProfit | FIN BOOK SUBS +choirRehearsals | `business.subscription` | singer, rehearsal | P0 | not looked up | 3 |
| microschool | Microschool | 611110 | smallBusiness | FIN BOOK SUBS DOCS +microschoolMastery | `business.subscription`, `science.measurement` | student, mastery | P1 | not looked up | 3 |
| forestSchool | Forest preschool | 624410 | smallBusiness | FIN BOOK SUBS DOCS +forestDays | `business.subscription`, `common.place` | child, outing | P1 | not looked up | 3 |
| outdoorEducation | Outdoor education center | 611699 | nonProfit | FIN BOOK +schoolWeeks | `industry.hospitality.reservation`, `business.subscription` | school week, cabin | P1 | not looked up | 3 |
| mathCircle | Math circle | 611691 | nonProfit | FIN BOOK +circleSessions | `business.subscription` | session, student | P0 | not looked up | 3 |
| locksmithSchool | Locksmith school | 611519 | soleProprietor smallBusiness | FIN BOOK DOCS +lockPracticals | `business.subscription`, `common.compliance` | student, practical | P1 | not looked up | 3 |
| roboticsLeague | Youth robotics league | 611699 | nonProfit | FIN BOOK +roboticsMatches | `business.subscription` | team, match | P0 | not looked up | 3 |
| debateLeague | Speech and debate league | 611699 | nonProfit | FIN BOOK +debateRounds | `business.subscription` | entry, round | P0 | not looked up | 3 |
| modelUN | Model UN conference | 611699 | nonProfit | FIN BOOK +unDelegations | `business.subscription`, `business.project` | delegation, committee | P0 | not looked up | 3 |
| mockTrial | Mock trial program | 611699 | nonProfit | FIN BOOK +mockTrialRounds | `business.subscription` | team, round | P0 | not looked up | 3 |
| woolClasser | Wool classer | 115210 | soleProprietor smallBusiness | FIN CRM +clipClassing | `business.workEffort`, `business.product` | shed, clip | P0 | not looked up | 3 |
| horseDentist | Equine dentist | 115210 | soleProprietor smallBusiness | FIN CRM BOOK +floatVisits | `business.workEffort`, `common.asset` | barn visit, horse | P1 | not looked up | 3 |
| hoofTrimmer | Cattle hoof trimmer | 115210 | soleProprietor smallBusiness | FIN CRM BOOK +hoofVisits | `business.workEffort`, `common.asset` | dairy visit, cow | P1 | not looked up | 3 |
| bullStud | Bull stud | 115210 | smallBusiness | FIN ASSET INV DOCS +bullStraws | `common.asset`, `business.product` | bull, straw lot | P1 | not looked up | 3 |
| showCattleFitter | Show cattle fitter | 115210 | soleProprietor smallBusiness | FIN CRM BOOK +fittingShows | `business.workEffort`, `business.order` | show, animal | P0 | not looked up | 3 |
| equineRehab | Equine rehabilitation center | 115210 | smallBusiness | FIN ASSET BOOK +equineSessions | `common.asset`, `business.workEffort` | horse, session | P1 | not looked up | 3 |
| windshieldRepair | Mobile windshield repair | 811122 | soleProprietor smallBusiness | FIN CRM BOOK +glassJobs | `business.workEffort`, `business.order` | job, claim | P1 | not looked up | 3 |
| kiteboardSchool | Kiteboarding school | 611620 | soleProprietor smallBusiness | FIN BOOK +kiteLessons | `business.subscription`, `common.place` | lesson, spot | P0 | not looked up | 3 |
| hangGlidingSchool | Hang gliding school | 611620 | soleProprietor smallBusiness | FIN BOOK DOCS +hangFlights | `business.subscription`, `common.compliance` | student, flight | P1 | not looked up | 3 |
| locumTenens | Locum tenens agency | 561320 | smallBusiness | FIN CRM PEOPLE DOCS +locumAssignments | `business.workEffort`, `common.agreement` | assignment, provider | P2 | not looked up | 3 |
| auPairAgency | Au pair agency | 561311 | smallBusiness | FIN CRM DOCS +auPairMatches | `common.agreement`, `business.customerRelationship` | match, host family | P1 | not looked up | 3 |
| admissionsConsultant | College admissions consultant | 611710 | soleProprietor smallBusiness | FIN CRM +applicationTracker | `business.project`, `business.customerRelationship` | student, application | P0 | not looked up | 3 |
| brailleTranscriber | Braille transcription service | 541930 | soleProprietor smallBusiness | FIN CRM +brailleOrders | `business.order`, `business.workEffort` | book, page | P0 | not looked up | 3 |
| audioDescription | Audio description service | 512191 | soleProprietor smallBusiness | FIN CRM +describedTitles | `business.project`, `business.workEffort` | title, script | P0 | not looked up | 3 |
| patientAdvocate | Private patient advocate | 621999 | soleProprietor smallBusiness | FIN CRM DOCS +advocacyCases | `common.document`, `business.customerRelationship` | client, case | P1 | not looked up | 3 |
| dnaTesting | DNA and paternity testing site | 621511 | soleProprietor smallBusiness | FIN BOOK DOCS +dnaCollections | `common.compliance`, `business.order` | collection, case | P1 | not looked up | 3 |
| hippotherapy | Hippotherapy center | 621340 | smallBusiness | FIN BOOK ASSET DOCS +hippoSessions | `business.workEffort`, `common.asset` | session, horse | P1 | not looked up | 3 |
| artTherapy | Art therapy practice | 621330 | soleProprietor smallBusiness | FIN BOOK DOCS +artSessions | `business.workEffort`, `business.customerRelationship` | client, session | P1 | not looked up | 3 |
| dramaTherapy | Drama therapy practice | 621330 | soleProprietor smallBusiness | FIN BOOK DOCS +dramaGroups | `business.workEffort`, `business.customerRelationship` | group, session | P1 | not looked up | 3 |
| therapyDogs | Therapy dog organization | 813319 | nonProfit | FIN SUBS DOCS +therapyTeams | `business.subscription`, `common.compliance` | team, visit | P0 | not looked up | 3 |
| wildernessTherapy | Wilderness therapy program | 624110 | smallBusiness | FIN BOOK PEOPLE DOCS +fieldWeeks | `business.workEffort`, `common.compliance` | student, field week | P2 | not looked up | 3 |
| scalpMicro | Scalp micropigmentation studio | 812199 | soleProprietor smallBusiness | FIN BOOK +scalpSessions | `business.order`, `business.customerRelationship` | client, session | P0 | not looked up | 3 |
| electrolysis | Electrolysis studio | 812199 | soleProprietor smallBusiness | FIN BOOK +electrolysisTreatments | `business.order`, `business.customerRelationship` | client, treatment | P0 | not looked up | 3 |
| pilgrimageTours | Pilgrimage tour operator | 561520 | soleProprietor smallBusiness | FIN BOOK DOCS +pilgrimageTrips | `industry.hospitality.reservation`, `business.order` | trip, pilgrim | P1 | not looked up | 3 |
| chaplaincy | Chaplaincy service | 813110 | nonProfit | FIN PEOPLE +chaplainVisits | `business.workEffort` | site, visit | P0 | not looked up | 3 |
| anaplastologist | Anaplastology clinic | 339113 | soleProprietor smallBusiness | FIN BOOK DOCS +facialProstheses | `business.workEffort`, `business.customerRelationship` | patient, prosthesis | P1 | not looked up | 3 |
| ayurveda | Ayurveda wellness center | 621399 | soleProprietor smallBusiness | FIN BOOK POS +ayurvedaDays | `business.workEffort`, `business.customerRelationship` | consult, treatment | P0 | not looked up | 3 |
| dryEyeClinic | Dry eye clinic | 621320 | soleProprietor smallBusiness | FIN BOOK DOCS +dryEyeTreatments | `business.workEffort`, `business.customerRelationship` | patient, treatment | P1 | not looked up | 3 |
| scarCamouflage | Paramedical tattoo studio | 812199 | soleProprietor smallBusiness | FIN BOOK DOCS +scarSessions | `business.order`, `business.customerRelationship` | client, session | P0 | not looked up | 3 |
| ghostTour | Ghost walk tour company | 561520 | soleProprietor smallBusiness | FIN BOOK +ghostWalks | `industry.hospitality.reservation`, `business.order` | tour, stop | P0 | not looked up | 3 |
| chandelierCleaning | Chandelier cleaning service | 561790 | soleProprietor smallBusiness | FIN CRM WORK +chandelierJobs | `business.workEffort` | fixture, job | P0 | not looked up | 3 |
| searchRescue | Search and rescue team | 624230 | nonProfit | FIN PEOPLE DOCS +sarCallouts | `business.workEffort`, `common.compliance` | callout, member | P1 | not looked up | 3 |
| wildlifeRehab | Wildlife rehabilitation center | 813312 | nonProfit | FIN DOCS +wildlifePatients | `common.asset`, `common.compliance` | patient, treatment | P1 | not looked up | 3 |
| animalSanctuary | Farm animal sanctuary | 813312 | nonProfit | FIN SUBS +sanctuaryAnimals | `common.asset`, `business.subscription` | animal, sponsor | P0 | not looked up | 3 |
| insuranceSchool | Insurance pre-licensing school | 611410 | smallBusiness | FIN SUBS +prelicenseCourses | `business.subscription`, `business.workEffort` | student, course | P0 | not looked up | 3 |
| cnaSchool | Nursing assistant school | 611519 | smallBusiness | FIN SUBS DOCS +cnaCohorts | `business.subscription`, `common.compliance` | student, skill | P1 | not looked up | 3 |
| gunsmithSchool | Gunsmithing school | 611519 | smallBusiness | FIN SUBS +gunsmithStudents | `business.subscription`, `business.workEffort` | student, project | P0 | not looked up | 3 |
| farrierSchool | Farrier school | 611519 | soleProprietor smallBusiness | FIN SUBS +farrierStudents | `business.subscription`, `business.workEffort` | student, skill | P0 | not looked up | 3 |
| glassFusing | Glass fusing studio | 611610 | soleProprietor smallBusiness | FIN BOOK POS +fusingClasses | `business.order`, `business.subscription` | class, firing | P0 | not looked up | 3 |
| paintAndSip | Paint and sip studio | 611610 | soleProprietor smallBusiness | FIN BOOK POS +sipSessions | `business.order` | session, ticket | P0 | not looked up | 3 |
| weavingStudio | Weaving studio | 611610 | soleProprietor smallBusiness | FIN BOOK SUBS +weavingClasses | `business.order`, `business.subscription` | class, loom | P0 | not looked up | 3 |
| surrogacyAgency | Surrogacy agency | 624190 | smallBusiness | FIN CRM DOCS +surrogacyMatches | `business.project`, `common.agreement` | match, contract | P2 | not looked up | 3 |
| needleExchange | Harm reduction program | 624190 | nonProfit | FIN INV DOCS +harmReductionVisits | `business.workEffort`, `business.inventory` | visit, supply | P1 | not looked up | 3 |
| freeClinic | Free clinic | 621498 | nonProfit | FIN BOOK PEOPLE DOCS +freeClinicNights | `business.workEffort`, `business.customerRelationship` | patient, volunteer shift | P1 | not looked up | 3 |
| deathDoula | End-of-life doula | 624120 | soleProprietor smallBusiness | FIN CRM +vigilShifts | `business.workEffort`, `business.customerRelationship` | client, vigil shift | P0 | not looked up | 3 |
| brandAmbassador | Brand ambassador agency | 561320 | smallBusiness | FIN CRM PEOPLE +ambassadorEvents | `business.workEffort` | event, ambassador | P0 | not looked up | 3 |
| outplacement | Outplacement firm | 541612 | smallBusiness | FIN CRM +outplacementCandidates | `business.project`, `business.customerRelationship` | candidate, session | P0 | not looked up | 3 |
| catchBasinCleaning | Catch basin cleaning | 562998 | smallBusiness | FIN CRM WORK DOCS +basinCleanouts | `business.workEffort`, `common.compliance` | basin, manifest | P1 | not looked up | 3 |
| industrialWaterTreatment | Industrial water treatment service | 562998 | smallBusiness | FIN CRM INV +boilerWaterTests | `business.workEffort`, `science.measurement` | account, test | P1 | not looked up | 3 |
| executiveProtection | Executive protection firm | 561612 | smallBusiness | FIN CRM PEOPLE +protectionDetails | `business.workEffort` | detail, agent shift | P1 | not looked up | 3 |
| heavyEquipmentSchool | Heavy equipment operator school | 611519 | smallBusiness | FIN SUBS +operatorStudents | `business.subscription`, `business.workEffort` | student, skill | P0 | not looked up | 3 |
| commercialDivingSchool | Commercial diving school | 611519 | smallBusiness | FIN SUBS DOCS +diveStudents | `business.subscription`, `common.compliance` | student, dive | P1 | not looked up | 3 |
| battererIntervention | Batterer intervention program | 624190 | nonProfit | FIN DOCS +interventionGroups | `business.workEffort`, `common.compliance` | participant, session | P2 | not looked up | 3 |
| religiousSchool | Weekend religious school | 611110 | nonProfit | FIN SUBS +weekendClasses | `business.subscription` | student, class | P0 | not looked up | 3 |
| utilizationReview | Utilization review organization | 524292 | smallBusiness | FIN DOCS +reviewQueue | `business.workEffort` | request, review | P2 | not looked up | 3 |
| agingLifeCare | Geriatric care manager | 621399 | soleProprietor smallBusiness | FIN CRM DOCS +careClients | `business.customerRelationship`, `business.workEffort` | client, visit | P1 | not looked up | 3 |
| medicalTourism | Medical tourism facilitator | 561599 | smallBusiness | FIN CRM DOCS +patientTrips | `business.project`, `industry.hospitality.reservation` | patient, trip | P1 | not looked up | 3 |
| ketamineClinic | Ketamine clinic | 621112 | smallBusiness | FIN BOOK DOCS +ketamineSeries | `business.workEffort`, `business.customerRelationship` | patient, infusion | P2 | not looked up | 3 |
| neurofeedback | Neurofeedback practice | 621399 | soleProprietor smallBusiness | FIN BOOK DOCS +neurofeedbackSessions | `business.workEffort`, `business.customerRelationship` | client, session | P1 | not looked up | 3 |
| willedBody | Willed body program | 621991 | nonProfit | FIN DOCS +donorPlacements | `business.workEffort`, `common.document` | donor, placement | P2 | not looked up | 3 |
| privateAutopsy | Private autopsy service | 621512 | soleProprietor smallBusiness | FIN CRM DOCS +autopsyCases | `business.workEffort`, `common.document` | case, report | P2 | not looked up | 3 |
| lawyerReferral | Lawyer referral service | 541199 | nonProfit | FIN CRM +referralCalls | `business.workEffort` | caller, referral | P0 | not looked up | 3 |
| communityMediation | Community mediation center | 624190 | nonProfit | FIN DOCS +mediationCases | `business.workEffort` | case, session | P1 | not looked up | 3 |
| restorativeJustice | Restorative justice program | 624190 | nonProfit | FIN DOCS +justiceCircles | `business.workEffort` | referral, circle | P2 | not looked up | 3 |
| victimServices | Victim services program | 624190 | nonProfit | FIN DOCS +victimClients | `business.workEffort`, `business.customerRelationship` | client, service | P2 | not looked up | 3 |
| recoveryCenter | Peer recovery community center | 624190 | nonProfit | FIN DOCS +recoveryMeetings | `business.workEffort`, `business.customerRelationship` | participant, meeting | P1 | not looked up | 3 |
| mobileCrisis | Mobile crisis team | 621420 | nonProfit | FIN DOCS +crisisResponses | `business.workEffort` | call, response | P2 | not looked up | 3 |
| griefCenter | Children's grief center | 624190 | nonProfit | FIN DOCS +griefGroups | `business.subscription`, `business.workEffort` | family, group | P1 | not looked up | 3 |
| interiorPlantscaping | Interior plantscaping service | 561730 | smallBusiness | FIN CRM WORK +plantRoutes | `business.workEffort`, `business.subscription` | account, visit | P0 | not looked up | 3 |
| beerLineCleaning | Draft beer line cleaning service | 561790 | soleProprietor smallBusiness | FIN CRM WORK +lineCleanings | `business.workEffort`, `business.subscription` | account, cleaning | P0 | not looked up | 3 |
| stoneRestoration | Stone restoration company | 561790 | soleProprietor smallBusiness | FIN CRM WORK +stoneJobs | `business.project` | job, floor | P0 | not looked up | 3 |
| kitchenEquipmentRepair | Commercial kitchen equipment repair | 811310 | smallBusiness | FIN INV CRM WORK +kitchenCalls | `business.workEffort`, `common.asset` | call, part | P0 | not looked up | 3 |
| cohousing | Cohousing community | 813990 | nonProfit | FIN SUBS +cohousingShifts | `business.subscription`, `common.place` | household, work shift | P0 | not looked up | 3 |
| foodTestingLab | Food testing lab | 541380 | smallBusiness | FIN DOCS +foodSamples | `science.measurement`, `common.document` | sample, result | P1 | not looked up | 3 |
| imageConsultant | Image consultant | 812990 | soleProprietor smallBusiness | FIN BOOK CRM +imageSessions | `business.customerRelationship` | client, session | P0 | not looked up | 3 |
| personalShopper | Personal shopper | 812990 | soleProprietor smallBusiness | FIN CRM +shopperPulls | `business.order` | client, pull | P0 | not looked up | 3 |
| etiquetteSchool | Etiquette school | 611699 | soleProprietor smallBusiness | FIN BOOK +etiquetteClasses | `business.subscription` | student, class | P0 | not looked up | 3 |
| paperConservator | Paper conservator | 811490 | soleProprietor smallBusiness | FIN CRM DOCS +paperTreatments | `business.workEffort`, `common.document` | object, treatment | P0 | not looked up | 3 |
| textileConservator | Textile conservator | 811490 | soleProprietor smallBusiness | FIN CRM DOCS +textileTreatments | `business.workEffort`, `common.document` | textile, treatment | P0 | not looked up | 3 |
| artConservator | Fine art conservator | 811490 | soleProprietor smallBusiness | FIN CRM DOCS +artTreatments | `business.workEffort`, `common.document` | painting, treatment | P0 | not looked up | 3 |
| furnitureRestorer | Furniture restorer | 811420 | soleProprietor smallBusiness | FIN CRM WORK +furnitureJobs | `business.workEffort` | piece, job | P0 | not looked up | 3 |
| aedProgram | AED program manager | 561990 | smallBusiness | FIN DOCS SUBS +aedChecks | `common.asset`, `common.compliance` | device, check | P1 | not looked up | 3 |
| dyslexiaCenter | Dyslexia tutoring center | 611691 | soleProprietor smallBusiness | FIN BOOK +dyslexiaSessions | `business.subscription` | student, session | P0 | not looked up | 3 |
| remotePatientMonitoring | Remote patient monitoring service | 621999 | smallBusiness | FIN DOCS +rpmReadings | `science.measurement`, `business.customerRelationship` | patient, reading | P2 | not looked up | 3 |
| medicalInterpreters | Medical interpreting agency | 541930 | smallBusiness | FIN BOOK PEOPLE +interpreterJobs | `business.order`, `business.workEffort` | appointment, interpreter | P1 | not looked up | 3 |
| eggDonorAgency | Egg donor agency | 621991 | smallBusiness | FIN CRM DOCS +donorMatches | `business.project` | match, cycle | P2 | not looked up | 3 |
| sprayTanStudio | Spray tan studio | 812199 | soleProprietor smallBusiness | FIN BOOK POS +tanSessions | `industry.hospitality.reservation` | client, session | P0 | not looked up | 3 |
| permanentMakeup | Permanent makeup studio | 812199 | soleProprietor smallBusiness | FIN BOOK DOCS +pmuBookings | `industry.hospitality.reservation` | client, procedure | P1 | not looked up | 3 |
| hairBraiding | Hair braiding salon | 812112 | soleProprietor smallBusiness | FIN BOOK POS +braidBookings | `industry.hospitality.reservation` | client, style | P0 | not looked up | 3 |
| energyHealing | Energy healing practice | 812199 | soleProprietor smallBusiness | FIN BOOK +healingSessions | `industry.hospitality.reservation` | client, session | P0 | not looked up | 3 |
| countyJail | County jail | 922140 | government | FIN DOCS +jailCounts | `business.workEffort`, `common.compliance` | inmate, count | P2 | not looked up | 3 |
| gownRental | Gown rental shop | 532281 | soleProprietor smallBusiness | FIN BOOK POS +gownRentals | `business.order` | gown, rental | P0 | not looked up | 3 |
| furnitureRental | Furniture rental company | 532310 | smallBusiness | FIN INV CRM +furnitureLeases | `common.agreement`, `business.inventory` | lease, item | P0 | not looked up | 3 |
| artInstaller | Art installation company | 561990 | soleProprietor smallBusiness | FIN CRM WORK +artInstalls | `business.workEffort` | install, piece | P0 | not looked up | 3 |
| biobank | Biobank | 621991 | nonProfit | FIN INV DOCS +biobankSpecimens | `business.inventory`, `common.compliance` | specimen, consent | P2 | not looked up | 3 |
| marrowRegistry | Bone marrow donor registry | 621991 | nonProfit | FIN CRM DOCS +donorSearches | `business.customerRelationship`, `business.workEffort` | donor, search | P2 | not looked up | 3 |
| substituteTeacherAgency | Substitute teacher agency | 561320 | smallBusiness | FIN PEOPLE +subAssignments | `business.workEffort` | absence, sub | P0 | not looked up | 3 |
| homeCareRegistry | Caregiver registry | 561311 | smallBusiness | FIN CRM PEOPLE +caregiverMatches | `business.workEffort` | client, caregiver | P1 | not looked up | 3 |
| houseSitter | House sitting service | 812990 | soleProprietor smallBusiness | FIN BOOK +houseSits | `industry.hospitality.reservation` | home, stay | P0 | not looked up | 3 |
| householdStaffing | Household staffing agency | 561311 | smallBusiness | FIN CRM +householdPlacements | `business.order` | family, placement | P0 | not looked up | 3 |
| personalTrainer | Independent personal trainer | 812990 | soleProprietor smallBusiness | FIN BOOK SUBS +trainingSessions | `industry.hospitality.reservation`, `business.subscription` | client, session | P0 | not looked up | 3 |
| conciergeMedicine | Concierge medicine practice | 621111 | soleProprietor smallBusiness | FIN SUBS BOOK DOCS +conciergeMembers | `business.subscription` | member, visit | P2 | not looked up | 3 |
| newbornCare | Newborn care specialist agency | 621610 | soleProprietor smallBusiness | FIN BOOK PEOPLE +nightShifts | `business.workEffort` | family, night | P0 | not looked up | 3 |
| babyproofing | Babyproofing service | 238990 | soleProprietor smallBusiness | FIN CRM WORK +babyproofJobs | `business.workEffort` | home, install | P0 | not looked up | 3 |
| sleepConsultant | Infant sleep consultant | 812990 | soleProprietor smallBusiness | FIN BOOK +sleepPlans | `business.customerRelationship` | family, plan | P0 | not looked up | 3 |
| childbirthEducator | Childbirth educator | 611699 | soleProprietor smallBusiness | FIN BOOK +birthClasses | `business.subscription` | couple, series | P0 | not looked up | 3 |
| deafServicesCenter | Deaf services center | 624120 | nonProfit | FIN DOCS +deafServices | `business.workEffort`, `business.customerRelationship` | client, service | P1 | not looked up | 3 |
| serviceDogTrainer | Service dog organization | 812910 | nonProfit | FIN CRM +serviceDogs | `business.workEffort` | dog, placement | P0 | not looked up | 3 |
| orientationMobility | Orientation and mobility instructor | 621399 | soleProprietor smallBusiness | FIN BOOK DOCS +mobilityLessons | `business.workEffort` | client, lesson | P1 | not looked up | 3 |
| assistiveTechnology | Assistive technology provider | 621399 | smallBusiness | FIN INV DOCS +atDevices | `business.order`, `common.asset` | client, device | P1 | not looked up | 3 |
| athleticTrainerService | Contract athletic trainer service | 621340 | smallBusiness | FIN DOCS PEOPLE +athleteInjuries | `business.workEffort` | athlete, injury | P2 | not looked up | 3 |
| homelessDayCenter | Homeless day center | 624221 | nonProfit | FIN DOCS +dayCenterVisits | `business.workEffort`, `business.customerRelationship` | guest, service | P1 | not looked up | 3 |
| tinyHomeVillage | Tiny home village | 624229 | nonProfit | FIN DOCS +villageHomes | `business.subscription`, `common.place` | home, resident | P1 | not looked up | 3 |
| safeParking | Safe parking program | 624229 | nonProfit | FIN DOCS +safeLots | `business.workEffort`, `common.place` | lot, space | P1 | not looked up | 3 |
| streetOutreach | Street outreach team | 624221 | nonProfit | FIN DOCS +outreachContacts | `business.workEffort`, `business.customerRelationship` | contact, location | P1 | not looked up | 3 |
| dentalStaffing | Dental staffing agency | 561320 | smallBusiness | FIN PEOPLE +dentalShifts | `business.workEffort` | office, shift | P0 | not looked up | 3 |
| wheelchairSeating | Wheelchair seating clinic | 621399 | soleProprietor smallBusiness | FIN DOCS +seatingOrders | `business.order`, `business.workEffort` | client, chair | P1 | not looked up | 3 |
| compressionFitter | Compression garment fitter | 446199 | soleProprietor smallBusiness | FIN BOOK POS +compressionFittings | `business.order` | client, garment | P1 | not looked up | 3 |
| mobileGrooming | Mobile pet groomer | 812910 | soleProprietor smallBusiness | FIN BOOK +groomStops | `industry.hospitality.reservation` | pet, appointment | P0 | not looked up | 3 |
| mobileShower | Mobile shower and laundry program | 624229 | nonProfit | FIN DOCS +showerSites | `business.workEffort` | site, guest | P0 | not looked up | 3 |
| mobileClinic | Mobile health clinic | 621498 | nonProfit | FIN BOOK DOCS +clinicStops | `business.workEffort` | stop, visit | P1 | not looked up | 3 |
| teenCourt | Teen court | 624190 | nonProfit | FIN DOCS +teenHearings | `business.workEffort` | case, hearing | P1 | not looked up | 3 |
| kinshipCare | Kinship navigator program | 624110 | nonProfit | FIN DOCS +kinshipFamilies | `business.workEffort`, `business.customerRelationship` | family, referral | P1 | not looked up | 3 |
| familyPreservation | Family preservation program | 624190 | nonProfit | FIN DOCS +preservationVisits | `business.workEffort` | family, visit | P2 | not looked up | 3 |
| homeVisiting | Nurse home visiting program | 621610 | nonProfit | FIN DOCS +nurseVisits | `business.workEffort` | mother, visit | P2 | not looked up | 3 |
| earlyIntervention | Early intervention provider | 621340 | smallBusiness | FIN BOOK DOCS +eiSessions | `business.workEffort` | child, session | P2 | not looked up | 3 |
| fatherhoodProgram | Fatherhood program | 624190 | nonProfit | FIN DOCS +fatherClasses | `business.subscription` | father, class | P1 | not looked up | 3 |
| youthCenter | Youth center | 624110 | nonProfit | FIN SUBS +youthPrograms | `business.subscription` | member, program | P0 | not looked up | 3 |
| apprenticeshipProgram | Registered apprenticeship sponsor | 611519 | nonProfit | FIN DOCS +apprenticeHours | `business.workEffort` | apprentice, hours | P1 | not looked up | 3 |
| supportedEmployment | Supported employment provider | 624310 | nonProfit | FIN DOCS +jobCoaching | `business.workEffort` | client, job | P2 | not looked up | 3 |
| onlineProctoring | Online proctoring service | 611710 | smallBusiness | FIN BOOK +proctorSessions | `business.workEffort` | exam, session | P0 | not looked up | 3 |
| studyAbroadProvider | Study abroad provider | 611710 | smallBusiness | FIN CRM DOCS +abroadPrograms | `business.order` | student, program | P1 | not looked up | 3 |
| exchangeStudentProgram | Exchange student program | 611710 | nonProfit | FIN DOCS +hostPlacements | `business.workEffort` | student, host family | P1 | not looked up | 3 |
| militaryAcademy | Military boarding school | 611110 | smallBusiness | FIN SUBS DOCS +cadetRoster | `business.subscription` | cadet, term | P1 | not looked up | 3 |
| sportsAcademy | Sports boarding academy | 611620 | smallBusiness | FIN SUBS BOOK +academyAthletes | `business.subscription` | athlete, session | P0 | not looked up | 3 |
| bikeFitStudio | Bike fit studio | 611620 | soleProprietor smallBusiness | FIN BOOK +bikeFits | `industry.hospitality.reservation` | rider, fit | P0 | not looked up | 3 |
| debrisMonitoring | Disaster debris monitoring firm | 541620 | smallBusiness | FIN DOCS +debrisLoads | `common.compliance`, `business.workEffort` | load, ticket | P1 | not looked up | 3 |
| disasterRecoveryConsultant | Disaster recovery grants consultancy | 541611 | smallBusiness | FIN CRM DOCS +recoveryProjects | `business.project`, `common.compliance` | project, worksheet | P1 | not looked up | 3 |
| wildlifeControl | Nuisance wildlife control | 561710 | smallBusiness | FIN CRM WORK +wildlifeTraps | `business.workEffort` | trap, exclusion | P1 | not looked up | 3 |
| travelVaccineClinic | Travel vaccine clinic | 621111 | smallBusiness | FIN BOOK DOCS +travelShots | `industry.healthcare.encounter`, `personal.health` | destination, certificate | P0 | not looked up | 3 |
| palliativeCare | Palliative care practice | 621111 | smallBusiness | FIN BOOK DOCS +palliativePlans | `industry.healthcare.carePlan`, `industry.healthcare.encounter` | goals conversation | P1 | not looked up | 3 |
| medicalAlertMonitoring | Medical alert monitoring | 561621 | smallBusiness | FIN SUBS DESK +alertEvents | `business.subscription`, `common.asset` | device, alarm event | P1 | not looked up | 3 |
| vetReferenceLab | Veterinary reference lab | 541940 | smallBusiness | FIN DOCS +vetAccessions | `personal.pets` | accession, panel | P1 | not looked up | 3 |
| rowSpraying | Right-of-way spraying contractor | 561730 | smallBusiness | FIN WORK DOCS +rowSpraying | `business.workEffort`, `common.compliance` | mile, spray record | P1 | not looked up | 3 |
| methLabCleanup | Meth lab cleanup | 562910 | smallBusiness | FIN WORK DOCS +methCleanups | `business.workEffort`, `common.compliance` | sample, clearance | P2 | not looked up | 3 |
| documentDrying | Document drying service | 561990 | smallBusiness | FIN WORK DOCS +dryingBoxes | `business.workEffort` | box, freeze-dry cycle | P1 | not looked up | 3 |
| seminary | Seminary | 611310 | nonProfit | FIN BOOK DOCS +seminaryTerms | `industry.education.course`, `industry.education.grade` | field placement | P0 | not looked up | 3 |
| uvDisinfection | UV disinfection service | 561720 | smallBusiness | FIN SUBS WORK +uvCycles | `business.workEffort` | room, cycle | P0 | not looked up | 3 |
| biosafetyCertifier | Biosafety cabinet certifier | 541380 | smallBusiness | FIN WORK DOCS +cabinetTests | `common.asset` | cabinet, airflow test | P1 | not looked up | 3 |
| vivariumOperator | Vivarium operator | 541715 | smallBusiness | FIN DOCS +vivariumCages | `common.compliance` | cage, protocol | P2 | not looked up | 3 |
| dosimetryBadges | Dosimetry badge service | 541380 | smallBusiness | FIN SUBS DOCS +doseBadges | `business.subscription` | badge, dose reading | P1 | not looked up | 3 |
| perfusionService | Perfusion service | 621999 | smallBusiness | FIN DOCS +perfusionCases | `industry.healthcare.encounter` | case, pump record | P1 | not looked up | 3 |
| catalyticRecycler | Catalytic converter recycler | 423930 | smallBusiness | FIN INV DOCS +converterLots | `business.order` | converter, assay lot | P1 | not looked up | 3 |
| giftedProgram | Gifted enrichment program | 611710 | nonProfit | FIN BOOK +giftedClusters | `industry.education.course`, `industry.education.enrolment` | testing, cluster | P0 | not looked up | 3 |
| gleaningNetwork | Gleaning network | 624210 | nonProfit | FIN PEOPLE +gleans | `common.event` | glean, pounds | P0 | not looked up | 3 |
| timebank | Timebank | 813319 | nonProfit | FIN PEOPLE +timeCredits | `common.membership` | hour credit, request | P0 | not looked up | 3 |

## Industry apps

### +patientChart
The clinical record of a practice: registration, problems, allergies, medications, immunizations, vitals, visit notes,
orders, results and care plans; a specialty's own charting is its own app (`+dentalChart`, `+eyeCare`). Users:
doctorOffice, dentalOffice, orthodontist, optometrist, chiropractor, therapyPractice, mentalHealthPractice,
substanceUseTreatment, urgentCare, homeHealth, hospice, nursingHome, medSpa, `ambulatorySurgery`, `imagingCenter`,
`dialysisCenter`, `hearingClinic`, `acupunctureClinic`, `birthCenter`, `fertilityClinic`.
- patient list — list report — has: `universal.screen.recordTable` over `industry.healthcare.patient.patient`
- patient chart — object page — has: industry.healthcare.patient.patientChart
- patient banner — card — has: industry.healthcare.patient.patientBannerCard
- history timeline — activity view — has: industry.healthcare.patient.patientHistory
- registration — create and edit form — pattern: wizard
- problem list — list report — pattern: list report
- allergies — list report — pattern: list report
- medication list — list report — pattern: list report
- immunizations and registry reporting — list report — pattern: list report — for: vaccinates
- note templates by visit type — settings — pattern: settings
- sign a note, and addenda — wizard — has: `universal.composed.noteSigning`
- clinic day — calendar — has: `universal.screen.recordCalendar` over `industry.healthcare.encounter.encounter`
- visit note — transaction entry — has: industry.healthcare.encounter.encounterDetail
- encounter list — list report — has: `universal.screen.recordTable` over `industry.healthcare.encounter.encounter`
- care plan — object page — has: industry.healthcare.carePlan.carePlanDetail
- vitals trend — analytical list — has: `universal.screen.recordChart` over `personal.health.vital` (a lens from `vitalSignEntry` needed)
- results inbox — worklist — pattern: worklist
Models: existing `industry.healthcare.patient.patient`, `relatedPerson`, `industry.healthcare.encounter.encounter`,
`practitionerRole`, `vitalSignEntry`, `industry.healthcare.carePlan.carePlan`, `goal`, `activity`; missing
`industry.healthcare.clinical` (condition, allergyIntolerance, medicationRequest, immunization, serviceRequest,
diagnosticReport, observation, clinicalNote, psychotherapyNote), `common.consent` (with a Part 2 purpose).

### +claimsBilling
Charge capture to cash: charges with codes, claims, eligibility, clearinghouse hand-off, remittance posting, denials,
patient statements. Users: doctorOffice, dentalOffice, orthodontist, optometrist, chiropractor, therapyPractice,
mentalHealthPractice, substanceUseTreatment, urgentCare, medicalLab, ambulance, homeHealth, hospice, nursingHome,
`ambulatorySurgery`, `imagingCenter`, `dialysisCenter`, `hearingClinic`, `dmeSupplier`, `acupunctureClinic`,
`birthCenter`, `fertilityClinic`.
- claims overview — overview — has: industry.healthcare.claim.claimsOverview
- claim list — list report — has: industry.healthcare.claim.claimList
- claim — object page — has: industry.healthcare.claim.claimDetail
- code the visit (E/M level, ICD-10, CPT) — transaction entry — pattern: transaction entry
- charge entry — transaction entry — pattern: transaction entry
- eligibility check — create and edit form — pattern: create and edit form
- remittance posting — reconciliation — has: business.payment.applyPayment (835 lines and adjustment codes: missing)
- denial queue — worklist — pattern: worklist
- aging by payer — analytical list — has: business.invoice.agingChart
- patient statement — document view — has: business.invoice.statement
- prior authorizations and predeterminations — worklist — pattern: worklist
- patient cost estimate (procedures, coverage, patient share) — transaction entry — pattern: transaction entry
- fee schedules per payer — list report — pattern: list report
Models: existing `industry.healthcare.claim.claim`, `claimLine`, `business.invoice.invoice`, `business.payment.payment`,
`paymentApplication`; missing `industry.healthcare.coverage` (coverage, eligibilityCheck), `industry.healthcare.billing`
(charge, remittance, remittanceLine, denial, feeSchedule, patientStatement, superbill, priorAuthorization,
costEstimate).

### +patientPortal
The patient's side: appointments, forms and consents, messages, results, statements and payments. Users: doctorOffice,
dentalOffice, orthodontist, optometrist, chiropractor, therapyPractice, mentalHealthPractice, urgentCare,
`imagingCenter`, `hearingClinic`, `acupunctureClinic`, `birthCenter`, `fertilityClinic`.
- portal home — overview — has: `universal.screen.recordTotals`
- book a visit — booking — has: universal.screen.booking
- intake forms — wizard — has: universal.composed.wizard
- messages — activity view — has: common.communication.threadView
- results — list report — has: `universal.screen.recordTable` over `personal.health.labResult`
- pay a statement — checkout — pattern: checkout
Models: existing `common.communication.thread`, `message`, `business.payment.payment`; missing `business.appointment`,
`common.consent`, intake form response.

### +prescribing
Prescriptions and the medication record: new prescriptions sent electronically, controlled substances under EPCS with
two-factor signing, the state PDMP check, refill and renewal requests, and drug and allergy interaction alerts. Users:
doctorOffice, urgentCare, mentalHealthPractice, substanceUseTreatment, dentalOffice, optometrist, `birthCenter`,
`fertilityClinic`.
- prescribe — transaction entry — pattern: transaction entry
- sign a controlled substance prescription (EPCS) — wizard — has: `universal.composed.controlledSigning`
- PDMP check — create and edit form — pattern: create and edit form
- refill and renewal requests — worklist — has: `universal.rule.approvalInbox`
- interaction alerts — worklist — pattern: worklist
- prescriptions sent and their status — list report — pattern: list report

Models: `industry.healthcare.patient.patient`; missing *medicationRequest*, *allergyIntolerance*, *refillRequest*,
*pdmpCheck*, *interactionAlert*.

### +ordersReferrals
Orders out and back: lab and imaging orders, open orders until their results arrive, referrals to specialists tracked
until the consult note returns, and referrals received. Users: doctorOffice, urgentCare, optometrist, chiropractor,
therapyPractice, `ambulatorySurgery`, `imagingCenter`, `birthCenter`, `fertilityClinic`.
- order a lab or imaging test — transaction entry — pattern: transaction entry
- open orders awaiting results — worklist — pattern: worklist
- refer a patient — wizard — pattern: wizard
- referrals out until the consult note returns — kanban — pattern: kanban
- referrals received — worklist — pattern: worklist
- specialists and facilities — list report — has: `common.party.directory`

Models: `common.party`; missing *serviceRequest*, *diagnosticReport*, *referral*.

### +careQuality
Care beyond the visit: screenings and vaccines each patient is due, registries of chronic patients, care plans and
their activities, chronic care management minutes billed monthly, and quality measures for MIPS. Users: doctorOffice.
- care gaps (screenings and vaccines due) — worklist — pattern: worklist
- chronic patient registries — analytical list — pattern: analytical list
- care plans — list report — has: `universal.screen.recordTable` over `industry.healthcare.carePlan.carePlan`
- care activities — kanban — has: `universal.screen.recordBoard` over `industry.healthcare.carePlan.activity`
- chronic care management minutes by patient and month — transaction entry — pattern: transaction entry
- quality measures (MIPS) — analytical list — pattern: analytical list

Models: `industry.healthcare.carePlan` (carePlan, goal, activity); missing *careGap*, *registry*, *ccmTimeEntry*,
*qualityMeasure*.

### +telehealth
Visits by video: the virtual waiting room, the video visit beside the note, telehealth consent and where the patient was
for the visit. Users: doctorOffice, urgentCare, mentalHealthPractice, substanceUseTreatment, therapyPractice,
`fertilityClinic`.
- virtual waiting room — worklist — pattern: worklist
- video visit — object page — has: `universal.composed.videoVisit`
- telehealth consent — document view — has: `common.agreement.signaturePanel`
- telehealth visits — list report — pattern: list report

Models: `industry.healthcare.encounter.encounter`; missing *videoSession*, *telehealthConsent*.

### +practiceCompliance
A practice's HIPAA and payer duties: who opened which chart, patient requests for their records, business associate
agreements, breaches and privacy incidents, and each provider's licences, credentialing and payer enrollment. Users:
doctorOffice, dentalOffice, orthodontist, optometrist, chiropractor, therapyPractice, mentalHealthPractice,
substanceUseTreatment, urgentCare, `ambulatorySurgery`, `imagingCenter`, `dialysisCenter`, `hearingClinic`, `ambulance`,
`medicalLab`, `acupunctureClinic`, `birthCenter`, `fertilityClinic`.
- chart access audit — list report — has: `universal.composed.accessAudit`
- records requests (right of access) — worklist — pattern: worklist
- business associate agreements — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- breaches and privacy incidents — list report — pattern: list report
- providers — list report — has: `universal.screen.recordTable` over `industry.healthcare.encounter.practitionerRole`
- credentialing and payer enrollment (CAQH, revalidation) — worklist — pattern: worklist

Models: `industry.healthcare.encounter.practitionerRole`, `common.agreement`; missing *accessAuditEntry*,
*recordsRequest*, *privacyIncident*, *payerEnrollment*.

### +dentalChart
The dental record and the work it plans: the tooth chart and perio chart, a phased treatment plan with a fee per
procedure, the plan presented and signed, the X-rays and photos, and the lab cases that go out for crowns, bridges,
dentures and aligners and come back for a seating visit. Users: dentalOffice, orthodontist.
- tooth chart (conditions and work by tooth and surface) — document view — has: `universal.composed.toothChart`
- perio chart (pocket depths, bleeding, recession) — transaction entry — pattern: transaction entry
- treatment plan (phases, procedures by CDT code, fees) — object page — pattern: object page
- case presentation and acceptance — wizard — pattern: wizard
- X-rays and intraoral photos — gallery — has: `universal.composed.clinicalImages`
- procedure codes and fees (CDT) — list report — pattern: list report
- lab cases out and due back — worklist — pattern: worklist
- lab case (prescription, shade, lab, due date, seating visit) — object page — pattern: object page
Models: existing `industry.healthcare.patient.patient`, `industry.healthcare.encounter.encounter`,
`common.agreement.agreement`; missing `toothCondition`, `perioReading`, `treatmentPlan`, `treatmentPhase`,
`plannedProcedure`, `procedureCode`, `dentalImage`, `labCase`.

### +orthoTreatment
An orthodontic case from start to retention: the treatment contract with its fee, down payment, monthly plan and
insurance portion, the appliances fitted, the adjustment visits, and progress against the plan. Users: orthodontist.
- treatment contracts — list report — pattern: list report
- treatment contract (fee, down payment, monthly plan, insurance portion) — object page — pattern: object page
- contract payment plan and balance — analytical list — has: business.invoice.agingChart
- appliances (brackets, aligners, retainers) — list report — pattern: list report
- adjustment visits due — worklist — pattern: worklist
- treatment progress (stages and photos) — activity view — pattern: object page
Models: existing `business.payment.payment`, `common.agreement.agreement`; missing `treatmentContract`,
`contractInstallment`, `appliance`, `adjustmentVisit`.

### +eyeCare
The eye exam and what it prescribes: refraction and health findings, glasses and contact lens prescriptions, and the
optical orders sent to the lab and picked up. Users: optometrist.
- eye exam (refraction, acuity, pressure, health findings) — transaction entry — pattern: transaction entry
- prescriptions (glasses and contact lenses) — list report — pattern: list report
- optical orders (frame, lenses, lab, pickup) — worklist — pattern: worklist
- optical order — object page — pattern: object page
Models: existing `industry.healthcare.patient.patient`, `business.product.product`; missing `eyeExam`,
`lensPrescription`, `opticalOrder`.

### +homeCare
Care delivered in the client's home: visit schedule by caregiver, electronic visit verification (clock in and out at
the home), care tasks, visit notes, assessments, caregiver matching. Users: homeHealth, hospice, seniorHomeCare.
- visit schedule — calendar — has: `universal.screen.recordCalendar` over `industry.professionalServices.utilization.staffingAssignment`
- today's visits (caregiver) — mobile task — pattern: mobile task
- visit map — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- care plan — object page — has: industry.healthcare.carePlan.carePlanDetail
- care tasks — kanban — has: `universal.screen.recordBoard` over `industry.healthcare.carePlan.activity`
- EVV exceptions — worklist — pattern: worklist
- OASIS assessment (home health) — wizard — has: `universal.composed.oasisAssessment`
Models: existing `industry.healthcare.carePlan.*`, `business.humanResources.employee`, `business.workEffort.timeEntry`;
missing visit with EVV fields (location, method, exception), careTask, caregiverMatch, oasisAssessment, episode,
benefitPeriod, idtMeeting (hospice).

### +residentCare
Care in a facility or day center: census, beds and admissions, medication administration (eMAR), activities of daily
living, incidents, assessments, service-level charges. Users: assistedLiving, nursingHome, substanceUseTreatment
(residential), adultDayCare (participants and daily attendance instead of beds).
- census and beds — kanban — has: `universal.screen.recordBoard` over `industry.hospitality.room.room` (a bed board variant: missing)
- resident list — list report — has: `universal.screen.recordTable` over `industry.healthcare.patient.patient`
- resident — object page — has: industry.healthcare.patient.patientChart
- medication pass (eMAR) — mobile task — has: `universal.composed.treatmentSheet`
- ADL charting — mobile task — pattern: mobile task
- incidents — list report — pattern: list report
- daily attendance (adult day) — task list — has: industry.education.enrolment.takeAttendance
- MDS assessment (nursing home) — wizard — pattern: list report
- monthly charges — transaction entry — has: industry.hospitality.stay.folio
Models: existing `industry.healthcare.patient.patient`, `industry.healthcare.carePlan.*`, `industry.hospitality.room.room`,
`industry.hospitality.stay.folioCharge`; missing resident (or a patient role), bed, admission, discharge,
medicationAdministration, adlRecord, incident (common.compliance), mdsAssessment, serviceLevel.

### +clinicalLab
Specimen to report: orders from clients, accessioning, specimen tracking, results by instrument, QC, reports and
corrected reports. Users: medicalLab (the research lab's `bench` app is its research counterpart).
- order intake — transaction entry — pattern: transaction entry
- accessioning — mobile task — pattern: mobile task
- specimen tracking — list report — pattern: list report
- result entry and review — worklist — pattern: worklist
- QC chart — analytical list — has: `universal.screen.recordTotals` over `industry.manufacturing.qualityInspection.inspectionResult`
- report — document view — has: universal.docs.report
Models: existing `science.sample.*`, `science.assay.*`, `science.instrument.*`, `industry.healthcare.patient.patient`;
missing testOrder, specimen (clinical), result, qcRun, labReport with corrections kept.

### +emsRun
An ambulance run from call to claim: dispatch, crew and unit, patient care report in NEMSIS form, signatures,
physician certification statement, hand-off to billing. Users: ambulance.
- dispatch board — kanban — has: business.shipment.dispatchBoard
- units — map — has: `universal.screen.recordBoard` over `industry.travel.carrier.vehicle`
- patient care report — transaction entry — pattern: transaction entry
- vehicle check — task list — pattern: task list
- run list — list report — pattern: list report
Models: existing `common.asset.asset`, `industry.travel.carrier.vehicle`, `industry.healthcare.encounter.encounter`;
missing run, patientCareReport, crewAssignment, pcs.

### +routeService
Recurring stops on fixed routes: containers placed at customer sites, stop-level service confirmation with photo,
missed-stop handling, weight tickets, disposal or destruction records, certificates. Differs from FIELD, which books
visits; here the route is the unit of work. Users: wasteHauler, documentShredding, `foodDistributor`, `courierDelivery`,
`recordsStorage`.
- route map — map — has: `universal.screen.recordMap` over `industry.travel.route.route`
- driver's route — mobile task — pattern: mobile task
- dispatch — kanban — has: business.shipment.dispatchBoard
- containers — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- missed stops — worklist — pattern: worklist
- certificate of destruction — document view — has: universal.docs.letter
Models: existing `common.asset.asset`, `assetEvent`, `industry.travel.route.route`, `business.subscription.subscription`,
`common.place.place`; missing container (asset subtype), stop, serviceEvent, weightTicket, disposalSite,
chainOfCustody, certificateOfDestruction.

### +chemicalApplications
Records of each pesticide, fertilizer or pool chemical applied: product and its EPA registration number, rate, area,
target, weather, applicator and licence, re-entry interval, customer notice. Users: pestControl, landscaping,
poolService, `customAgServices`, `treeService`.
- application log — list report — pattern: list report
- record application — mobile task — pattern: mobile task
- product labels — list report — has: `universal.screen.recordTable` over `business.product.product`
- applicator licences — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- state use report — report — pattern: report
Models: existing `business.product.product`, `business.inventory.movement`, `common.place.place`; missing
chemicalApplication, credential (common.compliance), waterReading (common.compliance reading).

### +guardTour
Posts and patrols: sites with post orders, guard shifts, checkpoint scans on tours, daily activity and incident reports
sent to clients. Users: securityGuard.
- post schedule — calendar — has: `universal.screen.recordCalendar` over `business.humanResources.leaveRequest` (a shift scheduler: pattern: calendar)
- guard's shift — mobile task — pattern: mobile task
- sites — map — has: `universal.screen.recordMap` over `common.place.place`
- post orders — document view — has: common.document.reader
- incident report — create and edit form — has: universal.collection.form
- client report — report — pattern: report
Models: existing `common.place.place`, `common.document.document`, `business.humanResources.employee`; missing post,
postOrder, checkpoint, tourScan, dailyActivityReport, incidentReport, shift.

### +staffing
Job orders from clients filled by candidates: sourcing, submissions, placements, weekly timesheets, bill and pay rates,
client invoicing. Users: staffingAgency, `farmLaborContractor`.
- job orders — list report — pattern: list report
- candidate pipeline — kanban — has: business.customerRelationship.pipelineBoard
- candidate — object page — has: common.party.personProfile
- placements — gantt — has: `universal.screen.recordCalendar` over `industry.professionalServices.utilization.staffingAssignment`
- timesheets — transaction entry — has: business.workEffort.timesheet
- rates — list report — has: industry.professionalServices.rateCard.rateCardEditor
Models: existing `industry.professionalServices.utilization.staffingAssignment`, `rateCard`, `roleRate`,
`business.humanResources.partySkill`, `business.workEffort.timeEntry`; missing jobOrder, candidate, submission,
placement, backgroundCheck (with FCRA consent).

### +contactCenter
Calls handled for clients: client accounts with scripts, call queue, dispositions, messages taken and relayed, QA scoring,
billing by minute or call. Users: callCenter, `collectionAgency`.
- live queue — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- call screen — transaction entry — pattern: transaction entry
- scripts — document view — has: common.document.reader
- service levels — overview — has: `universal.screen.recordTotals` over `business.support.supportTotal`
- QA review — worklist — has: business.humanResources.reviewForm
Models: existing `business.support.supportCase`, `caseUpdate`, `common.communication.message`; missing callRecord,
clientAccount, script, disposition, qaScore, usage per client (`business.subscription.usageRecord` fits).

### +travelBooking
Trips sold to travellers: quotes, itineraries across suppliers, payments and final balances, supplier commissions,
travel documents. Users: travelAgency.
- trips — list report — has: industry.travel.reservation.bookingList
- trip — object page — has: industry.travel.reservation.trip
- book — wizard — has: industry.travel.reservation.bookTrip
- trip board — kanban — has: `universal.screen.recordBoard` over `industry.travel.reservation.booking`
- fare compare — analytical list — has: industry.travel.fare.fareCompare
- commissions — reconciliation — pattern: reconciliation
- itinerary — document view — has: universal.docs.report
Models: existing `industry.travel.reservation.*` (booking, passenger, segment), `industry.travel.fare.*`; missing
supplierBooking (hotel, cruise, tour), commission, travellerDocument (passport sensitive).

### +eventPlanning
Events for clients: timeline, vendors, budget, guest list and RSVPs, seating, run of show. Users: eventPlanner.
- events — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- event — object page — has: common.event.eventSummaryCard
- checklist — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- budget — transaction entry — has: business.budget.budgetGrid
- guests and RSVPs — list report — has: common.event.rsvpCard
- seating — canvas — has: `universal.screen.recordCards` over `common.place.place`
- run of show — document view — has: `universal.screen.recordCalendar` over `common.event.event`
Models: existing `common.event.event`, `participation`, `business.budget.*`, `business.procurement.supplier`; missing
vendorBooking, runOfShowItem, seatingTable.

### +studentRecords
A school's records: admissions, enrolment, classes, attendance, grades, report cards, transcripts, guardians. Users:
privateSchool, vocationalSchool, `privateCollege`.
- admissions — kanban — has: `universal.screen.recordBoard` over `industry.education.enrolment.enrolment`
- students — list report — has: industry.education.student.studentList
- student — object page — has: industry.education.student.studentProfile
- homerooms — card list — has: industry.education.student.homeroomCards
- course catalog — list report — has: industry.education.course.courseCatalog
- schedule — calendar — has: industry.education.course.weeklySchedule
- roster — list report — has: industry.education.enrolment.roster
- take attendance — mobile task — has: industry.education.enrolment.takeAttendance
- gradebook — transaction entry — has: industry.education.grade.gradebook
- transcript — document view — has: industry.education.grade.transcript
- report card — document view — pattern: document view
Models: existing `industry.education.student.*`, `course.*`, `enrolment.*`, `grade.*`; missing application, reportCard,
immunizationRecord, clockHours (vocational), tuitionPlan.

### +lessons
Private and small-group lessons: recurring lesson slots per teacher, makeups and credits, lesson packs, progress notes,
recitals. Users: tutoringCenter, drivingSchool, musicLessons, `musicStore`, `equestrianCenter`.
- teacher schedule — calendar — has: industry.education.course.weeklySchedule
- book or reschedule — booking — has: universal.screen.booking
- students — list report — has: industry.education.student.studentList
- progress notes — activity view — has: universal.note.notesThread
- lesson packs and credits — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- recital — object page — has: common.event.eventSummaryCard
Models: existing `industry.education.student.student`, `guardian`, `business.subscription.*`, `common.event.event`;
missing lessonSeries, makeupCredit, lessonPack, progressNote; `business.appointment`.

### +courses
Self-paced and cohort courses: modules and lessons, progress, quizzes, certificates, drip schedule. Users: onlineCourse,
vocationalSchool, drivingSchool (classroom hours), `privateCollege`.
- course catalog — card list — has: industry.education.course.courseCatalog
- course outline — hierarchy view — has: `universal.screen.recordTree` over `common.document.section`
- lesson player — document view — has: common.media.player
- quiz — wizard — has: universal.composed.wizard
- learner progress — analytical list — has: `universal.screen.recordTotals` over `industry.education.grade.grade`
- certificate — document view — has: universal.docs.letter
Models: existing `industry.education.course.course`, `industry.education.grade.assignment`, `grade`,
`common.media.mediaItem`; missing module, lesson, lessonProgress, quiz, certificate.

### +childCare
A child care center or home daycare: check-in and out with authorized pickup, ratios by room, daily reports to parents,
meals for CACFP, immunization and allergy records, subsidy authorizations and tuition billing. Users: childCare (daycare,
preschool, after-school).
- sign in and out — mobile task — has: `universal.composed.childSignOut` (signature and pickup check)
- rooms and ratios — overview — pattern: overview
- children — list report — has: industry.education.student.studentList
- child — object page — has: industry.education.student.studentProfile
- daily report — activity view — has: universal.note.notesThread
- meal count — transaction entry — pattern: transaction entry
- tuition billing — list report — has: business.subscription.billingOverview
Models: existing `industry.education.student.student`, `guardian`, `industry.education.enrolment.attendance`,
`business.subscription.*`; missing pickupAuthorization, ratioReading, dailyReport, mealRecord, immunizationRecord,
subsidyAuthorization.

### +caseManagement
Services to clients over time: intake, eligibility, assessment, case plan, services delivered, referrals, outcomes,
funder reports; a bed board for shelters. Users: substanceUseTreatment, adultDayCare, homelessShelter, socialServices.
- intake — wizard — has: universal.composed.wizard
- cases — list report — has: `universal.screen.recordTable` over `industry.publicSector.caseManagement.case`
- case — object page — has: industry.publicSector.caseManagement.caseDetail
- caseload — kanban — has: `universal.screen.recordBoard` over `industry.publicSector.caseManagement.case`
- case plan — object page — has: industry.healthcare.carePlan.carePlanDetail
- bed board (shelter) — kanban — has: `universal.composed.slotBoard`
- funder report and HMIS export — report — pattern: report
Models: existing `industry.publicSector.caseManagement.case`, `caseActivity`, `industry.healthcare.carePlan.*`;
missing intakeAssessment, eligibility, referral, serviceRecord, outcome, bed, stay, grant, hmisExport.

### +foodDistribution
A food bank's flow: donations received by weight, warehouse stock, partner agency orders, distributions, client visits
for TEFAP. Users: foodBank.
- receiving — transaction entry — pattern: transaction entry
- stock — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- agency orders — kanban — has: business.order.ordersBoard
- pick and pack — task list — has: business.shipment.pickPackList
- client visit — mobile task — pattern: mobile task
- pounds distributed — analytical list — pattern: analytical list
Models: existing `business.inventory.*`, `business.order.order`, `business.procurement.supplier`; missing
donationReceipt (in-kind by weight), partnerAgency, agencyOrder, clientVisit, tefapRecord.

### +kitting
Runs a contract packager's jobs: each client's kits and their bills of materials, the client's materials on hand,
pack jobs on the lines, labour against standards and the per-unit charges billed. Users: `contractPackager`.
- clients — list report — pattern: list report
- kit bills of materials — master-detail — has: `universal.screen.recordTree` over `business.product.component`
- client materials — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- pack jobs — kanban — has: `universal.screen.recordBoard` over `industry.manufacturing.productionRun.productionRun`
- labour against standard — analytical list — pattern: analytical list
- unit charges — list report — pattern: list report

Models: `business.product`, `business.inventory`, `manufacturing.productionRun`; missing client, clientMaterial,
kitBom, packJob, unitCharge, labourStandard.

### +alarmMonitoring
Monitors alarm systems: monitored accounts with zones and call lists, the signal queue, calls to the owner and dispatch to police or fire, false-alarm permits and monitoring contracts. Users: `alarmCompany`.
- signal queue — worklist — pattern: worklist
- account page — object page — pattern: objectPage
- zones and devices — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- call lists — list report — pattern: list report
- monitored sites — map — has: `universal.screen.recordMap` over `common.place.place`
- alarm permits — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- monitoring contracts — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`

Models: `business.subscription`, `common.asset`, `common.place`; missing monitoredAccount, zone, signal, dispatchCall,
alarmPermit, callList.

### +debtCollection
Works a collection agency's placements: accounts placed by each creditor, contact attempts within the allowed limits, disputes and validation notices, payment plans and remittances to creditors. Users: `collectionAgency`.
- placements — import — pattern: import
- accounts to work — worklist — pattern: worklist
- account page — object page — pattern: objectPage
- disputes and validation — kanban — pattern: kanban
- payment plans — list report — pattern: list report
- remittances by creditor — report — pattern: report

Models: `business.customerRelationship`, `business.payment`, `common.agreement`; missing placement, debtorAccount,
contactAttempt, dispute, paymentPlan, remittance.

### +maintenanceContracts
Seasonal care sold by contract: the visits a contract includes, billing in equal months or per visit, routes of
properties by crew and day, weeks skipped for weather, and renewals for the next season. Users: `landscaping`.
- seasonal contracts and their visits — list report — pattern: list report
- contract — object page — pattern: object page
- routes by crew and day — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- skip a week for weather — worklist — pattern: worklist
- equal-month or per-visit billing — report — pattern: report
- renewals for next season — worklist — pattern: worklist

Models: `business.subscription`, `common.agreement`; missing *seasonalContract*, *contractVisit*, *routeDay*,
*weatherSkip*.

### +designBuild
Installs from design to handover: a site plan with a plant list, a proposal with good, better and best options, and
install phases. Takeoffs and estimate lines are in `+estimating`. Users: `landscaping`, `gardenCenter`.
- site plan — drawing — has: `universal.composed.sitePlan`
- plant list — list report — pattern: list report
- proposal with options — document view — pattern: document view
- install phases — gantt — has: `universal.screen.recordCalendar` over `industry.manufacturing.productionRun.productionRun` (as a start)

Models: `common.document`, `business.pricing.priceQuote`; missing *sitePlan*, *plantListLine*, *proposalOption*,
*installPhase*.

### +snowRemoval
Winter work: snow events with the depth that triggers callouts, site priority lists, billing per push, inch or
season, salt and ice melt by site, and time-stamped photos kept as evidence. Users: `landscaping`.
- snow events and callouts — list report — pattern: list report
- site priority list — list report — pattern: list report
- service with time-stamped photos — mobile task — has: `universal.composed.visitProof`
- salt and ice melt by site — report — pattern: report
- snow billing (push, inch, season) — report — pattern: report

Models: missing *snowEvent*, *snowSite*, *snowService*, *saltUsage*, *snowRate*.

### +crewCosting
What each property costs to keep: budgeted against actual hours per property and visit, the daily crew sheet with
equipment and truck loadouts, and H-2B seasonal worker petitions, dates and housing. Users: `landscaping`,
`treeService`.
- budget against actual hours by property — analytical list — pattern: analytical list
- daily crew sheet — transaction entry — pattern: transaction entry
- truck and trailer loadouts — task list — pattern: task list
- H-2B workers, petitions and dates — list report — pattern: list report
- worker housing — list report — pattern: list report

Models: `business.workEffort` (timeEntry), `common.asset`; missing *propertyBudget*, *crewSheet*, *loadout*,
*h2bPetition*, *workerHousing*.

### +irrigationCare
Water, plants and trees: irrigation systems with zones and controllers, backflow test reports, spring start-ups and
winterizations, plant warranty replacements, and a tree inventory with arborist notes and removal permits. Users:
`landscaping`.
- irrigation systems and zones — object page — pattern: object page
- backflow test reports — document view — pattern: document view
- start-ups and winterizations — calendar — pattern: calendar
- plant warranty replacements — worklist — pattern: worklist
- tree inventory — map — pattern: map
- tree removal permits — list report — pattern: list report

Models: `common.asset`, `common.place`; missing *irrigationSystem*, *irrigationZone*, *backflowTest*,
*plantWarranty*, *tree*, *treePermit*.

### +propertyMeasure
Properties priced from their measurements: turf area, bed area and edging length on a map, multi-site accounts for
property managers and HOAs, enhancement proposals from site walks, and customer approvals in a portal. Users:
`landscaping`.
- measure a property on a map — map — has: `universal.composed.propertyMeasure`
- multi-site accounts — list report — has: `business.customerRelationship.customerOverview`
- site walk and enhancements — mobile task — pattern: mobile task
- approvals in the portal — worklist — has: `universal.rule.approvalInbox`

Models: `common.place`; missing *propertyMeasurement*, *siteWalk*, *enhancementProposal*.

### +cleaningPlans
Homes cleaned on a plan: an instant quote by bedrooms, bathrooms and square feet, a first deep clean then a recurring
price, weekly, biweekly or monthly plans with a regular cleaner, skipped and rescheduled visits, and home access notes.
Users: `cleaningService`.
- instant quote by home size — wizard — pattern: wizard
- recurring plans and regular cleaners — list report — pattern: list report
- skip or reschedule a visit — create and edit form — pattern: create and edit form
- home access notes (keys, codes, pets) — object page — pattern: object page

Models: `common.place`, `business.subscription`; missing *homeQuote*, *recurringPlan*, *visitSkip*, *homeAccess*
(sensitive).

### +visitQuality
Each visit checked: room-by-room checklists, before and after photos, supervisor inspections with scores, re-clean
requests and customer ratings. Users: `cleaningService`.
- room-by-room checklist — mobile task — pattern: mobile task
- before and after photos — gallery — pattern: gallery
- supervisor inspections — checklist — pattern: checklist
- re-clean requests — worklist — pattern: worklist
- customer ratings — report — pattern: report

Models: missing *visitChecklist*, *visitPhoto*, *qualityInspection*, *recleanRequest*, *visitRating*.

### +janitorialContracts
Commercial cleaning: the scope of work by area and frequency, bids priced from production rates, monthly contract
billing, night crews with building access and alarm codes, and consumables restocked per building and billed. Users:
`cleaningService`.
- scope of work by area and frequency — master-detail — pattern: master-detail
- bid from production rates — transaction entry — pattern: transaction entry
- monthly contract billing — list report — pattern: list report
- buildings, access and alarm codes — object page — pattern: object page
- night crew schedule — calendar — pattern: calendar
- consumables restocked per building — list report — pattern: list report

Models: `common.agreement`, `common.place`; missing *cleaningScope*, *productionRate*, *janitorialBid*,
*buildingAccess* (sensitive), *consumableRestock*.

### +cleanerPay
Cleaners paid and placed: pay per job, percentage or hour, paid drive time between homes, the tip pool, availability
and matching cleaners to clients, and background checks and bonding. Users: `cleaningService`.
- pay rules by cleaner — list report — pattern: list report
- drive time between visits — report — pattern: report
- tip pool — report — pattern: report
- availability and client matching — calendar — pattern: calendar
- background checks and bonding — list report — pattern: list report

Models: `business.payroll`; missing *cleanerPayRule*, *driveTime*, *tipPool*, *cleanerAvailability*,
*backgroundCheck*.

### +specialtyCleans
Work beyond the regular clean: carpet cleaning by area with stain treatments, window cleaning by pane count, height and
lift, post-construction and move-out cleans, and vacation rental turnovers fed by the host's calendar with damage
reports and linens. Users: `cleaningService`.
- carpet job by room and area — transaction entry — pattern: transaction entry
- window job by panes, height and lift — transaction entry — pattern: transaction entry
- post-construction and move-out cleans — list report — pattern: list report
- vacation rental turnovers from the host's calendar — calendar — pattern: calendar
- turnover damage reports and linens — mobile task — pattern: mobile task

Models: missing *carpetJob*, *windowJob*, *calendarFeed*, *turnover*, *damageReport*, *linenCount*.

### +cleaningSupplies
Supplies and risk: supply kits per cleaner, chemical safety data sheets, breakage and damage claims from clients, and
certificates of insurance sent to commercial clients. Users: `cleaningService`.
- supply kits by cleaner — list report — pattern: list report
- safety data sheets — library — has: `universal.screen.recordTable` over `common.document.document`
- breakage and damage claims — worklist — pattern: worklist
- certificates of insurance sent — list report — pattern: list report

Models: `business.inventory`, `common.document`; missing *supplyKit*, *damageClaim*, *insuranceCertificate*.

### +pestPrograms
Service sold as programs: general pest plans quarterly for homes and monthly for businesses, free re-services between
visits, seasonal programs such as mosquito and lawn pests, routes by service type, and renewals. Users: `pestControl`.
- programs and their visits — list report — pattern: list report
- re-service requests between visits — worklist — pattern: worklist
- seasonal programs (mosquito, lawn) — calendar — pattern: calendar
- routes by service type — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- program renewals — worklist — pattern: worklist

Models: `business.subscription`; missing *pestProgram*, *programVisit*, *reservice*, *seasonalProgram*.

### +termiteWork
Termites from inspection to bond: the inspection with a graph of the structure, the wood-destroying insect report for
home sales (NPMA-33), the termite bond with annual renewals and retreat or repair terms, treatment records and claims
under the bond. Users: `pestControl`.
- termite inspection with a graph — drawing — has: `universal.composed.termiteGraph`
- wood-destroying insect report (NPMA-33) — document view — pattern: document view
- termite bonds and renewals — list report — pattern: list report
- treatment record (gallons, linear feet, stations) — transaction entry — pattern: transaction entry
- claims under a bond — worklist — pattern: worklist

Models: `common.agreement`; missing *termiteInspection*, *structureGraph*, *wdiReport*, *termiteBond*,
*termiteTreatment*, *bondClaim*.

### +ipmDevices
Commercial integrated pest management: a device map per site, barcode scans of each device, activity by device over
time, the client's pest sighting log, sanitation and exclusion recommendations, and audit-ready records for food plants
and restaurants. Users: `pestControl`.
- device map by site — drawing — has: `universal.composed.siteMarks`
- scan and check a device — mobile task — pattern: mobile task
- activity by device — analytical list — pattern: analytical list
- pest sighting log — list report — pattern: list report
- sanitation and exclusion recommendations — worklist — pattern: worklist
- audit binder (AIB, SQF) — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.place`, `common.document`; missing *pestDevice*, *deviceCheck*, *pestSighting*, *recommendation*.

### +specialtyPest
Work beyond the routine: bed bug heat treatments with prep checklists and follow-ups, wildlife trapping with permits
and exclusion repairs, and fumigation with its fumigant management plan and clearance. Users: `pestControl`.
- bed bug prep checklist — checklist — pattern: checklist
- heat treatment record and follow-ups — transaction entry — pattern: transaction entry
- wildlife trapping and permits — list report — pattern: list report
- exclusion repairs — worklist — pattern: worklist
- fumigant management plan and clearance — document view — pattern: document view

Models: missing *heatTreatment*, *wildlifeTrap*, *wildlifePermit*, *exclusionRepair*, *fumigationPlan*.

### +pestSales
Selling service: reps with territories and commissions, inspections measured in linear and square feet turned into
proposals, and proposals with program options. Users: `pestControl`.
- sales reps and territories — map — pattern: map
- rep commissions — report — pattern: report
- measured inspection — mobile task — pattern: mobile task
- proposal with program options — document view — pattern: document view

Models: `business.customerRelationship`; missing *salesTerritory*, *repCommission*, *structureMeasurement*,
*programProposal*.

### +pestTechs
Technicians and what they carry: continuing education credits by licence category, truck stock by technician, tank mix
records and restricted-use pesticide purchases. Users: `pestControl`.
- continuing education credits — list report — pattern: list report
- truck stock by technician — list report — pattern: list report
- tank mix records — transaction entry — pattern: transaction entry
- restricted-use purchases — list report — pattern: list report

Models: `business.inventory`; missing *ceCredit*, *truckStock*, *tankMix*, *rupPurchase*.

### +waterChemistry
The water at each visit: readings of chlorine, pH, alkalinity, saturation index, cyanuric acid, salt and temperature,
a dosing calculator that turns readings into chemical amounts, the trend by pool, chemicals billed per visit or included,
and green-to-clean recoveries. Users: `poolService`.
- water readings at a visit — mobile task — pattern: mobile task
- dosing calculator — calculator — has: `universal.composed.waterTestDose`
- readings by pool over time — analytical list — pattern: analytical list
- chemicals billed or included — report — pattern: report
- green-to-clean recoveries — worklist — pattern: worklist

Models: `business.inventory`; missing *waterReading*, *doseCalculation*, *chemicalCharge*, *recovery*.

### +poolRoutes
The weekly route: routes by tech and day with their density, the visit checklist, a photo service report emailed to the
owner, visits skipped for locked gates, dogs or storms, and gate codes and access notes. Users: `poolService`.
- weekly routes by tech and day — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- visit checklist (skim, brush, vacuum, baskets, backwash) — checklist — pattern: checklist
- service report with photos — document view — pattern: document view
- skipped visits and reasons — worklist — pattern: worklist
- gate codes and access notes — object page — pattern: object page

Models: `common.place`, `business.subscription`; missing *poolRoute*, *poolVisit*, *serviceReport*, *visitSkip*,
*siteAccess* (sensitive).

### +poolEquipment
What is on the pad: pump, filter, heater, chlorinator and automation per pool with models and warranty, filter and salt
cell cleans on schedule, repair estimates the owner approves, and warranty claims to manufacturers. Users:
`poolService`, `poolBuilder`.
- equipment pad by pool — object page — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- filter and salt cell cleans due — worklist — pattern: worklist
- repair estimate for approval — document view — pattern: document view
- warranty claims to manufacturers — list report — pattern: list report

Models: `common.asset`; missing *equipmentPad*, *poolEquipment*, *repairEstimate*, *warrantyClaim*.

### +poolSeasons
Work by the season and beyond the weekly visit: spring openings and winter closings, cover installs, acid washes and
drain-and-fills, and replastering, tile, leak detection and remodel jobs. Users: `poolService`.
- openings and closings by week — calendar — pattern: calendar
- cover installs — list report — pattern: list report
- acid washes and drain-and-fills — list report — pattern: list report
- leak detection report — document view — pattern: document view
- remodel jobs (plaster, tile) — kanban — pattern: kanban

Models: `business.workEffort`; missing *seasonalService*, *coverInstall*, *leakDetection*, *poolRemodel*.

### +commercialPools
Pools at hotels, HOAs and apartments: the health department log with readings several times a day, pool operator
certificates, drain cover compliance, closures for contamination incidents, and inspection reports. Users:
`poolService`.
- health department log — transaction entry — pattern: transaction entry
- pool operator certificates — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- drain cover compliance (VGB) — list report — pattern: list report
- closures and incidents — worklist — pattern: worklist
- inspection reports — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.compliance`; missing *healthLogEntry*, *operatorCertificate*, *drainCover*, *poolClosure*,
*poolInspection*.

### +poolTechs
Techs and the routes they run: pay per pool or per route, chemical use by tech against what was billed, and routes
bought and sold by price per account. Users: `poolService`.
- tech pay per pool or route — report — pattern: report
- chemical use by tech against billed — analytical list — pattern: analytical list
- route sales and purchases — list report — pattern: list report
- route valuation — create and edit form — has: `business.pricing.priceSimulator`

Models: `business.payroll`; missing *techPayRule*, *chemicalUsage*, *routeSale*, *routeValuation*.

### +studioShows
Recitals, showcases and competitions for a teaching studio: the show's numbers or pieces and the classes or students in
each, rehearsal and dress rehearsal schedules, costumes ordered per student by size with their fees, the printed
program, and competition, tournament and meet entries with fees and results. Users: `danceStudio`, `musicLessons`,
`sportsInstruction`.
- show lineup of numbers and performers — master-detail — pattern: master-detail
- rehearsal and dress rehearsal schedule — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- costume orders by student and size — list report — pattern: list report
- recital fees and costume charges by family — report — pattern: report
- show program — document view — has: `universal.docs.report`
- competition, tournament and meet entries with results — list report — pattern: list report

Models: `common.event`, `industry.education.student`; missing *showNumber*, *performerAssignment*, *costumeOrder*,
*rehearsal*, *competitionEntry*.

### +studentProgress
Skills and levels in a teaching studio: a curriculum of levels with the skills each requires (ballet grades, swim
levels, belt ranks, music exam grades), skills checked off in class, tests and promotions with their fees and
certificates, and progress reports sent to parents. Users: `danceStudio`, `musicLessons`, `sportsInstruction`, `martialArtsSchool`, `equestrianCenter`.
- levels and the skills each requires — hierarchy view — pattern: hierarchy view
- skill check-off in class — mobile task — pattern: mobile task
- students ready to test — worklist — pattern: worklist
- testing day and promotions — transaction entry — pattern: transaction entry
- level or rank certificate — document view — has: `universal.docs.letter`
- progress report to parents — document view — has: `universal.docs.report`

Models: `industry.education.student`, `industry.education.grade`; missing *skillLevel*, *levelSkill*, *skillCheck*,
*promotionTest*, *progressReport*.

### +studioTuition
Tuition the way studios charge it: monthly tuition from the hours a student takes each week, family and sibling
discounts with a family cap, annual registration fees, prorated starts, failed autopays with retries and late fees, and
statements for each family. Users: `danceStudio`, `musicLessons`, `sportsInstruction`, `tutoringCenter`.
- tuition rates by weekly hours — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- family account with sibling discounts — object page — pattern: object page
- monthly tuition run — wizard — pattern: wizard
- failed autopays and late fees — worklist — pattern: worklist
- family statement — document view — has: `business.invoice.statement`

Models: `business.subscription`, `business.invoice`, `business.pricing`; missing *tuitionRate*, *familyAccount*,
*familyDiscount*, *tuitionRun*.

### +studioStaff
Instructors and their pay: pay per class, per student or per hour, substitutes and what they earn, the classes each
instructor taught in a pay period, certifications (CPR, lifeguard, syllabus), and background checks for staff who work
with minors. Users: `danceStudio`, `musicLessons`, `sportsInstruction`, `tutoringCenter`, `drivingSchool`, `martialArtsSchool`, `fitnessStudio`, `gym`, `climbingGym`.
- instructor pay rules — list report — pattern: list report
- classes taught and pay by period — report — pattern: report
- substitute requests — worklist — pattern: worklist
- certifications and expirations — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- background checks for work with minors — list report — pattern: list report

Models: `business.payroll`, `business.humanResources`, `common.compliance`; missing *instructorPayRule*, *classTaught*,
*subRequest*, *instructorCertification*, *staffBackgroundCheck* (sensitive).

### +courseLaunches
Selling courses: launches with open and close dates, offers with payment plans, coupons and bundles, affiliates with
their links and commissions, refunds asked for within the guarantee window, and sales tax or VAT on digital goods by the
buyer's country. Users: `onlineCourse`.
- launch calendar — calendar — has: `universal.screen.recordCalendar` over `business.marketing.campaign`
- offers, payment plans and coupons — list report — has: `business.pricing.promotionEditor`
- affiliates and their commissions — list report — pattern: list report
- affiliate payouts — report — has: `universal.screen.recordTotals` over `business.payment.payout`
- refund requests within the guarantee — worklist — pattern: worklist
- digital sales tax and VAT by country — report — pattern: report

Models: `business.marketing`, `business.order`, `business.pricing`; missing *launch*, *courseOffer*, *affiliate*,
*affiliateCommission*, *refundRequest*, *digitalTax*.

### +courseCommunity
Learners together: cohorts with start dates, live sessions and their replays, discussion threads by lesson, assignments
submitted for feedback, and one-to-one coaching calls booked by learners. Users: `onlineCourse`, `coachingPractice`.
- cohorts and start dates — list report — pattern: list report
- live sessions and replays — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- discussion by lesson — master-detail — has: `common.communication.threadView`
- assignments waiting for feedback — worklist — pattern: worklist
- coaching calls — calendar — has: `universal.screen.booking`

Models: `common.event`, `common.communication`; missing *cohort*, *liveSession*, *lessonDiscussion*,
*assignmentSubmission*, *coachingCall*.

### +schoolAdmissions
Families from inquiry to enrolled: inquiries and tours, applications with fees, entrance testing and teacher
recommendations, decisions and waitlists by grade, enrollment contracts signed with a deposit, and re-enrollment of
current families. A child care centre uses it for tours and waitlists by room and start date. Users: `privateSchool`,
`childCare`.
- inquiries and tours — calendar — pattern: calendar
- applications by grade — kanban — has: `universal.screen.recordBoard` over `industry.education.enrolment.enrolment`
- testing and recommendations — worklist — pattern: worklist
- decisions and waitlist by grade or room — list report — pattern: list report
- enrollment contract and deposit — document view — has: `common.agreement.signaturePanel`
- re-enrollment of current families — worklist — pattern: worklist

Models: `industry.education.enrolment`, `common.agreement`; missing *admissionInquiry*, *schoolApplication*,
*admissionDecision*, *enrollmentContract*, *reenrollment*.

### +schoolTuition
Tuition and aid at a private school: tuition plans paid annually, by semester or over ten months, financial aid
applications and awards by family, incidental fees for lunches, trips and books, the family ledger, and past-due
families with holds on records. Users: `privateSchool`.
- tuition plans (annual, semester, ten-month) — list report — pattern: list report
- financial aid applications — worklist — pattern: worklist
- aid awards by family — object page — pattern: object page
- incidental fees (lunch, trips, books) — list report — pattern: list report
- family ledger — document view — has: `business.invoice.statement`
- past-due families and holds — worklist — pattern: worklist

Models: `business.invoice`, `business.payment`; missing *tuitionPlan*, *aidApplication* (sensitive), *aidAward*,
*incidentalFee*, *accountHold*.

### +studentHealth
Health records at a school or child care centre: immunizations against the state's requirements with exemptions,
allergies and care plans, medications given with a log, health office visits, and injury reports sent home. Users:
`privateSchool`, `childCare`, `summerCamp`.
- immunization compliance by student — analytical list — pattern: analytical list
- exemptions and doses due — worklist — pattern: worklist
- allergy and health care plans — object page — pattern: object page
- medication given at school — transaction entry — pattern: transaction entry
- health office visits — list report — pattern: list report
- injury report to parents — create and edit form — has: `universal.collection.form`

Models: `industry.education.student`; missing *immunizationRecord* (sensitive), *immunizationExemption* (sensitive),
*healthCarePlan* (sensitive), *medicationLog* (sensitive), *healthVisit* (sensitive), *injuryReport*.

### +schoolDismissal
The school day around classes: dismissal by carpool number, dismissal changes from parents, after-care sign-out and its
charges, lunch orders, and behaviour incidents with notes home. Users: `privateSchool`.
- carpool dismissal line — mobile task — pattern: mobile task
- dismissal changes from parents — worklist — pattern: worklist
- after-care sign-out and charges — task list — has: `industry.education.enrolment.takeAttendance`
- lunch orders by day — transaction entry — pattern: transaction entry
- behaviour incidents and notes home — list report — pattern: list report

Models: `industry.education.student`, `industry.education.enrolment`; missing *carpoolTag*, *dismissalChange*,
*afterCareVisit*, *lunchOrder*, *behaviourIncident*.

### +childcareSubsidy
State subsidies and who pays what: subsidy authorizations with approved hours and end dates, attendance-based claims to
the state agency, parent copays, the family and agency shares of tuition, and payments received against what was
claimed. Users: `childCare`.
- subsidy authorizations — list report — pattern: list report
- authorizations ending soon — worklist — pattern: worklist
- monthly attendance claim — wizard — pattern: wizard
- family and agency shares of tuition — report — pattern: report
- claim payments against billed — analytical list — pattern: analytical list

Models: `business.subscription`, `industry.education.enrolment`; missing *subsidyAuthorization* (sensitive),
*subsidyClaim*, *copay*, *claimPayment*.

### +childcareLicensing
What a licensed centre must keep: staff files with training hours, CPR and background check clearances, the staffing
schedule against ratios by room, fire and emergency drills, licensing inspections with their corrections, and incident
reports signed by a parent. Users: `childCare`.
- staff training hours — list report — pattern: list report
- background check clearances — list report — pattern: list report
- staffing schedule against ratios by room — calendar — pattern: calendar
- fire and emergency drills — list report — pattern: list report
- licensing inspections and corrections — worklist — has: `universal.screen.recordTable` over `industry.publicSector.inspection.violation`
- incident report signed by a parent — create and edit form — has: `common.agreement.signaturePanel`

Models: `business.humanResources`, `common.compliance`; missing *staffTraining*, *clearance* (sensitive),
*ratioSchedule*, *drill*, *licensingInspection*, *childIncident*.

### +earlyLearning
What children learn: weekly lesson plans by room, developmental assessments against a framework, milestones by child, a
portfolio of photos and notes, and parent conferences. Users: `childCare`.
- lesson plans by week and room — calendar — pattern: calendar
- developmental assessment — wizard — pattern: wizard
- milestones by child — analytical list — pattern: analytical list
- portfolio photos and notes — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- parent conference notes — document view — pattern: document view

Models: `industry.education.student`, `common.media`; missing *lessonPlan*, *developmentalAssessment*, *milestone*,
*portfolioEntry*, *parentConference*.

### +cacfpMeals
The food program's records beyond the daily count: cycle menus checked for the required meal components, infant meals
and formula, enrollment and income eligibility forms, and the monthly reimbursement claim. Users: `childCare`,
`adultDayCare`.
- cycle menus with a component check — master-detail — pattern: master-detail
- infant meals and formula — list report — pattern: list report
- income eligibility forms — list report — pattern: list report
- monthly reimbursement claim — report — pattern: report

Models: `industry.hospitality.dining`; missing *cycleMenu*, *mealComponent*, *infantMeal*, *incomeEligibility*
(sensitive), *cacfpClaim*.

### +homeCareIntake
Clients from first call to start of care: inquiries from families and referral sources, the in-home assessment, the
service agreement with rates and hours, care plan reviews due, and a family portal with visit notes. Users:
`seniorHomeCare`.
- inquiries from families and referrals — kanban — has: `business.customerRelationship.pipelineBoard`
- in-home assessment — wizard — pattern: wizard
- service agreement and rates — document view — has: `common.agreement.signaturePanel`
- care plan reviews due — worklist — pattern: worklist
- family portal with visit notes — overview — pattern: overview

Models: `business.customerRelationship`, `industry.healthcare.carePlan`, `common.agreement`; missing *careInquiry*,
*homeAssessment* (sensitive), *serviceAgreement*, *familyContact*.

### +homeCareBilling
Billing from verified visits: rates by payer, private pay invoices, long-term care insurance claims with the policy's
elimination period and daily maximum, VA and Medicaid authorizations with units used and left, and hours billed against
hours scheduled. Users: `seniorHomeCare`, `adultDayCare`.
- payers and rates — list report — pattern: list report
- authorizations and units left — list report — pattern: list report
- bill from verified visits — wizard — pattern: wizard
- long-term care insurance claims — list report — has: `industry.healthcare.claim.claimList`
- hours billed against scheduled — analytical list — pattern: analytical list

Models: `business.invoice`, `industry.healthcare.claim`; missing *payerRate*, *serviceAuthorization* (sensitive),
*ltcPolicy* (sensitive), *billedVisit*.

### +caregiverPay
Caregivers paid under home care rules: pay rates by client or shift type, overtime over 40 hours across clients, travel
time between visits and mileage, live-in and 24-hour shifts with sleep time, visits to fix before payroll, and the pay
run. Users: `seniorHomeCare`.
- caregiver pay rates — list report — pattern: list report
- visits to fix before payroll — worklist — pattern: worklist
- overtime across clients — analytical list — pattern: analytical list
- travel time and mileage — report — pattern: report
- live-in and 24-hour shifts — list report — pattern: list report
- pay run — wizard — has: `business.payroll.payRunWizard`

Models: `business.payroll`, `business.workEffort`; missing *caregiverPayRate*, *travelTime*, *mileageEntry*,
*liveInShift*.

### +caregiverCompliance
Caregivers hired and kept qualified: applicants and interviews, onboarding, background checks, TB tests and driving
records, state training hours and in-service topics, and certifications (CNA, HHA, medication aide) with their
expirations. Users: `seniorHomeCare`, `assistedLiving`, `adultDayCare`.
- applicants and interviews — kanban — has: `business.customerRelationship.pipelineBoard`
- onboarding checklist — checklist — pattern: checklist
- background checks, TB tests and driving records — list report — pattern: list report
- training hours and in-service topics — analytical list — pattern: analytical list
- certifications and expirations — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`

Models: `business.humanResources`, `common.compliance`; missing *caregiverApplicant*, *onboardingStep*,
*caregiverScreening* (sensitive), *inServiceTraining*, *caregiverCertification*.

### +seniorLivingSales
Filling apartments: leads from families and referral agencies, tours, apartments available and occupancy, deposits and
the waitlist, the move-in checklist, and fees owed to referral agencies. Users: `assistedLiving`.
- leads from families and referral agencies — kanban — has: `business.customerRelationship.pipelineBoard`
- tours — calendar — pattern: calendar
- apartments available and occupancy — kanban — has: `universal.screen.recordBoard` over `industry.realEstate.property.unit`
- deposits and waitlist — list report — pattern: list report
- move-in checklist — checklist — pattern: checklist
- referral agency fees — report — pattern: report

Models: `business.customerRelationship`, `industry.realEstate.property`; missing *seniorLead*, *communityTour*,
*moveInDeposit*, *moveInChecklist*, *referralFee*.

### +careLevels
Care priced by need: the level of care assessment scored in points, the table from points to levels and monthly rates,
reassessments due after a change in condition, rate change notices to families, and revenue by care level. Users:
`assistedLiving`.
- level of care assessment — wizard — pattern: wizard
- points to levels and monthly rates — list report — has: `universal.rule.decisionTableEditor`
- reassessments due — worklist — pattern: worklist
- rate change notice — document view — has: `universal.docs.letter`
- revenue by care level — analytical list — pattern: analytical list

Models: `industry.healthcare.carePlan`, `business.pricing`; missing *careAssessment* (sensitive), *carePointScale*,
*careLevel*, *rateNotice*.

### +residentLife
Daily life in the community: the activities calendar and who attended, dining menus with diet orders, outings with
transport sign-up, and updates and messages to families. Users: `assistedLiving`, `adultDayCare`.
- activities calendar — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- activity attendance — task list — has: `industry.education.enrolment.takeAttendance`
- dining menus and diet orders — master-detail — has: `universal.screen.recordTable` over `industry.hospitality.dining.menuItem`
- outings and transport sign-up — list report — pattern: list report
- family updates and messages — master-detail — has: `common.communication.threadView`

Models: `common.event`, `industry.hospitality.dining`, `common.communication`; missing *residentActivity*,
*activityAttendance*, *dietOrder* (sensitive), *familyUpdate*.

### +seniorLivingCompliance
The state's rules for a licensed community: surveys and plans of correction, fire drills and evacuation plans, incidents
reported to the state, resident grievances, elopement risk in memory care, and staffing per shift against what is
required. Users: `assistedLiving`.
- state surveys and plans of correction — worklist — has: `universal.screen.recordTable` over `industry.publicSector.inspection.violation`
- fire drills and evacuation plans — list report — pattern: list report
- incidents reported to the state — list report — pattern: list report
- resident grievances — worklist — pattern: worklist
- elopement risk (memory care) — worklist — pattern: worklist
- staffing per shift against required — analytical list — pattern: analytical list

Models: `common.compliance`; missing *stateSurvey*, *correctionPlan*, *fireDrill*, *stateIncidentReport*, *grievance*,
*elopementRisk* (sensitive).

### +junkQuotes
Pricing a haul: quotes from customer photos, prices by the fraction of a truck filled, the estimate adjusted on site
before loading, surcharges for mattresses, tires and appliances, and quotes won and lost. Users: `junkRemoval`.
- photo quote request — wizard — pattern: wizard
- prices by truck volume — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- on-site estimate before loading — mobile task — pattern: mobile task
- item surcharges (mattresses, tires, appliances) — list report — pattern: list report
- quotes won and lost — report — pattern: report

Models: `business.pricing`, `business.customerRelationship`; missing *junkQuote*, *volumeTier*, *itemSurcharge*,
*quotePhoto*.

### +junkDisposal
Where each load goes: dump runs with their tickets and fees, disposal cost per job, items donated or recycled by load,
donation receipts for customers, and the diversion rate. Users: `junkRemoval`.
- dump runs and tickets — transaction entry — pattern: transaction entry
- disposal cost per job — report — pattern: report
- donations and recycling by load — list report — pattern: list report
- donation receipt for a customer — document view — has: `universal.docs.letter`
- diversion rate — analytical list — pattern: analytical list

Models: `common.place`, `business.workEffort`; missing *dumpTicket*, *disposalSite*, *diversionRecord*,
*donationReceipt*.

### +alarmInstalls
Systems sold and installed: the site survey, the proposal with an equipment package, install jobs, the zone list and
panel programming, permits and inspections by the fire or building authority, and commissions to sales reps. Users:
`alarmCompany`.
- site survey — mobile task — pattern: mobile task
- proposal with equipment package — document view — pattern: document view
- install jobs — kanban — has: `business.workEffort.taskBoard`
- zone list and panel programming — master-detail — pattern: master-detail
- permits and authority inspections — list report — has: `universal.screen.recordTable` over `industry.publicSector.permit.permitApplication`
- install commissions by rep — report — pattern: report

Models: `common.asset`, `business.pricing`; missing *siteSurvey*, *equipmentPackage*, *installJob*, *panelProgram*
(sensitive), *installPermit*, *installCommission*.

### +alarmAccounts
Recurring monthly revenue as the company's value: RMR by account, contract terms and automatic renewals, cancellations
with their reasons, attrition by month, accounts bought from dealers or taken over, and the central station's invoice
checked against active accounts. Users: `alarmCompany`.
- recurring monthly revenue by account — analytical list — pattern: analytical list
- contract terms and renewals — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- cancellations and reasons — worklist — pattern: worklist
- attrition by month — report — pattern: report
- account purchases and takeovers — list report — pattern: list report
- central station invoice against accounts — analytical list — pattern: analytical list

Models: `business.subscription`, `common.agreement`; missing *rmrAccount*, *cancellation*, *accountPurchase*,
*stationInvoice*.

### +agentScheduling
Agents scheduled to the calls: volume forecast by half hour, agent schedules, adherence and occupancy, time off and
shift swaps, and attendance points. Users: `callCenter`.
- call volume forecast by half hour — analytical list — pattern: analytical list
- agent schedules — calendar — pattern: calendar
- adherence and occupancy — report — pattern: report
- time off and shift swaps — worklist — has: `universal.rule.approvalInbox`
- attendance points — list report — pattern: list report

Models: `business.workEffort`, `business.humanResources`; missing *volumeForecast*, *agentShift*, *adherence*,
*shiftSwap*, *attendancePoint*.

### +outboundCampaigns
Outbound calling inside the rules: calling lists, do-not-call scrubs and consent records, calling windows by time zone,
callbacks, and results by disposition. Users: `callCenter`.
- calling lists — list report — has: `universal.collection.importExport`
- do-not-call scrubs and consent records — worklist — pattern: worklist
- calling windows by time zone — create and edit form — pattern: create and edit form
- callbacks — calendar — pattern: calendar
- results by disposition — report — has: `universal.screen.recordChart` over `business.marketing.campaign`

Models: `business.marketing`, `common.consent`; missing *callingList*, *dncScrub*, *callConsent* (sensitive),
*callingWindow*, *callback*.

### +onCallSchedules
Answering for clients who are on call: on-call calendars per client (doctors, property managers, contractors),
escalation steps when the person on call does not answer, instructions for urgent and routine calls, and messages
delivered and confirmed. Users: `callCenter`.
- client on-call calendars — calendar — pattern: calendar
- escalation steps by client — list report — pattern: list report
- urgent and routine call instructions — document view — has: `common.document.reader`
- messages waiting for confirmation — worklist — pattern: worklist
- message log by client — list report — pattern: list report

Models: `common.communication`; missing *onCallShift*, *escalationStep*, *callInstruction*, *messageDelivery*.

### +collectionCompliance
Collecting within the law: state licences and bonds, contact limits per account (seven calls in seven days), cease
requests and attorney representation, consumer complaints from the CFPB and states, call recordings for review, and the
audit trail of each account. Users: `collectionAgency`.
- state licences and bonds — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- contact limits by account — worklist — pattern: worklist
- cease requests and attorney representation — worklist — pattern: worklist
- consumer complaints — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- call recordings for review — list report — pattern: list report
- audit trail by account — report — has: `universal.provenance.historyTimeline`

Models: `common.compliance`, `common.communication`; missing *collectionLicence*, *contactLimit*, *ceaseRequest*,
*consumerComplaint*, *callRecording* (sensitive).

### +creditReporting
Accounts reported to the credit bureaus and the people found: accounts to report each month, the Metro 2 file, credit
disputes from the bureaus, deletions and corrections, and skip tracing results. Users: `collectionAgency`, `communityLender`.
- accounts to report this month — worklist — pattern: worklist
- Metro 2 file — wizard — has: `universal.composed.metroExport`
- credit disputes from the bureaus — worklist — pattern: worklist
- deletions and corrections — list report — pattern: list report
- skip tracing results — list report — pattern: list report

Models: `business.customerRelationship`; missing *bureauReport*, *metro2Record* (sensitive), *creditDispute*,
*skipTrace* (sensitive).

### +legalCollections
Accounts taken to court: accounts referred for suit, forwarding attorneys and their fees, suits through judgment, court
dates, and garnishments with the payments they bring. Users: `collectionAgency`.
- accounts referred for suit — list report — pattern: list report
- forwarding attorneys and fees — list report — pattern: list report
- suits through judgment — kanban — has: `universal.screen.recordBoard` over `industry.legal.matter.matter`
- court dates — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- garnishments and payments — transaction entry — pattern: transaction entry

Models: `industry.legal.matter`, `business.payment`; missing *suitReferral*, *forwardingAttorney*, *judgment*,
*garnishment*.

### +collectorCommissions
Collectors paid on what they bring in: goals by month, payments credited to each collector, commission tiers, the
commission statement, and recovery rates by client. Users: `collectionAgency`.
- collector goals by month — analytical list — pattern: analytical list
- payments credited by collector — report — pattern: report
- commission tiers — list report — has: `universal.quantity.rateTable`
- commission statement — document view — has: `business.payroll.payslipView`
- recovery rates by client — analytical list — pattern: analytical list

Models: `business.payroll`, `business.payment`; missing *collectorGoal*, *paymentCredit*, *commissionTier*,
*recoveryRate*.

### +shredCustody
Custody from pickup to destruction: bins and boxes scanned at pickup, on-site shred jobs with a witness, the chain of
custody of each container, hard drives and media by serial number, one-time purges and drop-offs, and certificates of
destruction. Users: `documentShredding`, `recordsStorage`.
- bin and box scans at pickup — mobile task — has: `universal.composed.custodyScan`
- on-site shred job with a witness — mobile task — pattern: mobile task
- chain of custody by container — object page — has: `universal.provenance.historyTimeline`
- hard drives and media by serial number — list report — pattern: list report
- one-time purges and drop-offs — list report — pattern: list report
- certificate of destruction — document view — has: `universal.docs.letter`

Models: `common.asset`, `common.document`; missing *custodyScan*, *shredJob*, *mediaSerial*, *destructionCertificate*,
*purgeJob*.

### +shredCompliance
The security a certified shredder keeps: NAID AAA audit readiness, employee screening and drug tests, camera footage
retention, client agreements and business associate agreements, and security incidents. Users: `documentShredding`,
`recordsStorage`.
- NAID AAA audit readiness — checklist — pattern: checklist
- employee screening and drug tests — list report — pattern: list report
- camera footage retention — list report — pattern: list report
- client agreements and BAAs — library — has: `universal.screen.recordTable` over `common.document.document`
- security incidents — worklist — pattern: worklist

Models: `common.compliance`, `common.agreement`; missing *naidAudit*, *employeeScreening* (sensitive),
*footageRetention*, *securityIncident*.

### +paperBales
Shredded paper sold as a product: bales weighed by grade, bales on hand, sales to mills with their prices, and the price
by grade over time. Users: `documentShredding`.
- bale weights by grade — transaction entry — pattern: transaction entry
- bales on hand — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- sales to mills — list report — pattern: list report
- price by grade over time — analytical list — pattern: analytical list

Models: `business.inventory`, `business.order`; missing *bale*, *paperGrade*, *millSale*.

### +plannerProposals
Selling the planner's work: inquiries to booked, planning packages (full, partial, day-of), the proposal, the client
contract, and the client's payment schedule. Users: `eventPlanner`.
- inquiries to booked — kanban — has: `business.customerRelationship.pipelineBoard`
- planning packages — list report — pattern: list report
- proposal — document view — pattern: document view
- client contract — document view — has: `common.agreement.signaturePanel`
- client payment schedule — list report — has: `universal.screen.recordTable` over `business.payment.payment`

Models: `business.pricing`, `common.agreement`; missing *planningPackage*, *eventProposal*, *clientPaymentSchedule*.

### +eventVendors
Vendors across events: the vendor directory by category, vendor payments and deposits due, certificates of insurance the
venue requires, load-in and arrival times, and commissions or referral fees from vendors. Users: `eventPlanner`, `weddingVenue`.
- vendor directory by category — list report — has: `common.party.directory`
- vendor payments and deposits due — calendar — pattern: calendar
- vendor certificates of insurance — list report — pattern: list report
- load-in and arrival schedule — gantt — pattern: gantt
- vendor commissions and referral fees — report — pattern: report

Models: `business.procurement`, `common.agreement`; missing *vendorContract*, *vendorPayment*, *vendorInsurance*,
*loadIn*, *vendorCommission*.

### +eventDesign
The look of an event: mood boards, decor and rental items the planner owns, decor pulled for each event, and design
approvals from the client. Users: `eventPlanner`.
- mood boards — gallery — has: `universal.screen.recordBoard` over `common.media.mediaItem`
- decor and rental items — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- decor pulled for an event — task list — has: `business.shipment.pickPackList`
- design approvals — worklist — has: `universal.rule.approvalInbox`

Models: `common.media`, `business.inventory`; missing *moodBoard*, *decorItem*, *decorPull*, *designApproval*.

### +guardLicensing
Guards licensed and trained: guard cards and firearm permits, training hours by guard, site-specific training,
expirations, and use-of-force reports. Users: `securityGuard`.
- guard cards and firearm permits — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- training hours by guard — analytical list — pattern: analytical list
- site-specific training — checklist — pattern: checklist
- licences and training expiring — worklist — pattern: worklist
- use-of-force report — create and edit form — has: `universal.collection.form`

Models: `common.compliance`; missing *guardCard* (sensitive), *firearmPermit* (sensitive), *guardTraining*,
*useOfForce*.

### +guardShifts
Posts kept covered: open shifts and call-offs to fill, guard availability, overtime before it happens, the time clock at
the post with its location, and the visitor and vehicle log at a gate post. Users: `securityGuard`.
- open shifts and call-offs — worklist — pattern: worklist
- guard availability — calendar — pattern: calendar
- overtime watch — analytical list — pattern: analytical list
- clock in at the post — mobile task — has: `universal.composed.timeClock`
- visitor and vehicle log at a gate — transaction entry — pattern: transaction entry

Models: `business.workEffort`, `business.humanResources`; missing *openShift*, *callOff*, *guardAvailability*,
*postClock*, *visitorLog* (sensitive).

### +postBilling
Billing by the post hour: bill rates by post and guard level, overtime and holiday bill rates, hours billed from worked
shifts, the invoice per site, bids priced from post hours, and margin by contract. Users: `securityGuard`.
- bill rates by post and guard level — list report — has: `industry.professionalServices.rateCard.rateCardEditor`
- overtime and holiday bill rates — list report — pattern: list report
- hours billed from shifts — report — pattern: report
- invoice per site — document view — has: `business.invoice.printableInvoice`
- bid from post hours — create and edit form — has: `business.pricing.priceSimulator`
- margin by contract — analytical list — pattern: analytical list

Models: `business.invoice`, `industry.professionalServices.rateCard`; missing *postBillRate*, *holidayRate*,
*billedHours*, *guardBid*.

### +tempOnboarding
Temps ready to work: the onboarding packet, I-9 and E-Verify, background checks and drug screens with FCRA consent,
skills tests, and safety orientation for each client site. Users: `staffingAgency`.
- onboarding packet — wizard — pattern: wizard
- I-9 and E-Verify — worklist — pattern: worklist
- background checks and drug screens — list report — pattern: list report
- skills tests — list report — pattern: list report
- safety orientation by client site — checklist — pattern: checklist

Models: `business.humanResources`, `common.consent`; missing *onboardingPacket*, *i9Record* (sensitive), *eVerifyCase*
(sensitive), *drugScreen* (sensitive), *skillsTest*.

### +tempPayBill
Pay and bill from one timesheet: timesheets approved by clients or imported from vendor management systems, the weekly
pay run, invoices with markups, workers' compensation codes and burden, gross margin by placement, and direct-hire fees
with their guarantees. Users: `staffingAgency`.
- timesheets for client approval — worklist — has: `universal.rule.approvalInbox`
- vendor management system imports — list report — has: `universal.collection.importExport`
- weekly pay run — wizard — has: `business.payroll.payRunWizard`
- invoices with markups — list report — has: `business.invoice.invoicesList`
- workers' compensation codes and burden — list report — pattern: list report
- gross margin by placement — analytical list — pattern: analytical list
- direct-hire fees and guarantees — list report — pattern: list report

Models: `business.payroll`, `business.invoice`, `business.workEffort`; missing *clientApproval*, *vmsImport*,
*compCode*, *burdenRate*, *placementMargin*, *placementFee*.

### +groupTravel
Groups travelling together: blocks of rooms, cabins and seats, the rooming list, a sign-up page for travellers, payment
schedules per traveller, and final documents. Users: `travelAgency`.
- group blocks of rooms, cabins and seats — list report — pattern: list report
- rooming list — master-detail — pattern: master-detail
- group sign-up — wizard — has: `universal.composed.wizard`
- payment schedule per traveller — list report — has: `universal.screen.recordTable` over `business.payment.payment`
- final documents for travellers — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `industry.travel.reservation`, `business.payment`; missing *groupBlock*, *roomingAssignment*,
*travellerPayment*, *groupSignup*.

### +tourDepartures
Tours the company operates: departures and their capacity, the itinerary by day, guides and drivers assigned, the
passenger manifest, and costs and margin per departure. Users: `travelAgency`, `limoAndCharter`.
- departures and capacity — calendar — pattern: calendar
- itinerary by day — document view — has: `universal.screen.recordCalendar` over `common.event.event`
- guides and drivers assigned — gantt — has: `universal.screen.recordCalendar` over `industry.professionalServices.utilization.staffingAssignment`
- passenger manifest — list report — pattern: list report
- costs and margin per departure — analytical list — pattern: analytical list

Models: `industry.travel.reservation`; missing *tourDeparture*, *tourDay*, *guideAssignment*, *passengerManifest*,
*departureCost*.

### +travellerProfiles
What the agency knows about each traveller: profiles and preferences, passports and visas with expiry, loyalty numbers,
travel insurance offered and declined, and documents that expire before a trip. Users: `travelAgency`.
- traveller profile and preferences — object page — has: `common.party.personProfile`
- passports and visas — list report — pattern: list report
- loyalty numbers — list report — pattern: list report
- travel insurance offered and declined — list report — pattern: list report
- documents expiring before travel — worklist — pattern: worklist

Models: `industry.travel.reservation`, `common.party`; missing *travellerDocument* (sensitive), *visaRequirement*,
*loyaltyNumber* (sensitive), *insuranceOffer*.

### +advisorCommissions
Money that passes through an agency: commissions expected from suppliers, commissions received and missing, splits with
independent advisors and a host agency, the client trust account, and seller of travel registrations. Users:
`travelAgency`.
- commissions expected from suppliers — list report — pattern: list report
- commissions received and missing — worklist — pattern: worklist
- advisor and host agency splits — list report — pattern: list report
- client trust account — transaction entry — has: `universal.screen.recordTable` over `business.accounting.journalLine`
- seller of travel registrations — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`

Models: `business.payment`, `business.accounting`; missing *expectedCommission*, *advisorSplit*, *trustEntry*,
*sellerOfTravel*.

### +rollOffs
Roll-off containers for projects and cleanouts: orders, deliveries, swaps and pulls, containers on site and their days
out, and rental days and tonnage over the allowance. Users: `wasteHauler`.
- roll-off orders — list report — pattern: list report
- deliveries, swaps and pulls — kanban — has: `business.shipment.dispatchBoard`
- containers on site and days out — map — has: `universal.screen.recordMap` over `common.asset.asset`
- rental days and tonnage over the allowance — report — pattern: report

Models: `common.asset`, `business.order`; missing *rollOffOrder*, *containerMove*, *tonnageCharge*.

### +haulerBilling
How a hauler bills: service rates by container size and pickup frequency, extra pickups and overages, fuel and
environmental surcharges, landfill and transfer fees passed through, contamination fees with photos, and the cycle
billing run. Users: `wasteHauler`.
- rates by container size and frequency — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- extra pickups and overages — worklist — pattern: worklist
- fuel and environmental surcharges — list report — pattern: list report
- landfill and transfer fees passed through — report — pattern: report
- contamination fees with photos — worklist — pattern: worklist
- cycle billing run — wizard — pattern: wizard

Models: `business.subscription`, `business.invoice`; missing *serviceRate*, *extraPickup*, *surcharge*, *disposalFee*,
*contaminationFee*.

### +septicPumping
The septic and portable toilet variant: pump-outs with gallons and tank condition, tanks by property, waste manifests
and disposal at the treatment plant, pumping reports to the county, and portable toilet units with their service. Users:
`wasteHauler`.
- pump-out with gallons and tank condition — mobile task — pattern: mobile task
- tanks by property — object page — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- waste manifests and treatment plant disposal — list report — pattern: list report
- county pumping reports — report — pattern: report
- portable toilet units and service — list report — has: `universal.screen.recordTable` over `common.asset.asset`

Models: `common.asset`, `common.place`; missing *pumpOut*, *septicTank*, *wasteManifest*, *countyPumpReport*,
*portableUnit*.

### +surgeryCases
A surgery center's case board: cases booked by surgeons into block time and open time by room, the day's board from
pre-op to discharge, case cards with the procedure, laterality, implants and equipment the case needs, cancellations and
delays with reasons, and room turnover times. Users: `ambulatorySurgery`.
- surgeon block time by room and week — calendar — has: `universal.screen.recordCalendar` over `industry.healthcare.encounter.encounter`
- case booking with procedure, side and implants — create and edit form — pattern: create and edit form
- the day's board from pre-op to discharge — kanban — pattern: kanban
- case card with equipment and preference list — object page — pattern: object page
- cancellations, delays and turnover times — analytical list — pattern: analytical list

Models: `industry.healthcare.encounter`, `industry.healthcare.patient`, `business.appointment`; missing *surgicalCase*,
*blockTime*, *preferenceCard*, *caseDelay*.

### +periopRecords
The patient through the day of surgery: the pre-op call and history, consents and site marking, the surgical safety
checklist and time-out, the intra-op record with anesthesia, counts and implants, PACU recovery scores, discharge
criteria with a responsible adult, and the next-day phone call. Users: `ambulatorySurgery`.
- pre-op call, history and instructions — mobile task — pattern: mobile task
- consents and site marking — document view — has: `common.agreement.signaturePanel`
- surgical safety checklist and time-out — checklist — pattern: checklist
- intra-op record with counts and implants — transaction entry — pattern: transaction entry
- PACU recovery and discharge criteria — object page — has: `universal.screen.recordChart` over `personal.health.vital`
- next-day follow-up calls — worklist — pattern: worklist

Models: `industry.healthcare.patient`, `industry.healthcare.encounter`, `common.consent`; missing *periopRecord*
(sensitive), *surgicalCount*, *implantLog*, *recoveryScore*, *dischargeCall*.

### +sterileProcessing
Instruments from dirty to sterile: instrument trays and their count sheets, decontamination and the sterilizer loads
with biological and chemical indicators, immediate-use sterilization logged with its reason, loaner trays from vendors
due in and out, and recalls of a load that failed its indicator. Users: `ambulatorySurgery`.
- instrument trays and count sheets — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- sterilizer load with indicators — transaction entry — pattern: transaction entry
- sterilizer tests and maintenance — report — has: `universal.screen.recordTable` over `science.measurement.calibration`
- loaner trays due in and out — worklist — pattern: worklist
- failed load recall to the cases it served — object page — has: `universal.provenance.historyTimeline`

Models: `common.asset`, `science.measurement`; missing *instrumentTray*, *sterilizerLoad*, *biologicalIndicator*,
*loanerTray*, *loadRecall*.

### +ascAccreditation
The surgery center's Medicare and accreditation duties: the Conditions for Coverage checklist, medical staff
credentialing and privileges by procedure, the quality assessment program with its indicators, infection control
surveillance, adverse events and transfers to a hospital, and survey readiness. Users: `ambulatorySurgery`.
- Conditions for Coverage and accreditation checklist — checklist — pattern: checklist
- surgeon credentials and privileges by procedure — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- quality indicators (falls, burns, wrong site, transfers) — analytical list — pattern: analytical list
- infection surveillance and surgical site infections — worklist — pattern: worklist
- adverse events and hospital transfers — object page — pattern: object page

Models: `common.compliance`, `industry.healthcare.encounter`; missing *privilegeGrant*, *qualityIndicator*,
*infectionCase* (sensitive), *adverseEvent* (sensitive), *surveyFinding*.

### +imagingOrders
Orders in, exams booked: orders from referring physicians with their reason and codes, prior authorizations by payer,
exams booked by modality and room with prep instructions, the protocol a radiologist assigns, screening for MRI safety
and contrast allergies, and the exam's arrival and completion. Users: `imagingCenter`.
- incoming orders with reason and codes — worklist — pattern: worklist
- prior authorizations by payer — kanban — pattern: kanban
- exams by modality and room — calendar — has: `universal.screen.recordCalendar` over `science.instrument.booking`
- MRI safety and contrast screening — create and edit form — pattern: create and edit form
- protocol assigned by the radiologist — object page — pattern: object page

Models: `industry.healthcare.encounter`, `industry.healthcare.claim`, `science.instrument`; missing *imagingOrder*,
*priorAuthorization*, *imagingExam*, *safetyScreening* (sensitive).

### +readingWorklist
The radiologist's reads: the worklist of finished studies by priority and subspecialty, the report built from templates
with dictated findings, critical results called to the ordering physician and logged, addenda and corrected reports,
comparison with prior studies, and turnaround time by reader. Users: `imagingCenter`.
- studies waiting to be read by priority — worklist — pattern: worklist
- report from a template with findings — document view — has: `common.document.editor`
- critical results called and logged — task list — pattern: task list
- addenda and corrected reports — list report — pattern: list report
- turnaround time by radiologist — report — pattern: report

Models: `industry.healthcare.encounter`, `common.document`; missing *imagingStudy*, *radiologyReport* (sensitive),
*criticalResultCall*, *reportAddendum*.

### +modalityQuality
The machines and their safety: each scanner with its service history, daily and weekly quality control by technologist,
the medical physicist's annual survey, radiation dose by exam against reference levels, ACR accreditation by modality
with its renewal, and technologist certificates. Users: `imagingCenter`.
- scanners with service history — object page — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- daily quality control by technologist — checklist — pattern: checklist
- radiation dose by exam against reference levels — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- physicist surveys and accreditation renewals — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- technologist certificates and continuing education — list report — pattern: list report

Models: `common.asset`, `science.instrument`, `common.compliance`; missing *qcTest*, *doseRecord* (sensitive),
*physicistSurvey*, *modalityAccreditation*.

### +breastImaging
Mammography's own rules: screening and diagnostic exams with their BI-RADS category, recalls for more imaging, the lay
letter every patient gets within 30 days, biopsy referrals tracked to pathology, the audit of recall and cancer
detection rates the MQSA requires, and annual reminders. Users: `imagingCenter`.
- BI-RADS results and recalls — worklist — pattern: worklist
- lay letters sent within 30 days — task list — has: `universal.docs.letter`
- biopsy referrals and pathology outcomes — object page — pattern: object page
- MQSA medical audit (recall and detection rates) — report — pattern: report
- annual screening reminders — list report — pattern: list report

Models: `industry.healthcare.encounter`, `industry.healthcare.patient`; missing *mammographyResult* (sensitive),
*layLetter*, *biopsyOutcome* (sensitive), *mqsaAudit*.

### +dialysisTreatments
The treatment floor: chairs by shift on Monday-Wednesday-Friday and Tuesday-Thursday-Saturday, the run sheet for each
treatment with weights, access, machine settings and vitals every half hour, missed and shortened treatments, transient
patients from other units, and home dialysis patients' logs. Users: `dialysisCenter`.
- chairs by shift and day — calendar — pattern: calendar
- treatment run sheet with vitals — transaction entry — has: `universal.screen.recordChart` over `personal.health.vital`
- pre and post weights and fluid removed — analytical list — pattern: analytical list
- missed and shortened treatments — worklist — pattern: worklist
- home dialysis patient logs — list report — pattern: list report

Models: `industry.healthcare.encounter`, `industry.healthcare.patient`, `business.appointment`; missing *chairShift*,
*treatmentRunSheet* (sensitive), *missedTreatment*, *homeDialysisLog*.

### +dialysisWater
Water and machines: the water treatment room's daily checks (chlorine, hardness, pressures), monthly cultures and
endotoxin tests against the standard, machine disinfection and preventive maintenance, dialyzer and supply lots, and
actions when a result fails. Users: `dialysisCenter`.
- daily water room checks — checklist — pattern: checklist
- cultures and endotoxin results — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- machine disinfection and maintenance — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- failed results and corrective actions — worklist — pattern: worklist
- dialyzer and supply lots — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`

Models: `common.asset`, `science.measurement`, `business.inventory`; missing *waterTest*, *machineDisinfection*,
*correctiveAction*.

### +esrdReporting
Medicare's reports for kidney care: monthly labs with adequacy (Kt/V), hemoglobin and phosphorus, vascular access type,
the EQRS submissions with their deadlines, the quality incentive program's measures and payment reduction, and the
new-patient form for each start. Users: `dialysisCenter`.
- monthly labs and adequacy by patient — analytical list — pattern: analytical list
- vascular access type and catheter rate — report — pattern: report
- EQRS submissions due — task list — pattern: task list
- quality incentive measures and score — overview — pattern: overview
- new patient forms (ESRD starts) — create and edit form — pattern: create and edit form

Models: `industry.healthcare.patient`, `personal.health`; missing *adequacyResult* (sensitive), *accessRecord*,
*esrdSubmission*, *qipMeasure*.

### +dialysisCareTeam
The care team's plans: the interdisciplinary assessment by nurse, dietitian and social worker, the care plan reviewed
monthly or yearly, transplant referral and waitlist status, modality education for home dialysis, and patient grievances
and involuntary discharge steps. Users: `dialysisCenter`.
- interdisciplinary assessments due — worklist — pattern: worklist
- patient care plan — object page — has: `universal.screen.recordTable` over `industry.healthcare.carePlan.carePlan`
- transplant referral and waitlist status — kanban — pattern: kanban
- home modality education — checklist — pattern: checklist
- grievances and discharge steps — list report — pattern: list report

Models: `industry.healthcare.carePlan`, `industry.healthcare.patient`; missing *interdisciplinaryAssessment*
(sensitive), *transplantReferral*, *patientGrievance*.

### +audiograms
Hearing tests: pure-tone and speech audiometry drawn as the audiogram, tympanometry, hearing screenings for employers
and schools, results compared with earlier tests, and referrals to an ear doctor when a result needs it. Users:
`hearingClinic`.
- audiogram entry and chart — drawing — has: `universal.composed.audiogram`
- tympanometry and speech scores — transaction entry — pattern: transaction entry
- results against earlier tests — analytical list — pattern: analytical list
- employer and school screenings — list report — pattern: list report
- medical referrals (red flags) — worklist — pattern: worklist

Models: `industry.healthcare.encounter`, `personal.health`; missing *audiogram* (sensitive), *tympanogram*,
*hearingScreening*.

### +hearingAidFittings
Selling and fitting hearing aids: the recommendation with styles and prices, the order to the manufacturer with ear
impressions, the fitting with programming and real-ear measures, the trial period with its return deadline and
restocking fee, follow-up adjustments, and insurance or benefit plan allowances. Users: `hearingClinic`.
- recommendation with options and prices — document view — pattern: document view
- manufacturer orders and ear impressions — list report — has: `business.order.ordersBoard`
- fitting session with programming notes — object page — pattern: object page
- trial periods and return deadlines — worklist — pattern: worklist
- benefit plan allowances — list report — pattern: list report

Models: `business.order`, `industry.healthcare.claim`, `industry.retail.pointOfSale`; missing *hearingAidOrder*,
*fittingSession*, *trialPeriod*, *benefitAllowance*.

### +hearingAidCare
Aids after the sale: each patient's devices with serial numbers and warranty, clean and checks, in-office and
manufacturer repairs, loss and damage claims, battery and supply plans, and upgrade reminders when warranties end.
Users: `hearingClinic`.
- devices by patient with warranty — object page — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- repairs sent to manufacturers — kanban — pattern: kanban
- loss and damage claims — list report — pattern: list report
- battery and supply plans — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- warranty end and upgrade reminders — worklist — pattern: worklist

Models: `common.asset`, `business.subscription`; missing *hearingDevice*, *deviceRepair*, *lossDamageClaim*.

### +donorScreening
Who may donate today: donor check-in with photo ID, the health history questionnaire, the physical with vitals,
hematocrit and total protein, deferrals and the national donor deferral registry check, and the yearly physical and
consent. Users: `plasmaCenter`.
- donor check-in with photo ID — mobile task — pattern: mobile task
- health history questionnaire — wizard — has: `universal.composed.wizard`
- vitals, hematocrit and protein — transaction entry — has: `universal.screen.recordChart` over `personal.health.vital`
- deferrals and registry checks — worklist — pattern: worklist
- annual physicals and consents due — task list — pattern: task list

Models: `industry.healthcare.patient`, `common.consent`; missing *donor* (sensitive), *donorEligibility* (sensitive),
*deferral* (sensitive), *donorPhysical*.

### +donationFloor
The collection floor: donors assigned to beds and machines, each collection with its volume by weight nomogram, adverse
reactions and their follow-up, machine status and maintenance, and the floor's flow by hour. Users: `plasmaCenter`.
- beds and machines with donors on them — overview — has: `universal.screen.recordCards` over `common.place.place`
- collection with volume by weight — transaction entry — pattern: transaction entry
- adverse reactions and follow-up — list report — pattern: list report
- machines and maintenance — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- donor flow by hour — report — pattern: report

Models: `common.asset`, `common.place`; missing *donation*, *adverseReaction* (sensitive), *collectionMachine*.

### +donorCompensation
Paying donors: fees by visit and donor frequency, new-donor and monthly promotions, loading the prepaid card after each
donation, card disputes and replacements, and the year's payments for tax reporting. Users: `plasmaCenter`.
- fee schedule and promotions — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- payment after each donation — transaction entry — pattern: transaction entry
- prepaid card disputes and replacements — worklist — pattern: worklist
- payments by donor for the year — report — pattern: report

Models: `business.payment`, `business.pricing`; missing *donorPayment*, *donorPromotion*, *prepaidCard* (sensitive).

### +plasmaUnits
From bottle to fractionator: unit labels with ISBT barcodes, freezing and freezer temperatures, test results from the
testing lab, quarantine and lookback when a donor later tests positive, and cases and pallets shipped to the
fractionator with their manifest. Users: `plasmaCenter`.
- unit labels — document view — has: `science.sample.labelPrint`
- freezer storage and temperatures — overview — has: `science.sample.freezerBox`
- test results and released units — list report — pattern: list report
- quarantine and lookback — worklist — pattern: worklist
- shipments to the fractionator — list report — pattern: list report

Models: `science.sample`, `business.inventory`, `business.shipment`; missing *plasmaUnit*, *unitTestResult*, *lookback*,
*fractionatorShipment*.

### +collegeAdmissions
Applicants to enrolled students: inquiries and campus visits, applications with transcripts and test scores, readers'
ratings and committee decisions, merit scholarships offered with the admit, deposits by the May deadline, and the melt
between deposit and the first day. Users: `privateCollege`.
- inquiries and campus visits — list report — has: `business.customerRelationship.pipelineBoard`
- application with documents — object page — pattern: object page
- reader ratings and committee decisions — worklist — pattern: worklist
- admits, scholarships and deposits — analytical list — pattern: analytical list
- enrolment funnel and melt — report — pattern: report

Models: `industry.education.enrolment`, `business.customerRelationship`; missing *collegeApplication* (sensitive),
*readerRating*, *admissionDecision*, *enrolmentDeposit*.

### +financialAidPackaging
Aid from FAFSA to disbursement: ISIR records imported from the Department of Education, verification documents, the
package of grants, loans, work-study and institutional aid against the cost of attendance, award letters, disbursements
to the student account, and return of Title IV funds when a student withdraws. Users: `privateCollege`,
`vocationalSchool`.
- ISIR imports and verification — worklist — has: `universal.collection.importExport`
- aid package against cost of attendance — object page — pattern: object page
- award letters — document view — has: `universal.docs.letter`
- disbursements to student accounts — list report — pattern: list report
- return of Title IV funds — wizard — has: `universal.composed.wizard`

Models: `business.payment`, `industry.education.student`; missing *isirRecord* (sensitive), *aidPackage*,
*aidDisbursement*, *titleIvReturn*.

### +courseRegistration
The term's courses: the catalogue and its sections with times, rooms and instructors, registration windows by class
year, prerequisites and seat limits, adds and drops, the degree audit against a program's requirements, and the student
account charged by credit hour. Users: `privateCollege`.
- catalogue and sections by term — list report — pattern: list report
- registration with prerequisites and seats — transaction entry — pattern: transaction entry
- class rosters — list report — has: `industry.education.enrolment.roster`
- degree audit — hierarchy view — has: `universal.hierarchy.tree`
- student account charges by credit hour — document view — has: `business.invoice.statement`

Models: `industry.education.course`, `industry.education.enrolment`, `industry.education.grade`; missing
*courseSection*, *registrationWindow*, *degreeAudit*, *studentAccount*.

### +campusHousing
Halls and meals: residence halls and rooms, the housing application with roommate preferences, room assignments and
changes, meal plans and their charges, check-in and check-out with room condition, and resident advisors' incident
reports. Users: `privateCollege`.
- halls and rooms — list report — has: `universal.screen.recordTable` over `industry.hospitality.room.room`
- housing applications and preferences — worklist — pattern: worklist
- room assignments — kanban — pattern: kanban
- meal plans and charges — list report — pattern: list report
- check-in and room condition — mobile task — pattern: mobile task

Models: `industry.hospitality.room`, `business.subscription`; missing *housingAssignment*, *roommatePreference*,
*mealPlan*, *roomCondition*.

### +collegeCompliance
A college's reports and rules: IPEDS surveys by season, the accreditor's self-study and evidence, the Clery crime log
and annual security report, Title IX cases, state authorization for online students in other states, and faculty
credentials by course taught. Users: `privateCollege`, `vocationalSchool`.
- IPEDS surveys and deadlines — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- accreditation evidence by standard — library — has: `universal.screen.recordTable` over `common.document.document`
- Clery crime log and annual report — list report — pattern: list report
- Title IX cases — worklist — pattern: worklist
- faculty credentials by course — list report — pattern: list report

Models: `common.compliance`, `common.document`; missing *ipedsSurvey*, *accreditationStandard*, *cleryIncident*
(sensitive), *titleIxCase* (sensitive).

### +flightTraining
Training to the checkride: the syllabus by stage with lessons and their completion standards, the lesson grade sheet the
instructor signs, stage checks by the chief instructor, endorsements for solo, cross-country and the practical test, the
student's hours against the minimums, and checkride results. Users: `flightSchool`.
- syllabus by stage and lesson — hierarchy view — has: `universal.hierarchy.tree`
- lesson grade sheet — create and edit form — pattern: create and edit form
- endorsements given — list report — pattern: list report
- hours against Part 61 or 141 minimums — analytical list — pattern: analytical list
- stage checks and checkride results — worklist — pattern: worklist

Models: `industry.education.course`, `industry.education.grade`; missing *trainingSyllabus*, *lessonGrade*,
*stageCheck*, *endorsement*, *flightHours*.

### +aircraftScheduling
Aircraft and instructors booked: the schedule by aircraft and instructor, dispatch with the weather and the squawk
check, Hobbs and tach readings in and out, block time accounts billed per hour wet, groundings for maintenance due, and
cancellations for weather. Users: `flightSchool`.
- schedule by aircraft and instructor — calendar — has: `universal.screen.recordCalendar` over `science.instrument.booking`
- dispatch and return with Hobbs and tach — mobile task — pattern: mobile task
- block time accounts and hourly billing — list report — pattern: list report
- aircraft grounded for maintenance due — worklist — pattern: worklist
- utilization by aircraft — report — pattern: report

Models: `common.asset`, `business.appointment`, `business.invoice`; missing *aircraftBooking*, *hobbsReading*,
*blockTimeAccount*.

### +pilotRecords
Who may fly: the student pilot certificate and medical with their expiry, citizenship proof or the TSA approval before
training a foreign student, instructor certificates, flight reviews and currency, renter checkouts, and the school's
Part 141 records kept for the inspector. Users: `flightSchool`.
- student pilot files — object page — pattern: object page
- citizenship proof and TSA approvals — worklist — pattern: worklist
- medicals and certificates expiring — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- instructor currency and flight reviews — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- renter checkouts by aircraft — list report — pattern: list report

Models: `common.compliance`, `common.party`; missing *studentPilotFile* (sensitive), *tsaApproval* (sensitive),
*pilotMedical* (sensitive), *renterCheckout*.

### +investigationCases
A PI's cases: intake with the client's goal and a conflict check, the retainer agreement and deposit, the case file with
subjects, addresses and vehicles, tasks for investigators, hours and mileage billed against the retainer, and closed
cases kept for the licence's retention period. Users: `privateInvestigator`.
- case intake and conflict check — create and edit form — has: `industry.legal.conflictCheck.newCheck`
- retainer agreement and deposit — document view — has: `common.agreement.signaturePanel`
- case file with subjects and vehicles — object page — pattern: object page
- cases by status — kanban — has: `universal.screen.recordBoard` over `industry.legal.matter.matter`
- hours, mileage and expenses against the retainer — list report — has: `business.workEffort.timesheet`

Models: `common.agreement`, `business.workEffort`, `common.party`; missing *investigationCase*, *investigationSubject*
(sensitive), *retainer*.

### +surveillanceLogs
Evidence from the field: the surveillance log with times, places and observations, photos and video uploaded with their
time and place, the chain of custody for each item, mileage and expenses on the road, and the day's activity summary.
Users: `privateInvestigator`.
- timed surveillance log — mobile task — pattern: mobile task
- photos and video with time and place — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- evidence items and chain of custody — object page — has: `universal.provenance.historyTimeline`
- places watched on a map — map — has: `universal.screen.recordMap` over `common.place.place`
- daily activity summaries — list report — pattern: list report

Models: `common.media`, `common.place`; missing *surveillanceLog* (sensitive), *evidenceItem*, *custodyTransfer*.

### +investigatorReports
Reports and searches: database searches with the permissible purpose recorded for each, records requests to courts and
agencies, the written report with its exhibits, court-ready affidavits, and reports delivered to the client and logged.
Users: `privateInvestigator`.
- database searches with permissible purpose — transaction entry — pattern: transaction entry
- court and agency records requests — worklist — pattern: worklist
- investigation report with exhibits — document view — has: `universal.docs.report`
- affidavits for court — document view — pattern: document view
- reports delivered by client — list report — pattern: list report

Models: `common.document`, `common.compliance`; missing *dataSearch* (sensitive), *recordsRequest*,
*investigationReport* (sensitive).

### +investigatorLicensing
The agency's licences: the agency licence and each investigator's licence by state, continuing education hours, firearm
permits for armed work, insurance and bond certificates, and data vendor agreements with their audits. Users:
`privateInvestigator`.
- agency and investigator licences by state — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- renewals and continuing education — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- firearm permits — list report — pattern: list report
- insurance and bond certificates — library — has: `universal.screen.recordTable` over `common.document.document`
- data vendor agreements and audits — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`

Models: `common.compliance`, `common.agreement`; missing *piLicence*, *firearmPermit* (sensitive), *dataVendorAudit*.

### +lockoutCalls
Emergency calls: the call with the price quoted up front, the locksmith sent with an ETA, proof of ownership or
residency checked before opening a door or car, photos of the ID and the signed authorization kept, and after-hours
rates. Users: `locksmith`.
- incoming call with price quoted — create and edit form — pattern: create and edit form
- ownership check before entry — checklist — pattern: checklist
- signed authorization with ID photo — document view — has: `common.agreement.signaturePanel`
- after-hours rates and trip charges — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- calls by outcome and response time — report — pattern: report

Models: `business.fieldService`, `common.consent`; missing *lockoutCall*, *ownershipCheck* (sensitive),
*entryAuthorization*.

### +keySystems
Master key systems for buildings: the key hierarchy from grand master to change keys, doors and cylinders by building,
keys issued to people with signatures, restricted keyways and who may order copies, and rekeys when a key is lost.
Users: `locksmith`, `keyCutter`.
- master key hierarchy — hierarchy view — has: `universal.composed.masterKeyChart`
- doors and cylinders by building — list report — pattern: list report
- keys issued with signatures — list report — pattern: list report
- authorized signers for restricted keys — object page — pattern: object page
- rekey jobs after lost keys — worklist — pattern: worklist

Models: `common.place`, `common.party`; missing *keySystem* (sensitive), *cylinder*, *keyIssue*, *keySigner*.

### +autoKeys
Car keys and fobs: the job by year, make and model, key codes looked up by VIN with the owner's proof, transponder and
fob programming with the tool used, blanks and fobs in stock, and dealer price comparison on the quote. Users:
`locksmith`.
- vehicle key job by year, make and model — create and edit form — pattern: create and edit form
- VIN key code lookups with proof of ownership — worklist — pattern: worklist
- transponder and fob programming record — object page — pattern: object page
- blanks and fobs in stock — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`

Models: `business.inventory`; missing *transponderJob*, *keyCodeLookup* (sensitive), *keyBlank*.

### +coEmployment
Clients and worksite employees: the client service agreement and who is the employer for what, client onboarding with
its payroll, tax and benefit setup, worksite employees hired through the client's portal with I-9 and tax forms,
terminations, and the client's employee handbook and policies. Users: `peoProvider`.
- client service agreements — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- client onboarding steps — checklist — pattern: checklist
- worksite employee hiring with I-9 and tax forms — wizard — has: `universal.composed.wizard`
- worksite employees by client — list report — has: `universal.screen.recordTable` over `business.humanResources.employee`
- terminations and final pay — worklist — pattern: worklist

Models: `business.humanResources`, `common.agreement`; missing *clientServiceAgreement*, *worksiteEmployee* (sensitive),
*clientOnboarding*.

### +peoBenefits
Benefits under the master plans: the health, dental and retirement plans the PEO sponsors, open enrolment and life
events, carrier enrolment files, COBRA notices and premiums, and ACA forms 1095-C for every employee. Users:
`peoProvider`.
- master plans and rates by client — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- open enrolment and life events — wizard — has: `universal.composed.wizard`
- carrier enrolment files — list report — has: `universal.collection.importExport`
- COBRA notices and premiums — worklist — pattern: worklist
- ACA 1095-C forms — report — pattern: report

Models: `business.humanResources`, `business.payroll`; missing *benefitPlan*, *benefitEnrolment* (sensitive),
*cobraEvent*, *acaForm*.

### +workersCompPrograms
Workers' compensation for all clients: the master policy and its premium by class code per payroll, employees mapped to
class codes, injury claims with return-to-work, safety reviews of client worksites, and the experience modification and
premium audit. Users: `peoProvider`.
- class codes and rates — list report — has: `universal.quantity.rateTable`
- employees mapped to class codes — worklist — pattern: worklist
- injury claims and return to work — list report — has: `universal.screen.recordTable` over `industry.insurance.claim.claim`
- client worksite safety reviews — checklist — pattern: checklist
- premium audit and experience mod — report — pattern: report

Models: `industry.insurance.policy`, `industry.insurance.claim`, `business.payroll`; missing *wcClassCode*,
*injuryClaim* (sensitive), *worksiteSafetyReview*.

### +peoInvoicing
Billing each payroll: the invoice for gross wages, employer taxes, benefits, workers' compensation and the admin fee,
funding collected by ACH before pay is released, payrolls held when funding fails, credit limits by client, and margin
by client. Users: `peoProvider`.
- invoice per payroll — document view — has: `business.invoice.printableInvoice`
- funding received before release — worklist — pattern: worklist
- held payrolls and failed debits — task list — pattern: task list
- client credit limits — list report — pattern: list report
- margin by client — analytical list — pattern: analytical list

Models: `business.invoice`, `business.payment`, `business.payroll`; missing *peoInvoice*, *payrollFunding*,
*clientCreditLimit*.

### +peoCompliance
A PEO's own licences and filings: state PEO registrations and renewals, the IRS certified PEO status with its bond and
audited statements, state unemployment accounts by client or under the PEO, multi-state tax registrations, and the
financial assurance some states require. Users: `peoProvider`.
- state PEO registrations and renewals — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- CPEO bond and audited statements — library — has: `universal.screen.recordTable` over `common.document.document`
- unemployment accounts by state and client — list report — pattern: list report
- multi-state tax registrations — list report — pattern: list report

Models: `common.compliance`, `business.payroll`; missing *peoRegistration*, *unemploymentAccount*, *taxRegistration*.

### +scrapPurchases
Buying from the public: the seller's ID scanned with a photo of them and the load, thumbprints and vehicle plates where
the state requires them, catalytic converters and copper held for the waiting period, cash limits and check-only rules,
and daily transaction reports to police. Users: `scrapYard`.
- seller check-in with ID and photos — mobile task — pattern: mobile task
- restricted items and hold periods — worklist — pattern: worklist
- payment by cash, check or kiosk — transaction entry — pattern: transaction entry
- daily police transaction reports — report — has: `universal.collection.importExport`
- seller history and do-not-buy list — object page — pattern: object page

Models: `industry.retail.pointOfSale`, `common.party`; missing *scrapTicket*, *sellerIdentity* (sensitive),
*restrictedHold*, *policeReport*.

### +scrapPricing
What to pay today: the price list by grade (copper, brass, aluminum, steel, catalytic converters, cardboard), prices
moved with the market indexes, yard signs and the price board, contract prices for industrial accounts, and margin by
grade from buy to sell. Users: `scrapYard`.
- price list by grade — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- market index moves — analytical list — pattern: analytical list
- contract prices for industrial accounts — list report — pattern: list report
- margin by grade from buy to sell — report — pattern: report

Models: `business.pricing`, `business.product`; missing *gradePrice*, *marketIndex*, *accountContract*.

### +scrapSales
Selling to mills and brokers: material in the yard by grade and pile, bales and boxes made, outbound loads with weights
and photos, mill grading and deductions on the settlement, roll-off containers at industrial accounts, and payments
received. Users: `scrapYard`.
- yard stock by grade and pile — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- outbound loads with weights — list report — pattern: list report
- mill settlements and deductions — object page — pattern: object page
- roll-off containers at accounts — map — has: `universal.screen.recordMap` over `common.asset.asset`
- payments received by buyer — report — pattern: report

Models: `business.inventory`, `business.order`, `common.asset`; missing *outboundLoad*, *millSettlement*, *yardPile*.

### +recyclingCompliance
The yard's permits and programs: the stormwater permit with its sampling, beverage container redemption claims to the
state, scale certification by the weights inspector, e-scrap and R2 certification records, and mercury switch and
refrigerant removal from cars and appliances. Users: `scrapYard`.
- stormwater sampling and inspections — checklist — pattern: checklist
- container redemption claims — list report — pattern: list report
- scale certifications — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- refrigerant and mercury removal records — list report — pattern: list report
- e-scrap certification records — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.compliance`, `common.document`; missing *stormwaterSample*, *redemptionClaim*, *scaleCertification*,
*removalRecord*.

### +auctionConsignments
Goods taken to sell: consignor intake with the contract, commission rate and reserve, items received and tagged,
condition reports and appraisals, estate sales and on-site pickups, and goods returned unsold. Users: `auctionHouse`.
- consignor contract with commission and reserve — document view — has: `common.agreement.signaturePanel`
- items received and tagged — list report — has: `common.asset.labelPrint`
- condition reports and appraisals — object page — pattern: object page
- estate pickups — calendar — pattern: calendar
- unsold goods returned — worklist — pattern: worklist

Models: `common.agreement`, `business.product`; missing *consignment*, *consignedItem*, *conditionReport*.

### +auctionCatalog
The sale's catalogue: lots numbered and described with photos, estimates and reserves, the sale's order and sessions,
the online catalogue published to bidding platforms, and preview days. Users: `auctionHouse`.
- lots with photos and estimates — gallery — has: `business.product.catalogGrid`
- lot description and photos — create and edit form — has: `common.media.uploader`
- sale order and sessions — list report — pattern: list report
- catalogue export to bidding platforms — list report — has: `universal.collection.importExport`
- preview days and appointments — calendar — has: `universal.screen.recordCalendar` over `common.event.event`

Models: `business.product`, `common.media`, `common.event`; missing *auctionLot*, *auctionSale*, *saleSession*.

### +auctionBidding
Sale day: bidder registration with ID and a card on file, paddle numbers, absentee and phone bids, the clerk's sheet
recording each hammer price and buyer, online bids merged from the platform, and passed lots. Users: `auctionHouse`.
- bidder registration and paddles — create and edit form — pattern: create and edit form
- absentee and phone bids — list report — pattern: list report
- clerking sheet with hammer prices — transaction entry — pattern: transaction entry
- online bids merged from the platform — worklist — pattern: worklist
- passed and unsold lots — list report — pattern: list report

Models: `common.party`, `business.order`; missing *bidderRegistration* (sensitive), *bid*, *hammerResult*.

### +auctionSettlement
After the sale: buyer invoices with the buyer's premium and sales tax, payments and pickups, shipping for remote buyers,
consignor settlements with commission and charges deducted, proceeds held in the escrow account, and the sale's results.
Users: `auctionHouse`.
- buyer invoices with premium and tax — document view — has: `business.invoice.printableInvoice`
- payments and pickups — worklist — pattern: worklist
- consignor settlements — document view — has: `business.invoice.statement`
- escrow account balance by sale — report — pattern: report
- sale results by lot and consignor — analytical list — pattern: analytical list

Models: `business.invoice`, `business.payment`; missing *buyerInvoice*, *consignorSettlement*, *escrowBalance*.

### +treeAssessments
The arborist's look at the trees: trees on a property mapped with species, trunk diameter and condition, risk
assessments by the ISA method with the likelihood and consequence, recommendations priced into a proposal, and municipal
or HOA tree inventories. Users: `treeService`.
- trees on a property map — map — has: `universal.screen.recordMap` over `common.place.place`
- tree record with species, diameter and condition — object page — pattern: object page
- risk assessment form — create and edit form — pattern: create and edit form
- recommendations priced into a proposal — document view — pattern: document view
- tree inventories for towns and HOAs — list report — pattern: list report

Models: `common.place`, `common.asset`; missing *treeRecord*, *riskAssessment*, *treeRecommendation*.

### +treeRemovals
Removal and pruning jobs: the job plan with the rigging, crane lift and drop zone, hazards such as power lines with
utility clearance requests, removal permits from the town, the crew's job briefing, stump grinding after, and wood and
chips hauled or sold. Users: `treeService`.
- job plan with rigging and drop zone — drawing — has: `universal.composed.removalPlan`
- crane lifts and utility clearances — worklist — pattern: worklist
- removal permits by town — list report — has: `universal.screen.recordTable` over `industry.publicSector.permit.permitApplication`
- crew job briefing and hazards — checklist — pattern: checklist
- stump grinding follow-ups — worklist — pattern: worklist
- wood and chip loads — list report — pattern: list report

Models: `business.fieldService`, `common.place`, `common.compliance`; missing *removalPlan*, *craneLift*,
*utilityClearance*, *jobBriefing*, *woodLoad*.

### +plantHealthCare
Programs for living trees: plant health care programs by property with injections, deep-root feeding and pest treatments
on a calendar, cabling and bracing installed and inspected, lightning protection, and yearly program renewals. Users:
`treeService`.
- programs by property — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- treatments on a calendar — calendar — pattern: calendar
- cabling and bracing with inspection dates — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- yearly program renewals — worklist — pattern: worklist

Models: `business.subscription`, `common.asset`; missing *phcProgram*, *cablingInstall*.

### +learningPlans
A tutoring center's teaching record: the diagnostic assessment a student takes on entry, the learning plan built from
its gaps, practice tests for the SAT, ACT or a state exam with scores over time, session notes each tutor writes against
the plan, and the conference report that shows a parent the gains. Users: `tutoringCenter`.
- diagnostic assessment on entry — wizard — has: `universal.composed.wizard`
- learning plan from the gaps found — object page — pattern: object page
- practice test scores over time — analytical list — has: `universal.screen.recordTotals` over `industry.education.grade.grade`
- session notes against the plan — create and edit form — pattern: create and edit form
- students behind their plan — worklist — pattern: worklist
- parent conference report with score gains — document view — has: `universal.docs.report`

Models: `industry.education.student`, `industry.education.grade`; missing *diagnosticAssessment*, *learningPlan*,
*practiceTestScore*, *sessionNote*, *conferenceReport*.

### +clockHours
Hours a career school must count: students clocking in and out by badge or fingerprint, hours by subject and practical
services counted toward the state board's minimums (haircuts, chemical services, welds), make-up hours, satisfactory
academic progress checked at each evaluation point, and withdrawals with the last day attended and the state's pro rata
refund. Users: `vocationalSchool`.
- student clock in and out — mobile task — has: `universal.composed.timeClock`
- hours and practical services against state minimums — analytical list — pattern: analytical list
- absences and make-up hours — worklist — pattern: worklist
- satisfactory academic progress by evaluation point — list report — pattern: list report
- withdrawal with last day attended and refund — wizard — has: `universal.composed.wizard`
- hours certified to the state board — document view — has: `universal.docs.letter`

Models: `industry.education.enrolment`, `industry.education.grade`; missing *clockPunch*, *practicalService*,
*makeupHours*, *sapEvaluation*, *withdrawal*, *institutionalRefund*.

### +careerPlacement
From graduate to job: externship sites and the hours students work there, employer partners and their openings,
placements verified with the employer, licensure exam results by program, and the completion, placement and pass rates
the accreditor and the state ask for each year. Users: `vocationalSchool`.
- externship sites and student hours — list report — pattern: list report
- employer partners and job openings — list report — has: `common.party.directory`
- placements to verify with employers — worklist — pattern: worklist
- licensure exam results by program — list report — pattern: list report
- completion, placement and pass rates for the accreditor — report — has: `universal.docs.report`

Models: `common.party`, `industry.education.enrolment`; missing *externship*, *employerPartner*, *jobPlacement*,
*placementVerification*, *licensureResult*, *outcomeRate*.

### +driverEdHours
A teen's way to a licence: the learner permit number and its dates, classroom and behind-the-wheel hours against the
state's minimums, each drive graded on the instructor's tablet, the parent's practice log, and road test readiness and
bookings with the DMV or a third-party tester. Users: `drivingSchool`.
- learner permits and their dates — list report — pattern: list report
- classroom and behind-the-wheel hours against minimums — analytical list — pattern: analytical list
- drive graded on the instructor's tablet — mobile task — pattern: mobile task
- parent practice log — list report — pattern: list report
- road test readiness and bookings — calendar — pattern: calendar

Models: `industry.education.student`, `industry.education.grade`; missing *learnerPermit* (sensitive), *drivingHours*,
*driveEvaluation*, *parentPracticeLog*, *roadTestBooking*.

### +dmvCertificates
The certificates a licensed school issues: numbered certificate stock received from the state, certificates of
completion issued to students and reported to the DMV, voided and lost forms accounted for, court-ordered defensive
driving completions sent to the court, and the school and instructor licences the state inspects. Users:
`drivingSchool`.
- certificate stock received from the state — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- issue a certificate of completion — transaction entry — pattern: transaction entry
- voided and lost forms — worklist — pattern: worklist
- completions reported to the DMV or a court — list report — pattern: list report
- school and instructor licences — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`

Models: `industry.publicSector.license`, `business.inventory`; missing *certificateStock*, *completionCertificate*,
*certificateVoid*, *courtCompletion*.

### +partnerAgencies
A food bank's network of pantries, shelters and meal programs: each agency's application and agreement, its shopping
days and order allocation, monitoring visits with a checklist and corrective actions, the civil rights and food safety
training its people took, and the households and pounds each reports monthly. Users: `foodBank`.
- agency applications and agreements — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- agency profile with shopping days and allocation — object page — pattern: object page
- monitoring visit with a checklist — mobile task — pattern: mobile task
- corrective actions from visits — worklist — pattern: worklist
- civil rights and food safety training by agency — list report — pattern: list report
- monthly agency reports of households and pounds — report — pattern: report

Models: `common.party`, `common.agreement`; missing *partnerAgency*, *agencyAgreement*, *agencyAllocation*,
*monitoringVisit*, *agencyTraining*, *agencyMonthlyReport*.

### +tefapCompliance
USDA commodities and their rules: TEFAP and CSFP product ordered against the state agency's entitlement, households
qualified by the income self-declaration, commodities kept apart from donated stock and distributed by the program's
rules, cooler and freezer temperature logs, and the monthly reports to the state. Users: `foodBank`.
- entitlement and commodity orders from the state — list report — pattern: list report
- household self-declarations of income — list report — pattern: list report
- commodity stock by program — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- cooler and freezer temperature logs — analytical list — has: `universal.screen.recordTable` over `science.measurement.reading`
- monthly TEFAP and CSFP report to the state — report — has: `universal.docs.report`

Models: `business.inventory`, `common.compliance`; missing *commodityEntitlement*, *incomeDeclaration* (sensitive),
*commodityLot*, *temperatureLog*, *stateProgramReport*.

### +foodRescue
Food picked up before it is thrown out: grocery and restaurant donors on scheduled pickups, driver routes with the
truck's temperature at each stop, pounds by donor and food category, the donor's receipt for the tax deduction, and food
that went to compost or waste. Users: `foodBank`.
- rescue donors and pickup schedule — calendar — pattern: calendar
- pickup route — map — has: `universal.screen.recordMap` over `industry.travel.route.route`
- driver's pickups with weight and temperature — mobile task — pattern: mobile task
- pounds by donor and food category — analytical list — pattern: analytical list
- donor receipts for in-kind gifts — document view — has: `universal.docs.letter`
- spoiled food to compost or waste — list report — pattern: list report

Models: `business.fundraising`, `industry.travel.route`; missing *rescueDonor*, *pickupStop*, *rescueWeight*,
*inKindReceipt*, *wasteRecord*.

### +dayCenterTransport
Participants brought in and taken home: the morning and afternoon van runs, who rides on which day with their pickup
address and needs (wheelchair, escort), the driver's manifest checked off at each door, no-shows and late pickups, and
the trips billed to Medicaid or a county contract. Users: `adultDayCare`.
- van runs by day — calendar — pattern: calendar
- riders with addresses and mobility needs — list report — pattern: list report
- run route — map — has: `universal.screen.recordMap` over `industry.travel.route.route`
- driver's manifest at each door — mobile task — pattern: mobile task
- no-shows and late pickups — worklist — pattern: worklist
- trips billed by payer — report — pattern: report

Models: `industry.travel.route`, `common.place`; missing *vanRun*, *riderNeed* (sensitive), *manifestStop*,
*transportTrip*.

### +emsCrew
Crews on shifts: 24-hour and 48-hour shifts by station and unit, EMT and paramedic licences and national registry with
their expiry, CPR, ACLS and PALS cards, continuing education hours toward recertification, driver records, and field
training for new hires signed off by a preceptor. Users: `ambulance`.
- shift schedule by station and unit — calendar — pattern: calendar
- licences, registry and cards expiring — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- continuing education toward recertification — analytical list — pattern: analytical list
- driver records and emergency vehicle operator training — list report — pattern: list report
- field training signed off by a preceptor — checklist — pattern: checklist

Models: `business.humanResources`, `common.compliance`; missing *emsShift*, *emsLicence*, *emsCeHours*,
*emsDriverRecord*, *fieldTrainingStep*.

### +emsDrugBoxes
What each unit carries: drug boxes sealed and assigned to units, controlled substances counted at every shift change
with two signatures, waste witnessed and logged, expiring drugs and supplies swapped out, and restock from the station
after each run. Users: `ambulance`.
- drug boxes by unit and seal number — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- controlled substance count at shift change — mobile task — pattern: mobile task
- witnessed waste log — list report — pattern: list report
- expiring drugs and supplies — worklist — pattern: worklist
- restock after a run — transaction entry — pattern: transaction entry

Models: `business.inventory`, `common.asset`; missing *drugBox*, *controlledCount* (sensitive), *drugWaste*,
*restockEntry*.

### +emsQuality
Charts checked and reported: each patient care report reviewed against protocols, findings sent back to the crew, NEMSIS
files submitted to the state with their rejections fixed, cardiac arrest and stroke registry entries, and the medical
director's protocols with who has read each version. Users: `ambulance`.
- chart review against protocols — worklist — pattern: worklist
- findings sent to crews — list report — pattern: list report
- NEMSIS submissions and rejections — list report — has: `universal.collection.importExport`
- cardiac arrest and stroke registry entries — list report — pattern: list report
- protocols and who has read each version — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.compliance`, `common.document`; missing *pcrReview*, *reviewFinding*, *nemsisSubmission*,
*registryEntry* (sensitive), *protocolAcknowledgement*.

### +emsBilling
What makes an ambulance claim pay: the level of service (BLS, ALS, specialty care) and loaded miles from the run, origin
and destination modifiers, medical necessity from the chart, physician certification statements chased for non-emergency
trips, prior authorization for repetitive dialysis transports, and the Medicare ambulance fee schedule by ZIP code with
its rural add-ons. Users: `ambulance`.
- runs to bill with level and loaded miles — worklist — pattern: worklist
- medical necessity and modifiers — create and edit form — pattern: create and edit form
- physician certification statements to chase — worklist — pattern: worklist
- prior authorizations for repetitive transports — list report — pattern: list report
- ambulance fee schedule by ZIP code — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`

Models: `industry.healthcare.claim`, `business.pricing`; missing *transportLevel*, *loadedMileage*, *pcsRequest*
(sensitive), *repetitivePriorAuth*, *ambulanceFee*.

### +labAccreditation
What CLIA and CAP inspect: proficiency testing events with results and any failures, personnel competency assessed each
year, method validation for a new test, instrument maintenance and calibration, the procedure manual signed by the
director, and the inspection checklist with its findings answered. Users: `medicalLab`, `fertilityClinic`.
- proficiency testing events and results — list report — pattern: list report
- personnel competency assessments due — worklist — pattern: worklist
- method validation for a new test — object page — pattern: object page
- instrument maintenance and calibration — list report — has: `universal.screen.recordTable` over `science.measurement.calibration`
- procedure manual signed by the director — library — has: `universal.screen.recordTable` over `common.document.document`
- inspection checklist and findings — checklist — pattern: checklist

Models: `science.instrument`, `common.compliance`, `common.document`; missing *proficiencyEvent*,
*competencyAssessment*, *methodValidation*, *labProcedure*, *labInspectionFinding*.

### +labClients
The practices that send specimens: client accounts with their test menu and prices, courier pickups on routes with each
stop scanned, collection supplies ordered, results sent through each practice's interface or portal, and client bills
for tests not billed to insurance. Users: `medicalLab`.
- client account with test menu and prices — object page — pattern: object page
- courier route — map — has: `universal.screen.recordMap` over `industry.travel.route.route`
- pickups scanned at each stop — mobile task — has: `universal.composed.routeLine`
- collection supply orders — kanban — has: `business.order.ordersBoard`
- result delivery by interface and portal — list report — pattern: list report
- monthly client bill — document view — has: `business.invoice.statement`

Models: `business.customerRelationship`, `business.invoice`, `industry.travel.route`; missing *labClientAccount*,
*clientTestPrice*, *courierPickup*, *labSupplyOrder*, *resultInterface*.

### +aestheticTreatments
Injectables and devices charted: units of neurotoxin and syringes of filler by area on a face map, the product lot and
expiry of each injection, before and after photos taken at the same angles, laser and device settings by skin type, and
treatment series with the next session due. Users: `medSpa`.
- injection map by area with units — drawing — has: `universal.composed.injectionMap`
- injectable lots and expiry used — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- before and after photos at set angles — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- laser and device settings by skin type — create and edit form — pattern: create and edit form
- treatment series and next session due — worklist — pattern: worklist

Models: `industry.healthcare.patient`, `business.inventory`, `common.media`; missing *injectionRecord* (sensitive),
*injectableLot*, *treatmentPhoto* (sensitive), *deviceSetting*, *treatmentSeries*.

### +medSpaSupervision
The medical side the state requires: the medical director and the supervision agreements, good-faith exams before a
first treatment, standing orders for each delegated procedure and provider, charts the physician reviews each month, and
adverse events with their follow-up. Users: `medSpa`.
- medical director and supervision agreements — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- good-faith exams before a first treatment — worklist — pattern: worklist
- standing orders by procedure and provider — list report — pattern: list report
- monthly chart review by the physician — worklist — has: `universal.rule.approvalInbox`
- adverse events and follow-up — list report — pattern: list report

Models: `common.agreement`, `industry.healthcare.patient`; missing *supervisionAgreement*, *goodFaithExam* (sensitive),
*standingOrder*, *physicianChartReview*, *adverseEvent* (sensitive).

### +handymanJobs
A handyman's day of small jobs: requests come in with photos and a list of tasks, each job is booked as a block of
hours, the tasks are checked off on site with before and after photos, materials are listed before the visit, and a
supply run is logged against the job. Users: `handymanService`.
- job requests with photos and a task list — worklist — pattern: worklist
- jobs booked in hour blocks by day — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- tasks checked off on site with photos — mobile task — pattern: mobile task
- materials to bring and supply runs — list report — pattern: list report
- job history by home — object page — has: `universal.screen.recordTable` over `common.asset.assetEvent`

Models: `business.fieldService`, `business.workEffort`, `common.media`; missing *handymanJob*, *handymanTask*,
*materialsRun*.

### +punchListJobs
Punch lists done for a deadline: the repair items a home inspection or buyer's repair request names, a landlord's
move-out list, or a builder's walkthrough, each item priced, assigned and finished with a photo, and the signed
completion list the agent or owner receives before closing. Users: `handymanService`.
- punch list from an inspection report — create and edit form — pattern: create and edit form
- items priced and grouped by room — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- punch items open and done — worklist — has: `industry.construction.inspection.punchList`
- completion photos by item — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- signed completion list for the agent — document view — has: `common.agreement.signaturePanel`

Models: `business.workEffort`, `common.media`, `common.agreement`; missing *punchList*, *punchListItem*,
*completionSignOff*.

### +handymanBilling
How a handyman bills: hours on the clock with a minimum charge and a trip charge, flat-rate menu items beside hourly
time, materials at cost plus a markup with the receipt attached, time and materials invoices paid on site by card, and
unbilled time at the end of the week. Users: `handymanService`.
- clock in and out by job — mobile task — has: `business.workEffort.timesheet`
- minimum, trip charge and hourly rates — create and edit form — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- materials with receipts and markup — list report — has: `common.media.uploader`
- time and materials invoice paid on site — document view — has: `business.invoice.printableInvoice`
- unbilled time and materials — worklist — pattern: worklist

Models: `business.invoice`, `business.payment`, `business.workEffort`; missing *timeEntry*, *tripCharge*,
*materialsReceipt*.

### +handymanScope
Work a handyman may take: the state's contractor licence limit per job checked as each quote is priced, work that needs
a permit or a licensed trade flagged and referred out, the liability insurance certificate sent to property managers and
HOAs, and jobs turned down with the reason. Users: `handymanService`.
- licence limit check on a quote — create and edit form — pattern: create and edit form
- permit and licensed-trade work referred out — worklist — pattern: worklist
- contractor registration and insurance certificates — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- certificate expiry dates — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- jobs declined and why — list report — pattern: list report

Models: `common.compliance`, `common.agreement`; missing *scopeCheck*, *referralOut*, *insuranceCertificate*.

### +propertyManagerWork
Work orders from landlords and property managers: each order with its not-to-exceed limit, the unit and the tenant to
call for access, approval asked when a job will run over, unit turnovers between tenants, and one monthly statement per
property. Users: `handymanService`.
- work orders by property manager — kanban — pattern: kanban
- unit access and tenant contact — object page — pattern: object page
- over-limit approvals — worklist — has: `universal.rule.approvalInbox`
- unit turnover checklist — checklist — pattern: checklist
- monthly statement by property — document view — has: `business.invoice.statement`

Models: `common.place`, `business.invoice`; missing *managerAccount*, *workOrderLimit*, *unitAccess* (sensitive),
*turnover*.

### +coachingPackages
What a coach sells: packages of sessions over a set term, single sessions and VIP days, payment plans and pay-in-full
prices, sessions used and left in each package, packages ending soon for renewal, and the signed coaching agreement.
Users: `coachingPractice`.
- packages and prices — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- sessions used and left by client — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- payment plans and missed payments — worklist — has: `universal.screen.recordTotals` over `business.payment.payout`
- packages ending soon — worklist — pattern: worklist
- coaching agreement — document view — has: `common.agreement.signaturePanel`

Models: `business.subscription`, `business.payment`, `common.agreement`; missing *coachingPackage*, *paymentPlan*.

### +coachingSessions
The work between coach and client: the intake questionnaire, goals with milestones, the prep form the client fills
before each session, the coach's private notes, action items the client commits to and reports back on, and progress
over the engagement. Users: `coachingPractice`.
- intake questionnaire — wizard — has: `universal.composed.wizard`
- client goals and milestones — object page — pattern: object page
- session prep and notes — master-detail — has: `universal.note.notesThread`
- action items due before the next session — task list — has: `business.workEffort.taskBoard`
- sessions booked and rescheduled — calendar — has: `universal.screen.booking`

Models: `business.appointment`, `business.workEffort`; missing *coachingSession*, *coachingGoal*, *sessionNote*
(sensitive), *clientCommitment*.

### +coachingAssessments
Assessments a coach is certified to give: DISC, strengths, Enneagram or 360-degree reviews, licences bought per
assessment and used, raters invited for a 360 and their replies chased, reports received, and the debrief session
booked. Users: `coachingPractice`.
- assessment licences bought and used — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- 360 raters invited and replies — worklist — pattern: worklist
- assessment reports by client — library — has: `universal.screen.recordTable` over `common.document.document`
- debrief sessions — calendar — has: `universal.screen.booking`

Models: `business.inventory`, `common.document`; missing *assessmentLicence*, *raterInvite*, *assessmentReport*
(sensitive).

### +sponsoredCoaching
Executive coaching an employer pays for: the sponsor's contract and purchase order, the three-way goal meeting with the
manager, what is shared with the sponsor and what stays confidential, progress summaries the client approves before they
go, and invoices to the sponsor by engagement. Users: `coachingPractice`.
- sponsor contracts and purchase orders — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- coachees by sponsor — master-detail — pattern: master-detail
- confidentiality terms per engagement — document view — has: `common.agreement.signaturePanel`
- progress summary approved by the client — create and edit form — has: `universal.rule.approvalInbox`
- invoices by sponsor — list report — has: `business.invoice.invoicesList`

Models: `common.agreement`, `business.invoice`; missing *sponsorEngagement*, *threeWayMeeting*, *progressSummary*
(sensitive).

### +coachCredentials
The coach's own credential: client coaching hours logged paid and pro bono toward ICF ACC, PCC or MCC, mentor coaching
hours, continuing education units by renewal period, and the renewal date. Users: `coachingPractice`.
- coaching hours log — list report — pattern: list report
- hours toward the next credential — report — has: `universal.docs.report`
- mentor coaching and continuing education — list report — pattern: list report
- credential renewal — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`

Models: `common.compliance`; missing *coachingHoursLog*, *continuingEducation*, *coachCredential*.

### +acupunctureTreatments
The acupuncturist's chart: the intake with the traditional diagnosis from tongue and pulse, the points chosen for each
visit on a body chart, needles placed and removed counted, cupping, moxibustion and electroacupuncture settings, and the
treatment plan with its visit count and outcome score. Users: `acupunctureClinic`.
- traditional intake with tongue and pulse — create and edit form — pattern: create and edit form
- points on a body chart — drawing — has: `universal.composed.bodySites`
- needle count placed and removed — checklist — pattern: checklist
- adjunct therapies and settings — create and edit form — pattern: create and edit form
- treatment plan and outcome scores — analytical list — has: `universal.screen.recordTable` over `science.measurement.reading`

Models: `industry.healthcare.encounter`, `industry.healthcare.carePlan`; missing *tcmAssessment* (sensitive),
*pointPrescription*, *needleCount*, *outcomeScore*.

### +herbalDispensary
The clinic's herbal pharmacy: formulas written per patient from raw herbs, granules or patents, the dose and days, herbs
on hand by lot and supplier with test certificates, labels for each dispensed formula, and refills. Users:
`acupunctureClinic`.
- write a formula — transaction entry — pattern: transaction entry
- herbs on hand by lot and supplier — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- supplier test certificates — library — has: `universal.screen.recordTable` over `common.document.document`
- formula label — document view — has: `common.asset.labelPrint`
- refill requests — worklist — has: `universal.rule.approvalInbox`

Models: `business.inventory`, `business.product`; missing *herbalFormula* (sensitive), *herbLot*, *dispensedFormula*.

### +clinicalMassage
Massage as treatment: the physician's prescription for massage therapy, SOAP notes with the areas worked marked on a
body diagram, auto accident and workers' compensation cases with the adjuster and the attorney's lien, and visits left
on the prescription. Users: `acupunctureClinic`.
- massage prescriptions and visits left — list report — pattern: list report
- SOAP note with a body diagram — create and edit form — has: `universal.composed.soapBodyNote`
- injury cases with adjuster and attorney — master-detail — pattern: master-detail
- attorney liens and letters of protection — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- case records sent to the insurer — document view — has: `universal.docs.report`

Models: `industry.healthcare.encounter`, `industry.healthcare.claim`, `common.agreement`; missing *massagePrescription*
(sensitive), *soapNote* (sensitive), *injuryCase* (sensitive), *attorneyLien*.

### +superbillsHsa
Paying without in-network insurance: superbills with diagnosis and procedure codes for the patient to claim out of
network, HSA and FSA card payments, the letter of medical necessity for massage or herbs, prepaid visit packages, and
yearly receipts. Users: `acupunctureClinic`.
- superbill — document view — has: `business.invoice.printableInvoice`
- letters of medical necessity — document view — has: `universal.docs.letter`
- visit packages and visits left — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- yearly receipts for the patient — report — has: `business.invoice.statement`

Models: `business.invoice`, `business.payment`, `business.subscription`; missing *superbill* (sensitive),
*medicalNecessityLetter* (sensitive).

### +prenatalCare
Pregnancy care visit by visit: the prenatal flow sheet by gestational week with weight, blood pressure, fundal height
and fetal heart tones, labs and ultrasounds due by week, the risk screen against the center's criteria for birth at the
center, and the birth plan. Users: `birthCenter`, `obgynPractice`.
- prenatal flow sheet by week — analytical list — has: `universal.screen.recordChart` over `personal.health.vital`
- labs and ultrasounds due by week — worklist — pattern: worklist
- risk screen against eligibility criteria — checklist — pattern: checklist
- birth plan — document view — has: `common.agreement.signaturePanel`
- clients by due date — calendar — has: `universal.screen.recordCalendar` over `common.event.event`

Models: `industry.healthcare.encounter`, `industry.healthcare.carePlan`, `science.measurement`; missing *prenatalVisit*
(sensitive), *riskScreen* (sensitive), *birthPlan*.

### +laborBirth
The birth itself: midwives on call, admission in labor, the labor flow sheet with maternal vitals and fetal heart rate
at set intervals, the birth record with time, blood loss and any repair, and postpartum checks before discharge home.
Users: `birthCenter`.
- midwife and assistant on-call schedule — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- labor flow sheet at set intervals — transaction entry — has: `universal.screen.recordTotals` over `science.measurement.reading`
- birth record — create and edit form — pattern: create and edit form
- postpartum checks before discharge — checklist — pattern: checklist
- birth suites and supplies restocked — checklist — has: `universal.screen.recordTable` over `business.inventory.stockCount`

Models: `industry.healthcare.encounter`, `business.inventory`, `science.measurement`; missing *laborRecord* (sensitive),
*birthRecord* (sensitive), *postpartumCheck*.

### +newbornCare
The baby's first records: the newborn exam with Apgar scores, vitamin K and eye prophylaxis given or declined, the
newborn screening blood spot sent to the state lab, hearing and heart (CCHD) screens, the birth certificate filed with
vital records, and the home visits after. Users: `birthCenter`.
- newborn exam and Apgar scores — create and edit form — pattern: create and edit form
- newborn screening specimens and results — worklist — has: `universal.screen.recordTable` over `personal.health.labResult`
- hearing and CCHD screens — checklist — pattern: checklist
- birth certificate filing with vital records — wizard — has: `universal.composed.wizard`
- postpartum and newborn home visits — calendar — pattern: calendar

Models: `industry.healthcare.patient`, `industry.healthcare.encounter`; missing *newbornExam* (sensitive),
*newbornScreen* (sensitive), *birthRegistration* (sensitive).

### +birthTransfers
When care moves to the hospital: transfers in labor, after birth or of the newborn with the reason, the time and the
receiving hospital, consultations with the backup obstetrician, outcomes reported to the perinatal data registry, and
peer review of each transfer. Users: `birthCenter`.
- transfers by reason and timing — list report — pattern: list report
- transfer of care record — document view — has: `universal.docs.report`
- backup physician consultations — worklist — pattern: worklist
- outcomes for the perinatal registry — report — has: `universal.collection.importExport`
- peer review of transfers — worklist — has: `universal.rule.approvalInbox`

Models: `industry.healthcare.encounter`, `common.agreement`; missing *transferOfCare* (sensitive), *consultation*,
*peerReview*.

### +maternityPackages
How a birth is paid for: the global fee covering prenatal care, birth and postpartum, the deposit and payment plan for
self-pay clients, the insurance global claim sent after the birth, and refunds when care transfers before the birth.
Users: `birthCenter`.
- global fee packages — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- deposits and payment plans by due date — list report — has: `universal.screen.recordTotals` over `business.payment.payout`
- global claims to send after the birth — worklist — pattern: worklist
- refunds on transfer of care — worklist — has: `universal.rule.approvalInbox`

Models: `business.payment`, `industry.healthcare.claim`; missing *globalPackage*, *paymentPlan*.

### +ivfCycles
A treatment cycle from plan to result: the IUI, IVF or frozen transfer protocol, medication start dates, monitoring
visits with follicle sizes and estradiol each morning, dose changes and the trigger called to the patient, retrieval and
transfer scheduled, and the pregnancy test. Users: `fertilityClinic`.
- cycle calendar by protocol — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- monitoring visit with follicle sizes and hormone levels — transaction entry — pattern: transaction entry
- follicle growth by day — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- dose changes and trigger instructions — worklist — pattern: worklist
- retrievals and transfers by day — list report — pattern: list report
- cycle outcomes — report — pattern: report

Models: `industry.healthcare.carePlan`, `industry.healthcare.encounter`, `science.measurement`; missing *treatmentCycle*
(sensitive), *follicleScan* (sensitive), *triggerOrder*.

### +embryologyLab
The embryology and andrology lab: eggs retrieved and their maturity, semen analyses and sperm prepared, fertilization by
IVF or ICSI, embryo grades by day, biopsies sent for genetic testing, every step witnessed by a second embryologist, and
incubator readings. Users: `fertilityClinic`.
- oocytes and embryos by patient and day — master-detail — has: `universal.screen.recordTree` over `science.sample.sample`
- embryo grading by day — transaction entry — pattern: transaction entry
- witness checks at each step — checklist — pattern: checklist
- biopsies sent for genetic testing and results — worklist — has: `universal.screen.recordTable` over `science.assay.well`
- semen analyses — list report — pattern: list report
- incubator gas and temperature readings — analytical list — has: `universal.screen.recordTable` over `science.measurement.reading`

Models: `science.sample`, `science.assay`, `science.instrument`; missing *oocyte* (sensitive), *embryo* (sensitive),
*semenAnalysis* (sensitive), *witnessCheck*.

### +cryoStorage
Frozen eggs, sperm and embryos: each straw by tank, canister and cane, liquid nitrogen levels and alarms, the
disposition consent saying what happens on divorce or death, yearly storage fees, transfers to other clinics, and thaws.
Users: `fertilityClinic`.
- specimens by tank position — hierarchy view — has: `science.sample.freezerBox`
- tank nitrogen levels and alarms — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- disposition consents — document view — has: `common.agreement.signaturePanel`
- storage fees due — list report — has: `business.invoice.agingChart`
- shipments to and from other clinics — list report — pattern: list report

Models: `science.sample`, `common.asset`, `common.agreement`; missing *cryoSpecimen* (sensitive), *tankPosition*,
*dispositionConsent* (sensitive), *storageFee*.

### +thirdPartyReproduction
Donors and gestational carriers: egg and sperm donors screened and tested under FDA donor eligibility rules, the donor
profile shown to recipients, matches, gestational carriers screened medically and psychologically, the legal agreements
signed by each party, and compensation paid from escrow. Users: `fertilityClinic`.
- donor screening and eligibility — checklist — pattern: checklist
- donor profiles for recipients — gallery — pattern: gallery
- matches of recipients with donors and carriers — kanban — has: `business.customerRelationship.pipelineBoard`
- agreements by party — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- carrier compensation from escrow — list report — has: `universal.screen.recordTotals` over `business.payment.payout`

Models: `common.party`, `common.agreement`, `industry.healthcare.patient`; missing *donorEligibility* (sensitive),
*donorProfile* (sensitive), *carrierAgreement* (sensitive), *compensationEscrow*.

### +fertilityFinancing
How a cycle is paid for: cycle packages and multi-cycle refund programs, benefit checks and prior authorizations under
state mandates and employer fertility benefits, the financial counselling estimate, loans through partner lenders, and
medication costs. Users: `fertilityClinic`.
- cycle packages and refund programs — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- benefit checks and prior authorizations — worklist — pattern: worklist
- cost estimate for a cycle — document view — has: `business.pricing.priceSimulator`
- payments, loans and refunds by patient — list report — has: `universal.screen.recordTable` over `business.payment.payment`

Models: `business.pricing`, `business.payment`, `industry.healthcare.claim`; missing *cyclePackage*, *refundProgram*,
*priorAuthorization* (sensitive).

### +artReporting
What a clinic must report: every cycle started reported to CDC and SART with its outcome, births followed up months
later, the clinic's success rates published, and adverse events. Users: `fertilityClinic`.
- cycles to report and missing fields — worklist — pattern: worklist
- birth outcome follow-up — worklist — pattern: worklist
- cycle report export — report — has: `universal.collection.importExport`
- success rates by age group — report — has: `universal.docs.report`

Models: `industry.healthcare.encounter`; missing *cycleReport* (sensitive), *birthOutcome* (sensitive).

### +organizingProjects
An organizing job from walkthrough to reveal: the assessment with each room's goals, the plan of sessions and hours,
before and after photos, containers and products bought for the client with receipts, and the maintenance visits booked
after. Users: `homeOrganizer`.
- walkthrough assessment by room — create and edit form — pattern: create and edit form
- sessions and hours by project — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- before and after photos by room — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- products bought for the client — list report — has: `common.media.uploader`
- maintenance visits — calendar — has: `universal.screen.booking`

Models: `business.workEffort`, `common.media`; missing *organizingAssessment*, *roomPlan*, *clientPurchase*.

### +declutterOutflow
Where the things go: items marked keep, donate, sell, consign, shred or discard, drop-offs at charities with the receipt
for the client's taxes, sales and consignments with the proceeds owed, and the haul-away booked. Users: `homeOrganizer`.
- items by outcome — kanban — pattern: kanban
- donation drop-offs and receipts — list report — pattern: list report
- sold and consigned items and proceeds — list report — has: `universal.screen.recordTotals` over `business.payment.payout`
- haul-away and shredding booked — worklist — pattern: worklist

Models: `business.payment`, `common.media`; missing *outflowItem*, *donationReceipt*, *consignmentProceeds*.

### +stagingInventory
The stager's furniture and decor: every piece tagged with a photo and its warehouse spot, which home each piece sits in,
pieces pulled for a job and returned, damage and cleaning, and moving crews and trucks booked for each install. Users:
`homeOrganizer`.
- pieces with photos and warehouse spot — gallery — has: `universal.screen.recordTable` over `common.asset.asset`
- pieces by home — map — has: `universal.screen.recordMap` over `common.place.place`
- pull list for an install — checklist — pattern: checklist
- damage and cleaning — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- installs and destages by day — calendar — has: `universal.screen.recordCalendar` over `common.event.event`

Models: `common.asset`, `common.place`; missing *stagingPiece*, *pullList*, *installJob*.

### +stagingContracts
Staging sold to sellers and agents: the proposal by room from a consultation or a floor plan, the initial term and the
monthly rent after it, the signed contract with damage terms, the destage date set when the home goes under contract,
and agents who send repeat work. Users: `homeOrganizer`.
- proposal by room — create and edit form — has: `universal.screen.recordCards` over `common.place.place`
- staged homes and term end dates — list report — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- staging contract — document view — has: `common.agreement.signaturePanel`
- monthly rent after the initial term — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- agents by homes staged — list report — has: `common.party.directory`

Models: `common.agreement`, `business.subscription`, `common.party`; missing *stagingContract*, *stagingProposal*,
*destage*.

### +searchMandates
A retained search signed and run: the mandate with its fee terms and guarantee, the position specification written with
the hiring committee, the search plan and weekly status calls, and searches by stage across the partners. Users:
`executiveSearch`.
- mandates by partner and stage — kanban — has: `business.customerRelationship.pipelineBoard`
- search agreement with fee and guarantee terms — document view — has: `common.agreement.signaturePanel`
- position specification — create and edit form — has: `common.document.editor`
- search plan and milestones — gantt — has: `business.project.milestoneTimeline`
- weekly status report to the client — report — pattern: report

Models: `industry.professionalServices.engagement`, `common.agreement`, `common.document`; missing *searchMandate*,
*positionSpec*, *searchGuarantee*.

### +searchResearch
The research behind a search: the target company map, prospects found in each target with their titles, sourcing calls
and their outcomes, sources who refer others, and the longlist narrowed for the partner. Users: `executiveSearch`.
- target companies by sector and size — list report — pattern: list report
- prospects in a target company — hierarchy view — has: `common.party.orgChart`
- sourcing calls and outcomes — worklist — pattern: worklist
- sources and referrals — list report — has: `common.party.directory`
- longlist for partner review — worklist — pattern: worklist

Models: `common.party`, `business.customerRelationship`; missing *targetCompany*, *prospect*, *sourcingCall*,
*longlistEntry*.

### +candidateSlates
Candidates from first interview to accepted offer: the candidate report written after the firm's interview, the slate
presented to the client, client interviews and feedback, referencing, and the offer with its compensation. Users:
`executiveSearch`.
- candidate report after the firm's interview — document view — has: `universal.docs.report`
- slate presented to the client — list report — pattern: list report
- client interview schedule and feedback — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- references taken with consent — checklist — pattern: checklist
- offer and compensation package — object page — pattern: object page

Models: `common.party`, `common.consent`, `common.event`; missing *slateCandidate*, *candidateReport*, *referenceCheck*
(sensitive), *offerPackage* (sensitive).

### +offLimitsLists
Who the firm may not recruit: the off-limits list for each client and how long it lasts, placed candidates protected
from approach, a check of every prospect against the lists before a call, and the exceptions a client has waived.
Users: `executiveSearch`.
- off-limits companies by client and end date — list report — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- placed candidates protected from approach — list report — pattern: list report
- prospect check against off-limits lists — create and edit form — has: `industry.legal.conflictCheck.newCheck`
- matches to review — worklist — has: `industry.legal.conflictCheck.hitReview`

Models: `common.agreement`, `common.party`; missing *offLimitsEntry*, *protectedPlacement*, *offLimitsWaiver*.

### +searchFees
The retained fee: a third of expected first-year cash compensation billed in three retainers, on signing and at 30 and
60 days, an indirect expense charge, the true-up when the hire's real compensation is known, and origination and
execution credit split among the partners. Users: `executiveSearch`.
- retainer schedule by search — list report — has: `universal.screen.recordTotals` over `industry.insurance.policy.premiumInstallment`
- retainer and true-up invoices — list report — has: `business.invoice.invoicesList`
- fee true-up on the hire's compensation — create and edit form — pattern: create and edit form
- unpaid retainers — analytical list — has: `business.invoice.agingChart`
- origination and execution credit by partner — analytical list — pattern: analytical list

Models: `business.invoice`, `business.payment`; missing *retainerInstallment*, *feeTrueUp*, *partnerCredit*.

### +budgetCounseling
The counseling session: intake with consent to pull a credit report, income and expenses in a budget, debts listed from
the report, the action plan the client leaves with, and the certificates for pre-filing bankruptcy counseling and
debtor education. Users: `creditCounseling`.
- intake with credit report consent — wizard — has: `universal.composed.wizard`
- client budget of income and expenses — transaction entry — has: `business.budget.budgetGrid`
- debts from the credit report — list report — has: `universal.screen.recordTable` over `industry.finance.account.account`
- action plan and session notes — object page — has: `universal.note.notesThread`
- bankruptcy counseling and debtor education certificates — document view — has: `universal.docs.letter`

Models: `common.consent`, `industry.finance.account`, `business.budget`; missing *counselingSession*, *clientBudget*
(sensitive), *creditReportPull* (sensitive), *bankruptcyCertificate*.

### +debtManagementPlans
Debts brought into one monthly payment: plan enrollment with the client agreement, the proposal sent to each creditor,
the concessions each creditor grants (lower rate, fees waived, reaging), accounts accepted or refused, and plans by
status to completion. Users: `creditCounseling`.
- plan enrollment and client agreement — wizard — has: `common.agreement.signaturePanel`
- creditor proposals sent and answered — worklist — pattern: worklist
- concessions by creditor — list report — has: `universal.quantity.rateTable`
- plans by status — kanban — has: `universal.status.statusBoard`
- plan payoff schedule — report — pattern: report

Models: `common.agreement`, `industry.finance.account`; missing *debtManagementPlan* (sensitive), *creditorProposal*,
*creditorConcession*.

### +dmpDisbursements
Client money held in trust and paid on to creditors: monthly deposits by ACH, the disbursement run to each creditor,
fair share contributions creditors pay back, returned and missed deposits, and the trust account reconciliation the
state examiner reads. Users: `creditCounseling`.
- client deposits by ACH — list report — has: `universal.screen.recordTable` over `business.payment.payment`
- monthly disbursement run to creditors — wizard — pattern: wizard
- fair share contributions from creditors — list report — pattern: list report
- returned and missed deposits — worklist — pattern: worklist
- trust account reconciliation — transaction entry — has: `universal.screen.recordTable` over `business.accounting.bankStatementLine`

Models: `business.payment`, `business.accounting`; missing *clientDeposit* (sensitive), *creditorDisbursement*,
*fairShareContribution*, *trustReconciliation*.

### +housingCounseling
HUD-approved housing counseling: pre-purchase, rental and foreclosure prevention cases, homebuyer education classes,
loss mitigation packages sent to servicers, and the quarterly HUD 9902 activity report. Users: `creditCounseling`.
- housing counseling cases by type — list report — has: `universal.screen.recordTable` over `industry.publicSector.caseManagement.case`
- foreclosure case with the servicer — object page — has: `industry.publicSector.caseManagement.caseDetail`
- homebuyer education classes and attendance — list report — has: `industry.education.enrolment.takeAttendance`
- loss mitigation package — checklist — pattern: checklist
- HUD 9902 quarterly report — report — pattern: report

Models: `industry.publicSector.caseManagement`, `industry.education.enrolment`; missing *housingCounselingCase*
(sensitive), *lossMitigationPackage* (sensitive), *hud9902Report*.

### +counselorCertification
Who may counsel: each counselor's certification and its renewal, HUD housing counselor certification, continuing
education hours, state debt management licences and bonds, EOUST approval for bankruptcy courses, and the agency's
accreditation reviews. Users: `creditCounseling`.
- counselor certifications and renewals — list report — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- continuing education hours — list report — pattern: list report
- state licences and surety bonds — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- EOUST approval and annual renewal — checklist — pattern: checklist
- accreditation review — checklist — pattern: checklist

Models: `common.compliance`, `industry.publicSector.license`; missing *counselorCertificate*, *ceCredit*,
*stateDmpLicence*, *accreditationReview*.

### +bondWriting
A bond from the call to release: the inquiry with the charge and bail amount, defendant and indemnitor applications,
the premium and its payment plan, the surety power used, and the bond posted at the jail. Users: `bailBonds`.
- inquiries with charge and bail amount — worklist — pattern: worklist
- defendant and indemnitor applications — wizard — has: `universal.composed.wizard`
- premium and payment plan — object page — has: `universal.screen.recordTotals` over `business.payment.payout`
- bond posted at the jail — object page — pattern: object page
- open bonds by court — list report — pattern: list report

Models: `common.party`, `common.agreement`, `business.payment`; missing *bailBond*, *defendant* (sensitive),
*indemnitor* (sensitive), *premiumPlan*.

### +bondCollateral
Security for the bond: cash, deeds of trust and vehicle titles taken from indemnitors, receipts for each item, liens
recorded and released, and collateral returned when the court exonerates the bond. Users: `bailBonds`.
- collateral received by bond — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- collateral receipt — document view — has: `universal.docs.letter`
- liens recorded and released — list report — pattern: list report
- indemnity agreement — document view — has: `common.agreement.signaturePanel`
- collateral to return on exoneration — worklist — pattern: worklist

Models: `common.asset`, `common.agreement`; missing *collateralItem* (sensitive), *collateralReceipt*, *lienRecord*.

### +defendantCheckIns
Keeping the defendant in court: the check-in schedule set at release, check-ins by phone with a photo and location,
court dates on a calendar with reminders, missed check-ins worked the same day, and changes of address and employment.
Users: `bailBonds`.
- check-in schedule by defendant — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- check-in by phone with photo and location — mobile task — pattern: mobile task
- court dates and reminders — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- missed check-ins — worklist — pattern: worklist
- address and employment changes — list report — pattern: list report

Models: `common.event`, `common.place`; missing *checkIn* (sensitive), *courtDate*, *defendantContactChange*.

### +bondForfeitures
When the defendant fails to appear: the forfeiture notice and the days left to surrender, the recovery agent assigned
with the case file, the surrender to custody, the motion to set aside or exonerate, and the judgment paid when the time
runs out. Users: `bailBonds`.
- forfeitures and days left to surrender — worklist — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- recovery agent assignment and case file — object page — pattern: object page
- recovery agents and their licences — list report — has: `common.party.directory`
- surrender, set aside or exoneration — list report — pattern: list report
- forfeiture judgments paid — list report — pattern: list report

Models: `industry.legal.filing`, `common.party`; missing *forfeiture*, *recoveryAssignment* (sensitive),
*forfeitureJudgment*.

### +suretyPowers
The agency's standing with its surety and the state: powers of attorney issued by the surety and used on bonds, the
build-up fund held against losses, the monthly report and premium remitted to the surety, and agent licences with
continuing education. Users: `bailBonds`.
- powers of attorney on hand and used — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- build-up fund by agent — analytical list — pattern: analytical list
- monthly surety report and remittance — report — pattern: report
- bail agent licences and continuing education — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`

Models: `business.inventory`, `common.compliance`; missing *suretyPower*, *buildUpFund*, *suretyReport*,
*bailAgentLicence*.

### +recordsBoxes
Client boxes in the warehouse: boxes received and barcoded, the aisle, shelf and position of each, the index of what
each box holds, the client's own inventory view, and boxes withdrawn permanently. Users: `recordsStorage`.
- boxes received and barcoded — mobile task — pattern: mobile task
- box locations by aisle and shelf — hierarchy view — has: `universal.screen.recordTree` over `common.place.place`
- box contents index — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- client inventory by department — list report — pattern: list report
- permanent withdrawals — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`

Models: `common.asset`, `common.place`; missing *recordsBox*, *shelfLocation*, *boxIndex*, *permanentWithdrawal*.

### +boxRetrievals
Getting a box or a file back to the client: requests by portal or phone, standard and rush service, the pull list for
the warehouse, delivery and pickup on the route, refiles, and pages scanned on demand and sent by link. Users:
`recordsStorage`.
- retrieval requests by client — worklist — pattern: worklist
- pull list for the warehouse — checklist — pattern: checklist
- deliveries and pickups by route — map — has: `universal.screen.recordMap` over `industry.travel.route.route`
- refiles to their shelf — worklist — pattern: worklist
- scan on demand — list report — pattern: list report

Models: `common.asset`, `business.shipment`; missing *retrievalRequest*, *pullList*, *refile*, *scanRequest*.

### +recordsRetention
How long records are kept: retention schedules by record series for each client, boxes eligible for destruction,
the client's signed authorization to destroy, legal holds that stop it, and the boxes sent to shredding. Users:
`recordsStorage`.
- retention schedule by record series — list report — has: `universal.rule.decisionTableEditor`
- boxes eligible for destruction — worklist — pattern: worklist
- client authorization to destroy — document view — has: `common.agreement.signaturePanel`
- legal holds — list report — pattern: list report

Models: `common.document`, `common.agreement`; missing *retentionSeries*, *destructionAuthorization*, *legalHold*.

### +recordsBilling
What a records client pays: monthly storage by cubic foot, activity fees for each retrieval, refile, delivery and
permanent withdrawal, new box and intake charges, and the monthly invoice with its activity detail. Users:
`recordsStorage`.
- storage and activity rates by client — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- cubic feet stored by client by month — analytical list — has: `business.subscription.usageChart`
- activity fees to bill — list report — pattern: list report
- monthly invoice with activity detail — document view — has: `business.invoice.printableInvoice`

Models: `business.pricing`, `business.subscription`, `business.invoice`; missing *storageRate*, *activityFee*.

### +septicRoutes
The pumping route, tank inspections, manifests to the treatment plant and system permits.
Users: septicService.

Screens:
- pumping route — mobile task — pattern: mobile task
- tank inspection report — document view — has: `universal.composed.inspectionReport`
- manifests to the treatment plant — document view — has: `universal.composed.wasteManifest`
- system permits — list report — pattern: list report

Models: uses `common.place`; missing `septicSystem`, `septicInspection`.

### +unitRentals
Units placed and serviced on a route, event orders and units needed for the crowd.
Users: portableToilets.

Screens:
- service route — map view — has: `universal.composed.routeLine`
- event orders — list report — pattern: list report
- units for an event — transaction entry — pattern: transaction entry

Models: uses `common.asset`; missing `unitPlacement`, `eventOrder`.

### +snowEvents
The storm log by site with times, depth and salt, routes, photo proof and billing per push.
Users: snowRemoval.

Screens:
- storm log by site — transaction entry — pattern: transaction entry
- routes — map view — has: `universal.composed.routeLine`
- photo proof — mobile task — has: `universal.composed.visitProof`
- billing per push — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `stormEvent`, `siteVisit`.

### +windowJobs
Estimates from pane counts, rope access plans and routes.
Users: windowCleaning.

Screens:
- estimate from pane counts — transaction entry — pattern: transaction entry
- rope access plan — checklist — pattern: checklist
- routes — list report — pattern: list report

Models: uses `business.pricing`; missing `paneCount`.

### +carpetJobs
Rooms measured, stain notes and recurring cleanings.
Users: carpetCleaning.

Screens:
- rooms measured — document view — has: `universal.composed.floorSketch`
- stain and fabric notes — list report — pattern: list report
- recurring cleanings — list report — pattern: list report

Models: uses `business.pricing`; missing `roomArea`.

### +chimneyInspections
Inspection reports by level, camera photos and repair quotes.
Users: chimneySweep.

Screens:
- chimney inspection report — document view — has: `universal.composed.inspectionReport`
- camera photos — card list — pattern: card list
- repair quote — transaction entry — has: `universal.composed.estimateSend`

Models: uses `common.document`; missing `chimney`, `chimneyInspection`.

### +eventShifts
Shifts filled, staff checked in at the event, uniforms and client billing by hours.
Users: eventStaffing.

Screens:
- shift fill board — calendar — has: `universal.composed.shiftRoster`
- check-in at the event — mobile task — pattern: mobile task
- uniform issue — list report — pattern: list report
- client billing by hours — transaction entry — pattern: transaction entry

Models: uses `business.humanResources`; missing `eventShift`.

### +tours
Departures with their manifests, itineraries, guide assignments and supplier bookings.
Users: tourOperator.

Screens:
- departure manifest — list report — pattern: list report
- itinerary — object page — has: `universal.composed.guestItinerary`
- guide assignments — calendar — pattern: calendar
- supplier bookings — list report — pattern: list report

Models: uses `common.event`; missing `departure`, `supplierBooking`.

### +charterEnrolment
The enrolment lottery, state reporting, attendance and student plans.
Users: charterSchool.

Screens:
- enrolment lottery — transaction entry — pattern: transaction entry
- state reporting — list report — pattern: list report
- attendance — transaction entry — pattern: transaction entry
- student plans — list report — pattern: list report

Models: uses `industry.education.student`; missing `lotteryApplication`, `seat`.

### +languageLevels
Placement tests, progress by level and international students' records.
Users: languageSchool.

Screens:
- placement test — wizard — pattern: list report
- progress by level — document view — pattern: document view
- international students — list report — pattern: list report

Models: uses `industry.education.student`; missing `placement`, `levelProgress`.

### +testPrep
Practice test scores over time, hour packages and tutors.
Users: testPrepCenter.

Screens:
- practice test scores over time — analytical list — pattern: analytical list
- hour packages — list report — pattern: list report
- tutors — list report — pattern: list report

Models: uses `industry.education.student`; missing `practiceTest`, `hourPackage`.

### +swimLessons
Skills checked off by level, lanes booked and make-up credits.
Users: swimSchool.

Screens:
- skills by level — checklist — pattern: checklist
- lanes by hour — calendar — has: `universal.composed.resourceDay`
- make-up credits — list report — pattern: list report

Models: uses `industry.education.student`; missing `swimSkill`, `makeUpCredit`.

### +bootcamp
Cohort progress by skill, projects and job outcomes reported by cohort.
Users: codingBootcamp.

Screens:
- cohort progress by skill — analytical list — has: `universal.composed.trainingMatrix`
- job outcomes by cohort — document view — pattern: document view
- projects — list report — pattern: list report

Models: uses `industry.education.student`; missing `cohort`, `outcome`.

### +rehabTherapy
The plan of care with goals, the exercise flowsheet by visit, timed billing units and progress reports.
Users: physicalTherapy.

Screens:
- plan of care with goals — document view — pattern: document view
- exercise flowsheet by visit — analytical list — pattern: analytical list
- timed billing units — transaction entry — pattern: transaction entry
- progress reports — document view — pattern: document view

Models: uses `industry.healthcare.encounter`; missing `planOfCare`, `exerciseSet`, `timedUnit`.

### +footCare
The foot exam on a diagram, diabetic shoe certifications and routine foot care visits.
Users: podiatryPractice.

Screens:
- foot exam on a diagram — document view — has: `universal.composed.bodySites`
- diabetic shoe certifications — list report — pattern: list report
- routine foot care visits — list report — pattern: list report

Models: uses `industry.healthcare.encounter`; missing `footExam`.

### +skinChecks
Lesions mapped on the body, biopsies from specimen to result and patient notification, and cosmetic visits.
Users: dermatologyPractice.

Screens:
- lesion map — document view — has: `universal.composed.bodySites`
- biopsy log to result — worklist — pattern: worklist
- cosmetic visits — list report — pattern: list report

Models: uses `industry.healthcare.encounter`; missing `lesion`, `biopsy`.

### +employerServices
Commercial driver exams, drug test custody, results for employers and injury cases.
Users: occupationalHealth.

Screens:
- commercial driver exam — create and edit form — pattern: create and edit form
- drug test custody — mobile task — has: `universal.composed.custodyScan`
- results for employers — list report — pattern: list report
- injury cases — list report — pattern: list report

Models: uses `industry.healthcare.patient`; missing `dotExam`, `drugTest`, `employerAccount`.

### +sleepStudies
The study summary with its indices, beds booked by night and CPAP use over the first months.
Users: sleepCenter.

Screens:
- sleep study summary — document view — pattern: document view
- study beds by night — overview — has: `universal.composed.roomGrid`
- CPAP use — analytical list — pattern: analytical list

Models: uses `industry.healthcare.encounter`; missing `sleepStudy`, `cpapUsage`.

### +speechSessions
Goals with trial data by session, school contracts and teletherapy.
Users: speechTherapy.

Screens:
- trial data by goal — transaction entry — pattern: transaction entry
- school contracts — list report — pattern: list report
- teletherapy — object page — has: `universal.composed.videoVisit`

Models: uses `industry.healthcare.encounter`; missing `goal`, `trial`.

### +abaSessions
Session data by target, authorized hours against used and supervision.
Users: abaProvider.

Screens:
- session data by target — transaction entry — pattern: transaction entry
- authorized hours against used — analytical list — pattern: analytical list
- supervision — list report — pattern: list report

Models: uses `industry.healthcare.encounter`; missing `target`, `trial`, `authorization`.

### +mobileDraws
The draw route, the requisition with its tubes in order of draw, and specimen custody.
Users: mobilePhlebotomy.

Screens:
- draw route — map view — has: `universal.composed.routeLine`
- requisition and tubes — mobile task — pattern: mobile task
- specimen custody — mobile task — has: `universal.composed.custodyScan`

Models: uses `industry.healthcare.patient`; missing `drawOrder`, `tube`.

### +oralSurgeryCases
Implants placed by site with lot and torque, the sedation record and the tooth chart.
Users: oralSurgery.

Screens:
- implant record — create and edit form — pattern: create and edit form
- sedation record — transaction entry — pattern: transaction entry
- tooth chart — document view — has: `universal.composed.toothChart`

Models: uses `industry.healthcare.encounter`; missing `implant`, `sedation`.

### +residentialSupports
Support plan goals, the medication record, incidents, shift notes and fire drills.
Users: groupHome.

Screens:
- support plan goals — list report — pattern: list report
- medication record — transaction entry — has: `universal.composed.treatmentSheet`
- incident reports — worklist — pattern: worklist
- shift notes — transaction entry — pattern: transaction entry
- fire drills — list report — pattern: list report

Models: uses `industry.healthcare.patient`; missing `supportPlan`, `fireDrill`.

### +orthoticsProsthetics
Limb measurements, fittings, device delivery and billing codes.
Users: prostheticsClinic, `prosthetist`.

Screens:
- limb measurements — create and edit form — pattern: create and edit form
- fittings — calendar — pattern: calendar
- device delivery — list report — pattern: list report

Models: uses `industry.healthcare.encounter`; missing `limbMeasurement`, `device`.

### +refractiveCases
Candidacy measurements by eye, the surgery day and post-op visits.
Users: refractiveSurgery.

Screens:
- candidacy measurements by eye — create and edit form — pattern: create and edit form
- surgery day — calendar — pattern: calendar
- post-op visits — list report — pattern: list report

Models: uses `industry.healthcare.encounter`; missing `eyeMeasurement`, `procedure`.

### +districtOps
Bus routes, lunch counts, substitute requests and enrolment.
Users: schoolDistrict.

Screens:
- bus routes — map view — has: `universal.composed.routeLine`
- lunch counts — transaction entry — pattern: transaction entry
- substitute requests — worklist — pattern: worklist
- enrolment — list report — pattern: list report

Models: uses `industry.education.student`; missing `busRoute`, `substituteRequest`.

### +washJobs
Surfaces measured with the price per square foot, and wastewater handling.
Users: pressureWashing.

Screens:
- surfaces and price per sq ft — transaction entry — pattern: transaction entry
- wastewater handling — checklist — pattern: checklist

Models: uses `business.pricing`; missing `surface`.

### +hoodService
The service report with before and after, the sticker date and the next cleaning by cooking volume.
Users: hoodCleaning.

Screens:
- hood service report — document view — has: `universal.composed.inspectionReport`
- next cleaning by cooking volume — worklist — pattern: worklist
- photos — mobile task — has: `universal.composed.visitProof`

Models: uses `common.compliance`; missing `hoodSystem`, `cleaningReport`.

### +mailings
Lists cleaned and sorted, the postage statement and drops at the post office.
Users: mailingHouse.

Screens:
- postage statement — document view — pattern: document view
- list hygiene — list report — pattern: list report
- drops — calendar — pattern: calendar

Models: uses `business.marketing`; missing `mailing`, `postageStatement`.

### +speedBuilding
Speed tests at words per minute and accuracy, toward certification.
Users: courtReportingSchool.

Screens:
- speed tests by wpm and accuracy — analytical list — pattern: analytical list
- certification progress — document view — pattern: document view

Models: uses `industry.education.student`; missing `speedTest`.

### +cdlTraining
Behind-the-wheel hours, the skills test scored by maneuver and trucks booked.
Users: cdlSchool.

Screens:
- skills test by maneuver — transaction entry — pattern: transaction entry
- behind-the-wheel hours — list report — pattern: list report
- trucks booked — calendar — has: `universal.composed.resourceDay`

Models: uses `industry.education.student`; missing `skillsTest`, `behindWheelHour`.

### +clinicals
Clinical rotations by site, competency checkoffs and hours.
Users: nursingSchool.

Screens:
- clinical rotations — calendar — pattern: calendar
- competency checkoffs — checklist — pattern: checklist
- clinical hours — list report — pattern: list report

Models: uses `industry.education.student`; missing `clinicalHour`, `competency`.

### +homeschool
Each student's portfolio by subject and the days of instruction the state asks for.
Users: homeschoolCoop.

Screens:
- portfolio by subject — document view — pattern: document view
- days of instruction — analytical list — pattern: analytical list

Models: uses `industry.education.student`; missing `portfolio`, `attendanceDay`.

### +homeBirth
Prenatal visits with fundal height and weeks, the birth record and newborn checks.
Users: midwifery.

Screens:
- prenatal flowsheet — analytical list — pattern: analytical list
- birth record — create and edit form — pattern: create and edit form
- newborn checks — checklist — pattern: checklist

Models: uses `industry.healthcare.encounter`; missing `prenatalVisit`, `birthRecord`.

### +allergyCare
Skin test grids with wheal sizes, allergy shot vials and dose build-up.
Users: allergyClinic.

Screens:
- skin test grid — document view — has: `universal.composed.skinTestGrid`
- shot build-up by vial — transaction entry — pattern: transaction entry
- reactions — worklist — pattern: worklist

Models: uses `industry.healthcare.encounter`; missing `skinTest`, `vialSet`.

### +woundCare
Wounds measured each visit with their area over time, and hyperbaric sessions.
Users: woundCareClinic.

Screens:
- wound area over time — analytical list — pattern: analytical list
- hyperbaric sessions — calendar — has: `universal.composed.resourceDay`
- wound photos — card list — has: `universal.composed.clinicalImages`

Models: uses `industry.healthcare.encounter`; missing `wound`, `measurement`.

### +cardiacSessions
Each session's exercise with heart rate, blood pressure and perceived effort.
Users: cardiacRehab.

Screens:
- session vitals and effort — transaction entry — pattern: transaction entry
- sessions remaining — list report — pattern: list report

Models: uses `industry.healthcare.patient`; missing `session`, `vitals`.

### +infusions
Chairs booked by hour, the infusion record with rate steps and prior authorizations.
Users: infusionCenter.

Screens:
- chairs by hour — calendar — has: `universal.composed.resourceDay`
- infusion record with rate steps — transaction entry — pattern: transaction entry
- prior authorizations — worklist — pattern: worklist

Models: uses `industry.healthcare.patient`; missing `infusion`, `chair`.

### +hearingTests
The audiogram by ear and frequency, and hearing aid trials.
Users: audiologyPractice.

Screens:
- audiogram — document view — has: `universal.composed.audiogram`
- hearing aid trials — list report — pattern: list report

Models: uses `industry.healthcare.encounter`; missing `audiogram`.

### +scribing
Notes in the queue with turnaround time and quality audits.
Users: medicalTranscription.

Screens:
- notes with turnaround — worklist — pattern: worklist
- quality audits — list report — pattern: list report

Models: uses `common.document`; missing `note`, `turnaround`.

### +doulaCare
The birth plan and the on-call calendar around due dates.
Users: doulaPractice.

Screens:
- birth plan — document view — pattern: document view
- on call around due dates — calendar — pattern: calendar

Models: uses `industry.healthcare.patient`; missing `birthPlan`, `onCall`.

### +memoryCareUnit
Behaviour logs by shift, wander risk and door alarms, and activity attendance.
Users: memoryCare.

Screens:
- behaviour log by shift — transaction entry — pattern: transaction entry
- door alarms — list report — pattern: list report
- activities — calendar — pattern: calendar

Models: uses `industry.healthcare.patient`; missing `behaviorLog`, `wanderRisk`.

### +fosterCare
Placements with home capacity, home study steps and monthly visits.
Users: fosterAgency.

Screens:
- placements by home capacity — list report — pattern: list report
- home study steps — checklist — pattern: checklist
- monthly visits — worklist — pattern: worklist

Models: uses `common.compliance`; missing `placement`, `homeStudy`.

### +mealRoutes
Routes with meals by diet, wellness checks at the door and volunteers.
Users: mealsOnWheels.

Screens:
- routes with meals by diet — mobile task — pattern: mobile task
- wellness checks — worklist — pattern: worklist
- volunteer drivers — calendar — has: `universal.composed.shiftRoster`

Models: uses `common.party`; missing `client`, `mealRoute`.

### +resettlement
Arrivals and the core services due within their deadlines.
Users: refugeeResettlement.

Screens:
- core services by deadline — checklist — pattern: checklist
- arrivals — calendar — pattern: calendar

Models: uses `common.party`; missing `arrival`, `coreService`.

### +windowTreatments
Windows measured inside or outside mount, and the order to the maker.
Users: blindsInstaller.

Screens:
- window measurements — create and edit form — pattern: create and edit form
- maker orders — list report — pattern: list report

Models: uses `business.order`; missing `windowMeasure`.

### +serviceOfProcess
Attempts with time and place, and the affidavit of service.
Users: processServer.

Screens:
- service attempts — list report — pattern: list report
- affidavit of service — document view — has: `universal.composed.affidavitOfService`

Models: uses `industry.legal.filing`; missing `attempt`, `affidavit`.

### +chessEvents
Pairings by round and ratings over time.
Users: chessClub.

Screens:
- pairings by round — list report — pattern: list report
- ratings over time — analytical list — pattern: analytical list

Models: uses `common.event`; missing `rating`, `pairing`.

### +sharpsRoutes
Pickups by container at clinics and the manifest.
Users: medicalWaste.

Screens:
- containers by pickup — mobile task — has: `universal.composed.sharpsPickups`
- manifests — document view — has: `universal.composed.wasteManifest`

Models: uses `common.compliance`; missing `pickup`, `container`.

### +specimenCollections
The custody and control form of each specimen.
Users: drugTesting.

Screens:
- custody and control form — create and edit form — has: `universal.composed.custodyForm`
- results — list report — pattern: list report

Models: uses `common.compliance`; missing `specimen`, `custody`.

### +cosmetologyHours
Clock hours and services by area toward the licence.
Users: cosmetologySchool.

Screens:
- clock hours by area — analytical list — has: `universal.composed.clockHours`
- clinic floor — calendar — pattern: calendar

Models: uses `industry.education.student`; missing `clockHour`, `service`.

### +afterSchool
Who may pick up each child, and sign-out.
Users: afterSchool.

Screens:
- pickup authorizations — list report — pattern: list report
- sign-out — mobile task — has: `universal.composed.idCheck`

Models: uses `industry.education.student`; missing `pickup`, `authorization`.

### +pediatrics
Growth charts against percentiles and immunizations due.
Users: pediatricPractice.

Screens:
- growth chart — analytical list — pattern: analytical list
- immunizations due — list report — pattern: list report

Models: uses `industry.healthcare.patient`; missing `growth`, `immunization`.

### +personalCare
Care plan tasks done at each visit.
Users: personalCareAgency.

Screens:
- care plan tasks by visit — checklist — pattern: checklist
- visit proof — mobile task — has: `universal.composed.visitProof`

Models: uses `industry.healthcare.patient`; missing `visit`, `task`.

### +recoveryHouse
House chores by resident and meetings attended.
Users: soberLiving.

Screens:
- chores by resident — checklist — pattern: checklist
- meetings attended — list report — pattern: list report

Models: uses `common.party`; missing `resident`, `chore`.

### +placements
Participants placed in jobs with wage and retention.
Users: workforceBoard.

Screens:
- job placements — list report — pattern: list report
- training — list report — has: `universal.composed.trainingMatrix`

Models: uses `common.party`; missing `participant`, `placement`.

### +lactation
Feedings and diapers by day and the weighted feed.
Users: lactationConsultant.

Screens:
- feeding log — analytical list — has: `universal.composed.feedingLog`
- visits — calendar — pattern: calendar

Models: uses `industry.healthcare.patient`; missing `feeding`, `weight`.

### +otGoals
Goals by patient with progress toward them.
Users: occupationalTherapy.

Screens:
- goal attainment — analytical list — pattern: analytical list
- sessions — calendar — pattern: calendar

Models: uses `industry.healthcare.patient`; missing `goal`, `attainment`.

### +dumpsterSwaps
Containers out, swaps and dumps requested and tonnage billed.
Users: dumpsterRental.

Screens:
- swaps and dumps — worklist — pattern: worklist
- dump tickets — list report — has: `universal.composed.paperForm`

Models: uses `common.asset`; missing `container`, `swap`.

### +moldJobs
The containment drawn on the floor plan and clearance tests by room.
Users: moldRemediation.

Screens:
- containment plan — document view — has: `universal.composed.siteMarks`
- clearance tests — list report — pattern: list report

Models: uses `common.compliance`; missing `containment`, `clearance`.

### +abatementJobs
Air samples during and after the work and the waste manifest.
Users: asbestosAbatement.

Screens:
- air samples — list report — pattern: list report
- waste manifest — document view — has: `universal.composed.wasteManifest`

Models: uses `common.compliance`; missing `air`, `waste`.

### +sceneJobs
The work order of a scene and the medical waste it produced.
Users: traumaCleanup.

Screens:
- scene work order — document view — pattern: document view
- waste manifest — document view — has: `universal.composed.wasteManifest`

Models: uses `business.workEffort`; missing `scene`, `waste`.

### +wardCare
The court accounting for each ward and visits made.
Users: professionalGuardian.

Screens:
- ward accounting — document view — pattern: document view
- visits — list report — pattern: list report

Models: uses `common.party`; missing `accounting`, `visit`.

### +respiteStays
Respite stays booked by bed and the care tasks of each guest.
Users: respiteCare.

Screens:
- respite bookings — calendar — pattern: calendar
- care plan tasks — checklist — pattern: checklist

Models: uses `business.appointment`; missing `stay`, `care`.

### +familyVisits
The observation of each visit for the court and the visit windows.
Users: supervisedVisitation.

Screens:
- visit observation — create and edit form — pattern: create and edit form
- visit windows — calendar — pattern: calendar

Models: uses `common.party`; missing `visit`, `observation`.

### +orthoClinic
Range of motion by visit and the joint injections given.
Users: orthoPractice.

Screens:
- range of motion — analytical list — pattern: analytical list
- injection sites — document view — has: `universal.composed.injectionMap`

Models: uses `industry.healthcare.patient`; missing `motion`, `injection`.

### +farmCalls
The lameness exam of a horse and Coggins tests by horse and expiry.
Users: equineVet.

Screens:
- lameness exam — create and edit form — pattern: create and edit form
- Coggins tests — list report — pattern: list report

Models: uses `personal.pets`; missing `lameness`, `coggins`.

### +glucoseClasses
Each participant's glucose log and the class sessions with attendance.
Users: diabetesEducation.

Screens:
- glucose log — analytical list — pattern: analytical list
- class sessions — list report — pattern: list report

Models: uses `industry.healthcare.patient`; missing `glucose`, `class`.

### +treatmentCourses
The simulation order of a course and the fractions delivered.
Users: radiationOncology.

Screens:
- simulation order — document view — pattern: document view
- fractions delivered — list report — pattern: list report

Models: uses `industry.healthcare.patient`; missing `fraction`, `simulation`.

### +cordUnits
Collection kits sent to parents and units by position in the dewar.
Users: cordBloodBank.

Screens:
- collection kits — list report — pattern: list report
- dewar map — document view — has: `universal.composed.slotBoard`

Models: uses `business.inventory`; missing `kit`, `dewar`.

### +weightPrograms
Body composition by weigh-in over the program.
Users: weightClinic.

Screens:
- body composition — analytical list — pattern: analytical list

Models: uses `industry.healthcare.patient`; missing `composition`, `visit`.

### +concussionCare
Symptom scores by visit and the return-to-play steps.
Users: concussionClinic.

Screens:
- symptom scores — analytical list — pattern: analytical list
- return to play — checklist — pattern: checklist

Models: uses `industry.healthcare.patient`; missing `symptom`, `return`.

### +portableExams
Exam requests from facilities and the tech's route between them.
Users: mobileXray.

Screens:
- exam requests — worklist — pattern: worklist
- route — map view — has: `universal.composed.routeLine`

Models: uses `industry.healthcare.encounter`; missing `request`, `route`.

### +gedClasses
Test readiness by subject and each student's class hours.
Users: adultEducation.

Screens:
- test readiness — analytical list — pattern: analytical list
- class hours — analytical list — has: `universal.composed.clockHours`

Models: uses `industry.education.student`; missing `readiness`, `hours`.

### +classroomWork
Lessons presented to each child by area and the report card.
Users: montessoriSchool.

Screens:
- lesson records — list report — pattern: list report
- report card — document view — has: `universal.composed.reportCard`

Models: uses `industry.education.student`; missing `lesson`, `report`.

### +mixologyClasses
The drink practical by recipe and the written skills test.
Users: bartendingSchool.

Screens:
- drink practical — checklist — pattern: checklist
- skills test — create and edit form — pattern: create and edit form

Models: uses `industry.education.student`; missing `practical`, `test`.

### +amtHours
Project sign-offs by subject and the hours each student has.
Users: amtSchool.

Screens:
- project sign-offs — list report — pattern: list report
- student hours — analytical list — has: `universal.composed.clockHours`

Models: uses `industry.education.student`; missing `signoff`, `hours`.

### +graffitiCalls
Graffiti reports on the map and before and after photos.
Users: graffitiRemoval.

Screens:
- graffiti reports — map view — has: `universal.composed.siteMarks`
- photo points — list report — pattern: list report

Models: uses `business.workEffort`; missing `report`, `photo`.

### +callTaking
Messages taken for each client and the call script operators follow.
Users: answeringService.

Screens:
- client messages — list report — pattern: list report
- call script — create and edit form — pattern: create and edit form

Models: uses `business.support`; missing `message`, `script`.

### +duiClasses
Completion certificates sent to the court.
Users: duiSchool.

Screens:
- completion certificates — list report — pattern: list report

Models: uses `industry.education.student`; missing `certificate`.

### +trainingRuns
Each cohort's progress through a program.
Users: corporateTrainer.

Screens:
- cohort tracker — analytical list — pattern: analytical list

Models: uses `industry.education.student`; missing `cohort`.

### +cprClasses
The skills check-off of each student and cards issued.
Users: cprTraining.

Screens:
- skills check-off — checklist — pattern: checklist
- cards issued — list report — pattern: list report

Models: uses `industry.education.student`; missing `skills`, `card`.

### +examSeats
Candidates by seat in the testing room and the proctor's log.
Users: testingCenter.

Screens:
- seat assignments — document view — has: `universal.composed.slotBoard`
- proctor log — transaction entry — pattern: transaction entry

Models: uses `business.appointment`; missing `seat`, `proctor`.

### +therapySessions
The session plan with its songs and goals.
Users: musicTherapy.

Screens:
- session plan — list report — pattern: list report
- goal attainment — analytical list — pattern: analytical list

Models: uses `industry.healthcare.patient`; missing `session`, `goal`.

### +rootCanals
The working length of each canal and the tooth chart.
Users: endodontist.

Screens:
- working lengths — transaction entry — pattern: transaction entry
- tooth chart — document view — has: `universal.composed.toothChart`

Models: uses `industry.healthcare.encounter`; missing `length`, `tooth`.

### +visionExercises
Home exercises by week for each patient.
Users: visionTherapy.

Screens:
- exercise homework — checklist — pattern: checklist

Models: uses `industry.healthcare.patient`; missing `homework`.

### +diveSessions
The dive log of each treatment and chambers by hour.
Users: hyperbaricCenter.

Screens:
- dive log — transaction entry — pattern: transaction entry
- chamber schedule — calendar — pattern: calendar

Models: uses `industry.healthcare.encounter`; missing `dive`, `chamber`.

### +veinTreatments
Treated veins marked on a leg diagram and the compression stocking trial.
Users: veinClinic.

Screens:
- vein map — document view — has: `universal.composed.veinMap`
- compression trial — document view — pattern: document view

Models: uses `industry.healthcare.patient`; missing `map`, `trial`.

### +heartClinic
The Holter monitor summary and echos waiting to read.
Users: cardiology.

Screens:
- Holter summary — document view — pattern: document view
- echo worklist — worklist — pattern: worklist

Models: uses `industry.healthcare.encounter`; missing `holter`, `echo`.

### +painCare
The patient's pain diary and the treatment agreement.
Users: painClinic.

Screens:
- pain diary — analytical list — pattern: analytical list
- treatment agreement — document view — pattern: document view

Models: uses `industry.healthcare.patient`; missing `diary`, `agreement`.

### +seniorActivities
Activities on the month's calendar and lunch counts by day.
Users: seniorCenter.

Screens:
- activity calendar — calendar — pattern: calendar
- lunch counts — analytical list — pattern: analytical list

Models: uses `common.event`; missing `activity`, `meal`.

### +mentorMatches
Matches with their support check-ins.
Users: mentoringProgram.

Screens:
- match support — list report — pattern: list report

Models: uses `common.party`; missing `match`.

### +diaperDistribution
Partner agency orders by size and month.
Users: diaperBank.

Screens:
- partner orders — list report — pattern: list report

Models: uses `business.order`; missing `partner`.

### +legalAidIntake
The conflict check of an applicant and the eligibility check.
Users: legalAid.

Screens:
- conflict check — create and edit form — pattern: create and edit form
- eligibility check — create and edit form — pattern: create and edit form

Models: uses `industry.legal.filing`; missing `conflict`, `eligibility`.

### +headStartClasses
Home visits by family and the developmental screenings.
Users: headStart.

Screens:
- home visits — list report — pattern: list report
- screenings — list report — pattern: list report

Models: uses `industry.education.student`; missing `visit`, `screening`.

### +housingUnits
Each resident's goals toward moving on and units turned over.
Users: transitionalHousing.

Screens:
- resident goals — checklist — pattern: checklist
- unit turnovers — list report — pattern: list report

Models: uses `common.party`; missing `goal`, `unit`.

### +payeeAccounts
The monthly budget of each beneficiary.
Users: representativePayee.

Screens:
- beneficiary budget — document view — pattern: document view

Models: uses `business.payment`; missing `budget`.

### +parkingCitations
Chalk rounds on a block and citation appeals to decide.
Users: parkingEnforcement.

Screens:
- chalk rounds — mobile task — pattern: mobile task
- citation appeals — worklist — pattern: worklist

Models: uses `common.compliance`; missing `chalk`, `appeal`.

### +ductJobs
Registers cleaned on a house's floor plan.
Users: ductCleaning.

Screens:
- register plan — document view — has: `universal.composed.siteMarks`

Models: uses `business.workEffort`; missing `register`.

### +guardDecks
The stand rotation at a pool and the rescue reports.
Users: lifeguardService.

Screens:
- stand rotation — calendar — pattern: calendar
- rescue report — create and edit form — pattern: create and edit form

Models: uses `business.workEffort`; missing `rotation`, `rescue`.

### +recoveries
Open assignments from lenders and the condition report at recovery.
Users: vehicleRepossession.

Screens:
- assignments — worklist — pattern: worklist
- condition report — create and edit form — pattern: create and edit form

Models: uses `common.asset`; missing `assignment`, `condition`.

### +weldCerts
The bend test of each student's plates.
Users: weldingSchool.

Screens:
- bend tests — list report — pattern: list report

Models: uses `industry.education.student`; missing `plate`, `bend`.

### +licensingCourses
Each student's hours toward the license by course.
Users: realEstateSchool.

Screens:
- hours toward license — analytical list — has: `universal.composed.clockHours`

Models: uses `industry.education.student`; missing `hours`.

### +juries
The jury schedule of a term by room and time.
Users: musicConservatory.

Screens:
- jury schedule — calendar — pattern: calendar

Models: uses `common.event`; missing `jury`.

### +skillLevels
Skills checked off by event and level.
Users: gymnasticsAcademy.

Screens:
- skill sheet — checklist — pattern: checklist

Models: uses `industry.education.student`; missing `skill`.

### +scopeSuite
Procedures by room in the scope suite and the prep call list.
Users: gastroenterology.

Screens:
- procedure board — calendar — pattern: calendar
- prep calls — worklist — pattern: worklist

Models: uses `industry.healthcare.encounter`; missing `scope`, `prep`.

### +lungTests
The spirometry result of a visit against predicted.
Users: pulmonaryClinic.

Screens:
- spirometry — analytical list — pattern: analytical list

Models: uses `industry.healthcare.encounter`; missing `spirometry`.

### +entVisits
The tympanogram of each ear.
Users: entClinic.

Screens:
- tympanogram — analytical list — pattern: analytical list

Models: uses `industry.healthcare.encounter`; missing `tympanogram`.

### +jointExams
Tender and swollen joints marked on a body diagram.
Users: rheumatology.

Screens:
- joint count — document view — has: `universal.composed.bodySites`

Models: uses `industry.healthcare.encounter`; missing `joint`.

### +virtualVisits
Patients waiting in the virtual room by provider.
Users: telehealthPractice.

Screens:
- virtual waiting room — worklist — pattern: worklist

Models: uses `business.appointment`; missing `queue`.

### +schoolDental
The roster of a school visit with consent and treatment.
Users: mobileDentist.

Screens:
- school visit roster — list report — pattern: list report

Models: uses `industry.healthcare.patient`; missing `roster`, `consent`.

### +perioCharts
Pocket depths by tooth and site.
Users: periodontist.

Screens:
- perio chart — document view — has: `universal.composed.pocketChart`

Models: uses `industry.healthcare.encounter`; missing `pocket`.

### +bloodSupply
Units on the shelf by type and the blood drives booked.
Users: bloodBank.

Screens:
- supply by type — overview — pattern: overview
- blood drives — calendar — pattern: calendar

Models: uses `business.inventory`; missing `type`, `drive`.

### +homeStudies
The home study checklist of a family.
Users: adoptionAgency.

Screens:
- home study checklist — checklist — pattern: checklist

Models: uses `common.party`; missing `home`, `study`.

### +buildDays
Volunteer crews by build day and the homeowner's sweat-equity hours.
Users: habitatAffiliate.

Screens:
- build day crews — calendar — pattern: calendar
- sweat-equity hours — analytical list — pattern: analytical list

Models: uses `business.workEffort`; missing `build`, `sweat`.

### +vetClaims
Benefit claims filed by stage.
Users: veteransServices.

Screens:
- claim tracker — kanban — pattern: kanban

Models: uses `common.party`; missing `claim`.

### +dayProgram
Each participant's activities through the day.
Users: dayHabilitation.

Screens:
- participant day — calendar — pattern: calendar

Models: uses `common.party`; missing `activity`.

### +closetVisits
Visits with the items each family took.
Users: clothingCloset.

Screens:
- closet visits — list report — pattern: list report

Models: uses `common.party`; missing `visit`.

### +valetKeys
The key board at the stand and the tickets open.
Users: parkingValet.

Screens:
- key board — document view — has: `universal.composed.slotBoard`
- valet tickets — list report — pattern: list report

Models: uses `common.asset`; missing `key`, `ticket`.

### +k9Sweeps
Sweeps by site with the dog, handler and result.
Users: k9Detection.

Screens:
- sweep log — list report — pattern: list report

Models: uses `business.workEffort`; missing `sweep`.

### +screenings
The screening report of an applicant.
Users: tenantScreening.

Screens:
- screening report — document view — pattern: document view

Models: uses `common.party`; missing `report`.

### +lightingJobs
The light plan of a house and the takedown schedule.
Users: holidayLighting.

Screens:
- light plan — document view — has: `universal.composed.lightPlan`
- takedown schedule — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `plan`, `takedown`.

### +hiveCalls
Hive removals with where the bees went.
Users: beeRemoval.

Screens:
- removals — list report — pattern: list report

Models: uses `business.workEffort`; missing `removal`.

### +trapRuns
Traps set at customers' homes due a check.
Users: wildlifeRemoval.

Screens:
- trap checks — worklist — pattern: worklist

Models: uses `business.workEffort`; missing `trap`.

### +clinicalSticks
Each student's successful sticks toward the required count.
Users: phlebotomySchool.

Screens:
- stick log — transaction entry — pattern: transaction entry

Models: uses `industry.education.student`; missing `stick`.

### +rangeCourses
The range layout of an exercise with cones and paths.
Users: motorcycleSchool.

Screens:
- range layout — document view — has: `universal.composed.rangeLayout`

Models: uses `industry.education.student`; missing `range`.

### +diveCerts
The open water skills a student has shown.
Users: scubaSchool.

Screens:
- open water skills — checklist — pattern: checklist

Models: uses `industry.education.student`; missing `skills`.

### +studioClasses
Classes by studio through the week.
Users: artSchool.

Screens:
- studio rotation — calendar — pattern: calendar

Models: uses `common.place`; missing `studio`.

### +preschoolDay
A child's daily sheet of meals, nap and activities.
Users: preschool.

Screens:
- daily sheet — create and edit form — pattern: create and edit form

Models: uses `industry.education.student`; missing `daily`, `sheet`.

### +urologyVisits
A patient's bladder diary across the day.
Users: urologyPractice.

Screens:
- bladder diary — analytical list — pattern: analytical list

Models: uses `industry.healthcare.encounter`; missing `diary`.

### +neuroFollowUp
A patient's seizure log by week.
Users: neurologyPractice.

Screens:
- seizure log — analytical list — pattern: analytical list

Models: uses `industry.healthcare.encounter`; missing `seizure`.

### +surgeryQuotes
The quote of a procedure with its fees.
Users: plasticSurgery.

Screens:
- procedure quote — document view — pattern: document view

Models: uses `business.order`; missing `quote`.

### +dentureWork
Denture cases by stage from impression to delivery.
Users: denturist.

Screens:
- denture cases — kanban — pattern: kanban

Models: uses `business.order`; missing `case`.

### +returnToSport
The return-to-play steps an athlete has cleared.
Users: sportsMedicine.

Screens:
- return to play — checklist — pattern: checklist

Models: uses `industry.healthcare.encounter`; missing `return`.

### +tripPrep
The vaccines and advice for a traveler's trip.
Users: travelClinic.

Screens:
- trip vaccines — list report — pattern: list report

Models: uses `industry.healthcare.encounter`; missing `trip`.

### +rentRelief
Applications for help by stage and amount.
Users: rentalAssistance.

Screens:
- applications — worklist — pattern: worklist

Models: uses `common.party`; missing `application`.

### +jobPlacements
Participants by step toward a job.
Users: jobTraining.

Screens:
- placement board — kanban — pattern: kanban

Models: uses `common.party`; missing `placement`.

### +teardownLine
Units torn down by station and the material out by kind.
Users: mattressRecycler.

Screens:
- teardown stations — document view — has: `universal.composed.teardownStations`
- material out — analytical list — pattern: analytical list

Models: uses `business.inventory`; missing `teardown`, `material`.

### +ewasteIntake
Gaylords received by client and the commodities sold.
Users: ewasteRecycler.

Screens:
- gaylord intake — list report — pattern: list report
- commodity sales — analytical list — pattern: analytical list

Models: uses `business.inventory`; missing `gaylord`, `commodity`.

### +trapRoutes
Restaurants due for pumping and the manifest of each pump-out.
Users: greaseTrapPumping.

Screens:
- pumping due — worklist — pattern: worklist
- pump-out manifest — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `trap`, `manifest`.

### +yardSprays
Yards on this week's spray route and the treatment record.
Users: mosquitoService.

Screens:
- spray route — map view — has: `universal.composed.routeLine`
- treatment record — transaction entry — pattern: transaction entry

Models: uses `business.appointment`; missing `yard`, `treatment`.

### +binWash
Bins washed by street on pickup day.
Users: binCleaning.

Screens:
- wash route — list report — pattern: list report

Models: uses `business.appointment`; missing `route`, `bin`.

### +printAppointments
Appointments by reason and the submissions awaiting results.
Users: fingerprinting.

Screens:
- print appointments — calendar — pattern: calendar
- submissions — list report — pattern: list report

Models: uses `business.appointment`; missing `appointment`, `submission`.

### +barberHours
Each student's hours by subject toward licensing and the clinic floor chairs.
Users: barberSchool.

Screens:
- student hours — analytical list — pattern: analytical list
- clinic floor — document view — has: `universal.composed.slotBoard`

Models: uses `common.party`; missing `hours`, `clinic`, `floor`.

### +groomCourse
Each student's skill sign-offs and the practice dogs booked.
Users: groomingSchool.

Screens:
- skill sign-offs — checklist — pattern: checklist
- practice dogs — calendar — pattern: calendar

Models: uses `common.party`; missing `skill`, `dog`.

### +hvacTraining
Lab stations by trainer unit and the certification exam results.
Users: hvacSchool.

Screens:
- lab stations — document view — has: `universal.composed.slotBoard`
- exam results — list report — pattern: list report

Models: uses `common.party`; missing `lab`, `certification`.

### +qualCourse
The qualification scores of a class.
Users: firearmsTraining.

Screens:
- qualification scores — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `course`, `qualification`.

### +droneTraining
The practice field with its maneuver course and each student's logged flights.
Users: droneSchool.

Screens:
- practice field — document view — has: `universal.composed.droneCourseField`
- logged flights — list report — pattern: list report

Models: uses `common.party`; missing `flight`, `maneuver`.

### +stemSessions
The week's sessions by room and each team's robot build stages.
Users: stemCenter.

Screens:
- session rooms — calendar — pattern: calendar
- robot builds — kanban — pattern: kanban

Models: uses `business.appointment`; missing `session`, `robot`.

### +kidsDental
A child's primary tooth chart and the recall list.
Users: pediatricDentist.

Screens:
- primary tooth chart — document view — has: `universal.composed.primaryToothChart`
- recall list — worklist — pattern: worklist

Models: uses `common.party`; missing `chart`, `recall`.

### +naturopathVisits
A new patient's intake.
Users: naturopath.

Screens:
- patient intake — create and edit form — pattern: create and edit form

Models: uses `common.party`; missing `intake`.

### +ivLounge
Chairs in the lounge by session.
Users: ivHydration.

Screens:
- lounge chairs — document view — has: `universal.composed.slotBoard`

Models: uses `business.appointment`; missing `chair`, `session`.

### +graftPlans
The graft plan by scalp zone and the follow-up visits.
Users: hairRestoration.

Screens:
- graft zones — document view — has: `universal.composed.graftZones`
- follow-up visits — calendar — pattern: calendar

Models: uses `common.party`; missing `graft`, `zone`.

### +rideMatching
Ride requests matched to volunteer drivers.
Users: seniorRides.

Screens:
- ride matching — worklist — pattern: worklist

Models: uses `business.appointment`; missing `ride`, `driver`.

### +tutorPairs
Tutor and learner pairs with hours and the reading level gains.
Users: literacyCouncil.

Screens:
- tutor pairs — list report — pattern: list report
- level gains — analytical list — pattern: analytical list

Models: uses `common.party`; missing `tutor`, `learner`.

### +advocateCases
Cases by advocate with visits due and the court dates.
Users: advocateProgram.

Screens:
- advocate caseload — worklist — pattern: worklist
- court dates — calendar — pattern: calendar

Models: uses `common.party`; missing `case`, `visit`.

### +furnitureShowroom
The warehouse floor by item kind and client appointments by referral.
Users: furnitureBank.

Screens:
- warehouse floor — document view — has: `universal.composed.slotBoard`
- client appointments — calendar — pattern: calendar

Models: uses `business.inventory`; missing `donation`, `referral`.

### +birdJobs
The netting and spikes planned on a building and the site visits.
Users: birdControl.

Screens:
- netting plan — document view — has: `universal.composed.birdNettingPlan`
- site visits — list report — pattern: list report

Models: uses `business.work`; missing `netting`, `visit`.

### +lotSweeps
The night route through the lots swept and the debris dumped by lot.
Users: lotSweeper.

Screens:
- sweep route — map view — has: `universal.composed.routeLine`
- debris log — transaction entry — pattern: transaction entry

Models: uses `business.work`; missing `lot`, `debris`.

### +ventJobs
Airflow before and after cleaning at each vent.
Users: dryerVentCleaning.

Screens:
- airflow readings — transaction entry — pattern: transaction entry

Models: uses `business.work`; missing `airflow`.

### +panelWash
The array panel by panel as cleaned and the output gained.
Users: solarPanelCleaning.

Screens:
- array map — document view — has: `universal.composed.panelArrayCleaning`
- output gain — analytical list — pattern: analytical list

Models: uses `business.work`; missing `array`, `output`.

### +sharpsReturns
Kiosk pickups by pharmacy and the containers out with customers.
Users: sharpsMailback.

Screens:
- kiosk pickups — list report — pattern: list report
- containers out — worklist — pattern: worklist

Models: uses `common.compliance`; missing `kiosk`, `container`.

### +cleanouts
Rooms by cleanout stage and the items the client keeps.
Users: hoardingCleanout.

Screens:
- room progress — kanban — pattern: kanban
- keep list — list report — pattern: list report

Models: uses `business.work`; missing `room`, `keep`.

### +nannyPlacements
Families matched to nannies and the placement checklist.
Users: nannyAgency.

Screens:
- family matches — list report — pattern: list report
- placement checklist — checklist — pattern: checklist

Models: uses `common.party`; missing `match`, `placement`.

### +lineworkTraining
Each student's climbs logged and the poles of the training yard.
Users: linemanSchool.

Screens:
- climb log — transaction entry — pattern: transaction entry
- pole yard — document view — has: `universal.composed.slotBoard`

Models: uses `common.party`; missing `climb`, `pole`.

### +kitchenClasses
Practical exam scores by student and the kitchen stations of a class.
Users: culinarySchool.

Screens:
- practical scores — transaction entry — pattern: transaction entry
- kitchen stations — document view — has: `universal.composed.kitchenStations`

Models: uses `common.party`; missing `practical`, `station`.

### +eslClasses
A placement test for a new student and the classes by level.
Users: englishSchool.

Screens:
- placement test — create and edit form — pattern: create and edit form
- class levels — list report — pattern: list report

Models: uses `common.party`; missing `placement`, `level`.

### +reentryResidents
Residents signed in against curfew and each resident's goals.
Users: reentryHouse.

Screens:
- curfew log — transaction entry — pattern: transaction entry
- resident goals — list report — pattern: list report

Models: uses `common.party`; missing `curfew`, `goal`.

### +pantryDays
The pantry shelves by food group and the household visits.
Users: foodPantry.

Screens:
- pantry shelves — document view — has: `universal.composed.pantryShelves`
- household visits — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `shelf`, `visit`.

### +handTherapyCases
A hand traced for a custom splint and grip strength by visit.
Users: handTherapy.

Screens:
- splint measurements — document view — has: `universal.composed.handSplintMeasure`
- grip strength — analytical list — pattern: analytical list

Models: uses `common.party`; missing `splint`, `grip`.

### +lasikCases
A patient's corneal thickness map and the surgery day list.
Users: laserEyeCenter.

Screens:
- corneal map — document view — has: `universal.composed.cornealMap`
- surgery day — worklist — pattern: worklist

Models: uses `common.party`; missing `cornea`, `surgery`, `day`.

### +pedigreeCases
A family pedigree over three generations and the test results returned.
Users: geneticCounselor.

Screens:
- family pedigree — document view — has: `universal.composed.familyPedigree`
- test results — list report — pattern: list report

Models: uses `common.party`; missing `pedigree`, `result`.

### +lymphedemaCases
Limb volume by visit against the other limb and the compression garments ordered.
Users: lymphedemaClinic.

Screens:
- limb volume — analytical list — pattern: analytical list
- garment orders — list report — pattern: list report

Models: uses `common.party`; missing `volume`, `garment`.

### +mohsCases
The lesion map stage by stage with clear margins and the day's cases.
Users: mohsSurgery.

Screens:
- lesion map — document view — has: `universal.composed.mohsStageMap`
- day cases — worklist — pattern: worklist

Models: uses `common.party`; missing `stage`, `margin`.

### +equipmentLoans
Wheelchairs, walkers and beds lent out and due back.
Users: equipmentLoanCloset.

Screens:
- loans — list report — pattern: list report

Models: uses `common.asset`; missing `loan`, `return`.

### +nurseAssignments
Nurses by assignment stage and the credentials about to lapse.
Users: travelNurseAgency.

Screens:
- assignment board — kanban — pattern: kanban
- credentials — worklist — pattern: worklist

Models: uses `common.party`; missing `assignment`, `credential`.

### +gooseSites
Client sites with the geese counted on each visit.
Users: goosePatrol.

Screens:
- site map — map view — pattern: map view
- visit log — mobile task — pattern: mobile task

Models: uses `business.work`; missing `site`, `visit`.

### +actingClasses
Classes by level and the showcase scenes cast.
Users: actingSchool.

Screens:
- class schedule — calendar — pattern: calendar
- showcase casting — list report — pattern: list report

Models: uses `business.appointment`; missing `class`, `showcase`.

### +outdoorWeeks
School groups by week and the trail groups with ratios.
Users: outdoorSchool.

Screens:
- week groups — calendar — pattern: calendar
- trail groups — list report — pattern: list report

Models: uses `business.event`; missing `group`, `trip`.

### +safeHouse
Beds by room and the advocacy work with each resident.
Users: familySafetyShelter.

Screens:
- bed board — document view — has: `universal.composed.slotBoard`
- advocacy log — list report — pattern: list report

Models: uses `common.party`; missing `resident`, `advocacy`.

### +doseWindow
The dosing window by patient and the take-home bottles.
Users: methadoneClinic.

Screens:
- dosing window — worklist — pattern: worklist
- take-homes — list report — pattern: list report

Models: uses `common.party`; missing `dose`, `take-home`.

### +cryoSessions
Chamber sessions by time with the waivers on file.
Users: cryotherapy.

Screens:
- chamber schedule — calendar — pattern: calendar
- waivers — list report — pattern: list report

Models: uses `business.appointment`; missing `session`, `chamber`.

### +credentialing
Providers by payer enrollment and the licences expiring.
Users: credentialing.

Screens:
- enrollments — kanban — pattern: kanban
- expiring credentials — list report — pattern: list report

Models: uses `common.compliance`; missing `provider`, `payer`.

### +boaterClasses
Classes by date and the boater cards issued after the exam.
Users: boatingSafety.

Screens:
- class roster — list report — pattern: list report
- class dates — calendar — pattern: calendar

Models: uses `business.event`; missing `class`, `card`.

### +hunterEd
Classes with the field day and the certificates issued.
Users: hunterEducation.

Screens:
- field day — checklist — pattern: checklist
- certificates — list report — pattern: list report

Models: uses `business.event`; missing `class`, `field`, `day`.

### +weightPathway
Weigh-ins against the goal and the steps before surgery.
Users: bariatricClinic.

Screens:
- weight loss chart — analytical list — pattern: analytical list
- surgery pathway — checklist — pattern: checklist

Models: uses `business.appointment`; missing `weigh-in`, `pathway`.

### +sleepAppliances
Oral appliances by patient and the titration steps.
Users: sleepDentist.

Screens:
- titration log — analytical list — pattern: analytical list
- appliance orders — kanban — pattern: kanban

Models: uses `business.appointment`; missing `appliance`, `titration`.

### +corneaTissue
Corneas recovered with their evaluation and the surgeon they go to.
Users: eyeBank.

Screens:
- tissue evaluation — document view — has: `universal.composed.corneaEvaluation`
- tissue placement — worklist — pattern: worklist

Models: uses `business.inventory`; missing `tissue`, `surgeon`.

### +graftStock
Grafts by type and lot with storage and expiry.
Users: tissueBank.

Screens:
- graft stock — list report — pattern: list report
- donor file — document view — pattern: document view

Models: uses `business.inventory`; missing `graft`, `lot`.

### +donorVials
Donor profiles and the vials in tanks by position.
Users: spermBank.

Screens:
- tank map — document view — has: `universal.composed.slotBoard`
- donor profiles — list report — pattern: list report

Models: uses `business.inventory`; missing `donor`, `vial`.

### +toxSpecimens
Specimens by panel with chain of custody and results.
Users: toxicologyLab.

Screens:
- specimen log — worklist — pattern: worklist
- result report — document view — pattern: document view

Models: uses `business.work`; missing `specimen`, `panel`.

### +pathCases
Cases by block and slide and the signed diagnosis.
Users: pathologyLab.

Screens:
- case tracking — worklist — pattern: worklist
- diagnosis report — document view — has: `universal.composed.expertReport`

Models: uses `business.work`; missing `case`, `slide`.

### +spineCurves
Curve angles over visits and the brace wear hours.
Users: scoliosisClinic.

Screens:
- curve chart — analytical list — pattern: analytical list
- spine drawing — document view — has: `universal.composed.spineCurve`

Models: uses `business.appointment`; missing `curve`, `brace`.

### +showFloor
The show floor of booths and the exhibitor orders.
Users: conventionServices.

Screens:
- floor plan — document view — has: `universal.composed.slotBoard`
- exhibitor orders — list report — pattern: list report

Models: uses `business.event`; missing `booth`, `order`.

### +estateSales
Items tagged by room and the sale days with the take.
Users: estateSaleCompany.

Screens:
- item tags — list report — pattern: list report
- sale settlement — document view — pattern: document view

Models: uses `business.event`; missing `item`, `sale`.

### +donorReferrals
Donor referrals by hospital and the organs placed.
Users: organProcurement.

Screens:
- referrals — worklist — pattern: worklist
- organ placement — list report — pattern: list report

Models: uses `common.compliance`; missing `referral`, `match`.

### +vaTasks
Client tasks on a board and the hours timed against each client.
Users: virtualAssistant.

Screens:
- client tasks — kanban — pattern: kanban
- task timer — mobile task — has: `universal.composed.taskTimer`

Models: uses `business.workEffort`; missing `client`, `task`, `hours`.

### +conciergeRequests
Member requests to fulfil and the vendors used for each.
Users: conciergeService.

Screens:
- requests — worklist — pattern: worklist
- vendors — list report — pattern: list report

Models: uses `business.workEffort`; missing `request`, `vendor`.

### +heatTreatments
The prep list for the occupant and the sensor temperatures over the treatment.
Users: bedBugHeat.

Screens:
- prep list — checklist — pattern: checklist
- heat readings — analytical list — pattern: analytical list

Models: uses `science.measurement`; missing `treatment`, `sensor`, `reading`.

### +tankEntries
Confined space entry permits and the tanks cleaned with their waste.
Users: tankCleaning.

Screens:
- entry permit — create and edit form — pattern: create and edit form
- tanks cleaned — list report — pattern: list report

Models: uses `common.compliance`; missing `entry`, `permit`, `tank`.

### +surfLessons
Lessons by tide and the skills each student has shown.
Users: surfSchool.

Screens:
- lessons — calendar — pattern: calendar
- skill checks — checklist — pattern: checklist

Models: uses `industry.hospitality.reservation`; missing `lesson`, `skill`.

### +aerialClasses
Classes by apparatus and the rigging inspection before each session.
Users: circusSchool.

Screens:
- classes — calendar — pattern: calendar
- rigging inspection — checklist — has: `universal.composed.inspectionChecklist`

Models: uses `common.asset`; missing `class`, `rigging`, `point`.

### +massageClinic
Student clinic bookings and each student's hours against the licence.
Users: massageSchool.

Screens:
- clinic bookings — calendar — pattern: calendar
- student hours — analytical list — has: `universal.composed.clockHours`

Models: uses `common.compliance`; missing `clinic`, `hour`, `student`.

### +eyeProstheses
Each prosthesis through impression, painting and fitting.
Users: ocularist.

Screens:
- prosthesis board — kanban — pattern: kanban
- patient record — object page — pattern: object page

Models: uses `business.order`; missing `prosthesis`, `fitting`.

### +mealPlans
The client's meal plan and the weigh-ins against the goal.
Users: dietitian.

Screens:
- meal plan — document view — pattern: document view
- weigh-ins — analytical list — pattern: analytical list

Models: uses `science.measurement`; missing `meal`, `plan`, `weigh-in`.

### +coachSites
Site days for the coach and the screenings to read and report.
Users: mobileMammography.

Screens:
- site days — calendar — pattern: calendar
- screenings to read — worklist — pattern: worklist

Models: uses `common.place`; missing `site`, `day`, `screening`.

### +tmsCourses
Each patient's course of sessions and the motor threshold found.
Users: tmsClinic.

Screens:
- course sessions — analytical list — pattern: analytical list
- motor threshold — create and edit form — pattern: create and edit form

Models: uses `science.measurement`; missing `course`, `session`.

### +riderSessions
Sessions by rider and the workload of each horse this week.
Users: equineTherapy.

Screens:
- sessions — calendar — pattern: calendar
- horse workload — analytical list — pattern: analytical list

Models: uses `common.asset`; missing `session`, `horse`.

### +anesthesiaCases
Cases by office and day, and the controlled drug counts.
Users: mobileAnesthesia.

Screens:
- cases — calendar — pattern: calendar
- drug counts — list report — pattern: list report

Models: uses `common.compliance`; missing `case`, `drug`, `count`.

### +petPantry
Food handed out by household and pet, and the donated stock.
Users: petFoodPantry.

Screens:
- distributions — transaction entry — pattern: transaction entry
- donated stock — list report — pattern: list report

Models: uses `business.inventory`; missing `distribution`, `donor`.

### +youthBeds
Beds by room tonight and each youth's case notes.
Users: youthShelter.

Screens:
- bed board — document view — has: `universal.composed.slotBoard`
- case notes — activity view — pattern: activity view

Models: uses `common.place`; missing `bed`, `case`, `note`.

### +boothInstalls
The booth plan of each install and the labor calls.
Users: exhibitInstaller.

Screens:
- booth plan — document view — has: `universal.composed.boothPlan`
- labor calls — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `booth`, `labor`, `call`.

### +roofWashes
Roofs measured for the quote and the jobs booked.
Users: roofSoftWash.

Screens:
- roof measure — document view — has: `universal.composed.roofPlan`
- jobs — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `roof`, `job`.

### +deckStains
Jobs booked and the quote by board feet and stain.
Users: deckRestoration.

Screens:
- jobs — calendar — pattern: calendar
- quote — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `deck`, `quote`.

### +eventCrews
Crews by event and the waste and recycling hauled from each.
Users: eventCleanup.

Screens:
- crews — calendar — pattern: calendar
- tonnage — analytical list — pattern: analytical list

Models: uses `business.workEffort`; missing `event`, `tonnage`.

### +bidCalling
Students enrolled and their bid-calling scores.
Users: auctioneerSchool.

Screens:
- students — list report — pattern: list report
- bid-calling scores — analytical list — pattern: analytical list

Models: uses `business.subscription`; missing `student`, `bid`, `call`.

### +sewingClasses
Classes on the calendar and the machines rented to students.
Users: sewingSchool.

Screens:
- classes — calendar — pattern: calendar
- machine rentals — list report — pattern: list report

Models: uses `business.subscription`; missing `class`, `machine`.

### +forgeClasses
Classes and each forge station with its student and project.
Users: blacksmithSchool.

Screens:
- classes — calendar — pattern: calendar
- forge stations — document view — has: `universal.composed.kitchenStations`

Models: uses `business.subscription`; missing `class`, `forge`.

### +shopSignoffs
Classes and which students are signed off on each machine.
Users: woodworkingSchool.

Screens:
- classes — calendar — pattern: calendar
- machine sign-offs — document view — has: `universal.composed.trainingMatrix`

Models: uses `common.compliance`; missing `class`, `machine`, `sign-off`.

### +teacherHours
Modules on the calendar and each trainee's hours against the standard.
Users: yogaTeacherTraining.

Screens:
- modules — calendar — pattern: calendar
- trainee hours — analytical list — has: `universal.composed.clockHours`

Models: uses `common.compliance`; missing `module`, `contact`, `hour`.

### +operatorEvals
The practical evaluation of each operator and the certificates due.
Users: forkliftTraining.

Screens:
- evaluation — checklist — pattern: checklist
- certificates — list report — pattern: list report

Models: uses `common.compliance`; missing `evaluation`, `certificate`.

### +testBatteries
Scores from each test of the battery and the reports to write.
Users: neuropsychology.

Screens:
- test battery — transaction entry — pattern: transaction entry
- reports — worklist — pattern: worklist

Models: uses `science.measurement`; missing `test`, `score`, `report`.

### +scanVisits
Visits to nursing homes and clinics and the studies to read.
Users: mobileUltrasound.

Screens:
- visits — calendar — pattern: calendar
- studies to read — worklist — pattern: worklist

Models: uses `business.workEffort`; missing `visit`, `study`.

### +recoveryPlans
The patient's meal plan and the weights against the target range.
Users: eatingDisorderClinic.

Screens:
- meal plan — document view — pattern: document view
- weights — analytical list — pattern: analytical list

Models: uses `science.measurement`; missing `meal`, `plan`, `weight`.

### +infusionDeliveries
The driver's delivery route and the nursing visits.
Users: homeInfusion.

Screens:
- deliveries — mobile task — has: `universal.composed.routeLine`
- nurse visits — calendar — pattern: calendar

Models: uses `business.shipment`; missing `delivery`, `nurse`, `visit`.

### +rehabDay
Therapists and gyms across the day and each patient's outcome scores.
Users: neuroRehab.

Screens:
- therapy day — calendar — has: `universal.composed.resourceDay`
- outcome scores — analytical list — pattern: analytical list

Models: uses `science.measurement`; missing `therapy`, `outcome`, `score`.

### +warmingCots
Cots by room tonight and the nightly counts.
Users: warmingCenter.

Screens:
- cot board — document view — has: `universal.composed.slotBoard`
- nightly counts — report — pattern: report

Models: uses `common.place`; missing `cot`, `nightly`, `count`.

### +fridgeRestocks
Fridges on the map and the restocks logged at each.
Users: communityFridge.

Screens:
- fridges — map view — pattern: map view
- restocks — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `fridge`, `restock`.

### +familyRooms
Rooms by night and the referrals from the hospital.
Users: hospitalityHouse.

Screens:
- room nights — calendar — has: `universal.composed.roomGrid`
- referrals — worklist — pattern: worklist

Models: uses `industry.hospitality.reservation`; missing `room`, `night`, `referral`.

### +leadJobs
Readings room by room and the abatement jobs booked.
Users: leadAbatement.

Screens:
- readings — analytical list — pattern: analytical list
- jobs — calendar — pattern: calendar

Models: uses `common.compliance`; missing `reading`, `job`.

### +oilPickups
Pickups from shops on the route and the manifest of each load.
Users: oilRecycler.

Screens:
- route — map view — has: `universal.composed.routeLine`
- manifests — document view — has: `universal.composed.wasteManifest`

Models: uses `common.compliance`; missing `pickup`, `manifest`.

### +traumaJobs
Jobs to do and the biohazard waste manifest of each.
Users: crimeSceneCleaner.

Screens:
- jobs — worklist — pattern: worklist
- waste manifests — document view — has: `universal.composed.wasteManifest`

Models: uses `common.compliance`; missing `job`, `waste`, `manifest`.

### +petitionSheets
Sheets turned in by circulator and the turf each works.
Users: signatureGatherer.

Screens:
- sheets — transaction entry — pattern: transaction entry
- turf — map view — has: `universal.composed.turfMap`

Models: uses `business.workEffort`; missing `sheet`, `turf`.

### +indexProjects
Projects by deadline and the index entries of each.
Users: bookIndexer.

Screens:
- projects — kanban — pattern: kanban
- entries — list report — pattern: list report

Models: uses `business.project`; missing `project`, `entry`.

### +fluencySessions
Sessions booked and each client's fluency scores.
Users: stutteringClinic.

Screens:
- sessions — calendar — pattern: calendar
- fluency scores — analytical list — pattern: analytical list

Models: uses `science.measurement`; missing `session`, `fluency`, `score`.

### +visionAids
The exam of each patient and the magnifiers lent out.
Users: lowVisionClinic.

Screens:
- exam — create and edit form — pattern: create and edit form
- device loans — list report — has: `universal.composed.assetCheckout`

Models: uses `business.customerRelationship`; missing `exam`, `device`, `loan`.

### +guideDogs
Each dog's skills signed off and the placements with handlers.
Users: guideDogSchool.

Screens:
- skills — document view — has: `universal.composed.trainingMatrix`
- placements — list report — pattern: list report

Models: uses `common.asset`; missing `dog`, `skill`.

### +removalSessions
Each tattoo on the body chart and the sessions booked.
Users: tattooRemoval.

Screens:
- tattoos — document view — has: `universal.composed.bodySites`
- sessions — calendar — pattern: calendar

Models: uses `business.customerRelationship`; missing `tattoo`, `session`.

### +milkBatches
Donors to screen and each pasteurized batch traced to the hospitals.
Users: milkBank.

Screens:
- donor screening — worklist — pattern: worklist
- batch trace — document view — has: `universal.composed.lotTrace`

Models: uses `common.compliance`; missing `donor`, `batch`.

### +exposureCalls
Exposure calls taken and the follow-ups due.
Users: poisonCenter.

Screens:
- calls — transaction entry — pattern: transaction entry
- follow-ups — worklist — pattern: worklist

Models: uses `business.workEffort`; missing `call`, `follow-up`.

### +crisisShifts
Volunteer shifts and the calls logged without the caller's details.
Users: crisisLine.

Screens:
- shifts — calendar — has: `universal.composed.shiftRoster`
- call log — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `shift`, `call`.

### +paraglideStudents
Launch conditions for the day and each student's flights.
Users: paraglidingSchool.

Screens:
- conditions — document view — has: `universal.composed.siteForecast`
- flight log — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `student`, `flight`.

### +freediveCourses
Courses on the calendar and each student's dives by depth.
Users: freedivingSchool.

Screens:
- courses — calendar — pattern: calendar
- dives — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `course`, `dive`.

### +passportRuns
Applications by stage and the courier runs to the agency.
Users: passportExpediter.

Screens:
- applications — kanban — pattern: kanban
- courier runs — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `application`, `courier`, `run`.

### +falconSites
Site visits and the birds flown by each falconer.
Users: falconryAbatement.

Screens:
- visits — calendar — pattern: calendar
- birds — list report — pattern: list report

Models: uses `business.workEffort`; missing `site`, `visit`, `bird`.

### +choirRehearsals
Singers by section and the rehearsal calendar.
Users: choirSchool.

Screens:
- singers — list report — pattern: list report
- rehearsals — calendar — pattern: calendar

Models: uses `business.subscription`; missing `singer`, `rehearsal`.

### +microschoolMastery
Students and their mastery by skill.
Users: microschool.

Screens:
- students — list report — pattern: list report
- mastery — document view — has: `universal.composed.trainingMatrix`

Models: uses `business.subscription`; missing `student`, `mastery`.

### +forestDays
Children signed in and out at the trailhead and the day's site.
Users: forestSchool.

Screens:
- sign in — transaction entry — pattern: transaction entry
- trails — map view — has: `universal.composed.routeLine`

Models: uses `business.subscription`; missing `child`, `outing`.

### +schoolWeeks
School weeks booked and the cabins by night.
Users: outdoorEducation.

Screens:
- school weeks — calendar — pattern: calendar
- cabins — calendar — has: `universal.composed.roomGrid`

Models: uses `industry.hospitality.reservation`; missing `school`, `week`, `cabin`.

### +circleSessions
Sessions by level and the students enrolled.
Users: mathCircle.

Screens:
- sessions — calendar — pattern: calendar
- students — list report — pattern: list report

Models: uses `business.subscription`; missing `session`, `student`.

### +lockPracticals
Students and their practical exams.
Users: locksmithSchool.

Screens:
- students — list report — pattern: list report
- practicals — checklist — pattern: checklist

Models: uses `common.compliance`; missing `student`, `practical`.

### +roboticsMatches
Teams registered and the tournament bracket.
Users: roboticsLeague.

Screens:
- teams — list report — pattern: list report
- bracket — document view — has: `universal.composed.tournamentBracket`

Models: uses `business.subscription`; missing `team`, `match`.

### +debateRounds
Entries by event and the elimination bracket.
Users: debateLeague.

Screens:
- entries — list report — pattern: list report
- bracket — document view — has: `universal.composed.tournamentBracket`

Models: uses `business.subscription`; missing `entry`, `round`.

### +unDelegations
Delegations registered and their committee assignments.
Users: modelUN.

Screens:
- delegations — list report — pattern: list report
- assignments — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `delegation`, `committee`.

### +mockTrialRounds
Teams and the round pairings with their ballots.
Users: mockTrial.

Screens:
- teams — list report — pattern: list report
- ballots — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `team`, `round`.

### +clipClassing
Shearing sheds visited and each clip's lines by grade.
Users: woolClasser.

Screens:
- sheds — calendar — pattern: calendar
- lines — list report — pattern: list report

Models: uses `business.workEffort`; missing `shed`, `clip`.

### +floatVisits
The day's barns on the route and the horses floated at each.
Users: horseDentist.

Screens:
- route — map view — has: `universal.composed.routeLine`
- horses — list report — pattern: list report

Models: uses `business.workEffort`; missing `barn`, `visit`, `horse`.

### +hoofVisits
The week's dairies on the route and the cows trimmed.
Users: hoofTrimmer.

Screens:
- route — map view — has: `universal.composed.routeLine`
- cows — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `dairy`, `visit`, `cow`.

### +bullStraws
Bulls by breed and the straws collected and shipped.
Users: bullStud.

Screens:
- bulls — list report — pattern: list report
- straws — list report — pattern: list report

Models: uses `business.product`; missing `bull`, `straw`, `lot`.

### +fittingShows
Shows on the calendar and the animals fitted at each.
Users: showCattleFitter.

Screens:
- shows — calendar — pattern: calendar
- animals — list report — pattern: list report

Models: uses `business.workEffort`; missing `show`, `animal`.

### +equineSessions
Horses in rehab and their treatment sessions.
Users: equineRehab.

Screens:
- horses — list report — pattern: list report
- sessions — calendar — pattern: calendar

Models: uses `common.asset`; missing `horse`, `session`.

### +glassJobs
Jobs by stop on the route and the insurance claims.
Users: windshieldRepair.

Screens:
- route — map view — has: `universal.composed.routeLine`
- claims — list report — pattern: list report

Models: uses `business.workEffort`; missing `job`, `claim`.

### +kiteLessons
Lessons booked and the wind forecast at the spot.
Users: kiteboardSchool.

Screens:
- lessons — calendar — pattern: calendar
- forecast — document view — has: `universal.composed.siteForecast`

Models: uses `business.subscription`; missing `lesson`, `spot`.

### +hangFlights
Students by rating and the forecast for the training hill.
Users: hangGlidingSchool.

Screens:
- students — list report — pattern: list report
- forecast — document view — has: `universal.composed.siteForecast`

Models: uses `business.subscription`; missing `student`, `flight`.

### +locumAssignments
Providers' availability and the assignments sent for signature.
Users: locumTenens.

Screens:
- availability — document view — has: `universal.composed.availabilityGrid`
- contracts — document view — has: `universal.composed.signatureRequest`

Models: uses `business.workEffort`; missing `assignment`, `provider`.

### +auPairMatches
Host families and au pairs by match stage and the placement agreement.
Users: auPairAgency.

Screens:
- matches — kanban — pattern: kanban
- agreement — document view — has: `universal.composed.agreementDocument`

Models: uses `common.agreement`; missing `match`, `host`, `family`.

### +applicationTracker
Students and each application's deadline and status.
Users: admissionsConsultant.

Screens:
- students — list report — pattern: list report
- applications — worklist — pattern: worklist

Models: uses `business.project`; missing `student`, `application`.

### +brailleOrders
Books and documents in transcription and their pages.
Users: brailleTranscriber.

Screens:
- orders — kanban — pattern: kanban
- pages — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `book`, `page`.

### +describedTitles
Titles in work by stage and the narrators booked.
Users: audioDescription.

Screens:
- titles — kanban — pattern: kanban
- sessions — calendar — pattern: calendar

Models: uses `business.project`; missing `title`, `script`.

### +advocacyCases
Clients' cases by stage and each case's history.
Users: patientAdvocate.

Screens:
- cases — kanban — pattern: kanban
- history — document view — has: `universal.composed.activityTimeline`

Models: uses `common.document`; missing `client`, `case`.

### +dnaCollections
Collections booked and each case's chain of custody.
Users: dnaTesting.

Screens:
- collections — calendar — pattern: calendar
- custody — checklist — pattern: checklist

Models: uses `common.compliance`; missing `collection`, `case`.

### +hippoSessions
The day's sessions across therapists and horses.
Users: hippotherapy.

Screens:
- day — document view — has: `universal.composed.resourceDay`
- horses — list report — pattern: list report

Models: uses `business.workEffort`; missing `session`, `horse`.

### +artSessions
Clients and their sessions and notes.
Users: artTherapy.

Screens:
- clients — list report — pattern: list report
- sessions — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `client`, `session`.

### +dramaGroups
Groups and individual clients and their sessions.
Users: dramaTherapy.

Screens:
- groups — list report — pattern: list report
- sessions — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `group`, `session`.

### +therapyTeams
Teams against each certification and the facility visits.
Users: therapyDogs.

Screens:
- certifications — document view — has: `universal.composed.trainingMatrix`
- visits — calendar — pattern: calendar

Models: uses `business.subscription`; missing `team`, `visit`.

### +fieldWeeks
Students by group and the field weeks with their check-ins.
Users: wildernessTherapy.

Screens:
- students — list report — pattern: list report
- check-ins — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `student`, `field`, `week`.

### +scalpSessions
Clients and their sessions to completion.
Users: scalpMicro.

Screens:
- clients — list report — pattern: list report
- sessions — calendar — pattern: calendar

Models: uses `business.order`; missing `client`, `session`.

### +electrolysisTreatments
Clients by area treated and the appointments.
Users: electrolysis.

Screens:
- clients — list report — pattern: list report
- appointments — calendar — pattern: calendar

Models: uses `business.order`; missing `client`, `treatment`.

### +pilgrimageTrips
Trips by date and the pilgrims with their documents.
Users: pilgrimageTours.

Screens:
- trips — calendar — pattern: calendar
- pilgrims — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `trip`, `pilgrim`.

### +chaplainVisits
Sites served and each chaplain's visits.
Users: chaplaincy.

Screens:
- sites — list report — pattern: list report
- visits — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `site`, `visit`.

### +facialProstheses
Patients and their prostheses by stage and the photos.
Users: anaplastologist.

Screens:
- patients — list report — pattern: list report
- photos — document view — has: `universal.composed.clinicalImages`

Models: uses `business.workEffort`; missing `patient`, `prosthesis`.

### +ayurvedaDays
Consults and the day's treatments across therapists and rooms.
Users: ayurveda.

Screens:
- consults — list report — pattern: list report
- day — document view — has: `universal.composed.resourceDay`

Models: uses `business.workEffort`; missing `consult`, `treatment`.

### +dryEyeTreatments
Treatments booked and each patient's eyelid images.
Users: dryEyeClinic.

Screens:
- treatments — calendar — pattern: calendar
- images — document view — has: `universal.composed.clinicalImages`

Models: uses `business.workEffort`; missing `patient`, `treatment`.

### +scarSessions
Clients by session and their before and after photos.
Users: scarCamouflage.

Screens:
- sessions — calendar — pattern: calendar
- photos — document view — has: `universal.composed.clinicalImages`

Models: uses `business.order`; missing `client`, `session`.

### +ghostWalks
Tours booked and the stops along the walk.
Users: ghostTour.

Screens:
- tours — calendar — pattern: calendar
- route — map view — has: `universal.composed.routeLine`

Models: uses `industry.hospitality.reservation`; missing `tour`, `stop`.

### +chandelierJobs
Jobs by date and each site's fixtures.
Users: chandelierCleaning.

Screens:
- jobs — calendar — pattern: calendar
- fixtures — list report — pattern: list report

Models: uses `business.workEffort`; missing `fixture`, `job`.

### +sarCallouts
Callouts and each member's qualifications.
Users: searchRescue.

Screens:
- callouts — list report — pattern: list report
- qualifications — document view — has: `universal.composed.trainingMatrix`

Models: uses `common.compliance`; missing `callout`, `member`.

### +wildlifePatients
Animals in care and each one's treatments by hour.
Users: wildlifeRehab.

Screens:
- patients — list report — pattern: list report
- treatments — document view — has: `universal.composed.treatmentSheet`

Models: uses `common.compliance`; missing `patient`, `treatment`.

### +sanctuaryAnimals
The animals in each barn and their sponsors.
Users: animalSanctuary.

Screens:
- barns — document view — has: `universal.composed.pettingBarns`
- sponsors — list report — pattern: list report

Models: uses `business.subscription`; missing `animal`, `sponsor`.

### +prelicenseCourses
Courses by date and the students enrolled.
Users: insuranceSchool.

Screens:
- courses — calendar — pattern: calendar
- students — list report — pattern: list report

Models: uses `business.subscription`; missing `student`, `course`.

### +cnaCohorts
Students by cohort and each one's skills signed off.
Users: cnaSchool.

Screens:
- students — list report — pattern: list report
- skills — document view — has: `universal.composed.trainingMatrix`

Models: uses `common.compliance`; missing `student`, `skill`.

### +gunsmithStudents
Students and their bench projects by stage.
Users: gunsmithSchool.

Screens:
- students — list report — pattern: list report
- projects — kanban — pattern: kanban

Models: uses `business.subscription`; missing `student`, `project`.

### +farrierStudents
Students and each one's skills checked off.
Users: farrierSchool.

Screens:
- students — list report — pattern: list report
- skills — document view — has: `universal.composed.trainingMatrix`

Models: uses `business.subscription`; missing `student`, `skill`.

### +fusingClasses
Classes booked and the kiln firings.
Users: glassFusing.

Screens:
- classes — calendar — pattern: calendar
- firings — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `class`, `firing`.

### +sipSessions
Sessions by night and the tickets sold.
Users: paintAndSip.

Screens:
- sessions — calendar — pattern: calendar
- tickets — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `session`, `ticket`.

### +weavingClasses
Classes and the looms in use.
Users: weavingStudio.

Screens:
- classes — calendar — pattern: calendar
- looms — list report — pattern: list report

Models: uses `business.order`; missing `class`, `loom`.

### +surrogacyMatches
Matches by stage and the contracts sent for signature.
Users: surrogacyAgency.

Screens:
- matches — kanban — pattern: kanban
- contracts — document view — has: `universal.composed.signatureRequest`

Models: uses `common.agreement`; missing `match`, `contract`.

### +harmReductionVisits
Visits logged and the supplies on hand.
Users: needleExchange.

Screens:
- visits — transaction entry — pattern: transaction entry
- supplies — list report — pattern: list report

Models: uses `business.workEffort`; missing `visit`, `supply`.

### +freeClinicNights
Patients seen and the volunteers' shifts.
Users: freeClinic.

Screens:
- patients — list report — pattern: list report
- shifts — document view — has: `universal.composed.shiftRoster`

Models: uses `business.workEffort`; missing `patient`, `volunteer`, `shift`.

### +vigilShifts
Clients and the vigil shifts by doula.
Users: deathDoula.

Screens:
- clients — list report — pattern: list report
- shifts — document view — has: `universal.composed.shiftRoster`

Models: uses `business.workEffort`; missing `client`, `vigil`, `shift`.

### +ambassadorEvents
Events booked and when each ambassador can work.
Users: brandAmbassador.

Screens:
- events — calendar — pattern: calendar
- availability — document view — has: `universal.composed.availabilityGrid`

Models: uses `business.workEffort`; missing `event`, `ambassador`.

### +outplacementCandidates
Candidates by employer and their coaching sessions.
Users: outplacement.

Screens:
- candidates — list report — pattern: list report
- sessions — calendar — pattern: calendar

Models: uses `business.project`; missing `candidate`, `session`.

### +basinCleanouts
Basins cleaned on the map and each load's manifest.
Users: catchBasinCleaning.

Screens:
- basins — map view — pattern: map view
- manifests — document view — has: `universal.composed.wasteManifest`

Models: uses `common.compliance`; missing `basin`, `manifest`.

### +boilerWaterTests
Accounts on the route and each test with the chemical to add.
Users: industrialWaterTreatment.

Screens:
- accounts — list report — pattern: list report
- tests — document view — has: `universal.composed.waterTestDose`

Models: uses `science.measurement`; missing `account`, `test`.

### +protectionDetails
Details by date and each agent's shifts.
Users: executiveProtection.

Screens:
- details — calendar — pattern: calendar
- shifts — document view — has: `universal.composed.shiftRoster`

Models: uses `business.workEffort`; missing `detail`, `agent`, `shift`.

### +operatorStudents
Students and each one's machine skills signed off.
Users: heavyEquipmentSchool.

Screens:
- students — list report — pattern: list report
- skills — document view — has: `universal.composed.trainingMatrix`

Models: uses `business.subscription`; missing `student`, `skill`.

### +diveStudents
Students and their logged dives.
Users: commercialDivingSchool.

Screens:
- students — list report — pattern: list report
- dives — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `student`, `dive`.

### +interventionGroups
Groups by week and each participant's attendance.
Users: battererIntervention.

Screens:
- groups — calendar — pattern: calendar
- participants — list report — pattern: list report

Models: uses `common.compliance`; missing `participant`, `session`.

### +weekendClasses
Classes and the students enrolled.
Users: religiousSchool.

Screens:
- classes — calendar — pattern: calendar
- students — list report — pattern: list report

Models: uses `business.subscription`; missing `student`, `class`.

### +reviewQueue
Requests by deadline and the decisions.
Users: utilizationReview.

Screens:
- requests — worklist — pattern: worklist
- decisions — list report — pattern: list report

Models: uses `business.workEffort`; missing `request`, `review`.

### +careClients
Clients and the visits by week.
Users: agingLifeCare.

Screens:
- clients — list report — pattern: list report
- visits — calendar — pattern: calendar

Models: uses `business.customerRelationship`; missing `client`, `visit`.

### +patientTrips
Trips by stage and the bookings.
Users: medicalTourism.

Screens:
- trips — kanban — pattern: kanban
- bookings — list report — pattern: list report

Models: uses `business.project`; missing `patient`, `trip`.

### +ketamineSeries
Infusions on the day across the chairs and the patients.
Users: ketamineClinic.

Screens:
- day — document view — has: `universal.composed.resourceDay`
- patients — list report — pattern: list report

Models: uses `business.workEffort`; missing `patient`, `infusion`.

### +neurofeedbackSessions
Sessions booked and each client's progress.
Users: neurofeedback.

Screens:
- sessions — calendar — pattern: calendar
- clients — list report — pattern: list report

Models: uses `business.workEffort`; missing `client`, `session`.

### +donorPlacements
Registered donors and the placements by stage.
Users: willedBody.

Screens:
- donors — list report — pattern: list report
- placements — kanban — pattern: kanban

Models: uses `business.workEffort`; missing `donor`, `placement`.

### +autopsyCases
Cases by stage and the reports.
Users: privateAutopsy.

Screens:
- cases — kanban — pattern: kanban
- reports — list report — pattern: list report

Models: uses `business.workEffort`; missing `case`, `report`.

### +referralCalls
Calls taken and the referrals made.
Users: lawyerReferral.

Screens:
- calls — transaction entry — pattern: transaction entry
- referrals — list report — pattern: list report

Models: uses `business.workEffort`; missing `caller`, `referral`.

### +mediationCases
Cases by stage and the sessions with volunteer mediators.
Users: communityMediation.

Screens:
- cases — kanban — pattern: kanban
- sessions — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `case`, `session`.

### +justiceCircles
Referrals by stage and the circles held.
Users: restorativeJustice.

Screens:
- referrals — kanban — pattern: kanban
- circles — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `referral`, `circle`.

### +victimClients
Clients and the services given.
Users: victimServices.

Screens:
- clients — list report — pattern: list report
- services — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `client`, `service`.

### +recoveryMeetings
Meetings by week and the participants.
Users: recoveryCenter.

Screens:
- meetings — calendar — pattern: calendar
- participants — list report — pattern: list report

Models: uses `business.workEffort`; missing `participant`, `meeting`.

### +crisisResponses
Calls by urgency and the responses.
Users: mobileCrisis.

Screens:
- calls — worklist — pattern: worklist
- responses — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `call`, `response`.

### +griefGroups
Groups by night and the families.
Users: griefCenter.

Screens:
- groups — calendar — pattern: calendar
- families — list report — pattern: list report

Models: uses `business.workEffort`; missing `family`, `group`.

### +plantRoutes
The day's account visits and the plants swapped.
Users: interiorPlantscaping.

Screens:
- route — map view — has: `universal.composed.routeLine`
- swaps — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `account`, `visit`.

### +lineCleanings
The day's bar stops and the lines cleaned.
Users: beerLineCleaning.

Screens:
- route — map view — has: `universal.composed.routeLine`
- cleanings — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `account`, `cleaning`.

### +stoneJobs
Jobs by stage and the quotes.
Users: stoneRestoration.

Screens:
- jobs — kanban — pattern: kanban
- quotes — list report — pattern: list report

Models: uses `business.project`; missing `job`, `floor`.

### +kitchenCalls
Service calls by priority and the parts on order.
Users: kitchenEquipmentRepair.

Screens:
- calls — worklist — pattern: worklist
- parts — list report — pattern: list report

Models: uses `business.workEffort`; missing `call`, `part`.

### +cohousingShifts
Households and the common meal and work shifts.
Users: cohousing.

Screens:
- households — list report — pattern: list report
- shifts — calendar — pattern: calendar

Models: uses `business.subscription`; missing `household`, `work`, `shift`.

### +foodSamples
Samples received with their chain of custody and the results.
Users: foodTestingLab.

Screens:
- custody — document view — has: `universal.composed.sampleChain`
- results — list report — pattern: list report

Models: uses `science.measurement`; missing `sample`, `result`.

### +imageSessions
Sessions by day and the clients.
Users: imageConsultant.

Screens:
- sessions — calendar — pattern: calendar
- clients — list report — pattern: list report

Models: uses `business.customerRelationship`; missing `client`, `session`.

### +shopperPulls
Client requests by stage and the items pulled.
Users: personalShopper.

Screens:
- requests — kanban — pattern: kanban
- items — list report — pattern: list report

Models: uses `business.order`; missing `client`, `pull`.

### +etiquetteClasses
Classes by date and the students.
Users: etiquetteSchool.

Screens:
- classes — calendar — pattern: calendar
- students — list report — pattern: list report

Models: uses `business.subscription`; missing `student`, `class`.

### +paperTreatments
Objects by stage and the treatment notes.
Users: paperConservator.

Screens:
- objects — kanban — pattern: kanban
- notes — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `object`, `treatment`.

### +textileTreatments
Textiles by stage and the treatment notes.
Users: textileConservator.

Screens:
- objects — kanban — pattern: kanban
- notes — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `textile`, `treatment`.

### +artTreatments
Works by stage and the estimates.
Users: artConservator.

Screens:
- works — kanban — pattern: kanban
- estimates — list report — pattern: list report

Models: uses `business.workEffort`; missing `painting`, `treatment`.

### +furnitureJobs
Pieces by stage and the quotes.
Users: furnitureRestorer.

Screens:
- pieces — kanban — pattern: kanban
- quotes — list report — pattern: list report

Models: uses `business.workEffort`; missing `piece`, `job`.

### +aedChecks
Devices by site and each monthly check.
Users: aedProgram.

Screens:
- devices — list report — pattern: list report
- check — create and edit form — has: `universal.composed.inspectionChecklist`

Models: uses `common.compliance`; missing `device`, `check`.

### +dyslexiaSessions
Sessions by week and the students' progress.
Users: dyslexiaCenter.

Screens:
- sessions — calendar — pattern: calendar
- students — list report — pattern: list report

Models: uses `business.subscription`; missing `student`, `session`.

### +rpmReadings
Readings out of range and the patients enrolled.
Users: remotePatientMonitoring.

Screens:
- alerts — worklist — pattern: worklist
- patients — list report — pattern: list report

Models: uses `science.measurement`; missing `patient`, `reading`.

### +interpreterJobs
Appointments by day and the interpreters.
Users: medicalInterpreters.

Screens:
- appointments — calendar — pattern: calendar
- interpreters — list report — pattern: list report

Models: uses `business.order`; missing `appointment`, `interpreter`.

### +donorMatches
Matches by stage and the donors.
Users: eggDonorAgency.

Screens:
- matches — kanban — pattern: kanban
- donors — list report — pattern: list report

Models: uses `business.project`; missing `match`, `cycle`.

### +tanSessions
Sessions by slot and the packages.
Users: sprayTanStudio.

Screens:
- sessions — calendar — pattern: calendar
- packages — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `client`, `session`.

### +pmuBookings
Appointments by day and each client's brow map.
Users: permanentMakeup.

Screens:
- appointments — calendar — pattern: calendar
- map — document view — has: `universal.composed.browMapping`

Models: uses `industry.hospitality.reservation`; missing `client`, `procedure`.

### +braidBookings
Appointments by braider and the styles.
Users: hairBraiding.

Screens:
- appointments — calendar — pattern: calendar
- styles — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `client`, `style`.

### +healingSessions
Sessions by day and the clients.
Users: energyHealing.

Screens:
- sessions — calendar — pattern: calendar
- clients — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `client`, `session`.

### +jailCounts
Inmates by housing unit and the headcounts.
Users: countyJail.

Screens:
- inmates — list report — pattern: list report
- counts — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `inmate`, `count`.

### +gownRentals
Rentals by date and the gowns.
Users: gownRental.

Screens:
- rentals — calendar — pattern: calendar
- gowns — list report — pattern: list report

Models: uses `business.order`; missing `gown`, `rental`.

### +furnitureLeases
Leases and the items out.
Users: furnitureRental.

Screens:
- leases — list report — pattern: list report
- items — list report — pattern: list report

Models: uses `common.agreement`; missing `lease`, `item`.

### +artInstalls
Installs by date and the pieces.
Users: artInstaller.

Screens:
- installs — calendar — pattern: calendar
- pieces — list report — pattern: list report

Models: uses `business.workEffort`; missing `install`, `piece`.

### +biobankSpecimens
Specimens by freezer and the release requests.
Users: biobank.

Screens:
- specimens — list report — pattern: list report
- requests — worklist — pattern: worklist

Models: uses `business.inventory`; missing `specimen`, `consent`.

### +donorSearches
Searches by stage and the donors.
Users: marrowRegistry.

Screens:
- searches — kanban — pattern: kanban
- donors — list report — pattern: list report

Models: uses `business.workEffort`; missing `donor`, `search`.

### +subAssignments
Absences to fill by day and the subs available.
Users: substituteTeacherAgency.

Screens:
- absences — worklist — pattern: worklist
- subs — list report — pattern: list report

Models: uses `business.workEffort`; missing `absence`, `sub`.

### +caregiverMatches
Client requests and the caregivers' availability.
Users: homeCareRegistry.

Screens:
- requests — worklist — pattern: worklist
- availability — create and edit form — has: `universal.composed.availabilityGrid`

Models: uses `business.workEffort`; missing `client`, `caregiver`.

### +houseSits
Sits by date and the homes.
Users: houseSitter.

Screens:
- sits — calendar — pattern: calendar
- homes — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `home`, `stay`.

### +householdPlacements
Placements by stage and the candidates.
Users: householdStaffing.

Screens:
- placements — kanban — pattern: kanban
- candidates — list report — pattern: list report

Models: uses `business.order`; missing `family`, `placement`.

### +trainingSessions
Sessions by day and the clients' packages.
Users: personalTrainer.

Screens:
- sessions — calendar — pattern: calendar
- clients — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `client`, `session`.

### +conciergeMembers
Members and the visits.
Users: conciergeMedicine.

Screens:
- members — list report — pattern: list report
- visits — calendar — pattern: calendar

Models: uses `business.subscription`; missing `member`, `visit`.

### +nightShifts
Nights booked by family and the specialists.
Users: newbornCare.

Screens:
- nights — calendar — pattern: calendar
- specialists — list report — pattern: list report

Models: uses `business.workEffort`; missing `family`, `night`.

### +babyproofJobs
Assessments and the installs by day.
Users: babyproofing.

Screens:
- assessments — list report — pattern: list report
- installs — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `home`, `install`.

### +sleepPlans
Families and the nightly sleep logs.
Users: sleepConsultant.

Screens:
- families — list report — pattern: list report
- logs — transaction entry — pattern: transaction entry

Models: uses `business.customerRelationship`; missing `family`, `plan`.

### +birthClasses
Class series by date and the couples.
Users: childbirthEducator.

Screens:
- classes — calendar — pattern: calendar
- couples — list report — pattern: list report

Models: uses `business.subscription`; missing `couple`, `series`.

### +deafServices
Clients and the services given.
Users: deafServicesCenter.

Screens:
- clients — list report — pattern: list report
- services — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `client`, `service`.

### +serviceDogs
Dogs by training stage and the waiting list.
Users: serviceDogTrainer.

Screens:
- dogs — kanban — pattern: kanban
- waitlist — list report — pattern: list report

Models: uses `business.workEffort`; missing `dog`, `placement`.

### +mobilityLessons
Lessons by day and each client's goals.
Users: orientationMobility.

Screens:
- lessons — calendar — pattern: calendar
- goals — list report — pattern: list report

Models: uses `business.workEffort`; missing `client`, `lesson`.

### +atDevices
Evaluations by stage and the devices issued.
Users: assistiveTechnology.

Screens:
- evaluations — kanban — pattern: kanban
- devices — list report — pattern: list report

Models: uses `business.order`; missing `client`, `device`.

### +athleteInjuries
Injuries reported on the body chart and the games covered.
Users: athleticTrainerService.

Screens:
- injury — create and edit form — has: `universal.composed.bodySites`
- games — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `athlete`, `injury`.

### +dayCenterVisits
Guests in today and the services given.
Users: homelessDayCenter.

Screens:
- visits — transaction entry — pattern: transaction entry
- guests — list report — pattern: list report

Models: uses `business.workEffort`; missing `guest`, `service`.

### +villageHomes
Homes and the residents in them.
Users: tinyHomeVillage.

Screens:
- homes — list report — pattern: list report
- residents — list report — pattern: list report

Models: uses `business.subscription`; missing `home`, `resident`.

### +safeLots
Lots and the spaces held tonight.
Users: safeParking.

Screens:
- lots — list report — pattern: list report
- spaces — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `lot`, `space`.

### +outreachContacts
Contacts pinned on the street map and the follow-ups.
Users: streetOutreach.

Screens:
- contacts — map view — has: `universal.composed.siteMarks`
- followups — worklist — pattern: worklist

Models: uses `business.workEffort`; missing `contact`, `location`.

### +dentalShifts
Open shifts and the hygienists' availability.
Users: dentalStaffing.

Screens:
- shifts — worklist — pattern: worklist
- availability — create and edit form — has: `universal.composed.availabilityGrid`

Models: uses `business.workEffort`; missing `office`, `shift`.

### +seatingOrders
Evaluations and the chairs on order.
Users: wheelchairSeating.

Screens:
- evaluations — calendar — pattern: calendar
- orders — kanban — pattern: kanban

Models: uses `business.order`; missing `client`, `chair`.

### +compressionFittings
Fittings by day and the garments ordered.
Users: compressionFitter.

Screens:
- fittings — calendar — pattern: calendar
- orders — list report — pattern: list report

Models: uses `business.order`; missing `client`, `garment`.

### +groomStops
The day's stops on the route and the pets.
Users: mobileGrooming.

Screens:
- route — map view — has: `universal.composed.routeLine`
- pets — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `pet`, `appointment`.

### +showerSites
The week's sites on the route and the guests served.
Users: mobileShower.

Screens:
- route — map view — has: `universal.composed.routeLine`
- guests — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `site`, `guest`.

### +clinicStops
Stops by day and the visits.
Users: mobileClinic.

Screens:
- stops — calendar — pattern: calendar
- visits — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `stop`, `visit`.

### +teenHearings
Hearings by night and the sanctions to finish.
Users: teenCourt.

Screens:
- hearings — calendar — pattern: calendar
- sanctions — worklist — pattern: worklist

Models: uses `business.workEffort`; missing `case`, `hearing`.

### +kinshipFamilies
Families and the referrals made.
Users: kinshipCare.

Screens:
- families — list report — pattern: list report
- referrals — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `family`, `referral`.

### +preservationVisits
Families by stage and the home visits.
Users: familyPreservation.

Screens:
- families — kanban — pattern: kanban
- visits — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `family`, `visit`.

### +nurseVisits
Visits by week and the mothers enrolled.
Users: homeVisiting.

Screens:
- visits — calendar — pattern: calendar
- mothers — list report — pattern: list report

Models: uses `business.workEffort`; missing `mother`, `visit`.

### +eiSessions
Sessions by week and each child's plan.
Users: earlyIntervention.

Screens:
- sessions — calendar — pattern: calendar
- plans — list report — pattern: list report

Models: uses `business.workEffort`; missing `child`, `session`.

### +fatherClasses
Classes and the fathers enrolled.
Users: fatherhoodProgram.

Screens:
- classes — calendar — pattern: calendar
- fathers — list report — pattern: list report

Models: uses `business.subscription`; missing `father`, `class`.

### +youthPrograms
Members checked in and the programs.
Users: youthCenter.

Screens:
- checkins — transaction entry — pattern: transaction entry
- programs — calendar — pattern: calendar

Models: uses `business.subscription`; missing `member`, `program`.

### +apprenticeHours
Apprentices' skills on the matrix and the hours logged.
Users: apprenticeshipProgram.

Screens:
- skills — document view — has: `universal.composed.trainingMatrix`
- hours — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `apprentice`, `hours`.

### +jobCoaching
Clients and the job coaching hours.
Users: supportedEmployment.

Screens:
- clients — list report — pattern: list report
- hours — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `client`, `job`.

### +proctorSessions
Sessions by slot and the flags raised.
Users: onlineProctoring.

Screens:
- sessions — calendar — pattern: calendar
- flags — worklist — pattern: worklist

Models: uses `business.workEffort`; missing `exam`, `session`.

### +abroadPrograms
Programs by term and the students enrolled.
Users: studyAbroadProvider.

Screens:
- programs — list report — pattern: list report
- students — kanban — pattern: kanban

Models: uses `business.order`; missing `student`, `program`.

### +hostPlacements
Students by stage and the host families.
Users: exchangeStudentProgram.

Screens:
- students — kanban — pattern: kanban
- hosts — list report — pattern: list report

Models: uses `business.workEffort`; missing `student`, `host`, `family`.

### +cadetRoster
Cadets by company and the term's grades.
Users: militaryAcademy.

Screens:
- cadets — list report — pattern: list report
- grades — transaction entry — pattern: transaction entry

Models: uses `business.subscription`; missing `cadet`, `term`.

### +academyAthletes
Athletes and the training sessions.
Users: sportsAcademy.

Screens:
- athletes — list report — pattern: list report
- sessions — calendar — pattern: calendar

Models: uses `business.subscription`; missing `athlete`, `session`.

### +bikeFits
Fits by day and each rider's frame geometry.
Users: bikeFitStudio.

Screens:
- fits — calendar — pattern: calendar
- geometry — document view — has: `universal.composed.frameGeometry`

Models: uses `industry.hospitality.reservation`; missing `rider`, `fit`.

### +debrisLoads
Load tickets written and the haul totals.
Users: debrisMonitoring.

Screens:
- tickets — document view — has: `universal.composed.paperForm`
- totals — list report — pattern: list report

Models: uses `common.compliance`; missing `load`, `ticket`.

### +recoveryProjects
Project worksheets by stage and the reimbursements.
Users: disasterRecoveryConsultant.

Screens:
- projects — kanban — pattern: kanban
- reimbursements — list report — pattern: list report

Models: uses `business.project`; missing `project`, `worksheet`.

### +wildlifeTraps
Traps set by property, and the exclusion jobs booked.
Users: wildlifeControl.

Screens:
- traps — map view — has: `universal.composed.siteMarks`
- jobs — kanban — has: `universal.screen.recordBoard` over `business.workEffort.workEffort`

Models: uses `business.workEffort`; missing `trap`, `exclusion`.

### +travelShots
Visits by departure date, and the certificates given.
Users: travelVaccineClinic.

Screens:
- visits — calendar — has: `universal.screen.recordCalendar` over `industry.healthcare.encounter.encounter`
- certificates — document view — has: `universal.composed.vaccineCertificate`

Models: uses `industry.healthcare.encounter`; missing `destination`, `certificate`.

### +palliativePlans
Patients' goals of care, and the home visits.
Users: palliativeCare.

Screens:
- plans — document view — has: `universal.screen.recordDetail` over `industry.healthcare.carePlan.carePlan`
- visits — calendar — has: `universal.screen.recordCalendar` over `industry.healthcare.encounter.encounter`

Models: uses `industry.healthcare.carePlan`, `industry.healthcare.encounter`; missing `goals`, `conversation`.

### +alertEvents
Subscribers by device, and the alarms answered.
Users: medicalAlertMonitoring.

Screens:
- subscribers — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- alarms — kanban — pattern: kanban

Models: uses `business.subscription`; missing `device`, `alarm`, `event`.

### +vetAccessions
Samples by clinic and panel, and the results sent.
Users: vetReferenceLab.

Screens:
- samples — list report — pattern: list report
- chain — document view — has: `universal.composed.sampleChain`

Models: uses `personal.pets`; missing `accession`, `panel`.

### +rowSpraying
Miles sprayed by line, and the spray records.
Users: rowSpraying.

Screens:
- lines — map view — has: `universal.composed.routeLine`
- records — list report — pattern: list report

Models: uses `business.workEffort`; missing `mile`, `spray`, `record`.

### +methCleanups
Properties by stage, and the wipe samples before clearance.
Users: methLabCleanup.

Screens:
- jobs — kanban — has: `universal.screen.recordBoard` over `business.workEffort.workEffort`
- samples — document view — has: `universal.composed.sampleChain`

Models: uses `business.workEffort`; missing `sample`, `clearance`.

### +dryingBoxes
Boxes received by client, and each freeze-dry cycle.
Users: documentDrying.

Screens:
- boxes — list report — pattern: list report
- jobs — kanban — has: `universal.screen.recordBoard` over `business.workEffort.workEffort`

Models: uses `business.workEffort`; missing `box`, `freeze-dry`, `cycle`.

### +seminaryTerms
Courses by term, and the students' field placements.
Users: seminary.

Screens:
- courses — list report — has: `universal.screen.recordTable` over `industry.education.course.classSection`
- placements — list report — pattern: list report

Models: uses `industry.education.course`; missing `field`, `placement`.

### +uvCycles
Rooms treated by site, and the cycles run.
Users: uvDisinfection.

Screens:
- rooms — list report — pattern: list report
- visits — calendar — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`

Models: uses `business.workEffort`; missing `room`, `cycle`.

### +cabinetTests
Cabinets due by lab, and each certification.
Users: biosafetyCertifier.

Screens:
- due — calendar — has: `universal.screen.recordCalendar` over `common.asset.assetEvent`
- certs — document view — has: `universal.composed.conformanceCertificate`

Models: uses `common.asset`; missing `cabinet`, `airflow`, `test`.

### +vivariumCages
Cages by room and protocol, and the census.
Users: vivariumOperator.

Screens:
- cages — document view — has: `universal.composed.slotBoard`
- census — analytical list — pattern: analytical list

Models: uses `common.compliance`; missing `cage`, `protocol`.

### +doseBadges
Badges by wearer, and the doses read each period.
Users: dosimetryBadges.

Screens:
- wearers — list report — pattern: list report
- doses — analytical list — pattern: analytical list

Models: uses `business.subscription`; missing `badge`, `dose`, `reading`.

### +perfusionCases
Cases by hospital and day, and each pump record.
Users: perfusionService.

Screens:
- cases — calendar — has: `universal.screen.recordCalendar` over `industry.healthcare.encounter.encounter`
- records — list report — pattern: list report

Models: uses `industry.healthcare.encounter`; missing `case`, `pump`, `record`.

### +converterLots
Converters bought by grade, and the assay lots.
Users: catalyticRecycler.

Screens:
- buys — list report — pattern: list report
- lots — list report — has: `universal.screen.recordTable` over `business.shipment.shipment`

Models: uses `business.shipment`; missing `converter`, `assay`, `lot`.

### +giftedClusters
Students tested, and the enrichment classes.
Users: giftedProgram.

Screens:
- students — list report — has: `universal.screen.recordTable` over `industry.education.student.student`
- classes — calendar — has: `universal.screen.recordCalendar` over `industry.education.course.classMeeting`

Models: uses `industry.education.student`, `industry.education.course`; missing `testing`, `cluster`.

### +gleans
Gleans by farm, and the pounds given to pantries.
Users: gleaningNetwork.

Screens:
- gleans — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- pounds — analytical list — has: `universal.screen.recordTotals` over `business.inventory.movement`

Models: uses `common.event`, `business.inventory`; missing `glean`, `pounds`.

### +timeCredits
Members' requests and offers, and the hours traded.
Users: timebank.

Screens:
- requests — kanban — pattern: kanban
- hours — list report — has: `universal.screen.recordTable` over `business.workEffort.timeEntry`

Models: uses `business.workEffort`; missing `hour`, `credit`, `request`.

## Notes
- An executive search firm (2026-12-13), new row `executiveSearch` (staffingAgency fills temp and contingent job orders
  with timesheets, not retained searches), signs mandates with a position specification in `+searchMandates`, maps
  target companies and sources prospects in `+searchResearch`, presents slates and runs interviews to an offer in
  `+candidateSlates`, keeps off-limits lists by client in `+offLimitsLists`, bills retainers in thirds with a true-up in
  `+searchFees`, and reuses `+billableExpenses` for candidate travel.
- A credit counseling and debt management agency (2026-12-13), new row `creditCounseling`, counsels on budgets and
  credit reports and issues bankruptcy certificates in `+budgetCounseling`, enrolls clients and sends creditor proposals
  in `+debtManagementPlans`, takes deposits and pays creditors from a trust account in `+dmpDisbursements`, runs HUD
  housing counseling with its 9902 report in `+housingCounseling`, tracks counselor certification and state licences in
  `+counselorCertification`, and reuses `+grants` and `+fundraising` as a nonprofit.
- A bail bond agency (2026-12-13), new row `bailBonds`, writes bonds with defendant and indemnitor applications and
  premium plans in `+bondWriting`, holds collateral to exoneration in `+bondCollateral`, schedules check-ins and court
  dates in `+defendantCheckIns`, works failures to appear with recovery agents in `+bondForfeitures`, and accounts for
  the surety's powers, build-up fund and agent licences in `+suretyPowers`.
- A records storage center (2026-12-13), new row `recordsStorage` (documentShredding destroys paper but stores no
  boxes), indexes boxes by barcode and shelf in `+recordsBoxes`, pulls, delivers, refiles and scans on demand in
  `+boxRetrievals`, applies retention schedules and legal holds in `+recordsRetention`, bills storage by cubic foot and
  activity fees in `+recordsBilling`, and reuses `+routeService`, `+shredCustody` and `+shredCompliance` for delivery
  routes and destruction at the end of retention.
- No translation agency row (2026-12-13): `translationAgency` in catalog-sectors-51-55.md already covers it.
- A handyman service (2026-12-13), new row `handymanService`, books jobs in hour blocks and logs supply runs in
  `+handymanJobs`, finishes inspection and move-out lists in `+punchListJobs`, bills hourly time with a minimum, trip
  charge and marked-up materials in `+handymanBilling`, checks each quote against the state licence limit and refers out
  permit work in `+handymanScope`, and takes property managers' work orders with not-to-exceed limits in
  `+propertyManagerWork`; it reuses `+pricebook` for its flat-rate menu and `+renovationCompliance` for lead-safe work.
- A coaching practice (2026-12-13), new row `coachingPractice`, sells session packages and payment plans in
  `+coachingPackages`, keeps goals, notes and commitments in `+coachingSessions`, gives DISC and 360 assessments in
  `+coachingAssessments`, runs employer-paid executive coaching in `+sponsoredCoaching`, logs ICF hours in
  `+coachCredentials`, and reuses `+courseCommunity` for group programs.
- An acupuncture and massage therapy clinic (2026-12-13), new row `acupunctureClinic` (daySpa is a spa and chiropractor
  is 621310, so neither covers it), charts tongue, pulse and points in `+acupunctureTreatments`, dispenses herbal
  formulas in `+herbalDispensary`, treats prescribed and injury massage cases in `+clinicalMassage`, and writes
  superbills and medical necessity letters in `+superbillsHsa`; it reuses the practice apps and `+spaTherapists` for
  licences.
- A birth center and midwifery practice (2026-12-13), new row `birthCenter`, follows pregnancies in `+prenatalCare`,
  records labor and birth in `+laborBirth`, screens and registers newborns in `+newbornCare`, reports hospital transfers
  in `+birthTransfers`, and bills the global fee in `+maternityPackages`.
- A fertility clinic (2026-12-13), new row `fertilityClinic`, monitors cycles in `+ivfCycles`, runs the embryology lab
  with witnessing in `+embryologyLab`, keeps frozen specimens and disposition consents in `+cryoStorage`, screens donors
  and carriers in `+thirdPartyReproduction`, prices cycles and refund programs in `+fertilityFinancing`, and reports
  cycles to CDC and SART in `+artReporting`; it reuses `+labAccreditation` and the practice apps.
- A home organizer and stager (2026-12-13), new row `homeOrganizer`, plans and photographs projects in
  `+organizingProjects`, tracks donated, sold and discarded items in `+declutterOutflow`, keeps staging furniture in
  `+stagingInventory`, and sells staging terms in `+stagingContracts`.
- A tutoring center (2026-12-13) builds each student's plan from a diagnostic and tracks practice scores in
  `+learningPlans`, bills monthly tuition in `+studioTuition` and pays tutors and checks their backgrounds in
  `+studioStaff`; PEOPLE was added.
- A vocational school (2026-12-13) counts clock hours, academic progress and withdrawal refunds in `+clockHours`,
  reports externships, placements and pass rates in `+careerPlacement`, packages Title IV aid in
  `+financialAidPackaging` and keeps its accreditor and IPEDS duties in `+collegeCompliance`.
- A driving school (2026-12-13) logs permits, classroom and behind-the-wheel hours and road tests in `+driverEdHours`,
  issues and accounts for state certificate stock in `+dmvCertificates`, and pays and licenses instructors in
  `+studioStaff`; PEOPLE was added.
- A food bank (2026-12-13) runs its pantry network in `+partnerAgencies`, keeps USDA commodity rules in
  `+tefapCompliance`, picks up grocery donations in `+foodRescue`, and tracks grants in `+grants`; PEOPLE and ASSET were
  added.
- An adult day center (2026-12-13) brings participants in on van runs in `+dayCenterTransport`, bills waiver
  authorizations in `+homeCareBilling`, plans activities in `+residentLife`, claims meals in `+cacfpMeals`, and keeps
  staff qualified in `+caregiverCompliance`.
- An ambulance service (2026-12-13) schedules and credentials crews in `+emsCrew`, counts drug boxes and controlled
  substances in `+emsDrugBoxes`, reviews charts and submits NEMSIS in `+emsQuality`, bills by level, mileage and PCS in
  `+emsBilling`, and keeps HIPAA duties in `+practiceCompliance`; INV was added.
- A medical lab (2026-12-13) keeps CLIA and CAP records in `+labAccreditation`, serves its client practices with
  couriers, supplies and client bills in `+labClients`, and keeps HIPAA duties in `+practiceCompliance`; ASSET was added
  for instruments.
- A med spa (2026-12-13) charts injectables, lots and photos in `+aestheticTreatments`, keeps physician supervision,
  good-faith exams and standing orders in `+medSpaSupervision`, and shares the day spa's `+spaIntake`, `+spaPackages`
  and `+spaTherapists`; PEOPLE was added.
- An ambulatory surgery center (2026-12-13), new row `ambulatorySurgery`, books surgeons' block time and runs the day's
  board in `+surgeryCases`, keeps pre-op, time-out, intra-op and recovery records in `+periopRecords`, tracks trays and
  sterilizer loads in `+sterileProcessing`, and keeps the Conditions for Coverage, privileges and quality indicators in
  `+ascAccreditation`; it shares the chart, claims, orders and HIPAA apps with the practices.
- An imaging center (2026-12-13), new row `imagingCenter`, takes orders, prior authorizations and MRI screening in
  `+imagingOrders`, reads and reports studies in `+readingWorklist`, keeps scanner QC, dose and ACR accreditation in
  `+modalityQuality`, and follows mammography's MQSA rules in `+breastImaging`.
- A dialysis center (2026-12-13), new row `dialysisCenter`, runs chairs by shift and run sheets in
  `+dialysisTreatments`, keeps water room and machine records in `+dialysisWater`, reports labs and EQRS data in
  `+esrdReporting`, and keeps care plans and transplant referrals in `+dialysisCareTeam`.
- A hearing aid and audiology clinic (2026-12-13), new row `hearingClinic`, tests hearing in `+audiograms`, sells and
  fits aids with their trial periods in `+hearingAidFittings`, and keeps devices, repairs and battery plans in
  `+hearingAidCare`; POS and INV take the counter sales.
- A plasma or blood donation center (2026-12-13), new row `plasmaCenter`, screens and defers donors in
  `+donorScreening`, runs collections and adverse reactions in `+donationFloor`, pays donors on prepaid cards in
  `+donorCompensation`, and labels, stores, tests and ships units in `+plasmaUnits`.
- A small private college (2026-12-13), new row `privateCollege`, keeps records in `+studentRecords`, admits in
  `+collegeAdmissions`, packages and returns Title IV aid in `+financialAidPackaging`, registers students and audits
  degrees in `+courseRegistration`, houses and feeds them in `+campusHousing`, and files IPEDS, Clery and accreditation
  in `+collegeCompliance`; `+fundraising` takes its donors. The intro's scope line now keeps universities out, not small
  colleges.
- A flight school (2026-12-13), new row `flightSchool`, trains to the checkride in `+flightTraining`, books aircraft and
  instructors and bills block time in `+aircraftScheduling`, keeps medicals, TSA approvals and instructor currency in
  `+pilotRecords`, and maintains its fleet in the FBO's `+aircraftShop`.
- A private investigator (2026-12-13), new row `privateInvestigator`, takes cases and retainers in
  `+investigationCases`, logs surveillance and evidence custody in `+surveillanceLogs`, records searches with their
  permissible purpose and writes reports in `+investigatorReports`, and keeps licences and vendor audits in
  `+investigatorLicensing`.
- A locksmith (2026-12-13), new row `locksmith`, quotes lockouts and checks ownership in `+lockoutCalls`, keeps master
  key systems in `+keySystems`, programs car keys in `+autoKeys`, and sends techs in `+dispatch`.
- A professional employer organization (2026-12-13), new row `peoProvider`, signs clients and hires worksite employees
  in `+coEmployment`, runs payroll in `+clientPayroll`, sponsors benefits in `+peoBenefits`, carries workers'
  compensation in `+workersCompPrograms`, bills and funds each payroll in `+peoInvoicing`, and keeps state and CPEO
  filings in `+peoCompliance`. Payroll-only bureaus fit this row or bookkeepingTaxFirm.
- A recycling center and scrap metal yard (2026-12-13), new row `scrapYard`, weighs in `+scaleTickets`, buys from the
  public under scrap metal laws in `+scrapPurchases`, prices by grade in `+scrapPricing`, sells loads to mills in
  `+scrapSales`, and keeps stormwater, redemption and scale records in `+recyclingCompliance`. wasteHauler stays the
  collection business.
- An auction house (2026-12-13), new row `auctionHouse`, takes consignments in `+auctionConsignments`, builds the
  catalogue in `+auctionCatalog`, clerks sale day in `+auctionBidding`, and invoices buyers and settles consignors in
  `+auctionSettlement`.
- A tree service (2026-12-13), new row `treeService`, assesses trees in `+treeAssessments`, plans removals, crane lifts
  and permits in `+treeRemovals`, and sells plant health care programs in `+plantHealthCare`; it shares `+estimating`,
  `+crewCosting` and `+chemicalApplications` with landscaping, whose row has no tree work.
- Not added (2026-12-13): language schools, which tutoringCenter covers (611630 is in its row).
- A dance studio (2026-12-13) enrols and signs waivers in `+registration`, sells recital tickets in `+ticketing`, stages
  recitals and competitions with costumes in `+studioShows`, tracks levels and promotions in `+studentProgress`, bills
  monthly tuition with family discounts in `+studioTuition`, and pays instructors in `+studioStaff` with PEOPLE; BOOK
  takes private lessons and INV the shoes and dancewear sold at the counter.
- A music lesson studio (2026-12-13) shares the studio apps with dance and sports instruction: recitals in
  `+studioShows`, levels and exam grades in `+studentProgress`, tuition in `+studioTuition` and teacher pay in
  `+studioStaff` with PEOPLE; it rents instruments in `+rentals`.
- A sports instruction school (2026-12-13) enrols in `+registration`, holds tournaments and meets in `+studioShows`,
  tests belts and swim levels in `+studentProgress`, bills tuition in `+studioTuition`, and keeps instructor pay,
  lifeguard and CPR certificates and background checks in `+studioStaff` with PEOPLE; BOOK takes private lessons and INV
  the uniforms and gear.
- An online course creator (2026-12-13) sells launches, offers and affiliates in `+courseLaunches`, and runs cohorts,
  live sessions, discussion and coaching calls in `+courseCommunity`.
- A private school (2026-12-13) admits and re-enrols families in `+schoolAdmissions`, bills tuition and awards aid in
  `+schoolTuition`, keeps immunizations and the health office in `+studentHealth`, runs dismissal, after-care and
  lunches in `+schoolDismissal`, and raises gifts in `+fundraising`.
- A child care centre (2026-12-13) keeps tours and waitlists in `+schoolAdmissions`, health records in `+studentHealth`,
  subsidy authorizations and claims in `+childcareSubsidy`, staff training, ratios, drills and inspections in
  `+childcareLicensing`, lesson plans and assessments in `+earlyLearning`, and food program menus and claims in
  `+cacfpMeals`.
- A senior home care agency (2026-12-13) takes in clients in `+homeCareIntake`, bills private pay, long-term care
  insurance, VA and Medicaid in `+homeCareBilling`, pays caregivers with overtime and travel time in `+caregiverPay`,
  and hires and keeps caregivers qualified in `+caregiverCompliance`.
- An assisted living community (2026-12-13) fills apartments in `+seniorLivingSales`, prices care by assessed level in
  `+careLevels`, runs activities, dining and family updates in `+residentLife`, keeps state surveys, drills, grievances
  and memory care risks in `+seniorLivingCompliance`, and keeps staff qualified in `+caregiverCompliance`.
- A junk removal company (2026-12-13) quotes by truck volume in `+junkQuotes`, sends trucks in `+dispatch`, and records
  dump tickets, donations and diversion in `+junkDisposal`, with PEOPLE for crews and ASSET for trucks.
- An alarm company (2026-12-13) sells and installs systems in `+alarmInstalls`, manages recurring monthly revenue,
  renewals and attrition in `+alarmAccounts`, tests fire alarm systems in `+fireInspections`, and keeps its licences in
  LOG.
- A call center (2026-12-13) schedules agents to the forecast in `+agentScheduling`, calls out within do-not-call and
  consent rules in `+outboundCampaigns`, keeps clients' on-call calendars and message confirmations in
  `+onCallSchedules`, and bills minutes per client in SUBS.
- A collection agency (2026-12-13) keeps licences, contact limits and complaints in `+collectionCompliance`, reports to
  the credit bureaus and skip traces in `+creditReporting`, refers accounts for suit in `+legalCollections`, and pays
  collectors in `+collectorCommissions`.
- A document shredding company (2026-12-13) keeps custody scans, on-site jobs and certificates in `+shredCustody`, NAID
  AAA records in `+shredCompliance`, and sells paper bales in `+paperBales` with INV; POS takes walk-in drop-offs and
  PEOPLE its drivers.
- An event planner (2026-12-13) sells packages and contracts in `+plannerProposals`, coordinates vendors in
  `+eventVendors`, keeps mood boards and decor in `+eventDesign` with INV, registers corporate attendees in
  `+registration`, and has assistants in PEOPLE.
- A security guard company (2026-12-13) keeps guard cards, firearm permits and training in `+guardLicensing`, fills open
  shifts and keeps gate logs in `+guardShifts`, bills by the post hour in `+postBilling`, and keeps patrol vehicles in
  ASSET.
- A staffing agency (2026-12-13) onboards temps with I-9, E-Verify and screens in `+tempOnboarding`, and pays and bills
  from approved timesheets in `+tempPayBill`.
- A travel agency (2026-12-13) books groups in `+groupTravel`, operates tours in `+tourDepartures`, keeps passports,
  visas and loyalty numbers in `+travellerProfiles`, and tracks commissions, advisor splits and the trust account in
  `+advisorCommissions`.
- A waste hauler (2026-12-13) runs roll-offs in `+rollOffs`, bills rates, surcharges and pass-through fees in
  `+haulerBilling`, pumps septic tanks and services portable toilets in `+septicPumping`, keeps driver files in
  `+fleetCompliance`, and keeps OSHA records in `+safety`.
- A pool service company (2026-12-13) records readings and doses in `+waterChemistry`, runs weekly routes and
  service reports in `+poolRoutes`, keeps the equipment pad and repairs in `+poolEquipment`, does openings,
  closings and remodels in `+poolSeasons`, keeps health department records in `+commercialPools`, and pays techs
  and trades routes in `+poolTechs` with PEOPLE.
- A pest control company (2026-12-13) sells programs in `+pestPrograms`, inspects, treats and bonds termites in
  `+termiteWork`, runs commercial IPM devices in `+ipmDevices`, does bed bugs, wildlife and fumigation in
  `+specialtyPest`, sells through reps in `+pestSales`, and keeps technician credits, truck stock and mixes in
  `+pestTechs`.
- A cleaning company (2026-12-13) sells home plans in `+cleaningPlans`, checks visits in `+visitQuality`, runs
  commercial contracts in `+janitorialContracts`, pays and places cleaners in `+cleanerPay`, does carpet, window,
  move-out and rental turnover work in `+specialtyCleans`, and keeps supplies, claims and insurance in
  `+cleaningSupplies` with INV.
- A landscaping company (2026-12-13) sells seasonal care in `+maintenanceContracts` with SUBS, designs and prices
  installs in `+designBuild` and `+estimating`, plows and salts in `+snowRemoval`, costs crews and keeps H-2B
  records in `+crewCosting`, services irrigation, plant warranties and trees in `+irrigationCare`, and measures
  properties and serves property managers in `+propertyMeasure`.
- A medical practice (2026-12-13) keeps problems, allergies, medications, immunizations and signed notes in
  `+patientChart`, codes the visit in `+claimsBilling`, prescribes in `+prescribing` (EPCS, PDMP), orders and refers
  in `+ordersReferrals`, closes care gaps and reports MIPS in `+careQuality`, sees patients by video in
  `+telehealth`, and keeps its HIPAA records and provider credentialing in `+practiceCompliance`.
- A dental practice (2026-12-12) charts and plans in `+dentalChart` (tooth and perio charts, phased treatment plans,
  case acceptance, imaging, lab cases), sends predeterminations and gives cost estimates in `+claimsBilling`, sells
  an in-house membership plan in SUBS, and keeps its recall list in BOOK (the `recall` trait). The orthodontist adds
  `+orthoTreatment` (contracts, appliances, adjustments); the optometrist's exam and optical orders are `+eyeCare`.
- Placed elsewhere: pharmacy (456110, 62,507 establishments, sector 44-45; P4 with DEA and state board rules) belongs to
  the retail sector's catalog and would reuse +patientChart and +claimsBilling; summer camps are 721214 (sector 72) and
  would reuse +childCare and +classes; veterinarians are 541940 (sector 54); remediation (562910, 8,979) fits the
  contractor business with LOG; translation (541930) is sector 54.
- Left out: alarm monitoring alone (561621, 11,162; `alarmCompany` covers monitored installs), group homes for
  developmental disabilities (623210, 24,640; P4, would reuse +residentCare), podiatry (621391, 6,618) and dietitians
  (in 621399; would reuse +patientChart), education consultants (611710, 32,250; CRM WORK DOCS). Locksmiths, collection
  agencies, private investigators and acupuncture, once left out here, now have rows.
- Merged rows: tutoring includes test prep and language schools; childCare includes after-school programs; therapyPractice
  includes speech therapy; vocationalSchool includes coding bootcamps and cosmetology schools; cleaningService includes
  carpet and window cleaning; wasteHauler includes septic and portable toilets.
- The cleaning variant of the general contractor in [businesses.md](businesses.md) is cleaningService here; doctorOffice
  and dentalOffice match the doctor's office and its dental variant there.
- FIELD carries `business.fieldService` (serviceLocation, recurringPlan, visit, crew, route); seven rows here need it
  (cleaning, landscaping, pest, pool, junk, plus homeCare and routeService build on it).
- `business.appointment` and `common.consent` recur across nearly every row in 61 and 62; `common.compliance`
  credential recurs in every licensed trade (applicators, guards, drivers, caregivers, clinicians, teachers).
- `industry.education.student` covers children in childCare and pupils in lessons; whether a child in daycare is a
  `student` or needs a person role is open. A minors flag ("Regulated data") applies to every row in 61 and to childCare.
- Several health rows (chiropractor, medSpa, assistedLiving, seniorHomeCare) are HIPAA covered entities only if they bill
  electronically; state health privacy laws apply regardless. The level is kept at P4 for all but private-pay
  seniorHomeCare; a later merge may move cash-only practices to P2 (unverified, needs legal review).
- QCEW counts for 624120 include private households that employ caregivers under consumer-directed Medicaid programs,
  so the figure overstates agencies by an unknown factor. Counts for 561790, 561990, 611699 and 812199 cover broader
  industries than the business named.
- Ordered-map keys: tooth numbers, bed numbers, room numbers and route stop sequences are integer-like and must be values,
  never keys.

## Sources
- VantaInsights, 561621 and 561440 pages citing Census County Business Patterns 2023 (secondary), fetched 2026-12-12.
- VantaInsights, 561910 page citing Census County Business Patterns 2023 (secondary, for `contractPackager` only), fetched
  2026-12-12: https://vantainsights.com/industry/561910.md
- BLS QCEW open data API, 2024 annual averages by industry, US private: `https://data.bls.gov/cew/data/api/2024/a/industry/<naics>.csv` (queried 2026-12-12 for every code above).
- HIPAA and 42 CFR Part 2: [compliance.md](compliance.md); <https://www.ecfr.gov/current/title-42/chapter-I/subchapter-A/part-2>.
- FERPA: <https://studentprivacy.ed.gov/ferpa>. COPPA: [compliance.md](compliance.md).
- Home health OASIS: <https://www.cms.gov/medicare/quality/home-health/oasis-data-sets>; hospice conditions of
  participation: <https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-B/part-418>; nursing home MDS:
  <https://www.cms.gov/medicare/quality/nursing-home-improvement/resident-assessment-instrument-manual>.
- Electronic visit verification (21st Century Cures Act): Medicaid.gov EVV guidance (page refused automated access; not
  re-read here).
- Ambulance: <https://nemsis.org/>, <https://www.cms.gov/medicare/payment/fee-schedules/ambulance>.
- Child care: CACFP <https://www.fns.usda.gov/cacfp>; Office of Child Care (CCDBG background checks)
  <https://www.acf.hhs.gov/occ>.
- Food banks: TEFAP <https://www.fns.usda.gov/tefap>.
- Shelters: HMIS data and technical standards, 69 FR 45888
  <https://www.federalregister.gov/documents/2004/07/30/04-17097/homeless-management-information-systems-hmis-data-and-technical-standards-final-notice>;
  comparable databases for victim service providers (HUD manual, cited by
  <https://discover.pbc.gov/communityservices/financiallyassisted/PDF/2024/FY-2024-HMIS-Comparable-Database-Manual.pdf>).
- Pesticide applicators: 40 CFR 171 <https://www.ecfr.gov/current/title-40/chapter-I/subchapter-E/part-171/subpart-B>,
  2017 final rule <https://www.federalregister.gov/documents/2017/01/04/2016-30332/pesticides-certification-of-pesticide-applicators>.
- Security guard licensing (California example): <https://www.bsis.ca.gov/>.
- Seller of travel (California example): <https://oag.ca.gov/travel>.
- Document destruction certification (NAID AAA): <https://isigmaonline.org/certifications/>.
- Library parts named: `statenet/seed/4/model/`, `statenet/seed/4/component/`, `statenet/seed/4/bundle/`.
