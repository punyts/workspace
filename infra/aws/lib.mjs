// What the AWS scripts share: commands, the stacks' outputs, and Session Manager commands on a machine.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('../..', import.meta.url));
export const HOME_REGION = 'us-east-2';
export const WEST_REGION = 'us-west-2';
export const HOME_STACK = 'magnetic';
export const WEST_STACK = 'magnetic-west';
export const env = { ...process.env, AWS_PROFILE: process.env.AWS_PROFILE ?? 'magnetic', AWS_REGION: HOME_REGION, MSYS_NO_PATHCONV: '1', PYTHONUTF8: '1' };

/** Runs a command and answers its output; its errors go to the console */
export function run(command, args, options = {}) {
    return execFileSync(command, args, { cwd: ROOT, env, encoding: 'utf8', stdio: ['pipe', 'pipe', 'inherit'], maxBuffer: 64 * 1024 * 1024, ...options })?.trim() ?? '';
}

/** An AWS CLI call in a region, its JSON answer parsed */
export const aws = (region, ...args) => JSON.parse(run('aws', [...args, '--region', region, '--output', 'json']) || 'null');

export const step = (text) => process.stdout.write(`\n== ${text}\n`);
export const quote = (value) => `'${String(value).replace(/'/g, `'\\''`)}'`;
export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** A stack's outputs by name, or `undefined` when there is no such stack */
export function outputsOf(region, stack) {
    let described;
    try {
        described = JSON.parse(execFileSync('aws', ['cloudformation', 'describe-stacks', '--stack-name', stack, '--region', region, '--output', 'json'], { env, encoding: 'utf8', stdio: ['pipe', 'pipe', 'pipe'] }));
    } catch (error) {
        if (/does not exist/.test(String(error.stderr ?? ''))) return undefined;
        throw error;
    }
    return Object.fromEntries((described.Stacks[0].Outputs ?? []).map((output) => [output.OutputKey, output.OutputValue]));
}

/**
 * Runs a bash script on a machine through Session Manager and waits for it; prints its output and answers whether it
 * succeeded. The script goes as base64, since Session Manager runs its commands with sh
 */
export async function runOnMachine(instanceId, script, { comment, timeoutSeconds = 14400, pollMs = 5000 } = {}) {
    const command = `echo ${Buffer.from(script).toString('base64')} | base64 -d > /tmp/magnetic-command.sh && bash /tmp/magnetic-command.sh`;
    const sent = aws(HOME_REGION, 'ssm', 'send-command', '--instance-ids', instanceId, '--document-name', 'AWS-RunShellScript', '--comment', comment.slice(0, 100), '--timeout-seconds', '600', '--parameters', JSON.stringify({ commands: [command], executionTimeout: [String(timeoutSeconds)] }));
    const commandId = sent.Command.CommandId;
    let invocation;
    for (;;) {
        await sleep(pollMs);
        try {
            invocation = aws(HOME_REGION, 'ssm', 'get-command-invocation', '--command-id', commandId, '--instance-id', instanceId);
        } catch {
            continue;
        }
        if (!['Pending', 'InProgress', 'Delayed'].includes(invocation.Status)) break;
        process.stdout.write('.');
    }
    process.stdout.write(`\n${invocation.StandardOutputContent}`);
    if (invocation.StandardErrorContent) process.stdout.write(`\n-- stderr\n${invocation.StandardErrorContent}`);
    process.stdout.write(`\n${invocation.Status}\n`);
    return invocation.Status === 'Success';
}

/** The lines that download a release from the bucket to /opt/magnetic/releases/<tag> on a machine */
export function fetchRelease(bucket, tag) {
    return [
        `mkdir -p /opt/magnetic/releases/${tag}`,
        `[ -x /opt/magnetic/releases/${tag}/bin/node ] || aws s3 cp --quiet --region ${HOME_REGION} s3://${bucket}/releases/${tag}.tgz - | tar -xz -C /opt/magnetic/releases/${tag}`
    ];
}
