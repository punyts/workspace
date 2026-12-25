import type { Browser, Locator, Page } from '@playwright/test';
import { expect, seedDataset, signIn, test, uniqueName } from './fixtures.js';

const nameOf = (stem: string): string => `${stem}-${Date.now().toString(36)}`;

/** A page of another dev user, signed in on a context of its own */
async function pageOf(browser: Browser, user: string) {
    const context = await browser.newContext({ baseURL: test.info().project.use.baseURL, viewport: test.info().project.use.viewport ?? null });
    await signIn(context, user);
    return { context, page: await context.newPage() };
}

/** The Data page's app */
const appOf = (page: Page): Locator => page.locator('#page-app');

/** What the page says after a change: its success notice, or its refusal */
const notice = (page: Page): Locator => appOf(page).locator('ui-alert').getByRole('status');
const refusal = (page: Page): Locator => appOf(page).locator('ui-alert').getByRole('alert');

/** Opens the Data page on one of the workspace's datasets, from its row in the list of datasets */
async function openDataset(page: Page, dataset: string): Promise<Locator> {
    await page.goto('/settings/data');
    const app = appOf(page);
    await app.getByRole('row').filter({ hasText: dataset }).getByRole('button', { name: 'Open', exact: true }).click();
    await page.waitForURL((url) => url.searchParams.get('d') === dataset);
    await expect(app.getByRole('heading', { name: dataset, level: 3 })).toBeVisible();
    return app;
}

/** Shares the opened dataset with an email or an org's short name */
async function share(app: Locator, to: string): Promise<void> {
    await app.getByRole('textbox', { name: "Share with (an email, or an org's short name)" }).fill(to);
    await app.getByRole('button', { name: 'Share', exact: true }).click();
}

test.describe('Data', () => {
    test.beforeEach(async ({ context }) => {
        await signIn(context, 'alice');
    });

    test('home opens the Data page', async ({ home, page }) => {
        await home.goto();
        await home.openTab('Profile');
        await home.app.getByRole('button', { name: 'Data', exact: true }).click();
        await page.waitForURL(/\/settings\/data$/);
        await expect(appOf(page).getByRole('heading', { name: 'Data', level: 1 })).toBeVisible();
        await expect(appOf(page).getByRole('heading', { name: "This workspace's datasets" })).toBeVisible();
    });

    test('a dataset is shared by email, shows for the other person, and stops being shared', async ({ browser, page }) => {
        // Arrange: alice has a dataset; bob has signed in once and has a verified email
        const bob = await pageOf(browser, 'bob');
        await seedDataset({ user: 'bob', email: 'bob-data@example.test', dataset: nameOf('bobs'), records: { a: { name: 'A' } } });
        const dataset = nameOf('prices');
        await seedDataset({ user: 'alice', email: 'alice-data@example.test', dataset, records: { tea: { name: 'Tea' }, coffee: { name: 'Coffee' } } });

        // Act: alice shares it with bob
        const app = await openDataset(page, dataset);
        // in the list of datasets (not on a phone) and under the opened dataset's name
        await expect(app.getByText(`2 records · model ${dataset}-item`).filter({ visible: true }).last()).toBeVisible();
        await expect(app.getByText('Not shared with anyone.').filter({ visible: true })).toBeVisible();
        await share(app, 'bob-data@example.test');

        // Assert: both sides see it
        await expect(notice(page)).toHaveText(`${dataset} is shared with bob (bob-data@example.test). Their apps can read it now.`);
        const shared = app.getByRole('listitem').filter({ hasText: 'bob (bob-data@example.test)' });
        await expect(shared).toBeVisible();
        await bob.page.goto('/settings/data');
        const row = appOf(bob.page).getByRole('row').filter({ hasText: dataset });
        await expect(row).toContainText('alice (alice-data@example.test)');
        await expect(row).toContainText(`"dataset":"${dataset}"`);

        // Act: alice stops sharing it
        await shared.getByRole('button', { name: 'Stop sharing' }).click();

        // Assert
        await expect(notice(page)).toHaveText(`${dataset} is no longer shared with them.`);
        await expect(app.getByText('Not shared with anyone.').filter({ visible: true })).toBeVisible();
        await bob.page.reload();
        await expect(appOf(bob.page).getByRole('heading', { name: 'Data', level: 1 })).toBeVisible();
        await expect(appOf(bob.page).getByRole('row').filter({ hasText: dataset })).toHaveCount(0);
        await bob.context.close();
    });

    test("the editor's Shared data panel lists what was shared with the workspace, and pressing one asks the agent", async ({ browser, home, page }, info) => {
        // Arrange: bob shares a dataset with alice
        const bob = await pageOf(browser, 'bob');
        const dataset = nameOf('stock');
        await seedDataset({ user: 'alice', email: 'alice-data@example.test', dataset: nameOf('own'), records: { a: { name: 'A' } } });
        await seedDataset({ user: 'bob', email: 'bob-data@example.test', dataset, records: { bolt: { name: 'Bolt' } } });
        await share(await openDataset(bob.page, dataset), 'alice-data@example.test');
        await expect(notice(bob.page)).toContainText(`${dataset} is shared with alice`);
        await bob.context.close();

        // Act
        await home.goto();
        const editor = await home.makeApp(uniqueName(info, 'reads'));
        await editor.button('Shared data (D)').click();

        // Assert
        await expect(editor.editor.getByText('Datasets other people and orgs shared with this workspace', { exact: false }).filter({ visible: true })).toBeVisible();
        const card = editor.editor.getByText(dataset, { exact: true });
        await expect(card).toBeVisible();
        await expect(editor.editor.getByText('shared by bob · name string').first()).toBeVisible();
        await expect(editor.button('Manage data')).toBeVisible();
        await card.click();
        await expect(editor.app.getByText(`Show the dataset ${dataset} that bob shared in this app.`).filter({ visible: true })).toBeVisible({ timeout: 30_000 });
        void page;
    });

    test('an email nobody has is refused with the reason', async ({ page }) => {
        const dataset = nameOf('lonely');
        await seedDataset({ user: 'alice', email: 'alice-data@example.test', dataset, records: { a: { name: 'A' } } });
        await share(await openDataset(page, dataset), 'nobody@example.test');
        await expect(refusal(page)).toHaveText('No one in Magnetic has the verified email nobody@example.test.');
    });
});
