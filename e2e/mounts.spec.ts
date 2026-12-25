import type { Page } from '@playwright/test';
import { EditorPage, expect, HomePage, signIn, signInNew, test, uniqueName } from './fixtures.js';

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

/** Makes an app in the org with a text field Greeting (value Hello) on its home screen; answers its id */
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

test.describe('Mounts in the editor', () => {
    test.skip(({ viewport }) => (viewport?.width ?? 1440) < 760, 'Driven at desktop size: on a phone the panels are sheets over the app');

    test("an admin shares a branch of their state of an org app on the Share sheet; alice mounts it on the Mounts sheet and sees it live", async ({ browser, context, page }, info) => {
        // Arrange: a person of their own, alice's org with them in it as an admin (who has the editor), and an org app
        // with a field everyone may use
        const memberContext = await browser.newContext({ baseURL: info.project.use.baseURL });
        const member = await memberContext.newPage();
        const person = await signInNew(member, info, 'mounter');
        await signIn(context, 'alice');
        const slug = uniqueName(info, 'mounts').toLowerCase();
        const orgId = await makeOrg(page, `Mounts ${slug}`, slug);
        const orgPage = page.locator('#page-app');
        await orgPage.getByRole('textbox', { name: 'Email', exact: true }).fill(person.email);
        await orgPage.getByRole('combobox', { name: 'Role', exact: true }).last().selectOption({ label: 'Admin' });
        await orgPage.getByRole('button', { name: 'Make the invite link' }).click();
        await expect(orgPage.getByText(`The invite was emailed to ${person.email}.`, { exact: false }).filter({ visible: true })).toBeVisible();
        const memberHome = new HomePage(member);
        await memberHome.goto();
        await memberHome.openTab('Orgs');
        await memberHome.app.getByRole('button', { name: 'Join', exact: true }).click();
        await member.waitForURL(/\/settings\/orgs\/[0-9a-f-]+$/);
        const appId = await makeOrgApp(page, orgId, `mount-${slug}`);
        const origin = new URL(page.url()).origin;
        expect((await page.request.post(`/orgs/${orgId}/apps/${appId}/open`, { headers: { Origin: origin }, data: { open: true } })).status()).toBeLessThan(300);

        // The admin uses the app and changes the field in their own state of it, which runs on the page itself (#page-app)
        await member.goto(`/apps/${appId}`);
        const memberField = member.locator('#page-app ui-embedded-app[live]').getByRole('textbox', { name: 'Greeting', exact: true });
        await memberField.fill('From the member');
        await memberField.press('Tab');

        // Act: the admin shares their home screen with alice, read only, on their editor's Share sheet
        const memberEditing = await memberContext.newPage();
        const memberEditor = new EditorPage(memberEditing);
        await memberEditor.goto(appId);
        await memberEditor.button('Share').click();
        await memberEditor.editor.getByRole('tab', { name: 'People', exact: true }).click();
        await expect(memberEditor.editor.getByText('Share part of your state with a person').filter({ visible: true })).toBeVisible();
        await memberEditor.editor.getByRole('textbox', { name: 'Path', exact: true }).fill('$.screens.home');
        await memberEditor.button('Share the branch').click();

        // Assert: the share is listed with its path and right
        await expect(memberEditor.editor.getByText('Shared. They can mount it on their Mounts sheet.').filter({ visible: true })).toBeVisible();
        await expect(memberEditor.editor.getByText('$.screens.home · Read only').filter({ visible: true })).toBeVisible();

        // Assert: alice's Mounts sheet lists the layers, lowest first, and the share
        const editor = new EditorPage(page);
        await editor.goto(appId);
        await editor.button('Layers and mounts').click();
        await expect(editor.editor.getByText('The app as it is built').filter({ visible: true })).toBeVisible();
        await expect(editor.editor.getByText('Your org’s defaults').filter({ visible: true })).toBeVisible();
        await expect(editor.editor.getByText('Your state of the app').filter({ visible: true })).toBeVisible();
        await expect(editor.editor.getByText('$.screens.home · Read only').filter({ visible: true })).toBeVisible();

        // Act: alice mounts it
        await editor.editor.getByRole('button', { name: 'Mount', exact: true }).click();

        // Assert: it is a layer on top, read only, and nothing else is shared
        await expect(editor.editor.getByText('Mounted. It shows when you open the app.').filter({ visible: true })).toBeVisible();
        await expect(editor.editor.getByText('Nothing of this app is shared with you yet.').filter({ visible: true })).toBeVisible();
        await expect(editor.editor.getByText('$.screens.home · Read only').filter({ visible: true })).toBeVisible();
        await expect(editor.button('Remove')).toBeVisible();

        // Act: alice opens the app
        const used = await context.newPage();
        await used.goto(`/apps/${appId}`);
        // her own app runs on the page itself, in #page-app
        const aliceField = used.locator('#page-app ui-embedded-app[live]').getByRole('textbox', { name: 'Greeting', exact: true });

        // Assert: she sees the member's value through the mount, and their next change live
        await expect(aliceField).toHaveValue('From the member', { timeout: 15_000 });
        await memberField.fill('Changed by the member');
        await memberField.press('Tab');
        await expect(aliceField).toHaveValue('Changed by the member', { timeout: 15_000 });

        // Act: alice moves her own state over the mount, then removes the mount
        await editor.button('Move up').click();
        await expect(editor.editor.getByText('Order changed.').filter({ visible: true })).toBeVisible();
        await editor.button('Remove').click();

        // Assert: the share can be mounted again, and the app shows alice's own state
        await expect(editor.editor.getByText('Mount removed.').filter({ visible: true })).toBeVisible();
        await expect(editor.editor.getByRole('button', { name: 'Mount', exact: true })).toBeVisible();
        await expect(aliceField).toHaveValue('Hello', { timeout: 15_000 });
        await used.close();
        await memberContext.close();
    });
});
