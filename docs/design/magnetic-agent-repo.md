# Magnetic's agent in its own repo

Status: built (2026-12-23).

Asked for on 2026-12-23, after a rundown of how the agent runs on the edge:

> I think we need to move this to it's own repo, stateui-agent perhaps (let's come up with some alternative names) and
> have this become hard IP that we include with magnetics edge.

## Decisions
- The repo is `magnetic-agent` (owner, 2026-12-23), of the `magnetic` and `statenet-server` family rather than the
  Apache `stateui-*` libraries.
- It is public under FSL-1.1-ALv2, as magnetic and statenet-server are (owner, 2026-12-23): source-available, no
  competing use, Apache-2.0 two years after each release. CI and the image clone it without a token.

## Design
statenet is Apache-2.0, so the agent leaves it entirely. statenet keeps a port, and the provider plugs the agent in.

- **statenet (`src/edge/agent/EdgeAgent.ts`)** holds `EdgeAgent`, the agent as the edge's routes call it (`start`,
  `refusal`, `stop`, `isRunning`, `subscribe`, `stopAll`, `models`), and `AgentHost`, what the edge lends an agent:
  the budget ledger, the chats, whether there is an agent browser, each workspace's services, StateUI tools and
  archetype kits, an org's refusal, and the connection and shared-data facts. `EdgeAgentOptions.make` takes an
  `EdgeAgentFactory`; an edge given none uses `noAgent`, which offers no models and refuses every turn. The port
  also holds what both sides use: the context toggles, `AgentEvent`, `TurnApp`, `TurnView`, the web modes,
  `withheldTools` and `KNOWLEDGE_INSTRUCTIONS` (the outside agent's instructions use it too). The routes
  (`/edit/<id>/turns`, `/events`, `/stop`), the chat UI, the budgets and their prices, the agent's browser sessions
  and the sign-in of outside agents (`agentRoutes`) stay in statenet: they are the edge's, not the agent's.
- **magnetic-agent** holds the agent: the loop (`AgentTurns`), the Claude API port (`ClaudeModel`), Magnetic's system
  prompt, the model menu, the web tools, the image-host rule and `MockAgentModel`. `magneticAgent(options)` is its
  factory: it takes the model, models, effort and limits, and builds the system prompt once from the first
  workspace the edge lends. It depends on statenet; statenet never imports it.
- **statenet-server** depends on magnetic-agent. `withMagneticAgent` gives `startPgEdge` and `startTestEdge`
  `magneticAgent()` unless the options make another; `serve` passes the CLI's model options and `--mock-agent`.

## Rules and Constraints
- statenet never imports magnetic-agent, and holds no prompt, loop or Claude API code. statenet has no
  `@anthropic-ai/sdk` dependency.
- What the edge stores or checks (chats, budgets, prices, org policies, the models an org allows) stays in statenet;
  the agent reads and charges them through `AgentHost`.
- The system prompt and tools stay the same bytes for every person and turn, so the prompt cache holds
  (`magnetic-agent-orchestration.md`).

## As built
- statenet: `src/edge/agent/EdgeAgent.ts` (new); `src/edge/server/startEdge.ts` (the host, `options.agent.make`,
  `RunningEdge.agent`); `src/edge/index.ts` exports the port and `acting.ts`; `src/edge/agent/AgentTurns.ts`,
  `AgentModel.ts`, `instructions.ts`, `models.ts`, `webTools.ts`, `imageHosts.ts` and
  `src/edge/testing/mockAgentModel.ts` removed with their tests; `@anthropic-ai/sdk` dropped. Test:
  `src/edge/agent/AgentSessions.test.ts` (the withheld tools).
- magnetic-agent (new repo, `github.com/punyts/magnetic-agent`): `src/AgentTurns.ts`, `src/AgentModel.ts`,
  `src/instructions.ts`, `src/models.ts`, `src/webTools.ts`, `src/imageHosts.ts`, `src/magneticAgent.ts`,
  `src/testing/mockAgentModel.ts`. Tests: `src/AgentTurns.test.ts`, `src/AgentModel.test.ts`,
  `src/webTools.test.ts`, `src/imageHosts.test.ts`, `src/instructions.test.ts`, `src/testing/mockAgentModel.test.ts`.
- statenet-server: `src/backend.ts` (`withMagneticAgent`), `src/testing/edge.ts`, `src/cli.ts`. Tests:
  `src/server/agentRoutes.test.ts`, `src/server/enterprise.test.ts`, `src/server/reporting.test.ts`.
- Workspace: `package.json` (the workspace, between stateui-pg and statenet-server, and the build scripts),
  `.gitignore`, `package-lock.json`, `docker/Dockerfile`, `.github/workflows/ci.yml`, `infra/aws/deploy.mjs` (the
  dirty check), `e2e/server.mjs`.
