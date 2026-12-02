import type { Page } from '@playwright/test';
import { expect, signIn, test } from './fixtures.js';

/** Writes nodes of an app the signed-in person may edit, as the editor's inspector does */
async function writeNodes(page: Page, appId: string, operations: unknown[]): Promise<void> {
    const origin = new URL(page.url()).origin;
    const { revision } = (await (await page.request.get(`/edit/${appId}/screens`)).json()) as { revision: number };
    const response = await page.request.post(`/edit/${appId}/nodes`, { headers: { Origin: origin }, data: { operations, revision } });
    expect(response.status()).toBe(200);
}

test.describe("Magnetic's own pages", () => {
    test.describe.configure({ mode: 'serial' });

    test('a person edits Your apps, keeps it in another language, and resets it', async ({ context, home, page }, info) => {
        // Each size its own person, so neither sees the other's change
        await signIn(context, info.project.name === 'desktop' ? 'frank' : 'gina');
        await home.goto();

        // Act: Edit Your apps, on the Profile tab, opens it in the editor
        await home.openTab('Profile');
        await home.app.getByRole('button', { name: 'Edit Your apps' }).click();
        await page.waitForURL(/\/edit\/[0-9a-f-]+$/);
        const homeId = new URL(page.url()).pathname.split('/').pop() as string;
        await writeNodes(page, homeId, [{ op: 'add', path: '$.screens.home.children.page', key: 'mine', before: 'brand', value: { component: 'text', _text: 'My corner of Magnetic' } }]);
        await home.goto();

        // Assert: the change shows, and stays in German
        await expect(home.app.getByText('My corner of Magnetic')).toBeVisible();
        await home.openTab('Profile');
        await home.app.getByRole('combobox').nth(1).selectOption({ label: 'Deutsch' });
        await home.openTab('Profil');
        await expect(home.app.getByRole('button', { name: 'Abmelden' })).toBeVisible();
        await expect(home.app.getByText('My corner of Magnetic')).toBeVisible();
        await home.app.getByRole('combobox').nth(1).selectOption({ label: 'English' });
        await home.openTab('Profile');
        await expect(home.app.getByRole('button', { name: 'Sign out' })).toBeVisible();

        // Act: Reset, confirmed in the page's dialog
        await home.app.getByRole('button', { name: 'Reset Your apps' }).click();
        await page.getByRole('dialog').getByRole('button', { name: 'Reset Your apps' }).click();

        // Assert: Magnetic's Your apps again, still on the tab last shown, which the reset keeps
        await expect(home.tab('Profile')).toHaveAttribute('aria-selected', 'true');
        await home.openTab('Apps');
        await expect(home.makeButton).toBeVisible();
        await expect(home.app.getByText('My corner of Magnetic')).toBeHidden();
    });
});
