# An app's languages, by hand in the editor

Status: built (2026-11-28); decisions accepted (owner, 2026-11-27: "Accept all")

Asked for on 2026-11-26: "it would be good for you to articulate the editor like a human would and see if you can do
everything you need to make an app. Screens, Theme, Statenet, Logic, and even Locale"

Asked for on 2026-11-27: "Ok, let's get through L7 quickly, and then do these 6 items". Item 3 of the six was the
Locale view.

The walk of 2026-11-26 is recorded in [magnetic-editor-by-hand.md](magnetic-editor-by-hand.md).
[magnetic-editor-links-and-presses.md](magnetic-editor-links-and-presses.md) left the by-hand spec's Locale step as
`test.fixme` and named `SUI-LOCALE-LINKED` as the rule this feature inherits.

## Summary
A person, without the agent, gives their app more than one language. A fifth editor view, **Locale**, beside Screens,
Statenet, Theme and Logic, holds it:

- the app's **languages**, each with how many of its texts are translated, with **Add a language** and **Remove**;
- the app's **default language**: the language its own texts are written in, chosen and then saved with **Make it the
  default language**;
- every **text** of the app (each unlinked `_` string property of the app node and of every screen), with its
  translation in the language chosen, filtered by where it is and by "only missing", each translation a field that
  saves after a pause in typing or when it is left;
- **Show the app in**: the language the board shows the app in, and a button that opens the run page in it.

The inspector gives each unlinked text the selected part holds a **Translations** button: it opens one field per
language and a choice that adds a language.

Every write goes through the person's own tools with the revision the page holds: `ui_locale_write` for translations,
`ui_app_configure` for the default language. The validator stays the judge.

Two library stages come first. stateui-app had no base language for an assembled app, stateui-mcp could not set one,
no check refused an overlay in the base language, and a base language other than `en` lost the components' built-in
texts (LC0). In stateui-mcp one stale overlay path refused every write of the app, and the board's live view could not
switch language (LC1).

The by-hand spec's last `test.fixme`, "Locale: a second language is added, a label translated, and the app shown in
it", is a real test since LC5 and covers the inspector since LC6.

## Where things stood
Checked in the code on 2026-11-27, before LC0.

- **Content is unkeyed.** A text is any property whose name starts with one `_` (`isContentKey`, stateui-app
  `src/core/locale/extractBaseOverlay.ts`). A node holds its text in the base language; there are no message keys.
- **A translation is a sparse overlay of one tree.** An app part holds `locales.<code>` for the app node and
  `screens.<name>.locales.<code>` for each screen, paths relative to the tree (`root.children.title._text`). Switching
  language applies the overlay of each root (`switchLocale`) and sets `$.locale`. Its writes carry origin `locale`, so
  they are never sent as changes and logic never runs for them.
- **A linked text is data.** An overlay may not set a linked property (`SUI-LOCALE-LINKED`). `extractBaseOverlay`
  skips linked paths, `on` and arrays.
- **The library's components bring their own texts** in `de`, `es` and `fr` (113 of 131 components). The language set
  of a mounted app is the union of the app's codes and the component overlay codes, minus the base
  (`registerLocaleStep`, `src/dom/locale/localeStep.ts`). So every app already switches to `de`, `es` and `fr`, with
  the components' built-in texts translated and the app's own texts in the base language.
- **The base language got no component overlay.** `overlaysOf` (`localeStep.ts`) built the base language's overlay
  from `extractBaseOverlay` of the tree only. With a base of `de`, the components' own texts stayed in their English
  defaults.
- **An assembled app had no base language.** `AppDocument.locale` existed, but the blueprint reader had no `locale`
  and `assembleApp` copied only `locales`, so every app ran with `DEFAULT_LOCALE = 'en'`. No tool set it.
- **`ui_locale_write` writes one language of one tree** (`screen: "app"` or a screen name), 1 to 50 `set` or `remove`
  operations on paths that start with `root`. An overlay left empty is removed, and `locales` with it. The whole app
  is checked; `SUI-LOCALE-CONTENT`, `-PATH` and `-LINKED` refuse the write, and `SUI-LOCALE-MISSING` and `-MORE` come
  back as warnings. Nothing refused an overlay in the default language. There is no "add a language": a language
  exists once one text is translated.
- **Four patterns matched a language code**: stateui-mcp's, the runtime protocol's, `scanLibrary`'s `LOCALE_CODE` and
  the runtime bundle's `OVERLAY_FILE`.
- **`splitDocument` dropped the base language.**
- **Node writes carry their translations.** `carryOverlays` runs for screen writes and, since stateui-mcp c95493d
  (2026-11-27), for app node writes (`WriteNodes.withTree`).
- **One stale overlay path blocked every write of the app.** Every app write runs `checkPartApp` over the whole app,
  and `validateDocumentLocales` checks every overlay of every tree and language. The tools cannot store a stale path,
  so one arises only when the tree resolved from parts changes under stored overlays: a library component's property
  renamed or removed, or a part with its own revision (a composed component, a pattern) changing.
- **The board showed the app in the editor's own language.** `LiveView` (stateui-mcp `src/browser/host.ts`) took the
  language from `?locale=` or `body[data-locale]` and had no public way to switch.
- **The run page shows Magnetic's languages only.** `GET /apps/<id>` sets `data-locale` from the person's Magnetic
  language (`en`, `de`, `fr`, `es`); another language is reached only through `?locale=`.
- **Missing translations are known only to the tools.** `validateDocumentLocales` never reports `SUI-LOCALE-MISSING`;
  stateui-mcp's validator does, with the component overlays.
- **The inspector edited the base text only.**

## The design

### Where the controls sit
The Locale view is a canvas page like Theme and Logic, placed with `VIEW_PLACEMENT`. Top to bottom:

1. Back to Statenet when the view was opened from it, the status line, and the refusal alert.
2. **Languages.** When the app has stale paths, a warning "Translations of texts that are gone: {count}" with
   **Remove them** (the count is of translations, not of paths). Then a list (a one-column `recordGrid` whose rows
   grow), one row per language: "{name} · {code}" (the name from `Intl.DisplayNames` in the editor's language),
   "{count} of {total} translated", "Default" for the default language, and "Saved with its first translation" for a
   language the page holds. Each row that is not the default has **Translate into {language}** (picks it in step 4)
   and **Remove {language}**. Under the list, **Add a language**: a choice of the Decision 9 list (`LOCALE_LANGUAGES`,
   32 codes) minus the default and the languages the app or the page already holds, then "Another code", which shows a
   code field, and Add. A typed code of another shape (`views.locale.codeShape`) or equal to the default
   (`views.locale.isDefault`) is refused in words before sending.
3. **Default language.** One choice, "The app's texts are written in", and a button, **Make it the default
   language**. The choice offers the current default (with "(not set)" while the app names none), the page-held
   languages and the Decision 9 list, minus every language that holds translations (see Decision 3). Its order does
   not change with the default: codes outside the Decision 9 list first, then the list in its order. Choosing only
   shows the choice, which redraws keep while it is offered; the button saves it. A page-held language made the
   default leaves the languages list and becomes the Default row; the old default, which holds no overlay, leaves the
   list.
4. **Texts.** Three choices: the language to translate into (the app's and the page-held languages, never the
   default), Where (All, The app itself, each screen by title; keys `all`, `app`, `screen-<name>`), and "Only missing".
   Then the list of texts (a one-column `recordGrid` whose rows grow with their text): each row is a small line
   "{where} · {part}", the whole text in the default language, and a field with its translation, labelled
   "{part} in {language}". A text on a tree's root is part `root`. An empty field shows the component's own
   translation as its placeholder when the library has one; such a row counts as translated and is hidden by Only
   missing, since a visitor sees it translated. A line under the list counts the linked texts, which follow their data.
   Past 100 rows (`LOCALE_PAGE_ROWS`), **Show more**. An empty list says which of five things holds: the app has no
   texts, no language besides the default exists, the place Where names has no texts, every text is translated (All
   with Only missing), or every text of the place is translated (one place with Only missing).
5. **Show the app in.** One choice and two buttons. The choice offers the default, the app's saved languages and the
   library's languages (`de`, `es`, `fr`) the app lacks, named "{name} (built-in texts only)". A language the page
   holds before its first translation is offered only when the library ships it, as built-in texts only, since that
   is all the runtime can show; any other is not offered. The choice starts on the language the board shows and is
   kept while it is offered, else it falls back to the default. **Show on the board** switches to the Screens view
   with the board in that language. **Open the run page** opens `/apps/<id>?locale=<code>` in a new tab. Both save
   every waiting translation first, so what is shown matches what was typed.

A translation saves after 600ms of rest (`TRANSLATION_SAVE_MS`) or when its field is left. Clearing a field removes the
translation. The save listens to the typed input's own `blur`: a focusout from one control of the page to another
never reaches the page's element, because both ends retarget to the same shadow host. Waiting translations are also
saved before the rows are drawn again, when the person changes view, and when the page is taken away. A row holds the
typed text from the moment it is sent, so a redraw keeps it on screen, and a field echoing what the app holds
schedules no save. A translation refused for a conflict is sent once more at the revision read again; only a second
refusal reads the view again. While the person moves from one translation field to the next, only the language counts
are redrawn; the rows are read again once they leave the fields (`reloadWaiting`).

Adding a language writes nothing. The language is held by the page (`localeChoice.added` in `views.ts`), shown with
"Saved with its first translation", and becomes part of the app when its first text is saved (see Decision 4).
Removing a language asks `confirm` with its name and how many translations go; a page-held language with no
translation is removed without one. Remove drops the waiting translations of that language and waits for saves under
way before it sends.

Choosing a default asks no confirm. Make it the default language saves waiting translations first, then sends the
default; a press while a save is under way does nothing. With the app naming no language, pressing it while
"English (not set)" is chosen names English. If a waiting translation was in the chosen language, the default is
refused with `SUI-LOCALE-BASE`. A refusal is said in words and the choice goes back to the current default.

### The page (`src/locale/LocalePage.ts`)
`LOCALE_APP = 'magnetic-locale'`, one record `$.data.locale` (model `magnetic-locale`, scope `person`), themed, with
`de`, `es` and `fr` overlays from `writeLocales`, as `ThemePage.ts`. The record's fields, written by
`src/locale/localeFields.ts` (whose source is embedded in the views script):

`status`, `refusal`, `noRefusal`, `refusalOpen`, `noBack`, `languages` (rows `{ id, code, name, count, translate,
remove, isDefault, notDefault, saved }`), `stale`, `noStale`, `addOptions`, `newLanguage`, `otherLanguage`, `noOther`,
`defaultLanguage`, `defaultOptions`, `language`, `languageOptions`, `where`, `whereOptions`, `onlyMissing`, `rows`
(rows `{ id, where, part, base, value, label, placeholder, shown }`), `hasRows`, `noRows`, `empty` (the empty-list text
itself), `noMore`, `linked`, `noLinked`, `preview`, `previewOptions`.

`addOptions` and `languageOptions` never hold the default. Rows are arrays with an `id` (`<tree>:<path>` for a text,
the code for a language), never integer-like.

`LOCALE_HEARING` (static ids, all required by the page contract):

| Id | Control | Event | Heard as |
|---|---|---|---|
| `back` | Back to Statenet | press | `back` |
| `refused` | the refusal alert | close | `dismiss` |
| `newLanguage` | Add a language: the choice | change | `chooseNew`, `keep: $.data.locale.newLanguage` |
| `otherLanguage` | Another code | change | `keep: $.data.locale.otherLanguage` |
| `addLanguage` | Add | press | `addLanguage` |
| `languageTranslate` | Translate into {language} (row) | press | `translate`, from `row.id` |
| `languageRemove` | Remove {language} (row) | press | `removeLanguage`, from `row.id` |
| `removeStale` | Remove them | press | `removeStale` |
| `defaultLanguage` | The app's texts are written in | change | `chooseDefault` |
| `setDefault` | Make it the default language | press | `setDefault` |
| `language` | Translate into | change | `pickLanguage` |
| `where` | Where | change | `pickWhere` |
| `onlyMissing` | Only missing | change | `pickMissing` |
| `translationValue` | a translation (row) | change | `translation`, from `row`, merge `value` |
| `moreRows` | Show more | press | `more` |
| `previewLanguage` | Show the app in | change | `choosePreview`, `keep: $.data.locale.preview` |
| `previewBoard` | Show on the board | press | `previewBoard` |
| `previewRun` | Open the run page | press | `previewRun` |

No URL is in the page. `previewRun` is heard by the page script, which opens the address.

The page plumbing of `views.ts` is one map by view name for Theme, Logic and Locale: `PAGE_VIEWS`, `PAGE_OWN` and
`PAGE_HEARING`, beside `PAGE_APPS` and `PAGE_HIDDEN`.

### The inspector's Translations
Asked for on 2026-12-19: "For any state name that is prefixed with exactly one _ are text values that will need
translation. Rather than show all the translated values in the properties window, instead provide a button to see the
translations and add". Then: "Have it pop out a menu rather than keep it in the modal" (2026-12-19).

Under each unlinked string text the selected part holds directly (`_text`, not `options.<key>._label`; a text is a
property whose name starts with exactly one `_`, `isTextName`): a button "Translations ({count})", with the count of
languages that hold a translation. Pressing it opens a `popover` beside the inspector, out toward the board
(`anchor: end`), with one `textField` per language, named "{label} in {language}" (`inspect.translationOf`, "Title in German"), holding the app's translation or
what was typed and not yet saved, with the component's own word as placeholder. A text left at its component's
default (an alert's `_closeLabel`, a panel's `_toggleLabel`) is listed too, since the language check counts it; a
linked text and a content map are not. The languages are the app's (from `/node`) merged with the Locale view's
page-held languages (`magneticShell.languagesHeld`, which `views.ts` sets from `localeChoice.added`) and the board's
`previewLocale`, so a language has a field before its first translation. Saving such a field creates the language.
Under the fields, "Add a language" offers the languages of `TRANSLATION_LANGUAGES` (stateui-app's `/core`, which the
Locale view offers too) that have no field yet; choosing one draws an empty field for it. Which text is open and the
languages added to it are the properties section's held state (`translating`, `adding`), so one text is open at a
time and a part chosen afresh opens none. The popover's `open` and `close` events send `{ translations, open }`, so
Escape and a press outside clear the held state, and a redraw after a save or an added language keeps it open.

Ids are `tr<i>_<n>` (property `i`, language `n`), dynamic and matched in `onRaised` as `prop<i>` is; they are not part
of the page contract. The inspector computes the overlay path from the node path and `/node`'s `tree` (`root` plus the
path below `$.app` or `$.screens.<name>`). A change saves after `TEXT_SAVE_MS` as one `POST views/locale` write
through `shell.write`. After a conflict or a refusal the field shows what the app holds; when the server is not
reached the text stays as typed and the status says `inspect.translationNotSaved`. A text typed while a save of the
same field is sending is compared with what is being sent, not with the app's old value.

When the board shows another language than the default, that language's field comes first and the base field's label
says it holds the default language ("Title (English)", `inspect.inDefault`). The inspector hears the board's language
change (`magneticShell.onShownIn`) and redraws without the part being selected again.

The inspector's Undo does not cover translations (see Not built).

### Showing another language
- **The board.** The shell holds `previewLocale`, read from the live view after every load (`stateuiHost.snapshot()`'s
  `locale`, on `stateui:ready`): it is the language the live view shows when that is not the app's default, else none.
  So it starts from the person's Magnetic language or a `?locale=` the editor was opened with. Show on the board calls
  `magneticShell.showIn({ locale })`, which drops `?locale=` from the address, calls `LiveView.view({ locale })` (stage
  LC1) and switches to the Screens view. A line in the chat bar, "Shown in {language}" with **Back to {default}**
  (`previewBack`), says it while it differs from the default and the Screens view is open. Back also drops
  `?locale=`. It is not kept across a reload. The line sits in the chat bar because no side panel reaches it there; on
  the board the library and the inspector covered it on a narrow window.
- **The run page.** `/apps/<id>?locale=<code>`: the existing route keeps the query and the host reads it before
  `data-locale`. Open the run page opens a blank tab within the press, sets `opener` to null, and gives it the address
  once the waiting translations are saved; a browser that blocks the tab is said in the status line
  (`views.locale.runBlocked`). Without `?locale=`, `shellPage` sets `data-locale` from the person's Magnetic language;
  when the app does not have it, the runtime stays in the app's default, so an English-preferring visitor sees a `de`
  app in German with the components' German texts. A visitor whose browser asks for another language the app has
  (`pt-BR`) still gets their Magnetic language (see Not built and Decision 11).

### Phone and width
- The view is drawn in the narrow layout `VIEW_PLACEMENT` gives below 760px. Below 760px every control is a 44px touch
  target (`LOCALE_TOUCH_SIZES`).
- A language row stacks on a phone: its name and each button a line each. Stacked buttons keep their own width and
  line up at the left edge. Add a language, the default choice with its button (`writtenIn`), the texts' choices and
  Show the app in are row panels that stack on a phone.
- The texts are a list of whole-height rows, not a table, so a row reads the same at 320px and at full width.
- The inspector's Translations are one field per row in the 320px panel and in the phone sheet.
- Show on the board works on a phone; the chat bar's line wraps and Back is 44px tall.

### Routes
All under `/edit/<id>/views`. Answers hold data, never words. Every POST takes `revision`, answers 400 without one and
409 on a mismatch, and answers `appRevision`. It is reported as `'Editor view changed'` with `{ app, view }`; no text
is logged.

- **`GET locale`** (`src/locale/localeInfo.ts`, `localeInfo`): reads the assembled document and the app part's body.
  Rows are the unlinked string texts of each tree: a content map (`_errors`), linked texts, handlers and arrays are
  left out, and texts left at their component's default get no row (see Known limits). Values come from the body's
  overlays. `library` lists the languages the components ship; each row's `library` holds the component's own words
  (read through stateui-mcp's `loadComponentOverlay`) where the node's text is still the component default. `stale`
  lists overlay paths, of every tree and language, whose base text is gone, each named at its first missing segment
  (where `validateLocaleOverlay` reports `SUI-LOCALE-PATH`) with how many translations it holds.

  ```json
  { "revision": 41, "locale": "en", "localeSet": false,
    "languages": [ "de" ], "library": [ "de", "es", "fr" ],
    "trees": [ { "tree": "app", "title": "" }, { "tree": "home", "title": "Home" } ],
    "rows": [ { "tree": "home", "path": "root.children.title._text", "node": "$.screens.home.children.title",
                "part": "title", "component": "heading", "property": "_text", "base": "Orders",
                "values": { "de": "Bestellungen" }, "library": { } } ],
    "linked": 2,
    "stale": [ { "tree": "app", "language": "de", "path": "root.toasts.old", "count": 1 } ] }
  ```

  `locale` is the app's default, `en` with `localeSet: false` when the part has none. `part` is the node's `@id` or
  key. A row with a `library` text for a language counts as translated in that language.
- **`POST locale`** (`changeLocale`, `src/server/viewRoutes.ts`), one of four bodies:
  - `{ revision, language, writes: [ { tree, op: "set" | "remove", path, value? } ] }`: 1 to 50 writes of one tree,
    one `ui_locale_write` with `expectedRevision: revision`. The list and the inspector send one write at a time. A
    code that is not a `LANGUAGE_CODE`, a `language` equal to the app's default and writes of two trees answer 400
    before any tool call. The answer's warnings leave out `SUI-LOCALE-MISSING` and `SUI-LOCALE-MORE`.
  - `{ revision, language, remove: true }`: removes the language. The route reads the overlays and calls
    `ui_locale_write` per tree that holds the language, with a `remove` of each path that empties the overlay
    (`overlayPaths`: each content key, a content map whole, and each empty object or value that is not an object), in
    steps of 50, each at the revision the previous step answered. A language no tree holds answers 404.
  - `{ revision, removeStale: true }`: the route reads the stale paths and sends their `remove` writes per tree and
    language, in steps of 50, chained by revision. It answers `{ appRevision, removed }`. It relies on LC1's rule that
    stale paths a write does not add do not refuse it.
  - `{ revision, default: "de" }`: a code that is not a `LANGUAGE_CODE` answers 400 before any tool call. A default
    equal to the stored `locale` writes nothing and answers the same revision. Otherwise `ui_app_configure` with
    `locale`, answering `{ appRevision, warnings }`.
- **`GET /node`** (changed, `inspectRoute` in `src/server/startMagnetic.ts`, from `nodeLocale` in `localeInfo.ts`):
  adds `languages` (the app's default first, then its other languages), `translations`
  (`{ <property>: { <code>: text } }` for each listed text of the part) and `library` (the component's own words by
  property and language). The component library's texts are built once (`localeTexts`) and shared by the view routes
  and `/node`.

The page's one revision holds: every write of the Locale page goes through `change()` and `shell.write`; the
inspector's translation writes go through `shell.write` too.

### Validation
The tools are the only judge. `ui_locale_write` refuses `SUI-LOCALE-CONTENT`, `SUI-LOCALE-PATH` (a path the write
adds, including a text added under a stale path whose missing part is a node; LC1), `SUI-LOCALE-LINKED` and
`SUI-LOCALE-BASE`, and refuses a bad code as `invalid-argument` (argument `language`) when its arguments are read.
`ui_app_configure` refuses a bad default with `SUI-BLUEPRINT-SHAPE` (the blueprint reader, path `$.locale`) and a
default that holds translations with `SUI-LOCALE-BASE`, both as `invalid-app` (LC0). `SUI-LOCALE-BASE` is the one new
catalog code: the document validator judges it, so both tools refuse it through one check. An app that names no
`locale` is in `en` (`DEFAULT_LOCALE`), so an `en` overlay in it is refused too. No choice the editor offers is one of
those: it lists only unlinked content paths, never offers the default as a language to translate into or a translated
language as the default, and checks a typed code against the one pattern before sending.

`SUI-LOCALE-MISSING` and `SUI-LOCALE-MORE` come back on every translation write; the route drops them, since the view's
own counts say what is left. A refusal (400) shows the first blocking error in the status line, in words for
`SUI-LOCALE-PATH` (`views.locale.refused.path`, naming the path; it also refuses a default while the app holds stale
translations), `SUI-LOCALE-LINKED` (`views.locale.refused.linked`) and `SUI-LOCALE-BASE`
(`views.locale.refused.default`), through one function, `localeRefusal` (`localeFields.ts`), which the Locale page and
the inspector share; any other shows the catalog message. A conflict (409) reads again and shows
`views.changedElsewhere`. Error messages name paths and codes, never texts.

### Texts (`src/http/text.ts`)
Language names are not keys: `Intl.DisplayNames` gives them in the editor's language. The word for the board follows
`screens.canvas`.

| Key | EN | DE | FR | ES |
|---|---|---|---|---|
| shell.view.locale | Locale | Sprachen | Langues | Idiomas |
| views.locale.languages | Languages | Sprachen | Langues | Idiomas |
| views.locale.translated | {count} of {total} translated | {count} von {total} übersetzt | {count} sur {total} traduits | {count} de {total} traducidos |
| views.locale.default | Default | Standard | Par défaut | Predeterminado |
| views.locale.unsaved | Saved with its first translation | Wird mit der ersten Übersetzung gespeichert | Enregistrée avec sa première traduction | Se guarda con su primera traducción |
| views.locale.translateInto | Translate into {language} | Übersetzen nach {language} | Traduire en {language} | Traducir a {language} |
| views.locale.removeNamed | Remove {language} | {language} entfernen | Retirer la langue {language} | Quitar el idioma {language} |
| views.locale.removeConfirm | Remove {name} and its {count} translations? | {name} und seine {count} Übersetzungen entfernen? | Retirer la langue {name} et ses {count} traductions ? | ¿Quitar el idioma {name} y sus {count} traducciones? |
| views.locale.add | Add a language | Sprache hinzufügen | Ajouter une langue | Añadir un idioma |
| views.locale.other | Another code | Anderer Code | Autre code | Otro código |
| views.locale.otherHint | A code such as pt-BR | Ein Code wie pt-BR | Un code comme pt-BR | Un código como pt-BR |
| views.locale.codeShape | A language code has 2 or 3 letters, then parts such as -BR | Ein Sprachcode hat 2 oder 3 Buchstaben, dann Teile wie -BR | Un code de langue a 2 ou 3 lettres, puis des parties comme -BR | Un código de idioma tiene 2 o 3 letras y luego partes como -BR |
| views.locale.addButton | Add | Hinzufügen | Ajouter | Añadir |
| views.locale.isDefault | {name} is the default language | {name} ist die Standardsprache | {name} est la langue par défaut | {name} es el idioma predeterminado |
| views.locale.stale | Translations of texts that are gone: {count} | Übersetzungen von Texten, die es nicht mehr gibt: {count} | Traductions de textes disparus : {count} | Traducciones de textos que ya no existen: {count} |
| views.locale.removeStale | Remove them | Entfernen | Les retirer | Quitarlas |
| views.locale.writtenIn | The app's texts are written in | Die Texte der App sind geschrieben auf | Les textes de l'app sont écrits en | Los textos de la app están escritos en |
| views.locale.makeDefault | Make it the default language | Zur Standardsprache machen | En faire la langue par défaut | Hacerlo el idioma predeterminado |
| views.locale.notSet | {name} (not set) | {name} (nicht festgelegt) | {name} (non défini) | {name} (sin definir) |
| views.locale.texts | Texts | Texte | Textes | Textos |
| views.locale.into | Translate into | Übersetzen nach | Traduire en | Traducir a |
| views.locale.where | Where | Wo | Où | Dónde |
| views.locale.all | All | Alle | Tout | Todo |
| views.locale.appNode | The app itself | Die App selbst | L'app elle-même | La app en sí |
| views.locale.onlyMissing | Only missing | Nur fehlende | Seulement les manquants | Solo los que faltan |
| views.locale.row | {where} · {part} | {where} · {part} | {where} · {part} | {where} · {part} |
| views.locale.translationOf | {part} in {language} | {part} auf {language} | {part} en {language} | {part} en {language} |
| views.locale.noTexts | This app has no texts to translate yet | Diese App hat noch keine Texte zum Übersetzen | Cette app n'a pas encore de textes à traduire | Esta app aún no tiene textos que traducir |
| views.locale.noLanguages | Add a language to translate the app's texts | Füge eine Sprache hinzu, um die Texte der App zu übersetzen | Ajoutez une langue pour traduire les textes de l'app | Añade un idioma para traducir los textos de la app |
| views.locale.noTextsHere | There are no texts to translate here | Hier gibt es keine Texte zum Übersetzen | Il n'y a aucun texte à traduire ici | Aquí no hay textos que traducir |
| views.locale.allDone | Every text is translated | Jeder Text ist übersetzt | Tous les textes sont traduits | Todos los textos están traducidos |
| views.locale.allDoneHere | Every text here is translated | Jeder Text hier ist übersetzt | Tous les textes ici sont traduits | Todos los textos de aquí están traducidos |
| views.locale.linked | Linked texts follow their data and are not translated here: {count} | Verknüpfte Texte folgen ihren Daten und werden hier nicht übersetzt: {count} | Les textes liés suivent leurs données et ne sont pas traduits ici : {count} | Los textos vinculados siguen sus datos y no se traducen aquí: {count} |
| views.locale.more | Show more | Mehr zeigen | Afficher plus | Mostrar más |
| views.locale.showIn | Show the app in | App zeigen auf | Afficher l'app en | Mostrar la app en |
| views.locale.showBoard | Show on the board | Auf der Arbeitsfläche zeigen | Afficher sur la toile | Mostrar en el lienzo |
| views.locale.openRun | Open the run page | Laufende App öffnen | Ouvrir la page de l'app | Abrir la página de la app |
| views.locale.libraryOnly | {name} (built-in texts only) | {name} (nur eingebaute Texte) | {name} (textes intégrés seulement) | {name} (solo textos integrados) |
| views.locale.runBlocked | The browser blocked the new tab. Allow pop-ups for this page and press again. | Der Browser hat den neuen Tab blockiert. Erlaube Pop-ups für diese Seite und drücke noch einmal. | Le navigateur a bloqué le nouvel onglet. Autorisez les fenêtres pop-up pour cette page et appuyez à nouveau. | El navegador bloqueó la pestaña nueva. Permite las ventanas emergentes en esta página y pulsa otra vez. |
| views.locale.refused.path | A translation names a text that is gone: {path} | Eine Übersetzung nennt einen Text, den es nicht mehr gibt: {path} | Une traduction nomme un texte disparu : {path} | Una traducción nombra un texto que ya no existe: {path} |
| views.locale.refused.linked | A linked text is not translated: {path} | Ein verknüpfter Text wird nicht übersetzt: {path} | Un texte lié n'est pas traduit : {path} | Un texto vinculado no se traduce: {path} |
| views.locale.refused.default | {name} has translations; remove them before making it the default | {name} hat Übersetzungen; entferne sie, bevor du es zur Standardsprache machst | {name} a des traductions ; retirez-les avant d'en faire la langue par défaut | {name} tiene traducciones; quítalas antes de hacerlo predeterminado |
| shell.shownIn | Shown in {language} | Gezeigt auf {language} | Affiché en {language} | Mostrado en {language} |
| shell.backToDefault | Back to {language} | Zurück auf {language} | Revenir en {language} | Volver al {language} |
| inspect.translations | Translations | Übersetzungen | Traductions | Traducciones |
| inspect.translationOf | {label} in {language} | {label} auf {language} | {label} en {language} | {label} en {language} |
| inspect.inDefault | {label} ({language}) | {label} ({language}) | {label} ({language}) | {label} ({language}) |
| inspect.translationNotSaved | The translation was not saved: the server could not be reached. | Die Übersetzung wurde nicht gespeichert: Der Server war nicht erreichbar. | La traduction n'a pas été enregistrée : le serveur était injoignable. | La traducción no se guardó: no se pudo contactar con el servidor. |

`views.locale.translateInto` and `views.locale.removeNamed` give a language row's buttons their names. The page's own
locale overlays are matched by English text, so `views.locale.makeDefault` differs from the Theme view's
`views.makeDefault` ("Make it the default"), whose French names a theme.

### The agent
`'locale'` is in `CONTEXT_TOGGLES` (`src/agent/AgentTurns.ts`). While the Locale view is shown, a turn's body carries
`translating`, the language chosen in the view, and the agent's context says the person is in the Locale view and
which language they translate into, with the app's default (`en (not set)` when it names none), the app node's
translations and each screen's, and that translations are written with `ui_locale_write` and the default with
`ui_app_configure`.

## Stages
Each stage ships alone, ends in something a person can do, and updates the CHANGELOGs, this doc's As built and the
by-hand doc's table and Gaps.

| Stage | Delivers | Depends on | Turns on |
|---|---|---|---|
| LC0 | stateui-app: a blueprint's `locale`, copied to the document and kept by `splitDocument`; one `LANGUAGE_CODE`; `SUI-LOCALE-BASE`; the base language's component texts. stateui-mcp: `ui_app_configure` takes `locale`; `ui_locale_write` uses the one pattern | none | nothing in the editor; the agent may set an app's language |
| LC1 | stateui-mcp: stale paths a write does not add only warn; the translations of a replaced part are dropped; `LiveView.view({ locale })` | none | a stale path no longer blocks translating |
| LC2 | The Locale view, read only: `GET locale`, `LocalePage`, the wiring, languages with counts, the texts list with its filters, stale and linked lines; the agent's `locale` toggle | none | a person sees every text and what is missing |
| LC3 | Translating in the list, Add a language, Remove a language, Remove them (stale); `POST locale` sets, removes, removes a language and removes stale paths | LC1, LC2 | a person translates their app |
| LC4 | The default language choice and Make it the default language | LC0, LC2 | a person says which language the app is written in |
| LC5 | Show the app in: the board (`previewLocale`, the chat bar's line) and the run page | LC1, LC3 | the by-hand Locale fixme |
| LC6 | The inspector's Translations section; `/node` additions | LC3 | translating from the part itself |

## Not built
- Placeholders and plurals in overlays (stateui-ui-builder.md §7); a translation is plain text.
- Content maps (`_errors`, an object of texts): the view and the inspector list string texts only; such a map is
  translated by the agent.
- The run page in a visitor's browser language that Magnetic does not speak: without `?locale=`, `/apps/<id>` uses the
  visitor's Magnetic language (`en`, `de`, `fr`, `es`). Passing the raw `Accept-Language`, matched against the app's
  codes, is a later stage (Decision 11).
- Stale paths blocking writes other than translations: a node or screen write stays refused while a stale path
  remains, and the board does not mount the app; Remove them in the Locale view is the way out.
- Translating data: option labels and cell values from `$.data`. Translated data is linked.
- Texts inside composed components (translated in the component) and in arrays.
- Swapping the default with another language (writing the other language's texts into the nodes and the default's
  into an overlay).
- Marking a translation whose default text changed since it was written.
- Translating by machine or by the agent from the view; the agent is asked in chat, as for any other change.
- Undo of a translation write; a translation is changed back by typing.
- Locales in Statenet's tree (`graph`).

## Decisions
All twelve are the owner's, each with its recommendation where it gives a choice (owner, 2026-11-27: "Accept all").

1. **A view of its own, not a column in the inspector only.** "Every text and what is missing" is a list over the
   whole app, which the inspector, scoped to one part, cannot show. The inspector gets per-part fields as well (LC6).
   Recommendation: both, the view first.
2. **One language at a time in the texts list, not a column per language.** A `PageSpec` has static columns and
   hearing ids, and the page contract forbids dynamic ids. A choice of language with one translation field per row
   keeps the hearing static and reads the same on a phone. The languages list above it shows every language's count
   at once. Recommendation: as designed.
3. **The default language only names the language the texts are written in.** Changing it moves no text. A language
   that already has translations cannot become the default (LC0 refuses it with `SUI-LOCALE-BASE`). The choice offers
   the Decision 9 list and page-held languages, so German can be chosen without adding it first. LC0 lays the
   components' overlay of the base code under the app's own texts, so a `de` app shows German placeholders and empty
   states. Recommendation: fix it in LC0; a swap is a later feature if people ask.
4. **A language exists with its first translation.** `ui_locale_write` removes empty overlays, so an added language
   is held by the page until a text is saved, and is gone after a reload if none was. The alternative is a stateui-mcp
   change that keeps an empty overlay. Recommendation: hold it in the page.
5. **Removing a language is one write per tree, not one atomic write.** The route chains the calls with each answer's
   revision. An agent write between them gives a 409 with the language partly removed, which the view shows and
   Remove finishes. The alternative is a stateui-mcp tool or operation that removes a language from every tree in one
   checked write; the tool list is pinned. Recommendation: per tree now.
6. **The board's language is a preview held by the shell**, not the editor's own language and not saved. The editor's
   language stays in "Appearance and language". Recommendation: as designed, with `LiveView.view({ locale })` in LC1
   rather than reloading the board with `?locale=`, which would drop the selection and the inspector.
7. **Show the app in offers the library's languages too.** Every app already switches to `de`, `es` and `fr` for the
   components' texts. Showing them lets a person see what a visitor with that language sees. Recommendation: offer
   them, marked as having no translations of the app's own.
8. **One language code pattern** across stateui-app and stateui-mcp: `LANGUAGE_CODE`, a primary subtag of 2 or 3
   lowercase letters, then up to four subtags of 2 to 8 letters or digits (at most 39 characters, the bound the runtime
   protocol shares). The runtime bundle's component file pattern stays as it is (component overlays are lowercase
   files); `scanLibrary`'s `LOCALE_CODE` moved to `LANGUAGE_CODE`, since a code the library ships must be one an app
   can name. Recommendation: in LC0.
9. **Fixed list of languages to add, plus another code.** The choice lists 32 common codes with their names; any other
   is typed and checked against the pattern. Recommendation: as designed.
10. **The agent's context toggle `locale`.** When the person asks the agent while in the Locale view, the agent is told
    the view and the language chosen, as for Theme and Logic. Recommendation: as designed.
11. **The run page's language without `?locale=`** stays the visitor's Magnetic language (`en`, `de`, `fr`, `es`). A
    stage that passes the visitor's `Accept-Language` matched against the app's codes would let a `pt-BR` visitor see
    `pt-BR`. Recommendation: Not built now; a later stage if apps ship languages Magnetic does not speak.
12. **Stale paths a write does not add only warn** (LC1). One stale path refused every write of the app, and no single
    `ui_locale_write` could clear stale paths in two trees or languages. `WriteLocale` refuses only `SUI-LOCALE-PATH`
    errors the write adds. The alternative was a new operation that removes every stale path in one checked write; the
    tool list is pinned. Recommendation: the warning rule in `ui_locale_write` only; other tools keep refusing.

## Risks
Each was settled at the stage that relied on it.

1. **Many texts** (LC2). 100 rows per filter with Show more; the rows are a `recordGrid` that measures each row's real
   height, since a `list` draws fixed-height rows and cut long texts to one line.
2. **Stale paths blocking writes** (LC1, LC3). Settled by the LC1 test that makes stale paths in two trees and two
   languages by rewriting a composed component (a test cannot change the library in-process). The fallback was not
   needed.
3. **Run page `?locale=`** (LC5). The existing route keeps the query; no route change was needed.
4. **`LiveView.view({ locale })` and the instance** (LC1, LC5). The by-hand test's Back to English shows the base
   label again; the fallback (Back reloads the board) was not needed.
5. **A visitor's language the app lacks** (LC4). An English-preferring visitor of a `de` app sees its German texts and
   a component's German placeholder (LC4 e2e); the fallback was not needed.
6. **The base field and the board disagree** (LC6). The label "(English)" and the German field first answer it; an e2e
   step holds it.
7. **Redraw while typing** (LC3). Settled by saving on the input's own `blur`, saving before every redraw, and
   redrawing only the counts while the person moves between fields.
8. **The tool's warnings on every write** (LC3). The route drops `SUI-LOCALE-MISSING` and `-MORE`.
9. **The page plumbing made general** (LC2). `PAGE_VIEWS`, `PAGE_OWN` and `PAGE_HEARING`; the Theme and Logic e2e tests
   pass.

## Rules and Constraints
- People write JSON through the tools only: translations through `ui_locale_write`, the default through
  `ui_app_configure`, each with the revision the page holds. No route writes an app part directly.
- Every write of the page goes through `shell.write` with the one revision the shell holds.
- A translation is content only: never a linked property, never data. `$.data` and `$.theme` are not translated.
- Language codes match the one `LANGUAGE_CODE` pattern. Vocabularies, commands and error codes stay closed lists;
  this feature adds one error code, `SUI-LOCALE-BASE`, in the one catalog, and no command. Error messages name paths
  and codes, never texts.
- An overlay never holds the default language (`en` when the app names none): the document validator refuses it, the
  editor never offers it.
- No text, translation or state value is logged; a POST is reported with the app and the view only.
- The Locale page is driven only through `$.data.locale` and the reports of nodes with an `@id`, heard through
  `raised.ts`; its ids are static and required. The inspector's `tr<i>_<n>` ids are dynamic fields of its panel and
  not part of the page contract. No URL, script, `on*` attribute or `innerHTML` in a page; texts are set as text.
- Rows are arrays keyed by `id`; no generated key is integer-like.
- Removing a language with translations is confirmed with its name and count. A single translation is removed by
  clearing its field.
- Every control works in the 320px panel, the narrow view and the phone sheet: one field per row, labelled buttons.
- Every text exists in English, German, French and Spanish; server answers hold data, never words.
- No backwards compatibility: the language patterns are replaced by one, not kept beside it.
- Each stage carries CHANGELOG entries with the covering test, and the docs describe the code as it then is.

## As built
LC0 to LC6 are built (2026-11-28). Each stage was built, reviewed, fixed after review and checked with the unit suites.

### Commits

| Stage | stateui-app | stateui-mcp | magnetic |
|---|---|---|---|
| LC0 | 5e649fb, 7b4da32 (review) | 8f23346, abf8cb1 (review) | |
| LC1 | e0822da (review) | 3316013, 7385fda (review) | |
| LC2 | | 3fb8aac, 0920898 (review) | d7d79eb, eb9da42 (review) |
| LC3 | | | 1d20a73, 9adae57 and 9f643d7 (review) |
| LC4 | | | 197e3dc, 4973967 (review) |
| LC5 | d5ffba5 (review) | f4c9576 (review) | 2d10dc2, ad1af99 (review) |
| LC6 | | | 13cb40e, b5c23ad (review) |

magnetic 0908490 raised the editor's share-corner width cap in `src/server/editor.browser.test.ts` from 440px to
500px: the view selector's fifth segment, Locale, made the corner measure 462.5px on Linux CI.

### LC0, the default language (stateui-app, stateui-mcp)
- stateui-app `src/core/locale/languageCode.ts` (new) exports `LANGUAGE_CODE`, `isLanguageCode` and `DEFAULT_LOCALE`
  from `/core`. The blueprint reader (`src/core/blueprint/read.ts`, `types.ts`) takes `locale` and refuses a bad code
  and a `locales` key that is not a code with `SUI-BLUEPRINT-SHAPE`. The document check (`src/core/validate/document.ts`)
  answers `SUI-DOC-TYPE` for a bad `locale` or `$.locales` key and `SUI-DOC-SCREEN` for a bad screen `locales` key.
  `src/runtime/validate.ts` uses `isLanguageCode` (its own `isLocale` is gone), and so does `scanLibrary`
  (`src/core/convention/scanLibrary.ts`). `assembleApp` copies `locale` to the document and `splitDocument` keeps it.
- `SUI-LOCALE-BASE` is in `src/core/errors/catalog.ts`; `src/core/locale/documentValidator.ts` refuses an overlay in
  the default language, `en` when the document names none.
- The base language's component texts: `overlaysOf` (`src/dom/locale/localeStep.ts`) builds the base overlay as the
  tree's texts over the components' overlay of the base code. Every other language's overlay starts with the base
  content at the paths the base-language component overlay changed (`pickPaths`, `src/dom/locale/nodeLocale.ts`), so
  switching from a `de` app to its `en` overlay does not keep the components' German texts. `createNodeLocale` does
  the same for nodes created later and writes their texts with origin `locale`.
- Breaking: the runtime protocol no longer accepts an uppercase primary subtag (`DE`), and `scanLibrary` refuses a
  component locale file whose subtag has one character or more than eight.
- stateui-mcp: `ConfigureApp.ts` and `ui_app_configure` take `locale`, which alone passes the nothing-to-change
  guard. `WriteLocale.ts` uses `LANGUAGE_CODE`; `toolKit.ts`'s `StringField` takes `pattern { regex, says }`, sent as
  JSON Schema `pattern`, so `LOCALE_WRITE`'s `language` is checked when the arguments are read. The guide
  (`guide.ts`) and the tools' descriptions say an app with no locale is in English.
- Tests: stateui-app `src/core/blueprint/blueprint.test.ts` "should read the default language and refuse one that is
  not a language code"; `src/core/assemble/assemble.test.ts` "should copy the default language to the document and
  leave it out when the blueprint has none"; `src/core/convert/splitDocument.test.ts` "should keep the document's
  default language in the blueprint, and none when it has none"; `src/core/locale/appOverlay.test.ts` "should refuse
  an overlay in the default language, of the app node and of a screen, at its path, and one in en when no default is
  named" and "should refuse a default language that is not a language code"; `src/runtime/languageCode.test.ts`
  "should be the one pattern the blueprint reader, the document check, the runtime and scanLibrary judge a code and an
  overlay key by"; `src/dom/locale/nodeLocale.test.ts` "should tag the texts it writes into a node written while
  German is active with the locale origin" and "should tag the base language texts it writes into a node written in a
  German base with the locale origin"; `src/dom/locale/localeStep.browser.test.ts` "should give a node added to an app
  written in German its component's German text, and English after a switch"; `src/runtime/startRuntime.browser.test.ts`
  "should mount an app written in German with the components' German texts and switch to its English overlay and
  back". stateui-mcp `test/partAppTools.test.ts` "should write the default language alone and read it back" and
  "should refuse a default language that has translations, and one that is not a language code";
  `test/nodeTools.test.ts` "should refuse an overlay in the app's default language and a code that is not a language
  code" and "should refuse an overlay in en in an app that names no default language".

### LC1, translations past stale paths and the live view's language (stateui-mcp, stateui-app)
- `WriteLocale.ts` checks the app with nothing tolerated; when `SUI-LOCALE-PATH` refuses it, `staleOf` collects the
  stale-path errors the stored app already has (matched by `statePath` and message, since the message names the
  language) and checks again with those as warnings, in `checkPartApp` and in the per-language `validateLocale`. It
  also compares the overlay texts at and under each stale path before and after the write (`overlayLeaves`,
  `src/domain/overlayCarry.ts`): a write that adds a text there is refused, one that changes or removes stale texts
  saves. `checkPartApp` (`src/application/partAppCheck.ts`) takes `{ tolerate }` with an exported `tolerating`;
  `UiAppValidator.validateAssembled` takes `tolerate`, so the limit and untranslated checks still run;
  `withoutRepeats` (`documentChecks.ts`) keys on code, path and message.
- `carryOverlays` follows the operations in order (`dropReplaced`): a remove drops the translations at its path, a set
  of a node or part drops what it replaces, a set of a `_` text keeps them, a set of the root clears them.
- `LiveView.view({ locale })` (`src/browser/host.ts`, also `window.stateuiHost.view`) posts the server's `locale`
  message, or holds it until the runtime is ready and sends it with the next load. It ignores a code that fails
  `isLanguageCode`, and checks `?locale=` and `data-locale` the same way. A code the runtime refuses with
  `SUI-LOCALE-UNKNOWN` is not held or reported; the view goes back to the language it showed. stateui-app exports
  `isLanguageCode` from `@punyts/stateui-app/protocol` (from `/core` the host bundle would grow from 183 KB to 469 KB).
- Tests: stateui-mcp `test/nodeTools.test.ts` "should move an app node part's translations with it and drop those of
  a removed part", "should save past stale paths it does not add, remove them per tree and language, and refuse a
  write that adds one", "should drop the translations of a part a write removes or replaces, even when its key comes
  back" and "should refuse a write that adds a text under a stale path whose missing part is a node, and save one that
  changes a stale text"; `test/browser.integration.test.ts` "should post one locale message, show the overlay, and
  show the default again", "should hold a language asked for before the runtime is ready and send it once, with the
  load", "should ignore text that is not a language code, so the next load still shows the app" and "should keep the
  language it shows when the runtime refuses one, and record no preview error for it".

### LC2, the Locale view, read only (magnetic, stateui-mcp)
- magnetic `src/locale/localeInfo.ts`, `src/locale/localeFields.ts` and `src/locale/LocalePage.ts` (new);
  `src/server/viewRoutes.ts` (`GET locale`); `src/server/startMagnetic.ts` (`EDITOR_PAGES`, `SitePages`);
  `src/http/shell.ts` (`PLACED_PAGES`, the turn's `translating`); `src/editor/EditorApp.ts` (view, pane,
  `canvasPages`); `src/http/views.ts` (`PAGE_VIEWS`, `PAGE_OWN`, `PAGE_HEARING`, `loadLocale`, `localeHeard`);
  `src/agent/AgentTurns.ts`; `src/http/text.ts`; `src/pages/ownState.test.ts`; `e2e/locale-view.spec.ts` (new; the
  existing `e2e/locale.spec.ts` covers Magnetic's own page languages), `e2e/server.mjs` and `e2e/fixtures.ts` seeds.
- stateui-mcp exports `loadComponentOverlay` (`src/index.ts`), and `RenamePart` refuses renaming a screen to `app`
  (`invalid-name`), which names the app node in the node tools, as `ui_screen_create` already did.
- Tests: magnetic `src/server/viewRoutes.test.ts` "should list the texts of the app node and two screens with their
  translations, the components' own (spelled as the default too) and the stale ones with their counts, leaving out
  linked texts, handlers, arrays and content maps"; `src/locale/LocalePage.test.ts` "should serve a signed-in person
  the languages and the texts, in every language, with every node id of its contract, whole texts and named Translate
  buttons"; `src/locale/localeFields.test.ts` "should list the default first as Default and count each language, a
  component translation counting as translated, each Translate named with its language", "should leave the default out
  of the languages to translate into, even when the read names it", "should show a row per text with where it is, its
  translation and the component translation as placeholder, filtered by where and to the missing ones", "should show a
  hundred rows at a time, with Show more while more are left", "should say why no row shows: the app has no texts, no
  language besides the default exists, or every text is translated", "should say why no row shows in the place Where
  names: it has no texts, or every text there is translated" and "should count the translations of the texts that are
  gone, not the places that name them"; `src/editor/EditorApp.test.ts` "should offer the Locale view in the selector
  and place its page on the stage, shown by its own hidden"; `src/server/editor.browser.test.ts` "should open the
  Locale view from the views control, and from the menu that takes its place in a narrow window";
  `src/agent/AgentTurns.test.ts` "should tell the agent the person is in the Locale view, the language they translate
  into and the translations of each tree" and "should not read the translations when the Locale view is not shown";
  stateui-mcp `src/application/use-cases/RenamePart.test.ts` "should refuse to rename a screen to app, which names the
  app node in the node tools"; e2e `e2e/locale-view.spec.ts` "shows every language with how much of the app it
  translates, and every text with its translation, filtered by where and to the missing ones", "says why no text
  shows: every text of the app node itself is translated" and "picks the language to translate into with a language's
  Translate and with Translate into".

### LC3, translating (magnetic)
- `src/server/viewRoutes.ts` (`POST locale`: writes, `remove`, `removeStale`); `src/locale/localeInfo.ts`
  (`overlayPaths`); `src/locale/localeFields.ts` (`languageToAdd`, the added languages, `addOptions`);
  `src/locale/LocalePage.ts` (translation fields, Add a language, Remove, Remove them, the languages `recordGrid`);
  `src/http/views.ts` (`saveTranslation`, `typedField`, `flushTranslations`, `removeLanguage`, `reloadWaiting`);
  `src/http/text.ts`; `e2e/locale-view.spec.ts`, `e2e/server.mjs` and `e2e/fixtures.ts` (the stale seed writes the
  stored app directly with `parts.write`).
- Tests: `src/server/viewRoutes.test.ts` "should set a translation in a new language, remove it, and refuse a linked
  text, a bad code, the default language, an old revision and a body without a revision, reporting no text", "should
  remove a language from three trees holding more than fifty of its translations, in steps chained by revision",
  "should remove a language from a tree whose overlay holds only empty objects and one where they sit beside a text"
  and "should remove the translations whose texts are gone in two trees and two languages, and then save a
  translation"; `src/locale/LocalePage.test.ts` "should let a person translate in the list, add and remove a language
  and remove the stale translations, each control stacked on a phone"; `src/locale/localeFields.test.ts` "should list
  a language the person added after the saved ones, saved with its first translation, and offer it to translate
  into", "should offer to add the languages offered but the default and those held, then Another code, which shows
  its field", "should add the language chosen or the code typed, and refuse a code of another shape or the default"
  and "should name Remove and its confirm in French and Spanish with the bare lowercase names Intl.DisplayNames
  gives"; e2e `e2e/locale-view.spec.ts` "translates a text in the list, saved once it is left, and keeps it after a
  reload", "adds a language from the list and one by another code, each saved with its first translation, and refuses
  a code of another shape", "removes a language with translations on two screens and the app node after the confirm",
  "drops a translation still waiting for its pause in the language removed, so it does not add the language back",
  "keeps a translation typed when the rows are drawn in another language before its pause", "sends a translation
  refused for a conflict once more at the revision read again", "stacks a language's buttons and Add a language on a
  phone, each a 44px touch target, and lines them up at a wide window", "saves a translation after the agent removed a
  translated part of the app node" and "shows the translations whose texts are gone, removes them, and then saves a
  translation in that tree".

### LC4, the default language (magnetic)
- `src/locale/LocalePage.ts` (`writtenIn`: `defaultLanguage` and `setDefault`); `src/locale/localeFields.ts`
  (`defaultOptions`, `chosenDefault`, `localeRefusal`); `src/http/views.ts` (`setDefault`, `refusedInWords`);
  `src/server/viewRoutes.ts` (`{ default }`); `src/http/text.ts`; `e2e/locale-view.spec.ts` with the seed
  `POST /locale-plain` (an app written in German with a `searchBox` left at its component's texts).
- Tests: `src/server/viewRoutes.test.ts` "should set the default language, and refuse one that holds translations, a
  bad code, an old revision and a body without a revision, reporting no text" and "should refuse a default language
  while the app holds a translation whose text is gone, naming its path"; `src/locale/LocalePage.test.ts` "should let
  a person choose the language the app is written in and make it the default with a button, below Add a language and
  above the texts, in every language"; `src/locale/localeFields.test.ts` "should offer as the default the default (not
  set while the app names none), the languages added and those offered, none that holds translations, the codes not
  offered first and then the offered ones in their order", "should keep the default choices in one order when the
  default changes, so a keyboard moving through them does not see them move", "should show the language chosen and not
  yet made the default while it is a choice, else the default", "should say a refusal in the person's words: a path
  that is gone (which also refuses a default), a linked text and a default that holds translations" and "should name a
  language in the German refusal of a default as neuter, as the German Remove confirm does"; e2e
  `e2e/locale-view.spec.ts` "names the language an app with no translations is written in, which its run page shows a
  visitor who prefers English, built-in texts included", "makes a language added on the page the default, which leaves
  Translate into and the languages list" and "says in words, with the path, that translations whose texts are gone
  keep a language from being made the default".

### LC5, Show the app in (magnetic, stateui-app, stateui-mcp)
- magnetic `src/locale/LocalePage.ts` (`showIn` row); `src/locale/localeFields.ts` (`previewOptions`);
  `src/http/views.ts` (`previewChosen`, `previewBoard`, `previewRun`); `src/http/shell.ts` (`previewLocale`,
  `readShownIn`, `showIn`, `onShownIn`); `src/editor/EditorApp.ts` (the chat bar's `shownIn` line, `previewBack`);
  `src/http/text.ts`; `e2e/build-by-hand.spec.ts` (the Locale `test.fixme` is a real test and its gap comment is
  gone); `e2e/locale-view.spec.ts`.
- stateui-app `src/runtime/createRuntime.ts` and `src/dom/locale/localeStep.ts`: each runtime builds its own locale
  step (`createLocaleStep`) and registers it only for the length of each load, then restores the page's step. Before,
  every runtime registered the page-wide step under one name, so once Magnetic's canvas pages made a second runtime,
  the board's later loads refused `de` with `SUI-LOCALE-UNKNOWN`.
- stateui-mcp `src/browser/host.ts`: `stateuiHost.snapshot()` carries `locale`, the language the live view shows.
- Tests: stateui-app `src/runtime/createRuntime.browser.test.ts` "should show a load in the language it names after
  another runtime of the page was made and loaded"; stateui-mcp `test/browser.integration.test.ts` (the snapshot's
  `locale`); magnetic `src/locale/LocalePage.test.ts` "should end with Show the app in, its choice, Show on the board
  and Open the run page, stacked on a phone, with no address in the page, in every language";
  `src/locale/localeFields.test.ts` "should offer to show the app in the default, the app's languages and the
  library's, a library language the app lacks as built-in texts only, but no language the page holds that the library
  lacks", "should offer a language the page holds that the library ships as built-in texts only, as the runtime shows
  it before its first translation" and "should keep the language chosen to show the app in while it is offered, else
  show the default"; `src/editor/EditorApp.test.ts` "should have a line in the chat bar that says the language the
  board shows the app in and goes back to the default, hidden at first, named in every language"; e2e
  `e2e/build-by-hand.spec.ts` "Locale: a second language is added, a label translated, and the app shown in it";
  `e2e/locale-view.spec.ts` "shows the app in another language on the board, with the line in the chat bar and the way
  back, and opens the run page in it", "says the language the board shows when the editor is opened from a run page in
  another language, and Back leaves the address" and "says the language the board shows a person whose Magnetic
  language is not the app's, and starts Show the app in on it".

### LC6, the inspector's Translations (magnetic)
- `src/http/inspect.ts` (`translationFields`, `saveTranslation`, `sendTranslation`, `tr<i>_<n>` in `onRaised`);
  `src/locale/localeInfo.ts` (`nodeLocale`, `localeInfo`'s `only`, `componentTextsOf`, `textsAt`);
  `src/server/startMagnetic.ts` (`/node`, `localeTexts`); `src/http/shell.ts` (`languagesHeld`, `onShownIn`);
  `src/http/views.ts`; `src/http/text.ts`; `e2e/build-by-hand.spec.ts` (the Locale test checks the inspector's German
  field, a change there shown in the Locale view and on the board in German, and French saved from the inspector
  before any French translation); `e2e/locale-view.spec.ts`.
- Tests: `src/server/inspectRoutes.test.ts` "should answer a node's languages, default first, and the translations and
  the components' own words of each text it holds, leaving out linked texts" and "should list a text left at its
  component's default, so translating every listed text leaves the language check with nothing missing"; e2e
  `e2e/locale-view.spec.ts` "translates a text in the inspector's Translations, a field per language under it, with
  the language the board shows first" and "shows an inspector translation a conflict refused as the app holds it,
  keeps one the server did not get as typed, and writes a clear typed while it is saved".

### Final verification
Run once after LC6:
- `npm run edge:build` and the stateui-app and magnetic typechecks passed.
- Every library suite passed: stateui-app 86 files and 2072 tests, and its browser suite 35 files and 391 tests;
  stateui-components 121 files and 1888 tests; stateui-mcp 110 files and 1212 tests; example 6 files and 140 tests.
- Magnetic's unit suite passed 1006 of 1007 tests (80 of 81 files), and its e2e suite passed 376 of 416 with 38
  skipped and 2 failed. The 3 failures each passed when rerun alone: the unit test `src/server/editor.browser.test.ts`
  "should select a node by clicking it, and its parent from the breadcrumb, without writing anything" (a 5s locator
  timeout; the file passed 20 of 20), and on the phone project `e2e/profile.spec.ts` "an app's name is made from what
  is typed: lower-case words joined by dashes" and `e2e/views.spec.ts` "the Theme view makes a theme and edits a
  token's value in one mode" (both files rerun on phone: 25 passed, 2 skipped).
- In the stage checks, stateui-mcp `test/statenetBridge.test.ts` (sync.requests) timed out three times in the full run
  under load and passed 11 of 11 each time it was run alone.

### Known limits
- The Locale view's rows leave out texts left at their component's default (an alert's `_closeLabel`, a panel's
  `_toggleLabel`). In a language the library does not ship they have no row and are not in "N of M translated",
  although the language check warns about them; only the inspector's Translations list them.
- The inspector's Translations cover only the texts the part holds directly: nested texts (`options.<key>._label`)
  are translated in the Locale view, and content maps by the agent.
- The runtime refuses to mount a document with a stale overlay path (`SUI-LOCALE-PATH`), so the board stays loading
  for such an app until Remove them runs.
- Closing or reloading the tab within 600ms of typing can lose a translation: writes go through the shell's queue
  without `keepalive`, and there is no `beforeunload` prompt.
- When the resend of a translation after a 409 is refused again, the view reads again and redraws the focused field,
  and the text typed is lost.
- `reloadLeft`, shared with the Theme, Logic and Statenet pages, listens on the page's element, so it runs only when
  focus leaves the page entirely.
- In French, `views.locale.isDefault` and `views.locale.refused.default` start with the bare lowercase language name
  ("allemand est la langue par défaut").
- A language that Show the app in gains after its first translation is added at the end of the choice, not in the
  order `previewOptions` computes.
- The mounted panels' `view({ locale })` in stateui-mcp `src/browser/host.ts` passes any code to its runtime, which
  drops an invalid one; only `LiveView` checks it.
- Stored data that already holds a screen named `app` would collide with the app node in the view; the tools can no
  longer make one.
- A default refused with `SUI-LOCALE-BASE` from the view is covered by the route test only: the choice never offers a
  translated language, so no e2e drives it.
- The phone walk as one e2e is not built. The phone tests cover the language rows and Add a language (LC3), Show the
  app in (LC5) and the inspector's Translations (LC6).
- The inspector's handling of a conflict or refusal and of a text typed during a save has no unit test
  (`inspect.ts` is a browser script); the e2e covers it.
- Two tests time out under full-suite load and pass alone: stateui-mcp `test/statenetBridge.test.ts` (sync.requests,
  a 5s `eventually`) and magnetic `src/server/editor.browser.test.ts` (the inspector selection test, a 5s locator).
