# stateui-mcp kinks

Status: open log. Rough edges found by driving the MCP server over stdio as an agent does
(`node stateui-mcp/dist/cli.js --data-dir <dir>`), one bullet each: the tool, what happened, the fix. Found while
building the library parts (`statenet-library.md`) on 2026-11-29.

- `ui_model_write` (and every part write): a part's own warnings (a model naming a reference set the owner lacks)
  were checked and then dropped on a successful write; the agent never saw them. Fixed: `WritePart` returns
  `partWarnings`, shown as `partWarnings` by `ui_model_write`, `ui_reference_write` and `ui_lens_write`.
- `ui_model_write` with `extends`: the check for an extension that overrides its base without a lens could not see
  the owner's lenses, since a model's body names none. Fixed: `WritePart` loads the owner's lenses for an extension.
- `ui_model_write` with `composes`: warned that the owner had no dataset for every composed source, because the
  datasets a composed model reads were not among its references. Fixed: `partReferences` lists them, so they load,
  count as uses (a used dataset is not deleted) and follow a rename.
- `ui_model_records`: a composed field over a source field the record left to its default came out empty
  (`"Mug ()"`), since records are stored without defaults. Fixed: each source record gets its model's defaults
  before it is composed.
- `ui_rename`: renaming a model or a dataset left `extends` and `composes` sources naming the old name. Fixed in
  `renameReferences`.
- `ui_model_write`: before this work it took field operations only, so a model's summary, purposes, form or subtypes
  could not be written at all. Fixed: header keys are top-level arguments set whole (null removes one), and the ops
  `subtype` and `removeSubtype` plus `subtype` on `set` and `remove`.
- `ui_version`: a first release reports `bump: "major"` with no changes, which reads as a breaking change. Not fixed:
  the plan's `previous` being absent is what marks a first release; a `first: true` flag would be clearer.
- `ui_version`: `@version.released` keeps a full copy of the released body inside the part, doubling its size, and
  `ui_get` shows it. Not fixed: the repository has no history to diff against (see "Proposed, not yet decided" in
  `statenet-library.md`).
- `ui_lens_apply`, `ui_model_records`: number expressions give binary float results (`10.799999999999999`). Not fixed:
  `@punyts/expression` arithmetic is plain JavaScript numbers.
- `ui_rename`, `ui_delete`: they need `expectedRevision` even for a part just written, so an agent reads it first with
  `ui_get`. Not changed: it is the revision rule every write follows.
