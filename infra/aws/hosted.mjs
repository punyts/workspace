// Runs a statenet-server command from this machine against the hosted database (docs/design/magnetic-market.md, "The
// Synty org"): a Session Manager tunnel through the core machine to RDS, the app role's password from Secrets Manager, and the
// local build of statenet-server, so large loads need neither the host's disk nor a new image.
//   node infra/aws/hosted.mjs check            (the tunnel and role work)
//   node infra/aws/hosted.mjs org create synty --name Synty
//   node infra/aws/hosted.mjs assets load --org synty <dir>
// Needs the magnetic SSO profile signed in (aws sso login --profile magnetic), AWS's Session Manager plugin, and
// `npm run build` of statenet-server. No secret is printed or put on a command line: the database URL reaches the
// command through its environment only.
import { execFileSync, spawn } from 'node:child_process';
import { createConnection } from 'node:net';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const REGION = 'us-east-2';
const STACK = 'magnetic';
const LOCAL_PORT = 15432;
const env = { ...process.env, AWS_PROFILE: process.env.AWS_PROFILE ?? 'magnetic', AWS_REGION: REGION, MSYS_NO_PATHCONV: '1' };
const args = process.argv.slice(2);
if (args.length === 0) {
    console.error('Usage: node infra/aws/hosted.mjs <statenet-server command and options>');
    process.exit(1);
}

const aws = (...words) => JSON.parse(execFileSync('aws', [...words, '--output', 'json'], { env, encoding: 'utf8', stdio: ['pipe', 'pipe', 'inherit'], maxBuffer: 16 * 1024 * 1024 }) || 'null');
const outputs = Object.fromEntries(aws('cloudformation', 'describe-stacks', '--stack-name', STACK).Stacks[0].Outputs.map((output) => [output.OutputKey, output.OutputValue]));
const through = outputs.CoreInstanceId;
const password = execFileSync('aws', ['secretsmanager', 'get-secret-value', '--secret-id', outputs.AppDbPasswordArn, '--query', 'SecretString', '--output', 'text'], { env, encoding: 'utf8', stdio: ['pipe', 'pipe', 'inherit'] }).trim();

console.error(`== tunnel to ${outputs.DatabaseEndpoint} through ${through} on 127.0.0.1:${LOCAL_PORT}`);
const tunnel = spawn('aws', ['ssm', 'start-session', '--target', through, '--document-name', 'AWS-StartPortForwardingSessionToRemoteHost', '--parameters', JSON.stringify({ host: [outputs.DatabaseEndpoint], portNumber: ['5432'], localPortNumber: [String(LOCAL_PORT)] })], { env, stdio: ['ignore', 'ignore', 'inherit'] });
const closeTunnel = () => {
    if (tunnel.exitCode === null) tunnel.kill();
};
process.on('exit', closeTunnel);
process.on('SIGINT', () => process.exit(130));

/** Waits until the tunnel's local port takes connections */
async function tunnelOpen() {
    for (let attempt = 0; attempt < 60; attempt += 1) {
        if (tunnel.exitCode !== null) throw new Error('the Session Manager tunnel closed (is the session-manager-plugin installed?)');
        const open = await new Promise((resolve) => {
            const socket = createConnection({ host: '127.0.0.1', port: LOCAL_PORT }, () => {
                socket.end();
                resolve(true);
            });
            socket.on('error', () => resolve(false));
        });
        if (open) return;
        await new Promise((resolve) => setTimeout(resolve, 1000));
    }
    throw new Error('the tunnel did not open in 60 s');
}

try {
    await tunnelOpen();
    // TLS to RDS without a host name check: the name is 127.0.0.1 here, and Session Manager already carries the
    // connection encrypted and authenticated to the core
    const databaseUrl = `postgres://magnetic_app:${encodeURIComponent(password)}@127.0.0.1:${LOCAL_PORT}/magnetic?sslmode=require&uselibpqcompat=true`;
    if (args[0] === 'check') {
        // `check`: the tunnel and the role work; prints the server's version and the database's size
        const { default: pg } = await import('pg');
        const client = new pg.Client({ connectionString: databaseUrl });
        await client.connect();
        const { rows } = await client.query(`select current_user as role, current_setting('server_version') as version, pg_size_pretty(pg_database_size(current_database())) as size`);
        await client.end();
        console.log(rows[0]);
        process.exit(0);
    }
    console.error(`== statenet-server ${args[0]} ${args[1] ?? ''}`);
    const code = await new Promise((resolve) => {
        const child = spawn(process.execPath, ['--max-old-space-size=8192', 'statenet-server/dist/cli.js', ...args], { cwd: ROOT, env: { ...process.env, EDGE_DATABASE_URL: databaseUrl }, stdio: 'inherit' });
        child.on('exit', (exit) => resolve(exit ?? 1));
    });
    process.exitCode = code;
} catch (error) {
    console.error(error.message);
    process.exitCode = 1;
} finally {
    closeTunnel();
}
