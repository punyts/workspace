import { expect, signIn, test, uniqueName, verifyEmail } from './fixtures.js';

test.describe('The admin pages', () => {
    test.describe.configure({ mode: 'serial' });

    test('Admin shows on Your apps only for an admin', async ({ context, home }) => {
        await signIn(context, 'bob');
        await home.goto();
        await home.openTab('Profile');
        await expect(home.app.getByRole('button', { name: 'Connections' })).toBeVisible();
        await expect(home.app.getByRole('button', { name: 'Admin', exact: true })).toBeHidden();
        await home.openTab('Apps');
    });

    test('an admin reads feedback sent from the editor, marks it done, and gives a person agent use', async ({ context, home, page }, info) => {
        // Arrange: bob has an account (People lists him); erin is an admin, and sends a bug from an editor
        await signIn(context, 'bob');
        await signIn(context, 'erin');
        await verifyEmail('erin', 'admin@example.test');
        await home.goto();
        const editor = await home.makeApp(uniqueName(info, 'admin'));
        const text = `The frame jumps when I zoom (${info.project.name})`;
        await editor.button('Report a bug or send feedback').click();
        const box = editor.editor.getByLabel('Tell us');
        await box.fill(text);
        await box.blur();
        await editor.button('Send feedback').click();
        await expect(editor.editor.getByText('Thank you. It was sent.').filter({ visible: true })).toBeVisible();

        // Act: from Your apps to Admin
        await home.goto();
        await home.openTab('Profile');
        await home.app.getByRole('button', { name: 'Admin', exact: true }).click();

        // Assert: the overview, then the feedback on its tab
        const admin = page.locator('#page-app');
        await expect(admin.getByRole('heading', { name: 'Magnetic admin' })).toBeVisible();
        await expect(admin.getByText('Open feedback').filter({ visible: true })).toBeVisible();
        await admin.getByRole('tab', { name: 'Feedback' }).click();
        const item = admin.getByRole('listitem').filter({ hasText: text });
        await expect(item).toContainText('Bug');
        await item.getByRole('button', { name: 'Done' }).click();
        await expect(admin.getByText('Marked done.').filter({ visible: true })).toBeVisible();
        await expect(admin.getByText(text)).toBeHidden();
        await admin.getByRole('radio', { name: 'All', exact: true }).click();
        await expect(admin.getByRole('listitem').filter({ hasText: text }).getByRole('button', { name: 'Reopen' })).toBeVisible();

        // Act + Assert: People, and a gift to bob
        await admin.getByRole('tab', { name: 'People' }).click();
        await admin.getByRole('combobox', { name: 'Person' }).selectOption({ label: 'bob' });
        await admin.getByRole('textbox', { name: 'Dollars' }).fill('3');
        await admin.getByRole('textbox', { name: 'Why' }).fill('Beta tester');
        await admin.getByRole('button', { name: 'Give', exact: true }).click();
        await expect(admin.getByText('Gave bob $3.00 of agent use.').filter({ visible: true })).toBeVisible();
    });
});
