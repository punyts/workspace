# Magnetic: every page a StateUI app

Status: built, 2026-12-05.

Asked for on 2026-12-05, after the org settings page was fixed by editing its server HTML: "We need to make EVERY app
with stateui and on the statenet." Then, of the twelve pages still written as HTML: "All of them".

## The design
Every page Magnetic shows is an app of the system seed (owner 1, `statenet/seed/1`), made by stateui-mcp's
`scripts/system/<page>.mjs` through the tools as an agent would (`npm run system:build`), and served by the edge with
`appPage` and the data the route gives it. The pages written as HTML strings in statenet's `src/edge/http/` go:

| Page | Path | App |
|---|---|---|
| Your orgs, making one | `/settings/orgs` | `magnetic-orgs` |
| An org: people, apps, policies, domains and sign-in, spend, audit log, export and delete | `/settings/orgs/<id>` | `magnetic-org` |
| A member's state, for support | `/settings/orgs/<id>/apps/<app>/instances/<user>` | `magnetic-support` |
| An invite | `/invites/<token>` | `magnetic-invite` |
| Shared by me | `/settings/shared` | `magnetic-shared` |
| Agent use and payments | `/settings/billing` | `magnetic-billing` |
| Connections | `/settings/connections` | `magnetic-connections` |
| Data | `/settings/data` | `magnetic-data` |
| Requests | `/requests` | `magnetic-requests` |
| The beta link | `/beta/<code>` | `magnetic-beta` |
| Privacy | `/privacy` | `magnetic-privacy` |
| Busy, try again | any page whose instance is on another server for now | `magnetic-busy` |
| Not found, refused or failed | any page a browser opens that answers 404, 401 or 403, or fails | `magnetic-error` |

The way the admin app works ([magnetic-admin.md](magnetic-admin.md)) is the way of each: the route writes the page's
data (`$.data.<page>` and the lists it shows) in the person's language, with the texts the server makes (names,
amounts, dates, refusals) already in it; the app's own words are its locales (en, de, fr, es). A change is a request
effect (`posted`) to the route the HTML form posted to, which answers `{ next }` (where to go, often the same page with
`?done=`) or `{ message }`; the server checks the person's role and refuses as before. A section of a page is a tab,
and each tab has an address the route opens it on.

Asked for on 2026-12-06, of the screen menu the editor's script drew with `createElement`: "Yes, the menu", and of
where its state goes: "Yes, on its nodes". It is the board's dialog `screenMenu`, its fields each a node's own state,
not a field of `$.data`.

Asked for on 2026-12-06, of an address that leads nowhere showing the server's JSON: "Build the error page". An error
of a `GET` a browser opens as a page (`Accept` names `text/html`) on the main origin is `magnetic-error` with the
error's status; a request that asks for JSON still gets JSON.

Asked for on 2026-12-06: "Let's move anything that is app state to the app state". The screens board has no data now:
its view, inset, hand, cards, columns and names are its canvas's and board's own state, as its menu's are.

Asked for on 2026-12-06, of the emails: "Let's translate". The sign-in link and invite emails are not StateUI (a mail
reader runs no app); their words are statenet's `mail/mailTexts.ts` in en, de, fr and es. A sign-in link is in the
language the sign-in page spoke, an invite in the inviter's; Magnetic's own invites to its admins and feedback to the
operator stay English.

What stays HTML: the pages that host apps (`appPage.ts`, the editor and app shell `shell.ts`) and the stylesheet the
host pages use. They are the frame StateUI runs in, not pages of their own.

## Rules and Constraints
- No page of Magnetic is written as HTML in statenet; a new page is an app of the system seed.
- A page's data holds no secret it does not show: a SCIM token or an invite link is shown once, on the answer that made it.
- The routes keep every check: a page's request effect is a request like any other, from a person signed in.
- Request effects send JSON of strings: a list (an org's models) goes as one comma-separated field.

## As built
- stateui-mcp `scripts/system/`: `orgPages.mjs` and `orgTexts.mjs` (the org pages; `magnetic-org` has the screens
  `home` for members and builders, `admin` and `owner`, each section a tab), `billing.mjs`, `connections.mjs`,
  `data.mjs`, `requests.mjs`, `settingsPage.mjs` and `settingsTexts.mjs`, `beta.mjs`, `privacy.mjs`, `busy.mjs` and
  `smallPagesTexts.mjs`. `buildSystemSeed.mjs` makes a page's other screens and their locales. The seed is
  `statenet/seed/1` (`npm run system:build`).
- statenet:
  - `src/edge/orgs/OrgApp.ts` builds the org pages' data. The org page's screen follows the person's role and is sent
    as the document's `start`.
  - `src/edge/settings/SettingsPages.ts` (`SendSeedPage`), `BillingApp.ts`, `ConnectionsApp.ts`, `DataApp.ts`,
    `RequestsApp.ts`, `src/edge/http/busy.ts` and `money.ts`.
  - The routes: `orgSettingsRoutes.ts`, `inviteRoutes.ts`, `grantRoutes.ts`, `billingRoutes.ts`,
    `connectionRoutes.ts`, `dataRoutes.ts`, `requestsRoutes.ts` and `betaRoutes.ts`.
  - `startEdge.ts` has one `sendSeedPage` and lists the pages in `SEEDED_PAGES`.
  - Pages that leave for another site (Stripe's checkout, a connection's sign-in) go through
    `GET /settings/billing/pay` and `/settings/connections/connect`. Both refuse a cross-site request.
- Tests: magnetic's `orgSettings.test.ts`, `scim.test.ts`, `billing.test.ts`, `requests.test.ts`,
  `sharedData.test.ts`, `beta.test.ts` and `admin.test.ts`; statenet's `busy.test.ts`.
- Four StateUI limits had workarounds:
  - A select in a list row whose options link to `$row` draws an extra row.
  - A select in a list row whose options link to `$.data` shows no value. Because of this and the extra row, role,
    group and access changes are forms under their lists.
  - Linking a button's `_title` to a field inside an object stops the mount, so linked titles are top-level fields of
    the row.
  - A list's rows have one fixed height (`theme.recordlist.row`).
- A page navigates only within its own origin.
- The error page: stateui-mcp `scripts/system/error.mjs` (texts in `smallPagesTexts.mjs`), statenet
  `src/edge/http/errorPage.ts`, the option `htmlError` of `startHttpServer` (`src/stateui/infrastructure/http/HttpServer.ts`,
  the main origin only) and `startEdge.ts`; magnetic `sitePages.test.ts`.
- The screen menu: stateui-mcp `scripts/system/editor/screens.mjs` (`menuDialog`, the hearing entries `menu*`), statenet
  `src/edge/screens/ScreensPage.ts`, `src/edge/pages/ownMaps.ts` (`magnetic-screens`) and `src/edge/http/screens.ts`
  (`openMenu`, `onMenu`); e2e `screens.spec.ts`.
- The board's state on its nodes: stateui-mcp `screens.mjs` (`own:` on the canvas and the board, no `data`), statenet
  `ownMaps.ts` and `screens.ts` (every write through `ownWrites`); stateui-mcp `systemSeed.test.ts`, magnetic
  `ScreensPage.test.ts`.
- The emails' languages: statenet `src/edge/mail/mailTexts.ts` and `Mailer.ts` (`language` on `InviteMail` and
  `SignInMail`, `role` the role's name), `orgRoutes.ts` (`mailInvite` takes the inviter's language) and `startEdge.ts`;
  magnetic `mail.test.ts`.

