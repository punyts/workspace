# Media and images

Status: stages 1 (raster images) and 3 (vector images) built (2026-11-29), stage 2 (stored streams) built and reviewed
(2026-11-30); stage 4 (live media) and the stream store's split were on hold (2026-12-01) and are now taken up by
"Every byte is state", a redesign proposed on 2026-12-08 and not built. Step 3 of [statenet-roadmap.md](statenet-roadmap.md). It works out the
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

"Every byte is state" below changes this paragraph: a photo becomes state too, in lossy blocks.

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

## Every byte is state (proposed, 2026-12-08)
Asked for on 2026-12-08: "an image should be a collection of metadata plus the image bytes in state". Then: "audio and
video should live on state as well. Look, it's all just data, how it's stored doesn't matter, what matters is the speed
and simplicity of the statenet. That doesn't mean we can't stream the bytes from the statenet. Those bytes live in the
statenet when they are actively being read."

R2 is built (see "As built: R2" below); the rest is not. It replaces stored media and live media as designed above. Raster and vector images keep their
forms, and photos join them.

### One form: bytes at paths
Every byte an app uses has a statenet path. Where a node keeps those bytes is the node's concern, not the reader's.
Stored media, the stream store as an address, and a separate transport for live media all go. What remains is state
in three layouts, chosen by how the bytes are read:

| Layout | For | Pieces | Read in |
|---|---|---|---|
| Blocks | raster images, photos among them | `pixels.r<row>.c<col>` | row order, or the blocks in view |
| Segments in time | audio, video, live media | `segments.s<n>`, each `{ at, bytes }`, `at` in seconds | time order, from the segment that holds a time |
| Segments in order | documents (PDF, Word, Excel), GLB models, any other bytes | `segments.s<n>`, each `{ at, bytes }`, `at` in bytes | order, or from an offset |

A record holds its metadata beside its pieces, and is a namespace of its own, as a raster image is:

```json
{ "type": "video/mp4", "codec": "avc1.64001f,mp4a.40.2", "size": 48211000, "duration": 312.4,
  "width": 1280, "height": 720, "init": "<base64url>",
  "segments": { "s0": { "at": 0, "bytes": "<base64url>" }, "s1": { "at": 4.004, "bytes": "<base64url>" } } }
```

- A time segment is one fragment of fragmented MP4 (or WebM) that starts at a key frame, 2 to 6 seconds long. `init`
  is the initialization segment a player needs first. An order segment is 1 MiB. No segment is over 2 MiB, so each
  fits in a frame (4 MiB) with room to spare.
- A photo's blocks may be lossy: `webp:<base64url>`, each block encoded on its own, with a block size per image (256
  for photos) so the encoding's overhead stays small. The raster limit is raised for photos; 4096 on the longer side
  is the starting point, to be measured.
- `bytes` is base64url in a path's value, which is how a reader sees it. The node stores raw bytes.

### The node keeps the bytes in tiers
A reader never sees a tier:
- **Hot**: in the node's memory while a reader is subscribed to the record, with the segments ahead of each reader's
  place. Bytes leave memory when no one is reading them.
- **Warm**: Postgres, as raw bytes (`bytea`) keyed by owner and content hash. A copy of a record (a take, a move to an
  org) shares the stored bytes.
- **Cold**: blob storage by hash, for bytes no one has read in a long time. Added when warm storage needs it, not
  before.

### The change log carries hashes, not bytes
A segment, block or `init` value of more than 1 KiB is a **byte value**. The change log, history, undo, instance
layers and sync record a byte value as its path, hash and size; a reader that needs the bytes reads them from the node
by path. A video does not pass through `PART_LOG_LENGTH`, an undo of a painted block restores a hash, and a node
replaying the log replays references. The node keeps bytes while any state, history entry or pending request refers to
their hash, and collects them after the 24-hour grace, as it collects streams now.

### Reading
- **Windows.** A reader asks for a window of an ordered map, a starting key and a count (`segments` from `s40`, 8 of
  them), and receives later appends while it stays subscribed. Seeking is a new window. This is the one new piece of
  the sync protocol.
- **In the browser**, `mediaPlayer` feeds `init` and the window's segments to Media Source Extensions
  (`ManagedMediaSource` on Safari), so the `<video>` or `<audio>` element needs no URL. `image` paints blocks as it
  does now. `model` and `mesh` read a GLB's segments into one buffer for the loader.
- **As a URL.** For a download, a PDF viewer, or anything else that needs a URL, the edge serves a record's path,
  `GET /paths/<owner>/<path>`, joining its segments in order, with byte ranges worked out from the segments' sizes. It
  checks the same grants as any read of that path.

### Writing
- **Upload.** The browser sends a file to its node. The node checks the type by magic number, then remuxes it into
  segments without transcoding: MP4 and MOV with H.264 or HEVC and AAC, WebM with VP9 or AV1 and Opus, MP3, and
  documents and GLB split by size. A file it cannot remux is refused; transcoding is later work. The node writes the
  record as a change through the owner's authority, as any write.
- **Live.** A publisher appends segments as they are made (`MediaRecorder` or WebCodecs in the browser) and sets
  `live`. Viewers subscribed to the window receive the appends. A recording is the same record once `live` turns off:
  nothing is converted. Latency is about one segment; calls that need less (WebRTC) are not this design. `playhead`,
  `viewers`, `markers` and `captions` stay as designed above.
- **Quota.** An owner's quota counts the bytes of their state, 1 GiB as now; a record is at most 100 MiB until live
  recordings need more.

### What it removes
- The stream record (`source: 'sha256:<hex>'`), stream reads by hash, `guardStreamRecords` and `StreamAdmissions`: a
  record can no longer be made up from a hash, since its bytes come with it.
- `<owner>/system/streams`, replaced by the node's references from byte values.
- The relay's `/streams` requests and the dev view's loopback `/streams` route: the view reads state.
- Seeds' `streams/<hash>` folders: a seed's records carry their bytes.
- The upload that writes a stream record: an upload writes segments.

`PgStreamStore`'s chunk table becomes the warm tier, and `/paths` stays as the URL view of a record.

### Stages of the redesign
- R1. Byte values: the log, history and sync by hash; the warm tier; window reads of an ordered map.
- R2. Photos as lossy blocks; the images org on them (`packs.md`).
- R3. Media records: remuxing uploads, `mediaPlayer` on Media Source Extensions, the joined URL; GLB and documents as
  order segments; stream records and their routes removed.
- R4. Live media: appends, `live`, the hot tier's read-ahead.
- R5. The cold tier, when warm storage needs it.

### Rules after the redesign
These replace the first, fourth and sixth rules under "Rules and Constraints" when R3 is built.
- Every byte an app uses is state at a statenet path; how and where a node keeps it is the node's.
- The change log, history, undo and sync carry a byte value's path, hash and size, never its bytes.
- A segment is at most 2 MiB, and the keys of blocks and segments are never integer-like (`s<n>`, `r<n>`, `c<n>`).
- A hash is never an address: bytes are read by the path that holds them, under its grants.
- Uploads are remuxed, not transcoded; a type the node cannot remux is refused.

### As built: R2
Photos are lossy blocks, inside the block value format, so every reader and writer of raster state handles them:
- A block value is `#rrggbbaa`, `deflate:<base64url>` or `webp:<base64url>`, the last a WebP of that block alone. An
  image is lossy when any block is `webp` (`isLossyImage`). A lossy image's default block is 256 (`LOSSY_BLOCK_SIZE`),
  its quality 0.85 (`LOSSY_QUALITY`).
- The limit is 4096 on the longer side for a lossy image (`MAX_LOSSY_RASTER_SIDE`). Past 2048 (`MAX_RASTER_SIDE`) a
  `deflate` block is `SUI-IMAGE-SIZE`: only a lossy image may be that large. A block that encodes no smaller than
  `maxPackedBytes` as WebP, or a platform that does not encode WebP, falls back to `deflate`.
- Core has no picture codec. `BlockCompressor` gains an optional `lossy` codec (`LossyBlockCodec`, encode and
  decode); without one a `webp` block does not decode and lossy blocks are deflated. The browser's `streamCompressor`
  carries `webpCodec`: encode with `OffscreenCanvas.convertToBlob('image/webp')` (or `toBlob`), decode with
  `createImageBitmap` and `getImageData`. A decoded `rgb8` or `gray8` block is made opaque (and grey).
- `decodePicture` makes JPEGs, and any picture larger than 2048, lossy blocks; PNG, GIF and WebP up to 2048 stay
  lossless. `paintField` writes changed blocks back in the image's own codec (`encodeBlocks(..., lossy)`), and a
  whole rewrite of a lossy image stays lossy.
- A raster image is read by its five keys; any other key is metadata beside its blocks (`title`, `alt`, `source`),
  which `paintField` keeps when it writes the image whole.

Measured in headless Chromium on the development desktop (Windows), a JPEG photo of noise and gradients, 256-pixel
blocks at quality 0.85:

| Size | JPEG | State | Encode | Decode |
|---|---|---|---|---|
| 2048 × 1365 | 236 KB | 211 KB | 67 ms | 31 ms |
| 4096 × 2731 | 707 KB | 621 KB | 251 ms | 112 ms |
| 4096 × 4096 | 817 KB | 773 KB | 359 ms | 166 ms |

State is about the size of the JPEG, and a 4096-pixel photo decodes in under 200 ms, so 4096 stays the limit.

Files: stateui-app `src/core/images/{types,read,codec}.ts` (the format, `encodeImage`/`encodeBlocks` with `lossy`),
`src/dom/images/webp.ts` (`webpCodec`), `src/dom/images/{compression,decode}.ts`; stateui-components
`src/shared/raster/sync.ts` and `components/molecules/paint-field/paint-field.controller.ts`. Tests: stateui-app
`src/core/images/lossy.test.ts` (a stand-in codec: fallback, limits, decode checks), `images.test.ts` (metadata beside
the blocks), `src/dom/images/webp.browser.test.ts` (a 4096 × 2304 photo through Chromium), `decode.browser.test.ts`;
stateui-components `src/shared/raster/sync.test.ts` (a lossy image's changed blocks written as `webp`).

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
- Limits: 100 MiB per stream and 1 GiB per owner (owner, 2026-12-01, accepting the recommendation).
- Live media is on hold, including whether live bytes stream from the record's statenet path: "Put this on hold. I want
  to do some testing to see what we can get away with." (owner, 2026-12-01).
- Where stream bytes live (the edge's stream store by owner and hash, beside raster images as state) is on hold: "let's put
  this on hold, finish up everything else, and then do some research" (owner, 2026-12-01). Stored streams stay as built
  until then.
- An image is its metadata plus its bytes in state (owner, 2026-12-08).
- Audio, video and every other byte live in state: how they are stored does not matter, the statenet's speed and
  simplicity do; bytes are streamed from the statenet and live in it while they are being read (owner, 2026-12-08).
  This takes up both holds above.

## Accepted as built
These were built as recommended and accepted as built (owner, 2026-12-01: "Accept all as built"); any can still change.
- **Block size and value.** 64 × 64 pixels; a one-colour block as `#rrggbbaa`, otherwise `deflate:<base64url>` of
  `rgba8` (or `rgb8`, `gray8`) pixels. Recommended: per-block compression keeps diffs local and costs one
  `DecompressionStream` per block, which browsers and Node both have.
- **The raster limit.** At most 2048 pixels on the longer side (1,024 blocks, 16 MiB decoded); larger images are
  stored media. Recommended because the decoded size of a photo is ten times its JPEG.
- **Where an image's namespace sits.** Below its collection, `<owner>/data/<collection>/image/<id>`, with the record's
  field holding the path. Recommended so the collection's grant covers its images and the collection's namespace
  stays small.
- **SVG.** Converted to shapes by a closed converter (shape elements, groups with transforms, fill and stroke; no
  scripts, styles, `foreignObject` or external references); anything else refused. Not kept as an encoded stream.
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
  - SVG `data:` URLs stay allowed in `image.src`, `avatar.src`, `avatarGroup` and `mediaPlayer.poster` until step 6
    (Magnetic's pages use SVG data logos), also after stage 3 gave `image` and `avatar` a `vector` property; raster `data:` URLs are refused, by the shapes' patterns and again at
    runtime for a linked value.
  - `decodePicture` takes PNG, JPEG, GIF and WebP by magic number, reads the size from the header before decoding, and
    refuses files over 64 MiB.
  - `drawImage` takes a raster image in a new property `raster` (usually linked), beside `src`, which is only the
    reference of a png, jpeg, gif or webp file; a `data:` URL in `src` is refused. The SVG renderer shows a raster as a
    PNG `data:` URL it builds, the canvas renderer as an `ImageBitmap`; both decode through a `BlockCompressor` the
    feeder passes (`compressor`, `streamCompressor` in the `drawing` component).
  - No Node compressor: Node has `CompressionStream`, so `streamCompressor` serves both. The agent edge's PNG and JPEG
    decoding is not built.
- **Stage 3 choices made while building it** (stateui-app `src/core/vector/`, `src/core/geometry/`; stateui-components
  `image`, `avatar`, `src/shared/drawing/vectorView.ts`), each open to change:
  - `convertSvg(text, { path })` gives `{ image, errors }`: a vector image `{ viewBox, children }` of the existing shape
    nodes with their prop names, or refusals. It has its own strict XML reader: no DOCTYPE, entities other than the five
    and character references, or processing instructions. Caps: 1 MiB of text, 5,000 elements and output shapes, 32
    levels, 64 attributes on an element, 64 KiB of path data on a path, 10,000 points on a polyline or polygon.
  - Refused (`SUI-IMAGE-SVG-ELEMENT`, `-ATTRIBUTE`): `script`, `foreignObject`, `image`, `a`, `iframe`, `video`,
    `audio`, `tspan`, `textPath`, `switch`, a nested `svg`, any unknown element, any `on*` attribute, and any `href`
    or `url()` that is not a local `#id`. Malformed markup is `SUI-IMAGE-SVG-PARSE`, a cap `SUI-IMAGE-SVG-LIMIT`.
    Messages carry paths and names, never values.
  - `use` of a local id is expanded as a `drawGroup` at the use's `x`/`y`, with cycles refused; a `use` of a
    `symbol` is refused. Recommended over refusing because icon sets use it widely.
  - Gradients, patterns, filters, masks, clip paths, markers, `style` sheets and symbols are dropped with a warning
    (`SUI-IMAGE-SVG-DROPPED`), as are `url(#…)` paints (the fallback colour is used), `fill-rule: evenodd` (shapes
    have no fill rule) and text under a skew. Recommended over refusing so a typical exported SVG converts with flat
    colours; the warnings say what is lost.
  - `currentColor` becomes `{color.text.base}`; `none` becomes `transparent`; every leaf gets an explicit `fill`,
    so a shape never takes the text colour the renderers give a shape without one. `fill-opacity` and
    `stroke-opacity` fold into `#rrggbbaa`; `opacity` goes on the node (a group's on the `drawGroup`).
  - A transform becomes `x`, `y`, `rotate`, `scale` and `origin` where it decomposes; a skew is baked into path
    data, with arcs turned into cubics and the stroke width scaled. A rect with unequal radii is always path data,
    since `rect` has one `radius`. Text keeps its place under a translate and a non-uniform scale (shifted by the
    inverse of the linear part); only text under a skew or a scale of 0 is dropped. A transform that gives
    non-finite numbers is refused (`SUI-IMAGE-SVG-ATTRIBUTE` on `transform`); no NaN path data is written.
  - Work caps against nested `use`: 20,000 visits (an element costs 1 plus 1 per 256 attribute characters, and
    each use counts again) and 2 MiB of path data in all, a point counting as 8; past either the conversion stops
    with `SUI-IMAGE-SVG-LIMIT`. Geometry is read once per element, and a hidden shape is skipped before it is
    read. Element and attribute names are capped at 64 characters.
  - Colours: hex, `rgb()`/`rgba()`, `hsl()`/`hsla()`, the 148 CSS colour names, `none` and `currentColor`, keywords
    in any case. Any other colour is dropped with a warning and the inherited paint is kept; a length in a unit
    other than px (or none) is dropped and its default used. Numbers in `points`, `transform` and `viewBox` are
    read as path data numbers are (`0-1`, `.5.5`). Each drop is reported once per element and attribute.
  - Keys are an element's `id` when it is a valid, unique key, else the element name and a count (`path1`), never
    integer-like.
  - The `vectorImage` shape validator and the `vector` document validator check `image.vector` and
    `avatar.vector`: only the nine vector shape kinds (`path`, `rect`, `circle`, `ellipse`, `line`, `polyline`,
    `polygon`, `drawText`, `drawGroup`), each against its catalog shape, with no `interactive`, `draggable` or
    `animate` (`SUI-IMAGE-VECTOR`). The view (`vectorShapes` of `vectorView.ts`) leaves out other kinds and strips
    those three properties again for a linked value.
  - `drawImage.src` takes only a file reference (an object); a URL of any scheme is refused by its shape.
  - `image` and `avatar` take the vector image in a new property `vector` (usually linked), beside `src`; the runtime
    `vectored` switches the view to a drawing surface fed by the SVG renderer. Order: `raster`, then `vector`, then
    `src`. `fit` maps onto the drawing's fit. `avatarGroup` and `mediaPlayer.poster` do not take it yet.
  - The agent edge's SVG import (an upload converted with `convertSvg`) is not wired.
- **Stage 2 choices made while building it** (statenet `src/streams/`, statenet-pg `PgStreamStore`, stateui-mcp
  `StreamEdge`, `StreamCollection`, `streamGuard`; stateui-app `src/core/streams/`, `src/runtime/streams.ts`), each
  open to change:
  - `/paths` names a view's instance, `/paths/<owner>/instance/<app>[.test]/<steps>`; the steps are the state path's
    keys and array indexes. Only a person's own instance, or the owner's test run (`.test`) for a session that may
    edit the app, is reached with the session; a token covers `$.<owner>.instance.<app>[.test]`. `$.runtime` and `$.server` are never a place. Without a
    session or a token the answer is `401`, before the path is looked at; a token is verified before its owner's
    workspace is looked up. Magnetic's app page and editor carry `data-paths` and `data-grant` for the instance they
    sync with.
  - The edge writes the record as a tool's write to the person's instance (`InstanceViews.write`): through its logic,
    or the shared datasets' gate when no logic runs, not as a change under the person's `write` entry or a request.
    A list at the path gets the record appended, read and written in one synchronous step. Bytes an upload stored are
    removed again when the write is refused, unless a later upload stored them again (`remove(owner, hash,
    storedAt)`). The upload is piped into its parser and cut off after 30 idle seconds; Postgres holds no transaction
    while its bytes arrive (each 1 MiB row is its own statement under a pending key).
  - A client change that brings a stream record the namespace has not held (same source, type and size; in its state
    when it opened or in any change applied since) is rejected (`guardStreamRecords`), in instances and in datasets,
    so a record cannot be made up from a hash and an undo can bring one back. A record the edge wrote in the last 5
    minutes is admitted (`StreamAdmissions`), so the dataset hub can carry it on to a shared dataset; admissions are
    one server's. A tool or server write
    (`ui_state_set`) is not guarded; a forged record there reads `404` when the owner's store lacks the bytes, and
    reads the owner's own bytes otherwise.
  - A read is `404` unless the path holds a stream record of an allowed type whose bytes the store holds. A node
    property the instance does not hold is read from the app's definition (`definitionSteps`), so a record the
    definition carries (the showcase) is readable at its node path.
  - Quota: an upload that makes the owner's store larger than 1 GiB is refused (`413 quota`) and its bytes removed.
  - The collection runs on the owner's node after uploads (2 seconds later, one sweep at a time, and one server at a
    time over a shared store: `exclusive`, an advisory lock in Postgres) and at start; it reads every stored state (the
    file store: every JSON file of the data folder; Postgres: the values of `state_node` and the pending requests of
    `namespace_head`). It removes a stream only when it was not stored again since it was listed, and removes the
    bytes of puts cut short an hour ago (`cleanUp`). Without a list of the states it keeps the references it last
    collected. The index is written to `<owner>/system/streams` under `streams`, entries `s<hash>`; no authority serves
    it.
  - Text is typed by extension among `.txt`, `.md`, `.csv`, `.json`, then checked as UTF-8 without NUL (and JSON
    parsed; JSON with a stream source, a `__proto__`, `constructor` or `prototype` key, an integer-like key or more than
    64 levels is refused). A Word, Excel or PowerPoint file is typed by its body, so one over 16 MiB is refused. CSV becomes `{ columns, records: { r1… } }` with every value a string, at most 10,000 rows.
  - The page reads a stream for a component (`streamRead`) by path and rebuilds the record from the response headers
    (`Content-Type`, `Content-Length`, the hash from the `ETag`, the name from `Content-Disposition`); `duration`,
    `width` and `height` are not sent. The host waits for the sync client to settle (at most 5 s) before an upload, so
    the node the record goes to is there.
  - The statenet view (statenet relay) has no `/paths`: the page sends `GET`/`POST /streams/<steps>` as relay requests,
    which the MCP server maps onto the owner's test run of the page's app. A relay message carries a whole file, so a
    read is at most 32 MiB; every statenet view is the owner's, so none is look-only. A media player needs a URL, which
    the relay cannot give, so the shared server (`stateui-mcp daemon`) answers `GET`/`HEAD /streams/<app>/<steps>` over
    HTTP on its loopback port as `/paths` does (byte ranges, inline, the file policy; `src/config/streamRoute.ts`), the
    view page's Vite server forwards its own `/streams/` there, and the page names `/streams/{app}` in `data-streams`,
    which becomes the view's `data-paths`: the runtime's `streams` URL is then of the page's origin, which the runtime
    policy's `media-src` and `img-src` allow. The route has no grant, like the rest of the loopback dev view. Asked for
    on 2026-12-07: "Yes, fix it here" (that stored sounds play in the preview). Test: `streamRoute.test.ts`.
  - Seeds carry streams in `streams/<hash>`; the showcase seed (`seed/3`) holds `landscape.png` and `box.glb` as
    records with their bytes, and `installStarters` puts them in the new owner's store. stateui-mcp's
    `installSeedOwners` (seed owners in a local data folder) reports a seed owner with streams and leaves it out.
    `statenet seed export --streams-dir` exports the bytes of a seed's records.
  - Moving a Magnetic app to an org copies the `stream` and `stream_chunk` rows its instances and copied parts hold
    into the org's store, in the move's transaction.
  - Not covered: a server write (`ui_state_set`) is not guarded; admissions do not cross servers; relay reads are
    buffered, not streamed.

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
