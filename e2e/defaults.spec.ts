import type { Page } from '@playwright/test';
import { AppPage, EditorPage, expect, HomePage, signIn, signInNew, test, uniqueName } from './fixtures.js';

/** Makes an org from /settings/orgs and waits for its page; answers its id */
async function makeOrg(page: Page, name: string, slug: string): Promise<string> {
    await page.goto('/settings/orgs');
    const app = page.locator('#page-app');
    await app.getByRole('textbox', { name: 'Name', exact: true }).fill(name);
    await app.getByRole('textbox', { name: /^Short name/ }).fill(slug);
    await app.getByRole('button', { name: 'Make', exact: true }).click();
    await page.waitForURL(/\/settings\/orgs\/[0-9a-f-]+$/);
    await expect(app.getByRole('button', { name: 'Make the invite link' })).toBeVisible();
    return new URL(page.url()).pathname.split('/').pop() as string;
}

/** Makes an app in the org with a text field Greeting (value Hello) on its home screen, as a builder of it; answers its id */
async function makeOrgApp(page: Page, orgId: string, name: string): Promise<string> {
    const origin = new URL(page.url()).origin;
    const made = await page.request.post(`/orgs/${orgId}/apps`, { headers: { Origin: origin, Accept: 'application/json' }, data: { name } });
    expect(made.status(), await made.text()).toBe(201);
    const appId = ((await made.json()) as { id: string }).id;
    const { revision } = (await (await page.request.get(`/edit/${appId}/source`)).json()) as { revision: number };
    const operations = [{ op: 'add', path: '$.screens.home.children.body', key: 'greeting', value: { component: 'textField', _label: 'Greeting', value: 'Hello' } }];
    const written = await page.request.post(`/edit/${appId}/nodes`, { headers: { Origin: origin }, data: { operations, revision } });
    expect(written.status(), await written.text()).toBe(200);
    return appId;
}

test.describe("An org's team defaults", () => {
    test.skip(({ viewport }) => (viewport?.width ?? 1440) < 760, 'Driven at desktop size: on a phone the panels are sheets over the app');

    test("a builder's change in Team defaults mode is a member's starting value, and reaches them live", async ({ browser, context, page }, info) => {
        // Arrange: a member of their own, with an account, then alice's org, the invite, and an org app with a field
        const memberContext = await browser.newContext({ baseURL: info.project.use.baseURL });
        const member = await memberContext.newPage();
        const person = await signInNew(member, info, 'member');
        await signIn(context, 'alice');
        const slug = uniqueName(info, 'defaults').toLowerCase();
        const orgId = await makeOrg(page, `Defaults ${slug}`, slug);
        const orgPage = page.locator('#page-app');
        await orgPage.getByRole('textbox', { name: 'Email', exact: true }).fill(person.email);
        await orgPage.getByRole('combobox', { name: 'Role', exact: true }).last().selectOption({ label: 'Member' });
        await orgPage.getByRole('button', { name: 'Make the invite link' }).click();
        await expect(orgPage.getByText(`The invite was emailed to ${person.email}.`, { exact: false }).filter({ visible: true })).toBeVisible();
        const memberHome = new HomePage(member);
        await memberHome.goto();
        await memberHome.openTab('Orgs');
        await memberHome.app.getByRole('button', { name: 'Join', exact: true }).click();
        await member.waitForURL(/\/settings\/orgs\/[0-9a-f-]+$/);
        await expect(member.locator('#page-app').getByText('You are a member here.').filter({ visible: true })).toBeVisible();
        const appId = await makeOrgApp(page, orgId, `greet-${slug}`);

        // Act: alice opens the app to everyone in the org, and turns on Team defaults on the Share sheet. The switch reloads
        // the editor, and Playwright's Chromium never shows a page reached by a cross-document view transition, so alice
        // asks for reduced motion, which loads the page without one
        await page.emulateMedia({ reducedMotion: 'reduce' });
        const editor = new EditorPage(page);
        await editor.goto(appId);
        await editor.button('Share').click();
        await editor.editor.getByRole('switch', { name: 'Everyone in the org may open and use it', exact: true }).click();
        await expect(editor.editor.getByText('Everyone in the org may open and use it now.').filter({ visible: true })).toBeVisible();
        await editor.editor.getByRole('switch', { name: 'Edit the team defaults', exact: true }).click();
        await page.waitForURL(/\/edit\/[0-9a-f-]+\?defaults=1$/);
        await editor.ready();
        await expect(page.locator('body')).toHaveAttribute('data-run', 'defaults');

        // Assert: the Share sheet says the editor runs the defaults
        await editor.button('Share').click();
        await expect(editor.editor.getByRole('switch', { name: 'Edit the team defaults', exact: true })).toBeChecked();
        await editor.button('Close').click();

        // Act: alice changes the field in the preview, using the app
        await editor.closeLibrary();
        const closeChat = editor.button('Close the chat');
        if (await closeChat.isVisible()) await closeChat.click();
        await editor.button('Use the app (V)').filter({ visible: true }).first().click();
        await expect.poll(() => editor.tool()).toBe('use');
        const builderField = editor.app.getByRole('textbox', { name: 'Greeting', exact: true });
        await expect(builderField).toHaveValue('Hello');
        await builderField.fill('Good morning');
        await builderField.press('Tab');

        // Assert: the member opens the app and starts from the default
        await member.goto(`/apps/${appId}`);
        const memberField = new AppPage(member).app.getByRole('textbox', { name: 'Greeting', exact: true });
        await expect(memberField).toHaveValue('Good morning', { timeout: 15_000 });

        // Act: alice changes the default again
        await builderField.fill('Good evening');
        await builderField.press('Tab');

        // Assert: the member sees it live, without reloading
        await expect(memberField).toHaveValue('Good evening', { timeout: 15_000 });
        await memberContext.close();
    });
});
