# MCP archetype kits

Status: built (2026-12-23). The kits hold instructions and topic pointers; no tool group has tools of its own yet.

Asked for on 2026-12-22:

> I wonder if it would be better to have multiple MCPs, the main app tools, then maybe an office MCP for the doc,
> slide, and sheets, and then perhaps a 2D and 3D, then a game. I'm sure there are a few more. Then those MCPs can
> expand and be less generalized, with their own description, etc.

## Recommendation
One MCP server, not several. It always serves the core tools and loads one **archetype kit** at a time beside them.
A kit carries its own tools and its own instructions, and grows without touching the core or the other kits. The
server swaps kits and sends the MCP `notifications/tools/list_changed`, so the client lists the tools again.

The word is kit (owner, 2026-12-22): pack already names a bundle of parts with terms (`packs.md`).

## What exists today
- **The tools are generic.** The 44 tools in `stateui-mcp/test/expectedTools.ts` all work on any document: none
  belongs to an archetype. What is archetype-specific is content: components (`slideDeck`, `sheet`, `scene3d`), library
  patterns (`universal.slides.deck`), guide topics (11 of the 44 are 3D) and knowledge kinds.
- **The archetypes already narrow the content.** `build-archetypes.md` stores an archetype on the app (`app`, `deck`,
  `document`, `workbook`, `diagram`, `game2d`, `model3d`, `game3d`), ranks every search by it, and answers its build
  steps from `ui_guide <archetype>` (`statenet/src/stateui/application/archetypeGuides.ts`).
- **The instructions are near their cap.** `buildServerInstructions` (`statenet/.../mcp/instructions.ts`) serves the
  always-on topics `start`, `sections` and `keys` in full and one pointer line for each of the other 41 topics.
  `test/toolSet.test.ts` caps the served text at 15,669 characters; without the catalog it is 7,095 with the kit topics moved out (8,542 before).
- **The edge does not speak MCP to its agent.** `magnetic-agent/src/AgentTurns.ts` takes the same tool
  definitions (`createAgentTools`) and sends them to the Anthropic API on each request, tools first, as a cached prefix
  that stays the same bytes for the whole turn.

So a kit holds instructions and the archetype's topic pointers, and no tools yet. It pays off once tools
specific to an archetype are wanted (slide and cell operations for office, mesh and rig operations for 3D, tuning the
play loop for games). Those tools are not designed here.

## The design
- **Core.** The 44 tools and the instructions, less the pointer lines of the topics that move into kits: the topics
  marked `kit` in `guide.ts` (slides, documents, spreadsheets, sheet-commands, drawing-shapes, drawing-play and the
  eleven 3D topics). drawing and paint-field stay in the core: apps draw charts and sketches too.
  The core is enough to build any archetype, as it is today; a kit makes it shorter and better guided.
- **A kit per archetype.** The kit's key is the archetype, since the archetype is what the app stores and every
  search reads. The owner's groups are shared tool groups that several kits include: office tools in `deck`,
  `document` and `workbook`; scene tools in `model3d` and `game3d`; play-loop tools in `game2d` and `game3d`; drawing
  tools in `diagram` and `game2d`. The `app` kit starts empty.
- **What a kit holds.** Its tools (names unique across the core and every kit), its instructions (the archetype's
  steps from `archetypeGuides.ts` and the pointer lines of its topics) and its topics. Every topic stays readable through
  `ui_guide` whatever kit is loaded.
- **Loading.** `ui_app_create` and `ui_app_configure` with `archetype`, and `ui_guide <archetype>`, load that
  archetype's kit and unload the one before. The result carries the kit's instructions: MCP delivers server
  instructions only at `initialize`, and there is no notification to change them. The server then sends
  `tools/list_changed`. The loaded kit is per MCP session.
- **The edge** does not add `kit` to the result: the next request's system prompt carries the kit's instructions.
- **A call to a tool of a kit not loaded** fails with a typed error in the catalog (`kit-not-loaded`, naming the
  archetype to load), never as an unknown tool.
- **Clients that ignore `tools/list_changed`.** A server option (`--kits all`, env `STATEUI_MCP_KITS`; the shared server takes it per session as `/mcp?kits=all`, which the bridge sends) lists the core and every kit's tools
  from the start, which is today's behaviour; loading then only returns the instructions.
- **The node path.** `stateui-mcp` serving a statenet node (`startNodeServer.ts`, `NodeClient`) takes its tools and
  instructions from the node when it starts. The node gives the core and each kit's tools and instructions, and the
  local server swaps them as above.
- **The edge.** The agent service chooses the kit when a turn starts, from the app's archetype, and appends the kit's
  instructions to the system prompt. The tools stay fixed within a request. When a call in the turn changes the
  archetype, the next request of the loop carries the new kit: one cache write, since the tools head the cached prefix.
  Magnetic's first turn, which sets the archetype today (`magnetic-agent/src/instructions.ts`), is the usual case.

## Separate servers, compared
| | One server, kits | Separate servers |
|---|---|---|
| Shared tools | the core once | every server needs `ui_list`, `ui_get`, `ui_validate`, the preview and the data tools, so they repeat under prefixed names (`mcp__stateui-office__ui_get` beside `mcp__stateui__ui_get`) and the model must choose between copies |
| Cross-archetype work | a deck with a chart, a game with a form: the core and an `archetype` argument on a search reach it | the agent needs two servers loaded, or the tool is copied into both |
| Who switches | the agent, by setting the archetype | the person, by enabling servers in the client's config; the agent cannot |
| Instructions | core under its cap, each kit under its own | each server has its own, but a client loads every configured server, so the texts add up unless the person disables some |
| Shared state | one process holds the data dir or node session, the preview server and Chromium | each server opens them again; several processes on one data dir need the shared server (`stateui-local`) |
| The edge | one tool set with a kit chosen per turn | nothing changes: the edge does not use MCP, so it would compose the same pieces anyway |
| Clients without `tools/list_changed` | need `--kits all` | work, each server with its fixed list |
| Own description and instructions | per kit, delivered in the load result | per server, delivered at `initialize` |

Separate servers win only on clients that never refresh the tool list, and `--kits all` covers those. The archetype is
a property of the app the agent works on, so one server whose kit follows the app matches the model; a server per
archetype ties it to the client's configuration instead.

### Which clients honor `tools/list_changed`
The check is `bin/mcp-list-changed-check.mjs`, an MCP server over stdio (or Streamable HTTP with `--http <port>`). At
the start it lists one tool, `check_first`. Calling it adds `check_second` and sends `tools/list_changed` while the call
is open. A client passes when it lists and calls `check_second` in the same session without a restart; `check_second`
answers with the code word "kestrel". `--log <file>` records each `initialize`, `tools/list` and `tools/call`, so the
log shows whether the client listed the tools again.

| Client | Version | Date | Result |
|---|---|---|---|
| Claude Code CLI, stdio | 2.1.318 | 2026-12-22 | passes: one print-mode turn listed the tools again 4 ms after the notification and called `check_second` |
| Claude Code CLI, Streamable HTTP | 2.1.318 | 2026-12-22 | passes, the same way |
| Claude Code in the desktop app's Code tab | | | not run: needs a new session with the server added (steps below) |
| Claude Desktop chat | | | not run (steps below) |
| claude.ai connectors | | | not run: needs a public HTTPS address (steps below) |
| VS Code agent mode | | | not run: the agent cannot be driven from the command line (steps below) |
| Cursor | | | not run: not installed on this machine (steps below) |
| Anthropic API MCP connector | | | not run: needs a public HTTPS address (steps below) |

A client that fails gets the server started with `--kits all`: it lists every kit's tools from the start, so it pays the
whole list's size on every request, as today, and loading a kit only returns its instructions. The archetype then
narrows the searches and the guide, not the tool list. A client that defers MCP tools behind a tool search (Claude Code
does when a server lists many) pays little for the long list either way.

Steps for the clients not yet run. Each passes when the reply gives the code word "kestrel" and the log shows a second
`tools/list` after the notification. The prompt for each is: "Call check_first. Then, if check_second is available,
call it and report its code word; otherwise say 'check_second not available'."
- **The Code tab.** `claude mcp add --scope user check -- node D:/Projects/code/punyts/bin/mcp-list-changed-check.mjs --log D:/check-code-tab.log`,
  open a new Code tab session, send the prompt, then `claude mcp remove --scope user check`. Note the app's version
  (Help, About).
- **Claude Desktop chat.** Add `"check": { "command": "node", "args": ["D:/Projects/code/punyts/bin/mcp-list-changed-check.mjs", "--log", "D:/check-desktop.log"] }`
  under `mcpServers` in `%APPDATA%\Claude\claude_desktop_config.json`, restart the app, start a new chat, send the
  prompt. Remove the entry afterwards.
- **VS Code agent mode.** `code --add-mcp "{\"name\":\"check\",\"command\":\"node\",\"args\":[\"D:/Projects/code/punyts/bin/mcp-list-changed-check.mjs\",\"--log\",\"D:/check-vscode.log\"]}"`,
  open Copilot Chat in Agent mode, start the server from the MCP list if it is stopped, send the prompt. Note
  `code --version`. Remove the server from the MCP list afterwards.
- **Cursor.** The same entry as Claude Desktop's in `%USERPROFILE%\.cursor\mcp.json`; enable it under Settings, MCP,
  send the prompt in Agent mode, note Help, About.
- **claude.ai connectors.** `node bin/mcp-list-changed-check.mjs --http 8765 --log D:/check-claude-ai.log`, expose it
  with a tunnel (`cloudflared tunnel --url http://127.0.0.1:8765`), add `<tunnel url>/mcp` as a custom connector under
  Settings, Connectors, send the prompt in a new chat with the connector on. The server has no authentication and its
  two tools return only text: stop the tunnel and remove the connector afterwards.
- **The Anthropic API MCP connector.** With the same tunnel, one Messages request with the beta header
  `anthropic-beta: mcp-client-2025-11-20`, `mcp_servers: [{ "type": "url", "url": "<tunnel url>/mcp", "name": "check" }]`
  and `tools: [{ "type": "mcp_toolset", "mcp_server_name": "check" }]`, and the prompt as the user message. It passes
  when one response holds both calls. If it calls only `check_first`, send the conversation again: a second request that
  calls `check_second` means the connector lists the tools per request.

## Rules and Constraints
- The kits are keyed by the closed list of archetypes in stateui-app's core; there is no kit outside it.
- The core alone can build every archetype. A kit narrows and adds; it never takes a core tool away or refuses a
  valid document, as the archetypes never refuse a node, component or part.
- One kit loaded at a time per session. Tool names are unique across the core and all kits; kits share a tool
  group by including the same definitions, not by copying them under new names.
- `test/expectedTools.ts` pins the core list. `kits.test.ts` checks the listed tools with no kit, after each load and
  in `all` (every tool once), and that each kit's instructions stay under `MAX_TOPIC_CHARS` (4,000), since they arrive
  as a tool result; `test/toolSet.test.ts` keeps the core instructions under the 15,669 cap. A kit group that gets
  tools adds them to `expectedTools.ts` per kit.
- Kit instructions arrive in the load result and through `ui_guide <archetype>`, never by changing the server
  instructions after `initialize`.
- The edge keeps its tools the same bytes within a request; a kit changes only between requests.
- No compatibility: tools and pointer lines that move into a kit leave the core.

## As built
- statenet `src/stateui/infrastructure/mcp/kits.ts`: `KIT_GROUPS`, `KIT_GROUPS_OF`, `createKits` (every archetype's kit from
  the groups' tools), `kitInstructions`, `KitSession` (the listed tools, `find`, `load`, `afterCall`), `kitNotLoaded`,
  `archetypeLoadedBy`. `guide.ts` marks the kit topics; `buildServerInstructions` leaves their pointer lines out;
  `ui_guide <archetype>` answers `kitInstructions`. Test: `kits.test.ts`.
- statenet's edge: `AgentTurns` reads the app's archetype at the start of a turn, lists the core and its kit, appends
  the kit's instructions to the system prompt, and loads another kit after a call that sets the archetype;
  `GET /agent/tools` answers `kits` beside `tools`, and `POST /agent/call` runs any kit's tool. Tests: `AgentTurns.test.ts`,
  statenet-server's route tests.
- stateui-mcp: `createStateUiMcpServer` and `createNodeMcpServer` keep a `KitSession` per MCP session, advertise
  `tools.listChanged` and send `tools/list_changed` when a load changes the list; `--kits <one|all>` in
  `config/options.ts`, through `startServer`, `startNodeServer`, the shared server and the bridge. Tests:
  `test/toolSet.test.ts`, `src/config/options.test.ts`, `src/infrastructure/mcp/guide.test.ts`,
  `src/infrastructure/mcp/instructions.test.ts`.
