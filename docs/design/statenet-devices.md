# Statenet devices: robots, boards and FPGAs as nodes and clients

Status: design, not built. Direction for later work; nothing here is scheduled.

Asked for on 2026-12-29, after the lookup-table discussion: "Notice the FPGA terms? That's because I'd love to run this
on a FPGA at some point. Hard IP that we create would be hard IP available to the chip." Then: "I don't mean that the
entire statenet needs to operate on an FPGA. The FPGA would be a node on the statenet, maybe an edge running logic, and
listening and emitting statenet events. It could also be a client, like a robot running statenet programs and
interacting with the edge." Then: "write the statenet devices design doc".

## The idea

A device is hardware that joins the statenet: a board, a robot, a gateway, an FPGA. It runs part of an app's logic
close to its sensors and actuators, and syncs with the rest of the statenet through the same changes, rights and
paths as a browser or a node. StateUI logic already has the shape hardware has: a change arrives on a path, logic
fires, outputs are written to paths. A device runs that loop locally, fast and without the network, and the server
stays the authority for everything the device does not hold.

A device is one of two things (owner, 2026-12-29), and runs the logic lanes that already exist:
- **A client**, like a browser: a robot that runs the app's client-lane logic (`runs: 'client'`), reads and writes
  its paths, and is checked by the authority like any other writer.
- **A server**: a node that runs the server lane (`runs: 'server'`) for the paths it holds authority for, listening
  for and emitting statenet changes, such as an FPGA that serves lookups or control loops on the network.

There is no device lane: acting as a client or as a server already says where logic runs (owner, 2026-12-29: "it's
either acting as a client or a server").

## What exists

| Need | Already in | Notes |
|---|---|---|
| The logic engine outside a browser | stateui-app `/core` | DOM-free; server-lane logic already runs it in Node (`AppLogic`) |
| A sync client outside a browser | state-sync `Client` | Runs in Node; ephemeral sends are spaced 33 ms apart |
| Lanes for logic | `runs: 'server' \| 'browser'` on each unit | Renamed `'client'` (below); a client device runs the client lane, a server device the server lane |
| Identity of a writer | statenet certificates, grants, `change.actor` | A device is an actor with its own grants |
| A device holding authority for a path | [statenet-write-token.md](statenet-write-token.md) | Designed, not built: take, hold offline, return, lease, recall |
| Relays between nodes and clients | [statenet-relays.md](statenet-relays.md) | Where a format translation for small devices would sit |
| Shared live values | `@share`, `$peers` | For telemetry other people watch without storing it |
| Finite, pure logic | lookup tables, machines, pure computes | [stateui-lookup-tables.md](stateui-lookup-tables.md) builds tables as values computed up front |
| Devices in the catalog | [business-blocks.md](business-blocks.md) Platform work | "a model and connection kind for devices" (card terminals, printers, scanners) |

## Design

### As a client

The lane once named `runs: 'browser'` is now `runs: 'client'` (owner, 2026-12-29: "maybe we don't call it browser lane, maybe
client lane?"): it is logic that runs where a person or device uses the app, of which a browser is one case. The
`browser` effect kind keeps its name, since its effects need a browser.

A client device runs the app's client-lane logic in its own instance, as a browser does, with no DOM: the
`browser` effects (clipboard, kept values, address, icons) and `push` are not available on it, and a unit that needs
them fails on the device as it would in a browser without them. Its writes go to the authority and are checked like
any client's.

### As a server

A server device runs the server lane for the paths it holds authority for. A device running a control loop cannot
wait on the network for every change, so it takes the [write token](statenet-write-token.md) for its own paths
(`$.data.devices.'id'.**`): while it holds the token it is the authority there, orders those changes itself, offline
too, runs their server-lane logic, and streams what it applied to its node when connected. The token's lease and
recall bound how long a lost device keeps authority. Server-lane units that need what only the platform's servers
hold (connections, secrets, `ask`, `pdf`, durable jobs) stay on those servers; validation says which units a device
can serve.

### What syncs

- **Synced:** what people and other logic need at human speed: mode, state of machines, summaries, alarms, commands.
- **Shared, not stored:** live values watched by people, through `@share`, at the client's rate.
- **Local only:** samples and inner loop values. A device writes summaries (a moving average, a maximum, a count
  over a window) as logic outputs, not every sample.

### The binding manifest

A manifest maps paths to the device's own inputs and outputs: a sensor's register or stream, an actuator's, with
each value's encoding (an enum's codes, a fixed-point width, a unit). The device's runtime writes a sensor reading to
its path as a change and drives an actuator from its path. The manifest is a part the agent writes through the MCP,
like a model, and belongs to the device connection kind.

### The logic a chip can run

For a device whose logic runs in an FPGA's fabric, a subset of StateUI logic compiles to hardware:
- lookup tables with finite inputs, as LUTs or block RAM;
- machines with finite states, as FSMs;
- pure computes over fixed-width numbers, as pipelined arithmetic;
- enumerations and strings as interned integer codes, which tables already use as positions.

Validation can mark a logic module as fitting the subset. The tables are built from a typed intermediate form
(cells, encodings, value widths, the dataflow between tables) that the JavaScript build reads today and a WebAssembly
or hardware backend could read later. What StateUI calls hard IP becomes soft IP in FPGA terms, synthesized into the
fabric; the chip's own hard IP (PCIe, Ethernet, DSP blocks) is the plumbing around it.

A device node implements the hard IP catalog (`stateui-hard-ip-catalog.md`): each primitive with an adapter of its own
where it has the hardware, and as a relay to the edge where it does not.

### An SoC FPGA

The practical FPGA device pairs ARM cores with the fabric (Zynq, Versal or Agilex class):
- the cores run the statenet client: the WebSocket, TLS, JSON, certificates and the write token;
- the fabric runs the compiled logic behind the binding manifest: a change becomes a register write, the logic
  settles within clock cycles, and changed outputs go back out as changes.

A device with no CPU would need networking and TLS in hardware; that is out of scope until a case needs it.

### A compact format for small devices

Small devices should not parse JSON paths. A relay can translate between statenet's changes and a binary framing:
paths interned to integer ids (from the binding manifest), values in their declared encodings. The relay holds the
mapping; the device sees only ids and numbers.

### Time

A machine's `after` on a device counts the device's own clock, in milliseconds like everywhere else, so a timer means
the same on a robot as on the server. A device reports its clock skew when it joins, and the node refuses a device
whose clock it cannot trust for `at` and `every` jobs, which stay on the server.

## Stages

1. **A robot on a small Linux board.** The logic engine and the state-sync client in Node, acting as a client, then as
   a server holding the write token for its paths; the device connection kind and the binding manifest. No FPGA.
2. **The typed intermediate form** behind lookup tables and machines, and validation of the subset a chip can run.
3. **An SoC FPGA device.** The same robot with its fast logic in the fabric: a backend that turns the intermediate
   form into HLS or Verilog, and the register bridge behind the manifest.
4. **The compact format** through a relay, for devices too small for JSON.
5. **A device as a node**, serving logic to other clients: an FPGA answering lookups for a stream of changes.

## Rules and Constraints

- The server stays the authority for every path a device does not hold a write token for, and checks every write a
  device sends.
- A device is an actor with its own grants, limited to the paths its role needs; it never holds an owner's or a
  person's full rights.
- A device runs the existing lanes only: the client lane as a client, the server lane as a server for paths it holds.
- Logic a device serves is pure and finite: no connections, secrets, `ask`, `pdf`, durable jobs or unbounded maps.
- Secrets never reach a device beyond its own certificate and token.
- A device keeps running its local logic while disconnected, and what it applied comes back through the write
  token's return or as requests.
- Samples are not synced one by one; a device writes summaries.
- The manifest and the intermediate form are closed vocabularies, written as JSON through the MCP.

## Open

- **The headless runtime.** Server-lane logic runs the engine in Node inside the authority. A device needs the engine
  and a client without an authority; whether one exists as a package or has to be assembled is not yet checked.
- **Which FPGA family and toolchain** (vendor HLS, open toolchains), decided when stage 3 starts.
- **The write token** is designed, not built; stage 1 depends on it.
