# stateui-2d: the 2D drawing library

Status: built (2026-12-11).

Asked for on 2026-12-08: "What do you think about separating 2D into it's own repo. We can include a whole library of
shapes, beyond the primitives." The shapes became a data org ([shapes-org.md](shapes-org.md)) and the repo waited for
code of its own. Asked again on 2026-12-11, after the owner created `punyts/stateui-2d`: "Design the stateui-2d and
stateui-game splits".

## Design

stateui-2d takes the 2D drawing code out of stateui-components' `src/shared/`: the SVG and canvas renderers, the
scheduler, transitions and animation, shape drag, the chart's scene, painting, raster images and the tree diagram's
layout. That is about 8,300 lines of code with their unit tests. The components (`drawing`, `chart`, `paint-field`,
`tree-diagram`, the `draw*` and shape atoms) stay in stateui-components as their controllers, which import the library.
Connector routing, automatic layout and snapping, the work [shapes-org.md](shapes-org.md) held back for this repo, are
not part of the split; they are designed in [stateui-2d-connectors.md](stateui-2d-connectors.md).

The library is browser code (canvas and SVG) and is not a lazy chunk: drawing is in the runtime bundle today and stays
there, so `test/bundleSize.test.ts` in stateui-components still counts it.

### What moves

From `stateui-components/src/shared/` to `stateui-2d/src/`, with their `*.test.ts` and `svgRenderer.browser.test.ts`:

| Folder | Files | Notes |
|---|---|---|
| `drawing/` | all but `vectorHost.ts` | `vectorHost.ts` binds the store (`@punyts/state`, `vectorBinding.ts`) and stays |
| `chart/` | all but `data.ts` | `data.ts` reads records with `format/`'s `toNumber` and stays with the chart component |
| `paint/` | all | |
| `raster/` | all | the `image` atom, `avatar` and `media-player` import `raster/source.ts` and `raster/view.ts` from here |
| `diagram/` | `layoutTree.ts` | `src/functions/treeDiagram.ts`, the logic function, stays and imports it |

`drag/` and `gestures/` stay: they move boards, windows and the viewport, not shapes. `drawing/drag.ts` is the
shape drag and moves.

`drawing/images.ts` and `drawing/render.ts` read media through `field/files.ts`. The helpers they use about a media
record (`isMediaRecord`, `mediaIdentity`, `mediaErrorCode`, `IMAGE_FILE_TYPES`) move to stateui-app's `core/media`,
where the media record already is; `readImageBitmap` moves to stateui-2d with `images.ts`. Nothing in stateui-2d
imports stateui-components.

### What stays in stateui-app

`core/geometry` (path data, matrices), `core/images` (the raster codec) and `core/vector` (SVG to shapes) stay. The
validator, the logic engine and media records use them, so moving them would make stateui-app depend on stateui-2d.
stateui-2d imports them from `@punyts/stateui-app/core`. The `SUI-RUN-DRAW` codes stay in the one error catalog.

### Who imports it

- stateui-components: the controllers of `drawing`, `chart`, `paint-field`, `tree-diagram`, `image`, `avatar`,
  `media-player`, `carousel` (the scheduler) and `scene3d` (the scheduler, `paint`, and `rows` and `tree` for
  `repeat3d`'s copies).
- stateui-components' public `createBandScale`, `createLinearScale`, `niceTicks`, `stack` and `layoutTree` exports go:
  a consumer imports them from `@punyts/stateui-2d`.
- stateui-3d keeps its own copy of the scheduler, since it may not depend on a `@punyts/stateui-*` package.

### Workspace

- `stateui-2d` joins the npm `workspaces` after `stateui-app` and before `stateui-components`, so `clone`, `build`,
  `test`, CI and `npm run status` take it. It goes in `.gitignore`, in the `mcp:build` and `edge:build` scripts and in
  the image's build line (`docker/Dockerfile`).
- The package is `@punyts/stateui-2d`, single quotes, built like stateui-3d (`tsc -b tsconfig.build.json`), Apache-2.0, with `test` and `test:browser`.
- CLAUDE.md's library table gains a row.

## Rules and Constraints

- stateui-2d depends on `@punyts/core` and `@punyts/stateui-app/core` only: never on stateui-components,
  stateui-app's DOM entry, `@punyts/state` or `@punyts/stateui`. A renderer takes the tree and the media reader it
  draws; binding to the store is the component's.
- It writes the DOM synchronously and never reads layout, as stateui's guarantee requires of a component.
- No `innerHTML` for text, no `on*` attributes or `javascript:` URLs in what it draws; SVG comes in only through
  stateui-app's `core/vector` conversion.
- Components stay in stateui-components: catalog, search, seeds and the runtime bundle read one package.

## Decisions

- The repo exists; the owner created it (2026-12-11). Apache-2.0, as every library (owner, 2026-12-11).

## As built

- `stateui-2d/`: `src/drawing/`, `src/chart/`, `src/paint/`, `src/raster/`, `src/diagram/` as the table above lists, with
  their tests; `test/harness/fakePaintCanvas.ts` and `test/scheduler.fixture.test.ts` with its fixture and generator.
  `package.json` exports `.` (the scales and `layoutTree`) and `./*.js`, every module by its path: the runtime
  bundle keeps a module in the runtime package that imports it, and a barrel would put both renderers in every
  package. It builds like stateui-3d (`tsc -b tsconfig.build.json`); `vitest.browser.config.ts` runs
  `svgRenderer.browser.test.ts`. `@punyts/state` is a dev dependency only (`rows.test.ts` binds a store).
- `drawing/images.ts` holds `readImageBitmap`; `images.ts` and `render.ts` read media from
  `@punyts/stateui-app/core`.
- stateui-app: `src/core/media/stored.ts` (`IMAGE_FILE_TYPES`, `MEDIA_ERROR_CODES`, `mediaErrorCode`, `mediaIdentity`,
  `StoredMedia`, `ReadStoredMedia`), exported from `core`; test `src/core/media/stored.test.ts`.
- stateui-components: `src/shared/vectorHost.ts` (moved from `drawing/`); the controllers of `chart`, `drawing`,
  `treeDiagram`, `paintField`, `image`, `carousel`, `avatar`, `avatarGroup`, `mediaPlayer`, `richTextField`,
  `slideDeck`, `composer`, `fileField` and `scene3d` import `@punyts/stateui-2d/<folder>/<module>.js` or
  `@punyts/stateui-app/core`; `src/index.ts` no longer exports the scales or `layoutTree`;
  `test/browserServing.ts` pre-bundles the package for the browser suite.
- Workspace: `package.json` workspaces and the `mcp:build` and `edge:build` scripts, `.gitignore`,
  `docker/Dockerfile`, `infra/aws/deploy.mjs`'s list of repos, CLAUDE.md's table.
