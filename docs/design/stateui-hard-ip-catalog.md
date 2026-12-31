# StateUI hard IP catalog: the primitives a node runs, portable cores and runtime adapters

Status: design, not built.

Asked for on 2026-12-30, after the hard IP of the communication plan was built (`stateui-hard-ip-gaps.md`) and drawn
spread over six repos: "Hard IP are code that will be ran by either a browser/client or user's edge node from the
statenet/stateui. Making any http call, whether it an API call, webpage load, etc., that's done through one Hard IP set,
would go through the http Hard IP. That means anything that uses http would use that one hard IP."

Then: "Remember that everything needs to go through the edge node, only directly from the browser when that option is
set. You can see how there can be hard IP on both the client and the edge node."

Then: "We need to make sure we are abstracting things, even in hard IP, so that we only have to trade adapters for the
different runtimes. http uses fetch in the browser, and http in node (maybe I'm just coming up with an example). Most of
our code should run regardless of platform, so abstraction is key." Then: "write the hard IP catalog doc".

## The idea

`stateui-hard-ip.md` made hard IP a function a document names by path and never contains. Most functions are
computation: they run wherever the app runs. A few are **primitives**: the capabilities a node gives a program, such as
reaching another machine over HTTP or waking at a time. This doc fixes that short list as a closed catalog, and says how
each primitive is built so that only a thin adapter differs from one runtime to the next.

Three rules make it:

1. **One primitive per capability.** Every HTTP call, whether to an API, a hook reply or a page fetch, goes through
   `http`. Nothing in library code calls `fetch`, `node:http` or a provider's SDK on its own.
2. **Each primitive is a portable core plus a runtime adapter.** The core holds the behaviour: checks, retries,
   formats, policy. The adapter holds only what the runtime does differently, such as the transport. The cores are
   free of DOM and Node code, like the logic engine.
3. **Every node kind implements the whole catalog**, each primitive either natively or as a relay to the edge. A
   program calls `$.functions.host.http` the same way in a browser, on the edge or on a device
   (`statenet-devices.md`). The client relays to the edge by default and calls directly only when the option is set.

What looked like hard IP before (connections, feeds, templates, hook checks and replies, notices, payments) is built on
the primitives. It is either configuration and logic over `http`, `timer` and `crypto`, or portable code inside a
primitive's core.

## The catalog

| Primitive | Portable core | Adapter interface | Edge | Client (browser) | Device |
|---|---|---|---|---|---|
| `http` request | request shape, URL and address rules, named secrets, timeouts, retry on 429 and 5xx with `Retry-After`, the four pagination kinds, answer mapping, size limits, feeds and their cursors, relay or direct | `HttpTransport.send(request) → answer` | native: `node:https`, the address resolved, checked and pinned | relay by default; `fetch` when the endpoint allows direct | native or relay |
| `http` serve | hook checks as data (`token`, `hmac`), replies, keeping a resent request once, the flood cap | `HttpListener`: requests in, answers out | native: `/hooks/<id>` | none: a browser cannot listen | native when it has a network |
| `timer` | `at`, `every` (cron, UTC), `after`, due times, caps, removing finished one-off jobs | `Clock` (now, wake at) and `JobStore` | native and durable: Postgres | native in memory for client-lane timers; durable ones run on the edge | native |
| `crypto` | hash, HMAC, signing and verifying, the formats (hex, base64url, timestamped signatures, the VAPID JWT) | `Crypto`: WebCrypto's operations | native: WebCrypto | native: WebCrypto, never with a named secret | native or relay |
| `mail` | building and reading messages (`mailBuild`, `mailRead`), address checks | `MailDelivery.send(message)` | native: the delivery service | relay | relay |
| `model` | prompt parts, the answer schema and its check | `ModelProvider.ask(prompt) → answer` | native | relay | relay |
| `render` | the page, its size and options | `Printer.pdf(page) → bytes` | native: Chromium | relay | relay |
| `media` | expiring links, body limits, content types | `ObjectStore` | native: the record bucket or a folder | relay | relay |

The state store and its sync are a node's oldest primitive and are already built this way (`state`, `state-sync`, the
record adapters). They stay as they are and are listed here only to complete the set.

### Adapters that are users of `http`

When an adapter is a call to an HTTP service, it is built on `http` rather than as a transport of its own: the model
provider (the Claude API), mail delivery when it is an HTTP API (SES), and Web Push. Only four adapters are truly
specific to a runtime: the HTTP transport and listener, the clock with its job store, WebCrypto, and the printer.

### Not in the catalog

- **Users of `http`:** connections, the connection templates, Web Push, Stripe billing, SAML metadata, the agent's
  calls to the Claude API, and payments as the Stripe template with its library logic.
- **Logic over primitives:** notices and badges (state, `mail`, `http`), hooks mapped into records.
- **Pure computation:** queries and aggregates, recurrence rules, the mail format functions, reading Word files and
  workbooks, lookup tables. These are expression built-ins or ordinary functions. They need no adapter and run on any
  node.

## The relay

- The client's adapter for a relayed primitive sends `{ primitive, request }` to one edge route, which runs the edge's
  primitive under the app's and the person's rights. The answer comes back in the primitive's own answer shape, so the
  calling code cannot tell a relayed call from a native one.
- A relayed call is an edge call: the same rights, rate limits, named secrets and logging as a server-lane call.
  Relaying gives client-lane logic outside calls without giving the browser anything the edge would refuse.
- The browser's `fetchRequests` (`stateui-app/src/dom/mount/requests.ts`) calls only the edge's own routes today. It
  becomes the relay adapter.

## Direct from the browser

- `direct: true` on a connection endpoint lets the client's `http` call it with `fetch`. It is off by default and set
  by whoever owns the connection, because whether a call is safe from the browser depends on the endpoint, not on the
  app.
- The validator refuses `direct` on an endpoint that uses a named secret: secrets never reach the browser.
- A direct call runs the same portable core with the `fetch` transport: https only, no credentials in the URL, the
  answer limits. CORS decides whether it can work at all, so direct suits public APIs.

## Where the code lives

- **stateui-app `/core`:** each primitive's portable core and its adapter interfaces, one folder per primitive
  (`src/core/hardip/http/` and so on).
- **stateui-app `/dom`:** the browser's adapters: the relay, `fetch`, the in-memory clock, WebCrypto.
- **statenet `./edge`:** the edge's adapters: the pinned HTTPS transport, the hook listener, the relay route, the
  wiring of the job store, model, mail, printer and object store. Postgres adapters stay in statenet-pg, and Chromium
  stays in statenet-server.
- **Devices:** their own adapter packages (`statenet-devices.md`).

## What moves

- `statenet/src/edge/connections/guard.ts` splits: its checks join the `http` core, and its pinned `node:http`/`https`
  transport becomes the edge's `HttpTransport`.
- The portable parts of `connections/` move into the `http` core: `mapping.ts`, `signature.ts`, `reply.ts`, `sync.ts`
  (feeds), and the request half of `httpEffect.ts`. Connection storage, templates and the agent's tools stay in the
  edge as users.
- These callers move onto `http`: `notices/webPush.ts`, `billing/Stripe.ts`, `auth/samlMetadata.ts`, and
  magnetic-agent's `AgentModel.ts`. Each one now calls `fetch` itself.
- The ports that exist become adapter interfaces of their primitives: `JobStore` and `JobRunner` (`timer`),
  `EdgeModel` (`model`), `Mailer` (`mail`), `EdgePrinter` (`render`).

## Rules and Constraints

- The catalog is a closed list. Adding a primitive changes this doc and every node kind's adapter set in the same
  commits.
- Every call out of a node goes through its primitive. Library code outside the adapters never calls `fetch`,
  `node:http`, `node:https` or a provider SDK; a test scans for it, as `stateui/src/guarantees.test.ts` scans for layout
  reads.
- Portable cores import no DOM and no Node modules. Adapters carry no policy: retries, limits, checks and secrets
  handling are in the core, so every runtime gets them the same.
- The edge is the default. The browser calls directly only where an endpoint says `direct`, never with a named secret.
- A relayed call has the same rights, limits and logging as the edge's own.
- Secrets live only on the edge. A client adapter is never given one.
- Primitives log through the `@punyts/core` reporter and never log headers, bodies, prompts or secrets.

## Decisions

- One `http` primitive carries every HTTP call (owner, 2026-12-30).
- Calls go through the edge, and from the browser directly only when the option is set (owner, 2026-12-30).
- Hard IP is a portable core plus a runtime adapter, so a new runtime only supplies adapters (owner, 2026-12-30).

## Open

- Whether `direct` belongs on the endpoint, as proposed here, or on the connection as a whole.
- Whether `crypto` with a key the person holds (not a named secret) may run in the browser, or always relays.
- The order of the moves. Proposed: the `http` core and its edge transport, then the four callers, then the browser
  relay and `direct`, then `timer`, then the other primitives' interfaces.
