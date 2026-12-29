import { type EditorPage, expect, test } from './fixtures.js';
import { inspectorSuite } from './inspector.js';

test.describe("The inspector's keys and Undo", () => {
    const suite = inspectorSuite();
    const { inspector, openTab, select, yOf, pathOf, settingsOf, writeElsewhere, panel, withAbout, selectPart, choice, goTo, removes, onOf } = suite;
    let editor: EditorPage;
    test.beforeEach(() => {
        editor = suite.editor();
    });

    test('a change after the app changed elsewhere is not written: the part is read again and the person is told in their words', async ({ page }) => {
        // Arrange: One is selected; another writer changes the app while the page's write is on its way, after the
        // page read the revision it sends
        const two = await pathOf(page, 'Two');
        await select(page, 'One');
        let raced = false;
        await page.route(`**/edit/${editor.appId}/nodes`, async (route) => {
            if (route.request().method() === 'POST' && !raced) {
                raced = true;
                await writeElsewhere(page, [{ op: 'set', path: `${two}._text`, value: 'Deux' }]);
            }
            await route.continue();
        });
        const text = panel().getByRole('textbox', { name: 'Text', exact: true });

        // Act
        await text.fill('Uno');
        await text.press('Enter');

        // Assert: said in words, nothing written; the field keeps what was typed while it has the focus, and once left
        // shows what the app holds
        await expect(editor.editor.getByText('This changed somewhere else. It was read again; try once more.', { exact: true }).filter({ visible: true })).toBeVisible();
        await text.blur();
        await expect(text).toHaveValue('One');
        await expect(editor.app.getByText('One', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(editor.app.getByText('Deux', { exact: true }).filter({ visible: true })).toBeVisible();
        await page.unroute(`**/edit/${editor.appId}/nodes`);

        // Once more, and it is written
        await text.fill('Uno');
        await text.press('Enter');
        await expect(editor.app.getByText('Uno', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(editor.app.getByText('Deux', { exact: true }).filter({ visible: true })).toBeVisible();
    });

    test("the Delete key removes the selected part from the app", async ({ page }) => {
        // Arrange
        await select(page, 'One');

        // Act
        await page.keyboard.press('Delete');

        // Assert: gone, the other part kept, nothing selected
        await expect(editor.app.getByText('One', { exact: true }).filter({ visible: true })).toHaveCount(0);
        await expect(editor.app.getByText('Two', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(panel().getByRole('textbox', { name: 'Text', exact: true })).toHaveCount(0);
    });

    test('the Delete key removes the selected part, and it stays removed', async ({ page }) => {
        // Arrange
        await select(page, 'Two');

        // Act
        await page.keyboard.press('Delete');

        // Assert
        await expect(editor.app.getByText('Two', { exact: true }).filter({ visible: true })).toHaveCount(0);
        await page.reload();
        await editor.ready();
        await expect(editor.app.getByText('One', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(editor.app.getByText('Two', { exact: true }).filter({ visible: true })).toHaveCount(0);
    });

    test('Alt+Up moves the selected part before the one above it, and Alt+Down back', async ({ page }) => {
        // Arrange
        await expect.poll(async () => (await yOf('Two')) - (await yOf('One'))).toBeGreaterThan(0);
        await select(page, 'Two');

        // Act and Assert
        await page.keyboard.press('Alt+ArrowUp');
        await expect.poll(async () => (await yOf('One')) - (await yOf('Two'))).toBeGreaterThan(0);
        await page.keyboard.press('Alt+ArrowDown');
        await expect.poll(async () => (await yOf('Two')) - (await yOf('One'))).toBeGreaterThan(0);
    });

    test('Escape lets go of the selection, and the inspector says how to select', async ({ page }) => {
        // Arrange
        await select(page, 'One');

        // Act
        await page.keyboard.press('Escape');

        // Assert
        await expect(panel().getByRole('textbox', { name: 'Text', exact: true })).toHaveCount(0);
        await expect(panel().getByText('Press S, then click a part of the app to see its properties.').filter({ visible: true })).toBeVisible();
    });

    test('a part of the screen just left is let go of, and the inspector says how to select', async ({ page }) => {
        // Arrange: One on the home screen selected, and a button beside it that goes to About
        test.skip((page.viewportSize()?.width ?? 1440) < 760, 'the Use tool is pressed from the desktop toolbar');
        await withAbout(page, { go: { component: 'button', _title: 'Go', on: { press: { command: 'navigate', target: 'about' } } } });
        await select(page, 'One');

        // Act: the app is used, and the button goes to About
        await editor.button('Use the app (V)').filter({ visible: true }).first().click();
        await expect.poll(() => editor.tool()).toBe('use');
        await editor.app.getByRole('button', { name: 'Go', exact: true }).click();
        await expect(editor.app.getByText('About here', { exact: true }).filter({ visible: true })).toBeVisible();

        // Assert: back on the Select tool, nothing of the home screen is selected any more
        await editor.button('Select a part of the app (S)').filter({ visible: true }).first().click();
        await expect.poll(() => editor.tool()).toBe('select');
        await expect(panel().getByRole('textbox', { name: 'Text', exact: true })).toHaveCount(0);
        await expect(panel().getByText('Press S, then click a part of the app to see its properties.').filter({ visible: true })).toBeVisible();
    });

    test('three Ctrl+Zs take three changes back, and Ctrl+Shift+Z makes them again', async ({ page }) => {
        // Arrange: a button given Go to a screen, then an Undo action, then its first action removed
        const go = `${await withAbout(page, { go: { component: 'button', _title: 'Go' } })}.children.go`;
        await selectPart(page, editor.app.getByRole('button', { name: 'Go', exact: true }));
        await choice('Add…').selectOption({ label: 'Go to a screen' });
        await goTo().selectOption({ label: 'Go to About' });
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'navigate', target: 'about' } });
        await choice('Add…').selectOption({ label: 'Undo' });
        const both = { press: [{ command: 'navigate', target: 'about' }, { command: 'undo' }] };
        await expect.poll(() => onOf(page, go)).toEqual(both);
        await panel().getByRole('button', { name: 'Remove action 1 of When pressed', exact: true }).click();
        await expect.poll(async () => JSON.stringify(await onOf(page, go))).not.toContain('navigate');

        // Act and Assert: the first Ctrl+Z brings the action back, the second takes the Undo action away, the third the first action
        await editor.stepHistory('undo');
        await expect.poll(() => onOf(page, go)).toEqual(both);
        await editor.stepHistory('undo');
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'navigate', target: 'about' } });
        await editor.stepHistory('undo');
        await expect.poll(() => onOf(page, go)).toBeUndefined();

        // Act and Assert: Ctrl+Shift+Z makes the first two again
        await editor.stepHistory('redo');
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'navigate', target: 'about' } });
        await editor.stepHistory('redo');
        await expect.poll(() => onOf(page, go)).toEqual(both);

        // A property typed is a step of its own: Ctrl+Z takes it back and leaves the actions
        await openTab('Properties');
        const title = panel().getByRole('textbox', { name: 'Title', exact: true });
        await title.fill('Away');
        await title.press('Enter');
        await expect.poll(async () => (await settingsOf(page, go))['_title']).toBe('Away');
        await title.blur();
        await editor.stepHistory('undo');
        await expect.poll(async () => (await settingsOf(page, go))['_title']).toBe('Go');
        expect(await onOf(page, go)).toEqual(both);
    });
});
