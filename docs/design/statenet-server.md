# statenet-server, and Magnetic as its product

Status: built (2026-12-07).

Asked for on 2026-12-04: "move serve into its own magnetic repo", after the owner noted that stateui-pg and
statenet-pg "seem to be the same thing".

Asked for on 2026-12-07, after the magnetic package turned out to be the server's general plumbing: "So what it does
is orchestrate building a statenet provider. This one just happens to be for building magnetic. Can we re-purpose the
code for this and magnetic can remain 100% stateui." Then: "Let's move the generic code to statenet-server (I created
it already). Then repurpose the magnetic repo to hold the seed data for magnetic, the docs, etc."

## Design

statenet-pg and stateui-pg are two layers: statenet's Postgres persistence, with no StateUI code, and StateUI's
workspace tables, embeddings and search over it. The deployable server composes the statenet edge, statenet-pg's
stores, stateui-pg's tables, stateui-mcp's agent browser and stateui-components' library. It is a statenet provider,
not Magnetic: what makes it Magnetic is the system seed it serves.

- `punyts/statenet-server` (`@punyts/statenet-server`, the workspace's last library) is the server: `pgEdgeBackend`,
  `pgEdgeStores`, `chromiumAgentBrowsers`, `componentLibrary`, `startPgEdge`, `ALL_MIGRATIONS`, `AGGREGATE_READS`, the
  options and the CLI; `@punyts/statenet-server/testing`: `edgeTestDatabase`, `roleDatabases`, `TEST_SYSTEM_SEED`.
  The bin is `statenet-server` (`serve`, `migrate`, `import`, `reindex`, `seed-embeddings`, `feedback`, `aggregate`,
  `relay-certificate`). It keeps magnetic's history.
- A product is a folder: its system seed (`seed/`, owner 1: the pages, the theme, the settings dataset, the
  `personSettings` model) and that seed's vectors (`seed.embeddings.json`). The server serves the one `--product`
  (`EDGE_PRODUCT`) names, and refuses to serve without one. The Docker image sets `EDGE_PRODUCT=/punyts/magnetic`; the
  workspace's `edge` scripts pass `--product ../magnetic`.
- statenet's edge takes the system seed's folder as `EdgeOptions.systemSeed`: it installs it as owner 1 at every
  start, reads the settings' defaults from it (`seedSettings(dir)`) and checks people's settings against its model
  (`personSettingsModel(dir)`, passed to `PersonSettingsNamespaces`). statenet's own `seed/` keeps the seeds of owners
  2 to 5 (demo, showcase, library, themes), which every product shares.
- `punyts/magnetic` (`@punyts/magnetic`, private, no build) is Magnetic as StateUI: `seed/` (was statenet's `seed/1`),
  `seed.embeddings.json` (was statenet's `seed/1.embeddings.json`), the build that makes the seed through the tools
  (`scripts/buildSystemSeed.mjs`, `scripts/system/`, `npm run system:build`; was stateui-mcp's), its test
  (`test/systemSeed.test.ts`) and `brand/`. The editor's theme presets are read from statenet's theme seed (owner 5)
  instead of stateui-mcp's theme sources.
- The route tests serve Magnetic: `@punyts/magnetic` is a dev dependency of statenet-server, and every
  `startPgEdge` in a test gets `TEST_SYSTEM_SEED`. statenet's own tests use a two-file system seed
  (`src/edge/testing/systemSeed/`, `TEST_SYSTEM_SEED`).

Magnetic's design docs stay in the workspace's `docs/design/`; the edge's routes, texts and page code that name
Magnetic stay in statenet's `./edge` for now.

## Rules and Constraints

- stateui-pg never depends on stateui-mcp, stateui-components or statenet-server; statenet-pg never on StateUI;
  statenet never on statenet-server or magnetic.
- statenet-server depends on magnetic only for its tests. Nothing depends on statenet-server except the workspace's
  `e2e/`, the Docker image and the npm scripts.
- magnetic holds StateUI documents and the build that makes them, and no server code.

## As built

- statenet-server: `src/options.ts` (`--product`, `EDGE_PRODUCT`), `src/cli.ts` (the product's seed and vectors;
  log lines `statenet-server:`), `src/edgeStores.ts` (`pgEdgeStores`), `src/testing/product.ts`
  (`TEST_SYSTEM_SEED`), `src/testing/betaPersonas.ts` (`seedBeta` takes the beta org's name); the advisory locks
  report as `statenet-server.lock`. Tests: every route test, through `TEST_SYSTEM_SEED`;
  `src/storage/workspace/reporting.test.ts`.
- statenet: `src/edge/server/startEdge.ts` (`systemSeed`), `src/edge/settings/Settings.ts`,
  `src/edge/person/settings.ts`, `src/edge/person/PersonSettingsNamespaces.ts`, `src/edge/testing/systemSeed.ts`.
  Tests: `Settings.test.ts`, `settings.test.ts`, `PersonSettingsNamespaces.test.ts`.
- magnetic: `package.json`, `seed/`, `seed.embeddings.json`, `scripts/`, `test/systemSeed.test.ts`.
- stateui-mcp: `scripts/system/`, `scripts/buildSystemSeed.mjs`, `test/systemSeed.test.ts` and `system:build` removed.
- Workspace: `package.json` (workspaces, `edge*` and `ui:build`), `.gitignore`, `.dockerignore`, `docker/Dockerfile`,
  `infra/aws/deploy.mjs`, `.github/workflows/ci.yml`, `e2e/server.mjs`.
