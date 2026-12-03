# An instance's layers, its history and its live reach

Status: built 2026-12-02: team defaults, the history window, `@history`, transient values kept off devices and peers
across servers. Mounts (layer 1) are not built.

Asked for on 2026-12-02: the owner had each of the open questions of
[state-definitions-and-instances.md](state-definitions-and-instances.md) designed. They read:

> - Whether an org may lay team defaults between an app's definition and its members' instances.
> - How much history an instance keeps by default, and when the aggregate compacts it.
> - Whether `@transient` values reach the people a branch is shared with live.

The three are one feature: what an instance is laid over, what of it is kept, and who sees it change.

## The layers, in order
Every value a person sees in an app comes from the first of these layers, highest first, that sets it:

1. Branches mounted for the person (`$.mounts`, state-definitions-and-instances.md), in mount order.
2. The person's instance, `<person>/apps/<app>`.
3. The person's settings, for the language and the `mode` and `motion` overlays only
   ([person-settings.md](person-settings.md)).
4. The org's defaults, `<org>/defaults/<app>`, when the app is an org's.
5. The definition, `<owner>/components/<app>` at the version the instance follows.

## Team defaults
- **An org keeps defaults for each of its apps at `<org>/defaults/<app>`**, shaped like an instance (`app`,
  `screens`, `theme.active`) and laid by the same function: values, never structure; stale paths kept and not
  applied (`SUI-INSTANCE-STALE`); `_` content only where the definition has the key. It holds no `$.data` (data is
  never shadowed), no route, and no value under a branch the definition marks `@local`, `@secret` or `@transient`:
  the authority refuses those writes.
- **It is laid for every member, by the app's owner.** An instance of an app whose definition is under an org is laid
  over that org's defaults; nothing is written into the member's `$.mounts`, and a member cannot take the layer off,
  only override a value in their own instance. Resetting a value in the instance shows the org's default again.
  The member's instance authority follows the defaults through the relay (`DefaultsLayer`) and holds them at
  `$.defaults`, read only and ephemeral; the device lays `$.defaults` under the instance, and the host loads the app
  again when they change.
- **Who writes it**: people who may edit the app (`edit` or `manage`, statenet-permissions.md). The editor has a
  "Team defaults" switch on the Share sheet (org apps only): the preview then runs over `<org>/defaults/<app>`
  (`?defaults=1`) instead of the org's own instance, and writes go to the defaults. Changes take effect at once, without a publish; open instances hear them, because the device and
  the instance's authority listen to the layer.
- **Who reads it**: one permission entry made with the org, `read` on `$.defaults` for `members:<org>`.
- `layInstances(base, layers)` lays a list of layers, lowest first; the runtime's `load` message carries the defaults
  beside the instance (`defaults`), and `mountApp` takes `layers`.

## History
An instance's stored namespace is its current changes over the definition (`state`), the changes for catching clients
up (`log`) and the last client changes with what their paths held before, for undo (`history`). `@transient` and
`@secret` changes are never kept.

- **An instance keeps its last 100 changes by default**, as built, saved with the namespace so undo survives a
  reload and a restart. A reset is a change like any other and can be undone.
- **A definition may take a branch out of history** with `@history = "none"` (or a list of the children it marks), a
  new key of the closed metadata list, read from definitions only. A scroll position, a selection or the view of a
  board is then saved but never undone; undo skips it. No branch can ask for more than the instance's window.
- **The catch-up log of an instance is as long as its history** (100), not 1,000: a client further behind gets a
  snapshot. Data namespaces keep 1,000.
- **Compacting is trimming.** The stored `state` is already the instance's changes applied, so a change that falls
  out of the window has nothing to fold: it is dropped from `history` and `log`. The authority trims as it does now;
  the aggregate trims a namespace it saves whose history is longer than the window (one saved before a definition
  added `@history`, or by an older node). Nothing else runs on a schedule.
- **The owner node keeps the same history**: undo and redo from a view at another server are tunnelled to the
  instance's authority, which keeps the window; an owner node without a host of its own (`createLocalNode`) gives
  instance and defaults namespaces the same window (`instanceHistory`).
- The org's defaults keep the same window, so a builder can undo a default.

## `@transient` values reach readers live
An ephemeral change (a node's `@transient`, an app's `ephemeral` paths) is applied and pushed to every client of the
namespace with `ephemeral: true`, is never saved, and is left out of the saved `log` and `state`; a client that joins
gets the value with its snapshot while the authority holds it. Relays carry the flag through (state-sync `Relay.ts`,
`Cut.ts`).

- **`@transient` decides storage, not reach.** A transient value reaches, live, everyone who may read its path: a
  `view` link on the owner's instance, a person who mounted a shared branch, a peer through `@share`. It goes no
  further than a stored value at the same path would. `@local` and `@secret` never reach anyone.
- **Never stored anywhere on the way**: not in the aggregate, not in a relay's cache beyond the newest value in
  memory, not in the reader's IndexedDB store or offline queue. The sync client leaves ephemeral paths (the
  document's, `$.defaults`, and every path the authority marked ephemeral) out of the saved confirmed state and the
  saved outbox, and drops its own unsent ephemeral changes when the connection closes. A state saved without values
  it had is saved at revision 0, so the next start asks for a snapshot, which has them. A relay's log keeps only the
  newest value of an ephemeral path: an older entry at the path takes the newest value, so a listener caught up from
  the log still replays every revision.
- **A reader who joins late sees the newest value** while the owner's authority holds it, as the snapshot gives it
  now; after the authority restarts the value is gone, as it is for the owner.
- **Writes from a reader** to a transient path of a branch mounted with write go through to the owner's authority,
  as writes to a shared branch do, and are pushed, not saved.
- **Rate**: the browser coalesces changes to a transient path to at most 30 a second (statenet-direction.md,
  "Transport and encoding"); the newest value always goes.
- **Peers across servers**: with a placement, the servers running instances of one app meet at a memory-only
  namespace of the app's owner, `<owner>/peers/<appId>`, run by whichever server the placement makes its owner
  (`PeerMeetings`). Each server writes its members of the app (person, each shared branch's `by` value and value)
  at `$.servers.<server>` with the time, again every 10 seconds, and hears the others' entries younger than 30
  seconds (`SyncPeerMeeting`). `PeerShares` lays what it hears beside its own members, so a peer on another server is
  seen. On one server there is no meeting.

## Rules and Constraints
- The layers are, lowest first: definition, org defaults, person settings (language, `mode`, `motion`), the person's
  instance, mounts. A higher layer wins at the paths it sets; a reset deletes only the instance's entry.
- An org's defaults change values, never structure, and hold no data, route, `@local`, `@secret` or `@transient`
  value; they are written only by people who may edit the app.
- History is a window of the newest changes (100 by default); the stored state is never rebuilt from it, and nothing
  outside the window is kept. `@history = "none"`, `@transient`, `@secret` and `@local` values are never in it.
- Metadata (`@history` included) is read from definitions only.
- `@transient` changes storage only: a transient value reaches exactly the readers a stored value at its path would,
  and is never written to disk by any node or device.
- Loading, replaying or undoing changes still fires no logic.

## As built
- stateui-app: `src/core/snapshot/instance.ts` (`layInstances`), `src/dom/mount/mountApp.ts` and `types.ts`
  (`layers`), `src/runtime/createRuntime.ts`, `messages.ts`, `validate.ts` (`defaults` in `load`);
  `src/core/types.ts` (`@history`, `noHistory`), `src/core/meta/metadataPaths.ts`, `src/core/assemble/assembleApp.ts`,
  `src/core/validate/document.ts`, `src/core/shape/validate.ts`. Tests: `instance.test.ts`, `instance.browser.test.ts`,
  `metadataPaths.test.ts`, `on/ids.test.ts`, `limits.test.ts`.
- state-sync: `src/authority/Authority.ts` (`noHistory`, stored history filtered and trimmed on load),
  `src/authority/Ownership.ts` (`history` for a plain host), `src/authority/Relay.ts` (newest ephemeral value),
  `src/Client.ts` (`ephemeral`, `ephemeralEveryMs`). Tests: `History.test.ts`, `Ownership.test.ts`, `Relay.test.ts`,
  `Client.meta.test.ts`.
- statenet: `src/stateui/infrastructure/sync/DefaultsLayer.ts`, `AppAuthorities.ts` (`openDefaults`, history and
  `noHistory`), `AuthorityInstanceStates.ts`, `FileNamespaceStorage.ts` (history saved, values only for defaults),
  `PeerShares.ts` (`PeerMeeting`), `PeerMeeting.ts`; `src/stateui/domain/InstanceKey.ts` (`defaultsPersonOf`),
  `StateAddress.ts` (`defaults`, `peers`); `src/stateui/config/workspaceServices.ts` (`teamDefaults`, meetings);
  `src/stateui/browser/host.ts` (defaults in `load`, ephemeral paths); `src/edge/server/startEdge.ts`,
  `src/edge/http/shell.ts` (`?defaults=1`), `src/edge/editor/EditorApp.ts`, `src/edge/grants/StateGrants.ts`,
  `src/mesh/LocalNode.ts` (`instanceHistory`). Tests: `DefaultsLayer.test.ts`, `AppAuthorities.test.ts`,
  `PeerShares.test.ts`, `StateAddress.test.ts`.
- statenet-pg: `migrations/0001_state.sql` (`namespace_head.history`), `src/state/PgDirectory.ts` (`HISTORY_WINDOW`),
  `edge-migrations/0001_edge.sql` and `src/edge/orgs/Orgs.ts` (the `defaults` permission entry). Test:
  `src/state/directory.test.ts`.
- stateui-mcp: `scripts/system/editor/editor.mjs` and `texts.mjs` (the Team defaults switch); the system seed in
  statenet `seed/1`.
- Tests of team defaults over the edge: stateui-pg `src/serve/server/teamDefaults.test.ts` (`?defaults=1` runs an org
  app over the org's defaults only for someone who may edit it; a personal app ignores it; a default the builder
  writes reaches a member's `$.defaults` live, read only) and e2e `defaults.spec.ts` (a builder's change in Team
  defaults mode is a member's starting value, and reaches them live).

## Proposed, not yet decided
- **The peers' meeting is at the app's owner, not at the shared record's authority.** The design names the record's
  data owner; built, servers meet at `<owner>/peers/<appId>`, one namespace per app, because the `by` value need not
  be a record and the app's owner is known to every server running it.
- **Stale meeting entries expire by lease** (30 seconds, renewed every 10); a server that stops without leaving drops
  out then. Server clocks are assumed close.
- **No grant check between servers in the meeting.** Servers of one placement trust each other, as they do for
  tunnelled sessions; the `@share` entries decide what each server publishes.
- **Defaults reach server logic only as `$.defaults`.** The device lays them; the instance's own logic reads
  `$.defaults.<path>` and does not see them laid.
- **A reload of an instance with ephemeral values asks for a snapshot**, since the state is saved at revision 0.
  Every member of an org app saves `$.defaults` this way, so each reload of an org app takes a snapshot.
- **`@history` cannot be marked in a component's `state.json`**; it is read from an app's nodes only.
- **Undo of a kept change at an ancestor path puts back the children marked `@history = "none"` too**, as they were
  when that change was made: `before` is the whole value of the change's path.
- **The defaults permission entry is documentary.** Server-side reads (the `DefaultsLayer` subscriptions) are trusted;
  the entry records who may read `$.defaults`. Members cannot remove it (`StateGrants` refuses to revoke it).
- **A data write in Team defaults mode is refused**, including one the app's logic makes in the preview; the builder
  sees the refusal.
- **Mounts (layer 1) are not built.**

## Decisions
- **Whether an org's groups get defaults of their own.** Not now (owner, 2026-12-02: "Accept all five recommendations"). One layer per org covers a team of the
  size Magnetic's orgs are; group layers (`<org>/groups/<group>/defaults/<app>`, laid in group order) can follow
  when an org asks for them.
- **Whether an org may lock a default so members cannot override it.** No (owner, 2026-12-02: "Accept all five recommendations"). A value everyone must have
  belongs in the definition; defaults stay defaults, as every value of an instance may be overridden (owner,
  2026-11-25).
- **Whether history is bounded by age as well as count.** Count only (100) (owner, 2026-12-02: "Accept all five recommendations"). An age limit needs a clock on
  every load and adds a second rule to explain; a person clears history by resetting the app.
