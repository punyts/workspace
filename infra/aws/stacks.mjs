// Makes and updates Magnetic's two stacks (docs/design/magnetic-hosting-vms.md, "Cutover"): magnetic (magnetic.yml)
// in us-east-2 and magnetic-west (magnetic-west.yml) in us-west-2. Each step is the owner's to run, with the magnetic
// SSO profile signed in; a parameter a step does not name keeps its value.
//   node infra/aws/stacks.mjs home [--phase legacy|cutover|live] [--capacity <n>]
//   node infra/aws/stacks.mjs west [--phase legacy|cutover|live] [--capacity <n>]   (the home stack's names passed in)
//   node infra/aws/stacks.mjs peer      (accepts the peering in us-east-2 and routes both VPCs to each other)
// Plain Node, like the workspace scripts.
import { aws, HOME_REGION, HOME_STACK, outputsOf, run, step, WEST_REGION, WEST_STACK } from './lib.mjs';

const [command, ...rest] = process.argv.slice(2);
const options = {};
for (let i = 0; i < rest.length; i++) {
    if (rest[i] === '--phase') options.phase = rest[++i];
    else if (rest[i] === '--capacity') options.capacity = rest[++i];
    else {
        process.stderr.write(`unknown argument ${rest[i]}\n`);
        process.exit(2);
    }
}
if (options.phase !== undefined && !['legacy', 'cutover', 'live'].includes(options.phase)) {
    process.stderr.write('--phase is legacy, cutover or live\n');
    process.exit(2);
}

/** Makes or updates a stack from its template; parameters left out keep their values */
function deploy(region, stack, template, parameters) {
    const overrides = Object.entries(parameters)
        .filter(([, value]) => value !== undefined)
        .map(([key, value]) => `${key}=${value}`);
    step(`${stack} in ${region}${overrides.length === 0 ? '' : `: ${overrides.filter((pair) => !/Arn=|Endpoint=/.test(pair)).join(' ')}`}`);
    run('aws', ['cloudformation', 'deploy', '--region', region, '--stack-name', stack, '--template-file', `infra/aws/${template}`, '--capabilities', 'CAPABILITY_NAMED_IAM', '--no-fail-on-empty-changeset', ...(overrides.length === 0 ? [] : ['--parameter-overrides', ...overrides])], { stdio: 'inherit' });
}

/** The main route table of the home VPC, which its default subnets use */
function homeRouteTable(vpcId) {
    const tables = aws(HOME_REGION, 'ec2', 'describe-route-tables', '--filters', `Name=vpc-id,Values=${vpcId}`, 'Name=association.main,Values=true').RouteTables;
    return tables[0]?.RouteTableId;
}

if (command === 'home') {
    deploy(HOME_REGION, HOME_STACK, 'magnetic.yml', { Phase: options.phase, EdgeCapacity: options.capacity });
} else if (command === 'west') {
    const home = outputsOf(HOME_REGION, HOME_STACK);
    if (home?.CoreAddress === undefined) {
        process.stderr.write('The home stack has no core yet: node infra/aws/stacks.mjs home --phase legacy\n');
        process.exit(1);
    }
    deploy(WEST_REGION, WEST_STACK, 'magnetic-west.yml', {
        Phase: options.phase,
        EdgeCapacity: options.capacity,
        HomeVpcId: home.VpcId,
        CoreAddress: home.CoreAddress,
        DatabaseEndpoint: home.DatabaseEndpoint,
        SecretKeyArn: home.SecretKeyArn,
        AppDbPasswordArn: home.AppDbPasswordArn,
        AggregateDbPasswordArn: home.AggregateDbPasswordArn,
        DatabaseMasterSecretArn: home.DatabaseMasterSecretArn,
        BytesBucket: home.BytesBucket,
        HostProfileArn: home.HostProfileArn
    });
} else if (command === 'peer') {
    const home = outputsOf(HOME_REGION, HOME_STACK);
    const west = outputsOf(WEST_REGION, WEST_STACK);
    if (home === undefined || west?.PeeringConnectionId === undefined) {
        process.stderr.write('Both stacks are needed first: home, then west\n');
        process.exit(1);
    }
    const id = west.PeeringConnectionId;
    const status = aws(HOME_REGION, 'ec2', 'describe-vpc-peering-connections', '--vpc-peering-connection-ids', id).VpcPeeringConnections[0]?.Status?.Code;
    step(`peering ${id}: ${status}`);
    if (status === 'pending-acceptance') aws(HOME_REGION, 'ec2', 'accept-vpc-peering-connection', '--vpc-peering-connection-id', id);
    else if (status !== 'active' && status !== 'provisioning') {
        process.stderr.write(`The peering is ${status}\n`);
        process.exit(1);
    }
    deploy(HOME_REGION, HOME_STACK, 'magnetic.yml', { PeeringConnectionId: id, RouteTableId: homeRouteTable(home.VpcId) });
    deploy(WEST_REGION, WEST_STACK, 'magnetic-west.yml', { PeeringReady: 'true' });
} else {
    process.stderr.write('usage: node infra/aws/stacks.mjs home|west|peer [--phase legacy|cutover|live] [--capacity <n>]\n');
    process.exit(2);
}
