# The pattern library

Status: designed (2026-11-29); the universal and common bundles are built and released at 1.0.0 as the library seed
(`statenet/seed/4`, 2026-11-30); released bodies and library reading across owners (roadmap items 9 and 10) built
2026-12-02; dotted part names built 2026-12-02 ("Part names"); the 15 industry verticals and the 8 science verticals built
2026-12-04.

Asked for on 2026-11-29: "We'll need to have a full library of patterns to do this, so that's an important step" and
"This should be a complete library. We can include semantic search. Users will be able to ask for a particular screen or
logic, and boom there are choices."

This doc is the catalog for the library that [statenet-patterns.md](statenet-patterns.md) designs, step 8 of
[statenet-roadmap.md](statenet-roadmap.md). The kinds, scopes, addresses, versions, forms, profiles, lenses and sources
are defined there; this doc lists what the library holds.

## The design

### What the library is
The library is the parts of the `library` seed owner. Every part in it is a pattern: a part others link or copy into
their own tree. It covers every kind (`component`, `model`, `logic`, `reference`, `lens`, `theme`, `locale`, `icon`) for
business, science and personal use. The library is the seed `statenet/seed/4`, installed at owner 4 (`…0004`) by
Magnetic and stateui-mcp; nobody else gets a copy. It is built through the tools by `npm run library:build -w
@punyts/stateui-mcp` from the bundle definitions in `stateui-mcp/scripts/library/` (`universal.mjs`, `common.mjs`),
against the committed seed: a part the bundles changed is released again at the next version `planRelease` gives, a
new part at 1.0.0, and every part is kept released in the seed ([statenet-seed.md](statenet-seed.md), "The library
seed"). A library change reaches an installed owner 4 at the next start, without a reset.

### Bundles
A subject ships as one bundle. Its parts sit at `library.<kind>.<scope>.<subject>.<name>@<version>`:

| Kind | In a bundle |
|---|---|
| `model` | the subject's models, with their references, subtypes, roles, relationships and classifications |
| `reference` | the value sets the models use (types, statuses, units) |
| `logic` | a status machine per model with a lifecycle; rules (validation, approval, alerts); computes (totals, balances, conversions) |
| `lens` | a lens to each neighbouring subject's model where records move between them, and between form variants |
| `component` | list, detail and form screens for every model, plus the subject's own screens (board, calendar, timeline, map, tree, chart, wizard) and composed components |
| `locale` | the bundle's texts in de, es and fr |

A bundle declares `fits: { form, field, jurisdiction }`. A subject whose variants differ by organization form holds one
model per form under the same subject (`business.accounting.cashBook`, `.generalLedger`, `.fundLedger`), each with its
own `fits`, and a lens between neighbouring forms.

### Search
Every part is embedded from its summary, purposes and structure. One query searches every kind: "a screen to review lab
samples" returns screens from `science.sample`; "logic for approving expenses" returns the approval machine of
`universal.rule` and the expense rules of `business.accounting`. A result shows its address, version, preview (for
components) and its bundle, and taking it links or copies it, with what it needs (a screen brings its model, the model
its reference sets).

### Forms and profiles
An owner's profile names their form (soleProprietor, smallBusiness, enterprise, nonProfit, household, government,
researchGroup), field and jurisdiction. A search ranks the variants that fit the profile first; building an app takes
them by default. The **Forms** line of each subject below says which forms get a variant and how it differs; a subject
with no such line has one variant that fits every form.

### Sources
Each subject names the sources that inform it, from the sources table of statenet-patterns.md. The books (Silverston,
Fowler, Hay) give ideas only: never transcribed, never their entity lists or diagrams, and every name and structure here
is our own. Open sources are adapted under their licenses and credited where the license asks (QUDT, OBO ontologies and
Darwin Core under CC BY; FHIR under CC0). Code lists that are facts (country, currency and language codes) are used as
values. Sources marked `*` are not in the patterns doc's table yet; they are proposed below.

### Released bodies
A part's namespace keeps its last 50 changes (`PART_LOG_LENGTH`); that log serves sync, not releases. The body of every
released version is kept apart and durably, by the part's id and version, so a rename keeps it and no number of edits
pushes it out. A kept body is the part's content (its body without `@version`) with its kind, id, name, version, hash and
base; once kept, a version's body is never replaced.

The owner node keeps them, as it derives the part index: when a part's namespace changes and its state carries a
`@version` whose hash is that of its content, the body is kept under that version. A release made by any path (`ui_version`
with publish, a seed install, a write from a device) is kept the same way; a seed install also keeps every release of
the seed in one batch. Stateui-mcp's `ReleasedBodies` port holds them: in memory for tests, as files under the data
folder (`releases/<owner>/<kind>/<id>/<version>.json`) for a standalone server, and in stateui-pg's `part_release`
table (json, under the workspace's row-level security) for Magnetic.

A release reads the released body by id and version to diff against (`planRelease`'s `released`), and a derived
version's merge reads the base and upstream bodies the same way. A release whose body was never kept (a part released
before the store existed) diffs against the current body when its hash still matches, and is planned major otherwise.

### Library reading across owners
Any owner's app may use the released parts of a public owner: the library (owner 4) and the theme org (owner 5,
docs/design/shared-themes.md, `themes.theme.universal.platform.material`); nobody but that owner writes them. A workspace takes a
library part with `ui_version` and `take`, naming it by address and range in `from`: the dotted form
`library.model.common.party.person@^1.0.0` (owner `library` or `4`), the statenet form
`4/model/common.party.person@^1.0.0`, or the library name `common.party.person@^1.0.0` ("Part names"). A name without a range takes the newest release. The library is read only
through its released bodies: what is not released is not there for anyone else.

- **A link** (`take: 'link'`) is a part of the workspace, under the library part's name, whose body is
  `{ "@link": { owner, id, name, range } }` (the library owner's id, the library part's id and name). Reading it gives the newest release of that library part in the range, with the
  release's `@version` and the link's own revision, so every reader (assembly, validation, the usage index, search)
  sees an ordinary part. A link is read-only: a write to it is refused ("copy it to edit it"); renaming or deleting it
  works as for any part. A library release in the range reaches the link at its next read.
- **A copy** (`take: 'copy'`) is the workspace's own part with the release's content, released at once as a derived
  version: `@version.base` is the release's dotted address and version, and the version is `<v>+<owner>.1`. Taking a
  copy again from a newer release three-way merges (`mergeDerived`: the base release, the newer release, the copy),
  keeps the copy's edits where both changed a value (each a `SUI-VERSION-MERGE` warning) and releases
  `<newer>+<owner>.1`. A copy over a link of the same part replaces the link.
- **What a part needs** comes with it: each part the taken part names (`partReferences`) that the library has is linked
  under its library name with the range `^<newest>`, recursively; a dataset is copied, never linked. A name the
  workspace already uses for anything but the same library part refuses the whole take, and nothing is written.

`ui_parts_search` with `library: true` searches the library's newest releases (models, reference sets, lenses, logic,
patterns and components) and answers each hit's address and version, ready for `from`.

### Part names
Asked for on 2026-12-02, deciding the kink in [stateui-mcp-kinks.md](stateui-mcp-kinks.md): "dotted names now, while
nothing is released" (owner, 2026-12-02). Before, a part name was one slug (`^[a-z][a-z0-9-]{0,62}$`), so a library
part's address was carried as `common--party--person` and mapped back by hand.

- **The rule.** A part name is one to four segments joined by dots. A segment starts with a lower-case letter, followed by
  letters, digits and dashes; a name is at most 127 characters. `order-form` is a name as before; `common.party.person`
  and `industry.software.catalog.app` are names. A name never has five or six segments, so it is never read as an
  address. A screen name stays one segment of lower-case letters, digits and dashes, since it is a key of `$.screens`.
- **A library part's name is its address** without `library.<kind>.`: `<scope>.<subject>.<name>`, camelCase segments
  as the address has them. The model `common.party.person` of owner 4 is `library.model.common.party.person`. A
  workspace's own parts keep plain names, and may be dotted too.
- **In the statenet** the name is the key of `<owner>/<key>/<name>` (`4/model/common.party.person`). Statenet's paths
  have only dots between steps, so the name's dots are path steps: the sync namespace is `4.model.common.party.person`
  and the part's state lies under `$.4.model.common.party.person`. `addressOfNamespace` reads the first two steps as
  owner and key and the rest as the key name. One part must never lie inside another, so no name may be the dot-prefix
  of another name of the same key, nor equal another ignoring case (a file store on a case-insensitive disk would join
  them): `common.party` beside `common.party.person` is refused at create, take and rename. A dataset grant covers
  the whole dataset, so the steps of its pattern after `data` are the dataset's name. A seed file is
  `<key>/<name>.json` with the dots kept (`model/common.party.person.json`), and a file storage's folder
  `<owner>.<key>.<name>` is read back with the name's dots kept.
- **The `--` mapping is deleted.** `libraryAddressOf` is `library.<kind>.<name>` when that is an address, and
  `parseLibraryTarget` takes the name out of an address as it stands.
- **References** name a part by its name, dotted or not, or another owner's by address and range, as before. A taken
  library part keeps its library name, so what library parts name of each other (`model`, `reference`, `roleOf`,
  `extends`, `component`, a lens's `from` and `to`) resolves in the workspace as written.
- **Renames** take any name of the rule that does not nest with another of its key; references are rewritten as before.
- **`ui_version` `from`** is `library.model.common.party.person@^1.0.0`, `4/model/common.party.person@^1.0.0` or the
  library name `common.party.person@^1.0.0`; the range is optional.
- **Search hits** with `library: true` answer the dotted address and version as `from`, and the library name as `name`.
- **The library seed** is rebuilt under the new names. Every part gets the starter id of its new name and is released at
  1.0.0 again: nothing was released, so no version history is kept (no migration). The system, demo and showcase seeds
  name no library part and are unchanged.

## The model vocabulary
The catalog describes models in the model format being built in stateui-app.

- A **model** part has `summary`, `purposes`, `fields` and optional `subtypes`: named, each with its own fields; a record
  names its `subtype`. Besides a plain entity, a model takes at most one of three forms:
  - `roleOf: <model>`: a role model. Records are `{ player, fromDate, thruDate?, ...fields }`.
  - `relates: { from: <role or model>, to: <role or model> }`: a relationship model. Records are
    `{ from, to, fromDate, thruDate?, ...fields }`.
  - `classifies: { of: <model>, by: <reference set> }`: a dated classification. Records are
    `{ subject, code, fromDate, thruDate? }`.
- **Extension**: `extends: <model>@<range>` adds fields and subtypes to a model and may override the base's fields
  (label, default, validation, type). An extension that only adds is a substitute: its records are records of the
  base, and apps and searches over the base see them with the base's fields. An extension with any override is not:
  base readers see its records only through a lens it ships. An extension is the owner's own model with its base
  recorded; a derived version is an edit of the base itself.
- **Composition**: `composes` builds a read-only model for views from named sources (each a model through a binding),
  joins along reference fields (`order.customer → party`), and fields picked from a source or computed with
  `@punyts/expression`. Its records are computed on read, never stored, and reading them needs read on every source.
  A lens maps one model to one other; a composed model is many to one.
- **Field types**: string, number, integer, boolean, array, object, any, url, date, dateTime, `reference` (to another
  model, `model: <name>`), `code` (a value of a reference set, `reference: <name>`), `quantity` (a value with unit and
  optional uncertainty, `units: <unit reference set>`).
- A **reference** part is a value set keyed by camelCase codes with labels, optional `parent` (a hierarchy) and, for
  unit sets, a `dimension` and per-unit `factor` and `offset`.
- A **lens** part maps one model to another with the closed operations rename, move, add (with default), remove, wrap,
  unwrap, convert (units) and compute (an expression). Its `operations` are a keyed map of named steps, applied in the
  order written.

Notation in the catalog: `→x` is a reference field to model `x`; `#x` a code from reference set `x`; `~x` a quantity in
unit set `x`; `[a | b]` the subtypes; `roleOf`, `relates` and `classifies` as above. Fields named are the defining ones,
not every field. `{param}` is a model the taker supplies.

## The catalog

Every model gets list, detail and form screens; the **Screens** lines name only what a subject adds. Statuses are the
states of the model's machine, in order, with `/` for alternative ends.

### `universal` (15 subjects)
What every domain uses. Most universal models are templates over `{param}` models, filled when taken.

**collection**: the generic screens over any model.
- Models: none of its own.
- Logic: computes for sort, filter, group, page; rule for required fields from the model.
- Screens: list (table and cards), detail, form, bulk edit, import and export (CSV, JSON), empty state, record picker.
- Sources: schema.org (field kinds).

**role**
- Models: `role` (roleOf `{player}`; `roleType #roleType`, `note`).
- Reference: `roleType` (hierarchical, owner-extended).
- Logic: rule `datesOrdered` (fromDate before thruDate); rule `oneOpenPerType`; compute `rolesAt(date)`.
- Screens: roles panel on a player's detail; role timeline.
- Sources: Silverston, Hay, Fowler (accountability).

**relationship**
- Models: `relationship` (relates `{from}`→`{to}`; `relationshipType #relationshipType`, `priority`, `status`).
- Reference: `relationshipType` (each with its inverse label: `employs`/`employedBy`).
- Logic: rule `noSelfRelation`; rule `datesOrdered`; compute `relatedAt(date)`.
- Screens: relationship graph (network), relationship timeline.
- Sources: Silverston, Hay.

**hierarchy**
- Models: `hierarchyLink` (relates `{node}`→`{node}`; `hierarchyType #hierarchyType`, `sequence`).
- Reference: `hierarchyType` (reporting, composition, containment, geographic, taxonomic).
- Logic: rule `noCycles`; computes `ancestors`, `descendants`, `depth`, `pathOf`.
- Screens: tree, org chart, radial tree, breadcrumb, move dialog.
- Sources: Hay, Silverston.

**classification**
- Models: `classification` (classifies `{subject}` by `{set}`); `scheme` (`name`, `set`, `exclusive`, `required`).
- Logic: rule `exclusiveScheme` (one open code per subject per exclusive scheme); compute `codeAt(date)`.
- Screens: code picker (tree of a hierarchical set), facet filter, classification history.
- Sources: Silverston, Hay.

**tag**
- Models: `tagging` (classifies `{subject}` by `tag`).
- Reference: `tag` (owner-defined, flat; `color`).
- Logic: compute `tagCounts`.
- Screens: tag chips field, tag filter, tag cloud.
- Sources: schema.org (keywords).

**status**
- Models: `statusChange` (classifies `{subject}` by `{statusSet}`; the history of a record's status).
- Reference: `statusCategory` (open, active, waiting, done, cancelled), which every subject's status set maps into.
- Logic: the status machine template (states, transitions, guards, effects); rule `appendHistory` on each transition.
- Screens: status badge, stepper, board by status (kanban), history timeline.
- Sources: Hay, Fowler.

**rule**
- Models: `policy` (`name`, `statement`, `appliesTo`, `owner →party`, `fromDate`, `thruDate`); `exemption` (relates
  `policy`→`{subject}`).
- Logic: templates for a decision table, a validation rule, a threshold alert, an eligibility check, and the approval
  machine (draft → submitted → pendingApproval → approved / rejected / escalated) with approval levels by amount.
- Screens: decision table editor, rule tester (inputs and the outcome), approval inbox.
- Sources: Hay, Silverston (vol. 3).

**quantity**
- Models: `exchangeRate` (`from #currency`, `to #currency`, `rate`, `asOf`, `source`).
- Reference: `dimension` (length, mass, time, volume, area, temperature, energy, power, pressure, speed, amountOfSubstance,
  dataSize, count); unit sets per dimension (`lengthUnit`: metre, centimetre, inch, foot; `massUnit`: kilogram, gram,
  pound; `temperatureUnit`: kelvin, celsius with `offset`, fahrenheit); `currency` (usd, eur, gbp, jpy).
- Logic: computes `convert`, `sum` (rule `sameDimension`), `toCurrency` (by the rate in force).
- Screens: quantity field with unit picker, money field, unit converter, rate table.
- Sources: QUDT, Fowler, ISO 4217 codes*.

**timePeriod**
- Models: `period` (`name`, `fromDate`, `thruDate`, `periodType #periodType`, parent via hierarchy); `calendar`
  (`name`, `timeZone #timeZone`, `workWeek`); `calendarException` (`calendar →`, `date`, `kind`: holiday, closure); a
  `recurrence` object type (frequency, interval, byDay, until).
- Reference: `periodType` (day, week, month, quarter, fiscalYear, semester); `weekday`; `timeZone` (americaNewYork,
  europeBerlin).
- Logic: computes `periodOf(date)`, `nextOccurrence`, `workingDaysBetween`.
- Screens: period picker, fiscal calendar setup, recurrence editor.
- Forms: soleProprietor and household use calendar years; enterprise adds 4-4-5 fiscal periods; government a fiscal year
  by jurisdiction.
- Sources: iCalendar (RFC 5545)*, schema.org (Schedule).

**identifier**
- Models: `identifier` (`subject →{param}`, `scheme #identifierScheme`, `value`, `issuer →party`, `fromDate`, `thruDate`).
- Reference: `identifierScheme` (taxId, companyNumber, gtin, isbn, doi, orcid, ror, ein).
- Logic: rule `uniquePerScheme`; computes for check digits (gtin, isbn).
- Screens: identifiers panel on a detail.
- Sources: schema.org, Dublin Core.

**numbering**
- Models: `numberSeries` (`name`, `prefix`, `next`, `padding`, `resetsOn #periodType`).
- Logic: compute `nextNumber`; rule `gapless` (where a jurisdiction requires gapless invoice numbers).
- Screens: series settings.
- Sources: Silverston.

**contactMechanism**
- Models: `contactMechanism` [postalAddress (`lines`, `locality`, `region`, `postalCode`, `country #country`) |
  telecomNumber (`countryCode`, `areaCode`, `number`, `extension`) | emailAddress | webAddress (`url`) | socialHandle
  (`network #socialNetwork`, `handle`)]; `contactUse` (relates `{owner}`→`contactMechanism`; `purpose #contactPurpose`).
- Reference: `contactPurpose` (primary, home, work, billing, shipping); `country` (us, de, fr, gb); `socialNetwork`;
  `addressFormat` (per country: the order of the address lines).
- Logic: rule `onePrimaryPerPurpose`; compute `formatAddress` (by the country's format).
- Lenses: `postalAddress` → `common.place.place` (wrap into the place's `address`).
- Screens: country-aware address form, contact card, map pin.
- Sources: Silverston, schema.org (PostalAddress, ContactPoint), vCard (RFC 6350)*, ISO 3166 codes*.

**note**
- Models: `note` (`about →{param}`, `author →party`, `text`, `at`, `visibility #visibility`); `attachment` (`about`,
  `media` as a stream record `{ type, size, source }`, `caption`).
- Reference: `noteType` (comment, call, decision); `visibility` (private, shared).
- Screens: notes thread on a detail, attachment strip, drop zone.
- Sources: schema.org (Comment).

**provenance**
- Models: `activity` (`name`, `kind`, `startedAt`, `endedAt`); `generation` (relates `activity`→`{entity}`); `usage`
  (relates `activity`→`{entity}`); `derivation` (relates `{entity}`→`{entity}`; `kind`: revision, quotation, source);
  `attribution` (relates `{entity}`→`party`; `role`).
- Logic: computes `lineage`, `derivedFrom`.
- Screens: lineage graph, "where did this come from" panel, history timeline.
- Sources: PROV-O.

### `common` (13 subjects)
Subjects business, science and personal apps share.

**party**
- Models: `party` [person (`givenName`, `familyName`, `birthDate`) | organization (`legalName`,
  `organizationForm #organizationForm`, `jurisdiction #country`) | group (informal: team, household)]; `partyName`
  (`party →`, `name`, `kind`, `fromDate`, `thruDate`); `partyRole` (roleOf `party`; `roleType #partyRoleType`);
  `partyRelationship` (relates `partyRole`→`partyRole`; `kind #partyRelationshipType`).
- Reference: `organizationForm` (the seven forms); `partyRoleType` (customer, supplier, employee, member, donor,
  investigator, patient, student, contact); `partyRelationshipType` (employment, customerOf, supplierOf, memberOf,
  parentOf, partnerOf, householdMember).
- Logic: compute `displayName`; rule `possibleDuplicate` (name and contact match).
- Lenses: to `personal.contacts.contact`; to `common.identity.account` (person to account holder).
- Screens: directory, person card, org chart, relationship graph, merge-duplicates wizard.
- Forms: household holds members only; enterprise adds internal organizations (division, department, costCenter) as
  organization roles under a hierarchy.
- Sources: Silverston, Hay, schema.org (Person, Organization), vCard*.

**place**
- Models: `place` [site | building | floor | room | region | geoFeature] (`name`, `geometry` (GeoJSON-shaped object),
  `address →contactMechanism`, parent via hierarchy, `placeType #placeType`).
- Reference: `placeType`; `region` (ISO 3166-2 subdivisions, parent `country`).
- Logic: computes `distance`, `contains`, `nearest`.
- Screens: map, place tree, floor plan (an image with pins).
- Sources: schema.org (Place), DCAT (spatial), GeoJSON (RFC 7946)*.

**event**
- Models: `event` [meeting | appointment | performance | deadline | course session] (`name`, `start`, `end`, `place →`,
  `recurrence`, `status`); `participation` (relates `party`→`event`; `role #attendanceRole`, `response #rsvp`).
- Reference: `eventType`, `attendanceRole` (organizer, required, optional, speaker), `rsvp` (accepted, declined,
  tentative, noReply).
- Logic: machine scheduled → confirmed → inProgress → completed / cancelled / postponed; rule `noDoubleBooking` (a party
  or place); compute `conflicts`.
- Screens: calendar (month, week, day), agenda, timeline, invite form, RSVP card.
- Sources: schema.org (Event), iCalendar*.

**document**
- Models: `document` [letter | report | policy | form | manual | article | minutes] (`title`, `abstract`, `language
  #language`, `sections` as an ordered map of `{ heading, body }`, `status`); `documentVersion` (`document →`,
  `version`, `at`, `author →party`); `documentRelation` (relates `document`→`document`; `kind`: supersedes,
  translationOf, partOf, references).
- Reference: `documentType`, `language` (en, de, fr, es), `documentStatus`.
- Logic: machine draft → inReview → approved → published → archived / superseded.
- Screens: rich text editor, outline tree, version compare, reader.
- Sources: Dublin Core, schema.org (CreativeWork), Silverston.

**media**
- Models: `mediaItem` [image | audio | video] (the stream record `{ type, size, duration, source }`, `caption`,
  `credit`, `license #license`, `takenAt`, `place →`); `album` (an ordered map of items).
- Reference: `mediaFormat`, `license`.
- Screens: gallery, lightbox, player, uploader, album board.
- Sources: schema.org (MediaObject), Dublin Core.

**dataset**
- Models: `catalog`; `dataset` (`title`, `description`, `publisher →party`, `license #license`, `temporal →period`,
  `spatial →place`, `theme #datasetTheme`, `model` (the model its collection declares)); `distribution` (`dataset →`,
  `format #mediaFormat`, `accessUrl`, `byteSize`); `dataService`; `datasetSeries`.
- Reference: `license` (cc0, ccBy4, ccBySa4, odbl, proprietary), `accrualFrequency`, `accessRights` (public,
  restricted, private).
- Logic: machine draft → published → deprecated; rule `licenseRequired` before publishing.
- Lenses: to `science.analysis` inputs.
- Screens: catalog browser with facets, dataset landing page, sharing settings.
- Sources: DCAT, Dublin Core, SPDX license list*.

**citation**
- Models: `work` [article | book | chapter | dataset | software | thesis | report | webPage] (`title`, `published`,
  `publisher →party`, `venue`); `contribution` (relates `party`→`work`; `role #contributorRole`, `sequence`);
  `citation` (relates `work`→`work`; `intent #citationIntent`).
- Reference: `contributorRole` (author, editor, translator, conceptualization, software, supervision),
  `citationIntent` (cites, usesDataFrom, extends, disputes, supports), `citationStyle`.
- Logic: compute `formatCitation` (by style, from a lookup table of our own templates); rule `doiFormat`.
- Screens: bibliography list, citation formatter, import by DOI or ISBN.
- Sources: Dublin Core, schema.org (ScholarlyArticle), CRediT*, CiTO*.

**communication**
- Models: `communication` [email | call | message | letter | meetingNote] (`subject`, `body`, `at`, `channel #channel`,
  `direction`, `about →{param}`); `thread`; `communicationParty` (relates `party`→`communication`; `role`: from, to, cc).
- Reference: `channel`, `direction` (inbound, outbound).
- Logic: machine open → awaitingReply → closed; rule `followUpDue`.
- Screens: inbox, thread view, composer, activity timeline on a party.
- Sources: Silverston, schema.org (Message).

**agreement**
- Models: `agreement` [salesAgreement | employmentAgreement | lease | license | serviceLevel | grant | consent]
  (`title`, `fromDate`, `thruDate`, `document →`, `status`); `agreementParty` (relates `party`→`agreement`; `role`:
  party, signatory, guarantor, funder); `term` (`agreement →`, `termType #termType`, `value ~{units}`, `text`);
  `agreementItem` (`agreement →`, `product →`, `price ~currency`).
- Reference: `termType` (paymentDays, noticePeriod, responseTime, renewalLength), `agreementStatus`.
- Logic: machine draft → negotiating → signed → active → expired / terminated; rule `renewalNotice`.
- Screens: term table, signature panel, renewal calendar.
- Sources: Silverston, schema.org.

**asset**
- Models: `asset` [equipment | vehicle | building | software | furniture] (`name`, `serial`, `acquiredOn`, `cost
  ~currency`, `place →`, `status`); `assetAssignment` (relates `asset`→`party`; `role`: custodian, user); `assetEvent`
  (`asset →`, `kind`: inspection, repair, move, `at`, `cost`).
- Reference: `assetType`, `assetCondition`.
- Logic: machine inService → underMaintenance → retired → disposed; rule `inspectionDue`.
- Lenses: to `science.instrument.instrument`; to `personal.home.homeAsset`.
- Screens: asset register, history timeline, map, label print.
- Sources: Silverston, schema.org.

**identity**
- Models: `account` (`party →`, `handle`, `locale #language`, `status`); `signInMethod` (`account →`, `provider
  #signInProvider`, `subject`; secrets on the authority in `$.server`); `session` (`account →`, `device`, `startedAt`,
  `expiresAt`); `preference` (`account →`, `key`, `value`); `provisioning` (`organization →party`, `directory`, `mode`:
  scim, manual).
- Reference: `signInProvider` (linkedIn, oidc, saml, email, devUser), `accountStatus`.
- Logic: machine invited → active → suspended → closed; rule `ssoRequired` (an org that requires SSO).
- Screens: sign in, sign up, profile, preferences, sessions list, provider settings.
- Sources: schema.org (Person), SCIM (RFC 7643)*.

**access**
- Models: `grant` (`grantor →party`, `grantee →party`, `path`, `permissions #permission` array, `fromDate`,
  `thruDate`, `status`); `accessRequest` (`requester →party`, `path`, `permission #permission`, `reason`, `decidedBy`);
  `shareLink` (`path`, `permission`, `expiresAt`).
- Reference: `permission` (read, write, request, share), `grantStatus`.
- Logic: grant machine offered → accepted → revoked / rejected; request machine pending → approved / denied /
  expired; rule `revokeEndsMounts`.
- Screens: share dialog, shared with me (accept, reject), requests queue, who has access, leftovers after a revoke.
- Sources: PROV-O (agents), Hay.

**membership**
- Models: `membership` (roleOf `party`; `organization →party`, `role #memberRole`, `seat`); `invitation`
  (`organization →`, `invitee` (a contact mechanism), `role #memberRole`, `invitedBy →party`, `expiresAt`, `status`);
  `team` (a group under an organization).
- Reference: `memberRole` (owner, admin, member, guest).
- Logic: invitation machine sent → accepted / declined / expired / revoked; rule `oneOwnerAtLeast`.
- Screens: members list, invite form, org settings, org switcher.
- Forms: household (members without roles); enterprise (teams, SCIM provisioning through `identity.provisioning`).
- Sources: Silverston (party relationships).

### `business` (20 subjects)
Running an organization.

**product**
- Models: `product` [good | service | digitalProduct | kit] (`name`, `description`, `unit #countUnit`, `introducedOn`,
  `discontinuedOn`, `media`); `productCategory` (classifies `product` by `productCategory`); `feature` (`product →`,
  `featureType #featureType`, `value`); `variant` (relates `product`→`product`; the feature values that differ);
  `component` (relates `product`→`product`; `quantity`, a bill of materials).
- Reference: `productCategory` (owner hierarchy), `featureType` (size, color, material, finish).
- Logic: machine draft → active → discontinued; compute `variantMatrix`; rule `skuUnique`.
- Lenses: to `business.inventory.inventoryItem`; to `business.pricing.priceComponent`.
- Screens: catalog grid, product page, variant matrix editor, bill-of-materials tree.
- Forms: soleProprietor and smallBusiness: a flat product with one price and no variants; enterprise: variants, kits,
  bills of materials.
- Sources: Silverston, schema.org (Product), GS1 GTIN as an identifier*.

**pricing**
- Models: `priceList` (`name`, `currency #currency`, `fromDate`, `thruDate`); `priceComponent` [basePrice | discount |
  surcharge] (`product →`, `amount ~currency` or `percent`, `minQuantity`, `customerClass #customerClass`, `region`);
  `promotion` (`code`, `rule`, `fromDate`, `thruDate`).
- Reference: `customerClass`.
- Logic: decision table `priceFor(product, customer, quantity, date)`; rule `noOverlappingBase`.
- Screens: price list grid, promotion editor, price simulator.
- Sources: Silverston.

**tax**
- Models: `taxRate` (`jurisdiction #region`, `taxType #taxType`, `rate`, `fromDate`, `thruDate`); `taxCategory`
  (classifies `product` by `taxCategory`); `taxExemption` (relates `party`→`taxRate`; certificate as a document).
- Reference: `taxType` (salesTax, vat, gst, withholding), `taxCategory` (standard, reduced, zero, exempt).
- Logic: compute `taxFor(line, jurisdiction)`; rule `exemptionValid`.
- Screens: rate table, tax summary by period.
- Forms: by `fits.jurisdiction`; rates are owner data, the structure is the library's.
- Sources: Silverston.

**customerRelationship**
- Models: `customer` (roleOf `party`; `tier #customerTier`, `creditLimit ~currency`); `prospect` (roleOf `party`);
  `lead` (`source #leadSource`, `score`, `status`); `opportunity` (`customer →`, `amount ~currency`, `stage
  #opportunityStage`, `probability`, `expectedClose`).
- Reference: `customerTier` (standard, silver, gold), `leadSource`, `opportunityStage`.
- Logic: lead machine new → contacted → qualified → converted / disqualified; opportunity machine prospecting →
  proposal → negotiation → won / lost; compute `pipelineValue`.
- Lenses: `lead` → `customer` on conversion.
- Screens: pipeline board, customer overview (orders, communications, invoices in tabs), funnel chart.
- Forms: soleProprietor: contacts and a simple pipeline; enterprise: accounts, territories, teams.
- Sources: Silverston.

**support**
- Models: `supportCase` (`customer →`, `subject`, `priority #casePriority`, `category #caseCategory`, `channel`,
  `assignee →employee`, `status`); `caseUpdate` (`case →`, `author →party`, `text`, `at`, `public`); `feedback` [bug |
  idea | comment | question] (`text`, `about` (app and screen), `screenshot` as media, `reporter →party`, `status`).
- Reference: `casePriority`, `caseCategory`.
- Logic: case machine new → open → pending → resolved → closed (reopen to open); feedback machine new → triaged →
  planned → done / declined; rule `slaBreach` (from an `agreement` of subtype serviceLevel).
- Screens: queue, case thread, SLA dashboard, feedback form (a bug icon that opens it).
- Sources: Silverston (communication events).

**order**
- Models: `order` [salesOrder | purchaseOrder] (`number` from numbering, `placedAt`, `currency`, `status`); `orderItem`
  (`order →`, `product →`, `quantity`, `unitPrice ~currency`); `adjustment` (`order →`, `kind #adjustmentType`,
  `amount`); `orderRole` (relates `party`→`order`; `role`: placedBy, billTo, shipTo, approver); `returnRequest`.
- Reference: `adjustmentType` (discount, tax, shipping, fee), `orderStatus`.
- Logic: sales machine draft (the bag) → placed → paid → packed → shipped → delivered / cancelled / returned; purchase
  machine draft → approved → sent → received / cancelled; computes `lineTotal`, `orderTotals`; rule `stockAvailable`.
- Lenses: `orderItem` → `shipment.shipmentItem`; `order` → `invoice.invoice`.
- Screens: bag, checkout wizard, confirmation, order timeline, returns form, orders by status board.
- Forms: soleProprietor: a store order paid at checkout; enterprise: approvals, back orders, partial shipments.
- Sources: Silverston, schema.org (Order).

**shipment**
- Models: `shipment` (`from →place`, `to →contactMechanism`, `carrier →party`, `tracking` identifier, `shippedAt`,
  `deliveredAt`, `status`); `shipmentItem` (`orderItem →`, `quantity`); `package` (`weight ~massUnit`, `dimensions`);
  `routeSegment` (`from`, `to`, `vehicle →asset`, `eta`).
- Reference: `shipmentMethod`, `shipmentStatus`.
- Logic: machine scheduled → picked → packed → shipped → inTransit → delivered / exception / returned; compute `eta`.
- Screens: pick and pack list, tracking timeline, delivery map, dispatch board.
- Sources: Silverston.

**inventory**
- Models: `inventoryItem` (`product →`, `place →` (facility or bin), `lot`, `serial`); `movement` (`item →`,
  `quantity`, `reason #movementReason`, `at`, `source →order`); `reorderPoint` (`product →`, `place →`, `minimum`,
  `reorderQuantity`); `stockCount` (`place →`, `countedAt`, lines).
- Reference: `movementReason` (receipt, sale, adjustment, transfer, return, writeOff).
- Logic: compute `onHand` (the sum of movements); rule `belowReorderPoint` (raises a requisition); rule `noNegativeStock`
  (configurable); a job that takes each order's quantities off once.
- Screens: stock list, warehouse floor plan, movement ledger, count sheet.
- Forms: soleProprietor and smallBusiness: one quantity per product; enterprise: facilities, bins, lots and serials.
- Sources: Silverston.

**procurement**
- Models: `supplier` (roleOf `party`; `rating`); `supplierProduct` (relates `supplier`→`product`; `cost`, `leadTime
  ~timeUnit`); `requisition` (lines, `requestedBy →party`, `status`); `requestForQuote`; `quote` (`supplier →`, lines,
  `validUntil`).
- Logic: requisition machine draft → submitted → approved → ordered / rejected (the approval machine of
  `universal.rule`); compute `bestQuote`.
- Lenses: `requisition` → `order.order` (purchaseOrder).
- Screens: quote comparison table, supplier scorecard.
- Sources: Silverston.

**payment**
- Models: `payment` [receipt | disbursement | refund] (`amount ~currency`, `method #paymentMethodType`, `at`, `from
  →party`, `to →party`, `processorReference`, `status`); `paymentApplication` (relates `payment`→`invoice`;
  `amount`); `paymentMethod` (`party →`, `kind`, a processor's token; card and bank numbers never in state).
- Reference: `paymentMethodType` (card, bankTransfer, cash, check, wallet).
- Logic: machine pending → authorized → captured → settled / failed / refunded. `onlinePayment` (`amount`, `currency`,
  `for`, `providerId`, `state`, `reported`) is a payment taken on the provider's own checkout page; `onlinePaymentLogic`
  moves its state only forward (pending, then paid or failed, then refunded) from what the provider's hook reports. The
  provider is a connection template, such as `stripe`; nothing in statenet charges a card.
- Screens: payments list, apply-payment form, payout schedule.
- Sources: Silverston.

**invoice**
- Models: `invoice` [salesInvoice | bill | creditNote] (`number`, `issuedOn`, `dueOn`, `billTo →party`, `currency`,
  `status`); `invoiceItem` (`invoice →`, `source` (orderItem, timeEntry or product), `quantity`, `amount`, `tax`);
  `paymentTerm` (`invoice →`, `termType #termType`, `value`).
- Logic: machine draft → issued → partiallyPaid → paid / overdue / void; computes `balance`, `agingBucket`; rule
  `gapless` numbering.
- Lenses: `invoice` → `accounting` (a posting to the form's ledger).
- Screens: printable invoice, aging chart, statement.
- Forms: soleProprietor: one currency, no approvals; enterprise: multi-currency, approval, credit notes.
- Sources: Silverston, schema.org (Invoice).

**subscription**
- Models: `plan` (`name`, `price ~currency`, `interval #periodType`, `allowance ~{units}`); `subscription` (`customer
  →`, `plan →`, `status`, `currentPeriod →period`); `usageRecord` (`subscription →`, `quantity`, `at`, `meter`);
  `spendingCap` (`subscription →`, `amount`).
- Logic: machine trialing → active → pastDue → canceled; computes `usageThisPeriod`, `overage`; rule
  `allowanceExhausted` (requires payment or stops use).
- Lenses: `usageRecord` → `invoice.invoiceItem`.
- Screens: plan comparison, billing overview, usage chart.
- Sources: Silverston (agreements and billing).

**accounting**
- Models, by form:
  - `cashBook` (soleProprietor, household): `cashEntry` (`date`, `amount ~currency`, `direction` (in, out), `category
    #cashCategory`, `account #cashAccount`, `memo`, `receipt` as media).
  - `generalLedger` (smallBusiness, enterprise, government): `ledgerAccount` (`code`, `name`, `accountType
    #accountType`, parent via hierarchy); `journalEntry` (`date`, `period →`, `memo`, `status`); `journalLine` (`entry
    →`, `account →`, `debit`, `credit`, `costCenter`, `project →`); `accountingPeriod` (`period →`, open or closed);
    `bankStatementLine` (for reconciliation).
  - `fundLedger` (nonProfit, government): the general ledger's models, plus `fund` (`restriction #fundRestriction`) on
    every line and `release` (moves net assets out of restriction).
- Reference: `accountType` (asset, liability, equity, revenue, expense); `cashCategory`; `fundRestriction`
  (unrestricted, withDonorRestrictions); chart-of-accounts templates per jurisdiction (hierarchical sets).
- Logic: rule `balanced` (debits equal credits); rule `periodClosed` (no posting); entry machine draft → posted →
  reversed; computes `trialBalance`, `balanceSheet`, `incomeStatement`, `statementOfActivities` (fundLedger),
  `depreciation` (for `common.asset`).
- Lenses: `cashBook` → `generalLedger` (each entry to two lines through a category-to-account table);
  `generalLedger` → `fundLedger` (add fund, default unrestricted); `personal.budget.transaction` → `cashEntry`.
- Screens: ledger, balanced entry form, chart-of-accounts tree, trial balance, statement reports with charts, bank
  reconciliation (match lines).
- Sources: Silverston, Fowler (accounts, posting rules).

**budget**
- Models: `budget` (`name`, `period →`, `owner →party`, `status`); `budgetLine` (`budget →`, `account` or `category`,
  `period →`, `amount ~currency`); `revision` (`budget →`, `reason`, changes).
- Logic: machine draft → submitted → approved → active → closed; compute `variance` (against `accounting` actuals).
- Screens: budget grid (periods by lines), variance chart.
- Forms: nonProfit: lines by fund and grant; government: `appropriation` and `encumbrance` models; household uses
  `personal.budget`.
- Sources: Silverston.

**workEffort**
- Models: `workEffort` [task | activity | job | maintenance | request] (`name`, `plannedStart`, `plannedEnd`,
  `estimate ~timeUnit`, `status`, parent via hierarchy); `assignment` (relates `party`→`workEffort`; `role`: assignee,
  reviewer, owner); `dependency` (relates `workEffort`→`workEffort`; `kind`: finishToStart, startToStart);
  `timeEntry` (`party →`, `workEffort →`, `date`, `hours ~timeUnit`, `billable`).
- Logic: machine notStarted → inProgress → blocked → done / cancelled; computes `rollUpHours`, `criticalPath`.
- Lenses: `timeEntry` → `invoice.invoiceItem`; `common.asset.assetEvent` → maintenance.
- Screens: task board, Gantt timeline, timesheet grid, workload chart.
- Sources: Silverston.

**project**
- Models: `project` (`name`, `sponsor →party`, `budget →`, `status`, `period →`); `milestone` (`project →`, `due`);
  `projectMember` (roleOf `party`; `role`); `risk` (`likelihood`, `impact`, `mitigation`); `issue`.
- Logic: machine proposed → approved → active → onHold → closed; compute `health` (from milestones, budget, risks).
- Lenses: a project holds `workEffort` records (its tasks).
- Screens: portfolio dashboard, project overview, risk matrix (chart), milestone timeline.
- Forms: soleProprietor: a project is a task list; enterprise: portfolios.
- Sources: Silverston.

**humanResources**
- Models: `employee` (roleOf `party`; `employeeNumber`, `employmentType #employmentType`); `position` (`title`,
  `organization →party`, `fte`); `positionFulfillment` (relates `employee`→`position`); `compensation` (`employee →`,
  `rate ~currency`, `per #periodType`); `leaveRequest` (`kind #leaveType`, `fromDate`, `thruDate`, `status`);
  `review` (`employee →`, `reviewer →`, `period`, ratings); `partySkill` (classifies `party` by `skill`).
- Reference: `employmentType` (fullTime, partTime, contractor, volunteer), `leaveType`, `skill` (hierarchical).
- Logic: leave machine submitted → approved / rejected → taken; onboarding checklist machine; rule `leaveBalance`.
- Screens: directory, org chart, leave calendar, onboarding wizard, review form.
- Forms: soleProprietor: contractors only; smallBusiness: employees and leave; enterprise: positions, grades,
  reviews; nonProfit: volunteers as an employment type.
- Sources: Silverston.

**payroll**
- Models: `payRun` (`period →`, `status`); `payslip` (`employee →`, `gross`, `net`, lines); `deduction` (`kind
  #deductionType`, `amount` or `percent`).
- Logic: machine draft → calculated → approved → paid; compute `net`; rule by jurisdiction (rates as owner data).
- Lenses: `payRun` → `accounting.journalEntry`.
- Screens: pay run wizard, payslip view.
- Forms: by `fits.jurisdiction`.
- Sources: Silverston.

**fundraising**
- Models: `donor` (roleOf `party`; `segment`); `donation` (`donor →`, `amount ~currency`, `fund →`, `campaign →`,
  `acknowledgedAt`); `pledge` (`donor →`, `amount`, `schedule`); `campaign` (`goal ~currency`, `period →`).
- Logic: compute `campaignProgress`; rule `acknowledgementDue`.
- Lenses: `donation` → `accounting.fundLedger`.
- Screens: campaign thermometer, donor overview, acknowledgement letters.
- Forms: nonProfit only.
- Sources: Silverston (vol. 2 ideas for non-profits).

**marketing**
- Models: `segment` (a rule over parties); `campaign` (`channel #channel`, `budget →`, `period →`, `status`);
  `campaignResponse` (relates `party`→`campaign`; `kind`).
- Logic: machine planned → running → ended; compute `responseRate`.
- Screens: campaign calendar, results chart.
- Sources: Silverston.

### `science` (13 subjects)
Doing research.

**observation**
- Models: `observation` [measurement (a quantity result) | category (`#{set}` result) | count | text]
  (`featureOfInterest →{param}`, `property #observableProperty`, `phenomenonTime`, `resultTime`, `procedure →protocol`,
  `observer` (instrument or party), `quality #resultQuality`, `status`); `observationCollection`.
- Reference: `observableProperty` (each with its `dimension`), `resultQuality` (good, suspect, bad, unchecked).
- Logic: machine preliminary → final → amended / cancelled; rule `unitMatchesProperty`.
- Lenses: to `personal.health.vital`.
- Screens: property-aware entry form, time series chart, observation table.
- Sources: SOSA-SSN, ISO 19156 (ideas), Fowler (observation), FHIR (statuses).

**measurement**
- Models: `series` (`instrument →`, `property #observableProperty`, `interval ~timeUnit`, `values` as arrays of
  `[time, value]`); `calibration` (`instrument →`, `at`, `factor`, `offset`, `certificate →document`);
  `uncertaintyBudget` (components with `kind`: typeA, typeB, and values).
- Logic: computes `applyCalibration`, `mean`, `standardDeviation`, `combinedUncertainty`; rule `outOfRange`.
- Screens: live chart, series table, calibration log.
- Sources: QUDT, SOSA-SSN.

**sample**
- Models: `sample` [materialSample | aliquot | subsample] (`identifier`, `sampledFeature →{param}`, `collectedAt
  →place`, `collectedBy →party`, `collectedOn`, `material #material`, `amount ~{units}`, `storage →place`, `status`);
  derived samples via hierarchy; `custodyTransfer` (`sample →`, `from →party`, `to →party`, `at`).
- Reference: `sampleType`, `material`, `storageCondition`.
- Logic: machine collected → received → stored → inAnalysis → consumed / disposed; rule `custodyUnbroken`.
- Screens: sample register, label print, freezer box grid (positions keyed `a01`…), lineage tree.
- Sources: SOSA (Sample), OBI, Darwin Core (MaterialSample).

**occurrence**
- Models: `occurrence` (`place →`, `eventDate`, `recordedBy →party`, `basisOfRecord #basisOfRecord`, `count`,
  `lifeStage`, `sex`); `identification` (classifies `occurrence` by `taxon`; with `identifiedBy`); `specimen` (a
  preserved occurrence: `catalogNumber`, `institution →party`, `preparation`).
- Reference: `basisOfRecord` (humanObservation, machineObservation, preservedSpecimen, livingSpecimen).
- Logic: rule `coordinatesValid`; compute `currentIdentification`.
- Screens: occurrence map, species checklist, specimen label.
- Sources: Darwin Core.

**taxon**
- Models: `taxonName` (`scientificName`, `authorship`, `rank #taxonRank`, `status` (accepted, synonym), `accepted
  →taxonName`); `vernacularName` (`taxon`, `language`, `name`).
- Reference: `taxonRank` (kingdom … species, subspecies); `taxon` (hierarchical via `parent`, imported from a backbone
  under its license).
- Logic: computes `acceptedFor(name)`, `lineageOf(taxon)`.
- Screens: taxonomy tree browser, name search, species page.
- Sources: Darwin Core, GBIF backbone*.

**instrument**
- Models: `instrument` [sensor | analyzer | microscope | platform] (`make`, `modelName`, `serial`, `measures` array of
  `#observableProperty`, `range`, `resolution`); `hosting` (relates `platform`→`sensor`); `deployment` (`instrument →`,
  `place →`, `period`); `booking` (an event for shared equipment).
- Logic: machine available → inUse → maintenance → retired; rule `calibrationDue`.
- Lenses: from `common.asset.asset`.
- Screens: instrument registry, booking calendar, deployment map.
- Sources: SOSA-SSN, OBI.

**material**
- Models: `material` (`name`, `hazards #hazardClass` array, `safetySheet →document`); `lot` (`material →`, `supplier
  →`, `received`, `expires`, `amount ~{units}`, `place →`).
- Reference: `hazardClass` (flammable, corrosive, toxic, oxidizer).
- Logic: rule `expiringSoon`; rule `incompatibleStorage`.
- Lenses: to `business.inventory.inventoryItem`.
- Screens: stock by location, expiry list.
- Sources: OBI, GHS hazard classes*.

**protocol**
- Models: `protocol` (`title`, `purpose`, `steps` as an ordered map of `{ text, duration ~timeUnit, inputs,
  parameters }`, `status`); `parameter` (`name`, `value ~{units}`).
- Logic: machine draft → review → approved → retired.
- Screens: step editor, run checklist, protocol compare.
- Sources: OBI.

**assay**
- Models: `assay` (`protocol →`, `samples →sample` array, `instrument →`, `operator →party`, `startedAt`, `endedAt`,
  `outputs` (observations and datasets)); `deviation` (`assay →`, `step`, `note`).
- Logic: machine planned → running → completed / failed; rule `protocolApproved`.
- Lenses: outputs into `observation` and `common.dataset`; the run recorded as a provenance `activity`.
- Screens: run sheet, plate layout (wells keyed `a01`…), results table.
- Sources: OBI, PROV-O.

**experimentDesign**
- Models: `design` (`kind #designType`, `investigation →`); `factor` (`name`, `levels` as a reference set);
  `treatment` (a combination of factor levels); `experimentalUnit`; `allocation` (relates `experimentalUnit`→
  `treatment`; `seed`).
- Reference: `designType` (randomized, factorial, crossover, blocked, observational, caseControl).
- Logic: computes `fullFactorial`, `allocate(seed)` (deterministic from the seed), `powerEstimate`.
- Screens: design wizard, factor matrix, allocation table.
- Sources: OBI.

**investigation**
- Models: `investigation` (`title`, `aims`, `period →`, `status`); `study` (`investigation →`); `investigator`
  (roleOf `party`; `role` (principal, coInvestigator, technician)); `funding` (relates `investigation`→`agreement`
  (grant)); `ethicsApproval` (`document →`, `expires`).
- Logic: machine proposed → approved → active → analysis → completed / published; rule `ethicsCurrent`.
- Screens: investigation dashboard, study tree, team, timeline.
- Sources: OBI, BFO.

**analysis**
- Models: `analysis` (`question`, `inputs` (datasets, observations), `method #analysisMethod`, `parameters`,
  `software →work`); `result` (`statistic #statistic`, `value`, `lower`, `upper`, `pValue`); `figure` (`media`,
  `caption`, `sourceData →dataset`); `notebook` (cells as an ordered map: text, query, chart).
- Reference: `analysisMethod`, `statistic` (mean, median, standardDeviation, correlation, slope).
- Logic: machine planned → running → done → reviewed; computes for the basic statistics.
- Screens: notebook, result table, chart builder.
- Sources: OBI, PROV-O.

**publication**
- Models: `manuscript` (`title`, contributions as in `common.citation`, `targetVenue`, `status`); `submission`
  (`manuscript →`, `venue`, `submittedAt`, `decision`); `peerReview` (`reviewer →party`, `recommendation`, `text`).
- Logic: machine drafting → internalReview → submitted → underReview → revising → accepted → published / rejected.
- Lenses: `manuscript` → `common.citation.work` on publication.
- Screens: manuscript board, submission timeline, author list with contributor roles.
- Sources: Dublin Core, schema.org (ScholarlyArticle), CRediT*.

### `personal` (15 subjects)
A person's own life; most bundles fit `household` and an individual.

**contacts**
- Models: `contact` (a party seen from the owner: `howWeMet`, `birthday`, `groups` via tag); `connection` (relates
  `contact`→`contact` or the owner; `kind`: family, friend, colleague).
- Lenses: from and to `common.party.party`; vCard import.
- Screens: contact list with avatars, contact card, birthday calendar.
- Forms: household shares one address book.
- Sources: vCard*, schema.org (Person).

**calendar**
- Models: `appointment` (an `event`); `reminder` (`about`, `at`, `repeat`); `availability` (weekly hours).
- Logic: rule `remindBefore`; compute `freeSlots`.
- Screens: day, week and month views, agenda, reminders list.
- Sources: iCalendar*, schema.org.

**tasks**
- Models: `taskList`; `task` (`title`, `due`, `priority`, `list →`, `recurrence`, `done`).
- Logic: machine open → done; rule `recurringNext` (a new task when one is done).
- Screens: today view, list, board.

**journal**
- Models: `entry` (`date`, `title`, `sections` as an ordered map, `mood #mood`, `place →`, `media`, tags).
- Reference: `mood`.
- Screens: timeline, calendar heat map, editor, on-this-day.

**budget**
- Models: `account` [checking | savings | card | loan | investment] (`name`, `institution`, `balance ~currency`; account
  numbers never in state); `transaction` (`account →`, `date`, `amount`, `payee`, `category #budgetCategory`);
  `envelope` (`category`, `period →`, `amount`); `bill` (`payee`, `amount`, `recurrence`, `due`); `savingsGoal`
  (`target ~currency`, `by`).
- Reference: `budgetCategory` (hierarchical: housing, food, transport, health, leisure).
- Logic: computes `spentVsBudget`, `goalProgress`; rules `overspent`, `billDue`.
- Lenses: `transaction` → `business.accounting.cashEntry` (a sole proprietor separating business spending).
- Screens: envelope board, transaction register, monthly chart, goals progress.
- Forms: household (members, shared accounts); an individual.

**health**
- Models: `condition` (`code #conditionCode`, `onset`, `abatement`, `status`); `allergy`; `medication` (`name`,
  `dose ~{units}`, `schedule`); `doseTaken` (`medication →`, `at`); `immunization`; `vital` (an observation: weight,
  bloodPressure, heartRate, temperature); `careProvider` (roleOf `party`); `labResult`.
- Reference: `conditionCode`, `vitalType`, `medicationRoute` (our own labelled sets; licensed code systems are mapped by
  the owner).
- Logic: rule `doseDue`; computes `bmi`, `trend`.
- Lenses: `vital` ↔ `science.observation.observation`; to an `industry.healthcare` record shaped after FHIR.
- Screens: health dashboard, vitals chart, medication schedule, records timeline.
- Forms: household (records per member, shared with grants).
- Sources: FHIR.

**fitness**
- Models: `workout` (`kind #workoutType`, `start`, `duration ~timeUnit`, `distance ~lengthUnit`, `energy
  ~energyUnit`, `heartRate` series); `exerciseSet` (`exercise`, `reps`, `load ~massUnit`); `trainingPlan` (weeks of
  sessions); `goal`.
- Lenses: `workout` → `health.vital` (resting heart rate, weight).
- Screens: workout log, progress chart, plan calendar.
- Sources: schema.org (ExercisePlan).

**recipes**
- Models: `recipe` (`title`, `servings`, `ingredients` as an ordered map of `{ food, amount ~{units} }`, `steps` as an
  ordered map, `time`, tags); `food` (nutrients per 100 g); `mealPlan` (`date`, `slot #meal`, `recipe →`);
  `shoppingList` (items with `checked`).
- Logic: computes `scale(servings)`, `nutritionPerServing`, `shoppingFromPlan`.
- Screens: recipe card, cook mode (one step at a time), meal plan week grid, shopping list.
- Sources: schema.org (Recipe).

**home**
- Models: `room` (a `place`); `homeAsset` [appliance | vehicle | furniture | electronics] (an `asset` with `warranty
  →agreement`, `manual →document`); `maintenanceTask` (`asset →`, `recurrence`, `lastDone`); `meterReading` (an
  observation: electricity, gas, water); `insurancePolicy` (an `agreement`).
- Logic: rules `maintenanceDue`, `warrantyExpiring`; compute `usageTrend`.
- Screens: room tree, inventory with photos (for insurance), maintenance calendar, meter chart.
- Forms: household.

**learning**
- Models: `course` (`title`, `provider →party`, `url`, `status`); `lesson` (ordered under a course); `studySession`
  (`course →`, `minutes`); `deck`; `card` (`front`, `back`, `interval`, `ease`, `due`); `certificate` (a document).
- Logic: course machine enrolled → inProgress → completed / dropped; compute `nextReview` (an interval schedule).
- Screens: course list, review queue, progress chart.
- Sources: schema.org (Course).

**collections**
- Models: `collection` (`name`, `kind #collectionKind`); `item` [book | recording | artwork | bottle | game | coin]
  (`acquiredOn`, `cost`, `condition #condition`, `place →`, `estimate ~currency`, media); `loan` (relates `item`→
  `contact`; `due`); `wish` (an item not yet owned).
- Reference: `collectionKind`, `condition`.
- Logic: rule `loanOverdue`; compute `collectionValue`.
- Screens: gallery grid, item detail, wishlist, loans.
- Sources: schema.org (Book, MusicRecording, VisualArtwork), Dublin Core.

**travel**
- Models: `trip` (`name`, `period →`, destinations `→place`); `itineraryItem` [flight | lodging | transfer | activity]
  (`start`, `end`, `place →`, `booking`); `booking` (`confirmation`, `cost ~currency`, `provider →party`);
  `packingList`; `travelDocument` (`kind`, `expires`; numbers on the authority only).
- Logic: rule `documentExpiresBeforeTrip`; compute `tripCost`.
- Screens: trip timeline, day itinerary, map, packing checklist.
- Sources: schema.org (Reservation, Trip).

**habits**
- Models: `habit` (`name`, `schedule`); `checkIn` (`habit →`, `date`); `goal` (`target ~{units}`, `by`, progress).
- Logic: computes `streak`, `goalProgress`.
- Screens: habit grid, streak calendar, goal progress.

**pets**
- Models: `pet` (`name`, `species #taxon`, `born`, `careProvider →party`); `petCare` (vaccinations, medications, vet
  visits as events).
- Lenses: care records share the `health` shapes.
- Screens: pet card, care calendar.
- Forms: household.

**records**
- Models: `record` [identityDocument | warranty | taxPaper | certificate | policy] (a `document` with `expires`, `issuer
  →party`; identifying numbers on the authority only).
- Logic: rule `expiringSoon`.
- Screens: vault list by kind, expiry calendar.
- Forms: household.

### `industry` (15 verticals, 56 subjects)
Asked for on 2026-12-04: "Let's build out the models and the rest", the library kept in owner 4 (owner, 2026-12-04:
"Keep it in 4"). A vertical is the scope `industry.<name>`: its part names are `industry.<name>.<subject>.<part>` and its
addresses `library.<kind>.industry.<name>.<subject>.<part>`. Each vertical adds models and screens over the universal,
common and business scopes and never redefines one of their models; its models link `common.party`, `common.place` and
business models, and some extend a common one (a store and a hotel room are places; a policy and an engagement are
agreements). Every subject has its reference sets, sample datasets, a logic module (a status machine per model with a
lifecycle, plus uniqueness, totals, date and limit rules) and three to five screens. Every vertical but software has at
least one lens to a business or common model. Personal and secret fields (patient, student, passenger and resident
details, account and license numbers, vital signs) are `sensitive`, so the sample datasets leave them empty: a dataset
refuses a sensitive value (`SUI-MODEL-SENSITIVE`). Sources follow each standard's ideas without its licensed code
systems.

| Vertical | Subjects (models) | Lens |
|---|---|---|
| `industry.software` | partCatalog (listing, listingVersion, installation, rating); connection (connection, testCall); betaProgram (betaPlace, waitlistEntry); editor (boardScreen, treeNode, stateEntry, localeText) | none |
| `industry.retail` | storefront (store, openingHours, storeChannel); cart (cart, cartLine); pointOfSale (register, tillSession, saleReceipt); loyalty (program, tier, member, pointsEntry) | cart → business order |
| `industry.manufacturing` | workCenter (workCenter, capacity, downtimeEvent); routing (routing, operationStep); productionRun (productionRun, materialConsumption, productionOutput); qualityInspection (inspectionPlan, inspectionResult, nonconformance) | output and consumption → inventory movement |
| `industry.healthcare` | patient (patient, relatedPerson); encounter (practitionerRole, encounter, vitalSignEntry); carePlan (carePlan, goal, activity); claim (claim, claimLine) | claim → business invoice |
| `industry.travel` | carrier (carrier, vehicle); route (route, scheduledDeparture); fare (fareClass, fare); reservation (booking, passenger, segment) | booking → business order |
| `industry.hospitality` | room (roomType, room, housekeepingTask); stay (guestStay, folioCharge); dining (restaurantTable, menu, menuItem); reservation (reservation: room and table subtypes) | folio charge → invoice item |
| `industry.education` | student (student, guardian); course (course, classSection, classMeeting); enrolment (enrolment, attendance); grade (assignment, grade, transcriptLine) | student → common person |
| `industry.construction` | site (jobSite, dailyLog); bid (bidPackage, bidLine by CSI division); changeOrder (changeOrder, approval); inspection (siteInspection, punchItem) | punch item → work effort |
| `industry.realEstate` | property (property, building, unit); lease (tenant, lease, rentCharge); maintenance (maintenanceRequest, workOrder, vendorVisit); listing (unitListing, showing) | rent charge → invoice item |
| `industry.agriculture` | field (field, soilSample); crop (crop, planting, harvest); livestock (herd, animal, healthEvent) | harvest → inventory movement |
| `industry.legal` | matter (matter, matterParty); filing (filing, courtDeadline); timeBilling (legalTimeEntry with UTBMS codes, legalInvoice); conflictCheck (conflictSearch, conflictHit) | legal time entry → time entry |
| `industry.finance` | account (account, accountHolder); position (instrument, position, valuation); transaction (transaction, statement); records only, no advice or trading screens | transaction → cash entry |
| `industry.insurance` | policy (policy, coverage, premiumInstallment); claim (claim, adjusterAssignment, claimTransaction); underwriting (submission, riskAssessment) | installment → business invoice |
| `industry.professionalServices` | engagement (engagement, statementOfWork, deliverable); rateCard (rateCard, roleRate); utilization (staffingAssignment, utilization) | engagement → business project |
| `industry.publicSector` | permit (permitApplication, reviewStep, permitFee); license (license, licenseRenewal); inspection (inspection, violation); caseManagement (serviceRequest, case, caseActivity, channelTotal) | permit fee → invoice item |

**industry.software**, which Magnetic's pages draw on:
- `partCatalog`: `listing` (`address`, `version`, `summary`, preview media, `owner →party`, `visibility`, `status`,
  installs, rating); `listingVersion`; `installation` (relates `party`→`listing`; `mode`: link, copy; a range);
  `rating`. Screens: Your apps tiles, gallery, part detail with versions and ratings, installations.
- `connection`: `connection` (`service`, `baseUrl`, `auth #connectionAuth`, `endpoints` as an ordered map of
  `{ method #httpMethod, path }`, `status`; the secret is sensitive, on the authority only); `testCall`. Logic: rule
  `endpointAllowed` (https base URLs only). Screens: connections list, endpoint editor, test call.
- `betaProgram`: `betaPlace` (`capacity`, `taken`, closed when full); `waitlistEntry` (`party →`, `joinedAt`, `status`).
  Screens: waitlist board, places admin, waitlist list.
- `editor`: `boardScreen`, `treeNode`, `stateEntry`, `localeText`. Screens: the screens board under a `viewport`, the
  owner tree as a tree diagram, the state inspector with its entry form, a rule form, the locale table and parts by kind.

### Science verticals (8 verticals, 32 subjects)
Asked for on 2026-12-04: "Build the science verticals next". A science vertical is the scope `science.<name>`: its part
names are `science.<name>.<subject>.<part>` and its addresses `library.<kind>.science.<name>.<subject>.<part>`. Each adds
models and screens over the `science` scope and never redefines one of its models or a common one; its models link
science samples, instruments, protocols, investigations and taxon names, and code fields use science's reference sets
(observable properties, measurement units, materials, storage conditions, hazard classes, taxa). A monitoring station
extends `common.place`. Every subject has its reference sets, sample datasets, a logic module (a status machine per model
with a lifecycle, plus kept totals and limit rules) and three or four screens; every vertical has at least one lens.
Participant and respondent identities, health details and free-text answers are `sensitive`, so the sample datasets
leave them empty. Sources follow each standard's ideas without its licensed code lists (no MedDRA terms).

| Vertical | Subjects (models) | Lens |
|---|---|---|
| `science.ecology` | survey (campaign, visit); transect (transect, segment); plot (plot, plotVisit); abundance (speciesCount, abundanceIndex) | species count → occurrence |
| `science.chemistry` | compound (compound, synonym); reaction (reaction, component); spectrum (spectrum, peak); chemicalInventory (container, storageCabinet by hazard class) | container → material lot |
| `science.biology` | strain (strain, stockVial); plasmid (plasmid, plasmidFeature); cellLine (cellLine, passage); sequence (sequenceRecord, annotation) | stock vial → sample |
| `science.clinical` | trial (trial, trialSite); arm (arm, intervention); enrolment (participant, enrolment, studyVisit); adverseEvent (adverseEvent, eventReport); no medical advice screens | trial site → common place; study visit → common event |
| `science.earth` | station (station, reading); borehole (borehole, logInterval); core (core, coreSection); geologicalUnit (geologicalUnit, unitContact) | reading → observation |
| `science.astronomy` | target (targetList, target); telescope (telescope, instrumentConfig); observation (observingNight, exposure by band); proposal (proposal, timeAllocation) | telescope → instrument |
| `science.physics` | run (run, runPeriod); detector (detector, calibration by run range); beam (beamCondition, logEntry); dataQuality (flagEntry, goodRunList) | detector → instrument |
| `science.social` | socialSurvey (survey, wave); questionnaire (questionnaire, question, responseOption); respondent (respondent, response); coding (codingScheme, code, codedSegment) | respondent → common party |

- The science taxon set is a reference set, not a model, so species counts and indices code it (`F.code`); organisms
  outside it (bacteria, cell line species) link `science.taxon.taxonName` and keep a plain name.
- The universal energy units stop at kilowatt hours, so beam energy and luminosity are numbers labelled in GeV and pb⁻¹.
- Detail screens show every record of the linked dataset, as the industry ones do; an app filters them to the record.

## What Magnetic and the demo apps need
Magnetic's pages become the system seed (roadmap step 6) and the demo apps the demo seed (step 5); both are built from
the library. The subjects `common.identity`, `common.access`, `common.membership`, `business.subscription`,
`business.support`'s `feedback` and `industry.software` are in the catalog for them.

| Magnetic page | Draws on |
|---|---|
| Sign-in | `common.identity` (sign-in screen, `signInMethod`, dev users), `common.membership` (an org's SSO), `industry.software.betaProgram` (the beta gate) |
| Your apps, home | `industry.software.partCatalog` (apps as tabs), `common.access` (shares to accept or reject) |
| A running app | `partCatalog.installation`; the app's own bundles |
| Editor and its views | `industry.software.editor`; `universal.hierarchy` (trees), `universal.rule` (logic forms), `universal.collection` |
| Screens board | `industry.software.editor` (the board under a `viewport`) |
| Statenet view | `editor` (the radial owner tree), `universal.hierarchy`, `common.access` (grants as mounts), `universal.provenance` (each node's owner) |
| Inspector | `editor` (state tree, record forms), `universal.collection` |
| Admin | `common.identity` (accounts), `common.membership` (orgs), `business.subscription` (usage, budgets), `industry.software.betaProgram`, `business.support` (feedback) |
| Billing | `business.subscription`, `business.payment`, `business.invoice` |
| Orgs and invites, SCIM | `common.membership`, `common.identity.provisioning` |
| Sharing and its leftovers | `common.access` |
| Requests | `common.access.accessRequest` |
| Connections | `industry.software.connection` |
| Data pages | `common.dataset` (sharing settings), `common.access`, `universal.collection` |
| Beta | `industry.software.betaProgram` |
| Feedback | `business.support.feedback` |

| Demo app | Draws on |
|---|---|
| Tide & Timber store (`tide-store`) | `business.product` (catalog grid, product page; rooms as `productCategory`), `business.order` (bag, checkout wizard, confirmation), `common.identity` (account and its orders), `business.inventory` (the stock job), smallBusiness variants |
| Tide & Timber admin (`tide-admin`) | `business.order` (orders by status), `business.product` and `business.inventory` (edit name, price, stock, room), a dashboard from `order` computes |
| Northwind Ops | `business.order` (pending → paid → packed → shipped → delivered / cancelled), `business.customerRelationship` (customers and tiers), `business.product`, `business.shipment` (fulfilment, deliveries, map), `business.inventory` (warehouse floor plan), `business.support`, `common.document` (help), `universal.status` (archive), `common.identity.preference` (settings) |
| Lumen desktop | `common.document` and `universal.hierarchy` (files and folders), `personal.journal` (notes), `common.media` (paint as pixel blocks, the viewer) |

The window manager of Lumen, Ridgeline's rules and the Orchard and Workshop scenes are app logic and `scene3d`
content, not library subjects; they stay in the demo seed.

## Decisions
- The library is complete and found by semantic search across every kind (owner, 2026-11-29: "This should be a
  complete library. We can include semantic search.").
- A part keeps its last 50 changes (`PART_LOG_LENGTH`) and the body of every released version durably, beside the
  part by version, so a diff and a derived version's merge read the released body rather than the log, after a rename
  too (owner, 2026-12-01, accepting the recommendation). Built ("Released bodies").
- An app in a person's or an org's workspace links and copies library parts (owner 4) by address and version range;
  built before step 7 of the roadmap (owner, 2026-12-01, accepting the recommendation). Built ("Library reading
  across owners").
- The library draws on several sources and follows none exactly, and covers science as well as business; all three
  Silverston volumes are used (owner, 2026-11-29: "We don't have to follow Silverston's model exactly").
- A pattern is a role any kind has, kept in the library's seed owner (owner, 2026-11-29).
- `reference` is a kind (owner, 2026-11-29).
- Names are camelCase (owner, 2026-11-29).
- Versions are semver; an edit of someone else's part is `<base>+<owner>.<n>`, with content hashes as exact identity
  (owner, 2026-11-29).
- Organization form is a variant within a subject, chosen by the owner's profile; household is a form (owner,
  2026-11-29).
- Lenses are JSON from a closed set of operations (owner, 2026-11-29).
- The library starts now, beside the write token, since Magnetic's pages and the example apps are built from it (owner,
  2026-11-29).
- Library parts are built through the stateui MCP, not written as files (owner, 2026-11-29).
- Models extend other models with `extends`, and an extension may override the base's fields (owner, 2026-11-29: "We
  should allow extends to override").
- Composed models (`composes`) join several models into one read-only model for views (owner, 2026-11-29).
- **Template models.** A universal model names a `{param}` in place of a target model (`roleOf: '{player}'`), filled
  when the model is taken, as screen patterns take params (owner, 2026-11-29).
- **Address and geometry.** Postal addresses live in `universal.contactMechanism`, geometry in `common.place`; a place
  references an address (owner, 2026-11-29).
- **Measurement.** The single quantity observation is `science.observation.measurement`, as the patterns doc's example
  address has it; the `science.measurement` subject holds series, calibration and uncertainty (owner, 2026-11-29).
- **Occurrences.** Occurrences and specimens are a `science` subject, not a vertical; `science.ecology` adds surveys
  over them (owner, 2026-11-29).
- **Taxon codes.** `taxon` is a reference set (the patterns doc names taxa under `reference`); its codes are the
  camelCased scientific name (`quercusRobur`), prefixed by kingdom on a homonym, with the backbone's id kept as an
  identifier (owner, 2026-11-29).
- **Orders.** Sales and purchase orders are subtypes of one `business.order`; `business.procurement` holds what precedes
  a purchase order (owner, 2026-11-29).
- **Project and work.** `business.project` holds the project and its risks and milestones; its tasks are
  `business.workEffort` records (owner, 2026-11-29).
- **Grants (funding).** A funding grant is a `common.agreement` subtype; the donor side is `business.fundraising`,
  and `science.investigation` links grants through `funding` (owner, 2026-11-29).
- **Platform subjects.** Accounts, grants and permissions, and memberships are `common` (`identity`, `access`,
  `membership`); plans and usage are `business.subscription`; feedback is a model of `business.support`; the part
  catalog, connections, the beta and the editor are `industry.software`, built before the other verticals (owner, 2026-11-29).
- **Generic screens.** `universal.collection` holds the list, detail, form, import and export screens every model
  gets; a bundle's own screens are only what a subject adds (owner, 2026-11-29).
- **Numbering.** Number series are a `universal` subject, used by orders, invoices, cases and samples (owner, 2026-11-29).
- **Model names.** A model name need be unique only within its subject (`personal.journal.entry`,
  `business.accounting.journalEntry`); search results show the address (owner, 2026-11-29).
- **More sources.** Add to the patterns doc's sources table: iCalendar (RFC 5545), vCard (RFC 6350), GeoJSON
  (RFC 7946), SCIM (RFC 7643), ISO 3166, 4217 and 639 code lists (values as facts), the SPDX license list, CRediT and
  CiTO, the GBIF backbone (CC BY), GHS hazard classes, and GS1 GTIN as an identifier scheme (owner, 2026-11-29).
- **Health codes.** The library ships its own labelled condition and vital sets; licensed code systems (SNOMED CT,
  LOINC) are mapped by an owner who holds the license (owner, 2026-11-29).
- **Jurisdictions.** Tax and payroll ship structure and rules, fitted by `fits.jurisdiction`; rates are owner data.
  The first jurisdictions are the US and Germany (owner, 2026-11-29).
- **Fits for every form.** A bundle with one variant declares every form in `fits.form`, so a profile check needs no
  special case (owner, 2026-11-29).
- **Sensitive fields.** A model marks a field `sensitive: true`, and the authority keeps its value in `$.server`
  (owner, 2026-11-29). A dataset's records refuse a value of a sensitive field (`SUI-MODEL-SENSITIVE`), and an assembled
  app never carries one: `assembleApp` strips them from dataset and composed bindings. Writing the values into the
  authority's `$.server` is not wired yet.
- **App logic stays out.** Game rules, a desktop's window manager and 3D scenes are app logic and content in their
  seed, not library subjects (owner, 2026-11-29).
- A release records the revision of the part namespace it was released at (`@version.revision`) (owner, 2026-11-29); a
  bump diffs against the released body kept by version, no longer the namespace history (owner, 2026-12-01).
- Every part kind takes a version: components (apps, screens, patterns), logic and themes as well as models, reference
  sets and lenses (owner, 2026-11-29).
- A lens's steps are a keyed map, like every other ordered map (owner, 2026-11-29).
- A part that names a missing model, reference set or dataset is saved with a warning; releasing a version refuses
  while any target is missing (owner, 2026-11-29).

## Accepted as built
These were built as recommended and accepted as built (owner, 2026-12-01: "Accept all as built"); any can still change.
Choices the build made where the design is silent; each is what the code does now.
- **First version.** A first release is `1.0.0`, planned with `first: true` and no bump; a derived part's first is
  `<base version>+<owner>.1`.
- **Hash input.** `sha256:` over the canonical JSON of `{ kind, base?, content }`, the kind singular as in addresses
  (`model`, `reference`, `lens`), the content the body without `@version`, key order kept.
- **Bump details.** Any change to a validator other than taking one out is major; moving a reference value under
  another parent is minor; reordering fields, subtypes or codes is minor; a change to `extends`, `composes` or a
  composed field's `from` or `expression` is major.
- **New field types take no validators.** `date`, `dateTime`, `reference`, `code` and `quantity` take only `default`
  and `required` besides their target; their form, set and unit checks stand in for validators.
- **Extensions.** An extension may not declare a form (it takes its base's), and may not extend a composed model. The
  base's released version must be in the `extends` range; an unreleased base takes only `*`. A subtype it names that
  the base has is merged, the extension's fields over the base's. Overrides are counted against the resolved base: a
  field that shadows a base field, a form field, the subtype key, or a field of any base subtype.
  `baseView` gives a substitute's record as base readers see it: the base's fields, without a subtype the base lacks.
  An extension that overrides without a lens from it to its base is written with `SUI-MODEL-SUBSTITUTE`.
- **Composed models.** Sources are `{ model, dataset, join? }` in order: the first is the root (one record per root
  record), each other joins an earlier source along one reference field. Each field has `from` (a source path) or
  `expression` (over `$` = the source records by name). A composed model has no form, base or subtypes, and no
  dataset may follow it. A write checks each source: its model and dataset exist, the dataset holds that model, a join
  is a reference field to the joined model, and every `from` names a field of its source. Source records get their
  model's defaults before composing; results are deep-checked for finite numbers and rounded to 15 significant digits.
  An app binds one with `uses.data.<name>: { model, scope: 'composed' }`: `assembleApp` computes the records from the
  owner's own datasets (what the app may read), lists `$.data.<name>` as ephemeral so it is never stored, and the
  instance start skips it. The MCP reads one with `ui_model_records`.
- **MCP tools.** `ui_reference_write` and `ui_lens_write` write whole bodies (a set or a lens is small);
  `ui_lens_apply`, `ui_version` (plan, or publish with `publish: true`), `ui_parts_search` (BM25 over models,
  reference sets and lenses) and `ui_model_records` are the rest. `ui_model_write` takes the model keys as top-level
  arguments.
- **Bundles are parts.** Each bundle's `<scope>.<subject>.bundle` part (kind `bundles`) holds its title, summary,
  sources, `fits` and the names of its parts, and its `<scope>.<subject>.preview` app shows one screen per screen
  pattern in the `universal.preview.theme` theme ([library-bundles.md](library-bundles.md)).
- **The business, science and personal bundles (2026-11-30).** All 48 subjects are written in
  `stateui-mcp/scripts/library/` (`business.mjs` 20, `science.mjs` 13, `personal.mjs` 15, over the shared helpers of
  `kit.mjs`) and released in seed 4, all at 1.0.0 (`science.measurement.logic` was at 1.1.0 until the rename to dotted names released every part at 1.0.0 again): 714 parts (business 340, science 174, personal 200), 1,025 namespaces
  in all; `common.party`'s sample parties gained Raj Patel and Dee Walsh for the lenses' sample records. Choices the catalog leaves open:
  - Each subject's own screens are 3 to 5 patterns from its **Screens** line; list, detail and form screens stay
    `universal.collection`'s, except where a subject's list is a screen of its own (a table with labelled codes and
    names instead of keys); detail and form screens stay `universal.collection`'s.
  - Form variants are extension models with their own `fits` (`enterprise-product`, `enterprise-order`,
    `enterprise-inventory-item`; accounting's cash book, general ledger and fund ledger as separate models with the
    lenses between them). A bundle's `fits` is the union of its variants' forms; payroll leaves out household and
    names the US and Germany, fundraising is nonProfit only, the rest fit every form. A model's `fits` is not stored
    yet (stateui-mcp-kinks.md).
  - A journal entry holds its lines as an ordered map, so `balanced` is `sum` over one record; order and invoice
    totals are kept by `sumWhere` rules (`kit.mjs` `sumInto`).
  - Cross-scope lenses are written by the later scope: `personal.budget.transaction` → `business.accounting.cashEntry`
    and `personal.health.vital` → `science.observation.observation` in personal, `common.asset` → `science.instrument`
    and material lot → `business.inventory.inventoryItem` in science.
  - A subject's table screens are `lib.mjs` `tableScreen` with `phone: 2`: the first two columns show on a phone and
    the rest hide below `sm`.
  - Code fields show labels: `kit.mjs` `labelCodes` adds the reference set's labels as `options` to every table column
    and description-list term over a code field (a `-unit` set shows its symbol). A reference field is shown through a
    stored name beside it (`planName`, `workName`, `campaignName`, `instrumentName`, `protocolName`, `listName`,
    `petName`) until a column can show a referenced record's field.
  - Units are codes: `science.observation` holds the `measurement-unit` set (symbol, dimension) and a property set
    whose parents are the dimensions, with rules that refuse a unit of another dimension; `personal.health` holds
    `vital-unit` and refuses a unit that does not fit the vital's type.
  - Dates relative to today are computed (`kit.mjs` `daysOf`, a days-from-civil expression) with notice windows as
    number params (`billNoticeDays`, `warrantyNoticeDays`, `noticeDays`); none is a fixed date.
  - Measurement series take their calibration's factor and offset by reference; the uncertainty budget keeps mean,
    standard deviation and the combined uncertainty (root sum of squares) by rule. A trip's cost and a series' statistics are
    `sumWhere` and `countWhere` over the records that reference them.
  - Every business, science and personal lens is checked over its source's sample records against its target model
    (`stateui-mcp/test/library.test.ts`, "the library lenses").
  - The reverse `observation` → `vital` lens, the rules `incompatibleStorage` and `criticalPath`, and the composed
    models and components are built ([library-bundles.md](library-bundles.md)).
  - Identity, account, card, travel-document and record numbers are absent or `sensitive: true`; a payment method
    holds only a processor token, `sensitive: true`.

## As built
Built 2026-12-02 (roadmap items 9 and 10).

- stateui-mcp:
  - `src/domain/releasedBody.ts` (`releasedBodyOf`: a body whose `@version` hash matches its content, as kept),
    `src/application/ports/ReleasedBodies.ts` (`ReleasedBodies`, `LinkedReleases`),
    `src/infrastructure/storage/releasedBodyStores.ts` (`MemoryReleasedBodies`, `FileReleasedBodies`).
  - `PartNamespaces` keeps a release as a change at `$` or `$.@version` lands (`keepReleases`, chained on `settled`);
    `StatenetPartRepository.installSeed` keeps a seed's releases; `released(kind, id, version)` replaces `bodyAt`, and
    a rename keeps `@version` whole. `ReleasePart` diffs against `released`.
  - `src/domain/partLink.ts` (`@link`, `LINKED_PART_PROBLEM`), `src/application/LibraryReleases.ts` (the library's
    releases, addresses, `parseLibraryTarget`), `src/application/use-cases/TakeLibraryPart.ts`. `StatenetPartRepository`
    resolves a link on every read (`withLink`, `UiPart.link`); `WritePart` and a rename's rewrites refuse a linked part.
  - Tools: `ui_version` takes `take` and `from` (kind and name optional with them); `ui_parts_search` takes `library` and
    answers `from` and `version`; `ui_get` answers `link`. Guide: build step 3, the `parts` and `revisions` topics. The
    tool list is unchanged.
  - `ServicesStorage.releases` (files under `data/releases/`); every owner but the library gets `LibraryReleases`.
- stateui-pg: `part_release` in `migrations/0001_workspace.sql` (json bodies, row-level security),
  `src/parts/PgReleasedBodies.ts`.
- Magnetic: `pgWorkspaceStorage` gives `PgReleasedBodies`.
- Tests: stateui-mcp `test/libraryTake.test.ts` (a diff after a rename and 55 edits; link with dependencies, follow a
  release, refuse a write; copy, merge a newer release; a taken name refuses all; a foreign owner and an empty range),
  `src/infrastructure/storage/releasedBodyStores.test.ts`; stateui-pg `src/parts/PgReleasedBodies.test.ts`; Magnetic
  `src/server/startMagnetic.test.ts` (the library's bodies in `part_release`, a workspace links a library model).

## As built: part names
Built 2026-12-02 ("Part names").

- stateui-app: `src/core/blueprint/names.ts` (`isPartName`: one to four dotted segments, at most 127 characters;
  `isScreenName`: one slug), used by `blueprint/read.ts` and `validate/document.ts` for screens.
- statenet:
  - `src/stateui/domain/UiPart.ts` (`partNameProblem`, `screenNameProblem`, `nestedNameProblem`);
    `use-cases/CreateScreen.ts` and `RenamePart.ts`; `StatenetPartRepository` refuses a nested or case-equal name on
    create, create-all and rename, as does `testing/InMemoryUiPartRepository.ts`.
  - `src/mesh/ClientServer.ts` (`addressOfNamespace` joins every step after the key into the name);
    `src/seed.ts` (a seed path step may hold single dots) and `src/FileNamespaceStorage.ts` (`addressOfFolder`, used by
    `FileEpochStorage` and `fileSeedSource`); `src/edge/grants/StateGrants.ts` and
    `src/edge/orgs/OrgApp.ts` (a dataset grant's steps after `data` are its name).
  - `src/stateui/application/LibraryReleases.ts` (`libraryAddressOf`; `parseLibraryTarget` answers the library name;
    the `--` and camel mappings are gone). Tool descriptions in `partTools`, `appTools`, `themeTools` and
    `libraryTools`, and the `parts` guide topic.
  - `seed/4` rebuilt from scratch with dotted names, every part at 1.0.0.
- state-sync: `src/authority/Ownership.ts` keeps dots in a namespace's host label.
- stateui-mcp: `scripts/library/lib.mjs` (`partName`, `addressOf`), `kit.mjs`, and the dotted names in `personal.mjs`,
  `science.mjs` and `universal.mjs`.
- Tests: stateui-app `blueprint.test.ts` and `assemble.test.ts` ("should pass and run the store app with dotted part
  names"); statenet `UiPart.test.ts`, `StatenetPartRepository.test.ts` (nested names), `mesh/clientServer.test.ts`,
  `edge/grants/StateGrants.test.ts`, `seed.test.ts` (a dotted name read from a data folder); state-sync `Ownership.test.ts`; stateui-mcp `test/library.test.ts`
  and `test/libraryTake.test.ts`; stateui-pg `src/serve/server/startEdge.test.ts`.

## As built: industry verticals
Built 2026-12-04 ("`industry`").

- stateui-mcp: `scripts/library/industry/`: `shared.mjs` (`vertical(name)`, `b` for business part names, the money,
  rule and screen helpers the verticals share), one file per vertical (`software.mjs`, `retail.mjs`, `manufacturing.mjs`,
  `healthcare.mjs`, `travel.mjs`, `hospitality.mjs`, `education.mjs`, `construction.mjs`, `realEstate.mjs`,
  `agriculture.mjs`, `legal.mjs`, `finance.mjs`, `insurance.mjs`, `professionalServices.mjs`, `publicSector.mjs`) and
  `index.mjs`; `author.mjs` writes them after the personal bundles and labels their code columns (`labelCodes`).
- statenet: `seed/4` gains 699 parts at 1.0.0 (141 models, 146 reference sets, 15 lenses, 141 sample datasets, 56 logic
  modules and 200 screen patterns); 1724 namespaces in all. No earlier part changed.
- Tests: stateui-mcp `test/library.test.ts` (the seed is the build of the sources; every lens, industry ones included,
  turns each sample record of its source into a valid record of its target).

## As built: science verticals
Built 2026-12-04 ("Science verticals").

- stateui-mcp: `scripts/library/science/`: `shared.mjs` (`vertical(name)` for the scope `science.<name>`, `s` for
  science part names, and the industry helpers), one file per vertical (`ecology.mjs`, `chemistry.mjs`, `biology.mjs`,
  `clinical.mjs`, `earth.mjs`, `astronomy.mjs`, `physics.mjs`, `social.mjs`) and `index.mjs`; `author.mjs` writes
  them after the industry verticals and labels their code columns.
- statenet: `seed/4` gains 368 parts at 1.0.0 (67 models, 84 reference sets, 9 lenses, 67 sample datasets, 32 logic
  modules and 109 screen patterns); 2092 namespaces in all. No earlier part changed.
- Tests: stateui-mcp `test/library.test.ts` (the seed is the build of the sources; every lens, science vertical ones
  included, turns each sample record of its source into a valid record of its target).

## Accepted as built: taking library parts
Choices the build made, accepted as built (owner, 2026-12-02: "Accept all as built").
- **Dependencies are linked, also for a copy.** Copying a part links what it names; only datasets are copied, never
  linked. A dataset a part needs that the workspace already has by that name is kept.
- **A dataset copy carries no base**: datasets are not released, so a copied dataset is the workspace's plain part.
- **Links store the library part's id** beside its name, so a link follows a library rename.
- **Dependencies take `^<newest>`** as their range.
- **Links resolve on read.** A library release reaches a link at its next read; the usage index and the apps that use a
  link are not told when the library publishes.
- **A crash between a release's save and its keep** loses that kept body; the next release then diffs against the
  current body when it is unchanged, and is planned major otherwise.
- **A copy of a library part whose name is not three segments** (`<scope>.<subject>.<name>`), and so no address, is released without a base.
- **A write to a linked part is refused with `SUI-VERSION-LINKED`** (stateui-app's error catalog).
- **A take that fails after it created what the part needs** (a conflict or an invalid merge on the part itself) leaves
  those created links in place.

## Rules and Constraints
- Names of subjects, parts, fields and reference codes are camelCase; reference codes are key names, never
  integer-like.
- One subject is one bundle; a part's address is `library.<kind>.<scope>.<subject>.<name>@<version>`.
- Every model in a bundle has list, detail and form screens; a model with a lifecycle has a status machine.
- A bundle declares `fits: { form, field, jurisdiction }`.
- A vertical adds to the scopes; it never redefines a model of `universal`, `common`, `business`, `science` or
  `personal`.
- Books are used for their ideas only, never transcribed, and none of their entity lists is reproduced; names and
  structure are our own. Open sources are adapted under their licenses and credited where the license asks.
- No integer-like keys in ordered maps (steps, sections, ingredients, wells, endpoints).
- Lenses are JSON; computes go through `@punyts/expression`.
- Secrets, payment instruments and identity numbers are never in a model's synced fields; they are `sensitive` fields
  whose values stay on the authority in `$.server`, never in a dataset's records or an assembled document. Bytes of media are never state; a model holds the stream record.
- Statuses and reference values are closed sets per version; adding one is a minor version.
