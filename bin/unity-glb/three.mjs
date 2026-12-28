import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

// three's FBX loader and glTF exporter run in Node with two stand-ins: textures named inside an FBX are not loaded (the
// prefabs' materials supply them), and the exporter's FileReader reads Blobs through their own promises
const require = createRequire(import.meta.url);
const root = dirname(dirname(require.resolve('three')));
const load = (path) => import(pathToFileURL(join(root, path)).href);

export const THREE = await load('build/three.module.js');
export const { FBXLoader } = await load('examples/jsm/loaders/FBXLoader.js');
export const { GLTFExporter } = await load('examples/jsm/exporters/GLTFExporter.js');
export const SkeletonUtils = await load('examples/jsm/utils/SkeletonUtils.js');

THREE.TextureLoader.prototype.load = function () {
    return new THREE.Texture();
};

globalThis.FileReader ??= class FileReader {
    readAsArrayBuffer(blob) {
        void blob.arrayBuffer().then((buffer) => this.#done(buffer));
    }

    readAsDataURL(blob) {
        void blob.arrayBuffer().then((buffer) => this.#done(`data:${blob.type || 'application/octet-stream'};base64,${Buffer.from(buffer).toString('base64')}`));
    }

    #done(result) {
        this.result = result;
        this.onload?.({ target: this });
        this.onloadend?.({ target: this });
    }
};
