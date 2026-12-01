# Runtime packages

Status: built (2026-11-30); the browser suites have not run on it.

Asked for on 2026-11-30: "Let's compile this into a series of packages, core, extended, 3d, etc. core loads first",
then, asked whether those are separate libraries or chunks of one build: "Runtime chunks".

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
| `core` | the runtime, `@punyts/stateui`, state, expression, the shared modules any two packages use, the core icons, and the everyday components: layout, navigation, feedback, basic form fields, text, cards, simple overlays | first, always |
| `extended` | tables, charts, calendar, board, map, timeline, tree and record views; date, time, color, combobox, multi-select, tree-select, file, pin, rating and slider fields; rich text and code; command palette, lightbox, tour; conversation; the composed components | when a document uses one of its components |
| `graphics` | `drawing` and its shapes, `treeDiagram`, `paintField`, `mediaPlayer`, `qrCode`, `scene3d` and its 3D shapes | the same |
| `3d` | the three.js renderer (today's `stateui-3d` chunk, unchanged) | when a `scene3d` mounts |

A component names its package in its `state.json` (`package`, one of `core`, `extended`, `graphics`); the build of
stateui-components refuses a component without one. A composed component goes in the package of the latest-loading component its tree
uses, or later.

### What a package carries
A package script sets one entry of `globalThis.__stateuiPackages`: its components' runtime catalog entries (name, tier,
tag, shape, placement, tree, which is all `libraryFromCatalog` reads), a `register(window)` for its elements, its
components' logic functions and their locale overlays. Summaries, purposes, examples and tokens stay out of the
runtime: they are for search and the agent, which read `catalog.json` on the server.

### One copy of each module
A frame is sandboxed with an opaque origin, so packages stay classic scripts, not ES modules with shared imports.
`core` publishes the modules other packages import (`@punyts/stateui`, `@punyts/stateui-app` runtime and core, state,
expression, core, and the library's shared modules) on `globalThis.__stateuiModules`; the build of every other package
resolves those imports to that table. The build reads esbuild's metafiles and refuses a module bundled into more
than one package.

### Loading
The manifest lists each package's script, its components and the packages it needs. Before a document is validated
and mounted, the runtime collects the components it names (composed trees included), loads the packages that hold them
in parallel, adds their entries to the library, registers their elements and functions, then validates and mounts as
today. A document replaced later (the editor's preview, a navigate) goes through the same step first. A package that
fails to load is a validation error at the node that needed it (`SUI-PACKAGE-LOAD`), and the rest of the document
mounts. Loads are kept by hash for the life of the runtime, as `load3d`'s are.

The frame runtime (`entry.ts`) and the page bundle (`page-entry.ts`) both become `core` with a loader; the page bundle
finds packages beside its own script, as it finds the 3D chunk.

### Size gates
`core` gets a gzip size gate in its build, as the 3D chunk has in its test. The target is for the sign-in page to load `core`
alone.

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

Not proved: script loading through `<script src>` in the sandboxed frame and in a page, the message gate, the
placeholder and `SUI-PACKAGE-LOAD`, and `load3d` after the rename. Those need the browser suites (stateui-app,
stateui-components) and Magnetic's e2e. A happy-dom run of the page `core` with `extended` and `graphics` registered
all three without errors.

## Proposed, not yet decided
- The placeholder is a muted `text` with a fixed English line; it could be a locale text or a component of its own.
- The manifest of the other packages is embedded in `core`, so the host sends nothing; a host-sent manifest would let
  one `core` serve several builds of the others.
- Module keys are paths from the workspace root, which appear in the scripts; short numbered keys would save bytes.
- `shared/drawing` is in `core` because `chart` (`extended`) and `drawing` (`graphics`) both use it; moving `chart` to
  `graphics` would take it out.
- `core` is 353 KB gzipped, well over the aim that sign-in load little: 841 KB raw of it is the 65 `core` components and
  127 KB their catalog entries. A smaller `core` needs fewer components in it (or a fourth, sign-in package).
- A `ping` is answered while a load waits for packages, so a host sees the runtime alive though not yet mounted.
- Nodes written by the app's own logic (not by a `load` or `write`) are not gated: a rule that puts in a component of a
  package not yet loaded mounts an unknown element.

