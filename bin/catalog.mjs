#!/usr/bin/env node
/**
 * The catalog of businesses, apps, screens and components, built from the research in docs/research.
 *
 * - `node bin/catalog.mjs build` reads the sector catalogs (`catalog-sectors-*.md`) and the shared apps
 *   (`catalog-shared-apps.md`), reads the components of every library screen they name from
 *   `statenet/seed/4/component`, and writes `docs/research/catalog.json`: four record maps (businesses, apps,
 *   screens, components) with the card text, the card's place in its section and the links the hover uses.
 * - `node bin/catalog.mjs load` writes those records into the datasets of the local StateUI server
 *   (`stateui-mcp shared`, loopback port 4205) through its MCP tools.
 */
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const research = join(root, 'docs', 'research');
const library = join(root, 'statenet', 'seed', '4', 'component');
const out = join(research, 'catalog.json');

const SHARED = {
    FIN: 'Finance', INV: 'Inventory', BUY: 'Purchasing', POS: 'Point of sale', SHOP: 'Ecommerce', CRM: 'Customers',
    PEOPLE: 'People and payroll', BOOK: 'Bookings', WORK: 'Jobs and projects', FIELD: 'Field service', DESK: 'Helpdesk',
    DOCS: 'Documents and signatures', SUBS: 'Memberships', MKT: 'Marketing', MAIL: 'Email and messaging',
    ASSET: 'Assets and maintenance', LOG: 'Compliance logs',
};

const SECTORS = {
    '11': 'Agriculture', '21': 'Mining', '22': 'Utilities', '23': 'Construction', '31': 'Manufacturing',
    '32': 'Manufacturing', '33': 'Manufacturing', '42': 'Wholesale', '44': 'Retail', '45': 'Retail',
    '48': 'Transport', '49': 'Warehousing', '51': 'Information', '52': 'Finance', '53': 'Real estate',
    '54': 'Professional', '55': 'Holding', '56': 'Support services', '61': 'Education', '62': 'Health care',
    '71': 'Recreation', '72': 'Food and lodging', '81': 'Other services', '92': 'Public administration',
};

/** Screen types by the words the research uses, to one name each */
const TYPE_ALIASES = {
    'activity view': 'activity', 'map view': 'map', 'hierarchy view': 'hierarchy', 'create and edit form': 'form',
    'import and mapping': 'import', 'point of sale register': 'register', card: 'card list', canvas: 'document view',
    'worklist': 'worklist',
};

/** The components a screen of each type is built from; `*` marks a component that does not exist yet */
const TYPE_COMPONENTS = {
    'list report': ['table', 'filterBar*', 'toolbar', 'searchBox', 'pagination'],
    'object page': ['objectHeader*', 'tabs', 'descriptionList', 'table', 'activityTimeline*'],
    form: ['form', 'textField', 'selectField', 'dateField', 'numberField'],
    'master-detail': ['universal.composed.masterDetail', 'list', 'descriptionList'],
    'transaction entry': ['form', 'lineItemEditor*', 'comboboxField', 'dateField', 'stat'],
    wizard: ['universal.composed.wizard', 'steps', 'form'],
    'task list': ['list', 'checkField', 'progress'],
    kanban: ['board', 'card', 'badge'],
    calendar: ['calendar', 'modal', 'form'],
    gantt: ['ganttChart*', 'timeline', 'table'],
    map: ['map', 'list', 'card'],
    overview: ['universal.composed.dashboardGrid', 'stat', 'kpiTile*', 'chart'],
    'analytical list': ['chart', 'filterBar*', 'table', 'stat'],
    report: ['chart', 'table', 'filterBar*', 'pivotTable*'],
    'card list': ['recordGrid', 'card', 'image'],
    activity: ['activityTimeline*', 'composer', 'messageList'],
    'document view': ['document', 'toolbar'],
    register: ['posKeypad*', 'table', 'numberField', 'stat'],
    reconciliation: ['reconciliationMatcher*', 'table', 'splitPane'],
    booking: ['slotPicker*', 'calendar', 'form'],
    checkout: ['form', 'steps', 'descriptionList'],
    hierarchy: ['tree', 'treeDiagram'],
    import: ['fileField', 'importMapper*', 'table'],
    settings: ['universal.composed.settingsPanel', 'form', 'switchField'],
    'mobile task': ['barcodeField*', 'list', 'numberField'],
    result: ['emptyState', 'alert'],
    worklist: ['table', 'approvalPanel*', 'badge'],
};

/** Components so common they would light up every card: left off the cards */
const GENERIC = new Set(['panel', 'text', 'heading', 'divider', 'icon', 'button', 'link', 'markdown', 'image']);

const COLOURS = {
    priority: { 1: '#d9f2ea', 2: '#ece9fb', 3: '#eeeeec' },
    level: { P0: '#1d9e75', P1: '#5b8def', P2: '#ba7517', P3: '#d85a30', P4: '#a32d2d' },
    app: { shared: '#ece9fb', industry: '#f6f5f2' },
    status: { has: '#d9f2ea', pattern: '#ece9fb', missing: '#fbe5dc' },
    tier: { root: '#d9f2ea', composed: '#ece9fb', new: '#fbe5dc' },
};

const short = (text, max) => (text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text);
const camel = (text) => text.toLowerCase().replace(/[^a-z0-9]+(.)/g, (_, c) => c.toUpperCase()).replace(/[^a-zA-Z0-9]/g, '');
const cells = (line) => line.split('|').slice(1, -1).map((cell) => cell.trim());
const plain = (text) => text.replace(/[`*]/g, '').trim();

function readBusinesses(text, file) {
    const lines = text.split('\n');
    const start = lines.findIndex((line) => line.startsWith('| id |'));
    const rows = [];
    for (let i = start + 2; i < lines.length && lines[i].startsWith('|'); i++) {
        const [id, name, naics, forms, apps, , missing, level, establishments, priority] = cells(lines[i]);
        rows.push({ id, name: plain(name), naics: plain(naics), forms: plain(forms), apps: apps.split(/\s+/).filter(Boolean),
            missing: plain(missing), level: (level.match(/P[0-4]/) ?? ['P0'])[0], establishments: plain(establishments),
            priority: Number((priority.match(/[123]/) ?? ['3'])[0]), file });
    }
    return rows;
}

function readApps(text) {
    const apps = [];
    let app;
    for (const line of text.split('\n')) {
        const head = line.match(/^### (\+?[A-Za-z]+)\s*$/);
        if (head) {
            app = { code: head[1], summary: '', screens: [], users: '' };
            apps.push(app);
            continue;
        }
        if (line.startsWith('## ')) app = undefined;
        if (!app) continue;
        if (!app.summary && line.trim() && !line.startsWith('Users') && !line.startsWith('Screens') && !line.startsWith('- ')) {
            app.summary = plain(line);
        }
        const screen = line.match(/^- (.+?) — (.+?) — (.+)$/);
        if (screen) {
            const [, name, type, status] = screen;
            const part = status.match(/has:\s*`?([A-Za-z0-9_.]+)`?/);
            app.screens.push({
                name: plain(name), type: TYPE_ALIASES[plain(type).toLowerCase()] ?? plain(type).toLowerCase(),
                status: part ? 'has' : /pattern/.test(status) ? 'pattern' : 'missing', part: part?.[1],
            });
        }
    }
    return apps;
}

/** The components a library part uses, by walking its tree */
function partComponents(part) {
    const file = join(library, `${part}.json`);
    if (!existsSync(file)) return undefined;
    const found = new Set();
    const walk = (node) => {
        if (Array.isArray(node)) return node.forEach(walk);
        if (node && typeof node === 'object') {
            if (typeof node.component === 'string') found.add(node.component);
            Object.values(node).forEach(walk);
        }
    };
    const json = JSON.parse(readFileSync(file, 'utf8'));
    walk(json.tree ?? json);
    if (json.kind === 'component' || json['@part']?.kind === 'components') found.add(part);
    return [...found];
}

function rootComponents() {
    const map = new Map();
    const base = join(root, 'stateui-components', 'components');
    for (const group of readdirSync(base)) {
        for (const folder of readdirSync(join(base, group))) {
            const file = join(base, group, folder, `${folder}.state.json`);
            if (!existsSync(file)) continue;
            const state = JSON.parse(readFileSync(file, 'utf8'));
            map.set(camel(folder), { category: state.category ?? group, summary: state.summary ?? '' });
        }
    }
    return map;
}

/** Places cards in rows of `columns`, `w` by `h` with `gap`, in the order given */
function place(records, columns, w, h, gap) {
    records.forEach((record, i) => {
        record.x = (i % columns) * (w + gap);
        record.y = Math.floor(i / columns) * (h + gap);
    });
    return Math.ceil(records.length / columns) * (h + gap) - gap;
}

function build() {
    const sectorFiles = readdirSync(research).filter((name) => /^catalog-sectors-.*\.md$/.test(name)).sort();
    const businesses = [];
    const appSources = [];
    for (const file of sectorFiles) {
        const text = readFileSync(join(research, file), 'utf8');
        businesses.push(...readBusinesses(text, file));
        appSources.push(...readApps(text));
    }
    const sharedFile = join(research, 'catalog-shared-apps.md');
    if (existsSync(sharedFile)) appSources.push(...readApps(readFileSync(sharedFile, 'utf8')));

    // Apps: one per code, screens merged by name
    const apps = new Map();
    const appOf = (code) => {
        if (!apps.has(code)) {
            const shared = !code.startsWith('+');
            apps.set(code, { code, shared, name: shared ? SHARED[code] ?? code : code.slice(1).replace(/([A-Z])/g, ' $1').toLowerCase(),
                summary: '', screens: [], businesses: new Set() });
        }
        return apps.get(code);
    };
    for (const source of appSources) {
        const app = appOf(source.code);
        if (!app.summary) app.summary = source.summary;
        for (const screen of source.screens) {
            if (!app.screens.some((s) => s.name === screen.name)) app.screens.push(screen);
        }
    }
    const seenBusiness = new Set();
    const uniqueBusinesses = businesses.filter((b) => !seenBusiness.has(b.id) && seenBusiness.add(b.id));
    for (const business of uniqueBusinesses) {
        business.apps = business.apps.filter((code) => /^\+?[A-Za-z]+$/.test(code));
        for (const code of business.apps) appOf(code).businesses.add(business.id);
    }

    // Short refs keep the hover's patterns under the length matches() allows
    const appList = [...apps.values()].sort((a, b) => Number(b.shared) - Number(a.shared) || b.businesses.size - a.businesses.size || a.code.localeCompare(b.code));
    appList.forEach((app, i) => { app.ref = `a${i + 1}`; });

    // Screens: a library screen is one card for every app that uses it; the others belong to their app
    const roots = rootComponents();
    const screens = new Map();
    const components = new Map();
    const componentOf = (name) => {
        const isNew = name.endsWith('*');
        const clean = name.replace(/\*$/, '');
        if (!components.has(clean)) {
            const rootInfo = roots.get(clean);
            const tier = isNew ? 'new' : rootInfo ? 'root' : 'composed';
            components.set(clean, { name: clean, tier, category: rootInfo?.category ?? (isNew ? 'planned' : 'composed'),
                summary: rootInfo?.summary ?? '', screens: new Set(), apps: new Set() });
        }
        return components.get(clean);
    };
    for (const app of appList) {
        for (const screen of app.screens) {
            const key = screen.status === 'has' && screen.part ? `lib:${screen.part}` : `${app.code}:${camel(screen.name)}`;
            if (!screens.has(key)) {
                const used = screen.status === 'has' && screen.part ? partComponents(screen.part) : undefined;
                const status = screen.status === 'has' && !used ? 'missing' : screen.status;
                const names = (used ?? TYPE_COMPONENTS[screen.type] ?? ['panel']).filter((name) => !GENERIC.has(name.replace(/\*$/, '')));
                screens.set(key, { key, name: screen.name, type: screen.type, status, part: used ? screen.part : '',
                    apps: new Set(), components: names.map((name) => componentOf(name)) });
            }
            screens.get(key).apps.add(app);
        }
    }
    const screenList = [...screens.values()];
    screenList.forEach((screen, i) => {
        screen.ref = `s${i + 1}`;
        for (const component of screen.components) {
            component.screens.add(screen.ref);
            for (const app of screen.apps) component.apps.add(app.ref);
        }
    });
    const componentList = [...components.values()].sort((a, b) =>
        ['root', 'composed', 'new'].indexOf(a.tier) - ['root', 'composed', 'new'].indexOf(b.tier) || b.screens.size - a.screens.size);
    componentList.forEach((component, i) => { component.ref = `c${i + 1}`; });

    const appRef = new Map(appList.map((app) => [app.code, app.ref]));
    const strOf = (refs) => `|${refs.join('|')}|`;

    const businessRecords = uniqueBusinesses
        .map((b) => ({ ...b, sector: SECTORS[b.naics.match(/\d\d/)?.[0] ?? ''] ?? 'Other' }))
        .sort((a, b) => a.file.localeCompare(b.file) || a.sector.localeCompare(b.sector) || a.priority - b.priority || a.name.localeCompare(b.name))
        .map((b) => {
            const refs = b.apps.map((code) => appRef.get(code)).filter(Boolean);
            return {
                key: `b_${b.id}`, ref: `b_${b.id}`, kind: 'business',
                title: short(b.name.replace(/\s*\(.*?\)\s*/g, ' ').trim(), 25),
                line1: short(`${b.sector} · NAICS ${b.naics}`, 31),
                line2: short(`${b.apps.length} apps · ${b.level} · priority ${b.priority}`, 31),
                line3: short(/^\d/.test(b.establishments) ? `${b.establishments.split(/[ (;]/)[0]} US sites` : 'US count unverified', 31),
                fill: COLOURS.priority[b.priority], accent: COLOURS.level[b.level],
                apps: refs, comps: [], appStr: strOf(refs), appRe: refs.length ? `\\|(${refs.join('|')})\\|` : '\\|none\\|',
            };
        });
    const appRecords = appList.map((app) => {
        const counts = { has: 0, pattern: 0, missing: 0 };
        for (const screen of screenList) if (screen.apps.has(app)) counts[screen.status]++;
        return {
            key: `a_${app.code.replace('+', 'x')}`, ref: app.ref, kind: 'app',
            title: short(app.shared ? `${app.name} (${app.code})` : app.name, 25),
            line1: app.shared ? 'shared app' : 'industry app',
            line2: `${app.businesses.size} businesses · ${counts.has + counts.pattern + counts.missing} screens`,
            line3: `has ${counts.has} · pattern ${counts.pattern} · new ${counts.missing}`,
            fill: app.shared ? COLOURS.app.shared : COLOURS.app.industry, accent: app.shared ? '#7f77dd' : '#888780',
            apps: [app.ref], comps: [], appStr: strOf([app.ref]), appRe: `\\|${app.ref}\\|`,
        };
    });
    const screenRecords = screenList
        .sort((a, b) => ['has', 'pattern', 'missing'].indexOf(a.status) - ['has', 'pattern', 'missing'].indexOf(b.status) || a.type.localeCompare(b.type) || a.name.localeCompare(b.name))
        .map((screen) => {
            const refs = [...screen.apps].map((app) => app.ref);
            const appNames = [...screen.apps].map((app) => app.shared ? app.code : app.name);
            return {
                key: screen.ref, ref: screen.ref, kind: 'screen',
                title: short(screen.name, 22),
                line1: short(screen.type, 25),
                line2: short(screen.apps.size > 1 ? `${screen.apps.size} apps` : appNames[0], 25),
                line3: '', fill: COLOURS.status[screen.status], accent: '#888780',
                apps: refs, comps: screen.components.map((c) => c.ref), appStr: strOf(refs), appRe: `\\|(${refs.join('|')})\\|`,
                part: screen.part, status: screen.status,
            };
        });
    const componentRecords = componentList.map((component) => {
        const refs = [...component.apps];
        return {
            key: `c_${component.name.replace(/[^A-Za-z0-9]/g, '_')}`, ref: component.ref, kind: 'comp',
            title: short(component.name.replace(/^universal\.composed\./, ''), 22),
            line1: short(`${component.tier} · ${component.category}`, 25),
            line2: `${component.screens.size} screens · ${refs.length} apps`,
            line3: '', fill: COLOURS.tier[component.tier], accent: '#888780',
            apps: refs, comps: [component.ref], appStr: strOf(refs).slice(0, 1000), appRe: '\\|none\\|',
        };
    });

    const heights = {
        businesses: place(businessRecords, 8, 190, 84, 10),
        apps: place(appRecords, 8, 190, 84, 10),
        screens: place(screenRecords, 10, 150, 56, 10),
        components: place(componentRecords, 10, 150, 56, 10),
    };
    const byKey = (records) => Object.fromEntries(records.map((record) => [record.key, record]));
    const catalog = {
        built: new Date().toISOString().slice(0, 10), heights,
        counts: { businesses: businessRecords.length, apps: appRecords.length, screens: screenRecords.length, components: componentRecords.length },
        businesses: byKey(businessRecords), apps: byKey(appRecords), screens: byKey(screenRecords), components: byKey(componentRecords),
    };
    writeFileSync(out, `${JSON.stringify(catalog, null, 1)}\n`);
    const status = { has: 0, pattern: 0, missing: 0 };
    for (const s of screenRecords) status[s.status]++;
    console.log(JSON.stringify({ counts: catalog.counts, heights, screens: status,
        newComponents: componentRecords.filter((c) => c.line1.startsWith('new')).length }));
}

async function load() {
    const catalog = JSON.parse(readFileSync(out, 'utf8'));
    const { client, call } = await connect();
    for (const section of ['businesses', 'apps', 'screens', 'components']) {
        const records = Object.values(catalog[section]);
        for (let i = 0; i < records.length; i += 50) {
            const operations = records.slice(i, i + 50).map(({ key, ...record }) => ({ op: 'set', path: key, value: record }));
            await call('ui_data_write', { dataset: `catalog-${section}`, model: 'catalog-card', operations });
        }
        console.log(`${section}: ${records.length}`);
    }
    await client.close();
}

/** The sections of the diagram, top down */
const SECTIONS = [
    { name: 'biz', dataset: 'businesses', kind: 'business', title: 'Businesses', w: 190, h: 84, bar: true,
        intro: 'Each card is a canned business: its sector and NAICS code, how many apps it takes, its regulated level and build priority, and how many US establishments there are. Fill: priority 1 green, 2 purple, 3 grey. Left bar: level P0 green, P1 blue, P2 amber, P3 orange, P4 red.',
        on: "$h.kind != 'business' && matches($h.appStr, $appRe)" },
    { name: 'apps', dataset: 'apps', kind: 'app', title: 'Apps', w: 190, h: 84, bar: true,
        intro: 'Each card is a canned app: shared apps (purple) serve many businesses, industry apps (grey) a few. The card counts the businesses that take it and its screens: in the library, built from a new pattern, or new.',
        on: "$h.kind != 'app' && includes($h.apps, $ref)" },
    { name: 'screens', dataset: 'screens', kind: 'screen', title: 'Screens', w: 150, h: 56, bar: false,
        intro: 'Each card is a screen an app needs, with its screen type and the app that uses it. Fill: in the library (green), built from a new universal pattern (purple), or a new screen (coral). A library screen used by several apps is one card.',
        on: "($h.kind == 'business' && matches($appStr, $h.appRe)) || ($h.kind == 'app' && includes($apps, $h.ref)) || ($h.kind == 'comp' && includes($comps, $h.ref))" },
    { name: 'comps', dataset: 'components', kind: 'comp', title: 'Components', w: 150, h: 56, bar: false,
        intro: 'Each card is a component the screens are built from: library root components (green), composed components (purple) and components still to build (coral), with how many screens and apps use it. Panels, text, headings, icons and buttons are left out: every screen has them.',
        on: "($h.kind == 'business' && matches($appStr, $h.appRe)) || ($h.kind == 'app' && includes($apps, $h.ref)) || ($h.kind == 'screen' && includes($h.comps, $ref))" },
];

/** The card drawn once per record of a section */
function cardRow(section) {
    const { w, h } = section;
    const big = h > 60;
    const text = (key, y, size, weight, colour) => ({ component: 'drawText', x: section.bar ? 16 : 10, y, fontSize: size,
        ...(weight ? { weight } : {}), fill: colour, [`<-_text`]: `$row.${key}` });
    return {
        component: 'drawGroup', '<-x': '$row.x', '<-y': '$row.y', '<-opacity': '$row.opacity',
        children: {
            box: { component: 'rect', width: w, height: h, radius: 8, '<-fill': '$row.fill', stroke: '#d3d1c7',
                '<-stroke': '$row.stroke', '<-strokeWidth': '$row.strokeWidth' },
            ...(section.bar ? { bar: { component: 'rect', x: 0, y: 0, width: 6, height: h, radius: 3, '<-fill': '$row.accent' } } : {}),
            title: text('title', big ? 24 : 20, big ? 13 : 12, 600, '#1f1e1c'),
            first: text('line1', big ? 44 : 36, big ? 11 : 10.5, 0, '#5f5e5a'),
            second: text('line2', big ? 60 : 50, big ? 11 : 10.5, 0, '#5f5e5a'),
            ...(big ? { third: text('line3', 76, 11, 0, '#5f5e5a') } : {}),
            hit: { component: 'rect', width: w, height: h, fill: '#ffffff', opacity: 0, interactive: true, '<-_label': '$row.title',
                on: { hover: [{ command: 'set', target: '#hovered.values', from: '$row' }] } },
        },
    };
}

async function connect() {
    const { Client } = await import(`file:///${join(root, 'node_modules/@modelcontextprotocol/sdk/dist/esm/client/index.js').replace(/\\/g, '/')}`);
    const { StreamableHTTPClientTransport } = await import(`file:///${join(root, 'node_modules/@modelcontextprotocol/sdk/dist/esm/client/streamableHttp.js').replace(/\\/g, '/')}`);
    const client = new Client({ name: 'catalog', version: '1.0.0' });
    await client.connect(new StreamableHTTPClientTransport(new URL('http://127.0.0.1:4205/mcp')));
    const call = async (name, args) => {
        const result = await client.callTool({ name, arguments: args });
        const body = result.content?.[0]?.text ?? '';
        if (result.isError) throw new Error(`${name}: ${body}`);
        return JSON.parse(body.startsWith('{') ? body : '{}');
    };
    return { client, call };
}

async function app() {
    const catalog = JSON.parse(readFileSync(out, 'utf8'));
    const { client, call } = await connect();
    const width = 1590;
    const children = {
        hovered: { component: 'text', '@id': 'hovered', hidden: true, values: { kind: 'none', ref: '' } },
        intro: { component: 'text', _text: `What we are building, top down: ${catalog.counts.businesses} businesses take ${catalog.counts.apps} apps, the apps need ${catalog.counts.screens} screens, and the screens are built from ${catalog.counts.components} components. Hover over a card to light up every related card in every section; move off the cards to clear it. Built from the research in docs/research on ${catalog.built}.`, muted: true },
    };
    for (const section of SECTIONS) {
        const height = catalog.heights[section.dataset];
        children[section.name] = {
            component: 'panel', _title: `${section.title} (${catalog.counts[section.dataset]})`,
            children: {
                note: { component: 'text', _text: section.intro, muted: true },
                diagram: {
                    component: 'drawing', _title: section.title, viewBox: { x: -6, y: -6, width: width + 12, height: height + 12 },
                    theme: { drawing: { height: `calc((100vw - 72px) * ${((height + 12) / (width + 12)).toFixed(4)})` } },
                    children: {
                        clear: { component: 'rect', x: -6, y: -6, width: width + 12, height: height + 12, fill: '#ffffff', opacity: 0,
                            interactive: true, _label: 'Clear the highlight',
                            on: { hover: [{ command: 'set', target: '#hovered.values', value: { kind: 'none', ref: '' } }] } },
                        cards: { component: 'drawRepeat', '<-records': `$.data.${section.name}`, row: cardRow(section) },
                    },
                },
            },
        };
    }
    const existing = await call('ui_list', { kind: 'apps', query: 'catalog-diagram' });
    const old = existing.items?.find((item) => item.name === 'catalog-diagram');
    if (old) await call('ui_delete', { kind: 'apps', name: 'catalog-diagram', expectedRevision: old.revision });
    const created = await call('ui_app_create', {
        name: 'catalog-diagram', title: 'Business blocks catalog', themes: ['catalog-paper'],
        data: Object.fromEntries(SECTIONS.map((s) => [s.name, { dataset: `catalog-${s.dataset}` }])),
        home: { component: 'panel', _title: 'Business blocks catalog', overflow: 'scroll', children },
    });
    const operations = [{ op: 'set', unit: 'rules.start', value: {
        when: { path: '$.data.biz' }, onLoad: true, do: [{ command: 'set', target: '#hovered.values', value: { kind: 'none', ref: '' } }] } }];
    for (const section of SECTIONS) {
        const at = (field) => `$.data.${section.name}.{id}.${field}`;
        const on = `(${section.on})`;
        operations.push({ op: 'set', unit: `tables.light_${section.name}`, value: {
            inputs: { h: '#hovered.values', ref: at('ref'), apps: at('apps'), comps: at('comps'), appStr: at('appStr'), appRe: at('appRe') },
            outputs: { opacity: at('opacity'), stroke: at('stroke'), strokeWidth: at('strokeWidth') },
            rows: [{
                opacity: `{{ ($h.kind == 'none' || $h.ref == $ref || ${on}) ? 1 : 0.18 }}`,
                stroke: `{{ $h.ref == $ref ? '#1f1e1c' : ($h.kind != 'none' && ${on}) ? '#2f6fde' : '#d3d1c7' }}`,
                strokeWidth: `{{ $h.ref == $ref ? 3 : ($h.kind != 'none' && ${on}) ? 2.5 : 1 }}`,
            }],
        } });
    }
    const configured = await call('ui_app_configure', { name: 'catalog-diagram', expectedRevision: created.revision,
        ephemeral: SECTIONS.flatMap((s) => ['opacity', 'stroke', 'strokeWidth'].map((field) => `$.data.${s.name}.*.${field}`)) });
    const logic = await call('ui_logic_write', { app: 'catalog-diagram', expectedRevision: configured.revision, operations });
    console.log(JSON.stringify({ app: created.name, revision: logic.revision, warnings: [...(created.warnings ?? []), ...(logic.warnings ?? [])] }));
    await client.close();
}

const command = process.argv[2];
if (command === 'build') build();
else if (command === 'load') await load();
else if (command === 'app') await app();
else console.error('usage: node bin/catalog.mjs build|load|app');
