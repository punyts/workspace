#!/usr/bin/env node
import { mkdirSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { parseArgs } from 'node:util';
import { fitClips, readLocomotion } from './clips.mjs';
import { camelStep, Names, packOf, packWords, tagsOf, taxonomyOf, textureTaxonomyOf, titleOf } from './catalog.mjs';
import { writeGlb } from './glb.mjs';
import { embeddableImage } from './images.mjs';
import { PrefabConverter } from './prefabs.mjs';
import { THREE } from './three.mjs';
import { readUnityPackage } from './unityPackage.mjs';

const USAGE = `Converts a Unity package into model, texture and source assets for the statenet
(docs/design/unity-asset-import.md, docs/design/magnetic-market.md).

Usage: node bin/unity-glb/cli.mjs <package.unitypackage> <out-dir> [options]

  --prefix <name>    the publisher's first name step (default synty)
  --pack <name>      the pack's name step (default from the package's file name, e.g. darkFantasy)
  --title <text>     the pack's title (default from the package's file name)
  --credit <text>    the credit its terms carry (default "Synty Studios")
  --filter <text>    only prefabs whose path contains the text (case ignored); no FBX-only models or sources
  --limit <n>        at most n prefabs
  --embed            embed textures in each GLB instead of naming shared texture assets
  --no-animations    leave out the clips of skinned FBX files
  --clips <package>  Synty's Base Locomotion package: each skinned character gets its POLYGON Idle, Walk,
                     Run, Jump, Crouch and CrouchWalk clips (in place), fitted to its bones by name
  --no-sources       do not copy the package's files as source assets

Writes <out-dir>/models/**.glb (one per prefab and per FBX no prefab uses), textures/**.png|jpg (every image of the
package, TGA written as PNG), sources/** (every file of the package as it is) and manifest.json, which
\`statenet-server assets load\` reads.`;

const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
        prefix: { type: 'string', default: 'synty' },
        pack: { type: 'string' },
        title: { type: 'string' },
        credit: { type: 'string', default: 'Synty Studios' },
        filter: { type: 'string' },
        limit: { type: 'string' },
        embed: { type: 'boolean' },
        'no-animations': { type: 'boolean' },
        clips: { type: 'string' },
        'no-sources': { type: 'boolean' },
        help: { type: 'boolean' }
    }
});
if (values.help || positionals.length !== 2) {
    console.error(USAGE);
    process.exit(values.help ? 0 : 1);
}
const [packageFile, outDir] = positionals;
const LIMIT_BYTES = 10 * 1024 * 1024;
const IMAGE = /\.(png|tga|jpe?g)$/i;

// POLYGON_Dark_Fantasy_Unity_2022_3_v1_4_1.unitypackage: "Dark Fantasy", darkFantasy, edition "Unity 2022.3 1.4.1"
const fileTitle = basename(packageFile).replace(/\.unitypackage$/i, '');
const titleWords = fileTitle.replace(/_Unity_.*$/i, '').replace(/^POLYGON_/i, '').split('_').join(' ');
const pack = values.pack ?? camelStep(titleWords);
const packTitle = values.title ?? `POLYGON ${titleWords}`;
const edition = /_Unity_(\d+)_(\d+)_v(.+)$/i.exec(fileTitle);
const source = edition === null ? `${packTitle}, ${fileTitle}` : `${packTitle}, Unity ${edition[1]}.${edition[2]}, v${edition[3].replaceAll('_', '.')}`;

const started = Date.now();
const entries = readUnityPackage(packageFile);
const files = [...entries.values()].filter((entry) => entry.asset !== undefined);
let prefabs = files.filter((entry) => /\.prefab$/i.test(entry.path));
if (values.filter !== undefined) prefabs = prefabs.filter((entry) => entry.path.toLowerCase().includes(values.filter.toLowerCase()));
prefabs.sort((a, b) => a.path.localeCompare(b.path));
if (values.limit !== undefined) prefabs = prefabs.slice(0, Number(values.limit));
const whole = values.filter === undefined && values.limit === undefined;
console.error(`${entries.size} assets, ${prefabs.length} prefabs to convert`);

const names = new Names();
const nameOf = (path, step) => names.take(`${values.prefix}.${packOf(path, pack)}.${step}`.slice(0, 127));
const under = (path) => path.replace(/^Assets\//, '').replace(/^Synty\//, '');

// Textures: every image of the package, written once, named by the models that use them
const textures = new Map();
if (!values.embed) {
    for (const entry of files.filter((file) => IMAGE.test(file.path)).sort((a, b) => a.path.localeCompare(b.path))) {
        const title = titleOf(basename(entry.path));
        const name = nameOf(entry.path, camelStep(basename(entry.path).replace(/\.[^.]+$/, '')));
        const image = embeddableImage(entry.asset, entry.path);
        if (image === undefined) continue;
        const extension = image.mimeType === 'image/jpeg' ? '.jpg' : '.png';
        textures.set(entry.guid, { name, file: `textures/${under(entry.path).replace(/\.[^.]+$/, extension)}`, uri: `${name}${extension}`, mimeType: image.mimeType, bytes: image.bytes, title, taxonomy: textureTaxonomyOf(entry.path), pack: packOf(entry.path, pack), path: entry.path, used: false });
    }
}

// Every prefab is built before any is written, so open material slots can take what the whole package teaches
const locomotion = values.clips === undefined || values['no-animations'] ? undefined : readLocomotion(values.clips);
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
// FBX files no prefab uses, each a model of its own
if (whole) {
    for (const entry of files.filter((file) => /\.fbx$/i.test(file.path) && !converter.fbxCache.has(file.guid)).sort((a, b) => a.path.localeCompare(b.path))) {
        // a collision mesh is no model: it is kept as a source, and a prefab's mesh collider still reads it
        if (/(^|\/)Collision\/|_Collision\.fbx$/i.test(entry.path)) {
            built.push({ entry, notes: ['a collision mesh: kept as a source'] });
            continue;
        }
        const notes = ['no prefab uses this FBX: its materials are those the package gives its FBX materials'];
        try {
            const item = converter.buildFbx(entry.guid, notes);
            built.push({ entry, notes, ...(item ?? {}) });
        } catch (error) {
            built.push({ entry, notes: [...notes, `failed: ${error.message}`] });
        }
    }
}

const models = [];
const skipped = [];
let totalBytes = 0;
for (const item of built) {
    const { entry, notes } = item;
    const base = basename(entry.path).replace(/\.(prefab|fbx)$/i, '');
    if (item.root === undefined) {
        skipped.push({ path: entry.path, notes });
        continue;
    }
    let meshCount = 0;
    item.root.traverse((object) => {
        if (object.isMesh) meshCount += 1;
    });
    if (meshCount === 0) {
        skipped.push({ path: entry.path, notes: [...notes, 'no meshes: kept as a source only'] });
        continue;
    }
    const { guessed, grey } = converter.finish(item.slots);
    if (guessed > 0) notes.push(`${guessed} material slot(s) taken from other prefabs of the same FBX material`);
    if (grey > 0) notes.push(`${grey} material slot(s) without a material: grey`);
    const named = {};
    const imageOf = (guid) => {
        if (values.embed) return converter.image(guid);
        const texture = textures.get(guid);
        if (texture === undefined) return undefined;
        texture.used = true;
        named[texture.uri] = texture.name;
        return { uri: texture.uri, mimeType: texture.mimeType };
    };
    try {
        const colliders = converter.colliders(item.root);
        const box = new THREE.Box3().setFromObject(item.root);
        const size = box.isEmpty() ? undefined : box.getSize(new THREE.Vector3()).toArray().map((value) => Math.round(value * 1000) / 1000);
        const clips = values['no-animations'] ? [] : [...new Set(item.animations)];
        let skinned = false;
        item.root.traverse((object) => {
            if (object.isSkinnedMesh) skinned = true;
        });
        if (skinned && locomotion !== undefined) clips.push(...fitClips(item.root, entry.path, locomotion));
        const glb = await writeGlb(item.root, clips, imageOf);
        const file = `models/${under(entry.path).replace(/\.(prefab|fbx)$/i, '.glb')}`;
        mkdirSync(dirname(join(outDir, file)), { recursive: true });
        writeFileSync(join(outDir, file), glb);
        if (glb.length > LIMIT_BYTES) notes.push('over 10 MiB: too large for a model');
        totalBytes += glb.length;
        const title = titleOf(base);
        const taxonomy = taxonomyOf(entry.path);
        // a model of a shared pack (Synty's generic characters) comes in many packages: it names none of them, so every
        // package converts it alike and the load leaves the one already stored
        const owner = packOf(entry.path, pack);
        const shared = owner !== pack;
        models.push({
            name: nameOf(entry.path, camelStep(titleOf(base))),
            file,
            title,
            summary: shared ? `${title}, from Synty's shared ${packWords(owner)} assets` : `${title}, from Synty's ${packTitle}`,
            taxonomy,
            tags: tagsOf(title, taxonomy, packOf(entry.path, pack)),
            pack: packOf(entry.path, pack),
            purposes: [`${title.toLowerCase()} in a ${packWords(packOf(entry.path, pack))} scene`],
            ...(Object.keys(named).length > 0 && { textures: named }),
            ...(size !== undefined && { bounds: size }),
            ...(clips.length > 0 && { clips: clips.map((clip) => clip.name) }),
            ...(colliders.length > 0 && { colliders }),
            ...(!shared && { source }),
            path: entry.path,
            bytes: glb.length,
            notes
        });
    } catch (error) {
        skipped.push({ path: entry.path, notes: [...notes, `failed to write: ${error.message}`] });
    }
}

// Textures are written once each; those no model names are written too, since a pack's colour alternates are worth having
for (const texture of textures.values()) {
    mkdirSync(dirname(join(outDir, texture.file)), { recursive: true });
    writeFileSync(join(outDir, texture.file), texture.bytes);
}

// Every file of the package as it is, so a later converter can read what this one leaves out
const sources = [];
if (whole && !values['no-sources']) {
    for (const entry of files.sort((a, b) => a.path.localeCompare(b.path))) {
        const file = `sources/${under(entry.path)}`;
        mkdirSync(dirname(join(outDir, file)), { recursive: true });
        writeFileSync(join(outDir, file), entry.asset);
        const format = (/\.([^./]+)$/.exec(entry.path)?.[1] ?? 'bin').toLowerCase();
        sources.push({ name: nameOf(entry.path, `src${camelStep(under(entry.path).replace(/^Polygon[A-Za-z]+\//, '')).replace(/^./, (first) => first.toUpperCase())}`), file, path: entry.path, format, title: basename(entry.path), taxonomy: 'scenes.sources', pack: packOf(entry.path, pack), bytes: entry.asset.length });
    }
}

const manifest = {
    pack: { name: pack, prefix: values.prefix, title: packTitle, source, credit: values.credit },
    textures: [...textures.values()].map(({ name, file, title, taxonomy, pack: from, path, used }) => ({ name, file, title, taxonomy, pack: from, path, ...(!used && { unused: true }) })),
    models,
    sources,
    skipped
};
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);

const counts = new Map();
for (const { notes } of [...models, ...skipped]) for (const note of notes) {
    const kind = note.replace(/\d+/g, 'N').replace(/ (of|in|named|on nested prefab|source) .*$/, ' $1 …');
    counts.set(kind, (counts.get(kind) ?? 0) + 1);
}
const textureBytes = [...textures.values()].reduce((sum, texture) => sum + texture.bytes.length, 0);
console.error(`${models.length} models (${(totalBytes / 1048576).toFixed(1)} MB), ${textures.size} textures (${(textureBytes / 1048576).toFixed(1)} MB), ${sources.length} sources, ${skipped.length} skipped, in ${((Date.now() - started) / 1000).toFixed(0)} s`);
console.error(`${models.filter((model) => model.colliders !== undefined).length} models with colliders`);
for (const [kind, count] of [...counts].sort((a, b) => b[1] - a[1])) console.error(`  ${String(count).padStart(5)}  ${kind}`);
for (const [message, count] of converter.loaderWarnings) console.error(`  FBX loader (${count}x): ${message}`);
