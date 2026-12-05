# Magnetic's server in its own package

Status: built (2026-12-04).

Asked for on 2026-12-04: "move serve into its own magnetic repo", after the owner noted that stateui-pg and
statenet-pg "seem to be the same thing".

## Design

statenet-pg and stateui-pg are two layers: statenet's Postgres persistence, with no StateUI code, and StateUI's
workspace tables, embeddings and search over it. What made them look alike was stateui-pg's `serve`: the deployable
server, which composes the statenet edge, statenet-pg's stores, stateui-pg's tables, stateui-mcp's agent browser and
stateui-components' library. It made stateui-pg depend on stateui-mcp and stateui-components, and hid the server behind a
storage library's name.

`serve` moves to `punyts/magnetic` (the repo that kept Magnetic's name, changelog and `brand/` after stage 5c of
`statenet-seed.md`), which comes back into the workspace as its last library:

- `@punyts/magnetic`: `pgEdgeBackend`, `chromiumAgentBrowsers`, `componentLibrary`, `startPgEdge`, `ALL_MIGRATIONS`,
  `AGGREGATE_READS`, the options and the CLI; `@punyts/magnetic/testing`: `edgeTestDatabase`, `roleDatabases`. The
  bin is `magnetic` (`serve`, `migrate`, `import`, `reindex`, `feedback`, `aggregate`, `relay-certificate`).
- stateui-pg keeps the part read model, released bodies, its migrations, embeddings and search, and depends only on
  core, statenet and statenet-pg. Its index exports search (`Search`, `EMBEDDING_SOURCES`, `similarTool`,
  `similarProcedure`), which the server composes.
- The search route test needs the whole edge, so it moved with the server.

## Rules and Constraints

- stateui-pg never depends on stateui-mcp, stateui-components or magnetic; statenet-pg never on StateUI.
- Nothing depends on magnetic except the workspace's `e2e/`, the Docker image and the npm scripts.

## As built

- magnetic: `src/` (from stateui-pg's `src/serve/`), `src/server/search.test.ts` (from stateui-pg's
  `src/search/search.test.ts`), `package.json` (exports `.` and `./testing`, bin `magnetic`, `test:browser`),
  `tsconfig*.json`, `vitest*.config.ts`, README, CLAUDE.md, CHANGELOG. The CLI's lines start `magnetic:`, its report
  listener's prefix is `[magnetic]`, and the advisory locks report as `magnetic.lock` (was `stateui-pg.lock`).
- stateui-pg: `src/serve/` and its exports, bin, `test:browser` and dependencies removed; `src/index.ts` exports
  search; README, CLAUDE.md, CHANGELOG.
- workspace: root `package.json` (`workspaces`, the `edge*` and `ui:build` scripts), `package-lock.json`, `.gitignore`,
  `docker/Dockerfile` (builds magnetic, runs `magnetic/dist/cli.js`), `.github/workflows/ci.yml` (typechecks and
  tests both), `e2e/server.mjs` (imports `@punyts/magnetic`), `infra/aws/deploy.mjs` (the dirty check), CLAUDE.md,
  and the design docs that named `stateui-pg serve`'s files.
- Tests: magnetic's and stateui-pg's `npm test`; `npm run e2e:typecheck`.
