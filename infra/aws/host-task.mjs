// Runs statenet-server commands on the core machine (docs/design/magnetic-market.md, "The Synty org"): a host task such
// as `org grant` or `assets load` must save through the aggregate, the one writer of people's state, which it reaches
// through the core's relay as a node of its own (infra/aws/host/task.sh). The commands run on the deployed release;
// --data uploads a folder of files (a converted asset pack) through the bytes bucket, and the commands find it at
// /data. The running edges are not touched. Tasks run one at a time on the core, and wait for a deploy.
//   node infra/aws/host-task.mjs [--data <dir>] --run "org grant synty geekshake" [--run "assets load --org synty /data"]
// With the magnetic SSO profile signed in (aws sso login --profile magnetic). Plain Node, like the workspace scripts.
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { HOME_REGION, HOME_STACK, outputsOf, quote, run, runOnMachine, step } from './lib.mjs';

const usage = 'usage: node infra/aws/host-task.mjs [--data <dir>] --run "<statenet-server args>" [--run ...]\n';
const args = process.argv.slice(2);
let data;
const runs = [];
for (let i = 0; i < args.length; i++) {
    if (args[i] === '--data') data = resolve(args[++i]);
    else if (args[i] === '--run') runs.push(args[++i]);
    else {
        process.stderr.write(`unknown argument ${args[i]}\n${usage}`);
        process.exit(2);
    }
}
if (runs.length === 0) {
    process.stderr.write(usage);
    process.exit(2);
}

step('the stack');
const home = outputsOf(HOME_REGION, HOME_STACK);
if (home?.CoreInstanceId === undefined) {
    process.stderr.write('The home stack has no core\n');
    process.exit(1);
}
// to the second, with a random end, so tasks started together from several shells keep apart
const name = `${new Date().toISOString().slice(0, 19).replace(/[-:T]/g, '')}-${Math.random().toString(36).slice(2, 6)}`;

if (data !== undefined) {
    step('the files');
    const folder = mkdtempSync(join(tmpdir(), 'magnetic-task-'));
    try {
        const archive = join(folder, `${name}.tgz`);
        run('tar', ['-czf', archive, '-C', data, '.'], { stdio: 'inherit' });
        run('aws', ['s3', 'cp', '--only-show-errors', '--region', HOME_REGION, archive, `s3://${home.BytesBucket}/tasks/${name}.tgz`], { stdio: 'inherit' });
    } finally {
        rmSync(folder, { recursive: true, force: true });
    }
}

step('the core');
const commands = Buffer.from(`${runs.join('\n')}\n`).toString('base64');
const script = `set -eu\nbash /opt/magnetic/current/punyts/infra/aws/host/task.sh ${quote(name)} ${data === undefined ? 0 : 1} ${quote(commands)}\n`;
if (!(await runOnMachine(home.CoreInstanceId, script, { comment: `task ${name}`, timeoutSeconds: 43200, pollMs: 15000 }))) process.exitCode = 1;
