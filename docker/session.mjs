// Signs a test person in for the compose stack, whose servers have no development sign-in, and prints the cookie.
// docker compose -f docker/statenet.compose.yml exec magnetic-2 node docker/session.mjs <name>
import { createDatabase } from '@punyts/statenet-pg';
import { Accounts, Sessions } from '@punyts/statenet-pg/edge';

const name = process.argv[2] ?? 'tester';
const db = createDatabase({ url: process.env.EDGE_DATABASE_URL });
try {
    const user = await new Accounts(db).signIn({ provider: 'compose', subject: name }, { name });
    const token = await new Sessions(db).start(user.id);
    process.stdout.write(`statenet_session=${token} ${user.id}\n`);
} finally {
    await db.close();
}
