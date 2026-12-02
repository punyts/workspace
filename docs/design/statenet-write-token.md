# The write token

Status: designed (2026-11-29); nothing built. Stage 1 of [statenet-seed.md](statenet-seed.md) is rebuilt on it.

Asked for on 2026-11-29, after a stage-1 build wrote part namespaces straight to storage: "We could say that the device
with the write token is the authority for that state path until the token is returned." Then: "In a way this is a
distributed state machine. Yes, the data is persisted in a database, but it lives on the net."

## The design

### State lives on the net
Every namespace is a state machine. Its changes are ordered by one authority, which applies them in turn; the order is
the machine's history. The database is where that history is kept durable (through an aggregate,
[statenet-network.md](statenet-network.md)), not where the state lives: the state lives with whoever holds its
authority, and that place moves.

| Holder of the authority | When | How it moves |
|---|---|---|
| The owner's node | By default | Between nodes by epoch: `claim`, `handoff` (built, statenet-network.md) |
| A device | While it holds the write token for the path | Taken from the owner's node and returned to it (this design) |

Nothing writes a namespace's storage but the aggregate, on a batch from the authority. Everyone else sends changes to
the authority: with a token signed from a permission entry with `write`, or as a request that waits for the owner
([statenet-requests.md](statenet-requests.md)).

### The token
A write token names a path (an address, and a path under its `$`, or a prefix of addresses such as
`<owner>/component/`), the device that holds it (its key, so the token is useless to anyone else), an epoch, a lease,
and the permission entry it was granted from. The owner's node signs it.

- **Take.** A device asks its node for the token for a path. The node checks the device's person holds `write` on the
  path, that no token overlaps it, and that the owner's policy allows a device to take it. It stops ordering the path,
  moves its epoch on, and hands the device the path's state at its revision with the token.
- **Hold.** The device orders and applies every change to the path, offline too. Others' changes to the path go to the
  device while it is reachable and wait at the node while it is not. The device streams what it applied back to the
  node whenever it is connected; the node sends it on to the aggregate and to readers, so readers see the path as of
  the last change the device sent.
- **Return.** The device sends what it has not sent yet and gives the token back. The node writes it as one aggregate
  batch, so a step that changed several namespaces under the path (a rename, an app moved between owners) lands whole,
  then orders the path again at the next epoch.
- **Lease.** A token taken online lasts 5 minutes, renewed by the device's heartbeat. A device that expects to go
  offline asks for an offline lease, 24 hours by default, which the permission entry and the owner's policy may
  shorten.
- **Recall.** The owner, or revoking the entry it was granted from, recalls a token. A connected device returns it at
  once. A lease that ends or a recall that finds the device away fences the token: the node moves the epoch on and
  orders the path again from the last change the device sent. Changes the device applied after that come back, when it
  reconnects, as requests the owner decides.
- **Whole return only.** A token is returned whole. A device that wants a narrower path takes a narrower token.
- **No overlap.** A token covers what its scope matches and everything under it. A take whose scope overlaps a held
  token's waits for it, or is refused when the holder is away.

### Scopes
A token's scope is a list of entries, each an address (or an address prefix) and a path pattern under its `$`. A
pattern's segments are literal keys, `*` (any one key) or `**` (any depth, last segment only): `$.screens.*.children`,
`$.data.records.**`, or `$` for the whole namespace (owner, 2026-11-29: "It would be easy to authorize parts of path,
with wildcards").

- **Access.** The take is allowed when the person's `write` entries cover every path the pattern can match: an entry's
  pattern covers the token's when it matches the token's pattern segment by segment, `*` covering `*` or a key, `**`
  covering the rest.
- **Overlap.** Two scopes overlap when some path matches both, or a path one matches is an ancestor of a path the
  other matches. Checked segment by segment: a literal meets `*` or the same literal, `**` meets anything.
- **Ordering part of a namespace.** The node keeps ordering the namespace. A change under a held pattern is ordered by
  the device and folded into the namespace's history when it reaches the node, under the next revision; since the
  held paths are disjoint from everything else the node orders, the two orders commute. The node does not order a
  change that touches a held path or replaces or removes one of its ancestors: it goes to the device while it is
  reachable and waits at the node while it is not. A device reads the rest of the namespace as any reader does.
- **Fencing.** A token is fenced by its own epoch, not the namespace's: the node stops folding its changes in and
  orders its paths again; the device's later changes under it come back as requests.
- **Whole namespaces.** A scope of `$` over an address, or an address prefix, hands over whole namespaces; the node
  then stops ordering them, as for any held scope.

### Steps that touch several namespaces
A device that holds a token over the namespaces a step touches makes the step locally and returns it whole. Without a
token, the owner's node makes it: it holds the authority for its owner's paths, so it applies the step and sends it as
one batch. The owner's index of parts (`<owner>/system/parts`, [statenet-patterns.md](statenet-patterns.md)) is derived
by the owner's node from each part's `@part`, so no step writes it.

## Stages
1. state-sync: an authority handed to a client and back (state at a revision, the epoch, changes streamed and returned),
   and a client that orders changes it holds the authority for.
2. statenet: tokens (take, renew, return, recall, fence), held changes at the node, the aggregate's batch over several
   addresses of one owner, the derived part index.
3. stateui-mcp and Magnetic: parts written as changes to the owner's authority; the agent edge takes a token for a step
   that touches several parts. Then stage 1 of statenet-seed.md is rebuilt on it.

## Decisions
- Each change carries an `actor` (a person or agent id, never a name), set by the node from the session or token and
  kept in the log and the read model, so audit and history name who acted, not only the owner (owner, 2026-12-01,
  accepting the recommendation). Built (2026-12-01, "As built: the actor"). A server's write through the node gives
  no access of its own: the node's `write` takes the access it is given, and its actor with it, and never assumes the
  address's owner.
- A device holding the write token for a path is the authority for it until the token is returned (owner, 2026-11-29).
- State lives on the net; the database keeps it durable (owner, 2026-11-29).
- The part index is derived by the owner's node; steps over several namespaces land whole through the token or the
  owner's node, not through locks on storage (owner, 2026-11-29, accepting the recommendations).
- Changes a device applied after its token was fenced come back as requests (owner, 2026-11-29).
- A token's scope is path patterns with wildcards, so a device can hold part of a namespace while the node orders the
  rest (owner, 2026-11-29).
- Leases: 5 minutes online with heartbeat, 24 hours offline by default; tokens are returned whole (owner, 2026-11-29,
  accepting the recommendations).

## As built: the actor
Asked for on 2026-12-01 (the decision above). The authority sets `actor` on every change it accepts; nothing a client
or device sends decides it.

- **Where it comes from.** A session's or caller's `Access`: `actorOf(access)` is `access.agent` when an agent acts
  for the subject (access is still checked as the subject's), else `access.subject`. A server write's `actor`
  (`ServerWrite.actor`), absent for the node's own logic. An approved request: its requester (`StoredRequest.actor`),
  not the approver, who stays `decidedBy`. Undo and redo: the session that sent them. A write token's changes: the
  writer of a change the node forwarded to the device, else the token's holder (`WriteTokenClaims.agent`, else
  `subject`); the node replaces whatever actor the device put on them.
- **A client cannot set it.** A client change's wire form has no place for it; `submit` and `order` refuse a change
  carrying one as `invalid`; a device's batches are re-acted by the node before `accept` and `fold`.
- **Where it is kept.** `RevisedChange.actor` in the authority's log, history and pushed `changes` (wire: op plus 8,
  the actor after `base`; still protocol 4, since every end is built from `develop`), the aggregate's saves, and in
  Postgres `state_change.actor` per logged change and `state_node.actor` per row (the newest change of the save that
  wrote it). `NamespaceSave.changes` hands a save's changes with their actors to `onSave` for a read model.
  Reports never name actors.
- **Files.** state-sync: `src/Change.ts` (`ActedChange`, `RevisedChange.actor`), `src/authority/Grants.ts`
  (`Access.agent`, `actorOf`), `src/authority/Authority.ts`, `src/authority/NamespaceStorage.ts`, `src/Wire.ts`,
  `src/Validate.ts`, `src/Messages.ts`, `src/authority/Relay.ts`, `src/authority/Cut.ts`. statenet:
  `src/mesh/WriteTokens.ts` (`session(send, subject, agent?)`), `src/mesh/TokenServer.ts` (`agentOf`),
  `src/mesh/LocalNode.ts` (`device(subject, agent?)`). statenet-pg: `migrations/0001_state.sql` (baseline: `actor`
  on both tables, `merge` admitted in `state_change`), `src/state/PgDirectory.ts`, `src/state/PgStateStore.ts`
  (`actor` option).
- **Tests.** state-sync `src/authority/Actor.test.ts` (8) and `src/Wire.test.ts`; statenet
  `src/mesh/writeTokens.test.ts` ("actor", 3); statenet-pg `src/state/directory.test.ts` ("PgEpochStorage actors")
  and `src/state/state.test.ts`.
- **Wired in the consumers** (2026-12-01):
  - Magnetic: each agent signed in as a person has an id (`agent_token.agent_id`, a UUID kept across refreshes;
    `AgentTokens.find` answers `agentId`). The token socket (statenet `src/node/WriteTokenHost.ts` since stage 5b, `agentOf`) takes an
    agent's bearer access token as its person, with the agent's id as the actor; a person's device's changes name the
    person's owner number. `WriteTokenHost.device(subject, agent?)` and `workspaceNode` (`@punyts/statenet/stateui`) pass the agent
    to `inProcessDevices`, and `workspaceNode`'s `write` keeps the access it is given. `StateWriter` writes no changes
    of its own (it loads and saves stored namespaces through the aggregate, whose logs keep their actors), and
    `src/orgs/Instances.ts` and `src/orgs/Lifecycle.ts` only read through `PgStateStore`, so neither has an actor to
    pass. Tests: `src/server/writeTokens.test.ts` ("should log a person's device's changes as the person's, and an
    agent's as the agent's"), `statenet-pg/src/edge/accounts/agentTokens.test.ts`.
  - stateui-pg `src/parts/partReadModel.ts`: `part.updated_by` is the actor of the newest change of the save that
    wrote the row; a save without changes keeps it. Test: `src/parts/partChanges.test.ts`.
  - The client protocol's subjects are owner numbers in Magnetic (`OwnerNumbers.nameOf`), so actors are ids; an
    agent's is its UUID, never a display name.
  - stateui-mcp (2026-12-01): `createServices({ agent })` and `statenetParts({ agent })` take a function answering the
    agent acting at the moment; `src/infrastructure/statenet/partNode.ts` sends part writes as `{ subject: owner,
    agent }` and takes step devices as `device(owner, agent)`, and the owner acts while it answers undefined. Test:
    `src/config/statenetParts.test.ts`.
  - Magnetic (2026-12-01): `src/agent/acting.ts` keeps the acting agent in an `AsyncLocalStorage`; `/agent/call` runs
    each tool as the bearer token's agent (`asAgent`), a turn of Magnetic's own agent runs as `MAGNETIC_AGENT_ID`,
    and every workspace's services read `actingAgent`. Test: `src/server/agent.test.ts` ("should name the agent as
    the actor of the parts its tool calls write, and the person of the parts they write").

## Rules and Constraints
- One authority per path at a time; tokens never overlap.
- Only the aggregate writes state storage, and only from the authority's batches under the current epoch.
- A token is bound to its device's key and to the entry it came from; revoking the entry recalls it.
- A fenced device's later changes are requests, never writes.
- Readers never see a change the authority has not sent.
- A change's actor is set by the node that orders it, from the session, the token or the server write, never by a client
  or device; it is an id, never a name, and never reported.
