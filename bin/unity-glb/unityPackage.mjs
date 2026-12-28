import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';

/**
 * Reads a .unitypackage, a gzipped tar of one folder per asset named by its guid, each holding `pathname` (the asset's
 * project path), `asset` (its bytes; folders have none) and `asset.meta` (Unity's import settings). Returns the assets
 * by guid; the bytes are views into one unpacked buffer.
 * @param {string} file
 * @returns {Map<string, { guid: string, path: string, asset?: Buffer, meta?: string }>}
 */
export function readUnityPackage(file) {
    const tar = gunzipSync(readFileSync(file), { maxOutputLength: 4 * 1024 ** 3 });
    const entries = new Map();
    let offset = 0;
    let longName;
    while (offset + 512 <= tar.length) {
        const header = tar.subarray(offset, offset + 512);
        if (header.every((byte) => byte === 0)) break;
        const size = parseInt(text(header, 124, 12).trim() || '0', 8);
        const type = String.fromCharCode(header[156] || 48);
        const prefix = text(header, 345, 155);
        let name = longName ?? (prefix ? `${prefix}/${text(header, 0, 100)}` : text(header, 0, 100));
        longName = undefined;
        const body = tar.subarray(offset + 512, offset + 512 + size);
        offset += 512 + Math.ceil(size / 512) * 512;
        if (type === 'L') {
            longName = body.toString('utf8').replace(/\0+$/, '');
            continue;
        }
        if (type !== '0' && type !== '\0') continue;
        name = name.replace(/^\.\//, '');
        const slash = name.indexOf('/');
        if (slash < 0) continue;
        const guid = name.slice(0, slash);
        const part = name.slice(slash + 1);
        const entry = entries.get(guid) ?? { guid, path: '' };
        if (part === 'pathname') entry.path = body.toString('utf8').split('\n')[0].trim();
        else if (part === 'asset') entry.asset = body;
        else if (part === 'asset.meta') entry.meta = body.toString('utf8');
        entries.set(guid, entry);
    }
    return entries;
}

/** A NUL-terminated ASCII field of a tar header */
function text(header, at, length) {
    const field = header.subarray(at, at + length);
    const end = field.indexOf(0);
    return field.subarray(0, end < 0 ? length : end).toString('utf8');
}
