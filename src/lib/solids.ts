/** Small polyhedra for flat-shaded canvas 3D. Faces are wound so their normals point outward. */

export type V3 = [number, number, number];
export type SolidKind = 'cube' | 'tetra' | 'octa' | 'icosa' | 'pyramid' | 'prism';

export interface Solid {
  verts: V3[];
  faces: number[][];
}

const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export function faceNormal(verts: V3[], face: number[]): V3 {
  const n = cross(sub(verts[face[1]], verts[face[0]]), sub(verts[face[2]], verts[face[0]]));
  const l = Math.hypot(n[0], n[1], n[2]) || 1;
  return [n[0] / l, n[1] / l, n[2] / l];
}

function centroid(verts: V3[], face: number[]): V3 {
  const c: V3 = [0, 0, 0];
  for (const i of face) {
    c[0] += verts[i][0];
    c[1] += verts[i][1];
    c[2] += verts[i][2];
  }
  return [c[0] / face.length, c[1] / face.length, c[2] / face.length];
}

/** Re-wind faces so every normal points away from the origin (all solids here are centred). */
function orient(solid: Solid): Solid {
  return {
    verts: solid.verts,
    faces: solid.faces.map((f) => (dot(faceNormal(solid.verts, f), centroid(solid.verts, f)) < 0 ? [...f].reverse() : f)),
  };
}

function normalize(verts: V3[]): V3[] {
  return verts.map(([x, y, z]) => {
    const l = Math.hypot(x, y, z) || 1;
    return [x / l, y / l, z / l];
  });
}

const cache = new Map<SolidKind, Solid>();

export function getSolid(kind: SolidKind): Solid {
  const hit = cache.get(kind);
  if (hit) return hit;
  let s: Solid;
  switch (kind) {
    case 'cube': {
      const k = 0.62;
      s = {
        verts: [[-k, -k, -k], [k, -k, -k], [k, k, -k], [-k, k, -k], [-k, -k, k], [k, -k, k], [k, k, k], [-k, k, k]],
        faces: [[0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4], [2, 3, 7, 6], [1, 2, 6, 5], [0, 3, 7, 4]],
      };
      break;
    }
    case 'tetra':
      s = {
        verts: normalize([[1, 1, 1], [-1, -1, 1], [-1, 1, -1], [1, -1, -1]]),
        faces: [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]],
      };
      break;
    case 'octa':
      s = {
        verts: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]],
        faces: [[0, 2, 4], [2, 1, 4], [1, 3, 4], [3, 0, 4], [2, 0, 5], [1, 2, 5], [3, 1, 5], [0, 3, 5]],
      };
      break;
    case 'pyramid':
      s = {
        verts: [[-0.7, 0.5, -0.7], [0.7, 0.5, -0.7], [0.7, 0.5, 0.7], [-0.7, 0.5, 0.7], [0, -0.85, 0]],
        faces: [[0, 1, 2, 3], [0, 1, 4], [1, 2, 4], [2, 3, 4], [3, 0, 4]],
      };
      break;
    case 'prism': {
      const verts: V3[] = [];
      for (const y of [-0.6, 0.6]) {
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * Math.PI * 2;
          verts.push([Math.cos(a) * 0.8, y, Math.sin(a) * 0.8]);
        }
      }
      s = { verts, faces: [[0, 1, 2], [3, 4, 5], [0, 1, 4, 3], [1, 2, 5, 4], [2, 0, 3, 5]] };
      break;
    }
    case 'icosa': {
      const t = (1 + Math.sqrt(5)) / 2;
      const verts = normalize([
        [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
        [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
        [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
      ]);
      const faces = [
        [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
        [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
        [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
        [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
      ];
      s = { verts, faces };
      break;
    }
  }
  const oriented = orient(s);
  cache.set(kind, oriented);
  return oriented;
}

/** Light direction (unit, pointing from the surface toward the light: up-left, toward the viewer). */
export const LIGHT: V3 = (() => {
  const l: V3 = [-0.45, -0.65, -0.62];
  const m = Math.hypot(...l);
  return [l[0] / m, l[1] / m, l[2] / m];
})();

export function shade(rgb: [number, number, number], intensity: number, alpha = 1): string {
  const k = Math.max(0, Math.min(1.35, intensity));
  const c = rgb.map((v) => Math.min(255, Math.round(v * k)));
  return `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha.toFixed(3)})`;
}

export const PALETTE: [number, number, number][] = [
  [168, 85, 247], // purple
  [34, 211, 238], // cyan
  [236, 72, 153], // pink
  [96, 165, 250], // blue
];

export function parseRgb(s: string): [number, number, number] {
  const p = s.split(',').map((v) => parseInt(v.trim(), 10));
  return [p[0] || 0, p[1] || 0, p[2] || 0];
}
