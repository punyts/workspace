// Deploys Magnetic (docs/design/magnetic-hosting-vms.md): builds the image from the workspace, takes the release out of
// it (the workspace with its dist and node_modules, the agent's Chromium and Node itself) and puts it in the bytes
// bucket; on the core, through Session Manager, migrates and restarts the aggregate and the core relay on it
// (infra/aws/host/core-deploy.sh); names it in /magnetic/release; then replaces the edges of each region, home first,
// with an instance refresh, each new edge starting from the release.
//   node infra/aws/deploy.mjs            (with the magnetic SSO profile signed in: aws sso login --profile magnetic)
//   node infra/aws/deploy.mjs --reset-database   (the same, on an empty database: everything in it is lost)
// Plain Node, like the workspace scripts, so it runs from cmd, PowerShell and bash.
import { spawn } from 'node:child_process';
import { closeSync, existsSync, mkdtempSync, openSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { aws, env, fetchRelease, HOME_REGION, HOME_STACK, outputsOf, quote, ROOT, run, runOnMachine, sleep, step, WEST_REGION, WEST_STACK } from './lib.mjs';

/** How many releases the bucket keeps to go back to */
const KEEP_RELEASES = 10;
const RESET = process.argv.includes('--reset-database');

step('the stacks');
const home = outputsOf(HOME_REGION, HOME_STACK);
if (home?.CoreInstanceId === undefined) {
    process.stderr.write('The home stack has no core yet: node infra/aws/stacks.mjs home --phase legacy\n');
    process.exit(1);
}
if (home.LegacyInstanceId !== undefined) {
    // Its aggregate still writes the database, and two aggregates must never run against one
    process.stderr.write('The Docker host still runs: node infra/aws/stacks.mjs home --phase cutover first\n');
    process.exit(1);
}
const west = outputsOf(WEST_REGION, WEST_STACK);
process.stdout.write(`core ${home.CoreInstanceId} at ${home.CoreAddress}; bucket ${home.BytesBucket}${west === undefined ? '; no west stack' : ''}\n`);

step('the image');
if (!existsSync(join(ROOT, 'magnetic', 'seed'))) {
    process.stderr.write('magnetic, the product the image serves, is not cloned: npm run clone:magnetic\n');
    process.exit(1);
}
const commit = run('git', ['rev-parse', '--short', 'HEAD']);
const dirty = ['.', 'core', 'expression', 'state', 'state-sync', 'statenet', 'statenet-pg', 'stateui', 'stateui-3d', 'stateui-game', 'stateui-app', 'stateui-2d', 'stateui-folio', 'stateui-components', 'stateui-mcp', 'stateui-pg', 'magnetic-agent', 'magnetic-market', 'magnetic', 'statenet-server'].some((dir) => run('git', ['-C', dir, 'status', '--porcelain']) !== '');
const tag = `${commit}${dirty ? '-dirty' : ''}-${new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '')}`;
const image = `punyts/magnetic:${tag}`;
run('docker', ['build', '-f', 'docker/Dockerfile', '-t', image, '.'], { stdio: 'inherit' });

step(`the release ${tag}`);
const folder = mkdtempSync(join(tmpdir(), 'magnetic-release-'));
const archive = join(folder, `${tag}.tgz`);
try {
    // The image's /punyts, /ms-playwright and Node, as punyts/, ms-playwright/ and bin/node
    const out = openSync(archive, 'w');
    const code = await new Promise((resolve) => {
        const child = spawn('docker', ['run', '--rm', '--entrypoint', 'tar', image, '-czf', '-', '-C', '/', 'punyts', 'ms-playwright', '-C', '/usr/local', 'bin/node'], { cwd: ROOT, env, stdio: ['ignore', out, 'inherit'] });
        child.on('exit', (exit) => resolve(exit ?? 1));
    });
    closeSync(out);
    if (code !== 0) throw new Error(`taking the release out of the image failed (${code})`);
    process.stdout.write(`${(statSync(archive).size / 1024 / 1024).toFixed(0)} MB\n`);
    run('aws', ['s3', 'cp', '--only-show-errors', '--region', HOME_REGION, archive, `s3://${home.BytesBucket}/releases/${tag}.tgz`], { stdio: 'inherit' });
} finally {
    rmSync(folder, { recursive: true, force: true });
}
run('docker', ['image', 'rm', image], { stdio: 'ignore' });

step('the core');
if (RESET) console.log('The hosted database will be dropped and made again, empty.');
const coreScript = ['set -eu', ...fetchRelease(home.BytesBucket, tag), `${RESET ? 'RESET_DATABASE=1 ' : ''}bash /opt/magnetic/releases/${tag}/punyts/infra/aws/host/core-deploy.sh ${quote(tag)}`].join('\n');
if (!(await runOnMachine(home.CoreInstanceId, `${coreScript}\n`, { comment: `deploy ${tag}` }))) {
    process.stderr.write(`The core did not take ${tag}; the edges are left as they are\n`);
    process.exit(1);
}
aws(HOME_REGION, 'ssm', 'put-parameter', '--name', '/magnetic/release', '--type', 'String', '--overwrite', '--value', tag);

/** Replaces a region's edges with new ones from the release, keeping the healthy ones until their successors are */
async function refresh(region, group) {
    const described = aws(region, 'autoscaling', 'describe-auto-scaling-groups', '--auto-scaling-group-names', group).AutoScalingGroups[0];
    if (described === undefined || described.DesiredCapacity === 0) {
        process.stdout.write(`${region}: no edges to replace\n`);
        return true;
    }
    const started = aws(region, 'autoscaling', 'start-instance-refresh', '--auto-scaling-group-name', group, '--preferences', JSON.stringify({ MinHealthyPercentage: 100, MaxHealthyPercentage: 200, InstanceWarmup: 300 }));
    for (;;) {
        await sleep(15000);
        const refreshed = aws(region, 'autoscaling', 'describe-instance-refreshes', '--auto-scaling-group-name', group, '--instance-refresh-ids', started.InstanceRefreshId).InstanceRefreshes[0];
        if (['Successful', 'Failed', 'Cancelled', 'RollbackSuccessful', 'RollbackFailed'].includes(refreshed.Status)) {
            process.stdout.write(`\n${region}: ${refreshed.Status}${refreshed.StatusReason ? ` (${refreshed.StatusReason})` : ''}\n`);
            return refreshed.Status === 'Successful';
        }
        process.stdout.write('.');
    }
}

step('the edges');
let edgesOk = await refresh(HOME_REGION, home.EdgeGroupName);
if (edgesOk && west !== undefined) edgesOk = await refresh(WEST_REGION, west.EdgeGroupName);

step('old releases');
const listed = aws(HOME_REGION, 's3api', 'list-objects-v2', '--bucket', home.BytesBucket, '--prefix', 'releases/');
const old = (listed?.Contents ?? []).sort((a, b) => b.LastModified.localeCompare(a.LastModified)).slice(KEEP_RELEASES);
for (const object of old) run('aws', ['s3', 'rm', '--only-show-errors', '--region', HOME_REGION, `s3://${home.BytesBucket}/${object.Key}`], { stdio: 'inherit' });
process.stdout.write(`${old.length} removed\n`);

process.stdout.write(`\n${edgesOk ? 'Deployed' : 'The core took it, but an edge refresh did not finish'}: ${tag}\n`);
if (!edgesOk) process.exitCode = 1;
