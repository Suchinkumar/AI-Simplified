import { useEffect, useRef } from 'react';

/**
 * A lightweight, dependency-free 3D neural globe rendered on a 2D canvas.
 *
 * Points are distributed on a sphere (Fibonacci lattice), rotated in 3D each
 * frame and projected to 2D with perspective. Nearby points are linked, with
 * depth driving opacity and size so it reads as a rotating 3D object.
 *
 * Built to run on every device:
 * - scales with devicePixelRatio for crisp rendering, capped for perf
 * - ResizeObserver keeps it sized to its container (responsive)
 * - pauses when off-screen or the tab is hidden (battery / CPU)
 * - honours prefers-reduced-motion (renders a slow, gentle drift)
 * - no WebGL, so no mobile GPU/driver surprises
 * - pointer parallax is optional and guarded for touch
 */

interface P3 {
  x: number;
  y: number;
  z: number;
}

const PURPLE = '168, 85, 247'; // hsl(271 91% 65%) ~ rgb
const CYAN = '34, 211, 238';

function fibonacciSphere(count: number, radius: number): P3[] {
  const pts: P3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2; // 1 .. -1
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    pts.push({
      x: Math.cos(theta) * r * radius,
      y: y * radius,
      z: Math.sin(theta) * r * radius,
    });
  }
  return pts;
}

export default function NeuralGlobe({ className = '' }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let radius = 0;
    let points: P3[] = [];
    let raf = 0;
    let running = true;
    let visible = true;

    // Rotation state + pointer-driven target for subtle parallax.
    let angleY = 0;
    let angleX = 0.35;
    let targetX = 0.35;
    let targetY = 0;
    const pointer = { active: false, px: 0, py: 0 };

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      radius = Math.min(width, height) * 0.38;
      // Fewer points on small screens for smooth mobile frame rates.
      const count = width < 420 ? 90 : width < 768 ? 130 : 180;
      points = fibonacciSphere(count, radius);
    };

    setup();

    const ro = new ResizeObserver(() => setup());
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);

    const onVisibility = () => {
      running = document.visibilityState !== 'hidden';
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return; // keep touch scrolling smooth
      const rect = canvas.getBoundingClientRect();
      pointer.active = true;
      pointer.px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
      pointer.py = (e.clientY - rect.top) / rect.height - 0.5;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    // Listen on window so parallax works even though the canvas is pointer-none.
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const focal = 520;

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!running || !visible) return;

      // Advance rotation (slow + gentle when reduced motion is requested).
      const baseSpin = reduceMotion ? 0.0012 : 0.0038;
      angleY += baseSpin;

      if (pointer.active && !reduceMotion) {
        targetY = pointer.px * 0.6;
        targetX = 0.35 + pointer.py * 0.5;
      } else {
        targetY = 0;
        targetX = 0.35;
      }
      // Ease toward pointer target for buttery parallax.
      angleX += (targetX - angleX) * 0.05;
      const driftY = angleY + (targetY - 0) * 0.0;

      const cosY = Math.cos(driftY);
      const sinY = Math.sin(driftY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const cx = width / 2;
      const cy = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Project all points once.
      const proj = points.map((p) => {
        // Rotate around Y then X.
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y1 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const scale = focal / (focal + z2);
        return {
          sx: cx + x1 * scale,
          sy: cy + y1 * scale,
          depth: z2, // -radius (near) .. +radius (far)
          scale,
        };
      });

      const near = -radius;
      const far = radius;
      const depth01 = (d: number) => (d - near) / (far - near); // 0 near .. 1 far

      // Connections — link points that are close in screen space.
      const linkDist = radius * 0.5;
      ctx.lineWidth = 0.7;
      for (let i = 0; i < proj.length; i++) {
        for (let j = i + 1; j < proj.length; j++) {
          const dx = proj[i].sx - proj[j].sx;
          const dy = proj[i].sy - proj[j].sy;
          const d2 = dx * dx + dy * dy;
          if (d2 > linkDist * linkDist) continue;
          const d = Math.sqrt(d2);
          const avgDepth = (depth01(proj[i].depth) + depth01(proj[j].depth)) / 2;
          // Nearer links brighter; distance fades the line out.
          const alpha = (1 - d / linkDist) * (1 - avgDepth) * 0.5;
          if (alpha <= 0.01) continue;
          ctx.strokeStyle = `rgba(${PURPLE}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(proj[i].sx, proj[i].sy);
          ctx.lineTo(proj[j].sx, proj[j].sy);
          ctx.stroke();
        }
      }

      // Nodes — draw far-to-near so nearer nodes sit on top.
      const order = proj
        .map((p, idx) => ({ idx, depth: p.depth }))
        .sort((a, b) => b.depth - a.depth);

      for (const { idx } of order) {
        const p = proj[idx];
        const t = 1 - depth01(p.depth); // 1 near .. 0 far
        const size = (1.1 + t * 2.4) * p.scale;
        const alpha = 0.25 + t * 0.6;
        // Blend cyan (near) toward purple (far).
        const color = t > 0.5 ? CYAN : PURPLE;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, Math.max(0.5, size), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
        if (t > 0.6) {
          ctx.shadowColor = `rgba(${CYAN}, 0.8)`;
          ctx.shadowBlur = 8 * t;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // Glowing core.
      const coreR = radius * 0.22;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR);
      grad.addColorStop(0, `rgba(${CYAN}, 0.35)`);
      grad.addColorStop(0.5, `rgba(${PURPLE}, 0.18)`);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fill();
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}
