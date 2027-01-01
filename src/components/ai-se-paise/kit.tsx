import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, Instagram, Play, RotateCcw, Share2, ShieldAlert, Target, Youtube } from 'lucide-react';
import CopyButton from '@/components/CopyButton';
import FadeUp from '@/components/FadeUp';
import TiltCard from '@/components/three-d/TiltCard';
import WaveGrid3D from '@/components/three-d/WaveGrid3D';
import { INSTAGRAM_URL, YOUTUBE_URL, episodes, type Video } from '@/lib/guides/ai-se-paise';
import { GOLD, burstFrom, goldText, gradientText, headingFont, scrollToId, useStored } from './style';

/** Renders **double-star** spans as gold highlights. */
export function Highlighted({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? <b key={i} className="font-semibold text-amber-300">{part}</b> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

export function SectionHeading({ eyebrow, title, accent, description, gold = false }: {
  eyebrow: string; title: string; accent: string; description?: string; gold?: boolean;
}) {
  return (
    <FadeUp className="text-center mb-10 md:mb-14">
      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">{eyebrow}</span>
      <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4 leading-tight" style={headingFont}>
        {title} <span style={gold ? goldText : gradientText('--neon-purple', '--neon-cyan')}>{accent}</span>
      </h2>
      {description && <p className="text-white/55 max-w-2xl mx-auto">{description}</p>}
    </FadeUp>
  );
}

export function ReadingProgress({ accent = '#F5B800' }: { accent?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] origin-left"
      style={{ scaleX, background: `linear-gradient(90deg, hsl(var(--neon-purple)), ${accent}, hsl(var(--neon-pink)))` }}
    />
  );
}

/* ---------------------------------- Videos --------------------------------- */

export function VideoTile({ video, className = '', accent = GOLD }: { video: Video; className?: string; accent?: string }) {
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
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-black" style={{ background: accent }}>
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

export function VideoShelf({ videos, fullVideo, eyebrow = 'YouTube pe', title, accent, description }: {
  videos: Video[]; fullVideo?: Video; eyebrow?: string; title: string; accent: string; description?: string;
}) {
  return (
    <section id="watch" className="relative z-10 py-14 md:py-24 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <SectionHeading eyebrow={eyebrow} title={title} accent={accent} gold description={description} />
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
        {fullVideo && (
          <FadeUp>
            <VideoTile video={fullVideo} />
          </FadeUp>
        )}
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

/* ------------------------------ Step checklist ----------------------------- */

export function StepChecklist({ steps, storageKey, title = 'Kaise shuru karo · tap to tick' }: {
  steps: string[]; storageKey: string; title?: string;
}) {
  const [done, setDone] = useStored<number[]>(storageKey, []);
  const barRef = useRef<HTMLDivElement>(null);
  const pct = Math.round((done.length / steps.length) * 100);
  const complete = done.length === steps.length;

  const toggle = (i: number) => {
    const next = done.includes(i) ? done.filter((d) => d !== i) : [...done, i];
    setDone(next);
    if (next.length === steps.length && !complete) burstFrom(barRef.current, true);
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 md:p-6">
      <div className="flex items-center justify-between gap-3 mb-4">
        <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45">{title}</h3>
        <span className={`text-xs font-mono ${complete ? 'text-[hsl(var(--success))]' : 'text-white/45'}`}>
          {done.length}/{steps.length}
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
        {steps.map((step, i) => {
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
                <span className={`text-[15px] leading-relaxed transition-colors ${on ? 'text-white/45 line-through decoration-white/25' : 'text-white/85'}`}>
                  <Highlighted text={step} />
                </span>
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
  );
}

/* -------------------------------- Flip cards ------------------------------- */

export function FlipCards({ items, eyebrow, title, accent, description, footnote }: {
  items: { big: string; title: string; text: string }[];
  eyebrow: string; title: string; accent: string; description?: string; footnote?: string;
}) {
  const [flipped, setFlipped] = useState<number[]>([]);
  return (
    <section className="relative z-10 py-14 md:py-24 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow={eyebrow} title={title} accent={accent} gold description={description} />
        <div className="grid sm:grid-cols-3 gap-4">
          {items.map((c, i) => {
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
                      <span className="text-5xl font-black italic" style={{ ...goldText, ...headingFont }}>{c.big}</span>
                      <div>
                        <h3 className="text-xl font-bold text-white" style={headingFont}>{c.title}</h3>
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
        {footnote && (
          <FadeUp className="mt-5">
            <p className="flex items-start justify-center gap-2 text-sm text-white/50 text-center">
              <ShieldAlert size={16} className="text-amber-300 shrink-0 mt-0.5" /> {footnote}
            </p>
          </FadeUp>
        )}
      </div>
    </section>
  );
}

/* ----------------------------- 30-day challenge ---------------------------- */

const DAY_MS = 24 * 60 * 60 * 1000;

export function ChallengePlan({ weeks, storageKey, eyebrow, title, accent, description }: {
  weeks: { wk: string; title: string; text: string }[];
  storageKey: string; eyebrow: string; title: string; accent: string; description?: string;
}) {
  const [start, setStart] = useStored<string | null>(storageKey, null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => {
    if (!start) { setToday(null); return; }
    const day = Math.floor((Date.now() - new Date(start).getTime()) / DAY_MS) + 1;
    setToday(Math.min(30, Math.max(1, day)));
  }, [start]);
  const currentWeek = today === null ? -1 : Math.min(weeks.length - 1, Math.floor((today - 1) / 7));

  return (
    <section id="plan" className="relative z-10 py-14 md:py-24 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow={eyebrow} title={title} accent={accent} gold description={description} />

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
                  <span className="text-4xl font-black" style={{ ...goldText, ...headingFont }}>Day {today}</span>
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
                      <h3 className="text-lg font-bold text-white mt-2 mb-1" style={headingFont}>{w.title}</h3>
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

/* ------------------------------ Other episodes ----------------------------- */

export function MoreEpisodes({ currentPath }: { currentPath: string }) {
  const others = episodes.filter((e) => e.path !== currentPath);
  if (others.length === 0) return null;
  return (
    <section id="episodes" className="relative z-10 py-12 md:py-20 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="AI se Paise series" title="Aur" accent="episodes" gold description="Har episode mein AI se kamai ka ek naya, real tarika — pura process ke saath." />
        <div className="grid sm:grid-cols-2 gap-4">
          {others.map((e, i) => (
            <FadeUp key={e.path} delay={i * 0.08}>
              <TiltCard max={8}>
                <Link
                  to={e.path}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 hover:border-amber-400/50 transition-colors"
                >
                  <span className="text-4xl group-hover:scale-110 group-hover:-rotate-12 transition-transform">{e.emoji}</span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-widest text-amber-300">{e.episode}</span>
                    <span className="block text-lg font-bold text-white leading-snug" style={headingFont}>{e.title}</span>
                    <span className="block text-sm text-white/50 mt-0.5">{e.blurb}</span>
                  </span>
                  <ArrowRight size={18} className="text-white/40 group-hover:text-amber-300 group-hover:translate-x-1 transition-all shrink-0" />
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

export function ClosingCta({ heading, text, sharePath, shareTitle, shareText, disclaimer }: {
  heading: ReactNode; text: string; sharePath: string; shareTitle: string; shareText: string; disclaimer: string;
}) {
  const [canShare, setCanShare] = useState(false);
  const [shareUrl, setShareUrl] = useState(sharePath);
  useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
    setShareUrl(`${window.location.origin}${sharePath}`);
  }, [sharePath]);

  const share = async () => {
    try {
      await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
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
            <h2 className="relative text-3xl md:text-5xl font-bold text-white leading-tight mb-4" style={headingFont}>{heading}</h2>
            <p className="relative text-white/55 mb-7 max-w-md mx-auto">{text}</p>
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
            <p className="relative text-[11px] text-white/30 mt-6 max-w-md mx-auto font-mono">{disclaimer}</p>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}

/* ---------------------------------- Dock ----------------------------------- */

/** Thumb-reach section dock; shows after the hero and hides over the footer. */
export function Dock({ items, accent = GOLD }: { items: { id: string; label: string }[]; accent?: string }) {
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
    const els = items.map((d) => document.getElementById(d.id)).filter((el): el is HTMLElement => !!el);
    const io = new window.IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); footerIo.disconnect(); };
  }, [items]);

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          aria-label="Is page pe"
          initial={{ y: 90, opacity: 0, x: '-50%' }}
          animate={{ y: 0, opacity: 1, x: '-50%' }}
          exit={{ y: 90, opacity: 0, x: '-50%' }}
          transition={{ type: 'spring', stiffness: 320, damping: 28 }}
          className="fixed left-1/2 z-50 flex items-center gap-0.5 sm:gap-1 p-1.5 rounded-full border border-white/15 bg-[hsl(var(--surface-card-dark)/0.85)] backdrop-blur-xl shadow-[0_12px_40px_-8px_rgba(0,0,0,0.7)]"
          style={{ bottom: 'max(1rem, calc(env(safe-area-inset-bottom) + 0.5rem))' }}
        >
          {items.map((d) => {
            const on = active === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => scrollToId(d.id)}
                className={`relative px-3 sm:px-3.5 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-colors ${on ? 'text-black' : 'text-white/65 hover:text-white'}`}
              >
                {on && (
                  <motion.span layoutId="asp-dock" className="absolute inset-0 rounded-full" style={{ background: accent }} transition={{ type: 'spring', stiffness: 420, damping: 32 }} />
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
