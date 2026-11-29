# Magnetic as boards: a rail, one board that nests, and shared parts

Status: designed (2026-11-28), not built. The direction, Locale's layers and Statenet's place are chosen; one
question remains.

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

On a phone the board becomes its list form: the branches as cards that fold, the breadcrumb at the top and the agent
box at the bottom.

## Rules and Constraints
- The frame, the boards and the panels are StateUI documents, as the editor is now; no iframes, no second pan-and-zoom
  implementation.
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
