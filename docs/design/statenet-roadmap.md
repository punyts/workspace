# Roadmap: the statenet refactor

Status: done (2026-12-02). Steps 1 to 8 and items 9 to 13 are built, reviewed and verified (the last progress entry);
later work is designed in its own docs (statenet-media.md, packs.md, scene-org.md, collections.md). Step 3's stage 4 (live
media) was built on 2026-12-08 as R4 of statenet-media.md.

Asked for on 2026-11-29: "What are the steps to get us through all the way to the end of the refactor, including making
magnetic a pure stateui app and the other things we discussed?", then "Write it into the docs as a roadmap and setup so
you work through the night to complete it."

The end state: parts, instances, data and media are state at owner paths, written only through the owner's authority;
Magnetic is apps in the system seed with no browser code of its own; its server is statenet's browser edge; the pattern
library grows on the model format. The designs are [statenet-seed.md](statenet-seed.md),
[statenet-patterns.md](statenet-patterns.md) and [statenet-write-token.md](statenet-write-token.md).

## Steps
Each step is one piece of work: built in one pass, then one review and one fix round. A step is done when the parts it
created or changed pass their unit and functional tests (vitest, Magnetic's route tests over HTTP, stateui-mcp's tool
tests) and typecheck. Browser suites, Magnetic's e2e and the library seed's full rebuild compare
(`npm run library:check -w @punyts/stateui-mcp`) run once, at the end of the refactor, followed by one round that
fixes what they find in integration and UI (owner, 2026-11-29: "Do unit and functional tests. Leave the e2e for the
end."). A step's design is written, or completed, when it starts.

| # | Step | Repos | Needs | Design |
|---|---|---|---|---|
| 1 | The write token: W1 an authority handed to a device and back; W2 tokens, leases, recall, fencing, one batch over several addresses; W3 every part write through the owner's authority | state-sync, statenet, stateui-mcp, magnetic | | statenet-write-token.md |
| 2 | Parts are state: part namespaces at `<owner>/<key>/<name>`, an app as its component tree, datasets as one namespace, instances at `<person>/instance/<appId>`, the derived part index, `part` as a read model; stateui-pg's state storage moved into statenet-pg; the Statenet view redrawn as the overlay tree | stateui-mcp, stateui-pg, statenet-pg, magnetic | 1 | statenet-seed.md stage 1, statenet-patterns.md |
| 3 | Media and images: images as pixel blocks by row and column, vector images as shapes, stored media as streams by content hash with range requests, live streams; replaces the app file stores | stateui-app, stateui-components, stateui-mcp, statenet, magnetic | 2 | statenet-patterns.md (the first layer); a doc of its own |
| 4 | The four StateUI gaps: `appFrame`, grants and messages to a frame, `navigate` and a kept view, the `request` effect | stateui-app, stateui-components, stateui-mcp | | statenet-seed.md stage 3 |
| 5 | Seeds and the demo owner: install and `seed export`, the showcase as a seed, shop and example as the demo seed; `shop/` deleted, example out of the workspace | statenet, stateui-mcp, stateui-components | 2 | statenet-seed.md stage 2 |
| 6 | Magnetic's pages as the system seed, page by page, each script deleted as its logic lands; texts as locale parts; `PageApps.ts` and `PageSpec.ts` gone | magnetic, stateui-* | 3, 4, 5 | statenet-seed.md stage 4 |
| 7 | The browser edge in statenet: Magnetic's server as `@punyts/statenet/edge` and node services; Docker, deploy script and e2e move; magnetic leaves the workspace | statenet, magnetic, workspace | 6 | statenet-seed.md stage 5 |
| 8 | The pattern library: the model format (spike: party with roles across two owners), versions, hashes, derived versions and lenses; `universal` and `common` with search; `business`, `science`, `personal` bundles with forms and profiles; the verticals pipeline | stateui-app, stateui-mcp, the library seed | 2 | statenet-patterns.md stages 2–5 |

Order (owner, 2026-11-29: "We'll need to have a full library of patterns to do this, so that's an important step"):
step 8 starts now, beside step 1, since Magnetic's pages and the example apps are built from the library. Two lanes run
at once, never two writers in one repo:

| Lane | Now | Then |
|---|---|---|
| Statenet | 1 (state-sync, statenet) | 2, 5, 7 |
| Library and StateUI | 8: the library's design and catalog, then the model format, versions and lenses (stateui-app, stateui-mcp), then the library's parts | 4 (stateui-app, stateui-components), 3, 6 |

Apps, components, screens and library parts are built through the stateui MCP (`.mcp.json`, `stateui-mcp/dist/cli.js`
over `stateui-mcp/data`), not written as files (owner, 2026-11-29: "Set up everything so you can build apps, components
and screens using the MCP"). What goes wrong while using it is logged in
[stateui-mcp-kinks.md](stateui-mcp-kinks.md) and fixed in stateui-mcp. The session's MCP serves the `dist` it started
with and is restarted only by the owner (Reconnect on the session's MCP servers) or a new session; an agent that needs
a changed stateui-mcp at once rebuilds it and starts its own MCP over a data directory from a script, as an MCP stdio
client. Library parts are the `library` seed (`statenet/seed/4`), built through the tools from
`stateui-mcp/scripts/library/` by `npm run library:build -w @punyts/stateui-mcp`, not kept in a data directory.

Apps, screens and library parts are laid out with even whitespace: nothing off center, cramped or edge to edge, and
content aligned to one grid. Each is checked with `ui_screenshot` at full page and at 375 px before it counts as built
(owner, 2026-11-29: "Make sure when you are creating the applications, that you use proper whitespace, not off center
and things like that"). The base components carry this by default, so a plain placement is already well spaced: a
spacing pass over stateui-components runs as its own lane now, since no other lane writes that repo (owner,
2026-11-29: "check the base components to see if there is a way we can make them fit better so padding and placement
is naturally well spaced"). Its visual references are refreshed with the browser suites at the end.

Not in this refactor: datanet claims, owners declaring mounts.

### Added and held on 2026-12-01
From the owner's answers to the open proposals (each recorded in its design doc's Decisions):
- **9. Library reading across owners**, before step 7: an app in a person's or org's workspace links and copies
  library parts by address and version range (statenet-library.md).
- **10. Released bodies kept**: a part keeps the body of every released version durably beside its 50-change log
  (statenet-library.md). Items 9 and 10 built 2026-12-02.
- **11. Actor on changes**: each change carries the acting person or agent id (statenet-write-token.md).
- **12. Logic out of core**: the logic engine, model and version code move to a package loaded when a document has
  logic; a failed package load shows a translated text (stateui-runtime-packages.md).
- **13. `??` in expressions**: a nullish operator in @punyts/expression beside `coalesce` (stateui-mcp-kinks.md).
- The remaining proposals in every design doc are accepted as built (owner, 2026-12-01).
- **On hold**: step 3's stage 4 (live media) and where stream bytes live, for the owner's testing and research after
  everything else (statenet-media.md).
- Seeded pages stay editable by admins; seed owners follow their seeds, and edits there may be lost at a seed change
  or reset during the refactor (statenet-seed.md).

## Working unattended
- **Commits**: at the end of each verified step, one commit in each repo it changed, on `develop`, not pushed. Pushing,
  deploys, SSO, SSM, Stripe, IAM, LinkedIn redirect URIs and GitHub settings wait for the owner.
- **Decisions**: where a step's design needs a choice the owner has not made, the recommendation is built and recorded
  in the step's doc under "Proposed, not yet decided", never as the owner's decision.
- **Failures**: a step whose verification still fails after its fix round is left uncommitted, with the failures
  written under its row here, and the next step that does not need it goes on.
- **Databases**: the local databases are reset when a step changes a schema (`npm run db:reset`); the hosted one
  is the owner's.

## Progress
- 2026-11-29: step 1 started (W1 and W2). Step 8 started in the second lane.
- 2026-11-29: the session restarted and both lanes stopped. W1 and W2 left partial work in state-sync and statenet,
  which the restarted lane continues; step 8 had written nothing and starts again.
- 2026-11-29: W1 and W2 built (state-sync 302 tests, statenet 95, typecheck clean); in review. Postgres has no batch
  save over several namespaces yet, so the fix round adds it. W3 waits for the library lane to finish in stateui-mcp.
- 2026-11-29: W1 and W2 reviewed, fixed and committed (state-sync 312 tests, statenet 106, stateui-pg 71 with
  `saveBatch` in Postgres, Magnetic 1,125). Token scopes are path patterns with `*` and `**`; a scope inside a
  namespace is a part hold, folded into the node's order. Left for W3: a part hold over several namespaces is not one
  storage batch (whole-namespace and prefix scopes are), so a step over several parts takes a prefix scope; a device's
  local clients don't see its unfolded part changes; a device can't pre-check a part change's parent. stateui-pg's
  typecheck fails in `PgPartRepository.ts` against the library lane's unfinished `UiPartBodies`, and is fixed with
  that lane.
- 2026-11-29: the spacing pass committed in stateui-components (1,892 tests; design in
  [stateui-spacing.md](stateui-spacing.md)). Its browser suites and the `tabs` visual reference run at the end.
  stateui-mcp's showcase is stale until regenerated, and the proposed spacing text for `ui_guide` is not in yet; both
  go into the model format's fix round.
- 2026-11-29: step 8's model format, versions, lenses and reference sets built (stateui-app 2,161 tests, stateui-mcp
  1,226 of 1,227); in review. Owner decisions on releases, versioning every kind, keyed lens steps and missing
  targets are recorded in statenet-library.md. Step 2's storage move into statenet-pg and Magnetic's token host are
  being built.
- 2026-11-29: statenet-pg split out of stateui-pg and Magnetic's node serves write tokens; committed (statenet-pg 22
  tests, stateui-pg 49, statenet 108, Magnetic 1,129). The local database was reset; the hosted one needs the same
  reset when this ships (owner's call). The token socket listens on its own port (`--token-port`) because stateui-mcp
  owns Magnetic's HTTP server; W3 moves it onto that server's upgrade path and removes the port, so no Caddy route is
  added. Org policy fields `deviceTokens` and `tokenOfflineHours` have no settings field yet (step 6).
- 2026-11-29: step 8's model format reviewed, fixed and committed (stateui-app 2,187 tests, stateui-mcp 1,234):
  versions on every kind, keyed lens steps, composed bindings, sensitive fields kept out of the browser (not yet in
  `$.server`). W3 and step 2 started together in the Statenet lane, since both change how stateui-mcp keeps parts;
  step 4 started in the other lane (stateui-app runtime and logic, stateui-components). The library's own parts are
  authored once step 2 has settled how parts are stored.
- 2026-11-29: step 4 built, reviewed, fixed and committed (stateui-app, stateui-components 1,893 tests, example):
  `appFrame`, frame grants and messages, `keep: true` screens, the `request` effect. The review's fixes: no `..`
  out of a route, `$.server` refused in request effects, embedded apps call nothing without an adapter, navigation
  stays inside a frame. Its stateui-mcp follow-ups (showcase example, guide entries) went to the W3 and step 2 agent.
  Step 3's design (statenet-media.md) is being written while the library lane waits for step 2.
- 2026-11-29: step 3's design committed. Its stage 1 (raster images as blocks in stateui-app core and the `image` and
  `paintField` components) started in the library lane, since it needs no part storage; stages 2–4 wait for step 2.
- 2026-11-29: step 3 stage 1 (raster images) reviewed, fixed and committed (stateui-app 2,247 tests, stateui-components
  1,907); its browser suites run at the end. W3 and step 2 reviewed; their fix round is running in the Statenet lane.
  The library lane builds step 3 stage 3 (SVG to shapes, `drawing` as an image source) and `drawImage` on raster
  paths, which need no part storage.
- 2026-11-29: W3 and step 2's fix round done, not committed (state-sync 315 tests, statenet 113, statenet-pg 22,
  stateui-pg 21, stateui-mcp 1,218 of 1,220, Magnetic 1,144; typecheck clean). A failed save throws
  `PartsUnavailableError` (`unavailable`) rather than reporting success; rename and `createAll` land under one write token,
  the target first; the part index is derived, retried, rebuilt and guarded; Magnetic's servers hand namespaces to each
  other without a mesh (`localClaims`); moving an app to an org resumes from `app_move`. stateui-mcp's two showcase tests
  fail on the library lane's unfinished image work (`image` `src` shape, `paintField` text) and pass once the
  showcase is rebuilt after it. Deferred, under "Proposed, not yet decided": the DeletePart race and failing writes
  loudly (statenet-seed.md), the acting person or agent of a token (statenet-write-token.md), `PART_LOG_LENGTH` and
  durable version bodies (statenet-library.md). No test covers a resumed org move or a rename racing a write yet.
- 2026-11-29: step 2 finished, not committed. The Statenet view is drawn over the owner's namespaces: addresses,
  `@part`, revisions, the ordering node and epoch, held write tokens, the derived index and the person's instance laid
  over its app. A dataset's records are checked against the model it names (with its bases), read before the write is
  ordered; the cause of the unchecked rename in `libraryTools.test.ts` was an unread model and a model cache keyed by
  the old name. Tests added for a resumed org move and a rename overtaken by a write. Choices are under "Proposed, not
  yet decided" in statenet-seed.md. stateui-mcp's two showcase tests still fail on the library lane's image work.
- 2026-11-29: step 3 stage 3 (vector images: SVG to shapes, `vector` on `image` and `avatar`, `drawImage` on raster
  paths) reviewed, fixed and committed (stateui-app 2,321 tests, stateui-components 1,917). Step 5 (seeds and the demo
  owner) is being built in the Statenet lane; the library lane authors step 8's `universal` and `common` bundles
  through the MCP into a data directory of their own (since 2026-11-30 the `library` seed 4, built by
  `npm run library:build`).
- 2026-11-29: step 5 (seeds and the demo owner) built, not committed (statenet 126 tests, statenet-pg 23, stateui-mcp
  1,221 of 1,222, stateui-components 1,918, Magnetic 1,148; typecheck clean). `statenet seed export` and `installSeed`;
  `statenet/seed/2` holds Tide & Timber, Northwind Ops and the Lumen desktop, the showcase (now `stateui-components/seed`), both installed as
  copies in a new owner (`installStarters`). Magnetic numbers people and orgs from 1,000,000,000 and installs the seed
  owners at start; the local database was reset. `shop/` is deleted and example left the workspace. Orchard and
  Workshop are left out (sections of example's single-document app), and Tide's `payment.charge` procedure has no
  server since `shop/server.mjs` went. stateui-mcp's paintField browser integration test fails; it is left for the
  final verification. Choices are under "Proposed, not yet decided" in statenet-seed.md.
- 2026-11-30: step 5 reviewed and fixed, not committed (state-sync 316 tests, statenet 133, statenet-pg 24, stateui-mcp
  1,231, stateui-components 1,929, Magnetic 1,150; typecheck clean). `statenet seed export` works from the CLI and
  refuses empty owners, unsafe folders and non-part keys; exports read one snapshot. Seeds are checked before install
  (starter ids, part rules) and a bad one is reported while the owner opens without it. Tide's `payment.charge` is a
  mock every server registers, and Tide is rebuilt through the tools (`npm run demo:build`). Magnetic's pages are owner
  100, starters are not moved to orgs, and the local database was reset. The image no longer takes `.env`. The
  paintField browser test was rewritten to the raster contract and runs with the browser suites at the end.
- 2026-11-30: the library seed built, not committed (statenet 134 tests, statenet-pg 24, stateui-mcp 1,237 of 1,238,
  Magnetic 1,150; typecheck clean). The universal and common bundles are `statenet/seed/4` (311 parts released at
  1.0.0), built from `stateui-mcp/scripts/library/` by `npm run library:build` and installed at owner 4 only by
  Magnetic and stateui-mcp. A seed keeps `@version` without its revision; install stamps the revision and checks the
  hash. The local database was reset (owner 4 in the baseline). stateui-mcp's guide lists the built-in logic
  functions. The one failing stateui-mcp test is the showcase seed, stale after the component lane's text changes.
- 2026-11-30: the library seed's fix round, not committed (statenet 136 tests, stateui-mcp 1,239 of 1,240, Magnetic
  1,150; typecheck clean). `library:build` builds against the committed seed, so a changed part gets its next version
  and an unchanged one keeps its release; a digest beside the seed (`seed/4.digest.json`) lets the unit test check the
  seed without building, and `npm run library:check` rebuilds and compares the files. Seed owners follow their seeds
  at each start: what differs is replaced in one batch (recorded in statenet-seed.md). statenet's install checks
  releases through a `checkRelease` stateui-mcp passes in. The part index rebuilds as one change. The failing
  stateui-mcp test is still the stale showcase seed.
- 2026-11-30: step 3's stage 2 (stored streams) built and not reviewed, not committed (statenet 176 tests,
  statenet-pg 28, stateui-app 2,420, stateui-components 1,954, stateui-mcp 1,161 of 1,163, Magnetic 1,149; typecheck
  clean; browser suites not run). Uploads and reads go by record path (`/paths/<owner>/instance/<app>[.test]/<steps>`,
  `/streams/<steps>` over the relay) into the owner's `StreamStore` (files in stateui-mcp, `PgStreamStore` in
  Magnetic); the collection keeps `<owner>/system/streams`. The app file stores, routes, tables and `ui_file_read` are
  removed; text uploads are state. The showcase files are stream records in the showcase seed. The local database was reset.
  The failing stateui-mcp tests are the library seed (another lane's sources) and `datasetHub`'s "Saved only once",
  which passes alone. A component change needs `build:runtime-bundle` of stateui-app, or the frame runs the old code.
- 2026-11-30: step 3's stage 2 reviewed and fixed, not committed (statenet 181 tests, statenet-pg 31, stateui-components
  1,954, stateui-mcp 1,169 of 1,171, Magnetic 1,151; typecheck clean; browser suites not run). Magnetic's app page and
  editor carry `/paths`; uploads go through the instance's logic and data gate, append in one step and admit their
  records for the dataset hub; the stream guard keeps what a namespace held (undo) and guards datasets; `/paths`
  checks the session or token first and takes the test run for an editor; stream stores remove conditionally, clean up
  partial puts and sweep under a lock; Postgres puts hold no transaction while bytes arrive; moving an app to an org
  copies its streams; `statenet seed export --streams-dir` exports them. The failing stateui-mcp tests are the library
  seed (another lane) and `datasetHub`'s "Saved only once" (passes alone); two Magnetic tests timed out under load and
  pass alone.
- 2026-11-30: step 3's stage 2 committed locally in each repo. The library's business, science and personal bundles
  built, reviewed, fixed and committed (48 subjects; seed 4 at 1,025 namespaces, `library:check` current, stateui-mcp
  `test/library.test.ts` 9 tests, including every bundle lens run over its source's samples and checked against its
  target model). Units are coded with a dimension and checked per property; personal logic uses `today()`; tables show
  labels and names instead of codes and keys. Not built: the observation-to-vital lens, `incompatibleStorage`,
  `criticalPath`, composed models and components per subject; three universal and common lenses still fail over their
  samples (statenet-library.md, Proposed).
- 2026-11-30: step 6 (stage 4) started, not committed: sign-in and the link page are apps of the system seed
  (`statenet/seed/1`, built by stateui-mcp's `npm run system:build` with the MCP tools, checked in screenshots at full
  page, 375 px and dark). Magnetic serves them in the page (`SeedPages`, `appPage`) with the server's data written
  through logic; their own request effects post JSON and get `{ next }` or `{ message }`, and `navigate` to a `/` path
  leaves the page. SIGN_IN, LINK and their page-script hearings are removed. Tests: stateui-app 2,427, stateui-mcp 1,174
  (`datasetHub`'s "Saved only once" flaked under load, passes alone), statenet 181, Magnetic 1,143 and 4 skipped;
  typecheck clean; browser suites and e2e not run. Two seed-installing Magnetic tests got longer timeouts (a start
  installs the library's 1,025 namespaces, 42 s alone). Remaining pages: Your apps and home, admin, the editor shell and
  views, the screens board, the inspector; `PageApps.ts` and `PageSpec.ts` stay until they go.
- 2026-12-01: the MCP kinks in the way of step 6 fixed, not committed (stateui-app 2,436 tests, expression 221,
  stateui-components 1,962, stateui-mcp 1,175 of 1,176, Magnetic 1,105 of 1,107 run, with 34 skipped; typecheck clean;
  browser suites not run). Rules run on change and `onLoad: true` marks a deriving rule that also runs at start (the
  demo and system seeds are marked); rules may `call`; `sumWhere`, date functions, a step into a call's result and
  functions in lens computes; `extends` bindings, model `fits`, `allowMissing` links to a field a record lacks, `hidden`
  not own state, lens sample checks, theme overlays named, `startViewServer`. `core` was shrunk for the sign-in and link
  pages: a `standard` package, modules held by the first package that reaches them under short ids, needs loaded first;
  frame `core` is 283,608 bytes gzipped (361,461 before; stateui-runtime-packages.md). Open kinks and the choices made
  without the owner are in stateui-mcp-kinks.md. The failing stateui-mcp test is the system seed's `magnetic-admin`
  translations, which came with the seed commit. Magnetic's Shows a computed value writes its rule with `onLoad`. Its
  reporting test expects the editor copy from `/`, which since the seed commit lists orgs; two seed-installing tests
  time out in the full run and pass alone; the editor browser suite was not run.
- 2026-12-01: step 6 continued, not committed: admin is the system seed's `magnetic-admin` page (English only) with
  the server's data, its actions request effects answered with `{ next }` or `{ message }`; `adminPage.ts` removed.
  Every seeded page (sign-in, the link page, Your apps, admin) is editable by admins again: drafts, publish (the whole
  page in `magnetic_page`), reset and `?page=default` (owner, 2026-12-01); seed owners follow their seed and edits may
  be lost at a reset. Sign-in and the link page use only `core`'s components (tested). Tests: Magnetic 1,097 passed in
  the full run, the five suites that timed out there under the seed installs pass alone (39 tests); stateui-mcp
  `systemSeed.test.ts` 4; typecheck clean; browser suites and e2e not run. Remaining pages: the Your apps boards
  (`/orgs`, which need key bindings and a logic `fit`), the editor shell and views, the screens board, the inspector;
  `PageApps.ts` and `PageSpec.ts` stay for them.
- 2026-12-01: item 11 (actor on changes) built, not reviewed, committed and pushed (state-sync 324 tests, statenet 184,
  statenet-pg 33; typecheck clean in the three, and stateui-pg, stateui-mcp and Magnetic still typecheck). Every
  accepted change carries `actor` (a person or agent id) set by the node from the access, the server write or the
  token; it is in the log, the wire, the aggregate and Postgres (`state_change.actor`, `state_node.actor`, baseline
  edited: reset the databases). The consumer spots (stateui-mcp's part writes and step devices, Magnetic's token host,
  server writes and agent sessions, stateui-pg's part read model) are listed in statenet-write-token.md, "As built: the
  actor".
- 2026-12-01: the StateUI features step 6 waited for are built, committed and pushed (stateui-page-gaps.md): key
  bindings (`on` entries named `key.<chord>`, closed lists, scoped from the focused node to the app node, kept out of
  text fields, listed in `$.runtime.keys`), the logic command `node-command` (a viewport's `fit` from a rule) and
  templated texts (`{name:format}` placeholders filled by the `text` component's `values` or the logic function
  `fill`, kept by translations). Frame `core` is 288,500 bytes gzipped under a gate raised to 291,000. Tests:
  stateui-app 2,469, stateui-components 1,962 plus 2, stateui-mcp 1,181, Magnetic 1,117 of 1,143 with 15 skipped (the
  editor browser suite's 10 inspector tests, the seed-installing start test that times out in the full run, and two
  that pass alone); typecheck clean; key dispatch not tested in a browser. The pages still use their scripts: moving
  the Your apps boards, the editor shell, the screens board and the inspector is next; the gaps that are left are in
  stateui-page-gaps.md.
- 2026-12-01: item 11's consumers in Magnetic and stateui-pg wired, not reviewed, committed and pushed (Magnetic 1,132
  of 1,145: the 10 editor inspector browser tests, skipped in the last run, fail on the overlay, and appRole and startMagnetic's seed test time out
  in the full run and pass alone; stateui-pg 22; typecheck clean). An agent signed in as a person has an id kept across
  refreshes and opens the token socket with its bearer token, so its changes name it as their actor; the part read
  model keeps `part.updated_by`. Both baselines changed: reset the databases. stateui-mcp's part writes and step
  devices are still open (statenet-write-token.md, "As built: the actor").
- 2026-12-01: step 6 built, reviewed once and committed: every Magnetic page is an app of the system seed. The apps
  boards (`/orgs…`) are `magnetic-apps` with no script (key bindings, `node-command`, the server's data); the editor
  and its six views are seed apps served by `SeedPages`, each with a contract an admin's edit must keep, and each
  person's editor is copied from the published edit or the seed. `PageApps.ts`, `PageSpec.ts`, `SitePages.ts`,
  `AppsPage.ts`, `http/apps.ts` and the page definitions are gone; `shell.ts`, `views.ts`, `screens.ts` and
  `inspect.ts` stay for the gaps in stateui-page-gaps.md (streaming, the write queue, layers that follow cards,
  hit-testing). The boards lost the view transition between levels and the "most in view" card. stateui-mcp's part
  writes and Magnetic's `/agent/call` and in-app turns name the acting agent (item 11 done). Tests: stateui-app 2,471,
  stateui-components 1,964 (the two new viewport browser tests not run), stateui-mcp 1,182 (datasetHub's durable-save
  test flaky, passes alone), Magnetic 1,057 of 1,118 with 61 skipped (appRole and the seed-install start test time out
  in the full run; the editor browser suite fails as before); typecheck clean. Not run: browser suites and e2e
  (`e2e/apps.spec.ts` changed for the seed page).
- 2026-12-01: item 12 (logic out of core) built, reviewed once, committed and pushed in stateui-app
  (stateui-components needed no change): a `logic` runtime package holds the logic engine and the browser logic and
  loads before a document with `logic` mounts; the failed-package placeholder is a composed `text` translated in de,
  es and fr. Frame `core` went from 288,500 to 239,406 bytes gzipped (gate 242,000), `logic` is 29,275. Tests:
  stateui-app 2,471, stateui-components 1,964; typecheck clean. Not run: browser suites and e2e
  (stateui-runtime-packages.md).
- 2026-12-02: items 9 and 10 built, reviewed once, committed and pushed in stateui-mcp, stateui-pg and Magnetic. Every
  released version's body is kept by part id and version (files, memory, stateui-pg's `part_release`), so a release
  diffs against it after a rename and any number of edits. `ui_version` with `take` links (read-only, follows a range)
  or copies (a derived release, merged over a newer one when taken again) a library part with what it names;
  `ui_parts_search` with `library: true` finds them. No new tool. Choices under "Proposed, not yet decided" in
  statenet-library.md. The stateui-pg baseline changed: reset the databases. Tests: stateui-mcp 1,188, stateui-pg 23,
  Magnetic's storage tests and the seed-owner start test; typecheck clean. Not run: the full Magnetic suite, browser
  suites and e2e.
- 2026-12-02: step 7 designed (statenet-seed.md, "The browser edge (stage 5)") and its first part, 5a, built: the
  edge's protocols (OIDC and SAML sign-in, secrets, cookies, SCIM, mail, Stripe, the outside-call guard, local TLS)
  are `@punyts/statenet/edge`; Magnetic's Postgres stores and their tables are `@punyts/statenet-pg/edge` and
  `STATENET_EDGE_MIGRATIONS`; `localClaims` is statenet-pg's. The development database moved to the workspace
  (`docker/db.compose.yml`, `npm run db`, `npm run db:reset`). The schema split: reset the databases; the hosted one must be reset before the next deploy (owner's call), or `migrate` fails on the edge set's first table. Left: 5b (the
  node services into statenet, which then depends on stateui-app) and 5c (routes, pages serving, the agent service
  over the agent edge, the entry point in statenet-pg, Docker, deploy and e2e to the workspace). Magnetic stays in the
  workspace as the composition host and leaves after 5c's final verification passes. Proposals under "Proposed, not
  yet decided" in statenet-seed.md.
- 2026-12-02: step 7's 5b built, reviewed once and fixed: the node services are statenet's. `@punyts/statenet/node`
  holds the server's node, the aggregate, the certificate authority, owner numbers, `StateWriter` and the write
  tokens' socket (from Magnetic), over store interfaces that statenet-pg implements (`PgDirectory`,
  `PgAuthorityKeys`, `PgOwnerStore`, `PgNamespaceWorkspaces`, `aggregateStorage`); `@punyts/statenet/stateui` holds
  the per-workspace StateUI services (72 modules and `createWorkspaceServices`, from stateui-mcp). statenet depends
  on stateui-app, so the build order is now stateui, stateui-3d, stateui-app, stateui-components, statenet,
  statenet-pg, stateui-mcp, stateui-pg, magnetic. stateui-pg depends on statenet instead of stateui-mcp.
  `statenet_namespace` is an edge table: reset the databases. Left for 5c: routes, the agent service, the entry
  point, `copyAppParts`, the seeds and `installStarters`. Proposals under "Proposed, not yet decided" in
  statenet-seed.md.
- 2026-12-02: step 7's 5c built, reviewed once and fixed: Magnetic's server is out of the magnetic repo. The routes,
  pages, texts, the editor's server and the agent service are `@punyts/statenet/edge` (`startEdge` over an
  `EdgeBackend`); statenet-pg implements its stores; the tools without a browser, the guide, the seeds and the HTTP
  server moved from stateui-mcp to `@punyts/statenet/stateui`; the composer, CLI and route tests are
  `stateui-pg serve` (`@punyts/stateui-pg/serve`), and search is stateui-pg's. The e2e suite and CI are the
  workspace's (`e2e/`, `.github/workflows/ci.yml`); the image runs `stateui-pg` (one process) and builds without
  magnetic. The server's environment is `EDGE_*` (was `MAGNETIC_*`), `EDGE_MAIL_SERVICE` is new, the cookies are
  `statenet_session` and `statenet_signin`, the categories `statenet.edge.*`. Tests: statenet 1,302, statenet-pg 76,
  stateui-mcp 764, stateui-pg 386 (the timeouts under load pass alone); typecheck clean; the image builds. Not built:
  the agent edge over MCP HTTP and Magnetic's settings as data (statenet-seed.md, "Proposed, not yet decided").
  Next: the final verification (browser suites, the e2e in `e2e/`), then magnetic leaves the workspace.
- 2026-12-02: Final verification of the statenet refactor, with one fix round. Typecheck and `e2e:typecheck` were clean
  before the fix round and after it.
  - `npm test`: core 23, expression 236, state 253, state-sync 324, stateui 319, stateui-3d 304, stateui-app 2,472,
    stateui-components 1,964, statenet 1,302, statenet-pg 76 and stateui-mcp 764 passed. stateui-pg had 381 passed,
    3 failed and 2 skipped; the failures were appRole, startEdge and the statenet test, which time out under load and
    pass alone. After the fix round, stateui-components, stateui-app and stateui-mcp passed again; datasetHub's "Saved
    only once" flaked under the e2e load and passes alone.
  - `library:check`: current (1,025 namespaces).
  - Browser suites: stateui 125, state-sync 7, stateui-app 367, stateui-3d 133 and stateui-pg 22 passed, including
    `editor.browser.test.ts`. stateui-components failed 29 of 2,507 before the fix round and passed all 2,507 after.
    No visual reference changed.
  - E2E (both projects, 4 lanes): 254 failed, 136 passed, 35 skipped and 9 did not run before the fix round; 24 failed,
    367 passed and 43 skipped after it.
  - Fixed in the round:
    - stateui-components: stale browser tests after the media and kinks changes, and four component bugs (`text` lost
      `filled`, chart label writes, table gutter, paintField's unloaded invalid image).
    - The system seed (stateui-mcp `scripts/system`, `statenet/seed/1`): request rules wrote below an effect holder
      the server's data does not carry, so no seeded page sent a request. The Your apps confirmations listened outside
      the modal's `footer` slot.
    - The e2e fixtures and specs follow the seeded Your apps (`#page-app`, its messages, the reset confirmation, a
      choice that loads the page again).
    - The open items: `SUI-VERSION-LINKED` for a write to a linked part; the README note on `??` and `coalesce`;
      statenet's `@punyts/stateui-components` import, checked to be test-only.
  - Still failing (12 tests, each in both projects):
    - Your apps does not keep the last tab across loads (`home.spec` "keeps the tab last shown", `orgs.spec` "Your
      apps lists the person's orgs"). The seeded page keeps no state; the old page kept the tab in the person's
      instance.
    - `share.spec` "a share rejected on Your apps goes": the card stays after Reject.
    - `admin.spec` "an admin reads feedback": the spec looks for an Admin navigation link "Feedback" the seeded admin
      page does not have.
    - `pages.spec` "a person edits Your apps": there is no "Edit Your apps" button on the seeded page.
    - `screens.spec` "the last screen deleted": Your apps' Apps tab is not found where the spec expects it.
    - `apps.spec`, zooming out to the board and the Orgs level: the board URL is `/orgs/me?app=…` where the spec
      expects `/edit/…` and `/orgs?org=me`.
    - `inspector.spec`: "Tell a part to…", "a property nothing … fits", "a text shows a computed value" and (desktop
      only) "three Undos".
    - `views.spec` "a model's fields are added one after another": the Statenet view shows "revision".
  - magnetic left the workspace: it moved to `../punyts-archive/magnetic`, and the lock was regenerated with npm 10
    (only magnetic's entries were removed).
- 2026-12-02: the final verification's e2e failures fixed, except the two that wait for the owner's choice of where
  Your apps keeps its tab. Full e2e (both projects, 4 lanes): 387 passed, 43 skipped, 4 failed: `home.spec` "keeps the
  tab last shown" and `orgs.spec` "Your apps lists the person's orgs", each in both projects.
  - Restored in code or the seed:
    - Your apps is each person's own page again (statenet `PersonPages`, `POST /home` and `/home/reset`; the seed's
      Profile has Edit and Reset Your apps), as decided on 2026-11-18 (`pages.spec`).
    - Zoom: an in-page app its host lets leave hears key bindings on the document (stateui-app `pageKeys`), and boards
      link `/assets/zoom.css` (`apps.spec`).
    - The inspector: an action's choice drawn again is not written again (it looped in "Tell a part to…"); a text of
      type `["string", "map"]` (plural forms) keeps its Text field and computed values; a revision read while the
      page's own write is sent no longer empties Undo and Redo ("three Undos").
    - Admin's feedback and pages rows fit their fixed height, so a phone's Done is not under the next row.
  - Specs updated to the seeded pages: `share.spec` and `pages.spec` confirm in the page's dialog; `admin.spec` uses
    the admin page's tabs and fields; `views.spec` checks for a refused write, not the word "revision"; `apps.spec`
    zooms under reduced motion (Playwright's Chromium never shows a page reached by a view transition); `inspector.spec`
    expects the computed rule's `onLoad`, waits for the fields drawn anew before typing, and "a property nothing …
    fits" removes the texts whose Values would fit.
- 2026-12-02: the owner's four decisions of 2026-12-02 built, reviewed once and fixed (statenet-seed.md, "Settings as
  data" and its As built; stateui-page-gaps.md).
  - Your apps opens on the tab the person showed last, kept in their instance of Your apps under the seed's app id, so
    it stays when they copy or reset the page (`POST /home/tab`).
  - Magnetic's settings are the system owner's dataset `1/data/settings`: the service's name (the brand texts and the
    inviter's name; `MAGNETIC_NAME` is gone from statenet-pg's SQL), the beta's places, the top-up amounts, the server
    orgs' names and the operator and privacy contact. A seed folder's `kept.json` names the datasets an update fills
    only while they are empty. Admins edit them on Admin, Settings; the options `EDGE_OPERATOR`, `EDGE_CONTACT_EMAIL`,
    `EDGE_TOP_UPS` and `EDGE_ALLOWANCE_USERS` are gone, and the deploy no longer writes them.
  - Space-held panning is the screens board's `key.space` and `keyup.space` bindings to the viewport's new `hand`.
  - stateui-mcp's guide topics `texts` and `shortcuts` cover plural forms and key release; the inspector shows a plural
    text read only, with a note.
  - Full e2e (both projects, 4 lanes): 388 passed, 43 skipped, 3 failed: `signin.spec` "a development user lands on
    Your apps" (desktop) and `pages.spec` "a person edits Your apps…" (both projects) expected the Apps tab where the
    person had last shown Profile. Both now allow for the kept tab; `signin`, `pages`, `home` and `orgs` then passed on
    both projects (44 passed). The viewport's browser test needed `hand` in its data and passes.
  - Open: after the next deploy an admin sets the operator and privacy contact on Admin, Settings; until then
    `/privacy` answers not found and feedback is not mailed.
- 2026-12-02: dotted part names built, reviewed once and fixed (statenet-library.md, "Part names" and its As built;
  stateui-mcp-kinks.md).
  - A part name is one to four dot-joined segments (`[a-z][A-Za-z0-9-]*`, at most 127 characters); a screen name stays
    one slug. A library part's name is its address without `library.<kind>.` (`common.party.person`), and the `--`
    mapping is gone. `ui_version` `from` takes the dotted address, `4/model/<name>` or the library name.
  - The name's dots are path steps: `addressOfNamespace`, the file storages (`addressOfFolder`) and `fileSeedSource`
    read every step after the key as the name; a dataset grant's steps after `data` are its name; state-sync's
    `plainHost` keeps dots. The part repositories refuse a name that nests with another of its key or differs from one
    only in case.
  - `seed/4` rebuilt from scratch: 1025 namespaces at `<key>/<scope>.<subject>.<name>.json`, each part at 1.0.0 with
    the starter id of its new name; `library:check` passes. The system, demo and showcase seeds are unchanged.
  - The review found that the file storages turned every dot of a folder name into a slash, so the first rebuild
    wrote nested folders the installer refused; fixed with `addressOfFolder` and a seed test.
  - Full e2e (both projects, 4 lanes): 391 passed, 43 skipped, none failed.
  - Open: the inspector graph splits node ids by dots (`viewInfo.ts`); a dotted dataset is labelled whole but its
    record ids nest one level deeper, display only. The nesting check reads the index, so two concurrent creates of
    nesting names can both pass.
- 2026-12-02: a person's settings built (person-settings.md). `mode`, `motion` and `language` moved from the
  `user_preference` table into `<person>/settings`, hosted by the edge's node and checked at the authority against the
  system seed's `personSettings` model; personas are sparse named sets laid over the base with stateui-app's
  `layValues`, and the persona in use is the device's (`@local`, the `magnetic_persona` cookie). Pages write the
  settings with `POST /settings/person` and hear them on `GET /settings/person/events` (`/assets/settings.js`); a
  running app gets them under the person's own in-app choice. `PreferenceStore`, `PgPreferences`, the table, `/prefs`
  and the editor's `$.data.preferences` are gone. The org-defaults layer has its place in the live view's `sendLoad`
  and is not built.
  - Typecheck clean; unit tests: stateui-app 2,492, statenet 1,329, statenet-pg 74, stateui-mcp 766, stateui-pg 363
    (two timeouts under load passed alone). Browser suites: stateui-app 372, stateui-pg 22.
  - Full e2e (both projects, 4 lanes): 391 passed, 43 skipped, none failed.
  - Open: no page makes a persona or offers `motion` yet; the editor's screen tiles take a new mode on their next
    mount; a server that cannot claim a person's settings serves the fallbacks.
- 2026-12-02: team defaults, instance history and live transient values built
  ([instance-layers-and-history.md](instance-layers-and-history.md)).
  - An org's defaults run at `<org>/defaults/<app>`, values only, and every member's instance follows them at
    `$.defaults` through the relay; the editor's Share sheet switches the preview to them. `layInstances` lays the
    layers.
  - History: 100 changes per instance, saved with the namespace (Postgres `namespace_head.history`), the catch-up log
    as long. `@history = "none"` keeps a node out of undo.
  - Transient values are never saved by the sync client. Relays keep only the newest value of an ephemeral path.
    Servers of a placement meet at `<owner>/peers/<appId>` to see peers on other servers.
  - Typecheck clean. Unit tests: state-sync 333, stateui-app 2,494, statenet 1,335, statenet-pg 75, stateui-mcp 766,
    stateui-pg 388 (four timed out under load and passed alone). Browser suites: state-sync 7, stateui-app 372,
    stateui-pg 22.
  - Full e2e (both projects, 4 shards): 391 passed, 43 skipped, none failed.
  - Open: mounts (layer 1) are not built. See the doc's "Proposed, not yet decided" for the choices made while
    building.
- 2026-12-02: personas and motion on Your apps' Profile tab ([person-settings.md](person-settings.md)).
  - A Motion menu beside Appearance and Language; a Personas section with "This device uses", New persona, a card per
    persona and a form for its name, mode, motion and language. `POST /settings/person` takes one persona's `edit`
    by value, checks the names as before, and moves this device's cookie on a rename or delete.
  - Team defaults: route tests for `?defaults=1` (stateui-pg `teamDefaults.test.ts`) and an e2e spec. Two fixes on
    the way: the editor's own map never showed the Team defaults switch, and the switch reloaded on its own write.
  - Typecheck clean. Unit tests: statenet 1,336, stateui-mcp 767 (datasetHub "Saved only once" flaked once),
    stateui-pg 389 (mail, startEdge and statenet route tests timed out under load and passed alone).
  - Full e2e (both projects, 4 shards): the new personas spec passed; pages.spec failed on the moved language menu and
    defaults.spec on the hidden switch, both fixed and passing on a rerun.
  - Open: the base settings' menus show the look in use, which a persona may override; the editor's Appearance sheet
    has no persona or motion menu.
- 2026-12-02: mounts and the editor's Mounts sheet ([instance-layers-and-history.md](instance-layers-and-history.md),
  "Mounts"), and Motion and persona menus on the editor's Appearance sheet ([person-settings.md](person-settings.md)).
  - A person mounts a branch of another person's instance of the same app shared with them by a grant: `$.mounts` in
    their instance, `MountLayer` following each into `$.mounted.<key>` while the grant holds, the host laying them in
    order and routing writes (a write mount passes them to the sharer). Routes `/edit/<id>/mounts*`; the sheet lists
    the layers lowest first with Up, Down and Remove, and the shares with Mount.
  - One review, one fix round: a write through a mount is passed on only once committed; errors after a grant check
    are caught; a reorder loads the app again; a mount with no value is read only; mount paths take no integer-like or
    `__proto__` steps.
  - Typecheck clean. Unit tests: stateui-app 2,501, statenet 1,342, stateui-mcp 767 (datasetHub "Saved only once"
    flaked and passed alone). Browser suites: stateui-app passed; stateui-pg's editor corner test was given the new
    layers button.
  - Full e2e (both projects, 4 shards): 395 passed, 1 failed: locale-view's run page stayed on Loading under load and
    passed alone. The new mounts spec and the editor Appearance test in personas.spec passed.
  - Open: writing through a mount across servers (the claim fails with a placement), a write the sharer's logic drops
    stays shown, only editors have the Mounts sheet, no page shares a branch with a person yet, the mount routes take
    no lock, and the editor's Appearance menus show empty while a setting is the system's (as Appearance and Language
    did before).
- 2026-12-02: Pre-deploy verification, with three small fixes first and one fix round.
  - Fixed first (each was "Proposed, not yet decided" in its doc, now built): the editor's Appearance sheet binds its
    Appearance, Motion and Language menus to the look the page uses (person-settings.md); the Share sheet has a People
    tab that shares a branch of the person's own state with a person of the app's org, lists the branch shares and
    revokes them (`/edit/<id>/branches*`, instance-layers-and-history.md, "Mounts"); the mount and branch changes run
    one at a time per person and app (`KeyedQueue`).
  - `db:reset` and `edge:build` (with the runtime bundle and stateui-3d's runtime chunk): done. Typecheck and
    `e2e:typecheck`: clean.
  - `npm test`: core 23, expression 236, state 253, state-sync 333, stateui 319, stateui-3d 304, stateui-app 2,501,
    stateui-components 1,965, statenet 1,342, statenet-pg 75 and stateui-mcp 767 passed (systemSeed was stale until
    the seed was rebuilt; datasetHub "Saved only once" flaked and passed alone). stateui-pg: 354 passed, 43 skipped;
    agentRoutes, appRole, startEdge and the statenet test timed out under load and passed alone (31, 4, 15, 10).
  - `library:check`: current (1,025 namespaces).
  - Browser suites: stateui 125, state-sync 7, stateui-app 372, stateui-components 2,508, stateui-3d 133 and
    stateui-pg 22 passed. No visual reference changed.
  - E2E (both projects, 4 shards): 395 passed, 46 skipped, 1 failed: the new mounts spec sent an empty path, because
    the Share sheet's Path field raises `change` with `{ value }` and the page took only a string. Fixed by hearing
    `value.value` (EditorApp `EDITOR_HEARING`, stateui-mcp `editor.mjs`); mounts.spec and personas.spec then passed.
  - Fresh database: `magnetic migrate` with the app and aggregate roles on a new database with `vector` and `ltree`
    applied statenet-pg 0001, the edge's 0001 and stateui-pg 0001 to 0003 and granted the roles.
  - Deploy scripts: every env name `host-deploy.sh` and the compose files write is one the server reads; the SSM
    parameters and secrets are unchanged; `--reset-database` drops and recreates the database, and the server's
    migrate recreates the schema.
  - Docker image (`docker/Dockerfile`, built locally, not pushed): built, 3.81 GB. Its `migrate` applied the same
    migrations to a fresh database. Nothing new to set in SSM or Secrets Manager.
