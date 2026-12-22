# StateUI MCP: agent friction from a long build

Status: built 2026-12-21.

Asked for on 2026-12-21, after a GitHub Copilot session building the app `tidepool` ran out of its five-hour limit:
"I want to understand what difficulties it had, what bogged it down, and how we can improve the MCP", then "Let's do
it all. Don't stop until you're finished with everything. Make judgement calls when needed."

## What bogged it down

The session used a small model (`inkling-2-small` through Ollama) with both servers of `.mcp.json`: the local shared
server and the hosted Magnetic node.

- Tool definitions were 75–81% of every prompt. Both servers reported the name `stateui-mcp`, so Copilot listed them
  as `stateui-mcp` and `stateui-mcp2` and the model could not tell which one held its app.
- Large `ui_nodes_write` calls were cut off before they were sent, and retried whole.
- On retries the model wrote JSON object keys in alphabetical order, which reordered `children`.
- Errors said what was wrong but not what would fit: an unknown property, a value outside its set, `$.data…` written
  as text where a `<-` link was meant, `from: "stone"` where `preset: "stone"` was meant.
- `ui_app_create` with a menu that navigates to screens not yet built failed `SUI-ROUTE-SCREEN`, so the model built
  the menu last or not at all.
- Paths came back in one form and were refused in another: `ui_tree` gives `screens.home.children.x`, the document
  stores `screens.home.root.children.x`.
- The guide had no topic on a store (products, a bag, totals, checkout), so the model invented commands.
- Icon search needed every word to match; "shopping bags" found nothing.
- Theme results carried the whole contrast table, about 3 KB per call, when only failing pairs matter.

## Design

- The shared server is `stateui-local`; a node server is `stateui-<first host label>` (`stateui-magnetic`), or
  `stateui-node-<port>` on an address or localhost.
- Errors end with their fix: the nearest property names, or the list a component takes; what a value takes (its set,
  type or range); a link hint for a `$.`, `$row` or `$item` string; what a layout field takes; a preset given as
  `from`.
- `children` may be a list `[{ "@key", component, ... }]` in every tool that writes a tree, also in a value merged
  into a node and in the app node. The list key is `@key`, not `key`, which is a property of tables and lists. The tools
  layer converts it to the ordered map before the use case runs, so storage and validation are unchanged. `ui_nodes_write` returns
  `order`, the stored key order of each children map it changed, so a reordering is visible at once.
- Every app path form is accepted where it can be read unambiguously: runtime (`screens.<s>.children…`), stored
  (`screens.<s>.root.children…`) and tree-relative (`root…`).
- `ui_app_create` takes `screens` placeholders (a bare panel root); `ui_screen_create` fills one. A bare new screen
  returns up to three matching screen patterns, so the model does not have to remember to search.
- Theme results return `{ checked, modes, failing }`.
- Icon and component search rank by matched words, with a singular fallback. `ui_tokens_list` with no filter
  returns names only.
- A `commerce` guide topic; the build steps say to name planned screens as placeholders and to write one section per
  call. Rarely used description text moved into topics: the total tool list went from about 95,200 to 93,700
  characters with the new arguments added.

Judgement calls: `.mcp.json` was left as it is, since the duplicate names came from the servers; unresolved contrast
pairs count as failing; the placeholder root is a bare panel, and a screen whose root is exactly that and has no
locales counts as a placeholder; filling it keeps the screen's other fields (`keep`).

## The tool list's size

Asked for on 2026-12-22: "Can we cut the size without sacrificing anything?", then "Do the lossless cuts". The tool
list repeated text: the working loop and its rules on four tools, the run-target app argument on twelve, the archetype
argument on three, the part kinds on four, the theme result fields and facet kinds on two theme tools, `uses` on both app
tools. Each now says it once, and the longest descriptions are reworded with every fact kept. The local server's 44
tools went from 95,827 to 89,494 characters (about 6.6%); the server instructions (9,162) are unchanged. Cutting more
would take facts out of the list: argument detail moved into guide topics, or a smaller tool set for small models.

## As built

- stateui-app: `src/core/shape/validate.ts` (aliases, `reportUnknownName`, `checkValue` hints), `src/core/shape/fit.ts`
  (`describeProperty`), `src/core/layout/fits.ts` (`describeField`), `src/core/layout/validate.ts`,
  `src/core/errors/catalog.ts`. Tests: `src/core/shape/shape.test.ts`, `src/core/layout/layout.test.ts`.
- statenet: `src/stateui/domain/childrenList.ts` (`childrenListsToMaps`), `infrastructure/mcp/workspaceTools.ts`
  (`withChildrenLists`), `application/use-cases/WriteNodes.ts` (`order`), `domain/nodeOperations.ts` (`treePath`),
  `infrastructure/mcp/toolKit.ts` (`storedAppPath`, `runtimeNodePath`), `partTools.ts`, `appTools.ts`,
  `use-cases/CreateApp.ts` (`ScreenPlaceholder`, `PLACEHOLDER_ROOT`), `use-cases/CreateScreen.ts` (placeholders,
  pattern hints), `partAppTools.ts`, `themeTools.ts` and `src/edge/server/viewRoutes.ts` (failing contrast),
  `StateUiComponentCatalog.ts` and `use-cases/ListIcons.ts` (word ranking), `catalogTools.ts` (token names),
  `guide.ts` (topic `commerce`, build steps, external uses), `logicTools.ts`, `nodeTools.ts`.
- stateui-mcp: `src/infrastructure/mcp/StateUiMcpServer.ts` (`STATEUI_MCP_SERVER_NAME`, `nodeServerName`),
  `src/config/startNodeServer.ts`. Tests: `test/nodeTools.test.ts`, `test/partAppTools.test.ts`,
  `test/themeTools.test.ts`, `test/themePresets.test.ts`, `test/tools.test.ts`, `test/serverName.test.ts`,
  `src/infrastructure/mcp/instructions.test.ts`.
- The size cut: statenet `infrastructure/mcp/agentTools.ts` (`START_HERE_TOOLS`), `toolKit.ts` (`ARCHETYPE_SEARCH_TEXT`),
  `themeTools.ts` (`describePresets`), `partAppTools.ts`, `appTools.ts`, `partTools.ts`, `runTarget.ts`, `modelTools.ts`,
  `nodeTools.ts`, `logicTools.ts`, `browserTools.ts`, `runTools.ts`, `catalogTools.ts`, `libraryTools.ts`, `dataTools.ts`.
  Tests: stateui-mcp `test/toolSet.test.ts`, `test/themePresets.test.ts`.
