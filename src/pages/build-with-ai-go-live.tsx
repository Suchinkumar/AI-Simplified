import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft, ArrowRight, Check, ExternalLink, Instagram, Play, Plus, RotateCcw, Rocket, Server, Share2, ShieldCheck, Globe, Wrench, X, Youtube,
} from 'lucide-react';
import CopyButton from '@/components/CopyButton';
import FadeUp from '@/components/FadeUp';
import FloatingShapes3D from '@/components/three-d/FloatingShapes3D';
import SpinShape3D from '@/components/three-d/SpinShape3D';
import TiltCard from '@/components/three-d/TiltCard';
import WaveGrid3D from '@/components/three-d/WaveGrid3D';
import Wireframe3D from '@/components/three-d/Wireframe3D';
import { Dock, ReadingProgress, VideoTile } from '@/components/ai-se-paise/kit';
import { burstFrom, headingFont, scrollToId, useStored } from '@/components/ai-se-paise/style';
import { INSTAGRAM_URL, YOUTUBE_URL, episodes } from '@/lib/guides/ai-se-paise';
import {
  BUILD_GO_LIVE_PATH, BUILD_SHORT_PATH, bugs, buildFaq, buildIdea, buildLinks, buildMeta, buildSteps, buildVideos, envExampleSnippet, gitignoreSnippet,
  goLiveChecklist, keySort, leakSteps, liveParts, securityRules, stacks, uriGame, type Bug, type BugId,
} from '@/lib/guides/build-with-ai';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';

const CYAN = 'linear-gradient(135deg, #A5F3FC 0%, #22D3EE 45%, #3B82F6 100%)';
const cyanText: CSSProperties = { background: CYAN, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' };
const CYAN_RGB = '34, 211, 238';

const DOCK = [
  { id: 'watch', label: 'Reels' },
  { id: 'build', label: 'Build' },
  { id: 'bugs', label: 'Bugs' },
  { id: 'security', label: '🔒' },
  { id: 'checklist', label: '✓ List' },
];

/* --------------------------------- Helpers --------------------------------- */

/** Renders **bold** and `code` spans. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
        if (part.startsWith('**')) return <b key={i} className="font-semibold text-cyan-200">{part.slice(2, -2)}</b>;
        if (part.startsWith('`')) return <code key={i} className="px-1.5 py-0.5 rounded-md bg-cyan-400/10 border border-cyan-400/20 font-mono text-[0.86em] text-cyan-200 [overflow-wrap:anywhere]">{part.slice(1, -1)}</code>;
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

function Heading({ eyebrow, title, accent, description }: { eyebrow: string; title: string; accent: string; description?: string }) {
  return (
    <FadeUp className="text-center mb-10 md:mb-14">
      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">{eyebrow}</span>
      <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-3" style={headingFont}>
        {title} <span style={cyanText}>{accent}</span>
      </h2>
      {description && <p className="text-white/55 max-w-2xl mx-auto">{description}</p>}
    </FadeUp>
  );
}

function CodeBlock({ label, code }: { label: string; code: string }) {
  return (
    <div className="min-w-0 rounded-2xl border border-cyan-400/25 bg-[#060b16] overflow-hidden">
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-white/[0.06] bg-white/[0.02]">
        <span className="flex items-center gap-2 min-w-0">
          <span aria-hidden="true" className="flex gap-1 shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-300/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
          </span>
          <span className="font-mono text-[11px] text-white/45 truncate">{label}</span>
        </span>
        <CopyButton text={code} label="Copy" />
      </div>
      <pre className="px-4 py-3 overflow-x-auto text-[12.5px] leading-relaxed font-mono text-cyan-100/90 [scrollbar-width:thin]"><code>{code}</code></pre>
    </div>
  );
}

/* ---------------------------------- Hero ----------------------------------- */

function Hero() {
  const reduce = useReducedMotion();
  const jump = [
    { id: 'build', icon: '8', label: 'Build steps' },
    { id: 'bugs', icon: '4', label: 'What broke' },
    { id: 'security', icon: '🔒', label: 'Security' },
    { id: 'checklist', icon: '✓', label: 'Checklist' },
  ];
  return (
    <section className="relative z-10 pt-20 md:pt-32 pb-12 md:pb-16 px-5 sm:px-6 overflow-hidden">
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none inset-0">
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgba(34,211,238,1)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,1)_1px,transparent_1px)] [background-size:36px_36px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="absolute -top-10 right-0 w-[420px] h-[320px] bg-cyan-400/[0.10] rounded-full blur-3xl" />
        <div className="absolute top-24 left-0 w-[340px] h-[260px] bg-[hsl(var(--neon-purple)/0.14)] rounded-full blur-3xl" />
        <FloatingShapes3D className="absolute inset-0 w-full h-full" count={8} kinds={['cube', 'octa', 'prism']} />
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.25fr_1fr] gap-6 items-center">
        <div className="text-center lg:text-left">
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest text-black" style={{ background: CYAN }}>
              <Wrench size={11} /> {buildMeta.series}
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-widest text-white/60 border border-white/15">{buildMeta.reel}</span>
          </motion.div>

          <h1 className="text-[2.5rem] leading-[1.04] sm:text-6xl md:text-7xl font-bold tracking-tight mb-6" style={headingFont}>
            <motion.span
              initial={{ opacity: 0, y: 40, rotateX: -80 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
              style={{ transformPerspective: 800 }}
              className="block"
            >
              <span className="text-white">Built in </span>
              <span className="whitespace-nowrap" style={cyanText}>10 minutes.</span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40, rotateX: -80 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              style={{ transformPerspective: 800 }}
              className="block text-white/80"
            >
              Went live —{' '}
              <motion.span
                className="inline-block text-red-400"
                style={{ textShadow: '0 0 30px rgba(248,113,113,0.45)' }}
                animate={reduce ? undefined : { x: [0, -3, 3, -2, 0], rotate: [0, -1.5, 1.5, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 2.2 }}
              >
                4 things broke. 💥
              </motion.span>
            </motion.span>
          </h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }} className="text-base sm:text-lg text-white/70 max-w-xl mx-auto lg:mx-0 mb-6">
            AI built the whole website with zero code — and it takes real payments. But 4 things broke before launch, and one{' '}
            <span className="font-bold" style={cyanText}>security catch</span> was saved right before the push.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex items-start gap-3 text-left rounded-2xl border border-white/10 border-l-[3px] border-l-cyan-400 bg-white/[0.04] backdrop-blur-sm px-4 py-3 max-w-xl mx-auto lg:mx-0 mb-7"
          >
            <motion.span animate={reduce ? undefined : { rotate: [0, -25, 0] }} transition={{ repeat: Infinity, duration: 1.4 }} className="text-lg leading-6">🛠️</motion.span>
            <p className="text-sm text-white/60 leading-relaxed">
              You commented <b className="text-white">“website”</b> or <b className="text-white">“build”</b> on the reel — here is everything: <b className="text-white">how the site was built</b> step by step, then the full{' '}
              <b className="text-white">go-live + security checklist</b> with every fix and the <Rich text="`.env`" /> rules you must know.
            </p>
          </motion.div>

          <motion.nav aria-label="Sections" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.65 }} className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-w-xl mx-auto lg:mx-0">
            {jump.map((j) => (
              <a
                key={j.id}
                href={`#${j.id}`}
                onClick={(e) => { e.preventDefault(); scrollToId(j.id); }}
                className="group flex flex-col items-center lg:items-start gap-0.5 rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark)/0.85)] backdrop-blur-md px-3 py-3 hover:border-cyan-400/60 hover:-translate-y-1 active:scale-95 transition-all"
              >
                <span className="font-mono text-lg font-bold text-cyan-300 group-hover:scale-125 transition-transform">{j.icon}</span>
                <span className="text-[12px] sm:text-sm font-semibold text-white leading-tight">{j.label}</span>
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
            <Wireframe3D shape="icosahedron" color={CYAN_RGB} accent="168, 85, 247" speed={0.6} className="w-full h-full" />
          </div>
          <SpinShape3D shape="icosa" color={CYAN_RGB} accent="168, 85, 247" className="w-44 h-44 sm:w-64 sm:h-64 lg:w-80 lg:h-80" />
          <span className="mt-1 text-[11px] font-mono uppercase tracking-[0.2em] text-cyan-300/80">build → break → fix → ship</span>
        </motion.div>
      </div>
    </section>
  );
}

/* --------------------------------- Videos ---------------------------------- */

function Watch() {
  return (
    <section id="watch" className="relative z-10 py-14 md:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <Heading eyebrow="On YouTube" title="Watch the reels," accent="then build yours" description="Play them right here — Reel 1 builds the site, Reel 2 takes it live." />
      </div>
      <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-5 sm:px-6 pb-4 md:grid md:grid-cols-3 md:overflow-visible md:max-w-4xl md:mx-auto [scrollbar-width:none]">
        {buildVideos.map((v, i) => (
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
              <VideoTile video={v} accent={CYAN} />
            </TiltCard>
          </motion.div>
        ))}
      </div>
      <div className="flex justify-center mt-6 px-5">
        <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 text-white text-sm font-semibold hover:bg-red-500 hover:scale-105 active:scale-95 transition-all">
          <Youtube size={17} /> All videos on YouTube
        </a>
      </div>
    </section>
  );
}

/* ----------------------------- Reel 1 pipeline ----------------------------- */

function BuildPipeline() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const soldRef = useRef<HTMLDivElement>(null);
  const last = buildSteps.length - 1;
  const cur = buildSteps[step];

  useEffect(() => {
    if (!playing) return;
    if (step >= last) { setPlaying(false); return; }
    const id = window.setTimeout(() => setStep((s) => s + 1), 1700);
    return () => window.clearTimeout(id);
  }, [playing, step, last]);

  useEffect(() => {
    if (step === last) burstFrom(soldRef.current, true);
  }, [step, last]);

  const play = () => { setStep(0); setPlaying(true); };

  return (
    <section id="build" className="relative z-10 py-14 md:py-24 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <Heading eyebrow="Reel 1 · How it was built" title="From one idea to a" accent="live business" description="I built a website that takes real payments — without writing a single line of code. Here is every step, and the tool that did it." />

        <FadeUp>
          <div className="rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-4 sm:p-6">
            <div className="relative">
              <div aria-hidden="true" className="absolute left-[6%] right-[6%] top-1/2 h-0.5 -translate-y-1/2 bg-white/10 rounded-full" />
              <motion.div
                aria-hidden="true"
                className="absolute left-[6%] top-1/2 h-0.5 -translate-y-1/2 rounded-full"
                style={{ background: CYAN }}
                animate={{ width: `${(step / last) * 88}%` }}
                transition={{ type: 'spring', stiffness: 140, damping: 22 }}
              />
              <ol className="relative grid grid-cols-8 gap-1 sm:gap-2">
                {buildSteps.map((b, i) => {
                  const done = i < step;
                  const on = i === step;
                  return (
                    <li key={b.n} className="flex justify-center">
                      <motion.button
                        type="button"
                        onClick={() => { setPlaying(false); setStep(i); }}
                        aria-label={`Step ${b.n}: ${b.tool}`}
                        aria-current={on ? 'step' : undefined}
                        whileTap={{ scale: 0.85 }}
                        animate={on && !reduce ? { scale: [1, 1.15, 1] } : { scale: 1 }}
                        transition={{ duration: 0.4 }}
                        className={`w-9 h-9 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-base sm:text-xl border-2 transition-colors ${
                          on ? 'border-cyan-300 bg-cyan-400/20 shadow-[0_0_20px_rgba(34,211,238,0.5)]' : done ? 'border-cyan-400/60 bg-[#0b1322]' : 'border-white/15 bg-[#0b1322]'
                        }`}
                      >
                        {b.emoji}
                      </motion.button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={cur.n}
                initial={{ opacity: 0, y: 14, rotateX: -20 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                style={{ transformPerspective: 900 }}
                className="mt-6 grid sm:grid-cols-[auto_1fr] gap-4 sm:gap-6 items-start"
              >
                <div className="flex sm:flex-col items-center gap-3 sm:gap-1">
                  <span className="text-5xl sm:text-6xl">{cur.emoji}</span>
                  <span className="font-mono text-xs text-cyan-300">STEP {cur.n}/{String(buildSteps.length).padStart(2, '0')}</span>
                </div>
                <div className="min-w-0">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-widest text-black" style={{ background: CYAN }}>{cur.tool}</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mt-2" style={headingFont}>{cur.title}</h3>
                  <p className="text-[15px] text-white/70 leading-relaxed mt-2">{cur.text}</p>
                  <p className="text-sm text-white/55 mt-3 flex items-start gap-2"><span>💡</span><span>{cur.tip}</span></p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    <a href={cur.link.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[12px] font-semibold text-cyan-200 border border-cyan-400/30 bg-cyan-400/[0.06] hover:border-cyan-300 transition-colors">
                      {cur.link.label} <ExternalLink size={11} />
                    </a>
                    {cur.internal && (
                      <Link to={cur.internal.url} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[12px] font-semibold text-black" style={{ background: CYAN }}>
                        {cur.internal.label} <ArrowRight size={12} />
                      </Link>
                    )}
                    {cur.jump && (
                      <button type="button" onClick={() => scrollToId(cur.jump as string)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[12px] font-semibold text-red-200 border border-red-400/30 bg-red-500/[0.06] hover:border-red-300 transition-colors">
                        What broke here at launch <ArrowRight size={12} />
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div ref={soldRef}>
              <AnimatePresence>
                {step === last && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="mt-6 rounded-2xl border border-emerald-400/40 bg-emerald-400/[0.07] px-4 py-3 text-center">
                    <div className="text-lg font-bold text-white" style={headingFont}>💰 ₹1,999 — sold. One idea became a live business.</div>
                    <p className="text-sm text-white/60 mt-0.5">Without learning to code. Next: the 4 things that broke when it went live 👇</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              <button
                type="button"
                onClick={() => { setPlaying(false); setStep((s) => Math.max(0, s - 1)); }}
                disabled={step === 0}
                className="px-4 py-2.5 rounded-full text-sm font-semibold text-white border border-white/15 hover:bg-white/[0.06] disabled:opacity-40"
              >
                Back
              </button>
              {step < last ? (
                <motion.button type="button" whileTap={{ scale: 0.92 }} onClick={() => { setPlaying(false); setStep((s) => s + 1); }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-black" style={{ background: CYAN }}>
                  Next: {buildSteps[step + 1].tool} <ArrowRight size={15} />
                </motion.button>
              ) : (
                <motion.button type="button" whileTap={{ scale: 0.92 }} onClick={() => scrollToId('live')} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-black" style={{ background: CYAN }}>
                  See what broke <ArrowRight size={15} />
                </motion.button>
              )}
              <button type="button" onClick={play} disabled={playing} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold text-white border border-white/15 hover:bg-white/[0.06] disabled:opacity-50">
                <Play size={13} fill="currentColor" /> {playing ? 'Playing…' : 'Play all steps'}
              </button>
            </div>
          </div>
        </FadeUp>

        <FadeUp className="mt-5">
          <div className="flex flex-wrap justify-center gap-2">
            {['Airo', 'Cursor', 'Google OAuth', 'Supabase', 'Railway', 'GoDaddy', 'Razorpay'].map((t) => (
              <span key={t} className="px-3 py-1.5 rounded-full text-[12px] font-mono text-cyan-100/80 border border-cyan-400/20 bg-cyan-400/[0.04]">{t}</span>
            ))}
          </div>
        </FadeUp>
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
            <span style={cyanText}>Building</span> a website is now a 10-minute job. <span style={cyanText}>Taking it live safely</span> — that is the real game.
          </p>
        </FadeUp>
        <ol className="grid sm:grid-cols-3 gap-3 md:gap-5">
          {buildIdea.map((c, i) => (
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
                <div className="h-full rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 hover:border-cyan-400/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-cyan-300">{c.n}</span>
                    <motion.span className="text-3xl" animate={{ y: [0, -6, 0] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}>{c.emoji}</motion.span>
                  </div>
                  <h3 className="text-lg font-bold text-white mt-2 mb-1" style={headingFont}>{c.title}</h3>
                  <p className="text-sm text-white/55">{c.text}</p>
                </div>
              </TiltCard>
              {i < buildIdea.length - 1 && <span aria-hidden="true" className="flex sm:hidden justify-center py-1 text-cyan-300/70">↓</span>}
              {i < buildIdea.length - 1 && (
                <span aria-hidden="true" className="hidden sm:flex absolute -right-[18px] md:-right-[22px] top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full bg-cyan-400 text-black text-sm font-bold">→</span>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------ Local vs Live ------------------------------ */

function LocalVsLive() {
  const [live, setLive] = useState(false);
  return (
    <section id="live" className="relative z-10 py-14 md:py-20 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <Heading eyebrow="Try it" title="Local vs" accent="Live" description="Flip the switch and watch the same site break the moment it goes live. Tap anything broken to jump straight to its fix." />
        <FadeUp>
          <div className="rounded-3xl border border-white/10 bg-[#070b15] overflow-hidden shadow-[0_30px_80px_-40px_rgba(34,211,238,0.5)]">
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/[0.06] bg-white/[0.03]">
              <span aria-hidden="true" className="flex gap-1.5 shrink-0">
                <span className="w-3 h-3 rounded-full bg-red-400/70" />
                <span className="w-3 h-3 rounded-full bg-amber-300/70" />
                <span className="w-3 h-3 rounded-full bg-emerald-400/70" />
              </span>
              <div className="flex-1 min-w-0 rounded-full bg-black/40 border border-white/10 px-3 py-1.5 font-mono text-[12px] truncate">
                <AnimatePresence mode="wait">
                  <motion.span key={String(live)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className={`inline-block ${live ? 'text-cyan-200' : 'text-white/60'}`}>
                    {live ? '🔒 https://yourdomain.com' : 'http://localhost:3000'}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <div className="p-4 sm:p-6">
              <div role="radiogroup" aria-label="Environment" className="grid grid-cols-2 gap-1 p-1 rounded-full bg-white/[0.04] border border-white/10 max-w-xs mx-auto mb-6">
                {[{ v: false, t: '💻 Local' }, { v: true, t: '🌍 Live' }].map((o) => {
                  const on = live === o.v;
                  return (
                    <button key={o.t} type="button" role="radio" aria-checked={on} onClick={() => setLive(o.v)} className={`relative py-2 rounded-full text-sm font-semibold transition-colors ${on ? 'text-black' : 'text-white/60 hover:text-white'}`}>
                      {on && <motion.span layoutId="bwa-env" className="absolute inset-0 rounded-full" style={{ background: o.v ? 'linear-gradient(135deg,#fca5a5,#ef4444)' : CYAN }} transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                      <span className="relative">{o.t}</span>
                    </button>
                  );
                })}
              </div>

              <ul className="grid sm:grid-cols-2 gap-3">
                {liveParts.map((p, i) => (
                  <li key={p.label}>
                    <motion.button
                      type="button"
                      disabled={!live}
                      onClick={() => scrollToId(p.bug)}
                      animate={live ? { x: [0, -4, 4, -2, 0] } : { x: 0 }}
                      transition={{ duration: 0.4, delay: live ? i * 0.12 : 0 }}
                      className={`w-full text-left flex items-center gap-3 rounded-2xl border px-4 py-3 transition-colors ${
                        live ? 'border-red-400/40 bg-red-500/[0.07] hover:border-red-400 cursor-pointer' : 'border-emerald-400/25 bg-emerald-400/[0.05] cursor-default'
                      }`}
                    >
                      <span className="text-2xl">{p.icon}</span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-sm font-semibold text-white">{p.label}</span>
                        <AnimatePresence mode="wait">
                          <motion.span
                            key={String(live)}
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ delay: live ? i * 0.12 : 0 }}
                            className={`block font-mono text-[12px] truncate ${live ? 'text-red-300' : 'text-emerald-300'}`}
                          >
                            {live ? `✕ ${p.live}` : p.local}
                          </motion.span>
                        </AnimatePresence>
                      </span>
                      {live && <ArrowRight size={16} className="text-red-300/70 shrink-0" />}
                    </motion.button>
                  </li>
                ))}
              </ul>
              <p className="text-center text-xs text-white/40 mt-5">
                {live ? '👆 Tap anything broken — the fix is below.' : 'Everything is green on localhost… now tap “🌍 Live”.'}
              </p>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ---------------------------------- Bugs ----------------------------------- */

function BugCard({ bug, fixed, onToggle }: { bug: Bug; fixed: boolean; onToggle: (el: HTMLElement | null) => void }) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const catchy = bug.badge === 'CATCH';
  return (
    <article id={bug.id} className="scroll-mt-24">
      <div className={`rounded-3xl border transition-colors ${fixed ? 'border-emerald-400/40' : catchy ? 'border-amber-300/30' : 'border-red-400/25'} bg-[hsl(var(--surface-card-dark))] p-5 md:p-7`}>
        <div className="flex items-start gap-4">
          <motion.span
            initial={{ opacity: 0, rotateY: -60 }}
            whileInView={{ opacity: 1, rotateY: 0 }}
            viewport={{ once: true, margin: '-60px 0px' }}
            transition={{ duration: 0.7 }}
            style={{ transformPerspective: 700, WebkitTextStroke: '1.5px #22D3EE', ...headingFont }}
            className="text-6xl md:text-7xl font-black italic leading-[0.8] text-transparent select-none shrink-0"
          >
            {bug.num}
          </motion.span>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-xl md:text-2xl font-bold text-white" style={headingFont}>{bug.title} <span className="inline-block">{bug.emoji}</span></h3>
              <AnimatePresence mode="wait">
                <motion.span
                  key={String(fixed)}
                  initial={{ scale: 0.4, rotate: -20, opacity: 0 }}
                  animate={{ scale: 1, rotate: fixed ? 0 : -4, opacity: 1 }}
                  exit={{ scale: 0.4, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 16 }}
                  className={`px-2.5 py-0.5 rounded-md font-mono text-[11px] font-bold tracking-widest border-2 ${
                    fixed ? 'text-emerald-300 border-emerald-400/70' : catchy ? 'text-amber-200 border-amber-300/70' : 'text-red-300 border-red-400/70'
                  }`}
                >
                  {fixed ? 'FIXED ✓' : bug.badge}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="mt-2 inline-flex max-w-full items-center gap-2 rounded-lg bg-red-500/[0.08] border border-red-400/20 px-2.5 py-1 font-mono text-[12px] text-red-300">
              <X size={12} className="shrink-0" /> <span className="break-all">{bug.error}</span>
            </div>
          </div>
        </div>

        <p className="text-[15px] text-white/70 leading-relaxed mt-4"><Rich text={bug.why} /></p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-5">
          <div className="min-w-0 rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300 mb-2">Fix</div>
            <ul className="space-y-2">
              {bug.fixes.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-white/80 leading-relaxed">
                  <Check size={15} className="shrink-0 mt-0.5 text-cyan-300" />
                  <span><Rich text={f} /></span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 mt-4">
              {bug.links.map((l) => (
                <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[12px] font-semibold text-cyan-200 border border-cyan-400/30 bg-cyan-400/[0.06] hover:border-cyan-300 transition-colors">
                  {l.label} <ExternalLink size={10} />
                </a>
              ))}
            </div>
          </div>
          <CodeBlock label={bug.snippet.label} code={bug.snippet.code} />
        </div>

        <motion.button
          ref={btnRef}
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => onToggle(btnRef.current)}
          aria-pressed={fixed}
          className={`mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold transition-colors ${fixed ? 'text-emerald-200 border border-emerald-400/50 bg-emerald-400/10' : 'text-black'}`}
          style={fixed ? undefined : { background: CYAN }}
        >
          {fixed ? <><Check size={15} /> Fixed</> : <><Wrench size={15} /> I fixed this</>}
        </motion.button>
      </div>
    </article>
  );
}

function Bugs() {
  const [fixed, setFixed] = useStored<BugId[]>('bwa-fixed', []);
  const count = fixed.length;
  const toggle = (id: BugId, el: HTMLElement | null) => {
    const on = fixed.includes(id);
    const next = on ? fixed.filter((f) => f !== id) : [...fixed, id];
    setFixed(next);
    if (!on) burstFrom(el, next.length === bugs.length);
  };

  return (
    <section id="bugs" className="relative z-10 py-14 md:py-24 px-5 sm:px-6 scroll-mt-16">
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none top-20 right-[-6rem] w-72 h-72 opacity-25">
        <Wireframe3D shape="cube" color={CYAN_RGB} accent="168, 85, 247" speed={0.8} className="w-full h-full" />
      </div>
      <div className="max-w-5xl mx-auto">
        <Heading eyebrow="At launch" title="4 things" accent="that broke" description="AI caught and fixed every one of these itself — but you should know why each happens, so you can fix it yourself next time." />
        <FadeUp>
          <div className="sticky top-16 z-20 mx-auto mb-6 max-w-sm rounded-full border border-white/10 bg-[hsl(var(--surface-card-dark)/0.9)] backdrop-blur-md px-4 py-2 flex items-center gap-3">
            <span className="font-mono text-xs text-white/50 shrink-0">Fixed</span>
            <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
              <motion.div className="h-full rounded-full" animate={{ width: `${(count / bugs.length) * 100}%` }} transition={{ type: 'spring', stiffness: 160, damping: 22 }} style={{ background: count === bugs.length ? 'hsl(var(--success))' : CYAN }} />
            </div>
            <span className="font-mono text-sm font-bold text-white shrink-0">{count}/{bugs.length}</span>
          </div>
        </FadeUp>
        <div className="space-y-5">
          {bugs.map((b) => (
            <FadeUp key={b.id}>
              <BugCard bug={b} fixed={fixed.includes(b.id)} onToggle={(el) => toggle(b.id, el)} />
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ URI mini game ------------------------------ */

function UriGame() {
  const [pick, setPick] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const chosen = pick === null ? null : uriGame.options[pick];

  const choose = (i: number) => {
    setPick(i);
    if (uriGame.options[i].ok) burstFrom(ref.current);
  };

  return (
    <section id="uri" className="relative z-10 py-12 md:py-16 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-3xl mx-auto">
        <Heading eyebrow="Mini game" title="Spot the" accent="mismatch" description="This URI is registered in Google. Login only works on a URL that matches it exactly — which one is it?" />
        <FadeUp>
          <div ref={ref} className="rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 md:p-6">
            <div className="rounded-xl border border-cyan-400/30 bg-cyan-400/[0.05] px-4 py-3 mb-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300 mb-1">Registered in Google</div>
              <div className="font-mono text-[13px] sm:text-sm text-white break-all">{uriGame.registered}</div>
            </div>
            <ul className="space-y-2">
              {uriGame.options.map((o, i) => {
                const on = pick === i;
                const tone = on ? (o.ok ? 'border-emerald-400 bg-emerald-400/10' : 'border-red-400 bg-red-500/10') : 'border-white/10 hover:border-cyan-400/50 bg-white/[0.02]';
                return (
                  <li key={o.uri}>
                    <motion.button
                      type="button"
                      onClick={() => choose(i)}
                      whileTap={{ scale: 0.97 }}
                      animate={on && !o.ok ? { x: [0, -6, 6, -3, 0] } : { x: 0 }}
                      className={`w-full flex items-center gap-3 text-left rounded-xl border px-3 py-2.5 transition-colors ${tone}`}
                    >
                      <span className={`w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-[11px] font-bold ${on ? (o.ok ? 'bg-emerald-400 text-black' : 'bg-red-400 text-black') : 'bg-white/[0.06] text-white/50'}`}>
                        {on ? (o.ok ? <Check size={13} strokeWidth={3} /> : <X size={13} strokeWidth={3} />) : String.fromCharCode(65 + i)}
                      </span>
                      <span className="font-mono text-[12px] sm:text-[13px] text-white/85 break-all">{o.uri}</span>
                    </motion.button>
                  </li>
                );
              })}
            </ul>
            <div className="min-h-[3rem] mt-4">
              <AnimatePresence mode="wait">
                {chosen && (
                  <motion.p key={pick} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`text-sm ${chosen.ok ? 'text-emerald-300' : 'text-red-300'}`}>
                    {chosen.ok ? '🎉 ' : '❌ '}{chosen.why}{!chosen.ok && ' Try again.'}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* -------------------------------- Security --------------------------------- */

const RULE_STYLE = {
  no: { icon: <X size={16} strokeWidth={3} />, cls: 'bg-red-400/15 text-red-300 border-red-400/40' },
  yes: { icon: <Check size={16} strokeWidth={3} />, cls: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/40' },
  rotate: { icon: <RotateCcw size={15} strokeWidth={2.5} />, cls: 'bg-amber-300/15 text-amber-200 border-amber-300/40' },
};

function KeySorter() {
  const [answers, setAnswers] = useState<Record<string, 'browser' | 'server'>>({});
  const [idx, setIdx] = useState(0);
  const doneRef = useRef<HTMLDivElement>(null);
  const done = idx >= keySort.length;
  const current = keySort[Math.min(idx, keySort.length - 1)];
  const answered = answers[current.name];
  const score = keySort.filter((k) => answers[k.name] === k.side).length;

  useEffect(() => {
    if (done && score >= keySort.length - 1) burstFrom(doneRef.current, true);
  }, [done, score]);

  const answer = (side: 'browser' | 'server') => {
    if (answered) return;
    setAnswers((a) => ({ ...a, [current.name]: side }));
  };
  const reset = () => { setAnswers({}); setIdx(0); };

  return (
    <div ref={doneRef} className="rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 md:p-6 h-full flex flex-col">
      <div className="flex items-center justify-between gap-3 mb-4">
        <h3 className="text-lg font-bold text-white" style={headingFont}>🎮 Browser or server?</h3>
        <span className="font-mono text-xs text-white/45">{Math.min(idx + 1, keySort.length)}/{keySort.length} · ✓{score}</span>
      </div>
      {!done ? (
        <>
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, rotateX: -40, y: 10 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              style={{ transformPerspective: 700 }}
              className="rounded-xl border border-cyan-400/30 bg-[#060b16] px-4 py-5 text-center"
            >
              <code className="font-mono text-[13px] sm:text-[15px] font-bold text-cyan-200 break-all">{current.name}</code>
            </motion.div>
          </AnimatePresence>
          <div className="grid grid-cols-2 gap-2 mt-4">
            {(['browser', 'server'] as const).map((side) => {
              const picked = answered === side;
              const right = current.side === side;
              const tone = answered ? (right ? 'border-emerald-400 bg-emerald-400/10 text-emerald-200' : picked ? 'border-red-400 bg-red-500/10 text-red-200' : 'border-white/10 text-white/40') : 'border-white/15 text-white hover:border-cyan-400/60';
              return (
                <motion.button key={side} type="button" whileTap={{ scale: 0.94 }} onClick={() => answer(side)} disabled={!!answered} className={`flex items-center justify-center gap-2 rounded-xl border py-3 text-sm font-semibold transition-colors ${tone}`}>
                  {side === 'browser' ? <Globe size={16} /> : <Server size={16} />} {side === 'browser' ? 'Browser (public)' : 'Server (secret)'}
                </motion.button>
              );
            })}
          </div>
          <div className="min-h-[4.5rem] mt-3">
            <AnimatePresence>
              {answered && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between gap-3">
                  <p className={`text-sm ${answered === current.side ? 'text-emerald-300' : 'text-red-300'}`}>{answered === current.side ? '✅ Correct! ' : '❌ Wrong. '}<span className="text-white/65">{current.why}</span></p>
                  <button type="button" onClick={() => setIdx((i) => i + 1)} className="shrink-0 inline-flex items-center gap-1 px-4 py-2 rounded-full text-xs font-bold text-black" style={{ background: CYAN }}>
                    Next <ArrowRight size={13} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-4">
          <div className="text-5xl font-black" style={{ ...cyanText, ...headingFont }}>{score}/{keySort.length}</div>
          <p className="text-sm text-white/65 max-w-xs">{score >= keySort.length - 1 ? '🏆 You’re a secrets pro. Just remember: “sk_”, secret, password, database = server.' : 'The rule is simple: anything “secret”, “sk_”, a password or a database URL stays on the server.'}</p>
          <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-black" style={{ background: CYAN }}>
            <RotateCcw size={15} /> Play again
          </button>
        </motion.div>
      )}
    </div>
  );
}

function Security() {
  return (
    <section id="security" className="relative z-10 py-14 md:py-24 px-5 sm:px-6 scroll-mt-16">
      <div className="max-w-5xl mx-auto">
        <Heading eyebrow="Before you push" title="Seal your" accent="secrets" description="One leaked API key can hijack your whole project — and you get the bill. Lock in these 4 rules." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {securityRules.map((r, i) => (
            <FadeUp key={r.title} delay={i * 0.06} className="h-full">
              <TiltCard max={6} className="h-full">
                <div className="h-full flex items-start gap-4 rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 hover:border-cyan-400/40 transition-colors">
                  <span className={`w-9 h-9 shrink-0 rounded-xl border flex items-center justify-center ${RULE_STYLE[r.kind].cls}`}>{RULE_STYLE[r.kind].icon}</span>
                  <div>
                    <h3 className="font-bold text-white mb-1" style={headingFont}><Rich text={r.title} /></h3>
                    <p className="text-sm text-white/60 leading-relaxed"><Rich text={r.text} /></p>
                  </div>
                </div>
              </TiltCard>
            </FadeUp>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
          <FadeUp className="h-full min-w-0"><KeySorter /></FadeUp>
          <FadeUp delay={0.08} className="min-w-0">
            <div className="space-y-4">
              <CodeBlock label=".gitignore" code={gitignoreSnippet} />
              <CodeBlock label=".env.example" code={envExampleSnippet} />
            </div>
          </FadeUp>
        </div>

        <FadeUp className="mt-6">
          <div className="rounded-3xl border border-amber-300/25 bg-amber-300/[0.04] p-5 md:p-6">
            <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-4" style={headingFont}>🚨 Leaked a key? Do this — in this order</h3>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {leakSteps.map((s, i) => (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-black/25 p-4"
                >
                  <span className="font-mono text-xs text-amber-200">0{i + 1}</span>
                  <div className="font-semibold text-white text-sm mt-1">{s.title}</div>
                  <p className="text-[12.5px] text-white/55 mt-1 leading-snug">{s.text}</p>
                </motion.li>
              ))}
            </ol>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* --------------------------------- Payoff ---------------------------------- */

function Payoff() {
  return (
    <section className="relative z-10 py-16 md:py-28 px-5 sm:px-6 overflow-hidden">
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-[28rem] md:h-[28rem] opacity-25">
        <Wireframe3D shape="knot" color={CYAN_RGB} accent="168, 85, 247" speed={0.7} className="w-full h-full" />
      </div>
      <FadeUp className="max-w-3xl mx-auto text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">The real point</span>
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white mt-4 mb-5 leading-[1.1]" style={headingFont}>
          Building is easy.<br />Going live safely — <span style={cyanText}>that’s where AI becomes your senior engineer.</span>
        </h2>
        <p className="text-base md:text-lg text-white/60 max-w-xl mx-auto">
          It catches bugs, suggests fixes and warns you before you deploy. You just need to know the right questions to ask.
        </p>
      </FadeUp>
    </section>
  );
}

/* ------------------------------- Stack picker ------------------------------ */

function StackPicker() {
  const [sel, setSel] = useState(stacks[0].id);
  const s = stacks.find((x) => x.id === sel) ?? stacks[0];
  return (
    <section id="stack" className="relative z-10 py-14 md:py-20 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <Heading eyebrow="Where to host?" title="What did you" accent="build?" description="Pick your type — see where to host it, which database to use and how to handle forms." />
        <FadeUp>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 mb-5">
            {stacks.map((x) => {
              const on = x.id === sel;
              return (
                <motion.button
                  key={x.id}
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setSel(x.id)}
                  aria-pressed={on}
                  className={`flex flex-col items-center gap-1 rounded-2xl border px-3 py-3 text-center transition-colors ${on ? 'border-cyan-300 bg-cyan-400/10' : 'border-white/10 bg-[hsl(var(--surface-card-dark))] hover:border-cyan-400/40'}`}
                >
                  <span className="text-2xl">{x.emoji}</span>
                  <span className="text-[12px] sm:text-sm font-semibold text-white leading-tight">{x.label}</span>
                </motion.button>
              );
            })}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={s.id}
              initial={{ opacity: 0, rotateX: -25, y: 12 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              style={{ transformPerspective: 900, background: CYAN }}
              className="rounded-3xl p-[1.5px]"
            >
              <div>
                <div className="rounded-[calc(1.5rem-1.5px)] bg-[hsl(var(--surface-card-dark))] p-5 md:p-6">
                  <div className="grid sm:grid-cols-3 gap-3">
                    {[{ k: 'Host', v: s.host, i: <Rocket size={14} /> }, { k: 'Database', v: s.db, i: <Server size={14} /> }, { k: 'Forms / email', v: s.forms, i: <ArrowRight size={14} /> }].map((c) => (
                      <div key={c.k} className="rounded-xl border border-white/10 bg-black/25 px-4 py-3">
                        <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-cyan-300">{c.i} {c.k}</div>
                        <div className="text-white font-semibold mt-1">{c.v}</div>
                      </div>
                    ))}
                  </div>
                  <p className="text-sm text-white/60 mt-4 flex items-start gap-2"><span>💡</span><span><Rich text={s.note} /></span></p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </FadeUp>
      </div>
    </section>
  );
}

/* -------------------------------- Checklist -------------------------------- */

function Checklist() {
  const [done, setDone] = useStored<number[]>('bwa-checklist', []);
  const ref = useRef<HTMLDivElement>(null);
  const total = goLiveChecklist.length;
  const all = done.length === total;
  const plain = goLiveChecklist.map((c) => `☐ ${c.replace(/`/g, '')}`).join('\n');
  const R = 34;
  const C = 2 * Math.PI * R;

  const toggle = (i: number) => {
    const next = done.includes(i) ? done.filter((d) => d !== i) : [...done, i];
    setDone(next);
    if (next.length === total) burstFrom(ref.current, true);
  };

  return (
    <section id="checklist" className="relative z-10 py-14 md:py-24 px-5 sm:px-6 scroll-mt-16">
      <div className="max-w-3xl mx-auto">
        <Heading eyebrow="Save this" title="Go-live" accent="checklist" description="Run this list every time before you go live — it is the core of a complete build. Your ticks are saved on this device." />
        <FadeUp>
          <div ref={ref} className="rounded-3xl p-[1.5px] shimmer-border">
            <div className="rounded-[calc(1.5rem-1.5px)] bg-[hsl(var(--surface-card-dark))] p-5 md:p-7">
              <div className="flex items-center gap-4 mb-5">
                <svg width="84" height="84" viewBox="0 0 84 84" className="shrink-0 -rotate-90" aria-hidden="true">
                  <circle cx="42" cy="42" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" />
                  <motion.circle cx="42" cy="42" r={R} fill="none" stroke={all ? 'hsl(142 71% 45%)' : '#22D3EE'} strokeWidth="8" strokeLinecap="round" strokeDasharray={C} animate={{ strokeDashoffset: C * (1 - done.length / total) }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
                </svg>
                <div className="flex-1 min-w-0">
                  <div className="text-3xl font-black text-white" style={headingFont}>{done.length}<span className="text-white/35">/{total}</span></div>
                  <AnimatePresence mode="wait">
                    <motion.p key={String(all)} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`text-sm ${all ? 'text-emerald-300 font-semibold' : 'text-white/50'}`}>
                      {all ? '🚀 Ready to push! Go live with confidence.' : 'Tap each item to tick it off.'}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <CopyButton text={plain} label="Copy list" />
              </div>
              <ul className="space-y-2">
                {goLiveChecklist.map((c, i) => {
                  const on = done.includes(i);
                  return (
                    <li key={c}>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => toggle(i)}
                        aria-pressed={on}
                        className={`w-full flex items-start gap-3 text-left rounded-xl border px-3.5 py-3 transition-colors ${on ? 'border-emerald-400/40 bg-emerald-400/[0.06]' : 'border-white/10 hover:border-cyan-400/40 bg-white/[0.02]'}`}
                      >
                        <motion.span
                          animate={on ? { scale: [1, 1.3, 1] } : { scale: 1 }}
                          className={`mt-0.5 w-5 h-5 shrink-0 rounded-md border flex items-center justify-center ${on ? 'bg-emerald-400 border-transparent text-black' : 'border-cyan-400/50'}`}
                        >
                          {on && <Check size={13} strokeWidth={3} />}
                        </motion.span>
                        <span className={`text-sm leading-relaxed ${on ? 'text-white/50 line-through decoration-emerald-400/60' : 'text-white/85'}`}><Rich text={c} /></span>
                      </motion.button>
                    </li>
                  );
                })}
              </ul>
              {done.length > 0 && (
                <button type="button" onClick={() => setDone([])} className="mt-4 inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70">
                  <RotateCcw size={12} /> Reset
                </button>
              )}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ---------------------------------- FAQ ------------------------------------ */

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative z-10 py-14 md:py-24 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-3xl mx-auto">
        <Heading eyebrow="FAQ" title="Your" accent="questions" description="The questions asked most in the comments." />
        <div className="space-y-3">
          {buildFaq.map((f, i) => {
            const on = open === i;
            return (
              <FadeUp key={f.q} delay={i * 0.04}>
                <div className={`rounded-2xl border transition-colors ${on ? 'border-cyan-400/50 bg-cyan-400/[0.04]' : 'border-white/10 bg-[hsl(var(--surface-card-dark))]'}`}>
                  <button type="button" onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="w-full flex items-center justify-between gap-4 text-left px-5 py-4">
                    <span className="font-semibold text-white">{f.q}</span>
                    <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${on ? 'text-black' : 'text-white/60 bg-white/[0.06]'}`} style={on ? { background: CYAN } : undefined}>
                      <Plus size={15} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                        <p className="px-5 pb-5 text-[15px] text-white/65 leading-relaxed">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- Links ---------------------------------- */

function Links() {
  return (
    <section id="links" className="relative z-10 py-14 md:py-20 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <Heading eyebrow="Bookmark these" title="Useful" accent="links" description="Building, hosting, databases, forms, security and learning — all in one place." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {buildLinks.map((g, i) => (
            <FadeUp key={g.title} delay={i * 0.05} className="h-full">
              <TiltCard max={8} className="h-full">
                <div className="h-full rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 hover:border-cyan-400/40 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">{g.emoji}</span>
                    <h3 className="font-bold text-white" style={headingFont}>{g.title}</h3>
                  </div>
                  <ul className="space-y-1">
                    {g.links.map((l) => (
                      <li key={l.label}>
                        {l.internal ? (
                          <Link to={l.url} className="group flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 -mx-2 text-sm text-white/75 hover:text-cyan-200 hover:bg-white/[0.04] transition-colors">
                            {l.label} <ArrowRight size={13} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                          </Link>
                        ) : (
                          <a href={l.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 -mx-2 text-sm text-white/75 hover:text-cyan-200 hover:bg-white/[0.04] transition-colors">
                            {l.label} <ExternalLink size={12} className="opacity-40 group-hover:opacity-100 transition-opacity" />
                          </a>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </TiltCard>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ More from us ------------------------------- */

function MoreFromUs() {
  const items: { to: string; emoji: string; kicker: string; title: string; text: string }[] = [
    { to: '/resources/claude-video-studio', emoji: '🎬', kicker: 'Build with AI', title: 'Edit videos with Claude', text: 'Edit a complete video with AI — no editing software needed.' },
    ...episodes.map((e) => ({ to: e.path, emoji: e.emoji, kicker: `AI se Paise · ${e.episode}`, title: e.en?.title ?? e.title, text: e.en?.blurb ?? e.blurb })),
  ];
  return (
    <section id="more" className="relative z-10 py-12 md:py-20 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <Heading eyebrow="AI Simplified" title="More" accent="guides" description="Built your site? Now earn with it — or start your next build." />
        <div className="grid sm:grid-cols-2 gap-4">
          {items.map((e, i) => (
            <FadeUp key={e.to} delay={i * 0.06}>
              <TiltCard max={8}>
                <Link to={e.to} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 hover:border-cyan-400/50 transition-colors">
                  <span className="text-4xl group-hover:scale-110 group-hover:-rotate-12 transition-transform">{e.emoji}</span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-widest text-cyan-300">{e.kicker}</span>
                    <span className="block text-lg font-bold text-white leading-snug" style={headingFont}>{e.title}</span>
                    <span className="block text-sm text-white/50 mt-0.5">{e.text}</span>
                  </span>
                  <ArrowRight size={18} className="text-white/40 group-hover:text-cyan-300 group-hover:translate-x-1 transition-all shrink-0" />
                </Link>
              </TiltCard>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Closing --------------------------------- */

function Closing() {
  const [canShare, setCanShare] = useState(false);
  const [shareUrl, setShareUrl] = useState(BUILD_SHORT_PATH);
  useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
    setShareUrl(`${window.location.origin}${BUILD_SHORT_PATH}`);
  }, []);
  const share = async () => {
    try {
      await navigator.share({ title: buildMeta.title, text: 'Built a website with AI? Check this before you go live 🛠️🔒', url: shareUrl });
    } catch {
      /* dismissed */
    }
  };

  return (
    <section className="relative z-10 pt-10 pb-36 px-5 sm:px-6 overflow-hidden">
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none inset-x-0 bottom-0 h-[60%] opacity-50">
        <WaveGrid3D color={CYAN_RGB} accent="168, 85, 247" className="w-full h-full" />
      </div>
      <FadeUp className="max-w-3xl mx-auto">
        <div className="relative rounded-3xl p-[1.5px] shimmer-border">
          <div className="relative rounded-[calc(1.5rem-1.5px)] bg-[hsl(var(--surface-card-dark))] p-7 md:p-12 text-center overflow-hidden">
            <div aria-hidden="true" className="absolute -top-10 left-1/2 -translate-x-1/2 w-80 h-40 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />
            <ShieldCheck size={36} className="relative mx-auto mb-3 text-cyan-300" />
            <h2 className="relative text-3xl md:text-5xl font-bold text-white leading-tight mb-4" style={headingFont}>
              Now take your site live, <span style={cyanText}>safely</span>.
            </h2>
            <p className="relative text-white/55 mb-7 max-w-md mx-auto">Build one thing, run this checklist and push with confidence. Follow for the next build.</p>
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
                <CopyButton text={shareUrl} label="Copy link" size="md" />
              )}
            </div>
            <div className="relative inline-flex items-center gap-2 mt-7 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] font-semibold italic text-white/80">
              <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22D3EE]" /> @AI_Simplified67
            </div>
            <div className="relative mt-6">
              <Link to="/resources" className="inline-flex items-center gap-1.5 text-sm text-white/45 hover:text-white transition-colors">
                <ArrowLeft size={14} /> More resources
              </Link>
            </div>
            <p className="relative text-[11px] text-white/30 mt-6 max-w-md mx-auto font-mono">
              This guide is for education only. Tools and steps change — verify them for your own stack. Never make secrets public.
            </p>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}

/* ----------------------------------- Page ---------------------------------- */

export default function BuildWithAiGoLivePage() {
  const siteUrl = useJsonLdSiteUrl();
  const ogImage = siteOgImageUrl(siteUrl);
  const url = `${siteUrl}${BUILD_GO_LIVE_PATH}`;
  const title = `${buildMeta.title} | AI Simplified`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HowTo',
        '@id': `${url}#howto`,
        name: 'How to build a website with AI and launch it safely',
        description: buildMeta.description,
        inLanguage: 'en',
        url,
        image: ogImage,
        step: [...buildSteps.map((b) => `${b.tool}: ${b.title}`), ...goLiveChecklist.map((c) => c.replace(/`/g, ''))].map((text, i) => ({ '@type': 'HowToStep', position: i + 1, text })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: buildFaq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Resources', item: `${siteUrl}/resources` },
          { '@type': 'ListItem', position: 3, name: `${buildMeta.series} · Build and go live`, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={buildMeta.description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={buildMeta.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content={String(siteMeta.ogImageWidth)} />
        <meta property="og:image:height" content={String(siteMeta.ogImageHeight)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={buildMeta.description} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <ReadingProgress accent="#22D3EE" />
      <Dock items={DOCK} accent={CYAN} />

      <main className="relative min-h-screen overflow-x-hidden">
        <Hero />
        <Watch />
        <BuildPipeline />
        <Idea />
        <LocalVsLive />
        <Bugs />
        <UriGame />
        <Security />
        <Payoff />
        <StackPicker />
        <Checklist />
        <Faq />
        <Links />
        <MoreFromUs />
        <Closing />
      </main>
    </>
  );
}
