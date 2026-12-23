# Agent use: who pays for a turn

Status: built (local); the hosted environment changes with the next deploy.

Asked for on 2026-12-20, after "The MCP should allow access to a user's personal apps/workspace":

> If someone doesn't have an org, they should still have their own apps. We also want users in an org building
> personal apps that can use the orgs components and themes, etc.

> A person on the statenet has own regardless of what or they are a part of, because even a user is an owner of their
> own state.

> Let's remove the beta stuff all together. We're not ready yet, things have changed, and we don't want to have to keep
> track of that.

> We'll define the campaign later, for now, users that are part of an org that has usage can use, otherwise no.

## Own workspaces
- Every person has their own workspace, whatever their orgs: its id is their user id. No org policy turns it off.
- The MCP's `ui_workspace` always lists it (`kind: 'own'`, "Your own workspace"), with each org where the person is a
  builder or above; it starts in their own.
- `/new` and a remix make the app in the person's own workspace. An org's apps are made from the org's settings page.
- An org app only its maker sees is **private**; **org public** opens it to every member.

## Two payers
A turn is paid by the workspace of the app it runs in.

| The app's workspace | Pays | Refused when |
|---|---|---|
| The person's own | the agent use they bought or an admin gave them (`agent_credit`) | they have none, or have used it |
| An org's | the org's `monthlyBudget` | the org has none (`ORG_NO_AGENT`), or it is spent for the UTC month (`ORG_BUDGET_SPENT`); the server's monthly cap is reached; the person's daily limit is reached |

- No one gets agent use for free: the allowance, its places and the beta are gone. Everything else stays free: apps,
  editing by hand, sharing and data.
- The daily limit per person (`EDGE_DAILY_BUDGET`) and the server's monthly cap (`EDGE_MONTHLY_BUDGET`) count and stop
  only turns in org apps. Turns in a person's own apps are held only by their credit.
- Every charge carries its workspace; a charge without one is the person's own (`Budgets.charge`).
- Your apps, Usage shows own spend against credit; Agent use (`/settings/billing`) shows Added, Used and Left and the
  amounts to buy (the `topUps` setting). The editor's ring shows the workspace of the app: own spend against credit,
  or the org's spend against its budget.
- Admin, People shows, per person, what they paid, were given, used in their own apps and have left; their orgs pay
  for the rest. Giving agent use adds a gift to their ledger.

## Not built yet
- Own apps that use an org's released parts (its themes, components, patterns). The workspace services read the
  library releases of the public owners (`statenet/src/stateui/config/workspaceServices.ts`); they would add the
  releases of the person's orgs.

## As built
- `statenet/src/edge/stores/agent.ts`: `BudgetLimits` (`dailyPerUser`, `monthly`, `canBuy`), `AgentSpend` (`today`,
  `own`, `month`, `credit`), `BudgetStore.check(userId, workspaceId)`.
- `statenet-pg/src/edge/agent/Budgets.ts`: the decision per workspace and its refusals; `charge` defaults the
  workspace to the person's own.
- `statenet/src/edge/server/startEdge.ts`: `ORG_NO_AGENT`, `workspaceRefusal`, the agent's places (own always), the
  home usage line, `/budget` per workspace. magnetic-agent's `src/AgentTurns.ts` checks the app's workspace.
- Removed: the beta (statenet `stores/beta.ts`, `server/betaRoutes.ts`; statenet-pg `src/edge/beta/`; statenet-server
  `src/testing/betaPersonas.ts`, `src/server/beta.test.ts`, the options `--seed`, `--user-allowance`, `--beta-org`,
  `--beta-budget`; magnetic's `magnetic-beta` page), the `ownWorkspaces` policy, the settings `places` and
  `betaOrgName`, the switch that closed making orgs, and the workspace scripts `edge:beta` and `edge:beta-full`.
- `e2e/server.mjs`: `POST /credit` gives a person who signed in $5.00 once; `e2e/fixtures.ts` calls it at every sign-in.

## Tests
- `statenet-pg/src/edge/agent/Budgets.test.ts`: an org app's daily and monthly limits, own credit, own and month counts.
- `statenet-server/src/server/enterprise.test.ts`: an org with no budget refuses (`ORG_NO_AGENT`), a spent one refuses
  (`ORG_BUDGET_SPENT`), and own apps run on credit; `/new` in the person's own workspace.
- `statenet-server/src/server/agent.test.ts`: `ui_workspace` lists own and the orgs; `src/server/billing.test.ts`:
  buying agent use for one's own apps; `src/server/agentRoutes.test.ts`: a turn refused once the credit is used, and
  ended as it spends the last of it; `src/testing/credit.ts` (`giveCredit`) gives test people credit.
