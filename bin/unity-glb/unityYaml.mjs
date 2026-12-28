/**
 * Just enough of Unity's serialized YAML to read prefabs and materials: the documents of a file and the fields the
 * converter needs, read by pattern rather than by a YAML parser (Unity's tags and flow maps are not plain YAML).
 */

/**
 * The documents of a Unity YAML file: `--- !u!<classId> &<fileId>` headers, `stripped` when the object lives in a
 * source prefab.
 * @param {string} source
 */
export function unityDocuments(source) {
    const documents = [];
    const header = /^--- !u!(\d+) &(-?\d+)( stripped)?\s*$/gm;
    const starts = [...source.matchAll(header)];
    starts.forEach((match, index) => {
        const end = index + 1 < starts.length ? starts[index + 1].index : source.length;
        const body = source.slice(match.index + match[0].length, end);
        documents.push({ classId: Number(match[1]), fileId: match[2], stripped: match[3] !== undefined, body });
    });
    return documents;
}

/** `{fileID: N, guid: G, type: T}` as `{ fileId, guid }`, or undefined for a null reference */
export function parseRef(value) {
    const match = /fileID: (-?\d+)(?:, guid: (\w+))?/.exec(value ?? '');
    if (match === null || match[1] === '0') return undefined;
    return { fileId: match[1], guid: match[2] };
}

/** The raw value of the first `  <name>: value` line of a document body */
export function field(body, name) {
    const match = new RegExp(`^\\s*${name}: ?(.*)$`, 'm').exec(body);
    return match?.[1].trim();
}

/** The numbers of a flow map such as `{x: 0, y: 1, z: 0}` */
export function numbers(value) {
    const result = {};
    for (const match of (value ?? '').matchAll(/(\w+): (-?[\d.]+(?:[eE][-+]?\d+)?)/g)) result[match[1]] = Number(match[2]);
    return result;
}

/** The references listed under `<name>:` as `  - {fileID: …}` lines */
export function refList(body, name) {
    const match = new RegExp(`^(\\s*)${name}:\\s*$`, 'm').exec(body);
    if (match === null) return [];
    const list = [];
    for (const line of body.slice(match.index + match[0].length).split('\n').slice(1)) {
        const item = /^\s*- (\{.*\})\s*$/.exec(line);
        if (item === null) break;
        list.push(parseRef(item[1]));
    }
    return list;
}

/** The modifications of a PrefabInstance: `{ target, path, value, reference }` each */
export function modifications(body) {
    const list = [];
    const pattern = /- target: (\{[^}]*\})\s*\n\s*propertyPath: (.*)\n\s*value: ?(.*)\n\s*objectReference: (\{[^}]*\})/g;
    for (const match of body.matchAll(pattern)) {
        list.push({ target: parseRef(match[1])?.fileId, path: match[2].trim(), value: match[3].trim(), reference: parseRef(match[4]) });
    }
    return list;
}

/**
 * A material's saved properties: textures by property name (guid), floats and colours, and its shader keywords.
 * @param {string} source
 */
export function readMaterial(source) {
    const name = /^Material:\s*\n(?:.*\n)*?\s+m_Name: ?(.*)$/m.exec(source)?.[1].trim() ?? '';
    const textures = {};
    for (const match of source.matchAll(/- (\w+):\s*\n\s*m_Texture: (\{[^}]*\})/g)) {
        const ref = parseRef(match[2]);
        if (ref?.guid !== undefined) textures[match[1]] = ref.guid;
    }
    const floats = {};
    for (const match of source.matchAll(/^\s+- (\w+): (-?[\d.]+(?:[eE][-+]?\d+)?)\s*$/gm)) floats[match[1]] = Number(match[2]);
    const colors = {};
    for (const match of source.matchAll(/^\s+- (\w+): (\{r: [^}]*\})/gm)) colors[match[1]] = numbers(match[2]);
    const keywords = new Set();
    const shaderKeywords = field(source, 'm_ShaderKeywords');
    for (const keyword of (shaderKeywords ?? '').split(/\s+/)) if (keyword) keywords.add(keyword);
    const valid = /m_ValidKeywords:\s*\n((?:\s*- .*\n)*)/.exec(source);
    for (const line of valid?.[1].split('\n') ?? []) {
        const keyword = line.replace(/^\s*- /, '').trim();
        if (keyword) keywords.add(keyword);
    }
    return { name, textures, floats, colors, keywords };
}
