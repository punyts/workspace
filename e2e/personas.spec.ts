import { expect, signInNew, test } from './fixtures.js';

test.describe('Personas on the Profile tab', () => {
    test('a persona is made, used on this device with its mode and motion, renamed and deleted', async ({ home, page }, info) => {
        // A person of their own, so no other test sees their settings change
        await signInNew(page, info, 'persona');
        await home.goto();
        await home.openTab('Profile');
        await expect(home.notice('No personas yet.')).toBeVisible();
        await expect(home.app.getByRole('combobox', { name: 'Motion' })).toBeVisible();
        const form = home.app.getByRole('dialog');

        // A name the route refuses is said in the form
        await home.app.getByRole('button', { name: 'New persona' }).click();
        await form.getByLabel('Name').fill('my work');
        await form.getByRole('button', { name: 'Save' }).click();
        await expect(form.getByText(/starts with a letter/)).toBeVisible();

        // Made: the page loads again with its card, which says what it sets
        await form.getByLabel('Name').fill('work');
        await form.getByRole('combobox', { name: 'Appearance' }).selectOption({ label: 'Dark' });
        await form.getByRole('combobox', { name: 'Motion' }).selectOption({ label: 'Reduced' });
        await Promise.all([page.waitForEvent('load'), form.getByRole('button', { name: 'Save' }).click()]);
        await home.openTab('Profile');
        await expect(home.app.getByText('Appearance: Dark · Motion: Reduced')).toBeVisible();
        await expect(page.locator('html')).toHaveAttribute('data-mode', 'system');

        // Used on this device: its mode and motion apply at once, and stay after a reload
        await home.app.getByRole('combobox', { name: 'This device uses' }).selectOption({ label: 'work' });
        await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
        await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
        await page.reload();
        await home.openTab('Profile');
        await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
        await expect(home.notice('This device uses a persona: what it sets wins over these settings.')).toBeVisible();

        // Renamed: this device follows it, and its mode is left to the base settings
        await home.app.getByRole('button', { name: /^work/ }).click();
        await expect(form.getByLabel('Name')).toHaveValue('work');
        await form.getByLabel('Name').fill('office');
        await form.getByRole('combobox', { name: 'Appearance' }).selectOption({ label: 'As in the base settings' });
        await Promise.all([page.waitForEvent('load'), form.getByRole('button', { name: 'Save' }).click()]);
        await home.openTab('Profile');
        await expect(home.app.getByRole('combobox', { name: 'This device uses' })).toHaveValue('office');
        await expect(page.locator('html')).toHaveAttribute('data-mode', 'system');
        await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');

        // Deleted: the device is on the base settings again
        await home.app.getByRole('button', { name: /^office/ }).click();
        await Promise.all([page.waitForEvent('load'), form.getByRole('button', { name: 'Delete' }).click()]);
        await home.openTab('Profile');
        await expect(home.notice('No personas yet.')).toBeVisible();
        await expect(page.locator('html')).toHaveAttribute('data-motion', 'system');
        await home.openTab('Apps');
    });
});
