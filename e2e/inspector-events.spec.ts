import type { Locator } from '@playwright/test';
import { type EditorPage, expect, test } from './fixtures.js';
import { inspectorSuite } from './inspector.js';

test.describe("The inspector's events", () => {
    const suite = inspectorSuite();
    const { inspector, openTab, openSection, named, select, pathOf, settingsOf, writeElsewhere, panel, withAbout, selectPart, selectField, choice, goTo, anyGoTo, moveUp, removes, onOf, selectIn, rendered, useTheApp } = suite;
    let editor: EditorPage;
    test.beforeEach(() => {
        editor = suite.editor();
    });

    test('a button is given Go to a screen under When pressed, Undo takes it back, and pressed on the run page it shows that screen', async ({ page }) => {
        // Arrange: a button on the home screen, and a second screen
        const go = `${await withAbout(page, { go: { component: 'button', _title: 'Go' } })}.children.go`;
        await selectPart(page, editor.app.getByRole('button', { name: 'Go', exact: true }));
        await expect(anyGoTo()).toHaveCount(0);

        // Act: Add… › Go to a screen; nothing is written until the screen is chosen
        await choice('Add…').selectOption({ label: 'Go to a screen' });
        await expect(goTo()).toHaveValue('_unset');
        expect(await onOf(page, go)).toBeUndefined();
        await goTo().selectOption({ label: 'Go to About' });

        // Assert: written as the node's on, and shown as the sentence with the screen chosen
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'navigate', target: 'about' } });
        await expect(goTo()).toHaveValue('about');
        await expect(choice('Add…')).toHaveValue('_unset');
        await expect(panel().getByRole('button', { name: 'Remove action 1 of When pressed', exact: true })).toBeVisible();

        // Undo (Ctrl+Z) takes the action back; the action is added again
        await editor.stepHistory('undo');
        await expect.poll(() => onOf(page, go)).toBeUndefined();
        await expect(anyGoTo()).toHaveCount(0);
        await choice('Add…').selectOption({ label: 'Go to a screen' });
        await goTo().selectOption({ label: 'Go to About' });
        await expect.poll(() => onOf(page, go)).toEqual({ press: { command: 'navigate', target: 'about' } });

        // The app on its own: the press shows the other screen
        await page.goto(`/apps/${editor.appId}`);
        const app = page.locator('#page-app ui-embedded-app[live]');
        await app.getByRole('button', { name: 'Go', exact: true }).click();
        await expect(page).toHaveURL(new RegExp(`/apps/${editor.appId}/screens/about$`));
        await expect(app.getByText('About here', { exact: true }).filter({ visible: true })).toBeVisible();
    });

    test('actions are moved up, changed and removed, Undo brings one back, and one the sentences do not cover is a read-only line never rewritten', async ({ page }) => {
        // Arrange: a button whose press sets the text of One, which the form has no sentence for, and then goes to About
        const hide = { command: 'set', target: '#first._text', value: 'Hi' };
        const toAbout = { command: 'navigate', target: 'about' };
        const one = await pathOf(page, 'One');
        await writeElsewhere(page, [{ op: 'set', path: `${one}.@id`, value: 'first' }]);
        const go = `${await withAbout(page, { go: { component: 'button', _title: 'Go', on: { press: [hide, toAbout] } } })}.children.go`;
        await selectPart(page, editor.app.getByRole('button', { name: 'Go', exact: true }));

        // Assert: the set is one line in words of its command and target; the navigate is the sentence with its screen
        await expect(panel().getByText('Does: set #first._text', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(goTo(2)).toHaveValue('about');
        await expect(moveUp()).toHaveAccessibleName('Move action 2 of When pressed up');
        await expect(moveUp()).toHaveCount(1);
        await expect(removes()).toHaveCount(2);

        // Act and Assert: Move up puts the navigate first; the line it passed is as it was written
        await moveUp().click();
        await expect.poll(() => onOf(page, go)).toEqual({ press: [toAbout, hide] });

        // The screen of the sentence is changed in place
        await goTo().selectOption({ label: 'Go to Home' });
        await expect.poll(() => onOf(page, go)).toEqual({ press: [{ command: 'navigate', target: 'home' }, hide] });

        // Remove takes the first action away: one action is written as the command itself
        await removes().first().click();
        await expect.poll(() => onOf(page, go)).toEqual({ press: hide });
        await expect(anyGoTo()).toHaveCount(0);

        // Undo brings it back where it was
        await editor.stepHistory('undo');
        await expect.poll(() => onOf(page, go)).toEqual({ press: [{ command: 'navigate', target: 'home' }, hide] });
        await expect(goTo()).toHaveValue('home');

        // Undo and Redo are actions with no field, written when chosen; Redo chosen while Undo is still written waits
        // for it and is added after it, from the part as read again
        let release = (): void => undefined;
        const held = new Promise<void>((resolve) => {
            release = resolve;
        });
        let writes = 0;
        await page.route(`**/edit/${editor.appId}/nodes`, async (route) => {
            if (route.request().method() === 'POST' && ++writes === 1) await held;
            await route.continue();
        });
        await choice('Add…').selectOption({ label: 'Undo' });
        await expect.poll(() => writes).toBe(1);
        await choice('Add…').selectOption({ label: 'Redo' });
        release();
        await expect.poll(() => onOf(page, go)).toEqual({ press: [{ command: 'navigate', target: 'home' }, hide, { command: 'undo' }, { command: 'redo' }] });
        await page.unroute(`**/edit/${editor.appId}/nodes`);
        await expect(panel().locator('ui-text').filter({ hasText: /^Undo$/ }).filter({ visible: true })).toBeVisible();
        await expect(panel().locator('ui-text').filter({ hasText: /^Redo$/ }).filter({ visible: true })).toBeVisible();
        await expect(choice('Add…')).toHaveValue('_unset');

        // Every action removed, the last first: the node keeps no on
        for (const left of [3, 2, 1, 0]) {
            await removes().last().click();
            await expect(removes()).toHaveCount(left);
        }
        await expect.poll(() => onOf(page, go)).toBeUndefined();
        expect((await settingsOf(page, one))['@id']).toBe('first');
    });

    test("a link's Screen is a choice of the app's screens, and another event gets a section from Add something that happens when", async ({ page }) => {
        // Arrange: a link and a field beside One, and a second screen
        const parent = await withAbout(page, { more: { component: 'link', _text: 'More' }, note: { component: 'textField', _label: 'Note' } });
        await select(page, 'More');
        await openSection('Settings');

        // Act and Assert: the Screen property lists the screens by their titles, with Not set first
        const screen = choice('Screen');
        await expect(screen.locator('option')).toHaveText(['Not set', 'Home', 'About']);
        await expect(screen).toHaveValue('_unset');
        await screen.selectOption({ label: 'About' });
        await expect.poll(async () => (await settingsOf(page, `${parent}.children.more`))['screen']).toBe('about');
        await screen.selectOption({ label: 'Not set' });
        await expect.poll(async () => (await settingsOf(page, `${parent}.children.more`))['screen']).toBe('');

        // A field has no press: its events are offered in words on its Events, and one chosen opens its section
        await selectField(page, 'Note');
        await openTab('Events');
        await expect(panel().getByText('When pressed', { exact: true }).filter({ visible: true })).toHaveCount(0);
        const more = choice('Add something that happens when…');
        await expect(more.locator('option').filter({ hasText: 'it changes' })).toHaveCount(1);
        await more.selectOption({ label: 'it changes' });
        await expect(panel().getByText('When it changes', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(more.locator('option').filter({ hasText: 'it changes' })).toHaveCount(0);
        expect(await onOf(page, `${parent}.children.note`)).toBeUndefined();
        await choice('Add…').selectOption({ label: 'Go to a screen' });
        await goTo(1, 'When it changes').selectOption({ label: 'Go to About' });
        await expect.poll(() => onOf(page, `${parent}.children.note`)).toEqual({ change: { command: 'navigate', target: 'about' } });
    });


    test('events are offered in words that fit every component that has them, two events never in the same words, and any other through its name', async ({ page }) => {
        // Arrange: a table, whose select and activate are shared with menus and windows, and a paint field, which has change
        // and changed
        await withAbout(page, { sheet: { component: 'table', columns: { name: { _title: 'Name', field: 'name' } } }, sign: { component: 'paintField', _label: 'Sign here' } });
        const more = choice('Add something that happens when…');

        // Act
        await selectIn(page, editor.app.getByText('Name', { exact: true }));
        await openTab('Events');

        // Assert: the shared events in words for any component; one with no words of its own by its name in words
        await expect(more.locator('option')).toHaveText(['…', 'sort', 'something is chosen', 'it is opened', 'column resize', 'edit', 'filter', 'group toggle', 'export']);
        await more.selectOption({ label: 'something is chosen' });
        await expect(panel().getByText('When something is chosen', { exact: true }).filter({ visible: true })).toBeVisible();

        // Act and Assert: change and changed of one component are told apart. On a phone the paint field is under the
        // inspector's sheet, and the words do not depend on the size of the window
        if ((page.viewportSize()?.width ?? 1440) < 760) return;
        await selectIn(page, editor.app.getByText('Sign here', { exact: true }));
        await openTab('Events');
        await expect(more.locator('option')).toHaveText(['…', 'changed', 'it changes', 'leave', 'a field is wrong', 'valid']);
    });

    test('the inspector names a part above its tabs; its Properties are sections from its own words to where it sits, and its Events list what it does, then the events it may add', async ({ page }) => {
        // Arrange: a named card, which has a press, other events and a place in the screen's layout
        await withAbout(page, { deck: { component: 'card', '@id': 'deck', _title: 'Deck' } });

        // Act
        await selectPart(page, editor.app.getByText('Deck', { exact: true }));

        // Assert: the name above the tabs, the tabs in their order
        const topOf = async (each: Locator): Promise<number> => {
            await expect(each).toHaveCount(1);
            return (await each.boundingBox())?.y ?? Number.NaN;
        };
        const tabs = editor.editor.getByRole('tab');
        await expect(tabs).toHaveText(['Properties', 'Style', 'Events', 'Data']);
        expect(await topOf(named('deck'))).toBeLessThan(await topOf(tabs.first()));

        // Events: what the part does, then the events it may add
        const events = [panel().getByText('When pressed', { exact: true }).filter({ visible: true }), choice('Add…'), choice('Add something that happens when…')];
        const eventTops: number[] = [];
        for (const each of events) eventTops.push(await topOf(each));
        expect(eventTops).toEqual([...eventTops].sort((a, b) => a - b));

        // Properties: its own words first, where it sits in its parent after its settings, options and look
        await openTab('Properties');
        const sections = (await panel().locator('button[aria-expanded] .title').allInnerTexts()).map((title) => title.trim());
        const order = ['Text', 'Settings', 'Options', 'Look', 'Place in its parent'];
        expect(sections.filter((title) => order.includes(title)), sections.join(', ')).toEqual(order);
        await expect(panel().getByRole('textbox', { name: 'Title', exact: true })).toHaveValue('Deck');
    });

    test('a refused Go to a screen or Screen is said in words, and the choice shows again what the part holds', async ({ page }) => {
        // Arrange: a button and a link beside One, and a second screen
        const parent = await withAbout(page, { go: { component: 'button', _title: 'Go' }, more: { component: 'link', _text: 'More' } });
        const go = `${parent}.children.go`;
        const refuse = async (code: string, statePath: string): Promise<void> => {
            await page.route(`**/edit/${editor.appId}/nodes`, (route) =>
                route.request().method() === 'POST' ? route.fulfill({ status: 400, json: { message: 'The change was refused.', errors: [{ code, message: 'refused', statePath }] } }) : route.continue()
            );
        };
        await selectPart(page, editor.app.getByRole('button', { name: 'Go', exact: true }));
        await choice('Add…').selectOption({ label: 'Go to a screen' });

        // Act: the screen is gone by the time the write arrives
        await refuse('SUI-ROUTE-SCREEN', `${go}.on.press`);
        await goTo().selectOption({ label: 'Go to About' });

        // Assert: said in words; the choice waits for a screen again and nothing was written
        await expect(editor.editor.getByText('That screen is no longer there', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(goTo()).toHaveValue('_unset');
        expect(await onOf(page, go)).toBeUndefined();

        // Act and Assert: a refusal for a place elsewhere in the app names that place
        await page.unroute(`**/edit/${editor.appId}/nodes`);
        await refuse('SUI-ROUTE-SCREEN', '$.screens.about.children.back.on.press');
        await goTo().selectOption({ label: 'Go to Home' });
        await expect(editor.editor.getByText('Another part of the app goes to a screen that is not there: $.screens.about.children.back.on.press', { exact: true }).filter({ visible: true })).toBeVisible();

        // Act and Assert: a link's Screen refused for its params is said, and the choice shows the screen it holds
        await page.unroute(`**/edit/${editor.appId}/nodes`);
        await refuse('SUI-ROUTE-PARAMS', `${parent}.children.more.params`);
        await select(page, 'More');
        await openSection('Settings');
        await choice('Screen').selectOption({ label: 'About' });
        await expect(editor.editor.getByText('That screen needs values the editor cannot give yet', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(choice('Screen')).toHaveValue('_unset');
        await page.unroute(`**/edit/${editor.appId}/nodes`);
    });

    test('on a phone When pressed shows in the sheet without scrolling, and the action added works when the app is used', async ({ page }) => {
        test.skip((page.viewportSize()?.width ?? 1440) >= 760, 'The inspector as a sheet, below 760px');
        // Arrange
        await withAbout(page, { go: { component: 'button', _title: 'Go' } });
        await selectPart(page, editor.app.getByRole('button', { name: 'Go', exact: true }));

        // Assert: the section and its Add… are in the window as the sheet opens
        await expect(panel().getByText('When pressed', { exact: true }).filter({ visible: true })).toBeInViewport({ ratio: 1 });
        await expect(choice('Add…')).toBeInViewport({ ratio: 1 });

        // Act: Go to a screen › About, then the app is used and the button pressed
        await choice('Add…').selectOption({ label: 'Go to a screen' });
        await goTo().selectOption({ label: 'Go to About' });
        await expect(editor.app.getByText('About here', { exact: true }).filter({ visible: true })).toHaveCount(0);
        // The live app follows the write through its sync: the press is made once the document it rendered has it
        await rendered(page, '"command":"navigate","target":"about"');
        await useTheApp();
        await editor.app.getByRole('button', { name: 'Go', exact: true }).click();

        // Assert
        await expect(editor.app.getByText('About here', { exact: true }).filter({ visible: true })).toBeVisible();
    });
});
