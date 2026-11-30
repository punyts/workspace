# Media and images

Status: designed (2026-11-29); nothing built. Step 3 of [statenet-roadmap.md](statenet-roadmap.md). It works out the
files, images and media paragraph of [statenet-patterns.md](statenet-patterns.md) ("The first layer").

Asked for on 2026-11-29, when a `file` key was proposed for the first layer: "Do we need file? Isn't a file just data?"
Then: "An image in byte arrays can be paged and diffed", and of chunked storage: "In many cases we aren't talking about
chunks, but streams. I think what you've added might be beneficial to text, but not images, of other media." Then:
"Yes, record it. But on small images, keeping them as data urls prevents us from diffing." And: "An image is just a
stream of bytes. If an image format supports it, the stream can be rendered as it comes. You can break up the stream of
bytes into rows of data, addressed by a row and col. Then a diff is easy."

## The design

There are no files. What an upload brings in becomes one of five forms, each at an owner path and written only through
the owner's authority ([statenet-write-token.md](statenet-write-token.md)).

| Form | What it is | Where the bytes are | Diffs by |
|---|---|---|---|
| Text and structured data | state: records, sections, paragraphs | state | path |
| Raster image | decoded pixels in blocks at `<row>.<col>` | state | block |
| Vector image | shapes and path data | state | shape |
| Stored media | a stream record pointing at a content hash | the owner's stream store | never (replaced whole) |
| Live media | a stream record pointing at a live stream | a streaming transport | never |

### Raster images are state
A raster image is a namespace of its own: `{ width, height, block, pixel, pixels }`, where `pixels.r<row>.c<col>` is
one block of `block × block` pixels (64 by default; edge blocks are cut to the image). The address is over decoded
pixels, so an edit changes only the blocks it touches. A block's value is one of:
- a colour string `#rrggbbaa`, for a block of one colour (a blank canvas costs a few bytes per block);
- `<compression>:<base64url>` of the block's pixels in row-major order, in the image's `pixel` encoding
  (`rgba8`, `rgb8` or `gray8`), compressed per block so compression never crosses a block boundary.

**Progressive rendering.** A reader that opens an image gets its blocks in row order, one row per frame (a row of a
2048-pixel image is 32 blocks, well under the 4 MiB frame). The `image` component sizes a canvas from `width` and
`height` and paints each block with `putImageData` as it arrives, so the picture fills in top to bottom. Nothing reads
layout.

**Edits.** `paintField` keeps the image in a canvas; at the end of a stroke it reads back the touched blocks and sends
each as one change at `pixels.r<row>.c<col>`. Undo is the block's earlier value. Two people painting different blocks
never conflict.

**Into and out of state.** A picked or dropped picture is decoded in the browser (`createImageBitmap`, then the pixels of
an offscreen canvas) and sent as blocks; the agent edge decodes PNG and JPEG in Node. It is encoded only on the way out:
a download or export is a PNG made in the browser.

**Too large to be state.** An image is state when an app edits its pixels or shows it small (an avatar, a sketch, an
icon-sized picture). A photo, a scan, or anything over the size limit is stored media, kept as its encoded file.

### Vector images are shapes
A vector image is a `drawing` tree of shape nodes (`path`, `rect`, `circle`, `ellipse`, `line`, `polyline`, `polygon`,
`drawText`, `drawGroup`), the same form as `icon` parts, and diffs by shape. SVG is never markup in a page: it is shown
only as an image source, and an SVG upload becomes shapes through a closed converter or is refused.

### Stored media are streams
Audio, video, documents (PDF, Word, Excel), 3D models (GLB) and images kept as their encoded file are streams. A model
holds the stream record, never the bytes: `{ type, size, source: 'sha256:<hex>', name?, duration?, width?, height? }`.
The bytes are in the owner's stream store, keyed by owner and hash.

- **Reading.** The browser edge serves a stream at its record's path, `/paths/<owner>/<path of the record field>`,
  with range requests, `ETag` of the hash, immutable caching, `nosniff` and today's file CSP. It reads the record
  through the owner's authority, checks the reader may read that path, then streams the bytes. A hash is never an
  address on its own: knowing a hash gives no read.
- **Who may read.** Whoever may read the record's path: the owner, a grant on the collection, or a `/paths` read token
  (`?g=`, as today). Media an app's definition shows (a hero image) is a collection of the app's owner, bound with
  `from: 'appOwner'`. Revoking the grant stops reads; a browser's cache is not recalled.
- **Uploads.** The browser sends the bytes to its node: `POST /paths/<owner>/<path>`. The node hashes them as they
  arrive, checks the type by magic number (today's `detectFileType`), puts them in the stream store, then sends the
  record as a change to the owner's authority under the person's `write` entry, or as a request that waits for the
  owner ([statenet-requests.md](statenet-requests.md)). The change commits the upload; bytes whose change is refused or
  never decided are collected.
- **Collection.** The owner's node derives `<owner>/system/streams` (hash, size, type, references) from the records in
  its owner's state, as it derives the part index. A stream with no reference is removed after a 24-hour grace, so undo
  and pending requests survive. Quotas are read from the same index.

### Live media
A live stream's record has `source: { live: <id> }`; the media travels on a streaming transport, never on the state
transport. What changes about a stream is state in the namespace that holds the record:

| Path | Holds | Written by |
|---|---|---|
| `live` | whether it is live, `startedAt` | the publisher's node |
| `playhead` | `{ position, playing, at }` for watching together | the person who controls playback |
| `viewers.<person>` | `{ joinedAt }` | the node, from connections |
| `markers.m<id>` | `{ at, _label }` | anyone with `write` |
| `captions.c<id>` | `{ from, to, _text }` | the captioner or a transcriber |

A stored media record carries the same `playhead`, `markers` and `captions` when an app binds them; a person's own
playhead otherwise stays in the player's runtime state. A recording ends as stored media.

### What it replaces

| Today | After |
|---|---|
| `UiFileStore`, `FsUiFileStore`, `PgUiFileStore` (stateui-mcp, stateui-pg) | `StreamStore` in statenet (put, open a range, remove), a file adapter in statenet and a Postgres adapter in statenet-pg |
| `UiFileRepository`, `PgUiFileRepository`, tables `app_file`, `app_file_content` | the stream record in state and `<owner>/system/streams`; tables dropped, no data moved |
| `UploadFile`, `ReadFile`, `ReleaseFile`, `SweepAppFiles`, `isFileReferenced` | upload and read at the edge; release is removing the record; collection at the owner's node |
| `POST /apps/:appId/files`, `DELETE /apps/:appId/files/:fileId`, `GET /paths/<owner>/apps/<app>/files/<id>` | `POST` and `GET /paths/<owner>/<path>` by record path |
| `ui_file_read` | removed: text uploads are state (`ui_state_get`), other streams are records |
| runtime `fileTransfer`, `fileUrl`, `files: { url, grant }`, the `file*` host messages | `upload(path, file)` and `streamUrl(path)` over the same grant |
| `UiFileReference` `{ id, name, size, type }` in `fileField` values | stream records, or raster image paths |
| `data:` URLs in `image.src`, `drawImage.src`, `poster` | refused; small images are raster state |
| `magnetic/src/storage/importFiles.ts`'s files | dropped |

Text uploads (`.txt`, `.md`, `.csv`, `.json`) are imported as state at the edge (CSV to records, Markdown to
paragraphs, JSON as it is) and no stream is kept.

### Components

| Component | Renders |
|---|---|
| `image`, `avatar`, `lightbox`, `carousel` slides | a raster image path, a stream record of an image, or an `https:` URL |
| `paintField` | edits a raster image path by blocks; its value is the path, not a PNG |
| `drawImage` | a raster image path or an image stream, inside a `drawing` |
| `drawing` and its shapes, `icon` | vector images |
| `mediaPlayer` | audio and video streams, stored or live; captions and markers from state |
| `fileField` | uploads: stream records, or raster images when bound to an image model |
| `model`, `mesh` | GLB streams |

## Stages
1. Raster images: the image model and block codec in stateui-app `/core` (DOM-free), row-ordered sends in statenet,
   `image`, `drawImage` and `paintField` on raster paths, browser and agent decoding; `data:` URLs removed.
2. Stored streams: `StreamStore` and its two adapters, upload and range reads at the edge by record path,
   `<owner>/system/streams` and collection, text imports, `fileField`, `mediaPlayer`, `model` and `mesh` moved; the
   file stores, repositories, routes, tables and `ui_file_read` removed.
3. Vector images: the SVG converter to shapes; `drawing` accepted wherever an image source is.
4. Live media: the stream's state, the transport, `mediaPlayer` live.

## Decisions
- There is no `file` key; a file is data (owner, 2026-11-29).
- Media is a stream, not chunks; chunked diffing suits text, which state already diffs (owner, 2026-11-29).
- An image is a stream of bytes broken into rows addressed by row and column, rendered as it comes, so an edit is a
  diff (owner, 2026-11-29).
- Small images are not kept as data URLs, which cannot diff (owner, 2026-11-29).

## Proposed, not yet decided
- **Block size and value.** 64 × 64 pixels; a one-colour block as `#rrggbbaa`, otherwise `deflate:<base64url>` of
  `rgba8` (or `rgb8`, `gray8`) pixels. Recommended: per-block compression keeps diffs local and costs one
  `DecompressionStream` per block, which browsers and Node both have.
- **The raster limit.** At most 2048 pixels on the longer side (1,024 blocks, 16 MiB decoded); larger images are
  stored media. Recommended because the decoded size of a photo is ten times its JPEG.
- **Where an image's namespace sits.** Below its collection, `<owner>/data/<collection>/image/<id>`, with the record's
  field holding the path. Recommended so the collection's grant covers its images and the collection's namespace
  stays small.
- **Stream store.** Postgres in statenet-pg (bytes in 1 MiB rows, so a range reads only the rows it needs) for the
  hosted stack, files locally; object storage when the bytes outgrow RDS. Keyed by owner and hash, never shared across
  owners, so one owner's quota and collection never touch another's.
- **Limits.** 100 MiB per stream and 1 GiB per owner, in place of 10 MiB per file and 100 MiB per app.
- **SVG.** Converted to shapes by a closed converter (shape elements, groups with transforms, fill and stroke; no
  scripts, styles, `foreignObject` or external references); anything else refused. Not kept as an encoded stream.
- **Live transport.** WebRTC through a media server beside the node, signalled through the node as messages, not
  state. Built after step 7, when the node is the browser edge; stages 1 to 3 do not wait for it.
- **Stage 1 choices made while building it** (stateui-app `src/core/images/`, `src/dom/images/`; stateui-components
  `image`, `paintField`), each open to change:
  - `deflate` is the zlib format (`CompressionStream('deflate')`), not raw deflate. Inflate is fed 1 KiB at a time and
    stops past the block's byte count; compressed text longer than the block's bytes plus 1/1024 and 64 is refused
    before it is inflated, both when the image is read and when a block is decoded. Blocks are compressed and inflated
    eight at a time.
  - `block` is an integer 16..256. Every block of the grid must be present; a missing row or column is
    `SUI-IMAGE-SHAPE`. Colour blocks are lower case. Codes: `SUI-IMAGE-SHAPE`, `-SIZE`, `-BLOCK`, `-DECODE`.
  - `encodeImage` without a `pixel` picks the smallest lossless encoding (`gray8`, `rgb8`, else `rgba8`); a named
    `pixel` that would lose a pixel is `SUI-IMAGE-BLOCK`. `paintField` writes a new image as `rgba8`, writes changed
    blocks in the held image's encoding, and writes the whole image again as `rgba8` when a stroke needs more than that
    encoding keeps.
  - `image` takes the raster in a new property `raster` (a state path through a link), beside `src`; the runtime
    `rastered` switches the view to a canvas. The image namespace's address is left open: every API takes a path.
  - `paintField`'s value is the image itself, reached through a link (`<-value`), so the field writes
    `<value>.pixels.r<row>.c<col>`. `changed` carries `{ blocks }`. Its `background` is presentation only and is not
    in the blocks. Blocks written from outside under the same header are decoded and patched in under the field's
    strokes, keeping undo and the writes under way; a new header or a reset is decoded as the new start of the painting
    and resets undo. Undo within the field writes the blocks it restores. A block that does not decode is reported and
    left clear while the rest load, and an image the field could not read is never written over whole. A failed encode
    is the error `internal`.
  - `width` and `height` of `paintField` are capped at 2048, the raster limit.
  - SVG `data:` URLs stay allowed in `image.src`, `avatar.src`, `avatarGroup` and `mediaPlayer.poster` until stage 3
    (Magnetic's pages use SVG data logos); raster `data:` URLs are refused, by the shapes' patterns and again at
    runtime for a linked value.
  - `decodePicture` takes PNG, JPEG, GIF and WebP by magic number, reads the size from the header before decoding, and
    refuses files over 64 MiB.
  - `drawImage` is not moved yet: it still takes `data:` pictures and draws no raster path.
  - No Node compressor: Node has `CompressionStream`, so `streamCompressor` serves both. The agent edge's PNG and JPEG
    decoding is not built.

## Rules and Constraints
- Bytes of encoded media are never state. An image in state is pixel blocks or shapes, never one value.
- A block's compression never spans blocks; an edit changes only the blocks it touches.
- Block and record keys are never integer-like (`r0`, `c0`, `m<id>`, `c<id>`).
- A stream is read by the path of the record that holds it, under that path's grants; a hash alone reads nothing.
- Uploads are committed by a change through the owner's authority; nothing writes a stream record but the authority.
- Only the owner's node removes stream bytes, after the grace, when the derived index shows no reference.
- Types are checked by magic number, never by the claimed type; HTML, XML and SVG markup are never served as documents.
- stateui writes pixels with `putImageData` and never reads layout; the block codec in stateui-app `/core` stays free of
  DOM and Node code.
- Never log stream bytes, block values, file names or hashes tied to a person.
