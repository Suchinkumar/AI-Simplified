import { useRef } from 'react';
import { useCanvasLoop } from '@/lib/use-canvas-loop';

interface Ripple {
  gx: number;
  gz: number;
  born: number;
}

/**
 * A perspective 3D wave terrain (synthwave-style grid).
 * - rolling sine waves animate continuously
 * - the cursor raises a soft hill where it hovers
 * - clicking / tapping anywhere on it launches an expanding ripple
 */
export default function WaveGrid3D({
  color = '168, 85, 247',
  accent = '34, 211, 238',
  className = '',
}: {
  color?: string;
  accent?: string;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useCanvasLoop(ref, (env) => {
    const ripples: Ripple[] = [];
    const COLS = 34;
    const ROWS = 22;
    const SPAN_X = 2.4; // world units, centred on 0
    const NEAR = 0.6;
    const FAR = 6;
    let hoverGX = 0;
    let hoverGZ = 0;
    let hoverAmt = 0;

    const camY = 1.1;
    const horizon = () => env.height * 0.18;

    const project = (x: number, y: number, z: number) => {
      const { width, height } = env;
      const f = height * 0.9;
      const s = f / z;
      return { sx: width / 2 + x * s * (width / height) * 0.55, sy: horizon() + (camY - y) * s * 0.55 };
    };

    // Inverse-map a screen point to the ground plane for hover/click.
    const toGround = (px: number, py: number) => {
      const { width, height } = env;
      const f = height * 0.9;
      const dy = py - horizon();
      if (dy <= 1) return null;
      const z = (camY * f * 0.55) / dy;
      if (z < NEAR || z > FAR) return null;
      const s = f / z;
      const x = (px - width / 2) / (s * (width / height) * 0.55);
      return { gx: x, gz: z };
    };

    const heightAt = (x: number, z: number, t: number) => {
      let h = Math.sin(x * 2.2 + t * 1.1) * 0.08 + Math.cos(z * 1.6 - t * 0.9) * 0.08;
      if (hoverAmt > 0.01) {
        const d = Math.hypot(x - hoverGX, z - hoverGZ);
        h += Math.exp(-d * d * 3) * 0.35 * hoverAmt;
      }
      for (const r of ripples) {
        const age = t - r.born;
        const radius = age * 1.6;
        const d = Math.hypot(x - r.gx, z - r.gz);
        const band = Math.exp(-((d - radius) ** 2) * 6);
        h += band * 0.3 * Math.max(0, 1 - age / 2.5);
      }
      return h;
    };

    return {
      click: (x, y) => {
        const g = toGround(x, y);
        if (g) ripples.push({ gx: g.gx, gz: g.gz, born: performance.now() / 1000 });
        if (ripples.length > 6) ripples.shift();
      },
      frame: (time) => {
        const { ctx, width, height, pointer, canvas, reduceMotion } = env;
        const t = (reduceMotion ? time * 0.3 : time) / 1000;
        ctx.clearRect(0, 0, width, height);

        // Hover hill from the cursor.
        const rect = canvas.getBoundingClientRect();
        const g = pointer.active ? toGround(pointer.clientX - rect.left, pointer.clientY - rect.top) : null;
        if (g) {
          hoverGX += (g.gx - hoverGX) * 0.15;
          hoverGZ += (g.gz - hoverGZ) * 0.15;
          hoverAmt += (1 - hoverAmt) * 0.08;
        } else {
          hoverAmt *= 0.94;
        }
        for (let i = ripples.length - 1; i >= 0; i--) {
          if (t - ripples[i].born > 2.5) ripples.splice(i, 1);
        }

        // Build the projected grid.
        const pts: { sx: number; sy: number }[][] = [];
        for (let r = 0; r < ROWS; r++) {
          const z = NEAR + ((FAR - NEAR) * r) / (ROWS - 1);
          const row: { sx: number; sy: number }[] = [];
          for (let c = 0; c < COLS; c++) {
            const x = -SPAN_X + (2 * SPAN_X * c) / (COLS - 1);
            row.push(project(x, heightAt(x, z, t), z));
          }
          pts.push(row);
        }

        ctx.lineWidth = 1;
        // Rows (near rows brighter).
        for (let r = 0; r < ROWS; r++) {
          const near = 1 - r / (ROWS - 1);
          ctx.strokeStyle = `rgba(${near > 0.5 ? accent : color}, ${(0.08 + near * 0.5).toFixed(3)})`;
          ctx.beginPath();
          pts[r].forEach((p, c) => (c === 0 ? ctx.moveTo(p.sx, p.sy) : ctx.lineTo(p.sx, p.sy)));
          ctx.stroke();
        }
        // Columns, fading into the distance.
        for (let c = 0; c < COLS; c++) {
          const grad = ctx.createLinearGradient(0, pts[0][c].sy, 0, pts[ROWS - 1][c].sy);
          grad.addColorStop(0, `rgba(${accent}, 0.45)`);
          grad.addColorStop(1, `rgba(${color}, 0.02)`);
          ctx.strokeStyle = grad;
          ctx.beginPath();
          for (let r = 0; r < ROWS; r++) {
            const p = pts[r][c];
            if (r === 0) ctx.moveTo(p.sx, p.sy);
            else ctx.lineTo(p.sx, p.sy);
          }
          ctx.stroke();
        }

        // Fade to background at the horizon.
        const fade = ctx.createLinearGradient(0, 0, 0, height * 0.45);
        fade.addColorStop(0, 'rgba(8, 10, 24, 1)');
        fade.addColorStop(1, 'rgba(8, 10, 24, 0)');
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = fade;
        ctx.fillRect(0, 0, width, height * 0.45);
        ctx.globalCompositeOperation = 'source-over';
      },
    };
  });

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none ${className}`} />;
}
