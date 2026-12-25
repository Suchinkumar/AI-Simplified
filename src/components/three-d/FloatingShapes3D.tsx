import { useRef } from 'react';
import { useCanvasLoop } from '@/lib/use-canvas-loop';
import { PALETTE, getSolid, type Solid, type SolidKind } from '@/lib/solids';
import { drawSolid, spawnSparks, stepSparks, type Spark } from './draw-solid';

const KINDS: SolidKind[] = ['cube', 'icosa', 'octa', 'tetra', 'pyramid', 'prism'];

interface Shape {
  solid: Solid;
  /** Home position as a fraction of the canvas. */
  hx: number;
  hy: number;
  depth: number; // 0 far .. 1 near
  size: number;
  rotY: number;
  rotX: number;
  spinY: number;
  spinX: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  phase: number;
  rgb: [number, number, number];
  accent: [number, number, number];
  glow: number;
  /** 0..1 scale-in after respawn. */
  born: number;
  deadUntil: number;
}

/**
 * Solid, flat-shaded 3D shapes floating at different depths.
 * - drift and bob, spin faster when you scroll
 * - shy of the cursor: they slide away and spin up as it comes near
 * - click / tap one and it pops into 3D confetti, then grows back
 * Keeps the middle of the canvas clear so headings stay readable.
 */
export default function FloatingShapes3D({
  className = '',
  count,
  kinds = KINDS,
}: {
  className?: string;
  count?: number;
  kinds?: SolidKind[];
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useCanvasLoop(ref, (env) => {
    let shapes: Shape[] = [];
    let sparks: Spark[] = [];

    const make = (i: number, n: number): Shape => {
      // Spread around an ellipse so the centre (where text lives) stays open.
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.5;
      const ring = 0.36 + Math.random() * 0.12;
      const depth = Math.random();
      const rgb = PALETTE[i % PALETTE.length];
      return {
        solid: getSolid(kinds[i % kinds.length]),
        hx: 0.5 + Math.cos(a) * ring * 1.05,
        // Shifted down so the band under a transparent header stays clear.
        hy: Math.min(0.96, 0.56 + Math.sin(a) * ring * 0.82),
        depth,
        size: 0,
        rotY: Math.random() * 6.28,
        rotX: Math.random() * 6.28,
        spinY: (0.004 + Math.random() * 0.008) * (Math.random() < 0.5 ? -1 : 1),
        spinX: 0.002 + Math.random() * 0.005,
        ox: 0, oy: 0, vx: 0, vy: 0,
        phase: Math.random() * 6.28,
        rgb,
        accent: PALETTE[(i + 1) % PALETTE.length],
        glow: 0,
        born: 1,
        deadUntil: 0,
      };
    };

    const layout = () => {
      const n = count ?? (env.width < 640 ? 7 : env.width < 1100 ? 10 : 13);
      if (shapes.length !== n) shapes = Array.from({ length: n }, (_, i) => make(i, n));
      const base = Math.min(env.width, env.height);
      for (const s of shapes) s.size = base * (0.026 + s.depth * 0.038) * (env.width < 640 ? 1.25 : 1);
    };
    layout();

    return {
      resize: layout,
      click: (x, y) => {
        const now = performance.now();
        for (const s of shapes) {
          if (s.deadUntil > now) continue;
          const sx = s.hx * env.width + s.ox;
          const sy = s.hy * env.height + s.oy;
          if (Math.hypot(x - sx, y - sy) < s.size * 1.3) {
            spawnSparks(sparks, sx, sy, 34, [s.rgb, s.accent, [255, 255, 255]], 1.1);
            s.deadUntil = now + 1600;
            s.born = 0;
            break;
          }
        }
      },
      frame: (t) => {
        const { ctx, width, height, pointer, scroll, reduceMotion, canvas } = env;
        ctx.clearRect(0, 0, width, height);
        const rect = canvas.getBoundingClientRect();
        const px = pointer.clientX - rect.left;
        const py = pointer.clientY - rect.top;
        const now = performance.now();

        const order = [...shapes].sort((a, b) => a.depth - b.depth);
        for (const s of order) {
          if (s.deadUntil > now) continue;
          s.born = Math.min(1, s.born + 0.04);

          const bob = reduceMotion ? 0 : Math.sin(t * 0.0007 + s.phase) * 10 * (0.5 + s.depth);
          const homeX = s.hx * width + (reduceMotion ? 0 : pointer.nx * -30 * s.depth);
          const homeY = s.hy * height + bob + (reduceMotion ? 0 : pointer.ny * -20 * s.depth);
          let sx = homeX + s.ox;
          let sy = homeY + s.oy;

          // Shy of the cursor.
          let near = 0;
          if (pointer.active && !reduceMotion) {
            const dx = sx - px;
            const dy = sy - py;
            const d = Math.hypot(dx, dy) || 1;
            const reach = 170 + s.size;
            if (d < reach) {
              near = 1 - d / reach;
              s.vx += (dx / d) * near * 2.2;
              s.vy += (dy / d) * near * 2.2;
            }
          }
          s.vx = (s.vx - s.ox * 0.03) * 0.88;
          s.vy = (s.vy - s.oy * 0.03) * 0.88;
          s.ox += s.vx;
          s.oy += s.vy;
          sx = homeX + s.ox;
          sy = homeY + s.oy;
          s.glow += (near - s.glow) * 0.1;

          const speed = reduceMotion ? 0.2 : 1 + s.glow * 5 + Math.abs(scroll.velocity) * 0.05;
          s.rotY += s.spinY * speed;
          s.rotX += s.spinX * speed;

          const ease = 1 - Math.pow(1 - s.born, 3);
          const pop = s.born < 1 ? 1 + Math.sin(s.born * Math.PI) * 0.25 : 1;
          drawSolid({
            ctx,
            solid: s.solid,
            x: sx,
            y: sy,
            size: s.size * ease * pop * (1 + s.glow * 0.15),
            rotY: s.rotY,
            rotX: s.rotX,
            rgb: s.rgb,
            accent: s.accent,
            alpha: 0.22 + s.depth * 0.43 + s.glow * 0.3,
            glow: s.glow,
          });
        }

        if (sparks.length) sparks = stepSparks(ctx, sparks);
      },
    };
  });

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
