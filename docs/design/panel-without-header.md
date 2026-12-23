# A panel without a header

Status: built (2026-12-19).

Asked for on 2026-12-19, after asking why a panel has a title and description and whether anything reads them: "Move
the header out of the panel".

## Design

`panel` is a box that lays out its children. It has no header: no `_title`, `_description`, `_toggleLabel` or
`actions`, no `collapsible` or `collapsed`, no `toggle` event and no `expand`, `collapse` or `toggle` commands. A
title drawn by the panel could not be selected, styled, linked or moved apart from it in the editor, and its
`collapsible` folding repeated `disclosure`.

A titled section is composed from components:

- `heading`: `{ component: 'text', textRole: 'heading', _text }`, the panel's first child.
- `description`: `{ component: 'text', textRole: 'caption', muted: true, _text }`, after the heading.
- When the heading has actions beside it, both sit in `header`: a `toolbar` with `align: between` holding `heading` and
  `actions`.
- A panel whose layout is a row or a grid becomes a column (`gap: md`) of the heading parts and `body`, a panel with
  `padding: none` that keeps the layout and the children. A category grid in the showcase instead gives the heading and
  description `placement: { span: 2 }`.
- Folding is `disclosure`'s.

The library's helpers build this shape: `heading(title)` and `titled(title, children, layout)` in
`stateui-mcp/scripts/library/kit.mjs`, used by `section` and `screen`. A pattern param that named `_title` names
`children.heading._text`; a slot or param under a wrapped body goes through `children.body`.

## Rules and Constraints

- A panel draws only its children; anything a person reads in it is a child node the editor can select.
- A heading is a `text` with `textRole: heading`, not a property of its container.

## As built

- stateui-components: `components/composites/panel/` (state, view, CSS, controller, empty locales), README.
  Tests: `test/composites/panel-toolbar.browser.test.ts`, `test/composites/record-view-locale.browser.test.ts`,
  `test/visual/look.visual.browser.test.ts`, `test/icons/icon-glyphs.browser.test.ts`, `test/catalog.test.ts`.
- stateui-mcp: `scripts/library/kit.mjs`, `common.mjs` and the library's patterns and composed parts;
  `scripts/buildShowcase.mjs`, `showcase/examples/layout.json`, `content.json`; `scripts/demo/tide/`. Tests:
  `test/patternWrite.test.ts`, `test/patternCreate.test.ts`, `test/treeTool.test.ts`,
  `test/endToEnd.integration.test.ts`.
- stateui-app: `src/core/convert/fixtures/`.
- magnetic-agent: `src/instructions.ts`; statenet: `src/stateui/testing/`, `seed/2/component/lumen-desktop.json`,
  `northwind-ops.json`, the rebuilt seeds. Test: `src/edge/http/actionSweep.test.ts`.
- magnetic: `scripts/system/orgPages.mjs`, `admin.mjs`, `billing.mjs`, `connections.mjs`, `home.mjs`, `seed/`.
