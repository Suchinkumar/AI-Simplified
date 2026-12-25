import { useEffect, useRef } from 'react';
import { PALETTE } from '@/lib/solids';
import { spawnSparks, stepSparks, type Spark } from './draw-solid';

interface Ring {
  x: number;
  y: number;
  r: number;
  life: number;
  tilt: number;
  rgb: [number, number, number];
}

export interface BurstDetail {
  x: number;
  y: number;
  /** Bigger confetti celebration (e.g. a form sent). */
  big?: boolean;
}

/** Fire a confetti burst from anywhere: `fireBurst({ x, y, big: true })`. */
export function fireBurst(detail: BurstDetail) {
  window.dispatchEvent(new CustomEvent<BurstDetail>('fx:burst', { detail }));
}

/**
 * Every click / tap on the site throws a small 3D spark burst and a tilted
 * shockwave ring. The loop only runs while something is on screen.
 */
export default function ClickBurst3D() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let sparks: Spark[] = [];
    let rings: Ring[] = [];
    let raf = 0;

    const size = () => {
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    window.addEventListener('resize', size);

    const loop = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      rings = rings.filter((r) => r.life > 0);
      for (const r of rings) {
        r.life -= 0.035;
        r.r += (1 - r.life) * 4 + 1.5;
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.r, r.r * r.tilt, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r.rgb[0]}, ${r.rgb[1]}, ${r.rgb[2]}, ${Math.max(0, r.life * 0.8).toFixed(3)})`;
        ctx.lineWidth = 2 * r.life + 0.5;
        ctx.stroke();
      }
      sparks = stepSparks(ctx, sparks);
      if (sparks.length || rings.length) raf = requestAnimationFrame(loop);
      else raf = 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const burst = (x: number, y: number, big: boolean) => {
      const rgb = PALETTE[Math.floor(Math.random() * PALETTE.length)];
      spawnSparks(sparks, x, y, big ? 90 : 14, big ? [...PALETTE, [255, 255, 255]] : [rgb, [255, 255, 255]], big ? 2.2 : 0.8);
      rings.push({ x, y, r: 4, life: 1, tilt: 0.35 + Math.random() * 0.3, rgb });
      if (big) rings.push({ x, y, r: 10, life: 1, tilt: 0.9, rgb: PALETTE[1] });
      if (sparks.length > 400) sparks = sparks.slice(-400);
      kick();
    };

    const onDown = (e: PointerEvent) => {
      const el = e.target as HTMLElement | null;
      if (el?.closest('input, textarea, select, [contenteditable="true"]')) return;
      burst(e.clientX, e.clientY, false);
    };
    const onBurst = (e: Event) => {
      const d = (e as CustomEvent<BurstDetail>).detail;
      if (d) burst(d.x, d.y, !!d.big);
    };
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('fx:burst', onBurst);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', size);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('fx:burst', onBurst);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70]"
      style={{ width: '100vw', height: '100vh' }}
    />
  );
}
