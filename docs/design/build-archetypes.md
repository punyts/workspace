# Build archetypes

Status: proposed (2026-12-21).

Asked for on 2026-12-21:

> Let's audit our MCP. I think we need to help the agent out by categorizing what's going to be built and then
> restricting the knowledge and other searches. The categories (we probably need to come up with a better term) are
> application, slide deck, document, spreadsheet/workbook, 2D game, 3D model, 3D game, and any others you can think of

The term is **archetype**: "archetype ... this is for agents, so the length and academic" (owner, 2026-12-21). It is
unused in the code, unlike kind, type, category, format, mode and medium.

## What the audit found
- The always-on build steps (`statenet/src/stateui/infrastructure/mcp/guide.ts`, topics `start` and `sections`) describe a
  data app: theme, model and dataset, a shell pattern, screens, sections, logic. A deck, document or workbook starts from
  a library pattern (`universal.slides.deck`, `universal.docs.report`, `universal.sheets.editor`) that only its topic
  names, behind one pointer line among about 40. Eleven of the 41 topics are 3D.
- Magnetic's agent prompt (`statenet/src/edge/agent/instructions.ts`) starts every app from a header, body and footer
  home screen and a to-do example.
- `knowledge_search` holds 27,839 passages, about 98% of them business software (research 6,879, screens 7,926,
  models 5,933, apps 3,401, businesses 2,718, components 452, design 438). `KNOWLEDGE_INSTRUCTIONS` asks for a search
  before every plan, so a game or a deck is planned from business results. The corpus has no research on decks,
  documents, games or 3D modelling.
- The library (owner 4) is almost all `business.*`, `common.*`, `industry.*` and `science.*`; the 3D parts are in the
  universal org (owner 6). `ui_parts_search` with `library: true` mixes them.
- `ui_patterns_search` has a `kind` argument with one value, `screen`. `ui_components_search` narrows by `category`,
  which is what a component is (forms, data), not what is built.
- The game loop (`play`, `body`, `contact`) exists only in `scene3d`; there is no 2D loop.

## The design
An app has one archetype. Each archetype names its starting pattern, its guide topics, the library subjects its parts
come from and the knowledge kinds it reads.

| Archetype | Starts from | Guide topics | Library | Knowledge |
|---|---|---|---|---|
| `app` | the shell patterns | the app topics | business, common, industry, science | all |
| `deck` | `universal.slides.deck` | slides, texts, drawing, colours | `universal.slides`, images | design, guide |
| `document` | `universal.docs.*` | documents, texts, spreadsheets | `universal.docs`, images | design, guide |
| `workbook` | `universal.sheets.editor` | spreadsheets, sheet-commands | `universal.sheets` | design, guide |
| `diagram` | a drawing screen | drawing, drawing-shapes, colours | the shape notations | guide |
| `game2d` | a drawing with play (a 2D game loop, owner 2026-12-21) | drawing, drawing-play, logic, tables | universal | guide |
| `model3d` | a scene3d workshop | scene3d, -models, -modeling, -shapes, -surface, -character | universal rigs and props | guide |
| `game3d` | a scene3d with play | scene3d, -play, -behavior, -travel, -blocks, -staging | universal | guide |

- **Stored on the app.** `ui_app_create` and `ui_app_configure` take `archetype` (default `app`). A search that names an
  app, or runs in an app's context, narrows by its archetype without the agent repeating it; an `archetype` argument
  overrides it, and `archetype: "any"` widens the search.
- **Instructions.** The always-on text keeps only what every archetype shares, and plan step 1 becomes "choose the
  archetype". `ui_guide <archetype>` answers that archetype's build steps and the pointer lines of its topics.
- **Searches.** Components, patterns and bundles carry an `archetypes` list beside `purposes`.
  `ui_components_search`, `ui_patterns_search` (its `kind` replaced by `archetype`) and `ui_parts_search` rank what
  is outside the archetype lower; they never leave it out. A weak result says so and names `archetype: "any"`.
- **Searching outside the archetype.** The agent can search outside the archetype on every search: components,
  patterns, parts and knowledge each take `archetype` naming another archetype, or `"any"` for all of them (owner,
  2026-12-21). A deck that needs a chart, or a game that needs a form, finds it this way.
- **Knowledge.** `knowledge_search` defaults to the archetype's kinds; `kinds` or `archetype: "any"` widens it, as for
  the other searches. `KNOWLEDGE_INSTRUCTIONS` asks for a search before a plan only where the archetype has research.
- **Magnetic.** The archetype is chosen when the app is made, and the home screen Magnetic makes is that archetype's
  starting screen, not always header, body and footer.

## Open questions
- More archetypes: `site` (a landing page; the `marketing` and `splitHero` shells exist), `scene` (a 3D viewer or room
  planner from the furniture, room and outdoor kits, without modelling or play), `animation` (a scene recorded to webm,
  or a narrated deck).

## Rules and Constraints
- One closed list of archetypes, in stateui-app's core with the other vocabularies.
- An archetype narrows what the agent is shown first; it never refuses a node, component or part in a valid document,
  and every search can reach outside it (`archetype` naming another one, or `"any"`).
- No compatibility for `ui_patterns_search`'s `kind`: it is replaced.
