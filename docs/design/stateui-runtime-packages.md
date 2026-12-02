# Runtime packages

Status: built (2026-11-30); `core` shrunk and `standard` split out, then the logic engine moved to a `logic` package with a
translated placeholder (2026-12-01). The browser suites have not run on it.

Asked for on 2026-11-30: "Let's compile this into a series of packages, core, extended, 3d, etc. core loads first",
then, asked whether those are separate libraries or chunks of one build: "Runtime chunks". On 2026-12-01 the
coordinator asked that the sign-in and link pages load `core` alone and that `core` be as small as that allows, with
`chart` and `sparkline` in `graphics` and an optional `standard` package.

## Today
Every page and frame loads one runtime bundle (`stateui-app/runtime-bundle`): 2.76 MB minified, the sign-in page
included. About 1.5 MB is the 132 components, 510 KB is `catalog.json` imported whole, 392 KB is the runtime (logic,
theme, validation, mount, state, expression) and about 300 KB is the library's shared modules (drawing 64 KB, rich
text 52 KB, records, charts, dates, markdown). The three.js renderer is already a chunk of its own
(`stateui-3d/runtime-chunk`, 750 KB), loaded by `load3d` when a `scene3d` mounts.

## The design

### Packages
A package is a classic script built from one entry, content-hashed, served beside the runtime bundle as the 3D chunk
is. The list is closed:

| Package | Holds | Loads |
|---|---|---|
| `core` | the runtime, `@punyts/stateui`, state, expression, the core icons, the modules those reach, and what the sign-in and link pages use: `app`, `panel`, `viewport`, `toolbar`, `text`, `icon`, `image`, `link`, `button`, `buttonGroup`, `form`, `input`, `textField`, `textarea`, `textareaField`, `checkbox`, `checkField`, `switch`, `switchField`, `select`, `selectField`, `segmented`, `alert`, `badge`, `spinner`, `progress`, `divider`, `card`, `modal`, `toast`, `toastRegion`, `emptyState`, `menu`, `menuItem`, `nav`, `tabs`, `list`, and `recordList` and `skeleton`, which `list` and `card` draw | first, always |
| `standard` | tables and record views (`table`, `recordGrid`, `descriptionList`, `stat`, `meter`, `pagination`, `searchBox`), common fields (number, radio, date, time, date-time, date range, combobox, multi-select), chips, avatars, simple overlays (`tooltip`, `popover`, `drawer`, `infoTip`, `actionConfirm`), `disclosure`, `accordion`, `breadcrumb`, `toggleButton`, `actionBar`, `stepper`, `steps`, `editableText`, and the composed `confirmDialog`, `formDialog`, `crudTable` | when a document uses one of its components |
| `extended` | calendar, board, map, timeline, tree; color, file, pin, rating, slider and tree-select fields; rich text, markdown and code; command palette, lightbox, tour, carousel; windows, split panes and app frames; conversation; the other composed components | the same, after `standard` |
| `graphics` | `drawing` and its shapes, `chart`, `sparkline`, `treeDiagram`, `paintField`, `mediaPlayer`, `qrCode`, `scene3d` and its 3D shapes | the same, after `extended` |
| `logic` | the logic engine and the browser logic; no components | when a document has `logic`, before it is validated and mounted |
| `3d` | the three.js renderer (today's `stateui-3d` chunk, unchanged) | when a `scene3d` mounts |

A component names its package in its `state.json` (`package`, one of `core`, `standard`, `extended`, `graphics`); the
build of stateui-components refuses a component without one. A composed component goes in the package of the
latest-loading component its tree uses, or later, and a component's default nodes (`list`'s `recordList` body) use only
components of its package or an earlier one, since the runtime loads packages for the components a document names.

### What a package carries
A package script sets one entry of `globalThis.__stateuiPackages`: its components' runtime catalog entries (name, tier,
tag, shape, placement, tree, which is all `libraryFromCatalog` reads), a `register(window)` for its elements, its
components' logic functions and their locale overlays. Summaries, purposes, examples and tokens stay out of the
runtime: they are for search and the agent, which read `catalog.json` on the server.

### One copy of each module
A frame is sandboxed with an opaque origin, so packages stay classic scripts, not ES modules with shared imports.
A module is held by `core` when `core`'s entries reach it, else by the first package in load order that reaches it.
A package publishes the modules it holds that a later package reads on `globalThis.__stateuiModules`, under a short id
the build gives each module; the build of the later package resolves those imports to that table and names the holder
in its `needs`. The build reads esbuild's metafiles and refuses a module bundled into more
than one package.

### Loading
The manifest lists each package's script, its components and the packages it needs. Before a document is validated
and mounted, the runtime collects the components it names (composed trees included), loads the packages that hold them
in parallel, each after the packages it needs, adds their entries to the library, registers their elements and functions, then validates and mounts as
today. A document replaced later (the editor's preview, a navigate) goes through the same step first. A package that
fails to load is a validation error at the node that needed it (`SUI-PACKAGE-LOAD`), and the rest of the document
mounts. A document with `logic` loads the `logic` package the same way, so its logic, `onLoad` rules and node commands
included, starts with the mount; when that package fails the document mounts without its logic and `SUI-PACKAGE-LOAD`
is at `$.logic`. The placeholder is a composed muted `text` whose component overlays translate it (en, de, es, fr).
Loads are kept by hash for the life of the runtime, as `load3d`'s are. A node that sets or links a vector
image property (`image`, `avatar`) also loads the package of `drawing`, which holds the drawing code they draw with.

The frame runtime (`entry.ts`) and the page bundle (`page-entry.ts`) both become `core` with a loader; the page bundle
finds packages beside its own script, as it finds the 3D chunk.

### Size gates
`core` gets a gzip size gate in its build, as the 3D chunk has in its test, just above what it measures. The sign-in
and link pages load `core` alone.

## Rules and Constraints
- Package names are a closed list; every component is in exactly one.
- No module is bundled into two packages.
- Packages are classic scripts loaded by `script-src 'self'`, never `eval`, `new Function` or blob URLs.
- The runtime catalog carries only what validation and mounting read; the full catalog never ships to the browser.
- A document is never mounted with a component whose package has not loaded.

## As built
Asked on 2026-11-30, during the build: "this work needs no unit tests"; the checks are in the build, not in test files.

stateui-app:
- `src/core/shape/categories.ts`: `RUNTIME_PACKAGES`, `RuntimePackageName`, `isRuntimePackageName`; `shape/table.ts` checks
  `package` (`SUI-BUILD-PACKAGE`); `convention/composed.ts`, `build/catalog.ts` and `build/buildLibrary.ts` carry it into
  the catalog (`Shape.package`, `SearchKeys.package`). `SUI-BUILD-PACKAGE` and `SUI-PACKAGE-LOAD` are in the error catalog.
- `src/runtime/chunkLoader.ts` (was `load3d.ts`): `createChunkLoader` loads any chunk script once by file
  (`load({ file, chunk, read })`, `ChunkLoadError`); `load3d` is built on it.
- `src/runtime/packages.ts`: `createPackageSet` (library, overlays, functions, `prepare`, `substitute`, `owns`),
  `componentNames`, `PACKAGES_GLOBAL`, `MODULES_GLOBAL`.
- `src/runtime/createRuntime.ts`: `RuntimeOptions.packages`; a `load` or `write` waits for its packages, later
  messages queue behind it, values pass through `substitute`, package errors are posted with the app's.
  `src/runtime/page.ts`: `StateuiPage.functions()` and `loadPackages(document)`.
- `runtime-bundle/build.ts` (rewritten), `entry.ts`, `page-entry.ts`, `placeholder.ts` (a muted `text`),
  `virtual.d.ts` (`virtual:runtime-core`: `core` and `manifest`); `build.test.ts` removed.

stateui-components: `"package"` in all 132 component and composed files (65 `core`, 43 `extended`, 24 `graphics`);
`packageProblems` in `scripts/buildComponents.mjs`, run by `scripts/build.mjs`; `src/functions/` (one catalog per
component, export `./functions/*`).

stateui-mcp: `runtimeBundle.ts` (`page` required, `packages`, `packageScript`), `HttpServer.ts` and
`viteViewPlugin.ts` serve the packages beside `core`; `browser/host.ts` awaits `loadPackages` for an app host preview.
magnetic: `startMagnetic.ts` lost its page-bundle check.

How the build works: it bundles each entry once to see which modules it reaches; `core` holds what its two entries
reach and what `extended` and `graphics` both reach (31 modules published). It then bundles `extended` and `graphics`
with every `core` module read from `__stateuiModules` (an ESM wrapper over a CommonJS read, so a default import keeps
working; core marks each published namespace `__esModule`), and last the two cores with the manifest of the others
embedded. Checks, in `build.ts`: no module in two packages (metafile inputs of frame core, extended and graphics, and of
page core, extended and graphics); the frame `core` at most `CORE_GZIP_LIMIT`, 365,000 bytes gzipped.

Sizes (minified; gzip level 9):

| Script | Raw | Gzip |
|---|---|---|
| before: the one bundle (frame and page alike) | 2,880,088 | 563,539 |
| `core`, frame | 1,671,849 | 361,461 |
| `core`, page | 1,672,100 | 355,581 |
| `extended` | 958,705 | 185,697 |
| `graphics` | 242,857 | 53,347 |
| `3d` (unchanged) | about 750 KB | |

No package `needs` another today: the composed components and what their trees use are all in `extended` or `core`.

Shrinking `core` (2026-12-01):
- stateui-components: 28 components left `core`; `core` holds the 37 the brief named plus `list` (the sign-in page's
  provider list), and `recordList` and `skeleton`, which `list` and `card` draw. `standard` holds 36, `extended`
  31, `graphics` 26 (`chart` and `sparkline` joined it). `packageProblems` refuses a component whose default nodes
  use a component of a later package. `src/shared/vectorBinding.ts` (`bindVector`, `provideVectorBinding`): `image`
  and `avatar` no longer import `shared/drawing`; `shared/drawing/vectorHost` installs the binding when it runs, and
  `drawing` imports it, so the drawing code (52 KB raw) left `core`.
- stateui-app: `RUNTIME_PACKAGES` and `PACKAGE_NAMES` gain `standard`. `runtime-bundle/build.ts`: a module belongs
  to `core` or to the first package in load order that reaches it; each package publishes its modules a later one
  reads (`publishLines`) under short ids (base-36 indexes of the sorted module paths, so the same sources give the same
  ids); `needs` come from the modules a package reads and from composed trees and default nodes.
  `CORE_GZIP_LIMIT` 286,000. `src/runtime/packages.ts`: a package loads after its needs, and fails when one failed;
  `setsVectorImage` and `VECTOR_COMPONENT` load `drawing`'s package for a vector image.
- Catalog entries: the 39 `core` entries are 86 KB raw and 6 KB gzipped. Dropping false flags and empty validators
  would save 0.7 KB gzipped; not done.

| Script (2026-12-01) | Raw | Gzip |
|---|---|---|
| `core`, frame | 1,219,033 | 283,608 |
| `core`, page | 1,219,288 | 282,197 |
| `standard` | 592,500 | 87,319 |
| `extended` (needs `standard`) | 708,295 | 141,766 |
| `graphics` (needs `extended`) | 363,620 | 89,593 |

`core` went from 361,461 to 283,608 bytes gzipped (22% less). What is left: the 39 components (about 474 KB raw, 12 KB
each with their view and styles), the logic engine (80 KB), the component entries (70 KB raw), shape, theme, vector
and model code (30 KB each), and the error catalog (19 KB). `@punyts/stateui-app/core` is published whole as one
namespace, so its barrel keeps every export the later packages might read.

Not proved: script loading through `<script src>` in the sandboxed frame and in a page, the message gate, the
placeholder and `SUI-PACKAGE-LOAD`, and `load3d` after the rename. Those need the browser suites (stateui-app,
stateui-components) and Magnetic's e2e. A happy-dom run of the page `core` with `extended` and `graphics` registered
all three without errors.

Logic out of core (2026-12-01, roadmap item 12):
- stateui-app: `src/core/runtimeIndex.ts` and `src/runtimeIndex.ts` are the barrels without the logic engine, models,
  versions, blueprints, patterns, assembly and conversion; `core/index.ts` and `index.ts` re-export them with the rest,
  and the build resolves `@punyts/stateui-app` and `/core` to them (`ALIASES` in `runtime-bundle/build.ts`).
  `core/logic/validator.ts` registers the `logic` validator in the place `validate/registry.ts` keeps with an empty
  one; the logic barrel imports it. `dom/mount/browserLogic.ts` (`installBrowserLogic`, `browserLogic`): `mountApp`
  runs the installed browser logic, which `dom/mount/logic.ts` installs when it loads; the package barrel imports it,
  and `vitest.setup.ts` loads both for the suites. `routeProblem`, `edgeCall`, `EdgeFailure` and `routeFields` moved to
  `core/route/edge.ts`, `LOGIC_ORIGIN` to `core/types.ts`, so routes and the runtime do not reach the logic code.
- `src/runtime/packages.ts`: `LOGIC_PACKAGE`; `prepare` loads it for a value with `logic`; `substitute` drops a
  document's `logic` with `SUI-PACKAGE-LOAD` at `$.logic` when it failed. `runtime-bundle/build.ts`: `logic` is the last
  package (its entry imports `dist/dom/mount/logic.js`, no components) and the build refuses a frame or page `core`
  holding a module of `core/logic`, `core/models` or `core/versions`, or the browser logic. `CORE_GZIP_LIMIT` 242,000.
- `runtime-bundle/placeholder.ts`: `packagePlaceholder`, a composed muted `text` added to `core`'s components
  (`withPlaceholder`), with `de`, `es` and `fr` overlays; it is not in the catalog.
- Models, blueprints, patterns and assembly are in no package: the browser does not use them. `logic` holds the
  engine and the bits of `versions` and `blueprint` it reaches (module instantiation); it needs no other package.
- No tests of their own (as asked); the existing suites pass (stateui-app 2,471, stateui-components 1,964). A
  happy-dom run of the page `core` mounted a document with a rule after loading `logic`, and the rule ran.

| Script (logic out of core) | Raw | Gzip |
|---|---|---|
| `core`, frame | 1,081,764 | 239,406 |
| `core`, page | 1,082,018 | 237,988 |
| `standard` | 592,502 | 87,322 |
| `extended` (needs `standard`) | 708,810 | 141,905 |
| `graphics` (needs `extended`) | 363,622 | 89,594 |
| `logic` | 85,686 | 29,275 |

Frame `core` went from 288,500 to 239,406 bytes gzipped (17% less); a page without logic loads 49 KB less.

Not proved: the `logic` package and the placeholder's translation in a browser (the browser suites and Magnetic's
e2e).

## Decisions
- Runtime chunks of one build, not separate libraries (owner, 2026-11-30: "Runtime chunks").
- Core is shrunk so the sign-in and link pages load it alone (owner, 2026-11-30: "Yes, shrink core").
- The logic engine, model and version code leave `core` for a package loaded when a document has logic, so a page
  with little logic loads less (owner, 2026-12-01, accepting the recommendation). Built 2026-12-01.
- A package that fails to load shows a translated locale text, not a fixed English line (owner, 2026-12-01, accepting
  the recommendation). Built 2026-12-01.

## Accepted as built
These were built as recommended and accepted as built (owner, 2026-12-01: "Accept all as built"); any can still change.
- The manifest of the other packages is embedded in `core`, so the host sends nothing; a host-sent manifest would let
  one `core` serve several builds of the others.
- `graphics` needs `extended` for the modules both reach (so a chart loads `standard` and `extended` too). Moving those
  modules to `core`, or a package order with `graphics` before `extended`, would cut that.
- A view's `<ui-…>` tags are not checked against package order; only state defaults and composed trees are.
- A `ping` is answered while a load waits for packages, so a host sees the runtime alive though not yet mounted.
- Nodes written by the app's own logic (not by a `load` or `write`) are not gated: a rule that puts in a component of a
  package not yet loaded mounts an unknown element.

