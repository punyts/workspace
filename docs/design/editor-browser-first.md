# Magnetic editor: browser first

Status: built (2026-12-14).

Asked for on 2026-12-14, after a drop on the board took one to two seconds to show:

> Do you think state change logic like this should be running on the server? IT seems like there is a lot of logic
> that is running on the server that belongs on the browser. Server side we're looking at things that are
> confidential, that need custom code that doesn't belong in the browser, and more.
>
> We need to understand what should move and then how we can instruct further sessions not to put everything on the
> server

## Where code runs

The server is the authority. It persists a write and makes the final check of it (permission, revision, validity),
and it holds what the browser must not have or cannot do: secrets and `$.server`, server-lane logic, other owners'
and other users' data, the library and search, custom code, the agent, budgets and billing, share links and mail.

Everything the browser can compute from what it already holds runs in the browser. The editor's board receives the
assembled app document, its icons and the instance's `$.data` over the sync socket (`/apps/<id>/sync`, kept by the
host in `stateuiHost`), so reading and inspecting the app, its scopes, names, layouts and texts, validation for
feedback, and a change shown before it is confirmed all belong in the page.

## What runs where

Before this work the page held the assembled document but asked the server for nearly every read, and most of those
rebuilt the whole app from its parts (`assembleInstance` on every call, under one lock per instance). A drop cost about
five rebuilds; locally each answer took 0.8–2.4 s.

The read helpers are pure: `screensOf`, `nodeAt`, `bindingsOf`, `logicOf`, `scopeOf`, `appScopeOf`
(`statenet/src/edge/inspector/editInfo.ts`), `screenInfoOf` (`inspector/viewInfo.ts`), `nodeLocale`
(`locale/localeInfo.ts`). The page now runs them over the document the live view holds, with two reads it makes
of the server:

- the editor library, `/assets/editor-library.json`: the catalog (with each component's shape), what the inspector
  shows of each component and the components' shipped texts by language. It is the same for everyone, gzipped, with
  an ETag, so the page reads it once;
- the app's source, `GET /edit/<id>/source`: the app part's revision and body (its locale and overlays) and the
  parts its bindings name, each dataset as its model name only, so no records leave. It is read again when the live
  view gets another document; it reads parts and assembles nothing.

Routes are under `/edit/<id>/`.

| Read or write | Where it runs |
|---|---|
| a node (`node`), what it may name (`scope`), the screens (`screens`), a screen's layout (`views/screen`) | page: `window.magneticReads` (`/assets/reads.js`); the routes are gone |
| the State tab (`state`) | page: `$.data` from the live view's store, bindings and logic computed |
| the page's revision | page: the part revision on each document of the sync (`stateui:document`) |
| `GET trace` | server: it holds server-lane runs, whose writes can hold `$.server` values, so it never goes over the app's sync socket, which visitors share |
| `GET views/logic`, `GET views/locale` | server, for now: they also read the trace, connections and other parts |
| `GET components` | server: the catalog's categories and icons, read once |
| `POST nodes` | server, the authority; the page draws the write at once (`draw`) and the server's document replaces it, a refusal shows the server's again (`undraw`) |
| `POST screens`, `POST views/*` | server; drawn when the server's document arrives |
| `GET views/graph`, `views/theme`, `views/part`, `views/blocks`, `shared-data`, `connections`, `mounts`, `branches`, `share`, `budget`, `events`, `turns`, `feedback`, `views/kept` | server: other parts, other owners, grants, secrets, releases, billing, the agent, or persisted per person |

What stays on the server rebuilds less: an instance reuses its assembly while the app part's revision, the owner's
parts (every change of them, here or by another server, moves a generation on), the library and the owner's locale
are the same.

## Rules and Constraints

- The server is the authority: every write is persisted and finally checked there, even when the page checked it
  first. Nothing the page computes is trusted by the server.
- Secrets, `$.server`, server-lane logic, other owners' and other users' data, connections and custom code never
  reach the page.
- An edge route that only reads the app's own document is not added; the page computes it from the document it holds.
- A helper both sides need (validation, for one) is one shared module, never a copy.

## As built

- The part revision on the sync: `statenet/src/stateui/infrastructure/preview/{PreviewHub,InstanceViews}.ts`
  (`part` on the app view message), `src/stateui/browser/{viewChannel,host}.ts` (`stateui:document`, `snapshot().part`,
  `draw`, `undraw`); `src/edge/http/shell.ts` takes the revision from it (`readRevision` waits for the next document).
- The reads: `statenet/src/edge/inspector/reads.ts` (`readNode`, `readScope`, `readAppScope`, `readScreens`,
  `readScreen`, `readState`, `editorLibrary`, `editorSourceParts`; `reads.test.ts`), the browser entry
  `src/edge/browser/editorReads.ts` (`window.magneticReads`, bundled by `scripts/build-host.mjs` as
  `dist/edge/browser/reads.js`), used by `src/edge/http/{inspect,screens,views}.ts`.
- The routes: `src/edge/server/startEdge.ts` serves `/assets/reads.js`, `/assets/editor-library.json` and
  `GET /edit/<id>/source`; `GET node`, `scope`, `screens`, `state` and `views/screen` (`viewRoutes.ts`) are removed.
- A write drawn at once: `src/edge/inspector/drawWrite.ts` (`drawnDocument`, the server's `applyNodeOperation`;
  `drawWrite.test.ts`), called by `inspect.ts` `sendNodes`.
- The reused assembly: `src/stateui/infrastructure/sync/AuthorityInstanceStates.ts` (`watchParts`), started in
  `src/stateui/config/workspaceServices.ts`; `stateui-mcp/src/config/instanceStates.test.ts`.
- Tests: statenet-server's `inspectRoutes.test.ts` and `viewRoutes.test.ts` compute the moved reads through
  `reads.ts` over the document the views are sent; `e2e/inspector.spec.ts` and `e2e/screens.spec.ts` read nodes and
  screens through `window.magneticReads`.
- Two bugs the faster editor made visible: stateui-app's `writeNode` kept a component's old runtime value over one the
  new node sets (a field's `error`; `src/dom/mount/mountApp.ts`, tested in stateui-components'
  `text-field.browser.test.ts`), and an earlier Saved's timer cleared a later one in `src/edge/http/views.ts`. The
  test of a change made elsewhere now makes the other write while the page's own is on its way, since the page reads
  the revision from the document it shows.
