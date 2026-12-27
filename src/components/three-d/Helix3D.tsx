import { useRef } from 'react';
import { rotate3D, useCanvasLoop } from '@/lib/use-canvas-loop';

/**
 * A vertical 3D double helix (DNA / data strand).
 * Twists continuously, scrolling spins it faster, and the cursor tilts it.
 */
export default function Helix3D({
  color = '236, 72, 153',
  accent = '168, 85, 247',
  className = '',
}: {
  color?: string;
  accent?: string;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useCanvasLoop(ref, (env) => {
    const STEPS = 46;
    let spin = 0;
    let tilt = 0;

    return {
      frame: () => {
        const { ctx, width, height, scroll, pointer, reduceMotion } = env;
        ctx.clearRect(0, 0, width, height);

        spin += (reduceMotion ? 0.004 : 0.014) + scroll.velocity * 0.002;
        const targetTilt = pointer.active && !reduceMotion ? pointer.nx * 0.6 : 0;
        tilt += (targetTilt - tilt) * 0.05;

        const radius = Math.min(width * 0.32, 110);
        const span = height * 0.86;
        const focal = radius * 4;
        const cosY = Math.cos(spin);
        const sinY = Math.sin(spin);
        const cosX = Math.cos(0.25);
        const sinX = Math.sin(0.25);
        const cosT = Math.cos(tilt);
        const sinT = Math.sin(tilt);

        type P = { x: number; y: number; z: number };
        const strandA: P[] = [];
        const strandB: P[] = [];
        for (let i = 0; i < STEPS; i++) {
          const k = i / (STEPS - 1);
          const theta = k * Math.PI * 5;
          const y = (k - 0.5) * span;
          for (const [arr, phase] of [[strandA, 0], [strandB, Math.PI]] as [P[], number][]) {
            const x0 = Math.cos(theta + phase) * radius;
            const z0 = Math.sin(theta + phase) * radius;
            const [x1, y1, z1] = rotate3D(x0, y, z0, cosY, sinY, cosX, sinX);
            // Pointer tilt around Z for a lean effect.
            const xt = x1 * cosT - y1 * sinT * 0.15;
            const s = focal / (focal + z1);
            arr.push({ x: width / 2 + xt * s, y: height / 2 + y1 * s, z: z1 });
          }
        }

        const nearOf = (z: number) => Math.min(1, Math.max(0, 1 - (z / radius + 1) / 2));

        // Rungs.
        for (let i = 0; i < STEPS; i += 2) {
          const a = strandA[i];
          const b = strandB[i];
          const near = (nearOf(a.z) + nearOf(b.z)) / 2;
          const g = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
          g.addColorStop(0, `rgba(${color}, ${0.1 + near * 0.4})`);
          g.addColorStop(1, `rgba(${accent}, ${0.1 + near * 0.4})`);
          ctx.strokeStyle = g;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        // Nodes, back to front.
        const all = [
          ...strandA.map((p) => ({ ...p, c: color })),
          ...strandB.map((p) => ({ ...p, c: accent })),
        ].sort((p, q) => q.z - p.z);
        for (const p of all) {
          const near = nearOf(p.z);
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.6 + near * 3.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.c}, ${(0.3 + near * 0.7).toFixed(3)})`;
          ctx.shadowColor = `rgba(${p.c}, 0.9)`;
          ctx.shadowBlur = near > 0.6 ? 10 : 0;
          ctx.fill();
        }
        ctx.shadowBlur = 0;
      },
    };
  });

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
