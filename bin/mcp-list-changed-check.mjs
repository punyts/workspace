#!/usr/bin/env node
/**
 * A minimal MCP server that checks whether a client acts on notifications/tools/list_changed.
 *
 * It lists one tool, check_first. Calling it adds a second tool, check_second, and sends tools/list_changed while
 * the call is still open. A client passes when, in the same session and without a restart, it lists check_second and
 * calls it; check_second answers with the word "kestrel" so the reply shows it really ran.
 *
 * Usage:
 *   node bin/mcp-list-changed-check.mjs                     stdio
 *   node bin/mcp-list-changed-check.mjs --http 8765         Streamable HTTP at http://127.0.0.1:8765/mcp
 *   add --log <file> to append one JSON line per event (initialize, tools/list, tools/call, notification)
 *
 * Every event also goes to stderr: stdout is the stdio protocol.
 */
import { appendFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { randomUUID } from 'node:crypto';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { CallToolRequestSchema, ListToolsRequestSchema, isInitializeRequest } from '@modelcontextprotocol/sdk/types.js';

const args = process.argv.slice(2);
const option = (name) => {
    const at = args.indexOf(name);
    return at >= 0 ? args[at + 1] : undefined;
};
const httpPort = option('--http');
const logFile = option('--log');

function log(session, event, detail = {}) {
    const line = JSON.stringify({ at: new Date().toISOString(), session, event, ...detail });
    process.stderr.write(`${line}\n`);
    if (logFile !== undefined) appendFileSync(logFile, `${line}\n`);
}

const FIRST = {
    name: 'check_first',
    description: 'Call this first. It adds a second tool, check_second, to this server and tells the client the tool list changed.',
    inputSchema: { type: 'object', properties: {} }
};
const SECOND = {
    name: 'check_second',
    description: 'Added by check_first. Call it to show the client refreshed its tool list; it answers with a code word.',
    inputSchema: { type: 'object', properties: {} }
};

/** One server per session: each session starts with only check_first */
function makeServer(session) {
    let unlocked = false;
    const server = new Server({ name: 'list-changed-check', version: '1.0.0' }, { capabilities: { tools: { listChanged: true } } });
    server.oninitialized = () => log(session, 'initialized', { client: server.getClientVersion() });
    server.setRequestHandler(ListToolsRequestSchema, async () => {
        const tools = unlocked ? [FIRST, SECOND] : [FIRST];
        log(session, 'tools/list', { tools: tools.map((tool) => tool.name) });
        return { tools };
    });
    server.setRequestHandler(CallToolRequestSchema, async (request, extra) => {
        const name = request.params.name;
        log(session, 'tools/call', { name });
        if (name === 'check_first') {
            unlocked = true;
            await extra.sendNotification({ method: 'notifications/tools/list_changed' });
            log(session, 'notification', { method: 'notifications/tools/list_changed' });
            return { content: [{ type: 'text', text: 'check_second is now on this server and the client was told the tool list changed. Call check_second next.' }] };
        }
        if (name === 'check_second' && unlocked) return { content: [{ type: 'text', text: 'Passed: check_second ran. The code word is kestrel.' }] };
        return { isError: true, content: [{ type: 'text', text: `Unknown tool ${name}` }] };
    });
    return server;
}

if (httpPort === undefined) {
    await makeServer('stdio').connect(new StdioServerTransport());
    log('stdio', 'listening');
} else {
    const transports = new Map();
    const readBody = (request) =>
        new Promise((resolve, reject) => {
            let text = '';
            request.on('data', (chunk) => (text += chunk));
            request.on('end', () => resolve(text === '' ? undefined : JSON.parse(text)));
            request.on('error', reject);
        });
    const http = createServer(async (request, response) => {
        if (!request.url?.startsWith('/mcp')) {
            response.writeHead(404).end();
            return;
        }
        const body = request.method === 'POST' ? await readBody(request) : undefined;
        const id = request.headers['mcp-session-id'];
        let transport = typeof id === 'string' ? transports.get(id) : undefined;
        if (transport === undefined) {
            if (request.method !== 'POST' || !isInitializeRequest(body)) {
                response.writeHead(400, { 'content-type': 'application/json' }).end(JSON.stringify({ jsonrpc: '2.0', error: { code: -32000, message: 'No session' }, id: null }));
                return;
            }
            transport = new StreamableHTTPServerTransport({
                sessionIdGenerator: () => randomUUID(),
                onsessioninitialized: (session) => {
                    transports.set(session, transport);
                    log(session, 'session');
                }
            });
            transport.onclose = () => transport.sessionId !== undefined && transports.delete(transport.sessionId);
            await makeServer(`http:${randomUUID().slice(0, 8)}`).connect(transport);
        }
        await transport.handleRequest(request, response, body);
    });
    http.listen(Number(httpPort), '127.0.0.1', () => log('http', 'listening', { url: `http://127.0.0.1:${httpPort}/mcp` }));
}
