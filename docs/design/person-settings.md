# A person's settings are state, and personas are named sets of them

Status: built 2026-12-02.

Asked for on 2026-11-23, when personas as path segments went (person-state.md):

> This replaces the personas as it currently exists (we could repurpose for themes and settings)

Then, on 2026-12-02, about a person's settings as state at `<person>/settings` with personas as named sets of them:

> Yes, design it

And on 2026-12-02, once the settings were built:

> Add a page to create personas and choose motion

## Before
A person's look and language were a row of the edge's `user_preference` table (`PreferenceStore`), copied into
the edge pages' own records (the editor's `$.data.preferences`). Nothing synced them, a device did not hear a change
made on another one, and no persona existed. An app's own choice of a theme overlay is in the person's instance
(`AppInstance.theme.active`); the overlay kinds are `mode`, `brand` and `motion`.

## The design

### Settings are a branch of the person's tree
```
with 4242.settings
.mode     = "dark"            # system | light | dark
.motion   = "system"          # system | reduced | full
.language = "de"              # en | de | fr | es
.personas.work = { mode: "light", language: "en" }
.personas.home = { mode: "dark" }
```
The persona in use (`persona` in the model) is `@local`: each device keeps its own, and it is never in the namespace.
- **`$.settings` is a new branch of an owner's tree**, beside `$.components`, `$.apps`, `$.data`, `$.theme`, `$.logic`
  and `$.mounts` (state-definitions-and-instances.md, "An owner's tree"). It is one namespace,
  `<person>/settings`, the person by owner number. The edge's own node hosts it (`PersonSettingsNamespaces`, given to
  `namespaceHost` as `own`) and saves it through the aggregate in the person's own workspace, like an instance.
  Every change replaces the whole state and is checked at the authority (`settingsProblem`).
- **The settings are a closed list**: `mode`, `motion` and `language`. They follow one model in the system seed,
  `personSettings`, so a value outside its list is refused at the authority, as is any key outside the list and the
  model's `@local` field. A setting the person never set is absent, and the edge falls back to the system's mode and
  motion and the browser's language.
- **A persona is a named set of settings**, a sparse map at `$.settings.personas.<name>` with the same keys. The set in
  use is the persona laid over the base settings: what the persona sets wins, what it leaves out comes from the base.
  This is the same overlay as an instance's data over a definition's (stateui-app `layValues`). Persona names start
  with a letter (never integer-like) and are the person's own words; `default` is not reserved. At most 12.
- **Switching persona is one change on the device**: `POST /settings/person` with `persona` sets the
  `magnetic_persona` cookie, which the edge reads for every page. The edge then ends every settings stream of the
  person, and each open page opens its stream again with the cookie its browser has now, so the device's other pages
  read the set in use again.

### How an app gets them
- The edge reads `<person>/settings` when it serves a page and writes the set in use on it (`lang`, `data-mode`,
  `data-motion`); the host passes them as `load`'s `active.mode`, `active.motion` and `locale`. While the page is
  open, the page's own logic hears `GET /settings/person/events` (the set in use on opening and after each change,
  from any page or device of the person; magnetic `scripts/system/settingsLogic.mjs`). A new mode or motion is set in
  the page's app (`$.theme.active`) and asked of the live app beside it (the `live` effect's `settings`), a view-only
  overlay that is never synced as the person's choice; a new language loads the page again, since the edge writes its
  texts.
- Layer order for these three values, lowest first: the app's definition (its default overlays and base language),
  the person's settings, then the person's instance of the app (a choice made inside that app). The org's defaults
  for an app (instance-layers-and-history.md) sit between the definition and the settings; nothing fills that layer
  yet, and it goes where the live view chooses the load's `active` (`sendLoad`). The live view sends a kind of the
  settings only where the synced instance holds no `$.theme.active` of that kind, so a choice made inside an app wins
  there and a reset of the instance returns the app to the settings; `?mode=` still wins over both. The edge runs
  an app in a language it holds, falling back to the browser's, so a language setting the app lacks raises nothing.
- **An app never reads `$.settings`.** It sees the outcome where it sees it now, `$.locale` and `$.theme.active`. No
  binding, link or logic names another branch of the person's tree.

### Where a person chooses them
Your apps' Profile tab (`GET /`, the system seed's `magnetic-home`):
- **Appearance, Motion and Language menus** (`settingsMode`, `settingsMotion`, `settingsLanguage`) write the base
  settings. A note under them shows while this device uses a persona.
- **A Personas section**: the menu "This device uses" (`settingsPersona`: the base settings or a persona, shown once
  one exists), New persona, and a card per persona saying what it sets. A card or New persona opens the persona form:
  the name, and the persona's own mode, motion and language, each of which may be "As in the base settings"; Save,
  Delete and Cancel. The form posts `edit` to `POST /settings/person`, and the page loads again with the personas as
  they are now; a refusal is said in the form.
- **`edit` names a persona by value**, since a page's logic cannot write a key it does not know: `{ was, name, mode,
  motion, language }`, `was` '' for a new persona and `name` '' to delete `was`; a setting '' or null is left to the
  base. The route checks the names (`isPersonaName`: a letter, then letters, digits, `-` or `_`, at most 40), that
  `was` exists and that a new name is free, and refuses `edit` beside `personas`; the model checks the values. A
  rename or delete of the persona this device uses moves the device's cookie with it.

### What went
- The `user_preference` table, `PgPreferences`, `PreferenceStore` and `POST /prefs`: the edge reads and writes the
  settings namespace through the node (databases are reset, not migrated).
- Your apps' `mode`, `modeNow`, `language` and `languageNow` fields and its `prefs` request, and the editor's
  `$.data.preferences` record: Your apps' menus show `$.theme.active.mode` and `$.locale` like any app, the editor's
  show the look the shell writes into its `appearance` record, and both raise their change (`settingsMode`,
  `settingsLanguage`, `settingsPersona` on Your apps; `mode`, `motion`, `language` in the editor), which the page
  script writes to the settings.

## Rules and Constraints
- A person's settings are at `<person>/settings` and nowhere else; no settings value is copied into an app's
  definition, instance or data.
- The settings are a closed list (`mode`, `motion`, `language`); a new one is added to the model, never stored free
  form.
- A persona is a sparse set of the same settings, laid over the base settings; it carries no app state and no data,
  and it is not a path segment (person-state.md).
- Only the person and their edge read the settings. No permission entry passes them on, an org's support view does
  not show them, and an app reads only their outcome (`$.locale`, `$.theme.active`).
- Settings follow the layer order: definition, org defaults, settings, the person's instance of the app.
- A model's `@local` fields (the persona in use) stay on the device and are never written to the namespace.

## Decisions
- **Whether a choice made inside one app wins over the settings there.** Yes (owner, 2026-12-02: "Accept all five recommendations"). A theme switch inside an app
  writes that app's instance, as it does now, and wins in that app only; resetting it returns the app to the
  settings. The alternative, every in-app switch writing `$.settings`, makes one app's dark mode every app's.
- **Whether the persona in use is per device or follows the person.** Per device (owner, 2026-12-02: "Accept all five recommendations"). The `personSettings`
  model marks `persona` `@local`, so the work laptop stays on "work" and the phone on "home", and a new device starts
  on the base set. The alternative, one persona for every device at once, makes switching on the phone switch the laptop.

## Proposed, not yet decided
- **The persona in use is a cookie.** `@local` is built as the `magnetic_persona` cookie (HttpOnly, 400 days), so the
  edge serves each page in the persona's set, language included, with no client state. The device's other open pages
  hear a switch when the edge ends their settings streams. A browser that clears its cookies starts on the base set again.
- **The editor's Appearance sheet shows the look in use.** Built as recommended (2026-12-02): the shell writes the
  page's mode, motion and language into the `appearance` record (`lookMode`, `lookMotion`, `lookLanguage`) when the
  editor is ready and after each change of the settings, and the menus are bound to them, so they show "System" while
  a setting is the system's; a choice that is not saved is written back.
- **The base settings' menus show the look in use.** While this device uses a persona, the Profile tab's Appearance,
  Motion and Language menus show the persona's values where it sets them, and a choice there writes the base, so it
  shows only where the persona leaves that setting to the base. The note under the menus says so.
- **The language list is Magnetic's.** The model's `language` is one of `en`, `de`, `fr` and `es`, the languages the
  edge's pages speak; an app in another language follows the browser's as before.
- **One listener per stream.** A page's stream is heard where the settings namespace is ordered; when that server
  lets the namespace go, the stream ends and the page opens it again (`EventSource` reconnects), where it is
  ordered then. A server that cannot claim the namespace (another server orders it) serves the page with the
  fallbacks, as it serves an instance it cannot claim.
- **`@local` is read only for settings.** stateui-app reads a model's `@local` and the settings authority refuses
  those fields; datasets and person bindings of other models do not honour it yet.
- **The editor's screen panels** (the Screens view's tiles) take a new mode on their next mount, not at once; the
  editor itself and the running app take it at once.

## As built
- stateui-app: `src/core/snapshot/instance.ts` (`layValues`, exported from `core` and the runtime index),
  `src/core/models/model.ts` (`@local`, `MODEL_LOCAL_KEY`, `localFields`), `src/core/blueprint/types.ts`.
  Tests: `instance.test.ts` ("should lay what a sparse overlay sets over a copy of the base and keep the rest"),
  `model.test.ts` ("should read @local as a list of the fields that stay on the device, and refuse one the model
  does not have").
- statenet: `src/edge/person/settings.ts` (the closed lists, `personSettingsModel`, `settingsInUse`, `lookOf`,
  `settingsProblem`, `changedSettings`), `src/edge/person/PersonSettingsNamespaces.ts` (`PersonSettingsNamespaces`,
  `PersonSettingsStore`, `SettingsRefused`), `src/node/StatenetNode.ts` (`ServerNamespaces`, `own`),
  `src/edge/server/startEdge.ts` (`lookOf`, `POST /settings/person`, `GET /settings/person/events`,
  the person's streams ended on a persona switch, settings left out of the statenet heads),
  `src/edge/http/cookies.ts` (`PERSONA_COOKIE`), `src/edge/http/appPage.ts` (`data-motion`), `src/stateui/browser/host.ts` and `liveAsk.ts` (the live
  view's layering, the `live` ask's `settings`); magnetic `scripts/system/settingsLogic.mjs` (each page's settings logic), `src/edge/home/HomeApp.ts` (`persona`, `personas`, `noPersonas`), `src/edge/editor/EditorApp.ts` (the
  `appearance` record). `src/edge/stores/preferences.ts` is deleted. Tests: `settings.test.ts`,
  `PersonSettingsNamespaces.test.ts`, `HomeApp.test.ts`.
- statenet-pg: `src/edge/prefs/` is deleted.
- magnetic: `src/backend.ts`; `src/server/agentRoutes.test.ts` ("should keep a person's mode and
  language in their settings…", "should lay the persona this device uses over the person's settings…", "should send
  a page the person's settings in use on opening and after a change").
- stateui-mcp: `scripts/system/personSettings.mjs`, `scripts/buildSystemSeed.mjs` (the model, `@local` on export),
  `scripts/system/home.mjs` (the Profile menus), `scripts/system/editor/editor.mjs` (the Appearance sheet, the
  `appearance` record), `scripts/system/texts.mjs`; the system seed (`statenet/seed/1`) rebuilt.
- e2e: `home.spec.ts` (a mode shows at once, a language loads the page again), `locale.spec.ts` and `profile.spec.ts`
  unchanged.
- The motion menu and the personas (2026-12-02): statenet `src/edge/person/settings.ts` (`personaEditOf`,
  `personaEditChange`), `src/edge/server/startEdge.ts` (`edit` on `POST /settings/person`), `src/edge/home/HomeApp.ts`
  (`personaSets`, `personaNote`), `src/edge/http/text.ts`; stateui-mcp `scripts/system/home.mjs` (the menus, the
  Personas section, the persona form) and `texts.mjs`; the system seed rebuilt. Tests: statenet `settings.test.ts`
  ("should read an edit of one persona by value…"), `HomeApp.test.ts`; stateui-pg `agentRoutes.test.ts` ("should
  make, rename and delete a persona edited by value…"); e2e `personas.spec.ts`, with `home.spec.ts` and
  `locale.spec.ts` taking the language menu third.
- The editor's Appearance sheet (2026-12-02; asked for: "Add persona and motion menus to the editor's Appearance
  sheet"): the Motion menu (system, reduced, full) after Appearance, and "This device uses" (the base settings or a
  persona), hidden while the person has no persona, with the note "This device uses a persona…" while one is in use.
  Both write through `POST /settings/person` as the Profile tab does (`motion`, `persona`), and the menu follows a
  switch made on another page (`magnetic:settings` carries `persona` and `personas`). Files: stateui-mcp
  `scripts/system/editor/editor.mjs` (`prefsSheet`) and `texts.mjs` (the Profile tab's texts); statenet
  `src/edge/editor/EditorApp.ts` (the `appearance` record's `persona`, `personas`, `noPersonas`, `noPersonaNote`;
  `motion` and `persona` heard), `src/edge/pages/ownMaps.ts`, `src/edge/http/shell.ts`. Test: e2e
  `personas.spec.ts` ("The editor's Appearance sheet shows the look in use, sets motion and the persona this device
  uses, with the note while one is in use").
- The Appearance sheet's menus show the look in use (2026-12-02): statenet `src/edge/editor/EditorApp.ts` (`lookMode`,
  `lookMotion`, `lookLanguage` in the `appearance` record), `src/edge/http/shell.ts` (`lookNow`, written when the editor
  is ready, after a change of the settings and after a choice that was not saved); stateui-mcp
  `scripts/system/editor/editor.mjs` (the menus bound to them). Test: e2e `personas.spec.ts` (the menus show System,
  System and English at first, and Dark once the persona sets it).
