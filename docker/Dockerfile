# Magnetic: the browser edge (`statenet-server`) serving Magnetic (`magnetic`, its system seed) and the statenet relay,
# built from the workspace (docs/design/statenet-relays.md, "Topology, in steps"). Build from the workspace root:
# docker build -f docker/Dockerfile -t punyts/magnetic . The image runs `statenet-server` (serve, migrate, aggregate,
# relay-certificate, ...) with EDGE_PRODUCT set to Magnetic; `statenet-relay` is `node statenet/dist/relayCli.js`.
FROM node:22-bookworm-slim AS build
ENV PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1
WORKDIR /punyts
COPY . .
# Magnetic is not an npm workspace: it is cloned beside the libraries (npm run clone:magnetic) and copied with them
RUN test -d magnetic/seed || { echo 'magnetic is not cloned: npm run clone:magnetic' >&2; exit 1; }
RUN npm ci --no-audit --no-fund
# The runtime of the local embedding model (EDGE_EMBEDDING=local), which the workspace leaves optional: without it
# semantic search is off. The model itself is fetched on first use into EDGE_MODEL_CACHE
RUN npm install --no-save --no-audit --no-fund --workspaces=false @huggingface/transformers@4.3.2
RUN node bin/workspace.mjs run build core expression state state-sync stateui stateui-3d stateui-game stateui-app stateui-2d stateui-folio stateui-components statenet statenet-pg stateui-mcp stateui-pg magnetic-agent magnetic-market statenet-server \
    && npm run build:runtime-bundle -w @punyts/stateui-app

FROM node:22-bookworm-slim
ENV NODE_ENV=production
# The agent's headless browser (docs/design/magnetic-agent-browser.md): Chromium's headless shell and the system
# libraries it needs, at the root's pinned Playwright, before the code so the layer is kept between builds. Playwright
# starts it without the sandbox, which needs a user namespace the container does not have
ENV PLAYWRIGHT_BROWSERS_PATH=/ms-playwright
RUN npx -y playwright@1.61.1 install --with-deps --only-shell chromium     && rm -rf /var/lib/apt/lists/* /root/.npm
WORKDIR /punyts
COPY --from=build /punyts /punyts
# Pages, the runtime origin, and the mesh the other servers and relays link to
EXPOSE 4300 4301 4310
# The product the server serves: Magnetic's system seed
ENV EDGE_PRODUCT=/punyts/magnetic
ENTRYPOINT ["node", "statenet-server/dist/cli.js"]
