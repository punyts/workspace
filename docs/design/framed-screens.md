# Framed screens: one shell around every screen

Status: built (2026-12-26).

Asked for on 2026-12-26, after the first trial with screen patterns:

> Draft the navigation design

## The problem

In the after-varied-screens trial (`varied-screens.md`, "Measuring it"), 9 of 29 screens came from a pattern, most of
them home. Two of the three finance builds put `universal.screen.topNavigation` on home and then built the dashboard by
hand in its `content` slot, though `universal.screen.dashboard` was the first hit for the need. One booking build did the
same. finance-2 copied `topNavigation` again for its second screen and filled the menu a second time.

A shell (`stateui-layout-shells.md`) and a content pattern are each a whole screen, and a screen has one root. An
agent that wants a menu on every screen must pick the shell, and then the content patterns are of no use to it. The
guide says a header or menu shared by screens is best one composed component placed in each screen, but no build did
that.

Nothing at run time needs to change. A composed component's use merges over its tree by path, so
`{ "component": "shop-frame", "children": { "content": { "children": { … } } } }` already draws the frame around
whatever the screen puts in `content`. A `nav` marks the item whose `screen` is the current route by itself, so one
frame serves every screen unchanged. What is missing is a tool path that builds the frame once and puts each new
screen in it.

## Design

### A frame is a composed component with a content path

A composed part may hold `frame: { content, menu? }`: the path in its tree of the children map a screen's content
goes in, such as `children.content.children`, and the path of the children map of the nav whose items reach the
screens. A component with `frame` is a **frame**. `ui_app_create` makes it, and `ui_composed_write` keeps it when it
changes the tree.

The five shells that wrap content name two of their slots as `frame: { content: "content", menu: "menu" }`:
`topNavigation`, `sideNavigation`, `bottomTabs`, `feed` and `marketing`. A pattern search hit shows the `frame`, and
`ui_pattern_write` takes one. The other shells (`threePane`, `chatFirst`, `controlRoom` and the rest) lay out the whole
screen and stay screen patterns.

### `ui_app_create` makes the frame

`ui_app_create` takes `frame: { pattern, params?, arrangement? }`, a shell that declares a frame. It copies the shell
with its params into the owner's composed component `<app>-frame` and fills the menu with one `menuItem` per screen of
the plan (home and the `screens` placeholders, in order: key, `_label` from the title, `screen`). A placeholder with
`menu: false` gets no item, for a checkout or a confirmation that is reached by a button. Home goes in the frame's
content: `home` is a content pattern or a node tree as now, placed under the key `main` of the content, so its slot
paths come back under `$.screens.home.children.content.children.main`. Every placeholder's root is the bare frame.
A pattern without `frame` is refused with the names of those that have one.

The result adds `frame: { name, slots }`, the shell's slots other than the content one (`menu`, `headerActions`,
`footer`) as paths in the composed part, to change with `ui_composed_write`. The part, scoped to the app, and the app are checked together and written as one
change, or nothing is.

### `ui_screen_create` puts a new screen in the frame

When the app's start screen is framed (its root is a frame), a new screen is framed too, and so is a placeholder
whose root is the bare frame: its pattern or root goes in the frame's content under `main`, and the slot paths it
returns are under it. A root that is itself the frame is kept as given. `frame: false` makes a screen without
it, such as a sign-in or a full-bleed checkout; `frame: "<name>"` picks another frame of the owner's. A screen added
with no placeholder gets no menu item: the result's `menu: { listed, component, path }` says whether the frame's
menu lists the screen, and where in the frame's tree an item goes.

This reads the app's document, not a memory of the session: a later session, or a person in the editor, gets the
same behaviour.

### Variety and the signature

Every framed screen shares the frame's first levels, so `SUI-LAYOUT-ALIKE` reads a framed screen's signature from
its content, not from the frame: `contentKeys` follows the root's overrides (children entries with no component) to
the first node with one. It needs no frame metadata, which the assembled document does not carry. Otherwise every framed screen would read as alike and
`SUI-LAYOUT-ALIKE` would warn on each. The frame's own variety comes from the shell and its arrangement, chosen once.

### The guide

- **Step 4 (app)** searches for the shell, then `ui_app_create` with `frame` for the shell and `home` for the home
  screen's content pattern. A shell with no frame (`threePane`, `chatFirst`) is still `home` itself.
- **Step 5 (screens)** needs no change for framed apps. It names `frame: false` for a screen outside the frame.
- The sentence on a shared header as a composed component placed in each screen is replaced by the frame.

### Measuring it

`signatures.mjs` reads a framed screen's signature from its content. The after-framed-screens trial (2026-12-26:
nine builds of `runBuild.mjs`, Opus 5.5, the same requests as after-varied-screens):

- Every build passed `frame` to `ui_app_create`, and every one chose `universal.screen.topNavigation`. All 32 screens
  of the nine apps sit in their app's frame; no build copied a shell or wrote a second menu.
- 16 of 32 screens came from a content pattern (9 of 29 before), 4 naming an arrangement. Signatures: 32 distinct of
  33 screens, none alike another of its app.
- Builds took 7.2 to 9.9 minutes; 73 of 1,149 calls failed (6.4%, 6.6% before).
- Five failed calls were frame edits: three store builds linked a cart count in the frame's header to the app's data
  (`$.data.session...`), and `ui_composed_write` refused it with `SUI-LINK-MISSING`. A composed component is checked in
  a probe app with nothing bound, even one scoped to a single app. store-2 and store-3 got past it by exposing the
  count for screens to set; store-1 left the count out. Fixed after the trial: a component that belongs to an app is
  checked with that app's bindings.
- One shell for all nine is a new sameness: nothing in the briefs called for a side menu or bottom tabs, but every app
  now opens with the same header and horizontal menu.

After the trial, the shell follows the app's use and has arrangements of its own:

- Step 1 of the guide picks the shell from how the app is used: a site visitors browse (a shop, a guesthouse) takes the
  website shell with a call to action; a tool used at a desk a top menu, or a side menu for many sections; an app used
  on a phone bottom tabs; entries read one under another a feed. Step 4 says the frame's arrangement and header
  choice suit the subject.
- `topNavigation` and `marketing` offer the arrangements `bar` (as before), `brand-led` (the brand, then the menu
  growing to fill the row) and `centred` (brand and menu centred over each other), and a `header` choice: `plain` or
  `band` (a raised strip with room around it).
- The failed calls of both trials also gave four fixes: `ui_component_get` gives an owner component (a pattern's
  `confirmDialog`, listed by search as `source: owner`, was unknown to it 13 times); a refused call lists its blocking
  errors before its warnings; a validator's refused options say the shape each validator takes; and `ui_interact` says
  why a control took no click or fill in 5 seconds (disabled, hidden, covered by another node) instead of the
  browser's timeout. `ui_interact` and `ui_data_query` say that a test run saves a record to its copy of a shared
  dataset, which store-1 took for a lost order.

The after-shell-use trial (2026-12-26: nine builds, the same requests, after the shell choice and the message fixes):

- The shell follows the request: the six store and booking builds took `marketing`, the website shell; the three
  finance builds took `topNavigation`. Eight named the `brand-led` arrangement and one `centred`; six chose the `band`
  header. No build took bottom tabs or a side menu, which no brief asked for. Builds of one request still chose alike.
- 20 of 33 screens came from a pattern (16 of 32 before), 4 naming an arrangement. Signatures: 31 distinct of 33,
  none alike another of its app.
- Builds took 6.6 to 13.6 minutes; 56 of 1,091 calls failed (5.1%, 6.4% before). The causes are spread out: four
  `oneOf` options given as `{ values }`, four `ui_component_get` calls, three of them for the library name
  `universal.composed.confirmDialog` that the booking pattern's slot text gave, three unknown `textRole` names (`muted`,
  `lead`), two `colSpan`, two `_label` on a button. After the trial the booking and chat-first slot texts name the
  component, `ui_component_get` takes a dotted name by its last segment, and `ui_model_write` shows a `validators`
  example.
- Two `ui_interact` clicks on a `recordGrid` card were reported as not shown; a card outside a grid takes the click,
  so the cause is not known.

The shell-hints trial (2026-12-27: six builds, two each of three requests whose use suits a shell: `habits` a phone
app, `clinic` a desk tool with seven sections, `news` stories read in turn):

- Each build took the shell its use asks for: both habits builds `bottomTabs`, both clinic builds `sideNavigation`,
  both news builds `feed`. All six finished and passed `ui_validate`.
- Signatures: 26 distinct of 29 screens, none shared between builds and none alike another of its app.
- Builds took 7.2 to 22.4 minutes; 65 of 1,038 calls failed (6.3%). The most common were 10 `ui_interact` runs, 6 of
  them a path with nothing rendered (a frame's menu item or a field addressed by a path that is not where it is
  drawn), 8 `SUI-LOGIC-SHAPE` (a rule's `do` not a list) and 5 each `SUI-STATE-UNKNOWN` and `SUI-LINK-MISSING`.
- Both builds of each request chose the same presentation (denseData, roomy, editorial). The trial ran before the
  guide chose presentations by mood (docs/design/component-looks.md).

## Not done this way

- **A `frame` argument naming a shell on each `ui_screen_create`.** Each screen would get its own copy of the shell,
  and a menu change would be made once per screen. The agent would also have to pass it on every call, and the trial
  showed agents leave arguments like `arrangement` out.
- **A frame around the screens at run time** (the app node drawing a header and menu). An app is its screens, with no
  shell: a frame stays a node in each screen, which every screen can leave out or change.
- **Only a stronger guide sentence.** The guide already says to use a composed component, and no build did.

## Rules and Constraints

- A frame is an ordinary composed component; nothing at run time knows about frames.
- A frame's `content` and `menu` are paths of children maps in its tree; a pattern's `frame` names two of its slots.
- A framed screen's root is the frame with the screen's nodes at the content path, merged as any composed use.
- `ui_screen_create` frames a new screen only when the app's start screen is framed, and never when `frame` is `false`.
- A frame belongs to its app: deleting the app deletes it, and a write keeps children at its content and menu paths.
- A placeholder is a screen whose root is a bare panel or a bare frame; only a placeholder is taken over by `ui_screen_create`.
- The shell's own slots stay in the composed part. A screen's slots are paths in the screen.
- A component that belongs to an app is checked with that app's bindings, so a frame may link the app's data. A
  component of no app is checked with nothing bound.

## Decisions

- The menu starts with every screen of the plan, and a placeholder with `menu: false` is left out (owner, 2026-12-26:
  "Go with both defaults").
- `ui_screen_create` frames a new screen when the app's start screen is framed, unless `frame` is `false` (owner,
  2026-12-26: "Go with both defaults").

## As built

- stateui-app: `PatternFrame` and `ComposedFrame` (`src/core/blueprint/types.ts`); `readPattern` reads `frame`
  (`src/core/convention/patterns.ts`); `contentKeys` and the framed signature in `validateAlikeScreens`
  (`src/core/validate/alike.ts`). Tests: `patterns.test.ts`, `alike.test.ts`.
- statenet: `src/stateui/application/screenFrames.ts` (the frame's name, root, menu items, and the pending part the
  check reads); `CreatePartApp` (`CreateApp.ts`) and `CreateScreen` frame screens; `WritePattern` takes `frame` and
  `WriteComposed` keeps it and its paths; `DeletePart` deletes an app's components with it (`deleteRule`'s `goesWith`); `GetComponent` gives an owner component and its frame; `WritePart` checks a component that belongs to an app with that app's `uses` (passed to
  `validatePart`, bound in the probe of `partChecks.ts`); the tools in `partAppTools.ts`, `appTools.ts`, `patternTools.ts`, `catalogTools.ts`; the
  hit in `StateUiPatternCatalog.ts`; guide steps 1, 4 and 5 in `guide.ts`; the library seed `seed/4`.
- stateui-mcp: `frame` on the five shells in `scripts/library/screens/`, the arrangements and `header` choice of
  `topNavigation` and `marketing`; `scripts/measurement/signatures.mjs`. Tests:
  `test/patternCreate.test.ts` ("framed screens", the frame linking its app's data included).
