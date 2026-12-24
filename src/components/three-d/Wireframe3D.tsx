import { useRef } from 'react';
import { rotate3D, useCanvasLoop } from '@/lib/use-canvas-loop';

export type WireShape = 'icosahedron' | 'octahedron' | 'cube' | 'torus' | 'knot';

type V3 = [number, number, number];

interface Mesh {
  verts: V3[];
  edges: [number, number][];
}

/** Connect every vertex pair whose distance equals the shortest edge length. */
function edgesByMinDistance(verts: V3[]): [number, number][] {
  let min = Infinity;
  const d = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  for (let i = 0; i < verts.length; i++) {
    for (let j = i + 1; j < verts.length; j++) min = Math.min(min, d(verts[i], verts[j]));
  }
  const edges: [number, number][] = [];
  for (let i = 0; i < verts.length; i++) {
    for (let j = i + 1; j < verts.length; j++) {
      if (d(verts[i], verts[j]) < min * 1.01) edges.push([i, j]);
    }
  }
  return edges;
}

function normalize(verts: V3[]): V3[] {
  return verts.map(([x, y, z]) => {
    const l = Math.hypot(x, y, z) || 1;
    return [x / l, y / l, z / l];
  });
}

function buildMesh(shape: WireShape): Mesh {
  switch (shape) {
    case 'icosahedron': {
      const t = (1 + Math.sqrt(5)) / 2;
      const verts = normalize([
        [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
        [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
        [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
      ]);
      return { verts, edges: edgesByMinDistance(verts) };
    }
    case 'octahedron': {
      const verts: V3[] = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
      return { verts, edges: edgesByMinDistance(verts) };
    }
    case 'cube': {
      const s = 1 / Math.sqrt(3);
      const verts: V3[] = [];
      for (const x of [-s, s]) for (const y of [-s, s]) for (const z of [-s, s]) verts.push([x, y, z]);
      return { verts, edges: edgesByMinDistance(verts) };
    }
    case 'torus': {
      const R = 0.7;
      const r = 0.28;
      const U = 22;
      const V = 10;
      const verts: V3[] = [];
      const edges: [number, number][] = [];
      for (let i = 0; i < U; i++) {
        const u = (i / U) * Math.PI * 2;
        for (let j = 0; j < V; j++) {
          const v = (j / V) * Math.PI * 2;
          verts.push([(R + r * Math.cos(v)) * Math.cos(u), r * Math.sin(v), (R + r * Math.cos(v)) * Math.sin(u)]);
          const idx = i * V + j;
          edges.push([idx, i * V + ((j + 1) % V)]);
          edges.push([idx, ((i + 1) % U) * V + j]);
        }
      }
      return { verts, edges };
    }
    case 'knot': {
      // (2,3) torus knot drawn as a closed tube-less path.
      const N = 220;
      const verts: V3[] = [];
      const edges: [number, number][] = [];
      for (let i = 0; i < N; i++) {
        const t = (i / N) * Math.PI * 2;
        const r = 0.5 + 0.22 * Math.cos(3 * t);
        verts.push([r * Math.cos(2 * t), 0.22 * Math.sin(3 * t) * 1.4, r * Math.sin(2 * t)]);
        edges.push([i, (i + 1) % N]);
      }
      return { verts, edges };
    }
  }
}

interface Wireframe3DProps {
  shape: WireShape;
  /** RGB triplet, e.g. '168, 85, 247'. */
  color?: string;
  /** Secondary color used for near-side glow. */
  accent?: string;
  /** Draw a smaller counter-rotating copy inside. */
  inner?: boolean;
  speed?: number;
  className?: string;
}

/**
 * A rotating 3D wireframe that reacts live:
 * - auto-rotates, and scroll velocity adds spin
 * - the closer the cursor gets, the faster it spins and the brighter it glows
 * - pointer position tilts it toward the cursor
 */
export default function Wireframe3D({
  shape,
  color = '168, 85, 247',
  accent = '34, 211, 238',
  inner = true,
  speed = 1,
  className = '',
}: Wireframe3DProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useCanvasLoop(ref, (env) => {
    const mesh = buildMesh(shape);
    const innerMesh = inner ? buildMesh(shape === 'knot' ? 'icosahedron' : shape) : null;
    let ay = Math.random() * Math.PI * 2;
    let ax = 0.4;
    let tiltX = 0;
    let tiltY = 0;
    let energy = 0; // 0..1 proximity glow

    const drawMesh = (m: Mesh, radius: number, cy: number, sy: number, cx: number, sx: number, alphaMul: number) => {
      const { ctx, width, height } = env;
      const ox = width / 2;
      const oy = height / 2;
      const focal = radius * 3.2;
      const proj = m.verts.map(([x, y, z]) => {
        const [x1, y1, z1] = rotate3D(x * radius, y * radius, z * radius, cy, sy, cx, sx);
        const s = focal / (focal + z1);
        return { x: ox + x1 * s, y: oy + y1 * s, z: z1 };
      });
      ctx.lineWidth = 1 + energy * 0.8;
      for (const [a, b] of m.edges) {
        const pa = proj[a];
        const pb = proj[b];
        const depth = ((pa.z + pb.z) / 2 / radius + 1) / 2; // 0 near .. 1 far
        const near = 1 - depth;
        const alpha = (0.12 + near * 0.6 + energy * 0.25) * alphaMul;
        const c = near > 0.55 ? accent : color;
        ctx.strokeStyle = `rgba(${c}, ${Math.min(1, alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      }
      if (m.verts.length <= 40) {
        for (const p of proj) {
          const near = 1 - (p.z / radius + 1) / 2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.5 + near * 2.2 + energy * 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${accent}, ${(0.35 + near * 0.6) * alphaMul})`;
          ctx.fill();
        }
      }
    };

    return {
      frame: () => {
        const { ctx, width, height, pointer, scroll, reduceMotion, canvas } = env;
        ctx.clearRect(0, 0, width, height);

        // Cursor proximity -> energy.
        const rect = canvas.getBoundingClientRect();
        const cxp = rect.left + rect.width / 2;
        const cyp = rect.top + rect.height / 2;
        const dist = Math.hypot(pointer.clientX - cxp, pointer.clientY - cyp);
        const reach = Math.max(rect.width, rect.height) * 0.9;
        const targetEnergy = pointer.active ? Math.max(0, 1 - dist / reach) : 0;
        energy += (targetEnergy - energy) * 0.08;

        const base = (reduceMotion ? 0.0015 : 0.006) * speed;
        ay += base * (1 + energy * 4) + scroll.velocity * 0.0008;
        ax += base * 0.35;

        if (pointer.active && !reduceMotion) {
          tiltY += (pointer.nx * 0.8 - tiltY) * 0.05;
          tiltX += (pointer.ny * 0.6 - tiltX) * 0.05;
        } else {
          tiltY *= 0.95;
          tiltX *= 0.95;
        }

        const radius = Math.min(width, height) * 0.36;
        const yA = ay + tiltY;
        const xA = ax + tiltX;

        // Soft core glow.
        const g = ctx.createRadialGradient(width / 2, height / 2, 0, width / 2, height / 2, radius * 1.1);
        g.addColorStop(0, `rgba(${color}, ${0.1 + energy * 0.15})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);

        drawMesh(mesh, radius, Math.cos(yA), Math.sin(yA), Math.cos(xA), Math.sin(xA), 1);
        if (innerMesh) {
          const iy = -yA * 1.6;
          const ix = -xA * 1.3;
          drawMesh(innerMesh, radius * 0.45, Math.cos(iy), Math.sin(iy), Math.cos(ix), Math.sin(ix), 0.7);
        }
      },
    };
  });

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
