// The clips of Synty's Base Locomotion package, retargeted onto the skinned characters of another package
import { loadFbx } from './fbx.mjs';
import { THREE } from './three.mjs';
import { readUnityPackage } from './unityPackage.mjs';

/**
 * The in-place POLYGON clips of Synty's Base Locomotion package each character gets, by the name it plays under. The
 * root motion variants (`_RootMotion_`) move the character's root; these play where it stands, so a game moves it
 */
const LOCOMOTION = [
    { name: 'Idle', path: /\/Polygon\/(Masculine|Feminine)\/Idle\/A_Idle_Standing_(Masc|Femn)\.fbx$/i },
    { name: 'Walk', path: /\/Polygon\/(Masculine|Feminine)\/Locomotion\/Walk\/A_Walk_F_(Masc|Femn)\.fbx$/i },
    { name: 'Run', path: /\/Polygon\/(Masculine|Feminine)\/Locomotion\/Run\/A_Run_F_(Masc|Femn)\.fbx$/i },
    { name: 'Jump', path: /\/Polygon\/(Masculine|Feminine)\/InAir\/A_Jump_Walking_(Masc|Femn)\.fbx$/i },
    { name: 'Crouch', path: /\/Polygon\/(Masculine|Feminine)\/Idle\/A_Idle_Crouching_(Masc|Femn)\.fbx$/i },
    { name: 'CrouchWalk', path: /\/Polygon\/(Masculine|Feminine)\/Locomotion\/Shuffle\/A_Shuffle_Crouching_F_(Masc|Femn)\.fbx$/i }
];

/** The package's T-pose of its own skeleton: the pose its clips are measured from */
const T_POSE = /\/Polygon\/Neutral\/Additive\/TPose\/A_TPose_Neut\.fbx$/i;

/** A character whose path or name says it is a woman takes the feminine clips; every other the masculine ones */
const FEMININE = /female|femn|woman|women|girl|queen|princess|witch|lady/i;

/** Frames a retargeted clip is sampled at, per second */
const FPS = 30;

/** Unity names a duplicate GameObject `Thumb_01 1`; the clip's FBX names the bone `Thumb_01_1`, as three makes node names */
const bindingName = (name) => name.replace(/\s/g, '_');

/** The bones of a tree by binding name, the first of each name */
function bonesOf(root) {
    const bones = new Map();
    root.traverse((object) => {
        if (object.isBone && !bones.has(bindingName(object.name))) bones.set(bindingName(object.name), object);
    });
    return bones;
}

/**
 * A source skeleton that can be posed by a clip at a time: its bones go back to their rest values first, then take the
 * clip's values; the world matrices are updated
 */
class Posable {
    constructor(root) {
        this.root = root;
        this.bones = bonesOf(root);
        this.rest = new Map([...this.bones].map(([name, bone]) => [name, { position: bone.position.clone(), quaternion: bone.quaternion.clone(), scale: bone.scale.clone() }]));
    }

    pose(clip, time) {
        for (const [name, rest] of this.rest) {
            const bone = this.bones.get(name);
            bone.position.copy(rest.position);
            bone.quaternion.copy(rest.quaternion);
            bone.scale.copy(rest.scale);
        }
        if (clip !== undefined) {
            for (const track of clip.tracks) {
                const dot = track.name.lastIndexOf('.');
                const bone = this.bones.get(bindingName(track.name.slice(0, dot)));
                const property = track.name.slice(dot + 1);
                if (bone === undefined || !['position', 'quaternion', 'scale'].includes(property)) continue;
                const value = track.createInterpolant().evaluate(Math.min(time, track.times[track.times.length - 1]));
                bone[property].fromArray(value);
            }
        }
        this.root.updateMatrixWorld(true);
    }
}

const worldQuaternion = (object) => object.getWorldQuaternion(new THREE.Quaternion());
const worldPosition = (object) => object.getWorldPosition(new THREE.Vector3());

/**
 * Reads the locomotion clips of an animation package: `{ masculine, feminine }`, each a list of `{ clip, skeleton }`
 * (the clip named as `LOCOMOTION` names it, and the skeleton of its FBX posed in the package's T-pose for reference).
 * Throws when the package has none of them or no T-pose
 */
export function readLocomotion(packageFile) {
    const sets = { masculine: [], feminine: [] };
    let tPose;
    const found = [];
    for (const entry of readUnityPackage(packageFile).values()) {
        if (entry.asset === undefined) continue;
        if (T_POSE.test(entry.path)) tPose = loadFbx(entry.asset, entry.meta).animations[0];
        const wanted = LOCOMOTION.find((clip) => clip.path.test(entry.path));
        if (wanted !== undefined) found.push({ entry, wanted });
    }
    if (tPose === undefined) throw new Error(`${packageFile} has no POLYGON T-pose (A_TPose_Neut)`);
    for (const { entry, wanted } of found) {
        const fbx = loadFbx(entry.asset, entry.meta);
        const clip = fbx.animations[0];
        if (clip === undefined) continue;
        clip.name = wanted.name;
        const skeleton = new Posable(fbx.root);
        skeleton.pose(tPose, 0);
        const rest = new Map([...skeleton.bones].map(([name, bone]) => [name, { quaternion: worldQuaternion(bone), position: worldPosition(bone) }]));
        (/Feminine/i.test(entry.path) ? sets.feminine : sets.masculine).push({ clip, skeleton, rest });
    }
    if (sets.masculine.length + sets.feminine.length === 0) throw new Error(`${packageFile} has none of the POLYGON locomotion clips`);
    const order = (item) => LOCOMOTION.findIndex((clip) => clip.name === item.clip.name);
    for (const set of Object.values(sets)) set.sort((a, b) => order(a) - order(b));
    return sets;
}

/**
 * The clips of `sets` retargeted onto a skinned character whose bind pose is a T-pose, as Synty's are: each bone the
 * character shares by name with the clip's skeleton turns in the world as the source bone turns from the package's
 * T-pose, and the hips move as the source hips move, scaled by the two hips' heights. Bones the source does not have
 * follow their parents. `path` is the character's package path, which picks the masculine or feminine clips
 */
export function fitClips(root, path, sets) {
    const set = FEMININE.test(path) ? (sets.feminine.length > 0 ? sets.feminine : sets.masculine) : (sets.masculine.length > 0 ? sets.masculine : sets.feminine);
    root.updateMatrixWorld(true);
    const targets = bonesOf(root);
    // The character's bones in tree order, parents first, with their rest values
    const order = [];
    root.traverse((object) => {
        if (object.isBone) order.push(object);
    });
    const restWorld = new Map(order.map((bone) => [bone, { quaternion: worldQuaternion(bone), position: worldPosition(bone) }]));
    const hips = targets.get('Hips');
    const fitted = [];
    for (const { clip, skeleton, rest } of set) {
        const shared = [...targets.keys()].filter((name) => skeleton.bones.has(name));
        if (shared.length === 0) continue;
        const frames = Math.max(2, Math.round(clip.duration * FPS) + 1);
        const times = Float32Array.from({ length: frames }, (_, index) => (index * clip.duration) / (frames - 1));
        const rotations = new Map(order.map((bone) => [bone, new Float32Array(frames * 4)]));
        const hipsPositions = new Float32Array(frames * 3);
        const sourceHips = skeleton.bones.get('Hips');
        const heightScale = hips !== undefined && sourceHips !== undefined ? restWorld.get(hips).position.y / Math.max(1e-6, rest.get('Hips').position.y) : 1;
        for (let frame = 0; frame < frames; frame += 1) {
            skeleton.pose(clip, times[frame]);
            const world = new Map();
            for (const bone of order) {
                const name = bindingName(bone.name);
                const parentWorld = bone.parent?.isBone ? world.get(bone.parent) : bone.parent === null ? new THREE.Quaternion() : worldQuaternion(bone.parent);
                let turned;
                if (skeleton.bones.has(name)) {
                    // The source bone's turn from its T-pose, laid on the character's T-pose
                    const delta = worldQuaternion(skeleton.bones.get(name)).multiply(rest.get(name).quaternion.clone().invert());
                    turned = delta.multiply(restWorld.get(bone).quaternion);
                } else {
                    turned = parentWorld.clone().multiply(bone.quaternion);
                }
                world.set(bone, turned);
                parentWorld.clone().invert().multiply(turned).normalize().toArray(rotations.get(bone), frame * 4);
            }
            if (hips !== undefined && sourceHips !== undefined) {
                const moved = worldPosition(sourceHips).sub(rest.get('Hips').position).multiplyScalar(heightScale).add(restWorld.get(hips).position);
                hips.parent.worldToLocal(moved).toArray(hipsPositions, frame * 3);
            }
        }
        const tracks = order
            // A bone the source does not have keeps its own turn under its parent: it needs no track
            .filter((bone) => skeleton.bones.has(bindingName(bone.name)))
            .map((bone) => new THREE.QuaternionKeyframeTrack(`${bone.name}.quaternion`, times, rotations.get(bone)));
        if (hips !== undefined && sourceHips !== undefined) tracks.push(new THREE.VectorKeyframeTrack(`${hips.name}.position`, times, hipsPositions));
        fitted.push(new THREE.AnimationClip(clip.name, clip.duration, tracks));
    }
    return fitted;
}

