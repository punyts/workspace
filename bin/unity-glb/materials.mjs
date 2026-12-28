import { THREE } from './three.mjs';
import { readMaterial } from './unityYaml.mjs';

// Texture and value properties of the shaders these packs use, in the order they are tried: Synty's own shaders, URP
// Lit, the built-in Standard shader and HDRP
const BASE_MAPS = ['_Albedo_Map', '_BaseMap', '_MainTex', '_BaseColorMap', '_Albedo', '_Texture'];
const NORMAL_MAPS = ['_Normal_Map', '_BumpMap', '_NormalMap', '_Normal'];
const EMISSION_MAPS = ['_Emission_Map', '_EmissionMap', '_EmissiveColorMap', '_Emissive_Map'];
const BASE_COLORS = ['_BaseColor', '_Color', '_Albedo_Tint', '_Tint'];
const EMISSION_COLORS = ['_EmissionColor', '_Emission_Color', '_EmissiveColor'];

const first = (record, names) => names.map((name) => record[name]).find((value) => value !== undefined);

/**
 * A Unity material as a MeshStandardMaterial: its base colour (Unity stores sRGB), alpha clipping or blending, culling,
 * smoothness and metalness, and the guids of its base, normal and emission textures in `userData.unity` for the GLB
 * writer to embed (Node cannot hold them as three textures). Emission counts only when the material turns it on.
 * @param {string} source the .mat file
 * @param {(guid: string) => boolean} hasTexture
 */
export function unityMaterial(source, hasTexture) {
    const { name, textures, floats, colors, keywords } = readMaterial(source);
    const material = new THREE.MeshStandardMaterial({ name });
    const color = first(colors, BASE_COLORS);
    if (color !== undefined) material.color.setRGB(color.r ?? 1, color.g ?? 1, color.b ?? 1, THREE.SRGBColorSpace);
    const clip = floats._AlphaClip === 1 || floats._Alpha_Clip === 1 || floats._AlphaCutoffEnable === 1 || keywords.has('_ALPHATEST_ON');
    if (clip) material.alphaTest = first(floats, ['_Cutoff', '_AlphaClipThreshold', '_Alpha_Clip_Threshold', '_AlphaCutoff']) ?? 0.5;
    else if (floats._Surface === 1 || keywords.has('_SURFACE_TYPE_TRANSPARENT')) {
        material.transparent = true;
        material.opacity = color?.a ?? 1;
    }
    if (floats._Cull === 0 || floats._CullMode === 0 || floats._DoubleSidedEnable === 1) material.side = THREE.DoubleSide;
    material.metalness = first(floats, ['_Metallic', '_Metallicness']) ?? 0;
    material.roughness = 1 - (first(floats, ['_Smoothness', '_Glossiness']) ?? 0);
    const maps = {};
    const base = first(textures, BASE_MAPS);
    if (base !== undefined && hasTexture(base)) maps.base = base;
    const normal = first(textures, NORMAL_MAPS);
    if (normal !== undefined && hasTexture(normal)) maps.normal = normal;
    const emissionOn = floats._Enable_Emission === 1 || floats._EnableEmission === 1 || floats._Emission === 1 || keywords.has('_EMISSION');
    const emission = first(textures, EMISSION_MAPS);
    if (emissionOn) {
        const glow = first(colors, EMISSION_COLORS) ?? { r: 1, g: 1, b: 1 };
        material.emissive.setRGB(Math.min(glow.r, 1), Math.min(glow.g, 1), Math.min(glow.b, 1), THREE.SRGBColorSpace);
        if (emission !== undefined && hasTexture(emission)) maps.emissive = emission;
    }
    material.userData.unity = maps;
    return material;
}
