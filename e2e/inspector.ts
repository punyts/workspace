import type { Locator, Page } from '@playwright/test';
import { type EditorPage, boxOf, expect, liveNode, signIn, test, uniqueName } from './fixtures.js';

/** A node of the app from the document the editor page's live app shows */
export async function nodeOf(page: Page, path: string): Promise<{ settings: Record<string, unknown>; children: string[] }> {
    const node = await liveNode(page, path);
    expect(node, `the node at ${path}`).toBeDefined();
    return node as { settings: Record<string, unknown>; children: string[] };
}

/** The inspector's tabs (Properties, Style, Events, Data), its folded sections and the selected part's name above them */
export function inspectorOf(editor: EditorPage) {
    const panel = (): Locator => editor.editor.getByRole('tabpanel');
    /** Opens a tab of the inspector unless it is the one open */
    const openTab = async (name: 'Properties' | 'Style' | 'Events' | 'Data'): Promise<void> => {
        const tab = editor.editor.getByRole('tab', { name, exact: true });
        if ((await tab.getAttribute('aria-selected')) !== 'true') await tab.click();
        await expect(tab).toHaveAttribute('aria-selected', 'true');
    };
    /** Unfolds a section of the open tab unless it is open */
    const openSection = async (title: string): Promise<void> => {
        const head = panel().locator('button[aria-expanded]').filter({ has: editor.page.locator('.title').getByText(title, { exact: true }) });
        await expect(head).toHaveCount(1);
        if ((await head.getAttribute('aria-expanded')) !== 'true') await head.click();
        await expect(head).toHaveAttribute('aria-expanded', 'true');
    };
    /** The selected part's name above the tabs, a button that turns into the Rename field; Name it for a part with none */
    const name = (shown: string): Locator => editor.editor.getByRole('button', { name: shown, exact: true });
    /** Renames the selected part in place: its name pressed, the new one typed and Enter pressed */
    const rename = async (from: string, to: string): Promise<void> => {
        await name(from).click();
        const field = editor.editor.getByRole('textbox', { name: 'Rename', exact: true });
        await expect(field).toBeFocused();
        await field.fill(to);
        await field.press('Enter');
    };
    /** The Used in section, unfolded: the places that name the part */
    const usedIn = async (): Promise<Locator> => {
        await openTab('Properties');
        await openSection('Used in');
        return panel().locator('ui-disclosure').filter({ has: editor.page.locator('.title').getByText('Used in', { exact: true }) }).getByRole('region');
    };
    /** Opens the link chooser of a property from the Data tab's Show data in… */
    const showDataIn = async (property: string): Promise<void> => {
        await openTab('Data');
        await panel().getByRole('combobox', { name: 'Show data in…', exact: true }).selectOption({ label: property });
        await expect(panel().getByRole('combobox', { name: 'From', exact: true })).toBeVisible();
    };
    return { panel, openTab, openSection, name, rename, usedIn, showDataIn };
}

/** The inspector's suite, called inside a describe: each test starts on alice's app with the texts One and Two, opened in
 * the editor with the chat and library closed. Its helpers act on the editor of the test that runs */
export function inspectorSuite() {
    let editor: EditorPage;

    test.beforeEach(async ({ context, home, page }, info) => {
        await signIn(context, 'alice');
        await home.goto();
        editor = await home.makeApp(uniqueName(info, 'inspect'));
        await editor.ask('One');
        await editor.ask('Two');
        await editor.button('Close the chat').click();
        await editor.closeLibrary();
        await editor.clearOfInspector();
    });

    const inspector = () => inspectorOf(editor);
    const openTab = (name: 'Properties' | 'Style' | 'Events' | 'Data'): Promise<void> => inspector().openTab(name);
    const openSection = (title: string): Promise<void> => inspector().openSection(title);
    const named = (shown: string): Locator => inspector().name(shown);

    /** Selects a part of the app by its text with the Select tool; its Properties show its Text */
    async function select(page: Page, text: string): Promise<void> {
        await editor.clearOfInspector(editor.app.getByText(text, { exact: true }));
        await expect(editor.app.getByText(text, { exact: true })).toBeVisible();
        const box = await boxOf(editor.app.getByText(text, { exact: true }));
        if (box !== null) await page.mouse.click(box.x + 4, box.y + box.height / 2);
        await openTab('Properties');
        await expect(editor.editor.getByRole('tabpanel').getByRole('textbox', { name: 'Text', exact: true })).toHaveValue(text);
    }
    /** The top of a part's text, once it is shown; NaN while it is drawn again, so a poll tries again */
    const yOf = async (text: string): Promise<number> => {
        const part = editor.app.getByText(text, { exact: true });
        await expect(part).toBeVisible();
        return (await part.boundingBox())?.y ?? Number.NaN;
    };

    /** The path of the part that shows a text, found through the editor's own reads as its page reads it */
    async function pathOf(page: Page, text: string): Promise<string> {
        const walk = async (path: string): Promise<string | undefined> => {
            const node = (await nodeOf(page, path)) as { settings: Record<string, unknown>; children: string[] };
            if (node.settings['_text'] === text) return path;
            for (const key of node.children) {
                const found = await walk(`${path}.children.${key}`);
                if (found !== undefined) return found;
            }
            return undefined;
        };
        const found = await walk('$.screens.home');
        expect(found, `the part that shows ${text}`).toBeDefined();
        return found as string;
    }
    /** A node's settings as the server holds them */
    async function settingsOf(page: Page, path: string): Promise<Record<string, unknown>> {
        return ((await nodeOf(page, path)) as { settings: Record<string, unknown> }).settings;
    }
    /** The revision the app is at, as another writer reads it */
    async function revisionNow(page: Page): Promise<number> {
        return ((await (await page.request.get(`/edit/${editor.appId}/source`)).json()) as { revision: number }).revision;
    }
    /** A write by another writer of the app (the agent, or another window): one checked write the page did not make */
    async function writeElsewhere(page: Page, operations: unknown[]): Promise<void> {
        const response = await page.request.post(`/edit/${editor.appId}/nodes`, { data: { operations, revision: await revisionNow(page) }, headers: { Origin: new URL(page.url()).origin } });
        expect(response.status(), await response.text()).toBe(200);
    }
    const panel = (): Locator => editor.editor.getByRole('tabpanel');
    /** A second screen, About, with a text on it, and parts added beside One on the home screen, all by another writer */
    async function withAbout(page: Page, parts: Record<string, Record<string, unknown>>): Promise<string> {
        const one = await pathOf(page, 'One');
        const parent = one.replace(/\.children\.[^.]+$/, '');
        const added = await page.request.post(`/edit/${editor.appId}/screens`, { data: { action: 'add', name: 'about', revision: await revisionNow(page) }, headers: { Origin: new URL(page.url()).origin } });
        expect(added.status(), await added.text()).toBe(200);
        await writeElsewhere(page, [{ op: 'add', path: '$.screens.about.children.body', key: 'words', value: { component: 'text', _text: 'About here' } }]);
        await writeElsewhere(page, Object.entries(parts).map(([key, value]) => ({ op: 'add', path: parent, key, value })));
        return parent;
    }
    /** Selects a part of the app by its locator with the Select tool, and opens its Events, which start with When pressed */
    async function selectPart(page: Page, part: Locator): Promise<void> {
        await editor.clearOfInspector(part);
        await expect(part).toBeVisible();
        const box = await boxOf(part);
        if (box !== null) await page.mouse.click(box.x + 4, box.y + box.height / 2);
        await openTab('Events');
        await expect(panel().getByText('When pressed', { exact: true }).filter({ visible: true })).toBeVisible();
    }
    /** Selects a field of the app by its label; its Properties show its Label */
    async function selectField(page: Page, label: string): Promise<void> {
        await editor.clearOfInspector(editor.app.getByRole('textbox', { name: label, exact: true }));
        const box = await boxOf(editor.app.getByRole('textbox', { name: label, exact: true }));
        if (box !== null) await page.mouse.click(box.x + 4, box.y + box.height / 2);
        await openTab('Properties');
        await expect(panel().getByRole('textbox', { name: 'Label', exact: true })).toHaveValue(label);
    }
    const choice = (name: string): Locator => panel().getByRole('combobox', { name, exact: true });
    /** The Go to a screen of an action, by its place in its event's actions and the event's section */
    const goTo = (n = 1, event = 'When pressed'): Locator => choice(`Go to a screen, action ${n} of ${event}`);
    const anyGoTo = (): Locator => panel().getByRole('combobox', { name: /^Go to a screen, action/ });
    const moveUp = (): Locator => panel().getByRole('button', { name: /^Move action \d+ of .+ up$/ });
    const removes = (): Locator => panel().getByRole('button', { name: /^Remove action \d+ of / });
    const onOf = async (page: Page, path: string): Promise<unknown> => (await settingsOf(page, path))['on'];
    /** Selects a part of the app by a locator inside it with the Select tool, whatever its events */
    async function selectIn(page: Page, part: Locator): Promise<void> {
        await editor.clearOfInspector(part);
        await expect(part).toBeVisible();
        const box = await boxOf(part);
        if (box !== null) await page.mouse.click(box.x + 4, box.y + box.height / 2);
    }
    /** Waits until the live app has rendered the document with this text in it, so a press in it is made with what was written */
    async function rendered(page: Page, fragment: string): Promise<void> {
        await expect
            .poll(() =>
                page.evaluate((text) => {
                    const shown = (window as unknown as { stateuiHost?: { snapshot?: () => { document: unknown; revision: number } | undefined } }).stateuiHost?.snapshot?.();
                    return shown !== undefined && document.body.dataset['revision'] === String(shown.revision) && JSON.stringify(shown.document).includes(text);
                }, fragment)
            )
            .toBe(true);
    }
    /** Switches the editor to Use the app */
    async function useTheApp(): Promise<void> {
        await editor.button('Use the app (V)').filter({ visible: true }).first().click();
        await expect.poll(() => editor.tool()).toBe('use');
    }
    /** Chooses the option of a choice whose words contain a text */
    async function chooseWith(field: Locator, text: string): Promise<void> {
        const option = field.locator('option').filter({ hasText: text });
        await expect(option).toHaveCount(1);
        await field.selectOption((await option.getAttribute('value')) as string);
    }
    /** A choice of an action's row by what it is (Where, Part, What…), its place and its event's section */
    const actField = (what: string, n = 1, event = 'When pressed'): Locator => choice(`${what}, action ${n} of ${event}`);
    return { editor: (): EditorPage => editor, inspector, openTab, openSection, named, select, yOf, pathOf, settingsOf, revisionNow, writeElsewhere, panel, withAbout, selectPart, selectField, choice, goTo, anyGoTo, moveUp, removes, onOf, selectIn, rendered, useTheApp, chooseWith, actField };
}
