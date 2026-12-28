import { useEffect, useRef, useState } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { AnimatePresence, motion, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { Check, MapPin, Phone, Radar, RotateCcw, Send, Sparkles, Star } from 'lucide-react';
import CopyButton from '@/components/CopyButton';
import FadeUp from '@/components/FadeUp';
import FloatingShapes3D from '@/components/three-d/FloatingShapes3D';
import SpinShape3D from '@/components/three-d/SpinShape3D';
import TiltCard from '@/components/three-d/TiltCard';
import Wireframe3D from '@/components/three-d/Wireframe3D';
import { ChapterSection, EarningsCalculator, FaqSection, LinkDirectory } from '@/components/ai-se-paise/chapters';
import {
  ChallengePlan, ClosingCta, Dock, FlipCards, MoreEpisodes, ReadingProgress, SectionHeading, VideoShelf,
} from '@/components/ai-se-paise/kit';
import { GOLD, burstFrom, goldText, headingFont, scrollToId } from '@/components/ai-se-paise/style';
import { AI_SE_PAISE_DUKAAN_PATH, AI_SE_PAISE_DUKAAN_SHORT_PATH, fullVideo } from '@/lib/guides/ai-se-paise';
import {
  botChat, carryList, dukaanCalculators, dukaanFaq, dukaanIdea, dukaanLinks, dukaanMeta, dukaanReality, dukaanVideos, dukaanWeeks,
  packages, services, streetShops, walkInScript,
} from '@/lib/guides/ai-se-paise-dukaan';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';

const DOCK = [
  { id: 'watch', label: 'Reel' },
  { id: 'gali', label: 'Gali' },
  { id: 's1', label: '01' },
  { id: 's2', label: '02' },
  { id: 's3', label: '03' },
  { id: 'calc', label: '₹' },
];

const HERO_LABELS = { s1: 'Product photos', s2: 'Website', s3: 'WhatsApp bot' };

const rupees = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;
const serviceById = Object.fromEntries(services.map((s) => [s.id, s]));

/* ---------------------------------- Hero ----------------------------------- */

function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative z-10 pt-20 md:pt-32 pb-12 md:pb-16 px-5 sm:px-6 overflow-hidden">
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none inset-0">
        <div className="absolute -top-10 right-0 w-[420px] h-[320px] bg-amber-400/[0.10] rounded-full blur-3xl" />
        <div className="absolute top-24 left-0 w-[340px] h-[260px] bg-[hsl(var(--neon-purple)/0.14)] rounded-full blur-3xl" />
        <FloatingShapes3D className="absolute inset-0 w-full h-full" count={8} kinds={['cube', 'prism', 'pyramid']} />
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.25fr_1fr] gap-6 items-center">
        <div className="text-center lg:text-left">
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest text-black" style={{ background: GOLD }}>
              <Sparkles size={11} /> {dukaanMeta.series}
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-widest text-white/60 border border-white/15">{dukaanMeta.episode}</span>
          </motion.div>

          <h1 className="text-[2.7rem] leading-[1.02] sm:text-6xl md:text-7xl font-bold tracking-tight mb-6" style={headingFont}>
            <motion.span
              initial={{ opacity: 0, y: 40, rotateX: -80 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
              style={{ transformPerspective: 800 }}
              className="block"
            >
              <span className="whitespace-nowrap">
                <span className="text-white/45">500 meter</span>
                <motion.span
                  aria-hidden="true"
                  className="inline-block ml-1 text-[0.55em] align-top"
                  animate={reduce ? undefined : { y: [0, -10, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  📍
                </motion.span>
              </span>{' '}
              <span className="text-white">mein</span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40, rotateX: -80, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              style={{ ...goldText, transformPerspective: 800, filter: 'drop-shadow(0 0 28px rgba(245,184,0,0.35))' }}
              className="block pb-1"
            >
              paisa pada hai.
            </motion.span>
          </h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }} className="text-base sm:text-lg text-white/70 max-w-xl mx-auto lg:mx-0 mb-6">
            Kirana, salon, clinic, coaching — sabko customers chahiye.{' '}
            <span className="font-bold" style={goldText}>AI kisi ko nahi aata. Tujhe aata hai.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex items-start gap-3 text-left rounded-2xl border border-white/10 border-l-[3px] border-l-amber-400 bg-white/[0.04] backdrop-blur-sm px-4 py-3 max-w-xl mx-auto lg:mx-0 mb-7"
          >
            <motion.span animate={reduce ? undefined : { scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.6 }} className="text-lg leading-6">🏪</motion.span>
            <p className="text-sm text-white/60 leading-relaxed">
              Aapne reel pe <b className="text-white">“DUKAAN”</b> comment kiya tha — ye rahe woh <b className="text-white">teen cheezein</b> jo tum apne aas-paas ke businesses ko bech sakte ho, poora process aur har ek ke{' '}
              <b className="text-white">tools</b> ke saath.
            </p>
          </motion.div>

          <motion.nav aria-label="Teen service" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.65 }} className="grid grid-cols-3 gap-2 max-w-xl mx-auto lg:mx-0">
            {services.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => { e.preventDefault(); scrollToId(s.id); }}
                className="group flex flex-col items-center lg:items-start gap-0.5 rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark)/0.85)] backdrop-blur-md px-3 py-3 hover:border-amber-400/60 hover:-translate-y-1 active:scale-95 transition-all"
              >
                <span className="text-xl group-hover:scale-125 transition-transform">{s.emoji}</span>
                <span className="font-mono text-[11px] text-amber-300">{s.num}</span>
                <span className="text-[12px] sm:text-sm font-semibold text-white leading-tight">{HERO_LABELS[s.id]}</span>
              </a>
            ))}
          </motion.nav>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 14, delay: 0.25 }}
          className="relative flex flex-col items-center order-first lg:order-none"
        >
          <div aria-hidden="true" className="absolute inset-0 -z-10 pointer-events-none opacity-40 hidden sm:block">
            <Wireframe3D shape="cube" color="245, 184, 0" accent="168, 85, 247" speed={0.6} className="w-full h-full" />
          </div>
          <SpinShape3D shape="cube" color="245, 184, 0" accent="255, 226, 122" className="w-44 h-44 sm:w-64 sm:h-64 lg:w-80 lg:h-80" />
          <span className="mt-1 text-[11px] font-mono uppercase tracking-[0.2em] text-amber-300/80">Teri gali = market</span>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------------------------------- Idea ----------------------------------- */

function Idea() {
  return (
    <section className="relative z-10 py-12 md:py-20 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <FadeUp className="text-center mb-10">
          <p className="text-2xl md:text-4xl font-bold text-white leading-snug max-w-3xl mx-auto" style={headingFont}>
            Har gali mein dukaane hain jinhe <span style={goldText}>customers</span> chahiye — par AI unmein se kisi ko nahi aata. Tujhe aata hai.{' '}
            <span style={goldText}>Tu unke aur AI ke beech ka pul ban.</span>
          </p>
        </FadeUp>
        <ol className="grid sm:grid-cols-3 gap-3 md:gap-5">
          {dukaanIdea.map((c, i) => (
            <motion.li
              key={c.title}
              initial={{ opacity: 0, y: 30, rotateY: -30 }}
              whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
              viewport={{ once: true, margin: '-60px 0px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.15 }}
              style={{ transformPerspective: 900 }}
              className="relative list-none"
            >
              <TiltCard max={10} className="h-full">
                <div className="h-full rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 hover:border-amber-400/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-amber-300">{c.n}</span>
                    <motion.span className="text-3xl" animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}>
                      {c.emoji}
                    </motion.span>
                  </div>
                  <h3 className="text-lg font-bold text-white mt-2 mb-1" style={headingFont}>{c.title}</h3>
                  <p className="text-sm text-white/55">{c.text}</p>
                </div>
              </TiltCard>
              {i < dukaanIdea.length - 1 && (
                <span aria-hidden="true" className="flex sm:hidden justify-center py-1 text-amber-300/70">↓</span>
              )}
              {i < dukaanIdea.length - 1 && (
                <span aria-hidden="true" className="hidden sm:flex absolute -right-[18px] md:-right-[22px] top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full bg-amber-400 text-black text-sm font-bold">→</span>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------ Gali scanner -------------------------------- */

function GaliScanner() {
  const reduce = useReducedMotion();
  const [found, setFound] = useState<number[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const [scanning, setScanning] = useState(false);
  const totalRef = useRef<HTMLDivElement>(null);
  const total = found.reduce((sum, i) => sum + streetShops[i].value, 0);
  const all = found.length === streetShops.length;
  const spring = useSpring(total, { stiffness: 90, damping: 20 });
  useEffect(() => { spring.set(total); }, [total, spring]);
  const totalText = useTransform(spring, (n) => rupees(n));

  const reveal = (i: number) => {
    setActive(i);
    setFound((f) => (f.includes(i) ? f : [...f, i]));
  };

  useEffect(() => {
    if (!scanning) return;
    const next = streetShops.findIndex((_, i) => !found.includes(i));
    if (next === -1) { setScanning(false); return; }
    const id = window.setTimeout(() => {
      setActive(next);
      setFound((f) => (f.includes(next) ? f : [...f, next]));
    }, 380);
    return () => window.clearTimeout(id);
  }, [scanning, found]);

  useEffect(() => {
    if (all) burstFrom(totalRef.current, true);
  }, [all]);

  const reset = () => { setFound([]); setActive(null); setScanning(false); };
  const shop = active === null ? null : streetShops[active];
  const svc = shop ? serviceById[shop.need] : null;

  return (
    <section id="gali" className="relative z-10 py-14 md:py-20 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Mini game" title="Apni gali" accent="scan karo" gold description="Ye tera 500 meter hai. Har dukaan pe tap karo — dekho use kya chahiye aur usme kitna paisa hai." />
        <div className="grid md:grid-cols-[1fr_1fr] gap-6 md:gap-10 items-center">
          <FadeUp>
            <div className="relative mx-auto w-full max-w-[360px] aspect-square">
              <div aria-hidden="true" className="absolute inset-0 rounded-full border border-amber-400/30 bg-[radial-gradient(circle,rgba(245,184,0,0.10),rgba(138,43,255,0.06)_60%,transparent_72%)]" />
              <div aria-hidden="true" className="absolute inset-[18%] rounded-full border border-dashed border-white/10" />
              <div aria-hidden="true" className="absolute inset-[36%] rounded-full border border-dashed border-white/10" />
              {!reduce && (
                <motion.div
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full"
                  style={{ background: 'conic-gradient(from 0deg, rgba(245,184,0,0.28), transparent 70deg)' }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                />
              )}
              <span aria-hidden="true" className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <span className="text-2xl">🏠</span>
                <span className="font-mono text-[9px] uppercase tracking-widest text-white/45">Tu</span>
              </span>
              <span aria-hidden="true" className="absolute right-[6%] bottom-[4%] font-mono text-[10px] text-amber-300/70">500m</span>

              {streetShops.map((s, i) => {
                const on = found.includes(i);
                return (
                  <motion.button
                    key={s.name}
                    type="button"
                    onClick={() => reveal(i)}
                    aria-label={`${s.name}: kya chahiye`}
                    whileTap={{ scale: 0.85 }}
                    animate={on ? { scale: [1, 1.25, 1] } : reduce ? undefined : { y: [0, -3, 0] }}
                    transition={on ? { duration: 0.35 } : { duration: 2, repeat: Infinity, delay: i * 0.2 }}
                    style={{ left: `${s.x}%`, top: `${s.y}%`, x: '-50%', y: '-50%' }}
                    className={`absolute w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-xl border-2 transition-colors ${
                      active === i ? 'border-amber-300 bg-amber-400/25' : on ? 'border-amber-400/70 bg-amber-400/10' : 'border-white/15 bg-[hsl(var(--surface-card-dark))]'
                    }`}
                  >
                    {s.emoji}
                    {on && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[hsl(var(--success))] text-black flex items-center justify-center">
                        <Check size={10} strokeWidth={3} />
                      </span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </FadeUp>

          <FadeUp delay={0.08}>
            <div ref={totalRef} className="rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 md:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/45">Is gali mein kaam</span>
                <span className="font-mono text-xs text-white/45">{found.length}/{streetShops.length} dukaan</span>
              </div>
              <motion.div className="text-4xl sm:text-5xl font-black mt-1 tabular-nums" style={{ ...goldText, ...headingFont }}>{totalText}</motion.div>

              <div className="min-h-[8.5rem] mt-4">
                <AnimatePresence mode="wait">
                  {shop && svc ? (
                    <motion.div
                      key={shop.name}
                      initial={{ opacity: 0, y: 10, rotateX: -20 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      style={{ transformPerspective: 700 }}
                      className="rounded-2xl border border-amber-400/40 bg-amber-400/[0.06] p-4"
                    >
                      <div className="flex items-center gap-2 text-white font-bold" style={headingFont}>
                        <span className="text-2xl">{shop.emoji}</span> {shop.name}
                        <span className="ml-auto font-mono text-sm text-amber-200">+{rupees(shop.value)}</span>
                      </div>
                      <p className="text-sm text-white/65 mt-1.5">{shop.why}</p>
                      <button
                        type="button"
                        onClick={() => scrollToId(svc.id)}
                        className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-semibold text-black px-3 py-1.5 rounded-full"
                        style={{ background: GOLD }}
                      >
                        {svc.emoji} {svc.num} · {svc.short} kaise karein →
                      </button>
                    </motion.div>
                  ) : (
                    <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-white/50 pt-2">
                      👆 Kisi bhi dukaan pe tap karo — ya neeche “poori gali scan karo” dabao.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <AnimatePresence>
                {all && (
                  <motion.p initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mt-4 text-sm text-white/70">
                    🏆 Sirf tere 500 meter mein <b className="text-amber-200">{rupees(total)}</b> ka kaam. Aur ye bas 9 dukaan thi.
                  </motion.p>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap gap-2 mt-5">
                {!all ? (
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setScanning(true)}
                    disabled={scanning}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-black disabled:opacity-60"
                    style={{ background: GOLD }}
                  >
                    <Radar size={15} /> Poori gali scan karo
                  </motion.button>
                ) : (
                  <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-black" style={{ background: GOLD }}>
                    <RotateCcw size={15} /> Dobara khelo
                  </button>
                )}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Demos ---------------------------------- */

function BeforeAfter() {
  const [pos, setPos] = useState(50);
  return (
    <div className="max-w-xl">
      <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 select-none">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#3b2f22,#5b4630_45%,#2c241b)]">
          <span aria-hidden="true" className="absolute left-[8%] top-[10%] text-4xl opacity-50 rotate-12 blur-[1px]">📦</span>
          <span aria-hidden="true" className="absolute right-[10%] top-[14%] text-3xl opacity-50 -rotate-6 blur-[1px]">🥫</span>
          <span aria-hidden="true" className="absolute left-[14%] bottom-[12%] text-3xl opacity-50 blur-[1px]">🧾</span>
          <span aria-hidden="true" className="absolute right-[14%] bottom-[16%] text-4xl opacity-50 rotate-12 blur-[1px]">🛍️</span>
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-7xl sm:text-8xl -rotate-12 brightness-75 blur-[0.5px]">🧴</span>
          <span className="absolute left-3 top-3 px-2 py-1 rounded-md text-[10px] font-mono uppercase tracking-widest bg-black/60 text-white/80">Before · phone</span>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#ffffff,#efe9ff_60%,#dcd3f7)]" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
          <div aria-hidden="true" className="absolute left-1/2 top-[70%] -translate-x-1/2 w-28 h-4 rounded-[50%] bg-black/15 blur-md" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-7xl sm:text-8xl drop-shadow-xl">🧴</span>
          <span className="absolute right-3 top-3 px-2 py-1 rounded-md text-[10px] font-mono uppercase tracking-widest bg-black/80 text-amber-200">After · AI</span>
          <span className="absolute right-4 bottom-4 px-2.5 py-1 rounded-full text-xs font-bold text-black" style={{ background: GOLD }}>₹199</span>
        </div>
        <div aria-hidden="true" className="absolute top-0 bottom-0 w-0.5 bg-amber-300 shadow-[0_0_12px_rgba(245,184,0,0.8)]" style={{ left: `${pos}%` }}>
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-black text-sm font-bold" style={{ background: GOLD }}>⇆</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Before/after compare"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
      <p className="text-xs text-white/40 mt-2">⇆ Khiskao — yahi before/after dukaan-wale ko phone pe dikhana hai.</p>
    </div>
  );
}

function MiniSite() {
  const [stage, setStage] = useState<'idle' | 'building' | 'done'>('idle');
  useEffect(() => {
    if (stage !== 'building') return;
    const id = window.setTimeout(() => setStage('done'), 1600);
    return () => window.clearTimeout(id);
  }, [stage]);

  const blocks = [
    <div key="h" className="rounded-xl p-3 text-black" style={{ background: GOLD }}>
      <div className="font-bold text-base" style={headingFont}>Sharma Salon ✂️</div>
      <div className="flex items-center gap-1 text-[11px]"><Star size={11} fill="currentColor" /> 4.8 · MG Road · Open 10–9</div>
    </div>,
    <div key="b" className="grid grid-cols-3 gap-1.5">
      {[{ i: <Send size={12} />, t: 'WhatsApp' }, { i: <Phone size={12} />, t: 'Call' }, { i: <MapPin size={12} />, t: 'Map' }].map((b) => (
        <span key={b.t} className="flex items-center justify-center gap-1 rounded-lg bg-[hsl(var(--success)/0.15)] text-[hsl(var(--success))] text-[11px] font-semibold py-2">{b.i}{b.t}</span>
      ))}
    </div>,
    <ul key="s" className="rounded-xl bg-white/[0.05] p-3 space-y-1.5 text-[12px] text-white/80">
      {[['Haircut', '₹200'], ['Hair spa', '₹700'], ['Facial', '₹500']].map(([a, b]) => (
        <li key={a} className="flex justify-between"><span>{a}</span><span className="font-mono text-amber-200">{b}</span></li>
      ))}
    </ul>,
    <div key="g" className="grid grid-cols-3 gap-1.5">
      {['💇‍♀️', '💅', '🪞'].map((e) => <span key={e} className="aspect-square rounded-lg bg-white/[0.06] flex items-center justify-center text-xl">{e}</span>)}
    </div>,
  ];

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="w-[230px] shrink-0 rounded-[2rem] border-4 border-white/15 bg-[#0b0b14] p-3 shadow-[0_30px_80px_-30px_rgba(138,43,255,0.6)]">
        <div className="mx-auto mb-2 w-16 h-1.5 rounded-full bg-white/15" />
        <div className="h-[300px] overflow-hidden space-y-2">
          {stage === 'idle' && (
            <div className="h-full flex flex-col items-center justify-center text-center px-3 gap-2">
              <span className="text-3xl grayscale">🔍</span>
              <p className="text-[12px] text-white/50">“salon near me”</p>
              <p className="text-[12px] text-white/35">Sharma Salon · <span className="text-red-300/80">No website</span></p>
            </div>
          )}
          {stage === 'building' && (
            <div className="h-full flex flex-col items-center justify-center gap-3 px-4">
              <motion.span animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="text-2xl">✨</motion.span>
              <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <motion.div className="h-full" style={{ background: GOLD }} initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 1.5, ease: 'easeInOut' }} />
              </div>
              <p className="text-[11px] text-white/50 font-mono">AI website bana raha hai…</p>
            </div>
          )}
          {stage === 'done' && blocks.map((b, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: i * 0.12, type: 'spring', stiffness: 260, damping: 20 }}>
              {b}
            </motion.div>
          ))}
        </div>
      </div>
      <div className="text-center sm:text-left">
        <p className="text-sm text-white/60 max-w-xs mb-4">Google pe dukaan hai, website nahi. Ek tap mein dekho AI kya bana deta hai — ek shaam ka kaam.</p>
        {stage === 'done' ? (
          <button type="button" onClick={() => setStage('idle')} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white border border-white/15 hover:bg-white/[0.06]">
            <RotateCcw size={15} /> Dobara
          </button>
        ) : (
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            disabled={stage === 'building'}
            onClick={() => setStage('building')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-black disabled:opacity-60"
            style={{ background: GOLD }}
          >
            <Sparkles size={15} /> AI se website banao
          </motion.button>
        )}
      </div>
    </div>
  );
}

function ChatDemo() {
  const [msgs, setMsgs] = useState<{ from: 'user' | 'bot'; text: string }[]>([
    { from: 'bot', text: 'Namaste! 🙏 Dr. Mehta Clinic mein swagat hai. Neeche se sawaal chuniye 👇' },
  ]);
  const [typing, setTyping] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (box) box.scrollTo({ top: box.scrollHeight, behavior: 'smooth' });
  }, [msgs, typing]);

  const ask = (i: number) => {
    if (typing) return;
    const { q, a } = botChat[i];
    setMsgs((m) => [...m, { from: 'user', text: q }]);
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: 'bot', text: a }]);
    }, 750);
  };

  return (
    <div className="max-w-md rounded-3xl overflow-hidden border border-white/10 bg-[#0b141a]">
      <div className="flex items-center gap-3 px-4 py-3 bg-[#1f2c34]">
        <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-lg">🩺</span>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-white">Dr. Mehta Clinic</div>
          <div className="text-[11px] text-[hsl(var(--success))]">{typing ? 'typing…' : 'Auto-reply 🤖 · 24×7'}</div>
        </div>
      </div>
      <div ref={boxRef} className="h-[260px] overflow-y-auto px-3 py-3 space-y-2 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.03),transparent_40%)]">
        {msgs.map((m, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className={`max-w-[85%] rounded-2xl px-3 py-2 text-[13px] leading-snug ${m.from === 'user' ? 'ml-auto bg-[#005c4b] text-white rounded-br-md' : 'bg-[#1f2c34] text-white/90 rounded-bl-md'}`}
          >
            {m.text}
          </motion.div>
        ))}
        {typing && (
          <div className="w-14 rounded-2xl rounded-bl-md bg-[#1f2c34] px-3 py-2.5 flex gap-1">
            {[0, 1, 2].map((d) => (
              <motion.span key={d} className="w-1.5 h-1.5 rounded-full bg-white/60" animate={{ y: [0, -4, 0] }} transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.15 }} />
            ))}
          </div>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5 p-3 border-t border-white/[0.06]">
        {botChat.map((c, i) => (
          <motion.button
            key={c.q}
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => ask(i)}
            disabled={typing}
            className="px-3 py-1.5 rounded-full text-[12px] font-medium text-[hsl(var(--success))] border border-[hsl(var(--success)/0.4)] bg-[hsl(var(--success)/0.08)] hover:bg-[hsl(var(--success)/0.16)] disabled:opacity-50"
          >
            {c.q}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------- The rule -------------------------------- */

function TheRule() {
  const reduce = useReducedMotion();
  return (
    <section className="relative z-10 py-16 md:py-28 px-5 sm:px-6 overflow-hidden">
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-[28rem] md:h-[28rem] opacity-25">
        <Wireframe3D shape="knot" color="245, 184, 0" accent="168, 85, 247" speed={0.7} className="w-full h-full" />
      </div>
      <FadeUp className="max-w-3xl mx-auto text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">Sabse bada secret</span>
        <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold text-white mt-4 mb-5 leading-[1.05]" style={headingFont}>
          Maang mat.{' '}
          <motion.span
            className="inline-block"
            style={goldText}
            animate={reduce ? undefined : { rotate: [-4, 4, -4], scale: [1, 1.08, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            Dikha.
          </motion.span>
        </h2>
        <p className="text-base md:text-lg text-white/60 max-w-xl mx-auto">
          “Mujhse kaun kharidega?” — ye mat soch. Unki ek photo <b className="text-white">free mein</b> bana, dukaan pe ja aur bol — “bhaiya, ye dekho.” Unhe AI nahi chahiye,{' '}
          <b className="text-white">customer chahiye.</b> Tu beech ka pul hai.
        </p>
      </FadeUp>
    </section>
  );
}

/* ------------------------------- Walk-in script ------------------------------ */

function WalkInScript() {
  const [step, setStep] = useState(0);
  const fullText = walkInScript.map((l) => `${l.who === 'tu' ? 'Tu' : 'Dukaan-wala'}: ${l.text}`).join('\n\n');
  const doneAll = step >= walkInScript.length - 1;

  return (
    <section id="script" className="relative z-10 py-14 md:py-20 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Dukaan pe jaake" title="Kya" accent="bolna hai?" gold description="Pehli baar sabse mushkil hoti hai. Ye script yaad kar lo — tap karke aage badho." />
        <div className="grid md:grid-cols-[1.4fr_1fr] gap-5">
          <FadeUp>
            <div className="rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5">
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">Script · {step + 1}/{walkInScript.length}</span>
                <CopyButton text={fullText} label="Copy script" />
              </div>
              <ol className="space-y-2.5">
                {walkInScript.slice(0, step + 1).map((l, i) => (
                  <motion.li
                    key={l.title}
                    initial={{ opacity: 0, x: l.who === 'tu' ? -20 : 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                    className={`max-w-[90%] rounded-2xl px-4 py-3 ${l.who === 'tu' ? 'bg-amber-400/[0.08] border border-amber-400/30' : 'ml-auto bg-white/[0.05] border border-white/10'}`}
                  >
                    <div className="font-mono text-[10px] uppercase tracking-widest text-amber-300 mb-0.5">{i + 1}. {l.title} · {l.who === 'tu' ? 'Tu' : 'Dukaan-wala'}</div>
                    <p className="text-sm text-white/85 leading-relaxed">{l.text}</p>
                  </motion.li>
                ))}
              </ol>
              <div className="mt-4">
                {!doneAll ? (
                  <motion.button type="button" whileTap={{ scale: 0.92 }} onClick={() => setStep((s) => s + 1)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-black" style={{ background: GOLD }}>
                    Aage → {walkInScript[step + 1].title}
                  </motion.button>
                ) : (
                  <button type="button" onClick={() => setStep(0)} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white border border-white/15 hover:bg-white/[0.06]">
                    <RotateCcw size={15} /> Shuru se
                  </button>
                )}
              </div>
            </div>
          </FadeUp>
          <FadeUp delay={0.08}>
            <TiltCard max={6} className="h-full">
              <div className="h-full rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45 mb-3">🎒 Saath le jao</h3>
                <ul className="space-y-2.5">
                  {carryList.map((c) => (
                    <li key={c} className="flex items-start gap-2.5 text-sm text-white/80">
                      <span className="mt-0.5 w-5 h-5 shrink-0 rounded-md bg-amber-400/15 text-amber-300 flex items-center justify-center"><Check size={12} strokeWidth={3} /></span>
                      {c}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-white/40 mt-5 leading-relaxed">💡 Dopahar 2–4 baje jao — tab dukaan mein bheed kam hoti hai aur maalik ke paas time hota hai.</p>
              </div>
            </TiltCard>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Packages -------------------------------- */

function Packages() {
  return (
    <section id="packages" className="relative z-10 py-14 md:py-20 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Price list" title="Package" accent="banao" gold description="Dukaan-wale ko options pasand hain. Aisi simple price list le ke jao — example hai, apne hisaab se badlo." />
        <div className="grid md:grid-cols-3 gap-4 md:gap-5 items-stretch">
          {packages.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30, rotateX: 20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: '-60px 0px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.1 }}
              style={{ transformPerspective: 900 }}
              className="h-full"
            >
              <TiltCard max={8} className="h-full">
                <div className={`relative h-full rounded-3xl p-[1.5px] ${p.popular ? '' : 'bg-white/10'}`} style={p.popular ? { background: GOLD } : undefined}>
                  <div className="h-full rounded-[calc(1.5rem-1.5px)] bg-[hsl(var(--surface-card-dark))] p-5 flex flex-col">
                    {p.popular && (
                      <span className="absolute -top-3 left-1/2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-black whitespace-nowrap" style={{ background: GOLD, transform: 'translateX(-50%)' }}>
                        Sabse popular
                      </span>
                    )}
                    <div className="text-3xl">{p.emoji}</div>
                    <h3 className="text-xl font-bold text-white mt-2" style={headingFont}>{p.name}</h3>
                    <div className="mt-2 flex items-baseline gap-2 flex-wrap">
                      <span className="text-3xl font-black" style={{ ...goldText, ...headingFont }}>{p.price}</span>
                      <span className="text-xs text-white/45">{p.per}</span>
                    </div>
                    <ul className="mt-4 space-y-2 flex-1">
                      {p.items.map((it) => (
                        <li key={it} className="flex items-start gap-2 text-sm text-white/75">
                          <Check size={15} className="shrink-0 mt-0.5 text-[hsl(var(--success))]" /> {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- Page ---------------------------------- */

const DEMOS = {
  s1: <BeforeAfter />,
  s2: <MiniSite />,
  s3: <ChatDemo />,
};

export default function AiSePaiseDukaanPage() {
  const siteUrl = useJsonLdSiteUrl();
  const ogImage = siteOgImageUrl(siteUrl);
  const url = `${siteUrl}${AI_SE_PAISE_DUKAAN_PATH}`;
  const title = `${dukaanMeta.title} | AI Simplified`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: dukaanMeta.title,
        description: dukaanMeta.description,
        inLanguage: 'hi-Latn',
        url,
        image: ogImage,
        author: { '@id': `${siteUrl}/#organization` },
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: dukaanFaq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Resources', item: `${siteUrl}/resources` },
          { '@type': 'ListItem', position: 3, name: `${dukaanMeta.series} · Dukaan`, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={dukaanMeta.description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={dukaanMeta.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content={String(siteMeta.ogImageWidth)} />
        <meta property="og:image:height" content={String(siteMeta.ogImageHeight)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={dukaanMeta.description} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <ReadingProgress />
      <Dock items={DOCK} />

      <main className="relative min-h-screen overflow-x-hidden">
        <Hero />
        <VideoShelf videos={dukaanVideos} fullVideo={fullVideo} title="Pehle reel dekho," accent="phir dukaan chuno" description="Yahan se seedha play karo — ya channel pe saare videos dekho." />
        <Idea />
        <GaliScanner />
        {services.map((s, i) => (
          <ChapterSection key={s.id} chapter={s} index={i} storagePrefix="asp3-steps" pitchLabel="Pitch message" demo={DEMOS[s.id]} />
        ))}
        <EarningsCalculator chapters={services} calculators={dukaanCalculators} initialTab="s1" layoutId="asp3-calc-tab" />
        <TheRule />
        <WalkInScript />
        <Packages />
        <FlipCards items={dukaanReality} eyebrow="Sach sach" title="3 cheezein" accent="yaad rakho" description="Shuru karne se pehle ye pakka kar lo — warna waqt waste hoga. Card tap karo." footnote="Kisi business ko AI service dene se pehle unki permission lo." />
        <ChallengePlan weeks={dukaanWeeks} storageKey="asp3-challenge-start" eyebrow="Tumhara plan" title="Ghar se nikal." accent="30 din do." description="Ek service chuno, ek free sample banao, aur kal ek dukaan ko dikhao." />
        <FaqSection items={dukaanFaq} />
        <LinkDirectory groups={dukaanLinks} description="Clients dhoondne, free shuruaat, payment lene aur seekhne ke liye — sab ek jagah." />
        <MoreEpisodes currentPath={AI_SE_PAISE_DUKAAN_PATH} />
        <ClosingCta
          heading={<>Ghar se nikal.<br /><span style={goldText}>500 meter kaafi hai.</span></>}
          text="Ek service chuno, ek free sample banao, aur kal ek dukaan ko dikhao. Naye tarike ke liye follow kar lo."
          sharePath={AI_SE_PAISE_DUKAAN_SHORT_PATH}
          shareTitle={dukaanMeta.title}
          shareText="Tere ghar se 500 meter mein paisa pada hai 🏪 — local dukaanon ko AI bechne ke 3 tarike, pura process 👇"
          disclaimer="Ye guide sirf educational hai, income ki guarantee nahi. Tools aur rates badalte rehte hain — khud verify karo. Kisi business ko AI service dene se pehle unki permission lo."
        />
      </main>
    </>
  );
}
