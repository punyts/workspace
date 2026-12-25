import type { Browser, Locator, Page } from '@playwright/test';
import { AppPage, EditorPage, expect, HomePage, seedDataApp, seedDataset, signIn, test } from './fixtures.js';

/** docs/design/statenet-requests.md, R3c: a person using Alice's app asks for a change, and Alice decides it */

const nameOf = (stem: string): string => `${stem}-${Date.now().toString(36)}`;

/** A page of another dev user, signed in on a context of its own */
async function personPage(browser: Browser, user: string, viewport: { width: number; height: number } | null): Promise<Page> {
    const context = await browser.newContext({ baseURL: test.info().project.use.baseURL, ...(viewport !== null && { viewport }) });
    await signIn(context, user);
    return context.newPage();
}

/** A use link to the app, made in its Share panel */
async function useLink(page: Page, appId: string): Promise<string> {
    const editor = new EditorPage(page);
    await editor.goto(appId);
    await editor.button('Share').click();
    const rights = editor.editor.getByRole('combobox').filter({ hasText: 'use it, with their own data' });
    await rights.selectOption({ label: 'use it, with their own data' });
    await editor.button('Make link').click();
    await expect(editor.editor.getByText('Link made. Copy it and send it.').filter({ visible: true })).toBeVisible();
    const url = /(https?:\/\/\S+\/s\/[A-Za-z0-9_-]+)/.exec((await editor.editor.getByText(/\/s\/[A-Za-z0-9_-]+/).first().textContent()) ?? '')?.[1];
    expect(url, 'the link in the Share panel').toBeDefined();
    return url as string;
}

/** The page's app: the Data and Requests pages are apps run in the page */
const appOf = (page: Page): Locator => page.locator('#page-app');

/** What the page says after a change, or why it refused */
const notice = (page: Page): Locator => appOf(page).locator('ui-alert').getByRole('status');
const refusal = (page: Page): Locator => appOf(page).locator('ui-alert').getByRole('alert');

/** A waiting request's row on the Requests page, by its dataset */
const requestRow = (page: Page, dataset: string): Locator => appOf(page).getByRole('row').filter({ hasText: dataset });

/** Alice's dataset set to wait for her approval on the Data page, opened from its row */
async function waitForApproval(page: Page, dataset: string): Promise<void> {
    await page.goto('/settings/data');
    const app = appOf(page);
    await app.getByRole('row').filter({ hasText: dataset }).getByRole('button', { name: 'Open', exact: true }).click();
    await page.waitForURL((url) => url.searchParams.get('d') === dataset);
    await app.getByRole('radio', { name: 'Their changes wait for your approval' }).check();
    await app.getByRole('button', { name: 'Save', exact: true }).click();
    await expect(notice(page)).toHaveText(`Saved for ${dataset}. People using your apps get it with their next change.`);
}

test.describe('Requests', () => {
    let dataset: string;
    let appId: string;
    let bob: Page;
    let bobsApp: AppPage;

    test.beforeEach(async ({ browser, context, page }) => {
        // Arrange: alice's app on her menu, set to wait for her approval, opened by bob through a use link
        await signIn(context, 'alice');
        await page.goto('/');
        dataset = nameOf('menu');
        await seedDataset({ user: 'alice', email: 'alice-requests@example.test', dataset, records: { tea: { name: 'Tea' } } });
        appId = await seedDataApp({ user: 'alice', app: nameOf('menu-app'), dataset, key: 'tea', field: 'name', value: 'Green tea' });
        await waitForApproval(page, dataset);
        const url = await useLink(page, appId);
        bob = await personPage(browser, 'bob', page.viewportSize());
        await bob.goto(url);
        bobsApp = new AppPage(bob);
        await expect(bobsApp.app.getByRole('heading', { name: 'Tea', exact: true })).toBeVisible();
    });

    test.afterEach(async () => {
        await bob.context().close();
    });

    test("bob's change waits, Your apps tells alice, and her approval reaches bob's app", async ({ page, home }) => {
        // Act: bob changes the record
        await bobsApp.app.getByRole('button', { name: 'Change it' }).click();

        // Assert: it is sent for approval and not saved
        await expect(bobsApp.app.getByText('Sent for approval.').filter({ visible: true })).toBeVisible();
        await expect(bobsApp.app.getByRole('heading', { name: 'Tea', exact: true })).toBeVisible();

        // Act: alice follows the alert on Your apps to the request
        await expect(async () => {
            await home.goto();
            await expect(home.app.getByText('1 changes people asked for wait for your approval.').filter({ visible: true })).toBeVisible({ timeout: 1_000 });
        }).toPass({ timeout: 15_000 });
        await home.app.getByRole('button', { name: 'Review them' }).click();
        await page.waitForURL(/\/requests$/);
        const row = requestRow(page, dataset);
        await expect(row).toContainText('bob');
        await row.getByRole('button', { name: 'Open', exact: true }).click();

        // Assert: the record as it is and as asked
        const app = appOf(page);
        await expect(app.getByText('The record tea', { exact: true }).filter({ visible: true })).toBeVisible();
        const change = app.getByRole('row').filter({ hasText: 'name' }).filter({ hasText: 'Green tea' });
        await expect(change).toContainText('"Tea"');
        await expect(change).toContainText('"Green tea"');

        // Act
        await app.getByRole('button', { name: 'Approve' }).click();

        // Assert: saved, gone from the list, and live in bob's app
        await expect(notice(page)).toHaveText(`The change to ${dataset} is saved.`);
        await expect(requestRow(page, dataset)).toHaveCount(0);
        await expect(bobsApp.app.getByRole('heading', { name: 'Green tea', exact: true })).toBeVisible();
    });

    test("a change alice rejects with a note is not saved, and is no longer waiting", async ({ page }) => {
        // Arrange
        await bobsApp.app.getByRole('button', { name: 'Change it' }).click();
        await expect(bobsApp.app.getByText('Sent for approval.').filter({ visible: true })).toBeVisible();
        const row = requestRow(page, dataset);
        await expect(async () => {
            await page.goto('/requests');
            await expect(row).toBeVisible({ timeout: 1_000 });
        }).toPass({ timeout: 15_000 });
        await row.getByRole('button', { name: 'Open', exact: true }).click();
        await page.waitForURL(/\/requests\/.+/);
        const href = new URL(page.url()).pathname;

        // Act
        await appOf(page).getByRole('textbox', { name: 'A note for them (optional)' }).fill('We keep the name');
        await appOf(page).getByRole('button', { name: 'Reject' }).click();

        // Assert
        await expect(notice(page)).toHaveText(`The change to ${dataset} is rejected.`);
        await page.goto(href);
        await expect(refusal(page)).toHaveText('That request is no longer waiting.');
        await expect(bobsApp.app.getByRole('heading', { name: 'Tea', exact: true })).toBeVisible();
    });
});
