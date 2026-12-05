#!/usr/bin/env node
// bin/stateui-mcp-local.mjs: the local stateui-mcp server on stdio, for an MCP client such as GitHub Copilot, with the
// live views it needs. When nothing listens on the statenet (127.0.0.1:4200) or the view page (127.0.0.1:5180), it starts
// `stateui-mcp/scripts/dev.mjs` (both, in one process) on its own, detached, so the services outlive this client and serve
// every other client too; when both listen it starts nothing. Then it runs stateui-mcp's CLI in this process with the
// arguments it was given. stdout is the MCP protocol: this script writes only to stderr. Stop the services by hand.
import { spawn } from 'node:child_process';
import { openSync } from 'node:fs';
import { connect } from 'node:net';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const statenetPort = Number(process.env.STATENET_PORT ?? 4200);
const viewPort = Number(process.env.STATEUI_VIEW_PORT ?? 5180);

/** Whether something accepts connections on the loopback port */
const listening = (port) => new Promise((done) => {
    const socket = connect({ host: '127.0.0.1', port });
    socket.once('connect', () => { socket.destroy(); done(true); });
    socket.once('error', () => done(false));
    socket.setTimeout(1000, () => { socket.destroy(); done(false); });
});

const [statenetUp, viewUp] = await Promise.all([listening(statenetPort), listening(viewPort)]);
if (!statenetUp && !viewUp) {
    const log = join(tmpdir(), 'stateui-mcp-dev.log');
    const out = openSync(log, 'a');
    const child = spawn(process.execPath, [join(root, 'stateui-mcp', 'scripts', 'dev.mjs')], {
        cwd: root,
        detached: true,
        stdio: ['ignore', out, out],
        windowsHide: true
    });
    child.unref();
    process.stderr.write(`Started the statenet (:${statenetPort}) and the view page (:${viewPort}); their log is ${log}\n`);
} else if (!statenetUp || !viewUp) {
    process.stderr.write(`Only one of the statenet (:${statenetPort}) and the view page (:${viewPort}) is running: stop it and run npm run mcp\n`);
}

await import(pathToFileURL(join(root, 'stateui-mcp', 'dist', 'cli.js')).href);
