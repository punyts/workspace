/**
 * Names, titles and taxonomy for a converted pack's assets (docs/design/magnetic-market.md, "The Synty org"). Synty
 * packs keep their content under `Assets/Synty/Polygon<Pack>/Prefabs/<Folder>/<Name>.prefab`; a pack's package also
 * carries Synty's shared `PolygonGeneric`, which is named as its own pack so it is stored once.
 *
 * The taxonomy says what a thing is, never which pack it came from: the pack is the asset's bundle and a tag. It is not
 * decided here. `taxonomy.logic.json` is a StateUI logic module of lookup tables (prefix, folder, name words, pack);
 * this file only cuts a path into the facts the tables read (`factsOf`) and runs the module in the logic engine.
 */
import { readFileSync } from 'node:fs';
import { createLogicEngine } from '@punyts/stateui-app/core';

/** Prefixes of Synty file names that say a kind or a family, not a thing (Synty's own misspellings included) */
const NAME_PREFIXES = /^(?:SM|SK|SC|SD|SF|SS|ST|SA|PF)_(?:(?:Gen|Generic|Gerneric)_)?/i;

/** Kind words a title drops after the family prefix (`SM_Bld_Wall_01` to `Wall 01`) */
const KIND_WORDS = /^(?:FX|Bld|Prop|Env|Chr|Wep|Veh|Item|Sign|Gen|Generic)_/i;

/** A name step: lower camel case of the words, starting with a letter */
export function camelStep(text) {
    const words = text.split(/[^A-Za-z0-9]+/).filter(Boolean);
    const step = words.map((word, index) => (index === 0 ? (/^[A-Z0-9]+$/.test(word) ? word.toLowerCase() : word[0].toLowerCase() + word.slice(1)) : word[0].toUpperCase() + word.slice(1))).join('');
    return /^[a-z]/.test(step) ? step : `n${step}`;
}

/**
 * The pack a path is under, as a name step: `Polygon<Pack>` (`darkFantasy`, `generic`), `Simple<Pack>`,
 * `Interface<Pack>`, `SidekickCharacters` (`sidekick`) or `PNB_<Biome>` (`natureBiomes`), else the given default
 */
export function packOf(path, fallback) {
    for (const step of path.split('/')) {
        if (/^Polygon[A-Z]/.test(step)) return camelStep(step.slice('Polygon'.length));
        if (/^Simple[A-Z]/.test(step)) return camelStep(step);
        if (/^Interface[A-Z]/.test(step)) return camelStep(step);
        if (/^SidekickCharacters$/i.test(step)) return 'sidekick';
        if (/^PNB_/i.test(step)) return 'natureBiomes';
    }
    return fallback;
}

/** The words of a pack step for titles, tags and purposes: `darkFantasy` to `dark fantasy` */
export function packWords(step) {
    return step.replace(/([a-z])([A-Z0-9])/g, '$1 $2').toLowerCase();
}

/** The title of a file name: family and kind prefixes dropped, words split (`SM_Bld_Wagon_01` to `Wagon 01`) */
export function titleOf(fileName) {
    let base = fileName.replace(/\.[^.]+$/, '').replace(NAME_PREFIXES, '');
    while (KIND_WORDS.test(base)) base = base.replace(KIND_WORDS, '');
    return base
        .split(/[_\s]+/)
        .filter(Boolean)
        .map((word) => word.replace(/([a-z])([A-Z])/g, '$1 $2'))
        .join(' ')
        .replace(/^./, (first) => first.toUpperCase());
}

/** Search tags: the title's words, every step of the taxonomy below its root, and the pack's words, once each */
export function tagsOf(title, taxonomy, pack) {
    const words = [...title.toLowerCase().split(/\s+/), ...taxonomy.split('.').slice(1), ...(pack === undefined ? [] : [packWords(pack)])];
    return [...new Set(words.filter((word) => /[a-z]/.test(word) && word.length > 1))];
}

/** Gives each wanted name once, case ignored as the store ignores it: a second wanted name gets a number */
export class Names {
    #taken = new Set();

    take(wanted) {
        let name = wanted;
        for (let index = 2; this.#taken.has(name.toLowerCase()); index += 1) name = `${wanted}${index}`;
        this.#taken.add(name.toLowerCase());
        return name;
    }
}

/**
 * The facts a path gives the taxonomy tables, and no taxonomy knowledge: `pack` (its Synty folder), `ext` (`prefab`,
 * `texture` or the file's extension), the file name's `prefix` and second word, the deepest folder under `Prefabs`, its
 * parent and the first, and the `words` of the name
 */
export function factsOf(path) {
    const steps = path.split('/');
    const file = steps[steps.length - 1];
    const ext = file.includes('.') ? file.split('.').pop().toLowerCase() : '';
    const base = file.replace(/\.[^.]+$/, '').replace(NAME_PREFIXES, '');
    const parts = base.split('_').filter(Boolean);
    const spoken = parts.flatMap((part) => part.replace(/([a-z])([A-Z0-9])/g, '$1 $2').toLowerCase().split(' ')).filter(Boolean);
    const words = [...new Set(spoken.flatMap((word) => (word.length > 3 && word.endsWith('s') ? [word, word.slice(0, -1)] : [word])))];
    const root = steps.findIndex((step) => /^(?:Polygon[A-Z]|Simple[A-Z]|SidekickCharacters$|Interface[A-Z]|Animation[A-Z]|PNB_)/.test(step));
    const at = steps.findIndex((step) => step.toLowerCase() === 'prefabs' || step.toLowerCase() === 'prefab');
    const folders = (at < 0 ? steps.slice(root + 1, -1) : steps.slice(at + 1, -1)).map((step) => step.toLowerCase());
    return {
        pack: (root < 0 ? '' : steps[root]).toLowerCase(),
        ext: ext === 'prefab' ? 'prefab' : ['png', 'tga', 'jpg', 'psd'].includes(ext) ? 'texture' : ext,
        prefix: (parts[0] ?? '').toLowerCase(),
        word2: (parts[1] ?? '').toLowerCase(),
        line: (root < 0 ? '' : steps[root]).match(/^(?:polygon|simple|sidekick|interface|pnb)/i)?.[0].toLowerCase() ?? '',
        folder: folders.at(-1) ?? '',
        parent: folders.at(-2) ?? '',
        top: folders[0] ?? '',
        folders,
        words
    };
}

/** The logic engine over `taxonomy.logic.json`, in a memory of its own, made on first use */
let classifier;

function classify(path, output) {
    if (classifier === undefined) {
        const logic = JSON.parse(readFileSync(new URL('./taxonomy.logic.json', import.meta.url), 'utf8'));
        const state = { data: { f: {}, o: {} } };
        const get = (at) => at.slice(2).split('.').reduce((value, step) => value?.[step], state);
        const apply = (write) => {
            const steps = write.path.slice(2).split('.');
            let at = state;
            for (const step of steps.slice(0, -1)) at = at[step] ??= {};
            at[steps[steps.length - 1]] = write.value;
        };
        const failures = [];
        const engine = createLogicEngine(logic, { get, commit: (writes) => writes.forEach(apply), failed: (failure) => failures.push(failure), newKey: () => 'k' });
        classifier = { state, apply, engine, failures };
    }
    const { state, apply, engine, failures } = classifier;
    const value = factsOf(path);
    const previous = state.data.f;
    apply({ path: '$.data.f', value });
    engine.changes([{ path: '$.data.f', value, previous }]);
    if (failures.length > 0) throw new Error(`taxonomy.logic.json failed for ${path}: ${JSON.stringify(failures[0])}`);
    return state.data.o[output];
}

/** The taxonomy of a prefab or FBX path, from the logic module */
export function taxonomyOf(path) {
    return classify(path, 'code');
}

/** The taxonomy of a standalone texture, from the logic module */
export function textureTaxonomyOf(path) {
    return classify(path, 'textureCode');
}
