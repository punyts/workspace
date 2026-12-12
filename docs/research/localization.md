# Localizing business blocks

Status: research (2026-12-12).

This note covers what the library needs so that every bundle, app and business can carry texts in en, de, es and fr
as `locale` parts (`docs/design/business-blocks.md`, "Localization" and "Profiles and scaling"). It covers where
business terms in those languages can come from and under what licence, whether one code per language is enough,
what differs by country rather than by language, how translation can be made and checked without a human reviewer,
and what the library build should check. The owner does not read de, es or fr, so quality has to come from sources
and checks. Claims not confirmed against a primary source are marked "(unverified)".

## Summary
- Ship two sources and consult the rest. Unicode CLDR (Unicode-3.0) and ESCO (Commission reuse decision 2011/833/EU)
  may be shipped and adapted. The IATE bulk download is declared free of copyright and may be shipped with
  attribution; data from the IATE site, widget or API may not. Wikidata labels are CC0 but too noisy to ship
  unchecked. Microsoft Terminology, the IFRS Taxonomy labels, EN 16931's text and UNTERM are for consulting only:
  their terms forbid publishing for others to copy, require a licence, are CEN copyright, or are unstated.
- Formats come from CLDR through `Intl`; no glossary is needed for month names, numbers, plurals, currencies, units
  or list patterns. The code today formats by language only (`stateui-app/src/core/text/fill.ts` passes the text's
  language to `Intl`), so `de` always formats as Germany: `1.234,5`, never Swiss `1'234.5`. The profile's
  jurisdiction has to join the language to make the formatting locale.
- One `de`, `es` and `fr` is enough for texts if they are written in a neutral register and the terms that differ by
  country (tax names, ID numbers, payroll and legal terms) live in jurisdiction reference data, not in `locale`
  parts. Regional `locale` parts (`de-CH`, `fr-CA`, `es-MX`) should be sparse overlays over the plain language,
  holding only the strings that differ.
- Most of what looks like localization in a business app is jurisdiction: tax name and rates, invoice numbering and
  mandatory fields, e-invoicing mandates, address and phone formats, cash rounding, fiscal year. It belongs in
  reference sets keyed by country, written in each language.
- LLM translation constrained by a glossary is now competitive with dedicated MT engines for UI strings, but no
  peer-reviewed study tests UI strings with glossaries directly. Quality has to be checked mechanically:
  placeholders, plural forms, glossary terms, length, script, and a back-translation comparison.

## Terminology sources

| Source | Coverage in de, es, fr | Licence | Ship derived glossaries? |
|---|---|---|---|
| Unicode CLDR | Names of languages, scripts, territories, currencies (with plural forms), units; date, time, number and currency patterns; list patterns; plural and ordinal rules; week data (first day, weekend); currency digits and cash rounding; time zone names. Regional locales for de-AT, de-CH, fr-CA, fr-CH, es-MX, es-419 and many more | Unicode License v3 (SPDX `Unicode-3.0`) since CLDR 44; permissive with a notice | Yes, with the notice. Most of it is already in the runtime through `Intl` |
| IATE (EU term base) | All 24 EU languages; strong in tax, customs, law, finance; entries carry reliability scores and domains | Bulk download: the data "is not copyright protected"; the EU keeps copyright in the file's database structure and authorises its download and reproduction. Site, widget and API data are excluded and may hold third-party rights. Cite as "IATE, European Union, [year]" | Yes, from the bulk download only, with attribution. The widget data bars commercial use |
| Microsoft Terminology | About 100 languages, IT and UI vocabulary; TBX files. The Language Portal closed on 2023-06-30; the TBX files moved to the Download Center (current availability unverified) | Microsoft Learn Globalization License: use, copy and distribute, but distributors must impose equally protective terms, indemnify Microsoft, carry Microsoft's notice, and may not "publish the Globalization Materials for others to copy" | No. An Apache-2.0 seed is published for others to copy. Consult it to choose UI verbs |
| EN 16931-1 (EU e-invoice model) | About 160 business terms (BT-1 invoice number ...) with IDs; national language editions (DIN EN 16931-1 is German) | CEN and national bodies own the copyright; reproduction needs their permission | No for the text. The BT identifiers are references and may be used as concept keys; take the labels from IATE and government portals (e-rechnung-bund.de labels BT-1 "Rechnungsnummer") |
| IFRS Accounting Taxonomy labels | Translations in Japanese, Korean, Spanish and Ukrainian; none in German or French | IFRS Foundation copyright in all languages; a general licence for internal use; use in a product needs a licence agreement | No. Spanish labels may be consulted |
| ESCO | Occupations and skills in 28 languages, including de, es, fr, with alternative labels and ISCO codes | Commission Decision 2011/833/EU: reuse for any purpose free of charge; acknowledge ESCO; mark modified versions as adapted | Yes, with the acknowledgement. Good for job titles in payroll and HR |
| Wikidata | Labels and aliases for most business concepts in all three languages; lexemes | CC0 for the main, Property and Lexeme namespaces | Legally yes. Research finds cross-lingual labels often wrong as translations; use only as candidates checked against another source |
| UNTERM | UN official languages (en, fr, es, ru, zh, ar) plus some de; diplomatic, economic, statistical | No reuse terms found on the site (unverified) | No until terms are confirmed. Consult only |
| TERMIUM Plus (Canada) | English and French, with Canadian French usage (TPS, TVH, TVQ) | Open Government Licence – Canada (open.canada.ca dataset) | Yes, with the licence's attribution. The source for fr-CA |
| TERMDAT (Swiss Federal Chancellery) | de, fr, it, rm, en; Swiss law and administration | Free online access; reuse licence not found (unverified) | No until terms are confirmed. Consult for de-CH and fr-CH |

## Regional variants
**German.** Germany, Austria and Switzerland share the written standard with a few systematic differences. Swiss
Standard German never writes ß (ss instead), so a de-CH text must replace it; this is mechanical. Austria uses Jänner
for January (CLDR's de-AT gives "Jänner", checked with `Intl` in Node 26). Tax law names differ: Germany and Austria
say Umsatzsteuer (USt) in law and on invoices, Mehrwertsteuer in speech; Switzerland's law and invoices say
Mehrwertsteuer (MWST). Number formats differ: de-DE `1.234.567,5`, de-AT `1 234 567,5` (no-break space), de-CH
`1'234'567.5`.

**Spanish.** Spain and Latin America differ in everyday software vocabulary (ordenador and computadora, móvil and
celular) and in address: Spain uses vosotros for plural you, Latin America ustedes; es-419 is written with tú. Tax
and document vocabulary is shared at the top (factura, IVA, nómina) and differs below it: Spain's NIF and Mexico's
RFC, Mexico's CFDI and folio fiscal, Spain's Verifactu. Formats differ: es-ES `1.234.567,5` and `5/1/26`, es-MX
`1,234,567.5` and `05/01/26`. CLDR's es also leaves four-digit numbers ungrouped (`1234`, `12.345`). CLDR makes
es-419 the parent of es-MX and the other Latin American locales, so an es-419 overlay serves all of them.

**French.** France, Switzerland and Canada differ in tax names and some vocabulary. Canada's taxes are TPS (GST), TVH
(HST) and TVQ (QST); France's and Switzerland's is TVA. Québec usage prefers French coinages over anglicisms
(courriel for e-mail), and Québec's Charter of the French language (Bill 96) requires software sold there to be
available in French on terms at least as favourable as other versions. Formats differ: fr-FR `1 234 567,5` (narrow
no-break space) and `05/01/2026`; fr-CA `1 234 567,5` and `2026-01-05`; fr-CH `1'234'567,5` and `05.01.26` (all from
`Intl` in Node 26, which carries CLDR 47 or later).

**How products handle it.** BCP 47 tags and CLDR's inheritance: a lookup tries `fr-CA`, then `fr`, then the root.
CLDR's `parentLocales` adds intermediate parents where truncation picks the wrong one: es-MX falls back to es-419
before es, en-IN to en-001 before en. Android special-cased es-MX and es-US to es-419 for the same reason. Products
generally ship one full translation per language and sparse regional overlays (Microsoft, Android, Odoo's es_419
over es). stateui-app's `matchLanguage` already prefers the plain language code over another region's code.

## Jurisdiction differences
These depend on the country of the business (the profile's jurisdiction) or of the counterparty, whatever the
language.

| Jurisdiction | Indirect tax | Invoice numbering and content | E-invoicing | Fiscal year |
|---|---|---|---|---|
| EU (general) | VAT, rates per member state | Art. 226 VAT Directive: a sequential number in one or more series that identifies the invoice uniquely; supplier and buyer VAT IDs, dates, net per rate, VAT amount | ViDA (Directive (EU) 2025/516, adopted 2025-03-11): EN 16931 accepted everywhere; issuer no longer needs consent; intra-EU digital reporting from 2030-07-01 | Per member state |
| DE | Umsatzsteuer: 19 %, 7 % | §14(4) UStG: a consecutive number from one or more series, given once (the "consecutive" wording is from the statute as recalled, unverified here) | Receive since 2025-01-01; issue from 2027-01-01 above EUR 800,000 turnover, all from 2028-01-01; XRechnung or ZUGFeRD (EN 16931) | Calendar year usual; a different Wirtschaftsjahr allowed |
| AT | Umsatzsteuer: 20 %, 13 %, 10 % (unverified) | EU rules; consecutive number | B2G only (unverified) | Calendar year usual |
| CH | MWST / TVA / IVA (not EU) | Art. 26 MWSTG: supplier name and MWST number (CHE-...MWST), recipient, date, description, amount, rate and tax; an invoice is owed on request; no signature | No mandate found; QR-bill is the payment slip (whether required unverified) | Free choice |
| FR | TVA: 20 %, 10 %, 5.5 %, 2.1 % | A unique number in a continuous chronological sequence (unverified here); from 2026-09-01 the buyer's SIREN, the transaction type, the VAT-on-receipts option and the delivery address | Receive from 2026-09-01; issue: large and mid-sized from 2026-09-01, SMEs from 2027-09-01, through approved platforms | Free choice |
| ES | IVA (IGIC in the Canaries, IPSI in Ceuta and Melilla) | Correlative numbering within series (RD 1619/2012, unverified here) | Verifactu: chained, hashed invoice records from invoicing software; dates moved more than once: January and July 2027 under RDL 15/2025, a 2026-11 report says 2028-10-06 (check the BOE). TicketBAI in the Basque Country; B2B e-invoicing under Crea y Crece pending | Calendar year usual |
| GB | VAT: 20 %, 5 %, 0 % | VAT Notice 700/21: a unique sequential number (unverified here) | Making Tax Digital for VAT records; all VAT invoices electronic from April 2029 (announced at Budget 2025) | Companies: accounting reference date; tax year for individuals 6 April |
| US | No VAT; state and local sales tax in 45 states and DC, economic nexus since Wayfair (2018) (general knowledge, unverified here) | No federal invoice content rules | No mandate | Free choice; federal government 1 October |
| CA | GST 5 %, or HST in participating provinces; PST in some; QST in Québec | Tiers since 2021-04-20: under CAD 100 name, date, total; CAD 100 to 499.99 adds the GST/HST number and tax; CAD 500 and up adds buyer and terms (sources conflict on the old CAD 30 and 150 tiers). GST number: 15-character BN ending RT0001; Québec adds the QST number | No mandate | Corporations choose; individuals calendar year; government 1 April |
| MX | IVA 16 % (8 % border zone) | CFDI 4.0: RFC of both parties, the recipient's registered name, fiscal postal code and tax regime, `UsoCFDI` compatible with the regime; a PAC validates, stamps and gives the UUID (folio fiscal); series and folio are the issuer's own | Every invoice is a stamped CFDI (since 2014 at least, unverified) | Calendar year by law (CFF art. 11) |

Further differences that follow the country, not the language:

- **Formats.** Short dates, number grouping and the first day of the week (from `Intl.Locale#getWeekInfo` in Node 26):

  | Locale | Number | Short date | Week starts |
  |---|---|---|---|
  | en-US | 1,234,567.891 | 1/5/26 | Sunday |
  | en-GB | 1,234,567.891 | 05/01/2026 | Monday |
  | en-CA | 1,234,567.891 | 2026-01-05 | Sunday |
  | fr-CA | 1 234 567,891 | 2026-01-05 | Sunday |
  | es-MX | 1,234,567.891 | 05/01/26 | Sunday |
  | de-DE | 1.234.567,891 | 05.01.26 | Monday |
  | de-AT | 1 234 567,891 | 05.01.26 | Monday |
  | de-CH | 1'234'567.891 | 05.01.26 | Monday |
  | fr-CH | 1'234'567,891 | 05.01.26 | Monday |
  | fr-FR | 1 234 567,891 | 05/01/2026 | Monday |
  | es-ES | 1.234.567,891 | 5/1/26 | Monday |

- **Addresses.** Google's libaddressinput holds per-country address formats, required fields, postal code patterns
  and subdivision names; its code is Apache-2.0 and its data CC-BY 4.0, so a derived reference set may ship with
  attribution. Its live service (chromium-i18n.appspot.com) has no service level; copy the data, do not call it.
- **Names.** All ten jurisdictions write given name before family name. Spanish-speaking countries use two family
  names (paternal, maternal); a single `familyName` field truncates them. Keep `givenName`, `familyName` and a
  free `displayName`.
- **Phones.** libphonenumber (Apache-2.0; the JavaScript port libphonenumber-js is MIT) holds per-country numbering
  plans. Store E.164 and format for display by the number's country, not the person's language.
- **Currencies and rounding.** Currency is the jurisdiction's, not the language's (es may mean EUR or MXN; fr EUR,
  CHF or CAD). CLDR's currency data holds digits and cash rounding per currency; CHF cash amounts round to 0.05 and
  CAD cash to 0.05 since the penny's withdrawal (CLDR values unverified here). `Intl.NumberFormat` accepts
  `roundingIncrement: 5` (`CHF 12.34` shows as `CHF 12.35`), but that is display; the stored total must be rounded
  by logic, with the difference on a rounding line. No ESTV rule requiring 0.05 rounding of VAT on invoices was
  found.
- **Fiscal year and week.** As in the table; the fiscal year is the owner's setting with the jurisdiction's default.

## Translation process and checks
**Machine translation now.** A 2025 vendor blind study found LLM engines slightly ahead of DeepL on strings that
included variables (Localize, six languages); DeepL reports that general LLMs at high reasoning settings reach
competitive quality on some pairs. The WMT 2025 terminology task shows supplied glossaries help most when the base
system is already good. An EAMT 2026 paper compares LLM translation given glossaries and style guides with DeepL and
Google given none, which flatters the LLM. No peer-reviewed comparison on UI strings with glossaries was found. The
practical reading: an LLM given the string, its context (component, screen, model field), the glossary entries that
match, and the style rules, does as well as a dedicated engine, and the residual errors are terminology, register
(du/Sie, tu/vous) and length, all of which can be checked.

**Glossary-constrained translation.** Put the matching glossary entries in the prompt per string, with forbidden
alternatives ("Rechnung, not Faktura"), then verify that the target uses the required term. This is the WMT
terminology task's setting and what CAT tools do with TBX term bases.

**Formats.** XLIFF is the exchange format for strings (2.1 is the OASIS standard; 2.2, a Committee Specification of
2025-03-13, adds a module for plural, gender and select). TMX 1.4b (2005) is still the translation memory exchange
format; TBX 3.0 (ISO 30042:2019) is the term base format. The library needs none of them internally: its `locale`
parts are already the store, and the glossary can be a reference set. Export to XLIFF and TBX only if outside
translators are ever used.

**Messages.** Unicode MessageFormat 2.0 became stable in CLDR 47 (2025-03-13); ICU 76 had tech previews; a TC39
`Intl.MessageFormat` proposal exists (its stage in 2026 unverified). StateUI's texts already carry plural forms by
`Intl.PluralRules` categories and typed placeholders (`fill.ts`), which covers counts. Gender agreement is not
covered; business UI rarely needs it if texts avoid addressing a person by gender.

**Length.** IBM's table, as reproduced by Salesforce: strings of 1 to 10 English characters grow 100 to 200 %, 11 to
20 grow 80 to 100 %, 21 to 30 grow 60 to 80 %, over 70 grow about 30 %. Per language, German grows 10 to 35 %,
French 15 to 20 %, Spanish 15 to 25 % on average. Microsoft advises 30 % room in dialogs and 100 % in messages.

**Pseudo-localization.** ICU and Android reserve `en-XA` (accented, expanded by a fixed ratio, bracketed) and `en-XB`
(bidirectional); Windows uses `qps-ploc`. Brackets show truncation (a string ending in an ellipsis, not `]`) and
concatenation (two bracketed pieces in one sentence). A generated `en-XA` overlay over every app, rendered in the
existing screenshot runs at phone width, finds clipped labels without any translation.

**Checks that replace a reviewer.** Each check is mechanical and runs per string:

1. Every placeholder of the source appears in the target with the same name and format, and no other.
2. The target holds every plural form the language needs (`Intl.PluralRules(lang).resolvedOptions()`), and no
   form the source lacks a meaning for.
3. Glossary: where the source contains a glossary term, the target contains its required translation, and no
   forbidden alternative appears.
4. Length: the target's length relative to the source stays within the IBM band for its source length, and within
   the component's own limit where one exists (button, tab, column header).
5. Language and script: the target is detected as the right language and is not the source copied; de-CH holds
   no ß; fr places a no-break space before `: ; ? !` (fr-FR) or not (fr-CA, unverified convention).
6. Register: German uses Sie forms consistently (no du, dein); French vous; Spanish one consistent choice per
   variant (tú for es-419, a decision to make for es).
7. Back-translation: the target translated back to English by a different model is compared with the source by
   embedding similarity; low scores go to a second translation and a vote.
8. Consistency: one source string has one translation per language across the library (a translation memory built
   from the existing `locale` parts and component locales).
9. Render: pseudo-localized and real overlays render without overflow in the screenshot runs.

## Recommendations
1. **The glossary to build first: invoicing and tax.** About 150 concepts keyed by EN 16931 business term IDs where
   one exists (BT-1 invoice number, BT-2 issue date, BT-31 seller VAT ID ...), plus the reference set labels of
   finance, payroll and inventory. Labels from IATE (bulk download) for de, es, fr; Canadian French from TERMIUM
   Plus; job titles from ESCO; country, currency, unit and language names from CLDR, not translated at all. Wikidata
   only as a candidate checked against one of these. Store it as a library reference set with a source and licence
   per entry, so the build can print the attributions.
2. **Fallback chain.** For texts: `language-REGION` overlay, then the CLDR parent (es-419 for Latin American
   Spanish), then the plain language, then the app's default language, then en. For formats: the person's language
   joined to the profile's jurisdiction (`de` + CH = `de-CH`), passed to `Intl` with `Intl.getCanonicalLocales`;
   the currency from the jurisdiction or the record, never from the language. Ship full `de`, `es`, `fr`; add
   `de-CH` (generated by replacing ß, plus Swiss tax terms), `fr-CA` and `es-419` as sparse overlays only where the
   glossary marks a regional term.
3. **What goes where.** `locale` parts hold the words people read: screen texts, reference set labels, setup
   questions, help, the names in the data org's datasets. Jurisdiction reference data holds facts by country:
   tax names (as labels in each language, keyed by country, so "VAT" is USt in DE, MWST in CH, TVA in FR, IVA in
   ES and MX, GST/HST in CA), rates, invoice numbering rules (`gapless`), mandatory fields, e-invoice formats and
   dates, ID formats (USt-IdNr., SIREN, NIF, RFC, BN), address formats, cash rounding, fiscal year default, week
   start. A text that names a tax takes it from the jurisdiction (`{taxName}`), never hard-codes "VAT".
4. **Fix formatting to use the jurisdiction.** `formatText` takes only the language today; give it the formatting
   locale (language plus jurisdiction) and add a currency format, or every Swiss, Austrian, Mexican and Canadian
   business sees German, Spanish or French number and date formats.
5. **Build checks.** The library build fails when a part's text lacks de, es or fr (as designed), and also when any
   of checks 1 to 3, 5 and 8 above fails; checks 4 and 6 warn; checks 7 and 9 run in the translation step and the
   screenshot runs, not on every build. The build also prints the attribution list for shipped sources (CLDR,
   IATE, ESCO, TERMIUM Plus, libaddressinput data).

## Sources
- Unicode CLDR: https://cldr.unicode.org/ ; CLDR 47 release (MessageFormat 2.0 stable):
  https://blog.unicode.org/2025/03/unicode-cldr-47-release-messageformat-2.html ; licence:
  https://unicode.org/license.html ; CLDR 45 notes: https://cldr.unicode.org/index/downloads/cldr-45
- IATE legal notice: https://online-help.iate.europa.eu/general-info/legal-notice/ ; download:
  https://online-help.iate.europa.eu/technical-info/iate-download/
- Microsoft Learn Globalization License: https://learn.microsoft.com/en-us/globalization/license-agreement ;
  Microsoft Terminology: https://learn.microsoft.com/en-us/globalization/reference/microsoft-terminology ; portal
  closure: https://en.wikipedia.org/wiki/Microsoft_Language_Portal
- EN 16931 copyright: https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/Obtaining+a+copy+of+the+European+standard+on+eInvoicing
  ; German field labels: https://e-rechnung-bund.de/en/invoice-data-and-required-fields/
- IFRS Taxonomy translations: https://www.ifrs.org/issued-standards/ifrs-taxonomy/ifrs-taxonomy-translations/ ;
  intellectual property: https://www.ifrs.org/legal/intellectual-property/
- ESCO download and reuse: https://esco.ec.europa.eu/en/use-esco/download ; FAQ: https://esco.ec.europa.eu/en/about-esco/faq
- Wikidata licensing: https://www.wikidata.org/wiki/Wikidata:Licensing ; cross-lingual label quality:
  https://arxiv.org/pdf/2206.08709v1.pdf
- UNTERM: https://unterm.un.org/unterm2/en
- TERMIUM Plus open data: https://open.canada.ca/data/en/dataset/94fc74d6-9b9a-4c2e-9c6c-45a5092453aa ;
  https://www.canada.ca/en/translation-bureau/create-language-tools.html
- TERMDAT: https://www.bk.admin.ch/en/termdat-the-federal-administrations-terminology-database
- Umsatzsteuer and Mehrwertsteuer: https://eclear.com/article/mehrwertsteuer-or-umsatzsteuer-what-is-the-correct-term/
- Latin American Spanish at Google: https://multilingual.com/?p=123012 ; Microsoft locale fallback:
  https://learn.microsoft.com/globalization/locale/fallback
- Bill 96: https://www.deepl.com/en/blog/translation-for-quebecs-bill-96 ;
  https://www.millerthomson.com/en/insights/publications/doing-business-in-canada/special-considerations-doing-business-in-quebec-civil-law-language-compliance/
- libaddressinput: https://github.com/google/libaddressinput ;
  https://chromium.googlesource.com/chromium/src/+/refs/heads/main/third_party/libaddressinput/README.chromium
- Swiss cash rounding: https://help.abaninja.ch/en/settings/accounting/currencies/rounding-to-5-cents-in-chf.html ;
  https://www.vertec.com/en-de/kb/rundungsdifferenzen ; ECMA-402 cash rounding: https://github.com/tc39/ecma402/pull/839
- Swiss invoices, Art. 26 MWSTG: https://lawbrary.ch/law/art/MWSTG-v2020.01-en-art-26/print ;
  https://norman.finance/ch/en/blog/invoice-requirements-switzerland
- Germany e-invoicing: https://www.vatupdate.com/2026/09/27/germany-e-invoicing-b2b-mandate-timeline-and-compliance/ ;
  https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/eInvoicing%2Bin%2BGermany
- France: https://www.service-public.gouv.fr/entreprendre/vosdroits/F31808?lang=en ;
  https://entreprendre.service-public.gouv.fr/actualites/A15683?lang=en ;
  https://www.cleartax.com/fr/en/france-einvoicing-mandatory-fields
- Spain Verifactu: https://www.grantthornton.es/en/insights/tax/verifactu-postpones-its-entry-into-force-to-2027/ ;
  https://www.fiskaly.com/blog/verifactu-crea-crece-law-enforcement-updates
- Mexico CFDI 4.0: https://docs.invopop.com/compliance/mexico ;
  https://www.bbva.com/es/mx/empresas/cfdi-4-0-sat-requisitos-errores-y-como-evitar-multas/ ; fiscal year (CFF
  art. 11): https://sdv.com.mx/compendio/codigo-fiscal/articulo-11/
- Canada invoices: https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-receipts-invoices.html
  ; https://www.revenuquebec.ca/en/businesses/consumption-taxes/gsthst-and-qst/collecting-gst-and-qst/preparing-invoices/
  ; fiscal period: https://www.canada.ca/en/revenue-agency/services/tax/businesses/small-businesses-self-employed-income/business-income-tax-reporting/fiscal-period-income-tax-purposes.html
- UK e-invoicing 2029: https://www.gov.uk/government/consultations/promoting-electronic-invoicing-across-uk-businesses-and-the-public-sector/outcome/promoting-electronic-invoicing-across-uk-businesses-and-the-public-sector-consultation-response
  ; accounting reference date: https://www.gov.uk/government/publications/life-of-a-company-annual-requirements/life-of-a-company-part-1-accounts
- ViDA: https://nortonrosefulbright.com/de-de/wissen/publications/7f7569e5/vat-in-the-digital-age-vida-package-finally-adopted
  ; https://www.revenue.ie/en/vat/vida-vat-modernisation/einvoicing-and-digital-reporting-changes.aspx
- LLM and MT quality: https://localizejs.com/articles/what-a-blind-ai-translation-study-reveals-about-modern-localization
  ; https://www.deepl.com/en/blog/should-you-still-care-about-translation-quality ;
  https://aclanthology.org/2026.eamt-2.24.pdf ; WMT 2025 terminology task: https://arxiv.org/pdf/2510.17504
- XLIFF 2.2: https://docs.oasis-open.org/xliff/xliff-core/v2.2/xliff-core-v2.2-part1.html ; formats overview:
  https://learn.microsoft.com/en-us/globalization/localization/localization-file-formats
- Text expansion: https://www.w3.org/International/articles/article-text-size ;
  https://spring-20.lightningdesignsystem.com/guidelines/localization
- Pseudo-localization: https://learn.microsoft.com/globalization/methodology/pseudolocalization ;
  https://developer.android.com/guide/topics/resources/pseudolocales ; https://unicode-org.atlassian.net/browse/CLDR-9819
- Format and week data: `Intl` in Node v26.5.0, run 2026-12-12 in this workspace.
