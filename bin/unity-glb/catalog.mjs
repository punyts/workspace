/**
 * Names, titles and taxonomy for a converted pack's assets (docs/design/magnetic-market.md, "The Synty org"). Synty
 * packs keep their content under `Assets/Synty/Polygon<Pack>/Prefabs/<Folder>/<Name>.prefab`; a pack's package also
 * carries Synty's shared `PolygonGeneric`, which is named as its own pack so it is stored once.
 *
 * The taxonomy says what a thing is, never which pack it came from: the pack is the asset's bundle and a tag. The
 * file-name prefix decides the kind (`SM_Prop_`, `SM_Bld_`, `FX_`), then the folders under `Prefabs`, deepest first,
 * else `objects.props`.
 */

/** A file name's kind, after `SM_`/`SK_`/`SC_`/`SD_` and `Gen_`/`Generic_` are dropped, and the code it gives */
const PREFIX_TAXONOMY = [
    [/^(?:bld|building|buildings|highrise)(?:_|$)/i, 'places.buildings'],
    [/^(?:env|environment)(?:_|$)/i, 'places.environment'],
    [/^(?:prop|props)(?:_|$)/i, 'objects.props'],
    [/^(?:wep|weapon)(?:_|$)/i, 'objects.weapons'],
    [/^mech(?:_|$)/i, 'objects.vehicles.mechs'],
    [/^(?:veh|vehicle|helicopter)(?:_|$)/i, 'objects.vehicles'],
    [/^(?:item|pickup|card|cards)(?:_|$)/i, 'objects.items'],
    [/^tool(?:_|$)/i, 'objects.props.tools'],
    [/^sign(?:_|$)/i, 'objects.props.signs'],
    [/^rune(?:_|$)/i, 'objects.props.runes'],
    [/^trap(?:_|$)/i, 'objects.props.traps'],
    [/^icon(?:_|$)/i, 'objects.icons'],
    [/^primitive(?:_|$)/i, 'objects.primitives'],
    [/^deadbody(?:_|$)/i, 'people.characters.remains'],
    [/^gib(?:_|$)/i, 'objects.props.debris'],
    [/^(?:chr|chrr|char|character|pawn)(?:_|$)/i, 'people.characters'],
    [/^tree(?:_|$)/i, 'nature.plants.trees'],
    [/^(?:plant|foliage)(?:_|$)/i, 'nature.plants'],
    [/^rock(?:_|$)/i, 'nature.rocks'],
    [/^(?:terrain|river|swamp)(?:_|$)/i, 'nature.terrain'],
    [/^(?:skydome|skyline|simplesky)(?:_|$)/i, 'scenes.skies'],
    [/^(?:fx|lightray)(?:_|$)/i, 'scenes.effects'],
    [/^decal(?:_|$)/i, 'textures.decals']
];

/** Modular body parts, matched on the name: they win over the plain character prefix */
const PART_NAME = /^(?:chr_)?(?:head|hips|torso|arm(?:upper|lower)(?:left|right)|leg(?:left|right)|hand|foot|faceplate)(?:_|[A-Z]|$)/i;

/** Sidekick's modular parts: `SK_<SPECIES>_<BODYPART>_<NN>…` */
const SIDEKICK_PART = /^SK_[A-Z]{4}_[A-Z]{4}_\d+/;

/** Folder names under `Prefabs` (lower case) and the code they give */
const FOLDER_TAXONOMY = {
    base: 'places.buildings.modular',
    base_buildings: 'places.buildings.modular',
    parts: 'places.buildings.modular',
    building: 'places.buildings',
    buildings: 'places.buildings',
    preset: 'places.buildings.presets',
    presets: 'places.buildings.presets',
    environment: 'places.environment',
    environments: 'places.environment',
    walls: 'places.interiors.walls',
    floors: 'places.interiors.floors',
    pillars: 'places.interiors.walls',
    trees: 'nature.plants.trees',
    plants: 'nature.plants',
    foliage: 'nature.plants',
    rocks: 'nature.rocks',
    rock: 'nature.rocks',
    terrain: 'nature.terrain',
    dogs: 'nature.animals.dogs',
    cats: 'nature.animals.cats',
    characters: 'people.characters',
    character: 'people.characters',
    characters_presets: 'people.characters',
    deadbodies: 'people.characters.remains',
    attachments: 'people.attachments',
    attach: 'people.attachments',
    chr_attach: 'people.attachments',
    characterattachments: 'people.attachments',
    pilotattachments: 'people.attachments',
    head_attachments: 'people.attachments.head',
    hair: 'people.attachments.hair',
    bags: 'people.attachments.bags',
    characters_modularparts_static: 'people.parts',
    props: 'objects.props',
    prop: 'objects.props',
    furniture: 'objects.props.furniture',
    'kitchen props': 'objects.props.furniture',
    'desk props': 'objects.props.furniture',
    signs: 'objects.props.signs',
    banners: 'objects.props.banners',
    pottery: 'objects.props.pottery',
    baskets: 'objects.props.containers',
    greebles: 'objects.props.machinery',
    debris: 'objects.props.debris',
    playground: 'objects.props.toys',
    masks: 'objects.props.masks',
    tools: 'objects.props.tools',
    runes: 'objects.props.runes',
    trap: 'objects.props.traps',
    weapons: 'objects.weapons',
    weapon: 'objects.weapons',
    guns: 'objects.weapons.guns',
    melee: 'objects.weapons.melee',
    modular: 'objects.weapons.modular',
    vehicles: 'objects.vehicles',
    vehicle: 'objects.vehicles',
    veh_attachments: 'objects.vehicles.parts',
    mechattachments: 'objects.vehicles.mechs',
    items: 'objects.items',
    item: 'objects.items',
    cards: 'objects.items.cards',
    icons: 'objects.icons',
    primitives: 'objects.primitives',
    fx: 'scenes.effects',
    decals: 'textures.decals',
    skies: 'scenes.skies'
};

/** Environment pieces that are nature, not the built world */
const ENV_KEYWORDS = [
    [/skydome|skyline|cloud/i, 'scenes.skies'],
    [/rock|boulder|cliff|basalt|stone(?!_?wall)/i, 'nature.rocks'],
    [/tree|bush|hedge|grass|flower|fern|foliage|vine|ivy|crop|shrub|reed|moss|leaves|lilypad|log(?:_|$)/i, 'nature.plants'],
    [/terrain|ground|water|river|lake|mud|swamp|hill|mountain|shoreline|landslide/i, 'nature.terrain']
];

/** A prop's third step from a word of its name that starts or ends with one of these, when no folder gives one */
const PROP_WORDS = [
    ['banners', /^(?:flag|banner)s?$/],
    ['furniture', /^(?:chair|table|desk|couch|sofa|bed|shelf|cabinet|stool|bench|wardrobe|drawer)|(?:chair|desk|shelf|stool|bench)$/],
    ['lighting', /^(?:lamp|lantern|candle|chandelier|torch|light)|(?:lamp|light|candle)$/],
    ['containers', /^(?:crate|barrel|box|chest|basket|sack|bag|bucket|jar|urn)s?$/],
    ['food', /^(?:bottle|food|bread|apple|meat|cheese|cup|mug|plate|bowl|fish|pie)s?$/],
    ['signs', /^signs?$|^signpost/],
    ['debris', /^(?:rubble|debris|plank|pile)s?$/]
];

/** The kind of an effect: `FX_Fire_01` to `fire` */
const FX_KINDS = [
    [/fire|candle|flame|torch|lava|ember|spark/i, 'fire'],
    [/smoke|dust|fog|steam|cloud|mist|exhaust/i, 'smoke'],
    [/rain|snow|wind|leaves|petals|aurora|storm/i, 'weather'],
    [/water|waterfall|splash|bubbles|ripple|fountain/i, 'water'],
    [/gunshot|impact|explosion|blood|bullet|grenade|shell|crash/i, 'impact'],
    [/magic|spirit|portal|curse|glow|energy/i, 'magic'],
    [/laser|light|sun|beam|ray/i, 'light']
];

/** Prefixes of Synty file names that say a kind or a family, not a thing (Synty's own misspellings included) */
const NAME_PREFIXES = /^(?:SM|SK|SC|SD|PF)_(?:(?:Gen|Generic|Gerneric)_)?/i;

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
 * `SidekickCharacters` (`sidekick`) or `PNB_<Biome>` (`natureBiomes`), else the given default
 */
export function packOf(path, fallback) {
    for (const step of path.split('/')) {
        if (/^Polygon[A-Z]/.test(step)) return camelStep(step.slice('Polygon'.length));
        if (/^Simple[A-Z]/.test(step)) return camelStep(step);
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

/** The taxonomy of a standalone texture, by its folder or name */
export function textureTaxonomyOf(path) {
    const lower = path.toLowerCase();
    if (/\/decals?\//.test(lower) || /decal/.test(lower.split('/').pop())) return 'textures.decals';
    if (/\/emissive\/|_emission|_emissive/.test(lower)) return 'textures.emissive';
    if (/\/alts?\//.test(lower)) return 'textures.alts';
    if (/\/fx\//.test(lower)) return 'textures.fx';
    return 'textures.atlas';
}

/** The taxonomy of a prefab or FBX path: its name's prefix, then its folders deepest first, then `objects.props` */
export function taxonomyOf(path) {
    const steps = path.split('/');
    const file = steps[steps.length - 1].replace(/\.[^.]+$/, '');
    const name = file.replace(NAME_PREFIXES, '');
    if (PART_NAME.test(name) || SIDEKICK_PART.test(file)) return 'people.parts';
    const at = steps.findIndex((step) => step.toLowerCase() === 'prefabs' || step.toLowerCase() === 'models');
    const folders = (at < 0 ? [] : steps.slice(at + 1, -1)).map((step) => step.toLowerCase());
    for (const [pattern, code] of PREFIX_TAXONOMY) {
        if (!pattern.test(name)) continue;
        if (code === 'places.environment') return environmentOf(name, folders);
        if (code === 'scenes.effects') return `scenes.effects.${kindOf(FX_KINDS, name) ?? 'misc'}`;
        const deeper = refine(code, folders);
        if (deeper !== undefined) return deeper;
        if (code === 'objects.props') {
            const words = name.replace(/^props?_/i, '').split(/_|(?<=[a-z])(?=[A-Z])/).map((word) => word.toLowerCase());
            const kind = PROP_WORDS.find(([, pattern]) => words.some((word) => pattern.test(word)));
            return kind === undefined ? code : `${code}.${kind[0]}`;
        }
        return code;
    }
    for (let index = folders.length - 1; index >= 0; index -= 1) {
        const code = FOLDER_TAXONOMY[folders[index]];
        if (code !== undefined) return code === 'places.environment' ? environmentOf(name, folders) : code;
    }
    return 'objects.props';
}

/** A deeper step from the folders under a kind: `Weapons/Guns` to `objects.weapons.guns` */
function refine(code, folders) {
    for (let index = folders.length - 1; index >= 0; index -= 1) {
        const deeper = FOLDER_TAXONOMY[folders[index]];
        if (deeper === undefined) continue;
        if (deeper.startsWith(`${code}.`)) return deeper;
        if (code === 'people.characters' && deeper.startsWith('people.')) return deeper;
    }
    return undefined;
}

/** Environment pieces: rocks, plants and terrain go to nature, interior shells to interiors, the rest stay places */
function environmentOf(name, folders) {
    const nature = ENV_KEYWORDS.find(([pattern]) => pattern.test(name));
    if (nature !== undefined) return nature[1];
    for (let index = folders.length - 1; index >= 0; index -= 1) {
        const code = FOLDER_TAXONOMY[folders[index]];
        if (code?.startsWith('places.interiors') || code?.startsWith('nature.')) return code;
    }
    return 'places.environment';
}

function kindOf(kinds, name) {
    return kinds.find(([pattern]) => pattern.test(name))?.[1];
}

/** Search tags: the title's words, every step of the taxonomy below its root, and the pack's words, once each */
export function tagsOf(title, taxonomy, pack) {
    const words = [...title.toLowerCase().split(/\s+/), ...taxonomy.split('.').slice(1), ...(pack === undefined ? [] : [packWords(pack)])];
    return [...new Set(words.filter((word) => /[a-z]/.test(word) && word.length > 1))];
}

/** Gives each wanted name once: a second wanted name gets a number */
export class Names {
    #taken = new Set();

    take(wanted) {
        let name = wanted;
        for (let index = 2; this.#taken.has(name); index += 1) name = `${wanted}${index}`;
        this.#taken.add(name);
        return name;
    }
}
