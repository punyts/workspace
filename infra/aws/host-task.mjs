// Runs statenet-server commands on the Magnetic host (docs/design/magnetic-market.md, "The Synty org"): a host task such
// as `org grant` or `assets load` must save through the aggregate, the one writer of people's state, which only a node
// of the mesh inside the host's Docker network reaches. Builds the image from the workspace, with a folder of files at
// /data when --data names one (a converted asset pack), pushes it to ECR under its own tag, and through Session Manager
// runs each command in a container of the server's service, as its own node `host-task`, then removes the image. The
// running servers are not touched. Tasks run one at a time on the host: one started while another runs waits for it.
// --image <tag> runs the commands on an image already in ECR, such as the deployed one, instead of building the
// workspace: a working tree with other unfinished work (a new migration the database lacks) then cannot reach the task.
//   node infra/aws/host-task.mjs [--image <tag>] [--data <dir>] --run "org grant synty geekshake" [--run "assets load --org synty /data"]
// With the magnetic SSO profile signed in (aws sso login --profile magnetic). Plain Node, like the workspace scripts.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const REGION = 'us-east-2';
const STACK = 'magnetic';
const env = { ...process.env, AWS_PROFILE: process.env.AWS_PROFILE ?? 'magnetic', AWS_REGION: REGION, MSYS_NO_PATHCONV: '1' };

const args = process.argv.slice(2);
let data;
let baseTag;
const runs = [];
for (let i = 0; i < args.length; i++) {
    if (args[i] === '--data') data = resolve(args[++i]);
    else if (args[i] === '--image') baseTag = args[++i];
    else if (args[i] === '--run') runs.push(args[++i]);
    else {
        process.stderr.write(`unknown argument ${args[i]}\nusage: node infra/aws/host-task.mjs [--data <dir>] --run "<statenet-server args>" [--run ...]\n`);
        process.exit(2);
    }
}
if (runs.length === 0) {
    process.stderr.write('usage: node infra/aws/host-task.mjs [--data <dir>] --run "<statenet-server args>" [--run ...]\n');
    process.exit(2);
}

/** Runs a command and answers its output; its errors go to the console */
function run(command, commandArgs, options = {}) {
    return execFileSync(command, commandArgs, { cwd: ROOT, env, encoding: 'utf8', stdio: ['pipe', 'pipe', 'inherit'], maxBuffer: 64 * 1024 * 1024, ...options })?.trim() ?? '';
}
const aws = (...awsArgs) => JSON.parse(run('aws', [...awsArgs, '--output', 'json']) || 'null');
const step = (text) => process.stdout.write(`\n== ${text}\n`);
const quote = (value) => `'${String(value).replace(/'/g, `'\\''`)}'`;

step('the stack');
const outputs = Object.fromEntries(aws('cloudformation', 'describe-stacks', '--stack-name', STACK).Stacks[0].Outputs.map((output) => [output.OutputKey, output.OutputValue]));
const repository = outputs.RepositoryUri;

step('the image');
// to the second, with a random end, so tasks started together from several shells get images of their own
const tag = `host-task-${new Date().toISOString().slice(0, 19).replace(/[-:T]/g, '')}-${Math.random().toString(36).slice(2, 6)}`;
const image = `${repository}:${tag}`;
// The login gets a Docker config of its own, as in deploy.mjs: Windows' credential store refuses ECR's long token
const dockerConfig = mkdtempSync(join(tmpdir(), 'magnetic-ecr-'));
try {
    const password = run('aws', ['ecr', 'get-login-password']);
    const auth = Buffer.from(`AWS:${password}`).toString('base64');
    writeFileSync(join(dockerConfig, 'config.json'), JSON.stringify({ auths: { [repository.split('/')[0]]: { auth } } }), { mode: 0o600 });
    const ecr = { ...env, DOCKER_CONFIG: dockerConfig };
    if (baseTag === undefined) run('docker', ['build', '-f', 'docker/Dockerfile', '-t', `${image}-base`, '.'], { stdio: 'inherit' });
    else {
        run('docker', ['pull', '--quiet', `${repository}:${baseTag}`], { stdio: 'inherit', env: ecr });
        run('docker', ['tag', `${repository}:${baseTag}`, `${image}-base`]);
    }
    if (data !== undefined) run('docker', ['build', '-t', image, '-f', '-', data], { input: `FROM ${image}-base\nCOPY . /data\n`, stdio: ['pipe', 'inherit', 'inherit'] });
    else run('docker', ['tag', `${image}-base`, image]);
    run('docker', ['push', '--quiet', image], { stdio: 'inherit', env: ecr });
} finally {
    rmSync(dockerConfig, { recursive: true, force: true });
}

step('the host');
// Each command in a container of magnetic-1's service (its env, the RDS certificate, its memory limit), on the
// stack's network as the node host-task, with a heap of 1100 MB of the container's 1536 (Node's default is half,
// which a pack of 10,000 files outgrew); only the command's own lines and errors are kept, so the output stays short
const COMPOSE = 'docker compose -p magnetic --env-file deploy.env -f magnetic.compose.yml -f magnetic.aws.compose.yml';
const commands = [
    'set -eu -o pipefail',
    'cd /opt/magnetic/docker',
    // one task at a time on the host: a later one waits here, before its image is pulled, so the disk holds one image
    // and the servers share memory with one task
    'exec 9>/tmp/host-task.lock',
    'echo "waiting for the host" >&2; flock 9',
    `aws ecr get-login-password --region ${REGION} | docker login --username AWS --password-stdin ${quote(repository.split('/')[0])} >/dev/null`,
    `docker pull --quiet ${quote(image)} >/dev/null`,
    'status=0',
    ...runs.map(
        (line) =>
            `echo "== ${line.replace(/["$`\\]/g, '')}"; MAGNETIC_IMAGE=${quote(image)} ${COMPOSE} run --rm --no-deps --name host-task -e EDGE_NODE_ID=host-task -e EDGE_MESH_URL=ws://host-task:4310 -e NODE_OPTIONS=--max-old-space-size=1100 magnetic-1 ${line
                .split(/\s+/)
                .map(quote)
                .join(' ')} 2>&1 | grep -vE '"level":"info"|\\] info ' || status=1`
    ),
    `docker image rm ${quote(image)} >/dev/null || true`,
    'exit $status'
];
// Session Manager runs its commands with sh, so they go to the host as one bash script
const script = `echo ${Buffer.from(commands.join('\n') + '\n').toString('base64')} | base64 -d > /tmp/host-task.sh && bash /tmp/host-task.sh`;
const sent = aws('ssm', 'send-command', '--instance-ids', outputs.InstanceId, '--document-name', 'AWS-RunShellScript', '--comment', tag, '--timeout-seconds', '600', '--parameters', JSON.stringify({ commands: [script], executionTimeout: ['43200'] }));
const commandId = sent.Command.CommandId;
process.stdout.write(`command ${commandId}\n`);
let invocation;
for (;;) {
    await new Promise((done) => setTimeout(done, 15000));
    try {
        invocation = aws('ssm', 'get-command-invocation', '--command-id', commandId, '--instance-id', outputs.InstanceId);
    } catch {
        continue;
    }
    if (!['Pending', 'InProgress', 'Delayed'].includes(invocation.Status)) break;
    process.stdout.write('.');
}
process.stdout.write(`\n${invocation.StandardOutputContent}`);
if (invocation.StandardErrorContent) process.stdout.write(`\n-- stderr\n${invocation.StandardErrorContent}`);
process.stdout.write(`\n${invocation.Status}: ${image}\n`);
run('docker', ['image', 'rm', image, `${image}-base`], { stdio: 'ignore' });
// out of ECR again, so a task's image never counts toward the last 10 images the repository keeps to roll back to
run('aws', ['ecr', 'batch-delete-image', '--repository-name', repository.split('/').slice(1).join('/'), '--image-ids', `imageTag=${tag}`], { stdio: 'ignore' });
if (invocation.Status !== 'Success') process.exitCode = 1;
