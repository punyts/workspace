# Build archetypes

Status: built (2026-12-22).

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

- **Stored on the app.** `ui_app_create` and `ui_app_configure` take `archetype` (default `app`). Every search takes
  `archetype`, the app's or another one, and `archetype: "any"` widens it.
- **Instructions.** Plan step 1 starts with choosing the archetype. The topic `archetypes` lists them, and
  `ui_guide <archetype>` answers one archetype's build steps and the topics it reads.
- **Searches.** One table in the core names the components and part-name prefixes each archetype owns.
  `ui_components_search`, `ui_patterns_search` (its `kind` replaced by `archetype`) and `ui_parts_search` rank what
  is outside the archetype lower; they never leave it out, and mark it `outside: true`. A result whose best hit is outside is weak.
- **Searching outside the archetype.** The agent can search outside the archetype on every search: components,
  patterns, parts and knowledge each take `archetype` naming another archetype, or `"any"` for all of them (owner,
  2026-12-21). A deck that needs a chart, or a game that needs a form, finds it this way.
- **Knowledge.** `knowledge_search` defaults to the archetype's kinds; `kinds` or `archetype: "any"` widens it, as for
  the other searches. `KNOWLEDGE_INSTRUCTIONS` asks for a search before a plan only where the archetype has research.
- **Magnetic.** The archetype is chosen when the app is made, and the home screen Magnetic makes is that archetype's
  starting screen, not always header, body and footer.

Built on 2026-12-22: "build the archetypes".

## Open questions
- More archetypes: `site` (a landing page; the `marketing` and `splitHero` shells exist), `scene` (a 3D viewer or room
  planner from the furniture, room and outdoor kits, without modelling or play), `animation` (a scene recorded to webm,
  or a narrated deck).

## As built
- **The list.** `stateui-app/src/core/archetype/archetypes.ts`: `ARCHETYPES`, `ANY_ARCHETYPE`, `isArchetype`,
  `isArchetypeScope`. What each archetype owns is one table, `ARCHETYPE_OWNS`, instead of an `archetypes` list on every
  component, pattern and bundle: the components made for it (`slideDeck`, `sheet`, `scene3d`, the drawing shapes) and
  the prefixes of its part names (`universal.slides.`, `business.`). A component or name no archetype owns fits every
  one, so an owner's own parts are never pushed down. `componentFits`, `nameFits` and `rankByArchetype` read it.
  Test: `archetypes.test.ts`.
- **On the app.** The app blueprint takes `archetype` (`blueprint/read.ts` refuses an unknown one); `ui_app_create`
  and `ui_app_configure` set it (`CreateApp.ts`, `ConfigureApp.ts`, `partAppTools.ts`). The searches take it as an
  argument: the agent passes the app's archetype rather than the server reading it from an app.
- **Searches.** `ui_components_search`, `ui_patterns_search` (its `kind` removed) and `ui_parts_search` take
  `archetype`: they rank the widest result (20, or 50 parts), put what fits first, mark the rest `outside: true` and cut
  to the limit; a result whose best hit is outside is weak (`statenet/src/stateui/application/archetypeRanking.ts`,
  `SearchComponents.ts`, `SearchPatterns.ts`, `LibraryParts.ts`). `knowledge_search` (`stateui-pg`,
  `KnowledgeIndex.ts`) reads the archetype's kinds unless `kinds` is given; `any` reads every kind. Tests:
  `SearchComponents.test.ts`, `archetypeGuides.test.ts`, `KnowledgeIndex.test.ts`, stateui-mcp `tools.test.ts`.
- **Guide.** `statenet/src/stateui/application/archetypeGuides.ts` holds each archetype's summary, steps, topics and
  knowledge kinds. The topic `archetypes` lists them; `ui_guide <archetype>` answers one archetype's steps. Build step 1
  starts with choosing the archetype. Tests: `archetypeGuides.test.ts`, stateui-mcp `guide.test.ts`,
  `instructions.test.ts`.
- **Magnetic.** Magnetic still makes an app of archetype `app` with a header, body and footer; its agent sets another
  archetype with `ui_app_configure` on the first turn and replaces the home root with that archetype's start
  (`statenet/src/edge/agent/instructions.ts`). Choosing the archetype when the app is made is not built.

## Rules and Constraints
- One closed list of archetypes, in stateui-app's core with the other vocabularies.
- An archetype narrows what the agent is shown first; it never refuses a node, component or part in a valid document,
  and every search can reach outside it (`archetype` naming another one, or `"any"`).
- No compatibility for `ui_patterns_search`'s `kind`: it is replaced.
