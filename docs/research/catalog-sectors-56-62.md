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
tutoring, cleaning and courses. Hospitals, colleges and other enterprise-scale businesses are out of scope.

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
| tutoringCenter | tutoring, test prep and language school | 611691, 611630 | sole, LLC, franchise | FIN CRM BOOK SUBS MAIL +lessons +classes | `business.subscription`, `industry.education.student`, `industry.education.grade`, `business.customerRelationship` | lessonSeries, lessonPack, progressNote, assessment | P1: minors, COPPA when children log in | 11,451 + 2,074 | 1 |
| drivingSchool | driving school | 611692 | sole, LLC | FIN CRM BOOK ASSET DOCS LOG +lessons +courses | `industry.education.student`, `common.asset`, `business.subscription`, `common.agreement` | lessonSeries, vehicle, permit record, behind-the-wheel log, DMV certificate | P1: learner permit numbers, state DMV and education department licensing | 2,781 | 2 |
| musicLessons | music, art and private lesson studio | 611610 | sole, LLC | FIN CRM BOOK SUBS POS MAIL PEOPLE +lessons +studioShows +studentProgress +studioTuition +studioStaff +rentals | `business.subscription`, `common.event`, `industry.education.student`, `business.payment` | lessonSeries, makeupCredit, lessonPack, recital | P1: minors | 16,080 (611610, fine arts schools incl. dance) | 1 |
| danceStudio | dance studio | 611610 | sole, LLC | FIN CRM SUBS POS DOCS MAIL PEOPLE BOOK INV +classes +registration +ticketing +studioShows +studentProgress +studioTuition +studioStaff | `business.subscription`, `common.event`, `industry.education.course`, `industry.education.enrolment` | classSession, classPack, checkIn, waiver, costume order, recital | P1: minors, waivers | in 611610 above | 1 |
| sportsInstruction | martial arts, swim and sports instruction | 611620 | sole, LLC, franchise | FIN CRM SUBS POS DOCS MAIL PEOPLE BOOK INV +classes +registration +studioShows +studentProgress +studioTuition +studioStaff | `business.subscription`, `industry.education.enrolment`, `industry.education.grade`, `common.membership` | classSession, checkIn, waiver, rank/level promotion | P1: minors, waivers, autorenewal law | 21,468 | 1 |
| vocationalSchool | coding bootcamp, trade, cosmetology or computer training school | 611519, 611420, 611511 | LLC, corp, nonprofit | FIN CRM PEOPLE SUBS DOCS MAIL +studentRecords +courses | `industry.education.*` (all four), `business.subscription`, `common.agreement` | application, clockHours, tuitionPlan, placement outcome, certificate | P2: SSNs, FERPA with Title IV aid, state postsecondary authorization | 6,782 + 4,322 + 2,000 | 2 |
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
| medicalLab | clinical and reference laboratory | 621511 | LLC, corp | FIN CRM PEOPLE INV LOG DOCS +clinicalLab +claimsBilling | `industry.healthcare.patient`, `industry.healthcare.claim`, `science.sample`, `science.assay`, `science.instrument` | testOrder, specimen, result, qcRun, correctedReport | P4 (and P3): CLIA, CAP, HIPAA | 21,784 | 3 |
| ambulance | ambulance and medical transport | 621910 | LLC, nonprofit, municipal | FIN PEOPLE ASSET LOG FIELD +emsRun +claimsBilling | `industry.healthcare.patient`, `industry.healthcare.encounter`, `common.asset`, `industry.travel.carrier` | run, patientCareReport (NEMSIS), crew credential, vehicle check, physician certification statement | P4: HIPAA, NEMSIS state reporting, Medicare ambulance fee schedule | 5,820 | 3 |
| homeHealth | home health agency | 621610 | LLC, nonprofit | FIN PEOPLE FIELD LOG DOCS +homeCare +patientChart +claimsBilling | `industry.healthcare.*`, `business.humanResources`, `business.payroll` | visit with EVV, OASIS assessment, plan of care (485), episode | P4: HIPAA, Medicare CoPs, OASIS, EVV | 51,628 (incl. home hospice) | 3 |
| hospice | hospice | 621610, 623110 | nonprofit, LLC | FIN PEOPLE FIELD LOG DOCS +homeCare +patientChart +claimsBilling +volunteers | `industry.healthcare.*`, `business.fundraising` | benefit period, interdisciplinary team meeting, bereavement contact, level of care | P4: HIPAA, Medicare hospice CoPs (42 CFR 418) | in 621610 (Medicare hospice count unverified) | 3 |
| assistedLiving | assisted living and memory care | 623312 | LLC, nonprofit | FIN CRM PEOPLE INV LOG DOCS +residentCare +caregiverCompliance +seniorLivingSales +careLevels +residentLife +seniorLivingCompliance | `industry.healthcare.patient`, `industry.healthcare.carePlan`, `industry.realEstate.lease`, `industry.hospitality.room` | resident, bed, admission, medicationAdministration (eMAR), ADL record, incident, service level charge | P4: state licensing, health records (HIPAA where billing electronically, unverified) | 21,802 | 3 |
| nursingHome | skilled nursing facility | 623110 | LLC, nonprofit, corp | FIN PEOPLE INV LOG DOCS +residentCare +patientChart +claimsBilling | `industry.healthcare.*`, `industry.hospitality.room` | MDS assessment, eMAR, bed, census, staffing ratio | P4: HIPAA, CMS requirements, MDS, PBJ staffing reports | 20,113 | 3 |
| medSpa | medical spa | 812199, 621111 | LLC, PC (state corporate practice rules) | FIN CRM BOOK POS INV SUBS DOCS +patientChart | `business.subscription`, `industry.retail.pointOfSale`, `business.inventory`, `industry.healthcare.patient` | treatment record, before/after photo, injectable lot, good-faith exam, appointment | P4: medical board supervision, health data (state law; HIPAA if billing insurance) | 31,986 (812199; med spa share unverified) | 3 |
| seniorHomeCare | non-medical senior home care | 624120 | sole, LLC, franchise | FIN CRM PEOPLE FIELD DOCS LOG +homeCare +homeCareIntake +homeCareBilling +caregiverPay +caregiverCompliance | `business.humanResources`, `business.payroll`, `industry.healthcare.carePlan`, `common.place` | visit with EVV, care task, caregiver match, credential | P2 private pay; P4 when billing Medicaid (EVV, HIPAA) | 1,019,682 (624120; inflated by households in consumer-directed programs, agency count unverified) | 2 |
| adultDayCare | adult day services center | 624120 | nonprofit, LLC | FIN CRM PEOPLE LOG DOCS +residentCare +caseManagement | `industry.healthcare.carePlan`, `industry.education.enrolment` (attendance pattern), `business.invoice` | participant attendance, transport run, medication record, Medicaid waiver authorization | P4: Medicaid waivers, health records, state licensing | in 624120 (count unverified) | 3 |
| foodBank | food bank and food pantry | 624210 | nonprofit | FIN INV CRM DOCS MAIL +foodDistribution +volunteers +fundraising | `business.inventory`, `business.fundraising`, `business.accounting` (fund), `common.party` | donationReceipt by weight, partnerAgency, agencyOrder, clientVisit, TEFAP record | P1: client records, USDA TEFAP rules | 4,113 | 2 |
| homelessShelter | homeless and domestic violence shelter | 624221 | nonprofit | FIN PEOPLE DOCS LOG +caseManagement +volunteers +fundraising | `industry.publicSector.caseManagement`, `industry.healthcare.carePlan`, `business.fundraising`, `common.place` | bed, stay, intake assessment, HMIS export, grant | P2: HUD HMIS privacy standards, VAWA confidentiality (comparable database for DV) | 4,279 | 2 |
| socialServices | family and individual social services nonprofit | 624190, 624110 | nonprofit | FIN PEOPLE DOCS MAIL +caseManagement +volunteers +fundraising | `industry.publicSector.caseManagement`, `industry.healthcare.carePlan`, `business.fundraising`, `business.budget` | intake, eligibility, referral, service record, outcome, grant | P2: special-category data, minors; P4 if clinical services or Part 2 | 44,932 + 14,156 | 2 |

## Industry apps

### +patientChart
The clinical record of a practice: registration, problems, allergies, medications, immunizations, vitals, visit notes,
orders, results and care plans; a specialty's own charting is its own app (`+dentalChart`, `+eyeCare`). Users: doctorOffice, dentalOffice, orthodontist, optometrist, chiropractor, therapyPractice,
mentalHealthPractice, substanceUseTreatment, urgentCare, homeHealth, hospice, nursingHome, medSpa.
- patient list — list report — has: industry.healthcare.patient.patientList
- patient chart — object page — has: industry.healthcare.patient.patientChart
- patient banner — card — has: industry.healthcare.patient.patientBannerCard
- history timeline — activity view — has: industry.healthcare.patient.patientHistory
- registration — create and edit form — pattern: wizard
- problem list — list report — pattern: list report
- allergies — list report — pattern: list report
- medication list — list report — pattern: list report
- immunizations and registry reporting — list report — pattern: list report — for: vaccinates
- note templates by visit type — settings — pattern: settings
- sign a note, and addenda — wizard — missing
- clinic day — calendar — has: industry.healthcare.encounter.clinicCalendar
- visit note — transaction entry — has: industry.healthcare.encounter.encounterDetail
- encounter list — list report — has: industry.healthcare.encounter.encounterList
- care plan — object page — has: industry.healthcare.carePlan.carePlanDetail
- vitals trend — analytical list — has: personal.health.vitalsChart (a lens from `vitalSignEntry` needed)
- results inbox — worklist — pattern: worklist
Models: existing `industry.healthcare.patient.patient`, `relatedPerson`, `industry.healthcare.encounter.encounter`,
`practitionerRole`, `vitalSignEntry`, `industry.healthcare.carePlan.carePlan`, `goal`, `activity`; missing
`industry.healthcare.clinical` (condition, allergyIntolerance, medicationRequest, immunization, serviceRequest,
diagnosticReport, observation, clinicalNote, psychotherapyNote), `common.consent` (with a Part 2 purpose).

### +claimsBilling
Charge capture to cash: charges with codes, claims, eligibility, clearinghouse hand-off, remittance posting, denials,
patient statements. Users: doctorOffice, dentalOffice, orthodontist, optometrist, chiropractor, therapyPractice,
mentalHealthPractice, substanceUseTreatment, urgentCare, medicalLab, ambulance, homeHealth, hospice, nursingHome.
- claims overview — overview — has: industry.healthcare.claim.claimsOverview
- claim list — list report — has: industry.healthcare.claim.claimList
- claim — object page — has: industry.healthcare.claim.claimDetail
- code the visit (E/M level, ICD-10, CPT) — transaction entry — missing
- charge entry — transaction entry — pattern: transaction entry
- eligibility check — create and edit form — missing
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
dentalOffice, orthodontist, optometrist, chiropractor, therapyPractice, mentalHealthPractice, urgentCare.
- portal home — overview — has: personal.health.dashboard
- book a visit — booking — has: universal.screen.booking
- intake forms — wizard — has: universal.composed.wizard
- messages — activity view — has: common.communication.threadView
- results — list report — has: personal.health.labResults
- pay a statement — checkout — pattern: checkout
Models: existing `common.communication.thread`, `message`, `business.payment.payment`; missing `business.appointment`,
`common.consent`, intake form response.

### +prescribing
Prescriptions and the medication record: new prescriptions sent electronically, controlled substances under EPCS with
two-factor signing, the state PDMP check, refill and renewal requests, and drug and allergy interaction alerts. Users:
doctorOffice, urgentCare, mentalHealthPractice, substanceUseTreatment, dentalOffice, optometrist.
- prescribe — transaction entry — missing
- sign a controlled substance prescription (EPCS) — wizard — missing
- PDMP check — create and edit form — pattern: create and edit form
- refill and renewal requests — worklist — has: `universal.rule.approvalInbox`
- interaction alerts — worklist — pattern: worklist
- prescriptions sent and their status — list report — pattern: list report

Models: `industry.healthcare.patient.patient`; missing *medicationRequest*, *allergyIntolerance*, *refillRequest*,
*pdmpCheck*, *interactionAlert*.

### +ordersReferrals
Orders out and back: lab and imaging orders, open orders until their results arrive, referrals to specialists
tracked until the consult note returns, and referrals received. Users: doctorOffice, urgentCare, optometrist,
chiropractor, therapyPractice.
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
- care plans — list report — has: `industry.healthcare.carePlan.carePlanList`
- care activities — kanban — has: `industry.healthcare.carePlan.activityBoard`
- chronic care management minutes by patient and month — transaction entry — pattern: transaction entry
- quality measures (MIPS) — analytical list — pattern: analytical list

Models: `industry.healthcare.carePlan` (carePlan, goal, activity); missing *careGap*, *registry*, *ccmTimeEntry*,
*qualityMeasure*.

### +telehealth
Visits by video: the virtual waiting room, the video visit beside the note, telehealth consent and where the patient
was for the visit. Users: doctorOffice, urgentCare, mentalHealthPractice, substanceUseTreatment, therapyPractice.
- virtual waiting room — worklist — pattern: worklist
- video visit — object page — missing
- telehealth consent — document view — has: `common.agreement.signaturePanel`
- telehealth visits — list report — pattern: list report

Models: `industry.healthcare.encounter.encounter`; missing *videoSession*, *telehealthConsent*.

### +practiceCompliance
A practice's HIPAA and payer duties: who opened which chart, patient requests for their records, business associate
agreements, breaches and privacy incidents, and each provider's licences, credentialing and payer enrollment. Users:
doctorOffice, dentalOffice, orthodontist, optometrist, chiropractor, therapyPractice, mentalHealthPractice,
substanceUseTreatment, urgentCare.
- chart access audit — list report — missing
- records requests (right of access) — worklist — pattern: worklist
- business associate agreements — list report — has: `common.agreement.agreementsList`
- breaches and privacy incidents — list report — pattern: list report
- providers — list report — has: `industry.healthcare.encounter.practitionerList`
- credentialing and payer enrollment (CAQH, revalidation) — worklist — pattern: worklist

Models: `industry.healthcare.encounter.practitionerRole`, `common.agreement`; missing *accessAuditEntry*,
*recordsRequest*, *privacyIncident*, *payerEnrollment*.

### +dentalChart
The dental record and the work it plans: the tooth chart and perio chart, a phased treatment plan with a fee per
procedure, the plan presented and signed, the X-rays and photos, and the lab cases that go out for crowns, bridges,
dentures and aligners and come back for a seating visit. Users: dentalOffice, orthodontist.
- tooth chart (conditions and work by tooth and surface) — document view — missing
- perio chart (pocket depths, bleeding, recession) — transaction entry — missing
- treatment plan (phases, procedures by CDT code, fees) — object page — pattern: object page
- case presentation and acceptance — wizard — pattern: wizard
- X-rays and intraoral photos — gallery — missing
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
- visit schedule — calendar — has: industry.professionalServices.utilization.staffingTimeline
- today's visits (caregiver) — mobile task — pattern: mobile task
- visit map — map — has: business.shipment.deliveryMap
- care plan — object page — has: industry.healthcare.carePlan.carePlanDetail
- care tasks — kanban — has: industry.healthcare.carePlan.activityBoard
- EVV exceptions — worklist — pattern: worklist
- OASIS assessment (home health) — wizard — missing
Models: existing `industry.healthcare.carePlan.*`, `business.humanResources.employee`, `business.workEffort.timeEntry`;
missing visit with EVV fields (location, method, exception), careTask, caregiverMatch, oasisAssessment, episode,
benefitPeriod, idtMeeting (hospice).

### +residentCare
Care in a facility or day center: census, beds and admissions, medication administration (eMAR), activities of daily
living, incidents, assessments, service-level charges. Users: assistedLiving, nursingHome, substanceUseTreatment
(residential), adultDayCare (participants and daily attendance instead of beds).
- census and beds — kanban — has: industry.hospitality.room.housekeepingBoard (a bed board variant: missing)
- resident list — list report — has: industry.healthcare.patient.patientList
- resident — object page — has: industry.healthcare.patient.patientChart
- medication pass (eMAR) — mobile task — missing
- ADL charting — mobile task — pattern: mobile task
- incidents — list report — pattern: list report
- daily attendance (adult day) — task list — has: industry.education.enrolment.takeAttendance
- MDS assessment (nursing home) — wizard — missing
- monthly charges — transaction entry — has: industry.hospitality.stay.folio
Models: existing `industry.healthcare.patient.patient`, `industry.healthcare.carePlan.*`, `industry.hospitality.room.room`,
`industry.hospitality.stay.folioCharge`; missing resident (or a patient role), bed, admission, discharge,
medicationAdministration, adlRecord, incident (common.compliance), mdsAssessment, serviceLevel.

### +clinicalLab
Specimen to report: orders from clients, accessioning, specimen tracking, results by instrument, QC, reports and
corrected reports. Users: medicalLab (the research lab's `bench` app is its research counterpart).
- order intake — transaction entry — pattern: transaction entry
- accessioning — mobile task — missing
- specimen tracking — list report — pattern: list report
- result entry and review — worklist — pattern: worklist
- QC chart — analytical list — has: industry.manufacturing.qualityInspection.controlChart
- report — document view — has: universal.docs.report
Models: existing `science.sample.*`, `science.assay.*`, `science.instrument.*`, `industry.healthcare.patient.patient`;
missing testOrder, specimen (clinical), result, qcRun, labReport with corrections kept.

### +emsRun
An ambulance run from call to claim: dispatch, crew and unit, patient care report in NEMSIS form, signatures,
physician certification statement, hand-off to billing. Users: ambulance.
- dispatch board — kanban — has: business.shipment.dispatchBoard
- units — map — has: industry.travel.carrier.fleetBoard
- patient care report — transaction entry — missing
- vehicle check — task list — pattern: task list
- run list — list report — pattern: list report
Models: existing `common.asset.asset`, `industry.travel.carrier.vehicle`, `industry.healthcare.encounter.encounter`;
missing run, patientCareReport, crewAssignment, pcs.

### +routeService
Recurring stops on fixed routes: containers placed at customer sites, stop-level service confirmation with photo,
missed-stop handling, weight tickets, disposal or destruction records, certificates. Differs from FIELD, which books
visits; here the route is the unit of work. Users: wasteHauler, documentShredding.
- route map — map — has: industry.travel.route.routeMap
- driver's route — mobile task — pattern: mobile task
- dispatch — kanban — has: business.shipment.dispatchBoard
- containers — list report — has: common.asset.register
- missed stops — worklist — pattern: worklist
- certificate of destruction — document view — has: universal.docs.letter
Models: existing `common.asset.asset`, `assetEvent`, `industry.travel.route.route`, `business.subscription.subscription`,
`common.place.place`; missing container (asset subtype), stop, serviceEvent, weightTicket, disposalSite,
chainOfCustody, certificateOfDestruction.

### +chemicalApplications
Records of each pesticide, fertilizer or pool chemical applied: product and its EPA registration number, rate, area,
target, weather, applicator and licence, re-entry interval, customer notice. Users: pestControl, landscaping, poolService, `customAgServices`.
- application log — list report — pattern: list report
- record application — mobile task — pattern: mobile task
- product labels — list report — has: business.product.productList
- applicator licences — list report — has: industry.publicSector.license.licenseList
- state use report — report — pattern: report
Models: existing `business.product.product`, `business.inventory.movement`, `common.place.place`; missing
chemicalApplication, credential (common.compliance), waterReading (common.compliance reading).

### +guardTour
Posts and patrols: sites with post orders, guard shifts, checkpoint scans on tours, daily activity and incident reports
sent to clients. Users: securityGuard.
- post schedule — calendar — has: business.humanResources.leaveCalendar (a shift scheduler: pattern: calendar)
- guard's shift — mobile task — pattern: mobile task
- sites — map — has: common.place.placeMap
- post orders — document view — has: common.document.reader
- incident report — create and edit form — has: universal.collection.form
- client report — report — pattern: report
Models: existing `common.place.place`, `common.document.document`, `business.humanResources.employee`; missing post,
postOrder, checkpoint, tourScan, dailyActivityReport, incidentReport, shift.

### +staffing
Job orders from clients filled by candidates: sourcing, submissions, placements, weekly timesheets, bill and pay rates,
client invoicing. Users: staffingAgency.
- job orders — list report — pattern: list report
- candidate pipeline — kanban — has: business.customerRelationship.pipelineBoard
- candidate — object page — has: common.party.personProfile
- placements — gantt — has: industry.professionalServices.utilization.staffingTimeline
- timesheets — transaction entry — has: business.workEffort.timesheet
- rates — list report — has: industry.professionalServices.rateCard.rateCardEditor
Models: existing `industry.professionalServices.utilization.staffingAssignment`, `rateCard`, `roleRate`,
`business.humanResources.partySkill`, `business.workEffort.timeEntry`; missing jobOrder, candidate, submission,
placement, backgroundCheck (with FCRA consent).

### +contactCenter
Calls handled for clients: client accounts with scripts, call queue, dispositions, messages taken and relayed, QA scoring,
billing by minute or call. Users: callCenter.
- live queue — worklist — has: business.support.caseQueue
- call screen — transaction entry — pattern: transaction entry
- scripts — document view — has: common.document.reader
- service levels — overview — has: business.support.slaDashboard
- QA review — worklist — has: business.humanResources.reviewForm
Models: existing `business.support.supportCase`, `caseUpdate`, `common.communication.message`; missing callRecord,
clientAccount, script, disposition, qaScore, usage per client (`business.subscription.usageRecord` fits).

### +travelBooking
Trips sold to travellers: quotes, itineraries across suppliers, payments and final balances, supplier commissions,
travel documents. Users: travelAgency.
- trips — list report — has: industry.travel.reservation.bookingList
- trip — object page — has: industry.travel.reservation.trip
- book — wizard — has: industry.travel.reservation.bookTrip
- trip board — kanban — has: industry.travel.reservation.bookingBoard
- fare compare — analytical list — has: industry.travel.fare.fareCompare
- commissions — reconciliation — pattern: reconciliation
- itinerary — document view — has: universal.docs.report
Models: existing `industry.travel.reservation.*` (booking, passenger, segment), `industry.travel.fare.*`; missing
supplierBooking (hotel, cruise, tour), commission, travellerDocument (passport sensitive).

### +eventPlanning
Events for clients: timeline, vendors, budget, guest list and RSVPs, seating, run of show. Users: eventPlanner.
- events — calendar — has: common.event.eventCalendar
- event — object page — has: common.event.eventSummaryCard
- checklist — gantt — has: business.workEffort.gantt
- budget — transaction entry — has: business.budget.budgetGrid
- guests and RSVPs — list report — has: common.event.rsvpCard
- seating — canvas — has: common.place.floorPlan
- run of show — document view — has: common.event.agenda
Models: existing `common.event.event`, `participation`, `business.budget.*`, `business.procurement.supplier`; missing
vendorBooking, runOfShowItem, seatingTable.

### +studentRecords
A school's records: admissions, enrolment, classes, attendance, grades, report cards, transcripts, guardians. Users:
privateSchool, vocationalSchool.
- admissions — kanban — has: industry.education.enrolment.enrolmentBoard
- students — list report — has: industry.education.student.studentList
- student — object page — has: industry.education.student.studentProfile
- homerooms — card list — has: industry.education.student.homeroomCards
- course catalog — list report — has: industry.education.course.courseCatalog
- schedule — calendar — has: industry.education.course.weeklySchedule
- roster — list report — has: industry.education.enrolment.roster
- take attendance — mobile task — has: industry.education.enrolment.takeAttendance
- gradebook — transaction entry — has: industry.education.grade.gradebook
- transcript — document view — has: industry.education.grade.transcript
- report card — document view — missing
Models: existing `industry.education.student.*`, `course.*`, `enrolment.*`, `grade.*`; missing application, reportCard,
immunizationRecord, clockHours (vocational), tuitionPlan.

### +lessons
Private and small-group lessons: recurring lesson slots per teacher, makeups and credits, lesson packs, progress notes,
recitals. Users: tutoringCenter, drivingSchool, musicLessons.
- teacher schedule — calendar — has: industry.education.course.weeklySchedule
- book or reschedule — booking — has: universal.screen.booking
- students — list report — has: industry.education.student.studentList
- progress notes — activity view — has: universal.note.notesThread
- lesson packs and credits — list report — has: business.subscription.subscriptionsList
- recital — object page — has: common.event.eventSummaryCard
Models: existing `industry.education.student.student`, `guardian`, `business.subscription.*`, `common.event.event`;
missing lessonSeries, makeupCredit, lessonPack, progressNote; `business.appointment`.

### +courses
Self-paced and cohort courses: modules and lessons, progress, quizzes, certificates, drip schedule. Users: onlineCourse,
vocationalSchool, drivingSchool (classroom hours).
- course catalog — card list — has: industry.education.course.courseCatalog
- course outline — hierarchy view — has: common.document.outline
- lesson player — document view — has: common.media.player
- quiz — wizard — has: universal.composed.wizard
- learner progress — analytical list — has: industry.education.grade.resultsChart
- certificate — document view — has: universal.docs.letter
Models: existing `industry.education.course.course`, `industry.education.grade.assignment`, `grade`,
`common.media.mediaItem`; missing module, lesson, lessonProgress, quiz, certificate.

### +childCare
A child care center or home daycare: check-in and out with authorized pickup, ratios by room, daily reports to parents,
meals for CACFP, immunization and allergy records, subsidy authorizations and tuition billing. Users: childCare (daycare,
preschool, after-school).
- sign in and out — mobile task — missing (signature and pickup check)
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
- cases — list report — has: industry.publicSector.caseManagement.caseList
- case — object page — has: industry.publicSector.caseManagement.caseDetail
- caseload — kanban — has: industry.publicSector.caseManagement.caseBoard
- case plan — object page — has: industry.healthcare.carePlan.carePlanDetail
- bed board (shelter) — kanban — missing
- funder report and HMIS export — report — pattern: report
Models: existing `industry.publicSector.caseManagement.case`, `caseActivity`, `industry.healthcare.carePlan.*`;
missing intakeAssessment, eligibility, referral, serviceRecord, outcome, bed, stay, grant, hmisExport.

### +foodDistribution
A food bank's flow: donations received by weight, warehouse stock, partner agency orders, distributions, client visits
for TEFAP. Users: foodBank.
- receiving — transaction entry — pattern: transaction entry
- stock — list report — has: business.inventory.stockList
- agency orders — kanban — has: business.order.ordersBoard
- pick and pack — task list — has: business.shipment.pickPackList
- client visit — mobile task — pattern: mobile task
- pounds distributed — analytical list — pattern: analytical list
Models: existing `business.inventory.*`, `business.order.order`, `business.procurement.supplier`; missing
donationReceipt (in-kind by weight), partnerAgency, agencyOrder, clientVisit, tefapRecord.

### +kitting
Runs a contract packager's jobs: each client's kits and their bills of materials, the client's materials on hand,
pack jobs on the lines, labour against standards and the per-unit charges billed. Users: `contractPackager`.
- clients — list report — missing
- kit bills of materials — master-detail — has: `business.product.billOfMaterials`
- client materials — list report — has: `business.inventory.stockList`
- pack jobs — kanban — has: `industry.manufacturing.productionRun.runBoard`
- labour against standard — analytical list — missing
- unit charges — list report — missing

Models: `business.product`, `business.inventory`, `manufacturing.productionRun`; missing client, clientMaterial,
kitBom, packJob, unitCharge, labourStandard.

### +alarmMonitoring
Monitors alarm systems: monitored accounts with zones and call lists, the signal queue, calls to the owner and dispatch to police or fire, false-alarm permits and monitoring contracts. Users: `alarmCompany`.
- signal queue — worklist — missing
- account page — object page — pattern: objectPage
- zones and devices — list report — has: `common.asset.register`
- call lists — list report — missing
- monitored sites — map — has: `common.place.placeMap`
- alarm permits — list report — has: `industry.publicSector.license.licenseList`
- monitoring contracts — list report — has: `business.subscription.subscriptionsList`

Models: `business.subscription`, `common.asset`, `common.place`; missing monitoredAccount, zone, signal, dispatchCall,
alarmPermit, callList.

### +debtCollection
Works a collection agency's placements: accounts placed by each creditor, contact attempts within the allowed limits, disputes and validation notices, payment plans and remittances to creditors. Users: `collectionAgency`.
- placements — import — missing
- accounts to work — worklist — missing
- account page — object page — pattern: objectPage
- disputes and validation — kanban — missing
- payment plans — list report — missing
- remittances by creditor — report — missing

Models: `business.customerRelationship`, `business.payment`, `common.agreement`; missing placement, debtorAccount,
contactAttempt, dispute, paymentPlan, remittance.

### +maintenanceContracts
Seasonal care sold by contract: the visits a contract includes, billing in equal months or per visit, routes of
properties by crew and day, weeks skipped for weather, and renewals for the next season. Users: `landscaping`.
- seasonal contracts and their visits — list report — pattern: list report
- contract — object page — pattern: object page
- routes by crew and day — map — has: `business.shipment.deliveryMap`
- skip a week for weather — worklist — pattern: worklist
- equal-month or per-visit billing — report — pattern: report
- renewals for next season — worklist — pattern: worklist

Models: `business.subscription`, `common.agreement`; missing *seasonalContract*, *contractVisit*, *routeDay*,
*weatherSkip*.

### +designBuild
Installs from design to handover: a site plan with a plant list, a proposal with good, better and best options, and
install phases. Takeoffs and estimate lines are in `+estimating`. Users: `landscaping`, `gardenCenter`.
- site plan — drawing — missing
- plant list — list report — pattern: list report
- proposal with options — document view — pattern: document view
- install phases — gantt — has: `industry.manufacturing.productionRun.runSchedule` (as a start)

Models: `common.document`, `business.pricing.priceQuote`; missing *sitePlan*, *plantListLine*, *proposalOption*,
*installPhase*.

### +snowRemoval
Winter work: snow events with the depth that triggers callouts, site priority lists, billing per push, inch or
season, salt and ice melt by site, and time-stamped photos kept as evidence. Users: `landscaping`.
- snow events and callouts — list report — pattern: list report
- site priority list — list report — pattern: list report
- service with time-stamped photos — mobile task — missing
- salt and ice melt by site — report — pattern: report
- snow billing (push, inch, season) — report — pattern: report

Models: missing *snowEvent*, *snowSite*, *snowService*, *saltUsage*, *snowRate*.

### +crewCosting
What each property costs to keep: budgeted against actual hours per property and visit, the daily crew sheet with
equipment and truck loadouts, and H-2B seasonal worker petitions, dates and housing. Users: `landscaping`.
- budget against actual hours by property — analytical list — missing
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
- tree inventory — map — missing
- tree removal permits — list report — pattern: list report

Models: `common.asset`, `common.place`; missing *irrigationSystem*, *irrigationZone*, *backflowTest*,
*plantWarranty*, *tree*, *treePermit*.

### +propertyMeasure
Properties priced from their measurements: turf area, bed area and edging length on a map, multi-site accounts for
property managers and HOAs, enhancement proposals from site walks, and customer approvals in a portal. Users:
`landscaping`.
- measure a property on a map — map — missing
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
- home access notes (keys, codes, pets) — object page — missing

Models: `common.place`, `business.subscription`; missing *homeQuote*, *recurringPlan*, *visitSkip*, *homeAccess*
(sensitive).

### +visitQuality
Each visit checked: room-by-room checklists, before and after photos, supervisor inspections with scores, re-clean
requests and customer ratings. Users: `cleaningService`.
- room-by-room checklist — mobile task — missing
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
- bid from production rates — transaction entry — missing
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
- availability and client matching — calendar — missing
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
- vacation rental turnovers from the host's calendar — calendar — missing
- turnover damage reports and linens — mobile task — pattern: mobile task

Models: missing *carpetJob*, *windowJob*, *calendarFeed*, *turnover*, *damageReport*, *linenCount*.

### +cleaningSupplies
Supplies and risk: supply kits per cleaner, chemical safety data sheets, breakage and damage claims from clients, and
certificates of insurance sent to commercial clients. Users: `cleaningService`.
- supply kits by cleaner — list report — pattern: list report
- safety data sheets — library — has: `common.document.library`
- breakage and damage claims — worklist — pattern: worklist
- certificates of insurance sent — list report — pattern: list report

Models: `business.inventory`, `common.document`; missing *supplyKit*, *damageClaim*, *insuranceCertificate*.

### +pestPrograms
Service sold as programs: general pest plans quarterly for homes and monthly for businesses, free re-services between
visits, seasonal programs such as mosquito and lawn pests, routes by service type, and renewals. Users: `pestControl`.
- programs and their visits — list report — pattern: list report
- re-service requests between visits — worklist — pattern: worklist
- seasonal programs (mosquito, lawn) — calendar — pattern: calendar
- routes by service type — map — has: `business.shipment.deliveryMap`
- program renewals — worklist — pattern: worklist

Models: `business.subscription`; missing *pestProgram*, *programVisit*, *reservice*, *seasonalProgram*.

### +termiteWork
Termites from inspection to bond: the inspection with a graph of the structure, the wood-destroying insect report for
home sales (NPMA-33), the termite bond with annual renewals and retreat or repair terms, treatment records and claims
under the bond. Users: `pestControl`.
- termite inspection with a graph — drawing — missing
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
- device map by site — drawing — missing
- scan and check a device — mobile task — pattern: mobile task
- activity by device — analytical list — pattern: analytical list
- pest sighting log — list report — pattern: list report
- sanitation and exclusion recommendations — worklist — pattern: worklist
- audit binder (AIB, SQF) — library — has: `common.document.library`

Models: `common.place`, `common.document`; missing *pestDevice*, *deviceCheck*, *pestSighting*, *recommendation*.

### +specialtyPest
Work beyond the routine: bed bug heat treatments with prep checklists and follow-ups, wildlife trapping with permits
and exclusion repairs, and fumigation with its fumigant management plan and clearance. Users: `pestControl`.
- bed bug prep checklist — checklist — pattern: checklist
- heat treatment record and follow-ups — transaction entry — pattern: transaction entry
- wildlife trapping and permits — list report — pattern: list report
- exclusion repairs — worklist — pattern: worklist
- fumigant management plan and clearance — document view — missing

Models: missing *heatTreatment*, *wildlifeTrap*, *wildlifePermit*, *exclusionRepair*, *fumigationPlan*.

### +pestSales
Selling service: reps with territories and commissions, inspections measured in linear and square feet turned into
proposals, and proposals with program options. Users: `pestControl`.
- sales reps and territories — map — missing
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
- water readings at a visit — mobile task — missing
- dosing calculator — calculator — missing
- readings by pool over time — analytical list — pattern: analytical list
- chemicals billed or included — report — pattern: report
- green-to-clean recoveries — worklist — pattern: worklist

Models: `business.inventory`; missing *waterReading*, *doseCalculation*, *chemicalCharge*, *recovery*.

### +poolRoutes
The weekly route: routes by tech and day with their density, the visit checklist, a photo service report emailed to the
owner, visits skipped for locked gates, dogs or storms, and gate codes and access notes. Users: `poolService`.
- weekly routes by tech and day — map — has: `business.shipment.deliveryMap`
- visit checklist (skim, brush, vacuum, baskets, backwash) — checklist — pattern: checklist
- service report with photos — document view — pattern: document view
- skipped visits and reasons — worklist — pattern: worklist
- gate codes and access notes — object page — pattern: object page

Models: `common.place`, `business.subscription`; missing *poolRoute*, *poolVisit*, *serviceReport*, *visitSkip*,
*siteAccess* (sensitive).

### +poolEquipment
What is on the pad: pump, filter, heater, chlorinator and automation per pool with models and warranty, filter and salt
cell cleans on schedule, repair estimates the owner approves, and warranty claims to manufacturers. Users:
`poolService`.
- equipment pad by pool — object page — has: `common.asset.assetHistory`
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
- health department log — transaction entry — missing
- pool operator certificates — list report — has: `industry.publicSector.license.licenseList`
- drain cover compliance (VGB) — list report — pattern: list report
- closures and incidents — worklist — pattern: worklist
- inspection reports — library — has: `common.document.library`

Models: `common.compliance`; missing *healthLogEntry*, *operatorCertificate*, *drainCover*, *poolClosure*,
*poolInspection*.

### +poolTechs
Techs and the routes they run: pay per pool or per route, chemical use by tech against what was billed, and routes
bought and sold by price per account. Users: `poolService`.
- tech pay per pool or route — report — pattern: report
- chemical use by tech against billed — analytical list — missing
- route sales and purchases — list report — pattern: list report
- route valuation — create and edit form — has: `business.pricing.priceSimulator`

Models: `business.payroll`; missing *techPayRule*, *chemicalUsage*, *routeSale*, *routeValuation*.

### +studioShows
Recitals, showcases and competitions for a teaching studio: the show's numbers or pieces and the classes or students in
each, rehearsal and dress rehearsal schedules, costumes ordered per student by size with their fees, the printed
program, and competition, tournament and meet entries with fees and results. Users: `danceStudio`, `musicLessons`,
`sportsInstruction`.
- show lineup of numbers and performers — master-detail — pattern: master-detail
- rehearsal and dress rehearsal schedule — calendar — has: `common.event.eventCalendar`
- costume orders by student and size — list report — pattern: list report
- recital fees and costume charges by family — report — pattern: report
- show program — document view — has: `universal.docs.report`
- competition, tournament and meet entries with results — list report — pattern: list report

Models: `common.event`, `industry.education.student`; missing *showNumber*, *performerAssignment*, *costumeOrder*,
*rehearsal*, *competitionEntry*.

### +studentProgress
Skills and levels in a teaching studio: a curriculum of levels with the skills each requires (ballet grades, swim
levels, belt ranks, music exam grades), skills checked off in class, tests and promotions with their fees and
certificates, and progress reports sent to parents. Users: `danceStudio`, `musicLessons`, `sportsInstruction`.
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
statements for each family. Users: `danceStudio`, `musicLessons`, `sportsInstruction`.
- tuition rates by weekly hours — list report — has: `business.pricing.priceListGrid`
- family account with sibling discounts — object page — pattern: object page
- monthly tuition run — wizard — pattern: wizard
- failed autopays and late fees — worklist — pattern: worklist
- family statement — document view — has: `business.invoice.statement`

Models: `business.subscription`, `business.invoice`, `business.pricing`; missing *tuitionRate*, *familyAccount*,
*familyDiscount*, *tuitionRun*.

### +studioStaff
Instructors and their pay: pay per class, per student or per hour, substitutes and what they earn, the classes each
instructor taught in a pay period, certifications (CPR, lifeguard, syllabus), and background checks for staff who work
with minors. Users: `danceStudio`, `musicLessons`, `sportsInstruction`.
- instructor pay rules — list report — pattern: list report
- classes taught and pay by period — report — pattern: report
- substitute requests — worklist — pattern: worklist
- certifications and expirations — list report — has: `industry.publicSector.license.licenseList`
- background checks for work with minors — list report — pattern: list report

Models: `business.payroll`, `business.humanResources`, `common.compliance`; missing *instructorPayRule*, *classTaught*,
*subRequest*, *instructorCertification*, *staffBackgroundCheck* (sensitive).

### +courseLaunches
Selling courses: launches with open and close dates, offers with payment plans, coupons and bundles, affiliates with
their links and commissions, refunds asked for within the guarantee window, and sales tax or VAT on digital goods by the
buyer's country. Users: `onlineCourse`.
- launch calendar — calendar — has: `business.marketing.campaignCalendar`
- offers, payment plans and coupons — list report — has: `business.pricing.promotionEditor`
- affiliates and their commissions — list report — pattern: list report
- affiliate payouts — report — has: `business.payment.payoutSchedule`
- refund requests within the guarantee — worklist — pattern: worklist
- digital sales tax and VAT by country — report — pattern: report

Models: `business.marketing`, `business.order`, `business.pricing`; missing *launch*, *courseOffer*, *affiliate*,
*affiliateCommission*, *refundRequest*, *digitalTax*.

### +courseCommunity
Learners together: cohorts with start dates, live sessions and their replays, discussion threads by lesson, assignments
submitted for feedback, and one-to-one coaching calls booked by learners. Users: `onlineCourse`.
- cohorts and start dates — list report — pattern: list report
- live sessions and replays — calendar — has: `common.event.eventCalendar`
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
- applications by grade — kanban — has: `industry.education.enrolment.enrolmentBoard`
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
`privateSchool`, `childCare`.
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
- carpool dismissal line — mobile task — missing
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
- staffing schedule against ratios by room — calendar — missing
- fire and emergency drills — list report — pattern: list report
- licensing inspections and corrections — worklist — has: `industry.publicSector.inspection.violationList`
- incident report signed by a parent — create and edit form — has: `common.agreement.signaturePanel`

Models: `business.humanResources`, `common.compliance`; missing *staffTraining*, *clearance* (sensitive),
*ratioSchedule*, *drill*, *licensingInspection*, *childIncident*.

### +earlyLearning
What children learn: weekly lesson plans by room, developmental assessments against a framework, milestones by child, a
portfolio of photos and notes, and parent conferences. Users: `childCare`.
- lesson plans by week and room — calendar — pattern: calendar
- developmental assessment — wizard — pattern: wizard
- milestones by child — analytical list — pattern: analytical list
- portfolio photos and notes — gallery — has: `common.media.gallery`
- parent conference notes — document view — pattern: document view

Models: `industry.education.student`, `common.media`; missing *lessonPlan*, *developmentalAssessment*, *milestone*,
*portfolioEntry*, *parentConference*.

### +cacfpMeals
The food program's records beyond the daily count: cycle menus checked for the required meal components, infant meals
and formula, enrollment and income eligibility forms, and the monthly reimbursement claim. Users: `childCare`.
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
hours scheduled. Users: `seniorHomeCare`.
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
expirations. Users: `seniorHomeCare`, `assistedLiving`.
- applicants and interviews — kanban — has: `business.customerRelationship.pipelineBoard`
- onboarding checklist — checklist — pattern: checklist
- background checks, TB tests and driving records — list report — pattern: list report
- training hours and in-service topics — analytical list — pattern: analytical list
- certifications and expirations — list report — has: `industry.publicSector.license.licenseList`

Models: `business.humanResources`, `common.compliance`; missing *caregiverApplicant*, *onboardingStep*,
*caregiverScreening* (sensitive), *inServiceTraining*, *caregiverCertification*.

### +seniorLivingSales
Filling apartments: leads from families and referral agencies, tours, apartments available and occupancy, deposits and
the waitlist, the move-in checklist, and fees owed to referral agencies. Users: `assistedLiving`.
- leads from families and referral agencies — kanban — has: `business.customerRelationship.pipelineBoard`
- tours — calendar — pattern: calendar
- apartments available and occupancy — kanban — has: `industry.realEstate.property.unitBoard`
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
transport sign-up, and updates and messages to families. Users: `assistedLiving`.
- activities calendar — calendar — has: `common.event.eventCalendar`
- activity attendance — task list — has: `industry.education.enrolment.takeAttendance`
- dining menus and diet orders — master-detail — has: `industry.hospitality.dining.menuList`
- outings and transport sign-up — list report — pattern: list report
- family updates and messages — master-detail — has: `common.communication.threadView`

Models: `common.event`, `industry.hospitality.dining`, `common.communication`; missing *residentActivity*,
*activityAttendance*, *dietOrder* (sensitive), *familyUpdate*.

### +seniorLivingCompliance
The state's rules for a licensed community: surveys and plans of correction, fire drills and evacuation plans, incidents
reported to the state, resident grievances, elopement risk in memory care, and staffing per shift against what is
required. Users: `assistedLiving`.
- state surveys and plans of correction — worklist — has: `industry.publicSector.inspection.violationList`
- fire drills and evacuation plans — list report — pattern: list report
- incidents reported to the state — list report — pattern: list report
- resident grievances — worklist — pattern: worklist
- elopement risk (memory care) — worklist — pattern: worklist
- staffing per shift against required — analytical list — missing

Models: `common.compliance`; missing *stateSurvey*, *correctionPlan*, *fireDrill*, *stateIncidentReport*, *grievance*,
*elopementRisk* (sensitive).

### +junkQuotes
Pricing a haul: quotes from customer photos, prices by the fraction of a truck filled, the estimate adjusted on site
before loading, surcharges for mattresses, tires and appliances, and quotes won and lost. Users: `junkRemoval`.
- photo quote request — wizard — pattern: wizard
- prices by truck volume — list report — has: `business.pricing.priceListGrid`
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
- permits and authority inspections — list report — has: `industry.publicSector.permit.applicationList`
- install commissions by rep — report — pattern: report

Models: `common.asset`, `business.pricing`; missing *siteSurvey*, *equipmentPackage*, *installJob*, *panelProgram*
(sensitive), *installPermit*, *installCommission*.

### +alarmAccounts
Recurring monthly revenue as the company's value: RMR by account, contract terms and automatic renewals, cancellations
with their reasons, attrition by month, accounts bought from dealers or taken over, and the central station's invoice
checked against active accounts. Users: `alarmCompany`.
- recurring monthly revenue by account — analytical list — pattern: analytical list
- contract terms and renewals — calendar — has: `common.agreement.renewalCalendar`
- cancellations and reasons — worklist — pattern: worklist
- attrition by month — report — pattern: report
- account purchases and takeovers — list report — pattern: list report
- central station invoice against accounts — analytical list — missing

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
- results by disposition — report — has: `business.marketing.campaignResults`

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
- state licences and bonds — list report — has: `industry.publicSector.license.licenseList`
- contact limits by account — worklist — pattern: worklist
- cease requests and attorney representation — worklist — pattern: worklist
- consumer complaints — worklist — has: `business.support.caseQueue`
- call recordings for review — list report — pattern: list report
- audit trail by account — report — has: `universal.provenance.historyTimeline`

Models: `common.compliance`, `common.communication`; missing *collectionLicence*, *contactLimit*, *ceaseRequest*,
*consumerComplaint*, *callRecording* (sensitive).

### +creditReporting
Accounts reported to the credit bureaus and the people found: accounts to report each month, the Metro 2 file, credit
disputes from the bureaus, deletions and corrections, and skip tracing results. Users: `collectionAgency`.
- accounts to report this month — worklist — pattern: worklist
- Metro 2 file — wizard — missing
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
- suits through judgment — kanban — has: `industry.legal.matter.matterBoard`
- court dates — calendar — has: `industry.legal.filing.deadlineCalendar`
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
destruction. Users: `documentShredding`.
- bin and box scans at pickup — mobile task — missing
- on-site shred job with a witness — mobile task — pattern: mobile task
- chain of custody by container — object page — has: `universal.provenance.historyTimeline`
- hard drives and media by serial number — list report — pattern: list report
- one-time purges and drop-offs — list report — pattern: list report
- certificate of destruction — document view — has: `universal.docs.letter`

Models: `common.asset`, `common.document`; missing *custodyScan*, *shredJob*, *mediaSerial*, *destructionCertificate*,
*purgeJob*.

### +shredCompliance
The security a certified shredder keeps: NAID AAA audit readiness, employee screening and drug tests, camera footage
retention, client agreements and business associate agreements, and security incidents. Users: `documentShredding`.
- NAID AAA audit readiness — checklist — pattern: checklist
- employee screening and drug tests — list report — pattern: list report
- camera footage retention — list report — pattern: list report
- client agreements and BAAs — library — has: `common.document.library`
- security incidents — worklist — pattern: worklist

Models: `common.compliance`, `common.agreement`; missing *naidAudit*, *employeeScreening* (sensitive),
*footageRetention*, *securityIncident*.

### +paperBales
Shredded paper sold as a product: bales weighed by grade, bales on hand, sales to mills with their prices, and the price
by grade over time. Users: `documentShredding`.
- bale weights by grade — transaction entry — pattern: transaction entry
- bales on hand — list report — has: `business.inventory.stockList`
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
- client payment schedule — list report — has: `business.payment.paymentsList`

Models: `business.pricing`, `common.agreement`; missing *planningPackage*, *eventProposal*, *clientPaymentSchedule*.

### +eventVendors
Vendors across events: the vendor directory by category, vendor payments and deposits due, certificates of insurance the
venue requires, load-in and arrival times, and commissions or referral fees from vendors. Users: `eventPlanner`.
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
- mood boards — gallery — has: `common.media.albumBoard`
- decor and rental items — list report — has: `business.inventory.stockList`
- decor pulled for an event — task list — has: `business.shipment.pickPackList`
- design approvals — worklist — has: `universal.rule.approvalInbox`

Models: `common.media`, `business.inventory`; missing *moodBoard*, *decorItem*, *decorPull*, *designApproval*.

### +guardLicensing
Guards licensed and trained: guard cards and firearm permits, training hours by guard, site-specific training,
expirations, and use-of-force reports. Users: `securityGuard`.
- guard cards and firearm permits — list report — has: `industry.publicSector.license.licenseList`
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
- clock in at the post — mobile task — missing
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
- payment schedule per traveller — list report — has: `business.payment.paymentsList`
- final documents for travellers — library — has: `common.document.library`

Models: `industry.travel.reservation`, `business.payment`; missing *groupBlock*, *roomingAssignment*,
*travellerPayment*, *groupSignup*.

### +tourDepartures
Tours the company operates: departures and their capacity, the itinerary by day, guides and drivers assigned, the
passenger manifest, and costs and margin per departure. Users: `travelAgency`.
- departures and capacity — calendar — pattern: calendar
- itinerary by day — document view — has: `common.event.agenda`
- guides and drivers assigned — gantt — has: `industry.professionalServices.utilization.staffingTimeline`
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
- client trust account — transaction entry — has: `business.accounting.ledger`
- seller of travel registrations — list report — has: `industry.publicSector.license.licenseList`

Models: `business.payment`, `business.accounting`; missing *expectedCommission*, *advisorSplit*, *trustEntry*,
*sellerOfTravel*.

### +rollOffs
Roll-off containers for projects and cleanouts: orders, deliveries, swaps and pulls, containers on site and their days
out, and rental days and tonnage over the allowance. Users: `wasteHauler`.
- roll-off orders — list report — pattern: list report
- deliveries, swaps and pulls — kanban — has: `business.shipment.dispatchBoard`
- containers on site and days out — map — has: `common.asset.assetMap`
- rental days and tonnage over the allowance — report — pattern: report

Models: `common.asset`, `business.order`; missing *rollOffOrder*, *containerMove*, *tonnageCharge*.

### +haulerBilling
How a hauler bills: service rates by container size and pickup frequency, extra pickups and overages, fuel and
environmental surcharges, landfill and transfer fees passed through, contamination fees with photos, and the cycle
billing run. Users: `wasteHauler`.
- rates by container size and frequency — list report — has: `business.pricing.priceListGrid`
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
- tanks by property — object page — has: `common.asset.assetHistory`
- waste manifests and treatment plant disposal — list report — pattern: list report
- county pumping reports — report — pattern: report
- portable toilet units and service — list report — has: `common.asset.register`

Models: `common.asset`, `common.place`; missing *pumpOut*, *septicTank*, *wasteManifest*, *countyPumpReport*,
*portableUnit*.

## Notes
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
- Left out to stay near 40: alarm monitoring (561621, 11,162), locksmiths (561622, 4,274), collection agencies (561440,
  6,258; FDCPA, P2), private investigators (561611, 5,780), group homes for developmental disabilities (623210, 24,640;
  P4, would reuse +residentCare), allied health practices (podiatry 621391, 6,618; acupuncture, dietitians and others
  621399, 39,156; would reuse +patientChart), education consultants (611710, 32,250; CRM WORK DOCS).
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
