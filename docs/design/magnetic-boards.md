# Magnetic as boards: a rail, one board that nests, and shared parts

Status: built as magnetic2 under `/m2` beside the current UI (2026-11-28); the current pages are not replaced yet.
One question remains, and the gaps are listed under As built.

Asked for on 2026-11-28:

> Let's re-imagine the ui. We have this nice and flexible editor diagram. It has a way to navigate between screens and
> state and themes and localiztion. If I think about that, there is only one thing in there that is specific to the
> application we're editing; screens. Themes and logic are their own branch. Locale is another. What if we make the
> user's profile a diagram, we could include their usage. We could make the org a diagram, with apps an settings.

Then "Could you create 3 designs using html". The three were A (one map: the org board), B (a rail and boards: your
profile) and C (a path and uses: an app's screens), with derivations: a hub layout, the three combined (ABC) and a
phone list. The owner chose ABC: "I like ABC. Let's see what each screen in this paradigm looks like". The eight screens
are artboards S1 to S8 on the design canvas (https://claude.ai/artifact/65RuaVyEu2K1ae4dyetAsD, private to the owner).

## The problem
The editor is organised around one app. Its views (Screens, Statenet, Theme, Logic, Locale) sit side by side as if each
belonged to that app, but only screens do. A theme or a logic module is an owner's part that several apps use
(`uses` in the app document), and editing it in one app's Theme view changes the others without the editor showing
that. The profile and the org are plain pages and tabs (Your apps, [magnetic-home.md](magnetic-home.md); org settings,
[magnetic-orgs-and-invites.md](magnetic-orgs-and-invites.md)), apart from the boards that
[magnetic-zoom.md](magnetic-zoom.md) telescopes through.

## The design
Every page has the same frame:

- **Top bar:** the logo, a breadcrumb that is the address (You › Northwind › Orders desk › Home), Find, and the actions
  of the level (New app; Preview and Publish in an app).
- **Rail** (left, 240 px): the person (their profile board), then each org they belong to with its role, and under the
  current org its admin pages: Board, People, Plan and billing, Sign-in and domains. At the bottom, the agent-use meter.
- **Board** (centre): a StateUI `viewport` around a diagram, as Statenet and the screens board are now
  ([magnetic-statenet-diagram.md](magnetic-statenet-diagram.md), [magnetic-screens-board.md](magnetic-screens-board.md)).
- **Panel** (right, 384 px): the selected card, editable: what it is, what it uses, what uses it, and its actions.
- **Agent box** (bottom of the board): scoped to the selection, shown as a chip ("Orders desk › Home"), so a request
  applies where the person is looking.

The board nests rather than switching pages. An app opens in place on the org board and shows its screens; zooming into
a screen edits it. The zoom chords and URLs of [magnetic-zoom.md](magnetic-zoom.md) keep working: each zoom level is a
breadcrumb level.

Parts used by more than one app are **shared** and drawn in teal, with dashed lines to the apps that use them. Before a
shared part is saved, the panel names every app the save changes ("Save to 3 apps"), and offers **Copy for one app**.

### The screens
1. **You** (S1): the person linked to their orgs, their data (personas and instances) and sign-in; a 14-day chart of
   agent use. The panel: this month's use by org and by app, when the pace reaches the limit, Buy agent use, Set a
   limit. Replaces the Usage and Profile tabs of Your apps.
2. **Org board** (S2): the org, its Apps, Themes and logic, and Locale as branches, each with its children. The panel:
   the org's defaults for new apps (theme, languages, who can publish), this month's numbers, and warnings such as
   missing translations. Replaces the Apps and Orgs tabs.
3. **App** (S3): the app's screens as a flow (which screen goes to which) inside the app's frame, and under it the
   shared parts it uses (theme, logic, locale, data). The panel: who uses the app, its address, the changes not yet
   published, Publish.
4. **Screen** (S4): the screen running in its theme, with a strip of the app's screens on one side and the screens it
   goes to on the other; Desktop or Phone, Light or Dark, and which persona and language it runs as. Selecting a node
   opens its fields in the panel (label, value, what a press does, look, texts). This is the editor of today, framed.
5. **Theme** (S5): the theme's colours, type and shape beside a preview of every app that uses it, in that app's modes.
   The panel edits the tokens and shows contrast warnings.
6. **Logic** (S6): a machine drawn as states and transitions, and the rules and lookup tables as a list of sentences.
   Selecting a transition opens the forms of [magnetic-editor-logic-forms.md](magnetic-editor-logic-forms.md) in the
   panel, with where it is started from and a try on a record.
7. **Locale** (S7): every text of every app against every language, filtered by app or by "missing only". The panel
   edits one text in each language and says where it shows.
8. **People and plan** (S8): a plain page from the rail, not a board: people with role, apps and agent use; the plan
   and the org's agent budget. The panel invites a person with a role and apps.

9. **Data** (S9): the org's data state: Models (record shapes) and Datasets (records, with the apps that use each),
   and Connections. The panel: a dataset's fields, who may change it, changes waiting for approval, Open records.
10. **Your data** (S10): the person's application state: one instance per app, drawn laid over the app's definition,
    and their personas per org. The panel: what the instance holds (last screen, filters, drafts, language, mode),
    Open the app, Start over.
11. **Plan and billing** (S11): a plain page from the rail: the agent budget this month, limits per editor, use by
    person, payments. The panel buys agent use through Stripe.
12. **Sign-in and domains** (S12): a plain page from the rail: verified domains, SAML single sign-on, SCIM. The panel
    sets up SAML.
13. **Waiting for you** (S13): shares and org invites on the You board as amber cards with Accept/Reject and
    Join/Decline. The panel: what accepting gives.
14. **New app** (S14): a dashed card on the org board's Apps branch; the panel describes the app, picks a starter
    pattern, shows what it uses from the org (theme, data, languages), and makes it with the agent or by hand.
15. **Agent turn** (S15): the agent box opened as a thread over the board; cards the turn changed are marked. The
    panel lists the turn's changes, split into the app's and shared parts', with Keep and Undo this turn.
16. **App settings** (S16): a plain page under the app: name and address, who can open it, connections, inherited
    languages, Delete. The panel shares the app with people or a link.

On a phone the board becomes its list form (artboard Phone): the branches as cards that fold, the breadcrumb at the
top and the agent box at the bottom. A screen on a phone (Phone2) shows the screen's preview with the selected node's
fields in a bottom sheet above the agent box.

## Rules and Constraints
- The frame, the boards and the panels are StateUI documents, as the editor is now; no iframes, no second pan-and-zoom
  implementation.
- Magnetic is edited with itself (owner, 2026-11-28: "We must be able to edit magnetic with itself, so make sure it
  stays true to the use of stateui"). Every page is a PageSpec in SitePages that an admin edits and publishes from
  /admin/pages; look, layout, texts and behaviour are in the document, and page scripts only load data into `$.data`
  and call endpoints on raised events whose `@id`s the page declares as required.
- Every board level, selection and open panel has a URL, and the browser's Back works through them
  ([magnetic-zoom.md](magnetic-zoom.md)).
- A save is the same checked write as today, at the page's revision, and a step of Undo and Redo. Showing what a save
  changes must not change what it writes.
- The operator's admin pages ([magnetic-admin.md](magnetic-admin.md)) are unchanged; the rail's admin pages are an
  org's, for its owners.
- No migrations or kept old pages: Your apps, its tabs and the org settings page are replaced, not kept beside.

## Decisions
- **Locale is shared at the org, in layers** (owner, 2026-11-28: "Shared at the org", then "There is locale that comes
  with the components. There is locale specific to an application, and depending on the application owner"). A
  text comes from one of three layers, and the nearer layer wins:
  1. **Components:** the texts a component ships with (`<component>.locale.{de,es,fr}.json` in stateui-components),
     such as a date picker's month names. Read-only in Magnetic; an owner or app overrides them.
  2. **Owner:** the texts of the app's owner (an org, or a person for a personal app), used by several of its apps,
     such as "Save" or a field name of shared data. Languages are set here, and every app of the owner has them.
  3. **App:** the texts only that app shows, such as a screen's title.

  Today each app holds its own languages and texts ([magnetic-editor-locale.md](magnetic-editor-locale.md)); that is
  replaced, with no migration. An owner text used by more than one app is a shared part: teal, with "Save to N apps"
  and Copy for one app, which makes it an app text. Locale (S7) shows each text's layer and filters by layer, and an
  app's Locale shows its own texts with the owner and component texts it inherits.

- **State is split by who owns it, and each board shows one owner's state** (owner, 2026-11-28: "Org Data branch",
  then "the application has it's definition state, the user has their application state, and the org owns the data
  state"). There is no separate Statenet view; Statenet is the three boards together, each rooted at its owner's `$`:
  - **Definition state** belongs to the app: its screens, nodes and the parts it uses. The app board (S3) and the
    screen (S4) show it.
  - **Application state** belongs to the person: their instance of each app (what they did in it, laid over its
    definition) and their personas. The You board (S1) shows it, under Your data, one card per app.
  - **Data state** belongs to the org: its models and datasets. The org board (S2) has a fourth branch, **Data**,
    beside Apps, Themes and logic, and Locale; a dataset several apps use is a shared part.

  The lines between boards are links between owners: an app's Data card (S3) and a node's linked value (S4) go to the
  dataset on the org's Data branch, and a person's instance card (S1) goes to the app it overlays.

## Open questions
- **The admin pages in the rail:** that People, Plan and billing, and Sign-in and domains are plain pages, while
  everything a person builds is on a board.

## Stages
1. **R1, the frame:** the top bar, the rail and the panel around the existing boards; the breadcrumb as the address.
2. **R2, You and the org board:** S1 and S2 replace Your apps; S8 replaces the org settings page.
3. **R3, nesting:** an app opens in place on the org board (S3), and a screen zooms into the editor (S4).
4. **R4, shared parts:** teal shared cards with lines to their apps; "Save to N apps" and Copy for one app; S5 and S6.
5. **R5, Locale in layers** (S7): component, owner and app texts, resolved nearest first; languages and shared texts
   move from the app to an owner's locale part that apps link.
6. **R6, the phone list form.**

## As built
magnetic2 lives in `magnetic/src/magnetic2/` and is served under `/m2` beside the current UI, which is unchanged.
Every page, the frame included, is a `PageSpec` listed in SitePages, so an admin edits and publishes it from
/admin/pages. Each page declares its `@id` contract (`required` equals the ids its hearing table names), keeps its
words in de/fr/es locales, and chooses words for a code in the document (`choice`, `coded`, `countWord` in
`board/words.ts`): the server sends codes, counts and data, never English. Page scripts load `$.data` and call
endpoints on raised events.

- **Registry:** `registry.ts` imports each group's `index.ts` (person, org, app, parts, locale) and nothing else;
  `urls.ts` names every page, its group and URL (`M2_PAGES`, `m2Url`); `routes.ts` serves the pages and chains
  each group's `/m2/api/<group>/` endpoints. Tests: `registry.test.ts`, `urls.test.ts`, `routes.test.ts`,
  `pages.test.ts` (every page validates, declares its contract, and has every text in every language).
- **Frame** (`frame/`, `client.ts`): the top bar with the breadcrumb, the rail (a drawer on a phone, opened from a
  menu button), the panel and the agent box; the frame mounts each page in an `embeddedApp` through
  `stateuiHost.pages`, and a screen preview (`m2-app:<id>:<screen>:<mode>:<lang>`) through the app's preview
  endpoint. `/m2/assets/m2.js` is the thin client. Test: `e2e/m2-frame.spec.ts`.
- **Boards** (`board/`): one board page (`boardPage`) with a viewport and diagram, a phone list form
  (`phoneList`, cards that fold), and one card template (`cardTemplate`) whose titles, leads, fact units and answers
  (Accept/Reject, Join/Decline) are words of the document chosen by code. Tests: `board/board.test.ts`,
  `board/fold.test.ts`.
- **Person** (`person/`): You (S1, with Waiting for you, S13), Your data (S10), People (S8), Plan and billing (S11),
  Sign-in and domains (S12). Tests: `person/person.test.ts`, `e2e/m2-person.spec.ts`.
- **Org** (`org/`): the org board (S2) with Apps, Themes and logic, Locale and Data branches, New app (S14, through
  `src/apps/createApp.ts`, the same creation `/new` and an org's apps use, with a starter pattern and the org's
  `newAppTheme`), and Data (S9). Tests: `org/org.test.ts`, `e2e/m2-org.spec.ts`.
- **App** (`app/`): the app board (S3, `app/canvas.ts`: the app as a frame of screen cards with straight flow lines, and the
  shared parts it uses as cards under it, drawn by the tree diagram's `straight` edges and own sizes), the screen
  (S4, the preview in a mode and language), the agent turn (S15, `app/turns.ts`: a snapshot of the owner's parts but
  not datasets, Keep and Undo at the revisions the turn left) and App settings (S16, share links). Tests:
  `app/app.test.ts`, `e2e/m2-app.spec.ts`.
- **Parts** (`parts/`): Theme (S5, each app's preview in the theme's colours for the mode shown) and Logic (S6,
  rules worded from their trigger, a comparison with a number included) with "Save to N apps" and Copy for one app. Tests:
  `parts/parts.test.ts`, `e2e/m2-parts.spec.ts`.
- **Locale in layers** (`locale/`, S7): the owner's locale is the table `owner_locale` (edited into
  `migrations/0001_baseline.sql`; a local database needs `npm run magnetic:reset`, the hosted one a reset by the owner),
  read by `locale/ownerLocales.ts` and laid under each app's translations when an instance starts by stateui-app's
  `applyOwnerLocale` (passed to stateui-mcp's `createServices` as `ownerLocale`). Save here, Save to N apps (refused
  when N changed), Copy for one app, and Share in the Layer box when another app shows the same words. The owner's
  board lists the texts some layer translates (every text while the owner has no language); Missing only adds the
  ones no layer translates yet, and the percentages count every text; an app's Locale lists every text of the app. An
  owner's text that changes a component's text is that component's row, "changed by" the owner. On a phone the table
  is the list form: kind over where it shows, the first language's missing tag and a chevron. Tests:
  `locale/board.test.ts`, `locale/locale.test.ts`,
  `e2e/m2-locale.spec.ts`, stateui-app's `src/core/locale/ownerLocale.test.ts`.

- **The visual match** (asked for on 2026-11-28: "make sure its pixel perfect with your design"): sizes, colours,
  type and spacing are measured from the source of `docs/design/boards/*.dc.html` (never from a picture of it) and set in
  the page documents and the magnetic2 theme (`theme.ts`, `board/cards.ts`, `parts/look.ts`, `app/look.ts`,
  `org/look.ts`), never in a script. What a document could not say went into stateui-components as tokens or options:
  chip, badge, link `plain`, list `fit`, menuItem tokens, panel `dashed` and `landmark`/`_label` (the breadcrumb is a
  navigation panel named "Where you are"), field tokens, and the tree diagram's bus edges, own places and level sizes.
  Panels inside a raised card set `color.surface.base` (to the card's surface, or transparent), so a flat inner panel
  does not paint a dark box.
- **Typefaces** (approved on 2026-11-29: "Yes, with fonts"): Inter 400, 500 and 600 and Space Grotesk 500 and 600,
  latin only, from `@fontsource/inter` and `@fontsource/space-grotesk`, served by Magnetic under `/m2/assets/fonts/`
  and declared once in `/m2/assets/fonts.css` (`src/magnetic2/fonts.ts`), which every /m2 page shell links; the app
  page policy allows `font-src data: 'self'`.
- **Phone:** a board page's main area, list and right panel each scroll in their own part of the screen, and the panel
  ends above the agent box. The canvas is hidden on a phone by `<data>.onPhone`, which the client writes from the
  window's width. The phone's top bar has search (40px) and the profile button; its breadcrumb starts with You at an
  org's levels, 13px. A screen on a phone shows back, the org and app over the screen's name, and Publish. A card
  pressed in the phone list selects it.
- **Names:** cards and lists show an app's title and a theme's, logic module's or dataset's name as words
  (`nameWords`: order-rules is Order rules). A new app's title comes from what the person typed (`appTitleOf` in
  `src/apps/createApp.ts`: the first clause without "make an app to", cut before "for" or "to", at most four words);
  an app without one shows its name as words. A part of a screen reads as its component and words ("Text: Plan your
  visits", `partName` in `app/server.ts`).
- **Collapsible rail and right panel** (asked for on 2026-11-29, after a walkthrough: "the left nav should be
  collapsable. And the right details panel same"): the top bar's sidebar button hides the rail and shows it again
  (`railShut`); every desktop board's right panel shuts to a 44px strip with a button that opens it again
  (`sidePanel` with `data` in `board/pages.ts`: its buttons toggle the panel's and the strip's own `hidden`, and the
  client writes `<data>.sideShut` to every page). The board, its canvas and the agent box widen into the room. Both
  are kept in the person's preferences (`railShut`, `panelShut` in `src/prefs/Preferences.ts`, `POST /prefs`). On a
  phone the panel stays below the list. Tests: `src/prefs/Preferences.test.ts`, `e2e/m2-frame.spec.ts`.
- **Mid widths:** below 1100px (`MID`, the frame's `RAIL_BELOW`) the rail is a drawer the sidebar button opens, the
  right panel is 320px (`SIDE_WIDTH`; 384px above), Find is 200px and the agent box's chip at most 120px
  (stateui-components' `chip.max`). The breadcrumb and the level's actions share the bar right of the brand; the
  last crumb takes the squeeze with an ellipsis.
- **Agent box and thread:** they sit in the board area, 32px beside the right panel open or shut (`agentAt`,
  `threadAt`, which the client writes). Each message is drawn once, the person's on the right on lavender and the
  agent's on the left, and replies stream: the frame's data does not carry the messages. While the thread is open the
  board ends above it. The thread button shows only where the rail stands beside the board; narrower, a turn sent
  opens the thread.
- **Loading:** a page stays out of sight until its first data, its route's promises settle, or 3 seconds from its mount (shown then even when its ready or route never comes), so no
  board shows its empty words or placeholder title first. A route answers the tab's title with its place.
- **Screen editor (S4):** Done and choosing another part save the part's edits first. A press on the preview selects
  the innermost part of the outline at that point and outlines it in the preview (`previewPick`,
  `page.markPreview` in `client.ts`). The preview holds Light or Dark whatever the page's mode (`previewDocument`
  writes the mode's tokens into the theme and both mode overlays).
- **Empty states:** Data with nothing selected shows the org's counts and says when it has no data; Locale tells "no
  texts yet" from "nothing matches these filters" and keeps its column headings on one line; You says when there is no
  agent use and draws the use chart below the card stack however many cards it has; Plan's Use by person says when no
  one used the agent. The own space's root card reads "Your own apps", "Only you see them". The phone list's rows
  are full width and plain cards.
- **New org:** the rail's New org opens a form on You (`/m2?panel=newOrg`) that posts `/orgs` and opens the new org's
  board.
- **Harness:** `e2e/m2-shoot.mjs <port> <out> [screens] [--phone]` starts the e2e server from `dist`, seeds the sample
  owner of `e2e/m2-sample.ts` (orgs, apps, parts, a locale table, people) and screenshots every artboard's page, desktop
  at 1440x900 and phone at 390x844, to read side by side with the artboard's source.

Still differs from the artboards:
- S3 (app board): the Locale card's percentages are real (app values, library and owner texts), screens other than
  the start screen have no second line, and the count says "live", the app's state word. On a phone the app board is
  the branch list; no artboard shows it.
- S5 (Theme): every app reads "light, dark" and is drawn in the mode the toggle shows; an app has no list of modes or
  draft flag to read. The warning names the first pair under 4.5, not which app uses it on what. The previews are drawn
  at fixed board positions, so they do not move if the list of apps scrolls.
- S6 (Logic): rules are worded from their triggers and commands ("When total is over 500 / Set needsManager"), not
  the artboard's sentences; a rule has no description and no "after". The head says 3 rules, as the rows do.
- S7 (Locale) lists the sample's texts, not the artboard's: Orders desk's "Good morning" (French only, written for the
  sample) is a row, and "Open orders" has no French, as S4 shows it; the owner's texts are not placed in any app, so
  they read "Text · every app", not Field, Button and Message with their data or logic; and the component rows are the
  sample apps' panel and nav texts, not a date picker's and a table's. The percentages and the missing count are the
  sample's.
- S8, S11, S12: what the data model lacks is not shown: invites carry only an email (no name, apps or plan), bought
  agent use is personal (not "Added to Northwind's budget"), so S11's payments are always empty and say so, and the SAML entity ID is the URL. S1 and S10 show one
  persona, since personas come from instances.
- S9: field types are the stored ones (string, number), "Who may change it" says apps change it directly, and
  nameWords lower-cases every word after the first ("Shop orders api"). S16 lists a connection by its name
  (shop-orders-api).
- The agent box's chip is the level's name (Northwind on Data and New app), not "Data › Orders". Below 1100px the
  thread has no button of its own; a turn sent opens it.
- A screen's header on a phone (Phone2) sits in the frame's 93px phone header, so the board starts 29px lower than the
  artboard's 64px header.
- The sample (`e2e/m2-sample.ts`) differs where the artboards disagree or the data has no place: 5 people, Lumen site
  not a draft, the locale's percentages.

Not done:
- The current pages (Your apps, the org settings page, the editor) are not replaced; `/m2` runs beside them.
- S10 does not show an instance's language, mode or drafts, personas by org, or instances as leaves on S1.
- Undo of an agent turn writes the owner's parts directly, not through the `ui_*` tools, and checks edit on the app
  only.
- The rule that folds the phone list lives in the client; the breadcrumb's words come from the server
  (`frameData.ts`).
- The org board's phone list is its own list, not `phoneList`.
- A drawing inside a list row does not get its shapes' `$row` links (stateui-components), so the Theme page draws
  the apps' previews in one board drawing over the list, which lets presses through (`passThrough`).
- The magnetic2 theme's light mode is not matched: no artboard draws it, and some pages set dark colours of the
  artboards directly (Locale's selected chip and layer tags).
- Nesting in place (an app opening on the org board) is not built: each level is its own URL.
- Sign-in and domains' SCIM actions call `OrgScim` beside the org settings page's, not one shared route.
