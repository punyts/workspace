# An instance's layers, its history and its live reach

Status: designed 2026-12-02. Nothing is built.

Asked for on 2026-12-02: the owner had each of the open questions of
[state-definitions-and-instances.md](state-definitions-and-instances.md) designed. They read:

> - Whether an org may lay team defaults between an app's definition and its members' instances.
> - How much history an instance keeps by default, and when the aggregate compacts it.
> - Whether `@transient` values reach the people a branch is shared with live.

The three are one feature: what an instance is laid over, what of it is kept, and who sees it change. Each section
says what is built today first.

## The layers, in order
Every value a person sees in an app comes from the first of these layers, highest first, that sets it:

1. Branches mounted for the person (`$.mounts`, state-definitions-and-instances.md), in mount order.
2. The person's instance, `<person>/apps/<app>`.
3. The person's settings, for the language and the `mode` and `motion` overlays only
   ([person-settings.md](person-settings.md)).
4. The org's defaults, `<org>/defaults/<app>`, when the app is an org's.
5. The definition, `<owner>/components/<app>` at the version the instance follows.

## Team defaults
Today an instance is laid straight over its definition: `layInstance(base, instance)` (stateui-app
`src/core/snapshot/instance.ts`) on the device and in the instance's authority (statenet `InstanceStart`,
`AppAuthorities`). An org's builders can change only the definition, which changes the app for everyone and needs a
publish.

- **An org keeps defaults for each of its apps at `<org>/defaults/<app>`**, shaped like an instance (`app`,
  `screens`, `theme.active`) and laid by the same function: values, never structure; stale paths kept and not
  applied (`SUI-INSTANCE-STALE`); `_` content only where the definition has the key. It holds no `$.data` (data is
  never shadowed), no route, and no value under a branch the definition marks `@local`, `@secret` or `@transient`:
  the authority refuses those writes.
- **It is laid for every member, by the app's owner.** An instance of an app whose definition is under an org is laid
  over that org's defaults; nothing is written into the member's `$.mounts`, and a member cannot take the layer off,
  only override a value in their own instance. Resetting a value in the instance shows the org's default again.
- **Who writes it**: people who may edit the app (`edit` or `manage`, statenet-permissions.md). The editor gains a
  "Team defaults" mode: the preview runs over `<org>/defaults/<app>` instead of the org's own instance, and writes go
  to the defaults. Changes take effect at once, without a publish; open instances hear them, because the device and
  the instance's authority listen to the layer.
- **Who reads it**: one permission entry made with the org, `read` on `$.defaults` for `members:<org>`.
- `layInstance` takes a list of layers (`layInstances(base, layers)`), lowest first; the runtime's `load` message and
  `InstanceStart` carry the defaults beside the instance.

## History
Today (state-sync `src/authority/Authority.ts`, statenet `AppAuthorities`): an instance's stored namespace is its
current changes over the definition (`state`), the last 1,000 changes for catching clients up (`log`, the
authority's default `logLength`) and the last 100 client changes with what their paths held before, for undo
(`history`, `INSTANCE_HISTORY`). The authority trims both on every change. `@transient` and `@secret` changes are
never kept. The statenet's owner node creates authorities without a history, so undo through a relay finds nothing.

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
- **The owner node keeps the same history**: `StatenetNode` passes `history` for `apps` namespaces, so undo works
  through a relay.
- The org's defaults keep the same window, so a builder can undo a default.

## `@transient` values reach readers live
Today an ephemeral change (a node's `@transient`, an app's `ephemeral` paths) is applied and pushed to every client
of the namespace with `ephemeral: true`, is never saved, and is left out of the saved `log` and `state`; a client
that joins gets the value with its snapshot while the authority holds it. Relays carry the flag through
(state-sync `Relay.ts`, `Cut.ts`). `$peers` is written per app server (`PeerShares`), so a peer on another server of
the placement is not seen; the device's IndexedDB store keeps whatever it receives, ephemeral values included.

- **`@transient` decides storage, not reach.** A transient value reaches, live, everyone who may read its path: a
  `view` link on the owner's instance, a person who mounted a shared branch, a peer through `@share`. It goes no
  further than a stored value at the same path would. `@local` and `@secret` never reach anyone.
- **Never stored anywhere on the way**: not in the aggregate, not in a relay's cache beyond the newest value in
  memory, not in the reader's IndexedDB store or offline queue. The device's store drops changes marked ephemeral.
- **A reader who joins late sees the newest value** while the owner's authority holds it, as the snapshot gives it
  now; after the authority restarts the value is gone, as it is for the owner.
- **Writes from a reader** to a transient path of a branch mounted with write go through to the owner's authority,
  as writes to a shared branch do, and are pushed, not saved.
- **Rate**: the browser coalesces changes to a transient path to at most 30 a second (statenet-direction.md,
  "Transport and encoding"); the newest value always goes.
- **Peers across servers**: the meeting point is the authority of the value peers share (`peers of .board` is the
  board's record, at its data owner). Each server running an instance with that value writes the instance's address
  under the record's transient `$.peers` there; servers listen to it and to each listed instance's shared branch,
  through the relays, with the `@share` entries as the right. `PeerShares` then groups by what it hears, not by
  what runs on its own server.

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

## Decisions
- **Whether an org's groups get defaults of their own.** Not now (owner, 2026-12-02: "Accept all five recommendations"). One layer per org covers a team of the
  size Magnetic's orgs are; group layers (`<org>/groups/<group>/defaults/<app>`, laid in group order) can follow
  when an org asks for them.
- **Whether an org may lock a default so members cannot override it.** No (owner, 2026-12-02: "Accept all five recommendations"). A value everyone must have
  belongs in the definition; defaults stay defaults, as every value of an instance may be overridden (owner,
  2026-11-25).
- **Whether history is bounded by age as well as count.** Count only (100) (owner, 2026-12-02: "Accept all five recommendations"). An age limit needs a clock on
  every load and adds a second rule to explain; a person clears history by resetting the app.
