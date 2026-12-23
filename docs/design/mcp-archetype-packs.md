# MCP archetype packs

Status: proposed (2026-12-22); the owner decides before anything is built.

Asked for on 2026-12-22:

> I wonder if it would be better to have multiple MCPs, the main app tools, then maybe an office MCP for the doc,
> slide, and sheets, and then perhaps a 2D and 3D, then a game. I'm sure there are a few more. Then those MCPs can
> expand and be less generalized, with their own description, etc.

## Recommendation
One MCP server, not several. It always serves the core tools and loads one **archetype pack** at a time beside them.
A pack carries its own tools and its own instructions, and grows without touching the core or the other packs. The
server swaps packs and sends the MCP `notifications/tools/list_changed`, so the client lists the tools again.

The word pack is already taken: a content pack is a bundle of parts with terms (`packs.md`). The owner picks the word
before this is built (kit and bench are free).

## What exists today
- **The tools are generic.** The 44 tools in `stateui-mcp/test/expectedTools.ts` all work on any document: none
  belongs to an archetype. What is archetype-specific is content: components (`slideDeck`, `sheet`, `scene3d`), library
  patterns (`universal.slides.deck`), guide topics (11 of the 44 are 3D) and knowledge kinds.
- **The archetypes already narrow the content.** `build-archetypes.md` stores an archetype on the app (`app`, `deck`,
  `document`, `workbook`, `diagram`, `game2d`, `model3d`, `game3d`), ranks every search by it, and answers its build
  steps from `ui_guide <archetype>` (`statenet/src/stateui/application/archetypeGuides.ts`).
- **The instructions are near their cap.** `buildServerInstructions` (`statenet/.../mcp/instructions.ts`) serves the
  always-on topics `start`, `sections` and `keys` in full and one pointer line for each of the other 41 topics.
  `test/toolSet.test.ts` caps the served text at 15,669 characters; without the catalog it is 8,542 today.
- **The edge does not speak MCP to its agent.** `statenet/src/edge/agent/AgentTurns.ts` takes the same tool
  definitions (`createAgentTools`) and sends them to the Anthropic API on each request, tools first, as a cached prefix
  that stays the same bytes for the whole turn.

So a pack today would hold instructions and the archetype's topic pointers, and no tools. It pays off once tools
specific to an archetype are wanted (slide and cell operations for office, mesh and rig operations for 3D, tuning the
play loop for games). Those tools are not designed here.

## The design
- **Core.** The 44 tools and the instructions as now, less the pointer lines of the topics that move into packs.
  The core is enough to build any archetype, as it is today; a pack makes it shorter and better guided.
- **A pack per archetype.** The pack's key is the archetype, since the archetype is what the app stores and every
  search reads. The owner's groups are shared tool groups that several packs include: office tools in `deck`,
  `document` and `workbook`; scene tools in `model3d` and `game3d`; play-loop tools in `game2d` and `game3d`; drawing
  tools in `diagram` and `game2d`. The `app` pack starts empty.
- **What a pack holds.** Its tools (names unique across the core and every pack), its instructions (the archetype's
  steps from `archetypeGuides.ts` and the pointer lines of its topics) and its topics. Every topic stays readable through
  `ui_guide` whatever pack is loaded.
- **Loading.** `ui_app_create` and `ui_app_configure` with `archetype`, and `ui_guide <archetype>`, load that
  archetype's pack and unload the one before. The result carries the pack's instructions: MCP delivers server
  instructions only at `initialize`, and there is no notification to change them. The server then sends
  `tools/list_changed`. The loaded pack is per MCP session.
- **A call to a tool of a pack not loaded** fails with a typed error in the catalog (`pack-not-loaded`, naming the
  archetype to load), never as an unknown tool.
- **Clients that ignore `tools/list_changed`.** A server option (`--packs all`) lists the core and every pack's tools
  from the start, which is today's behaviour; loading then only returns the instructions.
- **The node path.** `stateui-mcp` serving a statenet node (`startNodeServer.ts`, `NodeClient`) takes its tools and
  instructions from the node when it starts. The node gives the core and each pack's tools and instructions, and the
  local server swaps them as above.
- **The edge.** The agent service chooses the pack when a turn starts, from the app's archetype, and appends the pack's
  instructions to the system prompt. The tools stay fixed within a request. When a call in the turn changes the
  archetype, the next request of the loop carries the new pack: one cache write, since the tools head the cached prefix.
  Magnetic's first turn, which sets the archetype today (`edge/agent/instructions.ts`), is the usual case.

## Separate servers, compared
| | One server, packs | Separate servers |
|---|---|---|
| Shared tools | the core once | every server needs `ui_list`, `ui_get`, `ui_validate`, the preview and the data tools, so they repeat under prefixed names (`mcp__stateui-office__ui_get` beside `mcp__stateui__ui_get`) and the model must choose between copies |
| Cross-archetype work | a deck with a chart, a game with a form: the core and an `archetype` argument on a search reach it | the agent needs two servers loaded, or the tool is copied into both |
| Who switches | the agent, by setting the archetype | the person, by enabling servers in the client's config; the agent cannot |
| Instructions | core under its cap, each pack under its own | each server has its own, but a client loads every configured server, so the texts add up unless the person disables some |
| Shared state | one process holds the data dir or node session, the preview server and Chromium | each server opens them again; several processes on one data dir need the shared server (`stateui-local`) |
| The edge | one tool set with a pack chosen per turn | nothing changes: the edge does not use MCP, so it would compose the same pieces anyway |
| Clients without `tools/list_changed` | need `--packs all` | work, each server with its fixed list |
| Own description and instructions | per pack, delivered in the load result | per server, delivered at `initialize` |

Separate servers win only on clients that never refresh the tool list, and `--packs all` covers those. The archetype is
a property of the app the agent works on, so one server whose pack follows the app matches the model; a server per
archetype ties it to the client's configuration instead.

### Which clients honor `tools/list_changed`
To check before building. As of this writing: Claude Code and VS Code's agent mode refresh the list on the notification;
Cursor added it during 2025; Claude Desktop and claude.ai connectors have been inconsistent; the Anthropic API's MCP
connector reads the list per request, so a swap applies to the next request. Claude Code also defers MCP tools behind its
tool search when a server lists many, which already cuts what a long list costs there. The check is one session per
client against a test server that swaps a tool after a call.

## Rules and Constraints
- The packs are keyed by the closed list of archetypes in stateui-app's core; there is no pack outside it.
- The core alone can build every archetype. A pack narrows and adds; it never takes a core tool away or refuses a
  valid document, as the archetypes never refuse a node, component or part.
- One pack loaded at a time per session. Tool names are unique across the core and all packs; packs share a tool
  group by including the same definitions, not by copying them under new names.
- `test/expectedTools.ts` pins the core list and each pack's list. `test/toolSet.test.ts` checks that `listTools` is
  the core with no pack loaded and the core plus the pack after each load, that `--packs all` lists every tool once,
  that the core instructions stay under the 15,669 cap, and that each pack's instructions stay under `MAX_TOPIC_CHARS`
  (4,000), since they arrive as a tool result.
- Pack instructions arrive in the load result and through `ui_guide <archetype>`, never by changing the server
  instructions after `initialize`.
- The edge keeps its tools the same bytes within a request; a pack changes only between requests.
- No compatibility: tools and pointer lines that move into a pack leave the core.
