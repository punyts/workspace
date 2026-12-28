import { GLTFExporter } from './three.mjs';

const JSON_CHUNK = 0x4e4f534a;
const BIN_CHUNK = 0x004e4942;

/**
 * Writes a scene as a GLB with three's GLTFExporter, then adds the textures each material names in `extras.unity`
 * (base, normal, emissive guids). An image with `bytes` is embedded in the binary chunk; one with a `uri` is named
 * only, for a texture kept once beside the models (a model asset's `textures`).
 * @param {import('three').Object3D} root
 * @param {import('three').AnimationClip[]} animations
 * @param {(guid: string) => ({ bytes: Buffer, mimeType: string } | { uri: string, mimeType: string }) | undefined} imageOf
 * @returns {Promise<Buffer>}
 */
export async function writeGlb(root, animations, imageOf) {
    const result = await new GLTFExporter().parseAsync(root, { binary: true, animations, onlyVisible: true });
    return embedTextures(Buffer.from(result), imageOf);
}

/** Adds the images, textures and a repeating sampler the materials' `extras.unity` name, and drops those extras */
export function embedTextures(glb, imageOf) {
    const { json, bin } = readGlb(glb);
    const pieces = [bin];
    let length = bin.length;
    const textureIds = new Map();
    const texture = (guid) => {
        if (textureIds.has(guid)) return textureIds.get(guid);
        const image = imageOf(guid);
        let id;
        if (image !== undefined) {
            json.images ??= [];
            json.textures ??= [];
            json.samplers ??= [{ magFilter: 9729, minFilter: 9987, wrapS: 10497, wrapT: 10497 }];
            if ('uri' in image) {
                json.images.push({ uri: image.uri, mimeType: image.mimeType });
            } else {
                json.bufferViews ??= [];
                json.bufferViews.push({ buffer: 0, byteOffset: length, byteLength: image.bytes.length });
                pieces.push(image.bytes);
                length += image.bytes.length;
                const padding = (4 - (length % 4)) % 4;
                if (padding > 0) {
                    pieces.push(Buffer.alloc(padding));
                    length += padding;
                }
                json.images.push({ bufferView: json.bufferViews.length - 1, mimeType: image.mimeType });
            }
            json.textures.push({ source: json.images.length - 1, sampler: 0 });
            id = json.textures.length - 1;
        }
        textureIds.set(guid, id);
        return id;
    };
    for (const material of json.materials ?? []) {
        const maps = material.extras?.unity;
        if (maps === undefined) continue;
        delete material.extras.unity;
        if (Object.keys(material.extras).length === 0) delete material.extras;
        const base = maps.base && texture(maps.base);
        if (base !== undefined) (material.pbrMetallicRoughness ??= {}).baseColorTexture = { index: base };
        const normal = maps.normal && texture(maps.normal);
        if (normal !== undefined) material.normalTexture = { index: normal };
        const emissive = maps.emissive && texture(maps.emissive);
        if (emissive !== undefined) material.emissiveTexture = { index: emissive };
    }
    if (length > 0) {
        json.buffers ??= [{}];
        json.buffers[0].byteLength = length;
    }
    return makeGlb(json, Buffer.concat(pieces, length));
}

/** The JSON and binary chunks of a GLB */
export function readGlb(glb) {
    if (glb.readUInt32LE(0) !== 0x46546c67) throw new Error('not a GLB');
    let offset = 12;
    let json;
    let bin = Buffer.alloc(0);
    while (offset < glb.length) {
        const length = glb.readUInt32LE(offset);
        const type = glb.readUInt32LE(offset + 4);
        const data = glb.subarray(offset + 8, offset + 8 + length);
        if (type === JSON_CHUNK) json = JSON.parse(data.toString('utf8'));
        else if (type === BIN_CHUNK) bin = data;
        offset += 8 + length;
    }
    return { json, bin };
}

function makeGlb(json, bin) {
    let text = Buffer.from(JSON.stringify(json), 'utf8');
    text = Buffer.concat([text, Buffer.alloc((4 - (text.length % 4)) % 4, 0x20)]);
    const binPadded = Buffer.concat([bin, Buffer.alloc((4 - (bin.length % 4)) % 4)]);
    const total = 12 + 8 + text.length + (binPadded.length > 0 ? 8 + binPadded.length : 0);
    const header = Buffer.alloc(12);
    header.writeUInt32LE(0x46546c67, 0);
    header.writeUInt32LE(2, 4);
    header.writeUInt32LE(total, 8);
    const chunkHead = (length, type) => {
        const head = Buffer.alloc(8);
        head.writeUInt32LE(length, 0);
        head.writeUInt32LE(type, 4);
        return head;
    };
    const parts = [header, chunkHead(text.length, JSON_CHUNK), text];
    if (binPadded.length > 0) parts.push(chunkHead(binPadded.length, BIN_CHUNK), binPadded);
    return Buffer.concat(parts, total);
}
