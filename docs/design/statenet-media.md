# Media and images

Status: stages 1 (raster images) and 3 (vector images) built (2026-11-29); "Every byte is state" built (2026-12-08):
R1 (byte values), R3 (media records) and R4 (live media) in one piece of work, R2 (photos as lossy blocks) by the
images session; R5 (the cold tier) not built. "A record is the unit of media" proposed (2026-12-09). Step 3 of [statenet-roadmap.md](statenet-roadmap.md). It works out the
files, images and media paragraph of [statenet-patterns.md](statenet-patterns.md) ("The first layer").

Asked for on 2026-11-29, when a `file` key was proposed for the first layer: "Do we need file? Isn't a file just data?"
Then: "An image in byte arrays can be paged and diffed", and of chunked storage: "In many cases we aren't talking about
chunks, but streams. I think what you've added might be beneficial to text, but not images, of other media." Then:
"Yes, record it. But on small images, keeping them as data urls prevents us from diffing." And: "An image is just a
stream of bytes. If an image format supports it, the stream can be rendered as it comes. You can break up the stream of
bytes into rows of data, addressed by a row and col. Then a diff is easy."

## The design

There are no files. What an upload brings in becomes one of four forms, each state at an owner path and written only
through the owner's authority ([statenet-write-token.md](statenet-write-token.md)).

| Form | What it is | Diffs by |
|---|---|---|
| Text and structured data | records, sections, paragraphs | path |
| Raster image | decoded pixels in blocks at `<row>.<col>`, photos in lossy blocks | block |
| Vector image | shapes and path data | shape |
| Media record | metadata, `init` and segments: audio, video, documents, GLB models, live media | segment |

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

**Too large to be state.** There is no such image: a photo is lossy blocks (R2 below), up to 4096 pixels on the longer
side. A picture kept as its encoded file (a PNG for a `drawImage`, a picture a model reads) is a media record of
order segments.

### Vector images are shapes
A vector image is a `drawing` tree of shape nodes (`path`, `rect`, `circle`, `ellipse`, `line`, `polyline`, `polygon`,
`drawText`, `drawGroup`), the same form as `icon` parts, and diffs by shape. SVG is never markup in a page: it is shown
only as an image source, and an SVG upload becomes shapes through a closed converter or is refused.

### Components

| Component | Renders |
|---|---|
| `image`, `avatar`, `lightbox`, `carousel` slides | a raster image path, a vector image, a media record of a picture, or an `https:` URL |
| `paintField` | edits a raster image path by blocks; its value is the path, not a PNG |
| `drawImage` | a raster image path or a media record of a picture, inside a `drawing` |
| `drawing` and its shapes, `icon` | vector images |
| `mediaPlayer` | audio and video records, stored or live, through Media Source Extensions |
| `fileField` | uploads: media records, or raster images when bound to an image model |
| `model`, `mesh` | GLB records, their segments joined |
| `scene3d` recording | publishes a live record of the canvas (R4) |

Text uploads (`.txt`, `.md`, `.csv`, `.json`) are imported as state at the edge (CSV to records, Markdown to
paragraphs, JSON as it is).

## Every byte is state (built, 2026-12-08)
Asked for on 2026-12-08: "an image should be a collection of metadata plus the image bytes in state". Then: "audio and
video should live on state as well. Look, it's all just data, how it's stored doesn't matter, what matters is the speed
and simplicity of the statenet. That doesn't mean we can't stream the bytes from the statenet. Those bytes live in the
statenet when they are actively being read."

It replaced stored streams (a record pointing at a content hash in a separate store, built 2026-11-30) and the live
transport designed beside them. Raster and vector images keep their forms, and photos joined them.

### One form: bytes at paths
Every byte an app uses has a statenet path. Where a node keeps those bytes is the node's concern, not the reader's.
Stored streams, a store as an address, and a separate transport for live media are gone. What remains is state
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
their hash, and collects them after the 24-hour grace.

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

### What it removed
- The stream record (`source: 'sha256:<hex>'`), stream reads by hash, `guardStreamRecords` and `StreamAdmissions`: a
  record cannot be made up from a hash, since a reference the owner's tier does not hold is refused.
- `<owner>/system/streams`: the collection counts references in state, history, logged changes and pending requests.
- The relay's and the dev view's `/streams` routes: both answer `/paths`, which reads state.
- Seeds' `streams/<hash>` folders: a seed's records carry their bytes as text.
- `StreamStore`, `FileStreamStore`, `PgStreamStore`: `ByteStore`, `FileByteStore` and `PgByteStore` keep byte values.

### Stages of the redesign
- R1. Byte values: the log, history and sync by hash; the warm tier; window reads of an ordered map. Built.
- R2. Photos as lossy blocks; the images org on them (`packs.md`). Built.
- R3. Media records: remuxing uploads, `mediaPlayer` on Media Source Extensions, the joined URL; GLB and documents as
  order segments; stream records and their routes removed. Built.
- R4. Live media: appends, `live`, the hot tier's read-ahead. Built.
- R5. The cold tier, when warm storage needs it. Not built.

### Rules after the redesign
They are the first, fourth, fifth, sixth and last rules under "Rules and Constraints" at the end.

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

### As built: R1, byte values
- **The value.** A string over 1 KiB (`BYTE_VALUE_MIN`) at a byte path is a byte value: `init`, `segments.s<n>.bytes`
  or `pixels.r<n>.c<n>` (`isBytePath`), at most 2 MiB (`MAX_BYTE_VALUE`). The authority keeps it as a reference
  `{ "@bytes": <sha256 hex>, size, prefix? }` (`prefix` keeps a block's `webp:` or `deflate:`) in state, the change
  log, history, undo, instance layers and sync. Client changes, server writes and device batches are turned into
  references as they arrive. A client may write a reference only to bytes its namespace already refers to (state, log,
  history, undone changes, pending requests) at a path its grants let it read, at the size held; anything else is
  refused. Bytes never pass between owners by reference: a client sends bytes it holds as text, and an app move copies
  the bytes its state and logged changes refer to. A write that takes a record's segments past 100 MiB
  (`MAX_RECORD_BYTES`) is refused, an append included; bytes held for a refused write or upload are flushed at once.
- **Tiers.** `ByteTier` (state-sync `./authority`) is the hot tier: bytes in memory, oldest read trimmed first past
  256 MiB (`MAX_HOT_BYTES`), bytes not yet flushed never trimmed. Under it a `ByteStore` is the warm tier, by owner and
  hash: `PgByteStore` (statenet-pg, the existing `stream` and `stream_chunk` tables, 1 MiB rows) or `FileByteStore`
  (statenet, `<dir>/<owner>/<hash[0..2]>/<hash>`). The authority flushes the owner's pending bytes before each save, so a saved
  reference always has its bytes. The authorities of a workspace (parts, datasets, instances) share one tier
  (`WorkspaceServices.bytes`); the Postgres store is per workspace (row-level security), so the tier is too.
- **Loading.** On load the authority turns inline byte text in stored state into references: a seed installs its
  records as text, and they become references the first time an authority opens them.
- **Reading.** The client resolves references in `init` and blocks itself (`bytes`, wire code 16). Segments are read
  through windows: `read` (wire code 15) asks for an ordered map's entries from a start key, at most 64
  (`MAX_READ_COUNT`), with their bytes; later appends arrive while the reader stays subscribed; `closeWindow` ends
  it. The authority reads the next window ahead into the hot tier.
- **Collection.** `ByteCollection` (statenet) lists every value that may hold a reference (Postgres: `state_node`,
  the pending requests and history of `namespace_head`, `state_change` values holding `@bytes`; files: every JSON file
  of the data folder) and removes bytes no reference held for 24 hours (`collectBytes`, `BYTES_GRACE_MS`), and puts
  cut short an hour ago. Without a list of the states nothing is removed.
- **Quota.** 1 GiB of byte values per owner (`MAX_OWNER_BYTES`): `hold` refuses past it, and an upload answers `413`.

Files: state-sync `src/Bytes.ts`, `src/authority/ByteTier.ts`, `src/authority/Authority.ts`, `src/Messages.ts`,
`src/Validate.ts`, `src/Wire.ts`, `src/Client.ts`; statenet `src/media/FileByteStore.ts`, `src/media/collection.ts`,
`src/stateui/infrastructure/statenet/ByteCollection.ts`, `src/stateui/config/workspaceServices.ts`; statenet-pg
`src/state/PgByteStore.ts`, `src/edge/apps/AppMoves.ts`; statenet-server `src/storage/workspace/workspaceStorage.ts`.
Tests: state-sync `src/authority/Bytes.test.ts`, `src/Wire.test.ts`; statenet `src/media/media.test.ts`,
`src/stateui/infrastructure/statenet/ByteCollection.test.ts`; statenet-pg `src/state/bytes.test.ts`; statenet-server
`src/storage/workspace/workspaceStorage.test.ts`, `src/orgs/orgs.test.ts` (a moved app's bytes).

### As built: R3, media records
- **The record.** `{ type, codec, size, duration?, width?, height?, init?, segments: { s<n>: { at, bytes } }, live? }`
  (`MediaRecord`, `isMediaRecord`, stateui-app `src/core/media/`). `at` is seconds for time media and a byte offset
  for order media. Other keys (a playhead, markers, a name) may sit beside it. The `media` field validator replaces
  `stream`.
- **Uploads.** `POST /paths/<owner>/<path>` (`MediaEdge.upload`) reads at most 100 MiB (`MAX_MEDIA_BYTES`), checks the
  magic number (`detectMedia`) first, and splits without transcoding (`mediaPartsOf`, `src/core/media/parts.ts`): MP4,
  MOV and M4A with H.264, HEVC or AAC become fragmented MP4 (`remuxMp4`); WebM with VP9, AV1 or Opus is split at
  clusters (`splitWebm`); MP3 at frames (`splitMp3`); PDF, Office files, GLB and pictures into 1 MiB order segments
  (`splitOrder`); anything else is `415`. No segment is over 2 MiB. Text is imported as state as before; a file whose
  magic number names media is never imported as text. The pieces are held in the tier and the record is written
  through the instance's authority; a list at the path gets it appended.
- **`/paths` reads.** `GET /paths/<owner>/<path>` joins `init` and the segments in key order, with one byte range
  (`206`, `416`), the record's type with `nosniff` and the file policy, inline for pictures, audio and video. The
  `ETag` is a tag of the pieces' hashes. A path that holds no media record is `404`. The dev view's shared server and
  the relay answer the same `/paths` (stateui-mcp `src/config/mediaRoute.ts`).
- **In the browser.** The runtime opens windows (`openMediaWindow(path, from, count)`); the page's host fetches the
  window's pieces from `/paths` in one range request and writes each piece's text into the view's state
  (`mediaWindow`, `mediaWindowed`; statenet `src/stateui/browser/mediaWindow.ts`). `mediaPlayer` feeds `init` and a
  window of about four segments to Media Source Extensions (`ManagedMediaSource` where `MediaSource` is missing), and
  falls back to the `/paths` URL. `model` and `mesh` join a GLB's segments into one buffer. `ui_state_get` shows a
  picture's record joined.
- **Seeds.** Byte values stay inline as text in a seed; `statenet seed export --bytes-dir` writes an owner's
  references back as text. The showcase (`statenet/seed/3`) holds `landscape.png` and `box.glb` as records with their
  bytes inline.

Files: stateui-app `src/core/media/` (`record.ts`, `parts.ts`, `detect.ts`, `mp4.ts`, `webm.ts`, `mp3.ts`, `order.ts`),
`src/runtime/media.ts`, `src/runtime/mediaUrl.ts`; stateui-components `src/shared/field/files.ts`,
`src/shared/media/mse.ts`, the `mediaPlayer`, `fileField`, `model` and `mesh` controllers; statenet
`src/stateui/infrastructure/http/MediaEdge.ts`, `HttpServer.ts`, `src/stateui/browser/mediaWindow.ts`, `host.ts`,
`src/seed.ts`; stateui-mcp `src/config/mediaRoute.ts`, the showcase build. Tests: stateui-app
`src/core/media/media.test.ts`, `src/runtime/media.test.ts`; stateui-components `src/shared/media/mse.test.ts`;
statenet `src/stateui/browser/mediaWindow.test.ts`, `src/media/media.test.ts`, `src/seed.test.ts`; stateui-mcp
`src/config/mediaRoute.test.ts`, `test/showcase.test.ts`; statenet-server `src/server/sharing.test.ts`.

### As built: R4, live media
- A publisher writes a record with `live: true` and appends one segment at a time (`publishLive(writer, path, stream)`,
  `@punyts/stateui-app/live`): `MediaRecorder` makes WebM every second (`LIVE_TIMESLICE_MS`), `WebmSplitter` cuts it
  into the header (`init`) and clusters, and each cluster is one `segments.s<n>` write. Stopping sets `live` off; the
  recording is the same record. `scene3d`'s recording publishes this way.
- Viewers subscribed to the window receive the appends. `mediaPlayer` follows `live` with a window that ends at the
  newest segment (`planWindow`), and drops what is more than 10 seconds behind.
- The authority reads the next window ahead into the hot tier for each reader.

Files: stateui-app `src/dom/media/live.ts`, `src/core/media/webm.ts`; stateui-components
`src/shared/scene3d/recording.ts`, `src/shared/media/mse.ts`. Tests: stateui-app `src/dom/media/live.test.ts`;
stateui-components `src/shared/media/mse.test.ts`.

### Defaults chosen while building R1, R3 and R4
Each open to change.
- A reference carries its size and, for a block, its codec prefix, so a reader can size a window and decode without
  the bytes.
- One tier per workspace, shared by its authorities; the hot tier holds 256 MiB.
- The collection's grace is kept in memory, not in an index namespace: a restart restarts the 24 hours. History and
  logged changes are scanned for references, so undo keeps its bytes.
- Seeds keep byte values as text, so a seed folder stays readable and diffs; the authority turns them into references.
- `/paths` is `private, no-cache` instead of immutable, since a live record grows.
- A window is at most 64 entries; the player keeps about four segments in its window.
- The runtime's core package carries only the record helpers: the upload parsers stay on the node, and the live
  publisher (`@punyts/stateui-app/live`) goes with `scene3d` in the graphics package, so `core` stays under its gzip
  gate.
- Not covered: relay reads in the statenet view fetch the whole record and cut the window out of it (the relay passes
  no `Range`); bytes held for a client change that its guards or logic refuse stay pending until the next flush; a client copying a media record between owners must read its segments first, since an unread segment is still a reference; the generic
  `Statenet` authority, person settings and meetings keep byte values inline (no tier).

## A record is the unit of media (proposed, 2026-12-09)

Asked for on 2026-12-09: "I'm thinking that we need to put some rules around bytes for media. Something like a video,
audio, images, etc. are addressed at the root of the object. Something like `<owner>.data.courses.week1.video1` would be
used to grant access, transferring full data and other operations."

Today bytes are checked one reference at a time: any path ending in `init`, `segments.s<n>.bytes` or
`pixels.r<n>.c<n>` is a byte path wherever it sits, a grant may end inside a record, and a client copying a record
to another owner must first read every segment, because a segment it has not read is still a reference. This proposal
makes the media record the unit. One address names the whole record, and every operation on media acts at that
root.

### What a record is
A record is an object that holds `type` and one of `segments`, `init` or `pixels`. Its closed keys are `type`,
`codec`, `size`, `duration`, `width`, `height`, `hash`, `init`, `segments` and `pixels`; any other key is metadata (a
name, alt text, tags). Records do not nest, and a byte value outside a record is refused.

```jsonc
// <owner>.data.courses.week1
{
  "title": "Week 1",
  "video1": {                        // the record root: the one address
    "type": "video/mp4",
    "codec": "avc1.64001f,mp4a.40.2",
    "size": 48203112,
    "duration": 612.4,
    "width": 1920, "height": 1080,
    "hash": "9f2c…e1",               // the hash over init and segment hashes: the record's identity
    "name": "Intro lecture",         // metadata
    "init": { "@bytes": "a41b…", "size": 1180 },
    "segments": {
      "s0": { "at": 0,   "bytes": { "@bytes": "77d0…", "size": 1998102 } },
      "s1": { "at": 4.0, "bytes": { "@bytes": "c3e9…", "size": 2011840 } }
    }
  },
  "notes": "Read chapter 2 first"
}
```

Audio, images and models take the same shape: audio and models use `segments`, images use `pixels`
(`"cover": { "type": "image/webp", "width": 1024, "height": 768, "hash": "…", "pixels": { "r0": { "c0": … } }, "alt":
"Classroom" }`).

`<owner>.data.courses.week1.video1` is how people write the address. Grants and copies store the statenet form: the
owner, the namespace and the `# Media and images

Status: stages 1 (raster images) and 3 (vector images) built (2026-11-29); "Every byte is state" built (2026-12-08):
R1 (byte values), R3 (media records) and R4 (live media) in one piece of work, R2 (photos as lossy blocks) by the
images session; R5 (the cold tier) not built. Step 3 of [statenet-roadmap.md](statenet-roadmap.md). It works out the
files, images and media paragraph of [statenet-patterns.md](statenet-patterns.md) ("The first layer").

Asked for on 2026-11-29, when a `file` key was proposed for the first layer: "Do we need file? Isn't a file just data?"
Then: "An image in byte arrays can be paged and diffed", and of chunked storage: "In many cases we aren't talking about
chunks, but streams. I think what you've added might be beneficial to text, but not images, of other media." Then:
"Yes, record it. But on small images, keeping them as data urls prevents us from diffing." And: "An image is just a
stream of bytes. If an image format supports it, the stream can be rendered as it comes. You can break up the stream of
bytes into rows of data, addressed by a row and col. Then a diff is easy."

## The design

There are no files. What an upload brings in becomes one of four forms, each state at an owner path and written only
through the owner's authority ([statenet-write-token.md](statenet-write-token.md)).

| Form | What it is | Diffs by |
|---|---|---|
| Text and structured data | records, sections, paragraphs | path |
| Raster image | decoded pixels in blocks at `<row>.<col>`, photos in lossy blocks | block |
| Vector image | shapes and path data | shape |
| Media record | metadata, `init` and segments: audio, video, documents, GLB models, live media | segment |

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

**Too large to be state.** There is no such image: a photo is lossy blocks (R2 below), up to 4096 pixels on the longer
side. A picture kept as its encoded file (a PNG for a `drawImage`, a picture a model reads) is a media record of
order segments.

### Vector images are shapes
A vector image is a `drawing` tree of shape nodes (`path`, `rect`, `circle`, `ellipse`, `line`, `polyline`, `polygon`,
`drawText`, `drawGroup`), the same form as `icon` parts, and diffs by shape. SVG is never markup in a page: it is shown
only as an image source, and an SVG upload becomes shapes through a closed converter or is refused.

### Components

| Component | Renders |
|---|---|
| `image`, `avatar`, `lightbox`, `carousel` slides | a raster image path, a vector image, a media record of a picture, or an `https:` URL |
| `paintField` | edits a raster image path by blocks; its value is the path, not a PNG |
| `drawImage` | a raster image path or a media record of a picture, inside a `drawing` |
| `drawing` and its shapes, `icon` | vector images |
| `mediaPlayer` | audio and video records, stored or live, through Media Source Extensions |
| `fileField` | uploads: media records, or raster images when bound to an image model |
| `model`, `mesh` | GLB records, their segments joined |
| `scene3d` recording | publishes a live record of the canvas (R4) |

Text uploads (`.txt`, `.md`, `.csv`, `.json`) are imported as state at the edge (CSV to records, Markdown to
paragraphs, JSON as it is).

## Every byte is state (built, 2026-12-08)
Asked for on 2026-12-08: "an image should be a collection of metadata plus the image bytes in state". Then: "audio and
video should live on state as well. Look, it's all just data, how it's stored doesn't matter, what matters is the speed
and simplicity of the statenet. That doesn't mean we can't stream the bytes from the statenet. Those bytes live in the
statenet when they are actively being read."

It replaced stored streams (a record pointing at a content hash in a separate store, built 2026-11-30) and the live
transport designed beside them. Raster and vector images keep their forms, and photos joined them.

### One form: bytes at paths
Every byte an app uses has a statenet path. Where a node keeps those bytes is the node's concern, not the reader's.
Stored streams, a store as an address, and a separate transport for live media are gone. What remains is state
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
their hash, and collects them after the 24-hour grace.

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

### What it removed
- The stream record (`source: 'sha256:<hex>'`), stream reads by hash, `guardStreamRecords` and `StreamAdmissions`: a
  record cannot be made up from a hash, since a reference the owner's tier does not hold is refused.
- `<owner>/system/streams`: the collection counts references in state, history, logged changes and pending requests.
- The relay's and the dev view's `/streams` routes: both answer `/paths`, which reads state.
- Seeds' `streams/<hash>` folders: a seed's records carry their bytes as text.
- `StreamStore`, `FileStreamStore`, `PgStreamStore`: `ByteStore`, `FileByteStore` and `PgByteStore` keep byte values.

### Stages of the redesign
- R1. Byte values: the log, history and sync by hash; the warm tier; window reads of an ordered map. Built.
- R2. Photos as lossy blocks; the images org on them (`packs.md`). Built.
- R3. Media records: remuxing uploads, `mediaPlayer` on Media Source Extensions, the joined URL; GLB and documents as
  order segments; stream records and their routes removed. Built.
- R4. Live media: appends, `live`, the hot tier's read-ahead. Built.
- R5. The cold tier, when warm storage needs it. Not built.

### Rules after the redesign
They are the first, fourth, fifth, sixth and last rules under "Rules and Constraints" at the end.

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

### As built: R1, byte values
- **The value.** A string over 1 KiB (`BYTE_VALUE_MIN`) at a byte path is a byte value: `init`, `segments.s<n>.bytes`
  or `pixels.r<n>.c<n>` (`isBytePath`), at most 2 MiB (`MAX_BYTE_VALUE`). The authority keeps it as a reference
  `{ "@bytes": <sha256 hex>, size, prefix? }` (`prefix` keeps a block's `webp:` or `deflate:`) in state, the change
  log, history, undo, instance layers and sync. Client changes, server writes and device batches are turned into
  references as they arrive. A client may write a reference only to bytes its namespace already refers to (state, log,
  history, undone changes, pending requests) at a path its grants let it read, at the size held; anything else is
  refused. Bytes never pass between owners by reference: a client sends bytes it holds as text, and an app move copies
  the bytes its state and logged changes refer to. A write that takes a record's segments past 100 MiB
  (`MAX_RECORD_BYTES`) is refused, an append included; bytes held for a refused write or upload are flushed at once.
- **Tiers.** `ByteTier` (state-sync `./authority`) is the hot tier: bytes in memory, oldest read trimmed first past
  256 MiB (`MAX_HOT_BYTES`), bytes not yet flushed never trimmed. Under it a `ByteStore` is the warm tier, by owner and
  hash: `PgByteStore` (statenet-pg, the existing `stream` and `stream_chunk` tables, 1 MiB rows) or `FileByteStore`
  (statenet, `<dir>/<owner>/<hash[0..2]>/<hash>`). The authority flushes the owner's pending bytes before each save, so a saved
  reference always has its bytes. The authorities of a workspace (parts, datasets, instances) share one tier
  (`WorkspaceServices.bytes`); the Postgres store is per workspace (row-level security), so the tier is too.
- **Loading.** On load the authority turns inline byte text in stored state into references: a seed installs its
  records as text, and they become references the first time an authority opens them.
- **Reading.** The client resolves references in `init` and blocks itself (`bytes`, wire code 16). Segments are read
  through windows: `read` (wire code 15) asks for an ordered map's entries from a start key, at most 64
  (`MAX_READ_COUNT`), with their bytes; later appends arrive while the reader stays subscribed; `closeWindow` ends
  it. The authority reads the next window ahead into the hot tier.
- **Collection.** `ByteCollection` (statenet) lists every value that may hold a reference (Postgres: `state_node`,
  the pending requests and history of `namespace_head`, `state_change` values holding `@bytes`; files: every JSON file
  of the data folder) and removes bytes no reference held for 24 hours (`collectBytes`, `BYTES_GRACE_MS`), and puts
  cut short an hour ago. Without a list of the states nothing is removed.
- **Quota.** 1 GiB of byte values per owner (`MAX_OWNER_BYTES`): `hold` refuses past it, and an upload answers `413`.

Files: state-sync `src/Bytes.ts`, `src/authority/ByteTier.ts`, `src/authority/Authority.ts`, `src/Messages.ts`,
`src/Validate.ts`, `src/Wire.ts`, `src/Client.ts`; statenet `src/media/FileByteStore.ts`, `src/media/collection.ts`,
`src/stateui/infrastructure/statenet/ByteCollection.ts`, `src/stateui/config/workspaceServices.ts`; statenet-pg
`src/state/PgByteStore.ts`, `src/edge/apps/AppMoves.ts`; statenet-server `src/storage/workspace/workspaceStorage.ts`.
Tests: state-sync `src/authority/Bytes.test.ts`, `src/Wire.test.ts`; statenet `src/media/media.test.ts`,
`src/stateui/infrastructure/statenet/ByteCollection.test.ts`; statenet-pg `src/state/bytes.test.ts`; statenet-server
`src/storage/workspace/workspaceStorage.test.ts`, `src/orgs/orgs.test.ts` (a moved app's bytes).

### As built: R3, media records
- **The record.** `{ type, codec, size, duration?, width?, height?, init?, segments: { s<n>: { at, bytes } }, live? }`
  (`MediaRecord`, `isMediaRecord`, stateui-app `src/core/media/`). `at` is seconds for time media and a byte offset
  for order media. Other keys (a playhead, markers, a name) may sit beside it. The `media` field validator replaces
  `stream`.
- **Uploads.** `POST /paths/<owner>/<path>` (`MediaEdge.upload`) reads at most 100 MiB (`MAX_MEDIA_BYTES`), checks the
  magic number (`detectMedia`) first, and splits without transcoding (`mediaPartsOf`, `src/core/media/parts.ts`): MP4,
  MOV and M4A with H.264, HEVC or AAC become fragmented MP4 (`remuxMp4`); WebM with VP9, AV1 or Opus is split at
  clusters (`splitWebm`); MP3 at frames (`splitMp3`); PDF, Office files, GLB and pictures into 1 MiB order segments
  (`splitOrder`); anything else is `415`. No segment is over 2 MiB. Text is imported as state as before; a file whose
  magic number names media is never imported as text. The pieces are held in the tier and the record is written
  through the instance's authority; a list at the path gets it appended.
- **`/paths` reads.** `GET /paths/<owner>/<path>` joins `init` and the segments in key order, with one byte range
  (`206`, `416`), the record's type with `nosniff` and the file policy, inline for pictures, audio and video. The
  `ETag` is a tag of the pieces' hashes. A path that holds no media record is `404`. The dev view's shared server and
  the relay answer the same `/paths` (stateui-mcp `src/config/mediaRoute.ts`).
- **In the browser.** The runtime opens windows (`openMediaWindow(path, from, count)`); the page's host fetches the
  window's pieces from `/paths` in one range request and writes each piece's text into the view's state
  (`mediaWindow`, `mediaWindowed`; statenet `src/stateui/browser/mediaWindow.ts`). `mediaPlayer` feeds `init` and a
  window of about four segments to Media Source Extensions (`ManagedMediaSource` where `MediaSource` is missing), and
  falls back to the `/paths` URL. `model` and `mesh` join a GLB's segments into one buffer. `ui_state_get` shows a
  picture's record joined.
- **Seeds.** Byte values stay inline as text in a seed; `statenet seed export --bytes-dir` writes an owner's
  references back as text. The showcase (`statenet/seed/3`) holds `landscape.png` and `box.glb` as records with their
  bytes inline.

Files: stateui-app `src/core/media/` (`record.ts`, `parts.ts`, `detect.ts`, `mp4.ts`, `webm.ts`, `mp3.ts`, `order.ts`),
`src/runtime/media.ts`, `src/runtime/mediaUrl.ts`; stateui-components `src/shared/field/files.ts`,
`src/shared/media/mse.ts`, the `mediaPlayer`, `fileField`, `model` and `mesh` controllers; statenet
`src/stateui/infrastructure/http/MediaEdge.ts`, `HttpServer.ts`, `src/stateui/browser/mediaWindow.ts`, `host.ts`,
`src/seed.ts`; stateui-mcp `src/config/mediaRoute.ts`, the showcase build. Tests: stateui-app
`src/core/media/media.test.ts`, `src/runtime/media.test.ts`; stateui-components `src/shared/media/mse.test.ts`;
statenet `src/stateui/browser/mediaWindow.test.ts`, `src/media/media.test.ts`, `src/seed.test.ts`; stateui-mcp
`src/config/mediaRoute.test.ts`, `test/showcase.test.ts`; statenet-server `src/server/sharing.test.ts`.

### As built: R4, live media
- A publisher writes a record with `live: true` and appends one segment at a time (`publishLive(writer, path, stream)`,
  `@punyts/stateui-app/live`): `MediaRecorder` makes WebM every second (`LIVE_TIMESLICE_MS`), `WebmSplitter` cuts it
  into the header (`init`) and clusters, and each cluster is one `segments.s<n>` write. Stopping sets `live` off; the
  recording is the same record. `scene3d`'s recording publishes this way.
- Viewers subscribed to the window receive the appends. `mediaPlayer` follows `live` with a window that ends at the
  newest segment (`planWindow`), and drops what is more than 10 seconds behind.
- The authority reads the next window ahead into the hot tier for each reader.

Files: stateui-app `src/dom/media/live.ts`, `src/core/media/webm.ts`; stateui-components
`src/shared/scene3d/recording.ts`, `src/shared/media/mse.ts`. Tests: stateui-app `src/dom/media/live.test.ts`;
stateui-components `src/shared/media/mse.test.ts`.

### Defaults chosen while building R1, R3 and R4
Each open to change.
- A reference carries its size and, for a block, its codec prefix, so a reader can size a window and decode without
  the bytes.
- One tier per workspace, shared by its authorities; the hot tier holds 256 MiB.
- The collection's grace is kept in memory, not in an index namespace: a restart restarts the 24 hours. History and
  logged changes are scanned for references, so undo keeps its bytes.
- Seeds keep byte values as text, so a seed folder stays readable and diffs; the authority turns them into references.
- `/paths` is `private, no-cache` instead of immutable, since a live record grows.
- A window is at most 64 entries; the player keeps about four segments in its window.
- The runtime's core package carries only the record helpers: the upload parsers stay on the node, and the live
  publisher (`@punyts/stateui-app/live`) goes with `scene3d` in the graphics package, so `core` stays under its gzip
  gate.
- Not covered: relay reads in the statenet view fetch the whole record and cut the window out of it (the relay passes
  no `Range`); bytes held for a client change that its guards or logic refuse stay pending until the next flush; a client copying a media record between owners must read its segments first, since an unread segment is still a reference; the generic
  `Statenet` authority, person settings and meetings keep byte values inline (no tier).
 path.

### Grants cover a whole record
A grant at or above a record root covers the whole record. A grant that ends inside one is refused when it is written.

| Grant path | |
|---|---|
| `data.courses` | covers every record below it |
| `data.courses.week1.video1` | the whole video |
| `data.courses.week1.video1.segments` | refused: ends inside a record |
| `data.courses.week1.video1.name` | refused: metadata goes with its record |

A read then needs one access check per record, not one per segment, and no reader ever holds part of a record.

### Operations act at the root
- **Read**: a reader asks for the record and gets all of it. A window (`from`, `count`) or an HTTP byte range is a way of
  reading the record, not a separate address. `GET /paths/<owner>/data/courses/week1/video1` serves the whole file
  with ranges.
- **Copy and move**: one operation names a source and a target record. It needs read at the source and write at the
  target, and the server copies the bytes, across owners included. This replaces client-sent segment references, the
  app move's byte copy and the take of an images-org part.
  `{ "type": "copy", "from": "<owner A>.data.courses.week1.video1", "to": "<owner B>.data.library.lectures.intro" }`
- **Writes inside a record**:
  - Only three kinds are allowed: append a segment (live media), repaint a block (images) and set a metadata key.
  - Any other change replaces the whole record.
  - An append is checked against the record's 100 MiB limit.
- **Instances**: a persona's instance replaces a record whole and never merges its segments into the definition's
  record.
- **Limits and cleanup**: the size limit, quota and collection count records. The record hash lets copies of the
  same media share their bytes and be checked in one step.

### What it changes in the code
- state-sync's grant check gets a record-boundary rule, and the authority recognises record roots; byte paths are
  byte paths only inside a record.
- The sync protocol gains `copy`. Client-sent references are kept only for writes inside one record (a repaint that
  restores a block, an undo), and are checked against that record.
- `paintField`, live appends and `MediaEdge` uploads write through the record rules; the record `hash` is set when a
  record is written whole and updated on each append or repaint.
- No migrations: nothing has users.

### For the owner
- Whether metadata keys may be granted on their own (default: no, a record is granted whole).
- Whether `copy` keeps the source's metadata (default: yes) and whether a copy across owners must take the pack's
  terms (default: yes, once sold and leased packs exist).

## Stages
1. Raster images: the image model and block codec in stateui-app `/core` (DOM-free), row-ordered sends in statenet,
   `image`, `drawImage` and `paintField` on raster paths, browser and agent decoding; `data:` URLs removed.
2. Stored streams: built 2026-11-30, replaced by media records (R3).
3. Vector images: the SVG converter to shapes; `drawing` accepted wherever an image source is.
4. Live media: built as R4.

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
  this on hold, finish up everything else, and then do some research" (owner, 2026-12-01).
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

## Rules and Constraints
- Every byte an app uses is state at a statenet path; how and where a node keeps it is the node's.
- The change log, history, undo and sync carry a byte value's path, hash and size, never its bytes.
- A block's compression never spans blocks; an edit changes only the blocks it touches.
- A segment is at most 2 MiB; block, segment and record keys are never integer-like (`r0`, `c0`, `s0`, `m<id>`).
- A hash is never an address: bytes are read by the path that holds them, under its grants.
- (Proposed) A media record is addressed, granted, read and copied at its root; no grant ends inside a record.
- Uploads are committed by a write through the owner's authority, remuxed, never transcoded; a type the node cannot
  remux is refused.
- Only the owner's node removes stored bytes, after the grace, when no state, history, logged change or pending request
  refers to them.
- Types are checked by magic number, never by the claimed type; HTML, XML and SVG markup are never served as documents.
- stateui writes pixels with `putImageData` and never reads layout; the block codec and the media record helpers in
  stateui-app `/core` stay free of DOM and Node code.
- Never log byte values, block values, file names or hashes tied to a person.
