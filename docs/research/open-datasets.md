# Open datasets for the data org

Status: research (2026-12-12).

This catalog lists candidate datasets for the data org (seed owner 10, address name `data`,
[business-blocks.md](../design/business-blocks.md), "Data: sample, open and the owner's own"). A dataset ships there only
if its licence allows redistribution as a collection and derived works, because we reshape records into library models
and translate labels into de, es and fr, and a free pack (`terms.licence: free`, [packs.md](../design/packs.md)) lets a
taker copy it into anything. Each licence was read on the publisher's own page where the page could be fetched; where it
could not, the entry says so and marks the claim unverified. The mapping column names the closest model or reference set
in `statenet/seed/4` (524 models, 399 reference sets). No dataset was downloaded. This is research, not legal advice.

Verdicts: **ship** (in the data org, as records of our models), **link** (the owner fetches it; we ship no copy),
**avoid**. Priority: **first** (the first release) or **later**.

## Summary

| Dataset | Holds | Licence | Redistribute and derive | de/es/fr labels | Maps to | Verdict |
|---|---|---|---|---|---|---|
| Unicode CLDR | territories, regions (M49), currencies and minor units, languages, time zones, units, subdivisions, formats | Unicode License v3 | yes, with notice | yes | `universal.contactMechanism.country`, `universal.quantity.currency`, `universal.timePeriod.timeZone`, units; no language or subdivision set | ship, first |
| IANA tz database | zones, links, rules | public domain | yes | via CLDR | `universal.timePeriod.timeZone` | ship, first |
| ISO 3166 / 4217 / 639 from ISO | code lists | codes free to use; ISO's text and products sold | codes yes; ISO files unclear | no | as CLDR | take codes from CLDR |
| ISO 639-3 (SIL) | 7,000+ language codes | SIL terms | no means to redistribute | no | none | avoid; CLDR languages |
| UN M49 | region codes | UN copyright, terms unverified | unverified | no | none | take from CLDR |
| GeoNames | places, admin areas, alternate names, postal codes | CC BY 4.0 | yes, credit | yes (alternate names) | `common.place.place` | ship, first (postal codes, admin1); later (places) |
| Natural Earth | boundaries, populated places | public domain | yes | yes (26 locales via Wikidata) | `common.place.place`; no geometry model | ship, later |
| OpenStreetMap | everything mapped | ODbL 1.0 | share-alike | yes | `common.place.place` | link |
| UN/LOCODE | 100,000+ trade locations | personal, non-commercial | no (site terms) | no | `common.place.place` | avoid until UNECE confirms |
| US Census gazetteer, FIPS, ZCTA | states, counties, places, ZCTAs | US government work | yes | no | `common.place.place` | ship, later |
| USPS ZIP products | ZIP codes | commercial | no | no | none | avoid |
| La Poste codes postaux (FR) | 39,000 commune-postcode rows | Licence Ouverte 2.0 | yes, credit | fr | none (postal code) | ship, first |
| INE municipios (ES) | municipality codes | CC BY 4.0 | yes, credit | es | `common.place.place` | ship, later |
| Deutsche Post PLZ (DE) | postcode areas | licensed, notice required | unverified | de | none | avoid; GeoNames DE |
| QUDT | units, quantity kinds | CC BY 4.0 | yes, credit | partial | `universal.quantity.*Unit`, `science.observation.measurementUnit` | ship, first |
| UCUM | unit grammar and table | UCUM licence | redistribute unchanged only; no derivatives | no | unit code field | link; use codes as identifiers |
| UN/CEFACT Rec 20 | trade unit codes | "UN/CEFACT standards" CC BY 4.0 (footer) | probably; unverified | no | unit code field | ship, later, after check |
| NAICS 2022 (US) | 1,012 industries | US government work | yes | fr (StatCan), es (INEGI) | none (industry set) | ship, first |
| NAICS Canada 2022 | NAICS in en and fr | Statistics Canada Open Licence | yes, credit | fr | none | ship, first (fr labels) |
| SCIAN México | NAICS in es | INEGI terms, unverified | unverified | es | none | ship, later, after check |
| ISIC Rev. 4 / 5 | world industries | UN copyright, terms unverified | unverified | Rev. 4 in un languages | none | link until UNSD confirms |
| NACE Rev. 2.1 | EU industries | Commission reuse (CC BY 4.0) | yes, credit | yes | none | ship, first |
| SIC (US 1987) | old US industries | US government work | yes | no | none | avoid (obsolete) |
| UNSPSC | products and services | UNDP, account required | unverified | some | `business.product.productCategory` | avoid until UNDP confirms |
| GS1 GPC | consumer product bricks | GS1 terms, unverified | unverified | yes | `business.product.productCategory` | avoid until GS1 confirms |
| HS (WCO) | commodity nomenclature | WCO owns, permission needed | no | no | none | avoid |
| US HTS | US tariff schedule | US government work (in the US) | yes in the US; HS text owned by WCO | no | none | link |
| EU CN | EU tariff nomenclature | EUR-Lex legal text | yes (EU law); HS text owned by WCO | yes | none | later, after WCO check |
| UN CPC | products | UN copyright, terms unverified | unverified | some | none | link |
| ECB reference rates | 29 currencies against EUR, daily | ECB statistics reuse policy | yes, source quoted, values unmodified | no (codes) | `universal.quantity.exchangeRate` | ship, first |
| EU VAT rates (TEDB) | VAT rates by country | Commission reuse, page unverified | probably | yes (EU) | `business.tax.taxRate` | ship, later |
| US sales tax (SST rate and boundary files) | rates for 24 member states | free to use; terms unverified | unverified | no | `business.tax.taxRate` | link |
| French PCG | chart of accounts | official regulation text | probably (public text); unverified | fr | `business.accounting.ledgerAccount` | ship, later |
| DATEV SKR03 / SKR04 | German charts | DATEV, terms not found | unverified | de | `business.accounting.ledgerAccount` | avoid; write our own |
| US GAAP taxonomy | XBRL elements | FAF terms: no modification | no derivatives | no | `business.accounting.ledgerAccount` | avoid |
| IFRS taxonomy | XBRL elements | commercial licence needed | no | yes | as above | avoid |
| vacanza/holidays | holiday rules, 250 countries | MIT | yes | yes (many countries) | `universal.timePeriod.calendarException` | ship, first (generated) |
| date-holidays | holiday rules, 206 countries | data CC BY-SA 3.0 | share-alike | yes | as above | avoid |
| Nager.Date | holidays API | code MIT, data licence not stated | unverified | local names | as above | link |
| USDA FoodData Central | nutrients of foods | CC0 / public domain | yes | no | `personal.recipes.food` (thin) | ship, first |
| Open Food Facts | 3M+ packaged products | ODbL, DbCL; images CC BY-SA 3.0 | share-alike | yes | `business.product.product` | link |
| EU 14 allergens | Regulation 1169/2011 Annex II | EUR-Lex reuse | yes | yes (official texts) | none | ship, first |
| US major allergens | 9 allergens (FALCPA, FASTER Act) | US government work | yes | no | none | ship, first |
| FDA Food Code | temperatures, times | US government work | yes | no | none | ship, first (small set) |
| ICD-10-CM | US diagnoses | US government adaptation, WHO authorised | yes in practice; see entry | no | `personal.health.conditionCode` | ship, later |
| WHO ICD-10 / ICD-11 | diagnoses | CC BY-ND 3.0 IGO | no adaptation; translations need agreement | WHO's own | as above | link |
| LOINC | lab tests | LOINC licence | redistribute with notice; content unchanged | yes (variants) | `personal.health.labResult` | ship, later (subset, verbatim) |
| SNOMED CT | clinical terms | affiliate licence | no | yes (licensed) | none | avoid |
| RxNorm prescribable content | US drugs | public domain subset | yes | no | `personal.health.medication` | ship, later |
| NDC directory | US drug products | openFDA CC0 | yes | no | `personal.health.medication` | ship, later |
| CPT | procedures | AMA, licence per user | no | no | none | avoid |
| HCPCS Level II | supplies, services | CMS public use file | yes (CMS file) | no | `industry.healthcare.claim.claimLine` | ship, later |
| NPI registry | 8M+ providers | FOIA-disclosable | yes, but personal data | no | `personal.health.careProvider` | link |
| CVX | vaccine codes | CDC, no licence stated | probably public domain | no | `personal.health.immunization` | ship, later |
| ChEBI | chemical entities | CC BY 4.0 | yes, credit | no | `science.chemistry.compound.*` | ship, later |
| PubChem | compounds | NLM public domain, third-party parts | partly | no | as above | link |
| GHS hazard statements (EU CLP Annex III) | H and P statements | EUR-Lex reuse | yes | yes (official texts) | `science.material.hazardClass` | ship, first |
| GHS pictograms (UNECE) | 9 pictograms | terms not found | unverified | n/a | `science.material.hazardClass` | draw our own |
| NCBI Taxonomy | names | public domain (NCBI notice; data.gov says ODbL) | conflicting | no | `science.taxon.taxonName` | link; use GBIF |
| GBIF Backbone | 7.7M name usages | CC BY 4.0 | yes, credit | vernacular names | `science.taxon.taxonName` | ship, later (subsets) |
| OBI | investigation terms | CC BY 4.0 | yes, credit | no | `science.investigation.*` | ship, later |
| O*NET 30.x | 900+ occupations, tasks, skills | CC BY 4.0 | yes, credit and change note | no | none (occupation set) | ship, first |
| ESCO v1.2.1 | 3,000+ occupations, 13,000+ skills | Commission reuse | yes, credit, mark adaptations | 28 languages | `business.humanResources.skill` | ship, first |
| ISCO-08 | world occupations | ILO copyright, pre-2023, no CC | no (permission) | via ESCO | none | link; ISCO codes come with ESCO |
| SOC 2018 | US occupations | BLS public domain | yes | no | none | ship, first |
| BLS OEWS wages | wages by occupation and area | BLS public domain | yes | no | none | ship, later |
| NCES CCD | US public schools | US government work, unverified | probably | no | none (school) | ship, later |
| Wikidata | labels in every language | CC0 | yes | yes | label source | ship, first (label fill) |
| data.gov / EU Open Data Portal | catalogues | per dataset | per dataset | per dataset | per dataset | sources, not datasets |

## Datasets

### Places and codes

**Unicode CLDR.** Territories with M49 containment ([CLDR containment][cldr-m49]), currencies with their minor-unit
digits, languages, time zone names and exemplar cities, unit names, subdivision names and date, number and list formats,
in hundreds of locales. Release 48.2 (2026-03-17); 49 is listed for 2026-10-22; about one major release a year, XML and
JSON ([downloads][cldr-dl]). Licence: Unicode License v3; free to copy, modify and distribute if the copyright and
permission notice accompanies every copy or its documentation ([licence][unicode-lic]). Maps to the country, currency
and time zone sets (each holds 4 to 10 values now) and the unit sets; the library has no language or subdivision set.
Labels: de, es and fr are in CLDR for every territory, currency, language and zone. Verdict: **ship, first**. It is also
the cleanest route to ISO 3166-1, ISO 3166-2 codes, ISO 4217 and ISO 639-1/2 codes and to M49, without copying ISO's or
the UN's files.

**IANA time zone database.** Every zone, link and offset rule; release 2026f (2026-10-27), several releases a year
([IANA][iana-tz]). Licence: the database "is in the public domain" ([tz-link][tz-link]). Maps to
`universal.timePeriod.timeZone` (camelCase keys, IANA name in `description`). Labels: none; take zone names from CLDR.
Verdict: **ship, first**.

**ISO 3166-1/2, ISO 4217, ISO 639 from ISO.** ISO's own pages refused automated fetches. Secondary sources report that
ISO allows free use of the codes while it sells the code collection with names and updates, and that datahub.io marks
its ISO-derived columns "licence unclear" ([search summary][datahub-cc], [datasets/country-codes][gh-country-codes]).
SIX, the ISO 4217 maintenance agency, publishes List One in XLS and XML "free of charge" with no stated licence
([SIX][six]). Verdict: use the codes, take names and minor units from CLDR; do not copy ISO's or SIX's files.
Unverified: ISO's current wording.

**ISO 639-3 (SIL).** The registration authority's terms allow the codes in products with attribution but forbid a
product that "provide[s] a means to redistribute the code set" ([SIL terms][sil]). A data org pack is such a means.
Verdict:
**avoid**; ship CLDR's language list (ISO 639-1/2 and the 639-3 codes CLDR itself uses).

**UN M49.** Region and country codes for statistics ([UNSD M49][m49]). No reuse licence found; the 1999 print edition
says "All rights reserved". CLDR carries the M49 region codes and containment. Verdict: take from CLDR.

**GeoNames.** About 12 million place names with admin codes and alternate names, daily dumps; postal codes as a
separate download ([export][geonames]). Licence: CC BY 4.0; credit GeoNames with a link ([zip readme][geonames-zip]).
The postal file for GB adds a Royal Mail copyright notice; Chile, Ireland and Malta are truncated for copyright reasons.
Maps to `common.place.place`; the library has no subdivision set or postal code model. Labels: alternate names include
de, es and fr. Verdict: **ship, first** for admin-1 subdivisions and postal codes of us, de, es, fr (not gb without the
Royal Mail notice); **later** for cities (cities15000).

**Natural Earth.** Country, admin-1 and populated-place vectors at 1:10m to 1:110m. Licence: public domain, credit
unnecessary ([terms][ne-terms]); names localized in 26 locales from Wikidata (CC0) ([Natural Earth][ne-pov]). Maps to
`common.place.place`; the library has no geometry model. Verdict: **ship, later**, when a map needs boundaries.

**OpenStreetMap.** Licence: ODbL 1.0; credit "OpenStreetMap contributors"; a derived database may be distributed "only
under the same license" ([copyright][osm]). For us: any dataset we derive from OSM must itself be ODbL, carry OSM's
attribution, and pass the same terms to takers, which contradicts a free pack that a taker may copy into anything.
Verdict: **link**; an owner who wants OSM fetches it into their own workspace.

**UN/LOCODE.** About 100,000 trade and transport locations, two releases a year (2025-1 is the latest official one;
a pre-release updates continuously) ([publications][locode-pub]). The UN/LOCODE terms permit downloading and copying for
"personal, non-commercial use", without the right to redistribute or "create derivative works" ([terms][locode-terms]).
The site footer says "All UN/CEFACT standards are free to use under CC By 4.0", which may or may not cover the code
list; datahub.io calls the licence unclear ([datasets/un-locode][gh-locode]). Maps to `common.place.place`. Verdict:
**avoid** until UNECE confirms in writing. business-blocks.md lists UN/LOCODE among the first data; that needs changing.

**US Census gazetteer, FIPS and ZCTA.** States, counties, places and ZIP Code Tabulation Areas with codes, areas and
centroids, yearly ([gazetteer][census-gaz]). US government work. ZCTAs approximate ZIP codes; the Census Bureau has no
USPS ZIP products. Maps to `common.place.place`. Verdict: **ship, later** (US states and counties for tax
jurisdictions).

**USPS ZIP data.** Sold by USPS ([census-gaz][census-gaz] points to USPS). Verdict: **avoid**; use GeoNames US postal
codes or ZCTAs.

**Postal codes, France.** La Poste's "Base officielle des codes postaux": INSEE commune code, name, postcode, routing
label; CSV of 1.6 MB; semi-annual; licence `lov2` (Etalab Licence Ouverte 2.0, attribution) ([data.gouv.fr
API][laposte]). Verdict: **ship, first** (credit "La Poste, Base officielle des codes postaux, Licence Ouverte 2.0").

**Postal and municipal codes, Spain.** INE's municipality code list, yearly, under INE's general CC BY 4.0 notice
([INE aviso legal][ine]). It holds municipality codes, not postcodes; Correos postcodes are not open (unverified). Use
GeoNames ES for postcodes. Verdict: INE codes **ship, later**.

**Postal codes, Germany.** PLZ areas come from Deutsche Post Direkt under terms that require its copyright notice and a
change note ([BKG terms][bkg-plz]); whether a redistributed collection is allowed was not verified. Verdict: **avoid**;
use GeoNames DE (codes and centroids).

### Units

**QUDT.** Units, quantity kinds and conversion factors, CC BY 4.0; UCUM codes inside it stay under the UCUM licence
([QUDT repo][qudt]). Already a library source. Maps to the `universal.quantity.*Unit` sets and
`science.observation.measurementUnit`. Labels: some units carry de and fr labels (not counted); CLDR unit names fill de,
es and fr. Verdict: **ship, first** (credit "QUDT, CC BY 4.0").

**UCUM.** Licence: free to reproduce and distribute, but no adding, deleting or modifying content and no derivative
works; whole-work copies carry the copyright and licence notices ([UCUM licence][ucum]). Reshaping it into our models is
a derivative. Verdict: **link**; store UCUM codes as identifiers on our unit records (QUDT supplies them), do not ship
the UCUM table.

**UN/CEFACT Recommendation 20.** Common codes for trade units (`KGM`, `LTR`, `H87`), published free of charge by UNECE.
The UNECE footer puts "UN/CEFACT standards" under CC BY 4.0 ([UNECE footer][locode-pub]); whether Rec 20's code list is
covered was not confirmed. Verdict: **ship, later**, as a code field on units, after a written check with UNECE.

### Industry and product classification

**NAICS 2022 (US).** 1,012 six-digit industries in five levels; revised every five years (2027 next) ([Census][naics]).
US government work, not copyrighted in the US (17 U.S.C. 105; no Census statement found). Maps to: none; the library
has `universal.classification.*` models but no industry set. Labels: English only from Census; French from NAICS Canada,
Spanish from SCIAN México (both differ at the six-digit national level). Verdict: **ship, first**.

**NAICS Canada 2022.** NAICS in English and French, 922 Canadian industries, under the Statistics Canada Open Licence
([open.canada.ca][statcan]). Verdict: **ship, first**, as the fr labels of the shared two-to-five-digit levels (credit
"Statistics Canada, NAICS Canada 2022, Statistics Canada Open Licence").

**SCIAN México 2023.** NAICS in Spanish from INEGI ([NAICS-SCIAN][inegi]). INEGI's terms of free use were not found.
Verdict: **ship, later**, after reading INEGI's terms.

**ISIC Rev. 4 and Rev. 5.** The UN's world industry classification; Rev. 5 is English only in PDF, Excel and CSV
([UNSD][isic]). Publications carry "Copyright © United Nations"; no reuse terms found. Verdict: **link** until UNSD
confirms; NACE (which nests in ISIC at the top levels) covers Europe.

**NACE Rev. 2.1.** The EU's activity classification (Regulation 2023/137), in CSV, XML and RDF from EU Vocabularies and
ShowVoc, in every EU language ([Eurostat classifications][eurostat-class]). Eurostat's notice: data and metadata
reusable commercially with acknowledgement, translations and modifications stated as such ([Eurostat
copyright][eurostat-copy]). Labels: de, es and fr official. Verdict: **ship, first** (credit "Source: Eurostat, NACE
Rev. 2.1").

**SIC (US 1987).** Superseded by NAICS. Verdict: **avoid**.

**UNSPSC.** Managed by GS1 US until December 2024, now by UNDP; the PDF is free with an account, Excel for members
([MSI][unspsc-msi], [Wikipedia][unspsc-wiki]). No redistribution terms found. Verdict: **avoid** until UNDP answers.

**GS1 GPC.** Downloads exist in XLSX, JSON and XML with translations ([GS1][gpc]). GS1's site terms allow unaltered
copies for personal or internal use ([GS1 terms][gs1-terms]); no GPC-specific open licence was found. Verdict: **avoid**
until GS1 answers.

**HS (WCO).** The WCO claims all intellectual property in the HS and asks for reproduction requests by email
([WCO][wco], [Swiss tares notes][tares]). Verdict: **avoid**.

**US HTS.** JSON, CSV and API; "a U.S. Government Work and is not covered by copyright in the United States"
([data.gov HTS][hts]). Its six-digit headings are the WCO's HS text. Verdict: **link**.

**EU Combined Nomenclature.** An annex of Council Regulation 2658/87, republished each year in every EU language;
EUR-Lex legal documents are reusable ([EUR-Lex notice][eurlex]). The same WCO claim applies to its HS part, and Eurostat
lists HS among classifications with commercial limits for trade data ([Eurostat copyright][eurostat-copy]). Verdict:
**later**, after asking the WCO.

**UN CPC.** Products and services, UN copyright, no reuse terms found ([UNSD CPC][cpc]). Verdict: **link**.

**NAICS-to-ISIC concordances.** Census publishes NAICS concordances (US government work); the ISIC side has the UNSD
question above. Verdict: **later**, with ISIC.

### Money and tax

**Currencies and minor units.** CLDR's supplemental `currencyData` holds each ISO 4217 code's digits and rounding, with
names and symbols in every locale ([CLDR][cldr-dl]). Maps to `universal.quantity.currency` (6 values now). Verdict:
**ship, first** with CLDR.

**ECB euro reference rates.** 29 currencies against the euro, each TARGET working day about 16:00 CET, CSV and XML, full
history; "for information purposes only" ([ECB rates][ecb-rates]). Reuse is free, commercial or not, if "the source is
quoted" and "the statistics (including metadata) are not modified" ([ECB usage policy][ecb-policy]). Reshaping into
records is fine as long as rates and dates stay exact. Maps to `universal.quantity.exchangeRate`. Verdict: **ship,
first** (credit "Source: ECB statistics").

**EU VAT rates (TEDB).** The Commission's Taxes in Europe database, VAT rates by country with a SOAP service; free; "not
meant to constitute a reference for legal purposes" ([TEDB][tedb]). Commission data falls under Decision 2011/833/EU;
the TEDB page's own notice was not read. Maps to `business.tax.taxRate` with `business.tax.taxJurisdiction` (4 values).
Verdict: **ship, later**.

**US sales tax.** No open national dataset. Streamlined Sales Tax rate and boundary files are free for the member states
and hold sellers harmless when used ([SST FAQ][sst]); their terms of reuse were not found. Some states publish their own
(Illinois, Washington). Verdict: **link**.

**French Plan comptable général.** ANC Regulation 2014-03, consolidated each 1 January ([ANC PCG 2026][pcg]). It is an
official legal text; French public-sector information is reusable, but no licence statement was found on anc.gouv.fr.
Maps to `business.accounting.ledgerAccount` (the library has `business.accounting.usSmallBusinessAccounts`). Verdict:
**ship, later**, as a French chart.

**DATEV SKR03 and SKR04.** Downloadable free from DATEV ([DATEV][datev]); no reuse terms found. Verdict: **avoid**;
write our own German chart on the HGB balance sheet and income statement structure (§§ 266, 275 HGB, which is law).

**US GAAP Financial Reporting Taxonomy.** Free to use for reporting, but the taxonomy may not be "modified in any way"
except for translation ([FASB technical guide][fasb]). Verdict: **avoid**; our US chart stays our own.

**IFRS Accounting Taxonomy.** Commercial use needs written permission and a licence ([IFRS taxonomy
architecture][ifrs]). Verdict: **avoid**.

**Public holidays.** vacanza/holidays: MIT, 250 countries and subdivisions, holiday names localized (de default for DE,
es for ES; fr among Belgium's) ([holidays][vacanza]). It is a Python library of rules, not a data file: the dates are
generated by running it, and this workspace has no Python, so the build needs a one-off generation elsewhere or a port.
date-holidays: code ISC, data "available under CC BY-SA 3.0" ([README][date-holidays]), share-alike. Nager.Date: code
MIT, data licence not stated, Docker and NuGet need a key ([Nager.Date][nager]). Maps to
`universal.timePeriod.calendar` and `calendarException`. Verdict: vacanza/holidays **ship, first** for us, ca, gb, de,
fr, es, it, nl, au, jp (credit "python-holidays, MIT"); date-holidays **avoid**; Nager.Date **link**.

### Food and restaurants

**USDA FoodData Central.** Foundation Foods (zipped CSV about 3.4 MB, twice a year) and SR Legacy (final, 2018, about
7,800 foods); public domain under CC0 ([FDC downloads][fdc]). Maps to `personal.recipes.food`, which holds only kcal,
protein, carbs and fat. Labels: English only. Verdict: **ship, first** (for restaurant menu costing and recipes;
credit "USDA FoodData Central" is courteous, not required).

**Open Food Facts.** Database ODbL 1.0, contents DbCL 1.0, images CC BY-SA 3.0; credit and share-alike for derivative
works ([terms][off]). Verdict: **link**.

**EU 14 allergens.** Annex II of Regulation (EU) 1169/2011, official in every EU language; EUR-Lex legal documents are
reusable for any purpose ([EUR-Lex notice][eurlex]). Maps to: none (no allergen set). Labels: de, es and fr from the
official texts. Verdict: **ship, first**.

**US major food allergens.** Nine: milk, eggs, fish, crustacean shellfish, tree nuts, peanuts, wheat, soybeans (FALCPA
2004) and sesame (FASTER Act, from 2023-01-01) ([FDA][fda-sesame]). US government work. Verdict: **ship, first**, in the
same allergen set with a jurisdiction column.

**FDA Food Code.** The 2026 edition is out ([FDA Food Code][foodcode]); cold holding, hot holding, cooking and cooling
temperatures and times. US government work (no FDA statement found). Maps to: none. Verdict: **ship, first** as a small
reference set (restaurant, food safety checks).

### Health

**ICD-10-CM.** US diagnoses, about 74,000 codes, yearly (1 October) and April updates, XML and PDF ([CDC
files][icd10cm]). NCHS created it "under authorization by the World Health Organization" ([HL7 THO][hl7-icd10cm]); it is
widely treated as public domain in the US, but no NCHS licence statement was found (unverified). Maps to
`personal.health.conditionCode` (6 plain-language values). Labels: English only. Verdict: **ship, later** (doctor's
office), US jurisdiction only.

**WHO ICD-10 and ICD-11.** ICD-11 is under CC BY-ND 3.0 IGO: use in software is allowed if code, title and URI stay
intact, but translations and crosswalks need a separate written agreement and adaptation is not allowed ([ICD-11
licence][icd11-lic], [WHO copyright][who-copy]). ICD-10 for software has historically needed a WHO licence ([search
summary][who-search]). Verdict: **link** (WHO's API); never ship WHO ICD with our own translations.

**LOINC.** Free to use, copy and distribute for any purpose, with the notice; parts and hierarchies used only as
presented; third-party content flagged in `EXTERNAL_COPYRIGHT_NOTICE`; translations (deDE, frFR, esES variants) are free
in the download ([LOINC licence][loinc], [BfArM][bfarm]). loinc.org refused our fetch, so section numbers are from
secondary copies. Maps to `personal.health.labResult` (`test` is a string). Verdict: **ship, later**: a lab subset with
LOINC fields verbatim and the notice in pack terms.

**SNOMED CT.** Use, deployment or distribution needs an affiliate licence, and use in a non-member country needs
registration and may need a fee ([SNOMED][snomed]). The IPS Terminology is free to all and reportedly CC BY 4.0
(unverified). Verdict: **avoid**; revisit the IPS set later.

**RxNorm.** The full release needs a UMLS licence; the Current Prescribable Content subset needs none and is public
domain ([NLM][rxnorm]). Monthly. Maps to `personal.health.medication`. Verdict: **ship, later** (subset only).

**NDC directory.** openFDA data is CC0 ([openFDA][openfda]). Maps to `personal.health.medication`. Verdict: **ship,
later**.

**CPT.** AMA copyright; any product with CPT needs a licence, priced per user ([AMA][cpt]). Verdict: **avoid**.

**HCPCS Level II.** CMS publishes the alphanumeric codes with descriptions quarterly as a public use file
([CMS][hcpcs]). Maps to `industry.healthcare.claim.claimLine`. Verdict: **ship, later**.

**NPI registry.** Monthly full file about 1 GB, FOIA-disclosable, free ([CMS NPI files][npi]). It names individual
practitioners with their practice addresses. Verdict: **link**; an owner looks up their own providers. Copying it into a
public org runs against the library's rule on personal data.

**CVX.** CDC vaccine codes, plain text, PDF and XML, updated as vaccines change ([CDC CVX][cvx]); no licence stated; CDC
work. Maps to `personal.health.immunization` (`vaccine` is a string). Verdict: **ship, later** (unverified licence).

### Lab and science

**ChEBI.** Chemical entities of biological interest, monthly, SDF, OBO, OWL; CC BY 4.0 ([ChEBI][chebi]). Maps to
`science.chemistry.compound.*`. Verdict: **ship, later** (lab: a common-reagent subset).

**PubChem.** NLM government information is public domain, but depositor and third-party content may carry its own terms
([NLM][nlm-copy]). Verdict: **link**.

**GHS hazard and precautionary statements.** EU CLP Regulation 1272/2008 Annex III (H statements) and Annex IV (P
statements), official in every EU language, reusable as EUR-Lex legal documents ([EUR-Lex notice][eurlex]). Maps to
`science.material.hazardClass` (9 pictogram classes); no statement set. Labels: de, es, fr official. Verdict: **ship,
first** (lab, construction, cleaning supplies).

**GHS pictograms.** Downloadable from UNECE ([Swiss notification office][ghs-ch]); no reuse terms found. Verdict: draw
our own in the icons org from the GHS shapes.

**NCBI Taxonomy.** NCBI's notice places its data in the public domain; data.gov lists ODbL ([data.gov][ncbi-tax]).
Verdict: **link**; GBIF covers the need.

**GBIF Backbone Taxonomy.** 7,746,724 name usages; CC BY 4.0; cite "GBIF Secretariat (2023). GBIF Backbone Taxonomy.
https://doi.org/10.15468/39omei" ([GBIF API][gbif]). Already a library source. Maps to `science.taxon.taxonName`.
Verdict: **ship, later**, as subsets (crops, livestock, pests for agriculture).

**OBI.** Ontology for Biomedical Investigations, CC BY 4.0 in current metadata (older papers say CC BY 3.0)
([Ontobee][obi]). Maps to `science.investigation.*`, `science.assay.*`. Verdict: **ship, later**.

### People and work

**O*NET.** About 900 occupations with tasks, skills and work activities; release 30.2 or 30.3; CC BY 4.0; the credit
names the release, USDOL/ETA and the trademark, and modified data needs a change note ([O*NET licence][onet]). Maps to:
none (no occupation set); `business.humanResources.skill` for skills. Labels: English only. Verdict: **ship, first**.

**ESCO.** v1.2.1, occupations and skills in 28 languages, CSV, JSON-LD and RDF; email needed to download ([ESCO
download][esco-dl]). Reusable "for any purpose" free under Decision 2011/833/EU, with a credit and adapted versions
marked as such ([ESCO FAQ][esco-faq]). Every ESCO occupation carries its ISCO-08 code. Labels: de, es, fr. Verdict:
**ship, first** (HR, skills; credit "ESCO, European Commission").

**ISCO-08.** ILO copyright; works before 2023-05-03 carry no Creative Commons licence ([ILO][ilo]). Verdict: **link**;
use the ISCO codes and groups as ESCO publishes them.

**SOC 2018.** US occupations, structure and definitions in XLSX ([BLS SOC][soc]); BLS material is public domain, cite
BLS ([BLS copyright][bls]). Verdict: **ship, first** (US payroll, OEWS joins on it).

**BLS OEWS wages.** Wages by occupation and area, yearly; public domain ([BLS copyright][bls]). Verdict: **ship,
later**.

**Public holidays.** See Money and tax.

### Other

**Wikidata.** Structured data under CC0 ([Wikidata licensing][wikidata]). Verdict: **ship, first** as the label source:
fill de, es and fr labels a dataset lacks (NAICS, SOC, O*NET titles where an item exists), recorded with their Wikidata
item ids.

**data.gov.** A catalogue; licences vary, CC0 and US public domain marks are common ([resources.data.gov][datagov]).
Read each dataset's licence.

**EU Open Data Portal.** A catalogue; the Commission publishes under CC BY 4.0 or CC0, and the portal's metadata is CC0
([data.europa.eu][eu-odp]). Read each dataset's licence.

**NCES Common Core of Data.** Every US public school and district, yearly, CSV ([NCES][nces]). US government work; no
NCES statement found (unverified). Maps to: none (no school model; `industry.education.*` has no school record).
Verdict:
**ship, later**.

## First release

In order. Each line names what needs it and the `terms.credit` it carries.

1. **CLDR**: countries, M49 regions, ISO 3166-2 subdivisions, currencies with minor units, languages, time zone names,
   unit names, all in en, de, es, fr. Every app (addresses, money, dates, locale). Credit: "Unicode CLDR, Copyright ©
   1991-2026 Unicode, Inc., Unicode License v3" with the licence linked.
2. **IANA tz database**: zones. Scheduling, payroll, point of sale. Credit: none required ("IANA tz database, public
   domain").
3. **QUDT** units, with UCUM codes as identifiers only. Inventory, recipes, lab, construction. Credit: "QUDT, CC BY
   4.0".
4. **ECB reference rates**: daily rates and history. Finance, ecommerce. Credit: "Source: ECB statistics".
5. **NAICS 2022** (en) with **NAICS Canada** (fr) and **NACE Rev. 2.1** (en, de, es, fr). CRM, business setup, tax.
   Credit: "NAICS, US Census Bureau (public domain)"; "Statistics Canada, NAICS Canada 2022, Statistics Canada Open
   Licence"; "Source: Eurostat, NACE Rev. 2.1".
6. **Public holidays** from vacanza/holidays for the ten countries the library's country set holds. Scheduling, HR,
   payroll, restaurants. Credit: "python-holidays, MIT".
7. **Postal codes** for us, de, es, fr from GeoNames, and France from La Poste; admin-1 subdivisions from GeoNames where
   CLDR lacks them. Ecommerce, CRM, shipping. Credit: "GeoNames, CC BY 4.0"; "La Poste, Base officielle des codes
   postaux, Licence Ouverte 2.0".
8. **Allergens** (EU 14, US 9) and **FDA Food Code** temperatures. Restaurant. Credit: "Regulation (EU) No 1169/2011,
   EUR-Lex"; "US FDA".
9. **USDA FoodData Central** Foundation and SR Legacy. Restaurant, recipes. Credit: "USDA FoodData Central (CC0)".
10. **GHS statements** from CLP Annexes III and IV. Lab, construction. Credit: "Regulation (EC) No 1272/2008, EUR-Lex".
11. **O*NET**, **SOC 2018** and **ESCO**: occupations and skills. HR, payroll, scheduling. Credit: "O*NET® 30.x Database
    by the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), CC BY 4.0, modified by
    punyts"; "Bureau of Labor Statistics"; "ESCO, European Commission, adapted".
12. **Wikidata** labels to fill de, es and fr gaps in the above. Credit: none required ("Wikidata, CC0").

## Avoid or link only

- **UN/LOCODE**: the site terms forbid redistribution and derivatives. Ask UNECE in writing whether the CC BY 4.0
  footer covers the code list; until then ship none and drop it from business-blocks.md's first list. Places come from
  GeoNames.
- **ISO 639-3**: SIL forbids redistributing the code set. Use CLDR's languages.
- **ISO's and SIX's own files**: take the codes and names from CLDR.
- **WHO ICD-10 and ICD-11**: no adaptation, no translation without WHO. Use ICD-10-CM for the US and link to WHO's API
  elsewhere.
- **SNOMED CT**: affiliate licence. Use ICD-10-CM, LOINC and RxNorm; consider the IPS Terminology after reading its
  licence.
- **CPT**: AMA licence per user. Use HCPCS Level II and leave CPT to the practice's own licensed software.
- **NPI registry**: personal data of practitioners. Link only.
- **UCUM**: no derivative works. Use its codes as identifiers through QUDT.
- **OpenStreetMap and Open Food Facts**: ODbL share-alike. Use GeoNames (CC BY 4.0) or Natural Earth (public domain)
  for places and USDA FoodData Central (CC0) for foods; an owner may fetch OSM or Open Food Facts into their own
  workspace.
- **date-holidays**: data CC BY-SA 3.0. Use vacanza/holidays (MIT).
- **HS (WCO), and the HS part of US HTS and EU CN**: the WCO claims the nomenclature. Link to the USITC and EU sources;
  ask the WCO before shipping tariff codes.
- **UNSPSC and GS1 GPC**: no redistribution terms found. Use our own `business.product.productCategory` and NAICS for
  sector; ask UNDP and GS1.
- **ISIC, CPC, M49 from UNSD**: no reuse terms found. Use NACE (Europe), NAICS (North America) and CLDR (M49); ask UNSD.
- **ISCO-08 from the ILO**: no open licence. Use ESCO's copy of the ISCO groups.
- **DATEV SKR03/SKR04, US GAAP taxonomy, IFRS taxonomy**: terms missing, no modification, or a commercial licence. Write
  our own German and US charts; ship the French PCG once its reuse is confirmed.
- **Deutsche Post PLZ areas and USPS ZIP products**: licensed. Use GeoNames postal codes and Census ZCTAs.
- **NCBI Taxonomy and PubChem**: conflicting or mixed terms. Use GBIF and ChEBI.

## Gaps in the library

- **Reference sets that hold a sample, not the data.** `universal.contactMechanism.country` holds 10 countries,
  `universal.quantity.currency` 6, `universal.timePeriod.timeZone` a few, `business.tax.taxJurisdiction` 4. The data org
  needs either full reference parts or datasets of `universal.classification.codeNode`; a few hundred values fit a
  reference part, tens of thousands (NAICS, ICD-10-CM, postal codes, GeoNames) need datasets built from a manifest.
- **Integer-like codes.** NAICS, ISIC, NACE digits, SOC, ICD-10-CM chapters, M49 (`001`), ISO numeric and FIPS codes are
  integer-like, which ordered maps forbid as keys. Reference keys need a scheme (a letter prefix, or the code kept in a
  field of a keyed record).
- **No language set** (ISO 639 / BCP 47).
- **No subdivision set** (ISO 3166-2) and no postal code model; `common.place.place` has a free-text `address`.
- **No geometry** for boundaries (Natural Earth, Census).
- **No industry classification set** (NAICS, NACE), **no occupation set** (SOC, ESCO, O*NET); `business.humanResources.
  position` has a free-text `title` and `business.humanResources.skill` 7 values.
- **No allergen set**, no food safety reference (temperatures), and `personal.recipes.food` holds four nutrients; FDC
  needs a nutrient model (nutrient, amount, unit per 100 g) or more fields.
- **No hazard statement set**; `science.material.hazardClass` has the 9 pictogram classes only.
- **Unit codes.** The unit sets have labels, factors and symbols but no UCUM or Rec 20 code field.
- **Health codes as strings.** `personal.health.immunization.vaccine`, `personal.health.labResult.test` and
  `personal.health.medication.name` are strings; CVX, LOINC and RxNorm need code fields and code sets, and
  `personal.health.conditionCode` (6 values) needs an ICD-10-CM counterpart.
- **No school model** for NCES; no tariff or commodity code set.
- **Charts of accounts by jurisdiction.** Only `business.accounting.usSmallBusinessAccounts` exists; French and German
  charts are needed.
- **Holiday calendars by jurisdiction.** `universal.timePeriod.calendarException` fits; calendars per country and
  subdivision need a jurisdiction field.
- **Licences and notices.** `common.dataset.license` holds 5 values; the data org needs at least Unicode-3.0, MIT,
  CC-BY-ND-3.0-IGO (to name what we refuse), Etalab-2.0 (Licence Ouverte), OGL-Canada (Statistics
  Canada Open Licence), ODC-By, and US public domain. Pack `terms` need a `notice` (the full text a licence requires,
  as Unicode's and LOINC's do) and a flag for data that must stay verbatim (ECB values, LOINC fields).

## Sources

[cldr-m49]: https://www.unicode.org/cldr/charts/latest/supplemental/territory_containment_un_m_49.html
[cldr-dl]: https://cldr.unicode.org/index/downloads
[unicode-lic]: https://www.unicode.org/license.txt
[iana-tz]: https://www.iana.org/time-zones
[tz-link]: https://data.iana.org/time-zones/tz-link.html
[datahub-cc]: https://datahub.io/core/country-codes
[gh-country-codes]: https://github.com/datasets/country-codes
[six]: https://www.six-group.com/en/products-services/financial-information/data-standards.html
[sil]: https://iso639-3.sil.org/code_tables/download_tables
[m49]: https://unstats.un.org/unsd/methodology/m49
[geonames]: https://www.geonames.org/export/
[geonames-zip]: https://download.geonames.org/export/zip/readme.txt
[ne-terms]: https://www.naturalearthdata.com/about/terms-of-use/
[ne-pov]: https://www.naturalearthdata.com/about/disputed-boundaries-policy/
[osm]: https://www.openstreetmap.org/copyright
[locode-pub]: https://unlocode.unece.org/publications/
[locode-terms]: https://unlocode.unece.org/terms
[gh-locode]: https://github.com/datasets/un-locode/blob/main/README.md
[census-gaz]: https://www.census.gov/data/data-tools/gazetteer.html
[laposte]: https://www.data.gouv.fr/api/1/datasets/545b55e1c751df52de9b6045/
[ine]: https://ine.es/dyngs/AYU/index.htm?cid=125
[bkg-plz]: https://sg.geodatenzentrum.de/public/gdz/lizenz/deu/nutzungsbedingungen_plz.pdf
[qudt]: https://github.com/qudt/qudt-public-repo
[ucum]: https://ucum.org/license
[naics]: https://www.census.gov/naics/
[statcan]: https://open.canada.ca/data/en/dataset/980d598c-73c9-4003-b6e1-78a9a3081b6c
[inegi]: https://naics-scian.inegi.org.mx/naics_scian/Trip_i.htm
[isic]: https://unstats.un.org/unsd/classifications/Econ/ISIC
[eurostat-class]: https://op.europa.eu/web/eu-vocabularies/eurostat
[eurostat-copy]: https://ec.europa.eu/eurostat/help/copyright-notice
[unspsc-msi]: https://msi.dublincore.org/standards/unspsc/
[unspsc-wiki]: https://en.wikipedia.org/wiki/UNSPSC
[gpc]: https://gs1.org/standards/gpc/access-gpc-standards
[gs1-terms]: https://gs1.org/terms-use
[wco]: https://www.wcoomd.org/en/faq/harmonized_system_faq.aspx
[tares]: https://xtares.admin.ch/tares/html/licence_notes_e.html
[hts]: https://catalog.data.gov/dataset/harmonized-tariff-schedule-of-the-united-states-2025-03c87
[eurlex]: https://eur-lex.europa.eu/content/legal-notice/legal-notice.html
[cpc]: https://unstats.un.org/unsd/classifications/unsdclassifications/cpcv21.pdf
[ecb-rates]: https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html
[ecb-policy]: https://www.ecb.europa.eu/stats/ecb_statistics/governance_and_quality_framework/html/usage_policy.en.html
[tedb]: https://taxation-customs.ec.europa.eu/taxation/economic-analysis_en
[sst]: https://www.streamlinedsalestax.org/faqs
[pcg]: https://www.anc.gouv.fr/files/anc/files/1_Normes_fran%C3%A7aises/recueil/2026/PCG--1er-janvier-2026.pdf
[datev]: https://www.datev.de/web/de/berufsgruppenuebergreifend/ratgeber/rechnungswesen/datev-standard-kontenrahmen
[fasb]: https://xbrl.fasb.org/resources/annualrelease/2025/GAAP_Financial_Reporting_Taxonomy_and_Data_Quality_Committee_Rules_Taxonomy_Technical_Guide.pdf
[ifrs]: https://www.ifrs.org/content/dam/ifrs/standards/taxonomy/general-resources/ifrs-taxonomy-architecture/taxonomy-architecture-2026.pdf
[vacanza]: https://github.com/vacanza/holidays
[date-holidays]: https://unpkg.com/date-holidays@3.33.0/README.md
[nager]: https://github.com/nager/Nager.Date
[fdc]: https://fdc.nal.usda.gov/download-datasets
[off]: https://world.openfoodfacts.org/terms-of-use
[fda-sesame]: https://www.fda.gov/food/food-allergies/faster-act-sesame-ninth-major-food-allergen
[foodcode]: https://www.fda.gov/food/retail-food-protection/fda-food-code
[icd10cm]: https://www.cdc.gov/nchs/icd/icd-10-cm/files.html
[hl7-icd10cm]: https://confluence.hl7.org/pages/viewpage.action?pageId=97453674
[icd11-lic]: https://icd.who.int/en/docs/icd11-license.pdf
[who-copy]: https://www.who.int/about/policies/publishing/copyright
[who-search]: https://www.who.int/about/licensing/classifications/en/
[loinc]: https://loinc.org/kb/license
[bfarm]: https://www.bfarm.de/EN/Code-systems/Terminologies/LOINC-UCUM/LOINC-and-RELMA/German-Translation/_node.html
[snomed]: https://www.nlm.nih.gov/healthit/snomedct/snomed_licensing.html
[rxnorm]: https://www.nlm.nih.gov/research/umls/rxnorm/docs/rxnormfiles.html
[openfda]: https://open.fda.gov/license/
[cpt]: https://www.ama-assn.org/practice-management/cpt/cpt-licensing-frequently-asked-questions-faqs
[hcpcs]: https://www.cms.gov/medicare/coding/hcpcsreleasecodesets/hcpcs-quarterly-update
[npi]: https://download.cms.gov/nppes/NPI_Files.html
[cvx]: https://www2a.cdc.gov/vaccines/IIS/IISStandards/vaccines.asp?rpt=cvx
[chebi]: https://ebi.ac.uk/chebi/about
[nlm-copy]: https://www.nlm.nih.gov/databases/download.html
[ghs-ch]: https://www.anmeldestelle.admin.ch/en/hazard-pictogram
[ncbi-tax]: https://catalog.data.gov/dataset/taxonomy
[gbif]: https://api.gbif.org/v1/dataset/d7dddbf4-2cf0-4f39-9b2a-bb099caae36c
[obi]: https://ontobee.org/ontology/OBI
[onet]: https://www.onetcenter.org/license_db.html
[esco-dl]: https://esco.ec.europa.eu/en/use-esco/download
[esco-faq]: https://esco.ec.europa.eu/et/about-esco/faq
[ilo]: https://www.ilo.org/vi/rights-and-permissions
[soc]: https://www.bls.gov/soc/2018/
[bls]: https://www.bls.gov/opub/copyright-information.htm
[wikidata]: https://www.wikidata.org/wiki/Wikidata:Licensing
[datagov]: https://resources.data.gov/open-licenses/
[eu-odp]: https://data.europa.eu/en/copyright-notice
[nces]: https://nces.ed.gov/ccd/quickfacts.asp

- https://www.unicode.org/license.txt
- https://cldr.unicode.org/index/downloads
- https://www.unicode.org/cldr/charts/latest/supplemental/territory_containment_un_m_49.html
- https://www.iana.org/time-zones
- https://data.iana.org/time-zones/tz-link.html
- https://datahub.io/core/country-codes
- https://github.com/datasets/country-codes
- https://www.six-group.com/en/products-services/financial-information/data-standards.html
- https://iso639-3.sil.org/code_tables/download_tables
- https://unstats.un.org/unsd/methodology/m49
- https://www.geonames.org/export/
- https://download.geonames.org/export/zip/readme.txt
- https://www.naturalearthdata.com/about/terms-of-use/
- https://www.naturalearthdata.com/about/disputed-boundaries-policy/
- https://www.openstreetmap.org/copyright
- https://unlocode.unece.org/publications/
- https://unlocode.unece.org/terms
- https://github.com/datasets/un-locode/blob/main/README.md
- https://www.census.gov/data/data-tools/gazetteer.html
- https://www.data.gouv.fr/api/1/datasets/545b55e1c751df52de9b6045/
- https://ine.es/dyngs/AYU/index.htm?cid=125
- https://sg.geodatenzentrum.de/public/gdz/lizenz/deu/nutzungsbedingungen_plz.pdf
- https://github.com/qudt/qudt-public-repo
- https://ucum.org/license
- https://www.census.gov/naics/
- https://open.canada.ca/data/en/dataset/980d598c-73c9-4003-b6e1-78a9a3081b6c
- https://naics-scian.inegi.org.mx/naics_scian/Trip_i.htm
- https://unstats.un.org/unsd/classifications/Econ/ISIC
- https://unstats.un.org/unsd/classifications/unsdclassifications/cpcv21.pdf
- https://op.europa.eu/web/eu-vocabularies/eurostat
- https://ec.europa.eu/eurostat/help/copyright-notice
- https://msi.dublincore.org/standards/unspsc/
- https://en.wikipedia.org/wiki/UNSPSC
- https://gs1.org/standards/gpc/access-gpc-standards
- https://gs1.org/terms-use
- https://www.wcoomd.org/en/faq/harmonized_system_faq.aspx
- https://xtares.admin.ch/tares/html/licence_notes_e.html
- https://catalog.data.gov/dataset/harmonized-tariff-schedule-of-the-united-states-2025-03c87
- https://eur-lex.europa.eu/content/legal-notice/legal-notice.html
- https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html
- https://www.ecb.europa.eu/stats/ecb_statistics/governance_and_quality_framework/html/usage_policy.en.html
- https://taxation-customs.ec.europa.eu/taxation/economic-analysis_en
- https://www.streamlinedsalestax.org/faqs
- https://www.anc.gouv.fr/files/anc/files/1_Normes_fran%C3%A7aises/recueil/2026/PCG--1er-janvier-2026.pdf
- https://www.datev.de/web/de/berufsgruppenuebergreifend/ratgeber/rechnungswesen/datev-standard-kontenrahmen
- https://xbrl.fasb.org/resources/annualrelease/2025/GAAP_Financial_Reporting_Taxonomy_and_Data_Quality_Committee_Rules_Taxonomy_Technical_Guide.pdf
- https://www.ifrs.org/content/dam/ifrs/standards/taxonomy/general-resources/ifrs-taxonomy-architecture/taxonomy-architecture-2026.pdf
- https://github.com/vacanza/holidays
- https://unpkg.com/date-holidays@3.33.0/README.md
- https://github.com/nager/Nager.Date
- https://fdc.nal.usda.gov/download-datasets
- https://world.openfoodfacts.org/terms-of-use
- https://www.fda.gov/food/food-allergies/faster-act-sesame-ninth-major-food-allergen
- https://www.fda.gov/food/retail-food-protection/fda-food-code
- https://www.cdc.gov/nchs/icd/icd-10-cm/files.html
- https://confluence.hl7.org/pages/viewpage.action?pageId=97453674
- https://icd.who.int/en/docs/icd11-license.pdf
- https://www.who.int/about/policies/publishing/copyright
- https://www.who.int/about/licensing/classifications/en/
- https://loinc.org/kb/license
- https://www.bfarm.de/EN/Code-systems/Terminologies/LOINC-UCUM/LOINC-and-RELMA/German-Translation/_node.html
- https://www.nlm.nih.gov/healthit/snomedct/snomed_licensing.html
- https://www.nlm.nih.gov/research/umls/rxnorm/docs/rxnormfiles.html
- https://open.fda.gov/license/
- https://www.ama-assn.org/practice-management/cpt/cpt-licensing-frequently-asked-questions-faqs
- https://www.cms.gov/medicare/coding/hcpcsreleasecodesets/hcpcs-quarterly-update
- https://download.cms.gov/nppes/NPI_Files.html
- https://www2a.cdc.gov/vaccines/IIS/IISStandards/vaccines.asp?rpt=cvx
- https://ebi.ac.uk/chebi/about
- https://www.nlm.nih.gov/databases/download.html
- https://www.anmeldestelle.admin.ch/en/hazard-pictogram
- https://catalog.data.gov/dataset/taxonomy
- https://api.gbif.org/v1/dataset/d7dddbf4-2cf0-4f39-9b2a-bb099caae36c
- https://ontobee.org/ontology/OBI
- https://www.onetcenter.org/license_db.html
- https://esco.ec.europa.eu/en/use-esco/download
- https://esco.ec.europa.eu/et/about-esco/faq
- https://www.ilo.org/vi/rights-and-permissions
- https://www.bls.gov/soc/2018/
- https://www.bls.gov/opub/copyright-information.htm
- https://www.wikidata.org/wiki/Wikidata:Licensing
- https://resources.data.gov/open-licenses/
- https://data.europa.eu/en/copyright-notice
- https://nces.ed.gov/ccd/quickfacts.asp
