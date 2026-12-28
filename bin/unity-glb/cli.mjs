#!/usr/bin/env node
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { parseArgs } from 'node:util';
import { writeGlb } from './glb.mjs';
import { PrefabConverter } from './prefabs.mjs';
import { readUnityPackage } from './unityPackage.mjs';

const USAGE = `Converts the prefabs of a Unity package into GLB files for scene3d's model and mesh.

Usage: node bin/unity-glb/cli.mjs <package.unitypackage> <out-dir> [--filter <text>] [--limit <n>] [--no-animations]

  --filter <text>    only prefabs whose path contains the text (case ignored)
  --limit <n>        at most n prefabs
  --no-animations    leave out the clips of skinned FBX files

Writes <out-dir>/<prefab path under Assets>.glb and <out-dir>/manifest.json (each file's size and notes).`;

const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: { filter: { type: 'string' }, limit: { type: 'string' }, 'no-animations': { type: 'boolean' }, help: { type: 'boolean' } }
});
if (values.help || positionals.length !== 2) {
    console.error(USAGE);
    process.exit(values.help ? 0 : 1);
}
const [packageFile, outDir] = positionals;
const LIMIT_BYTES = 10 * 1024 * 1024;

const started = Date.now();
const entries = readUnityPackage(packageFile);
let prefabs = [...entries.values()].filter((entry) => entry.asset !== undefined && /\.prefab$/i.test(entry.path));
if (values.filter !== undefined) prefabs = prefabs.filter((entry) => entry.path.toLowerCase().includes(values.filter.toLowerCase()));
prefabs.sort((a, b) => a.path.localeCompare(b.path));
if (values.limit !== undefined) prefabs = prefabs.slice(0, Number(values.limit));
console.error(`${entries.size} assets, ${prefabs.length} prefabs to convert`);

// Every prefab is built before any is written, so open material slots can take what the whole package teaches
const converter = new PrefabConverter(entries);
const built = [];
for (const entry of prefabs) {
    const notes = [];
    try {
        built.push({ entry, notes, ...converter.build(entry.guid, notes) });
    } catch (error) {
        built.push({ entry, notes: [...notes, `failed: ${error.message}`] });
    }
}

const manifest = [];
let written = 0;
let totalBytes = 0;
for (const item of built) {
    const { entry, notes } = item;
    const file = join(outDir, relative('Assets', entry.path).replace(/\.prefab$/i, '.glb'));
    const record = { prefab: entry.path, file: relative(outDir, file).replaceAll('\\', '/'), bytes: 0, notes };
    manifest.push(record);
    if (item.root === undefined) continue;
    let meshCount = 0;
    item.root.traverse((object) => {
        if (object.isMesh) meshCount += 1;
    });
    if (meshCount === 0) {
        notes.push('no meshes: not written');
        continue;
    }
    const { guessed, grey } = converter.finish(item.slots);
    if (guessed > 0) notes.push(`${guessed} material slot(s) taken from other prefabs of the same FBX material`);
    if (grey > 0) notes.push(`${grey} material slot(s) without a material: grey`);
    try {
        const glb = await writeGlb(item.root, values['no-animations'] ? [] : dedupe(item.animations), (guid) => converter.image(guid));
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, glb);
        record.bytes = glb.length;
        if (glb.length > LIMIT_BYTES) notes.push('over 10 MiB: too large for a model upload');
        written += 1;
        totalBytes += glb.length;
    } catch (error) {
        notes.push(`failed to write: ${error.message}`);
    }
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);

const counts = new Map();
for (const { notes } of manifest) for (const note of notes) {
    const kind = note.replace(/\d+/g, 'N').replace(/ (of|in|named|on nested prefab|source) .*$/, ' $1 …');
    counts.set(kind, (counts.get(kind) ?? 0) + 1);
}
const unreferenced = [...entries.values()].filter((entry) => /\.fbx$/i.test(entry.path) && !converter.fbxCache.has(entry.guid)).length;
console.error(`${written} GLB files, ${(totalBytes / 1048576).toFixed(1)} MB, in ${((Date.now() - started) / 1000).toFixed(0)} s`);
if (unreferenced > 0) console.error(`${unreferenced} FBX files no converted prefab uses`);
for (const [kind, count] of [...counts].sort((a, b) => b[1] - a[1])) console.error(`  ${String(count).padStart(5)}  ${kind}`);
for (const [message, count] of converter.loaderWarnings) console.error(`  FBX loader (${count}x): ${message}`);

/** Clips once each: a prefab can hold several copies of one skinned FBX */
function dedupe(clips) {
    return [...new Set(clips)];
}
