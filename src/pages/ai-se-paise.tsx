import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import {
  AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform,
} from 'motion/react';
import {
  ArrowDown, ArrowLeft, Check, ExternalLink, Instagram, Play, RotateCcw, Share2, ShieldAlert, Sparkles, Target, Youtube,
} from 'lucide-react';
import CopyButton from '@/components/CopyButton';
import FadeUp from '@/components/FadeUp';
import { fireBurst } from '@/components/three-d/ClickBurst3D';
import FloatingShapes3D from '@/components/three-d/FloatingShapes3D';
import TiltCard from '@/components/three-d/TiltCard';
import WaveGrid3D from '@/components/three-d/WaveGrid3D';
import Wireframe3D from '@/components/three-d/Wireframe3D';
import {
  AI_SE_PAISE_PATH, AI_SE_PAISE_SHORT_PATH, INSTAGRAM_URL, YOUTUBE_URL, affiliateFlow, aiSePaiseMeta, fullVideo, methods,
  pickerOptions, realityChecks, rules, videos, weeks, type Method, type MethodId, type Video,
} from '@/lib/guides/ai-se-paise';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';

const GOLD = 'linear-gradient(135deg, #FFE27A 0%, #F5B800 45%, #FF9D00 100%)';

const goldText: CSSProperties = {
  background: GOLD,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

const gradientText = (from: string, to: string): CSSProperties => ({
  background: `linear-gradient(135deg, hsl(var(${from})), hsl(var(${to})))`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
});

const DOCK = [
  { id: 'watch', label: 'Reel' },
  { id: 'm1', label: '01' },
  { id: 'm2', label: '02' },
  { id: 'm3', label: '03' },
  { id: 'plan', label: '30 din' },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function burstFrom(el: Element | null, big = false) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  fireBurst({ x: r.left + r.width / 2, y: r.top + r.height / 2, big });
}

/** Renders **double-star** spans as gold highlights. */
function Highlighted({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? <b key={i} className="font-semibold text-amber-300">{part}</b> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

/** localStorage-backed state; starts from `initial` so SSR and first client render match. */
function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      /* storage blocked (private mode / in-app browser) */
    }
  }, [key]);
  const save = useCallback(
    (next: T) => {
      setValue(next);
      try {
        if (next === null) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* storage blocked */
      }
    },
    [key],
  );
  return [value, save] as const;
}

function SectionHeading({ eyebrow, title, accent, description, gold = false }: {
  eyebrow: string; title: string; accent: string; description?: string; gold?: boolean;
}) {
  return (
    <FadeUp className="text-center mb-10 md:mb-14">
      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">{eyebrow}</span>
      <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4 leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
        {title} <span style={gold ? goldText : gradientText('--neon-purple', '--neon-cyan')}>{accent}</span>
      </h2>
      {description && <p className="text-white/55 max-w-2xl mx-auto">{description}</p>}
    </FadeUp>
  );
}

function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left"
      style={{ scaleX, background: 'linear-gradient(90deg, hsl(var(--neon-purple)), #F5B800, hsl(var(--neon-pink)))' }}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Hero coin: a CSS 3D rupee coin. Idles in a slow spin, tap to flip.  */
/* ------------------------------------------------------------------ */

const RIM_LAYERS = 12;

function MoneyCoin() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const angle = useMotionValue(-20);
  const speed = useRef(reduce ? 0 : 50);
  const [taps, setTaps] = useState(0);
  const [pops, setPops] = useState<{ id: number; x: number }[]>([]);
  const wobble = useTransform(angle, (a) => Math.sin((a * Math.PI) / 360) * 12);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    const base = 50;
    speed.current = base + (speed.current - base) * Math.exp(-delta / 700);
    angle.set(angle.get() + (speed.current * Math.min(delta, 50)) / 1000);
  });

  const onTap = () => {
    const n = taps + 1;
    setTaps(n);
    if (reduce) angle.set(angle.get() + 180);
    else speed.current += 1100;
    burstFrom(ref.current, n % 5 === 0);
    const id = Date.now() + Math.random();
    setPops((p) => [...p.slice(-5), { id, x: Math.round(Math.random() * 90 - 45) }]);
    window.setTimeout(() => setPops((p) => p.filter((q) => q.id !== id)), 1000);
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      <button
        ref={ref}
        type="button"
        onClick={onTap}
        aria-label="Coin ko tap karo"
        className="relative w-32 h-32 sm:w-52 sm:h-52 lg:w-64 lg:h-64 rounded-full touch-manipulation focus-visible:outline-none"
        style={{ perspective: 900, WebkitTapHighlightColor: 'transparent' }}
      >
        <motion.div className="absolute inset-0" style={{ rotateY: angle, rotateX: wobble, transformStyle: 'preserve-3d' }}>
          {Array.from({ length: RIM_LAYERS }, (_, i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-full"
              style={{
                transform: `translateZ(${(i - (RIM_LAYERS - 1) / 2) * 1.1}px)`,
                background: i % 2 ? '#B97F00' : '#A66F00',
              }}
            />
          ))}
          {(['front', 'back'] as const).map((face) => (
            <div
              key={face}
              className="absolute inset-0 rounded-full flex items-center justify-center"
              style={{
                transform: `${face === 'back' ? 'rotateY(180deg) ' : ''}translateZ(${(RIM_LAYERS / 2) * 1.1}px)`,
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                background: 'radial-gradient(circle at 32% 28%, #FFF1B0 0%, #FFD24A 22%, #F5B800 55%, #C98A00 100%)',
                boxShadow: 'inset 0 0 0 6px rgba(150,95,0,0.55), inset 0 0 0 11px rgba(255,226,122,0.6), inset 0 -10px 30px rgba(120,70,0,0.45)',
              }}
            >
              <span
                className="font-black leading-none"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: face === 'front' ? '5.2em' : '3.6em',
                  color: '#8A5A00',
                  textShadow: '0 2px 0 rgba(255,240,180,0.8), 0 -1px 0 rgba(90,50,0,0.5)',
                }}
              >
                {face === 'front' ? '₹' : 'AI'}
              </span>
            </div>
          ))}
        </motion.div>
        <AnimatePresence>
          {pops.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 0, y: 0, scale: 0.6 }}
              animate={{ opacity: [0, 1, 0], y: -110, scale: 1.1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.95, ease: 'easeOut' }}
              className="pointer-events-none absolute left-1/2 top-1/3 text-xl font-black text-amber-300 drop-shadow-[0_0_10px_rgba(245,184,0,0.7)]"
              style={{ x: p.x }}
            >
              +₹
            </motion.span>
          ))}
        </AnimatePresence>
      </button>
      <div aria-hidden="true" className="w-24 sm:w-40 h-5 -mt-1 rounded-[50%] bg-amber-400/25 blur-xl" />
      <p className="mt-2 text-xs text-white/45 h-4" aria-live="polite">
        {taps === 0 ? 'Tap karo 👆' : taps < 5 ? `${taps}× tap — asli paise mehnat se aayenge 😄` : `${taps}× 🔥 ab process padho 👇`}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Hero() {
  const lines = ['audience.', 'paise.', 'coding.'];
  return (
    <section className="relative z-10 pt-20 md:pt-32 pb-12 md:pb-16 px-5 sm:px-6 overflow-hidden">
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none inset-0">
        <div className="absolute -top-10 right-0 w-[420px] h-[320px] bg-[hsl(var(--neon-purple)/0.16)] rounded-full blur-3xl" />
        <div className="absolute top-24 left-0 w-[340px] h-[260px] bg-amber-400/[0.07] rounded-full blur-3xl" />
        <FloatingShapes3D className="absolute inset-0 w-full h-full" count={8} />
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.25fr_1fr] gap-8 lg:gap-6 items-center">
        <div className="text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6"
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest text-black" style={{ background: GOLD }}>
              <Sparkles size={11} /> {aiSePaiseMeta.series}
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-widest text-white/60 border border-white/15">
              {aiSePaiseMeta.episode}
            </span>
          </motion.div>

          <h1 className="text-[2.6rem] leading-[1.02] sm:text-6xl md:text-7xl font-bold tracking-tight mb-6" style={{ fontFamily: 'var(--font-heading)' }}>
            {lines.map((w, i) => (
              <motion.span
                key={w}
                initial={{ opacity: 0, y: 40, rotateX: -80 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 + i * 0.1 }}
                style={{ transformPerspective: 800 }}
                className="block"
              >
                <span className="text-white/35">Na</span> <span className="text-white">{w}</span>
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0, y: 40, rotateX: -80, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.42 }}
              style={{ ...goldText, transformPerspective: 800, filter: 'drop-shadow(0 0 28px rgba(245,184,0,0.35))' }}
              className="block pb-1"
            >
              Phir bhi kamai.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="text-base sm:text-lg text-white/70 max-w-xl mx-auto lg:mx-0 mb-6"
          >
            Koi magic tool nahi. Sirf real kaam — jiske liye log sach mein pay karte hain. Ye rahe woh teen tarike, pura process ke saath.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex items-start gap-3 text-left rounded-2xl border border-white/10 border-l-[3px] border-l-amber-400 bg-white/[0.04] backdrop-blur-sm px-4 py-3 max-w-xl mx-auto lg:mx-0 mb-7"
          >
            <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.4 }} className="text-lg leading-6">👇</motion.span>
            <p className="text-sm text-white/60 leading-relaxed">
              Aapne reel pe <b className="text-white">“money”</b> comment kiya tha — ye raha woh poora process. Teeno padho, phir <b className="text-white">ek</b> chuno.
            </p>
          </motion.div>

          <motion.nav
            aria-label="Teen tarike"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            className="grid grid-cols-3 gap-2 max-w-xl mx-auto lg:mx-0"
          >
            {methods.map((m) => (
              <a
                key={m.id}
                href={`#${m.id}`}
                onClick={(e) => { e.preventDefault(); scrollToId(m.id); }}
                className="group flex flex-col items-center lg:items-start gap-0.5 rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark)/0.85)] backdrop-blur-md px-3 py-3 hover:border-amber-400/60 hover:-translate-y-1 active:scale-95 transition-all"
              >
                <span className="text-xl">{m.emoji}</span>
                <span className="font-mono text-[11px] text-amber-300">{m.num}</span>
                <span className="text-[12px] sm:text-sm font-semibold text-white leading-tight text-center lg:text-left">{m.short}</span>
              </a>
            ))}
          </motion.nav>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.3 }}
          className="relative flex justify-center order-first lg:order-none"
        >
          <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none opacity-50 hidden sm:block">
            <Wireframe3D shape="torus" color="245, 184, 0" accent="168, 85, 247" speed={0.7} className="w-full h-full" />
          </div>
          <MoneyCoin />
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function VideoTile({ video, className = '' }: { video: Video; className?: string }) {
  const [playing, setPlaying] = useState(false);
  const thumb = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`;
  return (
    <div className={`relative rounded-2xl overflow-hidden border border-white/10 bg-black shadow-[0_20px_60px_-20px_hsl(var(--neon-purple)/0.5)] ${video.short ? 'aspect-[9/16]' : 'aspect-video'} ${className}`}>
      {playing ? (
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0 w-full h-full text-left" aria-label={`Play: ${video.title}`}>
          <img src={thumb} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-black" style={{ background: GOLD }}>
            {video.tag}
          </span>
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-red-600 shadow-[0_0_30px_rgba(220,38,38,0.6)] group-hover:scale-110 group-active:scale-95 transition-transform">
              <span className="absolute inset-0 rounded-full bg-red-600 animate-ping opacity-30" />
              <Play size={22} className="relative text-white ml-0.5" fill="currentColor" />
            </span>
          </span>
          <span className="absolute bottom-0 inset-x-0 p-3 text-sm font-semibold text-white leading-snug">{video.title}</span>
        </button>
      )}
    </div>
  );
}

function Watch() {
  return (
    <section id="watch" className="relative z-10 py-14 md:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <SectionHeading
          eyebrow="YouTube pe"
          title="Pehle reel dekho,"
          accent="phir process"
          gold
          description="Yahan se seedha play karo — ya channel pe saare videos dekho."
        />
      </div>
      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 sm:px-6 pb-4 md:grid md:grid-cols-3 md:overflow-visible md:max-w-4xl md:mx-auto [scrollbar-width:none]">
        {videos.map((v, i) => (
          <motion.div
            key={v.id}
            initial={{ opacity: 0, y: 40, rotateY: -25 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true, margin: '-40px 0px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
            style={{ transformPerspective: 1000 }}
            className="snap-center shrink-0 w-[62vw] max-w-[260px] md:w-auto md:max-w-none"
          >
            <TiltCard max={10}>
              <VideoTile video={v} />
            </TiltCard>
          </motion.div>
        ))}
      </div>
      <div className="max-w-4xl mx-auto px-5 sm:px-6 mt-6">
        <FadeUp>
          <VideoTile video={fullVideo} />
        </FadeUp>
        <div className="flex justify-center mt-6">
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 text-white text-sm font-semibold hover:bg-red-500 hover:scale-105 active:scale-95 transition-all"
          >
            <Youtube size={17} /> YouTube pe saare videos
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Rules() {
  return (
    <section className="relative z-10 py-10 md:py-14 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-3 md:gap-4">
        {rules.map((r, i) => (
          <FadeUp key={r.n} delay={i * 0.08}>
            <TiltCard max={10} className="h-full">
              <div className="h-full rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 hover:border-amber-400/40 transition-colors">
                <div className="font-mono text-xs text-amber-300">// {r.n}</div>
                <h3 className="text-lg font-bold text-white mt-1.5 mb-1" style={{ fontFamily: 'var(--font-heading)' }}>{r.title}</h3>
                <p className="text-sm text-white/55">{r.text}</p>
              </div>
            </TiltCard>
          </FadeUp>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Picker() {
  const [pick, setPick] = useState<MethodId | null>(null);
  const chosen = methods.find((m) => m.id === pick);
  return (
    <section id="pick" className="relative z-10 py-14 md:py-20 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-3xl mx-auto">
        <SectionHeading eyebrow="10 second quiz" title="Kaunsa tarika" accent="tumhare liye?" description="Tumhe sabse zyada kya pasand hai? Ek tap karo." />
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          {pickerOptions.map((o) => {
            const on = pick === o.method;
            return (
              <motion.button
                key={o.method}
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={(e) => { setPick(o.method); burstFrom(e.currentTarget); }}
                aria-pressed={on}
                className={`relative flex flex-col items-center gap-2 rounded-2xl border px-2 py-4 sm:py-6 transition-colors ${on ? 'border-amber-400 bg-amber-400/10' : 'border-white/10 bg-white/[0.03] hover:border-white/30'}`}
              >
                <motion.span animate={on ? { rotate: [0, -12, 12, 0], scale: [1, 1.3, 1] } : {}} transition={{ duration: 0.5 }} className="text-3xl sm:text-4xl">
                  {o.emoji}
                </motion.span>
                <span className={`text-[12px] sm:text-sm font-semibold leading-tight text-center ${on ? 'text-white' : 'text-white/70'}`}>{o.label}</span>
              </motion.button>
            );
          })}
        </div>
        <AnimatePresence mode="wait">
          {chosen && (
            <motion.div
              key={chosen.id}
              initial={{ opacity: 0, y: 20, rotateX: -30 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformPerspective: 900 }}
              className="mt-5 rounded-2xl p-[1.5px] shimmer-border"
            >
              <div className="rounded-[calc(1rem-1.5px)] bg-[hsl(var(--surface-card-dark))] p-5 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                <span className="text-4xl">{chosen.emoji}</span>
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-widest text-amber-300">Tumhara match · {chosen.num}</div>
                  <div className="text-xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>{chosen.title}</div>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToId(chosen.id)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-black hover:scale-105 active:scale-95 transition-transform"
                  style={{ background: GOLD }}
                >
                  Process dekho <ArrowDown size={15} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function AffiliateFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-80px' });
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!inView || reduce) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % affiliateFlow.length), 1300);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  return (
    <div ref={ref} className="mt-6 rounded-2xl border border-[hsl(var(--neon-pink)/0.3)] bg-[hsl(var(--neon-pink)/0.05)] p-4 sm:p-5">
      <div className="text-[11px] uppercase tracking-[0.18em] text-[hsl(var(--neon-pink))] mb-3 font-semibold">Meesho → Pinterest loop</div>
      <ol className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
        {affiliateFlow.map((s, i) => {
          const on = i === active;
          return (
            <motion.li
              key={s.title}
              animate={{ scale: on ? 1.04 : 1, y: on ? -3 : 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className={`relative rounded-xl border p-3 transition-colors duration-300 ${on ? 'border-amber-400/70 bg-amber-400/10 shadow-[0_0_24px_rgba(245,184,0,0.25)]' : 'border-white/10 bg-black/20'}`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xl">{s.emoji}</span>
                <span className="font-mono text-[10px] text-white/40">{i + 1}/{affiliateFlow.length}</span>
              </div>
              <div className="text-sm font-bold text-white">{s.title}</div>
              <p className="text-[12px] text-white/55 leading-snug mt-0.5">{s.text}</p>
              {s.link && (
                <a href={s.link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-2 text-[12px] font-semibold text-amber-300 hover:text-amber-200">
                  {s.link.label} <ExternalLink size={11} />
                </a>
              )}
              {i < affiliateFlow.length - 1 && (
                <span aria-hidden="true" className="hidden sm:block absolute -right-[11px] top-1/2 -translate-y-1/2 text-white/30 text-sm z-10">›</span>
              )}
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

const WIRE_SHAPES = ['icosahedron', 'octahedron', 'knot'] as const;

function MethodSection({ method, index }: { method: Method; index: number }) {
  const [done, setDone] = useStored<number[]>(`asp-steps-${method.id}`, []);
  const barRef = useRef<HTMLDivElement>(null);
  const pct = Math.round((done.length / method.steps.length) * 100);
  const complete = done.length === method.steps.length;
  const flip = index % 2 === 1;

  const toggle = (i: number) => {
    const next = done.includes(i) ? done.filter((d) => d !== i) : [...done, i];
    setDone(next);
    if (next.length === method.steps.length && !complete) burstFrom(barRef.current, true);
  };

  return (
    <section id={method.id} className="relative z-10 py-14 md:py-24 px-5 sm:px-6 overflow-hidden scroll-mt-16">
      <div
        aria-hidden="true"
        className={`absolute -z-10 pointer-events-none top-10 w-56 h-56 md:w-80 md:h-80 opacity-30 ${flip ? 'left-[-5rem]' : 'right-[-5rem]'}`}
      >
        <Wireframe3D shape={WIRE_SHAPES[index % WIRE_SHAPES.length]} color="245, 184, 0" accent="168, 85, 247" speed={0.9} className="w-full h-full" />
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="flex items-end gap-4 sm:gap-6 mb-5">
          <motion.span
            initial={{ opacity: 0, rotateY: -60, x: -30 }}
            whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
            viewport={{ once: true, margin: '-60px 0px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 700, WebkitTextStroke: `1.5px hsl(var(${method.color}))`, fontFamily: 'var(--font-heading)' }}
            className="text-7xl md:text-9xl font-black italic leading-[0.8] text-transparent select-none"
          >
            {method.num}
          </motion.span>
          <FadeUp>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber-300 mb-1">{method.kicker}</div>
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
              {method.title} <span className="inline-block">{method.emoji}</span>
            </h2>
          </FadeUp>
        </div>

        <FadeUp>
          <p className="text-base md:text-lg text-white/75 max-w-3xl leading-relaxed">
            <Highlighted text={method.lead} />
          </p>
        </FadeUp>

        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-4 md:gap-5 mt-7">
          <FadeUp>
            <div className="rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 md:p-6">
              <div className="flex items-center justify-between gap-3 mb-4">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">Kaise shuru karo · tap to tick</h3>
                <span className={`text-xs font-mono ${complete ? 'text-[hsl(var(--success))]' : 'text-white/45'}`}>
                  {done.length}/{method.steps.length}
                </span>
              </div>
              <div ref={barRef} className="h-1.5 rounded-full bg-white/[0.07] overflow-hidden mb-5">
                <motion.div
                  className="h-full rounded-full"
                  animate={{ width: `${pct}%` }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  style={{ background: complete ? 'hsl(var(--success))' : GOLD }}
                />
              </div>
              <ol className="space-y-2">
                {method.steps.map((step, i) => {
                  const on = done.includes(i);
                  return (
                    <li key={step}>
                      <button
                        type="button"
                        onClick={() => toggle(i)}
                        aria-pressed={on}
                        className={`w-full flex items-start gap-3 text-left rounded-xl px-3 py-2.5 transition-colors ${on ? 'bg-[hsl(var(--success)/0.08)]' : 'hover:bg-white/[0.04] active:bg-white/[0.06]'}`}
                      >
                        <motion.span
                          animate={on ? { scale: [1, 1.35, 1], rotate: [0, 12, 0] } : { scale: 1 }}
                          transition={{ duration: 0.35 }}
                          className={`mt-0.5 shrink-0 w-7 h-7 rounded-lg flex items-center justify-center font-mono text-[11px] font-bold border ${on ? 'bg-[hsl(var(--success))] border-transparent text-black' : 'border-amber-400/40 text-amber-300 bg-white/[0.03]'}`}
                        >
                          {on ? <Check size={14} strokeWidth={3} /> : String(i + 1).padStart(2, '0')}
                        </motion.span>
                        <span className={`text-[15px] leading-relaxed transition-colors ${on ? 'text-white/45 line-through decoration-white/25' : 'text-white/85'}`}>{step}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
              <AnimatePresence>
                {complete && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-sm font-semibold text-[hsl(var(--success))] mt-3 text-center"
                  >
                    Shabash! 🎉 Ab bas consistency.
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </FadeUp>

          <FadeUp delay={0.08}>
            <TiltCard max={5}>
              <div className="rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 md:p-6">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45 mb-3">{method.linksLabel}</h3>
                <div className="flex flex-wrap gap-2 mb-5">
                  {method.links.map((l, i) => (
                    <motion.a
                      key={l.label}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 300, damping: 18, delay: i * 0.05 }}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.92 }}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-[13px] font-mono text-white border border-[hsl(var(--neon-purple)/0.4)] bg-[hsl(var(--neon-purple)/0.08)] hover:border-amber-400 hover:text-amber-200 transition-colors"
                    >
                      {l.label} <ExternalLink size={11} className="opacity-50" />
                    </motion.a>
                  ))}
                </div>
                <div className="space-y-4">
                  {method.facts.map((f) => (
                    <div key={f.label}>
                      <div className={`font-mono text-[10px] uppercase tracking-[0.14em] ${f.tone === 'money' ? 'text-[hsl(var(--success))]' : f.tone === 'warn' ? 'text-amber-300' : 'text-white/40'}`}>
                        {f.tone === 'money' ? '💰 ' : f.tone === 'warn' ? '⚠️ ' : ''}{f.label}
                      </div>
                      <p className={`text-sm mt-1 leading-relaxed ${f.tone === 'money' ? 'text-white/85' : 'text-white/55'}`}>{f.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </FadeUp>
        </div>

        {method.id === 'm3' && <AffiliateFlow />}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function RealityCheck() {
  const [flipped, setFlipped] = useState<number[]>([]);
  return (
    <section className="relative z-10 py-14 md:py-24 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Sach sach" title="3 cheezein" accent="yaad rakho" gold description="Shuru karne se pehle ye teen baatein pakki kar lo. Card tap karo." />
        <div className="grid sm:grid-cols-3 gap-4">
          {realityChecks.map((c, i) => {
            const on = flipped.includes(i);
            return (
              <FadeUp key={c.big} delay={i * 0.08}>
                <button
                  type="button"
                  onClick={() => setFlipped((f) => (f.includes(i) ? f.filter((x) => x !== i) : [...f, i]))}
                  aria-pressed={on}
                  aria-label={`${c.title}: ${c.text}`}
                  className="w-full text-left"
                  style={{ perspective: 1000 }}
                >
                  <motion.div
                    animate={{ rotateY: on ? 180 : 0 }}
                    transition={{ type: 'spring', stiffness: 160, damping: 18 }}
                    className="grid"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div
                      className="[grid-area:1/1] min-h-[170px] rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 flex flex-col justify-between hover:border-amber-400/40 transition-colors"
                      style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                    >
                      <span className="text-5xl font-black italic" style={{ ...goldText, fontFamily: 'var(--font-heading)' }}>{c.big}</span>
                      <div>
                        <h3 className="text-xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>{c.title}</h3>
                        <span className="text-xs text-white/40 inline-flex items-center gap-1 mt-1"><RotateCcw size={11} /> Tap karo</span>
                      </div>
                    </div>
                    <div
                      className="[grid-area:1/1] min-h-[170px] rounded-2xl border border-amber-400/40 p-5 flex items-center"
                      style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden', background: 'linear-gradient(135deg, rgba(245,184,0,0.14), hsl(var(--neon-purple) / 0.14))' }}
                    >
                      <p className="text-[15px] text-white/85 leading-relaxed">{c.text}</p>
                    </div>
                  </motion.div>
                </button>
              </FadeUp>
            );
          })}
        </div>
        <FadeUp className="mt-5">
          <p className="flex items-start justify-center gap-2 text-sm text-white/50 text-center">
            <ShieldAlert size={16} className="text-amber-300 shrink-0 mt-0.5" /> Koi joining fee, registration charge ya OTP maange — to bhaago.
          </p>
        </FadeUp>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

const DAY_MS = 24 * 60 * 60 * 1000;

function Plan() {
  const [start, setStart] = useStored<string | null>('asp-challenge-start', null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => {
    if (!start) { setToday(null); return; }
    const day = Math.floor((Date.now() - new Date(start).getTime()) / DAY_MS) + 1;
    setToday(Math.min(30, Math.max(1, day)));
  }, [start]);
  const currentWeek = today === null ? -1 : Math.min(3, Math.floor((today - 1) / 7));

  return (
    <section id="plan" className="relative z-10 py-14 md:py-24 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Tumhara plan" title="Ek chuno." accent="30 din do." gold description="30 din baad tumhare paas skill, portfolio aur shayad pehli kamai hogi." />

        <FadeUp className="max-w-xl mx-auto mb-8">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 text-center">
            {today === null ? (
              <button
                ref={btnRef}
                type="button"
                onClick={() => { setStart(new Date().toISOString()); burstFrom(btnRef.current, true); }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-black hover:scale-105 active:scale-95 transition-transform shadow-[0_0_30px_rgba(245,184,0,0.35)]"
                style={{ background: GOLD }}
              >
                <Target size={16} /> 30-day challenge accept karo 💪
              </button>
            ) : (
              <div>
                <div className="flex items-baseline justify-center gap-2">
                  <span className="text-4xl font-black" style={{ ...goldText, fontFamily: 'var(--font-heading)' }}>Day {today}</span>
                  <span className="text-white/45 text-sm">/ 30</span>
                </div>
                <div className="h-2 rounded-full bg-white/[0.07] overflow-hidden mt-3">
                  <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${(today / 30) * 100}%` }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} style={{ background: GOLD }} />
                </div>
                <button type="button" onClick={() => setStart(null)} className="mt-3 text-xs text-white/35 hover:text-white/70 inline-flex items-center gap-1">
                  <RotateCcw size={11} /> Reset
                </button>
              </div>
            )}
          </div>
        </FadeUp>

        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {weeks.map((w, i) => {
            const now = i === currentWeek;
            return (
              <FadeUp key={w.wk} delay={i * 0.08} className="h-full">
                <li className="h-full list-none">
                  <TiltCard max={10} className="h-full">
                    <div className={`relative h-full rounded-2xl border p-5 transition-colors ${now ? 'border-amber-400/70 bg-amber-400/[0.06] shadow-[0_0_30px_rgba(245,184,0,0.15)]' : 'border-white/10 bg-[hsl(var(--surface-card-dark))]'}`}>
                      <div className="absolute top-0 inset-x-5 h-[3px] rounded-b-full" style={{ background: now ? GOLD : 'hsl(var(--neon-purple))' }} />
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-widest text-amber-300">{w.wk}</span>
                        {now && <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full text-black" style={{ background: GOLD }}>Abhi</span>}
                      </div>
                      <h3 className="text-lg font-bold text-white mt-2 mb-1" style={{ fontFamily: 'var(--font-heading)' }}>{w.title}</h3>
                      <p className="text-sm text-white/55">{w.text}</p>
                    </div>
                  </TiltCard>
                </li>
              </FadeUp>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function ClosingCta() {
  const [canShare, setCanShare] = useState(false);
  const [shareUrl, setShareUrl] = useState(AI_SE_PAISE_SHORT_PATH);
  useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
    setShareUrl(`${window.location.origin}${AI_SE_PAISE_SHORT_PATH}`);
  }, []);

  const share = async () => {
    try {
      await navigator.share({ title: aiSePaiseMeta.title, text: 'AI se kamai ke 3 real tarike — pura process 👇', url: shareUrl });
    } catch {
      /* dismissed */
    }
  };

  return (
    <section className="relative z-10 pt-10 pb-36 px-5 sm:px-6 overflow-hidden">
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none inset-x-0 bottom-0 h-[60%] opacity-50">
        <WaveGrid3D color="245, 184, 0" accent="168, 85, 247" className="w-full h-full" />
      </div>
      <FadeUp className="max-w-3xl mx-auto">
        <div className="relative rounded-3xl p-[1.5px] shimmer-border">
          <div className="relative rounded-[calc(1.5rem-1.5px)] bg-[hsl(var(--surface-card-dark))] p-7 md:p-12 text-center overflow-hidden">
            <div aria-hidden="true" className="absolute -top-10 left-1/2 -translate-x-1/2 w-80 h-40 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
            <h2 className="relative text-3xl md:text-5xl font-bold text-white leading-tight mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
              Ye tha pura process.<br /><span style={goldText}>Ab teri baari.</span>
            </h2>
            <p className="relative text-white/55 mb-7 max-w-md mx-auto">
              Kaam aaya? Part 3 ke liye follow kar lo — har episode mein AI se kamai ka ek naya, real tarika.
            </p>
            <div className="relative flex flex-wrap items-center justify-center gap-3">
              <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 text-white text-sm font-semibold hover:bg-red-500 hover:scale-105 active:scale-95 transition-all">
                <Youtube size={16} /> YouTube
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-sm font-semibold hover:scale-105 active:scale-95 transition-all" style={{ background: 'linear-gradient(135deg, hsl(var(--neon-pink)), hsl(var(--neon-purple)))' }}>
                <Instagram size={16} /> Instagram
              </a>
              {canShare ? (
                <button type="button" onClick={share} className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 text-white/85 text-sm font-semibold hover:bg-white/[0.06] active:scale-95 transition-all">
                  <Share2 size={16} /> Share
                </button>
              ) : (
                <CopyButton text={shareUrl} label="Link copy karo" size="md" />
              )}
            </div>
            <div className="relative inline-flex items-center gap-2 mt-7 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] font-semibold italic text-white/80">
              <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_10px_#F5B800]" /> @AI_Simplified67
            </div>
            <div className="relative mt-6">
              <Link to="/resources" className="inline-flex items-center gap-1.5 text-sm text-white/45 hover:text-white transition-colors">
                <ArrowLeft size={14} /> Aur resources
              </Link>
            </div>
            <p className="relative text-[11px] text-white/30 mt-6 max-w-md mx-auto font-mono">
              Ye guide sirf educational hai, financial advice nahi. Platforms aur rates badalte rehte hain — join karne se pehle khud verify karo.
            </p>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}

/* ------------------------------------------------------------------ */

/** Thumb-reach section dock; appears once the hero is scrolled past. */
function Dock() {
  const [show, setShow] = useState(false);
  const [active, setActive] = useState('');
  useEffect(() => {
    let pastHero = false;
    let atFooter = false;
    const update = () => setShow(pastHero && !atFooter);
    const onScroll = () => { pastHero = window.scrollY > 520; update(); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const footer = document.querySelector('footer');
    const footerIo = new window.IntersectionObserver(([e]) => { atFooter = e.isIntersecting; update(); });
    if (footer) footerIo.observe(footer);
    const els = DOCK.map((d) => document.getElementById(d.id)).filter((el): el is HTMLElement => !!el);
    const io = new window.IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); footerIo.disconnect(); };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          aria-label="Is page pe"
          initial={{ y: 90, opacity: 0, x: '-50%' }}
          animate={{ y: 0, opacity: 1, x: '-50%' }}
          exit={{ y: 90, opacity: 0, x: '-50%' }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="fixed left-1/2 z-50 flex items-center gap-1 p-1.5 rounded-full border border-white/15 bg-[hsl(var(--surface-card-dark)/0.85)] backdrop-blur-xl shadow-[0_12px_40px_-8px_rgba(0,0,0,0.7)]"
          style={{ bottom: 'max(1rem, calc(env(safe-area-inset-bottom) + 0.5rem))' }}
        >
          {DOCK.map((d) => {
            const on = active === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => scrollToId(d.id)}
                className={`relative px-3.5 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors ${on ? 'text-black' : 'text-white/65 hover:text-white'}`}
              >
                {on && (
                  <motion.span layoutId="asp-dock" className="absolute inset-0 rounded-full" style={{ background: GOLD }} transition={{ type: 'spring', stiffness: 420, damping: 32 }} />
                )}
                <span className="relative inline-flex items-center gap-1">
                  {d.id === 'watch' && <Play size={11} fill="currentColor" />}
                  {d.label}
                </span>
              </button>
            );
          })}
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */

export default function AiSePaisePage() {
  const siteUrl = useJsonLdSiteUrl();
  const ogImage = siteOgImageUrl(siteUrl);
  const url = `${siteUrl}${AI_SE_PAISE_PATH}`;
  const title = `${aiSePaiseMeta.title} | AI Simplified`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: aiSePaiseMeta.title,
        description: aiSePaiseMeta.description,
        inLanguage: 'hi-Latn',
        url,
        image: ogImage,
        author: { '@id': `${siteUrl}/#organization` },
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Resources', item: `${siteUrl}/resources` },
          { '@type': 'ListItem', position: 3, name: aiSePaiseMeta.series, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={aiSePaiseMeta.description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={aiSePaiseMeta.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content={String(siteMeta.ogImageWidth)} />
        <meta property="og:image:height" content={String(siteMeta.ogImageHeight)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={aiSePaiseMeta.description} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <ReadingProgress />
      <Dock />

      <main className="relative min-h-screen overflow-x-hidden">
        <Hero />
        <Watch />
        <Rules />
        <Picker />
        {methods.map((m, i) => (
          <MethodSection key={m.id} method={m} index={i} />
        ))}
        <RealityCheck />
        <Plan />
        <ClosingCta />
      </main>
    </>
  );
}
