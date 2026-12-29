import { type EditorPage, expect, selectedInfo, test, editorRead } from './fixtures.js';
import { inspectorSuite } from './inspector.js';

test.describe("The inspector's actions and links", () => {
    const suite = inspectorSuite();
    const { inspector, openTab, openSection, named, select, pathOf, settingsOf, revisionNow, writeElsewhere, panel, withAbout, selectPart, choice, onOf, selectIn, rendered, useTheApp, chooseWith, actField } = suite;
    let editor: EditorPage;
    test.beforeEach(() => {
        editor = suite.editor();
    });

    test('Set a value writes a place chosen with a value that fits it and the value typed; Switch a value on or off flips a yes or no; both work when the app is used', async ({ page }) => {
        // Arrange: a button, a field with no name, a named switch and a number field beside One
        const parent = await withAbout(page, {
            go: { component: 'button', _title: 'Go' },
            who: { component: 'textField', _label: 'Name' },
            done: { component: 'switchField', '@id': 'done', _label: 'Done' },
            count: { component: 'numberField', _label: 'Count' }
        });
        const go = `${parent}.children.go`;
        await selectPart(page, editor.app.getByRole('button', { name: 'Go', exact: true }));
        const before = await revisionNow(page);

        // Act: Add… › Set a value; nothing is written until Where is chosen
        await choice('Add…').selectOption({ label: 'Set a value' });
        await expect(panel().locator('ui-text').filter({ hasText: /^Set a value$/ }).filter({ visible: true })).toBeVisible();
        await expect(actField('Where')).toHaveValue('_unset');
        await actField('Where').selectOption({ label: 'Name › value' });

        // Assert: written with an empty text in one write (Add… wrote nothing), and the field is named in the same write
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'set', target: '#name.value', value: '' } });
        expect(await revisionNow(page)).toBe(before + 1);
        expect((await settingsOf(page, `${parent}.children.who`))['@id']).toBe('name');
        const setTo = panel().getByRole('textbox', { name: 'Set to, action 1 of When pressed', exact: true });
        await expect(setTo).toBeVisible();
        // The action reads top to bottom: its sentence, Where, Set to, then its Remove, and Add… after it
        const tops = await Promise.all(
            [
                panel().locator('ui-text').filter({ hasText: /^Set a value$/ }).filter({ visible: true }),
                actField('Where'),
                setTo,
                panel().getByRole('button', { name: 'Remove action 1 of When pressed', exact: true }),
                choice('Add…')
            ].map(async (each) => (await each.boundingBox())?.y ?? Number.NaN)
        );
        expect(tops).toEqual([...tops].sort((a, b) => a - b));

        // Act and Assert: the value typed is written once typing pauses
        await setTo.fill('Ada');
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'set', target: '#name.value', value: 'Ada' } });

        // Act: Add… › Switch a value on or off offers only yes or no places
        await choice('Add…').selectOption({ label: 'Switch a value on or off' });
        await expect(actField('Where', 2).locator('option').filter({ hasText: 'Name › value' })).toHaveCount(0);
        await actField('Where', 2).selectOption({ label: 'Done › checked' });

        // Assert
        await expect.poll(() => onOf(page, go)).toEqual({ press: [{ command: 'set', target: '#name.value', value: 'Ada' }, { command: 'toggle', target: '#done.checked' }] });
        await expect(panel().locator('ui-text').filter({ hasText: /^Switch a value on or off$/ }).filter({ visible: true })).toBeVisible();
        await expect(actField('Where', 2)).toHaveValue(/^w[0-9]+$/);

        // Act and Assert: a number typed is written as a number (Count's Value takes a number or a text, so its Max)
        await choice('Add…').selectOption({ label: 'Set a value' });
        await actField('Where', 3).selectOption({ label: 'Count › max' });
        const count = panel().getByRole('spinbutton', { name: 'Set to, action 3 of When pressed', exact: true });
        await count.fill('5');
        await expect.poll(() => (onOf(page, go) as Promise<{ press: unknown[] }>).then((on) => on.press[2])).toEqual({ command: 'set', target: '#count.max', value: 5 });

        // Act: the app is used and the button pressed
        await rendered(page, '"target":"#count.max","value":5');
        await useTheApp();
        await editor.app.getByRole('button', { name: 'Go', exact: true }).click();

        // Assert
        await expect(editor.app.getByRole('textbox', { name: 'Name', exact: true })).toHaveValue('Ada');
        await expect(editor.app.getByRole('switch', { name: 'Done', exact: true })).toBeChecked();
        await expect(editor.app.getByRole('spinbutton', { name: 'Count', exact: true })).toHaveAttribute('aria-valuemax', '5');

        // Act: a text typed, then its Where changed before typing pauses; then another action's number typed
        await selectPart(page, editor.app.getByRole('button', { name: 'Go', exact: true }));
        await panel().getByRole('textbox', { name: 'Set to, action 1 of When pressed', exact: true }).fill('Bob');
        await actField('Where').selectOption({ label: 'Done › checked' });
        await expect.poll(() => (onOf(page, go) as Promise<{ press: unknown[] }>).then((on) => on.press[0])).toEqual({ command: 'set', target: '#done.checked', value: true });
        // The fields are drawn anew for the new place (its value a switch) before the number is typed
        await expect(panel().getByRole('switch', { name: 'Set to, action 1 of When pressed', exact: true })).toBeVisible();
        await panel().getByRole('spinbutton', { name: 'Set to, action 3 of When pressed', exact: true }).fill('7');

        // Assert: the text typed is written to no place, not the new one nor the number's
        await expect.poll(() => (onOf(page, go) as Promise<{ press: unknown[] }>).then((on) => on.press[2])).toEqual({ command: 'set', target: '#count.max', value: 7 });
        expect(await onOf(page, go)).toEqual({ press: [{ command: 'set', target: '#done.checked', value: true }, { command: 'toggle', target: '#done.checked' }, { command: 'set', target: '#count.max', value: 7 }] });

        // Act: pressed again
        await rendered(page, '"target":"#count.max","value":7');
        await useTheApp();
        await editor.app.getByRole('button', { name: 'Go', exact: true }).click();

        // Assert: set on, then switched off; the count's Max is 7
        await expect(editor.app.getByRole('spinbutton', { name: 'Count', exact: true })).toHaveAttribute('aria-valuemax', '7');
        await expect(editor.app.getByRole('switch', { name: 'Done', exact: true })).not.toBeChecked();
    });

    test('the editor logs no error to the console as it loads and while a Set a value text is typed and left', async ({ page }) => {
        // Arrange: a button and a field beside One, and every console error from the editor's load on
        const parent = await withAbout(page, {
            go: { component: 'button', _title: 'Go' },
            who: { component: 'textField', _label: 'Name' },
            done: { component: 'switchField', '@id': 'done', _label: 'Done' }
        });
        const errors: string[] = [];
        page.on('console', (message) => {
            if (message.type() === 'error') errors.push(message.text());
        });
        page.on('pageerror', (error) => errors.push(error.message));
        await page.reload();
        await editor.ready();
        await editor.closeLibrary();
        await selectPart(page, editor.app.getByRole('button', { name: 'Go', exact: true }));

        // Act: Set a value on Name › Value, a text typed, then another action added while the text keeps the focus
        await choice('Add…').selectOption({ label: 'Set a value' });
        await actField('Where').selectOption({ label: 'Name › value' });
        const setTo = panel().getByRole('textbox', { name: 'Set to, action 1 of When pressed', exact: true });
        await setTo.click();
        await setTo.pressSequentially('Ada');
        await expect.poll(() => onOf(page, `${parent}.children.go`)).toEqual({ press: { command: 'set', target: '#name.value', value: 'Ada' } });
        await choice('Add…').selectOption({ label: 'Switch a value on or off' });
        await expect(actField('Where', 2)).toBeVisible();
        await panel().getByText('When pressed', { exact: true }).filter({ visible: true }).click();
        await setTo.blur();

        // Assert
        await expect(setTo).toHaveValue('Ada');
        expect(errors).toEqual([]);
    });

    test('Show or hide a part names the part chosen, writes how it is shown, and the part hides and shows when the app is used', async ({ page }) => {
        // Arrange: a button and a text with no name beside One
        const parent = await withAbout(page, { go: { component: 'button', _title: 'Go' }, secret: { component: 'text', _text: 'Secret' } });
        const go = `${parent}.children.go`;
        await selectPart(page, editor.app.getByRole('button', { name: 'Go', exact: true }));

        const before = await revisionNow(page);

        // Act: Add… › Show or hide a part, Hide it, then the part
        await choice('Add…').selectOption({ label: 'Show or hide a part' });
        await expect(actField('Show or hide')).toHaveValue('toggle');
        await actField('Show or hide').selectOption({ label: 'Hide it' });
        await chooseWith(actField('Part'), 'text · Secret');

        // Assert: hides the text in one write (nothing before the part), named in the same write
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'set', target: '#secret.hidden', value: true } });
        expect(await revisionNow(page)).toBe(before + 1);
        expect((await settingsOf(page, `${parent}.children.secret`))['@id']).toBe('secret');
        await expect(actField('Show or hide')).toHaveValue('hide');

        // Act and Assert: pressed in the app it hides the text
        await rendered(page, '"target":"#secret.hidden","value":true');
        await useTheApp();
        await editor.app.getByRole('button', { name: 'Go', exact: true }).click();
        await expect(editor.app.getByText('Secret', { exact: true }).filter({ visible: true })).toBeHidden();

        // Act and Assert: Show it writes it shown, and pressed in the app it shows the text again
        await selectPart(page, editor.app.getByRole('button', { name: 'Go', exact: true }));
        await actField('Show or hide').selectOption({ label: 'Show it' });
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'set', target: '#secret.hidden', value: false } });
        await rendered(page, '"target":"#secret.hidden","value":false');
        await useTheApp();
        await editor.app.getByRole('button', { name: 'Go', exact: true }).click();
        await expect(editor.app.getByText('Secret', { exact: true }).filter({ visible: true })).toBeVisible();

        // Act and Assert: Show it or hide it in turn is a toggle
        await selectPart(page, editor.app.getByRole('button', { name: 'Go', exact: true }));
        await actField('Show or hide').selectOption({ label: 'Show it or hide it in turn' });
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'toggle', target: '#secret.hidden' } });

        // Act: the app is used and the button pressed twice
        await rendered(page, '"command":"toggle","target":"#secret.hidden"');
        await useTheApp();
        await editor.app.getByRole('button', { name: 'Go', exact: true }).click();

        // Assert
        await expect(editor.app.getByText('Secret', { exact: true }).filter({ visible: true })).toBeHidden();
        await editor.app.getByRole('button', { name: 'Go', exact: true }).click();
        await expect(editor.app.getByText('Secret', { exact: true }).filter({ visible: true })).toBeVisible();
    });

    test('Tell a part to… lists the parts with commands in words, writes the command chosen, keeps it when another part has it, and the field is emptied when the app is used', async ({ page }) => {
        // Arrange: a button and a field with no name holding a name
        const parent = await withAbout(page, { go: { component: 'button', _title: 'Go' }, who: { component: 'textField', _label: 'Name', value: 'Ada' } });
        const go = `${parent}.children.go`;
        // A toast region of the app node, named: a screen tells it by its path
        await writeElsewhere(page, [{ op: 'set', path: '$.app.toasts', value: { component: 'toastRegion', '@id': 'toasts', messages: { saved: { _text: 'Saved' } } } }]);
        await selectPart(page, editor.app.getByRole('button', { name: 'Go', exact: true }));
        const before = await revisionNow(page);

        // Act: Add… › Tell a part to…; What offers nothing until the part is chosen
        await choice('Add…').selectOption({ label: 'Tell a part to…' });
        await expect(actField('What').locator('option')).toHaveText(['What…']);
        await expect(actField('Part').locator('option').first()).toHaveText('Part…');
        await expect(actField('Part').locator('option').filter({ hasText: 'This part' })).toHaveCount(1);
        await chooseWith(actField('Part'), 'textField · Name');
        await expect(actField('What').locator('option')).toHaveText(['What…', 'check its fields', 'put it back as it was', 'put the cursor in it', 'empty it']);
        await actField('What').selectOption({ label: 'put the cursor in it' });

        // Assert: the field is told by its name, written with it in one write
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'focus', target: '#name' } });
        expect(await revisionNow(page)).toBe(before + 1);
        expect((await settingsOf(page, `${parent}.children.who`))['@id']).toBe('name');

        // Act and Assert: another command; then the button itself, which can take the focus too, keeps it
        await actField('What').selectOption({ label: 'empty it' });
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'clear', target: '#name' } });
        await actField('Part').selectOption({ label: 'This part' });
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'focus' } });
        await chooseWith(actField('Part'), 'textField · Name');
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'focus', target: '#name' } });
        await actField('What').selectOption({ label: 'empty it' });
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'clear', target: '#name' } });

        // Act: the app's toast region told to show, written with its first message
        await choice('Add…').selectOption({ label: 'Tell a part to…' });
        await chooseWith(actField('Part', 2), 'toastRegion');
        await actField('What', 2).selectOption({ label: 'show' });

        // Assert: by its path, with the only key it may show, and no Nothing to choose
        await expect.poll(() => onOf(page, go)).toEqual({ press: [{ command: 'clear', target: '#name' }, { command: 'show', target: '$.app.toasts', value: 'saved' }] });
        await expect(actField('Value', 2).locator('option')).toHaveText(['saved']);

        // Act: the app is used and the button pressed
        await rendered(page, '"command":"show","target":"$.app.toasts"');
        await useTheApp();
        await editor.app.getByRole('button', { name: 'Go', exact: true }).click();

        // Assert
        await expect(editor.app.getByRole('textbox', { name: 'Name', exact: true })).toHaveValue('');
        await expect(editor.app.getByText('Saved', { exact: true }).filter({ visible: true })).toBeVisible();
    });

    test('Tell a part to… offers the form around a button as The form around it, and a part linked to a switch is not set on its own change', async ({ page }) => {
        // Arrange: a form with a field and a button in its actions, and a switch linked to a named one
        const parent = await withAbout(page, {
            entry: { component: 'form', children: { who: { component: 'textField', _label: 'Name', required: true } }, actions: { component: 'button', _title: 'Send' } },
            done: { component: 'switchField', '@id': 'done', _label: 'Done' },
            mirror: { component: 'switchField', _label: 'Mirror', '<-checked': '#done.checked' }
        });
        await selectPart(page, editor.app.getByRole('button', { name: 'Send', exact: true }));

        // Act
        await choice('Add…').selectOption({ label: 'Tell a part to…' });
        await actField('Part').selectOption({ label: 'The form around it' });
        await actField('What').selectOption({ label: 'check its fields' });

        // Assert
        await expect.poll(() => onOf(page, `${parent}.children.entry.actions`)).toEqual({ press: { command: 'validate', target: '$parent' } });

        // Act and Assert: pressed in the app, the form checks its fields and the empty required one is marked
        await rendered(page, '"command":"validate","target":"$parent"');
        await useTheApp();
        await editor.app.getByRole('button', { name: 'Send', exact: true }).click();
        await expect(editor.app.getByRole('textbox', { name: 'Name', exact: true })).toHaveAttribute('aria-invalid', 'true');

        // Act and Assert: on its own change the mirror is offered no Where that sets what it links to
        if ((page.viewportSize()?.width ?? 1440) < 760) return;
        await selectIn(page, editor.app.getByText('Mirror', { exact: true }));
        await openTab('Events');
        await choice('Add something that happens when…').selectOption({ label: 'it changes' });
        await choice('Add…').selectOption({ label: 'Switch a value on or off' });
        const where = actField('Where', 1, 'When it changes');
        await expect(where.locator('option').filter({ hasText: 'Done › checked' })).toHaveCount(0);
    });

    test("on a phone a text is linked to another part's value from the sheet, shows it, and Unlink brings its own text back", async ({ page }) => {
        test.skip((page.viewportSize()?.width ?? 1440) >= 760, 'The inspector as a sheet, below 760px');
        // Arrange: a named field holding a name, and a text beside it
        const parent = await withAbout(page, { name: { component: 'textField', '@id': 'name', _label: 'Name', value: 'Ada' }, echo: { component: 'text', _text: 'Echo' } });
        const echo = `${parent}.children.echo`;
        await select(page, 'Echo');

        // Act: Show data in… Text, From: Parts of this screen, Field: Name › Value
        await inspector().showDataIn('Text');
        await choice('From').selectOption({ label: 'Parts of this screen' });
        await choice('Field').selectOption({ label: 'Name › Value' });

        // Assert: the linked line says where the text reads from and that it is not translated; the app shows the name
        await expect(panel().getByText('Text: Name › Value', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(panel().getByText('A linked text is not translated', { exact: true }).filter({ visible: true })).toBeVisible();
        expect(await settingsOf(page, echo)).toEqual({ component: 'text', '<-_text': '#name.value' });
        await expect(editor.app.getByText('Ada', { exact: true }).filter({ visible: true })).toBeVisible();

        // Act: Unlink
        await panel().getByRole('button', { name: 'Unlink', exact: true }).click();

        // Assert: the text it had comes back, in its own field
        await expect(panel().getByRole('textbox', { name: 'Text', exact: true })).toHaveValue('Echo');
        expect(await settingsOf(page, echo)).toEqual({ component: 'text', _text: 'Echo' });
        await expect(editor.app.getByText('Echo', { exact: true }).filter({ visible: true })).toBeVisible();
    });

    test('Show data in… opens the link chooser with the focus on From, then Field, Escape closes it keeping the selection, Undo takes a link back, and a linked text follows the field', async ({ page }) => {
        // Arrange: a named field holding a name, and a text beside it
        const parent = await withAbout(page, { name: { component: 'textField', '@id': 'name', _label: 'Name', value: 'Ada' }, echo: { component: 'text', _text: 'Echo' } });
        const echo = `${parent}.children.echo`;
        await select(page, 'Echo');
        const link = (): Promise<void> => inspector().showDataIn('Text');

        // Act: Show data in… Text opens the chooser under Text on Properties
        await link();

        // Assert: From is shown; Field is drawn before Cancel and waits for a group
        await expect(editor.editor.getByRole('tab', { name: 'Properties', exact: true })).toHaveAttribute('aria-selected', 'true');
        await expect(choice('From')).toBeVisible();
        await expect(choice('Field')).toBeDisabled();
        const fieldTop = (await choice('Field').boundingBox())?.y ?? Number.NaN;
        const cancelTop = (await panel().getByRole('button', { name: 'Cancel', exact: true }).boundingBox())?.y ?? Number.NaN;
        expect(fieldTop).toBeLessThan(cancelTop);

        // Act and Assert: Escape from From closes the chooser and keeps the part selected
        await page.keyboard.press('Escape');
        await expect(choice('From')).toHaveCount(0);
        await expect(panel().getByRole('textbox', { name: 'Text', exact: true })).toHaveValue('Echo');

        // Act and Assert: a group chosen moves the focus to Field; the link written, Undo takes it back
        await link();
        await choice('From').selectOption({ label: 'Parts of this screen' });
        await expect(choice('Field')).toBeEnabled();
        await choice('Field').selectOption({ label: 'Name › Value' });
        await expect(panel().getByText('Text: Name › Value', { exact: true }).filter({ visible: true })).toBeVisible();
        await editor.stepHistory('undo');
        await expect(panel().getByRole('textbox', { name: 'Text', exact: true })).toHaveValue('Echo');
        expect(await settingsOf(page, echo)).toEqual({ component: 'text', _text: 'Echo' });

        // Linked again, the text follows what is typed into the field when the app is used
        if ((page.viewportSize()?.width ?? 1440) < 760) return;
        await link();
        await choice('From').selectOption({ label: 'Parts of this screen' });
        await choice('Field').selectOption({ label: 'Name › Value' });
        await expect(editor.app.getByText('Ada', { exact: true }).filter({ visible: true })).toBeVisible();
        await editor.button('Use the app (V)').filter({ visible: true }).first().click();
        await expect.poll(() => editor.tool()).toBe('use');
        await editor.app.getByRole('textbox', { name: 'Name', exact: true }).fill('Grace');
        await expect(editor.app.getByText('Grace', { exact: true }).filter({ visible: true })).toBeVisible();
    });

    test("Undo of a link puts back the text's translations the link dropped", async ({ page }) => {
        // Arrange: a named field, and a text beside it translated into German
        const parent = await withAbout(page, { name: { component: 'textField', '@id': 'name', _label: 'Name', value: 'Ada' }, echo: { component: 'text', _text: 'Echo' } });
        const echo = `${parent}.children.echo`;
        const translated = await page.request.post(`/edit/${editor.appId}/views/locale`, {
            data: { revision: await revisionNow(page), language: 'de', writes: [{ tree: 'home', op: 'set', path: `root${echo.slice('$.screens.home'.length)}._text`, value: 'Widerhall' }] },
            headers: { Origin: new URL(page.url()).origin }
        });
        expect(translated.status(), await translated.text()).toBe(200);
        // The translation as the editor reads it for the part it selects
        const germanOf = async (): Promise<unknown> => (await selectedInfo(page))?.translations?.['_text']?.['de'];
        await select(page, 'Echo');
        await expect.poll(germanOf).toBe('Widerhall');

        // Act: the text linked to the field drops its translation
        await inspector().showDataIn('Text');
        await choice('From').selectOption({ label: 'Parts of this screen' });
        await choice('Field').selectOption({ label: 'Name › Value' });
        await expect(panel().getByText('Text: Name › Value', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect.poll(germanOf).toBeUndefined();
        await editor.stepHistory('undo');

        // Assert: the text is its own again, with its German translation back
        await expect(panel().getByRole('textbox', { name: 'Text', exact: true })).toHaveValue('Echo');
        await expect.poll(germanOf).toBe('Widerhall');
        expect(await settingsOf(page, echo)).toEqual({ component: 'text', _text: 'Echo' });
        await panel().getByRole('button', { name: /^Translations/ }).click();
        await expect(panel().getByRole('textbox', { name: 'Text in German', exact: true })).toHaveValue('Widerhall');
    });

    test('a property nothing in an app without data fits is told so, and Open Statenet shows the Statenet view', async ({ page }) => {
        // Arrange: a link in an app with no dataset: no record its Params could link to, and no list to link to the row
        // chosen in. One and Two go: a text's Values would fit Params
        const parent = await withAbout(page, { more: { component: 'link', _text: 'More' } });
        const texts = (await Promise.all(['One', 'Two'].map((text) => pathOf(page, text)))).map((path) => ({ op: 'remove', path }));
        await writeElsewhere(page, texts);
        await expect(editor.app.getByText('One', { exact: true }).filter({ visible: true })).toBeHidden();
        expect(parent).toContain('$.screens.home');
        await selectIn(page, editor.app.getByText('More', { exact: true }));

        // Act: Show data here beside Params, in the link's Settings (after Href's)
        await openTab('Properties');
        await openSection('Settings');
        await panel().getByRole('button', { name: 'Show data here', exact: true }).nth(1).click();

        // Assert: no data yet, with Open Statenet, and no list to link to the row chosen in
        await expect(panel().getByText('This app has no data yet. Make a dataset in Statenet.', { exact: true }).filter({ visible: true }).first()).toBeVisible();
        await expect(panel().getByText('Place a list to link to the row chosen in it', { exact: true }).first()).toBeVisible();
        await expect(panel().getByRole('button', { name: 'Open Statenet', exact: true }).first()).toBeVisible();

        // Act and Assert
        await panel().getByRole('button', { name: 'Open Statenet', exact: true }).filter({ visible: true }).first().click();
        await expect.poll(() => editorRead(page, '$.work.canvas.view')).toBe('statenet');
    });

    test("a list's Data section in an app without data says so, with Open Statenet, and its items are not among its properties", async ({ page }) => {
        // Arrange: an empty list in an app with no dataset
        await withAbout(page, { shelf: { component: 'list', _empty: 'Nothing here' } });

        // Act
        await selectIn(page, editor.app.getByText('Nothing here', { exact: true }));
        await openTab('Properties');
        await openSection('Data');

        // Assert
        await expect(panel().getByText('This app has no data yet. Make a dataset in Statenet.', { exact: true }).filter({ visible: true }).first()).toBeVisible();
        await expect(choice('Shows').locator('option')).toHaveText(['Nothing']);
        await openTab('Data');
        await expect(choice('Show data in…').locator('option').filter({ hasText: /^Items$/ })).toHaveCount(0);
        await openTab('Properties');

        // Act and Assert
        await panel().getByRole('button', { name: 'Open Statenet', exact: true }).filter({ visible: true }).first().click();
        await expect.poll(() => editorRead(page, '$.work.canvas.view')).toBe('statenet');
    });
});
