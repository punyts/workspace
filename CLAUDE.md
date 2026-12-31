# punyts workspace

The development workspace for the punyts libraries (a reactive state store, its sync and network, and StateUI: apps as
declarative JSON documents) and Magnetic, the AI app builder built on them: the browser edge in statenet, served over
Postgres by statenet-server (`statenet-server serve --product <dir>`), with Magnetic's system seed (the magnetic
package, StateUI only) as its product. state-react, ai-minion and example were taken out of this
workspace (owner, 2026-11-29); their GitHub repos stay active, and their last clones are in `../punyts-archive/`.
The server moved from magnetic to statenet-server, and magnetic holds Magnetic's system seed (owner, 2026-12-07;
`docs/design/statenet-server.md`).

## Working style
Be discerning without being argumentative: state facts, name problems, propose fixes directly. No apologies or
validation-seeking. Write docs and messages in plain declarative sentences, no hype or emoji.

## Every library is its own git repo
- This repo (`punyts/workspace`) holds only `bin/`, `docker/`, `docs/`, `e2e/`, `infra/`, `.github/`, the root
  `package.json` and lock, and `.claude/`. Each library folder is a separate repo (`github.com/punyts/<name>`), cloned by
  `bin/workspace.mjs` and listed in `.gitignore`.
- Commit in the repo that owns the file (`git -C <lib> …`). A change often spans several repos (a library, the
  edge, a design doc here) and needs a commit in each. `npm run status` shows every repo's branch, changes and unpushed
  commits.
- Licenses (owner, 2026-12-11): the libraries and this workspace are Apache-2.0; statenet-server, magnetic,
  magnetic-agent and magnetic-market are FSL-1.1-ALv2 (magnetic-agent: owner, 2026-12-23). A new library repo gets Apache-2.0's `LICENSE` and `"license": "Apache-2.0"`.
- Commit straight to `develop` in every punyts repo: no feature branches or pull requests (owner, 2026-11-17). Pushing a
  library's `develop` is its release: the workspace's CI and the Docker image clone `develop` of each library fresh. Nothing
  is published to npm. Bump a `version` only when a consumer raises its range.

## The libraries (build order)
| Library | What | Notes |
|---|---|---|
| core | reporter, logger, `getType`, JSON schema validator | index is browser-safe; `FileLogger` only via `@punyts/core/logging/FileLogger.js` |
| expression | text expressions → AST → `execute(ctx)` | the only way StateUI evaluates code |
| state | proxy store: links, aliases, `protect`, `PathIndex` | |
| state-sync | changes, protocol, sync client; `./authority` subpath (Node) | `test:browser` is separate from `test` |
| stateui | reactive custom elements over state; `{{ }}`, `repeat`, `if`, `key` | depends only on state, expression, core |
| stateui-3d | three.js renderer for `scene3d`, a lazy runtime chunk | must not depend on `@punyts/stateui-*` |
| stateui-game | the game loop: `PlayWorld` (the fixed-step bodies), `SceneLoop`, the scene keys | DOM-free; no `@punyts/*` dependency; reads the scene by structure |
| stateui-app | documents, validation, logic engine, mount/runtime, build CLI, runtime bundle | `/core` is DOM-free |
| stateui-2d | the 2D drawing model and its SVG and canvas renderers, chart builders and scales, painting, raster views, tree layout | depends only on `@punyts/stateui-app/core`; per-module exports (`@punyts/stateui-2d/drawing/svgRenderer.js`) so the runtime bundle splits it; `test:browser` is separate |
| stateui-folio | writes a document as an ECMA-376 WordprocessingML package (`writeWordprocessing`), the document's export to Word, and a sheet as a SpreadsheetML package (`writeSpreadsheet`), the sheet's export to a workbook | DOM-free, Node-free, no `@punyts/*` dependency; never name anything after the file extension (owner, 2026-12-11) |
| stateui-components | the component library, screen patterns, presets, icons | builds against stateui-app's `dist` and vice versa |
| statenet | WebSocket sync service, mesh, relays, certificates, write tokens; the browser edge (`./edge`: routes, pages, sign-in, SCIM, mail, Stripe, the agent's port `EdgeAgent`, behind `EdgeBackend`; Node only); the node services (`./node`: the server's node, the aggregate, `StateWriter`, owner numbers) and the per-workspace StateUI services (`./stateui`, from stateui-mcp); bins `statenet`, `statenet-relay` | binds loopback only; depends on stateui-app (the logic engine), never on statenet-pg, stateui-mcp or stateui-pg |
| statenet-pg | statenet's Postgres persistence: database, migrator, roles, state, directory, epoch and request storage, the node's stores (authority keys, owner numbers, namespace workspaces); the edge's records storage (`PgEdgeRecordStorage`, `state_lookup`) and what the edge keeps as tables (`./edge`: chats, owner keys, heads, the rows its stores reach through ports) | tests need Postgres; no StateUI imports |
| stateui-mcp | MCP server for building apps (stdio), use cases, preview/view host | stdout is the protocol: log to stderr |
| stateui-pg | Postgres storage for the StateUI workspace services (parts, released bodies, embeddings, search), over statenet-pg | tests need Postgres; never depends on stateui-mcp, stateui-components or statenet-server |
| magnetic | Magnetic as StateUI: its system seed (`seed/`, owner 1: pages, theme, settings) and its vectors, the build that makes the seed through the tools (`npm run system:build`), `brand/` (see `magnetic/CLAUDE.md`) | no server code and no build; its test checks the seed is the build of its sources |
| magnetic-agent | Magnetic's agent: the turn loop over the Claude API, its system prompt, models, web tools and `MockAgentModel` (`./testing`), behind statenet's `EdgeAgent` port (`magneticAgent`) | depends on statenet, never the reverse; only statenet-server and `e2e/` use it; tests need no database |
| magnetic-market | the Magnetic market behind statenet's `EdgeMarket` port (`magneticMarket`): the routes `/market`, `/market/<publisher>`, `/market/<publisher>/<pack>`, `POST /market/take`, and its pages as StateUI (`seed/`, `npm run market:build`, owner 1) | depends on statenet, never the reverse; only statenet-server uses it; its build reads Magnetic's theme and page helpers from `../magnetic` |
| statenet-server | the statenet provider: the browser edge composed over Postgres (`pgEdgeBackend`, `startPgEdge`, the agent's browser, magnetic-agent as its agent), bin `statenet-server`, serving the product `--product` names; the route tests over HTTP (see `statenet-server/CLAUDE.md`) | tests need Postgres and serve `../magnetic` (clone it); `test:browser` is separate; only `e2e/`, the image and the scripts use it |

StateUI vocabulary: an **app is its screens** (`$.screens.<name>`, no shell). A **node** is
`{ component, children, layout, placement, theme, on }`; `_` prefixes content, `<-` links a state path. An owner's
**parts** (apps, themes, models, data, logic, components, patterns, personas) are assembled into an app document. A
**pattern** is a screen tree with slots and params. A **persona** binding holds per-user data; an **instance** is what
one persona did in an app, laid over its definition. Logic is machines, rules, lookup tables, computes and effects.
Workspaces (owner, 2026-12-20): a person's **own** workspace (its id is their user id; every person has one) or an
org's. An org app that only its maker sees is **private**; **org public** opens it to every member. Never say
"personal" for either: `personal` is a library scope.

## Rules library code must not break
- No `eval`/`new Function`; expressions only through `@punyts/expression`. No `innerHTML` for text; `on*` attributes
  and `javascript:` URLs are refused. Agents write JSON only. Vocabularies, layouts, commands and tokens are closed
  lists.
- stateui writes the DOM synchronously and never reads layout (`stateui/src/guarantees.test.ts` scans for it). The
  logic engine, state-sync core and stateui-app `/core` stay free of DOM and Node code; adapters are passed in.
- No integer-like keys in ordered maps (children, options, columns, items, steps, messages, logic records): JSON
  objects would reorder them. Store StateUI JSON as `json`, never `jsonb` (key order matters).
- Data stays in `$.data`; `$.runtime` never syncs; `$.server` stays on the authority, encrypted, never logged. Never
  log change values, prompts, secrets or PII.
- All logging through the `@punyts/core` reporter.
- No backwards compatibility: replace an API, don't keep the old one beside it.
- Error codes live in one catalog (`stateui-app/src/core/errors/catalog.ts`); messages take paths and names, never
  values.
- Where code runs (owner, 2026-12-14): the server is the authority. It persists and finally checks writes, and holds
  secrets, `$.server`, server-lane logic, other owners' and users' data, custom code, billing, mail and the agent.
  Whatever the browser can compute from what it already holds runs in the browser: reading and inspecting the app
  document, scopes, names, layouts, validation for feedback, and a change shown before it is confirmed. A new route
  that only reads the app's own document is a mistake (`docs/design/editor-browser-first.md`).
- Design docs in `docs/design/` carry "Rules and Constraints" sections; read
  the one for the area before changing it. `docs/design/statenet-direction.md` is direction new work must not
  contradict.

## Commands (from the root)
- `npm run setup`: clone, install, build, install Playwright's Chromium. It does not clone magnetic, which is not an
  npm workspace: `npm run clone:magnetic` clones it beside the libraries, for statenet-server's tests, `e2e/`, the
  `edge*` scripts and the image (`npm test --prefix magnetic` runs its test).
- `npm run build` / `test` / `typecheck`: every library in order; `node bin/workspace.mjs run <script> <lib…>` for
  some. `npm test` runs each library's unit tests only; browser suites need
  `node bin/workspace.mjs run test:browser <lib…>` (stateui, state-sync, stateui-app, stateui-2d, stateui-components,
  stateui-3d, statenet-server).
- `npm run edge:build` (the edge and every library it uses), then `npm run edge` (also `edge:live`);
  `npm run e2e` (the Playwright suite in `e2e/`) and `npm run e2e:typecheck`; `ui:build`, `mcp:build`. Everything runs from `dist/`, so rebuild after a change; tests of a consumer otherwise run
  against the old code.
- Never pipe test or build output through `tail`/`head`: the exit code becomes the pipe's.

## Code and tests
- TypeScript strict, ESM with `.js` import suffixes, `module: NodeNext`, 4-space indent. Older libraries (core,
  expression, state) use double quotes and `tsc -b`; newer ones single quotes and `tsc -p`. Doc comments
  are `/** … */` plain sentences.
- Vitest with globals. Tests sit beside the code (`*.test.ts`, `*.browser.test.ts` for Chromium), use `it` (not
  `test`), are named "should …", and follow Arrange/Act/Assert with those comments.
- After deleting `dist` in a `tsc -b` library, run `npm run clean` (removes `*.tsbuildinfo`), or the build emits
  nothing.
- Each library keeps a `CHANGELOG.md` with an `## Unreleased` section: one bullet per change with a **bold one-line
  headline**, behaviour, "Breaking."/"Fix:" markers, and the test that covers it. Write the entries and README
  sections once, when a piece of work is finished, not per step.

### Speed first (owner, 2026-11-28)
Nothing is released, so finishing fast beats verifying each step; problems get fixed afterwards.
- Build a piece of work in one pass: no stages verified one at a time, and no review, fix or check agents per step.
- While building, run only unit and API tests (vitest: `npm test`, including statenet-server's route tests over HTTP),
  near the change. No Playwright at all until the end: no e2e specs, not even one, and no browser suites.
- At the end: one review, one fix round, then one full verification (typecheck, unit tests, the browser suites,
  the full e2e in `e2e/` on both projects) and one fix round for real failures.
- No migrations, data moves or backwards compatibility.

### Adding a StateUI component (stateui-components)
1. `components/<group>/<kebab>/` with `<kebab>.state.json`, `.view.html`, `.view.css`, `.controller.ts` and
   `.locale.{de,es,fr}.json`. The name is the camelCased folder; the tag is `ui-<folder>`.
2. `state.json` needs `summary`, a `category` (one of the nine) and 3–8 `purposes` unique across components (search
   depends on them). CSS uses theme tokens only. The controller default-exports one factory and imports no siblings.
3. Add it to `test/catalog.test.ts`, write `test/<group>/<name>.browser.test.ts` with `mountComponent`, add a README
   section and a CHANGELOG entry.
4. Give it an example in `stateui-mcp/showcase/examples` and regenerate the showcase seed
   (`npm run showcase:build -w @punyts/stateui-mcp` writes `stateui-components/seed`; its test fails when stale).
   stateui-components' `test/seeds.test.ts` requires every catalog component in the demo or showcase seed.

### Gotchas
- stateui-components' browser suite: keep `maxWorkers: 6` (more ran Chromium out of memory on Windows). Its scene3d
  tests silently skip unless stateui-3d's `dist/runtime-chunk` is built. Visual references are per platform
  (`*-chromium-win32.png`); refresh with `-- -u` and look at each image.
- stateui-3d's runtime chunk has a gzip size gate (`runtime-chunk/build.test.ts`) with about 5 KB left. `three` and
  `@types/three` move together.
- stateui-mcp pins its tool list (`test/expectedTools.ts`) and caps its instructions' size (`test/toolSet.test.ts`).
- Playwright, Vitest and Vite are pinned by root `overrides`.

## Environment
- Windows; Git Bash and PowerShell. No Python. Scripts are plain Node so they run in either shell.
- Docker Desktop may not be running: start it before `npm run db`, and wait for Postgres ("the database
  system is starting up" means retry).
- Postgres for development and tests: `npm run db` (pgvector, `127.0.0.1:5433`, user/password/db
  `magnetic`). DB tests use `PUNYTS_TEST_DATABASE_URL`, defaulting to that database; each test file gets its own
  schema, and without a database they fail rather than skip.
- Local secrets, such as `ANTHROPIC_API_KEY`, go in `.env` at the root (ignored).
- Local npm 11 can prune `package-lock.json` entries the image's npm 10 `npm ci` needs. After a dependency change check
  `git diff --stat package-lock.json`; a large deletion is pruning. Regenerate with npm 10
  (`npx npm@10 install --package-lock-only`) or keep the last lock that built plus the new entries.

## Design docs (`docs/design/`)
- One doc per feature, a spec of what is being built: `Status:`, the parts, interfaces, rules (`## Rules and
  Constraints`) and build order, in tables and short lists, a page or less, then `## As built` listing files and
  tests, written once when the work is finished. No quotes of the owner, no history of what was there before, no
  narrative or reasoning (owner, 2026-12-30). Milestones: Magnetic M1–M8 (M8 stages N1–N6), hosting H1–H4, Postgres
  P1–P7, statenet S1–S6.
- Write docs as the code is now, and update them with the code. Remove what describes removed code instead of marking
  it superseded; git keeps the history.
- Workspace commits for them read "Design and record <feature>; <what else changed>".

## Hosting and deploys
- Magnetic (statenet-server with `EDGE_PRODUCT` set to magnetic) runs on AWS in two regions: the stack `magnetic`
  (`infra/aws/magnetic.yml`, us-east-2: RDS Postgres, the core machine with the aggregate and core relay, an ALB over
  an Auto Scaling group of edges) and `magnetic-west` (`infra/aws/magnetic-west.yml`, us-west-2, VPC-peered). Ubuntu
  machines, no Docker; every process is a systemd unit over a release (`infra/aws/host/`). The secret key and database
  passwords are in Secrets Manager (us-east-2); LinkedIn, Anthropic, Stripe and VAPID parameters are in SSM Parameter
  Store in **us-east-1** (`/magnetic/*`); `/magnetic/release` (us-east-2) names the release edges start from.
  Design: `docs/design/magnetic-hosting-vms.md`.
- `node infra/aws/deploy.mjs` (after `aws sso login --profile magnetic`) builds the image from the working tree, so
  uncommitted changes ship (the tag ends in `-dirty`), takes the release out of it to the bytes bucket, migrates on the
  core and replaces the edges with an instance refresh per region. `infra/aws/stacks.mjs` makes and updates the stacks.
- Deploys, SSO sign-in, SSM values, Stripe, IAM changes and LinkedIn redirect URIs are the owner's: ask first.

## Commits
- A short imperative sentence, no prefix (`feat:`) or ticket tag, no trailing period; a plain-prose body when the why
  isn't obvious.
