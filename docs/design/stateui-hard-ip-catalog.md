# StateUI hard IP catalog

Status: built for the browser and the edge; device adapters not built.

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
| `mail` | building, reading, address checks | `MailDelivery.send(message)` | delivery service | none (server lane) | relay |
| `model` | prompt parts, answer schema | `ModelProvider.ask(prompt) → answer` | provider | none (server lane) | relay |
| `render` | page, size, options | `Printer.pdf(page) → bytes` | Chromium | none (server lane) | relay |
| `media` | expiring links, body limits, content types | `MediaStore` | bucket or folder | none (server lane) | relay |

An adapter that calls an HTTP service (the model provider, mail over an API, Web Push) is built on `http`. Everything
else (connections, templates, notices, payments, billing, the agent) is built on the primitives. Pure computation
(queries, recurrence, mail formats, file reading, lookups) needs no adapter.

## Relay and direct

- The browser relays `http` by default: its adapter sends `{ primitive, request }` to the app's relay route
  (`POST /apps/<app>/hardip`), which runs the edge's primitive and returns the same answer shape. A refusal comes back as
  `{ code, message, status? }` and lands in the client-lane effect's `error` as a server-lane refusal does.
- A relayed call has the same rights, secrets and logging as an edge call. It counts in a rate-limit bucket of its own,
  per app and person, apart from the app's server logic's.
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
- Every call out of a node goes through its primitive. Outside the transports, library code never names `fetch` or
  `XMLHttpRequest`, opens a `WebSocket`, or makes a client of `node:http`, `node:https`, `node:net`, `node:tls` or a
  provider SDK, but for the exceptions the scan lists with a reason (a page or sync client to its own server); a test
  scans for it.
- Cores import no DOM or Node modules. Adapters hold no policy.
- The edge is the default; the browser calls directly only where an endpoint says `direct`.
- Secrets stay on the edge.
- The relay carries only `http`, bound to the connection and endpoint pairs the app's client-lane logic names: `http`
  effects with `runs: "client"` whose request the document writes. Any other pair is refused (`SUI-HTTP-UNBOUND`);
  the params stay the caller's. A request effect never calls a relay route.
- A streamed answer that sends nothing for `STREAM_IDLE_MS` (a minute) fails with `SUI-HTTP-TIMEOUT`.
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
- Relaying `mail`, `model`, `render` and `media` needs the same binding to the app's client-lane logic first.

## As built

| Primitive | Core (stateui-app `src/core/hardip/`) | Browser (stateui-app `src/dom/hardip/`) | Edge (statenet `src/edge/hardip/`, unless named) |
|---|---|---|---|
| `http` | `http/`: `address.ts`, `request.ts`, `send.ts`, `answer.ts`, `mapping.ts`, `feed.ts`, `hook.ts`, `reply.ts`, `direct.ts`, `types.ts` (`HttpTransport`, `HttpListener`, `CallRefused`) | `http/browserHttp.ts`, `http/fetchTransport.ts`, `relay.ts` (`relayPrimitive`, `relayRequests`) | `http/transport.ts` (`pinnedTransport`), `http/fetch.ts` (`transportFetch`), `http/sdkHandler.ts` (`transportHandler` for SES and S3), `http/listener.ts`, `relay.ts` (`HardIpRelay`, `boundHttp`); statenet `src/edge/connections/direct.ts` |
| `timer` | `timer/`: `clock.ts`, `due.ts`, `cron.ts`, `jobs.ts` (`TimerJob`, `JobStore`), `jobRunner.ts`, `memoryJobStore.ts`, `memoryTimers.ts` | `timer/browserClock.ts` | `timer/edgeClock.ts`, `timer/edgeJobs.ts`; statenet-pg `src/edge/jobs/PgJobStore.ts` |
| `crypto` | `crypto/`: `crypto.ts` (`createCrypto`), `signatures.ts` (`requestPasses`), `vapid.ts`, `encoding.ts`, `hostFunctions.ts` | `crypto/webCrypto.ts` (`browserCrypto`), `hostFunctions.ts` | `crypto/index.ts` (`edgeCrypto`) |
| `mail` | `mail/`: `message.ts`, `address.ts`, `delivery.ts` (`MailDelivery`) | none | `mail/serverMail.ts`, `mail/sesDelivery.ts`, `mail/mailTexts.ts` |
| `model` | `model/`: `prompt.ts`, `provider.ts` (`ModelProvider`) | none | `model/askEffect.ts`; magnetic-agent's Claude client sends through `transportFetch` |
| `render` | `render/`: `page.ts`, `printer.ts` (`Printer`) | none | `render/pdfEffect.ts`; statenet-server `src/print/chromiumPrinter.ts` |
| `media` | `media/`: `links.ts`, `store.ts` (`MediaStore`) | none | `media/mediaLinks.ts` |

The page hands the browser's primitives the app id and its workspace's direct endpoints in the load message's
`hardIp` (statenet `src/stateui/browser/host.ts`, stateui-app `src/runtime/validate.ts`). Refusal codes are in
stateui-app `src/core/errors/catalog.ts`.

Tests:

- Cores: `address.test.ts`, `mapping.test.ts`, `feed.test.ts`, `reply.test.ts`, `direct.test.ts`, `delivery.test.ts`,
  `crypto.test.ts`, `jobRunner.test.ts`, `memoryTimers.test.ts`, `message.test.ts`, `prompt.test.ts`, `provider.test.ts`,
  `page.test.ts`, `links.test.ts`, beside their files.
- Browser: `browserHttp.test.ts`, `browserClock.test.ts`, `hostFunctions.test.ts`, `relay.test.ts`,
  `src/dom/mount/logic.hardip.test.ts`, `src/runtime/validate.test.ts` (`hardIp`).
- Edge: `relay.test.ts`, `sdkHandler.test.ts`, `edgeClock.test.ts`, `edgeCrypto.test.ts`, `askEffect.test.ts`,
  `pdfEffect.test.ts`, `mediaLinks.test.ts`, `noticeMessage.test.ts`, statenet `src/edge/connections/httpEffect.test.ts`
  (per-person relay buckets), `src/edge/billing/Stripe.test.ts`, `src/edge/auth/samlMetadata.test.ts`.
- Over HTTP: statenet-server `src/hardipGuarantees.test.ts` (the scan) and `src/connections/appCalls.test.ts` (the relay binding).
