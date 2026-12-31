# Regulatory flags for canned businesses

Status: research (2026-12-12).

This note lists the rules that touch the data a canned business's apps hold, for the businesses named in
[business-blocks.md](../design/business-blocks.md) ("Sensitive data", "Rules and Constraints"), in the US (federal and
California), the EU (with Germany, France and Spain), Great Britain, Canada and Mexico. It decides what setup warns
about, which fields are `sensitive`, what retention, legal hold and audit the library models must support, and what
Magnetic needs before it may host each regulated category. It is research for product warnings, not legal advice.
A claim marked *(unverified)* comes from memory or a secondary source and was not checked against the official text
for this note; dates are as of 2026-12-12.

The platform today ([magnetic-hosting.md](../design/magnetic-hosting.md)): edges in two regions behind load balancers, a core
machine and RDS Postgres 16 in `us-east-2` ([magnetic-hosting-vms.md](../design/magnetic-hosting-vms.md)), storage encrypted, TLS at the load balancers, 7 days of backups, CloudWatch logs for 30 days; sensitive fields live in
`$.server` on the authority, encrypted and never logged ([statenet-library.md](../design/statenet-library.md));
payments go through Stripe Checkout, so Magnetic never sees a card
([magnetic-payments.md](../design/magnetic-payments.md));
the org audit log records membership, access and app definition changes but not app data changes, and org export and
deletion are designed ([magnetic-postgres.md](../design/magnetic-postgres.md)). The agent sends what it reads to
Anthropic's API.

## Summary

Retention is the longest common minimum; jurisdictions differ (see each business). Prerequisites are numbered as in
"Platform prerequisites": P1 processor terms and data-subject tooling, P2 a security programme and record audit, P3
validated records and e-signatures, P4 health hosting (BAA, EU region, HDS).

| Business | Rules | Sensitive fields | Retention | Platform prerequisite |
|---|---|---|---|---|
| Restaurant | Food Code / 852/2004 HACCP, allergens, PCI (hosted), privacy, payroll, e-invoicing | card token, staff IDs and bank details, guest allergy notes | HACCP logs 90 days to 2 years; books 5-10 years | none for US sample use; P1 for real customer data |
| Lab, research (no human subjects) | GLP (21 CFR 58), Part 11 if FDA-bound, OECD GLP | none beyond staff | GLP: 2-5 years after submission | P1; P3 for GLP or Part 11 |
| Lab, clinical testing | CLIA, CAP, HIPAA, CMIA, GDPR Art 9, Part 11 | patient identity, results, specimen ids, insurance ids | test records 2 years, pathology reports 10 years | P4 (and P3) |
| Doctor's office | HIPAA, 42 CFR Part 2, CMIA, GDPR Art 9, PHIPA etc., NOM-004 | everything clinical, identity and insurance numbers | 6 years HIPAA documentation; charts 5-20 years by place | P4 |
| Dental office | as doctor's office | as doctor's office, radiographs | as doctor's office | P4 |
| Retail and ecommerce | PCI DSS v4 (SAQ A via hosted fields), CCPA/GDPR, consumer law, COPPA if children, e-invoicing | payment token, date of birth if age-gated | books 5-10 years; orders as books | none for US sample use; P1 for real data |
| Salon | cosmetology licensing, privacy; GDPR Art 9 if health notes | client allergy and patch-test notes, staff licence and IDs | books 5-10 years; client notes per consent | none without health notes; P1 with them |
| General contractor | licensing, permits, lien law, OSHA, certified payroll, privacy | worker IDs and bank details, owner financing details | contracts and liens 4-10 years; OSHA 5 years | P1; P2 if payroll held |
| Law firm | Model Rules 1.6, 1.15 (IOLTA), SRA rules, AML, GDPR | client identity documents, matter contents, trust ledger | trust records 5 years (ABA), AML 5 years | P2 |
| Property manager | fair housing, security deposits, FCRA screening, privacy | applicant SSN, income, bank, screening reports, disability accommodations | deposits and leases 3-6 years | P2 |
| Nonprofit | 501(c)(3) acknowledgements, Gift Aid, CRA receipts, donor privacy, GDPR | donor bank details, tax ids, Gift Aid declarations, religion if implied | 6 years (Gift Aid); enduring declarations kept | P1 |
| Farm | RUP records (7 CFR 110), WPS, EU 1107/2009 Art 67, livestock traceability, FSMA produce | worker IDs, H-2A details | pesticides 2-3 years; animal records 5 years | none for US sample use; P1 for workers |
| Payroll and HR (any employer) | FLSA, I-9, IRS, CA Labor Code, GDPR Art 9/88, EU pay transparency, national payroll law | national IDs, bank, salary, health and leave reasons, demographics, background checks | US 3-4 years; DE/FR/ES 4-10 years | P2 |

## Rules

### HIPAA (US)
- Applies to covered entities (providers that bill electronically, plans, clearinghouses) and their business
  associates: anyone that creates, receives, maintains or transmits PHI for them, which includes a hosting platform
  and its subcontractors (45 CFR 160.103). A BAA is required with each business associate (45 CFR 164.502(e),
  164.504(e)), and a business associate needs BAAs with its own subcontractors (AWS, the AI provider).
- Security Rule (45 CFR 164 Subpart C): risk analysis, access control, audit controls that record activity in systems
  holding ePHI (164.312(b)), integrity, transmission security; encryption is "addressable". Breach Notification Rule:
  individuals within 60 days; HHS; media over 500 in a state.
- Documentation (policies, BAAs, authorizations) is kept 6 years (164.316(b)(2), 164.530(j)). Medical record retention
  itself is state law.
- A Security Rule overhaul (NPRM, 6 January 2025) would make encryption and MFA mandatory and require asset inventories;
  HHS moved the final rule to "long term actions" with a July 2027 estimate. The current rule applies until then.
- AWS signs a BAA through AWS Artifact; PHI may only sit in HIPAA Eligible Services, encrypted at rest and in transit.
  EC2, RDS, S3, CloudWatch Logs and KMS are on AWS's eligible list *(unverified; check the reference page)*.
- California's CMIA (Civil Code 56 et seq.) is stricter on disclosure and treats a business offering software
  designed to maintain medical information as a provider of health care for the Act (56.06) *(unverified detail)*.
- Links: <https://www.hhs.gov/hipaa/for-professionals/security/index.html>,
  <https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html>,
  <https://www.hhs.gov/hipaa/for-professionals/regulatory-initiatives>, <https://aws.amazon.com/compliance/hipaa-eligible-services-reference/>.

### 42 CFR Part 2 (US)
Substance use disorder treatment records from federally assisted programs carry consent and redisclosure limits
stricter than HIPAA; the 2024 final rule aligned much of it with HIPAA. A doctor's office that runs such a programme
must tag those records. Link: <https://www.ecfr.gov/current/title-42/chapter-I/subchapter-A/part-2>.

### CLIA and CAP (US clinical labs)
- CLIA (42 CFR 493) certifies labs that test human specimens for diagnosis. Records (493.1105): test requisitions,
  patient test records and instrument printouts at least 2 years; pathology test reports 10 years after reporting;
  histopathology slides 10 years, blocks 2 years, cytology slides 5 years; immunohematology per 21 CFR 606.160.
  Reports go only to authorized persons; corrected reports must keep the original.
- CAP accreditation checklists add stricter retention and document control *(unverified details; CAP checklists are
  licensed to members)*. Some states are stricter (Massachusetts 4 years).
- A clinical lab is usually also a HIPAA covered entity. Link: <https://www.law.cornell.edu/cfr/text/42/493.1105>,
  <https://www.cms.gov/medicare/quality/clinical-laboratory-improvement-amendments>.

### 21 CFR Part 11 (US electronic records and signatures)
Applies to records required by FDA predicate rules (GLP, GCP, GMP) kept electronically. Requires validated systems,
secure computer-generated time-stamped audit trails of create, modify and delete that do not obscure previous values
and are kept as long as the record (11.10(e)), access limits, operational checks, and electronic signatures that show
printed name, date and time, and meaning, linked so they cannot be copied to another record (11.50, 11.70).
EU counterpart: EudraLex Annex 11. Link: <https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11>.

### GLP
FDA GLP (21 CFR 58) for nonclinical studies: protocols, raw data, specimens and final reports archived; retention
(58.195) is the shorter of 2 years after FDA approves the application the study supported, or 5 years after results are
submitted; 2 years after completion if never submitted. EU and OECD GLP (Directive 2004/10/EC) leave retention to
member states *(unverified)*. Link: <https://www.law.cornell.edu/cfr/text/21/58.195>.

### Human subjects research
Common Rule (45 CFR 46.115(b)): IRB records 3 years after completion; FDA investigators (21 CFR 312.62) 2 years after
approval or discontinuation *(unverified)*. Under GDPR, research on health or genetic data is special-category
processing with Art 89 safeguards.

### PCI DSS v4.0.1
- Applies to anyone storing, processing or transmitting cardholder data, or able to affect its security. Sensitive
  authentication data (CVV, PIN, track) may never be stored after authorization.
- A merchant whose payment page is wholly the provider's (redirect, or an iframe whose every element comes directly
  from a PCI DSS validated provider) validates with SAQ A. Since 31 March 2025, SAQ A dropped requirements 6.4.3 and
  11.6.1 (script management and tamper detection) and added the eligibility condition that the merchant's site is not
  susceptible to script attacks that could affect its e-commerce systems. Where the hosted iframe sits on the merchant's
  page, the parent page is in scope for that condition.
- So the library keeps a processor token only; Magnetic's pages that embed a payment iframe must control their scripts
  (CSP) and the owner signs SAQ A. Links: <https://www.pcisecuritystandards.org/faqs/1588>,
  <https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a>.

### GDPR (EU) and UK GDPR (GB)
- The owner is controller; Magnetic is processor and needs an Art 28 contract (DPA) listing subprocessors, security,
  assistance with rights and breaches, deletion or return at the end. Art 30 records of processing; Art 32 security;
  Art 33 breach notice to the authority within 72 hours (processor tells the controller without undue delay); Art 35
  DPIA for large-scale special-category processing.
- Special categories (Art 9): health, genetic, biometric for identification, racial or ethnic origin, political
  opinions, religious or philosophical beliefs, trade union membership, sex life or orientation. Art 10: criminal
  convictions. Children: Art 8 consent age 13-16 by state.
- Rights: access (Art 15) and portability (Art 20) in a machine-readable format, rectification, erasure (Art 17, with
  exceptions for legal retention), restriction, objection; answer within one month. Storage limitation (Art 5(1)(e))
  sets a maximum: keep no longer than needed, so retention runs in both directions.
- Transfers to the US: the EU-US Data Privacy Framework stands (General Court, Latombe, T-553/23, 3 September 2025);
  appeal C-703/25 P is pending. SCCs are the fallback. GB uses the UK Extension and the IDTA.
- UK GDPR mirrors it; the Data (Use and Access) Act 2025 changed some details *(unverified)*.
- Germany: BDSG § 26 (employee data) and works-council co-determination over monitoring tools. France: CNIL
  référentiels set retention for HR, customer and health files. Spain: LOPDGDD.
- Links: <https://eur-lex.europa.eu/eli/reg/2016/679/oj>, <https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/>,
  <https://curia.europa.eu/> (C-703/25 P).

### PIPEDA and Quebec Law 25 (CA)
- PIPEDA: accountability stays with the organization when it uses a processor; consent, safeguards, access within 30
  days; breach records kept 24 months and reports of real risk of significant harm. Provincial laws (Alberta, BC PIPA)
  and health laws (Ontario PHIPA and others) apply instead in their scope.
- Quebec Law 25 (Act respecting the protection of personal information in the private sector, P-39.1): a privacy
  officer, governance policies covering retention and destruction or anonymization, a privacy impact assessment before
  any transfer outside Quebec (including to other provinces or the US), confidentiality by default, incident register,
  and data portability in a structured, commonly used format since 22 September 2024.
- Links: <https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/>,
  <https://www.legisquebec.gouv.qc.ca/en/document/cs/P-39.1>.

### LFPDPPP (MX)
A new Federal Law on the Protection of Personal Data Held by Private Parties was published 20 March 2025 and in force 21
March 2025, replacing the 2010 law; the INAI's private-sector powers moved to the Secretaría Anticorrupción y Buen
Gobierno. It keeps the privacy notice (aviso de privacidad), ARCO rights (access, rectification, cancellation,
opposition), express written consent for sensitive data (health, genetic, beliefs, union, sexual preference), and the
encargado (processor) relationship. Response deadlines (20 business days under the old law) *(unverified for the 2025
law)*. Links: <https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf>.

### CCPA / CPRA (California)
Applies to for-profit businesses over the revenue threshold (about $26.6 million, indexed) or that buy, sell or share
data of 100,000+ consumers, or earn half their revenue from selling or sharing *(figure unverified)*. Rights to
know, delete, correct, opt out of sale and sharing, limit use of sensitive personal information (which includes
government IDs, account credentials, precise geolocation, health, racial or ethnic origin, union membership). A service
provider (Magnetic) needs a contract with the terms in Civ. Code 1798.100(d). Regulations approved 22 September 2025, in
force 1 January 2026, add risk assessments (attestations from 2028), cybersecurity audits (from 1 April 2028 by revenue
tier) and ADMT rights (from 1 January 2027). Employee and B2B data are in scope. Links: <https://cppa.ca.gov/regulations/>,
<https://www.cppa.ca.gov/announcements/2025/20250923.html>.

### COPPA (US)
Operators of services directed to children under 13, or with actual knowledge, need verifiable parental consent, data
minimization, retention limits and a written security programme. Amended rule effective 23 June 2025, compliance by 22
April 2026: separate consent for disclosure to third parties, a written retention policy, and deletion when no longer
needed. Matters for a salon or retail business that keeps children's records only when they are the users; a dental
office's minor patients fall under HIPAA. Link: <https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule>.

### FERPA (US)
Applies to schools receiving federal funds; none of the listed businesses unless a nonprofit runs a school. A vendor
acting as a "school official" is bound by the school's direct control. Link: <https://studentprivacy.ed.gov/ferpa>.

### GLBA (US)
The FTC Safeguards Rule (16 CFR 314) covers non-bank financial institutions: a written security programme, a qualified
individual, MFA, encryption, and FTC notice within 30 days of a breach of unencrypted data of 500+ consumers (since May
2024). Tax preparers and some property-finance activities fall in; a payroll service bureau may *(unverified scope)*.
None of the listed businesses is a financial institution by default. Link: <https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-314>.

### Food safety
- US: the FDA Food Code is a model adopted by states and counties. A HACCP plan is required for specialized processes
  (reduced-oxygen packaging, curing, variances); shellstock tags are kept 90 days, parasite-destruction records 90 days
  *(section numbers unverified)*. Allergens: nine major allergens including sesame (FALCPA, FASTER Act). The FSMA Food
  Traceability Rule (21 CFR 1 Subpart S) applies to restaurants buying foods on the Food Traceability List; Congress
  barred enforcement before 20 July 2028.
- EU: Regulation 852/2004 Art 5 requires HACCP-based procedures with records proportionate to size. Regulation
  1169/2011 requires the 14 allergens to be declared for non-prepacked food (Art 44 lets states choose how; Ireland
  requires writing). GB: the same retained rules, plus full ingredient labels on prepacked-for-direct-sale food
  (Natasha's Law, 1 October 2021).
- Links: <https://www.fda.gov/food/retail-food-protection/fda-food-code>,
  <https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods>,
  <https://eur-lex.europa.eu/eli/reg/2004/852/oj>, <https://food.ec.europa.eu/food-safety/labelling-and-nutrition/food-information-consumers-legislation_en>.

### Employment records
- US: FLSA payroll records 3 years, time cards and wage-rate tables 2 years (29 CFR 516.5, 516.6); I-9 kept 3 years
  after hire or 1 year after termination, whichever is later, separate from personnel files; IRS employment tax records
  4 years; OSHA 300 logs 5 years (29 CFR 1904.33); medical information kept in separate confidential files (ADA).
  California: payroll records 3 years (Labor Code 1174), employment records 4 years (Gov. Code 12946) *(unverified)*.
  Background checks follow FCRA (disclosure, consent, adverse-action notices).
- EU: Germany payroll account (Lohnkonto) 6 years, booking vouchers 8 years since BEG IV (2025), books 10 years; France
  payslips kept by the employer 5 years (Code du travail L3243-4), books 10 years; Spain labour and social security
  records 4 years, mercantile books 6 years *(DE payroll, FR and ES periods unverified)*. GDPR Art 88 and national law
  govern employee data; the Pay Transparency Directive (EU) 2023/970 was due for transposition by 7 June 2026 and
  requires pay data by gender *(unverified transposition status)*.
- GB: PAYE records 3 years after the tax year; company accounting records 3 years (private) or 6 years (public), HMRC
  expects 6 *(unverified)*. CA: CRA books and payroll 6 years after the tax year. MX: 5 years (CFF art. 30); labour
  documents per LFT art. 804 *(unverified period)*.
- Links: <https://www.dol.gov/agencies/whd/fact-sheets/21-flsa-recordkeeping>, <https://www.uscis.gov/i-9-central>,
  <https://www.ihk.de/freiburg/unternehmen-beraten/recht-steuern/steuerrecht/aufbewahrung-von-geschaeftsunterlagen-6784604>.

### E-invoicing mandates
- EU ViDA: adopted 11 March 2025; e-invoicing and digital reporting for intra-EU B2B from 1 July 2030; states may
  mandate domestic e-invoicing earlier without EU approval. Standard: EN 16931.
- Germany: every business must be able to receive structured e-invoices since 1 January 2025; issuing is mandatory
  from 1 January 2027 for businesses over EUR 800,000 prior-year turnover and from 1 January 2028 for all domestic B2B
  (small-amount and small-business exceptions). Formats: XRechnung, ZUGFeRD.
- France: from 1 September 2026 every VAT-registered business must receive e-invoices through an approved platform
  (plateforme agréée), and large and mid-size businesses must issue them and e-report; SMEs and micro-businesses issue
  from 1 September 2027.
- Spain: Verifactu (RD 1007/2023) requires invoicing software that chains and signs each record and can send it to
  the AEAT; RDL 15/2025 (convalidated 11 December 2025) moved the start to 1 January 2027 for corporate taxpayers and
  1 July 2027 for others. Software vendors' obligations stand. B2B e-invoicing under Ley Crea y Crece awaits its
  regulation *(unverified status)*.
- GB: all VAT invoices B2B and B2G in a specified electronic format from April 2029 (Budget, 26 November 2025).
- Mexico: CFDI 4.0 for every invoice, stamped by an authorized PAC and reported to the SAT; cancellations follow SAT
  rules; keep 5 years (CFF art. 30).
- US and Canada: no mandate.
- Links: <https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en>,
  <https://www.economie.gouv.fr/tout-savoir-sur-la-facturation-%C3%A9lectronique-pour-les-entreprises>,
  <https://www.boe.es/boe/dias/2025/12/16/pdfs/BOE-A-2025-25695.pdf>, <https://www.sat.gob.mx/>,
  <https://www.gov.uk/government/consultations/promoting-electronic-invoicing-across-uk-businesses-and-the-public-sector>.

### Accounting retention (all businesses)
Books and vouchers: US IRS generally 3 years from filing, 7 for some claims; Germany 10 years for books, 8 for booking
vouchers (§ 147 AO, § 257 HGB since BEG IV); France 10 years (Code de commerce L123-22) *(unverified)*; Spain 6 years
mercantile, 4 years tax *(unverified)*; GB 6 years for HMRC; Canada 6 years; Mexico 5 years.

### Trust accounting (law firms)
ABA Model Rule 1.15: client funds in a separate trust account, complete records kept 5 years after the representation
ends; the Model Rules on Client Trust Account Records require ledgers per client and monthly three-way reconciliation.
IOLTA: nominal or short-term funds go to an interest-bearing account whose interest funds legal aid (state programmes).
California Rule 1.15 and its standards follow the same lines. GB: SRA Accounts Rules (client money, reconciliation
every 5 weeks) *(unverified details)*; AML records 5 years after the relationship ends (MLR 2017, EU AMLD).
Model Rule 1.6(c) requires reasonable efforts against unauthorized access (ABA Formal Opinion
477R on cloud and email). Links:
<https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/rule_1_15_safekeeping_property/>.

### Security deposits and fair housing (property)
- US Fair Housing Act: no discrimination by race, colour, religion, sex, national origin, familial status or
  disability; reasonable accommodations; advertising rules. Screening reports follow FCRA. California adds source of
  income and other classes (FEHA) and caps residential deposits at one month's rent since 1 July 2024 (AB 12; two
  months for small landlords owning at most two properties with four units), returned or itemized within 21 days (Civ.
  Code 1950.5).
- Germany: deposit at most three months' net rent, kept separate from the landlord's assets (BGB § 551). France: one
  month unfurnished, two furnished (loi de 1989). Spain: one month for housing (LAU art. 36), deposited with the
  region. GB: deposits in a government-backed protection scheme within 30 days, capped at five weeks' rent (Tenant Fees
  Act 2019) *(non-US details unverified)*. Canada and Mexico: provincial and state law.
- Links: <https://www.hud.gov/program_offices/fair_housing_equal_opp>,
  <https://www.oag.ca.gov/system/files/media/Know-Your-Rights-Security-Deposits-English.pdf>.

### Nonprofit receipts and donor privacy
- US: a contemporaneous written acknowledgement for any single gift of $250 or more (IRC 170(f)(8)), stating goods or
  services given; a quid pro quo disclosure over $75 (IRC 6115). Schedule B donor names are not public for most
  501(c)(3)s but are given to the IRS; some states ask for them.
- GB Gift Aid: a declaration per donor (name, home address, the statement); records kept 6 years from the end of the
  accounting period, enduring declarations for regular gifts kept while gifts continue, longer during enquiries.
- Canada: official donation receipts with prescribed contents; duplicate copies and books kept per CRA rules
  *(unverified periods)*. EU: tax receipts by national law (France reçu fiscal, Germany Zuwendungsbestätigung).
- Donations can reveal religion or political opinion (GDPR Art 9 for a church or party).
- Links: <https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-contributions-written-acknowledgments>,
  <https://www.gov.uk/guidance/gift-aid-declarations-claiming-tax-back-on-donations>.

### Farm records
- US: restricted-use pesticide applications recorded within 14 days and kept 2 years (7 CFR 110.3); Worker Protection
  Standard application information and hazard displays (40 CFR 170); FSMA Produce Safety Rule records 2 years (21 CFR
  112.167) *(unverified)*; Veterinary Feed Directive records 2 years (21 CFR 558.6) *(unverified)*; animal disease
  traceability for interstate cattle (9 CFR 86), records 5 years for cattle *(unverified)*.
- EU: professional users keep plant protection product records at least 3 years (Reg. 1107/2009 Art 67), in an
  electronic, machine-readable form for uses from 2026 (Implementing Reg. 2023/564, transition to 2027); holding and
  movement records under the Animal Health Law (Reg. 2016/429). GB: the retained Art 67.
- Links: <https://www.ams.usda.gov/rules-regulations/pesticide-records>, <https://eur-lex.europa.eu/eli/reg_impl/2023/564/oj>.

### Building permits and lien waivers (contractors)
Permits are local (city or county building departments); the permit number, inspections and final sign-off belong on
the job. Contractors must be licensed in most states; California requires the CSLB licence number on contracts and
ads, and home-improvement contracts with prescribed contents and a 3-day cancellation notice (B&P 7159)
*(unverified details)*. California lien waivers are effective only on the statutory forms (Civil Code 8132, 8134,
8136, 8138: conditional and unconditional, progress and final); a conditional release binds only with evidence of
payment. Preliminary notices and lien deadlines are state-specific. Public works: Davis-Bacon certified payroll weekly,
kept 3 years *(unverified)*. Links: <https://www.cslb.ca.gov/consumers/legal_issues_for_consumers/Mechanics_Lien/Conditional_And_Unconditional_Waiver_Release_Form.aspx>.

### Cosmetology licensing (salons)
Licensing is state (US), provincial (CA) or national. California's Board of Barbering and Cosmetology licenses
individuals and establishments, requires licences displayed, and sets health and safety rules (disinfection logs for
foot spas) *(unverified details)*. Germany requires a master craftsman (Meister) for a hairdressing business
(Handwerksordnung) *(unverified)*. GB has no mandatory licence; some councils license special treatments. A client's
allergy, patch-test or skin-condition notes are health data under GDPR. Link: <https://www.barbercosmo.ca.gov/>.

### Health records outside the US
- EU: health data is Art 9 data. Germany: physicians keep records 10 years (BGB § 630f); cloud processing of health
  data for statutory insurance providers needs a BSI C5 attestation (SGB V § 393, since July 2024) *(unverified scope)*.
  France: hosting personal health data for others requires HDS certification (Code de la santé publique L1111-8); the
  2024 HDS framework requires hosting in the EEA *(unverified)*. Spain: historia clínica at least 5 years after
  discharge (Ley 41/2002 art. 17).
- The European Health Data Space Regulation (EU) 2025/327 applies in stages from 2027-2031 to EHR systems
  *(unverified dates)*.
- GB: no hosting certification for private practice; NHS work needs the DSP Toolkit. Canada: provincial health privacy
  laws and college retention rules (Ontario physicians 10 years) *(unverified)*. Mexico: NOM-004-SSA3-2012 clinical
  record at least 5 years; NOM-024-SSA3 for electronic records.

## Businesses

Each block below gives what setup warns, the fields that must be `sensitive`, the retention the data model must allow,
and the audit trail. "Platform" names what falls on Magnetic rather than the owner.

### Restaurant
- **Warnings.** Local health code and food handler permits apply; HACCP logs, temperature records and allergen
  information are the owner's to keep accurate; the 14 (EU, GB) or 9 (US) allergens must be shown for each dish; card
  payments go through the payment provider only; staff payroll is regulated (see Payroll and HR); in DE, FR, ES and MX
  invoices follow e-invoicing rules on the dates above, and a Spanish till must be Verifactu software from 2027.
- **Sensitive.** Payment method token; staff national ID, bank account and tax ID; a guest's allergy or dietary notes
  when tied to a named guest (health data in the EU); reservation phone and email are personal but not `sensitive`.
- **Retention.** Temperature and HACCP logs 1-2 years (90 days for shellstock tags in the US); sales and invoices as
  books (5-10 years); reservations and guest profiles deleted on request or after inactivity (owner's setting).
- **Audit.** Who edited a log entry and when (food logs are evidence in an inspection); invoices append-only with
  rectifying invoices.
- **Platform.** Processor terms (P1) when real guest data is held; the Verifactu record chain in Spain is the software's
  duty, which falls on the library and Magnetic as the software producer.

### Lab: research
- **Warnings.** GLP studies and FDA-bound records need a validated system with audit trails and electronic signatures
  (Part 11, Annex 11), which Magnetic does not claim; human-subjects data needs IRB approval and is special-category
  data in the EU; controlled substances and select agents have their own registers.
- **Sensitive.** Participant identity and any health or genetic data (the library already marks these); staff IDs.
- **Retention.** GLP 2-5 years after submission (58.195); IRB records 3 years; grant terms often longer; legal hold
  for disputes and audits.
- **Audit.** Full value history for raw data and protocol amendments (Part 11 style: old and new values, who, when,
  why); signature with meaning.
- **Platform.** P3 for GLP or Part 11 work; P1 for EU participant data; P4 if results identify patients.

### Lab: clinical testing
- **Warnings.** A CLIA certificate (or national accreditation, such as ISO 15189 in the EU) is required to report
  patient results; HIPAA applies; results go only to authorized persons; corrected reports keep the original; Magnetic
  does not sign a BAA yet, so the business cannot hold real patient data.
- **Sensitive.** Patient name with any clinical detail, date of birth, MRN, specimen and accession numbers, results,
  diagnoses, ordering provider notes, insurance member IDs, genetic results.
- **Retention.** Requisitions and test records 2 years; pathology reports and histology slides 10 years; cytology 5
  years; states may be longer; GDPR maximums in the EU.
- **Audit.** Every access to and change of a result (who viewed, who amended, previous value); report versions kept.
- **Platform.** P4 and P3.

### Doctor's office
- **Warnings.** HIPAA (US), CMIA (CA), Art 9 (EU), provincial health laws (CA) and NOM-004 (MX) apply; Magnetic does
  not yet sign a BAA or host in a certified health environment, so the business is for trial with sample data only;
  SUD treatment records need Part 2 consent; e-prescribing of controlled substances needs certified software
  *(unverified)*.
- **Sensitive.** All clinical content (problems, notes, vitals, medications, allergies, images), identity numbers (SSN,
  insurance member ID, NHS number, health card), date of birth with name, payment token.
- **Retention.** Chart retention by place: US state law (often 7-10 years, minors until majority plus a period)
  *(unverified)*; DE 10 years; FR up to 20 years for establishments *(unverified)*; ES at least 5 years; MX at least 5
  years; HIPAA documentation 6 years. Legal hold for claims.
- **Audit.** Read and write access log on every patient record (HIPAA audit controls), amendments appended not
  overwritten (right to amend), disclosures accounted for (accounting of disclosures, 6 years).
- **Platform.** P4.

### Dental office
- **Warnings.** As the doctor's office; radiographs are health records; dental board rules on record retention.
- **Sensitive.** As the doctor's office, plus radiographs and periodontal charts.
- **Retention, audit, platform.** As the doctor's office; P4.

### Retail and ecommerce
- **Warnings.** Card data stays with the payment provider (hosted checkout or hosted fields; the owner completes SAQ A);
  privacy notices and cookie consent are the owner's; EU distance selling gives 14 days' withdrawal; marketing email
  needs consent (EU, GB, CA) or opt-out (US CAN-SPAM); age-restricted goods need age checks; a shop aimed at children
  triggers COPPA; e-invoicing for B2B sales in DE, FR, ES, MX on the dates above; sales tax and VAT are the owner's.
- **Sensitive.** Payment method token; date of birth where kept for age checks; tax ID of business customers is
  personal for sole traders but not `sensitive`.
- **Retention.** Orders and invoices as books (5-10 years); customer accounts until closed plus a set period;
  marketing consent records as long as the consent is used plus the limitation period.
- **Audit.** Order and refund changes (who, when, amount); price changes; consent changes.
- **Platform.** P1 for real customer data; Magnetic's pages hosting a payment iframe keep a strict CSP.

### Salon
- **Warnings.** Stylists and the establishment need current licences where required; client health notes (allergies,
  patch tests, skin conditions) are health data in the EU and need explicit consent; payment through the provider.
- **Sensitive.** Client allergy, patch-test and medical notes; staff licence numbers are not secret, staff national
  IDs and bank details are; payment token.
- **Retention.** Bookings and sales as books; client notes while the client is active plus the limitation period
  (owner's setting); patch-test records often kept for insurance *(unverified)*.
- **Audit.** Changes to client notes and consent.
- **Platform.** None for a salon without health notes in the US; P1 with them or with EU clients.

### General contractor
- **Warnings.** Licence numbers on contracts and ads; permits and inspections are local; lien waivers must use the
  statutory form where one exists (California); home-improvement contracts need prescribed terms and cancellation
  notices; OSHA logs; certified payroll on public works; subcontractor insurance certificates.
- **Sensitive.** Worker national IDs, bank details; a homeowner's financing details; signatures on waivers are not
  `sensitive` but must be tamper-evident.
- **Retention.** Contracts, change orders, waivers and permits through the statute of repose for construction defects
  (4-10 years by state) *(unverified range)*; OSHA 5 years; certified payroll 3 years.
- **Audit.** Change orders and waivers versioned with who signed what and when; signed documents frozen.
- **Platform.** P1; P2 if it holds payroll.

### Law firm
- **Warnings.** Confidentiality and privilege are the lawyer's duty (Model Rule 1.6; SRA in GB; law societies in CA);
  trust money follows Rule 1.15 and IOLTA (US), SRA Accounts Rules (GB) or provincial rules; client identity checks
  under AML law; conflicts checks; Magnetic's AI agent reads matter data, which the lawyer must judge acceptable.
- **Sensitive.** Client identity documents and numbers, matter documents and notes, trust account numbers, opposing
  parties' data, criminal records (GDPR Art 10).
- **Retention.** Trust records 5 years after the representation (ABA; states vary); AML records 5 years after the
  relationship; files per firm policy and bar guidance (often 6-7 years) *(unverified)*; legal hold.
- **Audit.** Trust ledger append-only with reversing entries, monthly three-way reconciliation recorded; access log on
  matters.
- **Platform.** P2.

### Property manager
- **Warnings.** Fair housing in screening, advertising and accommodations; deposit caps, separate holding and return
  deadlines by place; tenant screening follows FCRA (US) and needs consent; rent receipts and deposit statements; in
  Spain and DE deposits are deposited or kept separate.
- **Sensitive.** Applicant SSN or national ID, income documents, bank account, screening and credit reports,
  disability or accommodation requests (health), immigration status.
- **Retention.** Leases, deposit records and ledgers through the tenancy plus the limitation period (3-6 years by
  place) *(unverified)*; rejected applications kept long enough to answer discrimination claims (2 years under HUD
  guidance) *(unverified)*, then deleted.
- **Audit.** Deposit and ledger entries append-only; screening decisions with reason codes.
- **Platform.** P2 (SSNs and credit reports trigger state breach laws).

### Nonprofit
- **Warnings.** Donation receipts must carry the required statements ($250+ US, quid pro quo over $75; Gift Aid
  declaration wording in GB; CRA receipt contents); donor lists are personal data and, for religious or political
  organizations, special-category data; fundraising consent rules (GB Fundraising Regulator, PECR).
- **Sensitive.** Donor bank account and card token, tax ID or SIN where kept, Gift Aid declaration details are
  personal but not secret; membership of a religious or political body (GDPR Art 9).
- **Retention.** Gift Aid 6 years (enduring declarations while gifts continue); US records for the return's
  limitation period; receipts as books.
- **Audit.** Receipts issued and voided, with who and when; declaration changes.
- **Platform.** P1.

### Farm
- **Warnings.** Restricted-use pesticide records within 14 days (US) and plant protection records in electronic form
  (EU from 2026); worker protection and H-2A housing and wage rules; livestock identification and movement records;
  produce safety records for covered farms.
- **Sensitive.** Worker national IDs, visa details and bank details.
- **Retention.** Pesticide records 2 years (US) or 3 years (EU); animal movement records 5 years for US cattle
  *(unverified)*; books as accounting.
- **Audit.** Who recorded an application and any later edit (inspection evidence).
- **Platform.** None for US sample use; P1 for workers' data; P2 if payroll held.

### Payroll and HR (any employer)
- **Warnings.** Wage-and-hour, tax withholding and filing are the employer's; I-9 forms kept separate; medical and
  leave reasons kept apart from the personnel file; background checks need FCRA disclosure; employee data is in CCPA
  scope in California; works councils in DE must agree to tools that monitor staff; EU pay transparency reporting.
- **Sensitive.** SSN, SIN, NI number, Steuer-ID, NIF/NIE, CURP and RFC; bank accounts; salary and pay history;
  health, disability, leave reasons; race, ethnicity, sex, union membership (EEO-1 and Art 9); background and criminal
  checks; immigration documents.
- **Retention.** US payroll 3 years, time cards 2, tax 4, I-9 3 years after hire or 1 after termination; DE 6-10 years;
  FR payslips 5 years; ES 4 years; GB 3 years after the tax year; CA 6 years; MX 5 years. Delete after the period
  (GDPR maximum).
- **Audit.** Every change of pay, bank account and role with who and when (payroll fraud is mostly bank-detail
  changes); read access to sensitive fields logged.
- **Platform.** P2.

## Platform prerequisites

Each prerequisite unblocks the businesses listed; a later one assumes the earlier ones.

**P0, today.** Sensitive fields encrypted in `$.server` and never logged; RDS storage encryption and TLS; Stripe's
hosted checkout. Enough for the catalog's test runs over sample data, and for US owners of a restaurant, retail shop,
salon without health notes, contractor without payroll, or farm without workers, who accept that Magnetic makes no
compliance claim. A service-provider contract under CCPA is still needed for owners in California's scope.

**P1, processor terms and data-subject tooling.** Unblocks real personal data for restaurant, retail and ecommerce,
salon (with health notes, given explicit consent), contractor, nonprofit, farm, and research labs without regulated
records, in every jurisdiction.
- Terms: an Art 28 DPA (also serving UK GDPR, CCPA service-provider terms, PIPEDA accountability, LFPDPPP encargado),
  a public subprocessor list (AWS, Anthropic, Stripe, the mail service, LinkedIn for sign-in), DPF certification or
  SCCs and the UK addendum for transfers, a Quebec transfer assessment owners can rely on, a privacy notice, and a
  breach process that tells controllers without undue delay.
- Product: per-person export and deletion across an org's datasets (designed for whole orgs in
  [magnetic-postgres.md](../design/magnetic-postgres.md); per data subject is new), retention and legal hold run by the
  authority, consent records, and backups whose expiry bounds how long deleted data lingers (7 days today).
- The agent: owners can turn the agent off for a dataset, and Anthropic's API terms (no training on API data) are named
  in the subprocessor list.

**P2, a security programme and record audit.** Unblocks payroll and HR, property manager, law firm, and payroll
inside any business.
- A written information security programme, risk assessment, MFA for staff and admins, access reviews, incident
  response, and a SOC 2 Type II report or ISO 27001 certificate (buyers of payroll and legal software ask for one; no
  law names it).
- Key management: sensitive fields encrypted with keys in AWS KMS, rotated, with per-org keys so one org's export or
  deletion cannot reach another's.
- A record audit trail (who changed which field of which record, when, through the agent or by hand) and a read log
  for sensitive fields, kept apart from app data and append-only like `audit_event`.
- State breach-notification readiness (SSNs, bank accounts and credit reports trigger every US state's law).

**P3, validated records and electronic signatures.** Unblocks GLP and FDA-bound research, clinical lab quality
records, and human-subjects studies.
- Part 11 and Annex 11: value-history audit trails that keep prior values, electronic signatures with name, time and
  meaning bound to the record version, a validation package (requirements, tests, traceability) per release, and
  change control over library parts used in a validated app. A linked library part that updates itself conflicts with
  validation: a validated app pins exact versions.

**P4, health hosting.** Unblocks doctor's office, dental office and clinical lab, and any business holding patient data.
- US: a signed AWS BAA with PHI only in HIPAA-eligible services; a BAA with Anthropic or the agent off for PHI
  (Anthropic offers BAAs for some API use *(unverified)*); BAAs offered to owners; HIPAA risk analysis and policies;
  access logs on every PHI record; 6-year documentation; logs and backups covered by the BAA. CMIA's software-provider
  clause makes Magnetic itself answerable in California *(unverified)*.
- EU: an EU region (data residency is not required by GDPR for ordinary data, but France's HDS certification requires
  a certified host with EEA hosting, and German health buyers ask for C5); a DPIA template for owners.
- GB, CA, MX: local health privacy law reviews; provincial residency expectations for health data in Canada
  *(unverified)*.

Waiting list: restaurant, retail, salon, contractor, farm and nonprofit wait only on P1 for real data; payroll and HR,
property manager and law firm wait on P2; the research lab waits on P3 for regulated records; doctor's office, dental
office and clinical lab wait on P4.

## Model requirements

What the library models and the authority need so canned businesses can meet these rules:

1. **Field classes.** `sensitive: true` stays and gains a class from a closed list: `identifier` (national, tax,
   insurance numbers), `payment` (processor tokens, bank accounts), `health` (including genetic and biometric),
   `special` (other GDPR Art 9 and Art 10 data: ethnicity, religion, politics, union, sex life, criminal), `child`.
   Setup warnings, export masking, read logging and P1-P4 gating key off the class.
2. **Retention.** A model declares retention rules: `keep` (an ISO 8601 duration), `from` (a date field such as
   `closedAt`, `endedAt`, `lastGiftAt`, or record creation), and `then` (`delete`, `anonymize` or `review`). A
   jurisdiction's reference set fills the minimum; the owner may lengthen it and may set a maximum for GDPR storage
   limitation. The authority runs expiry; a business's setup shows the periods it chose.
3. **Legal hold.** A hold on a dataset, a record or a person stops deletion and expiry until released; it records who
   placed it, why, and when, and is itself audited. Data-subject erasure answers "held" instead of deleting.
4. **Audit trail.** Per dataset, an append-only trail of create, change and delete: who (person or agent on whose
   behalf), when, which fields, and the app. Regulated models (`audit: 'values'`) also keep prior values, encrypted on
   the authority when the field is sensitive (Part 11, CLIA corrected reports, trust ledgers). Models with health or
   identifier fields log reads. Trails never enter `$.data` or logs.
5. **Append-only records.** Models whose records are evidence (`immutable: true`: invoices, trust ledger entries,
   signed waivers, lab reports, medical notes) refuse edits after finalization; corrections are new records that
   reference the original (rectifying invoice, reversing entry, amendment, corrected report). Spanish invoices also
   chain each record's hash to the previous one (Verifactu).
6. **Signatures.** A signature record: signer, time, meaning (`approved`, `reviewed`, `authored`), the version of the
   record signed, and a hash of it; a change after signing voids it.
7. **Consent records.** A `consent` model: person, purpose, lawful basis, the text version shown, method, time, and
   withdrawal; kinds include marketing, special-category processing, HIPAA authorization, Gift Aid declaration,
   parental consent (COPPA), screening consent (FCRA). Processing tied to a purpose checks for a live consent.
8. **Data-subject requests.** A person index that finds every record naming a person across an org's datasets
   (through references to the person model); export as JSON per person (GDPR Art 15/20, Law 25 portability, CCPA, ARCO);
   erasure that deletes or anonymizes what no retention rule or hold keeps and reports what it kept and why;
   rectification; a request log with due dates (one month GDPR, 45 days CCPA, 30 days PIPEDA).
9. **Residency tag.** An org records where its data lives (`us-east-2` today), so a business needing EU or health
   hosting can refuse to start where the platform lacks it.
10. **Minors.** A date-of-birth or `isMinor` field on a person model raises the COPPA, GDPR Art 8 and health-records
    rules for minors in setup.

## Sources
- HHS HIPAA: <https://www.hhs.gov/hipaa/for-professionals/security/index.html>,
  <https://www.hhs.gov/hipaa/for-professionals/regulatory-initiatives>
- Security Rule delay to July 2027: <https://www.fiercehealthcare.com/health-tech/feds-push-back-hipaa-security-rule-overhaul-july-2027>
- AWS HIPAA: <https://aws.amazon.com/compliance/hipaa-eligible-services-reference/>, <https://aws.amazon.com/artifact/faq/>
- CLIA records: <https://www.law.cornell.edu/cfr/text/42/493.1105>,
  <https://dph.illinois.gov/topics-services/health-care-regulation/clia/laboratory-record-retention-requirements.html>
- Part 11: <https://www.ecfr.gov/current/title-21/chapter-I/subchapter-A/part-11>
- GLP retention: <https://www.law.cornell.edu/cfr/text/21/58.195>
- PCI SAQ A: <https://www.pcisecuritystandards.org/faqs/1588>,
  <https://blog.pcisecuritystandards.org/faq-clarifies-new-saq-a-eligibility-criteria-for-e-commerce-merchants>
- GDPR: <https://eur-lex.europa.eu/eli/reg/2016/679/oj>; DPF appeal: <https://eur-lex.europa.eu/eli/C/2025/6610/oj>,
  <https://iapp.org/news/a/european-general-court-dismisses-latombe-challenge-upholds-eu-us-data-privacy-framework>
- Quebec P-39.1: <https://www.legisquebec.gouv.qc.ca/en/pdf/cs/P-39.1.pdf>;
  portability: <https://www.mccarthy.ca/en/insights/blogs/techlex/quebecs-portability-regime>
- Mexico LFPDPPP 2025: <https://www.diputados.gob.mx/LeyesBiblio/pdf/LFPDPPP.pdf>,
  <https://www.ey.com/es_mx/technical/tax/boletines-fiscales/nueva-ley-federal-proteccion-datos-personal-posesion-particulares>
- CCPA regulations 2025: <https://www.cppa.ca.gov/announcements/2025/20250923.html>, <https://cppa.ca.gov/regulations/ccpa_updates.html>
- COPPA 2025: <https://www.federalregister.gov/documents/2025/04/22/2025-05904/childrens-online-privacy-protection-rule>
- FTC Safeguards Rule: <https://www.federalregister.gov/documents/2023/11/13/2023-24412/standards-for-safeguarding-customer-information>
- Food Traceability Rule: <https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods>
- EU allergens: <https://food.ec.europa.eu/food-safety/labelling-and-nutrition/food-information-consumers-legislation_en>,
  <https://www.fsai.ie/business-advice/running-a-food-business/allergens/allergen-information-for-non-prepacked-food>
- ViDA: <https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en>
- Germany e-invoicing: <https://www.ihk.de/stuttgart/fuer-unternehmen/recht-und-steuern/steuerrecht/steuermeldungen/e-rechnungen>
- Germany retention (BEG IV): <https://www.ihk.de/karlsruhe/fachthemen/steuerrecht/aktuelles/neuer-inhalt4-buerokratieentlastungsgesetz-6347138>
- France e-invoicing: <https://www.economie.gouv.fr/tout-savoir-sur-la-facturation-%C3%A9lectronique-pour-les-entreprises>
- Spain Verifactu (RDL 15/2025, convalidation): <https://www.boe.es/boe/dias/2025/12/16/pdfs/BOE-A-2025-25695.pdf>
- GB e-invoicing 2029: <https://www.gov.uk/government/consultations/promoting-electronic-invoicing-across-uk-businesses-and-the-public-sector>
- Mexico retention (CFF art. 30): <https://mley.mx/CFF/articulo/30/>
- California deposits: <https://www.oag.ca.gov/system/files/media/Know-Your-Rights-Security-Deposits-English.pdf>
- Gift Aid: <https://www.gov.uk/guidance/gift-aid-declarations-claiming-tax-back-on-donations>
- IRS acknowledgements: <https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-contributions-written-acknowledgments>
- RUP records: <https://www.ams.usda.gov/rules-regulations/pesticide-records>, <https://www.law.cornell.edu/cfr/text/7/110.3>
- EU plant protection records: <https://www.legislation.gov.uk/eur/2009/1107/article/67>,
  <https://eur-lex.europa.eu/eli/reg_impl/2023/564/oj>
- California lien waivers: <https://www.cslb.ca.gov/consumers/legal_issues_for_consumers/Mechanics_Lien/Conditional_And_Unconditional_Waiver_Release_Form.aspx>
- ABA Rule 1.15: <https://www.americanbar.org/groups/professional_responsibility/publications/model_rules_of_professional_conduct/rule_1_15_safekeeping_property/>
- FLSA records: <https://www.dol.gov/agencies/whd/fact-sheets/21-flsa-recordkeeping>
