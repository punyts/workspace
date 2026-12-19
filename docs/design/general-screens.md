# General screens configured per model

Status: built (2026-12-18).

Asked for on 2026-12-18: "Do a complete review of screens and see if we can abstract it to something more general and
then use config to have it match more than one business?" Then: "Design doc first", then "Build it".

## What the review found

The catalog (`docs/research/catalog.json`, 2,618 businesses) names 7,554 screens. 812 use a library part and 6,742
are new screens built from a screen type, such as a list report, worklist, calendar or kanban, over the business's own
model. Each hundred businesses still adds about 180 of those new screens, while new parts and new models have almost
stopped ([business-composed-components.md](business-composed-components.md)). The screens repeat in two places.

**Screen patterns.** The library holds 610 screen patterns (`kind: screen`), written per model by the scripts in
`stateui-mcp/scripts/library/` (`lib.mjs` `tableScreen` alone is called 182 times). Grouped by the shape of their
component tree, with text, paths and field names left out, they make 194 shapes. Twelve shapes hold 410 patterns (67%),
and 159 patterns have a shape of their own:

| Shape | Patterns | Differs only in |
|---|---|---|
| table with a search toolbar (with and without an add button) | 136 + 31 + 11 | dataset, title, columns |
| card grid (`recordGrid`) | 37 | dataset, title, card fields |
| calendar | 32 | dataset, title, `startField`, `endField`, `titleField` |
| board | 31 | dataset, title, `columnField`, `columns`, card fields |
| record detail (`descriptionList` with a table or tabs) | 23 + 13 + 8 | record, terms, related tables |
| totals with a chart, or with a chart and table | 14 + 8 | dataset, totals, chart fields |
| map with a list or table | 12 + 5 | dataset, place fields |
| chart with a table | 9 | dataset, chart fields, columns |
| totals with a board or a card grid | 9 + 9 | as for the board or grid |
| tree with a detail, or a tree diagram | 8 + 6 | dataset, parent field, label field |

`business.humanResources.leaveCalendar` and `industry.realEstate.lease.rentCalendar` are the same screen: they differ
in the title, the dataset and three field names. `business.order.ordersBoard` and
`industry.manufacturing.productionRun.runBoard` differ in the dataset, the status field, its four states and the card's
two fields. The status states are already in each model's logic (`statusFlow` transitions).

**Composed parts.** Of the 473 composed parts, 319 are drawings (`drawing` with `rect`, `drawText` and the like).
Nearly all of them place each shape at fixed coordinates with sample text baked in ("Fleet · Pine Lake dock"), so a
business gets the picture only by replacing children at the paths the part `exposes`. Seven draw from records with
`drawRepeat`; `spotMap` and `floorPlan` already are a general slot map and plan. The drawings fall into families:

| Family | About | Examples |
|---|---|---|
| Slot board: placed slots, each with what is in it and a status tone | 90 | `plotMap`, `lockerMap`, `boothMap`, `carSpots`, `rampMap`, `shelterBeds`, `catSuiteBoard`, `loungeChairs`, `mooringField`, `hangarRow`, `flightPens`, `stockBinWall` |
| Site map: an area with placed marks and zones | 50 | `parcelMap`, `canalMap`, `treeSurvey`, `sensitiveSites`, `lightningProtectionPlan`, `playgroundFallZones` |
| Route: stops or points in order along a line | 27 | `stopRouteMap`, `walkTrack`, `driverRoute`, `haulStops`, `lakeHops` |
| Paper form: a filled-in page | 13 | `scaleTicket`, `healthCertificate`, `gemGradingReport` |
| Nesting: pieces placed on a sheet or in a box | 11 | `nestParts`, `hideNesting`, `paperCutDown`, `rollGang`, `truckLoadPlan`, `uldPlan` |
| Fill levels: containers with how full each is | 7 | `dippingCabinet`, `dispenserLevels`, `tinWall`, `salsaBarWells` |
| Body sites: an outline with marked sites | 6 | `jointCount`, `footExam`, `footTracing`, `frameTrace`, `bodyChart` |
| Depth log: readings or layers by depth | 4 | `boringLog`, `wellLog`, `pileDrivingLog` |
| Dimensioned drawing: one object drawn to scale | 50 | `sailPlan`, `boxBlank`, `kiteFrame`, `harnessBoard`, `frameGeometry` |

The counts are from the parts' summaries, checked by hand. Dimensioned drawings are geometry of one object and stay one
part each; the other eight families, about 200 parts, can be drawn from records.

## The design

### General screen patterns

Nine screen patterns, `universal.screen.<name>`, replace the per-model patterns of the shapes above: `recordTable`,
`recordCards`, `recordCalendar`, `recordBoard`, `recordDetail`, `recordTotals` (figures above a chart and a table),
`recordMap`, `recordChart` and `recordTree`. Each takes the dataset as a `path` param, as patterns do, and the field
names as params instead of having them written into the tree.

Pattern params gain three types (`PATTERN_PARAM_TYPES` in `stateui-app/src/core/blueprint/types.ts`), each naming
with `of` the param it reads its model from:

- `field`: one field name of the model a `path` param binds, written at its paths as a string (a calendar's
  `startField`, a board's `columnField`) and at its `rows` as the row link `$row.<field>` (a card's title). `pick`
  says which field the model gives when it is left out: `label` (a `name`, `title`, `number`, `code` or `label`
  field, else the first required text), `text`, `date`, `end` (a date named with end, until, due or out), `code`
  (`status` first), `number` or `parent`.
- `fields`: an ordered list of field names of that model, at most `count` of them when taken from the model (the
  label field first, then the shown types; with `pick: "number"` only number fields). With `each` it is written as
  an object keyed by field, each entry the `each` object with `{field}` and `{label}` replaced and a value
  `"{options}"` replaced by a code field's codes as `{ code: { _label } }` (dropped for any other field): a table's
  columns, a card's terms, a chart's series.
- `codes`: the codes of a `field` param's code field, in the order of its reference, written with `each` as an object
  keyed by code with `{code}` and `{label}`: a board's columns.

`applyPattern` takes the models as `(path) => PatternModel`. statenet's `patternModels` builds them from the app's
`uses.data`: each binding's dataset, its model with any base model merged (`extendedModel`), and each code field's
reference values as codes and labels. `ui_screen_create` and `ui_app_create` pass them, so a name the model does not
have is refused (`SUI-PATTERN-PARAM`) and one left out is filled from the model. A business's screen is a general
pattern plus its dataset, usually with no other params.

A per-model pattern was removed when its tree held only what its general pattern makes from a model: 290 of 541
(131 tables, 35 calendars, 35 boards, 27 totals, 20 card grids, 19 maps, 9 charts, 9 trees and 5 details). The 251 that
stay have handlers, grouping, column totals, fixed records or a shape of their own. Twelve subjects lost every screen
and with it their preview screen.

### General drawn parts

Eight composed parts, `universal.composed.<name>`, replace 131 parts of the drawing families: `slotBoard` (51, with
`spotMap`), `siteMarks` (30), `routeLine` (19), `paperForm` (9), `nestingSheet` (9), `fillLevels` (5), `bodySites`
(5) and `depthLog` (3). Each draws its shapes with `drawRepeat` from records of one fixed shape, which its `exposes`
states; a row is a `drawGroup` moved to the record's `x` and `y` with its shape and texts inside. `slotBoard` takes
`{ id, name, x, y, w, h, group, occupant, status, note, tone }`. `tone` is a theme colour token a rule writes from
`status` through the app's lookup table; records are kept by status. A fixed backdrop, such as the outline of a lot or
a body, is its own exposed path, and the default records are one neutral example. Family members that are drawings of
one object to scale (`boothPlan`, `stairSection`, `kitchenLayout`) stay, as do `floorPlan` and the dimensioned
drawings.

### The catalog

`bin/catalog.mjs` reads a screen line's `` over `model` `` and keys a screen on a general pattern or part by the part
and the model (or the screen's name with no model, and the name again when one app uses the same part over the same
model twice). A sector line reads `` has: `universal.screen.recordBoard` over `industry.realEstate.property.unit` `` or
`` has: `universal.composed.slotBoard` ``. The build prints `onGeneral`, the screens on general parts, and
`generalParts`.

After the move the catalog holds 7,835 screens (7,554 before; a general part is counted once per model): 1,093 on
library parts, 576 of them on the 17 general parts, 6,742 to build from a new pattern and none missing. 1,652 sector
lines name a general part.

## Rules and Constraints

- No backwards compatibility: a per-model pattern or a family's part is removed when its replacement is built, not
  kept beside it; the screens, seeds and sector lines that named it are moved in the same change.
- Param types are a closed list. `field` and `fields` name fields of a model the pattern binds; a name the model does
  not have is refused with an error from the catalog in `stateui-app/src/core/errors/catalog.ts`.
- Field lists are arrays of names, never objects keyed by position (no integer-like keys in ordered maps).
- Tones come from theme tokens through a lookup table; records hold states, not colours.
- A general part's `summary` and its 3 to 8 `purposes` cover its whole family, and stay unique across components so
  search finds it for each business that needs it.
- Drawings never read layout; sizes come from the records and the `viewBox`.
- Agents still write JSON only: a business's configuration is params and datasets, never code.

## Order of work

1. The `field` and `fields` param types, their check against the bound model and their defaults from the model.
2. The general screen patterns, then the library scripts moved onto them and the per-model patterns of those shapes
   removed.
3. The eight general drawn parts, then the screens and sector lines that named a family's parts moved onto them and
   those parts removed.
4. The catalog keyed by general pattern or part and model, and the counts recorded here.

The local `stateui-mcp/data` store also holds 275 stale 1.0.0 copies of library patterns under dashed names
(`business--invoice--aging-chart`); no source writes them and git does not track the store, so it is cleared when it
is next rebuilt.

## As built
The twenty-fifth hundred businesses (`docs/design/business-composed-components.md`) were the first filled after the
general screens: 113 of their 200 screens name a general screen over a library model, and 58 of those were already in
the catalog under the same part and model. The catalog now counts 7,926 screens, 631 of them on the 17 general parts.


- stateui-app: `src/core/blueprint/types.ts` (`field`, `fields`, `codes`, `PATTERN_FIELD_PICKS`, `PatternModel`; the
  param keys `of`, `pick`, `rows`, `count`, `each`), `src/core/convention/patterns.ts` (the reader's checks,
  `applyPattern` with models). Tests: `src/core/convention/patterns.test.ts` ("applyPattern with a model", "readPattern
  with model params", "applyPattern rows and options").
- statenet: `src/stateui/application/partAppCheck.ts` (`patternModels`, `treeOf` with models),
  `use-cases/CreateScreen.ts`, `use-cases/CreateApp.ts`, the tool texts in `infrastructure/mcp/partAppTools.ts` and
  `patternTools.ts`; the library seed in `seed/4`. Test: `partAppCheck.test.ts` ("patternModels").
- stateui-mcp: `scripts/library/screens/record*.pattern.json` (the nine patterns),
  `scripts/library/composed/{slotBoard,siteMarks,routeLine,paperForm,nestingSheet,fillLevels,bodySites,depthLog}.composed.json`;
  the per-model patterns removed from the bundle scripts and the family parts' files deleted.
- statenet-server: `src/server/blocksRoutes.test.ts` asks for `universal.screen.recordTable`.
- workspace: `bin/catalog.mjs`, the `docs/research/catalog-sectors-*.md` screen lines and `catalog.json`.
