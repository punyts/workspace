# Library bundles, previews and composed parts

Status: built (2026-12-05).

Asked for on 2026-12-04, of the "Not built" list in [statenet-library.md](statenet-library.md): "Do all of the items in
`not built`". The owner chose a new `bundles` part kind for the bundle manifest and composed models and components only
where a subject needs one (owner, 2026-12-04).

The list, as it stands in the code:
- The bundle manifest has no home: a bundle's title, sources, `fits` and parts exist only in
  `stateui-mcp/scripts/library/`. A model's `fits` is stored (a header key since 2026-12-01).
- No preview apps and no preview theme, though every bundle names its `<scope>.<subject>.preview`.
- Totals are sample values and detail screens list every linked record, "until a filtered sum exists". `sumWhere` and
  the `where` property of `table`, `list` and `recordGrid` exist now; the library does not use them.
- The reverse `science.observation.observation` → `personal.health.vital` lens, blocked because a lens compute could
  not slice a date-time; lens computes call the pure logic functions now, `dateOf` among them.
- The catalog rules `incompatibleStorage` (science.material) and `criticalPath` (business.project).
- No composed models or composed components for the subjects.

## The design

**A bundle is a part.** `bundles` joins `PART_KINDS`; its statenet key is `bundle` (`seed/4/bundle/<name>.json`). Its
body is `{ title, summary, sources, fits, parts }`: `sources` a list of texts, `fits` the model `fits` shape
(`{ form?, field?, jurisdiction? }`, read by the same check), `parts` a map of kind to a list of part names
(`{ models: ['business.order.order', …], patterns: […] }`). A bundle's name is `<scope>.<subject>.bundle`, as its
preview app is `<scope>.<subject>.preview`, so its address is `library.bundle.<scope>.<subject>.bundle` and the address
parser is unchanged. A bundle names parts and holds no other content.
- Checks: every name in `parts` is a part of that kind the owner has (a missing one is `SUI-BUNDLE-PART`); no kind
  outside `PART_KINDS` and no `bundles` inside a bundle.
- Release and versions: released like any part; its version bump is the structural diff (a part added is minor, one
  removed major).
- References: `partReferences` lists every part a bundle names, so `ui_version` take of a bundle takes them all (linked,
  datasets copied) and the usage index counts them.
- Search: a bundle is found by its title, summary, sources and the names of its parts; library search with
  `kind: bundles` lists subjects.
- Tool: `ui_bundle_write` writes a bundle's body whole, beside `ui_reference_write` and `ui_lens_write`.
- stateui-pg: its kind list and the `kind` checks of `part` and `part_release` take `bundles`, in the baseline
  `0001_workspace.sql` (a schema change edits the baseline while there are no users; the database is reset).

**Preview apps.** Each bundle's `<scope>.<subject>.preview` is an app with one screen per screen pattern of the bundle,
each made from its pattern with the default params, bound to the bundle's sample datasets and logic, themed
`universal.preview.theme`. The preview theme is the token defaults with a neutral accent, written with `ui_theme_write`
(the theme presets belong to another owner, which the library build does not install). A screen pattern that reads
another bundle's data has that bundle's dataset bound too. The
apps are released with the bundle's other parts and named in its `parts.apps`; Magnetic's library pages and search hits
open a bundle's preview.

$1, and the sample records hold the sums those rules give.
`kit.mjs` `rollupInto` makes them (`sumInto` a sum, `countInto` a count): they follow a line's amount, a line moved
to another parent and a line removed, and never write a parent that does not exist. A rule fires once per change, so
a rollup of a tree over itself (a ledger account's balance from its children) goes up one level.
Detail screens that show a record's linked records set `where: { <ref field>: '<record key>' }` on their table, list
or record grid, so they show only that record's.

**The lens and the two rules.**
- `personal.health.observationToVital` (written in personal, the later scope): a measurement observation becomes a
  `personal.health.vital` with `at` computed by `dateOf(phenomenonTime)`; a property that is not a vital becomes the
  vital type `other`, and a unit outside `vital-unit` is left empty.
- `incompatibleStorage`: a lot whose material's hazard classes clash with another lot's in the same place is refused
  (oxidizer beside flammable or corrosive, explosive beside flammable or oxidizer, flammable beside compressed gas).
  The pairs are one table in `science.mjs` that makes both the reference set `science.material.incompatibleHazards`
  and the rules, since logic cannot read a reference set; each lot keeps a flag per hazard class so `countWhere` counts
  the clashing lots of a place.
- `criticalPath`: a host function `criticalPath(tasks, durationField, dependencies, where?)` (stateui-app, beside
  `sumWhere`) answers the keys of the longest chain through the finish-to-start dependencies, in order, and an empty
  list on a cycle; `where` plans only the tasks that hold its fields. Rules of `business.project` keep each project's
  `criticalPath` over its own work (`{ project }`) when a work effort or a dependency changes or is removed, and a
  table marks a work effort `critical` (two tables that read each other's writes fail the static cycle check).

**Composed parts where a subject needs one.** A composed model where a subject's screens join records (an order with
its customer and item count, an enrolment with student and course names, an invoice with its customer and balance),
and a composed component for the subject's reusable card or summary (an order summary card, a patient banner, a
product tile). About 40 to 60 subjects get one or both; screens that showed a stored name beside a reference
(`planName`, `instrumentName`) read the composed model instead where it exists.

## Rules and Constraints
- A bundle names parts; it never holds a part's content, and a bundle never names a bundle.
- A bundle's parts are the owner's own: a library bundle names only owner 4's parts.
- Taking a bundle takes what it names as taking each part would, no more.
- The `bundles` kind is a closed-list addition: every list and map of part kinds names it.
- No data moves: the baseline's kind checks take `bundles`.

## As built
Built 2026-12-05. The library seed (`statenet/seed/4`) has 2,523 namespaces: 165 bundle parts, 164 preview apps (the
`universal.preview` bundle holds only the theme), 52 composed models and about 50 composed components.

- stateui-app: `src/core/blueprint/types.ts` (`bundles` in `PART_KINDS`, `BundlePart`), `src/core/models/bundle.ts`
  (`readBundle`, `bundlePartProblems`; `SUI-BUNDLE-SHAPE`, `SUI-BUNDLE-PART` in the catalog), the kind lists of
  `assembleApp.ts`, `versions/hash.ts`, `versions/address.ts` (address kind `bundle`) and `versions/bump.ts` (title,
  summary and sources a patch, `fits` and a part added minor, a part removed major), `criticalPath` in
  `logic/hostFunctions.ts`. Tests: `src/core/models/bundle.test.ts`, `versions/versions.test.ts`,
  `logic/hostFunctions.test.ts` (diamond, cycle, missing durations).
- statenet: the state, part and seed keys (`StateAddress.ts`, `seed.ts`), `partReferences.ts` (a bundle references
  what it names), `renameReferences.ts`, `LibraryReleases.ts` and `LibraryParts.ts` (release, take, search),
  `WritePart.ts` (`SUI-BUNDLE-PART` on write), `partChecks.ts`, `ui_bundle_write` in `mcp/libraryTools.ts`, `guide.ts`.
  Test: `src/stateui/domain/partReferences.test.ts`.
- stateui-pg: the kind checks of `migrations/0001_workspace.sql`, `parts/partReadModel.ts`, `search/Search.ts`.
- stateui-mcp: `scripts/library/author.mjs` (the preview theme and bundle, `writePreview`, `previewData`,
  `writeBundlePart`), `kit.mjs` `rollupInto`, `sumInto` and `countInto`, the content in every scope, vertical and science vertical file. Tests:
  `test/libraryTools.test.ts` ("ui_bundle_write"), `test/libraryTake.test.ts` (take of a bundle), `test/library.test.ts`.

Later (2026-12-08, `packs.md`): every bundle carries `terms` (`free`, with a credit where a CC BY source
asks for one), shown as a caption on its preview's home screen. Two more bundles hold what was the component library's
code: `universal.screen.bundle` (the 22 screen patterns, `universal.screen.<name>`, from `scripts/library/screens/`)
and `universal.composed.bundle` (the 8 composed components, `universal.composed.<name>`, from
`scripts/library/composed/`), written by `scripts/library/screens.mjs`. The seed has 167 bundles.

Left open:
- The editor graph (`statenet` `viewRoutes.ts` `ownerTreeOf`) lists themes, components and patterns only; bundles,
  reference sets and lenses are not in it.
- Screens read the plain datasets; the composed models are there for apps to bind (`scope: 'composed'`), and some
  composed cards (business case, customer, payment, invoice, project) are placed in no pattern.
- A work effort's critical badge on the task board is hidden: a link
  cannot negate `$row.critical`.
- `industry.finance.account`'s balance is the sum of its positions; it fires only for an account that holds positions.
