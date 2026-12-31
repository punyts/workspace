# Magnetic: the company org and invites

Status: built (local); the hosted database is reset with the next deploy. Asked for on 2026-11-23: "Let's have our ai-minion org which is for our internal company. Let's have
a beta test org that we'll use for our beta test. Everyone that uses the beta test url and log in will be added to the
beta test org." Then:

> The beta test will stop inviting users when the org reaches 100 users. Those users will have $5 of AI usage plus
> unlimited manual editing. The beta org will have a budget of $500. The ai-minion org should be an additional $50.
> Our org permissions should set each user as able to view their own apps. User's can make their app "org public" to
> allow others in the org to see their apps. The admin, my user, will have permissions to see all apps. Let's set up a
> workflow we'll use for adding users to an org. The org admin can add users by email, an email is sent inviting the
> person, that takes them to a sign up workflow where they verify their email address, then are added to the org they
> were invited to. For the ai-minion org, I need to be invited when the system first spins up; rodger@ai-minion.com.
> Reset the database.

The owner chose (2026-11-23): an invited person signs in afterwards with an emailed link; the admin is one account,
owner of both orgs; each org's budget is per month; the local database is reset now and the hosted one with the next
deploy. Later the same day:

> Also, magnetic should be in the ai-minion org. That includes the sign in, home and editor. That is all magnetic.
> It's set to public which allows external users to edit it for their local state, edits aren't pushed to the org's
> version.

On 2026-12-05: "change the initial deploy to change the org from ai-minion to geekshake and use rodger@geekshake.com,
margarita@geekshake.com, and joseph@geekshake.com for the initial invites." The company org is `geekshake` on the host,
and its admins are listed in `infra/aws/deploy.mjs` rather than in Parameter Store.

On 2026-12-06: "lets remove margarita and joseph from the invite". The admins are `rodger@geekshake.com` alone.

On 2026-12-20 the beta was removed: "Let's remove the beta stuff all together. We're not ready yet, things have
changed, and we don't want to have to keep track of that." The beta org, its link, its places and the free $5 are
gone; who pays for the agent is [agent-use.md](agent-use.md). Own workspaces are always there (owner, 2026-12-20: "A
person on the statenet has own regardless of what or they are a part of, because even a user is an owner of their own
state."), so the `ownWorkspaces` policy is gone too.

## The company org
- **The company org** (`--internal-org`, `geekshake` on the host, named by the setting `companyOrgName` or its
  slug): the company's own work. People join it only by invite. It holds Magnetic's own pages: the drafts of sign-in,
  the link page, Your apps and the editor are apps in its workspace, which its owners and admins manage and publish
  ([magnetic-editable.md](magnetic-editable.md)). What is published is public: everyone gets a copy of Your apps and the
  editor in their own workspace and may change it there; nothing they change reaches the org's version.
- **It is made when the server starts**, if it is not there, with no members yet and its monthly agent budget
  (`--internal-budget`, $50 on the host). After that its policies are its own: an owner changes them on the org's
  settings page.
- **The admins are invited as owners.** Each address in `EDGE_ADMIN_EMAILS` (`rodger@geekshake.com` on the host, set in
  `infra/aws/deploy.mjs`) gets an invite while it is not a member and has no invite waiting; the invite is from
  Magnetic itself. Accepting it makes the account and makes them owner.

## Apps in an org
- Every person has their own workspace, whatever their orgs; `/new` and a remix make the app there. An org's apps are
  made from the org's settings page, by its builders and above.
- In an org, whoever made an app manages it, and nobody else in the org sees it: the app is **private**. **Org
  public** is the app's "open to the org" switch: every member may then open and use it (`open`, `read`). The org's
  owners and admins see and manage every app (`admins`).
- A turn in an org's app counts against that org's monthly budget; an org without one gives no agent use
  ([agent-use.md](agent-use.md)).

## Adding someone by email
1. An owner or admin of the org enters an email and a role on the org's settings page (as built in P3), and Magnetic
   emails the invite (SES), in the inviter's language. The link is `/invites/<token>`; it works once, for 7 days.
2. Opening the link, signed out or signed in as someone with another email, shows **Join <org>**: the org, the role,
   who invited them, the address the invite was sent to, and a name field (filled when the account exists). The link
   came to that address, so opening it verifies the email.
3. **Join** signs them in as the account of that address, made now if there is none (an `email` identity whose subject
   is the address; an account that already has the address verified gets that identity added), accepts the invite and
   opens the org. Signed in already with the invited address, the page has only Join.

## Signing in with an email link
- The sign-in page's email field (shown when the server can send email, or an org has its own sign-in) signs in by
  email: an address at a domain an org verified and signs in itself goes to that org's provider, as before; any other
  address gets an email with a sign-in link, when an account has that address verified, in the language the sign-in
  page spoke.
- The page then says the same either way: "If an account uses <address>, we sent it a link to sign in. It works once,
  for 10 minutes." So the field tells nobody which addresses have accounts.
- The link is a one-time sign-in link (`device_link`, as for signing in another device): opening it asks to confirm,
  so a mail scanner that opens it signs nobody in.
- At most three links per address in 10 minutes.

## Decisions
- **People make orgs** on Your apps, Orgs; the server makes only the company org.
- **An invite from Magnetic has no inviter** (`org_invite.created_by` is null); the email and the page say "Magnetic".
- **An account is found by its verified address**, never by an unverified one, so a provider that does not check
  email cannot be used to take over an invited account.
- **Joining through an invite replaces the session**: whoever was signed in in that browser is signed out.
- Without `--internal-org` there is no company org.

## Settings
- `EDGE_INTERNAL_ORG` / `--internal-org` (`geekshake`), `EDGE_INTERNAL_BUDGET` / `--internal-budget` (`50`),
  `EDGE_MONTHLY_BUDGET` (`550`), in `infra/aws/host-deploy.sh`.
- `EDGE_ADMIN_EMAILS` comes from `ADMIN_EMAILS` in `infra/aws/deploy.mjs`: `rodger@geekshake.com` (owner, 2026-12-06).
- Sending needs `EDGE_MAIL_FROM` (SES, out of the sandbox to reach any address).

## As built
- `magnetic/migrations/0001_baseline.sql`: `org.created_by` and `org_invite.created_by` may be null (made or
  invited by the server).
- `statenet-pg/src/edge/orgs/ServerOrgs.ts`: `ensureServerOrgs` (before the pages are made) and `inviteServerAdmins` (once
  the server's address is known), both under the advisory lock `server-orgs`. `MAGNETIC` in `Orgs.ts` and
  `Policies.ts` is the server as actor; `Orgs.bySlug`, `Orgs.unasked`, `Orgs.invitation`.
- `statenet-server/src/options.ts` and `src/cli.ts`: `--internal-org`, `--internal-budget`.
- `magnetic/src/server/inviteRoutes.ts` and `inviteData` in `src/edge/orgs/OrgApp.ts` (the `magnetic-invite` app): `/invites/<token>`, signed
  in or not. `Accounts.signInByEmail` and `Accounts.byVerifiedEmail`; `Accounts.signIn` links a provider's first
  sign-in with a verified email to the account that has it verified.
- `magnetic/src/server/startMagnetic.ts`: the email-link branch of `/signin/sso` (`mailSignInLink`, three per address
  in ten minutes per server); org apps the person edits or manages on Your apps, with the org's
  name in the note; `GET /edit/<id>/share` answers `org`, `POST /edit/<id>/share/org` sets org public; the pages
  workspace is the company org's.
- `statenet/src/edge/hardip/mail/serverMail.ts`: `signInLink`. The editor's Share sheet has the org public switch (`orgOpen`,
  `src/editor/EditorApp.ts`, `src/http/shell.ts`).

## Tests
- `src/mail/mail.test.ts`: the sign-in link (same answer for every address, at most three, signs in once); the
  server's orgs made once with their budgets and each admin invited and emailed once, from Magnetic.
- `src/server/orgSettings.test.ts`: the invite page signed in and out; joining with no account makes a verified
  account and a session; an org app on Your apps and org public from Share.
- `src/server/enterprise.test.ts`: `/new` makes the app in the person's own workspace, whatever their orgs.
- `statenet-pg/src/edge/accounts/accounts.test.ts`: one account per verified address.
- `src/server/options.test.ts`; `e2e/signin.spec.ts`, `e2e/errors.spec.ts`.
