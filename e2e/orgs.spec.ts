import type { Browser, Locator, Page } from '@playwright/test';
import { expect, HomePage, mailSent, mockPerson, signIn, test, verifyDomain } from './fixtures.js';

/**
 * The org pages are apps of the system seed run in the page (`#page-app`): Your orgs lists the person's orgs and makes
 * one; an org's page has a tab for each section (People, Apps, Policies, Domains and sign-in, Spend, Audit log, Export
 * and delete, as far as the person's role allows). A change reloads the page with "Saved." on the tab it was made in;
 * an invite's link and a SCIM token are shown once, straight into the page.
 */

/** A short name for an org, unique to this run */
function slugOf(stem: string): string {
    return `${stem}-${Date.now().toString(36)}`;
}

/** The page's app */
const appOf = (page: Page): Locator => page.locator('#page-app');

/** Opens a tab of an org's page, from the strip or from its more menu on a phone */
async function openTab(page: Page, name: string): Promise<void> {
    await new HomePage(page).openTab(name);
}

/** The org page's success notice, such as "Saved." */
const notice = (page: Page): Locator => appOf(page).locator('ui-alert').getByRole('status');

/** Makes an org from /settings/orgs and waits for its page */
async function makeOrg(page: Page, name: string, slug: string): Promise<void> {
    await page.goto('/settings/orgs');
    const app = appOf(page);
    await app.getByRole('textbox', { name: 'Name', exact: true }).fill(name);
    await app.getByRole('textbox', { name: /^Short name/ }).fill(slug);
    await app.getByRole('button', { name: 'Make', exact: true }).click();
    await page.waitForURL(/\/settings\/orgs\/[0-9a-f-]+$/);
    await expect(section(page, 'Members')).toBeVisible();
}

/** Makes an invite on the People tab of an org's page; answers the link it shows once */
async function invite(page: Page, email: string, role?: string): Promise<string> {
    const app = appOf(page);
    await app.getByRole('textbox', { name: 'Email', exact: true }).fill(email);
    if (role !== undefined) await app.getByRole('combobox', { name: 'Role', exact: true }).last().selectOption({ label: role });
    await app.getByRole('button', { name: 'Make the invite link' }).click();
    const shown = app.getByRole('textbox', { name: 'Invite someone', exact: true });
    await expect(shown).toHaveValue(/\/invites\/[A-Za-z0-9_-]{43}$/);
    const link = /https?:\/\/\S+\/invites\/[A-Za-z0-9_-]{43}/.exec(await shown.inputValue())?.[0];
    expect(link, 'the invite link, shown once').toBeDefined();
    return link as string;
}

/** A titled section of a page, by its title */
const section = (page: Page, title: string): Locator => appOf(page).getByText(title, { exact: true }).filter({ visible: true }).first();

/** A member's row on the People tab, by their name */
const memberRow = (page: Page, name: string | RegExp): Locator => appOf(page).getByRole('listitem').filter({ has: page.getByText(name, { exact: true }) });

test.describe('Orgs', () => {
    test.beforeEach(async ({ context }) => {
        await signIn(context, 'alice');
    });

    test('a person makes an org, and is its owner', async ({ page }) => {
        const slug = slugOf('acme');
        await makeOrg(page, `Acme ${slug}`, slug);
        const app = appOf(page);
        await expect(app.getByText('You are an owner here.').filter({ visible: true })).toBeVisible();
        for (const title of ['Members', 'Groups', 'Invite someone']) await expect(section(page, title)).toBeVisible();
        for (const tab of ['People', 'Apps', 'Policies', 'Domains and sign-in', 'Spend', 'Audit log', 'Export and delete']) await expect(app.getByRole('tab', { name: tab, exact: true, includeHidden: true })).toHaveCount(1);
        await app.getByRole('button', { name: 'All orgs' }).click();
        await page.waitForURL(/\/settings\/orgs$/);
        await expect(app.getByRole('listitem').filter({ hasText: `Acme ${slug}` }).getByRole('button', { name: 'Open' })).toBeVisible();
    });

    test('an owner makes a group', async ({ page }) => {
        const slug = slugOf('groups');
        await makeOrg(page, `Groups ${slug}`, slug);
        const app = appOf(page);
        await app.getByRole('textbox', { name: 'Group name' }).fill('Sales');
        await app.getByRole('button', { name: 'Make the group' }).click();
        await expect(notice(page)).toHaveText('Saved.');
        await expect(app.getByRole('listitem').filter({ hasText: 'Sales' })).toBeVisible();
    });

    test('an invited person with the email joins with the role they were given', async ({ browser, page }) => {
        const slug = slugOf('invite');
        await makeOrg(page, `Invite ${slug}`, slug);
        const link = await invite(page, `ada-${slug}@example.com`, 'Builder');

        // Ada, with no account, opens the link from her email: joining confirms the address and signs her in
        const context = await browser.newContext({ baseURL: test.info().project.use.baseURL });
        const ada = await context.newPage();
        await ada.goto(link);
        const invitePage = appOf(ada);
        await expect(invitePage.getByText(/as a builder/).filter({ visible: true })).toBeVisible();
        await invitePage.getByRole('textbox', { name: 'Your name' }).fill('Ada Lovelace');
        await invitePage.getByRole('button', { name: 'Join' }).click();
        await ada.waitForURL(/\/settings\/orgs\/[0-9a-f-]+$/);
        await expect(appOf(ada).getByText('You are a builder here.').filter({ visible: true })).toBeVisible();
        await context.close();

        // alice sees Ada among the members
        await page.reload();
        await expect(memberRow(page, 'Ada Lovelace')).toBeVisible();
    });

    test('someone signed in as another person who opens an invite joins as the invited address, not as themselves', async ({ browser, page }) => {
        const slug = slugOf('other');
        await makeOrg(page, `Other ${slug}`, slug);
        const email = `invited-${slug}@example.com`;
        const link = await invite(page, email);
        const context = await browser.newContext({ baseURL: test.info().project.use.baseURL });
        await signIn(context, 'bob');
        const bob = await context.newPage();
        await bob.goto(link);
        await appOf(bob).getByRole('textbox', { name: 'Your name' }).fill('Invited Person');
        await appOf(bob).getByRole('button', { name: 'Join' }).click();
        await bob.waitForURL(/\/settings\/orgs\/[0-9a-f-]+$/);
        await expect(memberRow(bob, 'Invited Person')).toContainText(email);
        await context.close();
        await page.reload();
        await expect(memberRow(page, 'Invited Person')).toBeVisible();
        await expect(memberRow(page, 'bob')).toHaveCount(0);
    });

    test('an owner turns on SCIM, sees the token once, and makes a new one', async ({ page }) => {
        const slug = slugOf('scim');
        await makeOrg(page, `Scim ${slug}`, slug);
        const orgId = new URL(page.url()).pathname.split('/').pop() as string;
        await verifyDomain(orgId, `${slug}.test`);
        await page.reload();
        const app = appOf(page);
        await openTab(page, 'Domains and sign-in');
        await expect(section(page, 'Provisioning (SCIM)')).toBeVisible();
        await app.getByRole('button', { name: 'Turn on SCIM' }).click();
        // The token shows once above the tabs, the base URL in the SCIM section: both fields are named after it
        const fields = app.getByRole('textbox', { name: 'Provisioning (SCIM)', exact: true });
        const shown = fields.first();
        await expect(shown).toHaveValue(/^[A-Za-z0-9_-]{43}$/);
        const token = await shown.inputValue();
        await expect(fields.last()).toHaveValue(new RegExp(`/scim/v2/${orgId}$`));
        const answer = await page.request.get(`/scim/v2/${orgId}/ServiceProviderConfig`, { headers: { Authorization: `Bearer ${token}` } });
        expect(answer.status()).toBe(200);

        await page.goto(`/settings/orgs/${orgId}`);
        await openTab(page, 'Domains and sign-in');
        await expect(app.getByRole('button', { name: 'Make a new token' })).toBeVisible();
        const values = await Promise.all((await app.getByRole('textbox').all()).map((field) => field.inputValue()));
        expect(values).not.toContain(token);
        await app.getByRole('button', { name: 'Make a new token' }).click();
        await expect(shown).toHaveValue(/^[A-Za-z0-9_-]{43}$/);
        expect(await shown.inputValue()).not.toBe(token);
        const old = await page.request.get(`/scim/v2/${orgId}/ServiceProviderConfig`, { headers: { Authorization: `Bearer ${token}` } });
        expect(old.status()).toBe(401);
    });

    test('an app made in the org is on its Apps list and opens', async ({ page }) => {
        const slug = slugOf('apps');
        await makeOrg(page, `Apps ${slug}`, slug);
        const app = appOf(page);
        await openTab(page, 'Apps');
        await app.getByRole('textbox', { name: 'Make an app in the org' }).fill(`stock-${slug}`);
        await app.getByRole('button', { name: 'Make', exact: true }).click();
        await page.waitForURL(/\/edit\/[0-9a-f-]+$/);
        await page.goto('/settings/orgs');
        await app.getByRole('listitem').filter({ hasText: `Apps ${slug}` }).getByRole('button', { name: 'Open' }).click();
        await page.waitForURL(/\/settings\/orgs\/[0-9a-f-]+$/);
        await openTab(page, 'Apps');
        const row = app.getByRole('listitem').filter({ hasText: `stock-${slug}` });
        await expect(row).toBeVisible();
        await row.getByRole('button', { name: 'Open', exact: true }).click();
        await page.waitForURL(/\/apps\/[0-9a-f-]+/);
        // Your apps, for an org member, lists the org on its Orgs tab, and the org opens its settings
        const home = new HomePage(page);
        await home.goto();
        await home.openTab('Orgs');
        await home.app.getByRole('button', { name: new RegExp(`^Apps ${slug}`) }).click();
        await page.waitForURL(/\/settings\/orgs\/[0-9a-f-]+$/);
    });
});

test.describe('Invites on Your apps', () => {
    /** alice makes an org and invites the email as a builder; the page says so */
    async function invited(page: Page, slug: string, email: string): Promise<void> {
        await makeOrg(page, `Waiting ${slug}`, slug);
        await invite(page, email, 'Builder');
        const app = appOf(page);
        await expect(app.getByText(`The invite was emailed to ${email}.`, { exact: false }).filter({ visible: true })).toBeVisible();
        await expect(app.getByText('If they already use Magnetic, the invite also waits on their Your apps.').filter({ visible: true })).toBeVisible();
    }

    /** A person of their own, signed in with the mock provider with a verified email, on Your apps */
    async function personWith(browser: Browser, email: string, name: string): Promise<{ page: Page; home: HomePage }> {
        await mockPerson({ sub: email, name, email });
        const context = await browser.newContext({ baseURL: test.info().project.use.baseURL });
        const page = await context.newPage();
        await page.goto('/signin');
        await page.locator('#page-app').getByRole('button', { name: 'Sign in with the mock provider' }).click();
        await page.waitForURL((url) => url.pathname === '/');
        const home = new HomePage(page);
        await expect(home.makeButton).toBeVisible();
        return { page, home };
    }

    test('an invite is emailed, waits on the invited person\'s Your apps, and joining opens the org', async ({ browser, context, page }) => {
        await signIn(context, 'alice');
        const slug = slugOf('join');
        const email = `joiner-${slug}@example.com`;
        // They signed in once before, so they have an account
        (await personWith(browser, email, 'Joan Joiner')).page.context().close();
        await invited(page, slug, email);
        const mail = (await mailSent()).filter((sent) => sent.to === email);
        expect(mail).toEqual([expect.objectContaining({ orgName: `Waiting ${slug}`, role: 'builder', link: expect.stringMatching(/\/invites\/[A-Za-z0-9_-]{43}$/) })]);
        const joan = await personWith(browser, email, 'Joan Joiner');
        await expect(joan.home.app.getByText('Orgs have invited you: see Orgs.').filter({ visible: true })).toBeVisible();
        await joan.home.openTab('Orgs');
        await expect(joan.home.app.getByText(`Join Waiting ${slug}`).filter({ visible: true })).toBeVisible();
        await expect(joan.home.app.getByText(/As a builder · from/).filter({ visible: true })).toBeVisible();
        await joan.home.app.getByRole('button', { name: 'Join', exact: true }).click();
        await joan.page.waitForURL(/\/settings\/orgs\/[0-9a-f-]+$/);
        await expect(appOf(joan.page).getByText('You are a builder here.').filter({ visible: true })).toBeVisible();
        // Back on Your apps: the org is listed and the invite gone
        await joan.home.goto();
        await expect(joan.home.app.getByText('Orgs have invited you: see Orgs.').filter({ visible: true })).toBeHidden();
        await joan.home.openTab('Orgs');
        await expect(joan.home.app.getByText(`Waiting ${slug}`, { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(joan.home.app.getByText(`Join Waiting ${slug}`).filter({ visible: true })).toBeHidden();
        await joan.page.context().close();
    });

    test('a declined invite goes from Your apps', async ({ browser, context, page }) => {
        await signIn(context, 'alice');
        const slug = slugOf('decline');
        const email = `decliner-${slug}@example.com`;
        await invited(page, slug, email);
        const dee = await personWith(browser, email, 'Dee Decliner');
        await dee.home.openTab('Orgs');
        await expect(dee.home.app.getByText(`Join Waiting ${slug}`).filter({ visible: true })).toBeVisible();
        await dee.home.app.getByRole('button', { name: 'Decline', exact: true }).click();
        await expect(dee.home.app.getByText(`Join Waiting ${slug}`).filter({ visible: true })).toBeHidden();
        await expect(dee.home.app.getByText('Invitations', { exact: true }).filter({ visible: true })).toBeHidden();
        await dee.page.context().close();
    });

    test('Your apps lists the person\'s orgs; one opens its settings, and Make an org opens the org page', async ({ context, home, page }) => {
        await signIn(context, 'alice');
        const slug = slugOf('listed');
        await makeOrg(page, `Listed ${slug}`, slug);
        await home.goto();
        await home.openTab('Orgs');
        await expect(home.app.getByText('Your orgs', { exact: true }).filter({ visible: true })).toBeVisible();
        await home.app.getByRole('button', { name: new RegExp(`^Listed ${slug}`) }).click();
        await page.waitForURL(/\/settings\/orgs\/[0-9a-f-]+$/);
        await expect(appOf(page).getByText('You are an owner here.').filter({ visible: true })).toBeVisible();
        // Back on Your apps, on the tab last shown
        await page.goto('/');
        await expect(home.tab('Orgs')).toHaveAttribute('aria-selected', 'true');
        await home.app.getByRole('button', { name: 'Make an org' }).click();
        await page.waitForURL(/\/settings\/orgs$/);
    });
});
