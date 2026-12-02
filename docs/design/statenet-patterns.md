# Owner paths, the pattern library and versions

Status: designed (2026-11-29); nothing built (two stage-1 builds scrapped). It sets where stage 1 of [statenet-seed.md](statenet-seed.md)
keeps parts, and how the editor's Statenet view ([magnetic-statenet-diagram.md](magnetic-statenet-diagram.md)) draws
state.

Asked for on 2026-11-29, on the path convention:

> We have a convention for layer one, but after that the owner should be able to make whatever state paths they want.
> For example, {ownerid}.data.division1.employees.{employeeid}.fullName.

On what the statenet is for:

> The idea, at its core, is for people to own their own data. If they want to share it, they share it with the ability
> to revoke it. [...] Eventually we will have the datanet, which is the side of the statenet where we store all of human
> knowledge in state. The reason why we're starting with creating applications is because we need a way to visualize
> the data.

On patterns: "I'd love to be able to use these patterns when someone wants to build different kinds of applications."
Then, of Len Silverston's *The Data Model Resource Book*: "We should use all 3 volumes. We'll want to be able to
construct any kind of application." Then: "We don't have to follow Silverston's model exactly. In fact we should
incorporate several models in our decision. Silverston's model is more for business. How about science", and "This
should be a complete library. We can include semantic search. Users will be able to ask for a particular screen or
logic, and boom there are choices."

On versions: "we should use semver and possibly commit hashes to allow easy extension. We could even extend it like
4.1.1+rodger to show my edits on version 4.1.1."

On verticals: "an individual proprietor wouldn't need the same thing as an enterprise or a non-profit. Their finance
models would be different for example."

On the Statenet view, looking at a radial tree of one person's `$` colored by owner: "Use this design for our magnetic
statenet diagram."

## The design

### A device's `$` overlays many owners
An owner's state is theirs, at addresses that start with the owner. A device's `$` is a view assembled from many
owners' namespaces: the person's own state, and the definitions and data others granted them. Sharing is a grant that
is mounted, never a copy; revoking the grant ends the mount. Revocation controls access, not memory: the system keeps no
copies of its own beyond caches with leases, and derived data records its source.

On a device each owner's tree is mounted under the owner (`$.<owner>.…`), so two owners' `themes.warm` never clash. An
app's own paths (`$.data.products`) are aliases, made when it mounts, onto the owner paths it was given; app documents
carry no owner ids.

The Statenet view draws this: `$` at the center; branches for definitions, data, the person's instances and shared
parts; each node colored by its owner; a node's overlays (an instance over its definition, data and theme) drawn on
demand.

### Paths are the owner's
Below the first layer an owner writes whatever paths they want. Meaning does not come from the path: a **collection** is
any path that declares a model by reference (`ana.data.division1.employees` declares
`library.model.business.humanResources.employee@^2.0.0`). Discovery is an index of which readable paths hold which
models, not a hierarchy everyone files under.

### The first layer
Every owner's tree has the same first-layer keys; below them the paths are the owner's.

| Key | Holds |
|---|---|
| `component` | apps, screens and composed components: every hierarchy of components |
| `model` | a record's structure, references, subtypes and roles |
| `logic` | machines, rules, tables, computes |
| `reference` | classification and type values shared across apps: units, currencies, status types, taxa |
| `lens` | a mapping between two models |
| `theme`, `locale`, `icon` | look and language |
| `data` | the owner's records, in collections that declare a model |
| `instance` | what the owner did in someone's app, laid over its definition |
| `claim` | the owner's statements for the datanet (reserved; nothing built) |
| `system` | written by the platform: identity, profile, grants, the part index |

There is no file layer; what was a file is data, in one of three forms:
- **Text and structured data** are state, diffed by sync one path at a change. A long document is split across paths
  (sections, paragraphs), not kept as one string.
- **Images** are a stream of bytes, addressed by row and column so an edit is a diff. A raster image is its pixels in
  blocks at `<row>.<col>` (keys `r0`, `c0`, …, since ordered maps take no integer keys), each block one value; the
  block size is tuning, not model. Sent in order, the blocks are a stream a reader renders as it arrives. The address is
  over decoded pixels: a compressed format's bytes shift and re-encode on every edit, so it is decoded on the way in
  and encoded only on the way out. Vector images are shapes and path data, as `icon` parts are. Never one value (a
  data URL, one byte array), which changes whole.
- **Media** (audio, video, and images kept as their encoded file) is a stream. Its record holds what describes the stream,
  `{ type, size?, duration?, source }`, never the bytes. Stored media's source is a content hash, served by the browser
  edge with range requests; live media's source is a live stream on a streaming transport. What changes about a stream
  (live or not, playhead, viewers, markers, captions) is state.

A grant on a collection reads its streams. Media an app's definition shows (a hero image) is a collection of the app's
owner, bound with `from: 'appOwner'`. SVG is only ever shown as an image source.

A node below a definition key is a **part** when it carries a `version`. Each part, each collection, each instance and
`system` is a namespace of its own, mounted by default; an owner does not declare mounts in this round.

### An app is a hierarchy of components
An app is a component whose children are its screens, each a component whose children are components, down to the
leaves. Its namespace's `$` is that tree, not a record wrapping it: `ana.component.tracker.screens.home.children.list`
is a node. Components use models (a collection, a form, a table's columns) through bindings; they are not models, and
nothing about a model lives in the component tree but the reference. Apps, screens and composed components share the
`component` key, so one name is one component, whatever its role.

### Pattern is a role, not a kind
A **kind** is what a part is: the first-layer key it sits under. A **pattern** is a part others build from, kept in the
library's seed owner; any kind has patterns. Today's screen patterns become component patterns.

### Ids and references
Every part has a stable id, kept in the owner's index in `system`. A reference inside one owner's tree is a path, and a
move rewrites it; a reference across owners is the owner and the id (`ana.instance.<acme>.<trackerId>`), so the other
owner can rename and move freely.

### Apps bind to models
An app declares the models it reads and writes, and where each binding comes from:
`uses.data.<binding> = { model: <ref>@<range>, from: 'appOwner' | 'person' | 'choose', path? }`. `appOwner` is the app
owner's collection at `path`, `person` is the running person's own, and `choose` lets the person pick a collection of
that model. A seeded app names no owner: `appOwner` resolves against whoever owns the app.

### The datanet
The datanet holds claims, not records: `{ subject, property, value, source, at }`, the source in PROV terms, kept in the
claimant's tree under `claim`. Two claims about one subject may disagree; a reader weighs their sources.

### The library
A complete library: every kind, for business, science and personal use, found by semantic search. It draws on several
bodies of work and follows none exactly; each is used for its ideas, in our own names and structure.

| Source | Gives | Terms |
|---|---|---|
| Silverston, *The Data Model Resource Book* 1–3 | parties and roles, products, orders, work, accounting, industries, the universal patterns | book: ideas only |
| Fowler, *Analysis Patterns*; Hay, *Data Model Patterns* | observation, quantity, accountability, metadata | books: ideas only |
| W3C PROV-O | provenance: entities, activities, agents | open |
| W3C/OGC SOSA-SSN; ISO 19156 | observations, sensors, samples | SOSA-SSN open; ISO ideas only |
| QUDT | quantities, units, dimensions | open (CC BY) |
| BFO and OBO Foundry ontologies (OBI) | investigations, protocols, material entities | mostly open (CC BY) |
| Darwin Core | specimens, occurrences, taxa | open (CC BY) |
| HL7 FHIR | health records | open (CC0) |
| DCAT, Dublin Core, schema.org | datasets, documents, citations, places, events | open |
| iCalendar (RFC 5545), vCard (RFC 6350) | events and schedules, contact cards | open |
| GeoJSON (RFC 7946) | geometry of places | open |
| SCIM (RFC 7643) | users, groups and their attributes | open |
| ISO 3166, 4217 and 639 | countries, currencies and languages as code lists | values as facts; ISO text ideas only |
| SPDX license list | licenses of datasets, documents and software | open (CC0) |
| CRediT, CiTO | contributor roles, citation types | open (CC BY) |
| GBIF backbone taxonomy | taxa | open (CC BY) |
| GHS hazard classes | hazards of materials | open |
| GS1 GTIN | product identifiers, as an identifier scheme | scheme as a fact |
Copyright protects a source's text, diagrams and its selection and arrangement of entities, not the patterns as ideas.
The books are never transcribed; open sources are adapted under their licenses, credited where the license asks.

| Scope | Holds | Example subjects |
|---|---|---|
| `universal` | what every domain uses | role, hierarchy, classification, status, contactMechanism, rule, quantity, provenance |
| `common` | subjects shared by business and science | party, place, event, document, dataset, citation |
| `business` | running an organization | product, order, shipment, workEffort, invoice, accounting, humanResources |
| `science` | doing research | observation, measurement, sample, instrument, protocol, investigation, taxon |
| `personal` | a person's own life | budget, health, home, learning, collections |
| `industry.<name>`, `science.<field>` | a vertical | `industry.healthcare`, `industry.travel`, `science.ecology`, `science.chemistry` |

A pattern's address is `<owner>.<kind>.<scope>.<subject>.<name>@<version>`, for example
`library.model.science.observation.measurement@1.0.0`. Kinds are singular; names are camelCase, since they are path
keys and appear in expressions. The convention binds the library; an owner's own parts use any path.

Each subject ships as a **bundle**: its models, their status logic, the reference values they use, the lenses to its
neighbours, and list, detail and form screens.

### Search
Every part in the library is embedded from its summary, purposes and structure, as components are today. One search
answers across kinds: "a screen to review lab samples" returns ranked screens, each with a preview, and the bundles and
apps that hold them; "logic for approving expenses" returns machines. A result names its version and what it builds on,
and taking it links or copies it into the owner's tree.

### Organization form and profiles
Industry or field (what an owner does) and organization form (what they are) are separate axes, with jurisdiction a
third. Forms: soleProprietor, smallBusiness, enterprise, nonProfit, household, government, researchGroup. A subject
holds a variant per form where they differ: `business.accounting` holds `cashBook` (sole proprietor), `generalLedger`
(enterprise) and `fundLedger` (non-profit). A bundle declares what it fits (`fits: { form, field, jurisdiction }`), and
an owner's **profile** picks it.

### Versions and identity
A part's version is semver, judged by what a change does to data written against it:

| Bump | Change | Existing data |
|---|---|---|
| major | a field removed, renamed or retyped; a new required field; a reference retargeted | moves through a lens |
| minor | an optional field, subtype, role or reference value added; entries reordered | stays valid |
| patch | labels, descriptions, a looser validation | unchanged |

The agent edge computes the bump by diffing two versions.

A part's identity is `sha256:<hex>` of its canonical JSON. Canonical JSON follows RFC 8785 (JCS) for numbers, strings and
whitespace, except that keys keep their order: StateUI's key order is meaning, so it is part of identity. The hash covers
the part's kind, body and declared base; not its name, path, revision or timestamps, so a rename or a move keeps the
identity. A version is a name for a hash, as a git tag names a commit. Data records the hash it was written against; an
app references a range (`@^4.1.0`).

An owner's edit of someone else's part is a **derived version**, kept in their own tree with its base recorded:
`rodger.model.accounting.fundLedger@4.1.1+rodger.2`, or `+<first 12 hex of the hash>` to pin it. Semver ignores build
metadata in precedence, so a derived version is never newer than its base, only derived from it. When the base
publishes 4.2.0, a three-way merge of base, upstream and edit gives `4.2.0+rodger.1`.

### Lenses
A lens maps one model to another, written in JSON from a closed set of operations: rename, move, add with a default,
remove, wrap and unwrap, convert a unit (from the `reference` units), and compute a field with an expression
(`@punyts/expression`). It moves data across a major version, translates between competing models, and moves an owner
between forms (a sole proprietor's `cashBook` into a small business's `generalLedger`).

### Where parts are kept
- Each part is a namespace at `<owner>/<key>/<name>`, the name one to four dotted segments whose dots are path steps
  (`4/model/common.party.person`, [statenet-library.md](statenet-library.md), "Part names"): `component` for apps, composed components and patterns (one name
  across the three), `theme`, `logic`, `model`, `data`. Its state is the part's body as written, so an app's namespace
  is its component tree, with one reserved key, `@part`: `{ id, kind, createdAt }`. The part's revision is the
  namespace's.
- A dataset's definition and its records are one namespace, `<owner>/data/<name>`: `@part`, `model`, and the records at
  `$.data.records`.
- An instance is at `<person>/instance/<appId>`.
- The owner's index (`<owner>/system/parts`) is derived by the owner's node from each part's `@part`, never written by
  a client.

### Writes belong to the owner
Every write goes to the owner's authority, never to storage: a change with a token signed from a permission entry
with `write`, a request that waits for the owner, or on the write token, which makes a device the authority for a path
until it returns it. Steps over several namespaces land whole through the token or the owner's node. The design is
[statenet-write-token.md](statenet-write-token.md).

## What the model format needs first
Today a model is the flat field list of one record. The library needs references between models, subtypes, roles and
relationships as records of their own with from and thru dates, classification by reference values, and quantities
with units and uncertainty.

## Stages
1. Owner paths: parts by name at owner-chosen paths, a rename as a move; first-layer keys and mounts; stateui-pg's state
   storage split into statenet-pg; the Statenet view redrawn as the overlay tree.
2. The model format, versions, hashes, derived versions and lenses. A spike first: party with roles and relationships
   across two owners through a grant.
3. The `universal` and `common` scopes, with search over every kind.
4. `business`, `science` and `personal`, as bundles with form variants and profiles.
5. The verticals (`industry.<name>`, `science.<field>`), generated and checked in a pipeline: each pattern validated,
   given sample data, its screens rendered.

The first round of every stage is built for speed: no migrations and no incremental updates; the databases are reset
and issues are fixed after (owner, 2026-11-29).

## Decisions
- The first-layer keys are the table above; mounts are the defaults only in this round (owner, 2026-11-29).
- There is no `file` key: a file is data (owner, 2026-11-29: "Isn't a file just data?"). Media is a stream, not
  chunks; chunked diffing suits text, which state already diffs (owner, 2026-11-29: "In many cases we aren't talking
  about chunks, but streams"). Images are byte streams addressed by row and column, so they diff (owner, 2026-11-29:
  "keeping them as data urls prevents us from diffing"; "You can break up the stream of bytes into rows of data,
  addressed by a row and col. Then a diff is easy.").
- Apps bind to models, with `from` saying whose collection; the datanet holds claims with sources (owner, 2026-11-29).
- An app is a hierarchy of components; components use models but are not models (owner, 2026-11-29: "An app is a
  hierarchy of components. Those components can use models, but they themselves are not models.").
- No migrations or incremental updates in the first round; build for speed, fix after (owner, 2026-11-29).
- A pattern is a role any kind has; today's screen patterns become screen-kind patterns (owner, 2026-11-29).
- `reference` is a kind (owner, 2026-11-29).
- The library draws on several sources, not Silverston alone, and covers science as well as business; all three
  Silverston volumes are used (owner, 2026-11-29).
- The library is complete, found by semantic search across every kind (owner, 2026-11-29).
- Names are camelCase (owner, 2026-11-29).
- Versions are semver; an edit of someone else's part is `<base>+<owner>.<n>`, with content hashes as exact identity
  (owner, 2026-11-29).
- Organization form is a variant within a subject, chosen by the owner's profile; household is a form (owner,
  2026-11-29).
- Lenses are JSON from a closed set of operations (owner, 2026-11-29).
- The first stage-1 builds are scrapped: `$.parts.<kind>.<id>` (owner, 2026-11-29: "Start over and trash stage 1"),
  then part namespaces written straight to storage, around the owner's authority (owner, 2026-11-29: "Sounds like we
  need to scrap stage 1"). Stage 1 is rebuilt with every write going to the owner.
- A device holding the write token for a path is the authority for it until the token is returned (owner,
  2026-11-29).

## Rules and Constraints
- Sharing is a grant that is mounted, never a copy; revoking it ends every mount.
- Only the first layer of an owner's paths is fixed; meaning comes from the model a collection declares.
- Books are used for their ideas, never transcribed; open sources are adapted under their licenses.
- A published version's hash never changes; a change is a new version.
- Canonical JSON keeps key order; the hash leaves out name, path, revision and timestamps.
- Data records the hash of the model it was written against.
- Bytes of encoded media are never state; an image in state is pixel blocks by row and column, or shapes, never one
  value.
- Lenses are JSON; computed fields go through `@punyts/expression`.
