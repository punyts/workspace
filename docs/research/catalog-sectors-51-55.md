# Catalog: information, finance, real estate, professional services

Status: research (2026-12-12).

This catalog lists the canned businesses of [business-blocks.md](../design/business-blocks.md) for NAICS sectors 51
(information), 52 (finance and insurance), 53 (real estate, rental and leasing), 54 (professional, scientific and
technical services) and 55 (management of companies): the kinds a sole proprietor, small or mid-size organization runs
and that software serves. Apps use the shared codes of the catalog and `+name` for industry apps; subjects and
screens are named as they are in `statenet/seed/4` today; missing models are written without a scope where the
subject is obvious from the business. Regulated levels are those of the design's "Regulated data" table, and every rule
named is a warning setup shows, never a compliance claim. Establishment counts are US employer establishments from the
Census County Business Patterns 2023 (NAICS 2017 codes), read through a secondary aggregator (see Sources); they leave
out nonemployer sole proprietors, who are the majority in most of these industries. "Unverified" marks a claim the
sources did not settle. Large carriers, banks, broker-dealers and insurers are out of scope: they run core systems no
canned business replaces.

## Businesses

Forms: solo = soleProprietor, small = smallBusiness, ent = enterprise, np = nonProfit, gov = government, rg = researchGroup.

| id | business | NAICS | forms | apps | library subjects | missing models | level | US establishments | priority |
|---|---|---|---|---|---|---|---|---|---|
| `softwareCompany` | Software or SaaS company: sells software by subscription, supports customers, ships releases | 511210 (2022: 513210) | solo small ent | FIN CRM SUBS DESK WORK PEOPLE MKT MAIL DOCS +releases +engineering +accountAdmin +saasBilling | `business.subscription`, `business.support`, `business.project`, `business.customerRelationship`, `industry.software.betaProgram`, `industry.software.connection` | release, incident, statusComponent, featureFlag, apiKey, dpaAgreement, usageEvent, mrrMovement | P1 (GDPR or CCPA on customer data, DPA to customers; P2 when customers ask for SOC 2) | 18,425 (511210) | 1 |
| `itServicesMsp` | IT services and managed service provider: supports client devices and networks on contract | 541512, 541513, 541519 | solo small ent | DESK FIELD ASSET SUBS FIN CRM WORK PEOPLE DOCS INV +managedServices +renewals +rmmPatching +mspSecurity +clientRoadmaps +socControls | `business.support`, `common.asset`, `business.subscription`, `business.workEffort`, `common.agreement` | managedDevice, monitoringAlert, serviceContract (block hours), slaPolicy, credentialEntry | P2 (holds client admin credentials; clients' own Safeguards Rule vendor oversight) | 58,113 (541512) | 2 |
| `webAgency` | Web and digital agency or dev shop: builds sites and apps for clients by project or retainer | 541511, 541430 | solo small | CRM WORK DOCS FIN PEOPLE DESK SUBS +engagements +engineering +designProofs +creativeLicences +siteCare +siteLaunches | `industry.professionalServices` (engagement, rateCard, utilization), `business.project`, `business.workEffort`, `business.invoice` | proposal (salesQuote), changeRequest, retainer, hostingPlan | P0 | 68,051 (541511) | 1 |
| `publisher` | Publisher of a newspaper, magazine, newsletter or books, print or online | 511110, 511120, 511130, 519130 (2022: 513110–513130, 516210) | solo small np ent | FIN CRM SUBS SHOP MKT MAIL DOCS WORK PEOPLE BUY INV +editorial +subscriberFulfilment +publicationAds +bookTitles | `science.publication`, `common.document`, `business.subscription`, `business.marketing`, `common.media` | issue, contentItem, contributorPayment, rightsGrant, adInsertion, royaltyStatement | P1 (subscriber data, automatic renewal laws, CAN-SPAM; COPPA if aimed at children) | 21,830 (four codes) | 2 |
| `radioStation` | Small radio station: local programming paid for by advertising, with on-air ad logs and an FCC public file | 515112 | small ent | FIN CRM PEOPLE DOCS MKT MAIL +adTraffic +programLog +stationCompliance +stationPromotions | `business.customerRelationship`, `business.order`, `business.invoice`, `common.document`, `industry.media` | adOrder, spotSchedule, airLog, makeGood, affidavit, publicFileItem | P1 (advertiser accounts). FCC licence, online public inspection file, political ad rules, EAS tests (unverified detail) | 3,944 (CBP 2023 via aggregator) | 3 |
| `mediaProducer` | Podcast, video or film producer and recording studio: makes shows for clients or its own channel | 512110, 512240 (2022 podcasting: 516210, unverified) | solo small | FIN CRM WORK DOCS PEOPLE MKT BOOK BUY ASSET +production +productionBudget +crewDeals +mediaClearances +postProduction | `common.media`, `common.event`, `business.project`, `common.agreement` | show, episode, shoot, callSheet, talentRelease, sponsorship, distributionTarget | P0 (talent releases; P1 with real data) | 17,366 (512110); 2,131 (512240) | 2 |
| `photoStudio` | Photographer or videographer studio: sessions, contracts, proofing galleries and print sales | 541921, 541922 | solo small | BOOK CRM DOCS FIN SHOP MKT PEOPLE MAIL WORK +clientGallery +creativeLicences +sessionPlanning +photoEditing +printLab +volumePhotos | `common.media`, `common.agreement`, `business.order`, `business.product` | sessionPackage, proofSelection, galleryAccess, modelRelease | P0 (model releases; minors flag on images) | 16,504 (two codes) | 2 |
| `internetServiceProvider` | Small or rural internet service provider (fiber, cable or fixed wireless) | 517311, 517919 (2022: 517111, 517112, 517810) | small ent | FIN CRM SUBS DESK FIELD ASSET INV PEOPLE MAIL WORK +network +fiberBuild +broadbandCompliance | `business.subscription`, `common.asset`, `common.place`, `business.support`, `business.shipment` | serviceAddress, coverageArea, cpeDevice, ipAssignment, outage | P1 (FCC broadband labels and data collection filings; CPNI rules only if it sells voice, see Notes; CALEA, unverified) | small ISPs unverified; 28,618 (517311, all wired carriers) | 3 |
| `dataCenterHost` | Hosting or colocation provider: cabinets, power and bandwidth sold to customers, servers it runs for them, remote hands | 518210 | small ent | FIN CRM SUBS DESK ASSET INV FIELD PEOPLE DOCS +hosting +facilityCapacity +serverFleet +socControls | `common.asset`, `business.subscription`, `business.support`, `common.agreement`, `common.place` | cabinet, powerCircuit, crossConnect, accessEntry, maintenanceWindow, slaPolicy | P1 (customer data on its servers; P2 when customers ask for SOC 2 or ISO 27001) | 18,544 (518210, all data processing and hosting; hosting alone unverified) | 2 |
| `regionalCarrier` | Regional telecom carrier: fibre, business circuits and voice for homes, businesses and other carriers | 517311, 517312 (2022: 517111, 517112) | small ent | FIN CRM SUBS DESK FIELD ASSET INV WORK PEOPLE +network +circuits +fiberBuild +broadbandCompliance +carrierAccessBilling | `business.subscription`, `common.asset`, `common.place`, `business.support`, `business.order`, `common.agreement` | circuit, circuitPath, telephoneNumber, portRequest, cpniAccess | P2 (CPNI records for voice, see Notes; FCC filings; CALEA, unverified) | 28,618 (517311) and 24,269 (517312), all carriers; regional carriers alone unverified | 3 |
| `insuranceAgency` | Independent insurance agency or broker: places policies with carriers, renews, earns commission | 524210, 524291 | solo small ent | FIN CRM DOCS MAIL MKT DESK LOG +policyAdmin +carriers +quoting +policyService +agencyBilling +retention +agencyCompliance | `industry.insurance.policy`, `industry.insurance.claim`, `industry.insurance.underwriting`, `business.customerRelationship`, `common.agreement` | carrier, carrierAppointment, commissionStatement, certificateOfInsurance, producerLicense | P2 (GLBA privacy, state insurance data security laws, producer licensing and CE, E&O) | 133,728 (524210) | 2 |
| `financialAdviser` | Independent financial adviser (RIA): client households, accounts and fee billing; records only, no advice features | 523930, 523920 | solo small | FIN CRM DOCS MAIL LOG PEOPLE BOOK +clientPortfolios +adviserOnboarding +adviserCompliance | `industry.finance.account`, `industry.finance.position`, `industry.finance.transaction`, `common.party` (householdMembership) | custodian, feeSchedule, advisoryFeeBill, complianceReview, personalTradeReport | P2 (SEC books and records rule 204-2, Reg S-P, GLBA; state RIA rules) | 23,359 (523930); 44,443 (523920, includes funds) | 2 |
| `bookkeepingTaxFirm` | Bookkeeping, payroll and tax preparation firm: monthly books and yearly returns for clients | 541213, 541219, 541214 | solo small | FIN CRM DOCS DESK SUBS WORK MAIL PEOPLE +practice +clientBooks +taxReturns +clientPayroll +accountingCompliance +clientPortal | `industry.professionalServices.engagement`, `business.workEffort`, `common.document`, `common.agreement`, `business.subscription` | recurringJob, documentRequest, taxReturnJob, efileSubmission, disclosureConsent | P2 (FTC Safeguards Rule written security plan, IRC 7216 consent, PTIN) | 76,461 (541213, 541219); 5,556 (541214) | 2 |
| `cpaFirm` | Accounting (CPA) firm: audits, reviews, tax and advisory work | 541211 | solo small ent | FIN CRM DOCS WORK PEOPLE MAIL SUBS +practice +engagements +clientBooks +taxReturns +audit +accountingCompliance +clientPortal | `industry.professionalServices`, `business.workEffort`, `common.document`, `business.accounting` (client trial balances) | workpaper, pbcRequest, independenceConfirmation, reviewSignOff, cpeCredit | P2 (AICPA independence, state board licensing, peer review and CPE, Safeguards Rule, IRC 7216) | 55,052 | 2 |
| `communityLender` | Credit union or community lender (records): member accounts, loan applications and servicing | 522130, 522291 | small np ent | FIN CRM DOCS DESK LOG MKT PEOPLE +loanOrigination +loanServicing +amlMonitoring +creditReporting +shareAccounts +creditUnionCompliance | `industry.finance.account`, `industry.finance.transaction`, `business.payment` | loanApplication, loan, amortizationLine, collateral, adverseActionNotice, delinquencyEvent | P2 (GLBA, FCRA, ECOA and Reg B, TILA, BSA/AML, NCUA or state exams) | 19,605 (522130); 12,106 (522291) | 3 |
| `pawnShop` | Pawn shop: loans secured by goods, forfeited items sold over the counter and online | 522298, 459510 | small ent | FIN INV POS CRM PEOPLE SHOP +usedGoods +firearmsBook +pawnLoans +channelListings +cashierShifts +fflCompliance +amlMonitoring +goldBuying +pawnCompliance | `business.inventory`, `retail.pointOfSale`, `business.customerRelationship`, `business.payment` | pawnLoan, pledgedItem, loanExtension, forfeiture, policeHold, customerIdRecord | P2 (customer identity records; state pawn lending law, police reporting, ATF for firearms, unverified detail) | unverified (part of 522298, no count found) | 2 |
| `mortgageBroker` | Mortgage broker: takes applications, shops lenders, manages conditions to closing | 522310 | solo small | CRM DOCS MAIL LOG FIN MKT PEOPLE +loanOrigination +lenderPanel +mortgageCompliance | `business.customerRelationship`, `common.agreement`, `common.document` | loanApplication, loanCondition, rateLock, lenderSubmission, disclosureEvent, compensationPlan | P2 (SAFE Act NMLS licensing, TRID timing, FCRA, ECOA, Safeguards Rule; HMDA by volume) | 9,792 | 2 |
| `realEstateBrokerage` | Real estate brokerage: agents list and sell property, the broker supervises deals and splits commission | 531210 | solo small ent | CRM MKT DOCS FIN MAIL LOG BOOK +listings +trust +transactions +buyerAgency +agentAccounting +leadRouting +agentRoster | `industry.realEstate.listing`, `industry.realEstate.property`, `business.customerRelationship`, `common.agreement` | realEstateTransaction, offer, commissionSplit, earnestMoneyDeposit, agentLicense | P2 if it holds earnest money (state trust rules); otherwise P1 (fair housing advertising, RESPA section 8, TCPA) | 163,894 | 1 |
| `propertyManager` | Property manager for owners: leases, rent, maintenance and owner statements | 531311, 531312 | small ent | FIN CRM WORK DOCS FIELD DESK +leasing +owners +trust +tenantPortal +rentCollection +propertyMaintenance +commercialLeasing +rentalCompliance | `industry.realEstate` (all four), `business.invoice`, `business.payment`, `business.procurement` (supplier), `business.accounting` | rentalApplication, screeningResult, securityDeposit, managementAgreement, ownerStatement, ownerDistribution, unitInspection, leaseNotice | P2 (FCRA adverse action, deposits by state, fair housing, trust accounts) | 60,818 (531311, unverified secondary) | 2 |
| `landlord` | Individual landlord with a few units: the property manager at solo scale, with no owners app | 531110 | solo small household | FIN DOCS MAIL +leasing +tenantPortal +rentCollection +rentalCompliance | `industry.realEstate.property`, `industry.realEstate.lease`, `industry.realEstate.maintenance`, `business.payment` | rentalApplication, securityDeposit, leaseNotice | P1 (FCRA when screening, deposit rules by state) | 74,459 (531110, employer only) | 1 |
| `franchisor` | Franchisor: licenses a brand and system to franchisees, collects royalties and ad fund fees, and supports openings | 533110 | small ent | FIN CRM DOCS PEOPLE MAIL DESK MKT WORK +franchiseNetwork +franchiseSales +franchiseTraining +unitPerformance | `business.customerRelationship`, `common.agreement`, `common.document`, `common.place`, `business.invoice` | franchisee, territory, royaltyReport, adFundContribution, openingChecklist, disclosureDocument, fieldVisit | P1 (franchisee financial reports). FTC Franchise Rule disclosure, state registration (unverified detail) | 2,701 (533110, all lessors of intangible assets) | 2 |
| `selfStorage` | Self-storage facility: unit rentals, auto-pay, gate access, lien sales | 531130 | small ent | FIN CRM POS DOCS SUBS ASSET PEOPLE MKT MAIL INV +spaceRentals +storagePricing +storageProtection +storageWalkthrough | `industry.realEstate.property` (unit), `industry.realEstate.lease`, `common.place`, `business.subscription` | accessCredential, lienNotice, lienSale, protectionPlan | P1 (state self-storage lien laws: notice content, delivery and sale timing; PCI) | 18,564 | 2 |
| `coworkingSpace` | Coworking space: desk and office memberships, meeting-room bookings | 531120 | small | SUBS BOOK CRM FIN DESK DOCS POS MAIL MKT PEOPLE +spaceRentals +coworkingMembers +virtualOffice | `business.subscription`, `common.place`, `common.membership`, `industry.realEstate.property` | spaceReservation, accessCredential, guestPass | P0 | unverified (inside 34,559 for 531120) | 2 |
| `equipmentRental` | Equipment, tool and party rental: rental contracts, availability, delivery and returns | 532412, 532490, 532310, 532289 | solo small ent | FIN CRM INV ASSET FIELD DOCS POS SHOP PEOPLE BUY +rentals +rentalBilling +rentalFleetService +partyRentals | `common.asset`, `business.order`, `business.pricing`, `business.shipment`, `science.instrument` (booking) | rentalContract, rentalLine, assetReservation, conditionReport, rentalDeposit | P0 (PCI; ID copies sensitive) | 23,789 (four codes) | 2 |
| `carRental` | Independent car or van rental | 532111 | small | FIN CRM ASSET FIELD DOCS POS PEOPLE MKT BUY +rentals +vehicleRentalDesk +rentalBilling +rentalFleetService | `common.asset`, `business.order`, `business.pricing` | vehicle, driverVerification, rentalContract, conditionReport, tollCharge | P1 (driver licence data, damage waiver disclosures by state, unverified; PCI) | 9,548 | 3 |
| `vacationRentalHost` | Short-term or vacation rental host or manager: bookings across channels, cleaning turnovers, occupancy tax | 531110 (also 721199) | solo small | BOOK FIN CRM MAIL FIELD DOCS PEOPLE INV +stays +owners +strTurnovers +guestMessaging +strCompliance | `industry.hospitality.reservation`, `industry.hospitality.room`, `industry.hospitality.stay`, `business.pricing` | channelListing, calendarFeed, seasonalRate, occupancyTaxFiling, strPermit | P1 (local permits, occupancy taxes, guest ID) | unverified | 2 |
| `lawFirm` | Law firm: intake, conflicts, matters, time and billing, client trust | 541110 | solo small ent | FIN CRM WORK DOCS MAIL PEOPLE +matters +trust +litigation +injuryCases +firmCompliance | `industry.legal` (all four), `business.workEffort`, `business.invoice`, `business.payment`, `common.agreement` | trustLedger, retainer, expenseEntry, legalEngagement | P2 (Rule 1.15 trust accounting, confidentiality and privilege) | 165,491 | 2 |
| `titleCompany` | Title, escrow and settlement company, including notaries: title search, closing, escrow disbursement | 541191, 541120 | solo small ent | FIN CRM DOCS LOG MAIL +closings +trust | `industry.realEstate.property`, `common.agreement`, `common.document`, `business.payment` | titleOrder, titleCommitment, curativeItem, settlementStatement, wireInstruction, recording, notarialAct | P2 (escrow trust reconciliation, GLBA, RESPA, wire fraud controls, notary journal rules by state) | 9,825 (541191); notaries unverified | 3 |
| `architectureFirm` | Architecture firm: design projects by phase, fees by phase, drawings, RFIs and submittals | 541310, 541320 | solo small ent | FIN CRM WORK DOCS PEOPLE +engagements +designProjects | `industry.professionalServices`, `business.project`, `business.workEffort`, `industry.construction` (inspection, changeOrder) | projectPhase, drawingSheet, sheetRevision, rfi, submittal, transmittal | P0 (licensure as a credential) | 22,805 (541310) | 2 |
| `engineeringFirm` | Engineering or surveying firm: civil, structural or MEP design, field surveys, stamped deliverables | 541330, 541370 | solo small ent | FIN CRM WORK DOCS PEOPLE FIELD +engagements +designProjects | `industry.professionalServices`, `business.project`, `industry.construction`, `common.place` | projectPhase, drawingSheet, rfi, submittal, surveyPoint, plat | P0 (PE and surveyor licensure, seals) | 63,233 (541330); 7,288 (541370) | 2 |
| `chipDesignFirm` | Fabless chip design firm: designs chips and IP blocks and has them made by a foundry | 541330, 541512 (design-only firms; many report 334413, unverified) | small ent | FIN CRM WORK DOCS PEOPLE SUBS +engagements +designProjects +tapeouts | `industry.professionalServices`, `business.project`, `common.agreement`, `common.document`, `science.measurement` | tapeout, shuttleBooking, ipLicence, waferLot, bringUpResult | P2 (EAR export controls on design data and tools; ITAR for defence parts, unverified detail) | unverified (a small part of 541330's 63,233) | 3 |
| `homeInspector` | Home or building inspector: books inspections, inspects on site, delivers a photo report | 541350 | solo small | BOOK FIELD DOCS FIN CRM PEOPLE MKT +inspectionReports +ancillaryTests +agentReferrals +inspectorTeam | `industry.construction.inspection`, `industry.publicSector.inspection`, `common.media`, `common.agreement` | inspectionFinding, reportTemplate, preInspectionAgreement | P0 (state licensing in many states, unverified) | 7,496 | 2 |
| `marketingAgency` | Marketing, advertising or PR agency: client campaigns, content, approvals, reports | 541810, 541820, 541613 | solo small ent | CRM WORK DOCS FIN PEOPLE MKT MAIL +engagements +clientCampaigns +designProofs +creativeLicences +billableExpenses +mediaBuying +pressRelations | `business.marketing`, `industry.professionalServices`, `business.project`, `common.media` | brief, creativeAsset, mediaPlan, insertionOrder, clientReport | P1 (processes clients' contact lists: CAN-SPAM, TCPA, GDPR processor terms) | 76,416 (three codes) | 1 |
| `managementConsultancy` | Management or HR consultancy: proposals, engagements, staffing, deliverables | 541611, 541612, 541618 | solo small ent | CRM WORK DOCS FIN PEOPLE MAIL MKT +engagements +consultingPursuits +billableExpenses +consultingResearch | `industry.professionalServices` (all three), `business.project`, `business.workEffort`, `business.invoice` | proposal, changeRequest, engagementBudget | P0 | 104,494 (541611) | 1 |
| `translationAgency` | Translation and interpreting agency: quotes by word count, linguist assignments, interpreting bookings | 541930 | solo small | CRM WORK FIN DOCS PEOPLE BOOK BUY MAIL +translationJobs +linguistVendors +certifiedTranslations +interpretingOps +translationPortal | `business.humanResources` (partySkill), `business.workEffort`, `business.procurement` (supplier) | translationJob, languagePair, wordCountAnalysis, termEntry, interpretingAssignment | P1 (confidential client documents; P4 when medical interpreting under a BAA) | 2,801 | 3 |
| `freelanceDesigner` | Freelance graphic designer or creative: proposals, projects, time, invoices | 541430, 541490 | solo | CRM WORK DOCS FIN MAIL MKT +engagements +designProofs +creativeLicences +billableExpenses | `industry.professionalServices.engagement`, `business.workEffort`, `business.invoice`, `common.media` | proposal, retainer | P0 | 15,828 (541430, employer only) | 1 |
| `interiorDesigner` | Interior designer: design fees plus purchasing furniture and finishes for clients | 541410 | solo small | CRM WORK DOCS FIN BUY INV +engagements +designProjects | `industry.professionalServices`, `business.procurement`, `business.product`, `business.order` | specificationItem, clientSelectionApproval, markupRule | P0 (sales tax on resold goods; licensing in a few states, unverified) | 16,797 | 2 |
| `testingLab` | Research or testing lab: samples, protocols, runs, results and certificates of analysis | 541380, 541715 | small rg ent | FIN INV PEOPLE LOG DOCS CRM BUY ASSET +bench +samples +labTesting | `science.sample`, `science.assay`, `science.protocol`, `science.instrument`, `science.measurement`, `science.material`, `science.investigation` | testMethod, testOrder, resultRelease, coaReport, qcRun, proficiencyTest | P1 (ISO/IEC 17025, OSHA lab standard); P3 for GLP; P4 for clinical (CLIA) | 7,463 (541380); 12,929 (541715) | 2 |
| `vetClinic` | Veterinary clinic: appointments, patient records, treatments, pharmacy and controlled drugs | 541940 | solo small ent | FIN INV POS CRM PEOPLE BOOK LOG DOCS MAIL SUBS +vetChart +vetPharmacy +vetHospital +vetDiagnostics +petPortal +petCare +vetReferrals | `industry.healthcare.patient`, `industry.healthcare.encounter`, `industry.healthcare.carePlan`, `personal.pets`, `personal.health`, `business.inventory` | animalPatient, soapNote, prescription, controlledSubstanceEntry, vaccineCertificate, treatmentEstimate | P1 (DEA records and biennial inventory, state records retention; not HIPAA) | 34,296 | 2 |
| `holdingCompany` | Holding company with subsidiaries: entities, ownership, intercompany and consolidated statements | 551112, 551114 | small ent | FIN PEOPLE DOCS +consolidation +entityGovernance +groupTreasury | `business.accounting`, `common.party` (partyRelationship, enterpriseParty), `universal.quantity` (exchangeRate), `business.budget` | legalEntity, ownershipStake, intercompanyTransaction, eliminationRule, consolidationRun, allocationRule | P1 | 6,582 (551112); 42,331 (551114) | 2 |
| `gameStudio` | Video game studio: builds games for PC, console and mobile, ships them on platform stores and runs live operations after launch | 513210 (2017: 511210) | solo small ent | FIN CRM WORK DOCS PEOPLE DESK MKT MAIL ASSET +engineering +creativeLicences +gameMilestones +gameCertification +gamePlaytests +gameLiveOps | `business.project`, `business.support`, `business.pricing`, `common.agreement`, `common.media` | publishingDeal, gameMilestone, platformSubmission, ageRating, gameBuild, liveEvent, storeOffer, playerReport | P1 (player data under GDPR and CCPA; COPPA for games aimed at children; loot box odds disclosure on some platforms, unverified) | unverified (inside 513210) | 2 |
| `recordLabel` | Independent record label and music publisher: signs artists and songwriters, releases recordings, licenses its catalog and pays royalties | 512250, 512230 (2017: 512220, 512230) | solo small ent | FIN CRM WORK DOCS PEOPLE MKT MAIL SHOP INV BUY +musicCatalog +musicReleases +artistDeals +musicRoyalties +syncLicensing | `common.media`, `common.agreement`, `business.payment`, `business.project`, `business.marketing` | masterRecording, composition, writerSplit, artistDeal, artistAdvance, incomeLine, royaltyRun, syncLicence | P1 (payee tax IDs on W-9 and W-8 forms; royalty audit rights by contract) | unverified | 2 |
| `fundManager` | Private equity or venture capital fund manager: raises funds from limited partners, invests in companies, calls capital and reports to investors; records only, no advice features | 523940, 525990 (the funds; many managers report 523920, unverified) | small ent | FIN CRM DOCS MAIL LOG PEOPLE +fundInvestors +capitalCalls +dealPipeline +portfolioMonitoring +fundReporting +adviserCompliance +consolidation | `industry.finance.position`, `industry.finance.account`, `common.party`, `common.agreement`, `business.accounting` | limitedPartner, lpCommitment, capitalCall, fundDistribution, capitalAccount, deal, portfolioCompany, k1Package | P2 (SEC registration or exempt reporting adviser, Form ADV and Form PF, Reg D and accredited investor checks, AML, Reg S-P) | unverified | 3 |
| `paymentsCompany` | Payment processor, ISO or fintech money transmitter: onboards merchants or senders, moves and settles money, works disputes and runs an AML program | 522320, 522390 | small ent | FIN CRM DESK DOCS LOG PEOPLE MAIL SUBS +accountAdmin +merchantUnderwriting +settlementRecon +paymentDisputes +amlMonitoring +transmitterLicensing +merchantResiduals | `business.payment`, `industry.finance.transaction`, `industry.finance.account`, `common.party`, `universal.rule` | merchantApplication, beneficialOwner, settlementBatch, paymentDispute, amlAlert, sarFiling, transmitterLicence | P2 (PCI DSS, BSA/AML and FinCEN MSB registration, state money transmitter licences, Reg E, card network rules, GLBA) | unverified | 3 |
| `insuranceCarrier` | Small insurance carrier: a county or farm mutual, captive or specialty carrier that writes its own policies, adjusts claims, holds reserves and buys reinsurance | 524126, 524113 | small ent | FIN CRM DOCS DESK LOG PEOPLE MAIL MKT +carrierUnderwriting +claimsAdjusting +lossReserves +reinsurance +agencyAppointments +statutoryFilings | `industry.insurance.policy`, `industry.insurance.claim`, `industry.insurance.underwriting`, `business.accounting`, `common.agreement` | ratingTable, policyForm, claimReserve, claimPayment, ibnrEstimate, reinsuranceTreaty, agencyAppointment, statutoryStatement | P2 (state insurance department licence and exams, NAIC statutory accounting, rate and form filings, GLBA, state insurance data security laws; injury details in claims) | unverified | 3 |
| `cybersecurityFirm` | Cybersecurity firm: penetration tests, incident response retainers, managed detection and audit readiness for clients | 541519, 541512 | solo small ent | CRM WORK DOCS FIN PEOPLE DESK SUBS MAIL ASSET +engagements +mspSecurity +socControls +penTests +incidentResponse +securityReadiness +securityAnalysts | `industry.professionalServices`, `business.support`, `business.subscription`, `common.agreement`, `universal.provenance` | testScope, rulesOfEngagement, securityFinding, securityIncident, evidenceItem, gapFinding | P2 (holds clients' vulnerabilities, credentials and breach evidence; clients ask for its own SOC 2; CMMC for defence clients, unverified) | unverified (inside 541519) | 2 |
| `environmentalConsultancy` | Environmental consulting firm: site assessments for property deals, sampling, permits and reports for clients' facilities, and cleanup oversight | 541620 | solo small ent | CRM WORK DOCS FIN PEOPLE FIELD ASSET MAIL +engagements +siteAssessments +fieldSampling +clientEnvPermits +remediationProjects | `industry.professionalServices`, `science.sample`, `science.earth`, `common.place`, `industry.publicSector.license` | siteAssessment, recognizedCondition, samplingPlan, screeningLevel, facilityPermit, wasteManifest | P1 (ASTM E1527-21 and All Appropriate Inquiries for Phase I; geologist and engineer seals; HAZWOPER training) | unverified | 2 |
| `marketResearchFirm` | Market research and polling firm: surveys, panels and focus groups run for clients, delivered as tables and reports | 541910 | solo small ent | CRM WORK DOCS FIN PEOPLE MAIL BOOK +engagements +surveyProjects +researchPanel +focusGroups +researchDeliverables | `industry.professionalServices`, `universal.collection`, `common.party`, `common.event`, `common.media` | questionnaire, surveyQuota, surveyResponse, panelist, incentivePayment, qualSession | P1 (respondent personal data and consent, TCPA for calls and texts, GDPR for panels abroad; incentives on 1099 above the threshold) | unverified | 2 |
| `appraisalFirm` | Real estate appraisal firm: residential and commercial appraisals ordered by lenders and AMCs, site inspections, comparables and USPAP reports | 531320 | solo small | CRM FIELD DOCS FIN PEOPLE MAIL BOOK +appraisalOrders +appraisalInspections +appraisalComps +appraiserCompliance | `industry.realEstate.property`, `industry.realEstate.listing`, `business.order`, `common.media`, `industry.publicSector.license` | appraisalOrder, revisionRequest, floorPlanSketch, comparableSale, adjustmentLine, workfile | P1 (state appraiser licensing, USPAP workfile retention, appraiser independence rules; borrower data under GLBA through the lender) | unverified | 2 |
| `realEstateDeveloper` | Commercial real estate developer: finds sites, entitles, finances and builds offices, retail, apartments or industrial through a general contractor, then leases or sells | 236220 (developer side), 531390 | small ent | FIN CRM WORK DOCS PEOPLE MAIL +devSites +devProforma +devCapital +devConstruction +devPreleasing +commercialLeasing +consolidation | `industry.realEstate.property`, `industry.realEstate.lease`, `industry.construction.changeOrder`, `business.budget`, `common.place`, `common.agreement` | devSite, entitlement, proForma, constructionLoan, drawRequest, ownerPayApp, leaseLoi | P1 (securities rules when raising investor equity; lender reporting covenants) | unverified | 2 |
| `homeWarrantyCompany` | Home warranty company: sells yearly service plans on a home's systems and appliances, takes claims for a service fee and sends the repairs to a contractor network | 524128 | small ent | FIN CRM SUBS DESK FIELD DOCS PEOPLE MAIL MKT LOG +lossReserves +warrantyPlans +warrantyClaims +warrantyContractors +warrantyLicensing | `business.subscription`, `business.support`, `industry.insurance.claim`, `common.agreement`, `common.place`, `business.procurement` | warrantyPlan, coverageItem, warrantyContract, serviceRequest, serviceFee, cashOutOffer, networkContractor, contractorInvoice, providerRegistration | P1 (state home warranty or service contract laws: registration, a reserve or reimbursement insurance, contract forms filed; the insurance department regulates it in some states; RESPA section 8 on sales through real estate closings; PCI) | unverified (inside 524128) | 2 |
| `podcastNetwork` | Podcast network: owns, licenses or represents a slate of shows, sells their ad inventory, measures downloads and pays hosts under show deals | 516210 (2017: 515111, 519130, unverified) | small ent | FIN CRM WORK DOCS PEOPLE MKT MAIL SUBS +production +postProduction +mediaClearances +podcastAdInventory +podcastAudience +hostDeals +podcastFeeds | `common.media`, `business.order`, `business.invoice`, `business.marketing`, `common.agreement`, `business.subscription` | adAvail, adCampaign, hostRead, podcastMakeGood, downloadReport, showDeal, hostAdvance, hostStatement, premiumFeed | P1 (FTC endorsement rules on host reads; payee tax forms for hosts; listener data under CCPA and GDPR) | unverified (inside 516210) | 3 |
| `notarySigningAgency` | Notary and loan signing agency: commissioned notaries perform notarial acts, sign loan packages for title and escrow companies at borrowers' homes and online, and keep the journal of notarial acts | 541120, 541199 | solo small | BOOK CRM FIN DOCS MAIL MKT PEOPLE LOG +notaryCommissions +notaryJournal +loanSignings +remoteNotarization +signingAgents | `common.party`, `common.event`, `common.document`, `business.order`, `business.payment`, `industry.publicSector.license` | notaryCommission, suretyBond, notarialAct, signerIdentity, signingOrder, loanPackage, ronSession, signingFee | P2 (state notary laws: commission, bond and E&O, journal entries with signer ID and in some states a thumbprint, fee caps by act; remote online notarization rules on identity proofing, credential analysis and recording retention; GLBA on borrower data through the title company) | unverified (inside 541120; most notaries are nonemployers) | 2 |
| `courtReportingFirm` | Court reporting firm: books stenographic and digital reporters for depositions, hearings and arbitrations, produces certified transcripts with exhibits, streams realtime and bills attorneys per page | 561492, 541199 (placed here) | solo small | BOOK CRM FIN DOCS MAIL PEOPLE WORK +depositionScheduling +transcriptProduction +depositionExhibits +realtimeFeeds +reporterRoster | `common.event`, `common.document`, `common.party`, `business.invoice`, `business.payment`, `industry.publicSector.license` | depositionJob, reporterAssignment, transcript, transcriptOrder, errataSheet, exhibit, realtimeSession, reporterCertificate, pageRate | P2 (state court reporter certification and continuing education; transcript certification and retention rules; protective orders and confidential designations; some states bar contracting with a party to the case) | unverified (inside 561492) | 2 |
| `immigrationPractice` | Immigration law practice or accredited representative: family, employment and humanitarian petitions and applications before USCIS, the State Department and immigration court, with RFEs, priority dates and client document collection | 541110, 541199 | solo small | FIN CRM WORK DOCS MAIL PEOPLE BOOK +matters +trust +firmCompliance +immigrationPetitions +uscisRequests +priorityDates +immigrationDocuments +employerImmigration | `industry.legal` (all four), `common.document`, `common.party`, `business.invoice`, `industry.publicSector.permit` | immigrationCase, beneficiary, petitionForm, uscisReceipt, rfeNotice, priorityDate, visaBulletin, immigrantDocument, laborCertification, publicAccessFile | P2 (identity documents, A-numbers, passports and criminal history of beneficiaries; Rule 1.15 trust accounting; DOJ rules on recognized organizations and accredited representatives; state notario fraud laws; DOL public access files for H-1B LCAs) | unverified (inside 541110) | 2 |
| `droneServices` | Drone services company: Part 107 pilots fly mapping, survey, inspection, real estate and media jobs, with waivers and airspace authorisations, flight logs and processed deliverables | 541370, 481219 (media work also 541922, unverified) | solo small | BOOK CRM FIN WORK FIELD ASSET DOCS PEOPLE MAIL +dronePilots +flightAuthorizations +droneFlightLogs +droneMapping +droneInspections | `common.asset`, `common.place`, `common.media`, `business.workEffort`, `business.invoice`, `industry.publicSector.license` | remotePilot, part107Certificate, droneAircraft, airspaceAuthorization, part107Waiver, flightLog, missionPlan, groundControlPoint, mapDeliverable, droneFinding | P1 (FAA Part 107: remote pilot certificate and recurrent training, aircraft registration and Remote ID, LAANC or DroneZone authorisations, waivers; accident reports to the FAA within 10 days; state privacy and trespass laws on imagery) | unverified | 2 |
| `ipLawFirm` | Patent and trademark firm: prosecutes patent and trademark applications before the USPTO and foreign offices, dockets office actions and statutory bars, pays maintenance fees and annuities, and watches marks | 541110, 541199 (patent agents) | solo small ent | FIN CRM WORK DOCS MAIL PEOPLE +matters +trust +firmCompliance +patentProsecution +trademarkPortfolio +ipDocketing +ipAnnuities +foreignAssociates | `industry.legal` (all four), `common.document`, `common.party`, `business.invoice`, `business.payment`, `business.procurement` | patentApplication, patentFamily, officeAction, priorityClaim, trademarkApplication, trademarkRegistration, ipDeadline, maintenanceFee, foreignAssociate, inventionDisclosure | P2 (USPTO practitioner registration and conduct rules; the duty of disclosure; export control on unfiled technical data sent abroad; confidentiality of unpublished applications; Rule 1.15 trust accounting) | unverified (inside 541110) | 2 |
| localNewspaper | Local newspaper | 513110 | smallBusiness | FIN CRM PEOPLE SUBS MKT DOCS +newsroom | `business.subscription`, `common.document` | story, legalNotice | P0 | not looked up | 2 |
| cameraRentalHouse | Camera, lighting and grip rental house | 532490 | smallBusiness | FIN INV CRM ASSET DOCS +rentalHouse | `common.asset`, `business.pricing` | rentalKit, rentalQuote | P0 | not looked up | 3 |
| creditUnion | Credit union | 522130 | nonProfit | FIN CRM PEOPLE DOCS MAIL +creditUnionOps | `business.payment`, `common.party`, `common.compliance` | shareAccount, loanApplication, currencyReport | P3 | not looked up | 2 |
| checkCasher | Check casher and money transmitter | 522390 | soleProprietor smallBusiness | FIN CRM PEOPLE DOCS +moneyServices | `business.payment`, `common.compliance` | checkCashed, transfer | P3 | not looked up | 3 |
| independentAdjuster | Independent insurance adjuster | 524291 | soleProprietor smallBusiness | FIN CRM DOCS FIELD +claimFiles | `common.document`, `business.invoice` | claimFile, feeBill | P2 | not looked up | 3 |
| premiumFinance | Premium finance company | 522298 | smallBusiness | FIN CRM DOCS MAIL +premiumFinanceOps | `business.payment`, `common.agreement` | financeAgreement, cancelNotice | P2 | not looked up | 3 |
| manufacturedHomeCommunity | Manufactured home community | 531190 | smallBusiness | FIN CRM DOCS MAIL ASSET +homeSites | `industry.realEstate.property`, `industry.realEstate.lease` | homeSite, meterReading | P1 | not looked up | 2 |
| billboardCompany | Outdoor advertising company | 541850 | smallBusiness | FIN CRM DOCS ASSET +outdoorAds | `common.asset`, `common.agreement`, `common.place` | face, flight, groundLease | P0 | not looked up | 3 |
| studentHousing | Student housing leased by the bed | 531110 | smallBusiness enterprise | FIN CRM DOCS MAIL BOOK +leasing +bedLeasing | `industry.realEstate.property`, `industry.realEstate.lease` | bed, roommatePreference | P1 | not looked up | 3 |
| landSurveyor | Land surveyor | 541370 | soleProprietor smallBusiness | FIN CRM DOCS FIELD +surveys | `common.place`, `common.document` | survey, controlPoint | P0 | not looked up | 2 |
| ediscoveryVendor | E-discovery vendor | 541199 | smallBusiness | FIN CRM PEOPLE DOCS +reviewPlatform | `common.document` | reviewDocument, production | P2 | not looked up | 3 |
| calibrationLab | Calibration laboratory | 541380 | smallBusiness | FIN CRM DOCS ASSET +calibrations | `common.asset`, `common.document` | calibration, standard | P0 | not looked up | 3 |
| wideFormatPrinter | Wide-format print bureau | 323111 | smallBusiness | FIN INV CRM DOCS +wideFormat | `business.order` | printJob, mediaRoll | P0 | not looked up | 3 |
| stockPhotoAgency | Stock photo and footage agency | 519130 | smallBusiness | FIN CRM DOCS SUBS +stockLicensing | `common.media`, `common.agreement` | asset, licence, release | P1 | not looked up | 3 |
| cableTvProducer | Local access TV producer | 516210 | nonProfit | FIN CRM PEOPLE ASSET DOCS +accessTv | `common.media`, `common.event` | program, playout | P0 | not looked up | 3 |
| bankBranch | Community bank | 522110 | smallBusiness | FIN CRM PEOPLE DOCS MAIL +bankOps | `business.payment`, `common.compliance` | deposit, loan, hold | P3 | not looked up | 2 |
| autoLender | Buy-here-pay-here auto lender | 522220 | smallBusiness | FIN CRM DOCS +autoNotes | `business.payment`, `common.asset` | note, repossession | P2 | not looked up | 3 |
| crowdfundingPortal | Crowdfunding portal | 523999 | smallBusiness | FIN CRM DOCS +offerings | `business.payment`, `common.compliance` | offering, commitment | P2 | not looked up | 3 |
| taxPreparerSeasonal | Seasonal tax preparation office | 541213 | soleProprietor smallBusiness | FIN CRM BOOK DOCS +taxSeason | `common.document` | return, efileAck | P1 | not looked up | 2 |
| reverseMortgage | Reverse mortgage lender | 522292 | smallBusiness | FIN CRM DOCS +homeEquity | `business.payment`, `common.agreement` | loan, setAside | P2 | not looked up | 3 |
| hoaManager | Homeowners association management | 531311 | smallBusiness | FIN CRM DOCS MAIL +hoaOps | `industry.realEstate.property`, `common.membership` | violation, architecturalRequest | P1 | not looked up | 2 |
| shortTermRentalManager | Vacation rental manager | 531311 | smallBusiness | FIN CRM BOOK FIELD DOCS +rentalTurnovers | `industry.realEstate.property`, `business.appointment` | turnover, ownerStatement | P1 | not looked up | 3 |
| courtInterpreters | Court interpreter agency | 541930 | smallBusiness | FIN CRM PEOPLE BOOK +interpreting | `business.appointment` | assignment, certification | P1 | not looked up | 3 |
| patentDraftsman | Patent illustrator | 541340 | soleProprietor | FIN CRM DOCS +patentFigures | `common.document` | figure, sheet | P0 | not looked up | 3 |
| materialsTestingLab | Construction materials testing lab | 541380 | smallBusiness | FIN CRM PEOPLE DOCS +fieldTesting | `common.document` | compactionTest, proctor | P1 | not looked up | 3 |
| mysteryShopper | Mystery shopping company | 541910 | smallBusiness | FIN CRM PEOPLE +mysteryShops | `business.marketing` | shop, score | P0 | not looked up | 3 |
| kitchenDesigner | Kitchen and bath design firm | 541410 | soleProprietor smallBusiness | FIN CRM DOCS BOOK +kitchenDesign | `business.pricing` | cabinetRun, elevation | P0 | not looked up | 3 |
| tvStation | Local TV station | 516120 | smallBusiness | FIN CRM PEOPLE ASSET DOCS +tvNewsroom | `common.media` | rundown, alert | P1 | not looked up | 3 |
| benefitsTpa | Benefits administrator | 524292 | smallBusiness | FIN CRM PEOPLE DOCS +claimsAdmin | `business.payment` | claim, eob | P2 | not looked up | 3 |
| backgroundScreening | Background screening company | 561611 | smallBusiness | FIN CRM DOCS +screening | `common.party`, `common.compliance` | order, adverseAction | P2 | not looked up | 3 |
| payrollBureau | Payroll bureau | 541214 | smallBusiness | FIN CRM DOCS +payrollRuns | `business.payment` | payRun | P2 | not looked up | 3 |
| clinicalResearchSite | Clinical research site | 541715 | smallBusiness | FIN CRM PEOPLE DOCS +studyVisits | `industry.healthcare.patient` | visit, payment | P3 | not looked up | 3 |
| escrowCompany | Escrow company | 531390 | smallBusiness | FIN CRM DOCS +escrow | `business.payment`, `common.agreement` | escrow, disbursement | P2 | not looked up | 3 |
| lossControl | Insurance loss control inspector | 524298 | soleProprietor smallBusiness | FIN CRM DOCS +lossControl | `common.place` | survey, recommendation | P1 | not looked up | 3 |
| suretyAgency | Surety bond agency | 524210 | smallBusiness | FIN CRM DOCS +bonds | `common.agreement` | bond, obligee | P1 | not looked up | 3 |
| cropInsuranceAgency | Crop insurance agency | 524210 | smallBusiness | FIN CRM DOCS +cropPolicies | `common.place`, `common.agreement` | acreage, policy | P1 | not looked up | 3 |
| medicalBilling | Medical billing service | 561499 | smallBusiness | FIN CRM DOCS +denials | `business.payment` | claim, denial | P2 | not looked up | 3 |
| localMagazine | City magazine | 513120 | smallBusiness | FIN CRM DOCS +adBook | `common.media`, `business.marketing` | ad, issue | P0 | not looked up | 3 |
| genealogist | Genealogy researcher | 541990 | soleProprietor | FIN CRM DOCS +familyResearch | `common.party`, `common.document` | ancestor, source | P0 | not looked up | 3 |
| environmentalConsultant | Environmental consultant | 541620 | smallBusiness | FIN CRM PEOPLE DOCS +envSampling | `common.place`, `common.document` | sample, custody | P1 | not looked up | 3 |
| equipmentLessor | Equipment leasing company | 532490 | smallBusiness | FIN CRM DOCS +leases | `common.asset`, `common.agreement` | lease, residual | P1 | not looked up | 3 |
| transferAgent | Stock transfer agent | 523991 | smallBusiness | FIN CRM DOCS +shareRegister | `common.party` | holder, certificate | P2 | not looked up | 3 |
| trustCompany | Trust company | 523991 | smallBusiness | FIN CRM DOCS +trusts | `common.agreement`, `business.payment` | trust, distribution | P2 | not looked up | 3 |
| domainRegistrar | Domain and hosting reseller | 518210 | smallBusiness | FIN CRM SUBS +domains | `common.asset` | domain, renewal | P0 | not looked up | 3 |
| toolLibrary | Tool lending library | 519210 | nonProfit | CRM ASSET SUBS +toolLending | `common.asset`, `common.membership` | tool, loan | P0 | not looked up | 3 |
| craneRental | Crane rental | 532412 | smallBusiness | FIN CRM PEOPLE ASSET DOCS +craneJobs | `common.asset` | crane, chart | P1 | not looked up | 3 |
| partyRental | Party and tent rental | 532289 | smallBusiness | FIN INV CRM PEOPLE LOG +partyOrders | `common.asset`, `business.order` | order, pull | P0 | not looked up | 3 |
| locationScout | Film location scout | 512199 | soleProprietor smallBusiness | FIN CRM DOCS +locationFiles | `common.place`, `common.agreement` | location, agreement | P0 | not looked up | 3 |
| postHouse | Post-production house | 512191 | smallBusiness | FIN PEOPLE CRM +postJobs | `common.media`, `business.workEffort` | edl, notes | P1 | not looked up | 3 |
| musicPublisher | Music publisher | 512230 | smallBusiness | FIN CRM DOCS +catalogRights | `common.media`, `common.agreement` | split, royalty | P1 | not looked up | 3 |
| yearbookPublisher | Yearbook publisher | 513130 | smallBusiness | FIN CRM DOCS +yearbookPages | `common.media`, `business.order` | ladder, proof | P1 | not looked up | 3 |
| towerCompany | Wireless tower owner | 517112 | smallBusiness | FIN ASSET DOCS +towerSites | `common.asset`, `common.agreement` | antenna, lease | P2 | not looked up | 3 |
| dataRecovery | Data recovery lab | 518210 | soleProprietor smallBusiness | FIN CRM +recoveryCases | `business.support`, `business.order` | drive, recovery | P0 | not looked up | 3 |
| mortgageServicer | Mortgage servicer | 522390 | smallBusiness | FIN DOCS CRM +servicingDesk | `common.agreement`, `business.payment` | escrow, delinquency | P2 | not looked up | 3 |
| captiveManager | Captive insurance manager | 524298 | smallBusiness | FIN DOCS +captiveCells | `common.agreement`, `business.payment` | loss, cell | P2 | not looked up | 3 |
| publicAdjuster | Public adjuster | 524291 | soleProprietor smallBusiness | FIN CRM DOCS +adjusterClaims | `common.agreement`, `common.place` | contents, sketch | P1 | not looked up | 3 |
| farmCredit | Farm credit association | 522292 | smallBusiness | FIN DOCS CRM +farmLoans | `common.agreement`, `common.asset` | collateral, line | P2 | not looked up | 3 |
| microlender | Microfinance lender | 522298 | nonProfit | FIN CRM +microloans | `common.agreement`, `business.payment` | group, repayment | P1 | not looked up | 3 |
| creBroker | Commercial real estate broker | 531210 | smallBusiness | FIN CRM DOCS +leasingDeals | `industry.realEstate.property`, `business.marketing` | stack, tour | P1 | not looked up | 3 |
| farmlandManager | Farmland manager | 531390 | smallBusiness | FIN DOCS +farmLeases | `common.agreement`, `industry.realEstate.property` | lease, share | P1 | not looked up | 3 |
| mineralRights | Mineral rights manager | 533110 | smallBusiness | FIN DOCS +royaltyDecks | `common.agreement`, `business.payment` | division, deck | P1 | not looked up | 3 |
| licensingAgency | Brand licensing agency | 533110 | smallBusiness | FIN CRM DOCS +licenseDeals | `common.agreement`, `business.product` | approval, guarantee | P1 | not looked up | 3 |
| avRental | Event AV rental house | 532490 | smallBusiness | FIN INV ASSET CRM +gigKits | `common.asset`, `common.event` | kit, signal | P1 | not looked up | 3 |
| costumeRental | Costume rental | 532281 | soleProprietor smallBusiness | FIN INV CRM +costumeFittings | `business.order`, `common.asset` | costume, fitting | P0 | not looked up | 3 |
| boatRental | Boat rental | 532284 | smallBusiness | FIN ASSET POS +boatRentals | `common.asset`, `business.appointment` | boat, waiver | P0 | not looked up | 3 |
| patentSearch | Patent search firm | 541199 | soleProprietor smallBusiness | FIN CRM DOCS +priorArt | `industry.legal.filing`, `common.document` | art, claim | P0 | not looked up | 3 |
| acousticsConsultant | Acoustical consultant | 541330 | soleProprietor smallBusiness | FIN CRM DOCS +noiseStudies | `common.place`, `common.compliance` | noise, reading | P0 | not looked up | 3 |
| audiobookStudio | Audiobook production studio | 512240 | smallBusiness | FIN CRM +narrationSessions | `common.media`, `business.workEffort` | pickup, qc | P1 | not looked up | 3 |
| soundDesign | Sound design studio | 512240 | soleProprietor smallBusiness | FIN CRM +soundSessions | `common.media` | cue | P0 | not looked up | 3 |
| cardPublisher | Greeting card publisher | 513191 | smallBusiness | FIN INV CRM +cardLines | `common.media`, `business.product` | line | P1 | not looked up | 3 |
| bulletinPublisher | Church bulletin publisher | 513199 | smallBusiness | FIN CRM +bulletinAds | `common.media`, `business.marketing` | ad, page | P1 | not looked up | 3 |
| merchantIso | Merchant services agent | 522320 | smallBusiness | FIN CRM DOCS +merchantBoarding | `common.agreement`, `business.payment` | application, residual | P1 | not looked up | 3 |
| factoringCompany | Invoice factoring company | 522299 | smallBusiness | FIN CRM DOCS +invoiceFactoring | `business.payment`, `common.agreement` | schedule, reserve | P1 | not looked up | 3 |
| businessBroker | Business broker | 523910 | soleProprietor smallBusiness | FIN CRM DOCS +businessListings | `common.agreement`, `business.marketing` | financials, nda | P1 | not looked up | 3 |
| mga | Managing general agency | 524210 | smallBusiness | FIN DOCS CRM +mgaSubmissions | `common.agreement` | authority, submission | P2 | not looked up | 3 |
| compGroup | Workers comp self-insured group | 524298 | nonProfit | FIN DOCS +groupClaims | `common.agreement`, `common.compliance` | mod | P2 | not looked up | 3 |
| aptLocator | Apartment locator | 531210 | soleProprietor smallBusiness | FIN CRM +renterSearches | `industry.realEstate.property` | tour, referral | P0 | not looked up | 3 |
| relocationCompany | Relocation management company | 531390 | smallBusiness | FIN CRM DOCS +transferees | `common.party`, `business.appointment` | budget, tour | P1 | not looked up | 3 |
| trailerRental | Utility trailer rental | 532120 | smallBusiness | FIN ASSET POS +trailerFleet | `common.asset` | hitch, yard | P0 | not looked up | 3 |
| scaffoldRental | Scaffold rental and erection | 532412 | smallBusiness | FIN ASSET FIELD +scaffoldJobs | `common.asset`, `common.compliance` | tag, elevation | P1 | not looked up | 3 |
| expertWitness | Expert witness practice | 541990 | soleProprietor smallBusiness | FIN DOCS +expertEngagements | `industry.legal.filing` | deposition, exhibit | P0 | not looked up | 3 |
| forensicAccountant | Forensic accountant | 541211 | soleProprietor smallBusiness | FIN DOCS +tracingCases | `industry.legal.filing`, `business.payment` | tracing, loss | P1 | not looked up | 3 |
| landscapeArchitect | Landscape architect | 541320 | smallBusiness | FIN CRM DOCS +plantingPlans | `common.place`, `business.order` | planting, schedule | P1 | not looked up | 3 |
| trafficEngineer | Traffic engineering firm | 541330 | smallBusiness | FIN DOCS +trafficStudies | `common.place` | count, timing | P1 | not looked up | 3 |
| geotechLab | Geotechnical engineer | 541330 | smallBusiness | FIN DOCS FIELD +boreholes | `common.place`, `common.compliance` | boring | P1 | not looked up | 3 |
| lightingDesigner | Lighting designer | 541490 | soleProprietor smallBusiness | FIN CRM DOCS +lightingPlots | `common.place`, `business.product` | photometric, fixture | P0 | not looked up | 3 |
| grantWriter | Grant writer | 541990 | soleProprietor smallBusiness | FIN DOCS CRM +grantPipeline | `common.document`, `common.agreement` | deadline, budget | P0 | not looked up | 3 |
| mapPublisher | Map publisher | 513199 | smallBusiness | FIN INV CRM +mapSheets | `common.media`, `business.product` | sheet, revision | P1 | not looked up | 3 |
| animationStudio | Animation studio | 512110 | smallBusiness | FIN PEOPLE CRM +shotBoard | `common.media`, `business.workEffort` | shot | P1 | not looked up | 3 |
| filmDistributor | Independent film distributor | 512120 | smallBusiness | FIN CRM DOCS +filmBookings | `common.agreement`, `common.media` | booking, settle | P1 | not looked up | 3 |
| satelliteInstaller | Satellite and antenna installer | 517410 | soleProprietor smallBusiness | FIN FIELD +dishInstalls | `business.workEffort` | aim | P0 | not looked up | 3 |
| pensionAdministrator | Pension plan administrator | 524292 | smallBusiness | FIN DOCS +pensionBenefits | `common.agreement`, `business.payment` | benefit, election | P2 | not looked up | 3 |
| hardMoneyLender | Construction lender | 522292 | smallBusiness | FIN DOCS CRM +constructionDraws | `common.agreement`, `business.payment` | draw | P1 | not looked up | 3 |
| petInsurer | Pet insurance company | 524126 | smallBusiness | FIN DOCS CRM +petClaims | `common.agreement`, `personal.pets` | claim | P1 | not looked up | 3 |
| reinsuranceBroker | Reinsurance broker | 524210 | smallBusiness | FIN DOCS CRM +treatyPlacements | `common.agreement` | layer, slip | P2 | not looked up | 3 |
| exchangeAccommodator | 1031 exchange accommodator | 531390 | smallBusiness | FIN DOCS +exchangeFiles | `common.agreement`, `industry.realEstate.property` | deadline | P1 | not looked up | 3 |
| tuxedoRental | Tuxedo rental | 532281 | soleProprietor smallBusiness | FIN POS INV +formalwearParties | `business.order` | fitting, party | P0 | not looked up | 3 |
| actuarialFirm | Actuarial consulting firm | 541612 | smallBusiness | FIN DOCS +actuarialStudies | `common.document` | rate, reserve | P2 | not looked up | 3 |
| tradeShowExhibits | Trade show exhibit builder | 541850 | smallBusiness | FIN INV CRM +exhibitBuilds | `business.order`, `common.event` | booth, crate | P1 | not looked up | 3 |
| prFirm | Public relations firm | 541820 | smallBusiness | FIN CRM +mediaPitches | `business.marketing` | pitch, coverage | P1 | not looked up | 3 |
| energyAuditor | Home energy auditor | 541690 | soleProprietor smallBusiness | FIN FIELD +energyAudits | `common.place`, `common.document` | blower, upgrade | P0 | not looked up | 3 |
| historicPreservation | Historic preservation consultant | 541310 | soleProprietor smallBusiness | FIN DOCS +facadeSurveys | `common.place`, `common.document` | survey | P1 | not looked up | 3 |
| structuralEngineer | Structural engineer | 541330 | smallBusiness | FIN DOCS +beamChecks | `common.place`, `common.document` | beam | P1 | not looked up | 3 |
| hydrographicSurvey | Hydrographic surveyor | 541370 | smallBusiness | FIN FIELD ASSET +soundingRuns | `common.place` | sounding | P1 | not looked up | 3 |
| radonTester | Radon testing service | 541380 | soleProprietor smallBusiness | FIN FIELD +radonTests | `common.place`, `common.compliance` | test | P0 | not looked up | 3 |
| foodSafetyConsultant | Food safety consultant | 541690 | soleProprietor smallBusiness | FIN DOCS +haccpPlans | `common.compliance` | haccp | P1 | not looked up | 3 |
| mediationPractice | Mediation practice | 541199 | soleProprietor smallBusiness | FIN DOCS BOOK +mediations | `industry.legal.filing`, `business.appointment` | session, term | P0 | not looked up | 3 |
| newsletterPublisher | Newsletter publisher | 513199 | soleProprietor smallBusiness | FIN SUBS +issueCalendar | `common.media` | issue | P0 | not looked up | 3 |
| captioningService | Captioning service | 512191 | smallBusiness | FIN PEOPLE +captionJobs | `common.media`, `business.workEffort` | job | P1 | not looked up | 3 |
| voiceoverStudio | Voiceover studio | 512240 | soleProprietor smallBusiness | FIN BOOK +boothBookings | `business.appointment`, `common.media` | booth | P0 | not looked up | 3 |
| fontFoundry | Type foundry | 513210 | soleProprietor smallBusiness | FIN CRM +fontSales | `common.agreement`, `business.product` | license | P0 | not looked up | 3 |
| webHosting | Web hosting company | 518210 | smallBusiness | FIN SUBS ASSET +hostingRacks | `common.asset` | rack | P1 | not looked up | 3 |
| fiberBuilder | Fiber network builder | 517111 | smallBusiness | FIN FIELD ASSET +fiberRollout | `common.place`, `business.workEffort` | splice, drop | P1 | not looked up | 3 |
| taxResolution | Tax resolution firm | 541213 | smallBusiness | FIN DOCS CRM +taxCases | `common.document`, `common.party` | case | P1 | not looked up | 3 |
| estatePlanner | Estate planning practice | 541110 | soleProprietor smallBusiness | FIN DOCS BOOK +estatePlans | `industry.legal.filing`, `common.document` | binder | P0 | not looked up | 3 |
| floodZoneDetermination | Flood zone determination | 541990 | smallBusiness | FIN DOCS +floodCerts | `common.place`, `common.document` | zone, cert | P1 | not looked up | 3 |
| bankruptcyFirm | Bankruptcy practice | 541110 | smallBusiness | FIN DOCS +chapterPlans | `industry.legal.filing`, `business.payment` | plan | P1 | not looked up | 3 |
| familyLawFirm | Family law practice | 541110 | smallBusiness | FIN DOCS BOOK +parentingPlans | `industry.legal.filing`, `common.party` | schedule | P1 | not looked up | 3 |
| realEstatePhotographer | Real estate photographer | 541922 | soleProprietor smallBusiness | FIN BOOK +listingShoots | `business.appointment` | shoot | P0 | not looked up | 3 |
| medicalEquipmentRental | Medical equipment rental | 532283 | smallBusiness | FIN ASSET +rentalUnits | `common.asset`, `business.order` | unit | P1 | not looked up | 3 |
| stagingCompany | Home staging company | 541410 | smallBusiness | FIN INV +stagingJobs | `business.inventory`, `common.place` | inventory, room | P1 | not looked up | 3 |
| gisConsultant | GIS consultant | 541370 | smallBusiness | FIN DOCS +parcelMapping | `common.place` | layer | P1 | not looked up | 3 |
| accessibilityConsultant | Accessibility consultant | 541690 | soleProprietor smallBusiness | FIN DOCS +accessSurveys | `common.compliance`, `common.place` | finding, ramp | P0 | not looked up | 3 |
| fireProtectionEngineer | Fire protection engineer | 541330 | smallBusiness | FIN DOCS +sprinklerDesigns | `common.compliance`, `common.place` | sprinkler | P1 | not looked up | 3 |
| arboristConsultant | Consulting arborist | 541690 | soleProprietor smallBusiness | FIN FIELD DOCS +treeInventories | `common.place`, `common.document` | tree | P0 | not looked up | 3 |
| usabilityLab | Usability testing lab | 541910 | smallBusiness | FIN BOOK +usabilityStudies | `common.document` | task | P1 | not looked up | 3 |
| sportsAgent | Sports agency | 711410 | smallBusiness | FIN CRM DOCS +athleteContracts | `common.agreement`, `common.party` | contract | P1 | not looked up | 3 |
| boardGamePublisher | Board game publisher | 513199 | smallBusiness | FIN INV CRM +gameProduction | `business.product`, `common.media` | component, print run | P1 | not looked up | 3 |
| musicLibrary | Production music library | 512230 | smallBusiness | FIN DOCS CRM +cueLicensing | `common.media`, `common.agreement` | cue, license | P1 | not looked up | 3 |
| scanningBureau | Document scanning bureau | 518210 | smallBusiness | FIN PEOPLE DOCS +scanJobs | `common.document`, `business.order` | batch, pages | P1 | not looked up | 3 |
| taxLienInvestor | Tax lien investor | 523999 | smallBusiness | FIN DOCS +lienBook | `common.place`, `business.payment` | lien, redemption | P1 | not looked up | 3 |
| fixFlipLender | Hard money lender | 522292 | smallBusiness | FIN DOCS CRM +fixFlipLoans | `common.agreement`, `common.place` | draw, loan to value | P1 | not looked up | 3 |
| rentToOwn | Rent-to-own store | 532310 | smallBusiness | FIN INV POS CRM +leaseAccounts | `common.agreement`, `business.payment` | payment, pickup | P1 | not looked up | 3 |
| rvStorage | RV and boat storage lot | 531130 | soleProprietor smallBusiness | FIN BOOK SUBS +storageLot | `common.place`, `common.agreement` | space, gate | P0 | not looked up | 3 |
| bounceHouseRental | Bounce house rental | 532284 | soleProprietor smallBusiness | FIN BOOK ASSET +bounceBookings | `common.asset`, `business.appointment` | delivery, setup | P0 | not looked up | 3 |
| bikeRental | Bike rental shop | 532284 | smallBusiness | FIN POS ASSET +bikeFleet | `common.asset` | fleet, return | P0 | not looked up | 3 |
| huntingLeaseBroker | Hunting lease broker | 531210 | soleProprietor smallBusiness | FIN DOCS CRM +leaseTracts | `common.place`, `common.agreement` | tract, lease | P0 | not looked up | 3 |
| injuryPractice | Personal injury practice | 541110 | smallBusiness | FIN DOCS CRM +injuryClaims | `business.support`, `common.document` | treatment, specials | P1 | not looked up | 3 |
| elderLaw | Elder law practice | 541110 | soleProprietor smallBusiness | FIN DOCS +elderPlans | `common.party`, `common.document` | look-back, benefits | P0 | not looked up | 3 |
| modelMaker | Architectural model maker | 541490 | soleProprietor smallBusiness | FIN CRM +modelBuilds | `business.order` | scale, part | P0 | not looked up | 3 |
| forensicEngineer | Forensic engineer | 541330 | smallBusiness | FIN DOCS PEOPLE +failureCases | `business.support`, `common.document` | site, evidence | P1 | not looked up | 3 |
| wetlandConsultant | Wetland delineation consultant | 541620 | soleProprietor smallBusiness | FIN DOCS FIELD +wetlandDelineation | `common.place`, `common.compliance` | plot, boundary | P0 | not looked up | 3 |
| archaeologyFirm | Archaeology consulting firm | 541720 | smallBusiness | FIN PEOPLE DOCS FIELD +surveyPits | `common.place`, `common.compliance` | test pit, artifact | P1 | not looked up | 3 |
| reserveStudy | Reserve study firm | 541219 | soleProprietor smallBusiness | FIN DOCS +reservePlans | `common.asset`, `business.payment` | component, funding | P0 | not looked up | 3 |
| costSegregation | Cost segregation firm | 541219 | smallBusiness | FIN DOCS +costSegStudies | `common.asset` | class, life | P1 | not looked up | 3 |
| waterLab | Water testing lab | 541380 | smallBusiness | FIN DOCS PEOPLE +waterSamples | `common.compliance`, `business.order` | sample, analyte | P1 | not looked up | 3 |
| mobileVet | Mobile veterinarian | 541940 | soleProprietor smallBusiness | FIN BOOK FIELD +houseCalls | `business.appointment`, `common.party` | route, visit | P0 | not looked up | 3 |
| greetingCardPublisher | Greeting card publisher | 511191 | smallBusiness | FIN INV CRM +cardLine | `business.product`, `business.order` | fold, rack | P1 | not looked up | 3 |
| sheetMusicPublisher | Sheet music publisher | 512230 | smallBusiness | FIN CRM DOCS +scoreCatalog | `business.product` | engraving, royalty | P1 | not looked up | 3 |
| foleyStudio | Foley studio | 512240 | soleProprietor smallBusiness | FIN BOOK CRM +foleySessions | `business.order`, `business.work` | cue, pit | P0 | not looked up | 3 |
| castingOffice | Casting office | 512191 | smallBusiness | FIN BOOK CRM +castingCalls | `common.party`, `business.appointment` | role, audition | P1 | not looked up | 3 |
| fundraisingConsultant | Fundraising consultant | 541611 | soleProprietor smallBusiness | FIN CRM +capitalCampaigns | `business.project`, `common.party` | gift, campaign | P0 | not looked up | 3 |
| focusGroupFacility | Focus group facility | 541910 | smallBusiness | FIN BOOK CRM +focusSessions | `business.appointment`, `common.place` | room, screener | P1 | not looked up | 3 |
| valuationFirm | Business valuation firm | 541219 | smallBusiness | FIN CRM DOCS +valuations | `business.project` | value, comparable | P1 | not looked up | 3 |
| royaltyFund | Music royalty fund | 523940 | smallBusiness | FIN DOCS +catalogHoldings | `common.asset` | catalog, earnings | P1 | not looked up | 3 |
| enrolledAgent | Enrolled agent | 541213 | soleProprietor smallBusiness | FIN CRM DOCS +taxResolution | `common.party`, `common.compliance` | notice, installment | P0 | not looked up | 3 |
| apostilleService | Apostille service | 541199 | soleProprietor smallBusiness | FIN CRM DOCS +apostilleOrders | `business.order` | document, route | P0 | not looked up | 3 |
| trademarkFirm | Trademark law firm | 541110 | smallBusiness | FIN CRM DOCS +markPortfolio | `common.compliance`, `business.project` | mark, deadline | P1 | not looked up | 3 |
| towerLeaseAdvisor | Cell tower lease advisor | 531190 | soleProprietor smallBusiness | FIN CRM DOCS +towerLeases | `common.place`, `common.asset` | rent, site | P0 | not looked up | 3 |
| hangarRental | Aircraft hangar rental | 531120 | smallBusiness | FIN CRM +hangarRows | `common.place`, `common.party` | hangar, waitlist | P1 | not looked up | 3 |
| soilLab | Soil testing lab | 541380 | smallBusiness | FIN INV PEOPLE +soilTesting | `business.order`, `common.compliance` | nutrient, sample | P1 | not looked up | 3 |
| assayOffice | Assay office | 541380 | smallBusiness | FIN PEOPLE DOCS +assays | `business.order`, `common.compliance` | fire assay, certificate | P1 | not looked up | 3 |
| timeshareResale | Timeshare resale broker | 531210 | soleProprietor smallBusiness | FIN CRM +resaleWeeks | `common.asset`, `common.party` | week, listing | P0 | not looked up | 3 |
| propertyTaxConsultant | Property tax consultant | 541219 | soleProprietor smallBusiness | FIN CRM DOCS +taxAppeals | `common.place`, `common.compliance` | appeal, assessment | P0 | not looked up | 3 |
| aerialMapping | Drone mapping firm | 541370 | smallBusiness | FIN ASSET CRM +mappingJobs | `business.project`, `common.place` | flight grid, deliverable | P1 | not looked up | 3 |
| subtitleStudio | Subtitle studio | 512191 | smallBusiness | FIN PEOPLE CRM +subtitleJobs | `business.work`, `business.order` | timing, language | P1 | not looked up | 3 |
| pollingFirm | Polling firm | 541910 | smallBusiness | FIN PEOPLE +pollFieldwork | `business.project` | quota, shift | P1 | not looked up | 3 |
| dubbingStudio | Dubbing studio | 512191 | smallBusiness | FIN CRM PEOPLE DOCS +dubLoops | `business.project`, `business.work` | loop, actor | P1 | not looked up | 3 |
| probateResearcher | Probate researcher | 541199 | soleProprietor smallBusiness | FIN CRM DOCS +probateLeads | `business.project`, `common.party` | estate, filing | P0 | not looked up | 3 |
| heirFinder | Heir search firm | 541199 | smallBusiness | FIN CRM DOCS +heirSearch | `business.project`, `common.party` | heir, agreement | P1 | not looked up | 3 |
| arbitrator | Arbitrator | 541199 | soleProprietor smallBusiness | FIN BOOK DOCS +arbCases | `business.project`, `common.party` | case, award | P0 | not looked up | 3 |
| cartographer | Map maker | 541370 | soleProprietor smallBusiness | FIN CRM DOCS +mapJobs | `business.project` | map, layer | P0 | not looked up | 3 |
| skipTracer | Skip tracer | 561450 | soleProprietor smallBusiness | FIN CRM DOCS +skipCases | `business.work`, `common.party` | subject, lead | P0 | not looked up | 3 |
| fineArtAppraiser | Fine art appraiser | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +artAppraisals | `business.project`, `common.asset` | work, comparable | P0 | not looked up | 3 |
| gemLab | Gem grading lab | 541380 | smallBusiness | FIN CRM DOCS +gemReports | `business.work`, `business.product` | stone, report | P1 | not looked up | 3 |
| documentExaminer | Forensic document examiner | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +docExams | `business.project` | exhibit, finding | P0 | not looked up | 3 |
| polygraphExaminer | Polygraph examiner | 561611 | soleProprietor smallBusiness | FIN BOOK DOCS +polygraphExams | `business.appointment` | exam, question | P0 | not looked up | 3 |
| accidentReconstruction | Accident reconstruction firm | 541990 | smallBusiness | FIN CRM DOCS +crashScenes | `business.project`, `common.place` | scene, vehicle | P1 | not looked up | 3 |
| livestockInsurance | Livestock insurance agency | 524210 | smallBusiness | FIN CRM DOCS +herdPolicies | `common.asset`, `common.compliance` | animal, policy | P1 | not looked up | 3 |
| travelInsurance | Travel insurance agency | 524210 | smallBusiness | FIN CRM DOCS +tripPolicies | `common.party`, `common.compliance` | trip, claim | P1 | not looked up | 3 |
| coinGrader | Coin grading service | 541990 | smallBusiness | FIN CRM DOCS +coinSlabs | `business.work`, `business.product` | coin, slab | P1 | not looked up | 3 |
| cardGrader | Trading card grading service | 541990 | smallBusiness | FIN CRM DOCS +cardSlabs | `business.work`, `business.product` | card, subgrade | P1 | not looked up | 3 |
| fireInvestigator | Fire investigator | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +fireScenes | `business.project`, `common.place` | scene, sample | P0 | not looked up | 3 |
| marineSurveyor | Marine surveyor | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +vesselSurveys | `business.project`, `common.asset` | vessel, finding | P0 | not looked up | 3 |
| cargoSurveyor | Cargo surveyor | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +cargoSurveys | `business.project`, `business.order` | shipment, damage | P0 | not looked up | 3 |
| averageAdjuster | Marine average adjuster | 524291 | soleProprietor smallBusiness | FIN CRM DOCS +averageCases | `business.project`, `common.party` | voyage, contribution | P0 | not looked up | 3 |
| weatherForecaster | Private weather forecaster | 541990 | soleProprietor smallBusiness | FIN CRM +siteForecasts | `business.work`, `common.place` | site, alert | P0 | not looked up | 3 |
| comicPublisher | Comic book publisher | 511130 | smallBusiness | FIN CRM DOCS +comicIssues | `business.project`, `common.document` | issue, page | P1 | not looked up | 3 |
| jingleStudio | Jingle and music-for-ads studio | 512240 | soleProprietor smallBusiness | FIN CRM BOOK DOCS +jingleSessions | `business.project`, `common.agreement` | session, split | P0 | not looked up | 3 |
| weddingVideographer | Wedding videographer | 512110 | soleProprietor smallBusiness | FIN CRM BOOK DOCS +weddingFilms | `business.project`, `business.customerRelationship` | wedding, edit | P0 | not looked up | 3 |
| currencyExchange | Currency exchange bureau | 523130 | smallBusiness | FIN POS LOG +fxCounter | `industry.retail.pointOfSale`, `common.compliance` | exchange, rate | P3 | not looked up | 3 |
| atmOperator | ATM operator | 522320 | smallBusiness | FIN ASSET FIELD +atmLoads | `common.asset`, `business.payment` | machine, cash load | P2 | not looked up | 3 |
| creditRepair | Credit repair firm | 561450 | smallBusiness | FIN CRM DOCS +creditDisputes | `business.customerRelationship`, `common.document` | dispute, bureau letter | P3 | not looked up | 3 |
| familyOffice | Single family office | 523940 | smallBusiness | FIN DOCS +familyHoldings | `business.accounting`, `common.agreement` | holding, capital call | P3 | not looked up | 3 |
| commissaryKitchen | Shared commissary kitchen | 531120 | smallBusiness | FIN CRM BOOK DOCS +kitchenSlots | `industry.hospitality.reservation`, `common.agreement` | kitchen slot, member | P1 | not looked up | 3 |
| photoStudioRental | Photo studio rental | 531120 | soleProprietor smallBusiness | FIN BOOK DOCS +studioBookings | `industry.hospitality.reservation`, `common.asset` | booking, condition | P0 | not looked up | 3 |
| rehearsalSpace | Music rehearsal rooms | 531120 | soleProprietor smallBusiness | FIN BOOK POS +rehearsalRooms | `industry.hospitality.reservation`, `common.asset` | room booking, backline | P0 | not looked up | 3 |
| industrialDesigner | Industrial design studio | 541420 | smallBusiness | FIN CRM WORK DOCS +designReviews | `business.project`, `common.document` | concept, review | P1 | not looked up | 3 |
| medicalIllustrator | Medical illustrator | 541430 | soleProprietor smallBusiness | FIN CRM DOCS +illustrationLicences | `business.project`, `common.agreement` | commission, licence | P0 | not looked up | 3 |
| juryConsultant | Jury consultant | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +jurorRatings | `business.project`, `business.customerRelationship` | juror rating, mock trial | P2 | not looked up | 3 |
| safetyConsultant | Workplace safety consultant | 541690 | soleProprietor smallBusiness | FIN CRM DOCS +safetyAudits | `business.project`, `common.compliance` | site audit, corrective action | P1 | not looked up | 3 |
| namingAgency | Brand naming agency | 541810 | soleProprietor smallBusiness | FIN CRM DOCS +nameCandidates | `business.project`, `common.document` | name candidate, screen | P0 | not looked up | 3 |
| calligrapher | Calligrapher | 541430 | soleProprietor smallBusiness | FIN CRM SHOP +envelopeOrders | `business.order`, `common.document` | envelope order, proof | P0 | not looked up | 3 |
| emergencyVet | Emergency and specialty animal hospital | 541940 | smallBusiness | FIN INV CRM PEOPLE LOG +erTriage | `business.customerRelationship`, `science.measurement` | triage, treatment order | P2 | not looked up | 3 |
| crosswordSyndicate | Crossword and puzzle syndicate | 519130 | soleProprietor smallBusiness | FIN CRM SUBS +puzzleQueue | `business.subscription`, `common.document` | puzzle, client paper | P0 | not looked up | 3 |
| radioSyndicator | Radio show syndicator | 516210 | smallBusiness | FIN CRM DOCS +affiliates | `business.customerRelationship`, `common.agreement` | affiliate, spot log | P1 | not looked up | 3 |
| audioTourProducer | Audio tour producer | 512290 | soleProprietor smallBusiness | FIN CRM DOCS +tourStops | `business.project`, `common.place` | stop, script | P0 | not looked up | 3 |
| titleLoan | Title loan lender | 522291 | smallBusiness | FIN DOCS LOG +titleLoans | `business.payment`, `common.agreement` | loan, lien | P3 | not looked up | 3 |
| investmentClub | Investment club | 523999 | nonProfit | FIN +clubHoldings | `business.accounting` | holding, member unit | P1 | not looked up | 3 |
| premiumAuditor | Insurance premium auditor | 524298 | soleProprietor smallBusiness | FIN DOCS +premiumAudits | `business.workEffort`, `common.document` | audit, class code | P1 | not looked up | 3 |
| pianoRental | Piano rental | 532289 | soleProprietor smallBusiness | FIN CRM +pianoRentals | `common.asset`, `common.agreement` | piano, move | P0 | not looked up | 3 |
| artLeasing | Art leasing for offices | 532490 | smallBusiness | FIN CRM +artPlacements | `common.asset`, `common.agreement` | piece, rotation | P1 | not looked up | 3 |
| mobileBillboard | Mobile billboard trucks | 541850 | soleProprietor smallBusiness | FIN CRM +truckCampaigns | `business.order`, `common.place` | campaign, route | P0 | not looked up | 3 |
| campingGearRental | Camping gear rental | 532284 | soleProprietor smallBusiness | FIN BOOK +gearKits | `common.asset`, `industry.hospitality.reservation` | kit, return | P0 | not looked up | 3 |
| ergonomicsConsultant | Ergonomics consultant | 541690 | soleProprietor smallBusiness | FIN CRM DOCS +workstations | `business.project`, `common.document` | workstation, finding | P1 | not looked up | 3 |
| packagingDesigner | Packaging designer | 541430 | soleProprietor smallBusiness | FIN CRM DOCS +dielines | `business.project`, `common.document` | dieline, project | P0 | not looked up | 3 |
| sustainabilityConsultant | Sustainability consultant | 541620 | soleProprietor smallBusiness | FIN CRM DOCS +emissionInventory | `business.project`, `science.measurement` | emission source, action | P1 | not looked up | 3 |
| exportCompliance | Export compliance consultant | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +exportScreens | `common.compliance`, `business.product` | screening, classification | P2 | not looked up | 3 |
| clinicalTrialMonitor | Clinical trial monitoring firm | 541715 | smallBusiness | FIN DOCS PEOPLE +monitorVisits | `business.project`, `common.compliance` | site visit, finding | P2 | not looked up | 3 |
| seoAgency | Search optimization agency | 541810 | smallBusiness | FIN CRM +keywordRanks | `business.project`, `business.customerRelationship` | keyword, task | P1 | not looked up | 3 |
| influencerAgency | Influencer marketing agency | 541810 | smallBusiness | FIN CRM DOCS +creatorCampaigns | `business.project`, `common.agreement` | campaign, creator | P1 | not looked up | 3 |
| petPhotographer | Pet photographer | 541921 | soleProprietor smallBusiness | FIN CRM BOOK +petSessions | `business.order`, `business.customerRelationship` | session, proof | P0 | not looked up | 3 |
| hydrologist | Consulting hydrologist | 541620 | soleProprietor smallBusiness | FIN CRM DOCS +streamStudies | `business.project`, `science.measurement` | gauge, study | P1 | not looked up | 3 |
| flyerDistribution | Flyer distribution | 541870 | soleProprietor smallBusiness | FIN CRM +flyerDrops | `business.order`, `common.place` | route, drop | P0 | not looked up | 3 |
| legalNurseConsultant | Legal nurse consultant | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +recordReviews | `business.workEffort`, `common.document` | record, event | P1 | not looked up | 3 |
| bookAppraiser | Rare book appraiser | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +bookAppraisals | `business.workEffort`, `common.document` | appraisal, condition | P1 | not looked up | 3 |
| lobbyist | Contract lobbyist | 541820 | soleProprietor smallBusiness | FIN CRM DOCS +billTracker | `common.compliance`, `business.customerRelationship` | bill, meeting | P1 | not looked up | 3 |
| setBuilder | Film and stage set builder | 512199 | smallBusiness | FIN CRM WORK +setBuilds | `business.project`, `business.workEffort` | set, build task | P1 | not looked up | 3 |
| masteringStudio | Mastering studio | 512240 | soleProprietor smallBusiness | FIN CRM BOOK +masteringSessions | `business.project`, `business.order` | session, master | P0 | not looked up | 3 |
| seedLibrary | Seed library | 519210 | nonProfit | INV +seedPackets | `business.inventory`, `common.asset` | variety, checkout | P0 | not looked up | 3 |
| toyLibrary | Toy library | 519210 | nonProfit | INV SUBS +toyLoans | `common.asset`, `business.subscription` | toy, checkout | P0 | not looked up | 3 |
| titleSearcher | Title abstractor | 541191 | soleProprietor smallBusiness | FIN CRM DOCS +titleSearches | `common.document`, `common.place` | search, instrument | P1 | not looked up | 3 |
| rightOfWayAgent | Right-of-way agent | 541990 | smallBusiness | FIN CRM DOCS +rowParcels | `common.place`, `common.agreement` | parcel, offer | P1 | not looked up | 3 |
| assetSearch | Asset search firm | 561611 | soleProprietor smallBusiness | FIN CRM DOCS +assetSearches | `business.workEffort`, `common.document` | case, account | P2 | not looked up | 3 |
| litigationSupport | Litigation support firm | 541990 | smallBusiness | FIN CRM DOCS PEOPLE +reviewBatches | `business.project`, `common.document` | matter, document | P2 | not looked up | 3 |
| trialGraphics | Trial graphics studio | 541430 | soleProprietor smallBusiness | FIN CRM DOCS +trialExhibits | `business.project`, `common.document` | exhibit, proof | P1 | not looked up | 3 |
| immigrationConsultant | Immigration paralegal service | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +visaCases | `common.document`, `business.customerRelationship` | case, form | P2 | not looked up | 3 |
| waterRightsConsultant | Water rights consultant | 541620 | soleProprietor smallBusiness | FIN CRM DOCS +waterRightsCases | `common.agreement`, `science.measurement` | right, report | P1 | not looked up | 3 |
| carbonCredits | Carbon offset developer | 541620 | smallBusiness | FIN CRM DOCS +offsetProjects | `business.project`, `science.measurement` | project, verification | P1 | not looked up | 3 |
| wetlandBanker | Wetland mitigation bank | 541620 | smallBusiness | FIN DOCS +wetlandCredits | `common.place`, `common.agreement` | parcel, credit sale | P2 | not looked up | 3 |
| ranchBroker | Ranch real estate broker | 531210 | soleProprietor smallBusiness | FIN CRM DOCS +ranchListings | `business.order`, `common.place` | ranch, showing | P1 | not looked up | 3 |
| patentBroker | Patent broker | 533110 | soleProprietor smallBusiness | FIN CRM DOCS +patentPortfolios | `common.agreement`, `business.order` | portfolio, buyer | P1 | not looked up | 3 |
| syncLicensing | Music sync licensing agency | 512230 | smallBusiness | FIN CRM DOCS +syncCues | `common.agreement`, `business.order` | cue, license | P1 | not looked up | 3 |
| royaltyAuditor | Royalty auditor | 541211 | soleProprietor smallBusiness | FIN CRM DOCS +royaltyAudits | `business.accounting`, `common.document` | audit, finding | P1 | not looked up | 3 |
| seismicMonitor | Seismic monitoring firm | 541360 | smallBusiness | FIN ASSET DOCS +seismicStations | `science.measurement`, `common.asset` | station, event | P1 | not looked up | 3 |
| avalancheForecaster | Avalanche forecasting service | 541990 | smallBusiness | FIN DOCS +avalancheZones | `science.measurement`, `common.place` | zone, observation | P1 | not looked up | 3 |
| sommelierService | Sommelier consulting | 541990 | soleProprietor smallBusiness | FIN CRM +wineLists | `business.project`, `business.product` | list, tasting | P0 | not looked up | 3 |
| specialEffects | Film special effects shop | 512199 | smallBusiness | FIN CRM WORK +effectBuilds | `business.project`, `business.workEffort` | effect, build | P1 | not looked up | 3 |
| jetSkiRental | Personal watercraft rental | 532284 | soleProprietor smallBusiness | FIN ASSET BOOK +watercraftRentals | `common.asset`, `industry.hospitality.reservation` | craft, rental | P1 | not looked up | 3 |
| paddleboardRental | Paddleboard rental | 532284 | soleProprietor smallBusiness | FIN ASSET BOOK +boardRentals | `common.asset`, `industry.hospitality.reservation` | board, rental | P0 | not looked up | 3 |
| yachtManagement | Yacht management company | 488390 | smallBusiness | FIN CRM WORK +yachtCare | `common.asset`, `business.workEffort` | yacht, work order | P1 | not looked up | 3 |
| subrogationFirm | Subrogation recovery firm | 524298 | smallBusiness | FIN CRM DOCS +subroClaims | `common.document`, `business.payment` | claim, recovery | P2 | not looked up | 3 |
| fundAdministrator | Fund administrator | 523991 | smallBusiness | FIN DOCS +fundCalls | `business.accounting`, `business.payment` | fund, capital call | P2 | not looked up | 3 |
| proxySolicitor | Proxy solicitor | 541990 | smallBusiness | FIN CRM DOCS +proxyVotes | `business.project`, `common.document` | meeting, vote tally | P1 | not looked up | 3 |
| investorRelations | Investor relations firm | 541820 | smallBusiness | FIN CRM +investorMeetings | `business.customerRelationship`, `business.project` | investor, meeting | P1 | not looked up | 3 |
| bondCounsel | Bond counsel | 541110 | soleProprietor smallBusiness | FIN CRM DOCS +bondClosings | `common.agreement`, `business.project` | issue, closing document | P2 | not looked up | 3 |
| municipalAdvisor | Municipal financial advisor | 523930 | soleProprietor smallBusiness | FIN CRM DOCS +bondSales | `business.project`, `business.accounting` | issuer, sale | P1 | not looked up | 3 |
| energyBroker | Commercial energy broker | 425120 | soleProprietor smallBusiness | FIN CRM DOCS +supplyContracts | `common.agreement`, `business.order` | account, supply contract | P1 | not looked up | 3 |
| utilityAuditor | Utility bill auditor | 541219 | soleProprietor smallBusiness | FIN CRM DOCS +billAudits | `business.accounting`, `common.document` | account, refund | P1 | not looked up | 3 |
| demandResponse | Demand response aggregator | 221122 | smallBusiness | FIN ASSET +curtailEvents | `science.measurement`, `common.agreement` | site, event | P1 | not looked up | 3 |
| voterDataFirm | Voter file vendor | 518210 | smallBusiness | FIN CRM DOCS +voterFiles | `common.document`, `business.order` | file, order | P1 | not looked up | 3 |
| redistrictingConsultant | Redistricting consultant | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +districtPlans | `business.project`, `common.place` | plan, hearing | P1 | not looked up | 3 |
| prospectResearch | Donor prospect research firm | 541910 | soleProprietor smallBusiness | FIN CRM DOCS +prospectProfiles | `common.document`, `business.customerRelationship` | profile, request | P1 | not looked up | 3 |
| plannedGiving | Planned giving consultant | 541618 | soleProprietor smallBusiness | FIN CRM DOCS +giftAgreements | `common.agreement`, `business.customerRelationship` | donor, gift agreement | P1 | not looked up | 3 |
| freightAuditor | Freight bill auditor | 541614 | smallBusiness | FIN DOCS +freightAudits | `business.accounting`, `business.payment` | invoice, exception | P1 | not looked up | 3 |
| precisionAg | Precision agriculture service | 541690 | smallBusiness | FIN CRM ASSET +yieldMaps | `common.place`, `science.measurement` | field, map | P1 | not looked up | 3 |
| cropConsultant | Independent crop consultant | 541690 | soleProprietor smallBusiness | FIN CRM +scoutingVisits | `common.place`, `science.measurement` | field, scouting | P1 | not looked up | 3 |
| farmManager | Farm management company | 531311 | smallBusiness | FIN CRM DOCS +managedFarms | `common.place`, `common.agreement` | farm, lease | P1 | not looked up | 3 |
| farmAppraiser | Farm and ranch appraiser | 531320 | soleProprietor smallBusiness | FIN CRM DOCS +farmAppraisals | `common.place`, `common.document` | parcel, appraisal | P1 | not looked up | 3 |
| horseAppraiser | Equine appraiser | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +horseAppraisals | `common.asset`, `common.document` | horse, report | P1 | not looked up | 3 |
| tileDrainage | Farm drainage tile contractor | 238910 | smallBusiness | FIN CRM WORK +tileInstalls | `business.project`, `common.place` | field, install | P1 | not looked up | 3 |
| biorepository | Biorepository | 541714 | smallBusiness | FIN INV DOCS +specimenBank | `common.asset`, `common.compliance` | specimen, request | P2 | not looked up | 3 |
| soc2Auditor | SOC 2 audit firm | 541211 | smallBusiness | FIN CRM DOCS +socAudits | `business.project`, `common.document` | engagement, control test | P2 | not looked up | 3 |
| privacyConsultant | Privacy consultant | 541618 | soleProprietor smallBusiness | FIN CRM DOCS +privacyAssessments | `business.project`, `common.document` | client, assessment | P1 | not looked up | 3 |
| codingAudit | Medical coding auditor | 541219 | soleProprietor smallBusiness | FIN CRM DOCS +codingAudits | `business.project`, `common.document` | audit, finding | P1 | not looked up | 3 |
| archivist | Archives consultant | 519120 | soleProprietor smallBusiness | FIN CRM DOCS +archiveProjects | `business.project`, `common.document` | collection, box | P0 | not looked up | 3 |
| landBank | Land bank | 925120 | government | FIN DOCS +landBankParcels | `common.place`, `common.agreement` | parcel, sale | P2 | not looked up | 3 |
| redevelopmentAgency | Downtown redevelopment agency | 925120 | government | FIN DOCS +redevelopmentProjects | `business.project`, `common.place` | project, parcel | P2 | not looked up | 3 |
| mediaTransfer | Home movie and tape transfer | 512199 | soleProprietor smallBusiness | FIN CRM POS +transferOrders | `business.order`, `business.workEffort` | order, reel | P0 | not looked up | 3 |
| filmLab | Film developing lab | 812921 | soleProprietor smallBusiness | FIN CRM POS +filmRolls | `business.order`, `business.workEffort` | roll, scan | P0 | not looked up | 3 |
| bleacherRental | Bleacher and grandstand rental | 532490 | smallBusiness | FIN ASSET CRM +bleacherBoard | `common.asset`, `business.order` | unit, event | P1 | not looked up | 3 |
| fencingRental | Temporary fence rental | 532490 | smallBusiness | FIN ASSET CRM +tempFenceJobs | `common.asset`, `business.order` | fence run, job | P0 | not looked up | 3 |
| portableStage | Mobile stage rental | 532490 | smallBusiness | FIN ASSET CRM DOCS +mobileStages | `common.asset`, `business.order` | stage, booking | P1 | not looked up | 3 |
| merchandiser | Retail merchandising service | 541613 | smallBusiness | FIN PEOPLE +storeVisits | `business.workEffort` | store visit, task | P1 | not looked up | 3 |
| windowDresser | Visual merchandiser | 541490 | soleProprietor smallBusiness | FIN CRM +windowInstalls | `business.project` | window, install | P0 | not looked up | 3 |
| autographAuthenticator | Autograph authenticator | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +autographItems | `business.order`, `common.document` | item, opinion | P1 | not looked up | 3 |
| commissioningAgent | Building commissioning agent | 541330 | smallBusiness | FIN CRM DOCS +commissioningTests | `business.project`, `common.document` | system, test | P1 | not looked up | 3 |
| craneInspector | Crane inspector | 541350 | soleProprietor smallBusiness | FIN CRM DOCS +craneInspections | `common.asset`, `common.compliance` | crane, inspection | P1 | not looked up | 3 |
| schoolPhotographer | School photographer | 541921 | smallBusiness | FIN CRM SHOP +pictureDays | `business.order`, `business.project` | picture day, package | P0 | not looked up | 3 |
| sportsPhotographer | Youth sports photographer | 541921 | soleProprietor smallBusiness | FIN CRM SHOP +sportsGalleries | `business.order` | game, gallery | P0 | not looked up | 3 |
| livestreamService | Livestream production company | 512110 | smallBusiness | FIN CRM ASSET +streamEvents | `business.project`, `common.asset` | event, signal flow | P1 | not looked up | 3 |
| propHouse | Prop rental house | 532490 | smallBusiness | FIN ASSET CRM +propRentals | `common.asset`, `business.order` | prop, rental | P0 | not looked up | 3 |
| iceMachineLeasing | Ice machine leasing | 532490 | smallBusiness | FIN ASSET CRM WORK +iceMachineLeases | `common.asset`, `common.agreement` | machine, service | P0 | not looked up | 3 |
| scanning3d | 3D scanning and reverse engineering | 541330 | soleProprietor smallBusiness | FIN CRM +scanProjects | `business.project` | part, scan | P0 | not looked up | 3 |
| ndtInspection | Nondestructive testing company | 541380 | smallBusiness | FIN CRM DOCS +ndtJobs | `business.workEffort`, `common.document` | job, report | P1 | not looked up | 3 |
| coatingInspection | Coating inspector | 541350 | soleProprietor smallBusiness | FIN CRM DOCS +coatingReadings | `business.project`, `common.document` | project, reading | P1 | not looked up | 3 |
| facadeInspection | Facade inspection firm | 541330 | smallBusiness | FIN CRM DOCS +facadeCycles | `business.project`, `common.compliance` | building, elevation | P1 | not looked up | 3 |
| salesTaxConsultant | Sales tax consultant | 541213 | soleProprietor smallBusiness | FIN CRM DOCS +salesTaxFilings | `business.project`, `common.compliance` | client, filing | P1 | not looked up | 3 |
| rdTaxCredit | R&D tax credit firm | 541213 | smallBusiness | FIN CRM DOCS +creditStudies | `business.project`, `common.document` | study, employee | P1 | not looked up | 3 |
| telecomExpense | Telecom expense auditor | 541219 | soleProprietor smallBusiness | FIN CRM +telecomAudits | `business.project` | account, bill | P0 | not looked up | 3 |
| leaseAuditor | Lease audit firm | 541219 | soleProprietor smallBusiness | FIN CRM DOCS +leaseAudits | `business.project`, `common.agreement` | lease, charge | P1 | not looked up | 3 |
| chargebackService | Chargeback management service | 522320 | smallBusiness | FIN CRM +disputeQueue | `business.workEffort` | dispute, evidence | P1 | not looked up | 3 |
| parentingCoordinator | Parenting coordinator | 541199 | soleProprietor smallBusiness | FIN CRM DOCS +coordinationCases | `business.workEffort`, `common.document` | case, session | P1 | not looked up | 3 |
| retirementTpa | Retirement plan administrator | 524292 | smallBusiness | FIN CRM DOCS +planTesting | `business.project`, `common.compliance` | plan, test | P2 | not looked up | 3 |
| riskPool | Public entity risk pool | 524126 | government | FIN DOCS +poolClaims | `business.workEffort`, `common.agreement` | member, claim | P2 | not looked up | 3 |
| cdfi | Community loan fund | 522390 | nonProfit | FIN CRM DOCS +loanFund | `business.workEffort`, `common.agreement` | application, loan | P2 | not looked up | 3 |
| bannerTowing | Aerial banner towing | 481219 | soleProprietor smallBusiness | FIN CRM +bannerFlights | `business.order` | flight, banner | P0 | not looked up | 3 |
| promoProducts | Promotional products distributor | 541890 | smallBusiness | FIN CRM +promoOrders | `business.order` | order, proof | P0 | not looked up | 3 |
| scaleService | Scale sales and service company | 811310 | smallBusiness | FIN CRM WORK DOCS +scaleTests | `common.asset`, `common.compliance` | scale, test | P1 | not looked up | 3 |
| cmmInspection | Dimensional inspection service | 541380 | soleProprietor smallBusiness | FIN CRM DOCS +cmmReports | `business.order`, `common.document` | part, report | P1 | not looked up | 3 |
| stackTesting | Stack testing firm | 541380 | smallBusiness | FIN CRM DOCS +stackTests | `business.project`, `common.compliance` | source, run | P1 | not looked up | 3 |
| dhiaLab | Dairy herd testing lab | 541380 | smallBusiness | FIN CRM +herdTests | `science.measurement`, `business.workEffort` | herd, sample | P0 | not looked up | 3 |
| livestockNutritionist | Livestock nutritionist | 541690 | soleProprietor smallBusiness | FIN CRM +rationVisits | `business.workEffort` | herd, ration | P0 | not looked up | 3 |
| buildingEnvelope | Building envelope consultant | 541330 | smallBusiness | FIN CRM DOCS +envelopeReviews | `business.project`, `common.document` | building, finding | P1 | not looked up | 3 |
| roofConsultant | Roof consultant | 541330 | soleProprietor smallBusiness | FIN CRM DOCS +roofProjects | `business.project` | roof, observation | P0 | not looked up | 3 |
| appraisalManagement | Appraisal management company | 531320 | smallBusiness | FIN CRM DOCS +amcOrders | `business.order`, `business.workEffort` | order, appraiser | P1 | not looked up | 3 |
| propertyPreservation | Property preservation company | 561790 | smallBusiness | FIN CRM WORK +preservationOrders | `business.workEffort`, `common.place` | property, work order | P1 | not looked up | 3 |
| evictionService | Eviction filing service | 541199 | soleProprietor smallBusiness | FIN CRM DOCS +evictionCases | `business.workEffort`, `common.document` | case, hearing | P1 | not looked up | 3 |
| permitExpediter | Permit expediter | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +permitTracker | `business.project`, `common.compliance` | permit, comment | P1 | not looked up | 3 |
| dotCompliance | DOT compliance service | 541611 | smallBusiness | FIN CRM DOCS +driverFiles | `common.compliance`, `business.customerRelationship` | driver file, item due | P1 | not looked up | 3 |
| mcaFunder | Merchant cash advance funder | 522298 | smallBusiness | FIN CRM DOCS +advanceBook | `common.agreement`, `business.workEffort` | advance, remittance | P2 | not looked up | 3 |
| settlementBuyer | Structured settlement buyer | 522298 | smallBusiness | FIN CRM DOCS +settlementDeals | `common.agreement`, `business.workEffort` | deal, court date | P2 | not looked up | 3 |
| litigationFunder | Litigation funder | 523999 | smallBusiness | FIN CRM DOCS +fundedCases | `common.agreement`, `business.project` | case, funding | P2 | not looked up | 3 |
| privateVault | Private safe deposit vault | 531130 | soleProprietor smallBusiness | FIN DOCS +boxRentals | `common.agreement`, `common.asset` | box, visit | P1 | not looked up | 3 |
| digitalSignage | Digital signage network | 541850 | smallBusiness | FIN CRM +screenCampaigns | `business.order`, `common.asset` | screen, campaign | P0 | not looked up | 3 |
| softwareQA | Software testing firm | 541519 | smallBusiness | FIN CRM WORK +testCycles | `business.project`, `business.workEffort` | test run, defect | P0 | not looked up | 3 |
| publicAdministrator | County public administrator | 921190 | government | FIN DOCS +unclaimedEstates | `business.workEffort`, `common.document` | estate, asset | P2 | not looked up | 3 |
| phoneSystem | Business phone system installer | 517911 | smallBusiness | FIN CRM WORK +phoneInstalls | `business.project`, `business.subscription` | site, install | P0 | not looked up | 3 |
| registeredAgent | Registered agent service | 541199 | smallBusiness | FIN CRM DOCS +agentEntities | `common.document`, `business.subscription` | entity, service of process | P1 | not looked up | 3 |
| fractionalCfo | Fractional CFO firm | 541219 | soleProprietor smallBusiness | FIN CRM +cfoClients | `business.project` | client, close | P0 | not looked up | 3 |
| turnaroundFirm | Turnaround consulting firm | 541611 | smallBusiness | FIN CRM DOCS +turnaroundCash | `business.project` | engagement, cash week | P0 | not looked up | 3 |
| receivership | Court-appointed receiver | 541199 | smallBusiness | FIN DOCS +receiverships | `business.project`, `common.document` | receivership, report | P2 | not looked up | 3 |
| bankruptcyTrustee | Bankruptcy trustee | 541199 | smallBusiness | FIN DOCS +trusteeCases | `business.workEffort`, `common.document` | case, meeting | P2 | not looked up | 3 |
| judgmentRecovery | Judgment recovery firm | 561440 | smallBusiness | FIN CRM DOCS +judgmentBook | `business.workEffort`, `common.agreement` | judgment, payment | P1 | not looked up | 3 |
| lienService | Construction notice and lien service | 541199 | smallBusiness | FIN CRM DOCS +lienDeadlines | `common.document`, `business.workEffort` | project, notice | P1 | not looked up | 3 |
| commodityBroker | Commodity marketing adviser | 523140 | soleProprietor smallBusiness | FIN CRM +marketingPlans | `business.customerRelationship`, `business.order` | grower, order | P1 | not looked up | 3 |
| h2aAgent | H-2A visa agent | 541612 | smallBusiness | FIN CRM DOCS +visaPetitions | `business.project`, `common.document` | petition, worker | P1 | not looked up | 3 |
| aircraftBroker | Aircraft broker | 441228 | smallBusiness | FIN CRM +aircraftDeals | `business.order` | aircraft, deal | P0 | not looked up | 3 |
| yachtCrew | Yacht crew agency | 561311 | smallBusiness | FIN CRM PEOPLE +crewPlacements | `business.workEffort` | placement, candidate | P0 | not looked up | 3 |
| filmFestival | Film festival | 711310 | nonProfit | FIN CRM POS +festivalScreenings | `business.order`, `business.project` | film, screening | P0 | not looked up | 3 |
| estateManagement | Private estate management firm | 561110 | soleProprietor smallBusiness | FIN CRM PEOPLE +estateTasks | `business.workEffort`, `common.place` | estate, task | P0 | not looked up | 3 |
| aerialPhotography | Aerial photography firm | 481219 | soleProprietor smallBusiness | FIN CRM ASSET +aerialShoots | `business.order`, `common.asset` | flight, shoot | P0 | not looked up | 3 |
| regulatoryConsultant | Regulatory affairs consultancy | 541690 | smallBusiness | FIN CRM DOCS +submissions | `business.project`, `common.compliance` | submission, task | P1 | not looked up | 3 |
| medicalWriter | Medical writing firm | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +medDocs | `business.project`, `common.document` | document, review | P0 | not looked up | 3 |
| technicalWriter | Technical writing firm | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +manuals | `business.project`, `common.document` | manual, draft | P0 | not looked up | 3 |
| proposalWriter | Proposal writing firm | 541990 | soleProprietor smallBusiness | FIN CRM DOCS +bidProposals | `business.project` | bid, section | P0 | not looked up | 3 |
| resumeWriter | Resume writing service | 561410 | soleProprietor smallBusiness | FIN CRM DOCS +resumeOrders | `business.order` | client, draft | P0 | not looked up | 3 |
| crmConsultancy | CRM implementation consultancy | 541512 | smallBusiness | FIN CRM +crmProjects | `business.project` | client, sprint | P0 | not looked up | 3 |
| dataAnalyticsFirm | Data analytics firm | 541512 | smallBusiness | FIN CRM +analyticsClients | `business.project` | client, report | P0 | not looked up | 3 |
| aiConsultancy | AI consultancy | 541512 | smallBusiness | FIN CRM +aiPilots | `business.project` | client, pilot | P0 | not looked up | 3 |
| cloudConsultancy | Cloud migration consultancy | 541512 | smallBusiness | FIN CRM +migrationWaves | `business.project` | workload, wave | P0 | not looked up | 3 |
| backupProvider | Managed backup provider | 518210 | smallBusiness | FIN SUBS DESK +backupJobs | `business.subscription`, `common.asset` | client, job | P0 | not looked up | 3 |
| pciAssessor | Payment card security assessor | 541690 | smallBusiness | FIN CRM DOCS +pciFindings | `common.compliance`, `business.project` | assessment, finding | P1 | not looked up | 3 |
| communityMediaCenter | Community media center | 519130 | nonProfit | FIN SUBS BOOK +mediaBookings | `business.subscription` | member, studio | P0 | not looked up | 3 |
| musicArranger | Music arranger | 711510 | soleProprietor smallBusiness | FIN CRM +arrangerCommissions | `business.order` | chart, commission | P0 | not looked up | 3 |
| paydayLender | Payday lender | 522390 | smallBusiness | FIN DOCS POS +paydayLoans | `common.agreement` | loan, payment | P2 | not looked up | 3 |
| remittanceAgent | Money transfer agent | 522390 | soleProprietor smallBusiness | FIN DOCS POS +transfers | `business.order`, `common.compliance` | transfer, sender | P2 | not looked up | 3 |
| debtSettlement | Debt settlement firm | 541990 | smallBusiness | FIN CRM DOCS +settlements | `common.agreement`, `business.workEffort` | client, settlement | P2 | not looked up | 3 |
| countyAuditor | County auditor's office | 921130 | government | FIN DOCS +auditorClaims | `common.document` | claim, warrant | P1 | not looked up | 3 |
| pharmacyBenefitManager | Pharmacy benefit manager | 524292 | smallBusiness | FIN DOCS +pbmClaims | `common.agreement` | plan, claim | P2 | not looked up | 3 |
| bimConsultant | BIM coordination consultancy | 541330 | smallBusiness | FIN CRM DOCS +clashReviews | `business.project` | model, clash | P0 | not looked up | 3 |
| leadGeneration | Lead generation firm | 541613 | smallBusiness | FIN CRM +leadCampaigns | `business.order`, `business.customerRelationship` | lead, campaign | P0 | not looked up | 3 |
| appointmentSetting | Appointment setting firm | 561422 | smallBusiness | FIN CRM PEOPLE +setMeetings | `business.workEffort` | call, meeting | P0 | not looked up | 3 |
| salesTraining | Sales training firm | 611430 | smallBusiness | FIN CRM BOOK +salesWorkshops | `business.order` | client, workshop | P0 | not looked up | 3 |
| interimExecutive | Interim executive firm | 541611 | smallBusiness | FIN CRM +interimPlacements | `business.order` | placement, executive | P0 | not looked up | 3 |
| angelNetwork | Angel investor network | 523910 | nonProfit | FIN SUBS CRM +angelDeals | `business.subscription`, `business.project` | company, pitch | P0 | not looked up | 3 |
| startupAccelerator | Startup accelerator | 523910 | smallBusiness | FIN CRM +cohortCompanies | `business.project` | company, cohort | P0 | not looked up | 3 |
| businessIncubator | Business incubator | 531120 | nonProfit | FIN SUBS +incubatorTenants | `business.subscription`, `common.place` | tenant, office | P0 | not looked up | 3 |
| electionEquipmentVendor | Election equipment vendor | 334118 | smallBusiness | FIN INV CRM +electionUnits | `business.order`, `common.asset` | county, unit | P1 | not looked up | 3 |
| ballotPrinter | Ballot printer | 323111 | smallBusiness | FIN CRM DOCS +ballotOrders | `business.order` | election, ballot style | P1 | not looked up | 3 |
| grantsManagement | Grants management consultancy | 541611 | smallBusiness | FIN CRM DOCS +grantDrawdowns | `common.agreement`, `common.compliance` | grant, drawdown | P1 | not looked up | 3 |
| dataBroker | Data broker | 518210 | smallBusiness | FIN DOCS +dataRequests | `business.subscription`, `common.compliance` | dataset, request | P1 | not looked up | 3 |
| dataLabeling | Data labeling firm | 518210 | smallBusiness | FIN PEOPLE +labelBatches | `business.project`, `business.workEffort` | batch, task | P0 | not looked up | 3 |
| contentModeration | Content moderation firm | 561990 | smallBusiness | FIN PEOPLE +moderationQueues | `business.workEffort` | queue, decision | P1 | not looked up | 3 |
| factChecker | Fact-checking organization | 519130 | nonProfit | FIN DOCS +claimChecks | `business.workEffort`, `common.document` | claim, check | P0 | not looked up | 3 |
| corporateTravel | Corporate travel management company | 561510 | smallBusiness | FIN CRM +corporateTrips | `business.order` | traveler, trip | P0 | not looked up | 3 |
| employerOfRecord | Employer of record | 561330 | smallBusiness | FIN PEOPLE DOCS +eorWorkers | `common.agreement` | worker, country | P2 | not looked up | 3 |
| filmCommission | Film commission | 926110 | government | FIN DOCS +filmPermits | `common.compliance` | production, permit | P0 | not looked up | 3 |
| vfxStudio | Visual effects studio | 512191 | smallBusiness | FIN CRM WORK +vfxShots | `business.project`, `business.workEffort` | shot, version | P0 | not looked up | 3 |
| motionCapture | Motion capture studio | 512191 | soleProprietor smallBusiness | FIN BOOK +mocapSessions | `business.order` | session, take | P0 | not looked up | 3 |
| unclaimedPropertyFinder | Unclaimed property finder | 561990 | soleProprietor smallBusiness | FIN CRM DOCS +propertyClaims | `business.workEffort`, `common.agreement` | owner, claim | P1 | not looked up | 3 |
| kosherCertifier | Kosher certification agency | 813910 | nonProfit | FIN DOCS +kosherAccounts | `common.compliance` | company, visit | P1 | not looked up | 3 |
| halalCertifier | Halal certification agency | 813910 | nonProfit | FIN DOCS +halalAccounts | `common.compliance` | company, audit | P1 | not looked up | 3 |
| organicCertifier | Organic certification agency | 541990 | smallBusiness | FIN DOCS +organicOperations | `common.compliance` | operation, inspection | P1 | not looked up | 3 |
| isoRegistrar | ISO certification body | 541990 | smallBusiness | FIN CRM DOCS +isoAudits | `common.compliance` | client, audit | P1 | not looked up | 3 |
| socialAuditor | Social compliance audit firm | 541990 | smallBusiness | FIN CRM DOCS +factoryAudits | `common.compliance` | factory, audit | P1 | not looked up | 3 |
| propertyConditionAssessment | Property condition assessment firm | 541350 | smallBusiness | FIN CRM DOCS +pcaReports | `common.document` | property, report | P0 | not looked up | 3 |
| zoningReportFirm | Zoning report firm | 541990 | smallBusiness | FIN CRM DOCS +zoningReports | `common.document` | property, report | P0 | not looked up | 3 |
| landman | Independent landman | 533110 | soleProprietor smallBusiness | FIN CRM DOCS +landmanLeases | `common.agreement`, `common.place` | tract, lease | P1 | not looked up | 3 |
| siteAcquisition | Telecom site acquisition firm | 541990 | smallBusiness | FIN CRM DOCS +siteDeals | `business.project`, `common.agreement` | site, lease | P1 | not looked up | 3 |
| royaltyBuyer | Mineral and royalty buyer | 523910 | smallBusiness | FIN CRM DOCS +royaltyOffers | `business.order`, `common.agreement` | tract, offer | P1 | not looked up | 3 |
| tradeFinance | Trade finance firm | 522298 | smallBusiness | FIN DOCS +creditLetters | `common.agreement` | facility, letter of credit | P2 | not looked up | 3 |
| offshoreDevelopment | Offshore software development firm | 541511 | smallBusiness | FIN CRM PEOPLE +offshoreSprints | `business.project` | client, sprint | P0 | not looked up | 3 |
| digitalForensics | Digital forensics firm | 541990 | smallBusiness | FIN CRM DOCS +forensicCases | `business.workEffort`, `common.document` | case, device | P2 | not looked up | 3 |
| softwareAssetManagement | Software license advisory firm | 541512 | smallBusiness | FIN CRM +licenseAudits | `business.project`, `common.agreement` | client, audit | P0 | not looked up | 3 |
| finopsConsultancy | Cloud cost consultancy | 541512 | smallBusiness | FIN CRM +cloudSavings | `business.project` | client, saving | P0 | not looked up | 3 |
| remoteDba | Remote database administration firm | 541513 | smallBusiness | FIN SUBS DESK +dbaTickets | `business.subscription`, `common.asset` | database, ticket | P0 | not looked up | 3 |
| erpConsultancy | ERP consultancy | 541512 | smallBusiness | FIN CRM +erpProjects | `business.project` | client, phase | P0 | not looked up | 3 |
| mainframeServices | Mainframe services firm | 541513 | smallBusiness | FIN SUBS +mainframeJobs | `business.subscription` | client, job | P0 | not looked up | 3 |
| itStaffing | IT staffing firm | 561320 | smallBusiness | FIN CRM PEOPLE +itRequisitions | `business.workEffort` | requisition, consultant | P0 | not looked up | 3 |
| studentLoanServicer | Student loan servicer | 522390 | smallBusiness | FIN DOCS +studentLoanAccounts | `common.agreement` | borrower, payment | P2 | not looked up | 3 |
| scholarshipFoundation | Scholarship foundation | 813211 | nonProfit | FIN CRM DOCS +scholarshipAwards | `business.customerRelationship`, `business.project` | applicant, award | P1 | not looked up | 3 |
| smsGateway | Text message gateway | 517112 | smallBusiness | FIN SUBS DESK +smsVolume | `business.subscription` | sender id, message volume | P0 | not looked up | 3 |
| creditUnionCuso | Credit union service company | 522320 | smallBusiness | FIN CRM DOCS +cusoServices | `industry.finance.account` | member credit union, service | P0 | not looked up | 3 |
| deedOfTrustTrustee | Foreclosure trustee | 541191 | smallBusiness | FIN DOCS +trusteeSales | `industry.legal.matter`, `industry.legal.filing` | notice, sale date | P1 | not looked up | 3 |
| claimsTpa | Third-party claims administrator | 524292 | smallBusiness | FIN DOCS +tpaClaims | `industry.insurance.claim` | reserve, payment | P1 | not looked up | 3 |
| pharmacovigilance | Pharmacovigilance service | 541690 | smallBusiness | FIN DOCS +adverseEvents | `common.compliance` | adverse event, case report | P2 | not looked up | 3 |
| gmpAuditor | GMP auditor | 541690 | soleProprietor smallBusiness | FIN CRM DOCS +gmpAudits | `common.compliance` | audit, finding | P1 | not looked up | 3 |
| consultingMeteorologist | Consulting meteorologist | 541690 | soleProprietor smallBusiness | FIN CRM DOCS +forecastReports | `common.document` | forecast, weather report | P1 | not looked up | 3 |

52 businesses. Priority 1: `softwareCompany`, `webAgency`, `managementConsultancy`, `marketingAgency`,
`freelanceDesigner`, `realEstateBrokerage`, `landlord`. They are common, reuse CRM, WORK, DOCS and FIN, the library
already holds `industry.professionalServices` and `industry.realEstate`, and they run on P0 or P1 (the brokerage holding
earnest money needs `+trust` and P2). The law firm, property manager, insurance agency and tax firms are common and well
covered by the library but wait on P2.

## Industry apps

Screen status: `has:` a component part in `statenet/seed/4/component/`; `pattern:` a new universal pattern of
[screens.md](screens.md) "Pattern gaps" (`listReport`, `objectPage`, `transactionEntry`, `worklist`, `overview`,
`analyticalList`, `report`, `taskList`, `reconcile`, `mapList`, `mobileTask`); `missing`: neither. List, detail and form
screens over any model also come from `universal.collection` and `universal.composed`.

### +releases
Plans and ships a software product: roadmap, releases and notes, incidents and a status page, beta waitlists,
integrations and feature requests. Users: `softwareCompany`.
- roadmap — gantt — has: `business.project.milestoneTimeline`
- releases — list report — pattern: listReport
- release notes — document view — has: `common.document.reader`
- feature requests — kanban — has: `universal.screen.recordBoard` over `business.support.feedback`
- beta waitlist — list report — has: `universal.screen.recordBoard` over `industry.software.betaProgram.waitlistEntry`
- integrations — list report — has: `universal.screen.recordTable` over `industry.software.connection.connection`
- incidents — worklist — pattern: worklist
- status page — overview — pattern: overview

Models: `business.project.milestone`, `business.support.feedback`, `industry.software.betaProgram.waitlistEntry`,
`industry.software.connection.connection`; missing release, releaseNote, incident, statusComponent, featureFlag.

### +engineering
Builds the product: a backlog of stories and bugs, sprints on a board, bugs linked to the support cases that reported
them, and what ships in each release. Users: `softwareCompany`, `webAgency`, `gameStudio`.
- backlog — list report — pattern: list report
- sprint board — kanban — has: `business.workEffort.taskBoard`
- sprint (goal, scope, burndown) — object page — pattern: object page
- bugs by severity — worklist — pattern: worklist
- bug with its linked support cases — object page — pattern: object page
- release scope (stories and bugs per release) — list report — pattern: list report

Models: `business.project.projectTask`, `business.support.supportCase`; missing *`issue`*, *`sprint`*,
*`caseLink`*, *`releaseScope`*.

### +accountAdmin
Runs the customer accounts of a hosted product: accounts with their plan, seats and licence keys, API keys, feature
flags by account and plan, and the privacy work GDPR and CCPA ask for: data subject requests, the subprocessor list and
the DPAs signed with customers. Users: `softwareCompany`, `paymentsCompany`.
- customer accounts — list report — pattern: list report
- account with plan, seats and licence keys — object page — pattern: object page
- API keys — list report — pattern: list report
- feature flags by account and plan — list report — pattern: list report
- data subject requests (access, correction, deletion) — worklist — pattern: worklist
- subprocessors — list report — pattern: list report
- customer DPAs — list report — pattern: list report

Models: `business.subscription.subscription`, `common.agreement.agreement`; missing *`tenant`*,
*`seatAssignment`*, *`licenceKey`*, *`apiKey`*, *`featureFlag`*, *`dataSubjectRequest`*, *`subprocessor`*,
*`dpaAgreement`*.

### +managedServices
Runs IT for clients on contract: managed devices per client site, monitoring alerts into tickets, block hours and SLAs,
site documentation, a credential vault. Users: `itServicesMsp`.
- client contracts — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- devices — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- device page — object page — pattern: objectPage (history from `common.asset.assetHistory`)
- alerts and tickets — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- SLA dashboard — overview — has: `universal.screen.recordTotals` over `business.support.supportTotal`
- block hours used — analytical list — has: `business.subscription.usageChart`
- site documentation — document view — has: `universal.screen.recordTable` over `common.document.document`
- network diagram — hierarchy view — has: `universal.relationship.relationshipGraph`
- credential vault — list report — pattern: list report (values kept in `$.server`, reads logged)

Models: `common.asset.asset`, `common.asset.assetEvent`, `business.support.supportCase`,
`business.subscription.usageRecord`, `common.agreement.agreement`; missing managedDevice, monitoringAlert,
serviceContract, slaPolicy (also missing for DESK), credentialEntry.

### +engagements
Sells and delivers client work: proposals, statements of work, rate cards, deliverables, staffing, utilization, budget
against actual, change requests, retainers. Users: `webAgency`, `marketingAgency`, `managementConsultancy`,
`freelanceDesigner`, `interiorDesigner`, `architectureFirm`, `engineeringFirm`, `cpaFirm`, `cybersecurityFirm`,
`environmentalConsultancy`, `marketResearchFirm`, `chipDesignFirm`.
- engagements — list report — has: `universal.screen.recordTable` over `industry.professionalServices.engagement.engagement`
- engagement page — object page — has: `industry.professionalServices.engagement.engagementDetail`
- proposal builder — transaction entry — pattern: transactionEntry
- deliverables — kanban — has: `universal.screen.recordBoard` over `industry.professionalServices.engagement.deliverable`
- deliverable dates — calendar — has: `universal.screen.recordCalendar` over `industry.professionalServices.engagement.deliverable`
- rate cards — settings — has: `industry.professionalServices.rateCard.rateCardEditor`
- staffing — gantt — has: `universal.screen.recordCalendar` over `industry.professionalServices.utilization.staffingAssignment`
- utilization — analytical list — has: `universal.screen.recordTotals` over `industry.professionalServices.utilization.utilization`
- timesheet — transaction entry — has: `business.workEffort.timesheet`
- budget against actual — report — has: `business.budget.varianceChart`
- change requests — worklist — has: `universal.rule.approvalInbox`

Models: `industry.professionalServices.engagement` (engagement, statementOfWork, sowSummary, deliverable),
`rateCard` (rateCard, roleRate), `utilization` (staffingAssignment, utilization), `business.workEffort.timeEntry`;
missing proposal (the finance app's salesQuote), changeRequest, retainer, engagementBudget.

### +editorial
Plans and produces published content: editorial calendar, assignments, manuscripts through review, issues,
contributors and their payments, rights, and royalty statements for books. Users: `publisher`.
- editorial calendar — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- story board — kanban — has: `universal.screen.recordBoard` over `science.publication.manuscript`
- manuscript — document view — has: `common.document.editor`
- versions — document view — has: `universal.screen.recordDetail` over `common.document.document`
- contributors — list report — has: `universal.screen.recordTable` over `science.publication.authorship`
- submissions — gantt — has: `science.publication.submissionTimeline`
- issue plan (flatplan) — has: `universal.composed.flatplan`
- contributor payments — list report — pattern: listReport
- rights and permissions — list report — pattern: listReport
- royalty statements — report — pattern: report

Models: `science.publication` (manuscript, submission, peerReview, authorship), `common.document`; missing issue,
contentItem, contributorPayment, rightsGrant, adInsertion, royaltyContract, royaltyStatement.

### +production
Produces shows and shoots: shows and episodes, shoot schedule, call sheets, media assets and review, talent and
location releases, sponsorships and ad reads, distribution. Users: `mediaProducer`, `podcastNetwork`.
- productions — kanban — has: `business.workEffort.taskBoard`
- shoot schedule — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- call sheet — document view — pattern: document view
- asset library — card list — has: `universal.screen.recordCards` over `common.media.mediaItem`
- review and playback — document view — has: `common.media.player`
- releases — document view — has: `common.agreement.signaturePanel`
- sponsorships — list report — pattern: listReport
- distribution checklist — task list — pattern: taskList

Models: `common.media` (album, mediaItem), `common.event` (event, participation), `common.agreement`,
`business.project`; missing show, episode, shoot, callSheet, talentRelease (on `common.consent`), sponsorship,
distributionTarget.

### +clientGallery
Delivers a photo session: client galleries, proof selection, album design, downloads and print sales. Users:
`photoStudio`.
- upload — wizard — has: `common.media.uploader`
- client gallery — card list — has: `universal.screen.recordCards` over `common.media.mediaItem`
- proof selection — card list — has: `universal.composed.proofSelection` (favorites and selection limits)
- album design — kanban — has: `universal.screen.recordBoard` over `common.media.mediaItem`
- packages — card list — has: `business.subscription.planComparison`
- print shop — card list — has: `business.product.catalogGrid`
- checkout — checkout — has: `business.order.checkoutWizard`

Models: `common.media`, `business.order`, `business.product`, `common.agreement`; missing sessionPackage,
proofSelection, galleryAccess, modelRelease.

### +network
Runs a small ISP's service: coverage and serviceability, subscribers at service addresses, customer equipment,
provisioning, installs, outages and usage. Users: `internetServiceProvider`, `regionalCarrier`.
- coverage map — map — has: `universal.screen.recordMap` over `common.place.place`
- serviceability check — wizard — has: `universal.composed.wizard`
- subscribers — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- customer equipment — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- provisioning queue — worklist — pattern: worklist
- install schedule — calendar — has: `business.shipment.dispatchBoard`
- outages — map — has: `universal.screen.recordMap` over `industry.publicSector.caseManagement.serviceRequest`
- usage — analytical list — has: `business.subscription.usageChart`
- IP address pools — list report — pattern: list report

Models: `business.subscription` (subscription, usageRecord), `common.asset`, `common.place`, `business.support`;
missing serviceAddress, coverageArea, cpeDevice, ipAssignment, outage, broadbandLabel.

### +hosting
Runs a hosting or colocation provider: cabinets with their power and circuits per customer, the servers it runs for
them, cross-connects, remote hands, power and bandwidth billing, and the log of who entered the facility. Users:
`dataCenterHost`.
- cabinets — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- cabinet page — object page — pattern: objectPage (history from `common.asset.assetHistory`)
- customer services — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- cross-connects — list report — pattern: list report
- remote hands tickets — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- power and bandwidth used — analytical list — has: `business.subscription.usageChart`
- SLA dashboard — overview — has: `universal.screen.recordTotals` over `business.support.supportTotal`
- maintenance windows — calendar — pattern: calendar
- facility access log — list report — pattern: list report

Models: `common.asset`, `business.subscription` (subscription, usageRecord), `business.support`, `common.agreement`;
missing cabinet, powerCircuit, crossConnect, accessEntry, maintenanceWindow, slaPolicy.

### +circuits
Sells and runs a regional carrier's business and wholesale circuits and voice: serviceability and quotes by address,
circuit orders through installation, the circuit inventory with each circuit's path, telephone numbers and ports, and
trouble tickets against a circuit. Users: `regionalCarrier`.
- serviceability and quote — wizard — has: `universal.composed.wizard`
- circuit orders — kanban — has: `business.order.ordersBoard`
- circuit inventory — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- circuit path — hierarchy view — has: `universal.relationship.relationshipGraph`
- telephone numbers and ports — list report — pattern: list report
- trouble tickets — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- customer contracts — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- CPNI access log — list report — pattern: list report

Models: `common.asset`, `business.order`, `business.support`, `common.agreement`, `common.place`; missing circuit,
circuitPath, telephoneNumber, portRequest, cpniAccess.

### +tapeouts
Takes a fabless firm's designs to silicon: the tape-out schedule, shuttle and wafer bookings with foundries, the IP it
licenses in and out, wafer and die lots received, and bring-up and test results. Users: `chipDesignFirm`.
- tape-out schedule — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- shuttle and wafer bookings — list report — pattern: list report
- IP licences — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- wafer and die lots — list report — pattern: list report
- bring-up results — analytical list — has: `universal.screen.recordTable` over `science.measurement.reading`
- design files — document view — has: `universal.screen.recordTable` over `common.document.document`

Models: `business.project`, `common.agreement`, `common.document`, `science.measurement`; missing tapeout,
shuttleBooking, ipLicence, waferLot, bringUpResult.

### +adTraffic
Sells and schedules a station's advertising: ad orders, the spot schedule, the on-air log, make-goods for missed spots, affidavits sent with invoices, and the public file. Users: `radioStation`.
- ad orders — list report — has: `business.order.ordersBoard`
- spot schedule — calendar — pattern: calendar
- on-air log — list report — pattern: list report
- make-goods — worklist — pattern: worklist
- affidavits — document view — pattern: document view
- public file — document view — has: `universal.screen.recordTable` over `common.document.document`

Models: `business.order`, `business.invoice`, `common.document`; missing adOrder, spotSchedule, airLog, makeGood,
affidavit, publicFileItem.

### +pawnLoans
Runs pawn loans: the pledged item and the loan, interest and extensions, forfeits moved to sale stock, police hold reports and the customer identity record. Users: `pawnShop`.
- new pawn — transaction entry — pattern: transaction entry
- loans due — worklist — pattern: worklist
- loan page — object page — pattern: objectPage
- forfeits to stock — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- police holds and reports — list report — pattern: list report
- customer identity records — list report — pattern: list report

Models: `business.inventory`, `business.payment`, `business.customerRelationship`; missing pawnLoan, pledgedItem,
loanExtension, forfeiture, policeHold, customerIdRecord.

### +franchiseNetwork
Runs a franchise system: franchisees and territories, royalty and ad fund reports, opening checklists, disclosure documents and renewals, and field visits. Users: `franchisor`.
- franchisees — list report — pattern: list report
- territories — map — has: `universal.screen.recordMap` over `common.place.place`
- royalty reports — list report — pattern: list report
- openings — task list — has: `business.workEffort.taskBoard`
- agreements and renewals — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- disclosure documents — document view — has: `universal.screen.recordTable` over `common.document.document`
- field visits — list report — pattern: list report

Models: `common.agreement`, `common.place`, `common.document`; missing franchisee, territory, royaltyReport,
adFundContribution, openingChecklist, disclosureDocument, fieldVisit.

### +policyAdmin
Agency management: clients and households, policies across carriers, quotes marketed to carriers, renewals,
certificates of insurance, commission reconciliation, claims follow-up, producer licences. Users: `insuranceAgency`.
- clients — overview — has: `business.customerRelationship.customerOverview`
- policies — list report — has: `universal.screen.recordTable` over `industry.insurance.policy.policy`
- policy page — object page — has: `industry.insurance.policy.policyDetail`
- premium schedule — report — has: `universal.screen.recordTotals` over `industry.insurance.policy.premiumInstallment`
- quote marketing — kanban — has: `universal.screen.recordBoard` over `industry.insurance.underwriting.submission`
- carrier quote comparison — report — has: `universal.screen.recordChart` over `business.procurement.quote` (through a lens)
- renewals — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- commission statements — reconciliation — pattern: reconcile
- claims — kanban — has: `universal.screen.recordBoard` over `industry.insurance.claim.claim`
- producer licences — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal` (through a lens)

Models: `industry.insurance.policy` (policy, coverage, premiumInstallment), `industry.insurance.claim` (claim,
claimSummary, adjusterAssignment), `industry.insurance.underwriting` (submission, riskAssessment); missing
commissionStatement, commissionLine, producerLicense (as `common.compliance` credential).

### +carriers
The markets an agency sells: carriers, its appointments by state and line, the carriers it reaches through a
wholesaler or MGA, and their contacts and portals. Users: `insuranceAgency`.
- carriers — list report — has: `common.party.directory`
- appointments by state and line — list report — pattern: list report
- markets through wholesalers and MGAs — list report — pattern: list report
- carrier page with contacts and portals — object page — pattern: object page

Models: `common.party`; missing carrier, carrierAppointment, *marketAccess*.

### +quoting
From a lead to a bound policy: rates compared for personal lines, ACORD applications, submissions and carriers'
answers, the client proposal and the binder. Users: `insuranceAgency`.
- comparative rater — transaction entry — pattern: transaction entry
- ACORD application — create and edit form — pattern: create and edit form
- submissions — list report — has: `universal.screen.recordTable` over `industry.insurance.underwriting.submission`
- carrier answers — object page — has: `industry.insurance.underwriting.riskDecision`
- client proposal — document view — has: `common.document.editor`
- binder — document view — pattern: document view

Models: `industry.insurance.underwriting` (submission, riskAssessment); missing *raterQuote*, *acordApplication*,
*proposal*, *binder*.

### +policyService
Service on policies in force: endorsements, cancellations and reinstatements, non-renewal notices, ID cards,
certificates with holders and additional insureds, premium audits, and claims from first notice to the claim file.
Users: `insuranceAgency`.
- endorsement requests — worklist — pattern: worklist
- cancellations and reinstatements — list report — pattern: list report
- non-renewal notices — document view — pattern: document view
- ID cards — document view — pattern: document view
- certificate of insurance (holders, additional insureds) — document view — pattern: document view
- premium audits (workers comp, general liability) — worklist — pattern: worklist
- first notice of loss — wizard — pattern: wizard
- claim file — object page — has: `industry.insurance.claim.claimFile`
- claims list — list report — has: `universal.screen.recordTable` over `industry.insurance.claim.claim`

Models: `industry.insurance.policy` (policy, coverage), `industry.insurance.claim` (claim); missing
certificateOfInsurance, *certificateHolder*, *endorsement*, *cancellation*, *premiumAudit*, *lossNotice*.

### +agencyBilling
Money through the agency: direct or agency bill per policy, agency-billed premium invoiced, collected, held in the
premium fiduciary account and remitted to carriers net of commission, direct bill commissions reconciled to the line,
producer commission plans and statements, and contingency bonuses. Users: `insuranceAgency`.
- agency bill invoices — list report — has: `business.invoice.invoicesList`
- premium fiduciary account — register — has: `universal.screen.recordTable` over `business.accounting.journalLine`
- remit to carriers net of commission — wizard — pattern: wizard
- direct bill commissions by line — reconciliation — pattern: reconciliation
- producer commission plans (new, renewal) — settings — pattern: settings
- producer statements — document view — has: `business.invoice.statement`
- contingency bonuses — report — pattern: report

Models: `business.invoice`, `business.accounting` (ledgerAccount, journalEntry); missing *billingMode*,
*premiumRemittance*, *producerCommissionPlan*, *contingencyBonus*.

### +retention
Keeping accounts: renewals remarketed at 90, 60 and 30 days, households and businesses missing a line, retention rate
and lost business with its reasons. Users: `insuranceAgency`.
- renewals to remarket (90, 60, 30 days) — worklist — pattern: worklist
- account rounding (lines missing) — analytical list — pattern: analytical list
- retention by producer and line — analytical list — pattern: analytical list
- lost business and reasons — list report — pattern: list report

Models: `industry.insurance.policy`; missing *renewalReview*, *crossSellOpportunity*, *lostBusiness*.

### +agencyCompliance
The agency's duties: CE credits, E&O cover, GLBA privacy notices, the annual certification under state insurance data
security laws, a complaint log, and signed applications and coverage rejections kept. Users: `insuranceAgency`.
- CE credits by producer — analytical list — pattern: analytical list
- E&O policy — object page — pattern: object page
- privacy notices sent — list report — pattern: list report
- data security certification — create and edit form — pattern: create and edit form
- complaints — list report — pattern: list report
- signed applications and coverage rejections — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.document`; missing *ceCredit*, *eoPolicy*, *privacyNotice*, *securityCertification*, *complaint*,
*coverageRejection*.

### +clientPortfolios
Keeps an adviser's client records: households, accounts and holdings imported from custodians, valuations, fee billing
on assets under management, compliance reviews. It holds no recommendations, rebalancing or trading. Users:
`financialAdviser`.
- households — object page — pattern: objectPage
- accounts — list report — has: `universal.screen.recordTable` over `industry.finance.account.account`
- account page — object page — has: `industry.finance.account.accountDetail`
- holdings — list report — has: `universal.screen.recordTable` over `industry.finance.position.position`
- allocation — report — has: `universal.screen.recordTotals` over `industry.finance.position.position`
- valuation history — report — has: `industry.finance.position.valuationHistory`
- transactions — list report — has: `universal.screen.recordTable` over `industry.finance.transaction.transaction`
- statements — document view — has: `industry.finance.transaction.statementView`
- custodian import — import and mapping — has: `universal.collection.importExport`
- fee billing run — wizard — has: `universal.composed.wizard`
- compliance reviews — worklist — has: `universal.rule.approvalInbox`

Models: `industry.finance.account` (account, accountHolder), `industry.finance.position` (position, instrument,
valuation, holdingSummary), `industry.finance.transaction` (transaction, statement),
`common.membership.householdMembership`; missing custodian, feeSchedule, advisoryFeeBill, complianceReview,
personalTradeReport, clientProfile (sensitive).

### +practice
Runs an accounting or tax practice's client work: recurring jobs per period, due dates, document requests and uploads,
organizers, signature authorizations, work in progress, realization and fixed fees; for CPA firms, workpapers, review
sign-off and independence. Users: `bookkeepingTaxFirm`, `cpaFirm`.
- clients — overview — has: `business.customerRelationship.customerOverview`
- jobs by period — kanban — has: `business.workEffort.taskBoard`
- due dates — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline` (through a lens)
- document requests — worklist — pattern: worklist
- client upload — wizard — has: `common.media.uploader`
- organizer — wizard — has: `universal.composed.wizard`
- engagement letters — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- e-file authorization signing — document view — has: `common.agreement.signaturePanel`
- work in progress by client and job — analytical list — pattern: analytical list
- realization by client and staff — analytical list — pattern: analytical list
- fixed and value fees by engagement — settings — pattern: settings
- workpapers — document view — has: `universal.screen.recordTable` over `common.document.document`
- review sign-off — worklist — has: `universal.rule.approvalInbox`
- independence confirmations — task list — pattern: taskList

Models: `industry.professionalServices.engagement`, `business.workEffort` (workEffort, assignment, timeEntry),
`common.document`, `common.agreement`, `universal.timePeriod.recurrence`; missing recurringJob, documentRequest,
workpaper, independenceConfirmation, *wipEntry*, *feeArrangement*.

### +clientBooks
Clients' books kept by the firm: the close across clients, bank feeds reviewed per client, client trial balances
imported and mapped, adjusting entries and the client's financial statements. Users: `bookkeepingTaxFirm`, `cpaFirm`.
- month-end close by client — worklist — pattern: worklist
- bank feed review — reconciliation — has: `universal.screen.recordTable` over `business.accounting.bankStatementLine`
- import and map a client trial balance — wizard — has: `universal.composed.accountMapping`
- client trial balance — report — has: `universal.screen.recordTable` over `business.accounting.ledgerAccount`
- adjusting journal entries — transaction entry — has: `business.accounting.entryForm`
- client financial statements — report — has: `business.accounting.incomeStatement`

Models: `business.accounting` (ledgerAccount, journalEntry, journalLine, bankStatementLine); missing *clientEntity*,
*accountMapping*, *closeChecklist*.

### +taxReturns
Returns from organizer to acceptance: each return by form and stage, extensions, estimated payment vouchers, e-file
acknowledgments and rejections, IRS and state notices with their response deadlines, and powers of attorney. Users:
`bookkeepingTaxFirm`, `cpaFirm`.
- returns by stage (prepared, reviewed, sent, signed, filed, accepted) — kanban — pattern: kanban
- extensions (4868, 7004) — list report — pattern: list report
- estimated payment vouchers — list report — pattern: list report
- e-file acknowledgments and rejections — list report — pattern: list report
- notices and response deadlines — worklist — pattern: worklist
- powers of attorney (2848, 8821) — list report — pattern: list report

Models: missing taxReturnJob, efileSubmission, *extension*, *estimatedPayment*, *taxNotice*, *powerOfAttorney*.

### +clientPayroll
Payroll run for clients: pay runs by client, tax deposits on their schedule, quarterly and annual filings (941, 940,
state, W-2 and W-3) and new hire reports. Users: `bookkeepingTaxFirm`, `peoProvider`.
- pay runs by client — list report — has: `universal.screen.recordTable` over `business.payroll.payRun`
- run a client's payroll — wizard — has: `business.payroll.payRunWizard`
- payroll tax deposits due — calendar — pattern: calendar
- payroll filings (941, 940, state, W-2, W-3) — worklist — pattern: worklist
- new hire reports — list report — pattern: list report

Models: `business.payroll` (payRun, payslip); missing *clientEmployer*, *taxDeposit*, *payrollFiling*,
*newHireReport*.

### +audit
Audits and reviews: planning with risk and materiality, the PBC list the client works through, lead schedules from the
trial balance, sampling, review notes and their clearing, the report issued, engagement quality review and the firm's
peer review. Users: `cpaFirm`.
- planning (risks, materiality) — create and edit form — pattern: create and edit form
- PBC list by client status — worklist — pattern: worklist
- lead schedules — report — pattern: report
- samples and their results — list report — pattern: list report
- review notes — worklist — pattern: worklist
- report issuance — wizard — pattern: wizard
- engagement quality review — worklist — pattern: worklist
- peer review — object page — pattern: object page

Models: `common.document`; missing workpaper, pbcRequest, reviewSignOff, *auditPlan*, *materiality*, *leadSchedule*,
*sample*, *reviewNote*, *auditReport*.

### +accountingCompliance
A firm's own duties: CPE credits and licence renewals, the written information security plan the FTC Safeguards Rule
requires, IRC 7216 consents per client, and PTIN and EFIN records. Users: `bookkeepingTaxFirm`, `cpaFirm`.
- CPE credits and licence renewals — analytical list — pattern: analytical list
- written information security plan — document view — has: `common.document.editor`
- IRC 7216 consents by client — list report — pattern: list report
- PTIN and EFIN — list report — pattern: list report

Models: missing cpeCredit, disclosureConsent (IRC 7216, on `common.consent`), *securityPlan*, *preparerId*.

### +clientPortal
One place for an accounting client: requests to answer, documents to upload and sign, messages, and invoices to pay.
Users: `bookkeepingTaxFirm`, `cpaFirm`.
- client home — overview — pattern: overview
- requests to answer — task list — pattern: task list
- messages — activity view — has: `common.communication.threadView`
- documents to sign — document view — has: `common.agreement.signaturePanel`
- pay an invoice — checkout — pattern: checkout

Models: `common.communication` (thread, message), `business.payment`.

### +loanOrigination
Takes a loan from application to closing: application, borrower file, conditions, disclosures and their dates, rate
locks, lender submissions, adverse action notices, compensation. Users: `mortgageBroker`, `communityLender`.
- pipeline — kanban — has: `universal.screen.recordBoard` over `industry.insurance.underwriting.submission` (generic stages; a lens)
- application — wizard — has: `universal.composed.wizard`
- borrower file — object page — pattern: objectPage
- conditions — task list — pattern: taskList
- disclosure dates — gantt — has: `universal.status.stepper`
- rate locks — list report — pattern: listReport
- closing calendar — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- adverse action notice — document view — has: `universal.docs.letter`
- compensation — report — pattern: report

Models: `common.party`, `common.document`, `common.agreement`; missing loanApplication, borrower (party role),
loanCondition, rateLock, disclosureEvent, lenderSubmission, adverseActionNotice, hmdaRecord.

### +loanServicing
Services loans after funding: loan records, amortization schedules, payment posting, delinquency, collection notes,
member account statements. Users: `communityLender`.
- loans — list report — pattern: listReport
- loan page — object page — pattern: objectPage
- amortization schedule — report — pattern: report
- post payments — transaction entry — has: `business.payment.applyPayment`
- delinquency — analytical list — has: `business.invoice.agingChart`
- collection notes — activity view — has: `universal.note.notesThread`
- member accounts — list report — has: `universal.screen.recordTable` over `industry.finance.account.account`
- statements — document view — has: `industry.finance.transaction.statementView`

Models: `industry.finance.account`, `industry.finance.transaction`, `business.payment`; missing loan, amortizationLine,
collateral, delinquencyEvent, collectionActivity.

### +listings
A brokerage's listings: the listing agreement, listing input with photos sent to the MLS, price changes, the
comparative market analysis, showings with feedback and open houses with visitor sign-in. Users:
`realEstateBrokerage`, `landDeveloper`.
- listings — card list — has: `industry.realEstate.listing.listingCards`
- listing map — map — has: `universal.screen.recordMap` over `industry.realEstate.listing.unitListing`
- listing agreement (price, term, expiration) — document view — has: `common.agreement.signaturePanel`
- listing input with photos, sent to the MLS — create and edit form — has: `universal.composed.listingEditor`
- price changes — list report — pattern: list report
- comparative market analysis — report — pattern: report
- showings — calendar — has: `universal.screen.recordCalendar` over `industry.realEstate.listing.showing`
- showing feedback — list report — has: `universal.screen.recordTable` over `industry.realEstate.listing.showing`
- open houses and visitor sign-in — mobile task — pattern: mobile task

Models: `industry.realEstate.listing` (unitListing, showing), `industry.realEstate.property` (property, building,
unit); missing *listingAgreement*, *mlsListing*, *priceChange*, *marketAnalysis*, *openHouse*, *openHouseVisitor*.

### +transactions
A deal from offer to close: the transaction with its property, parties, title company and lender, the contract dates
and contingencies, offers compared and countered, the disclosure package, the checklist, and the broker's review of
each file before close. Users: `realEstateBrokerage`.
- transactions by stage — kanban — pattern: kanban
- transaction page — object page — pattern: object page
- contract dates and contingency deadlines — calendar — pattern: calendar
- offers compared side by side — analytical list — pattern: analytical list
- counteroffer — transaction entry — pattern: transaction entry
- disclosure package — document view — has: `common.document.editor`
- transaction checklist — task list — pattern: task list
- broker file review — worklist — has: `universal.rule.approvalInbox`

Models: `common.agreement`, `common.document`; missing *realEstateTransaction*, *transactionParty*, *offer*,
*contingency*, *disclosure*, *earnestMoneyDeposit* (on the trust ledger), *fileReview*.

### +buyerAgency
The buyer's side since the 2024 NAR settlement: a written buyer agreement with compensation stated before touring,
the buyer's searches and alerts, and tour requests. Users: `realEstateBrokerage`.
- buyer agreements (term, compensation) — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- sign a buyer agreement before touring — wizard — pattern: wizard
- buyer searches and alerts — list report — pattern: list report
- tour requests — worklist — pattern: worklist
- compensation disclosure — document view — has: `universal.composed.agreementDocument`

Models: `common.agreement`; missing *buyerAgreement*, *savedSearch*, *tourRequest*.

### +agentAccounting
The money between the brokerage and its agents, who are contractors: commission plans with splits, caps, tiers and
teams, the split on each closing, referral fees paid and received, the commission disbursement authorization sent to
title, agent billing for desk, transaction and E&O fees, and 1099-NEC at year end. Users: `realEstateBrokerage`.
- commission plans (split, cap, tiers, team) — settings — pattern: settings
- commission splits by closing — report — has: `universal.composed.commissionSplits`
- referral fees paid and received — list report — pattern: list report
- commission disbursement authorization — document view — has: `universal.composed.agreementDocument`
- agent billing (desk, transaction, E&O fees) — list report — has: `business.invoice.invoicesList`
- agent statements — document view — has: `business.invoice.statement`
- 1099-NEC by agent — report — pattern: report

Models: `business.invoice`; missing *commissionPlan*, *commissionSplit*, *referralFee*, *commissionDisbursement*,
*agentCharge*.

### +leadRouting
Leads to agents: portal and website leads routed by round robin or area, speed to lead, agents accepting or passing a
lead, and past clients kept in touch on home anniversaries. Users: `realEstateBrokerage`.
- routing rules — settings — has: `universal.rule.decisionTableEditor`
- new leads by agent and speed to lead — worklist — pattern: worklist
- accept or pass a lead — result — pattern: result
- past clients and home anniversaries — list report — pattern: list report

Models: `business.customerRelationship`; missing *leadAssignment*, *routingRule*, *pastClientTouch*.

### +agentRoster
The brokerage's agents: recruiting, onboarding, licences and continuing education, MLS and association dues,
production, and advertising reviewed for fair housing and licence disclosure. Users: `realEstateBrokerage`.
- recruiting — kanban — pattern: kanban
- agent onboarding — wizard — has: `universal.composed.wizard`
- agent licences — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license` (through a lens)
- continuing education and renewals — list report — pattern: list report
- MLS and association dues — list report — pattern: list report
- agent production and leaderboard — analytical list — pattern: analytical list
- advertising review — worklist — pattern: worklist

Models: missing *agent*, *agentLicense* (a credential), *ceCredit*, *agentDues*, *adReview*.

### +leasing
Rents residential units: properties and units, vacant units marketed and shown, applications and screening, leases,
renewals and rent increases, the deposit ledger and move-out deductions, maintenance, move-in and move-out inspections. Named "leasing" in [businesses.md](businesses.md). Users:
`propertyManager`, `landlord`.
- properties — list report — has: `universal.screen.recordTable` over `industry.realEstate.property.property`
- property page — object page — has: `industry.realEstate.property.propertyDetail`
- property map — map — has: `universal.screen.recordMap` over `industry.realEstate.property.property`
- units — kanban — has: `universal.screen.recordBoard` over `industry.realEstate.property.unit`
- vacant units listed on rental sites — card list — has: `industry.realEstate.listing.listingCards`
- inquiries — worklist — pattern: worklist
- showings and self-guided tours — calendar — has: `universal.screen.recordCalendar` over `industry.realEstate.listing.showing`
- days vacant and loss to vacancy — analytical list — pattern: analytical list
- applications — worklist — pattern: worklist
- screening result — object page — pattern: object page
- leases — list report — has: `universal.screen.recordTable` over `industry.realEstate.lease.lease`
- lease page — object page — has: `industry.realEstate.lease.leaseDetail`
- lease expirations — calendar — pattern: calendar
- renewal offer and rent increase (notice period, local cap) — wizard — pattern: create and edit form
- security deposits held — register — pattern: register
- move-out deductions, itemized by the state deadline — transaction entry — pattern: transaction entry
- tenants — list report — has: `universal.screen.recordTable` over `industry.realEstate.lease.tenant`
- rent calendar — calendar — has: `universal.screen.recordCalendar` over `industry.realEstate.lease.rentCharge`
- maintenance requests — kanban — has: `universal.screen.recordBoard` over `industry.realEstate.maintenance.maintenanceRequest`
- work order — object page — has: `industry.realEstate.maintenance.workOrderDetail`
- vendor schedule — calendar — has: `universal.screen.recordCalendar` over `industry.realEstate.maintenance.workOrder`
- move-in and move-out inspection — mobile task — pattern: mobileTask
- deposit return letter — document view — has: `universal.docs.letter`

Models: `industry.realEstate` (property, building, unit, tenant, lease, leaseSummary, rentCharge, maintenanceRequest,
workOrder, vendorVisit), `industry.realEstate.listing` (unitListing, showing); missing rentalApplication,
screeningResult, securityDeposit, unitInspection, leaseNotice, *rentalInquiry*, *leaseRenewal*, *rentIncrease*,
*depositDeduction*.

### +tenantPortal
The tenant's side: rent paid online or by autopay, maintenance requested with photos, the lease and notices, and proof
of renters insurance. Users: `propertyManager`, `landlord`.
- tenant home — overview — pattern: overview
- pay rent — checkout — pattern: checkout
- autopay — settings — pattern: settings
- request maintenance with photos — create and edit form — pattern: create and edit form
- lease and notices — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `industry.realEstate.lease`, `industry.realEstate.maintenance.maintenanceRequest`, `business.payment`;
missing *autopayMandate*.

### +rentCollection
Rent from charge to court: the tenant ledger, late fees by rule, the delinquency list, payment plans, pay-or-quit and
other notices, and eviction cases. Users: `propertyManager`, `landlord`.
- tenant ledger — register — has: `universal.screen.recordTable` over `business.accounting.journalLine`
- late fee rules — settings — has: `universal.rule.decisionTableEditor`
- delinquent tenants — worklist — pattern: worklist
- payment plans — list report — pattern: list report
- notice to pay or quit — document view — pattern: document view
- evictions — kanban — pattern: kanban

Models: `industry.realEstate.lease` (rentCharge), `business.payment`; missing *lateFeeRule*, *paymentPlan*,
*leaseNotice*, *eviction*.

### +propertyMaintenance
Maintenance a manager runs for owners: preventive schedules, the make-ready board for turning units, vendors' insurance,
W-9 and licences, work over an owner's approval limit, vendor bills charged to owners with markup, and after-hours
emergencies. Users: `propertyManager`.
- preventive maintenance schedule — calendar — pattern: calendar
- make-ready board — kanban — pattern: kanban
- vendor compliance (insurance, W-9, licence) — worklist — pattern: worklist
- work over the owner's approval limit — worklist — has: `universal.rule.approvalInbox`
- vendor bills charged to owners — list report — pattern: list report
- after-hours emergencies — list report — has: `universal.screen.recordTable` over `industry.realEstate.maintenance.maintenanceRequest`

Models: `industry.realEstate.maintenance` (maintenanceRequest, workOrder, vendorVisit); missing *maintenancePlan*,
*unitTurn*, *vendorCompliance*, *ownerApprovalLimit*, *ownerChargeback*.

### +commercialLeasing
Commercial tenants on gross and NNN leases: the lease abstract, rent escalations, CAM budgets and the year-end CAM
reconciliation, percentage rent, and tenants' insurance certificates. Users: `propertyManager`, `realEstateDeveloper`, `foodHall`.
- lease abstracts — list report — pattern: list report
- rent escalations — calendar — pattern: calendar
- CAM budget by property — transaction entry — pattern: transaction entry
- CAM reconciliation by tenant — reconciliation — pattern: list report
- percentage rent from tenant sales — transaction entry — pattern: transaction entry
- tenant insurance certificates — worklist — pattern: worklist

Models: `industry.realEstate.lease`; missing *leaseAbstract*, *rentEscalation*, *camPool*, *camReconciliation*,
*tenantSalesReport*.

### +rentalCompliance
Rules on rented housing: city rental registrations, Section 8 HAP contracts with housing authority inspections and the
tenant and authority shares of rent, renters insurance, periodic unit inspections, and lead paint disclosure for
housing built before 1978. Users: `propertyManager`, `landlord`.
- rental registrations and licences — list report — pattern: list report
- Section 8 HAP contracts and rent shares — list report — pattern: list report
- housing authority inspections — calendar — pattern: calendar
- renters insurance on file — worklist — pattern: worklist
- periodic unit inspections — mobile task — pattern: mobile task
- lead paint disclosures — document view — has: `common.agreement.signaturePanel`

Models: `industry.realEstate.property`; missing *rentalRegistration*, *hapContract*, *authorityInspection*,
*renterInsurance*, *leadDisclosure*.

### +owners
Serves the owners a manager works for: management agreements, management fees, budgets and the P&L against them,
reserves, monthly owner statements, distributions, 1099s and the owner portal. Users: `propertyManager`, `vacationRentalHost`.
- owners — list report — has: `common.party.directory`
- management agreements — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- owner statement — document view — has: `business.invoice.statement`
- distribution run — wizard — has: `universal.composed.wizard`
- management fees by agreement — report — pattern: report
- property budgets — transaction entry — pattern: transaction entry
- property P&L against budget — report — has: `business.budget.varianceChart`
- owner reserves — list report — pattern: list report
- 1099s to owners and vendors — report — pattern: report
- owner portal — overview — pattern: overview

Models: `common.party`, `common.agreement`, `business.payment.payout`; missing managementAgreement, ownerStatement,
ownerDistribution, *managementFee*, *ownerReserve*.

### +trust
Holds money for others: trust accounts, a ledger per client (or owner, or file), deposits and disbursements, a
three-way reconciliation of bank, trust journal and the sum of client ledgers, approvals before any disbursement.
Users: `lawFirm`, `titleCompany`, `propertyManager`, `realEstateBrokerage`, `immigrationPractice`, `ipLawFirm`.
- trust accounts — list report — pattern: listReport
- client ledger — register — has: `universal.screen.recordTable` over `business.accounting.journalLine`
- trust entry — transaction entry — has: `business.accounting.entryForm`
- bank reconciliation — reconciliation — has: `universal.screen.recordTable` over `business.accounting.bankStatementLine`
- three-way reconciliation — reconciliation — pattern: object page
- trust statement per client — document view — has: `business.invoice.statement`
- transfer earned funds to operating — wizard — pattern: wizard
- negative and stale client balances — worklist — pattern: worklist
- interest on trust accounts (IOLTA) — report — pattern: report
- disbursement approvals — worklist — has: `universal.rule.approvalInbox`
- trust report — report — pattern: report

Models: `business.accounting` (ledgerAccount, journalEntry, journalLine, bankStatementLine, cashEntry); missing
trustAccount, trustEntry, trustReconciliation (the *`business.accounting.trustLedger`* of businesses.md).

### +matters
The law firm's work: intake and engagement, matters and parties, conflict checks, docket and deadlines, legal time and
costs, rates and fee arrangements, pre-bills, write-downs, invoices paid from trust, retainers and collections. Named
"matters" in [businesses.md](businesses.md). Users: `lawFirm`, `immigrationPractice`, `ipLawFirm`.
- client intake — wizard — pattern: wizard
- conflict searches — list report — has: `universal.screen.recordTable` over `industry.legal.conflictCheck.conflictSearch`
- matters awaiting conflict clearance — worklist — has: `universal.rule.approvalInbox`
- engagement letter — document view — has: `common.agreement.signaturePanel`
- retainer requests — list report — pattern: list report
- matters — list report — has: `universal.screen.recordTable` over `industry.legal.matter.matter`
- matter board — kanban — has: `universal.screen.recordBoard` over `industry.legal.matter.matter`
- matter page — object page — has: `industry.legal.matter.matterDetail`
- new conflict check — wizard — has: `industry.legal.conflictCheck.newCheck`
- conflict hits — worklist — has: `industry.legal.conflictCheck.hitReview`
- docket — list report — has: `industry.legal.filing.docket`
- deadlines — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- timesheet — transaction entry — has: `industry.legal.timeBilling.legalTimesheet`
- costs and expenses — transaction entry — pattern: transaction entry
- rates by timekeeper, client and matter — settings — has: `industry.professionalServices.rateCard.rateCardEditor`
- fee arrangement (hourly, flat, contingency, capped) — create and edit form — pattern: create and edit form
- pre-bill review — worklist — pattern: worklist
- write-downs and realization by timekeeper — analytical list — pattern: analytical list
- LEDES and UTBMS e-billing — transaction entry — pattern: transaction entry
- pay an invoice from trust — wizard — pattern: object page
- evergreen retainers below their floor — worklist — pattern: worklist
- collections by matter — analytical list — has: `business.invoice.agingChart`
- invoices — list report — has: `industry.legal.timeBilling.invoiceList`
- invoice — document view — has: `industry.legal.timeBilling.invoiceDetail`
- hours — analytical list — has: `universal.screen.recordTotals` over `industry.legal.timeBilling.legalTimeEntry`

Models: `industry.legal.matter` (matter, matterParty), `industry.legal.conflictCheck` (conflictSearch, conflictHit),
`industry.legal.filing` (filing, courtDeadline), `industry.legal.timeBilling` (legalTimeEntry, legalInvoice),
`industry.professionalServices.rateCard` (rateCard, roleRate); missing *clientIntake*, *retainer*,
*expenseEntry*, *legalEngagement*, *feeArrangement*, *writeDown*, *ebillingSubmission*.

### +litigation
The litigator's case work: filings, limitation periods, deadlines counted from court rules, discovery served and
answered, productions, the privilege log, exhibits, depositions and legal holds. Users: `lawFirm`.
- filings — list report — has: `universal.screen.recordTable` over `industry.legal.filing.filing`
- limitation periods by matter — worklist — pattern: worklist
- deadlines from a court rule and trigger date — wizard — pattern: wizard
- discovery requests served and received — list report — pattern: list report
- document productions — list report — pattern: list report
- privilege log — register — pattern: register
- exhibits — list report — pattern: list report
- depositions — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- legal holds and custodian acknowledgments — worklist — pattern: worklist
- case documents — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `industry.legal.filing` (filing, courtDeadline), `common.document`, `common.event`; missing
*limitationPeriod*, *courtRule*, *discoveryRequest*, *production*, *privilegeLogEntry*, *exhibit*, *deposition*,
*legalHold*.

### +injuryCases
Personal injury on contingency: treatment and medical records, bills and specials, liens, the demand, offers, the
settlement statement and distribution from trust. Users: `lawFirm`.
- injury cases by stage — kanban — pattern: kanban
- treatment and medical records requests — list report — pattern: list report
- medical bills and specials — analytical list — pattern: analytical list
- liens (medical, Medicare, Medicaid, health plan) — worklist — pattern: worklist
- demand package — document view — has: `common.document.editor`
- offers and negotiation — list report — pattern: list report
- settlement statement (fee, costs, liens, net to client) — transaction entry — has: `universal.composed.injurySettlement`
- settlement distribution from trust — wizard — pattern: wizard

Models: `industry.legal.matter` (matter, matterParty), `common.document`; missing *injuryClaim*, *treatment*,
*medicalRecordsRequest*, *medicalBill*, *lien*, *demand*, *settlementOffer*, *settlementStatement*, *contingencyFee*.

### +firmCompliance
The firm's professional duties: bar admissions, CLE credits and deadlines, ethical walls that screen a lawyer from a
matter, malpractice cover and claims, and file retention and destruction. Users: `lawFirm`, `immigrationPractice`,
`ipLawFirm`.
- bar admissions by lawyer — list report — pattern: list report
- CLE credits by lawyer and category — analytical list — pattern: analytical list
- CLE reporting deadlines — calendar — pattern: calendar
- ethical walls — settings — pattern: settings
- malpractice policy and claims — object page — pattern: object page
- closed files due for destruction — worklist — pattern: worklist

Models: `personal.learning.certificate`; missing *barAdmission*, *cleCredit*, *ethicalWall*, *malpracticePolicy*,
*retentionSchedule*.

### +closings
Runs title and escrow files: orders, title search and commitment, curative items, the settlement statement, escrow
disbursements, wire verification, recording, the notary journal. Users: `titleCompany`.
- orders — list report — pattern: listReport
- order page — object page — pattern: objectPage
- title commitment — document view — has: `common.document.editor`
- curative items — task list — pattern: taskList
- closing calendar — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- settlement statement — transaction entry — pattern: transaction entry
- disbursements — list report — has: `universal.screen.recordTable` over `business.payment.payment`
- wire verification log — list report — pattern: list report
- recordings — list report — pattern: listReport
- notary journal — register — has: `universal.composed.notaryJournal`

Models: `industry.realEstate.property`, `common.agreement`, `common.document`, `business.payment`; missing titleOrder,
titleCommitment, curativeItem, settlementStatement, settlementLine, wireInstruction (sensitive), recording, notarialAct
(signer ID fields sensitive).

### +designProjects
Delivers design work by phase: phases with fees and percent complete, the drawing register with revisions, RFIs,
submittals, transmittals, site observations; specifications and client approvals for interiors. Users:
`architectureFirm`, `engineeringFirm`, `interiorDesigner`, `chipDesignFirm`.
- project schedule — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- fees by phase — report — pattern: report
- drawing register — list report — pattern: listReport
- RFIs — worklist — pattern: worklist
- submittals — kanban — has: `universal.status.statusBoard`
- transmittal — document view — has: `universal.docs.letter`
- site observations — mobile task — has: `industry.construction.site.dailyLogForm`
- punch list — list report — has: `industry.construction.inspection.punchList`
- change orders — worklist — has: `industry.construction.changeOrder.changeOrderApproval`
- specifications and selections — list report — has: `universal.composed.selections`

Models: `business.project`, `business.workEffort`, `industry.construction` (jobSite, dailyLog, siteInspection,
punchItem, changeOrder, approval); missing projectPhase, drawingSheet, sheetRevision, rfi, submittal, transmittal,
siteObservation, specificationItem.

### +inspectionReports
Books, performs and reports inspections: checklists on site with photos, findings by severity, a report from a
template, delivery with the pre-inspection agreement. Users: `homeInspector`.
- bookings — booking — has: `universal.screen.booking`
- inspections map — map — has: `universal.screen.recordMap` over `industry.publicSector.inspection.inspection`
- inspection checklist — mobile task — pattern: mobileTask
- findings — list report — has: `universal.screen.recordTable` over `industry.publicSector.inspection.violation`
- report — document view — has: `universal.docs.report`
- agreement signing — document view — has: `common.agreement.signaturePanel`
- report templates — settings — pattern: list report

Models: `industry.construction.inspection` (siteInspection, punchItem), `industry.publicSector.inspection`,
`common.media.mediaItem`, *`common.compliance`* checklistTemplate and checklistRun (missing); missing inspectionFinding,
reportTemplate, preInspectionAgreement.

### +clientCampaigns
Runs campaigns for clients: briefs, a content calendar, creative assets with approval rounds, media plans and
insertion orders, results and client report decks. Users: `marketingAgency`.
- campaigns — list report — has: `universal.screen.recordTable` over `business.marketing.campaign`
- content calendar — calendar — has: `universal.screen.recordCalendar` over `business.marketing.campaign`
- brief — document view — has: `common.document.editor`
- creative approvals — worklist — has: `universal.rule.approvalInbox`
- asset library — card list — has: `universal.screen.recordCards` over `common.media.mediaItem`
- media plan — transaction entry — pattern: transactionEntry
- results — analytical list — has: `universal.screen.recordChart` over `business.marketing.campaign`
- client report — document view — has: `universal.slides.deck`

Models: `business.marketing` (campaign, campaignResponse, segment), `common.media`; missing brief, creativeAsset
(version and approval), mediaPlan, insertionOrder, clientReport.

### +translationJobs
Runs translation and interpreting work: jobs by language pair, quotes from word counts with match bands, linguist
assignments and purchase orders, a term base, QA review, interpreting bookings. Users: `translationAgency`.
- jobs — list report — pattern: listReport
- quote — transaction entry — pattern: transactionEntry
- linguists — list report — has: `universal.screen.recordTable` over `business.humanResources.employee`
- assignments — kanban — has: `business.workEffort.taskBoard`
- linguist purchase orders — list report — has: `universal.screen.recordTable` over `business.procurement.requisition`
- interpreting schedule — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- QA review — worklist — pattern: worklist
- term base — list report — pattern: list report

Models: `business.humanResources.partySkill` (language pairs), `business.workEffort`,
`business.procurement.supplier`; missing translationJob, languagePair, wordCountAnalysis, termEntry,
interpretingAssignment.

### +stays
Hosts short-term rentals: a multi-unit calendar, reservations from channels, nightly rates, cleaning turnovers, guest
check-in, folios and payouts, occupancy tax. Users: `vacationRentalHost`.
- calendar — calendar — has: `universal.screen.recordCalendar` over `industry.hospitality.reservation.reservation`
- reservations — list report — has: `universal.screen.recordTable` over `industry.hospitality.reservation.reservation`
- reservation page — object page — has: `industry.hospitality.reservation.reservationDetail`
- units — list report — has: `universal.screen.recordTable` over `industry.hospitality.room.room`
- turnovers — kanban — has: `universal.screen.recordBoard` over `industry.hospitality.room.room`
- check-in — wizard — has: `industry.hospitality.stay.checkIn`
- folio — document view — has: `industry.hospitality.stay.folio`
- nightly rates — settings — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- channels — list report — has: `universal.screen.recordTable` over `industry.software.connection.connection`
- occupancy tax — report — pattern: report

Models: `industry.hospitality.reservation.reservation`, `industry.hospitality.room` (room, roomType,
housekeepingTask), `industry.hospitality.stay` (guestStay, folioCharge, folioSummary); missing channelListing,
calendarFeed, seasonalRate, occupancyTaxFiling, strPermit.

### +spaceRentals
Rents spaces by the month or hour: a space map, move-in, recurring rent, access codes, delinquency and lien sales for
storage, room and desk bookings for coworking. Users: `selfStorage`, `coworkingSpace`.
- space map — map — has: `universal.screen.recordCards` over `common.place.place`
- units — kanban — has: `universal.screen.recordBoard` over `industry.realEstate.property.unit`
- move-in — checkout — has: `business.order.checkoutWizard`
- rentals — list report — has: `universal.screen.recordTable` over `industry.realEstate.lease.lease`
- memberships — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- room bookings — booking — has: `universal.screen.booking`
- access codes — list report — pattern: list report
- delinquency and lien steps — worklist — pattern: worklist
- lien sales — list report — pattern: list report
- occupancy — analytical list — pattern: analyticalList

Models: `industry.realEstate.property.unit`, `industry.realEstate.lease` (lease, rentCharge),
`business.subscription`, `common.place`; missing accessCredential, lienNotice, lienSale, protectionPlan,
spaceReservation (with *`business.appointment`* resource).

### +rentals
Rents out equipment or vehicles: a rental catalog, availability per asset, rental contracts, check-out and check-in
with condition reports, delivery and pickup, damage, fleet upkeep. Users: `equipmentRental`, `carRental`, `musicLessons`.
- rental catalog — card list — has: `business.product.catalogGrid`
- availability — calendar — has: `universal.screen.recordCalendar` over `science.instrument.booking` (through a lens)
- rental contract — transaction entry — pattern: transactionEntry
- check-out and check-in — mobile task — pattern: mobileTask
- condition report with photos — mobile task — has: `universal.composed.conditionReport`
- deliveries — calendar — has: `business.shipment.dispatchBoard`
- delivery map — map — has: `universal.screen.recordMap` over `business.shipment.shipment`
- fleet — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- maintenance history — activity view — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- utilization — analytical list — pattern: analyticalList
- damage claims — list report — pattern: listReport

Models: `common.asset` (asset, assetEvent), `business.order`, `business.pricing.priceList`, `business.shipment`,
`science.instrument.booking`; missing rentalContract, rentalLine, assetReservation, conditionReport, rentalDeposit,
vehicle (shared with the auto repair shop), driverVerification.

### +consolidation
Runs a group of companies: the entity tree and ownership, intercompany transactions and their matching, eliminations,
currency translation, consolidated statements, management fee allocations. Users: `holdingCompany`, `fundManager`,
`realEstateDeveloper`.
- entity tree — hierarchy view — has: `common.party.orgChart`
- ownership — hierarchy view — has: `universal.relationship.relationshipGraph`
- intercompany transactions — list report — pattern: listReport
- intercompany matching — reconciliation — pattern: reconcile
- consolidation run — wizard — has: `universal.composed.wizard`
- eliminations — transaction entry — has: `business.accounting.entryForm`
- trial balance by entity — report — has: `universal.screen.recordTable` over `business.accounting.ledgerAccount`
- consolidated income statement — report — has: `business.accounting.incomeStatement`
- exchange rates — settings — has: `universal.quantity.rateTable`
- allocations — settings — pattern: transaction entry

Models: `business.accounting` (ledgerAccount, journalEntry, journalLine, accountingPeriod), `common.party`
(partyRelationship, enterpriseParty), `universal.quantity.exchangeRate`; missing legalEntity, ownershipStake,
intercompanyTransaction, eliminationRule, consolidationRun, allocationRule.

### +bench
Research at the bench: investigations and their study tree, protocols and their steps, run checklists, the notebook,
instruments and their bookings, and calibration. Defined by the research lab of [businesses.md](businesses.md). Users:
`testingLab`.
- investigations — overview — has: `science.investigation.dashboard`
- study tree — hierarchy view — has: `universal.screen.recordTree` over `science.investigation.study`
- protocols — list report — has: `universal.screen.recordTable` over `science.protocol.protocol`
- protocol steps — create and edit form — has: `universal.screen.recordTable` over `science.protocol.step`
- run checklist — mobile task — has: `science.protocol.runChecklist`
- notebook — document view — has: `science.analysis.notebookView`
- instruments — list report — has: `universal.screen.recordTable` over `science.instrument.instrument`
- instrument bookings — calendar — has: `universal.screen.recordCalendar` over `science.instrument.booking`
- calibration — register — has: `universal.screen.recordTable` over `science.measurement.calibration`

Models: `science.protocol`, `science.instrument`, `science.measurement.calibration`; missing *storageUnit*.

### +samples
Samples and their custody: the register, freezer boxes, labels, lineage and chain of custody. Defined by the research
lab of [businesses.md](businesses.md). Users: `testingLab`.
- sample register — list report — has: `universal.screen.recordTable` over `science.sample.sample`
- freezer box — hierarchy view — has: `science.sample.freezerBox`
- labels — document view — has: `science.sample.labelPrint`
- lineage — hierarchy view — has: `universal.screen.recordTree` over `science.sample.sample`
- custody — activity view — has: `universal.provenance.historyTimeline`

Models: `science.sample` (sample, custodyTransfer, boxPosition, sampleLabel), `science.material.lot`.

### +labTesting
Testing for clients: the test catalogue, orders and accessioning, run sheets and plate layouts, results, review and
release, certificates of analysis and QC charts. Defined by the research lab of [businesses.md](businesses.md). Users:
`testingLab`.
- test catalogue — list report — has: `universal.screen.recordTable` over `business.product.product`
- orders and accessioning — transaction entry — pattern: transaction entry
- run sheet — worklist — has: `science.assay.runSheet`
- plate layout — drawing — has: `science.assay.plateLayout`
- results — list report — has: `universal.screen.recordTable` over `science.assay.well`
- review and release — worklist — has: `universal.rule.approvalInbox`
- certificate of analysis — document view — has: `universal.docs.report`
- QC chart — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`

Models: `science.sample` (sample, custodyTransfer, boxPosition, sampleLabel), `science.assay` (assay, assayRun, well,
deviation), `science.protocol`, `science.instrument`, `science.measurement.calibration`, `science.material.lot`;
missing testMethod, testOrder, resultRelease, coaReport, qcRun, proficiencyTest, storageUnit.

### +vetChart
The veterinary record: animal patients with their owners, visits with SOAP notes, treatment board, vaccines and
reminders with rabies and travel certificates, lab results, and the visit's charges from estimate to invoice, with
deposits and pet insurance claim forms. Users: `vetClinic`.
- patients — list report — has: `universal.screen.recordTable` over `industry.healthcare.patient.patient`
- patient chart — object page — has: `industry.healthcare.patient.patientChart`
- patient banner — card — has: `industry.healthcare.patient.patientBannerCard`
- history — activity view — has: `industry.healthcare.patient.patientHistory`
- appointments — calendar — has: `universal.screen.recordCalendar` over `industry.healthcare.encounter.encounter`
- visit (SOAP) — transaction entry — has: `industry.healthcare.encounter.encounterDetail` (SOAP sections missing)
- treatment board — kanban — has: `universal.screen.recordBoard` over `industry.healthcare.carePlan.activity`
- vaccines and reminders — calendar — has: `personal.pets.careCalendar`
- vitals — analytical list — has: `universal.screen.recordChart` over `personal.health.vital`
- lab results — list report — has: `universal.screen.recordTable` over `personal.health.labResult`
- estimate — transaction entry — pattern: transactionEntry
- charges from treatments and medicines given — transaction entry — pattern: transaction entry
- accepted estimate to invoice — wizard — pattern: wizard
- missed charges — worklist — pattern: worklist
- surgery deposits — list report — pattern: list report
- pet insurance claim form — document view — pattern: document view
- rabies certificate — document view — has: `universal.composed.vaccineCertificate`
- county licence reports — list report — pattern: list report
- travel health certificate (USDA APHIS) — document view — has: `universal.composed.paperForm`

Models: `industry.healthcare.patient` (patient, relatedPerson as the owner), `industry.healthcare.encounter`
(encounter, vitalSignEntry, practitionerRole), `industry.healthcare.carePlan`, `personal.pets.pet` (as a shape),
`personal.health` (immunization, medication, labResult); missing animalPatient (species, breed, sex and neuter status,
microchip), soapNote, vaccineCertificate (rabies), treatmentEstimate, *visitCharge*, *deposit*, *insuranceClaimForm*,
*licenceReport*, *healthCertificate*.

### +vetPharmacy
Medicines and controlled drugs: prescriptions with dispensing labels, refill requests, authorizations for outside and
online pharmacies, the vet-client-patient relationship each prescription needs, the controlled drug log, DEA Form 222
orders and the biennial inventory. Users: `vetClinic`.
- prescribe and print a dispensing label — transaction entry — pattern: transaction entry
- refill requests — worklist — has: `universal.rule.approvalInbox`
- outside pharmacy authorizations — list report — pattern: list report
- patients without a current VCPR — worklist — pattern: worklist
- controlled drug log — register — pattern: register
- DEA Form 222 orders — list report — pattern: list report
- biennial controlled drug inventory — transaction entry — pattern: transaction entry

Models: `business.inventory`; missing prescription, controlledSubstanceEntry, *refillRequest*, *pharmacyAuthorization*,
*vcpr*, *deaOrderForm*, *controlledInventory*.

### +vetHospital
Patients kept in: the treatment sheet by hour, the anesthesia record, the surgery log, signed consent for surgery and
anesthesia, and discharge instructions. Users: `vetClinic`.
- inpatient treatment sheet — transaction entry — has: `universal.composed.treatmentSheet`
- anesthesia record — transaction entry — pattern: transaction entry
- surgery log — register — pattern: register
- surgery and anesthesia consent — document view — has: `common.agreement.signaturePanel`
- discharge instructions — document view — has: `common.document.editor`

Models: `industry.healthcare.carePlan` (activity); missing *treatmentSheetEntry*, *anesthesiaRecord*, *surgeryLogEntry*,
*dischargeInstruction*.

### +vetDiagnostics
Tests sent and read: reference lab and in-house analyzer orders, radiograph and ultrasound studies, and results
waiting for a vet to read them. Users: `vetClinic`.
- order a lab test or imaging study — transaction entry — pattern: transaction entry
- in-house analyzer results — list report — pattern: list report
- imaging studies — gallery — has: `universal.composed.clinicalImages`
- results to read — worklist — pattern: worklist

Models: `personal.health.labResult`; missing *diagnosticOrder*, *imagingStudy*.

### +petPortal
The owner's side: each pet's records and vaccine certificates, the wellness plan and what it has used, refill
requests, and booking. Users: `vetClinic`.
- owner home — overview — pattern: overview
- pet records and certificates — library — has: `universal.screen.recordTable` over `common.document.document`
- wellness plan and services used — report — pattern: report
- request a refill — create and edit form — pattern: create and edit form
- book a visit — booking — has: `universal.screen.booking`

Models: `business.subscription`, `common.document`; missing *wellnessPlanUsage*.

### +vetReferrals
Care that leaves the clinic: referrals to specialists and emergency hospitals with the records sent, referrals
received, and euthanasia with cremation and memorial orders tracked to the crematory. Users: `vetClinic`.
- refer a patient with records — wizard — pattern: wizard
- referrals received — worklist — pattern: worklist
- euthanasia consent — document view — pattern: document view
- aftercare orders (cremation, memorials) to the crematory — kanban — pattern: kanban

Models: `common.party`; missing *referral*, *aftercareOrder*.

### +adviserOnboarding
Opens and keeps an advisory client: the intake questionnaire with goals, risk tolerance and time horizon, identity
verification, Form CRS and Form ADV Part 2 delivered with their dates, the advisory agreement signed, account opening
packets sent to the custodian, beneficiaries and trusted contacts, and the annual client review that updates the
profile. Users: `financialAdviser`.
- client intake and risk questionnaire — wizard — has: `universal.composed.wizard`
- Form CRS and ADV delivery log — list report — pattern: list report
- advisory agreement signing — document view — has: `common.agreement.signaturePanel`
- custodian account opening packets — task list — pattern: task list
- beneficiaries and trusted contacts — object page — pattern: object page
- annual client reviews due — worklist — pattern: worklist

Models: `common.party`, `common.agreement`, `common.document`; missing *clientProfile* (sensitive), *riskQuestionnaire*,
*disclosureDelivery*, *accountOpening*, *trustedContact* (sensitive), *clientReview*.

### +adviserCompliance
Runs an RIA's compliance program: the annual Form ADV amendment and state notice filings, code of ethics attestations,
personal trading and holdings reports by access person, the gifts and entertainment log, marketing pieces reviewed under
the marketing rule, complaints, the annual compliance review and regulators' exam requests. Users: `financialAdviser`,
`fundManager`.
- Form ADV and state notice filing dates — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- code of ethics attestations — checklist — pattern: checklist
- personal trading and holdings reports — worklist — has: `universal.rule.approvalInbox`
- gifts and entertainment log — list report — pattern: list report
- marketing pieces under review — worklist — pattern: worklist
- annual compliance review — document view — has: `universal.docs.report`

Models: `common.document`, `common.agreement`; missing *advFiling*, *ethicsAttestation*, *personalTradeReport*
(sensitive), *giftEntry*, *marketingReview*, *complianceComplaint*, *examRequest*.

### +lenderPanel
The lenders a broker places loans with: broker agreements and approvals by lender, rate sheets loaded each morning, a
borrower's scenario priced across lenders, each lender submission through approval and clear to close, and the broker
fee received at funding checked against the closing disclosure. Users: `mortgageBroker`.
- lender approvals and broker agreements — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- daily rate sheets — library — has: `universal.screen.recordTable` over `common.document.document`
- scenario priced across lenders — report — has: `universal.screen.recordChart` over `business.procurement.quote`
- lender submissions to clear to close — kanban — pattern: kanban
- funded loans and broker fees received — list report — pattern: list report

Models: `common.agreement`, `business.procurement`; missing *lenderApproval*, *rateSheet*, *pricingScenario*,
*lenderSubmission*, *fundingRecord*.

### +mortgageCompliance
Keeps a broker licensed and its files defensible: NMLS licences of the company and each loan originator by state,
originator continuing education, the quarterly mortgage call report, the HMDA register when volume requires it,
post-close file audits, complaints, and the originator compensation plan kept free of pay by loan terms. Users:
`mortgageBroker`.
- company and originator licences by state — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- licence renewals and CE due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- quarterly mortgage call report — report — pattern: report
- HMDA register — list report — pattern: list report
- post-close file audit — checklist — pattern: checklist
- borrower complaints — worklist — pattern: worklist

Models: `industry.publicSector.license`; missing *nmlsLicence*, *originatorEducation*, *mortgageCallReport*,
*hmdaRecord* (sensitive), *loanFileAudit*, *mortgageComplaint*.

### +facilityCapacity
Watches a data center's rooms: floor space, power and cooling used and reserved by room and cabinet, temperature and
humidity readings, UPS and generator tests, fuel and battery records, and the capacity forecast checked before the next
customer is sold. Users: `dataCenterHost`.
- floor plan with cabinets — map — has: `universal.screen.recordCards` over `common.place.place`
- power and cooling used and reserved — analytical list — pattern: analytical list
- temperature and humidity readings — analytical list — has: `universal.screen.recordTotals` over `science.measurement.reading`
- generator and UPS tests — checklist — pattern: checklist
- fuel and battery records — list report — pattern: list report
- capacity forecast by room — report — pattern: report

Models: `common.place`, `common.asset`, `science.measurement`; missing *capacityPlan*, *environmentReading*,
*generatorTest*, *fuelLevel*, *batteryTest*.

### +serverFleet
The servers a host runs for its customers: dedicated servers and virtual machines per customer, provisioning from order
to handover, IP blocks and their assignments, operating system patching, and backup jobs with restore tests. Users:
`dataCenterHost`.
- servers and virtual machines by customer — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- provisioning from order to handover — kanban — has: `business.order.ordersBoard`
- IP blocks and assignments — hierarchy view — has: `universal.hierarchy.tree`
- servers behind on patches — worklist — pattern: worklist
- backup jobs and restore tests — list report — pattern: list report

Models: `common.asset`, `business.order`; missing *hostedServer*, *ipBlock*, *ipAssignment*, *patchRun*, *backupJob*,
*restoreTest*.

### +socControls
SOC 2 and ISO 27001 for a provider that holds customers' systems: the control list with owners, evidence collected each
period, quarterly reviews of badge and system access, vendor reviews, the auditor's requests, and customer security
questionnaires answered from a library of approved answers. Users: `dataCenterHost`, `itServicesMsp`,
`cybersecurityFirm`.
- controls and owners — list report — pattern: list report
- evidence due this period — checklist — pattern: checklist
- quarterly access reviews — worklist — has: `universal.rule.approvalInbox`
- auditor requests — worklist — pattern: worklist
- security questionnaire answers — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.document`; missing *securityControl*, *controlEvidence*, *accessReview*, *vendorReview*, *auditRequest*,
*questionnaireAnswer*.

### +productionBudget
The money of a production: the budget top sheet and detail by account, purchase orders and petty cash envelopes, actuals
against budget in a weekly cost report, and the client's billing milestones on commissioned work. Users:
`mediaProducer`.
- budget top sheet and detail by account — transaction entry — pattern: transaction entry
- purchase orders and petty cash — list report — has: `universal.screen.recordTable` over `business.procurement.requisition`
- weekly cost report — report — has: `business.budget.varianceChart`
- client billing milestones — list report — pattern: list report

Models: `business.budget`, `business.procurement`; missing *productionBudget*, *budgetAccount*, *costReport*,
*pettyCashEnvelope*, *billingMilestone*.

### +crewDeals
Crew and talent on a production: deal memos with day rates and kit fees, availability holds, timecards by shoot day with
overtime and meal penalties, union fringes and residuals, and the handoff to the payroll service. Users:
`mediaProducer`.
- crew and talent list — list report — has: `common.party.directory`
- deal memos — document view — has: `common.agreement.signaturePanel`
- holds and availability — calendar — pattern: calendar
- shoot-day timecards — transaction entry — has: `business.workEffort.timesheet`
- union fringes and residuals — report — pattern: report

Models: `common.party`, `common.agreement`, `business.workEffort.timeEntry`; missing *dealMemo*, *crewHold*,
*shootTimecard*, *unionFringe*, *residualPayment*, *crewTaxForm* (sensitive).

### +mediaClearances
What a show needs before it airs: music licensed for sync and master use, archive footage and stills, filming permits
for locations, the clearance log by episode, the music cue sheet sent to the performing rights organizations, and the
errors and omissions insurance the distributor asks for. Users: `mediaProducer`, `podcastNetwork`, `creatorBusiness`.
- clearance log by episode — list report — pattern: list report
- music cue sheet — transaction entry — pattern: transaction entry
- licences and filming permits — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- licence expiries — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- errors and omissions insurance file — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.agreement`, `common.document`; missing *clearanceItem*, *musicCue*, *footageLicence*, *filmingPermit*,
*eoPolicy*.

### +postProduction
The edit: cuts and versions, the client's notes pinned to timecode, the deliverables spec of each distributor, quality
control reports, and the master files delivered. Users: `mediaProducer`, `podcastNetwork`.
- cuts and versions — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- client notes at timecode — document view — pattern: document view
- deliverables spec by distributor — checklist — pattern: checklist
- quality control reports — list report — pattern: list report
- master delivery — task list — pattern: task list

Models: `common.media`; missing *editVersion*, *timecodeNote*, *deliverableSpec*, *qcReport*, *masterDelivery*.

### +subscriberFulfilment
Subscribers of a periodical: print and digital subscriptions with their terms, the mail file for each issue, the annual
statement of ownership and circulation, renewal and expiry notices under automatic renewal laws, gift subscriptions, and
paywall access for digital readers. Users: `publisher`.
- subscribers and terms — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- mail file for an issue — report — pattern: report
- renewal and expiry notices — worklist — pattern: worklist
- statement of ownership and circulation — document view — has: `universal.docs.report`
- paywall access — list report — pattern: list report

Models: `business.subscription`, `common.place`; missing *subscriberTerm*, *issueMailFile*, *circulationStatement*,
*renewalNotice*, *paywallAccess*.

### +publicationAds
Advertising in print and online: the rate card, insertion orders by issue or campaign, ads placed by issue and page,
proofs the advertiser approves, tear sheets, and invoices on publication. Users: `publisher`.
- ad rate card — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- insertion orders — kanban — has: `business.order.ordersBoard`
- ads by issue and page — report — pattern: report
- advertiser proof approvals — worklist — has: `universal.rule.approvalInbox`
- tear sheets — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- ad invoices — list report — has: `business.invoice.invoicesList`

Models: `business.order`, `business.invoice`, `business.pricing`; missing *adRateCard*, *insertionOrder*, *adInsertion*,
*adProof*, *tearSheet*.

### +bookTitles
A book publisher's list: titles with their ISBNs and formats, metadata sent to retailers, printer quotes and print runs,
stock at the distributor, sales and returns statements, and author royalties earned against advances. Users:
`publisher`.
- titles and formats — list report — has: `universal.screen.recordTable` over `business.product.product`
- retailer metadata feed — list report — pattern: list report
- printer quotes for a print run — report — has: `universal.screen.recordChart` over `business.procurement.quote`
- distributor sales and returns — analytical list — pattern: analytical list
- royalties earned against advances — report — pattern: report

Models: `business.product`, `business.procurement`, `business.inventory`; missing *bookTitle*, *isbnAssignment*,
*printRun*, *distributorStatement*, *royaltyContract*, *authorAdvance*.

### +fiberBuild
Builds an ISP's network: build areas with homes passed, the build schedule, pole attachment and make-ready applications
to pole owners, permits and locates, splice and strand records, and take rate by area once service is lit. Users:
`internetServiceProvider`, `regionalCarrier`.
- build areas and homes passed — map — has: `universal.screen.recordMap` over `common.place.place`
- build schedule — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- pole attachment and make-ready applications — kanban — has: `universal.screen.recordBoard` over `industry.publicSector.permit.permitApplication`
- splice and strand records — hierarchy view — pattern: hierarchy view
- take rate by build area — analytical list — pattern: analytical list

Models: `business.project`, `common.place`, `industry.publicSector.permit`; missing *buildArea*, *passing*,
*poleAttachment*, *spliceRecord*, *fiberStrand*.

### +broadbandCompliance
The filings of a small ISP: the FCC Broadband Data Collection twice a year, the broadband consumer label of each plan,
universal service contributions (Form 499), grant milestones and reports for subsidy programs, and lawful intercept
requests under CALEA. Users: `internetServiceProvider`, `regionalCarrier`.
- filing dates — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- broadband data collection by location — list report — pattern: list report
- broadband labels by plan — document view — pattern: document view
- grant milestones and reports — gantt — has: `business.project.milestoneTimeline`
- lawful intercept requests — worklist — pattern: worklist

Models: `common.place`, `business.subscription`; missing *bdcFiling*, *broadbandLabel*, *usfFiling*, *grantMilestone*,
*lawfulRequest* (sensitive).

### +programLog
What a station airs: program clocks by daypart, the music log, shows and hosts, the program schedule, and royalty
reports to the performing rights organizations and SoundExchange. Users: `radioStation`.
- program clocks by daypart — calendar — pattern: calendar
- music log — list report — pattern: list report
- shows and hosts — list report — has: `common.party.directory`
- program schedule — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- music royalty reports — report — pattern: report

Models: `common.event`, `common.party`, `common.media`; missing *programClock*, *musicPlay*, *radioShow*,
*musicRoyaltyReport*.

### +stationCompliance
A station's FCC record beyond the public file: EAS tests received and sent, quarterly issues and programs lists,
political ad requests with the rates given, tower lighting checks and outages reported, EEO reports and the licence
renewal. Users: `radioStation`.
- EAS log — list report — pattern: list report
- quarterly issues and programs list — document view — pattern: document view
- political ad requests and rates — list report — pattern: list report
- tower lighting checks — checklist — pattern: checklist
- licence renewal and filing dates — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`

Models: `common.document`; missing *easEvent*, *issuesProgramsList*, *politicalRequest*, *towerCheck*, *licenceFiling*.

### +stationPromotions
Contests and events on air: contest rules, entries and winners with prize releases and tax forms, the prize inventory,
remote broadcasts from advertisers' locations, and station events. Users: `radioStation`.
- contests and rules — list report — pattern: list report
- winners and prize releases — worklist — pattern: worklist
- prize inventory — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- remote broadcasts and station events — calendar — has: `universal.screen.recordCalendar` over `common.event.event`

Models: `business.inventory`, `common.event`; missing *radioContest*, *contestWinner*, *prizeRelease*, *winnerTaxForm*
(sensitive), *remoteBroadcast*.

### +designProofs
Rounds of proofs to a client: each concept and revision posted, comments pinned on the artwork, the approval of a round,
rounds counted against those the contract includes, and final files and brand assets handed over. Users:
`freelanceDesigner`, `marketingAgency`, `webAgency`.
- proofs by project and round — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- comments pinned on artwork — document view — has: `universal.composed.proofPins`
- round approval — worklist — has: `universal.rule.approvalInbox`
- revision rounds against the contract — report — pattern: report
- final files and brand assets — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.media`, `common.agreement`; missing *proofRound*, *artworkComment*, *roundApproval*, *finalDelivery*.

### +creativeLicences
Usage rights in creative work: fonts, stock images and music bought for a job, the licence granted to the client by
medium, territory and term, usage expiries, and fees for extended use. Users: `freelanceDesigner`, `photoStudio`,
`gameStudio`, `marketingAgency`, `webAgency`.
- fonts and stock bought by job — list report — pattern: list report
- usage granted to clients — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- usage expiries — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- usage licence — document view — has: `universal.docs.letter`

Models: `common.agreement`; missing *assetLicence*, *usageGrant*, *usageFee*.

### +consultingPursuits
Wins new work: pursuits from lead to decision, the go/no-go review, RFP responses written from past material,
credentials and case studies, and the win and loss review. Users: `managementConsultancy`.
- pursuits pipeline — kanban — has: `business.customerRelationship.pipelineBoard`
- go/no-go review — checklist — pattern: checklist
- RFP response — document view — has: `common.document.editor`
- credentials and case studies — library — has: `universal.screen.recordTable` over `common.document.document`
- win and loss review — analytical list — pattern: analytical list

Models: `business.customerRelationship`, `common.document`; missing *pursuit*, *rfpRequirement*, *goNoGoReview*,
*caseStudy*, *winLossReview*.

### +billableExpenses
Expenses incurred for clients: receipts captured on the road, expense reports approved, expenses by engagement, and
expenses rebilled at cost or with a markup on the next invoice. Users: `managementConsultancy`, `freelanceDesigner`,
`marketingAgency`, `executiveSearch`.
- receipt capture — mobile task — has: `universal.composed.expenseClaim`
- expense reports for approval — worklist — has: `universal.rule.approvalInbox`
- expenses by engagement — list report — pattern: list report
- rebill to the client invoice — transaction entry — pattern: transaction entry

Models: `business.invoice`, `business.payment`; missing *expenseReport*, *expenseReceipt*, *rebillLine*.

### +consultingResearch
The discovery work of an engagement: stakeholder interviews scheduled and noted, surveys sent to the client's staff,
workshops, findings tagged by theme, and the firm's knowledge base of frameworks and past deliverables. Users:
`managementConsultancy`.
- stakeholder interviews — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- interview notes — document view — has: `common.document.editor`
- client staff survey — create and edit form — pattern: create and edit form
- findings by theme — analytical list — pattern: analytical list
- frameworks and past deliverables — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.event`, `common.document`; missing *stakeholderInterview*, *clientSurvey*, *workshop*,
*engagementFinding*, *knowledgeItem*.

### +ancillaryTests
Tests sold beside a home inspection: radon monitors placed and collected with their readings, mold and water samples
sent to a lab, sewer scope video, the wood-destroying insect report on the state form, and pool or septic checks, each
priced as an add-on. Users: `homeInspector`.
- add-on tests by inspection — list report — pattern: list report
- radon monitor placement and pickup — mobile task — pattern: mobile task
- radon readings over the test — analytical list — has: `universal.screen.recordTable` over `science.measurement.reading`
- lab samples and results — list report — has: `universal.screen.recordTable` over `science.sample.sample`
- wood-destroying insect report — document view — has: `universal.docs.report`

Models: `science.measurement`, `science.sample`; missing *ancillaryTest*, *radonMonitor*, *radonReading*, *labSample*,
*wdiReport*.

### +agentReferrals
The real estate agents who send inspections: agent partners and their volume, reports shared with the buyer's agent when
the client allows it, the repair request built from findings, and the referral limits some states set. Users:
`homeInspector`.
- agent partners — list report — has: `common.party.directory`
- inspections by agent — analytical list — pattern: analytical list
- report sharing with agents — worklist — pattern: worklist
- repair request from findings — transaction entry — pattern: transaction entry

Models: `common.party`, `business.customerRelationship`; missing *agentPartner*, *reportShare*, *repairRequest*.

### +inspectorTeam
The inspectors of a multi-inspector firm: state licences and continuing education, E&O and liability certificates, the
lead inspector's review of each report before release, and pay per inspection. Users: `homeInspector`.
- inspector licences and CE — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- insurance certificates — library — has: `universal.screen.recordTable` over `common.document.document`
- report review before release — worklist — has: `universal.rule.approvalInbox`
- inspector pay per inspection — report — pattern: report

Models: `industry.publicSector.license`; missing *inspectorLicence*, *inspectorCredit*, *reportReview*,
*inspectorPayLine*.

### +rmmPatching
Patches and backups on client devices: the patch policy of each client, devices missing patches, patch windows, backup
jobs with their last result, restore tests, and the monthly report sent to each client. Users: `itServicesMsp`.
- patch compliance by client — analytical list — pattern: analytical list
- devices missing patches — worklist — pattern: worklist
- patch windows — calendar — pattern: calendar
- backup jobs and last result — list report — pattern: list report
- restore tests — checklist — pattern: checklist
- monthly client report — document view — has: `universal.docs.report`

Models: `common.asset`; missing *patchPolicy*, *patchStatus*, *patchWindow*, *backupJob*, *restoreTest*.

### +mspSecurity
Security services an MSP sells: endpoint detection alerts, MFA coverage by user, phishing simulations and training
completion, security assessments with their findings, and incident response cases with a timeline. Users:
`itServicesMsp`, `cybersecurityFirm`.
- endpoint detection alerts — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- MFA coverage by client — analytical list — pattern: analytical list
- phishing tests and training — list report — pattern: list report
- assessment findings — list report — pattern: list report
- incident timeline — document view — has: `universal.provenance.historyTimeline`

Models: `business.support`; missing *endpointAlert*, *mfaStatus*, *phishingCampaign*, *assessmentFinding*,
*securityIncident* (sensitive).

### +clientRoadmaps
Quarterly business reviews with each client: device lifecycle with replacement dates, the client's technology budget,
recommendations proposed and accepted, and the review deck. Users: `itServicesMsp`.
- device lifecycle and replacements — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- technology budget by client — report — has: `business.budget.varianceChart`
- recommendations proposed and accepted — kanban — pattern: kanban
- quarterly review deck — document view — has: `universal.slides.deck`

Models: `common.asset`, `business.budget`; missing *lifecyclePlan*, *techBudget*, *techRecommendation*,
*businessReview*.

### +sessionPlanning
Before the shoot: the client questionnaire, the wedding or event timeline, the shot list, second shooters and assistants
booked, and the payment schedule from retainer to balance. Users: `photoStudio`.
- client questionnaire — create and edit form — pattern: create and edit form
- wedding day timeline — document view — pattern: document view
- shot list — checklist — pattern: checklist
- second shooters and assistants — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- retainer and balance schedule — list report — pattern: list report

Models: `common.event`, `business.payment`; missing *sessionQuestionnaire*, *eventTimeline*, *shotList*,
*shooterBooking*, *paymentSchedule*.

### +photoEditing
After the shoot: culling to selects, the editing queue with delivery dates, retouch requests from clients, and batches
sent to an outside editor. Users: `photoStudio`.
- culling to selects — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- editing queue — kanban — has: `business.workEffort.taskBoard`
- retouch requests — worklist — pattern: worklist
- outsourced editing batches — list report — pattern: list report
- gallery delivery dates — calendar — pattern: calendar

Models: `common.media`, `business.workEffort`; missing *editJob*, *retouchRequest*, *editingBatch*.

### +printLab
Prints and products a client orders: lab orders with crop and paper, framing and albums, shipping to the client, and lab
cost against the sale. Users: `photoStudio`.
- lab orders — kanban — has: `business.order.ordersBoard`
- crop, paper and frame choices — create and edit form — pattern: create and edit form
- shipments to clients — list report — has: `business.shipment.tracking`
- lab cost against sale — report — pattern: report

Models: `business.order`, `business.shipment`, `business.product`; missing *labOrder*, *printSpec*, *labCost*.

### +volumePhotos
School and sports picture days: rosters per school or team, subject cards with codes, the picture day schedule, images
matched to subjects, package orders by family, and yearbook files. Users: `photoStudio`.
- rosters by school and team — list report — pattern: list report
- subject cards with codes — document view — pattern: document view
- picture day schedule — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- images matched to subjects — worklist — pattern: worklist
- family package orders — kanban — has: `business.order.ordersBoard`
- yearbook export — task list — pattern: task list

Models: `common.media`, `business.order`; missing *pictureDay*, *photoSubject* (sensitive, minors), *subjectImage*,
*packageOrder*, *yearbookExport*.

### +linguistVendors
Freelance linguists as suppliers: recruiting with test translations, certifications (ATA, court, medical) and NDAs,
rates by language pair and service, quality scores from reviews, and payments by purchase order. Users:
`translationAgency`.
- linguist recruiting — kanban — has: `business.customerRelationship.pipelineBoard`
- test translations and scores — list report — pattern: list report
- certifications and NDAs — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- rates by language pair — list report — has: `industry.professionalServices.rateCard.rateCardEditor`
- quality scores — analytical list — has: `business.procurement.supplierScorecard`
- linguist payments — list report — has: `universal.screen.recordTotals` over `business.payment.payout`

Models: `business.procurement.supplier`, `business.humanResources.partySkill`, `business.payment`; missing
*linguistTest*, *linguistCertification*, *linguistRate*, *qualityScore*, *linguistTaxForm* (sensitive).

### +certifiedTranslations
Translations for courts, immigration and schools: certified orders, the certificate of accuracy, notarisation and
apostille steps, and hard copies shipped. Users: `translationAgency`.
- certified orders — list report — pattern: list report
- certificate of accuracy — document view — has: `universal.docs.letter`
- notarisation and apostille steps — task list — pattern: task list
- hard copy shipments — list report — has: `business.shipment.tracking`

Models: `common.document`, `business.shipment`; missing *certifiedOrder*, *accuracyCertificate*, *apostilleRequest*,
*personalDocument* (sensitive).

### +interpretingOps
Interpreting on site, by video and by phone: requests with language, setting and minimums, interpreter matching, session
verification signed by the client, cancellations and no-shows under the client's policy, mileage and travel time, and
the business associate agreements medical work needs. Users: `translationAgency`.
- interpreting requests — worklist — pattern: worklist
- interpreter matching — master-detail — pattern: master-detail
- session verification — document view — has: `common.agreement.signaturePanel`
- cancellations and no-shows — list report — pattern: list report
- mileage and travel time — transaction entry — pattern: transaction entry
- sessions by client and setting — analytical list — pattern: analytical list

Models: `business.workEffort`, `common.event`, `common.agreement`; missing *interpretingRequest*, *sessionVerification*,
*cancellationPolicy*, *travelClaim*, *businessAssociateAgreement*.

### +translationPortal
The client's side of an agency: files uploaded for a quote, the quote approved, job status, and translations and
invoices downloaded. Users: `translationAgency`.
- files uploaded for a quote — wizard — has: `common.media.uploader`
- quote approval — document view — has: `common.agreement.signaturePanel`
- job status — list report — pattern: list report
- translations and invoices — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.document`, `business.invoice`; missing *portalUpload*, *quoteApproval*.

### +coworkingMembers
The members and the day at a coworking space: members and their companies, plan credits for meeting rooms and printing,
guests registered and checked in, community events, and member requests. Users: `coworkingSpace`.
- members and companies — list report — has: `common.party.directory`
- plan credits used — analytical list — has: `business.subscription.usageChart`
- guest check-in — mobile task — pattern: mobile task
- community events — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- member requests — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`

Models: `business.subscription`, `common.party`, `common.event`; missing *memberCompany*, *planCredit*, *guestPass*,
*communityEvent*, *memberRequest*.

### +virtualOffice
Mail and address services: the business address agreement, USPS Form 1583 with two identity documents on file, mail and
packages logged on arrival, scan, forward or shred requests, and pickup against a signature. Users: `coworkingSpace`.
- mail and packages logged — transaction entry — pattern: transaction entry
- scan, forward or shred requests — worklist — pattern: worklist
- package pickup signature — document view — has: `common.agreement.signaturePanel`
- address agreements and Form 1583 — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- mailbox holders — list report — pattern: list report

Models: `common.agreement`, `business.shipment`; missing *mailItem*, *mailRequest*, *form1583* (sensitive),
*mailboxHolder*.

### +rentalBilling
Rental charges after the contract: billing cycles (daily, weekly, 28-day), damage waiver, fuel, cleaning and
environmental fees, deposits held and applied, tolls and tickets rebilled to renters, overdue returns, and receivables.
Users: `equipmentRental`, `carRental`.
- billing cycle run — wizard — has: `universal.composed.wizard`
- charges and fees by contract — list report — pattern: list report
- deposits held and applied — list report — has: `universal.screen.recordTable` over `business.payment.payment`
- tolls and tickets rebilled — worklist — pattern: worklist
- overdue returns — worklist — pattern: worklist
- receivables aging — report — has: `business.invoice.agingChart`

Models: `business.invoice`, `business.payment`; missing *billingCycle*, *rentalCharge*, *damageWaiver*, *depositHold*,
*tollCharge*.

### +rentalFleetService
Keeps rental units rentable: service intervals by hour meter or mileage, the inspection before re-rent, telematics
location and hours, repairs and parts, registrations, recalls and annual inspections of lifts and cranes, and units
bought and sold. Users: `equipmentRental`, `carRental`.
- service due by hours or miles — worklist — pattern: worklist
- inspection before re-rent — checklist — pattern: checklist
- telematics location and hours — map — has: `universal.screen.recordMap` over `common.asset.asset`
- repairs and parts — list report — pattern: list report
- registrations, recalls and annual inspections — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- units bought and sold — list report — pattern: list report

Models: `common.asset`, `business.inventory`; missing *serviceInterval*, *meterReading*, *telematicsPing*,
*recallNotice*, *fleetDisposal*.

### +partyRentals
Event rentals: event orders with tents, tables and linens, the tent and table layout, setup and teardown crews by event
date, linen laundry and counts, and permits for large tents. Users: `equipmentRental`.
- event orders — kanban — has: `business.order.ordersBoard`
- tent and table layout — drawing — has: `universal.composed.tentLayout`
- setup and teardown schedule — calendar — has: `business.shipment.dispatchBoard`
- linen laundry and counts — list report — has: `universal.screen.recordTable` over `business.inventory.stockCount`
- tent permits — kanban — has: `universal.screen.recordBoard` over `industry.publicSector.permit.permitApplication`

Models: `business.order`, `business.inventory`, `business.shipment`; missing *eventOrder*, *tentLayout*,
*crewAssignment*, *linenCount*, *tentPermit*.

### +vehicleRentalDesk
The car rental counter: reservations by vehicle class, rates by class and season, the driver licence and age check,
insurance and waivers offered and declined, additional drivers and one-way drops, and the fleet available by class.
Users: `carRental`.
- reservations by class — list report — has: `industry.travel.reservation.bookingList`
- rates by class and season — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- driver licence and age check — wizard — has: `universal.composed.idCheck`
- waivers and insurance offered — document view — has: `common.agreement.signaturePanel`
- fleet available by class — analytical list — has: `universal.screen.recordBoard` over `industry.travel.carrier.vehicle`

Models: `common.asset`, `business.pricing`, `industry.travel.reservation`; missing *vehicleClass*, *carReservation*,
*driverVerification* (sensitive), *waiverElection*, *additionalDriver*.

### +franchiseSales
Sells franchises: leads from inquiry to signing, the FDD delivered with its receipt and the waiting period before
signing, state registrations and renewals, discovery days, candidate financials, and the franchise agreement signed.
Users: `franchisor`.
- franchise leads — kanban — has: `business.customerRelationship.pipelineBoard`
- FDD receipts and waiting periods — worklist — pattern: worklist
- state registrations and renewals — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- discovery days — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- franchise agreement signing — document view — has: `common.agreement.signaturePanel`

Models: `business.customerRelationship`, `common.agreement`; missing *franchiseLead*, *fddReceipt*, *stateRegistration*,
*discoveryDay*, *candidateFinancials* (sensitive).

### +franchiseTraining
Teaches the system: the operations manual and its versions, training courses, certifications held by franchisee staff,
and the new owner training schedule. Users: `franchisor`.
- operations manual — document view — has: `common.document.editor`
- manual versions — document view — has: `universal.screen.recordDetail` over `common.document.document`
- training courses — list report — pattern: list report
- certifications by franchisee staff — list report — pattern: list report
- new owner training schedule — calendar — has: `universal.screen.recordCalendar` over `common.event.event`

Models: `common.document`, `common.event`; missing *manualSection*, *trainingCourse*, *franchiseCertification*.

### +unitPerformance
How the units do: sales by unit with benchmarks across the system, brand standards audits with scores, royalty audits,
approved suppliers and the rebates they owe, and the ad fund's contributions and spend with its annual statement. Users:
`franchisor`.
- unit sales and benchmarks — analytical list — pattern: analytical list
- brand standards audit — checklist — pattern: checklist
- royalty audits — worklist — pattern: worklist
- approved suppliers and rebates — list report — has: `business.procurement.supplierScorecard`
- ad fund contributions and spend — report — has: `business.budget.varianceChart`

Models: `business.procurement`, `business.budget`; missing *unitSales*, *standardsAudit*, *royaltyAudit*,
*supplierRebate*, *adFundStatement*.

### +storagePricing
Rates per unit type: street rates by size and features, occupancy by unit type, rate increases for existing tenants with
the notice each state requires, move-in specials, and online rentals with an e-signed lease. Users: `selfStorage`.
- street rates by unit type — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- occupancy and rate by unit type — analytical list — pattern: analytical list
- existing tenant rate increases — wizard — has: `universal.composed.wizard`
- move-in specials — create and edit form — has: `business.pricing.promotionEditor`
- online rental and lease signing — document view — has: `common.agreement.signaturePanel`

Models: `business.pricing`, `industry.realEstate.lease`; missing *streetRate*, *rateIncrease*, *rateIncreaseNotice*,
*moveInSpecial*.

### +storageProtection
Protection plans and tenant insurance: coverage chosen at move-in, premiums billed with rent and remitted to the
insurer, proof of the tenant's own insurance when they decline, and tenant claims. Users: `selfStorage`.
- protection plan enrolment — list report — pattern: list report
- own insurance on file — list report — pattern: list report
- tenant claims — kanban — has: `universal.screen.recordBoard` over `industry.insurance.claim.claim`
- premiums remitted to the insurer — report — pattern: report

Models: `business.subscription`, `industry.insurance.claim`; missing *coverageElection*, *ownInsuranceProof*,
*tenantClaim*, *premiumRemittance*.

### +storageWalkthrough
The daily walk of a storage facility: unit lock checks, overlocks placed and removed, vacant unit audits, cleanups after
move-outs, and maintenance issues found. Users: `selfStorage`.
- daily walkthrough — checklist — pattern: checklist
- overlocks placed and removed — worklist — pattern: worklist
- vacant unit audit — mobile task — pattern: mobile task
- move-out cleanups — kanban — has: `universal.screen.recordBoard` over `industry.realEstate.property.unit`
- maintenance issues — kanban — has: `universal.screen.recordBoard` over `industry.realEstate.maintenance.maintenanceRequest`

Models: `industry.realEstate.property.unit`, `industry.realEstate.maintenance`; missing *walkthrough*, *overlock*,
*unitAudit*.

### +strTurnovers
The turnover between stays: cleanings scheduled from checkouts, the cleaner's checklist with photos, supplies restocked
by unit, damage found and claimed against the deposit or the channel, cleaner pay per turnover, and repairs between
stays. Users: `vacationRentalHost`.
- cleanings from checkouts — calendar — pattern: calendar
- cleaner checklist with photos — mobile task — pattern: mobile task
- supplies restocked by unit — list report — has: `universal.screen.recordTable` over `business.inventory.inventoryItem`
- damage found and claimed — worklist — pattern: worklist
- cleaner pay per turnover — report — pattern: report
- repairs between stays — kanban — has: `universal.screen.recordBoard` over `industry.realEstate.maintenance.maintenanceRequest`

Models: `industry.hospitality.room.housekeepingTask`, `business.inventory`; missing *turnoverInspection*, *damageClaim*,
*cleanerPayLine*, *unitSupplies*.

### +guestMessaging
Talking to guests: conversations across channels, messages scheduled by stay, the digital guidebook, door codes set per
stay, and reviews with the host's replies. Users: `vacationRentalHost`.
- guest conversations — document view — has: `common.communication.threadView`
- scheduled messages by stay — list report — pattern: list report
- digital guidebook — document view — has: `common.document.editor`
- door codes by stay — list report — pattern: list report
- reviews and replies — worklist — pattern: worklist

Models: `common.communication`, `industry.hospitality.reservation`; missing *messageTemplate*, *guidebook*, *doorCode*
(sensitive), *guestReview*.

### +strCompliance
The local rules of a short-term rental: the permit of each unit and its renewals, tax returns by jurisdiction, the guest
register some cities require, and safety inspections of smoke and CO alarms and egress. Users: `vacationRentalHost`.
- permits by unit — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- permit renewals — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- tax returns by jurisdiction — list report — pattern: list report
- guest register — list report — pattern: list report
- safety inspection by unit — checklist — pattern: checklist

Models: `industry.publicSector.license`; missing *strPermit*, *occupancyTaxFiling*, *guestRegisterEntry* (sensitive),
*safetyInspection*.

### +gameMilestones
Publisher and funding deals of a game studio: the deal with its milestone schedule, each milestone's deliverables and
acceptance, milestone payments, advances recouped against royalties, and royalty statements from the publisher. Users:
`gameStudio`.
- publisher and funding deals — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- milestone schedule by game — gantt — has: `business.project.milestoneTimeline`
- milestone deliverables and acceptance — checklist — pattern: checklist
- milestone payments due — worklist — pattern: worklist
- recoupment and publisher royalty statements — report — pattern: report

Models: `common.agreement`, `business.project`; missing *publishingDeal*, *gameMilestone*, *milestoneAcceptance*,
*recoupmentLedger*, *publisherRoyaltyStatement*.

### +gameCertification
Getting a build onto the platforms: console certification requirements checked for each submission, submissions and
their results, age ratings from ESRB, PEGI and IARC, store pages by platform, and patches waiting on approval. Users:
`gameStudio`.
- platform requirements by submission — checklist — pattern: checklist
- certification submissions and results — kanban — has: `universal.status.statusBoard`
- age ratings by region — list report — pattern: list report
- store page by platform — object page — pattern: object page
- patches awaiting platform approval — worklist — pattern: worklist

Models: `common.document`; missing *platformSubmission*, *certRequirement*, *ageRating*, *storeListing*.

### +gamePlaytests
Testing a game before and after launch: playtest sessions with recruited players and their survey answers, bugs triaged
by build and severity, crash reports grouped by signature, and localisation strings by language with their review
status. Users: `gameStudio`.
- playtest sessions and recruits — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- playtest survey answers — analytical list — pattern: analytical list
- bug triage by build — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- crash reports by signature — analytical list — pattern: analytical list
- localisation strings by language — list report — pattern: list report

Models: `common.event`, `business.support`; missing *playtestSession*, *playtestResponse* (sensitive), *gameBuild*,
*crashSignature*, *locString*.

### +gameLiveOps
Running a game after launch: the live events calendar, store offers and bundles, the virtual currency economy with its
sinks and sources, player reports and bans, and daily players and revenue by platform. Users: `gameStudio`.
- live events calendar — calendar — has: `universal.screen.recordCalendar` over `business.marketing.campaign`
- store offers and bundles — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- virtual currency sinks and sources — report — pattern: report
- player reports and bans — worklist — pattern: worklist
- daily players and revenue by platform — analytical list — pattern: analytical list

Models: `business.pricing`, `business.marketing`; missing *liveEvent*, *storeOffer*, *currencyLedger*, *playerReport*
(sensitive), *playerBan*.

### +musicCatalog
The masters and songs a label or publisher controls: recordings with their ISRCs, compositions with ISWCs and writer
splits, ownership and administration share by territory, registrations with the PROs, the MLC and SoundExchange, and
metadata delivered to distributors. Users: `recordLabel`.
- recordings with ISRC — list report — pattern: list report
- composition and writer splits — object page — pattern: object page
- ownership and admin share by territory — list report — pattern: list report
- registrations with PROs, MLC and SoundExchange — worklist — pattern: worklist
- metadata feed to distributors — list report — has: `universal.collection.importExport`

Models: `common.media`, `common.agreement`; missing *masterRecording*, *composition*, *writerSplit*,
*catalogRegistration*.

### +musicReleases
Putting out a release: the release plan with its tracks, artwork and credits, delivery to the distributor with the
street date, playlist pitches, vinyl and CD pressings ordered from the plant, and the marketing calendar. Users:
`recordLabel`.
- release plan — gantt — has: `business.project.milestoneTimeline`
- tracks, artwork and credits — object page — pattern: object page
- distributor delivery and street dates — calendar — pattern: calendar
- pressing orders from the plant — list report — has: `universal.screen.recordTable` over `business.procurement.requisition`
- marketing calendar by release — calendar — has: `universal.screen.recordCalendar` over `business.marketing.campaign`

Models: `common.media`, `business.project`, `business.procurement`; missing *musicRelease*, *releaseTrack*,
*pressingOrder*, *playlistPitch*.

### +artistDeals
Signing artists and songwriters: deal terms with royalty rates, options and term, advances paid and their recoupment,
recording budgets, and the delivery commitments of each album. Users: `recordLabel`.
- artist and writer deals — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- option and term dates — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- advances and recoupment by artist — report — pattern: report
- recording budgets — report — has: `business.budget.varianceChart`
- delivery commitments by album — checklist — pattern: checklist

Models: `common.agreement`, `business.budget`; missing *artistDeal*, *royaltyRate*, *artistAdvance*,
*recoupmentBalance*, *deliveryCommitment*.

### +musicRoyalties
Money in and money out: statements imported from distributors, PROs, the MLC and sub-publishers, matched to masters and
songs, unmatched income worked down, royalty runs by period against each deal, statements to artists and writers, and
their tax forms. Users: `recordLabel`.
- income statements imported — list report — has: `universal.collection.importExport`
- unmatched income — worklist — pattern: worklist
- royalty run by period — wizard — has: `universal.composed.wizard`
- artist and writer statements — document view — has: `business.invoice.statement`
- payee tax forms — list report — pattern: list report

Models: `business.payment`, `common.agreement`; missing *incomeLine*, *royaltyRun*, *payeeStatement*, *payeeTaxForm*
(sensitive).

### +syncLicensing
Licensing songs and masters to film, TV, games and ads: requests with the use, media, term and territory, quotes for
both sides of a song, licences issued and invoiced, and cue sheets received to check performance income. Users:
`recordLabel`.
- sync requests — kanban — has: `business.customerRelationship.pipelineBoard`
- quote by use, media, term and territory — create and edit form — pattern: create and edit form
- sync licences issued — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- sync licence — document view — has: `universal.docs.letter`
- cue sheets received — list report — pattern: list report

Models: `common.agreement`, `business.invoice`; missing *syncRequest*, *syncQuote*, *syncLicence*, *cueSheet*.

### +fundInvestors
The limited partners of a fund: prospects in the raise, subscription documents with accredited investor or qualified
purchaser checks, KYC and AML reviews, side letters and their obligations, and the investor portal where LPs read
notices and reports. Users: `fundManager`.
- fundraise pipeline — kanban — has: `business.customerRelationship.pipelineBoard`
- subscription documents and accreditation — wizard — has: `universal.composed.wizard`
- KYC and AML reviews — worklist — pattern: worklist
- side letter obligations — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- investor portal documents — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.party`, `common.agreement`, `common.document`; missing *limitedPartner*, *lpSubscription*,
*accreditationCheck* (sensitive), *kycReview* (sensitive), *sideLetter*.

### +capitalCalls
The money of a fund: commitments by LP, capital calls and distributions with each LP's share, management fees and their
offsets, the distribution waterfall with carried interest, and the capital account of each partner. Users:
`fundManager`.
- commitments by LP — list report — pattern: list report
- capital call or distribution — wizard — has: `universal.composed.wizard`
- call and distribution notices — document view — has: `universal.docs.letter`
- management fees, offsets and carry — report — pattern: report
- partner capital account — document view — has: `business.invoice.statement`

Models: `business.accounting`, `business.payment`; missing *lpCommitment*, *capitalCall*, *fundDistribution*,
*waterfallTier*, *capitalAccount*.

### +dealPipeline
Finding and closing investments: deals sourced with their stage, diligence checklists and the data room, investment
committee memos and votes, term sheets, and closings. Users: `fundManager`.
- deal pipeline — kanban — has: `business.customerRelationship.pipelineBoard`
- diligence checklist — checklist — pattern: checklist
- deal data room — library — has: `universal.screen.recordTable` over `common.document.document`
- investment committee votes — worklist — has: `universal.rule.approvalInbox`
- term sheets and closings — list report — pattern: list report

Models: `business.customerRelationship`, `common.document`; missing *deal*, *diligenceItem*, *icMemo*, *termSheet*.

### +portfolioMonitoring
The companies a fund owns: KPIs reported each quarter by company, valuations with their method and the fund's mark, cap
tables by round, board seats and meeting packs, and reserves held for follow-on rounds. Users: `fundManager`.
- portfolio companies — list report — pattern: list report
- KPIs by company and quarter — analytical list — pattern: analytical list
- valuations and marks — report — has: `industry.finance.position.valuationHistory`
- cap table by round — list report — pattern: list report
- board meetings and packs — calendar — has: `universal.screen.recordCalendar` over `common.event.event`

Models: `industry.finance.position`, `common.party`; missing *portfolioCompany*, *companyKpi*, *valuationMark*,
*capTableEntry*, *boardSeat*.

### +fundReporting
What a fund owes its investors and the IRS: quarterly LP reports with performance (IRR, TVPI, DPI), ILPA fee templates,
the annual audit's requests, K-1s by partner, and Form D and state notice filings. Users: `fundManager`.
- quarterly LP report — document view — has: `universal.docs.report`
- fund performance (IRR, TVPI, DPI) — report — pattern: report
- fund audit requests — worklist — pattern: worklist
- K-1s by partner — list report — pattern: list report
- Form D and state notice filings — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`

Models: `business.accounting`, `common.document`; missing *lpReport*, *fundPerformance*, *k1Package* (sensitive),
*formDFiling*.

### +merchantUnderwriting
Taking on merchants or business senders: applications with their beneficial owners, KYB and OFAC checks, risk rules by
industry and volume, reserves and limits set, and merchants on the watch list. Users: `paymentsCompany`.
- merchant applications — worklist — has: `universal.rule.approvalInbox`
- beneficial owners and KYB checks — object page — pattern: object page
- risk rules by industry and volume — create and edit form — has: `universal.rule.decisionTableEditor`
- reserves and limits by merchant — list report — pattern: list report
- merchant watch list — list report — pattern: list report

Models: `common.party`, `universal.rule`; missing *merchantApplication*, *beneficialOwner* (sensitive), *kybCheck*
(sensitive), *riskTier*, *merchantReserve*.

### +settlementRecon
Moving the money: settlement batches from the processor and the bank, funding to merchants or recipients, the three-way
reconciliation of ledger, processor and bank, exceptions worked to zero, and interchange and fees billed. Users:
`paymentsCompany`.
- settlement batches — list report — pattern: list report
- funding by merchant — list report — has: `universal.screen.recordTotals` over `business.payment.payout`
- three-way reconciliation — worklist — has: `universal.screen.recordTable` over `business.accounting.bankStatementLine`
- reconciliation exceptions — worklist — pattern: worklist
- interchange and fee billing — report — pattern: report

Models: `business.payment`, `business.accounting`; missing *settlementBatch*, *merchantFunding*, *reconException*,
*processingFeeSchedule*.

### +paymentDisputes
Chargebacks and returns: disputes from the card networks and ACH returns, the merchant's evidence, representment before
the deadline, losses written off, and merchants over the networks' chargeback thresholds. Users: `paymentsCompany`.
- disputes by deadline — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- merchant evidence upload — create and edit form — has: `common.media.uploader`
- representment — create and edit form — pattern: create and edit form
- ACH returns — list report — pattern: list report
- merchants over chargeback thresholds — analytical list — pattern: analytical list

Models: `business.payment`, `business.support`; missing *paymentDispute*, *disputeEvidence*, *achReturn*,
*thresholdProgram*.

### +amlMonitoring
The BSA and AML program: transactions flagged by rules, alerts investigated as cases, SARs and CTRs filed, OFAC
screening hits, and the yearly independent test and training. Users: `paymentsCompany`, `communityLender`, `pawnShop`, `jewelryStore`.
- transaction alerts — worklist — pattern: worklist
- investigation case — object page — pattern: object page
- SAR and CTR filings — list report — pattern: list report
- OFAC screening hits — worklist — pattern: worklist
- monitoring rules — create and edit form — has: `universal.rule.decisionTableEditor`
- independent test and training — checklist — pattern: checklist

Models: `industry.finance.transaction`, `universal.rule`; missing *amlAlert*, *amlCase* (sensitive), *sarFiling*
(sensitive), *sanctionsHit* (sensitive).

### +transmitterLicensing
Money transmitter licences state by state: licences and their renewals, surety bonds, net worth and permissible
investment tests, quarterly call reports to NMLS, and state exam requests. Users: `paymentsCompany`.
- transmitter licences by state — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- licence renewals — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- surety bonds — list report — pattern: list report
- permissible investments and net worth — report — pattern: report
- state exam requests — worklist — pattern: worklist

Models: `industry.publicSector.license`; missing *transmitterLicence*, *suretyBond*, *permissibleInvestment*,
*nmlsCallReport*.

### +merchantResiduals
Residuals owed to sales agents and sub-ISOs: merchants by agent, residual splits on markup and fees, the monthly
residual run, and statements to agents. Users: `paymentsCompany`.
- merchant portfolio by agent — list report — pattern: list report
- residual splits by agent — create and edit form — pattern: create and edit form
- monthly residual run — wizard — has: `universal.composed.wizard`
- agent residual statements — document view — has: `business.invoice.statement`

Models: `business.payment`; missing *salesAgent*, *residualSplit*, *residualRun*.

### +carrierUnderwriting
Writing a carrier's own policies: rates and rating rules by line and territory, submissions and quotes, underwriting
referrals above an underwriter's authority, policies issued with their forms and endorsements, and renewals with
non-renewal notices. Users: `insuranceCarrier`.
- rating tables by line and territory — create and edit form — has: `universal.rule.decisionTableEditor`
- submissions and quotes — kanban — has: `universal.screen.recordBoard` over `industry.insurance.underwriting.submission`
- underwriting referrals — worklist — has: `universal.rule.approvalInbox`
- policies in force — list report — has: `universal.screen.recordTable` over `industry.insurance.policy.policy`
- policy, forms and endorsements — object page — has: `industry.insurance.policy.policyDetail`
- renewals and non-renewal notices — calendar — pattern: calendar

Models: `industry.insurance.underwriting`, `industry.insurance.policy`; missing *ratingTable*, *underwritingReferral*,
*policyForm*, *nonRenewalNotice*.

### +claimsAdjusting
Claims from first notice to close: the first notice of loss, adjuster assignment, the claim file with photos and
statements, reserve changes and payments within authority limits, and subrogation and salvage recovered. Users:
`insuranceCarrier`.
- first notice of loss — create and edit form — pattern: create and edit form
- claims by adjuster — kanban — has: `universal.screen.recordBoard` over `industry.insurance.claim.claim`
- claim file — object page — has: `industry.insurance.claim.claimFile`
- reserve changes and payments to approve — worklist — has: `universal.rule.approvalInbox`
- subrogation and salvage — list report — pattern: list report

Models: `industry.insurance.claim`; missing *firstNoticeOfLoss*, *claimReserve*, *claimPayment*, *injuryDetail*
(sensitive), *subrogationRecovery*.

### +lossReserves
Reserves and the actuary: case reserves by line, IBNR set with the actuary, loss development triangles by accident year,
loss and expense ratios, and the actuarial opinion. Users: `insuranceCarrier`, `homeWarrantyCompany`.
- case reserves by line — analytical list — pattern: analytical list
- IBNR by line and accident year — list report — pattern: list report
- loss development triangles — report — pattern: report
- loss and expense ratios — analytical list — pattern: analytical list
- actuarial opinion — document view — has: `common.document.reader`

Models: `industry.insurance.claim`, `business.accounting`; missing *caseReserve*, *ibnrEstimate*, *lossTriangle*,
*actuarialOpinion*.

### +reinsurance
What the carrier cedes: treaties and facultative certificates, premium ceded by treaty, recoverables on paid and open
claims, and the reinsurers' statements and collateral. Users: `insuranceCarrier`.
- treaties and facultative certificates — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- treaty renewals — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- ceded premium by treaty — report — pattern: report
- recoverables on claims — worklist — pattern: worklist
- reinsurer statements and collateral — list report — pattern: list report

Models: `common.agreement`, `industry.insurance.claim`; missing *reinsuranceTreaty*, *cededPremium*,
*reinsuranceRecoverable*.

### +agencyAppointments
The agents who sell the carrier's policies: agency agreements and appointments by state, commission schedules,
production and loss ratio by agency, contingent commissions, and appointment terminations filed with the state. Users:
`insuranceCarrier`.
- agencies and appointments by state — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- commission schedules — create and edit form — has: `universal.quantity.rateTable`
- production and loss ratio by agency — analytical list — pattern: analytical list
- contingent commissions — report — pattern: report
- appointment terminations — worklist — pattern: worklist

Models: `common.agreement`, `industry.publicSector.license`; missing *agencyAppointment*, *commissionSchedule*,
*contingentCommission*.

### +statutoryFilings
What the state insurance department asks for: the NAIC annual and quarterly statements, rate and form filings with their
status, premium tax returns, the risk-based capital test, and market conduct exams. Users: `insuranceCarrier`.
- statement and premium tax due dates — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- rate and form filings — kanban — has: `universal.screen.recordBoard` over `industry.publicSector.permit.permitApplication`
- premium tax by state — report — pattern: report
- risk-based capital — report — pattern: report
- market conduct exam requests — worklist — pattern: worklist

Models: `industry.insurance.policy`, `business.accounting`; missing *statutoryStatement*, *rateFiling*,
*premiumTaxReturn*, *rbcCalculation*.

### +penTests
Penetration tests for clients: the scope with its targets and exclusions, rules of engagement signed before testing,
testing windows, findings with severity and evidence, the report, and retests that close findings. Users:
`cybersecurityFirm`.
- scope, targets and exclusions — object page — pattern: object page
- rules of engagement — document view — has: `common.agreement.signaturePanel`
- testing windows — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- findings by severity — list report — pattern: list report
- penetration test report — document view — has: `universal.docs.report`
- retests and closed findings — worklist — pattern: worklist

Models: `common.agreement`, `common.document`; missing *testScope*, *rulesOfEngagement*, *securityFinding* (sensitive),
*findingRetest*.

### +incidentResponse
Breaches handled for clients: retainers with their hours and response times, incidents opened from the hotline, the
timeline of what the attacker did, evidence with its chain of custody, indicators of compromise, and notification
deadlines by state and regulator. Users: `cybersecurityFirm`.
- retainer hours used — report — has: `business.subscription.usageChart`
- incidents by stage — kanban — has: `universal.status.statusBoard`
- attack timeline — document view — has: `universal.provenance.historyTimeline`
- evidence and chain of custody — list report — pattern: list report
- indicators of compromise — list report — pattern: list report
- breach notification deadlines — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`

Models: `business.subscription`, `universal.provenance`; missing *irRetainer*, *securityIncident*, *evidenceItem*
(sensitive), *indicatorOfCompromise*, *breachNotice*.

### +securityReadiness
Getting clients ready for an audit: the framework chosen (SOC 2, HIPAA, PCI DSS, CMMC), a gap assessment against its
controls, policies written for the client, the remediation roadmap, and fractional CISO meetings. Users:
`cybersecurityFirm`.
- gap assessment by control — checklist — pattern: checklist
- client policy library — library — has: `universal.screen.recordTable` over `common.document.document`
- policy draft — document view — has: `common.document.editor`
- remediation roadmap — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- fractional CISO meetings — calendar — pattern: calendar

Models: `common.document`, `business.workEffort`; missing *frameworkControl*, *gapFinding*, *remediationItem*.

### +securityAnalysts
The firm's own testers and analysts: certifications such as OSCP, CISSP and GIAC with their CPE and expiry, background
checks and clearances, the incident on-call rotation, and testing tool licences. Users: `cybersecurityFirm`.
- analyst certifications and expiries — list report — pattern: list report
- CPE credits by analyst — report — pattern: report
- incident on-call rotation — calendar — pattern: calendar
- clearances and background checks — list report — pattern: list report
- testing tool licences — list report — has: `universal.screen.recordTable` over `common.asset.asset`

Models: `business.humanResources`, `common.asset`; missing *securityCertification*, *cpeCredit*, *securityClearance*
(sensitive), *onCallShift*.

### +siteAssessments
Phase I and Phase II environmental site assessments: the order with its user and lender, records searches and historical
sources, the site reconnaissance with photos, interviews, recognized environmental conditions found, and the report with
its viability date. Users: `environmentalConsultancy`.
- assessment orders — list report — pattern: list report
- records search and historical sources — checklist — pattern: checklist
- site reconnaissance with photos — mobile task — pattern: mobile task
- recognized environmental conditions — list report — pattern: list report
- site assessment report — document view — has: `universal.docs.report`
- report viability dates — calendar — pattern: calendar

Models: `common.place`, `common.document`; missing *siteAssessment*, *recordsSource*, *recognizedCondition*,
*reconPhoto*.

### +fieldSampling
Samples of soil, groundwater, air and building materials: sampling plans, borings and wells with their logs, field
readings, samples sent to the lab under chain of custody, and results checked against screening levels. Users:
`environmentalConsultancy`.
- sampling locations — map — has: `universal.screen.recordMap` over `common.place.place`
- boring and well logs — object page — has: `science.earth.borehole.boreholeDetail`
- field readings — transaction entry — pattern: transaction entry
- chain of custody to the lab — document view — pattern: document view
- results against screening levels — analytical list — has: `universal.screen.recordTable` over `science.assay.well`

Models: `science.sample`, `science.earth`, `science.assay`; missing *samplingPlan*, *screeningLevel*,
*labChainOfCustody*.

### +clientEnvPermits
Compliance work for clients' facilities: air, stormwater and wastewater permits with their conditions, monitoring and
the reports due, SPCC and stormwater plans kept current, Tier II and TRI reports, and agency inspections with their
findings. Users: `environmentalConsultancy`.
- client permits and conditions — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- reports due by client — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- monitoring data — report — has: `science.earth.station.readingChart`
- facility plans (SPCC, SWPPP) — library — has: `universal.screen.recordTable` over `common.document.document`
- agency inspection findings — list report — has: `universal.screen.recordTable` over `industry.publicSector.inspection.violation`

Models: `industry.publicSector.license`, `common.document`; missing *facilityPermit*, *permitCondition*,
*monitoringReport*, *facilityPlan*.

### +remediationProjects
Cleanups the firm designs or oversees: the regulator's case and its milestones, the remediation plan, daily field
reports on the contractor's work, waste manifests, and closure with its no-further-action letter. Users:
`environmentalConsultancy`.
- regulator cases and milestones — gantt — has: `business.project.milestoneTimeline`
- remediation plan — document view — has: `common.document.editor`
- daily field reports — create and edit form — has: `industry.construction.site.dailyLogForm`
- waste manifests — list report — pattern: list report
- closure and no further action — checklist — pattern: checklist

Models: `business.project`, `industry.construction.site`; missing *regulatoryCase*, *remediationPlan*, *wasteManifest*,
*closureLetter*.

### +surveyProjects
Running a survey for a client: the questionnaire with its skip logic, sample and quotas by segment, fielding with
completes against quota, cleaning out speeders and straight-liners, and crosstabs. Users: `marketResearchFirm`.
- questionnaire with skip logic — create and edit form — pattern: create and edit form
- quotas by segment — list report — pattern: list report
- completes against quota — analytical list — pattern: analytical list
- response cleaning — worklist — pattern: worklist
- crosstabs — report — pattern: report

Models: `universal.collection`; missing *questionnaire*, *surveyQuota*, *surveyResponse* (sensitive), *crosstab*.

### +researchPanel
The people a research firm recruits: panelists with their profiles and consent, screeners for each study, recruits
invited and qualified, incentives paid with their tax forms, and do-not-contact requests. Users: `marketResearchFirm`.
- panelists and profiles — list report — has: `common.party.directory`
- study screener — create and edit form — has: `universal.collection.form`
- recruits by study — worklist — pattern: worklist
- incentives paid — list report — has: `universal.screen.recordTable` over `business.payment.payment`
- consent and do-not-contact — list report — pattern: list report

Models: `common.party`, `business.payment`; missing *panelist* (sensitive), *screener*, *studyRecruit*,
*incentivePayment*, *researchConsent*.

### +focusGroups
Qualitative work: focus groups and in-depth interviews at a facility or by video, the moderator guide, client viewers,
recordings and transcripts, themes coded from them, and facility and recruiting costs. Users: `marketResearchFirm`.
- sessions by facility and video — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- moderator guide — document view — has: `common.document.editor`
- session recordings — document view — has: `common.media.player`
- coded themes — list report — pattern: list report
- facility and recruiting costs — report — pattern: report

Models: `common.event`, `common.media`; missing *qualSession*, *moderatorGuide*, *sessionRecording* (sensitive),
*codedTheme*.

### +researchDeliverables
What the client receives: the topline, the report deck with charts from the crosstabs, tracking studies compared wave
over wave, and data files delivered. Users: `marketResearchFirm`.
- topline results — document view — has: `universal.docs.report`
- research report deck — document view — has: `universal.slides.deck`
- tracking study waves — analytical list — pattern: analytical list
- data files delivered — list report — has: `universal.collection.importExport`

Models: `common.document`; missing *topline*, *trackingWave*, *dataDelivery*.

### +appraisalOrders
Orders from lenders and appraisal management companies: intake with fee and due date, assignment to an appraiser by area
and licence, status updates the client sees, revision requests, and fees owed by each AMC. Users: `appraisalFirm`.
- appraisal order intake — worklist — pattern: worklist
- assignment by area and licence — map — has: `universal.screen.recordMap` over `industry.realEstate.property.property`
- orders by status — kanban — has: `universal.status.statusBoard`
- revision requests — worklist — pattern: worklist
- fees owed by client — report — has: `business.invoice.agingChart`

Models: `business.order`, `industry.realEstate.property`; missing *appraisalOrder*, *appraiserAssignment*,
*revisionRequest*.

### +appraisalInspections
The site visit: inspection appointments with the occupant, the photo checklist room by room, the floor plan sketch with
its gross living area, and condition and quality ratings. Users: `appraisalFirm`.
- inspection appointments — calendar — has: `universal.screen.booking`
- photo checklist by room — mobile task — pattern: mobile task
- floor plan sketch and living area — drawing — has: `universal.composed.floorSketch`
- condition and quality ratings — create and edit form — pattern: create and edit form

Models: `industry.realEstate.property`, `common.media`; missing *appraisalInspection*, *floorPlanSketch*,
*conditionRating*.

### +appraisalComps
Comparables and value: sales pulled from the MLS and public records, comparables on a map, the adjustment grid, the
reconciliation of value, and the report delivered as the form and its data file. Users: `appraisalFirm`.
- sales pulled from MLS and records — list report — has: `universal.collection.importExport`
- comparables on a map — map — has: `universal.screen.recordMap` over `industry.realEstate.listing.unitListing`
- adjustment grid — transaction entry — pattern: transaction entry
- reconciliation of value — create and edit form — pattern: create and edit form
- appraisal report — document view — has: `universal.docs.report`

Models: `industry.realEstate.listing`, `industry.realEstate.property`; missing *comparableSale*, *adjustmentLine*,
*valueReconciliation*, *appraisalReport*.

### +appraiserCompliance
Licences and workfiles: appraiser licences and AMC panel approvals by state, CE hours and the USPAP update course,
trainee supervision logs, the workfile kept five years, and E&O insurance. Users: `appraisalFirm`.
- licences and panel approvals — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- licence renewals and CE — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- trainee supervision log — list report — pattern: list report
- workfiles by report — library — has: `universal.screen.recordTable` over `common.document.document`
- E&O insurance — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`

Models: `industry.publicSector.license`, `common.document`; missing *appraiserLicence*, *panelApproval*,
*traineeLogEntry*, *workfile*.

### +devSites
Sites a developer pursues: sites under LOI and contract, due diligence with its deadlines, entitlements and zoning
approvals with their conditions, and the go or no-go decision. Users: `realEstateDeveloper`.
- sites on a map — map — has: `universal.screen.recordMap` over `common.place.place`
- site pipeline — kanban — has: `business.customerRelationship.pipelineBoard`
- due diligence deadlines — checklist — pattern: checklist
- entitlements and conditions — kanban — has: `universal.screen.recordBoard` over `industry.publicSector.permit.permitApplication`
- go or no-go decisions — worklist — has: `universal.rule.approvalInbox`

Models: `common.place`, `industry.publicSector.permit`; missing *devSite*, *sitePurchaseContract*, *diligenceDeadline*,
*entitlement*.

### +devProforma
The numbers of a project: the development budget by line, the pro forma with rents, vacancy and exit cap rate, sources
and uses, returns by scenario (IRR, equity multiple, yield on cost), and versions compared as the deal changes. Users:
`realEstateDeveloper`.
- development budget — report — has: `business.budget.varianceChart`
- pro forma assumptions — create and edit form — pattern: create and edit form
- sources and uses — report — pattern: report
- returns by scenario — analytical list — pattern: analytical list
- pro forma versions compared — document view — has: `universal.screen.recordDetail` over `common.document.document`

Models: `business.budget`; missing *proForma*, *sourcesAndUses*, *returnScenario*.

### +devCapital
The capital stack: equity investors and their commitments in the project entity, the construction loan with its
covenants, monthly draw requests to the lender with their backup, distributions by the waterfall, and investor reports.
Users: `realEstateDeveloper`.
- project investors and commitments — list report — pattern: list report
- construction loan and covenants — object page — pattern: object page
- monthly draw request — wizard — has: `universal.composed.wizard`
- distributions by waterfall — report — pattern: report
- investor report — document view — has: `universal.docs.report`

Models: `common.agreement`, `business.payment`; missing *projectInvestor*, *constructionLoan*, *drawRequest*,
*loanCovenant*.

### +devConstruction
The owner's side of the build: the contract with the general contractor, pay applications reviewed and approved, change
orders with their budget impact, the schedule to completion, and the certificate of occupancy and closeout. Users:
`realEstateDeveloper`.
- contractor agreement and budget — object page — pattern: object page
- pay applications to approve — worklist — has: `universal.rule.approvalInbox`
- owner change orders — kanban — has: `universal.screen.recordBoard` over `industry.construction.changeOrder.changeOrder`
- schedule to completion — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- certificate of occupancy and closeout — checklist — pattern: checklist

Models: `industry.construction.changeOrder`, `business.workEffort`; missing *ownerPayApp*, *ownerContingency*,
*closeoutItem*.

### +devPreleasing
Leasing before and during construction: prospects and their LOIs, tenant improvement allowances and work letters, broker
commissions, the stacking plan, and the pre-leased share against the lender's requirement. Once a building is stabilised
its leases move to `+commercialLeasing`. Users: `realEstateDeveloper`.
- prospects and LOIs — kanban — has: `business.customerRelationship.pipelineBoard`
- stacking plan — drawing — has: `universal.screen.recordCards` over `common.place.place`
- tenant improvement allowances — list report — pattern: list report
- broker commissions — list report — pattern: list report
- pre-leased share against the loan — report — pattern: report

Models: `industry.realEstate.lease`, `common.place`; missing *leaseLoi*, *tiAllowance*, *leasingBrokerCommission*.

### +goldBuying
Buying gold, silver and jewellery outright for scrap: the day's spot price and the shop's buy rate by karat and
fineness, each buy weighed and tested with the seller's identity kept, items held for the state's waiting period, scrap
lots sent to a refiner, and the refiner's assay and settlement against what was paid. Users: `pawnShop`, `jewelryStore`.
- spot price and buy rates by karat — list report — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- buy offer by weight and karat — transaction entry — pattern: transaction entry
- buys on hold for the waiting period — worklist — pattern: worklist
- scrap lots to the refiner — list report — pattern: list report
- refiner assay and settlement against cost — report — pattern: report

Models: `business.inventory`, `business.payment`, `business.customerRelationship`; missing *metalBuy*, *buyRate*,
*scrapLot*, *refinerSettlement*.

### +pawnCompliance
Lending under a state pawnbroker licence: the licence and bond renewed by location, the rate and fee caps of each state
checked on every loan, covered borrowers checked under the Military Lending Act, the disclosures each loan prints, the
annual report to the regulator, and examination findings with their answers. Users: `pawnShop`.
- licences and bonds by location — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- renewal dates — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- rate and fee caps by state — create and edit form — has: `universal.rule.decisionTableEditor`
- military lending checks — worklist — pattern: worklist
- loan disclosure — document view — has: `universal.docs.letter`
- examination findings and answers — task list — pattern: task list

Models: `industry.publicSector.license`, `universal.rule`; missing *pawnRateCap*, *mlaCheck* (sensitive),
*pawnExamFinding*, *regulatorReport*.

### +shareAccounts
A credit union's deposits: members joined with their par share and identity checked, share savings, share drafts and
certificates opened, the dividend rate set by the board and posted each period, holds and stop payments, dormant
accounts reported as unclaimed property, and members' disputes of electronic transfers worked to their deadlines.
Users: `communityLender`.
- member joining with identity check — wizard — has: `universal.composed.wizard`
- share accounts by member — list report — has: `universal.screen.recordTable` over `industry.finance.account.account`
- certificate maturities — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- dividend rates and posting — create and edit form — has: `universal.quantity.rateTable`
- holds and stop payments — worklist — pattern: worklist
- transfer disputes by deadline — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- dormant accounts and unclaimed property — list report — pattern: list report

Models: `industry.finance.account`, `industry.finance.transaction`, `common.party`; missing *membership*,
*shareCertificate*, *dividendRate*, *accountHold*, *transferDispute*, *memberIdentity* (sensitive).

### +creditUnionCompliance
What the examiners and the board see: the quarterly 5300 call report, examination findings and the document of
resolution, HMDA and CRA data where they apply, board and supervisory committee meetings with their minutes, the
supervisory committee's audit, and policies due for yearly approval. Users: `communityLender`.
- call report by quarter — report — pattern: report
- examination findings to resolve — task list — pattern: task list
- HMDA register — list report — pattern: list report
- board and committee meetings — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- meeting minutes — document view — has: `common.document.editor`
- policies due for approval — worklist — has: `universal.rule.approvalInbox`

Models: `common.event`, `common.document`; missing *callReport*, *examFinding*, *hmdaRecord*, *boardMeeting*,
*policyApproval*.

### +entityGovernance
Keeps every company in a group in good standing: the register of legal entities with their jurisdictions and
identifiers, officers and directors, registered agents, annual reports and franchise taxes due by state, board meetings
and written consents, and the minute book with each entity's charter and bylaws. Users: `holdingCompany`.
- legal entities — list report — pattern: list report
- entity page (officers, directors, agent, filings) — object page — pattern: object page
- annual reports and franchise taxes due — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- board meetings and written consents — worklist — has: `universal.rule.approvalInbox`
- minute book — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.party` (enterpriseParty, partyRelationship), `common.document`, `industry.legal.filing`; missing
*legalEntity*, *entityOfficer*, *registeredAgent*, *stateFiling*, *writtenConsent*.

### +groupTreasury
Cash across a group: bank accounts by entity and their signers, the daily cash position, intercompany loans with their
interest and repayment, management fees and dividends up to the parent, guarantees one entity gives for another, and
loan covenants tested each quarter. Users: `holdingCompany`.
- bank accounts and signers by entity — list report — pattern: list report
- cash position by entity — overview — pattern: overview
- intercompany loans and interest — list report — pattern: list report
- dividends and fees to the parent — transaction entry — has: `business.accounting.entryForm`
- guarantees between entities — hierarchy view — has: `universal.relationship.relationshipGraph`
- covenant tests by quarter — report — pattern: report

Models: `business.accounting`, `common.party`, `common.agreement`; missing *entityBankAccount*, *cashPosition*,
*intercompanyLoan*, *guarantee*, *covenantTest*.

### +carrierAccessBilling
The money between carriers: access charges billed to long-distance carriers by minute and facility, bills received from
other carriers checked against the interconnection agreement, disputes in both directions, universal service support
received, and 911 and other surcharges collected from subscribers and remitted. Users: `regionalCarrier`.
- interconnection agreements — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- access bills by carrier — list report — has: `business.invoice.invoicesList`
- usage and minutes by carrier — analytical list — has: `business.subscription.usageChart`
- bills received to verify — worklist — pattern: worklist
- billing disputes — kanban — pattern: kanban
- support received and surcharges remitted — report — pattern: report

Models: `common.agreement`, `business.invoice`, `business.subscription`; missing *accessBill*, *carrierUsage*,
*carrierDispute*, *surchargeRemittance*.

### +mediaBuying
Buys media for clients: insertion orders placed with publishers and platforms, delivery against each order, vendor
invoices matched to what ran, media billed to the client with the agency's commission or fee, and make-goods for what
did not run. Users: `marketingAgency`.
- insertion orders by vendor — list report — has: `business.order.ordersBoard`
- delivery against order — analytical list — pattern: analytical list
- vendor invoices to match — worklist — pattern: worklist
- client media billing with commission — transaction entry — pattern: transaction entry
- make-goods owed — task list — pattern: task list

Models: `business.order`, `business.invoice`, `business.marketing`; missing *insertionOrder*, *mediaDelivery*,
*vendorInvoiceMatch*, *mediaCommission*.

### +pressRelations
A public relations firm's media work: media lists of outlets and journalists, pitches and who answered, press releases
through client approval to distribution, coverage clipped with its reach and tone, and the coverage report for each
client. Users: `marketingAgency`.
- media lists — list report — has: `common.party.directory`
- pitches and replies — kanban — pattern: kanban
- press release through approval — document view — has: `common.document.editor`
- coverage clippings — list report — pattern: list report
- coverage report — report — has: `universal.slides.deck`

Models: `common.party`, `common.document`, `business.marketing`; missing *mediaContact*, *pitch*, *pressRelease*,
*coverageClip*.

### +siteCare
Looks after client sites once they are live: each site with its hosting, domain and certificate renewals, CMS and plugin
updates applied, uptime and backups checked, hours used against the care plan, and the monthly care report sent to
the client. Users: `webAgency`.
- sites under care — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- domain and certificate renewals — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- updates to apply — worklist — pattern: worklist
- uptime and backups — overview — has: `universal.status.statusBoard`
- hours against the care plan — analytical list — has: `business.subscription.usageChart`
- monthly care report — document view — has: `universal.docs.report`

Models: `common.asset`, `business.subscription`, `common.agreement`; missing *clientSite*, *domainRenewal*,
*siteUpdate*, *uptimeCheck*, *careReport*.

### +siteLaunches
Takes a site from build to live: content migrated page by page, the redirect map from old addresses to new,
accessibility and performance checks with their findings, the launch checklist, and client sign-off. Users: `webAgency`.
- content migration by page — list report — pattern: list report
- redirect map — list report — pattern: list report
- accessibility and performance findings — worklist — pattern: worklist
- launch checklist — checklist — pattern: checklist
- client sign-off — document view — has: `common.agreement.signaturePanel`

Models: `business.project`, `common.agreement`; missing *pageMigration*, *redirectRule*, *launchFinding*.

### +saasBilling
Billing a hosted product by plan and by use: plans with seat and metered prices, usage events rated into the invoice,
free trials and their conversion, upgrades and downgrades with proration, failed card payments and dunning, and MRR
movements (new, expansion, contraction, churn) with the reasons customers give for leaving. Users: `softwareCompany`.
- plans with seat and metered prices — create and edit form — has: `business.subscription.planComparison`
- usage by account and meter — analytical list — has: `business.subscription.usageChart`
- free trials and their conversion — report — has: `universal.screen.recordTotals` over `business.customerRelationship.pipelineStage`
- failed card payments and dunning steps — worklist — pattern: worklist
- MRR movements by month (new, expansion, contraction, churn) — analytical list — pattern: analytical list
- cancellations with churn reasons — worklist — pattern: worklist

Models: `business.subscription`, `business.invoice`, `business.payment`; missing *meteredPrice*, *usageEvent*,
*trialPeriod*, *prorationLine*, *dunningAttempt*, *mrrMovement*, *churnReason*.

### +warrantyPlans
The plans a home warranty company sells: plan tiers and the systems and appliances each covers, optional coverage (pool,
well pump, a second refrigerator), prices by state and home type, contracts sold direct or ordered through a real estate
closing and paid from escrow, seller coverage while the home is listed, renewals, and cancellations with prorated
refunds. Users: `homeWarrantyCompany`.
- plan tiers with covered items and optional coverage — master-detail — pattern: master-detail
- plan prices by state, home type and service fee — create and edit form — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- real estate closing orders awaiting escrow payment — worklist — pattern: worklist
- warranty contracts in force — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- renewals due and renewal offers — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`
- cancellations with prorated refunds — worklist — pattern: worklist

Models: `business.subscription`, `business.pricing`, `common.agreement`, `common.place`; missing *warrantyPlan*,
*coverageItem*, *warrantyContract*, *closingOrder*, *prorationRefund*.

### +warrantyClaims
A homeowner's service request from intake to close: the request by phone or web with the failed item, the coverage check
against the plan, its limits and exclusions (pre-existing conditions, code upgrades, improper installation), the service
fee collected, the contractor sent, the diagnosis and the decision to repair, replace or offer cash instead, parts on
back order, recalls within the workmanship period, and denials with their letters. Users: `homeWarrantyCompany`.
- service request intake with the failed item — create and edit form — pattern: create and edit form
- coverage check against plan limits and exclusions — object page — pattern: object page
- open claims by stage — kanban — has: `universal.screen.recordBoard` over `industry.insurance.claim.claim`
- repair, replace or cash-out decisions above authority — worklist — has: `universal.rule.approvalInbox`
- parts on back order and recalls — worklist — has: `universal.screen.recordTable` over `business.support.supportCase`
- claim denial letters — document view — has: `universal.docs.letter`

Models: `industry.insurance.claim`, `business.support`, `business.payment`; missing *serviceRequest*,
*coverageDecision*, *serviceFee*, *cashOutOffer*, *claimDenial*, *partsBackorder*.

### +warrantyContractors
The contractor network that does the repairs: contractors by trade and service area, onboarding with licence and
insurance certificates, agreed rates and the repair amount a contractor may approve without calling, dispatch by zip
code and trade, scorecards on first-visit fixes, recalls and homeowner surveys, contractor invoices checked against the
authorization, and reimbursement to the homeowner when no network contractor is near. Users: `homeWarrantyCompany`.
- network contractors by trade and service area — map — has: `universal.screen.recordMap` over `common.place.place`
- contractor onboarding with licence and insurance — worklist — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- rates and authorization limits by trade — create and edit form — has: `universal.quantity.rateTable`
- dispatch by zip code and trade — kanban — has: `business.shipment.dispatchBoard`
- contractor scorecards (fixes, recalls, surveys) — analytical list — has: `business.procurement.supplierScorecard`
- contractor invoices against authorizations — worklist — pattern: worklist

Models: `business.procurement.supplier`, `common.place`, `industry.publicSector.license`, `business.invoice`; missing
*networkContractor*, *serviceArea*, *authorizationLimit*, *contractorInvoice*, *outOfNetworkReimbursement*,
*contractorTaxForm* (sensitive).

### +warrantyLicensing
What the states ask of a home warranty company: the registration or licence in each state with its renewal date, the
reserve on unearned plan fees or the reimbursement insurance policy that backs the contracts, contract forms filed and
approved by state, annual reports and fees, and consumer complaints a state department forwards with their response due
dates. Users: `homeWarrantyCompany`.
- registrations and licences by state — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- renewal and annual report due dates — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- unearned plan fee reserve by state — report — pattern: report
- reimbursement insurance policy and certificates — library — has: `universal.screen.recordTable` over `common.document.document`
- contract form filings by state — kanban — has: `universal.screen.recordBoard` over `industry.publicSector.permit.permitApplication`
- state complaints and responses due — worklist — pattern: worklist

Models: `industry.publicSector.license`, `common.agreement`, `business.accounting`; missing *providerRegistration*,
*unearnedFeeReserve*, *reimbursementPolicy*, *contractFormFiling*, *stateComplaint*.

### +podcastAdInventory
Selling a network's ad inventory: avails by show, episode and position (pre-roll, mid-roll, post-roll), host-read and
produced spots, CPM rate cards and flat sponsorships, insertion orders by campaign, dynamically inserted campaigns with
their targeting and flight dates, baked-in reads tracked by episode, make-goods when a campaign under-delivers, and
invoices on delivered impressions. Users: `podcastNetwork`.
- avails by show, episode and position — analytical list — pattern: analytical list
- CPM rate card and sponsorship packages — create and edit form — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- insertion orders by campaign — kanban — has: `business.order.ordersBoard`
- campaign flights across shows — calendar — has: `universal.screen.recordCalendar` over `business.marketing.campaign`
- host-read scripts and advertiser approvals — worklist — has: `universal.rule.approvalInbox`
- under-delivered campaigns and make-goods — worklist — pattern: worklist

Models: `business.order`, `business.invoice`, `business.pricing`, `business.marketing`; missing *adAvail*,
*adCampaign*, *insertionPosition*, *hostRead*, *podcastMakeGood*.

### +podcastAudience
How many listen: downloads by show and episode from the hosting platform's measurement, each episode's first 30 days
against the show's average, listening by app, country and region, chart ranks, the delivery report each advertiser gets
for its campaign, and the audience one-sheet the sales team sends. Users: `podcastNetwork`.
- downloads by show and episode — analytical list — pattern: analytical list
- first 30 days against the show's average — report — pattern: report
- listening by app, country and region — analytical list — pattern: analytical list
- chart ranks by show — list report — pattern: list report
- campaign delivery reports to advertisers — document view — has: `universal.docs.report`
- audience one-sheet by show — document view — pattern: document view

Models: `common.media`, `business.marketing`; missing *episodeDownloads*, *downloadReport*, *chartRank*,
*deliveryReport*, *audienceProfile*.

### +hostDeals
The deals a network holds with its shows: agreements for owned, licensed and represented shows, revenue shares by income
type, minimum guarantees and advances recouped from the host's share, exclusivity and ownership of the show, option and
renewal dates, monthly host statements, and payouts with the payee's tax form. Users: `podcastNetwork`.
- show deals by type (owned, licensed, represented) — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`
- deal terms with revenue shares and guarantee — object page — pattern: object page
- advances and recoupment by show — report — pattern: report
- monthly host statements — document view — has: `business.invoice.statement`
- host payouts — list report — has: `universal.screen.recordTotals` over `business.payment.payout`
- option and renewal dates — calendar — has: `universal.screen.recordCalendar` over `common.agreement.agreement`

Models: `common.agreement`, `business.payment`, `common.party`; missing *showDeal*, *revenueShareRule*, *hostAdvance*,
*hostStatement*, *payeeTaxForm* (sensitive).

### +podcastFeeds
The shows' feeds and release schedule: each show's RSS feed and hosting platform settings, the release calendar across
the network, episode metadata and show notes with sponsor disclosures, premium subscriber feeds (ad-free and bonus
episodes) with their subscribers and platform payouts, and cross-promotion swaps between shows. Users: `podcastNetwork`.
- feeds and hosting settings by show — list report — pattern: list report
- release calendar across shows — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- episode metadata and show notes with sponsor disclosures — create and edit form — pattern: create and edit form
- premium feed subscribers — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- platform subscription payouts by show — report — pattern: report
- cross-promotion swaps between shows — list report — pattern: list report

Models: `common.media`, `business.subscription`, `common.event`; missing *showFeed*, *episodeMetadata*, *premiumFeed*,
*platformPayout*, *crossPromo*.

### +notaryCommissions
Each notary's commission: the state, commission number and expiry, the surety bond and E&O policy, the official seal and
electronic certificate, training and exam renewals, and the loan signing certification and background check that title
companies ask for. Users: `notarySigningAgency`.
- notary commissions by state with expiry — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- commission, bond and E&O renewals due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- surety bond and E&O policy certificates — library — has: `universal.screen.recordTable` over `common.document.document`
- seal, stamp and electronic certificate by notary — list report — pattern: list report
- signing agent certification and background check by notary — worklist — pattern: worklist

Models: `industry.publicSector.license`, `common.document`, `personal.learning.certificate`; missing *notaryCommission*,
*suretyBond*, *eoPolicy*, *notarySeal*, *backgroundCheck* (sensitive).

### +notaryJournal
The journal of notarial acts: one entry per act with date and time, the kind of act (acknowledgment, jurat, oath, copy
certification), the document, each signer's name and address and how they were identified, the ID's number and expiry, a
signature and, where the state requires one, a thumbprint, the fee charged against the state's cap, and the journal's
retention and copy requests. Users: `notarySigningAgency`.
- journal entry for a notarial act at the signing table — mobile task — has: `universal.composed.notaryJournal`
- journal of notarial acts by notary — list report — pattern: list report
- signer identification and credible witnesses — create and edit form — pattern: create and edit form
- fees charged against the state cap by kind of act — report — pattern: report
- journal copy requests from the public and courts — worklist — pattern: worklist
- full journals kept and due for deposit with the state — checklist — pattern: checklist

Models: `common.party`, `common.document`; missing *notarialAct*, *signerIdentity* (sensitive), *journalThumbprint*
(sensitive), *notaryFeeCap*, *journalCopyRequest*.

### +loanSignings
Loan signing orders from title companies, escrow officers and signing services: the order with borrowers, address, loan
type and time, assignment to a notary near the borrower, the package downloaded and printed, the signing with a check of
every page, scanbacks and courier tracking for the return, and the fee per signing with print and travel charges. Users:
`notarySigningAgency`.
- signing orders from title and escrow companies — kanban — has: `business.order.ordersBoard`
- assign a notary near the borrower — map — has: `universal.screen.recordMap` over `common.place.place`
- signing appointments by notary — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- page-by-page signing checklist for a loan package — checklist — pattern: checklist
- scanbacks and courier tracking of returned packages — list report — has: `business.shipment.tracking`
- signing fees, print and travel charges by client — create and edit form — has: `universal.screen.recordTable` over `business.pricing.priceComponent`

Models: `business.order`, `common.event`, `common.place`, `business.shipment`, `business.pricing`; missing
*signingOrder*, *loanPackage*, *signingChecklist*, *scanback*, *signingFee*.

### +remoteNotarization
Remote online notarization: the session with the signer on video, identity proofing by knowledge questions and
credential analysis of the ID, the electronic seal and certificate on the document, the recording kept for the years the
state sets, the platform each title company uses, and the states that allow remote acts and their rules. Users:
`notarySigningAgency`.
- remote notarization sessions — list report — pattern: list report
- identity proofing and credential analysis results — worklist — pattern: worklist
- electronic seal and certificate on a document — document view — has: `common.agreement.signaturePanel`
- session recordings and retention dates — list report — pattern: list report
- states that allow remote acts and their rules — list report — pattern: list report

Models: `common.document`, `common.agreement`, `common.media`; missing *ronSession*, *identityProofing* (sensitive),
*sessionRecording* (sensitive), *ronStateRule*.

### +signingAgents
The agency's notary network: notaries by coverage area and language, their availability, scorecards from title clients
on errors, re-signs and on-time returns, re-signs by cause, and the contractors paid per signing with their tax forms.
Users: `notarySigningAgency`.
- notaries by coverage area and language — map — has: `universal.screen.recordMap` over `common.place.place`
- notary availability this week — calendar — pattern: calendar
- notary scorecards from title clients (errors, re-signs, on time) — analytical list — has: `business.procurement.supplierScorecard`
- re-signs and errors by cause — worklist — pattern: worklist
- notary pay per signing — list report — has: `universal.screen.recordTotals` over `business.payment.payout`
- contractor tax forms by notary — list report — pattern: list report

Models: `common.party`, `business.payment`, `business.procurement`; missing *signingAgent*, *coverageArea*,
*notaryScore*, *resign*, *contractorTaxForm* (sensitive).

### +depositionScheduling
Taking the job: a law firm books a deposition, hearing or arbitration with the case caption, witness, location or video
link, start time and the services it needs (realtime, videographer, interpreter, rough draft, expedite); the firm
assigns a reporter, books the conference room, confirms, and charges late cancellations. Users: `courtReportingFirm`.
- deposition bookings with case caption and witness — list report — pattern: list report
- jobs by reporter — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- assign a reporter, videographer and interpreter — worklist — pattern: worklist
- conference rooms and remote video links — calendar — has: `universal.screen.booking`
- confirmations and late cancellations — worklist — pattern: worklist

Models: `common.event`, `common.party`, `common.place`; missing *depositionJob*, *caseCaption*, *jobService*,
*reporterAssignment*, *cancellationFee*.

### +transcriptProduction
From steno notes to the certified transcript: the job's notes and audio, the scopist and proofreader assigned, rough
drafts and expedited orders by due date, the reporter's certificate, the witness's read-and-sign and errata sheet, the
original to the noticing attorney and copies ordered by other parties, and invoices per page at each client's rates.
Users: `courtReportingFirm`.
- transcripts due by delivery (regular, expedite, daily) — worklist — pattern: worklist
- transcripts by stage (edit, scope, proof, certify) — kanban — pattern: kanban
- read-and-sign and errata sheets — worklist — pattern: worklist
- transcript orders for originals and copies by party — list report — pattern: list report
- page rates and services by client — create and edit form — has: `universal.screen.recordTable` over `business.pricing.priceComponent`
- transcript invoices per page — list report — has: `business.invoice.invoicesList`

Models: `common.document`, `business.invoice`, `business.pricing`; missing *transcript*, *transcriptOrder*,
*errataSheet*, *scopistAssignment*, *pageRate*.

### +depositionExhibits
Exhibits marked at a deposition: each exhibit's number, description and witness, scans linked to the transcript pages
where they were marked and cited, confidential designations under a protective order, originals held or returned, and
the case repository of transcripts and exhibits the attorneys search. Users: `courtReportingFirm`.
- exhibits by deposition with marking number — list report — pattern: list report
- exhibit scan with the transcript pages that cite it — document view — has: `common.document.reader`
- confidential and attorneys' eyes only designations — worklist — pattern: worklist
- case repository of transcripts and exhibits — library — has: `universal.screen.recordTable` over `common.document.document`
- originals held and returned — checklist — pattern: checklist

Models: `common.document`; missing *exhibit*, *exhibitCitation*, *confidentialityDesignation*, *caseRepository*.

### +realtimeFeeds
Realtime and remote depositions: the realtime text feed to attorneys' devices during testimony, connections by session,
the remote deposition room and its tech host, video synced to the transcript, and realtime fees billed per page per
connection. Users: `courtReportingFirm`.
- realtime sessions and connections by attorney — list report — pattern: list report
- live realtime feed during testimony — document view — pattern: document view
- remote deposition rooms and tech hosts — calendar — pattern: calendar
- video synced to the transcript — document view — has: `common.media.player`
- realtime connection fees by job — report — pattern: report

Models: `common.event`, `common.media`; missing *realtimeSession*, *realtimeConnection*, *videoSync*, *remoteRoom*.

### +reporterRoster
The firm's reporters, most of them contractors: certifications (CSR, RPR, RMR, CRR) by state with renewals and
continuing education credits, the notary commission some states require to swear witnesses, coverage areas and
specialties (medical, technical, realtime), pay per page and appearance fee, and page counts and turnaround. Users:
`courtReportingFirm`.
- reporter certifications by state — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- certification renewals and CE credits due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- reporters by coverage area and specialty — map — has: `universal.screen.recordMap` over `common.place.place`
- reporter pay per page and appearance — list report — has: `universal.screen.recordTotals` over `business.payment.payout`
- page counts and turnaround by reporter — analytical list — pattern: analytical list

Models: `industry.publicSector.license`, `personal.learning.certificate`, `business.payment`; missing
*reporterCertificate*, *ceCredit*, *reporterPayRate*, *contractorTaxForm* (sensitive).

### +immigrationPetitions
The case forms: each case with its beneficiary and petitioner, the forms it needs (I-130, I-485, I-765, I-129, I-140,
N-400, I-589), the filing fees, the questions answered once and reused across forms, the signed packet, receipt numbers
and case status from USCIS, biometrics and interview notices, and the decision. Users: `immigrationPractice`.
- immigration cases by stage — kanban — has: `universal.screen.recordBoard` over `industry.legal.matter.matter`
- the forms a case needs filled from one questionnaire — wizard — pattern: wizard
- filing packet with fees and signatures — checklist — pattern: checklist
- receipt numbers and USCIS case status — list report — pattern: list report
- biometrics appointments, interviews and hearings — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- approvals and denials — list report — pattern: list report

Models: `industry.legal.matter`, `industry.legal.filing`, `common.party`; missing *immigrationCase*, *beneficiary*
(sensitive), *petitionForm*, *formAnswer* (sensitive), *uscisReceipt*, *caseDecision*.

### +uscisRequests
Requests for evidence, notices of intent to deny and denials: the notice with its response deadline counted from its
date, the evidence it asks for, the response drafted and sent, and motions to reopen and appeals to the AAO or BIA with
their own deadlines. Users: `immigrationPractice`.
- RFEs and NOIDs by response deadline — worklist — pattern: worklist
- evidence asked for and gathered — checklist — pattern: checklist
- RFE response letter — document view — has: `universal.docs.letter`
- motions and appeals with filing deadlines — list report — has: `universal.screen.recordTable` over `industry.legal.filing.filing`
- response deadlines — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`

Models: `industry.legal.filing`, `common.document`; missing *rfeNotice*, *evidenceItem*, *rfeResponse*,
*immigrationAppeal*.

### +priorityDates
Waiting in line for a visa: each beneficiary's priority date, category and country of chargeability, the monthly visa
bulletin's final action and filing dates, cases that became current, age-out dates under the Child Status Protection
Act, and status expiry dates (I-94, the H-1B six-year limit, work permits) that must not lapse. Users:
`immigrationPractice`.
- priority dates by category and country — list report — pattern: list report
- visa bulletin by month — report — pattern: report
- cases that became current this month — worklist — pattern: worklist
- age-out dates for derivative children — worklist — pattern: worklist
- status and work permit expiries — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`

Models: `industry.legal.matter`; missing *priorityDate*, *visaBulletin*, *visaCategory*, *ageOutDate* (sensitive),
*statusExpiry* (sensitive).

### +immigrationDocuments
Collecting what a case needs from the client: a checklist by form (passports, birth and marriage certificates, tax
returns, police records, photos), uploads through a portal in the client's language, certified translations, documents
that expire, and the client's history of addresses, jobs and trips reused on every form. Users: `immigrationPractice`.
- document checklist by case — checklist — pattern: checklist
- client uploads — gallery — has: `common.media.uploader`
- documents awaiting review or translation — worklist — has: `universal.rule.approvalInbox`
- addresses, employment and travel history — create and edit form — pattern: create and edit form
- passports and documents that expire — calendar — pattern: calendar
- case file — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.document`, `common.party`, `common.media`; missing *immigrantDocument* (sensitive), *documentRequest*,
*personalHistory* (sensitive), *translationRequest*.

### +employerImmigration
Sponsoring workers for an employer: PERM labor certification with the prevailing wage, recruitment and the audit file,
LCAs for H-1B with their public access files, H-1B cap registrations, and each employer's sponsored workers with their
status and extension dates. Users: `immigrationPractice`.
- sponsored workers by employer with status and expiry — list report — has: `common.party.directory`
- PERM steps (prevailing wage, recruitment, filing) — gantt — has: `universal.screen.recordCalendar` over `business.workEffort.workEffort`
- recruitment ads and applicant results for PERM — list report — pattern: list report
- LCA public access files — library — has: `universal.screen.recordTable` over `common.document.document`
- H-1B cap registrations — worklist — pattern: worklist

Models: `common.party`, `business.workEffort`, `common.document`; missing *laborCertification*, *prevailingWage*,
*permRecruitment*, *lcaFiling*, *publicAccessFile*, *capRegistration*.

### +dronePilots
The remote pilots: Part 107 certificate number, recurrent training due every 24 months, the aircraft each is current on,
flight hours, assignments to jobs, and pay per job for contract pilots. Users: `droneServices`.
- remote pilots with Part 107 certificates — list report — has: `universal.screen.recordTable` over `industry.publicSector.license.license`
- recurrent training due — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- flight hours and currency by aircraft type — analytical list — pattern: analytical list
- pilot assignments to jobs — calendar — pattern: calendar
- contract pilot pay per job — list report — has: `universal.screen.recordTotals` over `business.payment.payout`

Models: `industry.publicSector.license`, `personal.learning.certificate`, `business.payment`; missing *remotePilot*,
*part107Certificate*, *pilotCurrency*.

### +flightAuthorizations
Permission to fly: LAANC authorisations in controlled airspace, DroneZone airspace requests and Part 107 waivers (over
people, over moving vehicles, beyond visual line of sight) with their conditions and expiry, TFRs and NOTAMs on the job
date, landowner and site permissions, and the insurance certificates clients ask for. Users: `droneServices`.
- airspace over a job site with TFRs and NOTAMs — map — has: `universal.composed.airspaceCheck`
- LAANC and DroneZone authorisations by job — list report — pattern: list report
- Part 107 waivers with conditions and expiry — list report — has: `universal.screen.recordTable` over `industry.publicSector.permit.permitApplication`
- landowner and site permissions — worklist — pattern: worklist
- insurance certificates for clients — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.place`, `industry.publicSector.permit`, `common.document`; missing *airspaceAuthorization*,
*part107Waiver*, *sitePermission*, *insuranceCertificate*.

### +droneFlightLogs
Every flight logged: pilot, aircraft, battery, site, takeoff and landing times, the preflight checklist, weather,
incidents and the accidents reported to the FAA within 10 days, and the aircraft and batteries with their registration,
Remote ID, cycles and maintenance. Users: `droneServices`.
- preflight checklist at the site — mobile task — pattern: mobile task
- flight log by pilot, aircraft and site — list report — pattern: list report
- aircraft with FAA registration and Remote ID — list report — has: `universal.screen.recordTable` over `common.asset.asset`
- battery cycles and aircraft maintenance — list report — has: `universal.screen.recordTable` over `common.asset.assetEvent`
- incidents and FAA accident reports — worklist — pattern: worklist

Models: `common.asset`, `common.place`; missing *flightLog*, *droneAircraft*, *droneBattery*, *preflightCheck*,
*flightIncident*.

### +droneMapping
Mapping and survey jobs: the mission plan with the area, altitude, overlap and ground sample distance, ground control
points and checkpoints with their surveyed coordinates, processing into orthomosaics, point clouds and surface models,
the accuracy report, stockpile volumes by date, and the deliverables shared with the client. Users: `droneServices`.
- mission plan over the area with altitude and overlap — map — has: `universal.composed.routeLine`
- ground control points and checkpoints — map — has: `universal.screen.recordMap` over `common.place.place`
- processing jobs by stage — kanban — pattern: kanban
- accuracy report against checkpoints — report — has: `universal.docs.report`
- stockpile volumes by date — analytical list — pattern: analytical list
- deliverables shared with the client — library — has: `universal.screen.recordTable` over `common.document.document`

Models: `common.place`, `common.media`, `common.document`; missing *missionPlan*, *groundControlPoint*, *processingJob*,
*mapDeliverable*, *stockpileVolume*.

### +droneInspections
Inspection and media jobs: roofs, towers, solar farms, bridges and wind turbines with the components to fly, photos and
thermal images tagged to each component, findings by severity, the report to the client, findings compared with the last
inspection, and real estate and media shoots delivered as galleries. Users: `droneServices`.
- inspection jobs by client and asset — list report — pattern: list report
- photos and thermal images by component — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`
- findings by severity — worklist — pattern: worklist
- inspection report to the client — document view — has: `universal.docs.report`
- findings compared with the last inspection — report — pattern: report
- real estate and media shoots delivered as galleries — gallery — pattern: gallery

Models: `common.media`, `common.asset`; missing *inspectionJob*, *inspectedComponent*, *droneFinding*, *thermalImage*.

### +patentProsecution
Patent applications from disclosure to grant: invention disclosures, provisional and nonprovisional applications, PCT
and national stage entries, the family of continuations and divisionals with their priority claims, office actions and
responses with claim amendments, information disclosure statements, examiner interviews, and allowances with the issue
fee. Users: `ipLawFirm`.
- invention disclosures from clients — worklist — pattern: worklist
- patent applications by status — list report — pattern: list report
- patent family with priority claims and continuations — hierarchy view — has: `universal.hierarchy.tree`
- office action response with claim amendments — document view — has: `universal.screen.recordDetail` over `common.document.document`
- information disclosure statements and cited references — list report — pattern: list report
- allowances and issue fees due — worklist — pattern: worklist

Models: `industry.legal.matter`, `industry.legal.filing`, `common.document`; missing *inventionDisclosure* (sensitive),
*patentApplication*, *patentFamily*, *priorityClaim*, *officeAction*, *citedReference*.

### +trademarkPortfolio
Trademark work: clearance searches, applications by class with their goods and services, office actions and publication,
oppositions, registrations with their declarations of use and renewals, Madrid filings abroad, specimens of use, and
watch notices of confusing marks. Users: `ipLawFirm`.
- marks by client, class and country — list report — pattern: list report
- clearance search results — report — pattern: report
- trademark applications by stage — kanban — pattern: kanban
- section 8 and 9 declarations and renewals — calendar — has: `universal.screen.recordCalendar` over `industry.publicSector.license.licenseRenewal`
- watch notices and oppositions — worklist — pattern: worklist
- specimens of use — gallery — has: `universal.screen.recordCards` over `common.media.mediaItem`

Models: `industry.legal.matter`, `common.media`; missing *trademarkApplication*, *trademarkRegistration*,
*goodsServicesClass*, *watchNotice*, *opposition*, *useSpecimen*.

### +ipDocketing
The IP docket: every deadline from a USPTO or foreign office paper (office action responses with extension months and
fees, statutory bars, PCT 30-month dates, appeals), entered from the notice and checked by a second docketer, reminders
to the attorney, and the docket report each client gets. Users: `ipLawFirm`.
- deadlines from an office paper with extensions — wizard — pattern: wizard
- IP docket by attorney and due date — list report — has: `industry.legal.filing.docket`
- IP deadline calendar — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- docket entries awaiting a second check — worklist — has: `universal.rule.approvalInbox`
- docket report by client — report — has: `universal.docs.report`

Models: `industry.legal.filing`; missing *ipDeadline*, *officePaper*, *extensionFee*, *docketCheck*.

### +ipAnnuities
Keeping patents alive: US maintenance fees at 3.5, 7.5 and 11.5 years with the grace period, foreign annuities by
country, the client's instruction to pay or let a right lapse, payments made through an annuity service or directly, and
the fees billed back to the client. Users: `ipLawFirm`.
- maintenance fees and annuities due — calendar — pattern: calendar
- client instructions to pay or abandon — worklist — has: `universal.rule.approvalInbox`
- fee schedule by office and entity size — create and edit form — has: `universal.quantity.rateTable`
- payments made with office receipts — list report — has: `universal.screen.recordTable` over `business.payment.payment`
- lapsed and abandoned rights — list report — pattern: list report

Models: `business.payment`, `industry.legal.filing`; missing *maintenanceFee*, *annuity*, *payInstruction*,
*officeFeeSchedule*.

### +foreignAssociates
Filing abroad through local firms: associates by country, instructions sent with their deadlines and acknowledged, the
associates' reports and invoices in foreign currency passed through to the client, and how each associate performs.
Users: `ipLawFirm`.
- foreign associates by country — list report — has: `common.party.directory`
- instructions sent and acknowledged — worklist — pattern: worklist
- associate invoices in foreign currency — list report — has: `business.invoice.invoicesList`
- associate scorecards — analytical list — has: `business.procurement.supplierScorecard`
- foreign filings by country — map — pattern: map

Models: `common.party`, `business.invoice`, `business.procurement`; missing *foreignAssociate*, *foreignInstruction*,
*associateInvoice*.

### +newsroom
The story budget, legal notices with run dates and affidavits, and ads on the page plan.
Users: localNewspaper.

Screens:
- story budget — list report — pattern: list report
- legal notices — list report — pattern: list report
- page plan — document view — has: `universal.composed.flatplan`
- subscribers — list report — pattern: list report

Models: uses `business.subscription`; missing `story`, `legalNotice`.

### +rentalHouse
Kits checked out by serial, quotes by day and week, insurance certificates and damage.
Users: cameraRentalHouse.

Screens:
- kit check-out by serial — mobile task — has: `universal.composed.assetCheckout`
- rental quote by day and week — transaction entry — pattern: transaction entry
- insurance certificates — document view — pattern: document view
- damage on return — mobile task — has: `universal.composed.conditionReport`

Models: uses `common.asset`; missing `rentalKit`, `rentalQuote`.

### +creditUnionOps
Member accounts, loan applications, share certificates, currency reports and teller drawers.
Users: creditUnion.

Screens:
- member account — object page — has: `universal.composed.customerAccount`
- loan application — wizard — pattern: wizard
- share certificates — list report — pattern: list report
- currency transaction reports — create and edit form — pattern: create and edit form
- teller drawer — transaction entry — has: `universal.composed.cashCount`

Models: uses `business.payment`, `common.compliance`; missing `shareAccount`, `loanApplication`, `currencyReport`.

### +moneyServices
Checks cashed with their fee, transfers, currency reports and customer identity.
Users: checkCasher.

Screens:
- cash a check — transaction entry — pattern: transaction entry
- money transfers — list report — pattern: list report
- currency transaction reports — create and edit form — pattern: create and edit form
- customer identity — mobile task — has: `universal.composed.idCheck`

Models: uses `business.payment`, `common.compliance`; missing `checkCashed`, `transfer`.

### +claimFiles
Inspections with photos, the estimate, the claim diary and fee bills by schedule.
Users: independentAdjuster.

Screens:
- inspection with photos — mobile task — has: `universal.composed.conditionReport`
- estimate — transaction entry — has: `universal.composed.lineItemEditor`
- claim diary — list report — pattern: list report
- fee bill by schedule — transaction entry — pattern: transaction entry

Models: uses `common.document`; missing `claimFile`, `feeBill`.

### +premiumFinanceOps
Finance agreements with the payment schedule, notices of intent to cancel and returned premiums.
Users: premiumFinance.

Screens:
- finance agreement — document view — has: `universal.composed.financeAgreement`
- notices of intent to cancel — worklist — pattern: worklist
- returned premiums — list report — pattern: list report

Models: uses `common.agreement`; missing `financeAgreement`, `cancelNotice`.

### +homeSites
Sites on the map, lot rent, submetered water billed to each site and home sales.
Users: manufacturedHomeCommunity.

Screens:
- sites on the map — map view — has: `universal.composed.slotBoard`
- lot rent — list report — pattern: list report
- submetered utility billing — transaction entry — pattern: transaction entry
- home sales — list report — pattern: list report

Models: uses `industry.realEstate.property`; missing `homeSite`, `meterReading`.

### +outdoorAds
Faces on the map with what is posted, contracts by flight, posting proof and ground lease payments.
Users: billboardCompany.

Screens:
- faces on the map — map view — has: `universal.composed.billboardMap`
- contracts by flight — list report — pattern: list report
- posting proof photos — mobile task — has: `universal.composed.visitProof`
- ground lease payments — list report — pattern: list report

Models: uses `common.asset`, `common.place`; missing `face`, `flight`, `groundLease`.

### +bedLeasing
Beds by unit, roommate matching, move-in inspections and guarantors.
Users: studentHousing.

Screens:
- beds by unit — overview — has: `universal.composed.roomGrid`
- roommate matching — worklist — pattern: worklist
- move-in inspection — mobile task — has: `universal.composed.conditionReport`
- guarantors — list report — pattern: list report

Models: uses `industry.realEstate.lease`; missing `bed`, `roommatePreference`.

### +surveys
The plat with bearings and distances, control points, deed research and elevation certificates.
Users: landSurveyor.

Screens:
- survey plat — document view — has: `universal.composed.surveyPlat`
- control points — list report — pattern: list report
- deed research — list report — pattern: list report
- elevation certificates — document view — pattern: document view

Models: uses `common.place`; missing `survey`, `controlPoint`.

### +reviewPlatform
Documents coded in review, productions, the privilege log and hosting billed by volume.
Users: ediscoveryVendor.

Screens:
- document review coding — master-detail — has: `universal.composed.docReview`
- productions — list report — pattern: list report
- privilege log — list report — pattern: list report
- hosting billed by volume — list report — pattern: list report

Models: uses `common.document`; missing `reviewDocument`, `production`.

### +calibrations
Certificates with as-found and as-left readings, the recall schedule and the standards they trace to.
Users: calibrationLab.

Screens:
- calibration certificate — document view — pattern: document view
- recall schedule — calendar — pattern: calendar
- reference standards — list report — pattern: list report

Models: uses `common.asset`; missing `calibration`, `standard`.

### +wideFormat
Print jobs ganged on a roll and media use.
Users: wideFormatPrinter.

Screens:
- jobs ganged on a roll — document view — has: `universal.composed.nestingSheet`
- media use — analytical list — pattern: analytical list

Models: uses `business.order`; missing `printJob`, `mediaRoll`.

### +stockLicensing
Assets with their model releases, licences sold and contributor royalties.
Users: stockPhotoAgency.

Screens:
- releases by asset — list report — pattern: list report
- licences sold — list report — pattern: list report
- contributor royalties — analytical list — pattern: analytical list

Models: uses `common.media`; missing `asset`, `licence`, `release`.

### +accessTv
The playout schedule, equipment checked out to producers and program submissions.
Users: cableTvProducer.

Screens:
- playout schedule — calendar — pattern: calendar
- equipment checkout — mobile task — has: `universal.composed.assetCheckout`
- program submissions — worklist — pattern: worklist

Models: uses `common.media`; missing `program`, `playout`.

### +bankOps
Deposit holds, loan pipeline and the teller's drawer.
Users: bankBranch.

Screens:
- deposit holds — worklist — pattern: worklist
- loan pipeline — kanban — pattern: kanban
- teller drawer — transaction entry — has: `universal.composed.cashCount`

Models: uses `business.payment`; missing `deposit`, `loan`, `hold`.

### +autoNotes
Notes with their payment schedule, collections and repossessions.
Users: autoLender.

Screens:
- payment schedule — list report — pattern: list report
- collections — worklist — pattern: worklist
- repossessions — list report — pattern: list report

Models: uses `business.payment`; missing `note`, `repossession`.

### +offerings
Offerings with their raise against target, investor commitments and limits.
Users: crowdfundingPortal.

Screens:
- raise against target — overview — pattern: overview
- investor limits — list report — pattern: list report
- offering documents — document view — pattern: document view

Models: uses `common.compliance`; missing `offering`, `commitment`.

### +taxSeason
Returns by stage, e-file acknowledgements and refunds advanced.
Users: taxPreparerSeasonal.

Screens:
- returns by stage — kanban — pattern: kanban
- e-file acknowledgements — list report — pattern: list report
- document checklist — checklist — pattern: checklist

Models: uses `common.document`; missing `return`, `efileAck`.

### +homeEquity
The principal limit worked out from age and value, set-asides and counselling.
Users: reverseMortgage.

Screens:
- principal limit from age and value — transaction entry — pattern: transaction entry
- counselling certificates — list report — pattern: list report
- loan pipeline — kanban — pattern: kanban

Models: uses `business.payment`; missing `loan`, `setAside`.

### +hoaOps
Violations with photos and letters, architectural requests and board votes.
Users: hoaManager.

Screens:
- violations with letters — worklist — pattern: worklist
- architectural requests — worklist — pattern: worklist
- board votes — list report — pattern: list report

Models: uses `industry.realEstate.property`; missing `violation`, `architecturalRequest`.

### +rentalTurnovers
Turnovers between stays, owner statements and occupancy taxes.
Users: shortTermRentalManager.

Screens:
- turnovers between stays — worklist — pattern: worklist
- owner statement — document view — pattern: document view
- occupancy taxes — list report — pattern: list report

Models: uses `industry.realEstate.property`; missing `turnover`, `ownerStatement`.

### +interpreting
Assignments by court and language, interpreters' certifications and vouchers.
Users: courtInterpreters, `aslInterpreting`.

Screens:
- assignments by court and language — calendar — pattern: calendar
- interpreter certifications — list report — pattern: list report
- vouchers — transaction entry — pattern: transaction entry

Models: uses `business.appointment`; missing `assignment`, `certification`.

### +patentFigures
Figures by sheet with their reference numerals.
Users: patentDraftsman.

Screens:
- sheets and reference numerals — list report — pattern: list report
- drawing review — document view — has: `universal.composed.proofPins`

Models: uses `common.document`; missing `figure`, `sheet`.

### +fieldTesting
Nuclear gauge compaction tests against the proctor, and reports.
Users: materialsTestingLab.

Screens:
- compaction tests against the proctor — transaction entry — pattern: transaction entry
- cylinder breaks — analytical list — has: `universal.composed.cylinderBreaks`
- test reports — document view — pattern: document view

Models: uses `common.document`; missing `compactionTest`, `proctor`.

### +mysteryShops
Shops assigned, the shopper's scored form and client scores by location.
Users: mysteryShopper.

Screens:
- scored shop form — mobile task — pattern: mobile task
- scores by location — analytical list — pattern: analytical list
- shops assigned — map view — has: `universal.composed.routeLine`

Models: uses `business.marketing`; missing `shop`, `score`.

### +kitchenDesign
Cabinet runs on the plan with elevations and the cabinet order.
Users: kitchenDesigner.

Screens:
- cabinet runs on the plan — document view — has: `universal.composed.cabinetPlan`
- cabinet order — transaction entry — has: `universal.composed.lineItemEditor`

Models: uses `business.pricing`; missing `cabinetRun`, `elevation`.

### +tvNewsroom
The newscast rundown and the emergency alert log.
Users: tvStation.

Screens:
- newscast rundown — list report — pattern: list report
- emergency alert log — list report — pattern: list report

Models: uses `common.media`; missing `rundown`, `alert`.

### +claimsAdmin
Claims adjudicated line by line and the explanation of benefits.
Users: benefitsTpa.

Screens:
- claim adjudication — transaction entry — pattern: transaction entry
- explanation of benefits — document view — pattern: document view

Models: uses `business.payment`; missing `claim`, `eob`.

### +screening
Screening orders by search and the adverse action notices.
Users: backgroundScreening.

Screens:
- screening order — object page — pattern: object page
- adverse action notices — worklist — pattern: worklist

Models: uses `common.compliance`; missing `order`, `adverseAction`.

### +payrollRuns
The pay register of each run before it is approved.
Users: payrollBureau.

Screens:
- pay register — list report — pattern: list report
- runs by client — calendar — pattern: calendar

Models: uses `business.payment`; missing `payRun`.

### +studyVisits
Visit windows by subject and payments due from the sponsor.
Users: clinicalResearchSite.

Screens:
- visit windows — list report — pattern: list report
- sponsor payments — analytical list — pattern: analytical list

Models: uses `industry.healthcare.patient`; missing `visit`, `payment`.

### +escrow
Money in and out of each escrow with the balance.
Users: escrowCompany.

Screens:
- escrow ledger — list report — pattern: list report
- closings — calendar — pattern: calendar

Models: uses `business.payment`; missing `escrow`, `disbursement`.

### +lossControl
The risk survey of a site with recommendations.
Users: lossControl.

Screens:
- risk survey — mobile task — pattern: mobile task
- recommendations — worklist — pattern: worklist

Models: uses `common.place`; missing `survey`, `recommendation`.

### +bonds
Bonds by principal with their penal sum and renewal.
Users: suretyAgency.

Screens:
- bonds by principal — list report — pattern: list report
- applications — worklist — pattern: worklist

Models: uses `common.agreement`; missing `bond`, `obligee`.

### +cropPolicies
The acreage report by field and crop before the deadline.
Users: cropInsuranceAgency.

Screens:
- acreage report — transaction entry — pattern: transaction entry
- claims — worklist — pattern: worklist

Models: uses `common.agreement`; missing `acreage`, `policy`.

### +denials
Denied claims by reason with appeal deadlines.
Users: medicalBilling.

Screens:
- denied claims — worklist — pattern: worklist
- aging — analytical list — pattern: analytical list

Models: uses `business.payment`; missing `claim`, `denial`.

### +adBook
Ads booked by issue and size, and the flatplan.
Users: localMagazine.

Screens:
- ads booked by issue — list report — pattern: list report
- flatplan — document view — has: `universal.composed.flatplan`

Models: uses `business.marketing`; missing `ad`, `issue`.

### +familyResearch
The family tree with sources by person.
Users: genealogist.

Screens:
- family tree — document view — has: `universal.composed.familyTree`
- sources — list report — pattern: list report

Models: uses `common.document`; missing `ancestor`, `source`.

### +envSampling
Samples with the chain of custody to the lab and site reports.
Users: environmentalConsultant.

Screens:
- chain of custody — document view — has: `universal.composed.sampleChain`
- site reports — document view — pattern: document view

Models: uses `common.document`; missing `sample`, `custody`.

### +leases
Leases with their residual values and end-of-term options.
Users: equipmentLessor.

Screens:
- residuals by lease — analytical list — pattern: analytical list
- payment schedule — list report — pattern: list report

Models: uses `common.agreement`; missing `lease`, `residual`.

### +shareRegister
The register of holders and transfers by class.
Users: transferAgent.

Screens:
- share register — list report — pattern: list report
- transfers — worklist — pattern: worklist

Models: uses `common.party`; missing `holder`, `certificate`.

### +trusts
Distributions by trust and beneficiary.
Users: trustCompany.

Screens:
- distributions — list report — pattern: list report
- trusts — list report — pattern: list report

Models: uses `business.payment`; missing `trust`, `distribution`.

### +domains
Domains by expiry with auto-renew and DNS.
Users: domainRegistrar.

Screens:
- renewals by expiry — worklist — pattern: worklist
- DNS records — list report — pattern: list report

Models: uses `common.asset`; missing `domain`, `renewal`.

### +toolLending
Tools on loan with due dates and repairs.
Users: toolLibrary.

Screens:
- tools on loan — list report — has: `universal.composed.assetCheckout`
- tool repairs — worklist — pattern: worklist

Models: uses `common.asset`; missing `tool`, `loan`.

### +craneJobs
The crane's load chart by radius and boom, and jobs booked.
Users: craneRental.

Screens:
- load chart — document view — pattern: document view
- cranes by day — calendar — has: `universal.composed.resourceDay`

Models: uses `common.asset`; missing `crane`, `chart`.

### +partyOrders
The pull sheet for the warehouse and delivery by truck.
Users: partyRental.

Screens:
- pull sheet — checklist — pattern: checklist
- deliveries — map view — has: `universal.composed.routeLine`

Models: uses `business.order`; missing `order`, `pull`.

### +locationFiles
The location library with photos and the agreement for each shoot.
Users: locationScout.

Screens:
- location library — list report — pattern: list report
- location agreement — document view — has: `universal.composed.agreementDocument`

Models: uses `common.place`; missing `location`, `agreement`.

### +postJobs
The edit decision list of a cut and timecoded notes from review.
Users: postHouse.

Screens:
- edit decision list — document view — pattern: document view
- timecode notes — list report — pattern: list report

Models: uses `common.media`; missing `edl`, `notes`.

### +catalogRights
The split sheet of each song and royalty reports by writer.
Users: musicPublisher.

Screens:
- split sheet — document view — has: `universal.composed.splitSheet`
- royalty reports — list report — pattern: list report

Models: uses `common.agreement`; missing `split`, `royalty`.

### +yearbookPages
The page ladder of a book and proof pins from the school.
Users: yearbookPublisher.

Screens:
- page ladder — document view — has: `universal.composed.ladderDiagram`
- proof pins — document view — has: `universal.composed.proofPins`

Models: uses `common.media`; missing `ladder`, `proof`.

### +towerSites
The tower elevation with each tenant's antennas and the tenant leases.
Users: towerCompany.

Screens:
- tower elevation — document view — has: `universal.composed.towerElevation`
- tenant leases — list report — pattern: list report

Models: uses `common.asset`; missing `antenna`, `lease`.

### +recoveryCases
The intake of each drive and the report of what was recovered.
Users: dataRecovery.

Screens:
- drive intake — create and edit form — has: `universal.composed.deviceIntake`
- recovery report — document view — pattern: document view

Models: uses `business.support`; missing `drive`, `recovery`.

### +servicingDesk
The yearly escrow analysis of a loan and the delinquent loans to work.
Users: mortgageServicer.

Screens:
- escrow analysis — document view — pattern: document view
- delinquent loans — worklist — pattern: worklist

Models: uses `common.agreement`; missing `escrow`, `delinquency`.

### +captiveCells
The loss development triangle and balances by cell.
Users: captiveManager.

Screens:
- loss triangle — analytical list — pattern: analytical list
- cell balances — list report — pattern: list report

Models: uses `common.agreement`; missing `loss`, `cell`.

### +adjusterClaims
The contents inventory of a loss and the sketch of the damaged rooms.
Users: publicAdjuster.

Screens:
- contents inventory — list report — pattern: list report
- damage sketch — document view — has: `universal.composed.floorSketch`

Models: uses `common.agreement`; missing `contents`, `sketch`.

### +farmLoans
The collateral inspection on the farm and the use of each operating line.
Users: farmCredit.

Screens:
- collateral inspection — mobile task — pattern: mobile task
- operating lines — analytical list — pattern: analytical list

Models: uses `common.agreement`; missing `collateral`, `line`.

### +microloans
Loans by borrower group and the repayment schedule of each.
Users: microlender.

Screens:
- group loans — list report — pattern: list report
- repayment schedule — document view — pattern: document view

Models: uses `common.agreement`; missing `group`, `repayment`.

### +leasingDeals
The stacking plan of a building by tenant and the tour book of a search.
Users: creBroker.

Screens:
- stacking plan — document view — has: `universal.composed.stackingPlan`
- tour book — document view — pattern: document view

Models: uses `industry.realEstate.property`; missing `stack`, `tour`.

### +farmLeases
Land leases by farm and the crop share settlement of each.
Users: farmlandManager.

Screens:
- land leases — list report — pattern: list report
- crop share settlement — document view — pattern: document view

Models: uses `common.agreement`; missing `lease`, `share`.

### +royaltyDecks
The division order of a well and the interest deck it pays from.
Users: mineralRights.

Screens:
- division order — document view — pattern: document view
- interest deck — list report — pattern: list report

Models: uses `common.agreement`; missing `division`, `deck`.

### +licenseDeals
Product approvals from licensees and minimum guarantees by deal.
Users: licensingAgency.

Screens:
- licensee approvals — worklist — pattern: worklist
- minimum guarantees — list report — pattern: list report

Models: uses `common.agreement`; missing `approval`, `guarantee`.

### +gigKits
The pull sheet of a show and its signal flow from stage to speakers.
Users: avRental.

Screens:
- pull sheet — list report — pattern: list report
- signal flow — document view — has: `universal.composed.signalFlow`

Models: uses `common.event`; missing `kit`, `signal`.

### +costumeFittings
Measurements for a fitting and costumes out and checked back in.
Users: costumeRental.

Screens:
- measurements — create and edit form — has: `universal.composed.bodyMeasurements`
- costume check-in — list report — pattern: list report

Models: uses `business.order`; missing `costume`, `fitting`.

### +boatRentals
Boats out, due back and ready, and the renter's signature.
Users: boatRental.

Screens:
- rental fleet board — overview — has: `universal.composed.fleetStatusBoard`
- renter signature — create and edit form — has: `universal.composed.riderSignature`

Models: uses `common.asset`; missing `boat`, `waiver`.

### +priorArt
Prior art against each claim element and documents in review.
Users: patentSearch.

Screens:
- prior art matrix — analytical list — pattern: analytical list
- document review — list report — has: `universal.composed.docReview`

Models: uses `industry.legal.filing`; missing `art`, `claim`.

### +noiseStudies
Noise contours around a site and the sound readings at each point.
Users: acousticsConsultant.

Screens:
- noise contours — map view — has: `universal.composed.noiseContours`
- sound readings — list report — pattern: list report

Models: uses `common.compliance`; missing `noise`, `reading`.

### +narrationSessions
Pickups to record by chapter and the quality check of each chapter.
Users: audiobookStudio.

Screens:
- pickup list — list report — pattern: list report
- chapter quality check — analytical list — pattern: analytical list

Models: uses `common.media`; missing `pickup`, `qc`.

### +soundSessions
Sound cues spotted by timecode.
Users: soundDesign.

Screens:
- cue spotting — list report — pattern: list report

Models: uses `common.media`; missing `cue`.

### +cardLines
Cards in a new line by review stage.
Users: cardPublisher.

Screens:
- line review — kanban — pattern: kanban

Models: uses `business.product`; missing `line`.

### +bulletinAds
Local ads placed on the bulletin's back page.
Users: bulletinPublisher.

Screens:
- ad placement — document view — has: `universal.composed.adPlacement`

Models: uses `business.marketing`; missing `ad`, `page`.

### +merchantBoarding
The merchant application and the residual splits paid each month.
Users: merchantIso.

Screens:
- merchant application — create and edit form — pattern: create and edit form
- residual splits — list report — pattern: list report

Models: uses `common.agreement`; missing `application`, `residual`.

### +invoiceFactoring
The schedule of accounts a client sells and reserve releases.
Users: factoringCompany.

Screens:
- schedule of accounts — document view — pattern: document view
- reserve releases — list report — pattern: list report

Models: uses `business.payment`; missing `schedule`, `reserve`.

### +businessListings
The seller's recast financials and buyers who signed the NDA.
Users: businessBroker.

Screens:
- seller financials — analytical list — pattern: analytical list
- NDA log — list report — pattern: list report

Models: uses `common.agreement`; missing `financials`, `nda`.

### +mgaSubmissions
Submissions to quote and the binding authority they fall under.
Users: mga.

Screens:
- submission queue — worklist — pattern: worklist
- binding authority — document view — pattern: document view

Models: uses `common.agreement`; missing `authority`, `submission`.

### +groupClaims
The experience modification of each member.
Users: compGroup.

Screens:
- experience mod — document view — pattern: document view

Models: uses `common.agreement`; missing `mod`.

### +renterSearches
A renter's tour route of properties and referral fees owed.
Users: aptLocator.

Screens:
- tour route — map view — has: `universal.composed.routeLine`
- referral fees — list report — pattern: list report

Models: uses `industry.realEstate.property`; missing `tour`, `referral`.

### +transferees
A transferee's relocation budget and home-finding tours.
Users: relocationCompany.

Screens:
- relocation budget — document view — pattern: document view
- home-finding tours — calendar — pattern: calendar

Models: uses `common.party`; missing `budget`, `tour`.

### +trailerFleet
The hitch check at pickup and trailers on the yard.
Users: trailerRental.

Screens:
- hitch check — checklist — pattern: checklist
- trailer yard — map view — has: `universal.composed.slotBoard`

Models: uses `common.asset`; missing `hitch`, `yard`.

### +scaffoldJobs
The scaffold elevation on a building and its inspection tag.
Users: scaffoldRental.

Screens:
- scaffold elevation — document view — has: `universal.composed.scaffoldElevation`
- scaffold tag — document view — pattern: document view

Models: uses `common.asset`; missing `tag`, `elevation`.

### +expertEngagements
Depositions and trials on the calendar and the exhibits of a report.
Users: expertWitness.

Screens:
- deposition calendar — calendar — pattern: calendar
- exhibit list — list report — pattern: list report

Models: uses `industry.legal.filing`; missing `deposition`, `exhibit`.

### +tracingCases
Funds traced between accounts and the schedule of loss.
Users: forensicAccountant.

Screens:
- funds tracing — document view — has: `universal.composed.fundsTracing`
- schedule of loss — document view — pattern: document view

Models: uses `industry.legal.filing`; missing `tracing`, `loss`.

### +plantingPlans
The planting plan of a site and its plant schedule.
Users: landscapeArchitect.

Screens:
- planting plan — document view — has: `universal.composed.plantingPlan`
- plant schedule — list report — pattern: list report

Models: uses `common.place`; missing `planting`, `schedule`.

### +trafficStudies
Turning movement counts at an intersection and the signal timing.
Users: trafficEngineer.

Screens:
- turning movement counts — document view — has: `universal.composed.turningCounts`
- signal timing — document view — has: `universal.composed.signalTiming`

Models: uses `common.place`; missing `count`, `timing`.

### +boreholes
Borings located on the site and the log of each.
Users: geotechLab.

Screens:
- boring plan — document view — has: `universal.composed.siteMarks`
- boring log — document view — has: `universal.composed.depthLog`

Models: uses `common.place`; missing `boring`.

### +lightingPlots
Light levels across a room and the fixtures specified.
Users: lightingDesigner.

Screens:
- photometric grid — document view — has: `universal.composed.photometricGrid`
- fixture cut sheets — list report — pattern: list report

Models: uses `common.place`; missing `photometric`, `fixture`.

### +grantPipeline
Grant deadlines on the calendar and the budget justification of a proposal.
Users: grantWriter.

Screens:
- grant calendar — calendar — pattern: calendar
- budget justification — document view — pattern: document view

Models: uses `common.document`; missing `deadline`, `budget`.

### +mapSheets
The sheet index of a series and revisions due.
Users: mapPublisher.

Screens:
- sheet index — document view — has: `universal.composed.sheetIndex`
- revisions due — list report — pattern: list report

Models: uses `common.media`; missing `sheet`, `revision`.

### +shotBoard
Shots by pipeline stage and their frame counts.
Users: animationStudio.

Screens:
- shot board — kanban — pattern: kanban

Models: uses `business.workEffort`; missing `shot`.

### +filmBookings
Theater bookings by week and the settlement of each.
Users: filmDistributor.

Screens:
- theater bookings — calendar — pattern: calendar
- settlements — list report — pattern: list report

Models: uses `common.agreement`; missing `booking`, `settle`.

### +dishInstalls
The aim of a dish with its azimuth, elevation and signal.
Users: satelliteInstaller.

Screens:
- dish aim sheet — create and edit form — pattern: create and edit form

Models: uses `business.workEffort`; missing `aim`.

### +pensionBenefits
The benefit estimate of a participant and the elections to process.
Users: pensionAdministrator.

Screens:
- benefit estimate — document view — pattern: document view
- elections — worklist — pattern: worklist

Models: uses `business.payment`; missing `benefit`, `election`.

### +constructionDraws
The draw schedule of a loan against the inspector's percent complete.
Users: hardMoneyLender.

Screens:
- draw schedule — document view — pattern: document view

Models: uses `business.payment`; missing `draw`.

### +petClaims
Pet claims to decide with their invoices.
Users: petInsurer.

Screens:
- pet claims — worklist — pattern: worklist

Models: uses `common.agreement`; missing `claim`.

### +treatyPlacements
The layers of a treaty program and the slip of each placement.
Users: reinsuranceBroker.

Screens:
- program layers — document view — has: `universal.composed.programLayers`
- placement slip — document view — pattern: document view

Models: uses `common.agreement`; missing `layer`, `slip`.

### +exchangeFiles
The 45 and 180 day deadlines of each exchange.
Users: exchangeAccommodator.

Screens:
- exchange timeline — document view — has: `universal.composed.exchangeTimeline`

Models: uses `common.agreement`; missing `deadline`.

### +formalwearParties
A wedding party's fittings and pickup.
Users: tuxedoRental.

Screens:
- party fittings — list report — pattern: list report

Models: uses `business.order`; missing `fitting`, `party`.

### +actuarialStudies
The rate indication of a study by coverage.
Users: actuarialFirm.

Screens:
- rate indication — document view — pattern: document view

Models: uses `common.document`; missing `rate`, `reserve`.

### +exhibitBuilds
The booth plan of an exhibit and the crates shipped to the show.
Users: tradeShowExhibits.

Screens:
- booth plan — document view — has: `universal.composed.boothPlan`
- crate list — list report — pattern: list report

Models: uses `business.order`; missing `booth`, `crate`.

### +mediaPitches
Pitches to reporters by status and the coverage they won.
Users: prFirm.

Screens:
- pitch tracker — kanban — pattern: kanban
- coverage report — analytical list — pattern: analytical list

Models: uses `business.marketing`; missing `pitch`, `coverage`.

### +energyAudits
The blower door result of a house and the upgrades it recommends.
Users: energyAuditor.

Screens:
- blower door result — document view — pattern: document view
- upgrade list — list report — pattern: list report

Models: uses `common.document`; missing `blower`, `upgrade`.

### +facadeSurveys
The condition of each window on a façade elevation.
Users: historicPreservation.

Screens:
- façade survey — document view — has: `universal.composed.facadeSurvey`

Models: uses `common.place`; missing `survey`.

### +beamChecks
The beam check of a member with its loads and result.
Users: structuralEngineer.

Screens:
- beam check — document view — has: `universal.composed.beamCheck`

Models: uses `common.document`; missing `beam`.

### +soundingRuns
Soundings of a channel by depth.
Users: hydrographicSurvey.

Screens:
- soundings map — map view — has: `universal.composed.siteMarks`

Models: uses `common.place`; missing `sounding`.

### +radonTests
The hourly readings of a test against the action level.
Users: radonTester.

Screens:
- radon test result — analytical list — pattern: analytical list

Models: uses `common.compliance`; missing `test`.

### +haccpPlans
The critical control points of a client's plan.
Users: foodSafetyConsultant.

Screens:
- control points — document view — pattern: document view

Models: uses `common.compliance`; missing `haccp`.

### +mediations
The agenda of a session and the terms agreed.
Users: mediationPractice.

Screens:
- session agenda — document view — pattern: document view
- terms sheet — document view — pattern: document view

Models: uses `industry.legal.filing`; missing `session`, `term`.

### +issueCalendar
Issues by send date with their pieces.
Users: newsletterPublisher.

Screens:
- issue plan — calendar — pattern: calendar

Models: uses `common.media`; missing `issue`.

### +captionJobs
Caption jobs by due time and captioner.
Users: captioningService.

Screens:
- caption queue — worklist — pattern: worklist

Models: uses `business.workEffort`; missing `job`.

### +boothBookings
Booth sessions by day with talent and client.
Users: voiceoverStudio.

Screens:
- booth sessions — calendar — pattern: calendar

Models: uses `business.appointment`; missing `booth`.

### +fontSales
Font licenses sold by family and seats.
Users: fontFoundry.

Screens:
- licenses — list report — pattern: list report

Models: uses `common.agreement`; missing `license`.

### +hostingRacks
The rack elevation with each server's load.
Users: webHosting.

Screens:
- rack elevation — document view — has: `universal.composed.serverRack`

Models: uses `common.asset`; missing `rack`.

### +fiberRollout
Splice points along the route and the drops installed.
Users: fiberBuilder.

Screens:
- splice map — map view — has: `universal.composed.spliceMap`
- drop installs — list report — pattern: list report

Models: uses `common.place`; missing `splice`, `drop`.

### +taxCases
Client cases by stage with the tax office.
Users: taxResolution.

Screens:
- case board — kanban — pattern: kanban

Models: uses `common.party`; missing `case`.

### +estatePlans
The binder of a client's plan with each document's status.
Users: estatePlanner.

Screens:
- estate binder — document view — pattern: document view

Models: uses `common.document`; missing `binder`.

### +floodCerts
The flood zone of a parcel on the map and its certificate.
Users: floodZoneDetermination.

Screens:
- flood map — map view — has: `universal.composed.siteMarks`
- flood certificate — document view — pattern: document view

Models: uses `common.document`; missing `zone`, `cert`.

### +chapterPlans
A repayment plan's payments to each class of creditor.
Users: bankruptcyFirm.

Screens:
- plan payments — document view — pattern: document view

Models: uses `industry.legal.filing`; missing `plan`.

### +parentingPlans
The parenting time schedule of a plan by week.
Users: familyLawFirm.

Screens:
- parenting calendar — calendar — pattern: calendar

Models: uses `industry.legal.filing`; missing `schedule`.

### +listingShoots
The shot list of a listing by room.
Users: realEstatePhotographer.

Screens:
- shot list — checklist — pattern: checklist

Models: uses `business.appointment`; missing `shoot`.

### +rentalUnits
Rental units by status: out, cleaning, ready and in repair.
Users: medicalEquipmentRental.

Screens:
- fleet status — overview — has: `universal.composed.fleetStatusBoard`

Models: uses `common.asset`; missing `unit`.

### +stagingJobs
Furniture out on each job and the plan of a staged room.
Users: stagingCompany.

Screens:
- job inventory — list report — pattern: list report
- room staging — document view — has: `universal.composed.roomStaging`

Models: uses `business.inventory`; missing `inventory`, `room`.

### +parcelMapping
Parcels on the map with the layers turned on.
Users: gisConsultant.

Screens:
- parcel layers — map view — has: `universal.composed.parcelLayers`

Models: uses `common.place`; missing `layer`.

### +accessSurveys
Findings of a site survey and the slope of its ramp.
Users: accessibilityConsultant.

Screens:
- findings — list report — pattern: list report
- ramp check — document view — has: `universal.composed.rampSlope`

Models: uses `common.compliance`; missing `finding`, `ramp`.

### +sprinklerDesigns
Sprinkler heads on a floor plan with their coverage.
Users: fireProtectionEngineer.

Screens:
- sprinkler layout — document view — has: `universal.composed.sprinklerLayout`

Models: uses `common.compliance`; missing `sprinkler`.

### +treeInventories
Trees on a site with their species and condition.
Users: arboristConsultant.

Screens:
- tree survey — map view — has: `universal.composed.siteMarks`

Models: uses `common.document`; missing `tree`.

### +usabilityStudies
Task success and time across a study's sessions.
Users: usabilityLab.

Screens:
- task success — analytical list — pattern: analytical list

Models: uses `common.document`; missing `task`.

### +athleteContracts
Client contracts with their terms and commission.
Users: sportsAgent.

Screens:
- client contracts — list report — pattern: list report

Models: uses `common.agreement`; missing `contract`.

### +gameProduction
The component sheet of a game and the print run by factory stage.
Users: boardGamePublisher.

Screens:
- component sheet — document view — has: `universal.composed.nestingSheet`
- print run — kanban — pattern: kanban

Models: uses `business.product`; missing `component`, `print`, `run`.

### +cueLicensing
Cues by mood and tempo and the licenses issued.
Users: musicLibrary.

Screens:
- cue browser — list report — pattern: list report
- sync licenses — list report — pattern: list report

Models: uses `common.media`; missing `cue`, `license`.

### +scanJobs
Client boxes through prep, scan and QC and the pages scanned by day.
Users: scanningBureau.

Screens:
- scan batches — kanban — pattern: kanban
- page counts — analytical list — pattern: analytical list

Models: uses `business.order`; missing `batch`, `pages`.

### +lienBook
Liens bought by parcel with rate and the redemptions by month.
Users: taxLienInvestor.

Screens:
- lien book — list report — pattern: list report
- redemptions — analytical list — pattern: analytical list

Models: uses `business.payment`; missing `lien`, `redemption`.

### +fixFlipLoans
Loans by property with loan to value and the rehab draws.
Users: fixFlipLender.

Screens:
- loan book — list report — pattern: list report
- rehab draws — list report — pattern: list report

Models: uses `common.agreement`; missing `draw`, `loan`, `to`, `value`.

### +leaseAccounts
Agreements with payments due this week.
Users: rentToOwn.

Screens:
- payments due — worklist — pattern: worklist

Models: uses `common.agreement`; missing `payment`, `pickup`.

### +storageLot
Spaces on the lot by length and the gate log.
Users: rvStorage.

Screens:
- space map — map view — has: `universal.composed.slotBoard`
- gate log — list report — pattern: list report

Models: uses `common.place`; missing `space`, `gate`.

### +bounceBookings
The weekend's deliveries by unit and the setup checklist.
Users: bounceHouseRental.

Screens:
- weekend deliveries — calendar — pattern: calendar
- setup checklist — checklist — pattern: checklist

Models: uses `business.appointment`; missing `delivery`, `setup`.

### +bikeFleet
Bikes out by size and the return check of each bike.
Users: bikeRental.

Screens:
- bikes out — overview — has: `universal.composed.fleetStatusBoard`
- return check — transaction entry — pattern: transaction entry

Models: uses `common.asset`; missing `fleet`, `return`.

### +leaseTracts
A tract with its stands and boundaries and the leases by season.
Users: huntingLeaseBroker.

Screens:
- tract map — map view — has: `universal.composed.siteMarks`
- season leases — list report — pattern: list report

Models: uses `common.place`; missing `tract`, `lease`.

### +injuryClaims
A client's treatment timeline and the medical specials.
Users: injuryPractice.

Screens:
- treatment timeline — calendar — pattern: calendar
- medical specials — list report — pattern: list report

Models: uses `common.document`; missing `treatment`, `specials`.

### +elderPlans
The asset transfer look-back of a client and the benefits checklist.
Users: elderLaw.

Screens:
- look-back — list report — pattern: list report
- benefits checklist — checklist — pattern: checklist

Models: uses `common.document`; missing `look-back`, `benefits`.

### +modelBuilds
The site base of a model at scale and the build list by part.
Users: modelMaker.

Screens:
- model base — document view — has: `universal.composed.modelSiteBase`
- model parts — list report — pattern: list report

Models: uses `business.order`; missing `scale`, `part`.

### +failureCases
The site sketch of a failure with evidence tags and the evidence log.
Users: forensicEngineer.

Screens:
- site sketch — document view — has: `universal.composed.failureSiteSketch`
- evidence log — list report — pattern: list report

Models: uses `common.document`; missing `site`, `evidence`.

### +wetlandDelineation
Sample plots and the flagged boundary on a parcel and each plot's data form.
Users: wetlandConsultant.

Screens:
- delineation map — map view — has: `universal.composed.siteMarks`
- plot data form — create and edit form — pattern: create and edit form

Models: uses `common.compliance`; missing `plot`, `boundary`.

### +surveyPits
Shovel test pits on a grid and the artifact catalog.
Users: archaeologyFirm.

Screens:
- test pit grid — map view — has: `universal.composed.testPitGrid`
- artifact catalog — list report — pattern: list report

Models: uses `common.compliance`; missing `test`, `pit`, `artifact`.

### +reservePlans
Components with life and cost and the funding plan over thirty years.
Users: reserveStudy.

Screens:
- component inventory — list report — pattern: list report
- funding plan — analytical list — pattern: analytical list

Models: uses `common.asset`; missing `component`, `funding`.

### +costSegStudies
A building's costs split by recovery class.
Users: costSegregation.

Screens:
- class split — analytical list — pattern: analytical list

Models: uses `common.asset`; missing `class`, `life`.

### +waterSamples
Samples received with chain of custody and results against limits.
Users: waterLab.

Screens:
- sample receiving — list report — pattern: list report
- results against limits — analytical list — pattern: analytical list

Models: uses `common.compliance`; missing `sample`, `analyte`.

### +houseCalls
The day's house calls on a map and the visit record.
Users: mobileVet.

Screens:
- house call route — map view — has: `universal.composed.routeLine`
- visit record — create and edit form — pattern: create and edit form

Models: uses `business.appointment`; missing `route`, `visit`.

### +cardLine
A card's fold layout with panels and the store rack reorders.
Users: greetingCardPublisher.

Screens:
- card layout — document view — has: `universal.composed.cardFoldLayout`
- rack reorders — list report — pattern: list report

Models: uses `business.product`; missing `fold`, `rack`.

### +scoreCatalog
Scores in the engraving queue and the royalties by title.
Users: sheetMusicPublisher.

Screens:
- engraving queue — kanban — pattern: kanban
- print royalties — list report — pattern: list report

Models: uses `business.product`; missing `engraving`, `royalty`.

### +foleySessions
The cue sheet of a reel and the surface pits of the stage.
Users: foleyStudio.

Screens:
- cue sheet — list report — pattern: list report
- stage pits — document view — has: `universal.composed.slotBoard`

Models: uses `business.work`; missing `cue`, `pit`.

### +castingCalls
The roles of a production and the audition slots by day.
Users: castingOffice.

Screens:
- role breakdown — list report — pattern: list report
- audition slots — calendar — pattern: calendar

Models: uses `common.party`; missing `role`, `audition`.

### +capitalCampaigns
The gift range chart of a campaign and its milestones.
Users: fundraisingConsultant.

Screens:
- gift chart — analytical list — pattern: analytical list
- campaign milestones — calendar — pattern: calendar

Models: uses `business.project`; missing `gift`, `campaign`.

### +focusSessions
The room and viewing room set up for a group and the recruit screener.
Users: focusGroupFacility.

Screens:
- room setup — document view — has: `universal.composed.focusRoomSetup`
- recruit screener — create and edit form — pattern: create and edit form

Models: uses `business.appointment`; missing `room`, `screener`.

### +valuations
The bridge from earnings to value and the comparable deals used.
Users: valuationFirm.

Screens:
- value bridge — analytical list — has: `universal.composed.valuationBridge`
- comparable deals — list report — pattern: list report

Models: uses `business.project`; missing `value`, `comparable`.

### +catalogHoldings
Earnings of each catalog held by source and the catalogs bid on.
Users: royaltyFund.

Screens:
- catalog earnings — analytical list — pattern: analytical list
- catalog bids — list report — pattern: list report

Models: uses `common.asset`; missing `catalog`, `earnings`.

### +taxResolution
Tax notices by client and due date and an installment plan worked out.
Users: enrolledAgent.

Screens:
- notice tracker — worklist — pattern: worklist
- installment plan — create and edit form — pattern: create and edit form

Models: uses `common.compliance`; missing `notice`, `installment`.

### +apostilleOrders
An order taken in and each document's route through the offices.
Users: apostilleService.

Screens:
- order intake — create and edit form — pattern: create and edit form
- document route — list report — pattern: list report

Models: uses `business.order`; missing `document`, `route`.

### +markPortfolio
The deadlines of the marks under care and a clearance search.
Users: trademarkFirm.

Screens:
- deadline docket — calendar — pattern: calendar
- mark clearance — list report — pattern: list report

Models: uses `common.compliance`; missing `mark`, `deadline`.

### +towerLeases
The rent of a ground lease by year with escalators and the sites advised.
Users: towerLeaseAdvisor.

Screens:
- rent ladder — analytical list — pattern: analytical list
- lease sites — map view — has: `universal.composed.siteMarks`

Models: uses `common.asset`; missing `rent`, `site`.

### +hangarRows
A row of T-hangars by tenant and the waitlist.
Users: hangarRental.

Screens:
- hangar row — document view — has: `universal.composed.slotBoard`
- waitlist — list report — pattern: list report

Models: uses `common.place`; missing `hangar`, `waitlist`.

### +soilTesting
Sample bags logged in and the nutrient report sent to a grower.
Users: soilLab.

Screens:
- sample intake — list report — pattern: list report
- nutrient report — document view — pattern: document view

Models: uses `business.order`; missing `nutrient`, `sample`.

### +assays
A fire assay batch by crucible and the certificate of a sample.
Users: assayOffice.

Screens:
- assay batch — transaction entry — pattern: transaction entry
- assay certificate — document view — pattern: document view

Models: uses `business.order`; missing `fire`, `assay`, `certificate`.

### +resaleWeeks
The weeks owned in each resort and a listing sheet.
Users: timeshareResale.

Screens:
- owned weeks — calendar — pattern: calendar
- listing sheet — document view — pattern: document view

Models: uses `common.asset`; missing `week`, `listing`.

### +taxAppeals
Appeals by county and hearing date and the assessment against comparables.
Users: propertyTaxConsultant.

Screens:
- appeal tracker — worklist — pattern: worklist
- assessment comparison — analytical list — pattern: analytical list

Models: uses `common.compliance`; missing `appeal`, `assessment`.

### +mappingJobs
The flight grid over a site with overlap and the deliverables per job.
Users: aerialMapping.

Screens:
- flight grid — document view — has: `universal.composed.routeLine`
- deliverables — list report — pattern: list report

Models: uses `business.project`; missing `flight`, `grid`, `deliverable`.

### +subtitleJobs
Subtitle lines by timecode with reading speed and the jobs by language.
Users: subtitleStudio.

Screens:
- subtitle timing — list report — pattern: list report
- language queue — kanban — pattern: kanban

Models: uses `business.work`; missing `timing`, `language`.

### +pollFieldwork
Completed interviews against quotas and the call center shifts.
Users: pollingFirm.

Screens:
- sample quotas — analytical list — pattern: analytical list
- call shifts — calendar — pattern: calendar

Models: uses `business.project`; missing `quota`, `shift`.

### +dubLoops
Loops by episode and character and the actors booked for them.
Users: dubbingStudio.

Screens:
- loop list — list report — pattern: list report
- actor sessions — calendar — pattern: calendar

Models: uses `business.project`; missing `loop`, `actor`.

### +probateLeads
Estates filed in counties and the heirs found for each.
Users: probateResearcher.

Screens:
- estate filings — list report — pattern: list report
- heir tree — document view — has: `universal.composed.familyTree`

Models: uses `business.project`; missing `estate`, `filing`.

### +heirSearch
Unclaimed estates, the heirs traced and their signed agreements.
Users: heirFinder.

Screens:
- heir tree — document view — has: `universal.composed.familyTree`
- agreements — list report — pattern: list report

Models: uses `business.project`; missing `heir`, `agreement`.

### +arbCases
Cases by stage with hearing dates and the written awards.
Users: arbitrator.

Screens:
- case stages — kanban — pattern: kanban
- award — document view — has: `universal.composed.agreementDocument`

Models: uses `business.project`; missing `case`, `award`.

### +mapJobs
Map jobs by client and the layers on each sheet.
Users: cartographer.

Screens:
- map sheet — map view — has: `universal.composed.parcelLayers`
- map jobs — kanban — pattern: kanban

Models: uses `business.project`; missing `map`, `layer`.

### +skipCases
Subjects to locate and the leads worked for each.
Users: skipTracer.

Screens:
- subject queue — worklist — pattern: worklist
- lead log — list report — pattern: list report

Models: uses `business.work`; missing `subject`, `lead`.

### +artAppraisals
Works appraised with comparable sales and the signed report.
Users: fineArtAppraiser.

Screens:
- comparables — analytical list — pattern: analytical list
- appraisal report — document view — has: `universal.composed.expertReport`

Models: uses `business.project`; missing `work`, `comparable`.

### +gemReports
Stones in for grading and the grading report of each.
Users: gemLab.

Screens:
- intake — worklist — pattern: worklist
- grading report — document view — has: `universal.composed.paperForm`

Models: uses `business.work`; missing `stone`, `report`.

### +docExams
Exhibits examined and the findings set out in the report.
Users: documentExaminer.

Screens:
- exhibits — list report — pattern: list report
- exam report — document view — has: `universal.composed.expertReport`

Models: uses `business.project`; missing `exhibit`, `finding`.

### +polygraphExams
Exams booked and the question sets with the results.
Users: polygraphExaminer.

Screens:
- exam bookings — calendar — pattern: calendar
- question set — create and edit form — pattern: create and edit form

Models: uses `business.appointment`; missing `exam`, `question`.

### +crashScenes
The scene diagram with vehicle paths and the speed worked out.
Users: accidentReconstruction.

Screens:
- scene diagram — document view — has: `universal.composed.crashSceneDiagram`
- speed from skid — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `scene`, `vehicle`.

### +herdPolicies
Insured animals by policy and the mortality claims.
Users: livestockInsurance.

Screens:
- insured animals — list report — pattern: list report
- mortality claims — kanban — pattern: kanban

Models: uses `common.compliance`; missing `animal`, `policy`.

### +tripPolicies
Trip policies sold and the claims by kind.
Users: travelInsurance.

Screens:
- trip quote — transaction entry — pattern: transaction entry
- claims — kanban — pattern: kanban

Models: uses `common.compliance`; missing `trip`, `claim`.

### +coinSlabs
Coins submitted by order and the grade and slab of each.
Users: coinGrader.

Screens:
- submissions — worklist — pattern: worklist
- grade entry — transaction entry — pattern: transaction entry

Models: uses `business.work`; missing `coin`, `slab`.

### +cardSlabs
Cards submitted with their subgrades and the final grade.
Users: cardGrader.

Screens:
- submissions — worklist — pattern: worklist
- subgrades — transaction entry — pattern: transaction entry

Models: uses `business.work`; missing `card`, `subgrade`.

### +fireScenes
The burn pattern on the floor plan and the samples taken.
Users: fireInvestigator.

Screens:
- burn plan — document view — has: `universal.composed.failureSiteSketch`
- evidence samples — list report — has: `universal.composed.sampleChain`

Models: uses `business.project`; missing `scene`, `sample`.

### +vesselSurveys
Vessel surveys with the findings and the value given.
Users: marineSurveyor.

Screens:
- survey findings — checklist — pattern: checklist
- survey report — document view — has: `universal.composed.expertReport`

Models: uses `common.asset`; missing `vessel`, `finding`.

### +cargoSurveys
Damaged shipments surveyed and the loss worked out.
Users: cargoSurveyor.

Screens:
- damage survey — transaction entry — has: `universal.composed.conditionReport`
- survey report — document view — has: `universal.composed.expertReport`

Models: uses `business.project`; missing `shipment`, `damage`.

### +averageCases
General average cases and each party share of the loss.
Users: averageAdjuster.

Screens:
- contribution — analytical list — pattern: analytical list
- cases — kanban — pattern: kanban

Models: uses `business.project`; missing `voyage`, `contribution`.

### +siteForecasts
Site forecasts for clients and the alerts sent.
Users: weatherForecaster.

Screens:
- site forecast — analytical list — has: `universal.composed.siteForecast`
- alerts — list report — pattern: list report

Models: uses `business.work`; missing `site`, `alert`.

### +comicIssues
The pages of each issue by stage and the release schedule.
Users: comicPublisher.

Screens:
- issue pages — document view — has: `universal.composed.flatplan`
- release schedule — calendar — pattern: calendar

Models: uses `business.project`; missing `issue`, `page`.

### +jingleSessions
Sessions booked by client and the writers' split of each jingle.
Users: jingleStudio.

Screens:
- sessions — calendar — pattern: calendar
- split sheet — document view — has: `universal.composed.splitSheet`

Models: uses `common.agreement`; missing `session`, `split`.

### +weddingFilms
The shot list for each wedding and the films moving through the edit.
Users: weddingVideographer.

Screens:
- shot list — checklist — pattern: checklist
- edit board — kanban — pattern: kanban

Models: uses `business.project`; missing `wedding`, `edit`.

### +fxCounter
Exchanges at the counter at the day's rates and large cash reports to file.
Users: currencyExchange.

Screens:
- exchange counter — register — pattern: register
- cash reports — worklist — pattern: worklist

Models: uses `common.compliance`; missing `exchange`, `rate`.

### +atmLoads
The cash load route and each machine's balance and surcharge take.
Users: atmOperator.

Screens:
- load route — map view — has: `universal.composed.routeLine`
- machine balances — analytical list — pattern: analytical list

Models: uses `common.asset`; missing `machine`, `cash`, `load`.

### +creditDisputes
Disputes by bureau and item, and the client's report with what changed.
Users: creditRepair.

Screens:
- disputes — worklist — pattern: worklist
- client report — object page — pattern: object page

Models: uses `business.customerRelationship`; missing `dispute`, `bureau`, `letter`.

### +familyHoldings
Holdings across entities and the capital calls due.
Users: familyOffice.

Screens:
- holdings — analytical list — pattern: analytical list
- capital calls — worklist — pattern: worklist

Models: uses `business.accounting`; missing `holding`, `capital`, `call`.

### +kitchenSlots
Kitchen stations booked by member across the day and each member's permits.
Users: commissaryKitchen.

Screens:
- station bookings — calendar — has: `universal.composed.resourceDay`
- member permits — worklist — pattern: worklist

Models: uses `industry.hospitality.reservation`; missing `kitchen`, `slot`, `member`.

### +studioBookings
Studio bookings and the condition of the space and gear at checkout.
Users: photoStudioRental.

Screens:
- bookings — calendar — pattern: calendar
- condition report — mobile task — has: `universal.composed.conditionReport`

Models: uses `industry.hospitality.reservation`; missing `booking`, `condition`.

### +rehearsalRooms
Rooms booked across the day and the backline rented with them.
Users: rehearsalSpace.

Screens:
- room day — calendar — has: `universal.composed.resourceDay`
- backline rentals — list report — pattern: list report

Models: uses `industry.hospitality.reservation`; missing `room`, `booking`, `backline`.

### +designReviews
Concepts marked up by the client and the projects by phase.
Users: industrialDesigner.

Screens:
- concept review — document view — has: `universal.composed.proofPins`
- projects — list report — pattern: list report

Models: uses `business.project`; missing `concept`, `review`.

### +illustrationLicences
Commissions by stage and the licences granted for each image.
Users: medicalIllustrator.

Screens:
- commissions — kanban — pattern: kanban
- image licences — list report — pattern: list report

Models: uses `common.agreement`; missing `commission`, `licence`.

### +jurorRatings
Juror ratings from the questionnaires and the mock trials scheduled.
Users: juryConsultant.

Screens:
- juror ratings — analytical list — pattern: analytical list
- mock trials — calendar — pattern: calendar

Models: uses `business.project`; missing `juror`, `rating`, `mock`, `trial`.

### +safetyAudits
The site audit walked item by item and the corrective actions owed.
Users: safetyConsultant.

Screens:
- site audit — checklist — has: `universal.composed.inspectionChecklist`
- corrective actions — worklist — pattern: worklist

Models: uses `common.compliance`; missing `site`, `audit`, `corrective`, `action`.

### +nameCandidates
Name candidates scored by the client and the trademark screens on each.
Users: namingAgency.

Screens:
- candidates — analytical list — pattern: analytical list
- trademark screens — worklist — pattern: worklist

Models: uses `business.project`; missing `name`, `candidate`, `screen`.

### +envelopeOrders
Proofs of the lettering for the customer to approve and the envelope orders.
Users: calligrapher.

Screens:
- lettering proof — document view — has: `universal.composed.proofPins`
- envelope orders — list report — pattern: list report

Models: uses `business.order`; missing `envelope`, `order`, `proof`.

### +erTriage
Patients on the triage board and each inpatient's treatment sheet.
Users: emergencyVet.

Screens:
- triage board — kanban — pattern: kanban
- treatment sheet — document view — has: `universal.composed.treatmentSheet`

Models: uses `business.customerRelationship`; missing `triage`, `treatment`, `order`.

### +puzzleQueue
Puzzles from constructor to edit to release and the papers that run them.
Users: crosswordSyndicate.

Screens:
- puzzle queue — kanban — pattern: kanban
- client papers — list report — pattern: list report

Models: uses `business.subscription`; missing `puzzle`, `client`, `paper`.

### +affiliates
Affiliate stations and the logs of the spots they ran.
Users: radioSyndicator.

Screens:
- affiliates — list report — pattern: list report
- spot logs — report — pattern: report

Models: uses `common.agreement`; missing `affiliate`, `spot`, `log`.

### +tourStops
The tour route with its stops and the scripts by stage.
Users: audioTourProducer.

Screens:
- tour route — document view — has: `universal.composed.routeLine`
- scripts — kanban — pattern: kanban

Models: uses `business.project`; missing `stop`, `script`.

### +titleLoans
Loans by vehicle and the liens to release when paid.
Users: titleLoan.

Screens:
- loans — list report — pattern: list report
- lien releases — worklist — pattern: worklist

Models: uses `common.agreement`; missing `loan`, `lien`.

### +clubHoldings
The club's holdings and each member's units.
Users: investmentClub.

Screens:
- holdings — analytical list — pattern: analytical list
- member units — list report — pattern: list report

Models: uses `business.accounting`; missing `holding`, `member`, `unit`.

### +premiumAudits
Audits due by carrier and the payroll by class code found.
Users: premiumAuditor.

Screens:
- audits — worklist — pattern: worklist
- class payroll — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `audit`, `class`, `code`.

### +pianoRentals
Pianos out on rental and the moves booked.
Users: pianoRental.

Screens:
- rentals — list report — pattern: list report
- moves — calendar — pattern: calendar

Models: uses `common.asset`; missing `piano`, `move`.

### +artPlacements
Pieces placed at each client and the rotations booked.
Users: artLeasing.

Screens:
- placements — list report — pattern: list report
- rotations — calendar — pattern: calendar

Models: uses `common.asset`; missing `piece`, `rotation`.

### +truckCampaigns
Each campaign's route through town and the campaigns booked.
Users: mobileBillboard.

Screens:
- campaign route — map view — has: `universal.composed.routeLine`
- campaigns — list report — pattern: list report

Models: uses `business.order`; missing `campaign`, `route`.

### +gearKits
Kits booked out and the condition of each kit on return.
Users: campingGearRental.

Screens:
- rentals — calendar — pattern: calendar
- return check — mobile task — has: `universal.composed.conditionReport`

Models: uses `common.asset`; missing `kit`, `return`.

### +workstations
Workstation assessments and the findings across a site.
Users: ergonomicsConsultant.

Screens:
- assessment — create and edit form — pattern: create and edit form
- findings — report — pattern: report

Models: uses `business.project`; missing `workstation`, `finding`.

### +dielines
The dieline of each box and the projects by stage.
Users: packagingDesigner.

Screens:
- dieline — document view — has: `universal.composed.boxBlank`
- projects — list report — pattern: list report

Models: uses `business.project`; missing `dieline`, `project`.

### +emissionInventory
The client's emissions by scope and source and the reduction actions.
Users: sustainabilityConsultant.

Screens:
- emissions — analytical list — pattern: analytical list
- actions — worklist — pattern: worklist

Models: uses `science.measurement`; missing `emission`, `source`, `action`.

### +exportScreens
Party screenings to clear and the product classifications.
Users: exportCompliance.

Screens:
- screenings — worklist — pattern: worklist
- classifications — list report — pattern: list report

Models: uses `common.compliance`; missing `screening`, `classification`.

### +monitorVisits
Site visits on the calendar and the findings to close.
Users: clinicalTrialMonitor.

Screens:
- site visits — calendar — pattern: calendar
- findings — worklist — pattern: worklist

Models: uses `common.compliance`; missing `site`, `visit`, `finding`.

### +keywordRanks
Each client's rankings by keyword and the work on the board.
Users: seoAgency.

Screens:
- rankings — analytical list — pattern: analytical list
- tasks — kanban — pattern: kanban

Models: uses `business.project`; missing `keyword`, `task`.

### +creatorCampaigns
Campaigns by stage and the creator roster.
Users: influencerAgency.

Screens:
- campaigns — kanban — pattern: kanban
- creators — list report — pattern: list report

Models: uses `business.project`; missing `campaign`, `creator`.

### +petSessions
Sessions booked and the proofs each client picks.
Users: petPhotographer.

Screens:
- sessions — calendar — pattern: calendar
- proof picks — document view — has: `universal.composed.proofSelection`

Models: uses `business.order`; missing `session`, `proof`.

### +streamStudies
Stream gauge readings and the studies under way.
Users: hydrologist.

Screens:
- gauge readings — analytical list — has: `universal.composed.waterReadingsChart`
- studies — list report — pattern: list report

Models: uses `science.measurement`; missing `gauge`, `study`.

### +flyerDrops
Doors in each walker's turf and the drops counted.
Users: flyerDistribution.

Screens:
- turf — map view — has: `universal.composed.turfMap`
- drops — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `route`, `drop`.

### +recordReviews
Medical records to review and the chronology of the case.
Users: legalNurseConsultant.

Screens:
- record reviews — worklist — pattern: worklist
- chronology — document view — has: `universal.composed.activityTimeline`

Models: uses `business.workEffort`; missing `record`, `event`.

### +bookAppraisals
Each appraisal and the condition noted for the book.
Users: bookAppraiser.

Screens:
- appraisal — create and edit form — pattern: create and edit form
- condition — create and edit form — pattern: create and edit form

Models: uses `common.document`; missing `appraisal`, `condition`.

### +billTracker
Bills by client and status and the meetings with offices.
Users: lobbyist.

Screens:
- bills — list report — pattern: list report
- meetings — calendar — pattern: calendar

Models: uses `common.compliance`; missing `bill`, `meeting`.

### +setBuilds
The build schedule to the load-in and the shop drawings.
Users: setBuilder.

Screens:
- schedule — document view — has: `universal.composed.ganttChart`
- shop drawings — list report — pattern: list report

Models: uses `business.project`; missing `set`, `build`, `task`.

### +masteringSessions
Sessions booked and each master by stage.
Users: masteringStudio.

Screens:
- sessions — calendar — pattern: calendar
- masters — kanban — pattern: kanban

Models: uses `business.project`; missing `session`, `master`.

### +seedPackets
Seed stock by variety and the packets checked out and returned.
Users: seedLibrary.

Screens:
- seed stock — list report — pattern: list report
- checkouts — transaction entry — pattern: transaction entry

Models: uses `business.inventory`; missing `variety`, `checkout`.

### +toyLoans
Toys by age and condition and the checkouts by member.
Users: toyLibrary.

Screens:
- toys — list report — pattern: list report
- checkouts — transaction entry — pattern: transaction entry

Models: uses `common.asset`; missing `toy`, `checkout`.

### +titleSearches
Searches ordered and the chain of instruments found.
Users: titleSearcher.

Screens:
- searches — worklist — pattern: worklist
- chain — document view — has: `universal.composed.activityTimeline`

Models: uses `common.document`; missing `search`, `instrument`.

### +rowParcels
Parcels along the project and the offers to each owner.
Users: rightOfWayAgent.

Screens:
- parcels — map view — has: `universal.composed.siteMarks`
- offers — worklist — pattern: worklist

Models: uses `common.agreement`; missing `parcel`, `offer`.

### +assetSearches
Cases open and the funds traced through accounts.
Users: assetSearch.

Screens:
- cases — worklist — pattern: worklist
- funds traced — document view — has: `universal.composed.fundsTracing`

Models: uses `business.workEffort`; missing `case`, `account`.

### +reviewBatches
Matters under way and documents coded by the reviewers.
Users: litigationSupport.

Screens:
- matters — list report — pattern: list report
- document review — document view — has: `universal.composed.docReview`

Models: uses `business.project`; missing `matter`, `document`.

### +trialExhibits
Exhibits by trial date and each proof marked by counsel.
Users: trialGraphics.

Screens:
- exhibits — kanban — pattern: kanban
- proofs — document view — has: `universal.composed.proofPins`

Models: uses `business.project`; missing `exhibit`, `proof`.

### +visaCases
Cases by stage and the history of each filing.
Users: immigrationConsultant.

Screens:
- cases — kanban — pattern: kanban
- case history — document view — has: `universal.composed.activityTimeline`

Models: uses `common.document`; missing `case`, `form`.

### +waterRightsCases
Rights by client and the signed report on each.
Users: waterRightsConsultant.

Screens:
- rights — list report — pattern: list report
- report — document view — has: `universal.composed.expertReport`

Models: uses `common.document`; missing `right`, `report`.

### +offsetProjects
Projects by stage and the credits verified by year.
Users: carbonCredits.

Screens:
- projects — kanban — pattern: kanban
- credits — analytical list — pattern: analytical list

Models: uses `business.project`; missing `project`, `verification`.

### +wetlandCredits
The bank's parcels and the credits sold to developers.
Users: wetlandBanker.

Screens:
- parcels — map view — has: `universal.composed.siteMarks`
- credit sales — list report — pattern: list report

Models: uses `common.agreement`; missing `parcel`, `credit`, `sale`.

### +ranchListings
Ranches listed with their acreage and the showings.
Users: ranchBroker.

Screens:
- listings — list report — pattern: list report
- showings — calendar — pattern: calendar

Models: uses `business.order`; missing `ranch`, `showing`.

### +patentPortfolios
Portfolios for sale and the buyers at each stage.
Users: patentBroker.

Screens:
- portfolios — list report — pattern: list report
- buyers — kanban — pattern: kanban

Models: uses `common.agreement`; missing `portfolio`, `buyer`.

### +syncCues
Briefs and pitches by stage and the licenses issued.
Users: syncLicensing.

Screens:
- pitches — kanban — pattern: kanban
- licenses — list report — pattern: list report

Models: uses `common.agreement`; missing `cue`, `license`.

### +royaltyAudits
Audits by licensee and the underpayments found.
Users: royaltyAuditor.

Screens:
- audits — worklist — pattern: worklist
- findings — report — pattern: report

Models: uses `business.accounting`; missing `audit`, `finding`.

### +seismicStations
Stations in the network and the events recorded.
Users: seismicMonitor.

Screens:
- stations — map view — pattern: map view
- events — analytical list — pattern: analytical list

Models: uses `science.measurement`; missing `station`, `event`.

### +avalancheZones
The day's forecast by zone and the field observations.
Users: avalancheForecaster.

Screens:
- forecast — document view — pattern: document view
- observations — transaction entry — pattern: transaction entry

Models: uses `science.measurement`; missing `zone`, `observation`.

### +wineLists
Each client's wine list and the tastings booked.
Users: sommelierService.

Screens:
- wine lists — list report — pattern: list report
- tastings — calendar — pattern: calendar

Models: uses `business.project`; missing `list`, `tasting`.

### +effectBuilds
The build schedule to the shoot and the effects by stage.
Users: specialEffects.

Screens:
- schedule — document view — has: `universal.composed.ganttChart`
- effects — kanban — pattern: kanban

Models: uses `business.project`; missing `effect`, `build`.

### +watercraftRentals
Each craft out, due back or fueling and the condition at return.
Users: jetSkiRental.

Screens:
- fleet — document view — has: `universal.composed.fleetStatusBoard`
- condition — document view — has: `universal.composed.conditionReport`

Models: uses `common.asset`; missing `craft`, `rental`.

### +boardRentals
Boards checked out and the lessons booked.
Users: paddleboardRental.

Screens:
- checkout — transaction entry — has: `universal.composed.assetCheckout`
- lessons — calendar — pattern: calendar

Models: uses `common.asset`; missing `board`, `rental`.

### +yachtCare
Yachts under management and the work orders on each.
Users: yachtManagement.

Screens:
- yachts — list report — pattern: list report
- work orders — kanban — pattern: kanban

Models: uses `business.workEffort`; missing `yacht`, `work`, `order`.

### +subroClaims
Claims referred by stage and the recoveries paid.
Users: subrogationFirm.

Screens:
- claims — kanban — pattern: kanban
- recoveries — list report — pattern: list report

Models: uses `business.payment`; missing `claim`, `recovery`.

### +fundCalls
Funds served and the capital calls and distributions.
Users: fundAdministrator.

Screens:
- funds — list report — pattern: list report
- calls — list report — pattern: list report

Models: uses `business.accounting`; missing `fund`, `capital`, `call`.

### +proxyVotes
Shareholder meetings and the votes tallied by day.
Users: proxySolicitor.

Screens:
- meetings — calendar — pattern: calendar
- tally — analytical list — pattern: analytical list

Models: uses `business.project`; missing `meeting`, `vote`, `tally`.

### +investorMeetings
Investors targeted and the meetings on the roadshow.
Users: investorRelations.

Screens:
- investors — kanban — pattern: kanban
- meetings — calendar — pattern: calendar

Models: uses `business.customerRelationship`; missing `investor`, `meeting`.

### +bondClosings
Issues in work and the closing documents sent for signature.
Users: bondCounsel.

Screens:
- issues — kanban — pattern: kanban
- signatures — document view — has: `universal.composed.signatureRequest`

Models: uses `common.agreement`; missing `issue`, `closing`, `document`.

### +bondSales
Issuers advised and each bond sale on its schedule.
Users: municipalAdvisor.

Screens:
- issuers — list report — pattern: list report
- schedule — document view — has: `universal.composed.ganttChart`

Models: uses `business.project`; missing `issuer`, `sale`.

### +supplyContracts
Accounts by renewal date and each supply agreement.
Users: energyBroker.

Screens:
- renewals — list report — pattern: list report
- agreement — document view — has: `universal.composed.agreementDocument`

Models: uses `common.agreement`; missing `account`, `supply`, `contract`.

### +billAudits
Accounts audited and the refunds recovered.
Users: utilityAuditor.

Screens:
- audits — worklist — pattern: worklist
- refunds — list report — pattern: list report

Models: uses `business.accounting`; missing `account`, `refund`.

### +curtailEvents
Sites enrolled and the load shed in each event.
Users: demandResponse.

Screens:
- sites — list report — pattern: list report
- events — analytical list — pattern: analytical list

Models: uses `science.measurement`; missing `site`, `event`.

### +voterFiles
States' files loaded and the campaign orders.
Users: voterDataFirm.

Screens:
- files — list report — pattern: list report
- orders — list report — pattern: list report

Models: uses `business.order`; missing `file`, `order`.

### +districtPlans
Draft plans by population deviation and the public hearings.
Users: redistrictingConsultant.

Screens:
- plans — list report — pattern: list report
- hearings — calendar — pattern: calendar

Models: uses `business.project`; missing `plan`, `hearing`.

### +prospectProfiles
Profile requests by stage and the profiles delivered.
Users: prospectResearch.

Screens:
- requests — kanban — pattern: kanban
- profiles — list report — pattern: list report

Models: uses `common.document`; missing `profile`, `request`.

### +giftAgreements
Donors by gift stage and the agreements sent for signature.
Users: plannedGiving.

Screens:
- donors — kanban — pattern: kanban
- signatures — document view — has: `universal.composed.signatureRequest`

Models: uses `common.agreement`; missing `donor`, `gift`, `agreement`.

### +freightAudits
Carrier invoices audited and the exceptions found.
Users: freightAuditor.

Screens:
- invoices — list report — pattern: list report
- exceptions — worklist — pattern: worklist

Models: uses `business.accounting`; missing `invoice`, `exception`.

### +yieldMaps
Client fields on the farm map and the prescriptions written.
Users: precisionAg.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- prescriptions — list report — pattern: list report

Models: uses `common.place`; missing `field`, `map`.

### +scoutingVisits
Client fields by crop and the scouting reports.
Users: cropConsultant.

Screens:
- fields — map view — has: `universal.composed.slotBoard`
- scouting — transaction entry — pattern: transaction entry

Models: uses `common.place`; missing `field`, `scouting`.

### +managedFarms
Farms managed with their blocks and the cash rent leases.
Users: farmManager.

Screens:
- blocks — map view — has: `universal.composed.slotBoard`
- leases — list report — pattern: list report

Models: uses `common.agreement`; missing `farm`, `lease`.

### +farmAppraisals
Parcels with their acres and values and the appraisals ordered.
Users: farmAppraiser.

Screens:
- parcels — map view — has: `universal.composed.siteMarks`
- appraisals — worklist — pattern: worklist

Models: uses `common.document`; missing `parcel`, `appraisal`.

### +horseAppraisals
Horses appraised and the signed report on each.
Users: horseAppraiser.

Screens:
- horses — list report — pattern: list report
- report — document view — has: `universal.composed.expertReport`

Models: uses `common.document`; missing `horse`, `report`.

### +tileInstalls
Fields by tile plan and the installs scheduled.
Users: tileDrainage.

Screens:
- fields — list report — pattern: list report
- installs — calendar — pattern: calendar

Models: uses `business.project`; missing `field`, `install`.

### +specimenBank
Specimens by freezer and each one traced to the studies it went to.
Users: biorepository.

Screens:
- freezers — list report — pattern: list report
- trace — document view — has: `universal.composed.lotTrace`

Models: uses `common.compliance`; missing `specimen`, `request`.

### +socAudits
Engagements by stage and the signed report for each.
Users: soc2Auditor.

Screens:
- engagements — kanban — pattern: kanban
- report — document view — has: `universal.composed.expertReport`

Models: uses `business.project`; missing `engagement`, `control`, `test`.

### +privacyAssessments
Assessments by client and the signed findings.
Users: privacyConsultant.

Screens:
- assessments — worklist — pattern: worklist
- report — document view — has: `universal.composed.expertReport`

Models: uses `business.project`; missing `client`, `assessment`.

### +codingAudits
Audits by practice and the signed report of findings.
Users: codingAudit.

Screens:
- audits — worklist — pattern: worklist
- report — document view — has: `universal.composed.expertReport`

Models: uses `business.project`; missing `audit`, `finding`.

### +archiveProjects
Collections processed by box and the finding aids.
Users: archivist.

Screens:
- boxes — list report — pattern: list report
- projects — kanban — pattern: kanban

Models: uses `business.project`; missing `collection`, `box`.

### +landBankParcels
Vacant parcels on the map by status and the sales to buyers.
Users: landBank.

Screens:
- parcels — map view — has: `universal.composed.siteMarks`
- sales — worklist — pattern: worklist

Models: uses `common.place`; missing `parcel`, `sale`.

### +redevelopmentProjects
Parcels in the district and each project's schedule.
Users: redevelopmentAgency.

Screens:
- parcels — map view — has: `universal.composed.siteMarks`
- schedule — document view — has: `universal.composed.ganttChart`

Models: uses `business.project`; missing `project`, `parcel`.

### +transferOrders
Orders by stage and the reels and tapes in each.
Users: mediaTransfer.

Screens:
- orders — kanban — pattern: kanban
- items — list report — pattern: list report

Models: uses `business.order`; missing `order`, `reel`.

### +filmRolls
Rolls received by process and the scans delivered.
Users: filmLab.

Screens:
- rolls — kanban — pattern: kanban
- scans — list report — pattern: list report

Models: uses `business.order`; missing `roll`, `scan`.

### +bleacherBoard
Each unit out, due back or in repair and the events booked.
Users: bleacherRental.

Screens:
- units — document view — has: `universal.composed.fleetStatusBoard`
- events — calendar — pattern: calendar

Models: uses `common.asset`; missing `unit`, `event`.

### +tempFenceJobs
The fence drawn on each site and the jobs by date.
Users: fencingRental.

Screens:
- layout — document view — has: `universal.composed.fenceLayout`
- jobs — calendar — pattern: calendar

Models: uses `business.order`; missing `fence`, `run`, `job`.

### +mobileStages
Each stage trailer out, due back or ready and the bookings.
Users: portableStage.

Screens:
- stages — document view — has: `universal.composed.fleetStatusBoard`
- bookings — calendar — pattern: calendar

Models: uses `common.asset`; missing `stage`, `booking`.

### +storeVisits
Store visits on each rep's route and the shelf tasks done.
Users: merchandiser.

Screens:
- route — map view — has: `universal.composed.routeLine`
- tasks — checklist — pattern: checklist

Models: uses `business.workEffort`; missing `store`, `visit`, `task`.

### +windowInstalls
Each window's design proof and the install nights.
Users: windowDresser.

Screens:
- proofs — document view — has: `universal.composed.proofPins`
- installs — calendar — pattern: calendar

Models: uses `business.project`; missing `window`, `install`.

### +autographItems
Items in review and each signed letter of opinion.
Users: autographAuthenticator.

Screens:
- items — worklist — pattern: worklist
- opinion — document view — has: `universal.composed.expertReport`

Models: uses `common.document`; missing `item`, `opinion`.

### +commissioningTests
Projects and each system's functional test report.
Users: commissioningAgent.

Screens:
- projects — list report — pattern: list report
- tests — document view — has: `universal.composed.inspectionReport`

Models: uses `business.project`; missing `system`, `test`.

### +craneInspections
Cranes by due date and each inspection report.
Users: craneInspector.

Screens:
- cranes — list report — pattern: list report
- reports — document view — has: `universal.composed.inspectionReport`

Models: uses `common.compliance`; missing `crane`, `inspection`.

### +pictureDays
Picture days by school and the packages families choose.
Users: schoolPhotographer.

Screens:
- days — calendar — pattern: calendar
- proofs — list report — has: `universal.composed.proofSelection`

Models: uses `business.order`; missing `picture`, `day`, `package`.

### +sportsGalleries
Games shot and each family's picks from the gallery.
Users: sportsPhotographer.

Screens:
- games — calendar — pattern: calendar
- galleries — list report — has: `universal.composed.proofSelection`

Models: uses `business.order`; missing `game`, `gallery`.

### +streamEvents
Events booked and the signal flow for each.
Users: livestreamService.

Screens:
- events — calendar — pattern: calendar
- signal — document view — pattern: document view

Models: uses `business.project`; missing `event`, `signal`, `flow`.

### +propRentals
The prop catalog searched by period and kind and the rentals out.
Users: propHouse.

Screens:
- catalog — list report — has: `universal.composed.facetedSearch`
- rentals — calendar — pattern: calendar

Models: uses `common.asset`; missing `prop`, `rental`.

### +iceMachineLeases
Machines on lease and the cleanings due.
Users: iceMachineLeasing.

Screens:
- machines — list report — pattern: list report
- service — calendar — has: `universal.composed.maintenanceCalendar`

Models: uses `common.asset`; missing `machine`, `service`.

### +scanProjects
Projects by stage and the scans delivered.
Users: scanning3d.

Screens:
- projects — kanban — pattern: kanban
- scans — list report — pattern: list report

Models: uses `business.project`; missing `part`, `scan`.

### +ndtJobs
Jobs by date and each inspection report.
Users: ndtInspection.

Screens:
- jobs — calendar — pattern: calendar
- reports — document view — has: `universal.composed.inspectionReport`

Models: uses `common.document`; missing `job`, `report`.

### +coatingReadings
Thickness readings by project and the signed reports.
Users: coatingInspection.

Screens:
- readings — transaction entry — pattern: transaction entry
- reports — document view — has: `universal.composed.inspectionReport`

Models: uses `common.document`; missing `project`, `reading`.

### +facadeCycles
Buildings by filing cycle and each elevation's condition.
Users: facadeInspection.

Screens:
- buildings — list report — pattern: list report
- elevation — document view — has: `universal.composed.facadeSurvey`

Models: uses `common.compliance`; missing `building`, `elevation`.

### +salesTaxFilings
Clients and each state's filings due.
Users: salesTaxConsultant.

Screens:
- clients — list report — pattern: list report
- filings — calendar — pattern: calendar

Models: uses `common.compliance`; missing `client`, `filing`.

### +creditStudies
Studies by stage and the employee time claimed.
Users: rdTaxCredit.

Screens:
- studies — kanban — pattern: kanban
- time — list report — pattern: list report

Models: uses `business.project`; missing `study`, `employee`.

### +telecomAudits
Accounts and each bill matched against the contract.
Users: telecomExpense.

Screens:
- accounts — list report — pattern: list report
- match — document view — has: `universal.composed.reconciliationMatcher`

Models: uses `business.project`; missing `account`, `bill`.

### +leaseAudits
Audits by stage and each charge matched to the lease.
Users: leaseAuditor.

Screens:
- audits — worklist — pattern: worklist
- match — document view — has: `universal.composed.reconciliationMatcher`

Models: uses `business.project`; missing `lease`, `charge`.

### +disputeQueue
Disputes by deadline and the evidence sent.
Users: chargebackService.

Screens:
- disputes — worklist — pattern: worklist
- evidence — list report — pattern: list report

Models: uses `business.workEffort`; missing `dispute`, `evidence`.

### +coordinationCases
Cases and the sessions with each family.
Users: parentingCoordinator.

Screens:
- cases — list report — pattern: list report
- sessions — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `case`, `session`.

### +planTesting
Plans and the year-end testing by stage.
Users: retirementTpa.

Screens:
- plans — list report — pattern: list report
- testing — worklist — pattern: worklist

Models: uses `common.compliance`; missing `plan`, `test`.

### +poolClaims
Member entities and the claims in work.
Users: riskPool.

Screens:
- members — list report — pattern: list report
- claims — worklist — pattern: worklist

Models: uses `business.workEffort`; missing `member`, `claim`.

### +loanFund
Applications in review and the loans out.
Users: cdfi.

Screens:
- applications — worklist — pattern: worklist
- loans — list report — pattern: list report

Models: uses `common.agreement`; missing `application`, `loan`.

### +bannerFlights
Flights booked and the wind by hour on the beach.
Users: bannerTowing.

Screens:
- flights — calendar — pattern: calendar
- forecast — document view — has: `universal.composed.siteForecast`

Models: uses `business.order`; missing `flight`, `banner`.

### +promoOrders
Orders by stage and each proof marked by the client.
Users: promoProducts.

Screens:
- orders — kanban — pattern: kanban
- proofs — document view — has: `universal.composed.proofPins`

Models: uses `business.order`; missing `order`, `proof`.

### +scaleTests
Scales due for test by month and each test record.
Users: scaleService.

Screens:
- due — calendar — pattern: calendar
- tests — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `scale`, `test`.

### +cmmReports
Parts in by stage and the inspection reports.
Users: cmmInspection.

Screens:
- parts — kanban — pattern: kanban
- reports — list report — pattern: list report

Models: uses `common.document`; missing `part`, `report`.

### +stackTests
Tests by date and the runs measured.
Users: stackTesting.

Screens:
- tests — calendar — pattern: calendar
- runs — transaction entry — pattern: transaction entry

Models: uses `common.compliance`; missing `source`, `run`.

### +herdTests
Herds on the test route and the samples run.
Users: dhiaLab.

Screens:
- herds — list report — pattern: list report
- samples — transaction entry — pattern: transaction entry

Models: uses `science.measurement`; missing `herd`, `sample`.

### +rationVisits
Herds visited and the rations written.
Users: livestockNutritionist.

Screens:
- visits — calendar — pattern: calendar
- rations — list report — pattern: list report

Models: uses `business.workEffort`; missing `herd`, `ration`.

### +envelopeReviews
Projects and each elevation's findings.
Users: buildingEnvelope.

Screens:
- projects — list report — pattern: list report
- elevation — document view — has: `universal.composed.facadeSurvey`

Models: uses `business.project`; missing `building`, `finding`.

### +roofProjects
Roofs measured and the site observations.
Users: roofConsultant.

Screens:
- roof — document view — has: `universal.composed.roofPlan`
- visits — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `roof`, `observation`.

### +amcOrders
Orders by stage and the appraisers on the panel.
Users: appraisalManagement.

Screens:
- orders — kanban — pattern: kanban
- panel — list report — pattern: list report

Models: uses `business.order`; missing `order`, `appraiser`.

### +preservationOrders
Work orders by due date and the photos sent.
Users: propertyPreservation.

Screens:
- orders — worklist — pattern: worklist
- properties — map view — pattern: map view

Models: uses `business.workEffort`; missing `property`, `work`, `order`.

### +evictionCases
Cases by stage and the hearings.
Users: evictionService.

Screens:
- cases — kanban — pattern: kanban
- hearings — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `case`, `hearing`.

### +permitTracker
Permits by stage and the review comments.
Users: permitExpediter.

Screens:
- permits — kanban — pattern: kanban
- comments — list report — pattern: list report

Models: uses `common.compliance`; missing `permit`, `comment`.

### +driverFiles
Driver files by carrier and the items due.
Users: dotCompliance.

Screens:
- files — list report — pattern: list report
- due — calendar — pattern: calendar

Models: uses `common.compliance`; missing `driver`, `file`, `item`, `due`.

### +advanceBook
Advances out and the daily remittances.
Users: mcaFunder.

Screens:
- advances — list report — pattern: list report
- remits — transaction entry — pattern: transaction entry

Models: uses `common.agreement`; missing `advance`, `remittance`.

### +settlementDeals
Deals by stage and the court approvals.
Users: settlementBuyer.

Screens:
- deals — kanban — pattern: kanban
- court — calendar — pattern: calendar

Models: uses `common.agreement`; missing `deal`, `court`, `date`.

### +fundedCases
Cases in review and the funded book.
Users: litigationFunder.

Screens:
- review — worklist — pattern: worklist
- book — list report — pattern: list report

Models: uses `common.agreement`; missing `case`, `funding`.

### +boxRentals
Boxes rented and the visit log.
Users: privateVault.

Screens:
- boxes — list report — pattern: list report
- visits — transaction entry — pattern: transaction entry

Models: uses `common.agreement`; missing `box`, `visit`.

### +screenCampaigns
Campaigns by flight and the screens.
Users: digitalSignage.

Screens:
- campaigns — calendar — pattern: calendar
- screens — list report — pattern: list report

Models: uses `business.order`; missing `screen`, `campaign`.

### +testCycles
Defects by stage and the test runs.
Users: softwareQA.

Screens:
- defects — kanban — pattern: kanban
- runs — list report — pattern: list report

Models: uses `business.project`; missing `test`, `run`, `defect`.

### +unclaimedEstates
Estates in work and their assets.
Users: publicAdministrator.

Screens:
- estates — worklist — pattern: worklist
- assets — list report — pattern: list report

Models: uses `business.workEffort`; missing `estate`, `asset`.

### +phoneInstalls
Installs by stage and the lines billed.
Users: phoneSystem.

Screens:
- installs — kanban — pattern: kanban
- lines — list report — pattern: list report

Models: uses `business.project`; missing `site`, `install`.

### +agentEntities
Entities served and each document received.
Users: registeredAgent.

Screens:
- entities — list report — pattern: list report
- documents — transaction entry — pattern: transaction entry

Models: uses `common.document`; missing `entity`, `service`, `of`, `process`.

### +cfoClients
Each client's headline figures and the month-end closes.
Users: fractionalCfo.

Screens:
- figures — document view — has: `universal.composed.dashboardGrid`
- closes — kanban — pattern: kanban

Models: uses `business.project`; missing `client`, `close`.

### +turnaroundCash
Engagements and the weekly cash forecast.
Users: turnaroundFirm.

Screens:
- engagements — list report — pattern: list report
- cash — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `engagement`, `cash`, `week`.

### +receiverships
Receiverships and the reports due to the court.
Users: receivership.

Screens:
- cases — list report — pattern: list report
- reports — calendar — pattern: calendar

Models: uses `business.project`; missing `receivership`, `report`.

### +trusteeCases
Cases by stage and the creditor meetings.
Users: bankruptcyTrustee.

Screens:
- cases — kanban — pattern: kanban
- meetings — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `case`, `meeting`.

### +judgmentBook
Judgments being worked and the payments in.
Users: judgmentRecovery.

Screens:
- judgments — worklist — pattern: worklist
- payments — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `judgment`, `payment`.

### +lienDeadlines
Notices by deadline and the projects.
Users: lienService.

Screens:
- notices — calendar — pattern: calendar
- projects — list report — pattern: list report

Models: uses `common.document`; missing `project`, `notice`.

### +marketingPlans
Growers and the sales orders working.
Users: commodityBroker.

Screens:
- growers — list report — pattern: list report
- orders — worklist — pattern: worklist

Models: uses `business.order`; missing `grower`, `order`.

### +visaPetitions
Petitions by stage and the workers on each.
Users: h2aAgent.

Screens:
- petitions — kanban — pattern: kanban
- workers — list report — pattern: list report

Models: uses `business.project`; missing `petition`, `worker`.

### +aircraftDeals
Aircraft listed and the deals by stage.
Users: aircraftBroker.

Screens:
- listings — list report — pattern: list report
- deals — kanban — pattern: kanban

Models: uses `business.order`; missing `aircraft`, `deal`.

### +crewPlacements
Placements by stage and the candidates.
Users: yachtCrew.

Screens:
- placements — kanban — pattern: kanban
- candidates — list report — pattern: list report

Models: uses `business.workEffort`; missing `placement`, `candidate`.

### +festivalScreenings
Films submitted and the screenings by day.
Users: filmFestival.

Screens:
- films — worklist — pattern: worklist
- screenings — calendar — pattern: calendar

Models: uses `business.project`; missing `film`, `screening`.

### +estateTasks
Each estate's tasks and the vendors.
Users: estateManagement.

Screens:
- tasks — kanban — pattern: kanban
- vendors — list report — pattern: list report

Models: uses `business.workEffort`; missing `estate`, `task`.

### +aerialShoots
Shoots by flight day and the image orders.
Users: aerialPhotography.

Screens:
- flights — calendar — pattern: calendar
- orders — list report — pattern: list report

Models: uses `business.order`; missing `flight`, `shoot`.

### +submissions
Submissions on the time line and the open questions.
Users: regulatoryConsultant.

Screens:
- plan — document view — has: `universal.composed.ganttChart`
- questions — worklist — pattern: worklist

Models: uses `business.project`; missing `submission`, `task`.

### +medDocs
Documents by stage and the review comments.
Users: medicalWriter.

Screens:
- docs — kanban — pattern: kanban
- comments — list report — pattern: list report

Models: uses `common.document`; missing `document`, `review`.

### +manuals
Manuals by stage and the hours.
Users: technicalWriter.

Screens:
- manuals — kanban — pattern: kanban
- hours — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `manual`, `draft`.

### +bidProposals
Bids by due date and the sections.
Users: proposalWriter.

Screens:
- bids — calendar — pattern: calendar
- sections — kanban — pattern: kanban

Models: uses `business.project`; missing `bid`, `section`.

### +resumeOrders
Orders by stage and the clients.
Users: resumeWriter.

Screens:
- orders — kanban — pattern: kanban
- clients — list report — pattern: list report

Models: uses `business.order`; missing `client`, `draft`.

### +crmProjects
Projects by stage and the hours.
Users: crmConsultancy.

Screens:
- projects — kanban — pattern: kanban
- hours — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `client`, `sprint`.

### +analyticsClients
Each client's headline figures and the projects.
Users: dataAnalyticsFirm.

Screens:
- figures — document view — has: `universal.composed.dashboardGrid`
- projects — kanban — pattern: kanban

Models: uses `business.project`; missing `client`, `report`.

### +aiPilots
Pilots by stage and the clients.
Users: aiConsultancy.

Screens:
- pilots — kanban — pattern: kanban
- clients — list report — pattern: list report

Models: uses `business.project`; missing `client`, `pilot`.

### +migrationWaves
Workloads by wave and the cutovers.
Users: cloudConsultancy.

Screens:
- workloads — kanban — pattern: kanban
- cutovers — calendar — pattern: calendar

Models: uses `business.project`; missing `workload`, `wave`.

### +backupJobs
Backup jobs by result and the clients.
Users: backupProvider.

Screens:
- jobs — worklist — pattern: worklist
- clients — list report — pattern: list report

Models: uses `business.subscription`; missing `client`, `job`.

### +pciFindings
Assessments by stage and the findings.
Users: pciAssessor.

Screens:
- assessments — kanban — pattern: kanban
- findings — list report — pattern: list report

Models: uses `common.compliance`; missing `assessment`, `finding`.

### +mediaBookings
Studio and gear bookings by day and the members.
Users: communityMediaCenter.

Screens:
- bookings — document view — has: `universal.composed.resourceDay`
- members — list report — pattern: list report

Models: uses `business.subscription`; missing `member`, `studio`.

### +arrangerCommissions
Commissions by stage and the charts.
Users: musicArranger.

Screens:
- commissions — kanban — pattern: kanban
- charts — list report — pattern: list report

Models: uses `business.order`; missing `chart`, `commission`.

### +paydayLoans
Loans due and the payments.
Users: paydayLender.

Screens:
- loans — calendar — pattern: calendar
- payments — transaction entry — pattern: transaction entry

Models: uses `common.agreement`; missing `loan`, `payment`.

### +transfers
Transfers sent and the senders.
Users: remittanceAgent.

Screens:
- transfers — transaction entry — pattern: transaction entry
- senders — list report — pattern: list report

Models: uses `business.order`; missing `transfer`, `sender`.

### +settlements
Clients' debts and the settlements by stage.
Users: debtSettlement.

Screens:
- debts — list report — pattern: list report
- settlements — kanban — pattern: kanban

Models: uses `common.agreement`; missing `client`, `settlement`.

### +auditorClaims
Claims in review and the warrants issued.
Users: countyAuditor.

Screens:
- claims — worklist — pattern: worklist
- warrants — list report — pattern: list report

Models: uses `common.document`; missing `claim`, `warrant`.

### +pbmClaims
Plans and the claims adjudicated.
Users: pharmacyBenefitManager.

Screens:
- plans — list report — pattern: list report
- claims — transaction entry — pattern: transaction entry

Models: uses `common.agreement`; missing `plan`, `claim`.

### +clashReviews
Projects and the clashes to resolve.
Users: bimConsultant.

Screens:
- projects — list report — pattern: list report
- clashes — worklist — pattern: worklist

Models: uses `business.project`; missing `model`, `clash`.

### +leadCampaigns
Campaigns and the leads delivered.
Users: leadGeneration.

Screens:
- campaigns — list report — pattern: list report
- leads — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `lead`, `campaign`.

### +setMeetings
Calls logged and the meetings set.
Users: appointmentSetting.

Screens:
- calls — transaction entry — pattern: transaction entry
- meetings — calendar — pattern: calendar

Models: uses `business.workEffort`; missing `call`, `meeting`.

### +salesWorkshops
Workshops by date and the clients.
Users: salesTraining.

Screens:
- workshops — calendar — pattern: calendar
- clients — list report — pattern: list report

Models: uses `business.order`; missing `client`, `workshop`.

### +interimPlacements
Placements by stage and the executives on the bench.
Users: interimExecutive.

Screens:
- placements — kanban — pattern: kanban
- bench — list report — pattern: list report

Models: uses `business.order`; missing `placement`, `executive`.

### +angelDeals
Companies applying by stage and the members.
Users: angelNetwork.

Screens:
- companies — kanban — pattern: kanban
- members — list report — pattern: list report

Models: uses `business.project`; missing `company`, `pitch`.

### +cohortCompanies
Applications by stage and the cohort's companies.
Users: startupAccelerator.

Screens:
- applications — kanban — pattern: kanban
- cohort — list report — pattern: list report

Models: uses `business.project`; missing `company`, `cohort`.

### +incubatorTenants
Tenant companies and the offices they hold.
Users: businessIncubator.

Screens:
- tenants — list report — pattern: list report
- offices — list report — pattern: list report

Models: uses `business.subscription`; missing `tenant`, `office`.

### +electionUnits
Counties' units and the elections supported.
Users: electionEquipmentVendor.

Screens:
- units — list report — pattern: list report
- elections — calendar — pattern: calendar

Models: uses `common.asset`; missing `county`, `unit`.

### +ballotOrders
Ballot orders by election and the proofs.
Users: ballotPrinter.

Screens:
- orders — kanban — pattern: kanban
- proofs — list report — pattern: list report

Models: uses `business.order`; missing `election`, `ballot`, `style`.

### +grantDrawdowns
Grants managed and the reports due.
Users: grantsManagement.

Screens:
- grants — list report — pattern: list report
- reports — calendar — pattern: calendar

Models: uses `common.compliance`; missing `grant`, `drawdown`.

### +dataRequests
Datasets licensed and the removal requests.
Users: dataBroker.

Screens:
- licenses — list report — pattern: list report
- requests — worklist — pattern: worklist

Models: uses `common.compliance`; missing `dataset`, `request`.

### +labelBatches
Batches by stage and the labelers' throughput.
Users: dataLabeling.

Screens:
- batches — kanban — pattern: kanban
- throughput — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `batch`, `task`.

### +moderationQueues
Queues by backlog and the decisions.
Users: contentModeration.

Screens:
- queues — worklist — pattern: worklist
- decisions — transaction entry — pattern: transaction entry

Models: uses `business.workEffort`; missing `queue`, `decision`.

### +claimChecks
Claims by stage and the rulings.
Users: factChecker.

Screens:
- claims — kanban — pattern: kanban
- rulings — list report — pattern: list report

Models: uses `business.workEffort`; missing `claim`, `check`.

### +corporateTrips
Trips by date and the travelers.
Users: corporateTravel.

Screens:
- trips — calendar — pattern: calendar
- travelers — list report — pattern: list report

Models: uses `business.order`; missing `traveler`, `trip`.

### +eorWorkers
Workers by country and the onboarding steps.
Users: employerOfRecord.

Screens:
- workers — list report — pattern: list report
- onboarding — kanban — pattern: kanban

Models: uses `common.agreement`; missing `worker`, `country`.

### +filmPermits
Permits by stage and the productions.
Users: filmCommission.

Screens:
- permits — kanban — pattern: kanban
- productions — list report — pattern: list report

Models: uses `common.compliance`; missing `production`, `permit`.

### +vfxShots
Shots by stage and the versions.
Users: vfxStudio.

Screens:
- shots — kanban — pattern: kanban
- versions — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `shot`, `version`.

### +mocapSessions
Sessions by day and the takes.
Users: motionCapture.

Screens:
- sessions — calendar — pattern: calendar
- takes — transaction entry — pattern: transaction entry

Models: uses `business.order`; missing `session`, `take`.

### +propertyClaims
Claims by stage and the owners found.
Users: unclaimedPropertyFinder.

Screens:
- claims — kanban — pattern: kanban
- owners — list report — pattern: list report

Models: uses `business.workEffort`; missing `owner`, `claim`.

### +kosherAccounts
Certified companies and the supervision visits.
Users: kosherCertifier.

Screens:
- companies — list report — pattern: list report
- visits — calendar — pattern: calendar

Models: uses `common.compliance`; missing `company`, `visit`.

### +halalAccounts
Certified companies and the audits.
Users: halalCertifier.

Screens:
- companies — list report — pattern: list report
- audits — calendar — pattern: calendar

Models: uses `common.compliance`; missing `company`, `audit`.

### +organicOperations
Operations by stage and the inspections.
Users: organicCertifier.

Screens:
- operations — kanban — pattern: kanban
- inspections — calendar — pattern: calendar

Models: uses `common.compliance`; missing `operation`, `inspection`.

### +isoAudits
Audits by date and the nonconformities.
Users: isoRegistrar.

Screens:
- audits — calendar — pattern: calendar
- findings — list report — pattern: list report

Models: uses `common.compliance`; missing `client`, `audit`.

### +factoryAudits
Audits by stage and the corrective actions.
Users: socialAuditor.

Screens:
- audits — kanban — pattern: kanban
- actions — worklist — pattern: worklist

Models: uses `common.compliance`; missing `factory`, `audit`.

### +pcaReports
Assessments by stage and each report.
Users: propertyConditionAssessment.

Screens:
- assessments — kanban — pattern: kanban
- report — document view — has: `universal.composed.inspectionReport`

Models: uses `common.document`; missing `property`, `report`.

### +zoningReports
Orders by due date and the reports.
Users: zoningReportFirm.

Screens:
- orders — calendar — pattern: calendar
- reports — list report — pattern: list report

Models: uses `common.document`; missing `property`, `report`.

### +landmanLeases
Tracts on the parcel map and the leases by stage.
Users: landman.

Screens:
- tracts — document view — has: `universal.composed.siteMarks`
- leases — kanban — pattern: kanban

Models: uses `common.agreement`; missing `tract`, `lease`.

### +siteDeals
Candidate sites by stage and the leases.
Users: siteAcquisition.

Screens:
- sites — kanban — pattern: kanban
- leases — list report — pattern: list report

Models: uses `business.project`; missing `site`, `lease`.

### +royaltyOffers
Offers by stage and the interests owned.
Users: royaltyBuyer.

Screens:
- offers — kanban — pattern: kanban
- interests — list report — pattern: list report

Models: uses `business.order`; missing `tract`, `offer`.

### +creditLetters
Letters of credit by stage and the facilities.
Users: tradeFinance.

Screens:
- letters — kanban — pattern: kanban
- facilities — list report — pattern: list report

Models: uses `common.agreement`; missing `facility`, `letter`, `of`, `credit`.

### +offshoreSprints
Projects by stage and the developers assigned.
Users: offshoreDevelopment.

Screens:
- projects — kanban — pattern: kanban
- developers — list report — pattern: list report

Models: uses `business.project`; missing `client`, `sprint`.

### +forensicCases
Cases by stage and the devices in custody.
Users: digitalForensics.

Screens:
- cases — kanban — pattern: kanban
- devices — list report — pattern: list report

Models: uses `business.workEffort`; missing `case`, `device`.

### +licenseAudits
Vendor audits by stage and the licenses held.
Users: softwareAssetManagement.

Screens:
- audits — kanban — pattern: kanban
- licenses — list report — pattern: list report

Models: uses `business.project`; missing `client`, `audit`.

### +cloudSavings
Each client's headline figures and the savings found.
Users: finopsConsultancy.

Screens:
- figures — document view — has: `universal.composed.dashboardGrid`
- savings — list report — pattern: list report

Models: uses `business.project`; missing `client`, `saving`.

### +dbaTickets
Tickets by priority and the databases watched.
Users: remoteDba.

Screens:
- tickets — worklist — pattern: worklist
- databases — list report — pattern: list report

Models: uses `business.subscription`; missing `database`, `ticket`.

### +erpProjects
Projects on the time line and the hours.
Users: erpConsultancy.

Screens:
- plan — document view — has: `universal.composed.ganttChart`
- hours — transaction entry — pattern: transaction entry

Models: uses `business.project`; missing `client`, `phase`.

### +mainframeJobs
Clients and the batch jobs failed.
Users: mainframeServices.

Screens:
- clients — list report — pattern: list report
- failed — worklist — pattern: worklist

Models: uses `business.subscription`; missing `client`, `job`.

### +itRequisitions
Requisitions by stage and the consultants on assignment.
Users: itStaffing.

Screens:
- reqs — kanban — pattern: kanban
- consultants — list report — pattern: list report

Models: uses `business.workEffort`; missing `requisition`, `consultant`.

### +studentLoanAccounts
Borrowers by status and the payments.
Users: studentLoanServicer.

Screens:
- borrowers — list report — pattern: list report
- payments — transaction entry — pattern: transaction entry

Models: uses `common.agreement`; missing `borrower`, `payment`.

### +scholarshipAwards
Applications by stage and the awards.
Users: scholarshipFoundation.

Screens:
- applications — kanban — pattern: kanban
- awards — list report — pattern: list report

Models: uses `business.project`; missing `applicant`, `award`.

### +smsVolume
Accounts by plan, and the messages sent each day.
Users: smsGateway.

Screens:
- accounts — list report — has: `universal.screen.recordTable` over `business.subscription.subscription`
- volume — analytical list — has: `universal.screen.recordChart` over `business.subscription.usageRecord`

Models: uses `business.subscription`; missing `sender`, `id`, `message`, `volume`.

### +cusoServices
Member credit unions, and the services each takes.
Users: creditUnionCuso.

Screens:
- members — list report — has: `universal.screen.recordTable` over `common.party.party`
- services — list report — has: `universal.screen.recordTable` over `common.agreement.agreement`

Models: uses `common.party`, `common.agreement`; missing `member`, `credit`, `union`, `service`.

### +trusteeSales
Files by sale date, and the notices posted.
Users: deedOfTrustTrustee.

Screens:
- sales — calendar — has: `universal.screen.recordCalendar` over `industry.legal.filing.courtDeadline`
- files — list report — has: `universal.screen.recordTable` over `industry.legal.matter.matter`

Models: uses `industry.legal.filing`, `industry.legal.matter`; missing `notice`, `sale`, `date`.

### +tpaClaims
Claims by adjuster, and the payments and reserves.
Users: claimsTpa.

Screens:
- claims — kanban — has: `universal.screen.recordBoard` over `industry.insurance.claim.claim`
- payments — list report — has: `universal.screen.recordTable` over `industry.insurance.claim.claimTransaction`

Models: uses `industry.insurance.claim`; missing `reserve`, `payment`.

### +adverseEvents
Adverse event cases by due date, and the reports filed.
Users: pharmacovigilance.

Screens:
- cases — kanban — pattern: kanban
- reports — list report — has: `universal.screen.recordTable` over `common.document.document`

Models: uses `common.document`; missing `adverse`, `event`, `case`, `report`.

### +gmpAudits
Audits booked, and the findings open at each site.
Users: gmpAuditor.

Screens:
- audits — calendar — has: `universal.screen.recordCalendar` over `common.event.event`
- findings — list report — has: `universal.composed.inspectionChecklist`

Models: uses `common.event`; missing `audit`, `finding`.

### +forecastReports
Clients' forecasts, and the reports on past weather.
Users: consultingMeteorologist.

Screens:
- forecasts — calendar — pattern: calendar
- reports — list report — has: `universal.screen.recordTable` over `common.document.document`

Models: uses `common.document`; missing `forecast`, `weather`, `report`.

## Notes
- A notary and loan signing agency (2026-12-13), new row `notarySigningAgency`, keeps commissions, bonds and seals in
  `+notaryCommissions`, records each notarial act in `+notaryJournal`, takes signing orders from title companies in
  `+loanSignings`, runs remote online notarization in `+remoteNotarization`, and pays and scores its notaries in
  `+signingAgents`. `titleCompany` names notaries, but only as one notary journal screen in `+closings`; a signing
  agency is not a title company.
- A court reporting firm (2026-12-13), new row `courtReportingFirm` (561492 placed in this file), books jobs in
  `+depositionScheduling`, produces and bills certified transcripts in `+transcriptProduction`, handles exhibits in
  `+depositionExhibits`, streams realtime and remote depositions in `+realtimeFeeds`, and keeps its reporters'
  certifications and pay in `+reporterRoster`.
- An immigration practice (2026-12-13), new row `immigrationPractice`, reuses `+matters`, `+trust` and
  `+firmCompliance`, since `lawFirm`'s docket counts court deadlines but not USCIS forms, receipts or RFEs; it files
  case forms in `+immigrationPetitions`, answers RFEs and appeals in `+uscisRequests`, tracks the visa bulletin and
  expiries in `+priorityDates`, collects client documents in `+immigrationDocuments`, and runs PERM, LCAs and the H-1B
  cap in `+employerImmigration`.
- A drone services company (2026-12-13), new row `droneServices`, keeps Part 107 pilots in `+dronePilots`, airspace
  authorisations and waivers in `+flightAuthorizations`, flights, aircraft and accident reports in `+droneFlightLogs`,
  mapping deliverables in `+droneMapping`, and inspection and media jobs in `+droneInspections`. `customAgServices`'
  `+aerialApplication` covers Part 137 spraying, not this work.
- A patent and trademark firm (2026-12-13), new row `ipLawFirm`, reuses `+matters`, `+trust` and `+firmCompliance`,
  since `lawFirm` has no office action docketing or maintenance fees; it prosecutes patents in `+patentProsecution`,
  marks in `+trademarkPortfolio`, dockets office papers in `+ipDocketing`, pays maintenance fees and annuities in
  `+ipAnnuities`, and instructs local firms abroad in `+foreignAssociates`.
- A translation and interpreting agency (2026-12-13) gets no new row: `translationAgency` (541930) already exists.
- A home warranty company (2026-12-13), new row `homeWarrantyCompany`, sells plans and renewals in `+warrantyPlans`,
  takes service requests for a fee and decides repair, replace or cash in `+warrantyClaims`, runs its contractor
  network in `+warrantyContractors`, keeps its state registrations, reserve and form filings in `+warrantyLicensing`,
  and sets reserves with the actuary in `+lossReserves`.
- A podcast network (2026-12-13), new row `podcastNetwork`, makes and clears shows in `+production`,
  `+postProduction` and `+mediaClearances`, sells avails and host reads in `+podcastAdInventory`, measures downloads
  and reports delivery in `+podcastAudience`, pays hosts under show deals in `+hostDeals`, and runs feeds, premium
  subscribers and cross-promotion in `+podcastFeeds`.
- A software or SaaS company (2026-12-13) bills seats and metered use, converts trials, runs dunning and tracks MRR
  movements and churn in `+saasBilling`; no separate SaaS startup row, since `softwareCompany` covers it. A newsletter
  or digital media subscription business has no row of its own: `publisher` covers newsletters, subscriptions and
  paywall access.
- A pawn shop (2026-12-13) sells forfeits online in SHOP and `+channelListings`, counts its cash in `+cashierShifts`,
  keeps its licence duties for firearms in `+fflCompliance` and its BSA program in `+amlMonitoring`, buys scrap gold
  in `+goldBuying`, and keeps its state lending licence, rate caps and MLA checks in `+pawnCompliance`.
- A credit union or community lender (2026-12-13) takes PEOPLE, runs BSA and OFAC in `+amlMonitoring`, reports loans
  to the bureaus in `+creditReporting`, keeps members' shares, certificates and dividends in `+shareAccounts`, and
  keeps its call report, exams and board minutes in `+creditUnionCompliance`.
- A holding company (2026-12-13) keeps its entities in good standing in `+entityGovernance` and runs cash,
  intercompany loans, guarantees and covenants in `+groupTreasury`.
- A regional carrier (2026-12-13) takes PEOPLE, builds fibre in `+fiberBuild`, files with the FCC in
  `+broadbandCompliance`, and bills and pays other carriers in `+carrierAccessBilling`. Its row already listed
  `+network`; it is now on that app's Users line.
- A marketing agency (2026-12-13) runs proof rounds in `+designProofs`, licenses stock, music and talent in
  `+creativeLicences`, rebills costs in `+billableExpenses`, buys and bills media in `+mediaBuying`, and runs PR in
  `+pressRelations`.
- A web agency (2026-12-13) runs proof rounds in `+designProofs`, licenses fonts and stock in `+creativeLicences`,
  looks after live sites on care plans in `+siteCare`, and launches sites in `+siteLaunches`.
- A video game studio (2026-12-13), new row `gameStudio`, builds in `+engineering`, licenses fonts, music and stock in
  `+creativeLicences`, runs publisher deals and milestones in `+gameMilestones`, submits builds to the platforms with
  age ratings in `+gameCertification`, runs playtests, bug triage and localisation in `+gamePlaytests`, and runs events,
  offers and moderation in `+gameLiveOps`.
- A record label and music publisher (2026-12-13), new row `recordLabel`, keeps masters, songs, splits and registrations
  in `+musicCatalog`, plans releases and pressings in `+musicReleases`, signs artists and writers with advances in
  `+artistDeals`, imports income and pays royalties in `+musicRoyalties`, and licenses sync uses in `+syncLicensing`. A
  recording studio was not added: `mediaProducer` already covers 512240.
- A private equity or venture capital fund manager (2026-12-13), new row `fundManager`, onboards LPs in
  `+fundInvestors`, calls capital and runs the waterfall in `+capitalCalls`, sources and closes deals in
  `+dealPipeline`, tracks portfolio KPIs and marks in `+portfolioMonitoring`, reports to LPs with K-1s in
  `+fundReporting`, keeps Form ADV and the code of ethics in `+adviserCompliance`, and runs fund and SPV entities in
  `+consolidation`.
- A payment processor or money transmitter (2026-12-13), new row `paymentsCompany`, underwrites merchants in
  `+merchantUnderwriting`, settles and reconciles in `+settlementRecon`, works chargebacks and ACH returns in
  `+paymentDisputes`, runs BSA/AML in `+amlMonitoring`, keeps state licences and bonds in `+transmitterLicensing`, pays
  agent residuals in `+merchantResiduals`, and runs API keys and DPAs in `+accountAdmin`.
- A small insurance carrier (2026-12-13), new row `insuranceCarrier`, rates and issues its own policies in
  `+carrierUnderwriting`, adjusts claims in `+claimsAdjusting`, sets case reserves and IBNR in `+lossReserves`, cedes
  risk in `+reinsurance`, appoints and pays agencies in `+agencyAppointments`, and files statutory statements and rates
  in `+statutoryFilings`. Large carriers stay out of scope.
- A cybersecurity firm (2026-12-13), new row `cybersecurityFirm`, sells work in `+engagements`, runs penetration tests
  in `+penTests`, handles breaches under retainer in `+incidentResponse`, prepares clients for SOC 2, HIPAA, PCI and
  CMMC in `+securityReadiness`, keeps analyst certifications and on-call in `+securityAnalysts`, and shares
  `+mspSecurity` and `+socControls` with the MSP.
- An environmental consulting firm (2026-12-13), new row `environmentalConsultancy`, sells work in `+engagements`, runs
  Phase I and II assessments in `+siteAssessments`, samples and compares results to screening levels in
  `+fieldSampling`, keeps clients' permits and reports in `+clientEnvPermits`, and oversees cleanups to closure in
  `+remediationProjects`.
- A market research firm (2026-12-13), new row `marketResearchFirm`, sells work in `+engagements`, fields surveys in
  `+surveyProjects`, recruits and pays panelists in `+researchPanel`, runs focus groups and interviews in
  `+focusGroups`, and delivers toplines, decks and data in `+researchDeliverables`.
- A real estate appraisal firm (2026-12-13), new row `appraisalFirm`, takes AMC and lender orders in `+appraisalOrders`,
  inspects and sketches in `+appraisalInspections`, picks and adjusts comparables in `+appraisalComps`, and keeps
  licences, CE and USPAP workfiles in `+appraiserCompliance`.
- A commercial real estate developer (2026-12-13), new row `realEstateDeveloper`, pursues and entitles sites in
  `+devSites`, models projects in `+devProforma`, raises equity and draws the construction loan in `+devCapital`,
  approves the contractor's pay applications and change orders in `+devConstruction`, pre-leases in `+devPreleasing`,
  then runs stabilised leases in `+commercialLeasing` and project entities in `+consolidation`. `landDeveloper` covers
  only finished lots.
- Not added as new rows (2026-12-13): a recording studio (`mediaProducer`), a land surveying firm (`engineeringFirm`),
  and a public relations firm (`marketingAgency`) already have rows.
- A financial adviser (2026-12-13) onboards clients, delivers Form CRS and ADV and reviews them yearly in
  `+adviserOnboarding`, runs its compliance program (ADV filings, code of ethics, personal trading, marketing review) in
  `+adviserCompliance`, and gains PEOPLE and BOOK.
- A mortgage broker (2026-12-13) keeps lender approvals, rate sheets, scenario pricing and broker fees at funding in
  `+lenderPanel`, keeps NMLS licences, CE, the call report, HMDA and file audits in `+mortgageCompliance`, and gains
  PEOPLE.
- A data center host (2026-12-13) watches power, cooling and generator tests in `+facilityCapacity`, runs managed
  servers, IP blocks and backups in `+serverFleet`, keeps SOC 2 controls and evidence in `+socControls`, and gains
  PEOPLE and DOCS.
- A media producer (2026-12-13) budgets and reports costs in `+productionBudget`, hires and pays crew and talent in
  `+crewDeals`, clears music, footage and locations in `+mediaClearances`, delivers the edit in `+postProduction`, and
  gains BUY and ASSET (gear).
- A publisher (2026-12-13) fulfils print and digital subscriptions in `+subscriberFulfilment`, sells and places ads in
  `+publicationAds`, runs a book list with print runs and royalties in `+bookTitles`, and gains BUY and INV.
- An internet service provider (2026-12-13) builds fiber with pole attachments and splice records in `+fiberBuild`,
  files the BDC, broadband labels, USF and grant reports in `+broadbandCompliance`, and gains PEOPLE, MAIL and WORK.
- A radio station (2026-12-13) logs programs and music and reports royalties in `+programLog`, keeps EAS, issues lists,
  the political file and tower checks in `+stationCompliance`, runs contests and remotes in `+stationPromotions`, and
  gains MAIL.
- A freelance designer (2026-12-13) runs proof rounds with the client in `+designProofs`, keeps fonts, stock and usage
  granted in `+creativeLicences`, rebills expenses in `+billableExpenses`, and gains MAIL and MKT.
- A management consultancy (2026-12-13) wins work in `+consultingPursuits`, rebills expenses in `+billableExpenses`,
  keeps interviews, surveys, findings and its knowledge base in `+consultingResearch`, and gains MKT.
- A home inspector (2026-12-13) sells radon, mold, sewer scope and WDI tests in `+ancillaryTests`, works with referring
  agents and builds repair requests in `+agentReferrals`, keeps licences, report review and pay per inspection in
  `+inspectorTeam`, and gains PEOPLE and MKT.
- An IT services MSP (2026-12-13) renews licences and support contracts in `+renewals` (sector 42), patches and backs up
  devices in `+rmmPatching`, sells security services in `+mspSecurity`, holds quarterly reviews in `+clientRoadmaps`,
  and keeps SOC 2 controls in `+socControls`.
- A photo studio (2026-12-13) plans sessions and payment schedules in `+sessionPlanning`, culls and edits in
  `+photoEditing`, fulfils prints in `+printLab`, shoots school and sports picture days in `+volumePhotos`, licenses
  image usage in `+creativeLicences`, and gains PEOPLE, MAIL and WORK.
- A translation agency (2026-12-13) recruits, rates and pays linguists in `+linguistVendors`, certifies and apostilles
  in `+certifiedTranslations`, runs interpreting sessions in `+interpretingOps`, serves clients in `+translationPortal`,
  and gains MAIL.
- A coworking space (2026-12-13) keeps members, credits, guests and events in `+coworkingMembers`, runs mail and virtual
  office addresses with Form 1583 in `+virtualOffice`, and gains MAIL, MKT and PEOPLE.
- An equipment rental (2026-12-13) bills cycles, waivers, fees and deposits in `+rentalBilling`, services the fleet by
  hour meter in `+rentalFleetService`, runs party and tent rentals in `+partyRentals`, and gains PEOPLE and BUY.
- A franchisor (2026-12-13) sells franchises with FDD receipts and state registrations in `+franchiseSales`, keeps the
  manual and training in `+franchiseTraining`, follows unit sales, audits, supplier rebates and the ad fund in
  `+unitPerformance`, and gains MKT and WORK.
- A self-storage facility (2026-12-13) sets street rates and tenant rate increases in `+storagePricing`, sells
  protection plans and handles claims in `+storageProtection`, walks the property in `+storageWalkthrough`, and gains
  PEOPLE, MKT, MAIL and INV (locks and boxes).
- A vacation rental host (2026-12-13) serves the owners it manages for in `+owners`, runs turnovers, damage and cleaner
  pay in `+strTurnovers`, messages guests and sets door codes in `+guestMessaging`, keeps permits, tax returns and
  safety checks in `+strCompliance`, and gains PEOPLE and INV.
- A car rental (2026-12-13) runs the counter with driver checks and waivers in `+vehicleRentalDesk`, bills fuel, tolls,
  damage and deposits in `+rentalBilling`, services, registers and disposes of vehicles in `+rentalFleetService`, and
  gains PEOPLE, MKT and BUY.
- A veterinary clinic (2026-12-13) charts, certifies and bills the visit in `+vetChart`, prescribes and keeps the DEA
  records in `+vetPharmacy`, keeps patients and surgeries in `+vetHospital`, orders and reads tests in
  `+vetDiagnostics`, sells wellness plans in SUBS through `+petPortal`, boards and grooms in `+petCare`, and
  refers and arranges aftercare in `+vetReferrals`.
- An insurance agency (2026-12-13) keeps its carriers and appointments in `+carriers`, quotes, applies and binds in
  `+quoting`, services policies and claims in `+policyService`, bills, remits and pays producers in
  `+agencyBilling`, remarkets and rounds accounts in `+retention`, and keeps CE, E&O and privacy records in
  `+agencyCompliance`.
- An accounting firm (2026-12-13) keeps clients' books in `+clientBooks`, tracks returns, extensions and notices in
  `+taxReturns`, runs client payroll in `+clientPayroll` (the bookkeeping firm), audits in `+audit` (the CPA firm),
  keeps CPE, the WISP and 7216 consents in `+accountingCompliance`, bills work in progress in `+practice`, and
  serves clients in `+clientPortal`; the bookkeeping firm gains PEOPLE as an `office` business.
- A property management company (2026-12-13) markets and shows vacant units, renews leases and keeps the deposit
  ledger in `+leasing`, collects rent through `+tenantPortal` and `+rentCollection`, runs preventive work, unit
  turns and vendor compliance in `+propertyMaintenance`, reconciles CAM in `+commercialLeasing`, accounts to owners
  in `+owners`, and keeps registrations and Section 8 in `+rentalCompliance`.
- A real estate brokerage (2026-12-13) lists in `+listings` (agreement, MLS input, CMA, open houses), runs each deal
  in `+transactions` with contingency dates and the broker's file review, signs buyer agreements in `+buyerAgency`,
  pays agents through commission plans and CDAs in `+agentAccounting`, routes leads in `+leadRouting`, and keeps
  recruiting, licences, CE and dues in `+agentRoster`; earnest money stays in `+trust`.
- A law firm (2026-12-13) opens matters through intake, a conflict clearance and a signed engagement letter in
  `+matters`, bills costs, rates, fee arrangements and write-downs there, and pays invoices from trust. `+trust`
  holds the Rule 1.15 records; `+litigation` the case work, `+injuryCases` contingency settlements, and
  `+firmCompliance` bar admissions, CLE and ethical walls. It is an `office` business with PEOPLE.
- A software company (2026-12-12) builds its product in `+engineering` (backlog, sprints, bugs linked to cases),
  runs its hosted accounts and privacy work in `+accountAdmin`, and reads recurring revenue, cohorts and deferred
  revenue in SUBS; as an `office` business it has no shift roster or time clock.
- Counts are employer establishments; most solo practitioners (freelance designers, photographers, consultants,
  landlords, notaries, bookkeepers) are nonemployers and do not appear. Census Nonemployer Statistics would add them;
  not read here.
- Codes: CBP 2023 still uses NAICS 2017. In NAICS 2022, software publishers moved to 513210, newspaper, periodical and
  book publishers to 513110–513130, internet publishing and podcasting to 516210, and wired, wireless and other telecom
  to 517111, 517112 and 517810 (unverified for each, from the code lists, not checked against the concordance).
- Placed here but owned elsewhere: `vetClinic` (NAICS 541940) runs like the doctor's office of sector 62 and reuses
  `industry.healthcare` through lenses; the sector 62 catalog should share BOOK, LOG and the chart screens with it.
  `vacationRentalHost` is 531110 when the owner rents their own property and 721199 when it runs as lodging; `+stays`
  overlaps the hospitality apps of sector 72. `photoStudio` overlaps 812921 (photofinishing, sector 81).
- Folded in rather than listed: claims adjusting (524291, 4,934) into `insuranceAgency` (`industry.insurance.claim`
  screens); payroll services (541214) into `bookkeepingTaxFirm`; notaries (541120) into `titleCompany` (count not
  found); surveying (541370) into `engineeringFirm`; landscape architecture (541320) into `architectureFirm`; PR and
  marketing consulting into `marketingAgency`; R&D labs (541715) into `testingLab`; community
  association (HOA) management into `propertyManager` at enterprise scale; consumer lending (522291) into `communityLender`.
- Left out: commercial banks (522110, 82,989), securities brokerage (523120, 21,990) and insurance carriers (5241):
  core systems, FINRA and state insurance department rules a canned business cannot meet; market research (541910) and
  all other professional services (541990, 24,892) as too varied.
- The financial adviser business carries records only. It must never gain recommendation, rebalancing, trading or
  model-portfolio features; the agent explains it is not a licensed adviser when asked for advice.
- CPNI: the FCC's CPNI certification applies to telecommunications carriers and interconnected VoIP; a 2016 Enforcement
  Bureau advisory says the rules do not apply to broadband internet access, so a broadband-only ISP is P1 and one that
  sells voice adds CPNI records (on an FCC advisory and secondary commentary, not the current CFR text).
- Shared missing models across this catalog, for the merge: *`business.accounting.trustLedger`* (`+trust`: law, title,
  property, brokerage); *`common.compliance`* credential (licences in nearly every business here: producer, NMLS, bar,
  CPA, PE, architect, broker, notary, DEA registration); *`common.consent`* (IRC 7216, talent and model releases,
  marketing opt-in); a proposal or salesQuote (every `+engagements` user, `+translationJobs`, `+rentals`); a commission
  plan and split (brokerage, insurance, mortgage), matching *`business.payroll.commissionPlan`* of businesses.md;
  loanApplication (broker and lender); vehicle (car rental and auto repair); *`business.appointment`* resource
  (coworking rooms, rental assets, instrument bookings); slaPolicy (DESK and `+managedServices`).
- `industry.software` (editor, partCatalog) models Magnetic's own builder and catalog; only `betaProgram` and
  `connection` fit a software business.
- `+loanOrigination`'s pipeline borrows `submissionPipeline` from insurance underwriting; a generic `kanban` pattern
  would serve both better.
- Technology across sectors (added 2026-12-12): NAICS has no technology sector. Software, telecom and hosting are
  sector 51 (`softwareCompany`, `internetServiceProvider`, `regionalCarrier`, `dataCenterHost`), computer services
  sector 54 (`itServicesMsp`, `webAgency`); cabling, electronics making, equipment resale, retail and repair sit in
  sectors 23, 31-33, 42, 44-45 and 81. `regionalCarrier` differs from `internetServiceProvider` by selling voice and
  business and wholesale circuits, which brings the CPNI records above.

## Sources
- VantaInsights pages for 515112, 522298 and 533110 (secondary, Census County Business Patterns 2023 where shown),
  fetched 2026-12-12; the 522298 page lists pawnshops but gives no count.
- Establishment counts: VantaInsights industry pages, each citing US Census County Business Patterns 2023
  (secondary; one page is marked AI-drafted), fetched 2026-12-12 at `https://vantainsights.com/industry/<code>.md` for
  511110, 511120, 511130, 511210, 512110, 512240, 517311, 517919, 518210, 519130, 517312, 541330, 522110, 522130, 522291, 522310,
  522390, 523120, 523920, 523930, 524210, 524291, 531110, 531120, 531130, 531210, 531390, 532111, 532289, 532310,
  532412, 532490, 541110, 541191, 541211, 541213, 541214, 541219, 541310, 541330, 541350, 541370, 541380, 541410,
  541430, 541511, 541512, 541611, 541613, 541715, 541810, 541820, 541921, 541922, 541930, 541940, 541990, 551112,
  551114; for example [541110](https://vantainsights.com/industry/541110-offices-of-lawyers). The count for 531311 came
  from a search summary of [the 531311 page](https://vantainsights.com/industry/531311-residential-property-managers.md).
  The Census API itself now requires a key and was not used.
- [FTC, Safeguards Rule: what your business needs to know](https://www.ftc.gov/business-guidance/resources/safeguards-rule-what-your-business-needs-know)
  (covers tax preparers, mortgage brokers, unregistered advisers); [Journal of Accountancy on the Safeguards Rule and CPA
  firms](https://www.journalofaccountancy.com/issues/2023/feb/how-the-ftc-safeguards-rule-may-affect-your-cpa-firm/).
- [IRS Section 7216 information center](https://www.irs.gov/tax-professionals/section-7216-information-center),
  [26 CFR 301.7216-3](https://www.law.cornell.edu/cfr/text/26/301.7216-3).
- [17 CFR 275.204-2, adviser books and records](https://www.ecfr.gov/current/title-17/chapter-II/part-275/section-275.204-2)
  (five-year retention read from state rules that adopt it; the federal paragraph not read).
- [47 CFR part 64 subpart U, CPNI](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-B/part-64/subpart-U),
  [FCC 2016 advisory DA 16-127](https://transition.fcc.gov/eb/Public_Notices/DA-16-127A1.html).
- [21 CFR part 1304, DEA records](https://www.ecfr.gov/current/title-21/chapter-II/part-1304),
  [California Veterinary Medical Board on controlled substances](https://www.vmb.ca.gov/enforcement/controlled_subs.shtml).
- [Inside Self-Storage, lien-sale process](https://www.insideselfstorage.com/legal/self-storage-self-help-remedy-overview-lien-sales-process),
  [Minnesota 514.973](https://www.revisor.mn.gov/statutes/cite/514.973/pdf) (one state's notice and sale timing).
- Law firm, property manager and research lab rules: the sources of [businesses.md](businesses.md) (ABA Model Rule 1.15,
  FTC guidance for landlords, ISO/IEC 17025).
- Not checked in this research and marked unverified where used: CALEA scope for small ISPs, damage waiver rules for
  car rental, home inspector and interior designer licensing by state, NAICS 2022 code moves.
