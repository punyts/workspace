import { type EditorPage, expect, test } from './fixtures.js';
import { inspectorSuite } from './inspector.js';

test.describe("The inspector's name and Rename", () => {
    const suite = inspectorSuite();
    const { inspector, openSection, named, select, pathOf, settingsOf, revisionNow, writeElsewhere, panel, selectField } = suite;
    let editor: EditorPage;
    test.beforeEach(() => {
        editor = suite.editor();
    });

    test('a named part shows its name and where it is used; Rename rewrites the links to it, and Undo takes the rename back', async ({ page }) => {
        // Arrange: a field has a name, and Two hides by what is typed in it (a link reads what a part writes)
        const two = await pathOf(page, 'Two');
        const parent = two.replace(/\.children\.[^.]+$/, '');
        const one = `${parent}.children.hide`;
        await writeElsewhere(page, [
            { op: 'add', path: parent, key: 'hide', value: { component: 'textField', '@id': 'first', _label: 'Hide Two' } },
            { op: 'set', path: `${two}.<-hidden`, value: '#first.value' }
        ]);
        await selectField(page, 'Hide Two');
        await expect(named('first')).toBeVisible();
        const places = await inspector().usedIn();
        await expect(places.getByRole('button')).toHaveText(['text · Two']);

        // Act and Assert: a name with a space, then one another part has, are said in words and nothing is written
        await inspector().rename('first', 'opening line');
        await expect(editor.editor.getByText('A name has letters, digits, - and _ and no spaces', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(named('first')).toBeVisible();
        await inspector().rename('first', 'home');
        await expect(editor.editor.getByText('Another part is already named home', { exact: true }).filter({ visible: true })).toBeVisible();
        expect((await settingsOf(page, one))['@id']).toBe('first');

        // A free name is written with the link that names the part, in one step
        await inspector().rename('first', 'opening');
        await expect(named('opening')).toBeVisible();
        expect((await settingsOf(page, one))['@id']).toBe('opening');
        expect((await settingsOf(page, two))['<-hidden']).toBe('#opening.value');

        // Undo (Ctrl+Z) takes both back
        await editor.stepHistory('undo');
        await expect(named('first')).toBeVisible();
        expect((await settingsOf(page, one))['@id']).toBe('first');
        expect((await settingsOf(page, two))['<-hidden']).toBe('#first.value');

        // The place that uses the name selects its part
        await (await inspector().usedIn()).getByRole('button', { name: 'text · Two', exact: true }).click();
        await expect(panel().getByRole('textbox', { name: 'Text', exact: true })).toHaveValue('Two');
    });

    test('Rename changes only the targets that name the part, never a text that mentions the name, and a part in use keeps a name', async ({ page }) => {
        // Arrange: One has a name; a button hides it and writes a text that holds the name into a field
        const one = await pathOf(page, 'One');
        const parent = one.replace(/\.children\.[^.]+$/, '');
        await writeElsewhere(page, [
            { op: 'set', path: `${one}.@id`, value: 'first' },
            { op: 'add', path: parent, key: 'note', value: { component: 'textField', '@id': 'note', _label: 'Note' } },
            {
                op: 'add',
                path: parent,
                key: 'go',
                value: {
                    component: 'button',
                    _title: 'Go',
                    on: { press: [{ command: 'set', target: '#first.hidden', value: true }, { command: 'set', target: '#note.value', value: 'see #first' }] }
                }
            }
        ]);
        await select(page, 'One');
        await expect(named('first')).toBeVisible();
        await expect((await inspector().usedIn()).getByRole('button')).toHaveCount(1);

        // Act
        await inspector().rename('first', 'opening');

        // Assert: the target follows the name; the text the button writes is the person's and stays
        await expect(named('opening')).toBeVisible();
        expect((await settingsOf(page, `${parent}.children.go`))['on']).toEqual({
            press: [{ command: 'set', target: '#opening.hidden', value: true }, { command: 'set', target: '#note.value', value: 'see #first' }]
        });

        // An emptied name is not written while something names the part, and the line says why
        await inspector().rename('opening', '');
        await expect(editor.editor.getByText('This part is used in 1 places, so it keeps a name', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(named('opening')).toBeVisible();
        expect((await settingsOf(page, one))['@id']).toBe('opening');
    });

    test('the selected part is read again when the page reads the app at a later revision, so a change is not built from what the part was', async ({ page }) => {
        // Arrange: One is selected
        const one = await pathOf(page, 'One');
        const two = await pathOf(page, 'Two');
        await select(page, 'One');
        const text = panel().getByRole('textbox', { name: 'Text', exact: true });

        // Act: another writer changes the part; the page reads the new document and takes its revision
        await writeElsewhere(page, [{ op: 'set', path: `${one}._text`, value: 'Uno' }, { op: 'set', path: `${two}._text`, value: 'Dos' }]);
        await expect(editor.app.getByText('Uno', { exact: true }).filter({ visible: true })).toBeVisible();

        // Assert: the inspector shows the part as the app holds it, and the next change is written at once
        await expect(text).toHaveValue('Uno');
        await text.fill('Un');
        await text.press('Enter');
        await expect(editor.app.getByText('Un', { exact: true }).filter({ visible: true })).toBeVisible();
        expect((await settingsOf(page, two))['_text']).toBe('Dos');
    });

    test("text typed in a property survives a revision from another window, with its caret, and takes the app's value once left", async ({ page }) => {
        // Arrange: One selected with its Settings unfolded, its Text typed into and saved, the focus still in the field
        const one = await pathOf(page, 'One');
        const two = await pathOf(page, 'Two');
        await select(page, 'One');
        await openSection('Settings');
        const text = panel().getByRole('textbox', { name: 'Text', exact: true });
        await text.click();
        await text.press('End');
        await text.pressSequentially(' more');
        await expect.poll(async () => (await settingsOf(page, one))['_text']).toBe('One more');

        // Act: another window changes the part's text and its alignment, and Two; the page reads that revision
        await writeElsewhere(page, [{ op: 'set', path: `${one}._text`, value: 'Uno' }, { op: 'set', path: `${one}.align`, value: 'center' }, { op: 'set', path: `${two}._text`, value: 'Dos' }]);
        await expect(editor.app.getByText('Dos', { exact: true }).filter({ visible: true })).toBeVisible();

        // Assert: the field keeps the text typed and the focus, the other field shows the new revision
        await expect(panel().getByRole('combobox', { name: 'Align', exact: true })).toHaveValue('center');
        await expect(text).toHaveValue('One more');
        await expect(text).toBeFocused();

        // Act and Assert: typing goes on at the caret, after "One more"
        await text.pressSequentially('!');
        await expect(text).toHaveValue('One more!');
        await expect.poll(async () => (await settingsOf(page, one))['_text']).toBe('One more!');

        // Act and Assert: another change while typing, then the field left: it shows the app's value
        await writeElsewhere(page, [{ op: 'set', path: `${one}._text`, value: 'Una' }, { op: 'set', path: `${two}._text`, value: 'Dosa' }]);
        await expect(editor.app.getByText('Dosa', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(text).toHaveValue('One more!');
        await text.blur();
        await expect(text).toHaveValue('Una');
    });

    test('Escape leaves the name as it was, Ctrl+Z after a later change takes that change back first, and a part a rule names is not renamed', async ({ page }) => {
        // Arrange
        const one = await pathOf(page, 'One');
        await writeElsewhere(page, [{ op: 'set', path: `${one}.@id`, value: 'first' }]);
        await select(page, 'One');
        await expect(named('first')).toBeVisible();

        // Act and Assert: Escape writes nothing
        await named('first').click();
        await editor.editor.getByRole('textbox', { name: 'Rename', exact: true }).fill('other');
        await editor.editor.getByRole('textbox', { name: 'Rename', exact: true }).press('Escape');
        await expect(named('first')).toBeVisible();
        expect((await settingsOf(page, one))['@id']).toBe('first');

        // A rename, then a property changed: Ctrl+Z takes the later change back and leaves the name
        await inspector().rename('first', 'second');
        await expect(named('second')).toBeVisible();
        const text = panel().getByRole('textbox', { name: 'Text', exact: true });
        await text.fill('Uno');
        await text.press('Enter');
        await expect(editor.app.getByText('Uno', { exact: true }).filter({ visible: true })).toBeVisible();
        await text.blur();
        await editor.stepHistory('undo');
        await expect(editor.app.getByText('One', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(named('second')).toBeVisible();

        // A rule that names the part: the unit is listed, and Rename says why it is off
        const ruled = await page.request.post(`/edit/${editor.appId}/views/logic`, {
            data: { unit: 'rules.showAgain', revision: await revisionNow(page), value: { when: { path: '#second.hidden', is: true }, do: [{ command: 'set', target: '#second.hidden', value: false }] } },
            headers: { Origin: new URL(page.url()).origin }
        });
        expect(ruled.status(), await ruled.text()).toBe(200);
        await page.keyboard.press('Escape');
        await select(page, 'One');
        await expect(named('second')).toBeVisible();
        await expect((await inspector().usedIn()).getByText('rules.showAgain', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(panel().getByText('A rule names this part', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(named('second')).toBeDisabled();
    });
});
