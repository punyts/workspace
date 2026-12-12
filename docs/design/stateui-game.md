# stateui-game: the game library

Status: built (2026-12-11).

Asked for on 2026-12-11: "we should move the game related code to a new repo stateui-game", then, after the owner
created `punyts/stateui-game`: "Design the stateui-2d and stateui-game splits".

## Design

stateui-game takes the game loop out of stateui-components: the step of the bodies (`PlayWorld`: velocity, the held
control keys, gravity, solids, bounds, contacts and settling), the loop that runs it on the animation frame
(`SceneLoop`) and the game keys (`SCENE_KEYS`, `keyName`, `takenKey`). That is about 900 lines with their tests. The
`scene3d` component stays in stateui-components and runs the library, as it runs the loop today
([stateui-game-loop.md](stateui-game-loop.md), [stateui-game-input.md](stateui-game-input.md)).

The library is DOM-free and depends on no `@punyts/stateui-*` package. It reads the scene by structure, as stateui-3d
does: it declares the few fields of a node it steps (`path`, `position`, `rotation`, `geometry`, `velocity`, `body`,
`control`, `bounds`) instead of importing `Scene3dTree` from the component. So the step can run anywhere: in the page
today, and later in the logic engine or on the authority, where a move can be checked
([stateui-games-and-3d-modeling.md](stateui-games-and-3d-modeling.md): "guards on the server keep it honest").

### What moves

From `stateui-components/src/shared/` to `stateui-game/src/`, with their tests:

| From | To | Notes |
|---|---|---|
| `play/play.ts` | `src/world.ts` | `PlayWorld`, `Grid`, `reach`, `readBody`, `readBounds`, the shape halves, the limits |
| `play/loop.ts` | `src/loop.ts` | `SceneLoop`; it takes the structural node type, not `Scene3dTree` |
| `scene3d/keys.ts` | `src/keys.ts` | the key names; `scene3d` imports them for `keys` and the event `key` |

`SceneLoop` already takes its frame as an option (the page passes `requestAnimationFrame`), so the library stays
DOM-free; a test or the authority passes its own clock.

### What stays

- stateui-components: the `scene3d` controller (raising `contact`, `data-play="moving"`, taking keys) and
  `scene3d/repeat.ts`, which binds copies with a `body` to their records and imports `readBody` from stateui-game.
- stateui-app: `seededRandom` and `random` in the logic functions. They serve any logic, not only games.
- stateui-mcp: the preview's `hold`, `pressKey` and `waitResting`, and the `scene3d-play` guide topic.

### Workspace

- `stateui-game` joins the npm `workspaces` after `stateui-3d` (it needs no StateUI library), so `clone`, `build`,
  `test`, CI and `npm run status` take it. It goes in `.gitignore`, in `mcp:build`, `edge:build` and the image's build
  line.
- The package is `@punyts/stateui-game`, single quotes, built like stateui-3d (`tsc -b tsconfig.build.json`), Apache-2.0, `test` only (no browser suite: the
  browser checks of the loop stay in stateui-components' `scene3d-play.browser.test.ts`).
- CLAUDE.md's library table gains a row.

### Next in this repo

The library is where the game pieces the games doc lists as gaps go: turns and their order, scores, a move checked on
the authority by the same step, and bodies in a 2D `drawing` (stateui-2d's drawing running the same world with
`z` fixed).

## Rules and Constraints

- No DOM, no Node and no `@punyts/stateui-*` dependency; the clock and the scene come in by structure.
- The step is deterministic: the same bodies, keys and steps give the same positions on every replica. No
  `Math.random` and no wall-clock reads inside the step.
- The library never writes state. The component writes a body's record at a contact, at rest and when the game stops,
  as [stateui-game-loop.md](stateui-game-loop.md) sets out.

## Decisions

- The repo exists; the owner created it (2026-12-11). Apache-2.0, as every library (owner, 2026-12-11).

## As built

- `stateui-game/`: `src/world.ts` and `src/world.test.ts` (from `play/play.ts`), `src/loop.ts` (from `play/loop.ts`),
  `src/keys.ts` and `src/keys.test.ts`, `src/json.ts` (`JsonValue`), `src/index.ts`. `SceneLoop<T extends PlayNode>`
  takes the node type as a parameter; `PlayNode` is `kind`, `key`, `path`, `properties` and `children`. It builds
  like stateui-3d (`tsc -b tsconfig.build.json`) and has no dependency.
- stateui-components: the `scene3d` controller runs `new SceneLoop<Scene3dTree>(...)` and imports the keys from
  `@punyts/stateui-game`; `src/shared/scene3d/repeat.ts` imports `readBody` and `readVector`. The loop's browser
  checks stay in `test/composites/scene3d-play.browser.test.ts`.
- Workspace: `package.json` workspaces and the `mcp:build` and `edge:build` scripts, `.gitignore`,
  `docker/Dockerfile`, `infra/aws/deploy.mjs`'s list of repos, CLAUDE.md's table.
