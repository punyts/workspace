# Magnetic: knowledge search

Status: built. Asked for on 2026-12-14: "I want to add a RAG that will hold all of the business, apps, screens, etc.,
research, as well as details on how to create apps. We'll use this here in Claude but also in the magnetic agent."
Later the same day: "This should be for magnetic only." And: "Let's add some industry knowledge to the RAG, i.e. color
best practices, layout and screen design best practices, etc. Then let's update the MCP description".

## What it is
One read-only tool, `knowledge_search`, that answers a question in plain words or names with the passages closest to
it: a section or table row of the research, a business, app, screen, component or model of the catalog, or a guide
topic on building apps, or a section of design practice. Each hit gives its id, kind, source, title, text and a score. The Magnetic agent uses it while
it plans an app ("what does a dental practice need", "screens of a work order app"), and Claude here reaches the same
tool through the `magnetic` MCP server, which lists the hosted server's tools.

It is Magnetic's: the tool comes from statenet-server through the edge's search tools, beside `data_search` and
`data_similar`, so only a server on Postgres with an embedder and a product with a corpus offers it. The shared tool
set (`createAgentTools`) and the local `stateui` MCP do not get it, and stateui-mcp's pinned tool list does not change.
The edge's `/agent/tools` (a remote stateui-mcp) now lists the server's search tools as its own agent has them.
Where `knowledge_search` is among them, the agent's system prompt and the remote MCP's instructions gain
`KNOWLEDGE_INSTRUCTIONS` (statenet `src/edge/agent/instructions.ts`): search once for the business or need before
planning an app, and for the design before choosing a theme or designing a screen; the person's words win. The local
`stateui` MCP's instructions do not change.

## The corpus
`npm run knowledge:build` in magnetic reads the workspace's `docs/research/` and writes `magnetic/knowledge/`:
- `chunks.json`: about 18,200 passages `{ id, kind, source, title, text }`, one per line, in a fixed order.
  - Research (about 3,300): each `docs/research/*.md` split at its headings into passages of at most about 1,500
    characters; a table longer than that is a passage per row, each cell named by its column. Sources sections are
    left out.
  - Design practice (about 440, kind `design`): the `docs/research/design-*.md` files, written for this corpus in our
    own words from public design systems and standards: colour, typography, layout and spacing, the design of each
    kind of screen, forms, interface writing, charts and tables, accessibility, interaction, and the visual style of
    each industry and audience. Each `###` section stands alone and ends with how to apply it in StateUI.
  - Catalog (about 13,600): every entry of `catalog.json` as one passage, with the names of the apps, screens,
    components, industries and businesses it links to (at most 30 of each) in place of their ids.
- `vectors/<kind>.json`: each passage's vector from the server's local model (`Xenova/all-MiniLM-L6-v2`, 384
  dimensions, float32 in base64), keyed by the sha256 of its title and text, in the format of `seed.embeddings.json`,
  one vector per line (owner, 2026-12-14: ship the vectors in git, as float32). One file per kind keeps each under
  about 12 MB; about 37 MB in all. The build keeps the vectors of unchanged passages and embeds the rest; `-- --research <dir>` builds from another
  research folder.

The guide's topics are not in the corpus: statenet-server adds them from its own build (`guideKnowledge`), so they are
never stale, and embeds them when it loads the corpus. `magnetic/test/knowledge.test.ts` checks that `chunks.json` is
the build of the research and that every passage has a vector. The research ships inside the server image, never as a
page.

## The index
`KnowledgeIndex` in stateui-pg loads a corpus into `knowledge_chunk` once per corpus version (the hash of its passages)
and model, from the shipped vectors, embedding a passage only when it has none for the server's model, then removes the
model's older versions. `serve` loads it in the background at start; a search waits for it. A search is hybrid,
because the model knows meaning but not names such as `business.inventory.movement` or NAICS 7225: the 60 nearest
passages by cosine distance and the 60 best by full text (the query's words joined by OR), merged by reciprocal rank.
Arguments: `query`, an optional `kinds` filter (research, design, industry, vertical, business, app, screen, component, model,
guide) and `limit` (8 by default, at most 25).

## Rules and Constraints
- Read-only and the same for everyone: the corpus holds no owner's data, so it needs no workspace or access check, and
  `knowledge_chunk` has no row-level security.
- The query is never logged.
- The results are text the agent reads. Nothing goes into an app except through the agent's own tool calls.
- One corpus per server build. No upload, no per-owner documents.
- After the research changes, run `npm run knowledge:build` and commit `knowledge/` with it. Embedding needs the
  model's runtime, which the workspace leaves optional:
  `npm install --no-save --workspaces=false @huggingface/transformers@4.3.2` at the root.

## As built
- `stateui-pg/migrations/0004_knowledge.sql`: `knowledge_chunk`.
- `stateui-pg/src/knowledge/KnowledgeIndex.ts`: `KnowledgeIndex`, `knowledgeTool`, `readKnowledgeCorpus`,
  `knowledgeHash`. Test: `src/knowledge/knowledgeIndex.test.ts`.
- `statenet-server/src/backend.ts`: the `knowledge` option, `guideKnowledge`, the tool among the search tools;
  `src/cli.ts` reads `<product>/knowledge`. Test: `src/server/search.test.ts` ("Knowledge search").
- `statenet/src/edge/server/startEdge.ts`: `/agent/tools` lists the server's search tools, with
  `KNOWLEDGE_INSTRUCTIONS` when knowledge_search is there; `src/edge/agent/instructions.ts`: `KNOWLEDGE_INSTRUCTIONS`
  and `agentSystemPrompt`'s `knowledge`. Test: `src/edge/agent/AgentSessions.test.ts`.
- `docs/research/design-*.md`: the ten design practice files.
- `magnetic/scripts/knowledge/chunks.mjs`, `scripts/buildKnowledge.mjs`, `knowledge/`. Test: `test/knowledge.test.ts`.
