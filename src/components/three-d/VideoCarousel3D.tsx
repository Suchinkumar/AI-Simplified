import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';

export interface CarouselVideo {
  id: string;
  title: string;
  thumbnail: string;
}

/**
 * A 3D ring of video thumbnails. It turns slowly on its own, follows a drag
 * (with momentum), pauses on hover, and the card facing you lights up.
 * Clicking a card (without dragging) opens the video on YouTube.
 */
export default function VideoCarousel3D({ videos, className = '' }: { videos: CarouselVideo[]; className?: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const state = useRef({ angle: 0, vel: 0, down: false, lastX: 0, moved: 0, hover: false, nudge: 0 });
  const [dims, setDims] = useState({ card: 280, radius: 420 });
  const n = videos.length;
  const step = 360 / Math.max(n, 1);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const card = w < 480 ? 190 : w < 900 ? 240 : 290;
      const radius = Math.max(card * 0.9, card / 2 / Math.tan(Math.PI / Math.max(n, 3)) + 30);
      setDims({ card, radius: Math.min(radius, w < 480 ? 300 : 620) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [n]);

  useEffect(() => {
    if (!n) return;
    const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const s = state.current;
      if (!s.down) {
        const idle = reduce || s.hover ? 0 : -0.12;
        s.vel += (idle - s.vel) * 0.03;
        if (s.nudge) {
          s.vel += s.nudge;
          s.nudge = 0;
        }
        s.angle += s.vel;
      }
      if (ringRef.current) ringRef.current.style.transform = `translateZ(${-dims.radius}px) rotateY(${s.angle}deg)`;
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        const a = (((i * step + s.angle) % 360) + 540) % 360 - 180; // -180..180, 0 = facing
        const facing = Math.cos((a * Math.PI) / 180); // 1 front .. -1 back
        card.style.opacity = String(0.25 + Math.max(0, facing) * 0.75);
        card.style.filter = `brightness(${0.45 + Math.max(0, facing) * 0.65})`;
        card.style.pointerEvents = facing > 0.2 ? 'auto' : 'none';
        card.dataset.front = facing > 0.92 ? '1' : '0';
      });
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [n, step, dims.radius]);

  if (!n) return null;

  const onPointerDown = (e: React.PointerEvent) => {
    const s = state.current;
    s.down = true;
    s.lastX = e.clientX;
    s.moved = 0;
    s.vel = 0;
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.down) return;
    const dx = e.clientX - s.lastX;
    s.lastX = e.clientX;
    s.moved += Math.abs(dx);
    s.angle += dx * 0.25;
    s.vel = dx * 0.25;
    if (s.moved > 6 && !(e.currentTarget as HTMLElement).hasPointerCapture(e.pointerId)) {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
  };
  const onPointerUp = () => {
    state.current.down = false;
  };

  return (
    <div className={`relative overflow-x-clip ${className}`}>
      <div
        ref={wrapRef}
        className="relative mx-auto select-none"
        style={{ height: dims.card * 0.5625 + 140, perspective: '1100px', touchAction: 'pan-y', cursor: 'grab' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerEnter={() => (state.current.hover = true)}
        onPointerLeave={() => {
          state.current.hover = false;
          state.current.down = false;
        }}
      >
        <div className="absolute left-1/2 top-1/2" style={{ transformStyle: 'preserve-3d' }}>
          <div ref={ringRef} style={{ transformStyle: 'preserve-3d' }}>
            {videos.map((v, i) => (
              <a
                key={v.id}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                href={`https://www.youtube.com/watch?v=${v.id}`}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                onClick={(e) => {
                  if (state.current.moved > 6) e.preventDefault();
                }}
                className="group absolute rounded-2xl overflow-hidden border border-white/10 bg-[hsl(var(--surface-card-dark))] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.8)] data-[front='1']:border-[hsl(var(--neon-purple)/0.6)] data-[front='1']:shadow-[0_0_50px_hsl(var(--neon-purple)/0.45)] transition-[border-color,box-shadow] duration-300"
                style={{
                  width: dims.card,
                  left: -dims.card / 2,
                  top: -(dims.card * 0.5625 + 54) / 2,
                  transform: `rotateY(${i * step}deg) translateZ(${dims.radius}px)`,
                  backfaceVisibility: 'hidden',
                }}
              >
                <div className="relative aspect-video bg-black/40">
                  {v.thumbnail && (
                    <img src={v.thumbnail} alt="" draggable={false} loading="lazy" className="w-full h-full object-cover" width={480} height={270} />
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-black/50 backdrop-blur-sm border border-white/25 flex items-center justify-center group-hover:scale-110 group-hover:bg-[hsl(var(--neon-purple)/0.8)] transition-all">
                      <Play size={16} className="text-white ml-0.5" />
                    </span>
                  </div>
                </div>
                <div className="px-3 py-2.5 h-[54px]">
                  <p className="text-xs font-semibold text-white leading-snug line-clamp-2">{v.title}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
        {/* Floor reflection glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-2 w-[70%] h-10 rounded-[100%] blur-2xl"
          style={{ background: 'radial-gradient(closest-side, hsl(var(--neon-purple) / 0.45), transparent)' }}
        />
      </div>
      <div className="flex items-center justify-center gap-3 mt-2">
        <button
          type="button"
          aria-label="Previous video"
          onClick={() => (state.current.nudge = 4)}
          className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.04] text-white/70 hover:text-white hover:border-[hsl(var(--neon-purple)/0.5)] flex items-center justify-center transition-colors"
        >
          <ChevronLeft size={18} />
        </button>
        <span className="text-[11px] uppercase tracking-[0.2em] text-white/35">Drag the ring</span>
        <button
          type="button"
          aria-label="Next video"
          onClick={() => (state.current.nudge = -4)}
          className="w-10 h-10 rounded-full border border-white/10 bg-white/[0.04] text-white/70 hover:text-white hover:border-[hsl(var(--neon-purple)/0.5)] flex items-center justify-center transition-colors"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
