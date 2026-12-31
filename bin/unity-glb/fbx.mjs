import { FBXLoader, THREE } from './three.mjs';

/**
 * An FBX file loaded as Unity imports it: in metres, scaled at the root as its importer settings say (`importScale`),
 * texture V flipped to glTF's top-left origin, vertex colours dropped (Unity's shaders for these packs do not draw them,
 * and glTF viewers would). The loader's warnings are counted, not printed.
 * @param {Buffer} bytes
 * @param {string} [meta] the FBX's `.meta`: Unity's import settings
 * @returns {{ root: THREE.Group, scale: number, meshes: THREE.Mesh[], animations: THREE.AnimationClip[], warnings: Map<string, number> }}
 */
export function loadFbx(bytes, meta) {
    const warnings = new Map();
    const warn = console.warn;
    console.warn = (...parts) => {
        const message = parts.join(' ');
        warnings.set(message, (warnings.get(message) ?? 0) + 1);
    };
    let group;
    try {
        group = new FBXLoader().parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '');
    } finally {
        console.warn = warn;
    }
    const meshes = [];
    const flipped = new Set();
    group.traverse((object) => {
        if (!object.isMesh) return;
        meshes.push(object);
        const geometry = object.geometry;
        if (flipped.has(geometry)) return;
        flipped.add(geometry);
        geometry.deleteAttribute('color');
        for (const name of Object.keys(geometry.attributes)) {
            if (!/^uv\d?$/.test(name)) continue;
            const uv = geometry.attributes[name];
            for (let index = 0; index < uv.count; index += 1) uv.setY(index, 1 - uv.getY(index));
        }
    });
    const scale = importScale(meta, unitScale(bytes));
    const root = new THREE.Group();
    root.scale.setScalar(scale);
    root.add(group);
    return { root, scale, meshes, animations: group.animations ?? [], warnings };
}

/**
 * The scale Unity's model importer gives an FBX: its Scale Factor (`globalScale`, 1 when not given) times, when
 * "Convert Units" is on (`useFileScale`, the default), the file's unit in metres (UnitScaleFactor is centimetres per unit)
 * @param {string | undefined} meta
 * @param {number} fileUnit
 */
export function importScale(meta, fileUnit) {
    const setting = (name) => {
        const match = new RegExp(`^\\s*${name}: *([-\\d.eE+]+) *$`, 'm').exec(meta ?? '');
        return match === null ? undefined : Number(match[1]);
    };
    const factor = setting('globalScale');
    const convert = setting('useFileScale') !== 0;
    return (factor !== undefined && Number.isFinite(factor) && factor > 0 ? factor : 1) * (convert ? fileUnit / 100 : 1);
}

/** The file's UnitScaleFactor (centimetres per unit), from a binary or an ASCII FBX; 1 when it is not given */
export function unitScale(bytes) {
    const name = 'UnitScaleFactor';
    const at = bytes.indexOf(name);
    if (at < 0) return 1;
    if (bytes.subarray(0, 18).toString('latin1') === 'Kaydara FBX Binary') {
        let position = at + name.length;
        for (let string = 0; string < 3; string += 1) {
            if (bytes[position] !== 0x53) return 1;
            position += 5 + bytes.readUInt32LE(position + 1);
        }
        return bytes[position] === 0x44 ? bytes.readDoubleLE(position + 1) : 1;
    }
    const match = /"UnitScaleFactor",\s*"double",\s*"Number",\s*"[^"]*",\s*([-\d.eE+]+)/.exec(bytes.subarray(at - 4, at + 200).toString('latin1'));
    return match === null ? 1 : Number(match[1]);
}
