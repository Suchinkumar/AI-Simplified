import { rotate3D } from '@/lib/use-canvas-loop';
import { LIGHT, faceNormal, shade, type Solid, type V3 } from '@/lib/solids';

export interface DrawSolidOptions {
  ctx: CanvasRenderingContext2D;
  solid: Solid;
  /** Screen-space centre. */
  x: number;
  y: number;
  /** Radius in px. */
  size: number;
  rotY: number;
  rotX: number;
  rgb: [number, number, number];
  accent: [number, number, number];
  alpha?: number;
  /** 0..1 how far faces fly apart along their normals. */
  explode?: number;
  /** 0..1 extra brightness (hover / proximity). */
  glow?: number;
}

/** Flat-shaded convex solid with neon edges, back faces culled. */
export function drawSolid(o: DrawSolidOptions) {
  const { ctx, solid, x, y, size, rgb, accent } = o;
  const alpha = o.alpha ?? 1;
  const explode = o.explode ?? 0;
  const glow = o.glow ?? 0;
  const cy = Math.cos(o.rotY);
  const sy = Math.sin(o.rotY);
  const cx = Math.cos(o.rotX);
  const sx = Math.sin(o.rotX);
  const focal = size * 4;

  const rv: V3[] = solid.verts.map(([vx, vy, vz]) => rotate3D(vx * size, vy * size, vz * size, cy, sy, cx, sx));

  const faces = solid.faces.map((f) => {
    const n = faceNormal(rv, f);
    let z = 0;
    for (const i of f) z += rv[i][2];
    return { f, n, z: z / f.length };
  });
  // With faces exploded apart, back faces can peek through, so draw everything far-to-near.
  if (explode > 0.01) faces.sort((a, b) => b.z - a.z);

  for (const { f, n } of faces) {
    if (explode <= 0.01 && n[2] >= 0) continue;
    const off = explode * size * 0.9;
    const pts = f.map((i) => {
      const px = rv[i][0] + n[0] * off;
      const py = rv[i][1] + n[1] * off;
      const pz = rv[i][2] + n[2] * off;
      const s = focal / (focal + pz);
      return [x + px * s, y + py * s] as const;
    });
    const facing = -n[2];
    const lit = Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]);
    const intensity = 0.28 + lit * 0.85 + glow * 0.25;
    const faceAlpha = alpha * (facing < 0 ? 0.35 : 0.9);

    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k][0], pts[k][1]);
    ctx.closePath();
    ctx.fillStyle = shade(rgb, intensity, faceAlpha);
    ctx.fill();
    ctx.strokeStyle = `rgba(${accent[0]}, ${accent[1]}, ${accent[2]}, ${(alpha * (0.35 + lit * 0.5 + glow * 0.3)).toFixed(3)})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

export interface Spark {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  life: number;
  max: number;
  rgb: [number, number, number];
  size: number;
  spin: number;
  rot: number;
}

/** Spawn a 3D spherical burst of confetti sparks around (x, y). */
export function spawnSparks(list: Spark[], x: number, y: number, count: number, colors: [number, number, number][], power = 1) {
  for (let i = 0; i < count; i++) {
    const u = Math.random() * 2 - 1;
    const th = Math.random() * Math.PI * 2;
    const r = Math.sqrt(1 - u * u);
    const sp = (2.5 + Math.random() * 4.5) * power;
    const max = 45 + Math.random() * 35;
    list.push({
      x, y, z: 0,
      vx: r * Math.cos(th) * sp,
      vy: r * Math.sin(th) * sp - 1.5 * power,
      vz: u * sp * 40,
      life: max,
      max,
      rgb: colors[i % colors.length],
      size: 2 + Math.random() * 3.5,
      spin: (Math.random() - 0.5) * 0.4,
      rot: Math.random() * Math.PI,
    });
  }
}

/** Advance and draw sparks; returns the survivors. Gravity pulls them down, depth scales them. */
export function stepSparks(ctx: CanvasRenderingContext2D, list: Spark[]): Spark[] {
  const focal = 400;
  const out: Spark[] = [];
  for (const p of list) {
    p.life -= 1;
    if (p.life <= 0) continue;
    p.vx *= 0.965;
    p.vy = p.vy * 0.965 + 0.12;
    p.vz *= 0.95;
    p.x += p.vx;
    p.y += p.vy;
    p.z += p.vz * 0.05;
    p.rot += p.spin;
    const s = Math.max(0.3, focal / (focal + p.z));
    const t = p.life / p.max;
    const size = p.size * s;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = `rgba(${p.rgb[0]}, ${p.rgb[1]}, ${p.rgb[2]}, ${Math.min(1, t * 1.6).toFixed(3)})`;
    ctx.fillRect(-size, -size * 0.45, size * 2, size * 0.9);
    ctx.restore();
    out.push(p);
  }
  return out;
}
