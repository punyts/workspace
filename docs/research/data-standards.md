# Data standards for the library

Status: research (2026-12-12).

This note checks the open and industry data standards that matter for the library org (owner 4) and the canned apps
and businesses in [business-blocks.md](../design/business-blocks.md): finance, inventory, ecommerce, CRM, HR and
payroll, point of sale, scheduling, then a restaurant, a lab and a doctor's office. For each standard it records what it
covers in our scopes and subjects, its licence as the body states it, whether it is maintained, what our models lack
next to it, and whether to align, credit only, or avoid. Licences were read from the body's own pages or repository
`LICENSE` files where reachable (GitHub's API for the repositories); where a site refused automated fetches
(iso20022.org, gs1.org) the claim rests on search snippets of the body's pages and is marked. Gaps come from reading our
model files in `statenet/seed/4/model` (invoice, invoiceLine, order, payment, product, inventoryItem, movement,
journalLine, ledgerAccount, employee, payslip, deduction, saleReceipt, menuItem, encounter, patient and others). The
library rule stands: names and structure are our own, no standard's text, diagrams or selection and arrangement is
transcribed, and open sources are credited where the licence asks. "Align" below means shaping a model so that a lens
to the standard's shape is a rename-and-move, never copying its definitions. Nothing here is legal advice.

## Summary

| Standard | Covers (our subjects) | Licence | Adapt names; ship lists | Do |
|---|---|---|---|---|
| schema.org | product, order, invoice, place, event, dining.menu | CC BY-SA 3.0 | names yes; no text | align |
| UBL 2.4 (OASIS) | invoice, order, shipment, procurement | OASIS RF, Limited Terms | implement only | credit |
| EN 16931 / Peppol BIS 3.0 | invoice, tax, payment | CEN; free derivative use (2017) | yes, with a notice | align |
| UN/CEFACT CII and code lists | invoice, tax, payment, units | UN/CEFACT notice; free | codes, credit | ship codes |
| ISO 20022 | payment, finance.transaction, account | royalty-free use (unverified) | ideas | credit |
| XBRL GL | accounting | XBRL Intl; no derivatives of docs | ideas | credit |
| US GAAP / IFRS taxonomies | accounting reporting | FAF terms; IFRS licence | no | avoid |
| GS1 GTIN, Web Vocabulary | product, inventory | GTIN scheme fact; WebVoc Apache-2.0 | yes | align |
| GS1 GPC | product classification | conflicting statements | not yet | hold |
| GS1 EPCIS 2.0 | inventory events, shipment | GS1 IP policy, copyright | ideas | credit |
| ARTS ODM (OMG) | retail.*, pointOfSale | OMG notice (unverified) | ideas | credit |
| OAGIS (OAGi) | order, procurement, inventory | OAGi licence, registration | ideas | credit |
| HL7 FHIR R5 | industry.healthcare, personal.health | CC0; third-party codes excluded | yes | align |
| HL7 v2 | healthcare messages | free licence; HL7-only distribution | no | avoid |
| UK Open Banking | finance.account, transaction | MIT (site statement) | yes | align |
| FDX 6.4 | finance.account, transaction | API licence, no derivatives | ideas | credit |
| Stripe API | payment, subscription | OpenAPI repo MIT | ideas only (owner rule) | credit |
| vCard, iCalendar, SCIM | party, event, identity | IETF Trust | yes | align |
| FIBO | finance.position, instrument, party | MIT | yes | align |
| HR Open Standards | humanResources, payroll | unverified | ideas | credit |
| OCDS 1.1.5 | procurement (government) | schema Apache-2.0, docs CC BY 4.0 | yes | align |
| IATI 2.03 | nonprofit activities, budget | CC BY 4.0 | yes, not external lists | align |
| 360Giving 1.4.3 | grants made, fundraising | CC BY 4.0 | yes | align |
| Open Referral HSDS 3.x | services directory | CC BY-SA 4.0 | names; no text | credit |
| GTFS | travel.route | Apache-2.0 | yes | align |
| RESO Data Dictionary | realEstate | RESO EULA | in products only | credit |
| ACORD | insurance | members, licensed | no | avoid |
| LEDES, UTBMS | legal.timeBilling | LOC copyright; terms silent | codes and titles only | credit, confirm |
| AgGateway ADAPT, AGROVOC | agriculture | EPL-1.0; CC BY 4.0 | yes | align |
| ISA-95 / B2MML 7 | manufacturing | ISA paid; B2MML permissive | B2MML yes | align |
| IFC 4.3 (buildingSMART) | construction, property | CC BY-ND 4.0 | no derivatives | credit |
| CSI MasterFormat | construction.bid | CSI; numbers held unprotected | numbers, titles | keep |
| CEDS, Ed-Fi 6.1 | education | Apache-2.0 | yes | align |
| 1EdTech OneRoster 1.2 | education | royalty-free, no derivatives | ideas | credit |
| NIEM 6.0 | publicSector | CC BY 4.0 vs OASIS notice | wait | credit |
| Allotrope (AFO, ASM, ADM) | science.instrument, assay | AFO CC BY; ASM NC/ND; ADM members | AFO terms only | credit |
| ISA-Tab, OBI | science.investigation | CC BY-SA 4.0; CC BY 4.0 | OBI yes | credit / align |

## Standards

### schema.org
- Covers: `business.product`, `business.order`, `business.invoice`, `common.place`, `common.event`,
  `industry.hospitality.dining` (Menu, MenuItem), `industry.retail.storefront` (LocalBusiness, OpeningHours).
- Licence: the sponsors' copyrights are licensed "under the Creative Commons Attribution-ShareAlike License (version
  3.0)" ([terms](https://schema.org/docs/terms.html)). The repository's code is Apache-2.0. Element names are vocabulary
  meant for reuse; copying definitions into our Apache-2.0 seed would pull in share-alike, so we never do.
- State: v30.1, 2026-09-15 ([releases](https://github.com/schemaorg/schemaorg/releases)); used by every major search
  engine.
- Gaps: `menuItem` has `allergens` and `vegetarian` but no diet list (schema.org RestrictedDiet: vegan, glutenFree,
  halal, kosher, lowSalt), no nutrition (calories) and no `menuSection`; `product` lacks `brand`, `weight`, dimensions,
  `countryOfOrigin`; `store` lacks a geo point and price range.
- Do: align. Add lenses from product, menu and store to schema.org JSON-LD so an owner's public pages publish rich
  results. Credit schema.org.

### UBL 2.4 (OASIS)
- Covers: `business.invoice`, `business.order`, `business.shipment` (DespatchAdvice), `business.procurement`
  (RequestForQuotation, Quotation), `business.payment` (RemittanceAdvice). 93 document types.
- Licence: OASIS Standard of 20 June 2024 under the "RF on Limited Terms Mode" of the OASIS IPR Policy, "Copyright
  OASIS Open 2001-2024" ([UBL 2.4](https://docs.oasis-open.org/ubl/UBL-2.4.html)). The standard OASIS notice allows
  works that "assist in its implementation" but the document "may not be modified"
  ([IPR policy](https://www.oasis-open.org/who/ipr/intellectualproperty_legacy.php)).
- State: maintained; UBL is the syntax Peppol uses.
- Gaps: as EN 16931 below; UBL adds despatch advice and order response we have no model for.
- Do: credit only. EN 16931 is the semantic model to align with; UBL is an export syntax a lens or effect produces.

### EN 16931 and Peppol BIS Billing 3.0
- Covers: `business.invoice` (invoice, credit note), `business.tax` (VAT breakdown), `business.payment` (payment
  instructions), `business.invoice.paymentTerm`.
- Licence: "The copyright of the European standard is owned by CEN"; the Commission and CEN agreement allows
  "cost-free access and derivative use of the semantic data model", provided a derivative carries a visible statement
  that it is an implementation and that CEN bears no liability; free access lasts "for the duration of the current
  version" ([EC page](https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/Obtaining+a+copy+of+the+European+standard+on+eInvoicing)).
  A 2026 edition was published in May 2026 and the 2017 edition withdrawn; whether the free-access agreement was renewed
  for 2026 is unverified. Peppol BIS 3.0.22 is "copyright of" OpenPeppol and "may not be modified, re-distribute, sold
  or repackaged" without consent ([BIS](https://docs.peppol.eu/poacc/billing/3.0/bis/)).
- State: mandated for EU public procurement; Peppol is used in 40+ countries (unverified count).
- Gaps in `business.invoice.invoice` (fields: number, issuedOn, dueOn, billTo, billToName, currency, total, paid,
  balance, status, agingBucket): no seller party or seller and buyer tax identifiers, no buyer reference or purchase
  order reference, no tax point or delivery date, no net subtotal, document allowances or charges, tax total or
  rounding, no per-rate tax breakdown (category, rate, taxable, tax, exemption reason), no payment means or payee
  account, no note.
  `creditNote` exists as a subtype with `credits`; good. `invoiceLine` lacks a line id, unit code, net unit price, line
  allowances, tax category and rate, item identifier and item classification.
- Do: align. Shape `business.invoice` on EN 16931's business terms in our own names, then add a lens to an EN 16931
  shape and, later, an effect that writes UBL for Peppol. Put the CEN notice in the bundle's credits.

### UN/CEFACT: Cross Industry Invoice and code lists
- Covers: CII is the second EN 16931 syntax (`business.invoice`). The code lists cover units (Recommendation 20 and
  21), document type (UNTDID 1001), tax category (5305), payment means (4461), allowance and charge reasons (5189,
  7161), countries of trade.
- Licence: the UN/CEFACT notice allows copying and works that "assist in its implementation" while "this document
  itself may not be modified" ([notice text](https://open.windriver.com/info/uni-license-list/licenses/un-cefact-2016.html)).
  UNECE publishes the code lists free of charge; no explicit open licence for the lists was found, and a
  third-party UNTDID repository marks the lists as UN copyright ([nepalez/untdid](https://github.com/nepalez/untdid)).
  Codes are short identifiers used as facts by every e-invoicing system.
- State: Rec 20 is revised yearly; UNTDID directories twice a year; Peppol uses Rec 20 revision 11e.
- Gaps: our units (`business.product.countUnit`: each, pair, set, box, hour, metre; `universal.quantity.*Unit`) carry
  no Rec 20 code; `business.payment.paymentMethodType` (card, bankTransfer, cash, check, wallet) has no 4461 code;
  `business.tax.taxCategory` (standard, reduced, zero, exempt) lacks reverse charge, intra-community and export, and has
  no 5305 code.
- Do: ship codes. Add a `code` (`unece`) to each unit, payment method and tax category value with our own labels;
  credit UNECE. Do not ship the lists' descriptions. CII itself: credit only.

### ISO 20022
- Covers: `business.payment` (credit transfer, direct debit, remittance, status), `industry.finance.account`,
  `industry.finance.transaction` (bank-to-customer statements), `industry.retail.pointOfSale` (card payments).
- Licence: the IPR page says contributors keep their rights and users get a non-exclusive, royalty-free licence to use
  the published information ([IPR](https://www.iso20022.org/intellectual-property-rights), via search; the site
  refused fetches). Downloads of message definitions sit behind a click-through licence whose text was not read. The
  e-Repository's terms are unverified.
- State: SWIFT cross-border payments and most real-time payment systems moved to ISO 20022 by 2025.
- Gaps: `payment` (number, amount, currency, method, at, from, to, processorReference, status, order) lacks an
  end-to-end reference, remittance text, value date, fee and net amount, and a status reason;
  `industry.finance.transaction` already has bookedOn, valueDate and creditDebit, but no bank transaction code.
- Do: credit only (already cited by `industry.finance.*`). Read the e-Repository licence before shipping any external
  code set (purpose codes, status reasons).

### XBRL GL, US GAAP and IFRS taxonomies
- Covers: `business.accounting` (journal entries, ledger accounts, source documents); the taxonomies cover financial
  statements (`business.accounting.statementRow`).
- Licence: XBRL GL 2015 is "Copyright 2014, 2015 XBRL International Inc."; copies are allowed but "this document
  itself may not be modified" ([GL 2015](https://www.xbrl.org/int/gl/2015-03-25/GLTFTA-REC-2015-03-25.html)); XBRL
  International grants "No right to create modifications or derivatives"; schemas fall under a separate Software Notice
  not read ([copyright](https://www.xbrl.org/the-consortium/about/legal/copyright-information/)). The IFRS taxonomy is
  IFRS Foundation copyright; commercial products need a commercial licence
  ([IFRS IP](https://www.ifrs.org/content/ifrs/home/legal/intellectual-property.html),
  [terms PDF](https://ifrs.org/content/dam/ifrs/about-us/legal-and-governance/legal-docs/taxonomy/taxonomy-terms-and-conditions.pdf)).
  The US GAAP taxonomy is published by the FASB under "Taxonomies Terms and Conditions"
  ([XBRL registry](https://taxonomies.xbrl.org/taxonomy/80)); the text was not read (unverified).
- State: XBRL GL last revised 2015 and little used; US GAAP and IFRS taxonomies are updated yearly (2026 releases).
- Gaps: `journalLine` (entry, date, account, debit, credit, memo, costCenter, project) lacks a posting date apart from
  the document date, a source document reference, a party (subledger), a tax code, and transaction currency with an
  exchange rate; `journalEntry` has no entry kind (standard, adjusting, closing, reversing); `ledgerAccount` (code,
  name, accountType, parent, balance) lacks a normal side, an active flag and a reporting classification.
- Do: credit XBRL GL for ideas. Avoid shipping taxonomy concepts; give `ledgerAccount` a free `reportingConcept` an
  owner fills from the taxonomy they hold.

### GS1: GTIN, Web Vocabulary, GPC, EPCIS
- Covers: `business.product` (identification, attributes), `business.inventory` and `business.shipment` (events,
  lots, serials, locations as GLN).
- Licence: the GS1 Web Vocabulary is Apache-2.0 ([gs1/WebVoc](https://github.com/gs1/WebVoc)); version 1.19, last
  modified 2026-11-23 ([voc](https://ref.gs1.org/voc/)). GTIN is an identifier scheme; the check digit is a fact;
  issuing real GTINs needs a GS1 company prefix. GPC: GS1 guidance says GPC content "is available free of charge,
  without any usage restrictions" ([GPC guide](https://www.gs1greece.org/DNLfiles/productsandsolutions/gdsn/gpc_guidelines.pdf)),
  while the general site terms bar redistribution "without seeking prior written approval"
  ([terms](https://www.gs1.org/terms-use)); unresolved. EPCIS 2.0 (also ISO/IEC 19987) is GS1 copyright with patents
  under the GS1 IP Policy, which promises licences to members, not to all
  ([IP policy](https://ref.gs1.org/gs1/ip-policy), [gs1/EPCIS](https://github.com/gs1/EPCIS)).
- State: all maintained; GTIN is universal in retail.
- Gaps: `product` has `sku` but GTIN only in `enterpriseProduct`; no brand, net content, or classification code.
  `inventoryItem` (product, name, sku, onHand, reorderPoint, reorderQuantity, belowReorder) has no location or bin, lot,
  serial, expiry date or unit cost; `movement` (item, quantity, reason, at, source, note) has no from and to location,
  lot, unit cost, or business step (receive, pick, ship, transform, count) and disposition. The restaurant needs lot and
  expiry for food.
- Do: align with the Web Vocabulary for product attributes (credit and keep its Apache notice); add GTIN to `product`
  with a check-digit rule. Credit EPCIS for the what, when, where and why of inventory events. Hold GPC until GS1
  confirms redistribution in writing.

### ARTS Operational Data Model (OMG)
- Covers: `industry.retail.pointOfSale`, `cart`, `loyalty`, `storefront`, and inventory and pricing in stores.
- Licence: ARTS is now an OMG property; ODM versions are hosted in OMG's retail depository
  ([ODM 7.3 notes](https://omg.org/retail-depository/arts-odm-73/arts_version_6_1_to_7_0_operat.htm)).
  OMG specifications usually grant a royalty-free licence to copy and distribute the document; the ODM's own
  notice was not read (unverified). NRF's role was not found.
- State: ODM 7.3; maintenance pace unverified.
- Gaps: `saleReceipt` (number, session, at, items, total, tax, currency, tender, cardLast4, voided) holds one tender;
  it lacks split tenders, discounts, tips and service charge, the employee, the table or check (restaurant), change
  given, rounding, and a return against an earlier receipt. No tax-per-line, no void reason.
- Do: credit only, as today.

### OAGIS (OAGi)
- Covers: `business.order`, `business.procurement`, `business.inventory`, `business.shipment`, invoices between ERPs.
- Licence: OAGi grants a licence "to use OAGi digital resources" for the user's business purposes, with attribution
  ([licence](https://oagi.atlassian.net/wiki/x/CAAxPg)); download needs a free registration. OAGi's Score tool is MIT
  ([OAGi/Score](https://github.com/OAGi/Score)).
- State: maintained through Score; OAGIS 10.x.
- Gaps: nothing beyond UBL and EN 16931 for our apps.
- Do: credit only.

### HL7 FHIR R5 and HL7 v2
- Covers: `industry.healthcare` (patient, encounter, carePlan, claim), `personal.health`, `science.clinical`.
- Licence: "licensed under Creative Commons No Rights Reserved (CC0)"; acceptance "does not grant any rights with
  respect to Third Party IP": SNOMED CT use "is not covered", LOINC is free under its own licence, ICD goes to WHO, CPT
  is AMA copyright ([licence](https://hl7.org/fhir/license.html)). LOINC may be used and redistributed at no cost with
  its notice ([LOINC](https://loinc.org/license)). SNOMED CT needs an affiliate licence outside member countries, fees
  by country wealth; the SNOMED IPS Terminology is free to non-affiliates
  ([IPS](https://docs.snomed.org/implementation-guides/snomed-ips-terminology-implementation-guide/1-introduction),
  [NLM](https://www.nlm.nih.gov/healthit/snomedct/snomed_licensing.html)). ICD-11 is CC BY-ND 3.0 IGO with no
  adaptations allowed ([WHO](https://icd.who.int/docs/icd-api/license)). HL7 v2 is free to use since 2013 but "only
  HL7 is allowed to distribute the specifications"
  ([analysis](https://healthintersections.com.au/2013/04/12/question-does-hl7-free-ip-mean-open.html)).
- State: R5 is current; R6 went through normative ballots in 2025 and 2026; its final publication is unverified.
  FHIR is mandated in US certified health IT. v2 still carries most hospital messaging.
- Gaps for the doctor's office: no `appointment`, `schedule` or `slot` in `industry.healthcare` (only
  `personal.calendar.appointment`); no coverage (patient insurance), condition or diagnosis, allergy or medication
  model in industry scope (`patient.allergies` is a field; `personal.health` has allergy, condition, medication); no
  service request or observation beyond vital signs; `encounter` (patient, practitioner, encounterClass, status, start,
  end, location, reason, notes) has a free-text reason, no coded diagnosis, no service type.
- Do: align with FHIR (CC0, no credit needed; we credit anyway). Ship FHIR's own code systems (statuses, encounter
  class). Never ship SNOMED CT content; ship LOINC subsets only with the LOINC notice; use ICD-10-CM (US) for US
  diagnosis codes rather than WHO ICD lists (US ICD-10-CM as a federal work is public domain: unverified here). Avoid
  CPT; HCPCS Level II is CMS-published. HL7 v2: avoid.

### UK Open Banking and FDX
- Covers: `industry.finance.account`, `industry.finance.transaction`, bank feeds into `business.accounting`
  (`bankStatementLine`), `personal.budget`.
- Licence: Open Banking UK states that specifications and reference applications are "subject to the MIT Licence"
  unless otherwise stated ([open licence](https://www.openbanking.org.uk/open-licence/)); the specs repository has no
  detected licence file ([read-write-api-specs](https://github.com/OpenBankingUK/read-write-api-specs)). FDX grants a
  "limited, revocable, non-exclusive" licence to use the API to build an application
  ([terms](https://developer.financialdataexchange.org/terms)); access needs a KYC check and agreement; royalty-free per
  the CFPB recognition order of January 2025
  ([order](https://files.consumerfinance.gov/f/documents/cfpb_standard-setter-decision-and-order-of-recognition-fdx_2025-01.pdf)).
- State: Open Banking UK Read/Write 4.0; FDX 6.4 (June 2025)
  ([FDX](https://financialdataexchange.org/fdx-feed/fdx-announces-spring-2025-api-release-fdx-api-version-6-4/)).
- Gaps: `transaction` lacks merchant name and merchant category code, a running balance, and a pending or booked flag
  separate from `status`; `account` has no balance types (available, current, credit limit).
- Do: align with Open Banking UK (MIT, keep its notice) and credit FDX for ideas; a lens to each lets a connection
  import feeds.

### Stripe object model
- Covers: `business.payment`, `business.subscription`, `business.invoice`, payouts and refunds.
- Licence: the OpenAPI description is MIT ([stripe/openapi](https://github.com/stripe/openapi)); used for ideas only by
  this library's rule.
- Gaps: `payment` lacks `fee`, `net`, `refunded` amount and a dispute status; `subscription` lacks trial end and cancel
  at period end (unverified against the model).
- Do: credit only.

### vCard, iCalendar, SCIM
- RFC 6350, RFC 5545 and RFC 7643 are IETF documents under the IETF Trust Legal Provisions, which let code components
  be reused under the BSD licence ([TLP](https://trustee.ietf.org/documents/trust-legal-provisions/)); the names and
  structure are free to implement. Already listed in the library doc. Align, as today. iCalendar's RRULE gives the
  recurrence that scheduling apps need.

### FIBO (EDM Council)
- Covers: `industry.finance.position` (instruments, holdings), `industry.finance.account`, legal entities in
  `common.party`.
- Licence: MIT ([edmcouncil/fibo](https://github.com/edmcouncil/fibo)); FIBO is an EDM Council trademark and an OMG
  standard.
- State: quarterly releases; last push 2026-10-27.
- Gaps: `instrument` lacks an instrument class from a shared taxonomy; parties lack an LEI.
- Do: align (keep the MIT notice); add an `lei` identifier to organizations.

### HR Open Standards
- Covers: `business.humanResources` (recruiting, onboarding, positions, assessments, benefits), `business.payroll`
  (timecard, compensation), `business.workEffort.timeEntry`.
- Licence: unverified. The consortium's membership agreement grants members a licence to implement
  ([agreement](https://assets.noviams.com/novi-file-uploads/hropen/pdfs-and-documents/Bylaws_and_Policies/HR_Open_Standards_Agreement_2021-c2d03d77.pdf));
  third parties call the specifications free; no public licence text was found.
- State: 4.x JSON releases; 4.3 candidate.
- Gaps: `employee` (employeeNumber, name, employmentType, jobTitle, department, reportsTo, leaveBalance) lacks hire
  and termination dates, employment status, work location, pay group and pay frequency, overtime exemption; `payslip`
  (payRun, employee, gross, deductions, net, lines) lacks earnings by code (regular, overtime, tips), employer
  contributions, tax withholdings and year-to-date totals; `deduction` lacks pre-tax or post-tax. The restaurant needs
  tips and tip pooling.
- Do: credit only until the licence is read.

### Open Contracting Data Standard
- Covers: `business.procurement` for the government form (planning, tender, award, contract, implementation).
- Licence: "The schema is licensed under the Apache 2.0 License", documentation under CC BY 4.0 "where stated"
  ([governance](https://standard.open-contracting.org/latest/en/governance/)); repository Apache-2.0
  ([standard](https://github.com/open-contracting/standard)).
- State: v1.1.5; active (pushed 2026-12-09); used by 50+ governments (unverified count).
- Gaps: `requestForQuote` and `quote` have no award or contract stage, no procurement method (open, selective,
  limited, direct) and no amendment history.
- Do: align for the government variant of procurement; ship its closed code lists with the Apache notice.

### IATI and 360Giving
- Covers: `business.fundraising` and `business.budget` for nonProfit and government forms: grants given, activities,
  results, funders.
- Licence: IATI text and machine-readable output "Released under the Creative Commons attribution license" 4.0, not
  covering descriptions of externally sourced code lists
  ([IATI licence](https://github.com/IATI/IATI-Guidance/blob/master/en/license.rst)). 360Giving: CC BY 4.0
  ([360Giving](https://github.com/ThreeSixtyGiving/standard)).
- State: IATI 2.03; 360Giving 1.4.3 (2025-10-14).
- Gaps: the library holds the receiving side (donor, donation, pledge, campaign) but no grant made: amount awarded,
  award date, recipient organization, funder, grant programme, planned start and end, beneficiary location.
- Do: align. Add a `grant` model (scope `business.fundraising` or a new `business.grantmaking`) with a lens to the
  360Giving shape; credit both.

### Open Referral HSDS
- Covers: a directory of services (organization, service, location, schedule, eligibility, fees, languages) for
  `industry.publicSector` and nonprofits.
- Licence: "licensed under the Creative Commons Attribution Share-Alike 4.0 license", preferred attribution given
  ([LICENSE](https://github.com/openreferral/specification/blob/master/LICENSE)).
- State: v3.3.1 (2026-09-09).
- Gaps: no service directory subject.
- Do: credit only; take names, not text, so share-alike does not reach the Apache seed.

### GTFS
- Covers: `industry.travel.route` (agency, route, trip, stop, stop time, calendar, fare).
- Licence: Apache-2.0 ([google/transit](https://github.com/google/transit)); site text CC BY 3.0
  ([gtfs.org](https://gtfs.org/about)).
- State: maintained by MobilityData; over 1,500 agencies (undated figure).
- Gaps: `route` and `scheduledDeparture` lack stops and stop times, a service calendar with exceptions, and route
  type.
- Do: align; ship the route type list with credit.

### RESO Data Dictionary
- Covers: `industry.realEstate.listing`, `property`.
- Licence: RESO's EULA grants a "royalty-free, non-exclusive license to reproduce, distribute, make derivative works"
  only "for incorporation into End User's products or services" and forbids using it "to create a derivative work as a
  technical standard" ([EULA](https://www.reso.org/eula/)).
- State: DD 2.0 ratified December 2023; 2.1 published, 2.2 and 3.0 in work
  ([DD 2.1](https://dd.reso.org/DD2.1/)).
- Gaps: `unitListing` lacks bathrooms, year built, listing type and status codes, and parking.
- Do: credit only; a lens to RESO names for an MLS connection is incorporation into a product and fits the EULA.

### ACORD
- Covers: `industry.insurance`.
- Licence: forms are "licensed by ACORD, not sold"; standards are member documents
  ([forms licence](https://acord.org/file-download/5a7798ac-d4ce-4ef4-a447-c4f2e1dd7d88),
  [programs](https://www.acord.org/membership-participation/programs-offerings)).
- Do: avoid beyond high-level ideas. Our bundles cite "ACORD Reference Architecture (ideas)"; keep names our own.

### LEDES and UTBMS
- Covers: `industry.legal.timeBilling` (`utbmsTask`, `utbmsActivity`, `legalInvoice.format`).
- Licence: utbms.com is "Copyright LEDES Oversight Committee" and its terms only say "You may download materials"
  ([terms](https://utbms.com/terms-of-use/)); the 1997 litigation set is ABA work, reproduced with permission
  (secondhand). A 2008 notice put the IP code set at no charge and without copyright
  ([notice](https://ip-updates.blogspot.com/2008/03/ledes-publishes-utbms-intellectual.html)). LEDES 1998B was removed
  from ledes.org in February 2024 ([Wikipedia](https://en.wikipedia.org/wiki/Legal_Electronic_Data_Exchange_Standard)).
- Gaps: `legalTimeEntry` lacks an expense code set (E-codes) and a client matter id separate from ours.
- Do: credit; keep code and short title only, never the code definitions; write to the LOC to confirm.

### Agriculture: AgGateway ADAPT, AGROVOC
- Covers: `industry.agriculture.crop`, `field`, `livestock`.
- Licence: ADAPT's framework and object model use the Eclipse Public License 1.0 and need no membership
  ([AgGateway](https://aggateway.atlassian.net/wiki/spaces/CCH/pages/611450899/2018+ICPA+Licensing)).
  AGROVOC is CC BY 4.0 per several listings; older FAO pages say CC BY 3.0 IGO
  ([Bioregistry](https://bioregistry.io/agrovoc)).
- Gaps: no crop or product vocabulary codes; harvest lacks a moisture content.
- Do: align with ADAPT ideas (credit); ship a crop list keyed to AGROVOC concept ids with credit.

### Manufacturing: ISA-95 and B2MML
- Covers: `industry.manufacturing` (productionRun, routing, workCenter, qualityInspection).
- Licence: ISA-95 and IEC 62264 are sold ([ISA](https://www.isa.org/standard/isa-95-00-01)). B2MML: "Permission to use,
  copy, modify, or redistribute this Work ... for any purpose and without fee" if credited with the statement "used
  courtesy of MESA International" ([LICENSE](https://github.com/MESAInternational/B2MML-BatchML/blob/master/LICENSE)).
- State: B2MML 7 (2021) follows ISA-95 2018/19.
- Gaps: `productionRun` lacks a lot produced and a bill of materials version; no material lot genealogy.
- Do: align with B2MML (credit with MESA's statement); never transcribe ISA-95 text.

### Construction: IFC and CSI MasterFormat
- Covers: `industry.construction` (bid, changeOrder, inspection, site), `industry.realEstate.property`.
- Licence: IFC is CC BY-ND 4.0
  ([IFC 4.3](https://ifc43-docs.standards.buildingsmart.org/IFC/RELEASE/IFC4x3/HTML/content/introduction.htm)); ISO
  16739-1. MasterFormat is CSI copyright, but on 2026-09-01 the Central District of California held that its numbers,
  titles, divisions and taxonomy as asserted are not protectable (CSI v. ZeroDocs.com, 2:25-cv-00475); CSI disagrees
  and the judgment may be appealed; UniFormat was not addressed
  ([report](https://www.buildingenclosureonline.com/articles/95142-federal-judge-rules-masterformat-numbers-titles-and-taxonomy-are-not-copyright-protected)).
- Gaps: `bidLine` has a division but no section number; no cost code.
- Do: IFC credit only. Keep `csiDivision` (number and short title) as data, labels in our words; add no section
  titles or descriptions.

### Education: CEDS, Ed-Fi, OneRoster
- Covers: `industry.education` (student, course, enrolment, grade).
- Licence: CEDS elements Apache-2.0 ([CEDS-Elements](https://github.com/CEDStandards/CEDS-Elements)), a US
  Department of Education work. Ed-Fi Data Standard Apache-2.0 since 2020, MetaEd model files under the Ed-Fi Licence
  ([Ed-Fi](https://docs.ed-fi.org/reference/metaed/getting-started-with-metaed-ide/installation/ed-fi-license-agreement));
  v6.1.0 (2026-05-07). OneRoster: royalty-free use but "No right to create modifications or derivatives"
  ([1EdTech](https://www.1edtech.org/standards/specification-license)).
- Gaps: `student` has no race, ethnicity or program participation (needed for US reporting only); no school
  calendar.
- Do: align with CEDS and Ed-Fi (credit); OneRoster credit only, which our bundles already cite as a source; keep
  their names our own.

### Public sector: NIEM
- Covers: `industry.publicSector` (caseManagement, permit, license, inspection).
- Licence: NIEM 6.0 (OASIS Standard, December 2025) is stated as CC BY 4.0 with Apache-2.0 code, while the model's
  notice reads OASIS copyright "All Rights Reserved"
  ([NIEM 6.0](https://docs.oasis-open.org/niemopen/niem-model/v6.0/niem-model-v6.0.html)).
- Do: credit only until the conflict is settled.

### Labs: Allotrope, ISA-Tab, OBI
- Covers: `science.instrument`, `science.assay`, `science.investigation`, `science.sample`.
- Licence: "AFO content is provided under the Creative Commons Attribution License (CC-BY)"; ASM is CC BY-NC 4.0 for
  non-commercial and CC BY-ND 4.0 for public commercial use; "ADM content licensed exclusively to Allotrope Foundation
  Members" ([Allotrope](https://allotropefoundation.org/our-standardized-content/)). ISA model and serializations are
  CC BY-SA 4.0 ([ISA specs](https://isa-specs.readthedocs.io/en/latest/contributing.html)). OBI is CC BY 4.0
  ([obi](https://github.com/obi-ontology/obi)).
- Gaps for the lab business: no instrument run or result file model linked to samples, no chain of custody, no
  method version on an assay result, no specimen accession for a clinical lab.
- Do: credit Allotrope; use AFO terms as reference values with credit; do not adapt ASM or ADM. ISA-Tab credit only;
  OBI align, as today.

## Gaps in our models

Most valuable first; each item names our subject.

1. `business.invoice` and `business.tax` (finance app, every business): seller party, seller and buyer tax ids, buyer
   and purchase order references, delivery date, net subtotal, document allowances and charges, tax breakdown records
   (category, rate, taxable, tax, exemption reason), payment means with payee account, line unit code, net price,
   line tax category and item identifier. Tax categories gain reverse charge, export and intra-community. Codes from
   UNECE (5305, 4461, Rec 20) on the reference values.
2. `industry.retail.pointOfSale` and `industry.hospitality.dining` (the restaurant): split tenders, discounts, tips
   and service charge, server, table and check, returns and voids with reasons, change and rounding; menu sections,
   modifiers and modifier groups, diet list, nutrition, prep station and course routing (a kitchen ticket model).
3. `business.inventory` (inventory app, restaurant): location and bin, lot, serial, expiry, unit cost and valuation;
   movements with from and to location, business step and disposition; GTIN on `product`.
4. `business.payroll` and `business.humanResources`: hire and termination dates, status, work location, pay group and
   frequency, earnings by code, employer contributions, withholdings, year-to-date totals, pre- and post-tax
   deductions, tips and tip pooling.
5. `industry.healthcare` (doctor's office): appointment, schedule and slot; coverage; condition with a coded
   diagnosis; allergy and medication in industry scope; service request and observation beyond vitals.
6. `business.accounting`: posting and document dates, source document reference, party subledger, tax code,
   transaction currency and rate, entry kind, account normal side, reporting concept.
7. `business.payment` and `industry.finance`: end-to-end reference, remittance text, value date, fee and net, status
   reason, merchant name and category, balance types, LEI on organizations.
8. `business.order` (ecommerce): buyer and seller parties, billing and shipping addresses, requested delivery date,
   tax total; `orderLine` unit price and unit code (it holds only `lineTotal`).
9. `business.fundraising`: a grant made, with a lens to 360Giving.
10. `business.procurement` (government): tender method, award, contract and amendments, after OCDS.
11. `industry.travel.route`: stops, stop times, service calendar, route type, after GTFS.
12. Science lab: instrument run and result files, chain of custody, method version, accession.

## Licence risks

- **CSI divisions** (`industry.construction.bid.csiDivision`, cited as "CSI MasterFormat 2020 divisions"): division
  numbers and short titles were held unprotected in September 2026, but the case may be appealed and CSI holds the
  MasterFormat trademark. Keep numbers with labels in our words (several are already reworded), add no section
  level, and cite "CSI MasterFormat division numbers (fact)". "CSI UniFormat (trades, ideas)" in
  `industry.realEstate.maintenance` stays ideas only.
- **UTBMS** (`utbmsTask`, `utbmsActivity`): the code sets are LOC and ABA copyright with no stated licence. Our values
  carry the code and a short title, which is the lowest-risk form. Do not add definitions; ask the LOC
  (loc@ledes.org) for written permission before shipping full sets.
- **GS1 GPC**: not used today. Do not ship GPC bricks until GS1 confirms redistribution; GTIN as a field is safe.
- **ISO code lists**: ISO "allows free-of-charge use" of the ISO 3166, 4217 and 639 codes
  ([ISO 3166](https://www.iso.org/iso-3166-country-codes.html)); one secondhand source says commercial products may
  owe a fee. Ship the codes with our own English names, not ISO's tables. ISO 6166 (ISIN) is cited as an identifier
  scheme: fine. ISO 20022 external code sets: read the e-Repository licence first.
- **SNOMED CT, LOINC, ICD and CPT through FHIR**: FHIR's CC0 does not cover them. Ship no SNOMED content; LOINC only
  with its notice; WHO ICD-11 allows no adaptations; CPT is AMA licensed. Check
  `industry.healthcare.encounter.specialty` and `personal.health.*` values for codes copied from these (none seen in
  the spot check).
- **ACORD** (cited by three insurance bundles), **OneRoster** (cited by four education bundles, no derivatives),
  **OpenTravel and HTNG** (hospitality bundles), **IFRS 16** and **AIA documents**: all marked "(ideas)". Keep them so:
  no element lists, no form layouts.
- **schema.org and HSDS share-alike**: never copy their definitions into summaries or descriptions; names only.
- **IATA codes** (`industry.travel.carrier`, passenger types, location codes): IATA airline and location code lists
  are IATA products sold under licence (not checked in this pass); the two-letter passenger types are facts. Verify
  before shipping more than a handful of carrier codes.
- **NAICS** (`industry.publicSector.license`, ideas): a US federal classification, public domain as a US government
  work (unverified here); safe to ship if wanted for profiles.
- **RESO, IFC, Allotrope ASM**: licences allow use in products but not derivative standards; a library model is a
  shared schema, so keep these at ideas.

Unverified: the ISO 20022 e-Repository licence text; HR Open Standards' licence; the FASB taxonomy terms; ARTS ODM's
notice; whether the EN 16931 free-access agreement covers the 2026 edition; FHIR R6's final publication; ACORD's
non-member standards terms; LEDES 2.x terms; NIEM's conflicting notices; GPC redistribution; IATA code licences.

## Sources

- https://schema.org/docs/terms.html
- https://github.com/schemaorg/schemaorg/releases
- https://docs.oasis-open.org/ubl/UBL-2.4.html
- https://www.oasis-open.org/who/ipr/intellectualproperty_legacy.php
- https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/Obtaining+a+copy+of+the+European+standard+on+eInvoicing
- https://docs.peppol.eu/poacc/billing/3.0/bis/
- https://open.windriver.com/info/uni-license-list/licenses/un-cefact-2016.html
- https://github.com/nepalez/untdid
- https://unece.org/sites/default/files/2023-10/Rec20-ECE_TRADE_C_CEFACT_2009_24E.pdf
- https://www.iso20022.org/intellectual-property-rights
- https://www.iso20022.org/iso20022-repository/e-repository
- https://www.swift.com/sites/default/files/files/swift-iso20022fordummies-6thedition-2022.pdf
- https://www.xbrl.org/int/gl/2015-03-25/GLTFTA-REC-2015-03-25.html
- https://www.xbrl.org/the-consortium/about/legal/copyright-information/
- https://www.ifrs.org/content/ifrs/home/legal/intellectual-property.html
- https://ifrs.org/content/dam/ifrs/about-us/legal-and-governance/legal-docs/taxonomy/taxonomy-terms-and-conditions.pdf
- https://www.ifrs.org/content/dam/ifrs/standards/taxonomy/general-resources/ifrs-taxonomy-architecture/taxonomy-architecture-2026.pdf
- https://taxonomies.xbrl.org/taxonomy/80
- https://github.com/gs1/WebVoc
- https://ref.gs1.org/voc/
- https://www.gs1greece.org/DNLfiles/productsandsolutions/gdsn/gpc_guidelines.pdf
- https://www.gs1.org/terms-use
- https://ref.gs1.org/gs1/ip-policy
- https://github.com/gs1/EPCIS
- https://omg.org/retail-depository/arts-odm-73/arts_version_6_1_to_7_0_operat.htm
- https://oagi.atlassian.net/wiki/x/CAAxPg
- https://github.com/OAGi/Score
- https://hl7.org/fhir/license.html
- https://loinc.org/license
- https://www.nlm.nih.gov/healthit/snomedct/snomed_licensing.html
- https://docs.snomed.org/implementation-guides/snomed-ips-terminology-implementation-guide/1-introduction
- https://icd.who.int/docs/icd-api/license
- https://healthintersections.com.au/2013/04/12/question-does-hl7-free-ip-mean-open.html
- https://hl7.org/fhir/6.0.0-ballot5/ballot-intro.html
- https://www.openbanking.org.uk/open-licence/
- https://github.com/OpenBankingUK/read-write-api-specs
- https://developer.financialdataexchange.org/terms
- https://files.consumerfinance.gov/f/documents/cfpb_standard-setter-decision-and-order-of-recognition-fdx_2025-01.pdf
- https://financialdataexchange.org/fdx-feed/fdx-announces-spring-2025-api-release-fdx-api-version-6-4/
- https://github.com/stripe/openapi
- https://trustee.ietf.org/documents/trust-legal-provisions/
- https://github.com/edmcouncil/fibo
- https://assets.noviams.com/novi-file-uploads/hropen/pdfs-and-documents/Bylaws_and_Policies/HR_Open_Standards_Agreement_2021-c2d03d77.pdf
- https://standard.open-contracting.org/latest/en/governance/
- https://github.com/open-contracting/standard
- https://github.com/IATI/IATI-Guidance/blob/master/en/license.rst
- https://github.com/ThreeSixtyGiving/standard
- https://github.com/openreferral/specification
- https://github.com/google/transit
- https://gtfs.org/about
- https://www.reso.org/eula/
- https://dd.reso.org/DD2.1/
- https://acord.org/file-download/5a7798ac-d4ce-4ef4-a447-c4f2e1dd7d88
- https://www.acord.org/membership-participation/programs-offerings
- https://utbms.com/terms-of-use/
- https://ip-updates.blogspot.com/2008/03/ledes-publishes-utbms-intellectual.html
- https://en.wikipedia.org/wiki/Legal_Electronic_Data_Exchange_Standard
- https://aggateway.atlassian.net/wiki/spaces/CCH/pages/611450899/2018+ICPA+Licensing
- https://bioregistry.io/agrovoc
- https://www.isa.org/standard/isa-95-00-01
- https://github.com/MESAInternational/B2MML-BatchML/blob/master/LICENSE
- https://ifc43-docs.standards.buildingsmart.org/IFC/RELEASE/IFC4x3/HTML/content/introduction.htm
- https://www.buildingenclosureonline.com/articles/95142-federal-judge-rules-masterformat-numbers-titles-and-taxonomy-are-not-copyright-protected
- https://github.com/CEDStandards/CEDS-Elements
- https://docs.ed-fi.org/reference/metaed/getting-started-with-metaed-ide/installation/ed-fi-license-agreement
- https://github.com/Ed-Fi-Alliance-OSS/Ed-Fi-Data-Standard
- https://www.1edtech.org/standards/specification-license
- https://docs.oasis-open.org/niemopen/niem-model/v6.0/niem-model-v6.0.html
- https://allotropefoundation.org/our-standardized-content/
- https://isa-specs.readthedocs.io/en/latest/contributing.html
- https://github.com/obi-ontology/obi
- https://www.iso.org/iso-3166-country-codes.html
