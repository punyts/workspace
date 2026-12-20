# Library seeds and the shapes showcase

Status: built (2026-12-11).

Asked for on 2026-12-11: "Shall we create a showcase app with all of the shapes and the controls? We can add a seed file
to the 2d library so anyone that uses that library can use the seed. Same thing with the component showcase, a seed file
in that repo." Then "Design them" and "Implement the plan fully". On 2026-12-12, once the deploy showed no person
could open the shapes showcase apps: "Install them as starters". On 2026-12-14, once a redrawn seed reached the shapes
org but not the copy in a person's workspace: "Open the seed's showcase".

## Design
Every seed was in `statenet/seed/<owner>`. Two of them belong to a library rather than to the statenet: the component
showcase (owner 3) shows `@punyts/stateui-components`, and the universal org (owner 6) is a library of 2D diagram shapes. Each
moves into the repo it shows, and the universal org gains a showcase app.

### A library's seed folder
A library that ships a seed holds it in `seed/` at its root, in the format of every seed folder (`writeSeed`:
`<key>/<name>.json`), and the seed's vectors in `seed.embeddings.json` beside it, as a product's system seed does
(`statenet-server --product`). Both are in the package's `files`, and `./package.json` is exported so the folder can be
found from the package's name.

- `@punyts/stateui-components/seed`: the component showcase (owner 3), as it was.
- `@punyts/stateui-2d/seed`: the universal org (owner 6): its 387 shapes, its 18 bundles and the three showcase apps.

statenet keeps owning the seed owners. `SEED_PACKAGES` names the package that ships a seed owner's seed (`3` →
`@punyts/stateui-components`, `6` → `@punyts/stateui-2d`); `seedDirOf(owner)` gives that package's `seed` folder, found
through `require.resolve('<package>/package.json')` from statenet, and the statenet's own `seed/<owner>` for the others.
`seedEmbeddingsFileOf(owner)` gives the vectors' file the same way: `<package>/seed.embeddings.json`, or
`seed/<owner>.embeddings.json`. Everything that reads or writes a seed (the edge installing seed owners, the builders in
stateui-mcp, `statenet-server migrate` and `seed-embeddings`, the tests) goes through these two, so nothing else names a
folder. statenet depends on both packages for this; it imports no code from them.

The builders stay in stateui-mcp, since they build through the tools: `showcase:build` writes stateui-components'
`seed/`, `shapes:build` stateui-2d's. A library's seed is used by installing it in an owner, through statenet
(`installSeed`, `installStarters`) or the MCP server; it is StateUI parts, so it needs stateui-components' catalog to draw.

### The shapes showcase
One app of the universal org, `shape-showcase-board`, built by `shapes:build` after the shapes are released, through the
tools (`ui_app_create`, `ui_screen_create`, `ui_nodes_write`, `ui_validate`): a pannable, zoomable board of every
shape, a frame per notation in a column per field, and a screen of the drawing's own controls
(`shape-showcase-board.md`):

- **controls**: the drawing's own controls, each live:
  - connectors: the three routes between the same two shapes, and the line ends, one connector each;
  - arrangement: one flow arranged `layered`, `tree`, `grid` and `circle`, from its connectors;
  - snapping and connecting: shapes that drag on a grid with shape alignment, and connectors whose ends drag to
    anchors (`snap: { grid: 10, shapes: true }`).

It uses no composed part of its own, so the universal org's components stay shapes. The board links to the controls and
back, so the build makes each screen with a placeholder root and then writes the real roots with `ui_nodes_write`.
`--sheets <dir>` screenshots each screen, light and dark. The app is not released, and the shapes' bundles do not list
it.

### The universal org's own showcase on the edge
On the edge every signed-in person opens the universal org's own board (owner, 2026-12-14), which the start brings up to its
seed, so a rebuilt seed reaches everyone with the next deploy. `reach` looks in the universal org's workspace first and
answers `use` there; the tenant serves it as an org app the person may use, with their own instance in that workspace,
and its editor sends them to the app. Your apps lists the org's apps as "Shapes · use", and leaves out a copy a workspace
took before, which opens the org's board too, as it has the same starter id. The edge installs the starters with
`shapeShowcase: false`, so a new workspace gets no copy.

### The shapes showcase as starters (stateui-mcp)
A stateui-mcp owner's workspace gets the board beside the component showcase and the demo (owner, 2026-12-12), without copies
of the 387 shapes. `shapeStarters()` makes that seed from the universal org's: the board, and for each shape it
draws (and each shape such a shape draws) a link to the universal org's release, `{ "@part": <the shape's>, "@link": {
owner: the universal org, id, name, range: "^<version>" } }`, the part a `ui_version take` with `link` makes. The links
keep the shapes' starter ids, which a seed part must have.

`installStarters` installs it as a second seed after the starters, with `alongside`: it lands in a workspace that holds
parts already, so workspaces made before get it on their next open, and statenet's `installSeed` still leaves it out
when any of its namespaces was ever written, so a deleted app or link stays deleted. The seed is read once a process.
The links need the universal org on the same server: the edge installs it at start, a stateui-mcp server beside its owner.

Every drawing in the apps (the notation sheets and the controls) uses the drawing's `fit: "width"`: it spans the
screen's width at its viewBox's aspect ratio. A fixed pixel height left a 1440 × 1400 sheet 1400 px tall at any width,
with empty bands above and below on a narrow screen. A workspace that took the apps earlier keeps the old sizing until
it deletes them; the starters do not reinstall a written app.

## Rules and Constraints
- A library's seed is built, never edited by hand, and its test fails when the committed seed is not the build.
- statenet never imports code from a library whose seed it installs; it reads the folder only.
- Only statenet's `seedDirOf` and `seedEmbeddingsFileOf` name a seed's folder or vectors' file.
- The universal org's components are only shapes: the showcases are app parts, their navigation inline.
- Every notation is in exactly one showcase app (`shapeShowcases` refuses otherwise), and each app stays under the
  document's node limit.
- Owner numbers and workspace ids do not change: only where the folders are.
- A workspace holds links to the shapes, never copies; only the three apps are its own parts.
- On the edge nobody edits the universal org's apps: a person has `use`, and a change reaches them only through the seed.

## As built
- statenet: `src/seed.ts` (`SEED_PACKAGES`, `seedDirOf` resolving a package's `seed`, `seedEmbeddingsFileOf`),
  exported from `src/index.ts`; `package.json` depends on `@punyts/stateui-2d` and `@punyts/stateui-components`;
  `seed/3`, `seed/3.embeddings.json` and `seed/6` removed. Test: `src/seed.test.ts` ("should find the seed a library
  ships in its package, with its vectors beside it").
- stateui-components: `seed/` (the showcase, byte for byte what `seed/3` was), `seed.embeddings.json`, `package.json`
  (`files`, `./package.json`). Test: `test/seeds.test.ts` reads `seed/` here.
- stateui-2d: `seed/` (387 shapes, 18 bundles, the three showcase apps), `package.json` (`files`, `./package.json`).
- stateui-mcp: `scripts/shapes/showcase.mjs` and `showcase.d.mts` (`SHOWCASES`, `sheetOf`, `shapeShowcases`),
  `scripts/buildShapeSeed.mjs` (the apps in place of the sheets; apps and themes rebuilt each time; only shapes and
  bundles must be released), `scripts/buildShowcase.mjs` (comment). Test: `test/shapes.test.ts` ("should hold the
  showcase apps, every notation a screen of one of them and the drawing controls in the first").
- statenet-server: `src/cli.ts` (`seedEmbeddingsFileOf`), `src/options.ts` (help).
- The starters: statenet `src/stateui/config/seeds.ts` (`SHAPE_SHOWCASE_PREFIX`, `shapeStarters`, `SHAPES_INSTALLED`,
  `installStarters` installing it `alongside`), `src/stateui/domain/starterId.ts` (`SeedInstallOptions.alongside`),
  `src/stateui/infrastructure/statenet/StatenetPartRepository.ts`. Tests: `src/stateui/config/seeds.test.ts` ("should
  hold the shapes showcase apps and a link to the universal org for every shape they draw", "should add the shapes
  showcase to a workspace that holds parts, and leave a deleted one deleted"); stateui-mcp `test/showcase.test.ts`
  (the three apps valid in a new workspace, the log line, added beside a part).
- The edge's own showcase: statenet `src/edge/server/startEdge.ts` (`shapeShowcase`, `reach`, the tenant, Your apps),
  `src/stateui/config/seeds.ts` (`InstallStartersOptions.shapeShowcase`). Tests: statenet-server
  `src/server/startEdge.test.ts` ("should install the seed owners, … open the universal org showcase board to everyone, …"),
  statenet `src/stateui/config/seeds.test.ts` ("should leave the shapes showcase out of a workspace when shapeShowcase
  is off").
- The sheets' sizing: stateui-components `drawing` (`fit: "width"`: `drawing.view.html`'s inline `aspect-ratio`), test
  `test/composites/drawing-view.browser.test.ts` ("should span its width at its viewBox's aspect ratio with fit
  width…"); stateui-mcp `scripts/shapes/showcase.mjs` (`sheetOf` and the controls drawings).
