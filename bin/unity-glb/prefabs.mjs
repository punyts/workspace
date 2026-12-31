import { loadFbx } from './fbx.mjs';
import { embeddableImage } from './images.mjs';
import { unityMaterial } from './materials.mjs';
import { SkeletonUtils, THREE } from './three.mjs';
import { field, modifications, numbers, parseRef, refList, unityDocuments } from './unityYaml.mjs';
import { COLLIDER_CLASSES, placedCollider, readCollider, readUnityMesh } from './colliders.mjs';

const GAME_OBJECT = 1;
const TRANSFORM = 4;
const MESH_RENDERER = 23;
const MESH_FILTER = 33;
const SKINNED_MESH_RENDERER = 137;
const PREFAB_INSTANCE = 1001;
const UNITY_MESH = /\.asset$/i;
const MATERIAL_SLOT = /^m_Materials\.Array\.data\[(\d+)\]$/;

/**
 * Turns the prefabs of an unpacked .unitypackage into three scenes in glTF's space: right-handed, metres, Y up. Unity
 * mirrors X when it imports an FBX, so a Unity position (x, y, z) is (-x, y, z) here and a rotation (x, y, z, w) is
 * (x, -y, -z, w). A prefab is either a variant of an FBX model (a PrefabInstance with material overrides) or its own
 * GameObjects with MeshFilters and renderers that name meshes inside FBX files, and may nest other prefabs.
 *
 * A material slot is resolved from the prefab when it can be; Unity names the objects of an FBX by hashed ids, so in an
 * FBX with several meshes an override is matched by GameObject name, or by the slot when every override of that slot
 * names the same material. A slot still open after every prefab is built takes the material most often given to its
 * FBX material name elsewhere in the package (`learned`), else a plain grey one.
 */
export class PrefabConverter {
    /** @param {Map<string, { guid: string, path: string, asset?: Buffer, meta?: string }>} entries */
    constructor(entries) {
        this.entries = entries;
        this.fbxCache = new Map();
        this.materialCache = new Map();
        this.imageCache = new Map();
        this.hullCache = new Map();
        this.learned = new Map();
        this.loaderWarnings = new Map();
        this.grey = new THREE.MeshStandardMaterial({ name: 'Unresolved', color: 0x808080, roughness: 1 });
    }

    /** The loaded FBX of a guid, or undefined (not in the package, not an FBX or unreadable) */
    fbx(guid, notes) {
        if (this.fbxCache.has(guid)) return this.fbxCache.get(guid);
        const entry = this.entries.get(guid);
        let loaded;
        if (entry?.asset !== undefined && /\.fbx$/i.test(entry.path)) {
            try {
                loaded = loadFbx(entry.asset, entry.meta);
                for (const mesh of loaded.meshes) mesh.userData.fbxMaterials = [].concat(mesh.material).map((material) => material.name);
                for (const [message, count] of loaded.warnings) this.loaderWarnings.set(message, (this.loaderWarnings.get(message) ?? 0) + count);
            } catch (error) {
                notes.push(`could not read ${entry.path}: ${error.message}`);
            }
        } else notes.push(entry === undefined ? `mesh source ${guid} is not in the package` : `mesh source ${entry.path} is not an FBX`);
        this.fbxCache.set(guid, loaded);
        return loaded;
    }

    /** The three material of a .mat guid, or undefined */
    material(guid) {
        if (guid === undefined) return undefined;
        if (this.materialCache.has(guid)) return this.materialCache.get(guid);
        const entry = this.entries.get(guid);
        const material = entry?.asset !== undefined && /\.mat$/i.test(entry.path)
            ? unityMaterial(entry.asset.toString('utf8'), (texture) => this.entries.get(texture)?.asset !== undefined)
            : undefined;
        this.materialCache.set(guid, material);
        return material;
    }

    /**
     * An FBX no prefab uses, as Unity would place it alone: its meshes with every material slot open, so `finish`
     * gives each the material the package's prefabs give that FBX material most often
     */
    buildFbx(guid, notes) {
        const fbx = this.fbx(guid, notes);
        if (fbx === undefined) return undefined;
        const skinned = fbx.meshes.some((mesh) => mesh.isSkinnedMesh);
        const root = skinned ? SkeletonUtils.clone(fbx.root) : fbx.root.clone();
        root.name = this.entries.get(guid).path.split('/').pop().replace(/\.fbx$/i, '');
        const slots = [];
        root.traverse((object) => {
            if (object.isMesh) this.#assign(object, [], slots);
        });
        if (skinned) pruneBones(root);
        return { root, slots, animations: skinned ? [...fbx.animations] : [] };
    }

    /**
     * The colliders of a built prefab in glTF axes, relative to its root: each GameObject's colliders placed by its
     * matrix. A convex mesh collider reads its Unity-serialized hull; a mesh collider on an FBX mesh names the mesh
     */
    colliders(root) {
        root.updateMatrixWorld(true);
        const toRoot = root.matrixWorld.clone().invert();
        const placed = [];
        root.traverse((object) => {
            for (const collider of object.unityColliders ?? []) {
                const matrix = toRoot.clone().multiply(object.matrixWorld);
                const done = placedCollider(collider, matrix, (ref) => this.#colliderMesh(ref, collider.name));
                if (done !== undefined) placed.push(done);
            }
        });
        return placed;
    }

    /** The hull of a Unity-serialized mesh, or the name of an FBX mesh, that a mesh collider names */
    #colliderMesh(ref, gameObjectName) {
        const entry = ref?.guid === undefined ? undefined : this.entries.get(ref.guid);
        if (entry?.asset === undefined) return undefined;
        if (UNITY_MESH.test(entry.path)) {
            const key = `${ref.guid}:${ref.fileId}`;
            if (!this.hullCache.has(key)) this.hullCache.set(key, readUnityMesh(entry.asset.toString("utf8"), ref.fileId));
            return this.hullCache.get(key);
        }
        return { name: gameObjectName };
    }

    /** The embeddable image of a texture guid, converted once */
    image(guid) {
        if (this.imageCache.has(guid)) return this.imageCache.get(guid);
        const entry = this.entries.get(guid);
        const image = entry?.asset === undefined ? undefined : embeddableImage(entry.asset, entry.path);
        this.imageCache.set(guid, image);
        return image;
    }

    /**
     * Builds a prefab. Returns its root, its animations and its material slots (resolved or open), and fills `notes`.
     * @param {string} guid
     * @param {string[]} notes
     */
    build(guid, notes, depth = 0) {
        const entry = this.entries.get(guid);
        const documents = unityDocuments(entry.asset.toString('utf8'));
        const slots = [];
        const animations = [];
        const gameObjects = new Map();
        const transforms = new Map();
        const filters = new Map();
        const renderers = new Map();
        const instances = new Map();
        const colliders = [];
        for (const { classId, fileId, stripped, body } of documents) {
            if (COLLIDER_CLASSES.has(classId) && !stripped) {
                const collider = readCollider(classId, body);
                if (collider !== undefined) colliders.push(collider);
                continue;
            }
            if (classId === GAME_OBJECT && !stripped) {
                gameObjects.set(fileId, { name: field(body, 'm_Name') ?? '', active: field(body, 'm_IsActive') !== '0' });
            } else if (classId === TRANSFORM) {
                transforms.set(fileId, {
                    stripped,
                    instance: parseRef(field(body, 'm_PrefabInstance'))?.fileId,
                    gameObject: parseRef(field(body, 'm_GameObject'))?.fileId,
                    father: parseRef(field(body, 'm_Father'))?.fileId,
                    position: numbers(field(body, 'm_LocalPosition')),
                    rotation: numbers(field(body, 'm_LocalRotation')),
                    scale: numbers(field(body, 'm_LocalScale'))
                });
            } else if (classId === MESH_FILTER && !stripped) {
                filters.set(parseRef(field(body, 'm_GameObject'))?.fileId, parseRef(field(body, 'm_Mesh')));
            } else if ((classId === MESH_RENDERER || classId === SKINNED_MESH_RENDERER) && !stripped) {
                renderers.set(parseRef(field(body, 'm_GameObject'))?.fileId, {
                    skinned: classId === SKINNED_MESH_RENDERER,
                    enabled: field(body, 'm_Enabled') !== '0',
                    mesh: classId === SKINNED_MESH_RENDERER ? parseRef(field(body, 'm_Mesh')) : undefined,
                    materials: refList(body, 'm_Materials')
                });
            } else if (classId === PREFAB_INSTANCE && field(body, 'm_IsPrefabParent') !== '1') {
                // A legacy prefab (before Unity 2018.3) heads its own file with a class 1001 Prefab that names no source
                instances.set(fileId, {
                    parent: parseRef(field(body, 'm_TransformParent'))?.fileId,
                    source: parseRef(field(body, 'm_SourcePrefab'))?.guid,
                    modifications: modifications(body)
                });
            }
        }

        const root = new THREE.Group();
        root.name = entry.path.split('/').pop().replace(/\.prefab$/i, '');
        const objects = new Map();
        const byGameObject = new Map();

        // Nested prefabs and FBX variants, each placed by the transform overrides of its root
        const instanceObjects = new Map();
        for (const [fileId, instance] of instances) {
            const object = this.#instance(instance, notes, slots, animations, depth);
            if (object !== undefined) instanceObjects.set(fileId, object);
        }

        // The prefab's own GameObjects
        for (const [fileId, transform] of transforms) {
            if (transform.stripped) {
                const object = instanceObjects.get(transform.instance);
                if (object !== undefined) objects.set(fileId, object);
                continue;
            }
            const object = new THREE.Object3D();
            const gameObject = gameObjects.get(transform.gameObject);
            object.name = gameObject?.name ?? '';
            object.visible = gameObject?.active ?? true;
            placeUnity(object, transform.position, transform.rotation, transform.scale);
            objects.set(fileId, object);
            byGameObject.set(transform.gameObject, object);
        }
        const attach = (object, parentId) => {
            const parent = parentId === undefined ? undefined : objects.get(parentId);
            if (parent !== undefined && parent !== object) parent.add(object);
            else if (object.parent === null) {
                object.position.set(0, 0, 0);
                root.add(object);
            }
        };
        for (const [fileId, transform] of transforms) if (!transform.stripped) attach(objects.get(fileId), transform.father);
        for (const [fileId, instance] of instances) {
            const object = instanceObjects.get(fileId);
            if (object !== undefined) attach(object, instance.parent);
        }

        // A GameObject draws only when it and every parent are active
        const transformOf = new Map([...transforms].filter(([, transform]) => !transform.stripped).map(([id, transform]) => [transform.gameObject, id]));
        const activeInHierarchy = (gameObjectId) => {
            let transformId = transformOf.get(gameObjectId);
            for (let steps = 0; transformId !== undefined && steps < 256; steps += 1) {
                const transform = transforms.get(transformId);
                if (transform === undefined || transform.stripped) break;
                if (gameObjects.get(transform.gameObject)?.active === false) return false;
                transformId = transform.father;
            }
            return true;
        };

        // Colliders ride on their GameObject's object, placed at the end (`colliders`)
        for (const collider of colliders) {
            if (!activeInHierarchy(collider.gameObject)) continue;
            const object = byGameObject.get(collider.gameObject);
            if (object === undefined) continue;
            collider.name = gameObjects.get(collider.gameObject)?.name;
            (object.unityColliders ??= []).push(collider);
        }

        // Meshes: a static mesh is placed by its GameObject; skinned meshes keep their FBX's bones, one copy per FBX
        const skinnedByFbx = new Map();
        for (const [gameObjectId, renderer] of renderers) {
            const gameObject = gameObjects.get(gameObjectId);
            if (!renderer.enabled || gameObject === undefined || !activeInHierarchy(gameObjectId)) continue;
            const meshRef = renderer.skinned ? renderer.mesh : filters.get(gameObjectId);
            if (meshRef?.guid === undefined) continue;
            const fbx = this.fbx(meshRef.guid, notes);
            if (fbx === undefined) continue;
            const mesh = findMesh(fbx, gameObject.name);
            if (mesh === undefined) {
                notes.push(`no mesh named ${gameObject.name} in ${this.entries.get(meshRef.guid)?.path}`);
                continue;
            }
            if (renderer.skinned) {
                const wanted = skinnedByFbx.get(meshRef.guid) ?? new Map();
                wanted.set(mesh.name, renderer.materials);
                skinnedByFbx.set(meshRef.guid, wanted);
                continue;
            }
            const placed = new THREE.Mesh(unityGeometry(mesh, fbx.scale), mesh.material);
            placed.name = gameObject.name;
            placed.userData.fbxMaterials = mesh.userData.fbxMaterials;
            this.#assign(placed, renderer.materials, slots);
            (byGameObject.get(gameObjectId) ?? root).add(placed);
        }
        const copies = [];
        for (const [fbxGuid, wanted] of skinnedByFbx) {
            const fbx = this.fbx(fbxGuid, notes);
            const copy = SkeletonUtils.clone(fbx.root);
            const drop = [];
            copy.traverse((object) => {
                if (!object.isMesh) return;
                if (wanted.has(object.name)) this.#assign(object, wanted.get(object.name), slots);
                else drop.push(object);
            });
            for (const object of drop) object.removeFromParent();
            root.add(copy);
            copies.push(copy);
            animations.push(...fbx.animations);
        }
        if (copies.length > 0) {
            mergeBones(root, copies);
            for (const copy of copies) pruneBones(copy);
        }
        return { root, slots, animations };
    }

    /** A PrefabInstance: a copy of its FBX or prefab, with its material overrides and its root placed */
    #instance(instance, notes, slots, animations, depth) {
        const source = this.entries.get(instance.source);
        if (source?.asset === undefined) {
            notes.push(`instance source ${instance.source} is not in the package`);
            return undefined;
        }
        let object;
        const overrides = new Map();
        for (const change of instance.modifications) {
            const slot = MATERIAL_SLOT.exec(change.path);
            if (slot === null) continue;
            const byTarget = overrides.get(change.target) ?? [];
            byTarget[Number(slot[1])] = change.reference;
            overrides.set(change.target, byTarget);
        }
        if (/\.fbx$/i.test(source.path)) {
            const fbx = this.fbx(instance.source, notes);
            if (fbx === undefined) return undefined;
            object = fbx.meshes.some((mesh) => mesh.isSkinnedMesh) ? SkeletonUtils.clone(fbx.root) : fbx.root.clone();
            unpivotTop(object);
            if (fbx.meshes.some((mesh) => mesh.isSkinnedMesh)) animations.push(...fbx.animations);
            const meshes = [];
            object.traverse((child) => {
                if (child.isMesh) meshes.push(child);
            });
            const lists = [...overrides.values()];
            if (meshes.length === 1) {
                this.#assign(meshes[0], lists[0] ?? [], slots);
            } else {
                // Several meshes: a slot takes a material only when every override of that slot agrees on it
                const agreed = [];
                const length = Math.max(0, ...lists.map((list) => list.length));
                for (let index = 0; index < length; index += 1) {
                    const guids = new Set(lists.map((list) => list[index]?.guid).filter((guid) => guid !== undefined));
                    agreed[index] = guids.size === 1 ? lists.find((list) => list[index]?.guid !== undefined)[index] : undefined;
                }
                if (lists.length > 0 && agreed.some((ref, index) => ref === undefined && lists.some((list) => list[index] !== undefined))) {
                    notes.push(`material overrides of ${source.path.split('/').pop()} differ between its meshes`);
                }
                for (const mesh of meshes) this.#assign(mesh, agreed, slots);
            }
        } else if (/\.prefab$/i.test(source.path) && depth < 8) {
            const nested = this.build(instance.source, notes, depth + 1);
            object = nested.root;
            slots.push(...nested.slots);
            animations.push(...nested.animations);
            if (overrides.size > 0) notes.push(`material overrides on nested prefab ${source.path.split('/').pop()} are not applied`);
        } else {
            notes.push(`instance source ${source.path} is not an FBX or a prefab`);
            return undefined;
        }
        const placement = rootPlacement(instance.modifications);
        const holder = new THREE.Group();
        holder.name = source.path.split('/').pop().replace(/\.\w+$/, '');
        placeUnity(holder, placement.position, placement.rotation, placement.scale);
        holder.add(object);
        return holder;
    }

    /** Gives a mesh the Unity materials of its slots, recording each slot (open when the prefab names none) */
    #assign(mesh, refs, slots) {
        const names = mesh.userData.fbxMaterials ?? [];
        mesh.material = names.length > 1 ? names.map(() => this.grey) : this.grey;
        names.forEach((fbxName, index) => {
            const guid = refs[index]?.guid;
            const material = this.material(guid);
            if (material !== undefined) {
                const counts = this.learned.get(fbxName) ?? new Map();
                counts.set(guid, (counts.get(guid) ?? 0) + 1);
                this.learned.set(fbxName, counts);
            }
            slots.push({ mesh, index, fbxName, material });
        });
    }

    /** Sets every slot's material: open slots take the learned one for their FBX material name, else grey. Returns how many were guessed and left grey */
    finish(slots) {
        let guessed = 0;
        let grey = 0;
        for (const slot of slots) {
            let material = slot.material;
            if (material === undefined) {
                const counts = this.learned.get(slot.fbxName);
                const best = counts === undefined ? undefined : [...counts].sort((a, b) => b[1] - a[1])[0][0];
                material = this.material(best);
                if (material === undefined) {
                    material = this.grey;
                    grey += 1;
                } else guessed += 1;
            }
            if (Array.isArray(slot.mesh.material)) slot.mesh.material[slot.index] = material;
            else slot.mesh.material = material;
        }
        return { guessed, grey };
    }
}

/**
 * A skinned prefab keeps its FBX's bones as its own GameObjects, and the FBX copy the mesh is skinned to brings the
 * same bones again: two trees with the same names, the prefab's in metres and the copy's in the FBX's units. The clip's
 * tracks name bones, so the exported clip moved whichever tree came first, and the skin never moved. The prefab's
 * bones are dropped; what hangs on one (a weapon in a hand, a collider) moves onto the copy's bone of the same name,
 * keeping where it is, so the clip carries it
 */
/**
 * Drops what of an FBX copy draws and carries nothing: a node that is no mesh, no bone of a skin, holds no colliders
 * and has nothing kept below it. Synty's character FBX hangs each bone of a skin under a chain of namesakes from the
 * bone the clips move; a skin bone where the top of its chain is, is bound to that top instead, what hangs on the
 * chain (hair, a hat) moves onto the top, and the chain goes
 */
export function pruneBones(copy) {
    copy.updateMatrixWorld(true);
    const chains = new Map();
    copy.traverse((object) => {
        if (!object.isSkinnedMesh) return;
        const bones = object.skeleton.bones.map((bone) => {
            let top = bone;
            for (let up = bone.parent; up !== null && up.name === bone.name; up = up.parent) top = up;
            if (top === bone || !top.matrixWorld.elements.every((value, index) => Math.abs(value - bone.matrixWorld.elements[index]) < 1e-5)) return bone;
            for (let link = bone; link !== top; link = link.parent) chains.set(link, top);
            return top;
        });
        if (bones.some((bone, index) => bone !== object.skeleton.bones[index])) object.bind(new THREE.Skeleton(bones, object.skeleton.boneInverses), object.bindMatrix);
    });
    for (const [link, top] of chains) for (const child of [...link.children]) if (!chains.has(child)) top.attach(child);
    const joints = new Set();
    copy.traverse((object) => {
        if (object.isSkinnedMesh) for (const bone of object.skeleton.bones) joints.add(bone);
    });
    const keep = (object) => {
        let kept = object.isMesh === true || joints.has(object) || object.unityColliders !== undefined;
        for (const child of [...object.children]) {
            if (keep(child)) kept = true;
            else object.remove(child);
        }
        return kept;
    };
    keep(copy);
}

export function mergeBones(root, copies) {
    const bones = new Map();
    for (const copy of copies) {
        copy.traverse((object) => {
            if (!object.isSkinnedMesh) return;
            for (const bone of object.skeleton.bones) if (!bones.has(bone.name)) bones.set(bone.name, bone);
        });
    }
    if (bones.size === 0) return;
    root.updateMatrixWorld(true);
    const mirrors = new Map();
    const visit = (object) => {
        for (const child of object.children) {
            if (copies.includes(child)) continue;
            const bone = child.isMesh ? undefined : bones.get(child.name);
            if (bone !== undefined) mirrors.set(child, bone);
            visit(child);
        }
    };
    visit(root);
    for (const [mirror, bone] of mirrors) {
        if (mirror.unityColliders !== undefined) {
            const holder = new THREE.Object3D();
            holder.name = `${mirror.name} colliders`;
            holder.matrixWorld.copy(mirror.matrixWorld);
            holder.matrixWorld.decompose(holder.position, holder.quaternion, holder.scale);
            holder.unityColliders = mirror.unityColliders;
            bone.attach(holder);
        }
        for (const child of [...mirror.children]) if (!mirrors.has(child)) bone.attach(child);
    }
    for (const mirror of mirrors.keys()) mirror.removeFromParent();
}

/** Sets an object from a Unity local position, rotation and scale, mirrored into glTF's right-handed space */
function placeUnity(object, position, rotation, scale) {
    object.position.set(-(position.x ?? 0), position.y ?? 0, position.z ?? 0);
    object.quaternion.set(rotation.x ?? 0, -(rotation.y ?? 0), -(rotation.z ?? 0), rotation.w ?? 1).normalize();
    object.scale.set(scale.x ?? 1, scale.y ?? 1, scale.z ?? 1);
}

/** The root transform of an instance, from the overrides of the first target that sets a local position */
function rootPlacement(changes) {
    const target = changes.find((change) => change.path.startsWith('m_LocalPosition.'))?.target;
    const placement = { position: {}, rotation: {}, scale: {} };
    for (const change of changes) {
        if (change.target !== target) continue;
        const match = /^m_Local(Position|Rotation|Scale)\.([xyzw])$/.exec(change.path);
        if (match !== null) placement[match[1].toLowerCase()][match[2]] = Number(change.value);
    }
    return placement;
}

/** The mesh of an FBX a GameObject draws: the only one, else the one of its name */
function findMesh(fbx, name) {
    if (fbx.meshes.length === 1) return fbx.meshes[0];
    return fbx.meshes.find((mesh) => mesh.name === name);
}

const unityGeometries = new WeakMap();

/**
 * A mesh's geometry as Unity imports it, made once per mesh: re-centred on its node's rotation pivot (Unity moves a
 * pivot into the GameObject's position and the mesh with it, where three's loader keeps the node at its translation),
 * in metres
 */
function unityGeometry(mesh, scale) {
    let geometry = unityGeometries.get(mesh);
    if (geometry === undefined) {
        geometry = mesh.geometry.clone();
        const [x = 0, y = 0, z = 0] = mesh.userData.transformData?.rotationPivot ?? [];
        geometry.translate(-x, -y, -z);
        geometry.scale(scale, scale, scale);
        unityGeometries.set(mesh, geometry);
    }
    return geometry;
}

/**
 * Makes a copy of a loaded FBX (scaled root, then the loader's group) sit where Unity's root GameObject is: an FBX with
 * one top node becomes that GameObject, at the node's transform moved to its rotation pivot, which the prefab's
 * placement replaces; with several top nodes Unity adds a root at the origin and nothing moves
 */
function unpivotTop(copy) {
    const group = copy.children[0];
    if (group === undefined || group.children.length !== 1) return;
    const top = group.children[0];
    const [x = 0, y = 0, z = 0] = top.userData.transformData?.rotationPivot ?? [];
    top.updateMatrix();
    const unityRoot = top.matrix.clone().multiply(new THREE.Matrix4().makeTranslation(x, y, z));
    group.applyMatrix4(unityRoot.invert());
}
