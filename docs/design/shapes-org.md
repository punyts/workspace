# The universal org: diagram shapes by notation, industry and work type

Status: built (2026-12-08).

The shapes and the scene parts are one org, the universal org (owner 6), since 2026-12-20 (owner: "these universal
components and shapes, those go in the universal org"; `components-view.md`). Its seed is two folders read as one:
stateui-2d's `seed/` (the shapes) and statenet's `seed/6` (the scene parts).

Asked for on 2026-12-08: "What do you think about separating 2D into it's own repo. We can include a whole library of
shapes, beyond the primitives. We can look through all of the diagram specs and create a catalog of shapes with
industries and work types. This continues the state data narrative." Then, after theme facets: "Now the universal org".

## Design
The universal org is a new public seed owner, 6 (`SEED_OWNERS.shapes`, address name `shapes`), beside the library (4) and
the theme org (5). It holds data only: no new code repo. A separate 2D library (connectors, routing, automatic layout)
comes later, when there is code to put in it.

### A shape is a composed component
A drawing already draws a composed component whose root is a shape component (`validate/paint.test.ts`, "a composed
shape where a drawing uses it"), and a shape's `fill` and `stroke` already take theme tokens (`{color.accent.base}`). A
shape is therefore a `component` part of the org. It needs no new part kind, and versions, linking, search and the
library's take work as they do for the library's components.

Every shape has the same structure, so an agent places any shape the same way:

```json
{ "component": "drawGroup", "x": 0, "y": 0,
  "children": {
    "body":  { "component": "drawGroup", "scale": 1, "children": { "…": "the outline, centred on 0, 0" } },
    "label": { "component": "drawText", "_text": "Task", "anchor": "middle", "baseline": "middle", "font": "{font.family.sans}" } },
  "summary": "BPMN user task: work a person does in a process",
  "category": "graphics",
  "purposes": ["model a business process step done by a person", "…"],
  "exposes": [ { "path": "x", "description": "…" }, { "path": "children.body.scale", "description": "…" },
               { "path": "children.label._text", "description": "…" }, { "path": "children.body.children.outline.fill", "description": "…" } ] }
```

- The outline is drawn centred on its own origin at a nominal size per notation (a process box 120 × 60, a symbol
  24 × 24). The root's `x` and `y` place the centre. `children.body.scale` resizes the outline, `[sx, sy]` to stretch it,
  and the label stays unscaled. A label placed off the centre (below a symbol) is moved with `children.label.x` and
  `y`, multiplied by the scale.
- Colours are theme roles only: `{color.surface.raised}` fill, `{color.border.strong}` stroke, `{color.text.base}`
  text, and a tone's `base` and `on` where a notation marks meaning (an error event is `danger`). A theme or palette
  facet recolours every shape.
- A shape lists its **anchors**: the named points a connector attaches to (`n`, `e`, `s`, `w`, and notation-specific
  ones such as a gateway's corners), as `[x, y]` in the unscaled outline's units: the `anchors` of its `body` group,
  so they scale and turn with it ([stateui-2d-connectors.md](stateui-2d-connectors.md)).
- Arrowheads and line ends (open, filled, diamond, crow's foot) are the ends of a `connector`, not shapes.

### The catalog
Shapes are grouped by notation. A notation's shapes are named `universal.<notation>.<name>`
(`universal.component.universal.bpmn.userTask`). Each notation declares the industries and work types it serves; the
build writes these into every shape's purposes and the notation's bundle, so a search such as "a pump for a process
diagram" or "shapes for a seating plan" finds them.

| Notation | Shapes (examples) | Industries | Work types |
|---|---|---|---|
| Flowchart (ISO 5807 style) | process, decision, terminator, data, document, predefined process, manual input, preparation, delay, display, connector, off-page | all | process mapping, procedures, training |
| BPMN 2.0 | start, intermediate and end events (message, timer, error, signal, escalation, terminate), tasks (user, service, script, manual, send, receive, business rule), gateways (exclusive, parallel, inclusive, event-based, complex), sub-process, data object, data store, pool, lane, annotation | finance, insurance, government, healthcare | process modelling, automation, compliance |
| UML | class, interface, enumeration, actor, use case, package, component, node, artifact, note, state, initial, final, choice, fork and join, activity, lifeline, activation | software | software design, requirements |
| C4 | person, software system, container, component, database, queue, external system, boundary | software | architecture |
| Entity relationship | entity, weak entity, attribute, key attribute, relationship (Chen); table, view (crow's foot) | software, research | data modelling |
| Data flow | process, external entity, data store (Gane–Sarson and Yourdon) | software, government | systems analysis |
| Statechart and Petri net | state, composite state, history, place, transition, token | software, manufacturing, research | behaviour modelling |
| IT and network | server, desktop, laptop, phone, tablet, router, switch, firewall, load balancer, access point, printer, storage, database, cloud, container, virtual machine, function, queue, bucket, cache, CDN, API gateway, user | IT, telecom | infrastructure planning, security review |
| Floor plan | wall, door (single, double, sliding), window, stairs, column, desk, chair, table, sofa, bed, sink, toilet, bath, kitchen counter, plant, room label | construction, real estate, hospitality, facilities | space planning, moves |
| Seating and events | seat, row, round table, banquet table, stage, booth, screen, entrance | events, hospitality, education | seating plans, venue layout |
| Electrical schematic (IEC 60617 style) | resistor, capacitor, inductor, diode, LED, transistor (NPN, PNP), ground, battery, switch, lamp, motor, fuse, AC and DC source, transformer, breaker | energy, manufacturing, education | circuit design, single-line diagrams |
| Logic gates (IEEE 91 distinctive) | and, or, not, nand, nor, xor, xnor, buffer | electronics, education | digital design |
| Process and instrumentation (ISA 5.1 style) | pump, compressor, valves (gate, globe, check, ball, control), tank, vessel, column, heat exchanger, instrument bubble, filter | chemical, energy, water, food | process engineering |
| Lean and value stream | process box, supplier or customer, inventory, push and pull arrows, supermarket, kanban post, truck, operator, kaizen burst, data box | manufacturing, logistics, healthcare | lean improvement |
| Organization | person card, position, vacancy, team, external partner | all | organization design, staffing |
| Genogram and pedigree (NSGC style) | male, female, unknown sex, affected, carrier, deceased, proband, pregnancy, loss, union, twins | healthcare, genetics, social work | family history, counselling |
| Thinking and planning | sticky note, card, central topic, topic, cause-effect spine, SWOT quadrant, journey stage, milestone, swimlane, callout | all | brainstorming, strategy, customer research |
| Safety and wayfinding | warning, prohibition, mandatory and safe-condition frames, exit, assembly point, first aid, extinguisher | construction, facilities, manufacturing | safety planning, evacuation plans |

That is 387 shapes. Each notation's page of the spec is read for what the shapes mean and how they differ. Every
outline is drawn by us: no symbol is traced or copied from a spec, a vendor's set or another tool.

### Build
`npm run shapes:build -w @punyts/stateui-mcp` builds the org's seed (`stateui-2d/seed`, docs/design/library-seeds.md) through the tools, as
`themes:build` and `library:build` do: `scripts/shapes/<notation>.mjs` defines each notation's shapes with a small
drawing kit (box, rounded box, circle, diamond, cylinder, document, label), and the build writes and releases each one.
A shape whose outline, anchors or tokens changed is released at its next version. The build then makes the shapes
showcase (docs/design/library-seeds.md): three apps of the org with a screen per notation, a drawing of every shape,
validated on every build and kept in the seed; with `--sheets <dir>` it saves `ui_screenshot`s of each screen, light and
dark, for review.

### Tools and pages
- `ui_parts_search` with `library: true` searches the universal org beside the library and the theme org; the take links
  or copies a shape as for any component.
- The guide topic `drawing-shapes` gives the placement rules: centre, `scale`, label, connectors, anchors and arrangement. The
  `drawing` topic was at its size cap, so it is a topic of its own.
- The component showcase has no shape drawing: the shapes showcase apps draw every shape, and a take test draws a
  linked shape in an app.

## Rules and Constraints
- A shape is a composed component whose root is a `drawGroup` with a `body` group and a `label`; its outline is centred
  on its origin, and its anchors lie inside the outline.
- Shapes use theme tokens for every colour and font, never literal values; `transparent` is the one keyword.
- No vendor or trademarked icon sets (cloud providers' service icons, network vendors' device icons), and no symbol
  copied from a standard's figures: each shape is our own drawing of what the notation describes.
- The org is built only by `shapes:build`; a part of seed 6 not made by it fails the seed test.
- Shapes ship no code. Connectors that follow their shapes, routing and automatic layout are stateui-2d's work,
  designed in [stateui-2d-connectors.md](stateui-2d-connectors.md).

## As built
- statenet: `SEED_OWNERS.shapes` (`src/seed.ts`), `SHAPES_ADDRESS_OWNER` and the org in `LibraryReleases`, the seed
  owner in `stateui/config/seeds.ts` and `workspaceServices.ts`, `SHAPES_WORKSPACE_ID` (`edge/inspector/constants.ts`)
  and its seed in `startEdge.ts`; the guide topic `drawing-shapes` (`guide.ts`); the seed, now in stateui-2d's `seed/` (387 components, 18 bundles and the showcase apps). Tests: `src/seed.test.ts`.
- statenet: owner 6 among the system owners (`SYSTEM_OWNERS` in `src/edge/inspector/constants.ts`).
- stateui-app: `anchorsProblem` and the `anchors` validator (`core/shape/anchors.ts`, `shape/validators.ts`). Tests:
  `shape/anchors.test.ts`.
- stateui-mcp: the kit and the 18 notations (`scripts/shapes/`), the build (`scripts/buildShapeSeed.mjs`,
  `npm run shapes:build`, `shapes:check`). Tests: `test/shapes.test.ts` (the seed is the build of the notations,
  starter ids and releases, structure and colours), `test/libraryTake.test.ts` (link a shape and draw it in an app),
  `test/composedTools.test.ts` (anchors kept in the tree and refused), the topic lists in `toolSet.test.ts` and
  `instructions.test.ts`.
- statenet-server: owner 6 in `src/storage/ownerNumbers.test.ts`.
