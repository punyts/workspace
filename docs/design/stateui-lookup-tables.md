# StateUI lookup tables as LUTs

Status: built.

Asked for on 2026-12-29: "The reason a LUT is so fast is that there is no calculation that needs to be done … the
calculation has been done up front. It would be impossible to create a table for infinite inputs, but inputs are
finite. Could our tables be generated with calculated values up front?"

A table's key inputs are finite (listed values, `*`, buckets of breaks), so its cells are finite, and each cell's
outputs can be worked out when the table is built. A lookup is then an address into stored values, in the spirit of an
FPGA lookup table. Before this, a table was built into an `Int32Array` of up to 4,096 cells holding the winning row per
cell; the row's outputs (literals or templates) were evaluated at every lookup, and finding an input's position built
a JSON string and searched the list in order.

## Rules and Constraints

- A table is still `{ inputs, outputs, rows }` in the logic document: JSON only, no code. A generated table names a
  `{{ }}` expression per output, or a compute function path, never code.
- A generator is pure: it reads its key inputs and the data paths the table declares in `data`, nothing else. `now`,
  `nowMs`, `today`, `lookup` and calls of function paths are refused in it (`random` is seeded, so it stays).
- A cell's stored value is exactly what the old per-lookup evaluation gave. A row output that reads a plain input, a
  state path, a capture or a node reference, or a key input whose value is not fixed by the cell (`*`, a bucket of a
  row table), stays a template and is evaluated at lookup.
- The core stays DOM-free and Node-free; built tables are immutable, so they can be shared.

## Design

**Build.** `buildTable` (`stateui-app/src/core/logic/table.ts`) reads the rows into a bitset per input position (which
rows match the value at that position), then paints the cells: rows last to first, each over the cells its conditions
cover, so the first row wins without scanning rows per cell. Each output gets one store: a `Float64Array` when every
cell's value is a number, else an `Int32Array` of indexes into a value pool whose entries are constants or templates
left for lookup. A cell with no row is a gap (validation names it, as before).

**Lookup.** Each list input keeps a `Map` from value to position (O(1)); a breaks input finds its bucket by binary
search. The positions make the cell address; the stores give the values. Templates left in the pool are the only work
at lookup.

**Constant folding.** A row output whose templates read only key inputs that the cell fixes (a listed value) is
evaluated at build with those values.

**Generated tables.** `generate` replaces `rows`: `{ <output>: <literal or {{ }} template> }` over the key inputs, or
`{ run: <compute function path>, pure: true }`. Build enumerates every cell and evaluates the generator once there, so a
generated table has no gaps by construction. A list input may not hold `*` (its value would be unknown). A breaks
input is evaluated at each bucket's representative point: the input's `at` list (one point per bucket) when given,
else the bucket's lower break, the first bucket (below the first break) at the first break. Data paths in `data`
are read at build and rebuild the table when they change, as rows from data do.

**Interpolation.** A breaks input with `interpolate: "linear"` treats the representative points as knots: a number
output interpolates linearly between the two cells around the value (clamped at the ends), and with several
interpolated inputs, multilinearly. Other outputs take the bucket's value. Accuracy then does not need tiny buckets.

**Dates and times as breaks.** Breaks may be ISO dates (`"2026-01-01"`, date-times too) or times of day (`"09:30"`),
all of one kind; a value of the same kind is placed by its instant or its minutes. Row conditions compare with them
(`">=2026-01-01"`).

**Match policies.** `match`: `first` (the default: the first matching row wins), `unique` (two rows matching one cell is
`SUI-LOGIC-OVERLAP`), or `{ collect: "sum" | "min" | "max" | "count" }`: every matching row counts, and each output
holds the sum, least or greatest of the rows' values, or how many rows give it. A cell no row matches holds 0 for sum
and count and is a gap for min and max. Collected outputs are folded at build, so they read no plain input or state.

**Fusing.** A key input can read another table's output instead of a path: `{ lookup: { table, output }, values |
breaks }`. The input's triggers are the inner table's inputs. When the inner table is built eagerly, its output is
constant in every cell, and the product of the two domains is within the cap, the outer table is fused at build: its
cells are addressed by the inner table's inputs and its remaining ones, so one lookup gives the outer outputs.
Otherwise the inner table is looked up first.

**Size.** A table counts cells × outputs against `MAX_TABLE_VALUES` (1,048,576). At or below it, every cell is built.
Above it the table is lazy: a cell is worked out on first access (the bitsets give the first matching row with a few
word ANDs) and kept, up to the cap; gaps are then not proven at validation (`SUI-LOGIC-SIZE`, a warning).

**Build once per version.** Built tables are kept in a process-wide cache keyed by a hash of the definition, its rows
and the data it reads, so every instance of an app on the server shares one build.

**Bulk.** A table that runs for every record (`derive`, a change to its rows or data) reads each record's inputs,
addresses the cell and writes the stored values; it evaluates nothing for folded outputs.

**Expressions.** `lookup('<table>', { <input>: value, … })` gives the outputs of the input values' cell as an object,
null for a gap or a missing input. For a fused input either its value or the inner table's inputs can be given.

**Examples.** `examples: [{ inputs, outputs }]` on a table are looked up at validation; an example whose outputs differ
is `SUI-LOGIC-EXAMPLE`. They document the table and pin its behaviour.

**Trace.** A table's trace event carries `cell`, the address by input (`{ "zone": "\"z1\"", "weight": "15 up to 20" }`),
next to `row`, the winning row (absent for a generated or collecting table). `ui_logic_trace` shows both.

WebAssembly was weighed for lookups and rejected: marshalling a single lookup's inputs costs more than the array read.
Revisit only if a measured bulk case needs it.

## As built

- stateui-app `src/core/logic/table.ts`: `buildTable` (index maps, painting, folding, pool, bitsets, lazy cells above
  `MAX_TABLE_VALUES`, the build cache keyed by a hash), `lookupTable` (address, interpolation), `fuseTables`,
  `valuePlan` (the purity and folding check), `describeAddress` for the trace.
- stateui-app `src/core/logic/engine.ts`: tables run through the built table; a lookup input's inner inputs trigger the
  outer table, which runs fused; generated tables rebuild when a `data` path changes; `lookup(name, { … })`; the trace
  event's `cell` and `row`.
- stateui-app `src/core/logic/read.ts`: the new keys, `SUI-LOGIC-OVERLAP`, `SUI-LOGIC-EXAMPLE`, the generator purity
  check, lookup inputs checked before the cycle check. `types.ts`, `errors/catalog.ts`, `index.ts` carry the types and
  codes. `working.ts`: `WorkingCopy` keeps written paths in sets, which removed a quadratic read in bulk runs.
- statenet `src/stateui/infrastructure/mcp/guide.ts` (topic `tables`), `logicTools.ts`, `runTools.ts`,
  `src/stateui/application/outline/formatLogic.ts`.
- Tests: `table.test.ts` (columns, dates and times, painting against row order on random tables, folding, generation,
  interpolation, match policies, lazy against eager cells, fusing, shared builds), `logic.test.ts` ("createLogicEngine:
  lookup tables"), statenet `formatLogic.test.ts`.
- Benchmark `table.bench.test.ts` (16 zones × 32 weight buckets, three outputs, 5,000 records, 2,000 single changes),
  on this desktop before and after:

  | | before | after |
  |---|---|---|
  | build of a 64 × 64 table with 300 rows | 10.6 ms | 7.0 ms |
  | bulk start, records/s | 321 | 29,547 |
  | single changes/s | 31,687 | 28,472 |

  The bulk gain is mostly the `WorkingCopy` fix; a single change is dominated by the engine's chain, not the lookup,
  so it stays within noise.
