import { expect, signInNew, test, uniqueName } from './fixtures.js';

test.describe('Personas on the Profile tab', () => {
    test('a persona is made, used on this device with its mode and motion, renamed and deleted', async ({ home, page }, info) => {
        // A person of their own, so no other test sees their settings change
        await signInNew(page, info, 'persona');
        await home.goto();
        await home.openTab('Profile');
        await expect(home.notice('No personas yet.')).toBeVisible();
        // The settings menus name the look and language in use, the system's for a new person
        await expect(home.app.getByRole('combobox', { name: 'Appearance' }).first()).toHaveValue('system');
        await expect(home.app.getByRole('combobox', { name: 'Motion' }).first()).toHaveValue('system');
        await expect(home.app.getByRole('combobox', { name: 'Language' }).first()).toHaveValue('en');
        const form = home.app.getByRole('dialog');

        // A name the route refuses is said in the form
        await home.app.getByRole('button', { name: 'New persona' }).click();
        await form.getByLabel('Name').fill('my work');
        await form.getByRole('button', { name: 'Save' }).click();
        await expect(form.getByText(/starts with a letter/).filter({ visible: true })).toBeVisible();

        // Made: the page loads again with its card, which says what it sets
        await form.getByLabel('Name').fill('work');
        await form.getByRole('combobox', { name: 'Appearance' }).selectOption({ label: 'Dark' });
        await form.getByRole('combobox', { name: 'Motion' }).selectOption({ label: 'Reduced' });
        await Promise.all([page.waitForEvent('load'), form.getByRole('button', { name: 'Save' }).click()]);
        await home.openTab('Profile');
        await expect(home.app.getByText('Appearance: Dark · Motion: Reduced').filter({ visible: true })).toBeVisible();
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

test.describe("The editor's Appearance sheet", () => {
    test.skip(({ viewport }) => (viewport?.width ?? 1440) < 760, 'Driven at desktop size: on a phone the sheet covers the app');

    test('shows the look in use, sets motion and the persona this device uses, with the note while one is in use', async ({ home, page }, info) => {
        // Arrange: a person of their own with one persona, and an app of theirs
        await signInNew(page, info, 'editorpersona');
        const origin = new URL(page.url()).origin;
        const made = await page.request.post('/settings/person', { headers: { Origin: origin }, data: { personas: { work: { mode: 'dark' } } } });
        expect(made.status(), await made.text()).toBe(200);
        await home.goto();
        const editor = await home.makeApp(uniqueName(info, 'look'));
        await editor.button('Appearance and language').click();
        const persona = editor.editor.getByRole('combobox', { name: 'This device uses' });
        const note = editor.editor.getByText('This device uses a persona: what it sets wins over these settings.');
        await expect(persona).toHaveValue('-');
        await expect(note).toBeHidden();
        // the menus show the system's look while the settings keep it
        await expect(editor.editor.getByRole('combobox', { name: 'Appearance' })).toHaveValue('system');
        await expect(editor.editor.getByRole('combobox', { name: 'Motion' })).toHaveValue('system');
        await expect(editor.editor.getByRole('combobox', { name: 'Language' })).toHaveValue('en');

        // Act: reduced motion, then the persona
        await editor.editor.getByRole('combobox', { name: 'Motion' }).selectOption({ label: 'Reduced' });
        await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
        await persona.selectOption({ label: 'work' });

        // Assert: the persona's mode applies, the note shows, and both stay after a reload
        await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
        await expect(editor.editor.getByRole('combobox', { name: 'Appearance' })).toHaveValue('dark');
        await expect(note).toBeVisible();
        await page.reload();
        // the sheet open is in the address, so it opens again with the page
        await editor.ready();
        await expect(persona).toHaveValue('work');
        await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');

        // Act: back to the base settings
        await persona.selectOption({ label: 'The base settings' });

        // Assert
        await expect(page.locator('html')).toHaveAttribute('data-mode', 'system');
        await expect(note).toBeHidden();
    });
});
