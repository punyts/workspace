import type { Page } from '@playwright/test';
import { AppPage, EditorPage, expect, HomePage, signIn, signInNew, test, uniqueName } from './fixtures.js';

/** Makes an org from /settings/orgs and waits for its page; answers its id */
async function makeOrg(page: Page, name: string, slug: string): Promise<string> {
    await page.goto('/settings/orgs');
    await page.getByLabel('Name', { exact: true }).fill(name);
    await page.getByLabel(/^Short name/).fill(slug);
    await page.getByRole('button', { name: 'Make', exact: true }).click();
    await page.waitForURL(/\/settings\/orgs\/[0-9a-f-]+$/);
    await expect(page.getByRole('heading', { name: 'Members' })).toBeVisible();
    return new URL(page.url()).pathname.split('/').pop() as string;
}

/** Makes an app in the org with a text field Greeting (value Hello) on its home screen; answers its id */
async function makeOrgApp(page: Page, orgId: string, name: string): Promise<string> {
    const origin = new URL(page.url()).origin;
    const made = await page.request.post(`/orgs/${orgId}/apps`, { headers: { Origin: origin, Accept: 'application/json' }, data: { name } });
    expect(made.status(), await made.text()).toBe(201);
    const appId = ((await made.json()) as { id: string }).id;
    const { revision } = (await (await page.request.get(`/edit/${appId}/screens`)).json()) as { revision: number };
    const operations = [{ op: 'add', path: '$.screens.home.children.body', key: 'greeting', value: { component: 'textField', _label: 'Greeting', value: 'Hello' } }];
    const written = await page.request.post(`/edit/${appId}/nodes`, { headers: { Origin: origin }, data: { operations, revision } });
    expect(written.status(), await written.text()).toBe(200);
    return appId;
}

test.describe('Mounts in the editor', () => {
    test.skip(({ viewport }) => (viewport?.width ?? 1440) < 760, 'Driven at desktop size: on a phone the panels are sheets over the app');

    test("a member shares a branch of their state of an org app; alice mounts it on the Mounts sheet and sees it live", async ({ browser, context, page }, info) => {
        // Arrange: a member of their own, alice's org with them in it, and an org app with a field everyone may use
        const memberContext = await browser.newContext({ baseURL: info.project.use.baseURL });
        const member = await memberContext.newPage();
        const person = await signInNew(member, info, 'mounter');
        await signIn(context, 'alice');
        const slug = uniqueName(info, 'mounts').toLowerCase();
        const orgId = await makeOrg(page, `Mounts ${slug}`, slug);
        await page.getByLabel('Email', { exact: true }).fill(person.email);
        await page.getByLabel('Role').selectOption({ label: 'Member' });
        await page.getByRole('button', { name: 'Make the invite link' }).click();
        await expect(page.getByText(`The invite was emailed to ${person.email}.`, { exact: false })).toBeVisible();
        const memberHome = new HomePage(member);
        await memberHome.goto();
        await memberHome.openTab('Orgs');
        await memberHome.app.getByRole('button', { name: 'Join', exact: true }).click();
        await member.waitForURL(/\/settings\/orgs\/[0-9a-f-]+$/);
        const appId = await makeOrgApp(page, orgId, `mount-${slug}`);
        const origin = new URL(page.url()).origin;
        expect((await page.request.post(`/orgs/${orgId}/apps/${appId}/open`, { headers: { Origin: origin }, data: { open: true } })).status()).toBeLessThan(300);

        // The member uses the app and changes the field in their own state of it
        await member.goto(`/apps/${appId}`);
        const memberField = new AppPage(member).app.getByRole('textbox', { name: 'Greeting', exact: true });
        await memberField.fill('From the member');
        await memberField.press('Tab');

        // Act: the member shares their home screen with alice, read only
        const members = (await (await member.request.get(`/orgs/${orgId}/members`)).json()) as { members: Array<{ userId: string; role: string }> };
        const memberId = members.members.find((entry) => entry.role !== 'owner' && entry.role !== 'admin')?.userId as string;
        const aliceId = members.members.find((entry) => entry.role === 'owner')?.userId as string;
        const shared = await member.request.post('/grants', { headers: { Origin: origin }, data: { subject: aliceId, address: `${memberId}/instance/${appId}`, prefix: '$.screens.home', rights: ['read'] } });
        expect(shared.status(), await shared.text()).toBe(201);

        // Assert: alice's Mounts sheet lists the layers, lowest first, and the share
        const editor = new EditorPage(page);
        await editor.goto(appId);
        await editor.button('Layers and mounts').click();
        await expect(editor.editor.getByText('The app as it is built')).toBeVisible();
        await expect(editor.editor.getByText('Your org’s defaults')).toBeVisible();
        await expect(editor.editor.getByText('Your state of the app')).toBeVisible();
        await expect(editor.editor.getByText('$.screens.home · Read only')).toBeVisible();

        // Act: alice mounts it
        await editor.editor.getByRole('button', { name: 'Mount', exact: true }).click();

        // Assert: it is a layer on top, read only, and nothing else is shared
        await expect(editor.editor.getByText('Mounted. It shows when you open the app.')).toBeVisible();
        await expect(editor.editor.getByText('Nothing of this app is shared with you yet.')).toBeVisible();
        await expect(editor.editor.getByText('$.screens.home · Read only')).toBeVisible();
        await expect(editor.button('Remove')).toBeVisible();

        // Act: alice opens the app
        const used = await context.newPage();
        await used.goto(`/apps/${appId}`);
        // her own app runs on the page itself, in #alone
        const aliceField = used.locator('#alone').getByRole('textbox', { name: 'Greeting', exact: true });

        // Assert: she sees the member's value through the mount, and their next change live
        await expect(aliceField).toHaveValue('From the member', { timeout: 15_000 });
        await memberField.fill('Changed by the member');
        await memberField.press('Tab');
        await expect(aliceField).toHaveValue('Changed by the member', { timeout: 15_000 });

        // Act: alice moves her own state over the mount, then removes the mount
        await editor.button('Move up').click();
        await expect(editor.editor.getByText('Order changed.')).toBeVisible();
        await editor.button('Remove').click();

        // Assert: the share can be mounted again, and the app shows alice's own state
        await expect(editor.editor.getByText('Mount removed.')).toBeVisible();
        await expect(editor.editor.getByRole('button', { name: 'Mount', exact: true })).toBeVisible();
        await expect(aliceField).toHaveValue('Hello', { timeout: 15_000 });
        await used.close();
        await memberContext.close();
    });
});
