# General screens configured per model

Status: designed (2026-12-18); nothing built.

Asked for on 2026-12-18: "Do a complete review of screens and see if we can abstract it to something more general and
then use config to have it match more than one business?" Then: "Design doc first".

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

Nine screen patterns replace the per-model patterns of the shapes above: `recordTable`, `recordCards`,
`recordCalendar`, `recordBoard`, `recordDetail`, `recordTotals` (totals with a chart, table, board or cards below),
`recordMap`, `recordChart` and `recordTree`. Each takes the dataset as a `path` param, as patterns do now, and the
field names as params instead of having them written into the tree.

Pattern params gain two types (`PATTERN_PARAM_TYPES` in `stateui-app/src/core/blueprint/types.ts`):

- `field`: one field name of the model of the dataset a named `path` param binds. It is written at its paths as a
  string, such as a calendar's `startField` or a board's `columnField`.
- `fields`: an ordered list of field names of that model. It is written as the table's columns, the card's lines or
  the detail's terms, each labelled from the model's field labels.

`ui_screen_create` checks both against the bound model and fills any left out from the model: the title field from
the model's label field, a board's column field and columns from the field with a status code set (its codes in
order, titled from the code labels), a calendar's start and end from the model's first date fields. A business's
screen becomes a general pattern plus its model, usually with no other params, and the AI's choice is the screen type
and the dataset.

The 159 one-shape patterns stay. A per-model pattern of one of those shapes is removed when its general pattern
is built, and the library scripts' helpers (`tableScreen` and its peers) call the general patterns.

### General drawn parts

Eight composed parts replace the drawing families: `slotBoard` (from `spotMap` and `floorPlan`), `siteMarks`,
`routeLine`, `paperForm`, `nestingSheet`, `fillLevels`, `bodySites` and `depthLog`. Each draws its shapes with
`drawRepeat` from records of one fixed shape, which its `exposes` states. For example `slotBoard` takes
`{ id, name, x, y, w, h, group, occupant, status, note }`, and the slot's tone comes from `status` through a lookup
table, not a colour in the record. A fixed backdrop, such as the outline of a lot, a roof or a body, is its own
exposed path. The part's default records are one neutral example, not a business's.

A business uses the part with its own dataset of slots, marks, stops or pieces: a kennel's runs, a marina's
moorings and a cemetery's plots are each a `slotBoard` over their records. A family's existing parts are removed when
its general part is built, and the screens that named them name the general part.

### The catalog

`bin/catalog.mjs` keys a screen by its general pattern or part and its model, so two businesses' calendars of their
own models count as two uses of one screen, not two screens. A sector file's screen line names the general pattern
(`pattern: recordBoard`) as it names a part now (`has: slotBoard`). The counts then show how many screens are general,
how many are one-shape patterns, and how many are new.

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
