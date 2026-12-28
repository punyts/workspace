import { crc32, deflateSync } from 'node:zlib';

/**
 * A texture as glTF can embed it: PNG and JPEG pass through, TGA is decoded and written as PNG. Other formats (PSD, EXR,
 * TIFF) are refused with undefined.
 * @param {Buffer} bytes
 * @param {string} path
 * @returns {{ bytes: Buffer, mimeType: string } | undefined}
 */
export function embeddableImage(bytes, path) {
    if (bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return { bytes, mimeType: 'image/png' };
    if (bytes[0] === 0xff && bytes[1] === 0xd8) return { bytes, mimeType: 'image/jpeg' };
    if (/\.tga$/i.test(path)) {
        const image = decodeTga(bytes);
        return image === undefined ? undefined : { bytes: encodePng(image), mimeType: 'image/png' };
    }
    return undefined;
}

/**
 * Decodes a TGA (true-colour or greyscale, raw or run-length, 8, 24 or 32 bits) to RGBA rows from the top.
 * @param {Buffer} bytes
 * @returns {{ width: number, height: number, rgba: Uint8Array } | undefined}
 */
export function decodeTga(bytes) {
    const idLength = bytes[0];
    const colorMapType = bytes[1];
    const imageType = bytes[2];
    const width = bytes.readUInt16LE(12);
    const height = bytes.readUInt16LE(14);
    const depth = bytes[16];
    const descriptor = bytes[17];
    if (colorMapType !== 0 || ![2, 3, 10, 11].includes(imageType) || ![8, 24, 32].includes(depth)) return undefined;
    const grey = imageType === 3 || imageType === 11;
    if (grey !== (depth === 8)) return undefined;
    const size = depth / 8;
    const pixels = width * height;
    const raw = new Uint8Array(pixels * size);
    let at = 18 + idLength;
    if (imageType < 9) {
        raw.set(bytes.subarray(at, at + raw.length));
    } else {
        let out = 0;
        while (out < raw.length && at < bytes.length) {
            const packet = bytes[at++];
            const count = (packet & 0x7f) + 1;
            if (packet & 0x80) {
                const pixel = bytes.subarray(at, at + size);
                at += size;
                for (let n = 0; n < count; n += 1, out += size) raw.set(pixel, out);
            } else {
                raw.set(bytes.subarray(at, at + count * size), out);
                at += count * size;
                out += count * size;
            }
        }
    }
    const topDown = (descriptor & 0x20) !== 0;
    const rgba = new Uint8Array(pixels * 4);
    for (let y = 0; y < height; y += 1) {
        const sourceRow = topDown ? y : height - 1 - y;
        for (let x = 0; x < width; x += 1) {
            const from = (sourceRow * width + x) * size;
            const to = (y * width + x) * 4;
            if (grey) {
                rgba[to] = rgba[to + 1] = rgba[to + 2] = raw[from];
                rgba[to + 3] = 255;
            } else {
                rgba[to] = raw[from + 2];
                rgba[to + 1] = raw[from + 1];
                rgba[to + 2] = raw[from];
                rgba[to + 3] = size === 4 ? raw[from + 3] : 255;
            }
        }
    }
    return { width, height, rgba };
}

/**
 * Encodes RGBA pixels as a PNG: RGB when every pixel is opaque, each row filtered by the filter with the smallest sum.
 * @param {{ width: number, height: number, rgba: Uint8Array }} image
 */
export function encodePng({ width, height, rgba }) {
    let opaque = true;
    for (let at = 3; at < rgba.length; at += 4) if (rgba[at] !== 255) { opaque = false; break; }
    const channels = opaque ? 3 : 4;
    const stride = width * channels;
    const rows = Buffer.alloc((stride + 1) * height);
    let previous = new Uint8Array(stride);
    const line = new Uint8Array(stride);
    const candidates = [0, 1, 2, 3, 4].map(() => new Uint8Array(stride));
    for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) for (let c = 0; c < channels; c += 1) line[x * channels + c] = rgba[(y * width + x) * 4 + c];
        let best = 0;
        let bestSum = Infinity;
        for (let filter = 0; filter < 5; filter += 1) {
            const out = candidates[filter];
            let sum = 0;
            for (let i = 0; i < stride; i += 1) {
                const a = i >= channels ? line[i - channels] : 0;
                const b = previous[i];
                const c = i >= channels ? previous[i - channels] : 0;
                const predictor = filter === 0 ? 0 : filter === 1 ? a : filter === 2 ? b : filter === 3 ? (a + b) >> 1 : paeth(a, b, c);
                const value = (line[i] - predictor) & 0xff;
                out[i] = value;
                sum += value < 128 ? value : 256 - value;
            }
            if (sum < bestSum) { bestSum = sum; best = filter; }
        }
        rows[y * (stride + 1)] = best;
        rows.set(candidates[best], y * (stride + 1) + 1);
        previous = Uint8Array.from(line);
    }
    const ihdr = Buffer.alloc(13);
    ihdr.writeUInt32BE(width, 0);
    ihdr.writeUInt32BE(height, 4);
    ihdr[8] = 8;
    ihdr[9] = opaque ? 2 : 6;
    return Buffer.concat([
        Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
        chunk('IHDR', ihdr),
        chunk('IDAT', deflateSync(rows, { level: 9 })),
        chunk('IEND', Buffer.alloc(0))
    ]);
}

function paeth(a, b, c) {
    const p = a + b - c;
    const pa = Math.abs(p - a);
    const pb = Math.abs(p - b);
    const pc = Math.abs(p - c);
    return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
}

function chunk(type, data) {
    const head = Buffer.alloc(8);
    head.writeUInt32BE(data.length, 0);
    head.write(type, 4, 'ascii');
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), data])) >>> 0, 0);
    return Buffer.concat([head, data, crc]);
}
