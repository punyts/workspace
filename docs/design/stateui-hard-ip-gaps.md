# StateUI hard IP gaps: outside services and back-end work

Status: built (2026-12-29). The protocol bridges under G9 stay in business-blocks.md. Most of what
was built here is built on primitives, not primitives itself: `stateui-hard-ip-catalog.md` fixes the primitives (`http`,
`timer`, `crypto` and the rest) as portable cores with runtime adapters, and lists what moves.

Asked for on 2026-12-29: "we need to identify, generally, a set of hard IP that we can use for stateui. Things like a
REST system that we can configure to do API calls to various different APIs. Let's see where we have gaps." Then:
"Also write a gaps doc".

Hard IP here means what [stateui-hard-ip.md](stateui-hard-ip.md) means: code built and tested once, which an app
document names and configures but never contains. This doc lists the pieces an app needs to talk to the outside world
and do back-end work, what is built, and what is missing.

## Where it stood

Before this work (2026-12-29); As built below says what changed.

| Area | Built | Where |
|---|---|---|
| Outbound REST | Workspace Connections: base URL, auth (none, key, OAuth client credentials, OAuth code with PKCE and refresh), named endpoints with `{param}` path and query templates, a JSON body template and a `records` path. The `$.functions.host.http` effect calls them on the server. Guards: https only, the connection's own host, no private or loopback addresses, 10 s, 1 MB, 60 calls a minute per app, an org switch, every call logged without secrets or bodies | `statenet/src/edge/connections/`, `statenet/src/edge/stores/connections.ts`, [magnetic-m8.md](magnetic-m8.md) N6 |
| Effects | A request in state runs an effect; status, error, records, window, cache, cancelling a stale call, streaming, ordered writes with undo | `stateui-app/src/core/logic/` |
| Server logic | Each unit runs on the server or in the browser; server procedures through `call` (`similar` only) | `statenet/src/stateui/infrastructure/sync/` |
| Secrets | Connection secrets sealed with AES-256-GCM; `$.server` encrypted per value and never synced; `sensitive` model fields | `statenet/src/edge/auth/secrets.ts`, `state-sync/src/authority/` |
| Timers | `after` on a transition and `debounce` on a trigger, at most 24 h, held in memory | `stateui-app/src/core/logic/types.ts`, `AppLogic.ts` |
| Data | `query` (filter, sort, window), `save-data`, `delete-data`, `pull-data`, lookup tables, `sum`/`count`/`min`/`max` functions, search over embeddings (`similar`) | `stateui-app`, `stateui-pg` |
| Files | Uploads to S3, CSV, Markdown and JSON import, Word and Excel export | `statenet/src/media/`, `stateui-folio` |
| Identity and rights | LinkedIn, mail link, org OIDC and SAML, SCIM, org roles, rights down to a field of a record, approval requests | `statenet/src/edge/auth/`, `edge/scim/`, [statenet-record-field-rights.md](statenet-record-field-rights.md) |
| Mail | `ServerMail` over `MailDelivery` (SES): invites, sign-in links, feedback and notices | `statenet/src/edge/hardip/mail/serverMail.ts` |
| Inbound | Stripe's billing webhook only | `statenet/src/edge/server/billingRoutes.ts` |
| History | `@history`, the undo history of document writes, the audit log of org and admin events | [instance-layers-and-history.md](instance-layers-and-history.md) |

## The gaps

### G1. Who the person is, in logic

App logic cannot read who is using it. Nothing links an owner number to a party, so an app cannot mark "my" records,
fill a "created by" field honestly or show a person's role.

- The host sets `$.runtime.me` on mount: owner number, party, name, workspace, role. `$.runtime` never syncs, so it is the
  person's own.
- A workspace keeps one `common.identity.account` record per member, linking the owner number to a party. It is made
  when a person joins (invite or SCIM).
- A model field may be **stamped**: `stamp: 'actor'` (the party of `change.actor`) or `stamp: 'now'`. The authority
  sets it when a record is added and refuses any other value. This makes "created by" and "sent by" fields honest in
  every app, not only in chat.

### G2. Durable jobs and schedules

Timers live in memory, stop at 24 hours and are lost on a restart. Nothing runs while an app is not loaded.

- A job store in Postgres (statenet-pg). Triggers: `at` (a date-time, from a record field or a value), `every` (a cron
  expression), and `after` with no 24-hour cap.
- A due job loads the app's server logic, raises the job's event and ends. The server-lane `after` moves onto it.
- At least once, with an idempotency key per run. A failed run retries with backoff up to a limit, then shows in the
  app's events as failed.

### G3. Inbound events

Nothing receives a webhook for an app, so payments, deliveries, form services, chat and mail providers cannot reach it.

- A connection may have **hooks**: each gets a URL (`/hooks/<id>`, the id unguessable) and a check: a signature
  scheme described as data (P1 below) or a token.
- A request that passes is stored first, answered with 2xx, then handled. Handling maps the body (G4's mapping) into a
  record of a dataset or raises an event on the app's server logic.
- Caps on body size and on events a minute per hook. Bodies are never logged.

### G4. Connection depth: a configurable REST system

The `http` effect covers simple JSON APIs. Most real APIs need more.

- **Headers:** static and templated headers per connection and per endpoint (`Accept`, an API version, a tenant id).
  A header may name a connection secret but never shows its value.
- **Mapping:** an endpoint's `map` turns each item of the answer into a record: field name to an expression over the
  item. The same mapping serves G3's hooks. Today a logic table or rule has to reshape the answer.
- **Pages:** pagination kinds `cursor`, `page`, `offset` and `link` (the `Link` header), with a cap on pages a call.
- **Bodies:** form-encoded and text bodies beside JSON; text and CSV answers.
- **Retry:** idempotent methods retry on 429 and 5xx with backoff, honouring `Retry-After`.
- **A person's own connection:** a connection scoped to one person (their Gmail, their calendar), used only by logic
  running for that person. Workspace connections stay as they are.
- **Templates:** library parts that hold a connection's base URL, auth kind, endpoints, maps and hooks for common
  APIs. Building with one is taking the part and entering a key or signing in. No library part uses the `http` effect
  today.

### G5. Notices: mail, push and stored notifications

`notify` only reaches views that are open. Apps cannot send mail, and there is no push.

- A stored **notice** per person (app, title, link, read), shown as a count in Magnetic's shell.
- A `notice` command in logic addresses members of the workspace by party, never free addresses, so an app cannot
  send spam.
- Delivery by the person's preference: in the shell only, mail (a generic template through `ServerMail`), or Web Push
  (VAPID and a service worker).
- Texts and outside addresses go through connection templates ([communication.md](communication.md)), not here.

### G6. A model call from an app

An app can search by meaning but cannot ask a model to classify, extract, summarize or draft.

- A server effect `$.functions.host.ask`: a named prompt part, the input, and a model of the answer. The answer is
  JSON checked against that model before it is written.
- Behind a port in statenet (`EdgeModelProvider`), with its adapter in statenet-server, so statenet does not depend on
  magnetic-agent.
- Charged to the owner's agent budget, with a per-app rate limit. Prompts and answers are never logged.

### G7. Payments for apps

Not hard IP (owner, 2026-12-29: "payments is a REST endpoint"). A Stripe connection template, a hook mapping and a
library `payment` module are library data built through the MCP, on G3, G4 and P1–P3 below. That a payment's state
only moves forward is a machine in the module. Checkout is a `leave` to the hosts the template lists.

### G8. Audit trail of app data

Only org and admin events are logged.

- Per dataset, an opt-in change log: who (party), when, which path and whether it was added, changed or deleted.
  Values of `sensitive` fields are left out.
- A retention setting per workspace, and a history component to show it.
- This is the audit trail that "Regulated data" in [business-blocks.md](business-blocks.md) needs.

### G9. Data and documents

- **Grouping:** `query` with `group` and aggregates (sum, count, min, max, average), for summaries and pivots.
- **PDF on the server:** render a `document` or `slideDeck` to PDF. statenet-server already runs a Chromium for the
  agent's browser.
- **Import of Word and xlsx:** readers in stateui-folio beside its writers.
- **Recurrence:** RRULE expansion as expression functions, for calendars and schedules (G2).
- **Geocoding:** a connection template (G4), not built-in code.

The protocol bridges in [business-blocks.md](business-blocks.md) (IMAP and SMTP, CalDAV's `PROPFIND` and `REPORT`, a
device connection kind) stay there.

## Providers are templates

Asked for on 2026-12-29: "Again, payments is a REST endpoint. The Stripe \"signature verifier\" I'm sure is a API call
as well." Then: "Yes, replace them."

A provider an app uses is configuration, never code: no such provider is named in statenet or statenet-server.
Magnetic's own billing, sign-in and mail are the platform's and keep their code. Stripe, Gmail, JMAP, Twilio texts and
calls, Deepgram and ElevenLabs are **connection templates**, records of the library dataset
`universal.connection.templates` (owner 4, the library built by stateui-mcp's `library:build`) written through the MCP,
with library logic modules for what an app does with them (a payment's states, a conversation's messages). The edge
reads its templates from that dataset. The channel ports (`EdgeChannel`, `EdgeCall`, `EdgeTranscriber`, `EdgeSpeaker`),
their adapters, the `channel` effect and the named verifiers are removed. What the templates need that G3 and G4 lacked
are five generic primitives:

- **P1. Signature schemes as data.** A hook's check names what is signed (the raw body, the URL with its sorted form
  parameters, a timestamp joined to the body), the hash (HMAC-SHA1, HMAC-SHA256), the encoding (hex, base64), the
  header and how to read it (`t=…,v1=…`), and a timestamp window that refuses replays. Stripe, Twilio, GitHub and
  Slack are each a few fields of it.
- **P2. Hook replies.** A hook answers with a body it describes: a content type and a text with `{{ }}` over the
  request and records the hook reads by key (TwiML that plays what the app prepared for a call). The reply is computed
  from what is stored; no logic waits inside the request.
- **P3. Binary bodies.** An endpoint can send or receive bytes through the media store (audio to transcribe, speech
  returned), and a stored file can be served at an unguessable public URL that expires, on every server.
- **P4. Cursor sync.** An endpoint can be read as a feed: an `every` job or a hook's nudge calls it with the saved
  cursor, follows its pages, writes each item as a record keyed by the provider's id, and saves the cursor only after
  every record landed, holding a lock per connection.
- **P5. Mail functions.** Pure functions that build and read an RFC 5322 message (headers, text and HTML parts,
  attachments from the media store) and base64url, so sending mail through Gmail or JMAP is a REST call.

## Order

Proposed:

1. **G1**: chat, honest "created by" fields and per-person screens all wait on it.
2. **G4**: makes the REST system the owner asked for, on the existing connections.
3. **G3**: the same mapping, inbound; it unblocks payments, deliveries and outside channels.
4. **G2**: reminders, digests, polling and retries.
5. **G5**: notices, which use G2 for digests.
6. **G6**, **G8**, **G7**, then **G9** as apps need them.

## Rules and Constraints

- No provider an app uses is named in statenet or statenet-server code; they are template records and library modules.
  Magnetic's own billing keeps its Stripe check, beside billing rather than in connections.

- Secrets stay on the server, sealed; logic and the agent see their names only. Values, bodies, prompts and answers
  are never logged.
- Outbound calls keep the `http` effect's guards: https, the connection's own host, no private addresses, timeouts,
  size and rate limits.
- An inbound request is verified and stored before anything acts on it.
- Mappings and templates are expressions through `@punyts/expression`; no `eval`.
- Provider names live in connection templates and adapters, never in app logic.
- Jobs are idempotent: a run may happen more than once.
- An app reaches people of its workspace by party; outside addresses go only through a channel adapter.
- Each piece is a function or a port the operator installs ([stateui-hard-ip.md](stateui-hard-ip.md)); apps name it
  and configure it, and never contain code.

## As built

Built on 2026-12-29 in several sessions, one per gap, then reviewed and fixed together.

- **G1.** `$.runtime.me` (owner number, party, the name the account shows, workspace, role) is set on mount and in the preview
  (`statenet/src/stateui/domain/RuntimeMe.ts`). Parties link owner numbers to `common.identity.account` records
  (`edge/records/stores/accounts/Parties.ts`). Stamped fields (`stamp: 'actor' | 'now'`) are set by the authority
  (`stateui/infrastructure/sync/stamps.ts`). Dataset families in `uses.data` open a private dataset at run time, read
  only by the readers a shared binding lists, and an `add` right adds records without changing others'. Tests:
  stateui-app `blueprint.test.ts`, `model.test.ts`; statenet `AppAuthorities.test.ts`; statenet-server
  `recordRights.test.ts`, `sharing.test.ts`.
- **G2.** `at` and `every` triggers and an uncapped server `after` are durable jobs (`JobStore` port, `JobRunner`,
  `AppWake` raising a named event in an app's server logic, starting its instance), kept in Postgres by `PgJobStore`
  (migration `0007_logic_job.sql`). Cron is UTC only; an `after` on a host with durable jobs is capped at 366 days, and
  a client-lane one keeps the 24-hour in-memory cap. A due run gets its due time; a finished one-off job is removed.
  Tests: stateui-app `jobs.test.ts`; statenet-pg `PgJobStore.test.ts`; stateui-mcp's job runner tests over AppWake, a
  restart included.
- **G3.** Hooks at `/hooks/<id>`: checked (P1), stored in `hook_delivery` (`0006_hook_delivery.sql`) and answered,
  then claimed one at a time and mapped into a record or raised as an outside event at
  `$.raised.app.event.'<name>'`. A request sent again is kept once; floods of unsigned requests are capped. Test:
  statenet-server `src/connections/hooks.test.ts`.
- **G4.** Connections gained headers (named secrets shown by name only), `map`, the four pagination kinds, form and text
  bodies, retry on 429 and 5xx with `Retry-After`, person-scoped connections and templates
  (`statenet/src/edge/connections/`: `httpEffect.ts`, `templates.ts`; the http core's `mapping.ts` in
  `stateui-app/src/core/hardip/http/`; `pinnedTransport` in `statenet/src/edge/hardip/http/transport.ts`). The
  Connections page shows them (magnetic). Tests: `mapping.test.ts`, `templates.test.ts`; statenet-server
  `connections/connections.test.ts`.
- **G5.** Notices, app badges, preferences and push subscriptions (`edge/notices/`, `0008_notice.sql`), the
  `notice` and `badge` logic commands and the `push` browser effect, mail through `ServerMail` and Web Push with
  VAPID (`webPush.ts`, only to known push services). Your apps shows notices and badges. Hosting needs
  `EDGE_VAPID_PUBLIC_KEY`, `EDGE_VAPID_PRIVATE_KEY` and `EDGE_VAPID_SUBJECT` (`statenet-server vapid-keys` makes
  them). Tests: stateui-app `notice.test.ts`; statenet `EdgeNotices.test.ts`, `webPush.test.ts`; statenet-pg
  `PgNoticeStore.test.ts`; statenet-server `notices.test.ts`.
- **G6.** Prompt parts (`PromptPart`, `readPrompt`, `answerSchema`), `ui_prompt_write`, and the `ask` and `pdf` effects
  behind `EdgeModelProvider`, with `ClaudeAskModel` and a Chromium printer in statenet-server. Tests: stateui-app
  `prompt.test.ts`; statenet-server `imagePdf.test.ts`.
- **G7.** The Stripe template record and `business.payment.onlinePayment` with its logic, whose state only moves
  forward (pending, then paid or failed, then refunded). Tide & Timber is paid on delivery. Tests: statenet-server
  `connections/payments.test.ts`.
- **G8.** A dataset part turns its change log on, with a retention set on the Data page; entries in `data_change`
  (`0009_data_change.sql`) credit the person, including for an agent's change, and record the log's start and stop.
  Tests: statenet-pg `PgDataChangeLog.test.ts`; statenet-server `dataChanges.test.ts`.
- **G9.** `query` groups with aggregates; recurrence functions expand RRULEs; Word files and workbooks are read into
  document and sheet state in a worker thread with a heap limit and a timeout. Tests: stateui-app `query.test.ts`,
  `recurrence.test.ts`.
- **P1–P5.** Hook checks are data: `token` or `hmac` with `algorithm`, `encoding`, `signs`, `prefix`, `pairs`,
  `timestampHeader`, `base` and `window` (`signature.ts`). Replies are a content type and a `{{ }}` text
  (`reply.ts`). Media bodies go through the media store, served by `$.functions.host.mediaLink` at expiring URLs
  (`mediaLinks.ts`). Feeds read an endpoint with a saved cursor under a lock per connection (`sync.ts`). The mail
  functions `mailBuild`, `mailRead`, `base64urlEncode` and `base64urlDecode` are built-ins of every expression
  (stateui-app `mail.test.ts`); they raised the core runtime package's gzip gate to 295,500 bytes.
- **Templates.** Fourteen records of `universal.connection.templates` in owner 4 (`statenet/seed/4`), written by
  stateui-mcp's `scripts/library/connectionTemplates.mjs`: github, openweather, mapbox-geocoding, gmail,
  google-calendar, slack, postmark, typeform, stripe, jmap, twilio-sms, twilio-voice, deepgram and elevenlabs. Provider
  credentials are entered per connection. The agent's tools are `connection_templates`, `connection_take`,
  `connection_endpoint_write`, `connection_hook_write` and `connection_feed_run`. The channel ports, adapters and
  the `channel` effect are removed (statenet-pg `0012_drop_channel_record.sql`). Tests: statenet-server
  `connections/communication.test.ts`.
- **Guide.** The logic topic is split into `logic`, `queries` and `schedules`, and a topic's cap is 8,000
  characters (`statenet/src/stateui/infrastructure/mcp/guide.ts`).

What the templates cannot say as data yet: HTTP Basic auth (a key with the prefix `Basic `, the person entering the
base64 of the pair), a hook's own URL in an endpoint body, conditional markup in a reply, feeds over POST or with the
cursor in the body (JMAP's inbox is a plain endpoint), a fetch per feed item (Gmail's messages are fetched in logic),
and forward-only delivery states in a hook (they are library logic).
