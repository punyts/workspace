# Testing apps built from blocks

Status: research (2026-12-12).

This note surveys declarative test formats, generated tests, accessibility and theme checks, and result reporting, and
draws recommendations for the `test` kind proposed in [business-blocks.md](../design/business-blocks.md) ("Testing:
the test kind"). It reads the test kind against the code as it stands: the logic engine
(`stateui-app/src/core/logic/types.ts`, `engine.ts`), the theme contrast check
(`stateui-app/src/core/theme/contrast.ts`),
the error catalog, the test person and scratch copies ([stateui-test-runs.md](../design/stateui-test-runs.md)), and the
tools `ui_interact`, `ui_logic_trace` and `ui_validate` (`statenet/src/stateui/infrastructure/mcp/`). Claims marked
"(unverified)" come from secondary sources or memory and were not checked against a primary source.

## Summary
- Every mature declarative format has the same three parts as our test kind: setup data, ordered actions, and
  checks of the form "query, predicate, expected value" (Hurl, Salesforce Flow tests, Power Apps Test Engine, Maestro,
  Step CI). The vocabularies that survive are small and closed; the ones that grew an escape hatch to code (Postman
  scripts, Karate's JavaScript, Robot's Python keywords, Power Fx) became programming languages.
- Robust targeting uses a name the author controls and the user cannot see change: Mendix's `mx-name`, Playwright's
  test ids and roles, Maestro's ids. Position (`index-0`) and visible text break first. For us that is the `@id`
  reference (`#save`) first and the node path second; label text is wrong for us because every part ships in four
  languages.
- Waiting is solved by retrying each action and check until it holds or a timeout passes (Playwright, Cypress,
  Maestro). Fixed sleeps are an anti-pattern everywhere. Our runtime can do better than polling: it knows when a logic
  chain has settled, when effects are loading and when writes are durable.
- Generated tests that work well in practice are structural: shortest paths to every state and transition of a
  machine (XState's `xstate/graph`), every row of a table winning once, properties of pure functions (fast-check). LLM
  written tests are useful only behind a filter that runs them and keeps those that pass and add strength (Meta's
  TestGen-LLM); unfiltered, about half fail or assert the current behaviour rather than the intended one.
- Mutation testing measures test strength better than coverage. Logic documents are JSON, so mutating them is cheap
  and needs no compiler: a natural fit for scoring library parts' tests.
- Contrast is checkable without rendering for token pairs, which `checkContrast` already does for seven pairs and the
  data colours. WCAG 2.2's 4.5:1 and 3:1 remain the standard; APCA is not in the current WCAG 3 draft.
- Results should be our own JSON shaped like CTRF (status per test, per check, flaky flag, retries) and exportable to
  JUnit XML. A failure names the check's path, the expected value written in the test, and a reason code; never the
  actual record value.
- Salesforce runs every customer's Apex tests on the current and the candidate release and reports tests that pass on
  one and fail on the other. That is the model for running owners' tests when a library or the runtime changes.

## Declarative test formats

| Format | Setup | Step vocabulary | Check vocabulary | Targeting | Waiting |
|---|---|---|---|---|---|
| Gherkin / Cucumber | `Background`, `Given` steps bound to code | free English lines matched to step definitions | `Then` lines bound to code | whatever the step code does | whatever the step code does |
| Robot Framework | `Suite Setup`, resource files, variables | keywords from libraries, user keywords composed of keywords | keywords (`Should Be Equal`, `Element Should Be Visible`) | library locators (`id=`, `css=`, `xpath=`) | `Wait Until …` keywords, implicit waits per library |
| Playwright (codegen) | fixtures, `storageState`, `beforeEach` | `click`, `fill`, `check`, `selectOption`, `press`, `hover`, `dragTo` | web-first `expect(locator).toHaveText/BeVisible/…` | `getByRole`, `getByLabel`, `getByText`, `getByTestId`; strict | actionability checks before each action; assertions retry until timeout |
| Cypress | `cy.fixture`, `cy.intercept`, `beforeEach` | `click`, `type`, `select`, `check`, `trigger` | chained `should(…)` | `cy.get('[data-cy=…]')`, `contains` | queries and their assertions retry, 4 s default |
| Maestro | `launchApp` with `clearState`, `runFlow` for shared setup | `tapOn`, `inputText`, `scroll`, `swipe`, `pressKey`, `runFlow` | `assertVisible`, `assertNotVisible`, `assertTrue` | `id`, `text` (regex), relative (`below`, `childOf`), `index` | every command waits for its element; `extendedWaitUntil` for long waits |
| Karate | `Background`, `callonce`, JSON/CSV data files | `url`, `path`, `request`, `method`; UI `click`, `input` | `match response == {…}` with fuzzy markers (`#string`, `#notnull`, `#regex`) | JSON paths; UI locators | `retry until <expr>` |
| Hurl | captures from earlier requests, variables | one HTTP request per entry | `[Asserts]`: query (`jsonpath`, `header`, `status`, `duration`) + predicate (`==`, `contains`, `matches`, `exists`, `count`) | JSONPath, XPath | `--retry` on an entry (unverified detail) |
| Tavern | `includes`, pytest fixtures | `stages`, each a request | `response` block: `status_code`, `json`, `headers`; strict key matching options | JSON keys | `delay_before/after`, `max_retries` per stage (unverified) |
| Step CI | `env`, `config`, captures | `workflow` → `tests` → `steps` (HTTP, GraphQL, gRPC, tRPC) | `check`: `status`, `jsonpath`, `schema`, `headers`, `performance` | JSONPath, JSON Schema | retries per step (unverified) |
| Postman collections | environments, pre-request scripts | requests in folders | `pm.test` with `pm.expect` in JavaScript | JavaScript over the response | none built in |
| Power Apps Test Engine | YAML `testSettings`, `onTestCaseStart` | Power Fx: `Select`, `SetProperty`, `Wait`, `Screenshot` | `Assert(<boolean Power Fx>, message)` | control names, `Index()` in galleries | `Wait(control, property, value)`, timeouts in settings |
| Mendix ATS | test data actions, datasets | recorded actions (`Set Value`, `Click Widget`) | `Find/Assert Widget`, assert value | `mx-name` from the ATS Helper; recorder may emit `index-0` | built into actions (unverified) |
| Salesforce Flow tests | simulated triggering record, created or updated | one run of the flow per test | assertions: resource, operator, value, on outcomes after the run | flow resources (`$Record.Field`) | none: synchronous |
| ServiceNow ATF | test steps that create records; rollback after the run | server steps (`Record Insert`, `Run Server Side Script`), form steps (`Set Field Values`, `Click UI Action`) | `Record Validation`, `Field Values Validation` | field names, UI action names | step timeouts |
| Retool app tests | recorded interactions; query mocks | recorded component interactions | assertions on app state, custom Jest assertions | component names | in the recorder (beta, unverified detail) |
| `xstate/graph` test model | the machine's initial state | events of the machine | per-state `meta.test` or path assertions | none: model events map to app actions | async event handlers |

### Notes
- **Gherkin.** The English layer is for people who read but do not write code; every line still needs a step
  definition. A TAV 2025 talk on low-code testing found scenarios costly to keep current. Agents write JSON, so the
  English layer adds nothing; a `summary` line on the test does the same job.
- **Robot Framework.** Keyword-driven: a closed library of keywords plus user keywords composed of them. The
  composition idea is good (a "sign in" step reused across tests); its arbitrary Python keywords are what we must not
  allow.
- **Playwright.** The locator order the docs recommend is role, label, placeholder, text, test id, then CSS and XPath.
  Locators are strict: a locator matching two elements fails rather than picking one. Before each action it waits for
  the element to be visible, stable, enabled, editable and to receive events, and web-first assertions retry until
  they hold. Codegen picks the most user-facing locator it can.
- **Cypress.** Separates queries (retried) from commands (run once); assertions chained on a query retry with it.
  Arbitrary `cy.wait(ms)` is called an anti-pattern in its own docs. Test retries are off by default.
- **Maestro.** The closest in spirit to us: YAML flows of a few dozen commands, element matchers by id or text with
  relative constraints, and every command waits for its element. The official docs do not state the timeout.
- **Karate.** Its `match` with fuzzy markers (`#string`, `#uuid`, `#ignore`) shows how to assert a shape without
  pinning values: useful for checks that must not reveal record values.
- **Hurl, Tavern, Step CI.** API test formats with one shared shape: request, captures, then asserts as "query,
  predicate, value". Hurl's predicate list (`==`, `!=`, `<`, `contains`, `startsWith`, `matches`, `exists`, `isString`,
  `isInteger`, `isList`, `isIsoDate`, negation with `not`, filters like `count`) is a good closed set to borrow.
  Step CI adds JSON Schema checks.
- **Postman.** Checks are JavaScript (`pm.test`). Powerful and unsafe; the counterexample for us.
- **Power Apps Test Engine.** YAML test plans whose steps are Power Fx: `Select(control)`, `SetProperty(control.Text,
  …)`, `Assert(expression)`. The idea that checks are expressions in the platform's own formula language matches our
  plan to write checks in `@punyts/expression`. In preview.
- **Mendix ATS.** Targets widgets by `mx-name`; its own docs warn that recorded steps with `index-0` break when a grid
  gains a row and recommend "Find Item/Row by unique text" instead. The lesson: rows by key, never by position.
- **Salesforce Flow tests.** A test is a simulated triggering record (created or updated, not both), one run, and
  assertions of resource, operator and value. Test records are not saved. Now covers record-triggered, autolaunched
  and Data Cloud-triggered flows. This is the closest analogue to our logic tests.
- **ServiceNow ATF.** Tracks records a test creates and rolls them back after the run; rollback cannot be turned off
  and does not undo calls to third parties or REST calls into the same instance (community reports). Our scratch
  copies give the same guarantee by construction.
- **Retool and Bubble.** Retool has a native app test recorder with query mocks in beta and documents Playwright and
  Cypress for end-to-end tests. Bubble has no built-in test format that I found (unverified).
- **OutSystems.** Its BDDFramework component writes Given/When/Then steps as server actions; no JSON test format.
- **XState.** In v5 the graph utilities moved into `xstate/graph` (the `@xstate/test` and `@xstate/graph` packages
  are deprecated). `createTestModel(machine).getShortestPaths()` yields one path per reachable state;
  `getSimplePaths()` adds every cycle-free path. Machines with context need `stopWhen` or a limit, since their state
  space is unbounded.

## Generated tests
- **Model-based testing of machines.** Treat the machine as a graph: states are nodes, transitions are edges labelled
  by their trigger. State coverage takes the shortest path to each state; transition coverage takes a path through
  each edge; simple paths cover each cycle-free route. Our machines differ from XState's in one way that matters: a
  trigger is a change at a path with `is`, `was` and `if` conditions, not a named event. A generator can satisfy a
  trigger with a literal `is` by writing that value at its path; an `if` expression or a `result` trigger needs data
  or an answer the generator cannot always invent, so those edges are reported as "not reached by generation" rather
  than failed. `after` triggers need a test clock.
- **Tables.** Every row should win for at least one input. The validator already reports gaps (`SUI-LOGIC-GAP`) and
  rows that never win (`SUI-LOGIC-UNREACHABLE`); a generated test per row, with inputs drawn from that row's
  conditions and breaks, checks the outputs are written.
- **Property-based testing.** fast-check generates inputs and shrinks failures to a minimal case; `fc.commands` with
  `modelRun` generates sequences of actions against a simplified model. Good targets for us: compute functions (the
  output fits the manifest's schema for any input that fits its input schema, `FunctionEntry`), model checks (every
  sample record passes; a record with one field set outside its type or range fails with `SUI-MODEL-FIELD`), and
  expressions in `@punyts/expression`. Properties run in the library's own vitest suite, not in the test kind, since
  they need a generator.
- **Mutation testing.** A mutant is a small change to the code; a test suite that does not fail on it has a gap.
  Stryker is the JavaScript tool; the score is killed mutants over all mutants, with equivalent mutants as noise.
  Google runs it only on changed lines and shows a few mutants per review, filtering unproductive ones (Petrović et
  al., 2021: 760,000 changes, 2 million reported mutants). Research on LLM-written tests found 100% line coverage with
  a 4% mutation score on one subject (MutGen, 2025): coverage alone says little. For us the logic is JSON, so mutants
  are simple edits: change a transition's `to`, drop a command, flip an `is`, change a table cell, swap a comparison in
  an `if`. Scoring a library part's tests by these mutants needs no compiler and no instrumentation.
- **Snapshot and visual regression.** Pixel comparisons fail on fonts, anti-aliasing, GPU and platform differences;
  Playwright names baselines per platform for that reason, and our own stateui-components references are per platform
  (`*-chromium-win32.png`). Tolerances (`threshold`, `maxDiffPixelRatio`) hide noise but also small real changes. JSON
  snapshots of state are deterministic but turn every intended change into a review. Neither fits a test that travels
  with a part to other owners, other themes and other platforms.
- **LLM-generated tests.** Meta's TestGen-LLM (FSE 2024): of generated tests on Instagram code, 75% built, 57% passed
  reliably and 25% raised coverage; engineers accepted 73% of the filtered recommendations. The filter (build, pass
  repeatedly, add coverage) is what made it usable. Studies find LLM oracles often assert what the code does rather
  than what it should do, and LLMs judge external oracles at under 50% accuracy (arXiv 2410.21136). An ASE 2025 paper
  reports LLM oracles reaching a 43% mutation score against 45% for human ones on its benchmark. In short: an agent
  may write tests, but a run must accept them, and a mutant they kill is the evidence they check something.

## Accessibility and theme checks
- **axe-core.** The common rule engine (about 100 rules, tagged by WCAG level; count unverified for the current
  release). It returns violations, passes and "incomplete": checks it could not decide, such as contrast over a
  background image, a gradient or a pseudo-element. Incomplete is not a pass. It needs a rendered DOM, so it belongs in
  the UI runner's baseline, per screen, with incomplete reported separately from violations.
- **Contrast standards.** WCAG 2.2 (a W3C Recommendation since October 2023) keeps 4.5:1 for normal text, 3:1 for
  large text and for non-text UI parts (1.4.11). APCA was explored for WCAG 3 and marked for removal in 2023; the March
  2026 WCAG 3 working draft says the contrast algorithm is yet to be determined. Ship WCAG 2 ratios as the gate; APCA
  can be reported as information at most.
- **Contrast without rendering.** Contrast of token pairs is pure arithmetic on resolved colours. `checkContrast`
  already resolves references on the effective tree and checks `color.<tone>.base` against `color.<tone>.on` for six
  tones, `color.text.base` against `color.surface.base`, and every `color.data.*` against the surface at 3:1, as
  `SUI-THEME-CONTRAST` warnings. The extension the design asks for is a list of pairs per component: each component
  declares the token pairs it draws text and focus rings with (foreground, background, minimum ratio), and the check
  runs them on every theme and every mode overlay (`dark`, `contrast`). Translucent colours need a backdrop to
  composite over; the declared background of the pair supplies it. Pairs that cannot resolve are reported as
  undecided, as axe's incomplete.
- **Focus and keyboard.** WCAG 2.2 adds 2.4.11 Focus Not Obscured (AA), 2.4.13 Focus Appearance (AAA) and 2.5.8
  Target Size (AA, 24 by 24 CSS pixels). A generated keyboard test can press Tab from the start of a screen and record
  the order of focused nodes: every interactive node is reached, none twice before a cycle, the order follows the
  tree's reading order, and Escape closes an open overlay and returns focus. This needs the browser, so it is a UI
  baseline test. Our key bindings (`key.<chord>`) can be checked statically: no binding shadows Tab or Shift+Tab, which
  the runtime already keeps with focus.

## Results and reporting
- **Formats.** JUnit XML is what CI systems read, but it has no single schema; each tool writes a dialect (testsuites,
  testcase, failure, skipped, properties). TAP 14 is a line protocol (`ok`, `not ok`, YAML diagnostics) that streams
  well. CTRF is a JSON format with a summary (passed, failed, skipped, pending, other, flaky, start and stop) and
  per-test status, duration, `retries`, `flaky`, message and trace; its spec is young.
- **What a result needs.** Per run: the part and its version, the runtime and library versions, the runner, start,
  duration, totals. Per test: name, status (`passed`, `failed`, `error` for a broken test, `skipped`), attempts, flaky.
  Per check: its key in the test, the step after which it ran, the path or expression, the expected value as written
  in the test, the outcome, and a reason code. For a failed `is` check the reason says how the actual differed without
  giving it: `absent`, `other-type` with the actual's type, `other-value`, `other-length` with the count for a list or
  map. Karate's fuzzy markers show this is enough to act on.
- **Not logging values.** Expected values come from the test, which the author wrote, so they may be shown. Actual
  values are record values and stay out of results and logs, as the design's rules require. The logic trace already
  has the right grain: unit, outcome (`fired`, `condition`, `other-state`, `refused`, `failed`) and written paths,
  never values; a failed test attaches the trace runs of its steps.
- **Flakiness.** Google reported about 1.5% of all test runs flaky, and 84% of pass-to-fail transitions in its CI were
  flaky rather than real (Micco, 2016-2017). Logic tests can be made deterministic: a test clock for `after` and
  `debounce`, fixed record keys from `newKey`, answers for effects and calls given in the test. UI tests cannot be
  fully: retry a failed UI test once, mark it flaky when the retry passes, and count flaky results per test so a test
  that flips often is shown to its owner.
- **Running owners' tests when the platform changes.** Salesforce runs all Apex tests of orgs with Apex twice, on the
  current release and the release candidate, and investigates tests that pass on the first and fail on the second
  (the "Hammer" process, 2013 blog; current scope unverified). The comparison matters: a test that already failed is
  the owner's problem, a test that newly fails is the platform's. For us: when a library or the runtime changes, run
  the logic and baseline tests of every part on the current and the candidate build, and report new failures by part
  and owner before the release ships.

## Recommendations for the test kind

### Two runners, one shape
Keep one JSON shape and pick the runner from the steps: only `raise`, `set`, `answer` and `wait` steps make a logic
test; any interaction makes a UI test. A logic test runs `createLogicEngine` over an in-memory `LogicHost` with a test
clock (`schedule`), fixed keys (`newKey`), and `effect` and `call` adapters that serve the test's answers.

### Steps
Steps are an ordered map of named steps (no arrays of anonymous steps, no integer-like keys). Each step has one verb:
- `raise`: an event of a node, written as the explicit change the runtime makes: `$.raised.<node path>.<event>`
  with `true` or the event's data. Events are state in our runtime, so this is exact and needs no DOM.
- `set`: a value at a state path, as a person's write (`explicit: true`); for a field the person changed.
- `answer`: the answer of an effect or a `call` that is pending, for tests of async paths, when the test wants to
  control the order. Answers given in `given.answers` are served at once instead.
- `wait`: advance the test clock by milliseconds (logic) so `after` and `debounce` triggers fire. Never a sleep.
- `click`, `fill`, `choose`, `select`, `press`, `key`, `focus`, `hover`, `drag`: `ui_interact`'s actions, with the
  same meanings and the same `path` and `value`. Note that `ui_interact`'s `press` sends a key to a node; a button
  press is `click`. The design doc's "press" should read `click`.
- `use`: run another test's steps by name (a shared "sign in" or "open order"), as Robot's user keywords and Maestro's
  `runFlow`; no parameters at first.

### Checks
`expect` holds named checks, after a step (on the step) or at the end. Each check has one form:
- `path` with one predicate from a closed list borrowed from Hurl: `is`, `not`, `in` (one of a list), `exists`,
  `absent`, `count` (items of a list or keys of a map), `type`; numbers take `above`, `below`, `atLeast`, `atMost`.
- `that`: an expression through `@punyts/expression` that must be true, with the document's functions.
- `error`: a catalog code that must be raised, optionally `at` a path (a `SUI-MODEL-FIELD` on a save, a
  `SUI-RUN-ON-COMMAND`).
- `unit`: a trace outcome for a named unit in this step, such as `{ "unit": "orderFlow", "outcome": "refused" }`, read
  from the logic trace; for asserting a guard refused or a rule did not fire.
- `notified`: a `notify.<name>` app event was raised.
- In a UI test, `node` with `visible`, `enabled`, `focused` or `text` (a locale text key, not literal text), read from
  the rendered tree.

### Targeting
1. An `@id` reference (`#submit`), which survives moving the node and is what logic already uses.
2. A node path (`$.screens.order.children.form.children.submit`), as `ui_interact` takes today.
3. Rows and cards by record key (`row: { of: "#orders", key: "o-draft" }`), never by rendered position (`slots.0`),
   which Mendix's own docs warn against.

Not by label or visible text: every part ships de, es and fr texts, and a test must pass in each locale. Not by CSS or
XPath. Roles are better checked than used for targeting: the accessibility baseline checks that every interactive node
has a role and a name.

### Waits
No timing in tests. After each step the UI runner waits until the page is settled: no logic chain running, no effect
`loading`, writes with `await: 'durable'` durable, drawings and scenes drawn (`ui_interact` already reports pending
scenes). Each check then retries until it holds or a fixed timeout passes (a runner setting, not a test field), as
Playwright's web-first assertions do. The logic runner is synchronous and needs no waits except the test clock.

### Fixtures
`given` holds records per binding (`data`), or a named dataset (`dataset`) of the parts the tested part binds, plus
other state such as `$.route`, the clock's start, and `answers` for effects and calls by name. Records use real keys,
never integer-like. UI tests start from the test person's scratch copies with `given` laid over them, and reset after,
so no test writes an owner's data. A test that needs a signed-in role names the role, never credentials.

### How tests travel
A test is a part in the same org and bundle as the part it tests (`of`), versioned with it and taken with it. Taking
a linked part brings its tests read-only; an owner who edits the part sees which of its tests now fail, and may copy a
test to change it. The library build runs every bundle's logic and baseline tests; a platform change runs every
owner's tests on the current and the candidate build and reports new failures.

### What to generate
- Each screen mounts over its sample data, validates (`ui_validate` has no errors) and raises no runtime error.
- Each machine: the shortest path to every state and through every transition whose trigger the generator can
  satisfy; the rest listed as not reached.
- Each table: one case per row, which must win and write its outputs.
- Each flow's write passes the target model's checks; each model's sample records pass and one mutated record per
  field type fails with `SUI-MODEL-FIELD`.
- Each theme and mode: every component's declared token pairs at their minimum ratio.
- Each screen in the UI baseline: axe-core with no violations (incomplete reported apart) and a Tab walk that reaches
  every interactive node.
- For library parts only: a mutation score of their hand-written tests over JSON mutants of their logic, shown in the
  library build, not a gate at first.

### What to leave out
- Code in tests: no scripts, hooks or custom matchers beyond expressions.
- Sleeps and per-test timeouts.
- Visual snapshots and JSON state snapshots as checks; screenshots stay a tool for the agent to look at.
- Label, text, CSS and XPath targeting.
- A Gherkin layer; `summary` says what the test is for.
- Stubbing arbitrary network calls; effects and calls are answered by name.
- Tests written by an agent that have not passed once on the current part; `ui_test_write` should run the test and
  refuse one that fails, unless it is marked as expected to fail for a known bug.

### Proposed shapes
A logic test, of an orders app whose machine `orderFlow` keeps each order's status at
`$.data.orders.{order}.status`, with a guard rule refusing an empty order and a `call` to a server procedure:

```json
{
    "of": "business.app.orders",
    "summary": "A draft order is placed when submitted, and an order with no lines is refused",
    "given": {
        "data": {
            "orders": {
                "o-draft": { "status": "draft", "lines": { "l-tea": { "sku": "tea", "qty": 2, "price": 3.5 } } },
                "o-empty": { "status": "draft", "lines": {} }
            }
        },
        "clock": "2026-12-12T09:00:00Z",
        "answers": { "calls": { "placeOrder": { "status": "accepted" } } }
    },
    "steps": {
        "submitDraft": {
            "raise": "$.raised.screens.order.children.submit.press",
            "with": { "order": "o-draft" },
            "expect": {
                "placed": { "path": "$.data.orders.o-draft.status", "is": "placed" },
                "total": { "that": "$.data.orders.o-draft.total == 7" },
                "told": { "notified": "orderPlaced" }
            }
        },
        "submitEmpty": {
            "raise": "$.raised.screens.order.children.submit.press",
            "with": { "order": "o-empty" },
            "expect": {
                "refused": { "unit": "nonEmptyOrder", "outcome": "refused" },
                "stillDraft": { "path": "$.data.orders.o-empty.status", "is": "draft" }
            }
        },
        "lapse": { "wait": 86400000 }
    },
    "expect": {
        "draftsExpire": { "path": "$.data.orders.o-empty.status", "is": "expired" }
    }
}
```

`with` is the event's data where the runtime writes data rather than `true`; for an event inside a list row the raise
path names the row's node path, which is how `$.raised` records a row's copy. Whether row events carry the record key
this way should be checked against the runtime before the shape is fixed (unverified).

A UI test of the same app, run as the test person on scratch copies:

```json
{
    "of": "business.app.orders",
    "summary": "A person adds a line to an order and sees the total change",
    "given": {
        "dataset": "orders.sample",
        "route": { "screen": "order", "params": { "order": "o-draft" } }
    },
    "steps": {
        "openAdd": { "click": "#addLine" },
        "pickItem": { "choose": "#lineSku", "value": "coffee" },
        "typeQty": { "fill": "#lineQty", "value": "3" },
        "save": {
            "click": "#saveLine",
            "expect": {
                "dialogClosed": { "node": "#lineDialog", "visible": false },
                "lineCount": { "path": "$.data.orders.o-draft.lines", "count": 2 }
            }
        },
        "reachTotal": { "key": "Tab" }
    },
    "expect": {
        "total": { "that": "$.data.orders.o-draft.total > 7" },
        "noErrors": { "error": "none" },
        "focusMoved": { "node": "#orderTotal", "focused": true }
    }
}
```

Open points: whether `given.dataset` names a dataset part or a sample dataset inside the tested part's bundle; whether
`error: "none"` is a check or the default (an unexpected runtime error should fail every test, as the baseline's "raises
no error" does); and how `use` passes a record key without parameters.

## Sources
- Cucumber, Gherkin reference: https://cucumber.io/docs/gherkin/reference/
- Robot Framework user guide: https://robotframework.org/robotframework/latest/RobotFrameworkUserGuide.html
- Playwright, locators: https://playwright.dev/docs/locators
- Playwright, best practices: https://playwright.dev/docs/best-practices
- Playwright, actionability: https://playwright.dev/docs/actionability
- Cypress, retry-ability: https://docs.cypress.io/app/core-concepts/retry-ability
- Maestro, wait commands: https://docs.maestro.dev/advanced/wait
- Maestro, assertVisible: https://docs.maestro.dev/api-reference/commands/assertvisible
- Karate: https://github.com/karatelabs/karate
- Hurl, asserting the response: https://hurl.dev/docs/asserting-response.html
- Tavern: https://taverntesting.github.io/
- Step CI: https://docs.stepci.com/
- Postman, writing tests: https://learning.postman.com/docs/tests-and-scripts/write-scripts/test-scripts/
- Power Apps Test Engine YAML format: https://learn.microsoft.com/en-us/power-apps/developer/test-engine/yaml
- Power Apps Test Engine Power Fx functions: https://learn.microsoft.com/en-us/power-apps/developer/test-engine/powerfx
- Mendix ATS, Find/Assert Widget: https://docs.mendix.com/appstore/partner-solutions/ats/rg-one-findassert-widget
- Mendix ATS, Find Item/Row: https://docs.mendix.com/appstore/partner-solutions/ats/ht-two-cab-11-find-itemrow
- Salesforce, FlowTest metadata:
  https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_flowtest.htm
- Salesforce Trailhead, create flow tests:
  https://trailhead.salesforce.com/content/learn/modules/flow-implementation-1/create-flow-tests
- ServiceNow ATF rollback FAQ:
  https://www.servicenow.com/community/developer-blog/automated-test-framework-faqs-can-i-disable-rollback/ba-p/2288970
- ServiceNow, tables excluded from rollback:
  https://docs.servicenow.com/bundle/utah-application-development/page/administer/auto-test-framework/reference/atf-excluded-from-rollback.html
- Retool, native app testing: https://docs.retool.com/apps/guides/observability/testing
- Retool, WebDriver tests: https://docs.retool.com/apps/guides/webdriver-testing
- TAV 51, difficulties of automated testing in low-code:
  https://fg-tav.gi.de/fileadmin/FG/TAV/51.TAV/TAV51_Israt_Extra_Difficulties_of_Automated_Testing_in_Low-Code_Development.pdf
- Stately, xstate/graph: https://stately.ai/docs/xstate-graph
- fast-check, model-based testing: https://fast-check.dev/docs/advanced/model-based-testing/
- Stryker Mutator: https://stryker-mutator.io/
- Petrović et al., Practical Mutation Testing at Scale (2021): https://arxiv.org/abs/2102.11378
- MutGen, On Mutation-Guided Unit Test Generation (2025): https://arxiv.org/abs/2506.02954
- Alshahwan et al., Automated Unit Test Improvement using LLMs at Meta (FSE 2024): https://arxiv.org/abs/2402.09171
- Do LLMs generate test oracles that capture actual or expected behaviour? (2024): https://arxiv.org/abs/2410.21136
- Neurosymbolic test oracles (ASE 2025): https://homes.cs.washington.edu/~mernst/pubs/neurosymbolic-oracles-ase2025.pdf
- Argos, fixing flaky visual tests: https://argos-ci.com/blog/fix-flaky-visual-tests
- Deque, axe color-contrast rule: https://dequeuniversity.com/rules/axe/4.9/color-contrast
- axe-core: https://github.com/dequelabs/axe-core
- W3C, What's new in WCAG 2.2: https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/
- W3C, WCAG 3.0 working draft: https://www.w3.org/TR/wcag-3.0/
- Adrian Roselli, WCAG3 contrast as of April 2026:
  https://adrianroselli.com/2026/04/wcag3-contrast-as-of-april-2026.html
- CTRF: https://github.com/ctrf-io/ctrf
- TAP 14 specification: https://testanything.org/tap-version-14-specification.html
- Google Testing Blog, flaky tests (Micco): https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html
- Salesforce, Here comes the Hammer (2013): https://developer.salesforce.com/blogs/2013/05/here-comes-the-hammer
- Salesforce, Apex testing:
  https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_intro.htm
