# Map of Magnetic's current UI (2026-11-28, magnetic 0c6d40f)

Notes for building magnetic2 beside it. Paths are relative to `magnetic/`.

## Routing
- `src/server/startMagnetic.ts` passes `routes` (~line 1466) as the `routes:` hook of stateui-mcp's `startHttpServer`
  (~2377). Unanswered requests fall through to stateui-mcp: `/assets/host.js`, `/assets/page.css`,
  `/assets/page/<hash>.js`, `/runtime/*`, sockets.
- Order in `routes`: inline routes (sign-in, assets, `/`, `/assets/*.json`, `/editor`, `/home`, `/prefs`, `/new`,
  1474–1849), the `/apps/…` regex (1849), `/edit/…` (1854), then `<x>Routes(ctx)` handlers returning a boolean
  (1859–1875: scim, `/orgs` board, org, orgSettings, invite, connections, data, requests, agent, admin, beta, billing,
  grants), then `/search` and `/s/<token>`.
- Pages: Your apps `GET /` (`homeRoute` 1340, `src/http/home.ts`); `/orgs`, `/orgs/<uuid>`, `/orgs/me`
  (`appsBoardRoute` 1278, `src/http/apps.ts`); editor `/edit/<id>[/screens/<name>]` (`editRoute` 1960, `shellPage` in
  `src/http/shell.ts`); running app `/apps/<id>`; share link `/s/<token>`; org settings `src/server/orgSettingsRoutes.ts`
  with server HTML `src/http/orgSettings.ts`; org JSON API `src/server/orgRoutes.ts:92-118` (`/orgs/<id>/members`,
  `groups`, `invites`, `apps`, `apps/<a>/access`, `apps/<a>/instances`, `policy`, `domains`, `sso`, `saml`, `spend`,
  `export`); billing `billingRoutes.ts` (`/settings/billing`, `POST /billing/stripe`); data `dataRoutes.ts`;
  connections `connectionRoutes.ts`; shared `grantRoutes.ts`; requests `requestsRoutes.ts`; admin `adminRoutes.ts`.
  Settings, org settings, billing, data, connections, admin and requests are server-rendered HTML, not StateUI.

## Pages as StateUI apps
- `PageSpec` (`src/pages/PageSpec.ts`): `name`, `title`, `models`, `definition()` (English document in the shape
  `ui_app_create` takes), `themed`, `required` (`@id`s a copy must keep, usually `hearingIds(X_HEARING)`), `keys`,
  `sample`, `own`. `pageSpec(source)` turns `own:<prop>` nodes into node-owned state; `makePage` builds the page and
  `writeLocales` (`src/stateui/localize.ts`) adds de/fr/es from `src/http/text.ts`. `pageStamp` hashes definition and
  texts.
- Specs: `PAGE_APPS.signIn`/`link` (`src/pages/PageApps.ts`), `HOME` (`src/home/HomeApp.ts`), `EDITOR`
  (`src/editor/EditorApp.ts`), `APPS` (`src/apps/AppsPage.ts`), `SCREENS`, `STATENET`, `THEME`, `LOGIC`, `LOCALE`,
  `SIDE` (`src/<x>/<X>Page.ts`).
- Versions: `PageApps` keeps a code version per page in the system workspace; `SitePages` holds admin drafts and
  published copies (`served(spec)`); `PersonPages` keeps per-person copies (only Your apps and the editor).
- Registering a page: add the spec to the `SitePages` list (startMagnetic ~723); serve its JSON via `EDITOR_PAGES`
  (~167, `/assets/<x>.json` through `sitePages.served`); a `<x>_HEARING` table and a client script; a server HTML
  wrapper loading `/assets/page/<pageBundle>.js`, `/assets/host.js` and the script; a `/assets/<x>.js` route.
- Contract: the script mounts through `window.stateuiHost` (`mount`, or `pages({open, mounted, disposed})`), writes
  only `$.data.<ns>`, and hears `stateui:raised` `{id, event, value, row}` through `hearingOf(table)`
  (`src/http/raised.ts`).

## The editor
- Client code is TS template strings (`String.raw`) served as `/assets/*.js`, hanging off `window.magneticShell`
  (`shell.ts`). `shell.js` fetches `/assets/editor.json`, registers placed pages, handles chat, SSE
  `/edit/<id>/events`, `/turns`, `/budget`, `/stop`, `/share*`, `/connections`, `/shared-data`, `/prefs`.
  `screens.js` drives the screens `viewport` board (`GET/POST /edit/<id>/screens`, `/views/kept`). `views.js` drives
  Statenet (`treeDiagram`), Theme, Logic, Locale, Side under `/edit/<id>/views`. `inspect.js` reads `/node`, `/scope`,
  `/components`, `/state`, `/trace`, `/views/screen` and writes `POST /nodes`, `/views/logic`, `/views/locale`; Undo is
  `history.ts` (20 steps).
- Endpoints: `inspectRoute` under `/edit/<id>` (`/node`, `/scope`, `/nodes`, `/components`, `/state`, `/trace`,
  `/screens`; writes need `revision`). `viewRoutes` (`src/server/viewRoutes.ts`) under `/edit/<id>/views/<what>`:
  GET `screen`, `graph`, `part`, `state`, `theme`, `logic`, `locale`, `kept`; POST `state`, `data`, `add`,
  `connections`, `theme`, `logic` (≤4 units), `locale` (≤50 writes), `kept`.
- These JSON endpoints need only the app id and the session cookie; any page can call them. The client scripts are the
  coupled part (`#editor`, `magneticShell`, editor node keys).

## Data sources
- Orgs and roles: `Orgs.of(userId)`, `role`, `pendingFor`, `members`, `groups` (`src/orgs/Orgs.ts`).
- An org's apps: `AppAccess.visibleApps(user, workspaceId)` plus `workspaces.get(ws).instanceViews.list()`.
- Personal apps and shares: `instanceViews.list()`, `grants.sharedWith`, `sharedApps`, `shareAnswers.of`.
- An app's screens: `GET /edit/<id>/screens`; `screensOf(document)` (`src/inspector/editInfo.ts`).
- An app's uses, owner parts, shared datasets, connections, the person's state per app: `GET /edit/<id>/views/graph`
  (`ownerTreeOf`). Apps using a theme: `themeReaders` in `GET views/theme`. Logic: `GET views/logic`. Locale:
  `GET views/locale`.
- Agent use: `Budgets.spent`, `allowanceOf`, `check`, `workspaceSpent`, `workspaceSpend` (`src/agent/Budgets.ts`);
  `GET /edit/<id>/budget`; `/orgs/<id>/spend`.
- Instances and personas: `Instances.list`/`view` (`src/orgs/Instances.ts`); the person's own per-app state via
  `personApps` (startMagnetic ~959).
- Search: `GET /search?q=`.

## Agent chat
`POST /edit/<id>/turns` `{text ≤4000, context: subset of theme|layout|data|logic|screens|locale, model?, focus: ≤5
paths (the selection), translating?}` answers 202; results stream on `GET /edit/<id>/events` (SSE); `POST /stop`.

## Locale today
App languages and texts live in the app part body as `locales[<lang>]` on the app node and each screen
(`viewRoutes.ts` ~503); `appLanguages(body)` from stateui-app; writes through `ui_locale_write`. Component overlays:
`localeLibrary(loadCatalogFile(), loadComponentOverlay)` (startMagnetic ~949) reads
`@punyts/stateui-components/components/<name>.locale.<code>.json`. Magnetic's own UI text: `src/http/text.ts`.

## Tests and build
Vitest `src/**/*.test.ts`, some full-server (e.g. `src/apps/AppsPage.test.ts` starts `startMagnetic` on
`magneticTestDatabase()`, signs in via `/signin/dev`, checks `contractGaps`). E2E: Playwright `e2e/*.spec.ts` at
desktop and phone sizes, `e2e/server.mjs` on 4390, fixtures in `e2e/fixtures.ts`. Build is `tsc` only; page scripts are
string constants served from memory; the runtime is stateui-app's page bundle (`loadRuntimeBundle`).
