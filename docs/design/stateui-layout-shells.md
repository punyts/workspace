# Layout shells

Status: built (2026-12-07).

Asked for on 2026-12-07:

> What layout examples does the stateui have now? Like the atoms, molecules and components, I think we need layout
> examples, because everything that is created is a side navigation. There have got to be other layout examples we can
> give the agent to make this less cookie cutter

## The design

The layout types (`column`, `row`, `grid`, `region`, `adhoc`) can already express any frame. Two things made every app
a side menu: the library held only three frame screens (`side-navigation`, `top-navigation`, `marketing`), and the
agent's texts named side-navigation as the example in four places (build step 4's search, `ui_app_create`, its `home`
parameter and `ui_patterns_search`).

A **shell** is a screen pattern that frames a screen: how people move between screens and where the content sits. An
app is its screens with no frame around them, so a shell is copied into each screen like the frame screens before it.
Eleven shells join the three, each picked by what the app is for and the device it is used on:

| Shell | Frame | For |
| --- | --- | --- |
| `bottom-tabs` | header, content, a horizontal `nav` pinned to the bottom, its tabs sharing the bar, that never folds | phone-first apps |
| `feed` | one column of at most 42rem centred in a row | journals, feeds, reading |
| `home-tiles` | a grid of interactive cards, each navigating to a screen | simple tools, kiosks |
| `three-pane` | a vertical `nav`, a scrolling list, a reader | mail, notes, inboxes |
| `canvas-workspace` | a toolbar, an `adhoc` canvas with a floating toolbar, an inspector | editors, maps, 3D |
| `chat-first` | the conversation beside a collapsible context panel | assistants, support |
| `lanes` | bordered panels that scroll sideways | plans by day, pipelines |
| `magazine` | a lead story over two columns, two smaller ones, a grid of stories | editorial, portfolios |
| `control-room` | a dense grid of bordered panels under a status bar, no menu | monitoring |
| `split-hero` | a picture on one half, a display headline and content on the other | welcome, sign-up |
| `step-by-step` | a centred card with a `stepper`, the step and back and next | onboarding, intake |

Every shell has a `title` param (`home-tiles` and `split-hero` also an `intro`), stacks on a phone, and uses only
library components, so it copies as plain nodes the agent edits.

A screen's root used to be as tall as its content, so a bar of tabs sat under a short screen's content. With no layout
of the app's own, the root of the screen that shows now grows to the app's height (`app.view.css`), and `nav` takes
`pin` (`none`, `top`, `bottom`): sticky at that edge of the scrolling page on the surface colour, so the tabs stay in view
when the content is long.

Asked for on 2026-12-07, after the first app on bottom-tabs bunched its tabs at the start of the bar:

> Shouldn't the spread be a state setting on the tab bar? You can set if it takes up the full width, right or left
> justified, etc

`nav` takes `justify` with a row layout's values (`start`, `center`, `end`, `between`) and `fill`, which gives each
item an equal share of the bar with its icon and label centred (menuItem reads `--item-text-flex`). `bottom-tabs` sets
`fill`. The core runtime package was 46 bytes over its gzip gate with this, so the component build now drops the
comments and indentation of each component's CSS (`compactCss`), which freed about 10 KB.

The guide's plan step now decides the shell: "how people move between them, suited to the app and device; a side menu
only for many sections". Step 4 searches patterns with it ("phone app with bottom tabs"). `ui_patterns_search` lists the
shells; `ui_app_create` and its `home` parameter name several. The server instructions have a size cap, so step 4's
sentence on shared headers was shortened to pay for the added plan text.

## As built

- `stateui-components/patterns/screen/{bottom-tabs,feed,home-tiles,three-pane,canvas-workspace,chat-first,lanes,magazine,control-room,split-hero,step-by-step}/`.
- `stateui-components/components/composites/app/app.view.css` (the screen root grows), `components/composites/nav/`
  (`pin`, `justify`), `components/molecules/menu-item/menu-item.view.css` (centred content under `fill`),
  `scripts/buildComponents.mjs` (`compactCss`).
- `statenet/src/stateui/infrastructure/mcp/guide.ts` (steps 1 and 4), `appTools.ts`, `partAppTools.ts`,
  `catalogTools.ts`.
- Tests: `stateui-components/test/patterns.test.ts` (the 22 screen patterns, each shell's slots and params, the
  bottom tabs never fold, every tile navigates), `stateui-components/test/patterns/frame-screens.browser.test.ts`
  (each shell mounted with a stub in a slot; the tabs under the content wide and on a phone, the feed column narrow and
  centred, the inspector beside the canvas and under it on a phone, the tabs at the bottom of a short screen and sticky),
  `stateui-components/test/composites/nav.browser.test.ts` (`pin` top and bottom sticky, none in the flow; `justify` fill, end and between), `stateui-components/test/build.test.ts` (`compactCss`),
  `stateui-mcp/src/infrastructure/StateUiPatternCatalog.test.ts` (a need that matches nothing answers up to the limit
  of 20), `stateui-mcp/test/toolSet.test.ts` and `stateui-mcp/src/infrastructure/mcp/guide.test.ts` (the size caps).

## Rules and Constraints

- A shell is a screen pattern of library components only: no composed component, no data path params.
- Every shell stacks on a phone (`collapseBelow` on its rows and grids, or one column by design).
- The agent's texts name no single shell as the default.
