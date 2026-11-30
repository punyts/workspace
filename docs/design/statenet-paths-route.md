# Bytes by statenet path: the `/paths` route

Status: designed 2026-11-22; files built 2026-11-22 and rebuilt as stored media (streams) 2026-11-30, tiles not yet. The route is built on the tower (the owner's other machine, where statenet networking is
built), not in this workspace. The clients are built here: `map` takes a `tiles` template that is a path of the app's
own origin, `mediaPlayer` takes a `src` of the app's own origin, and uploads accept audio and video
([stateui-component-gaps.md](stateui-component-gaps.md), C7).

Asked on 2026-11-22, about where a map's tiles come from: "Is there a way we can use the same statenet path pattern?"
The owner then chose "Design here, route on tower", a tile provider that is "Configurable, decide later", and for
uploads "Audio and short video, 10 MiB".

## The design

Bytes that browsers cache (map tiles, uploaded files, recorded media) have statenet paths like any state, and are read
over HTTP on our own origin at `/paths/<the path, its segments joined by slashes>`. The state transport never carries
them ([statenet-direction.md](statenet-direction.md), "Not on this transport").

| Bytes | Statenet path | URL |
|-------|---------------|-----|
| A map tile | `[business].data.maps.<map>.tiles.<z>.<x>.<y>` | `/paths/<business>/data/maps/<map>/tiles/<z>/<x>/<y>` |
| A stored file | `[owner].instance.<app>.<state path>` | `/paths/<owner>/instance/<app>/<steps of the state path>` |

A document names the URL: a `map`'s `tiles` is `/paths/<business>/data/maps/city/tiles/{z}/{x}/{y}`, and a
`mediaPlayer`'s `src` is a file's path. The browser contacts only our origin.

### Path patterns pick the source and the permission

The route uses the same matcher as the four path-pattern tables of the direction (permissions, versioning, relays,
logic), with one more table: **sources**, from a path pattern to where the bytes come from.

| Pattern | Source |
|---------|--------|
| `*.data.maps.*.tiles.*.*.*` | The tile provider: our server fetches the tile and caches it |
| `*.instance.*.…` | The stream record at that path of the instance, read from the owner's stream store |

Read permission is the permissions table's answer for the same path. A business can make a map's tiles readable by
everyone; a persona's files are readable by those the owner grants. A path no source matches is `404`, and a path the
reader may not read is `404` too, so the route does not reveal which paths exist.

### The reader

A page of our origin sends its session cookie. The runtime frame is sandboxed with an opaque origin, so its image and
media requests carry no cookie. A view therefore gets a **read grant** with its document: a token the server signs for
the path patterns that view may read, valid for minutes and renewed with the view's session. The frame appends it to a
`/paths` URL as `?g=<grant>`. The server checks the signature, the expiry and that the path matches a granted pattern.
Paths that everyone may read need no grant. Query strings of `/paths` are not logged.

### The tile provider

The provider is MapTiler (owner, 2026-11-22), configured rather than written into code: an XYZ URL template with
`{z}`, `{x}`, `{y}` and `{key}`, and the key. MapTiler's raster tiles of 256 pixels match `map`'s tile size:

```
MAP_TILES_URL=https://api.maptiler.com/maps/streets-v2/256/{z}/{x}/{y}.png?key={key}
```

Another MapTiler map id (or another provider) is a change of configuration only. Locally the template and key are
`MAP_TILES_URL` and `MAP_TILES_KEY` in `.env`; hosted they are the SSM parameters `/magnetic/map-tiles-url` and
`/magnetic/map-tiles-key` (us-east-1), which the owner sets. Without them the tile source answers `404` and a map shows
its background. The provider's terms decide caching and attribution; the attribution is the map's `_attribution`
(MapTiler's and OpenStreetMap's contributors'). OpenStreetMap's public tile servers forbid proxied use and are not an
option.

The server fetches a tile once and keeps it in a disk cache with a size cap, least recently used out. Concurrent misses
for one tile share one upstream fetch. Zooms outside the provider's range and coordinates outside `0 .. 2^z - 1` are
refused before any fetch.

### Files

Stored media are streams ([statenet-media.md](statenet-media.md)): a file is a stream record
(`{ type, size, source: 'sha256:<hex>', name }`) at a state path of a view's instance, and its bytes are in the owner's
stream store. `/paths/<owner>/instance/<app>[.test]/<steps>` reads the bytes of the record at that path (`GET`,
`HEAD`) and uploads to it (`POST`); a hash alone reads nothing.

**Who may read and upload.** With a session cookie: the instance the session's views sync with, the person's own, or
the owner's test run (`.test`) for a session that may edit the app. Anything else is `404`, and a request with no
session is `401` before its path is looked at. A view that may only look is refused an upload (`403`).

**The read token.** The runtime frame's requests carry no cookie, so the page carries a token (`data-grant`): a grant
token as relays check them, signed with the owner's key, for `read` of one view's instance, 15 minutes long, naming the
reader and the permission entry they hold the app by. The view's socket sends a new one every 10 minutes. The token is
checked before its owner's workspace is looked up. Only the query's `g` is read; any other query answers `400`.

**The response.** `200` with the record's type, `nosniff` and `FILE_CSP`; `inline` for pictures, audio and video and
an attachment otherwise; one byte range (`206`, `416`); `Cache-Control: private, max-age=31536000, immutable` and the
hash as the `ETag` (`304`). The bytes are piped from the store, so a reader that goes away ends the read.

**The frame's policy.** `runtimeCsp` and `APP_PAGE_CSP` allow `img-src` and `media-src` of the main origin, so a
`/paths` URL loads over `http://localhost` in development.

### Responses

- Files: as above. A stream is named by its hash, so the answer is `Cache-Control: private, max-age=31536000, immutable`.
- Tiles: `image/png` or `image/jpeg` as the provider sends them, `Cache-Control: public, max-age=86400`.
- A versioned path (`…@2.3.0+2`) never changes and is `immutable`.

## Rules and Constraints

- Cacheable bytes go over HTTP from our own origin, never over the state transport.
- The browser contacts our origin only. A provider sees our server, never a user's address.
- The provider key is never in a document, a response, a URL the browser sees or a log line; the upstream URL is not
  logged.
- Every segment is checked before it reaches a file system path or an upstream URL: an owner number, an app id
  and state path steps of letters, digits, `_` and `-`, integers for `z`, `x` and `y`. A file name is never part of a path.
- A grant reaches one view's instance for at most 15 minutes, and only a view whose session is live receives a new one.
- A grant, a key, a hash and a file's bytes are never logged; an upload is reported with the app, type, size and outcome.
- One path pattern matcher serves sources and permissions, the same one the direction names.
- The runtime frame's policy allows `img-src` and `media-src` of the app's origin for `/paths`; nothing else of the
  network opens.

## Decisions

- Bytes are addressed by their statenet path, not by a route per kind (`/tiles`, `/files`) (owner, 2026-11-22).
- The route is built on the tower; this workspace builds its clients (owner, 2026-11-22).
- The tile provider is configuration: a URL template and a key in env or SSM (owner, 2026-11-22). The provider is
  MapTiler (owner, 2026-11-22: "Let's go with MapTiler"). That its terms allow the server's proxy and disk cache is to
  be confirmed before the route is built.
- The frame reads with a short-lived signed grant in the query, because its sandboxed requests carry no cookie.
- Files are built first; tiles wait for MapTiler's terms (owner, 2026-11-22: "Yes, files first").
- Whoever may open an app reads the stream records of the instance they sync with, until the permissions table exists.
- A grant covers one view's instance for 15 minutes, renewed every 10 through the view's socket.
- `/paths` reads and uploads stored files; there is no route per file.

## As built

Stored media, 2026-11-30 (stage 2 of [statenet-media.md](statenet-media.md)), which replaced the files of 2026-11-22.
Tiles are not built; their client, `map`, is listed in [stateui-component-gaps.md](stateui-component-gaps.md), C7.

- **stateui-mcp**: `pathsRoute`, `uploadRoute` and `placeOf` in `src/infrastructure/http/HttpServer.ts` (options
  `ownerTenant` and `grantKeys`); `StreamEdge` (`src/infrastructure/http/StreamEdge.ts`); the tokens in
  `src/infrastructure/http/PathTokens.ts`; `Range` in `src/infrastructure/http/byteRange.ts`; the `grant` view message,
  `data-paths` and `data-grant` (`src/infrastructure/http/pages.ts`), kept by the host (`src/browser/host.ts`); the
  policies in `src/infrastructure/http/security.ts`. The statenet views relay stream reads and uploads
  (`StatenetViews`), which are not HTTP. Tests: `test/http.test.ts` ("POST /paths/<owner>/instance/<app>/<steps>",
  "GET /paths/<owner>/instance/<app>/<steps>"), `src/infrastructure/http/PathTokens.test.ts`,
  `src/infrastructure/http/byteRange.test.ts`, `src/infrastructure/http/security.test.ts`.
- **Magnetic**: `startHttpServer` gets `ownerTenant` (the workspace of an owner number) and `grantKeys`
  (`pathTokenKeys`); the app page and the editor carry `data-paths` and `data-grant` (`appShellPage`,
  `src/server/startMagnetic.ts`, `src/http/shell.ts`). Tests: `src/server/sharing.test.ts`.
- **stateui-app** and **stateui-components**: `src/runtime/fileUrl.ts` (the `fileUrl` hook over `/paths`), and
  `storedFileUrl` (`src/shared/field/files.ts`) with `mediaPlayer`'s `file`. Tests: `src/runtime/fileUrl.browser.test.ts`,
  `test/molecules/media-player.browser.test.ts`.
