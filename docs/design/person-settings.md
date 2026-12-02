# A person's settings are state, and personas are named sets of them

Status: designed 2026-12-02. Nothing is built.

Asked for on 2026-11-23, when personas as path segments went (person-state.md):

> This replaces the personas as it currently exists (we could repurpose for themes and settings)

Then, on 2026-12-02, about a person's settings as state at `<person>/settings` with personas as named sets of them:

> Yes, design it

## Today
- A person's look and language are a row of the edge's `user_preference` table (statenet-pg
  `src/edge/prefs/Preferences.ts`, `PreferenceStore` in statenet `src/edge/stores/preferences.ts`): `mode` (`system`,
  `light`, `dark`) and `language` (`en`, `de`, `fr`, `es`), defaulting to the system's mode and the browser's
  `Accept-Language`. The edge reads it for every page (`lookOf` in `src/edge/server/startEdge.ts`) and passes it to a
  running app as the runtime's `load` message's `active` and `locale` (stateui-app `src/runtime/messages.ts`).
- An app's own choice of a theme overlay is in the person's instance (`AppInstance.theme.active`, stateui-app
  `src/core/snapshot/instance.ts`). The theme's overlay kinds are `mode`, `brand` and `motion`; `mode` and `motion`
  may be `system` (`SYSTEM_KINDS`).
- The edge's own pages copy the preferences into a record of their own (the editor's `$.data.preferences`).
- Settings are not state: nothing syncs them, a device does not hear a change made on another one, and no persona
  exists.

## The design

### Settings are a branch of the person's tree
```
with 4242.settings
.mode     = "dark"            # system | light | dark
.motion   = "system"          # system | reduced | full
.language = "de"              # a language code
.persona  = "work"            # the persona in use; none for the base set
.personas.work = { mode: "light", language: "en" }
.personas.home = { mode: "dark" }
```
- **`$.settings` is a new branch of an owner's tree**, beside `$.components`, `$.apps`, `$.data`, `$.theme`, `$.logic`
  and `$.mounts` (state-definitions-and-instances.md, "An owner's tree"). It is one namespace,
  `<person>/settings`, held by the person's edge and saved by the aggregate like an instance.
- **The settings are a closed list**: `mode`, `motion` and `language`. They follow one model in the system seed,
  `personSettings`, so a value outside its list is refused at the authority. A setting the person never set is
  absent, and the edge falls back as it does today: the system's mode and motion, the browser's language.
- **A persona is a named set of settings**, a sparse map at `$.settings.personas.<name>` with the same keys. The set in
  use is the persona laid over the base settings: what the persona sets wins, what it leaves out comes from the base.
  This is the same overlay as an instance over a definition, so one function does both. Persona names follow the
  ordered-map rule (never integer-like) and are the person's own words; `default` is not reserved.
- **Switching persona is one change** (`$.settings.persona`). Every open page and app of the person hears it and
  applies the new set at once, as it applies a change of `mode` today.

### How an app gets them
- The edge reads `<person>/settings` when it serves a page and passes the set in use as `load`'s `active.mode`,
  `active.motion` and `locale`, as it passes the preferences now. While the page is open it listens to the namespace
  and sends `theme` and `locale` messages on a change.
- Layer order for these three values, lowest first: the app's definition (its default overlays and base language),
  the person's settings, then the person's instance of the app (a choice made inside that app). The org's defaults
  for an app (instance-layers-and-history.md) sit between the definition and the settings. A language or overlay the
  app does not have is skipped, as `switchLocale` and `startTheme` skip it now (`SUI-LOCALE` is not raised for a
  setting).
- **An app never reads `$.settings`.** It sees the outcome where it sees it now, `$.locale` and `$.theme.active`. No
  binding, link or logic names another branch of the person's tree.

### What goes
- The `user_preference` table, `PgPreferences` and `PreferenceStore`: the edge reads and writes the settings
  namespace through the node instead (databases are reset, not migrated). The language menu and the mode switch on
  the edge's pages write `$.settings` and gain a persona menu when the person has a persona.
- The editor's `$.data.preferences` record: the editor's pages read the settings like any app.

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

## Decisions
- **Whether a choice made inside one app wins over the settings there.** Yes (owner, 2026-12-02: "Accept all five recommendations"). A theme switch inside an app
  writes that app's instance, as it does now, and wins in that app only; resetting it returns the app to the
  settings. The alternative, every in-app switch writing `$.settings`, makes one app's dark mode every app's.
- **Whether the persona in use is per device or follows the person.** Per device (owner, 2026-12-02: "Accept all five recommendations"). The `personSettings`
  model marks `persona` `@local`, so the work laptop stays on "work" and the phone on "home", and a new device starts
  on the base set. The alternative, one persona for every device at once, makes switching on the phone switch the laptop.
