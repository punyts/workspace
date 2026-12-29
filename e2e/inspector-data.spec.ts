import type { Locator, Page } from '@playwright/test';
import { EditorPage, boxOf, expect, seedDataApp, seedDataset, signIn, test, uniqueName } from './fixtures.js';
import { nodeOf, inspectorOf } from './inspector.js';

test.describe("The inspector's Data section", () => {
    let editor: EditorPage;
    let dataset: string;

    test.beforeEach(async ({ context, page }, info) => {
        // Arrange: alice's app on a dataset of her own, bound as menu, opened in the editor
        await signIn(context, 'alice');
        await page.goto('/');
        dataset = uniqueName(info, 'menu');
        await seedDataset({ user: 'alice', email: 'alice-data-section@example.test', dataset, records: { tea: { name: 'Tea', origin: 'China' }, coffee: { name: 'Coffee', origin: 'Brazil' } } });
        const appId = await seedDataApp({ user: 'alice', app: uniqueName(info, 'menu-app'), dataset, key: 'tea', field: 'name', value: 'Green tea' });
        editor = new EditorPage(page);
        await editor.goto(appId);
        await editor.closeLibrary();
        await editor.clearOfInspector();
    });

    const inspector = () => inspectorOf(editor);
    const crumbs = (): Locator => editor.editor.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('listitem');
    const panel = (): Locator => editor.editor.getByRole('tabpanel');
    const choice = (name: string): Locator => panel().getByRole('combobox', { name, exact: true });
    const toggle = (name: string): Locator => panel().getByRole('switch', { name, exact: true });
    /** The Title of a table's column, in the column's line under its switch */
    const columnTitle = (field: string): Locator => panel().locator('ui-panel').filter({ has: editor.page.getByRole('switch', { name: field, exact: true }) }).last().getByRole('textbox', { name: 'Title', exact: true });

    /** Adds parts to the home screen as another writer, at the revision the app is at */
    async function addParts(page: Page, parts: Record<string, Record<string, unknown>>): Promise<void> {
        const revision = ((await (await page.request.get(`/edit/${editor.appId}/source`)).json()) as { revision: number }).revision;
        const response = await page.request.post(`/edit/${editor.appId}/nodes`, {
            data: { operations: Object.entries(parts).map(([key, value]) => ({ op: 'add', path: '$.screens.home', key, value })), revision },
            headers: { Origin: new URL(page.url()).origin }
        });
        expect(response.status(), await response.text()).toBe(200);
    }
    /** A node's settings as the server holds them */
    async function settingsOf(page: Page, path: string): Promise<Record<string, unknown>> {
        return ((await nodeOf(page, path)) as { settings: Record<string, unknown> }).settings;
    }
    /** Selects a part of the app by a locator inside it with the Select tool, and opens a tab of the inspector */
    async function selectIn(page: Page, part: Locator, section: string | null = 'Data', tab: 'Properties' | 'Events' | 'Data' = 'Properties'): Promise<void> {
        await editor.clearOfInspector(part);
        await expect(part).toBeVisible();
        const box = await boxOf(part);
        if (box !== null) await page.mouse.click(box.x + 4, box.y + box.height / 2);
        await inspector().openTab(tab);
        if (section !== null) await inspector().openSection(section);
    }

    test("a table's columns are switched on and off by field and titled, each written to the app", async ({ page }) => {
        // Arrange: a table of the menu showing its names
        await addParts(page, { prices: { component: 'table', '<-items': `$.data.menu`, columns: { name: { _title: 'Name', field: 'name' } } } });
        await selectIn(page, editor.app.getByText('Name', { exact: true }));

        // Assert: Shows the dataset, a switch per field, on for the column shown
        await expect(choice('Shows').locator('option:checked')).toHaveText(dataset);
        await expect(toggle('name')).toBeChecked();
        await expect(toggle('origin')).not.toBeChecked();
        await expect(columnTitle('name')).toHaveValue('Name');

        // Act: origin turned on
        await toggle('origin').click();

        // Assert: the column shows in the app, with a title made from its field
        await expect(editor.app.getByText('Origin', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(editor.app.getByText('China', { exact: true }).filter({ visible: true })).toBeVisible();

        // Act: retitled
        const title = columnTitle('origin');
        await expect(title).toHaveValue('Origin');
        await title.fill('Grown in');

        // Assert
        await expect(editor.app.getByText('Grown in', { exact: true }).filter({ visible: true })).toBeVisible();

        // Act: name turned off
        await toggle('name').click();

        // Assert: its column is gone (the app's heading still shows Tea), and the other kept
        await expect(editor.app.getByText('Coffee', { exact: true }).filter({ visible: true })).toHaveCount(0);
        await expect(editor.app.getByText('Grown in', { exact: true }).filter({ visible: true })).toBeVisible();
    });

    test("a list's row made of parts is kept, and Edit the row selects it as the Row, which cannot be deleted", async ({ page }) => {
        // Arrange: a list of the menu whose row is a card the agent made
        await addParts(page, { shelf: { component: 'list', '<-items': '$.data.menu', row: { component: 'card', '<-_title': '$row.name' } } });

        // Act
        await selectIn(page, editor.app.getByText('Coffee', { exact: true }));

        // Assert: a click on a row selects the list; its row is not one text, so it is never replaced
        await expect(choice('Shows').locator('option:checked')).toHaveText(dataset);
        await expect(panel().getByText('A row made of parts', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(choice('Each row shows')).toHaveCount(0);

        // Act
        await panel().getByRole('button', { name: 'Edit the row', exact: true }).click();

        // Assert: the row template is the selection, below the list in the breadcrumb, its Title read from the row
        await expect(crumbs().last()).toHaveText('shelf');
        await inspector().openTab('Properties');
        await expect(panel().getByText('Title: This row › name', { exact: true }).filter({ visible: true })).toBeVisible();
    });

    test("a row and a column that show a field the dataset lacks are said; Edit the row selects the row, the column's switch turns it off, and Undo puts it back where it was", async ({ page }) => {
        // Arrange: a list whose one-text row shows a price, and a table with a price column, on a menu that has no price
        await addParts(page, {
            shelf: { component: 'list', '<-items': '$.data.menu', row: { component: 'text', '<-_text': '$row.price' } },
            prices: { component: 'table', '<-items': '$.data.menu', columns: { price: { _title: 'Price', field: 'price' }, name: { _title: 'Name', field: 'name' } } }
        });
        const prices = '$.screens.home.children.prices';

        // Act
        await selectIn(page, editor.app.getByText('Price', { exact: true }));

        // Assert: the column is said, with its switch on and no title field
        await expect(panel().getByText(`${dataset} has no field price`, { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(toggle('price')).toBeChecked();
        await expect(columnTitle('price')).toHaveCount(0);
        await expect(columnTitle('name')).toHaveValue('Name');

        // Act: the price column turned off
        await toggle('price').click();

        // Assert
        await expect(editor.app.getByText('Price', { exact: true }).filter({ visible: true })).toHaveCount(0);
        await expect(panel().getByText(`${dataset} has no field price`, { exact: true }).filter({ visible: true })).toHaveCount(0);
        await expect.poll(async () => Object.keys((await settingsOf(page, prices))['columns'] as object)).toEqual(['name']);

        // Act: Undo
        await editor.stepHistory('undo');

        // Assert: the column is first again, as it was
        await expect(editor.app.getByText('Price', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect.poll(async () => Object.keys((await settingsOf(page, prices))['columns'] as object)).toEqual(['price', 'name']);

        // Act: the list selected (its rows show nothing, so by the list itself)
        await selectIn(page, editor.app.locator('ui-list'));

        // Assert: the one-text row is said, and Each row shows offers the fields the menu has
        await expect(panel().getByText(`This row shows fields ${dataset} does not have`, { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(choice('Each row shows').locator('option:checked')).toHaveText('price');

        // Act
        await panel().getByRole('button', { name: 'Edit the row', exact: true }).click();

        // Assert
        await expect(crumbs().last()).toHaveText('shelf');
    });

    test("a column's title typed is written when another Data choice or another selection follows at once", async ({ page }) => {
        // Arrange
        await addParts(page, { prices: { component: 'table', '<-items': '$.data.menu', columns: { name: { _title: 'Name', field: 'name' } } } });
        await selectIn(page, editor.app.getByText('Name', { exact: true }));
        const title = columnTitle('name');

        // Act: typed, then origin switched on before the title is written
        await title.fill('Drink');
        await toggle('origin').click();

        // Assert: both are written, and the title field keeps what was typed
        await expect(editor.app.getByText('China', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(editor.app.getByText('Drink', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(title).toHaveValue('Drink');

        // Act: typed, then the table selected again straight away
        await title.fill('Beverage');
        await selectIn(page, editor.app.getByText('China', { exact: true }));

        // Assert
        await expect(editor.app.getByText('Beverage', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(title).toHaveValue('Beverage');
    });

    test('on a phone Save a record is made from the sheet: its form fits, Save this saves, and the field empties once the record is saved', async ({ page }) => {
        test.skip((page.viewportSize()?.width ?? 1440) >= 760, 'The inspector as a sheet, below 760px');
        // Arrange: a field labelled Name beside Change it
        await addParts(page, { dish: { component: 'textField', _label: 'Name' } });
        await selectIn(page, editor.app.getByRole('button', { name: 'Change it', exact: true }), null, 'Events');

        // Act: Add… › Save a record; the dataset and the Name field for name are chosen already
        await choice('Add…').selectOption({ label: 'Save a record' });
        await expect(choice('Into').locator('option:checked')).toHaveText(dataset);
        await expect(choice('name from').locator('option:checked')).toHaveText('textField · Name');
        await expect(choice('origin from').locator('option:checked')).toHaveText('Nothing');
        const apply = panel().getByRole('button', { name: 'Save this', exact: true });
        await apply.scrollIntoViewIfNeeded();
        await expect(apply).toBeInViewport({ ratio: 1 });
        await apply.click();

        // Assert: the press reads as the save
        await expect(panel().getByRole('button', { name: `Save a record into ${dataset}`, exact: true })).toBeVisible();

        // Act: the app used, a name typed and Change it pressed, once the live app has the save
        await expect
            .poll(() =>
                page.evaluate(() => {
                    const shown = (window as unknown as { stateuiHost?: { snapshot?: () => { document: unknown; revision: number } | undefined } }).stateuiHost?.snapshot?.();
                    return shown !== undefined && document.body.dataset['revision'] === String(shown.revision) && JSON.stringify(shown.document).includes('save-data');
                })
            )
            .toBe(true);
        await editor.button('Use the app (V)').filter({ visible: true }).first().click();
        await expect.poll(() => editor.tool()).toBe('use');
        const name = editor.app.getByRole('textbox', { name: 'Name', exact: true });
        await name.fill('Mate');
        await editor.app.getByRole('button', { name: 'Change it', exact: true }).click();

        // Assert: the field is emptied by the rule that runs once the record is saved
        await expect(name).toHaveValue('');
    });

    test('a text shows a computed value: the count of a dataset, then an expression, each written as a rule, and Remove takes the rule away once confirmed', async ({ page }) => {
        // Arrange: a text of its own beside the menu
        await addParts(page, { tally: { component: 'text', _text: 'Tally' } });
        await selectIn(page, editor.app.getByText('Tally', { exact: true }), null);

        // Act: Show data in… Text, From: Shows a computed value, Field: the count of the menu
        await inspector().showDataIn('Text');
        await choice('From').selectOption({ label: 'Shows a computed value' });
        await expect(choice('Field').locator('option')).toHaveText(['…', `Count of ${dataset}`, 'An expression…']);
        await choice('Field').selectOption({ label: `Count of ${dataset}` });

        // Assert: the line says what the text shows; the part is named and a rule sets its text, at start and on each change of the menu, which the app shows
        await expect(panel().getByText(`Text: Count of ${dataset}`, { exact: true }).filter({ visible: true })).toBeVisible();
        expect(await settingsOf(page, '$.screens.home.children.tally')).toEqual({ component: 'text', _text: 'Tally', '@id': 'tally' });
        // The app's rules as its source holds them: the page reads its logic from there
        const rules = async (): Promise<Record<string, unknown>> => (((await (await page.request.get(`/edit/${editor.appId}/source`)).json()) as { body: { logic?: { rules?: Record<string, unknown> } } }).body.logic?.rules ?? {});
        expect((await rules())['tallyText']).toEqual({ when: { path: '$.data.menu' }, onLoad: true, do: [{ command: 'set', target: '#tally._text', value: '{{ string(size($.data.menu)) }}' }] });
        await expect(editor.app.getByText('2', { exact: true }).filter({ visible: true })).toBeVisible();

        // Act: Change, An expression…, typed and shown
        await panel().getByRole('button', { name: 'Change', exact: true }).click();
        await choice('Field').selectOption({ label: 'An expression…' });
        await expect(panel().getByRole('textbox', { name: 'Expression', exact: true })).toBeVisible();
        const expression = panel().getByRole('textbox', { name: 'Expression', exact: true });
        await expression.fill('{{ size($.data.menu) }}');
        await panel().getByRole('button', { name: 'Show this', exact: true }).click();

        // Assert: what is wrong is said in full under the field, which is marked invalid
        await expect(panel().getByText('Type the expression without the double braces around it', { exact: true }).first()).toBeVisible();
        await expect(expression).toHaveAttribute('aria-invalid', 'true');

        // Act and Assert: no state read, an unknown function, data the app lacks, a field its records lack, unbalanced brackets, and an operator with nothing after it
        const problems: [string, string][] = [
            ['size(3)', "An expression must read the app’s state, such as size($.data.menu), from one place: $.data, $.app, $.screens or $.route"],
            ['length($.data.menu)', 'There is no function named length: use one such as size, sum, min, max, round or string'],
            ['size($.data.menus)', 'The app has no data at $.data.menus: check its name in Statenet'],
            ["count($.data.menu, 'nmae', 'Green tea')", `The records of ${dataset} have no field nmae: check its name in Statenet`],
            ['size($.data.menu)) * (1', 'The brackets of this expression do not pair up: each ( needs its ) and each [ its ]'],
            ['size($.data.menu) *', 'This expression cannot be read: check its brackets and operators']
        ];
        for (const [typed, said] of problems) {
            await expression.fill(typed);
            await panel().getByRole('button', { name: 'Show this', exact: true }).click();
            await expect(panel().getByText(said, { exact: true }).first()).toBeVisible();
        }
        expect((await rules())['tallyText']).toEqual({ when: { path: '$.data.menu' }, onLoad: true, do: [{ command: 'set', target: '#tally._text', value: '{{ string(size($.data.menu)) }}' }] });

        // Act
        await expression.fill('size($.data.menu) * 10');
        await panel().getByRole('button', { name: 'Show this', exact: true }).click();

        // Assert: the same rule rewritten, read back as the expression, and the app shows its value
        await expect(panel().getByText('Text: the expression size($.data.menu) * 10', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(editor.app.getByText('20', { exact: true }).filter({ visible: true })).toBeVisible();

        // Act: Remove asks first, naming the rule; then Remove again removes it
        await panel().getByRole('button', { name: 'Remove', exact: true }).click();
        await expect(panel().getByText('Delete the rule tallyText?', { exact: true }).filter({ visible: true })).toBeVisible();
        await expect(panel().getByRole('button', { name: 'Keep', exact: true })).toBeVisible();
        await panel().getByRole('button', { name: 'Remove', exact: true }).click();

        // Assert: the text's own field is back, and the app has no rule of it
        await expect(panel().getByRole('textbox', { name: 'Text', exact: true })).toHaveValue('Tally');
        expect(Object.keys(await rules())).not.toContain('tallyText');
        expect(await settingsOf(page, '$.screens.home.children.tally')).toEqual({ component: 'text', _text: 'Tally', '@id': 'tally' });
    });

    test("a text in a list's row is offered no computed value, which a rule could not name", async ({ page }) => {
        // Arrange: a list of the menu whose row is a text of its own
        await addParts(page, { shelf: { component: 'list', '<-items': '$.data.menu', row: { component: 'text', _text: 'Each' } } });
        await selectIn(page, editor.app.getByText('Each', { exact: true }).first());
        await panel().getByRole('button', { name: 'Edit the row', exact: true }).click();

        // Act
        await inspector().showDataIn('Text');

        // Assert: the row's own groups only
        await expect(choice('From')).toBeVisible();
        await expect(choice('From').locator('option', { hasText: 'Shows a computed value' })).toHaveCount(0);
    });

    test('a part whose key is columns keeps its crumbs below it', async ({ page }) => {
        // Arrange: a list placed under the key columns
        await addParts(page, { columns: { component: 'list', '<-items': '$.data.menu', row: { component: 'card', '<-_title': '$row.name' } } });
        await selectIn(page, editor.app.getByText('Coffee', { exact: true }));

        // Act
        await panel().getByRole('button', { name: 'Edit the row', exact: true }).click();

        // Assert: the breadcrumb runs to the list, the row's parent
        await expect(crumbs()).toHaveText(['home screen', 'columns']);
    });
});
