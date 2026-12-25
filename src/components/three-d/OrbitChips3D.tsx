import { useEffect, useRef } from 'react';

/**
 * Wrap any element (e.g. a portrait) with chips orbiting it on a tilted 3D
 * ring. Chips scale and fade with depth and pass behind / in front of the
 * centre. The ring tilts toward the cursor and speeds up on hover.
 */
export default function OrbitChips3D({
  items,
  children,
  className = '',
}: {
  items: { label: string; color: string }[];
  children: React.ReactNode;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let angle = 0;
    let tilt = 0.32;
    let targetTilt = 0.32;
    let roll = 0;
    let targetRoll = 0;
    let boost = 0;
    let hovering = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = wrap.getBoundingClientRect();
      const nx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
      const ny = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
      targetTilt = 0.32 + ny * 0.5;
      targetRoll = nx * 0.35;
    };
    const onEnter = () => (hovering = true);
    const onLeave = () => (hovering = false);
    window.addEventListener('pointermove', onMove, { passive: true });
    wrap.addEventListener('pointerenter', onEnter);
    wrap.addEventListener('pointerleave', onLeave);

    const tick = () => {
      raf = requestAnimationFrame(tick);
      boost += ((hovering ? 1 : 0) - boost) * 0.05;
      angle += reduce ? 0.0015 : 0.006 + boost * 0.012;
      tilt += (targetTilt - tilt) * 0.05;
      roll += (targetRoll - roll) * 0.05;
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      const rx = Math.min(w * 0.62, window.innerWidth / 2 - 56);
      const ry = Math.max(h * 0.18, rx * Math.sin(tilt));
      const n = chipRefs.current.length;
      chipRefs.current.forEach((chip, i) => {
        if (!chip) return;
        const a = angle + (i / n) * Math.PI * 2;
        const x0 = Math.cos(a) * rx;
        const z = Math.sin(a); // -1 back .. 1 front
        const y0 = Math.sin(a) * ry;
        const x = x0 * Math.cos(roll) - y0 * Math.sin(roll);
        const y = x0 * Math.sin(roll) + y0 * Math.cos(roll);
        const s = 0.72 + (z + 1) * 0.2;
        chip.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
        chip.style.opacity = (0.4 + (z + 1) * 0.3).toFixed(3);
        chip.style.zIndex = z > 0 ? '30' : '0';
        chip.style.filter = z > 0 ? 'none' : 'blur(0.6px)';
      });
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerenter', onEnter);
      wrap.removeEventListener('pointerleave', onLeave);
    };
  }, [items.length]);

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      <div className="relative z-10">{children}</div>
      {items.map((item, i) => (
        <span
          key={item.label}
          ref={(el) => {
            chipRefs.current[i] = el;
          }}
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 whitespace-nowrap px-3 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-md will-change-transform"
          style={{
            opacity: 0,
            transform: 'translate(-50%, -50%)',
            color: `hsl(var(${item.color}))`,
            borderColor: `hsl(var(${item.color}) / 0.45)`,
            background: `hsl(var(${item.color}) / 0.12)`,
            boxShadow: `0 0 18px hsl(var(${item.color}) / 0.3)`,
          }}
        >
          {item.label}
        </span>
      ))}
    </div>
  );
}
