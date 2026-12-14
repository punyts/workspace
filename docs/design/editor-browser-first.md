# Magnetic editor: browser first

Status: designed (2026-12-14); nothing moved yet.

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

## What the editor does today

The page holds the assembled document but asks the server for nearly every read. Each request signs the person in,
reads the app part, and most rebuild the whole app from its parts: `AuthorityInstanceStates.started`
(`statenet/src/stateui/infrastructure/sync/AuthorityInstanceStates.ts`) runs `assembleInstance` on every call, with
no cache, under one lock per instance, so requests queue behind each other. A drop on the board costs about five
rebuilds: `POST nodes` validates (one), publishes the new document (two), then `GET node`, `GET scope` and
`GET screens` rebuild once each. Locally each answer took 0.8–2.4 s.

The read helpers are already pure: `screensOf`, `nodeAt`, `bindingsOf`, `logicOf`, `scopeOf`, `appScopeOf`
(`statenet/src/edge/inspector/editInfo.ts`), `screenInfoOf`, `unitsOf` (`inspector/viewInfo.ts`), `localeInfo`,
`nodeLocale` (`locale/localeInfo.ts`). They take the assembled document plus at most the component shapes (static),
the app body, the owner's dataset and model parts, and the library's locale overlays (static per release).

Routes are under `/edit/<id>/`.

| Route | Today | Where it belongs |
|---|---|---|
| `GET node?path` | rebuilds; on every selection and after every write | browser: `nodeAt` and the node's shape over the held document |
| `GET scope[?path]` | rebuilds and reads the owner's datasets and models | browser: `scopeOf` over the held document; the dataset and model parts the app binds come with the document |
| `GET screens` | rebuilds; on every revision and every sync reconnect | browser: `screensOf`; the part revision comes on the sync message |
| `GET views/screen` | rebuilds; at each placement and per screen card per revision | browser: `screenInfoOf` |
| `GET views/logic`, `GET views/locale` | rebuild | browser for what reads the document; the trace and connections stay on the server |
| `GET state` | rebuilds twice | browser: the live app's store holds `$.data` |
| `GET trace` | polled 800 ms after any data change | server-lane runs pushed over the sync socket |
| `GET components` | static catalog, once | stays; add the component shapes, as a cacheable asset |
| `POST nodes`, `POST screens`, `POST views/logic`, `views/theme`, `views/data`, `views/code`, `views/locale` | validate and persist | server stays the authority; the page validates first and shows the change at once (`writeNode`), and rolls it back on a refusal |
| `GET views/graph`, `views/theme`, `views/part`, `views/blocks`, `shared-data`, `connections`, `mounts`, `branches`, `share`, `budget`, `events`, `turns`, `feedback` | read other parts, other owners, grants, secrets, releases, billing or the agent | server |
| `GET/POST views/kept` | the board's place per person | server (it is persisted), sent less often |
| `POST /apps/<id>/report` | full sign-in and app lookup on every render | server; sent over the sync socket instead |

## Order of the work

1. The part revision on every document the sync socket sends, so the page needs no `GET screens` for it.
2. The read helpers and component shapes as a browser module (the page scripts are `String.raw` templates, so a
   built module, not more template code), and the inspector's `node`, `scope`, `screens` and `views/screen` reads
   computed from `stateuiHost`'s document. The routes are removed, not kept beside it.
3. `GET state` from the live app's store; the trace pushed over sync.
4. A drop or an inspector edit drawn at once through `writeNode`; the server's document confirms it, a refusal
   restores the node.
5. The server's rebuild cached per part revision (the key the definition text already gives), for what stays there.

## Rules and Constraints

- The server is the authority: every write is persisted and finally checked there, even when the page checked it
  first. Nothing the page computes is trusted by the server.
- Secrets, `$.server`, server-lane logic, other owners' and other users' data, connections and custom code never
  reach the page.
- An edge route that only reads the app's own document is not added; the page computes it from the document it holds.
- A helper both sides need (validation, for one) is one shared module, never a copy.
