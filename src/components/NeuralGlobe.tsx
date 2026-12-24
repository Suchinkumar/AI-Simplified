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

const ORBIT_LABELS = ['ChatGPT', 'Claude', 'Gemini', 'n8n', 'Midjourney', 'Cursor', 'Perplexity', 'Sora'];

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
    const pointer = { active: false, px: 0, py: 0 };

    let orbit = 0;

    // Drag-to-spin with inertia.
    let dragging = false;
    let lastPX = 0;
    let lastPY = 0;
    let velY = 0; // angular velocity added by flicks
    let velX = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      radius = Math.min(width, height) * 0.3;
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
      if (dragging) {
        // Drag anywhere (incl. touch) rotates the globe; flick builds velocity.
        const dx = e.clientX - lastPX;
        const dy = e.clientY - lastPY;
        lastPX = e.clientX;
        lastPY = e.clientY;
        angleY += dx * 0.006;
        angleX = Math.max(-1.2, Math.min(1.2, angleX + dy * 0.006));
        velY = dx * 0.0006;
        velX = dy * 0.0004;
        return;
      }
      if (e.pointerType === 'touch') return; // keep touch scrolling smooth
      const rect = canvas.getBoundingClientRect();
      pointer.active = true;
      pointer.px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
      pointer.py = (e.clientY - rect.top) / rect.height - 0.5;
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };
    // The canvas is pointer-none; use a transparent overlay for drag capture.
    const overlay = canvas.parentElement?.querySelector<HTMLElement>('[data-globe-overlay]') ?? null;
    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      lastPX = e.clientX;
      lastPY = e.clientY;
      velY = 0;
      velX = 0;
      overlay?.setPointerCapture?.(e.pointerId);
    };
    const onPointerUp = () => {
      dragging = false;
    };
    // Listen on window so parallax works even though the canvas is pointer-none.
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    if (overlay) {
      overlay.addEventListener('pointerdown', onPointerDown);
      overlay.addEventListener('pointerup', onPointerUp);
      overlay.addEventListener('pointercancel', onPointerUp);
    }

    const focal = 520;

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!running || !visible) return;

      // Advance rotation. While dragging, the pointer handler drives angles
      // directly; otherwise auto-spin + inertia from the last flick.
      if (!dragging) {
        const baseSpin = reduceMotion ? 0.0012 : 0.0038;
        angleY += baseSpin + velY;
        angleX = Math.max(-1.2, Math.min(1.2, angleX + velX));
        // Decay inertia.
        velY *= 0.95;
        velX *= 0.95;

        if (!pointer.active || reduceMotion) {
          // Ease angleX back toward the resting tilt when idle.
          angleX += (0.35 - angleX) * 0.02;
        } else if (Math.abs(velX) < 0.0003 && Math.abs(velY) < 0.0003) {
          targetX = 0.35 + pointer.py * 0.5;
          angleX += (targetX - angleX) * 0.04;
        }
      }

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const cx = width / 2;
      const cy = height / 2;

      ctx.clearRect(0, 0, width, height);

      // Orbiting AI-tool labels on a tilted ring around the globe.
      orbit += reduceMotion ? 0.0008 : 0.0032 + Math.abs(velY) * 0.5;
      const ringR = radius * 1.3;
      const ringTilt = 0.42;
      const labels = ORBIT_LABELS.map((text, i) => {
        const a = orbit + (i / ORBIT_LABELS.length) * Math.PI * 2;
        const x = Math.cos(a) * ringR;
        const z0 = Math.sin(a) * ringR;
        const y = -z0 * Math.sin(ringTilt);
        const z = z0 * Math.cos(ringTilt);
        const s = focal / (focal + z);
        return { text, sx: cx + x * s, sy: cy + y * s, z, s };
      });
      const drawLabels = (far: boolean) => {
        for (const l of labels) {
          if (far !== l.z > 0) continue;
          const nearT = 1 - (l.z / ringR + 1) / 2; // 1 near .. 0 far
          const fontSize = Math.round((width < 420 ? 9 : 11) * l.s + nearT * 2);
          ctx.font = `600 ${fontSize}px ui-sans-serif, system-ui, sans-serif`;
          const tw = ctx.measureText(l.text).width;
          const padX = 7;
          const h = fontSize + 8;
          const x = l.sx - tw / 2 - padX;
          const y = l.sy - h / 2;
          const alpha = 0.25 + nearT * 0.75;
          ctx.beginPath();
          if (typeof ctx.roundRect === 'function') ctx.roundRect(x, y, tw + padX * 2, h, h / 2);
          else ctx.rect(x, y, tw + padX * 2, h);
          ctx.fillStyle = `rgba(14, 16, 38, ${(0.55 + nearT * 0.3).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(${nearT > 0.5 ? CYAN : PURPLE}, ${(alpha * 0.8).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(l.text, l.sx, l.sy + 0.5);
        }
      };
      drawLabels(true);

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

      drawLabels(false);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      if (overlay) {
        overlay.removeEventListener('pointerdown', onPointerDown);
        overlay.removeEventListener('pointerup', onPointerUp);
        overlay.removeEventListener('pointercancel', onPointerUp);
      }
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
      {/* Transparent layer that captures drag-to-spin without blocking clicks elsewhere. */}
      <div
        data-globe-overlay
        className="absolute inset-0 touch-none cursor-grab active:cursor-grabbing rounded-full"
        style={{ touchAction: 'none' }}
        aria-hidden="true"
      />
    </div>
  );
}
