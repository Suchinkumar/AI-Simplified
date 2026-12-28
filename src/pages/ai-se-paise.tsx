import { useEffect, useRef, useState } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import {
  AnimatePresence, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useTransform,
} from 'motion/react';
import { ArrowDown, ExternalLink, Sparkles } from 'lucide-react';
import FadeUp from '@/components/FadeUp';
import FloatingShapes3D from '@/components/three-d/FloatingShapes3D';
import TiltCard from '@/components/three-d/TiltCard';
import Wireframe3D from '@/components/three-d/Wireframe3D';
import {
  ChallengePlan, ClosingCta, Dock, FlipCards, Highlighted, MoreEpisodes, ReadingProgress, SectionHeading, StepChecklist, VideoShelf,
} from '@/components/ai-se-paise/kit';
import { GOLD, burstFrom, goldText, scrollToId } from '@/components/ai-se-paise/style';
import {
  AI_SE_PAISE_PATH, AI_SE_PAISE_SHORT_PATH, affiliateFlow, aiSePaiseMeta, fullVideo, methods,
  pickerOptions, realityChecks, rules, videos, weeks, type Method, type MethodId,
} from '@/lib/guides/ai-se-paise';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';

const DOCK = [
  { id: 'watch', label: 'Reel' },
  { id: 'm1', label: '01' },
  { id: 'm2', label: '02' },
  { id: 'm3', label: '03' },
  { id: 'plan', label: '30 din' },
];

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
  const flip = index % 2 === 1;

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
            <StepChecklist steps={method.steps} storageKey={`asp-steps-${method.id}`} />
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
      <Dock items={DOCK} />

      <main className="relative min-h-screen overflow-x-hidden">
        <Hero />
        <VideoShelf videos={videos} fullVideo={fullVideo} title="Pehle reel dekho," accent="phir process" description="Yahan se seedha play karo — ya channel pe saare videos dekho." />
        <Rules />
        <Picker />
        {methods.map((m, i) => (
          <MethodSection key={m.id} method={m} index={i} />
        ))}
        <FlipCards items={realityChecks} eyebrow="Sach sach" title="3 cheezein" accent="yaad rakho" description="Shuru karne se pehle ye teen baatein pakki kar lo. Card tap karo." footnote="Koi joining fee, registration charge ya OTP maange — to bhaago." />
        <ChallengePlan weeks={weeks} storageKey="asp-challenge-start" eyebrow="Tumhara plan" title="Ek chuno." accent="30 din do." description="30 din baad tumhare paas skill, portfolio aur shayad pehli kamai hogi." />
        <MoreEpisodes currentPath={AI_SE_PAISE_PATH} />
        <ClosingCta
          heading={<>Ye tha pura process.<br /><span style={goldText}>Ab teri baari.</span></>}
          text="Kaam aaya? Part 3 ke liye follow kar lo — har episode mein AI se kamai ka ek naya, real tarika."
          sharePath={AI_SE_PAISE_SHORT_PATH}
          shareTitle={aiSePaiseMeta.title}
          shareText="AI se kamai ke 3 real tarike — pura process 👇"
          disclaimer="Ye guide sirf educational hai, financial advice nahi. Platforms aur rates badalte rehte hain — join karne se pehle khud verify karo."
        />
      </main>
    </>
  );
}
