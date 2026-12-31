# StateUI hard IP catalog

Status: design, not built.

Hard IP is the closed set of primitives a node gives a StateUI program. Each primitive is a portable core plus a runtime
adapter. Every node kind (browser, edge, device) supplies the adapters for the whole catalog, natively or as a relay to
the edge. Programs call a primitive by its path (`$.functions.host.<name>`) the same way on every node.

## Primitives

| Primitive | Core | Adapter | Edge | Browser | Device |
|---|---|---|---|---|---|
| `http` request | request shape, URL and address rules, named secrets, timeouts, retries with `Retry-After`, pagination, answer mapping, size limits, feeds and cursors | `HttpTransport.send(request) → answer` | `node:https`, address resolved, checked and pinned | relay; `fetch` when direct | native or relay |
| `http` serve | hook checks (`token`, `hmac`), replies, resent requests kept once, flood cap | `HttpListener` | `/hooks/<id>` | none | native or none |
| `timer` | `at`, `every` (cron, UTC), `after`, due times, caps | `Clock`, `JobStore` | durable, Postgres | in memory; durable timers on the edge | native |
| `crypto` | hash, HMAC, sign, verify, encodings, VAPID JWT | `Crypto` (WebCrypto) | WebCrypto | WebCrypto, never with a named secret | native or relay |
| `mail` | building, reading, address checks | `MailDelivery.send(message)` | delivery service | relay | relay |
| `model` | prompt parts, answer schema | `ModelProvider.ask(prompt) → answer` | provider | relay | relay |
| `render` | page, size, options | `Printer.pdf(page) → bytes` | Chromium | relay | relay |
| `media` | expiring links, body limits, content types | `ObjectStore` | bucket or folder | relay | relay |

An adapter that calls an HTTP service (the model provider, mail over an API, Web Push) is built on `http`. Everything
else (connections, templates, notices, payments, billing, the agent) is built on the primitives. Pure computation
(queries, recurrence, mail formats, file reading, lookups) needs no adapter.

## Relay and direct

- The browser relays by default: its adapter sends `{ primitive, request }` to one edge route, which runs the edge's
  primitive and returns the same answer shape.
- A relayed call has the same rights, rate limits, secrets and logging as an edge call.
- `direct: true` on a connection endpoint lets the browser call it with `fetch`. It is off by default, and refused on an
  endpoint that uses a named secret.

## Code

- stateui-app `/core/hardip/<primitive>/`: cores and adapter interfaces, no DOM or Node.
- stateui-app `/dom/hardip/`: browser adapters (relay, `fetch`, clock, WebCrypto).
- statenet `./edge/hardip/`: edge adapters and the relay route. Postgres adapters in statenet-pg, Chromium in
  statenet-server.
- Device adapters in their own packages.

## Rules and Constraints

- The catalog is closed. Adding a primitive adds it to every node kind in the same commits.
- Every call out of a node goes through its primitive. Outside the adapters, library code never calls `fetch`,
  `node:http`, `node:https` or a provider SDK; a test scans for it.
- Cores import no DOM or Node modules. Adapters hold no policy.
- The edge is the default; the browser calls directly only where an endpoint says `direct`.
- Secrets stay on the edge.
- Never log headers, bodies, prompts or secrets.
- A refused call (`CallRefused`) carries a catalog code (`SUI-HTTP-*`, `SUI-MAIL-*`, `SUI-ASK-*`, `SUI-RENDER-*`,
  `SUI-MEDIA-FILE`, `SUI-HISTORY-*`, `SUI-RUN-RATE`) and a message of names, paths and limits, never values. The
  answer status stays apart, in `status`, for the route or the effect's `error` to show.

## Build order

1. `http` core and the edge transport; every HTTP caller onto it.
2. The browser relay and `direct`.
3. `timer`.
4. `crypto`, `mail`, `model`, `render`, `media`.

## Open

- `direct` per endpoint or per connection.
- Browser `crypto` with a key the person holds, or always relayed.
