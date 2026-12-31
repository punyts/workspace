import type { Locator, Page } from '@playwright/test';
import { EditorPage, expect, HomePage, signIn, test, uniqueName } from './fixtures.js';

/** The stand-in outside API and OAuth provider of the test server */
const API = `http://127.0.0.1:${Number(process.env['E2E_PORT'] ?? 4390) + 3}`;

const nameOf = (stem: string): string => `${stem}-${Date.now().toString(36)}`;

/** The Connections page's app */
const appOf = (page: Page): Locator => page.locator('#page-app');

/** What the page says after a change, or why it refused */
const notice = (page: Page): Locator => appOf(page).locator('ui-alert').getByRole('status');
const refusal = (page: Page): Locator => appOf(page).locator('ui-alert').getByRole('alert');

/** The innermost panel of the page that holds `inside`: a section such as Make a connection, or the connection opened */
const panelWith = (page: Page, inside: Locator): Locator => appOf(page).locator('ui-panel').filter({ has: inside }).last();

/** Make a connection, at the foot of the page */
const makeForm = (page: Page, button = 'Make the connection'): Locator => panelWith(page, page.getByRole('button', { name: button }));

/** The connection opened on the page, under its name */
const opened = (page: Page, name: string): Locator => panelWith(page, page.getByRole('heading', { name, level: 2, exact: true }));

/** Fills Make a connection (its sign-in by the kind's value) and presses Make, without waiting for the answer */
async function fillAndMake(page: Page, name: string, baseUrl: string, kind = 'none', fields: Record<string, string> = {}, button = 'Make the connection'): Promise<void> {
    const form = makeForm(page, button);
    await form.getByRole('textbox', { name: 'Name', exact: true }).fill(name);
    await form.getByRole('textbox', { name: /^(Base URL|Basis-URL)$/ }).fill(baseUrl);
    if (kind !== 'none') await form.getByRole('combobox', { name: 'Sign-in', exact: true }).selectOption(kind);
    for (const [label, value] of Object.entries(fields)) await form.getByRole('textbox', { name: label, exact: true }).fill(value);
    await form.getByRole('button', { name: button }).click();
}

/** Makes a connection from the page's form: the page opens it */
async function make(page: Page, name: string, kind: string, fields: Record<string, string>): Promise<Locator> {
    await page.goto('/settings/connections');
    await fillAndMake(page, name, API, kind, fields);
    await expect(notice(page)).toHaveText(`The connection ${name} is made. Add its endpoints.`);
    const section = opened(page, name);
    await expect(section).toBeVisible();
    return section;
}

/** Adds an endpoint to the connection opened */
async function addEndpoint(page: Page, connection: string, name: string, path: string): Promise<void> {
    const section = opened(page, connection);
    await section.getByText('Add an endpoint', { exact: true }).click();
    await section.getByRole('textbox', { name: 'Name', exact: true }).fill(name);
    await section.getByRole('textbox', { name: 'Path', exact: true }).fill(path);
    await section.getByRole('button', { name: 'Add the endpoint' }).click();
    await expect(notice(page)).toHaveText('The endpoint is added.');
    await expect(opened(page, connection).getByRole('row', { name: new RegExp(`^${name} `) })).toBeVisible();
}

test.describe('Connections', () => {
    test.beforeEach(async ({ context }) => {
        await signIn(context, 'alice');
    });

    test('Your apps leads to the Connections page', async ({ home, page }) => {
        await home.goto();
        await home.openTab('Profile');
        await home.app.getByRole('button', { name: 'Connections' }).click();
        await page.waitForURL(/\/settings\/connections$/);
        await expect(appOf(page).getByRole('heading', { name: 'Connections', level: 1 })).toBeVisible();
    });

    test('a connection with a key: its endpoint tried, and the key never on the page', async ({ page }) => {
        const name = nameOf('weather');
        const section = await make(page, name, 'key', { 'Header or parameter name': 'X-Api-Key', 'Key or client secret': 'k-e2e' });
        await expect(section.getByText('A key in the X-Api-Key header: set.').filter({ visible: true })).toBeVisible();
        await addEndpoint(page, name, 'today', '/today/{city}');
        const tried = opened(page, name);
        await tried.getByRole('combobox', { name: 'Endpoint', exact: true }).selectOption({ label: 'today' });
        await tried.getByRole('textbox', { name: 'Params, such as city=oslo&units=metric' }).fill('city=oslo');
        await tried.getByRole('button', { name: 'Try', exact: true }).click();
        await expect(tried.getByText('Answered 200:').filter({ visible: true })).toBeVisible();
        await expect(tried.locator('ui-code-block')).toContainText('"today"');
        await expect(tried.locator('ui-code-block')).toContainText('"snow"');
        expect(await page.content()).not.toContain('k-e2e');
        const values = await Promise.all((await appOf(page).getByRole('textbox').all()).map((field) => field.inputValue()));
        expect(values).not.toContain('k-e2e');
    });

    test('an address that is not allowed, or a bad name, is refused with the reason', async ({ page }) => {
        await page.goto('/settings/connections');
        await fillAndMake(page, nameOf('ok'), 'ftp://files.example.com');
        await expect(refusal(page)).toHaveText('The address cannot be called: only https addresses are called');
    });

    test('an OAuth connection is connected through the provider, then called with its token', async ({ page }) => {
        const name = nameOf('profile');
        const section = await make(page, name, 'oauth-code', { 'Client id': 'magnetic', 'Token URL': `${API}/token`, 'Sign-in URL (for Connect)': `${API}/authorize`, 'Key or client secret': 'cs-e2e' });
        await expect(section.getByText(/not connected yet/).filter({ visible: true })).toBeVisible();
        await section.getByRole('button', { name: 'Connect', exact: true }).click();
        // Connect leaves through the server for the provider, which sends the person straight back
        await expect(notice(page)).toHaveText(`${name} is connected.`);
        await expect(opened(page, name).getByText(/; connected\./).filter({ visible: true })).toBeVisible();
        await addEndpoint(page, name, 'me', '/me');
        await opened(page, name).getByRole('button', { name: 'Try', exact: true }).click();
        await expect(opened(page, name).locator('ui-code-block')).toContainText('"Ada"');
    });

    test('a connection is deleted only with the box ticked', async ({ page }) => {
        const name = nameOf('gone');
        const section = await make(page, name, 'none', {});
        await section.getByText('Delete the connection', { exact: true }).click();
        await section.getByRole('button', { name: 'Delete', exact: true }).click();
        await expect(refusal(page)).toBeVisible();
        await expect(opened(page, name)).toBeVisible();
        await opened(page, name).getByRole('checkbox').check();
        await opened(page, name).getByRole('button', { name: 'Delete', exact: true }).click();
        await expect(notice(page)).toHaveText(`The connection ${name} is deleted.`);
        await expect(appOf(page).getByRole('row').filter({ hasText: name })).toHaveCount(0);
    });

    test("the page speaks the browser's language to someone who chose none", async ({ browser }) => {
        const context = await browser.newContext({ baseURL: test.info().project.use.baseURL, locale: 'de-DE' });
        await signIn(context, 'carol');
        const page = await context.newPage();
        const name = nameOf('wetter');
        await page.goto('/settings/connections');
        await expect(appOf(page).getByRole('heading', { name: 'Verbindungen', level: 1 })).toBeVisible();
        await fillAndMake(page, name, API, 'none', {}, 'Verbindung anlegen');
        await expect(notice(page)).toHaveText(`Die Verbindung ${name} ist angelegt. Füge ihre Endpunkte hinzu.`);
        await expect(opened(page, name).getByText('Keine Anmeldung.').filter({ visible: true })).toBeVisible();
        await context.close();
    });
});

test.describe('Connections in the editor', () => {
    test.beforeEach(async ({ context }) => {
        await signIn(context, 'alice');
    });

    test('the panel lists the endpoints, and pressing one asks the agent; the top bar names the workspace', async ({ home, page }, info) => {
        const name = nameOf('forecast');
        await make(page, name, 'none', {});
        await addEndpoint(page, name, 'today', '/today/{city}');
        await home.goto();
        const editor = await home.makeApp(uniqueName(info, 'calls'));
        await expect(editor.editor.getByText('Yours', { exact: true }).filter({ visible: true })).toBeVisible();
        await editor.button('Connections (C)').click();
        await expect(editor.editor.getByText('The outside APIs this app can call.', { exact: false }).filter({ visible: true })).toBeVisible();
        const card = editor.editor.getByText(`${name} · today`, { exact: true });
        await expect(card).toBeVisible();
        await expect(editor.editor.getByText(/^GET 127\.0\.0\.1:\d+\/today\/\{city\} · city$/).first()).toBeVisible();
        await expect(editor.button('Manage connections')).toBeVisible();
        expect(await page.content()).not.toContain('k-e2e');
        await card.click();
        // The scripted agent puts the request on the app's first screen
        await expect(editor.app.getByText(`Show what the today endpoint of the ${name} connection answers in this app.`).filter({ visible: true })).toBeVisible({ timeout: 30_000 });
    });
});

test.describe('An org that turns connections off', () => {
    test.beforeEach(async ({ context }) => {
        await signIn(context, 'alice');
    });

    test("its Connections page and its apps' editor say so, and Try is gone", async ({ page }) => {
        const slug = nameOf('quiet');
        const app = appOf(page);
        const tabs = new HomePage(page);
        await page.goto('/settings/orgs');
        await app.getByRole('textbox', { name: 'Name', exact: true }).fill(`Quiet ${slug}`);
        await app.getByRole('textbox', { name: /^Short name/ }).fill(slug);
        await app.getByRole('button', { name: 'Make', exact: true }).click();
        await page.waitForURL(/\/settings\/orgs\/[0-9a-f-]+$/);
        const org = page.url();
        // The policy, on by default, is turned off
        await tabs.openTab('Policies');
        const allowed = app.getByRole('switch', { name: 'The org’s apps may call outside APIs through its connections' });
        await expect(allowed).toBeChecked();
        await allowed.uncheck();
        await app.getByRole('button', { name: 'Save', exact: true }).click();
        await expect(notice(page)).toHaveText('Saved.');
        await expect(tabs.tab('Policies')).toHaveAttribute('aria-selected', 'true');
        await expect(app.getByRole('switch', { name: 'The org’s apps may call outside APIs through its connections' })).not.toBeChecked();
        // The org's connections: an endpoint shows, but cannot be tried
        await page.goto('/settings/connections');
        await app.getByRole('combobox', { name: 'Workspace', exact: true }).selectOption({ label: `Quiet ${slug}` });
        await expect(app.getByText(`Quiet ${slug} has turned connections off`, { exact: false }).filter({ visible: true })).toBeVisible();
        const name = nameOf('blocked');
        await fillAndMake(page, name, API);
        await expect(notice(page)).toHaveText(`The connection ${name} is made. Add its endpoints.`);
        await addEndpoint(page, name, 'today', '/today/{city}');
        await expect(opened(page, name).getByRole('button', { name: 'Try', exact: true })).toHaveCount(0);
        // An app of the org: the editor names the org, and its panel says connections are off
        await page.goto(org);
        await tabs.openTab('Apps');
        await app.getByRole('textbox', { name: 'Make an app in the org' }).fill(`calls-${slug}`);
        await app.getByRole('button', { name: 'Make', exact: true }).click();
        await page.waitForURL(/\/edit\/[0-9a-f-]+$/);
        const editor = new EditorPage(page);
        await editor.ready();
        await expect(editor.editor.getByText(`Quiet ${slug}`, { exact: true }).filter({ visible: true })).toBeVisible();
        await editor.button('Connections (C)').click();
        await expect(editor.editor.getByText('This org has turned connections off: its apps cannot call outside APIs.').filter({ visible: true })).toBeVisible();
        await expect(editor.editor.getByText(`${name} · today`, { exact: true }).filter({ visible: true })).toBeVisible();
    });
});
