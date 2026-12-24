import { useEffect, useRef } from 'react';

/**
 * A site-wide, interactive 3D particle field rendered on a single canvas.
 *
 * Particles live in a 3D box and stream toward the camera (perspective
 * projection), so the page feels like it has depth. It reacts live to:
 * - pointer position (the field gently rotates toward the cursor)
 * - scroll velocity (streaming speeds up as you scroll, then eases back)
 *
 * Designed to be cheap and safe on every device:
 * - point-only rendering (no O(n^2) line linking) + additive glow
 * - particle count scales with viewport; DPR capped
 * - pauses when the tab is hidden
 * - honours prefers-reduced-motion (slow, calm drift, no scroll reaction)
 *
 * Mount it once as a fixed, pointer-none layer behind page content.
 */

interface Particle {
  x: number;
  y: number;
  z: number;
  seed: number;
}

const PURPLE: [number, number, number] = [168, 85, 247];
const CYAN: [number, number, number] = [34, 211, 238];
const BLUE: [number, number, number] = [96, 165, 250];

export default function ParticleField3D({ className = '' }: { className?: string }) {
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

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let raf = 0;
    let running = true;

    const DEPTH = 1000; // z range
    const focal = 320;

    // Rotation eased toward pointer target.
    let rotX = 0;
    let rotY = 0;
    let targetRotX = 0;
    let targetRotY = 0;

    // Scroll-driven streaming boost.
    let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
    let scrollBoost = 0;

    const spread = () => Math.max(width, height) * 0.9;

    const makeParticle = (randomZ: boolean): Particle => {
      const s = spread();
      return {
        x: (Math.random() - 0.5) * s * 2,
        y: (Math.random() - 0.5) * s * 2,
        z: randomZ ? Math.random() * DEPTH : DEPTH,
        seed: Math.random() * Math.PI * 2,
      };
    };

    const setup = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const area = width * height;
      // ~1 particle per 9000px², capped for mobile / huge screens.
      const count = Math.round(Math.min(220, Math.max(70, area / 9000)));
      particles = Array.from({ length: count }, () => makeParticle(true));
    };

    setup();
    window.addEventListener('resize', setup);

    const onVisibility = () => {
      running = document.visibilityState !== 'hidden';
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      targetRotY = (e.clientX / window.innerWidth - 0.5) * 0.5;
      targetRotX = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onScroll = () => {
      if (reduceMotion) return;
      const y = window.scrollY;
      const delta = Math.abs(y - lastScrollY);
      lastScrollY = y;
      scrollBoost = Math.min(6, scrollBoost + delta * 0.03);
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const baseSpeed = reduceMotion ? 0.25 : 0.8;

    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!running) return;

      rotX += (targetRotX - rotX) * 0.04;
      rotY += (targetRotY - rotY) * 0.04;
      scrollBoost *= 0.92; // ease back after a scroll

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const cx = width / 2;
      const cy = height / 2;
      const speed = baseSpeed + scrollBoost;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.z -= speed;
        if (p.z <= 1) {
          particles[i] = makeParticle(false);
          continue;
        }

        // Rotate the point around Y then X for pointer-driven parallax.
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y1 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        if (z2 <= 1) continue;

        const scale = focal / z2;
        const sx = cx + x1 * scale;
        const sy = cy + y1 * scale;
        if (sx < -50 || sx > width + 50 || sy < -50 || sy > height + 50) continue;

        const depth = 1 - p.z / DEPTH; // 0 far .. 1 near
        const size = Math.max(0.4, depth * 2.6 * (dpr >= 2 ? 1 : 1.1));
        const twinkle = 0.75 + 0.25 * Math.sin(p.seed + performance.now() * 0.001);
        const alpha = Math.min(0.9, depth * 0.85) * twinkle;

        // Color by depth: far = blue/purple, near = cyan.
        const c = depth > 0.66 ? CYAN : depth > 0.33 ? BLUE : PURPLE;
        ctx.beginPath();
        ctx.arc(sx, sy, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${c[0]}, ${c[1]}, ${c[2]}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', setup);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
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
