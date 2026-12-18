# Magnetic editor: the inspector's groups

Status: built (2026-12-17).

Asked for on 2026-12-17: "The properties inspector needs to group the properties so it's not an endless list of
properties." On the proposal of collapsible groups worked out from what the library already knows (owner, 2026-12-17):
"Build both".

## Design

The inspector's Properties tab (`statenet/src/edge/http/inspect.ts`, `fieldsOf`) drew Data, the events' sections,
Layout and Place, then one flat list of up to 30 properties under "Properties". A rich text field has 43, so the last
were out of reach. It now draws every property, in groups that open and close (a `disclosure` each, keyed `g_<group>`):

1. **Text**: the content properties (`_label`, `_title`, …) and their Translations.
2. **Data** and the **events' sections**, as before, not groups.
3. **Settings**: the component's own properties that are not switches.
4. **Options**: the component's own switches (disabled, required, busy).
5. **Look**: the shared appearance properties (tone, variant, size, corners, density, elevation, category, textRole)
   and paint's.
6. **Motion and interaction**: transform's, motion's and interaction's, 2D and 3D.
7. **Layout** and **Place in its parent**: the layout type and settings, and the placement fields.
8. The events with no section yet, then the name line.

- A property's group comes from the editor library: `InspectorComponent.groups` (`statenet/src/edge/inspector/reads.ts`)
  names `look` or `motion` for each property merged from a shared set, from the catalog entry's `shared` and the
  catalog's `partials` (each shared shape partial's property names). A content property is Text whatever its set.
  Nothing is tagged by hand in the state files.
- Text and Settings start open, the rest closed. Opening or closing a group is kept in the browser
  (`localStorage` `magnetic.inspectorGroups`) for every part and visit: the next part selected shows the same groups
  open.
- A field the inspector moves the focus to (after a link, an Unlink, a Cancel) opens its group first.
- An empty group is not drawn.
- A part of a parent that arranges its children itself (a toolbar, tabs, a menu) has no Place in its parent: its
  parent has no layout to place it in (`parentLayoutOf`, `statenet/src/edge/inspector/reads.ts`).

## Rules and Constraints

- The groups are computed in the browser from the editor library; no route is asked
  (`docs/design/editor-browser-first.md`).
- Every property the inspector can edit is drawn: no cap.
- A property field stays heard by its id (`prop<index>`), wherever its group puts it.

## As built

- stateui-app `src/build/catalog.ts` and `buildLibrary.ts`: the catalog's `partials`. Test: `build.test.ts` ("should
  merge the shared shape partials …"); the fixture's `expected/catalog.json`.
- `statenet/src/edge/inspector/reads.ts`: `groups` of `InspectorComponent` (`groupsOf`). Test: `reads.test.ts` ("should
  group the properties a component merged from a shared set …").
- `statenet/src/edge/http/inspect.ts`: `fieldsOf` draws the groups (`groupOfProperty`, `groupOf`, `groupOpen`,
  `groupToggled`, `fieldGroups` for `focusIn`); `onRaised` hears a group's `toggle`.
- `statenet/src/edge/http/text.ts`: `inspector.groupText`, `inspector.groupSettings`, `inspector.groupOptions`,
  `inspector.groupLook`, `inspector.groupMotion` in en, de, fr and es; `inspector.properties` is gone.
- No browser or e2e test covers the groups yet; they were checked in the editor (a button's and a toolbar's groups,
  Look kept open from one part to the next).
