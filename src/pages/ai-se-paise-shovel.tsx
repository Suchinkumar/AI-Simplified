import { useCallback, useEffect, useRef, useState } from 'react';
import { Helmet } from '@dr.pogodin/react-helmet';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight, FastForward, RotateCcw, Sparkles } from 'lucide-react';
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
import { AI_SE_PAISE_SHOVEL_PATH, AI_SE_PAISE_SHOVEL_SHORT_PATH, fullVideo } from '@/lib/guides/ai-se-paise';
import {
  calculators, ideaChain, linkDirectory, shovelFaq, shovelMeta, shovelReality, shovelVideos, shovelWeeks, shovels,
} from '@/lib/guides/ai-se-paise-shovel';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';

const DOCK = [
  { id: 'watch', label: 'Reel' },
  { id: 's1', label: '01' },
  { id: 's2', label: '02' },
  { id: 's3', label: '03' },
  { id: 'calc', label: '₹' },
  { id: 'faq', label: 'FAQ' },
];

const rupees = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

/* ---------------------------------- Hero ----------------------------------- */

function Hero() {
  const reduce = useReducedMotion();
  return (
    <section className="relative z-10 pt-20 md:pt-32 pb-12 md:pb-16 px-5 sm:px-6 overflow-hidden">
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none inset-0">
        <div className="absolute -top-10 right-0 w-[420px] h-[320px] bg-amber-400/[0.10] rounded-full blur-3xl" />
        <div className="absolute top-24 left-0 w-[340px] h-[260px] bg-[hsl(var(--neon-purple)/0.14)] rounded-full blur-3xl" />
        <FloatingShapes3D className="absolute inset-0 w-full h-full" count={8} kinds={['octa', 'tetra', 'cube']} />
      </div>

      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1.25fr_1fr] gap-6 items-center">
        <div className="text-center lg:text-left">
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest text-black" style={{ background: GOLD }}>
              <Sparkles size={11} /> {shovelMeta.series}
            </span>
            <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-widest text-white/60 border border-white/15">{shovelMeta.episode}</span>
          </motion.div>

          <h1 className="text-[2.7rem] leading-[1.02] sm:text-6xl md:text-7xl font-bold tracking-tight mb-6" style={headingFont}>
            <motion.span
              initial={{ opacity: 0, y: 40, rotateX: -80 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
              style={{ transformPerspective: 800 }}
              className="block"
            >
              <span className="text-white/40 line-through decoration-amber-400/70 decoration-[3px]">Sona</span>{' '}
              <span className="text-white">mat </span>
              <span className="text-white whitespace-nowrap">
                khodo.
                <motion.span
                  aria-hidden="true"
                  className="inline-block ml-1 text-[0.6em] align-middle origin-bottom-left"
                  animate={reduce ? undefined : { rotate: [-25, 35, -25] }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
                >
                  ⛏️
                </motion.span>
              </span>
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 40, rotateX: -80, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
              style={{ ...goldText, transformPerspective: 800, filter: 'drop-shadow(0 0 28px rgba(245,184,0,0.35))' }}
              className="block pb-1"
            >
              Shovel becho.
            </motion.span>
          </h1>

          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.45 }} className="text-base sm:text-lg text-white/70 max-w-xl mx-auto lg:mx-0 mb-6">
            1849 ke gold rush mein sabse ameer woh bana jisne ek gram sona nahi khoda — woh shovel bech raha tha. Aaj ka sona?{' '}
            <span className="font-bold" style={goldText}>Views.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="flex items-start gap-3 text-left rounded-2xl border border-white/10 border-l-[3px] border-l-amber-400 bg-white/[0.04] backdrop-blur-sm px-4 py-3 max-w-xl mx-auto lg:mx-0 mb-7"
          >
            <motion.span animate={reduce ? undefined : { rotate: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 1.2 }} className="text-lg leading-6">⛏️</motion.span>
            <p className="text-sm text-white/60 leading-relaxed">
              Aapne reel pe <b className="text-white">“SHOVEL”</b> comment kiya tha — ye rahe woh <b className="text-white">teen shovel</b>, poora process aur har ek ke{' '}
              <b className="text-white">tools</b> ke saath. Ek chuno, becho.
            </p>
          </motion.div>

          <motion.nav aria-label="Teen shovel" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.65 }} className="grid grid-cols-3 gap-2 max-w-xl mx-auto lg:mx-0">
            {shovels.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={(e) => { e.preventDefault(); scrollToId(s.id); }}
                className="group flex flex-col items-center lg:items-start gap-0.5 rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark)/0.85)] backdrop-blur-md px-3 py-3 hover:border-amber-400/60 hover:-translate-y-1 active:scale-95 transition-all"
              >
                <span className="text-xl group-hover:scale-125 transition-transform">{s.emoji}</span>
                <span className="font-mono text-[11px] text-amber-300">{s.num}</span>
                <span className="text-[12px] sm:text-sm font-semibold text-white leading-tight">{s.short}</span>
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
            <Wireframe3D shape="icosahedron" color="245, 184, 0" accent="168, 85, 247" speed={0.6} className="w-full h-full" />
          </div>
          <SpinShape3D shape="octa" color="245, 184, 0" accent="255, 226, 122" className="w-44 h-44 sm:w-64 sm:h-64 lg:w-80 lg:h-80" />
          <span className="mt-1 text-[11px] font-mono uppercase tracking-[0.2em] text-amber-300/80">Sona = views</span>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------- Gold-rush idea ------------------------------ */

function Idea() {
  return (
    <section className="relative z-10 py-12 md:py-20 px-5 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <FadeUp className="text-center mb-10">
          <p className="text-2xl md:text-4xl font-bold text-white leading-snug max-w-3xl mx-auto" style={headingFont}>
            Sab log <span className="text-white/45">creator</span> banne daud rahe hain — sona khodne. Tu khod mat.{' '}
            <span style={goldText}>Jo khod rahe hain, unhe shovel bech.</span>
          </p>
        </FadeUp>
        <ol className="grid sm:grid-cols-3 gap-3 md:gap-5">
          {ideaChain.map((c, i) => (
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
                    <motion.span
                      className="text-3xl"
                      animate={{ y: [0, -6, 0] }}
                      transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                    >
                      {c.emoji}
                    </motion.span>
                  </div>
                  <h3 className="text-lg font-bold text-white mt-2 mb-1" style={headingFont}>{c.title}</h3>
                  <p className="text-sm text-white/55">{c.text}</p>
                </div>
              </TiltCard>
              {i < ideaChain.length - 1 && (
                <span aria-hidden="true" className="flex sm:hidden justify-center py-1 text-amber-300/70">↓</span>
              )}
              {i < ideaChain.length - 1 && (
                <span aria-hidden="true" className="hidden sm:flex absolute -right-[18px] md:-right-[22px] top-1/2 -translate-y-1/2 z-10 w-8 h-8 items-center justify-center rounded-full bg-amber-400 text-black text-sm font-bold">→</span>
              )}
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------------------- Khodo vs Becho game ---------------------------- */

const GAME_DAYS = 30;
const randInt = (a: number, b: number) => Math.round(a + Math.random() * (b - a));

function DigOrSell() {
  const [game, setGame] = useState<{ day: number; digger: number; seller: number; last: { dig: number; sell: number } | null }>(
    { day: 0, digger: 0, seller: 0, last: null },
  );
  const [auto, setAuto] = useState(false);
  const verdictRef = useRef<HTMLDivElement>(null);
  const { day, digger, seller, last } = game;
  const done = day >= GAME_DAYS;

  const step = useCallback(() => {
    setGame((g) => {
      if (g.day >= GAME_DAYS) return g;
      const dig = Math.random() < 0.08 ? randInt(2000, 5000) : 0;
      const sell = randInt(350, 550);
      return { day: g.day + 1, digger: g.digger + dig, seller: g.seller + sell, last: { dig, sell } };
    });
  }, []);

  useEffect(() => {
    if (!auto) return;
    if (day >= GAME_DAYS) { setAuto(false); return; }
    const id = window.setTimeout(step, 70);
    return () => window.clearTimeout(id);
  }, [auto, day, step]);

  useEffect(() => {
    if (done) burstFrom(verdictRef.current, true);
  }, [done]);

  const reset = () => { setGame({ day: 0, digger: 0, seller: 0, last: null }); setAuto(false); };
  const max = Math.max(digger, seller, 1);
  const lanes = [
    { emoji: '⛏️', name: 'Sona khodne wala', total: digger, color: 'hsl(var(--neon-purple))', event: last ? (last.dig ? `💎 ${rupees(last.dig)} mila!` : '🪨 Kuch nahi mila') : 'Lucky din ka intezaar…' },
    { emoji: '🪣', name: 'Shovel bechne wala', total: seller, color: GOLD, event: last ? `+${rupees(last.sell)} — roz ki bikri` : 'Har din kuch shovel bikte hain' },
  ];

  return (
    <section id="game" className="relative z-10 py-14 md:py-20 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-3xl mx-auto">
        <SectionHeading eyebrow="Mini game" title="Khodo" accent="ya becho?" gold description="Dono 30 din kaam karte hain. Ek sona dhoondhta hai, doosra shovel bechta hai. Dekho kaun jeetta hai." />
        <FadeUp>
          <div className="rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 md:p-7">
            <div className="flex items-center justify-between mb-5">
              <span className="font-mono text-xs uppercase tracking-widest text-white/45">Din</span>
              <span className="text-2xl font-black" style={{ ...goldText, ...headingFont }}>{day} / {GAME_DAYS}</span>
            </div>
            <div className="space-y-5">
              {lanes.map((l) => (
                <div key={l.name}>
                  <div className="flex items-center justify-between gap-3 mb-1.5">
                    <span className="flex items-center gap-2 text-sm font-semibold text-white">
                      <span className="text-xl">{l.emoji}</span> {l.name}
                    </span>
                    <span className="font-mono text-sm text-white">{rupees(l.total)}</span>
                  </div>
                  <div className="h-4 rounded-full bg-white/[0.06] overflow-hidden">
                    <motion.div className="h-full rounded-full" animate={{ width: `${(l.total / max) * 100}%` }} transition={{ type: 'spring', stiffness: 140, damping: 20 }} style={{ background: l.color }} />
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.p key={`${day}-${l.name}`} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-xs text-white/45 mt-1">
                      {l.event}
                    </motion.p>
                  </AnimatePresence>
                </div>
              ))}
            </div>

            <div ref={verdictRef}>
              <AnimatePresence>
                {done && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotateX: -30 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                    exit={{ opacity: 0 }}
                    style={{ transformPerspective: 800 }}
                    className="mt-6 rounded-2xl border border-amber-400/50 bg-amber-400/[0.08] p-4 text-center"
                  >
                    <div className="text-lg font-bold text-white" style={headingFont}>
                      {seller >= digger ? 'Shovel wala jeeta 🏆' : 'Is baar khodne wala lucky raha 🍀'}
                    </div>
                    <p className="text-sm text-white/60 mt-1">
                      {seller >= digger ? 'Roz ki pakki kamai, bina lottery ke. Yahi poora khel hai.' : 'Par ye lottery hai — dobara khelo aur dekho kitni baar hota hai.'}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
              {!done ? (
                <>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={step}
                    disabled={auto}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-black disabled:opacity-60"
                    style={{ background: GOLD }}
                  >
                    Agla din <ArrowRight size={15} />
                  </motion.button>
                  <button
                    type="button"
                    onClick={() => setAuto(true)}
                    disabled={auto}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white border border-white/15 hover:bg-white/[0.06] disabled:opacity-60"
                  >
                    <FastForward size={15} /> 30 din fast-forward
                  </button>
                </>
              ) : (
                <button type="button" onClick={reset} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold text-black" style={{ background: GOLD }}>
                  <RotateCcw size={15} /> Dobara khelo
                </button>
              )}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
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
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-300">Ek rule</span>
        <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mt-4 mb-5 leading-[1.05]" style={headingFont}>
          Tujhe viral{' '}
          <motion.span
            className="inline-block"
            style={goldText}
            animate={reduce ? undefined : { rotate: [-4, 4, -4], scale: [1, 1.08, 1] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            nahi
          </motion.span>{' '}
          hona.
        </h2>
        <p className="text-base md:text-lg text-white/60 max-w-xl mx-auto">
          Jo viral hona chahta hai — usse bechna hai. Sona sabko nahi milta, par shovel sabko chahiye. Yahi iska poora khel hai.
        </p>
      </FadeUp>
    </section>
  );
}

/* ----------------------------------- Page ---------------------------------- */

export default function AiSePaiseShovelPage() {
  const siteUrl = useJsonLdSiteUrl();
  const ogImage = siteOgImageUrl(siteUrl);
  const url = `${siteUrl}${AI_SE_PAISE_SHOVEL_PATH}`;
  const title = `${shovelMeta.title} | AI Simplified`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: shovelMeta.title,
        description: shovelMeta.description,
        inLanguage: 'hi-Latn',
        url,
        image: ogImage,
        author: { '@id': `${siteUrl}/#organization` },
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: shovelFaq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Resources', item: `${siteUrl}/resources` },
          { '@type': 'ListItem', position: 3, name: `${shovelMeta.series} · Shovel`, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={shovelMeta.description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={shovelMeta.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content={String(siteMeta.ogImageWidth)} />
        <meta property="og:image:height" content={String(siteMeta.ogImageHeight)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={shovelMeta.description} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <ReadingProgress />
      <Dock items={DOCK} />

      <main className="relative min-h-screen overflow-x-hidden">
        <Hero />
        <VideoShelf videos={shovelVideos} fullVideo={fullVideo} title="Pehle reel dekho," accent="phir shovel chuno" description="Yahan se seedha play karo — ya channel pe saare videos dekho." />
        <Idea />
        <DigOrSell />
        {shovels.map((s, i) => (
          <ChapterSection key={s.id} chapter={s} index={i} storagePrefix="asp5-steps" />
        ))}
        <EarningsCalculator chapters={shovels} calculators={calculators} initialTab="s2" layoutId="asp5-calc-tab" />
        <TheRule />
        <FlipCards items={shovelReality} eyebrow="Sach sach" title="3 cheezein" accent="yaad rakho" description="Shuru karne se pehle ye pakka kar lo. Card tap karo." footnote="Koi bhi platform joining fee maange — to door raho." />
        <ChallengePlan weeks={shovelWeeks} storageKey="asp5-challenge-start" eyebrow="Tumhara plan" title="Ab ek shovel uthao." accent="30 din do." description="Ek method chuno, 30 din consistency rakho, aur logon ko dikhao." />
        <FaqSection items={shovelFaq} />
        <LinkDirectory groups={linkDirectory} description="Clients, research, portfolio aur seekhne ke liye — sab ek jagah." />
        <MoreEpisodes currentPath={AI_SE_PAISE_SHOVEL_PATH} />
        <ClosingCta
          heading={<>Ab ek shovel uthao.<br /><span style={goldText}>30 din do.</span></>}
          text="Ek method chuno, 30 din consistency rakho, aur logon ko dikhao. Naye tarike ke liye follow kar lo."
          sharePath={AI_SE_PAISE_SHOVEL_SHORT_PATH}
          shareTitle={shovelMeta.title}
          shareText="Sona mat khodo, shovel becho ⛏️ — AI se kamai ke 3 tarike, pura process 👇"
          disclaimer="Ye guide sirf educational hai, income ki guarantee nahi. Tools aur rates badalte rehte hain — khud verify karo. Koi bhi platform joining fee maange to door raho."
        />
      </main>
    </>
  );
}
