import { THREE } from './three.mjs';
import { field, numbers, parseRef } from './unityYaml.mjs';

/** Unity's physics collider classes */
export const BOX_COLLIDER = 65;
export const SPHERE_COLLIDER = 135;
export const CAPSULE_COLLIDER = 136;
export const MESH_COLLIDER = 64;
export const COLLIDER_CLASSES = new Set([BOX_COLLIDER, SPHERE_COLLIDER, CAPSULE_COLLIDER, MESH_COLLIDER]);

/** Bytes per component of Unity's vertex formats (`VertexFormat`) */
const FORMAT_BYTES = [4, 2, 1, 1, 2, 2, 1, 1, 2, 2, 4, 4];

const xyz = (value, fallback = 0) => [value.x ?? fallback, value.y ?? fallback, value.z ?? fallback];

/**
 * A collider of a prefab document as Unity stores it: still in Unity's axes and its GameObject's space. Undefined for
 * a disabled collider
 */
export function readCollider(classId, body) {
    if (field(body, 'm_Enabled') === '0') return undefined;
    const base = { gameObject: parseRef(field(body, 'm_GameObject'))?.fileId, trigger: field(body, 'm_IsTrigger') === '1' };
    const center = xyz(numbers(field(body, 'm_Center') ?? '{}'));
    if (classId === BOX_COLLIDER) return { ...base, shape: 'box', center, size: xyz(numbers(field(body, 'm_Size') ?? '{}'), 1) };
    if (classId === SPHERE_COLLIDER) return { ...base, shape: 'sphere', center, radius: Number(field(body, 'm_Radius') ?? 0.5) };
    if (classId === CAPSULE_COLLIDER) {
        return { ...base, shape: 'capsule', center, radius: Number(field(body, 'm_Radius') ?? 0.5), height: Number(field(body, 'm_Height') ?? 1), axis: ['x', 'y', 'z'][Number(field(body, 'm_Direction') ?? 1)] ?? 'y' };
    }
    return { ...base, shape: 'mesh', convex: field(body, 'm_Convex') === '1', mesh: parseRef(field(body, 'm_Mesh')) };
}

/**
 * The positions and triangles of a Unity-serialized mesh (`Mesh` in a `.asset`), in Unity's axes. Reads the position
 * channel of stream 0 and the index buffer; undefined when the mesh is compressed or has no positions
 */
export function readUnityMesh(file, fileId) {
    const source = meshDocument(file, fileId);
    if (source === undefined) return undefined;
    const count = Number(/m_VertexCount: (\d+)/.exec(source)?.[1] ?? 0);
    const data = /_typelessdata: ([0-9a-f]*)/.exec(source)?.[1];
    const indexHex = /m_IndexBuffer: ([0-9a-f]*)/.exec(source)?.[1] ?? '';
    const wide = /m_IndexFormat: 1/.test(source);
    if (count === 0 || data === undefined) return undefined;
    const channels = [...source.matchAll(/- stream: (\d+)\s+offset: (\d+)\s+format: (\d+)\s+dimension: (\d+)/g)].map((match) => ({ stream: Number(match[1]), offset: Number(match[2]), format: Number(match[3]), dimension: Number(match[4]) & 0xf }));
    const position = channels[0];
    if (position === undefined || position.dimension < 3 || position.format !== 0 || position.stream !== 0) return undefined;
    const stride = channels.filter((channel) => channel.stream === 0).reduce((sum, channel) => sum + channel.dimension * (FORMAT_BYTES[channel.format] ?? 4), 0);
    const bytes = Buffer.from(data, 'hex');
    const points = [];
    for (let index = 0; index < count; index += 1) {
        const at = index * stride + position.offset;
        if (at + 12 > bytes.length) return undefined;
        points.push([bytes.readFloatLE(at), bytes.readFloatLE(at + 4), bytes.readFloatLE(at + 8)]);
    }
    const indexBytes = Buffer.from(indexHex, 'hex');
    const triangles = [];
    for (let at = 0; at + (wide ? 4 : 2) <= indexBytes.length; at += wide ? 4 : 2) triangles.push(wide ? indexBytes.readUInt32LE(at) : indexBytes.readUInt16LE(at));
    return { points, triangles };
}

const round = (value) => Math.round(value * 10000) / 10000;
const roundAll = (list) => list.map(round);

/**
 * A collider in glTF axes and metres, relative to the model's root: `matrix` is its GameObject's matrix relative to
 * that root (already mirrored to glTF). Unity's X is mirrored first, so a convex hull's winding is reversed
 */
export function placedCollider(collider, matrix, meshOf) {
    const position = new THREE.Vector3();
    const rotation = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    matrix.decompose(position, rotation, scale);
    const local = (point) => new THREE.Vector3(-point[0], point[1], point[2]).applyMatrix4(matrix);
    const extra = collider.trigger ? { trigger: true } : {};
    const turn = roundAll([rotation.x, rotation.y, rotation.z, rotation.w]);
    if (collider.shape === 'box') {
        return { shape: 'box', center: roundAll(local(collider.center).toArray()), size: roundAll([collider.size[0] * scale.x, collider.size[1] * scale.y, collider.size[2] * scale.z].map(Math.abs)), rotation: turn, ...extra };
    }
    if (collider.shape === 'sphere') return { shape: 'sphere', center: roundAll(local(collider.center).toArray()), radius: round(collider.radius * Math.max(Math.abs(scale.x), Math.abs(scale.y), Math.abs(scale.z))), ...extra };
    if (collider.shape === 'capsule') {
        const along = Math.abs(scale[collider.axis]);
        const across = Math.max(...['x', 'y', 'z'].filter((axis) => axis !== collider.axis).map((axis) => Math.abs(scale[axis])));
        return { shape: 'capsule', center: roundAll(local(collider.center).toArray()), radius: round(collider.radius * across), height: round(collider.height * along), axis: collider.axis, rotation: turn, ...extra };
    }
    const hull = meshOf(collider.mesh);
    if (hull?.points !== undefined) {
        const triangles = [];
        for (let at = 0; at + 2 < hull.triangles.length; at += 3) triangles.push(hull.triangles[at], hull.triangles[at + 2], hull.triangles[at + 1]);
        return { shape: 'convex', points: hull.points.map((point) => roundAll(local(point).toArray())), triangles, ...extra };
    }
    if (hull?.name !== undefined) return { shape: 'mesh', mesh: hull.name, ...(collider.convex && { convex: true }), ...extra };
    return undefined;
}

/** The Mesh document of a `.asset` file with the given file id (a file may hold several), else its only one */
function meshDocument(file, fileId) {
    const documents = file.split(/^(?=--- !u!43 &)/m).filter((part) => part.startsWith('--- !u!43 &'));
    if (fileId === undefined) return documents.length === 1 ? documents[0] : undefined;
    return documents.find((part) => part.match(/^--- !u!43 &(-?\d+)/)[1] === String(fileId));
}
