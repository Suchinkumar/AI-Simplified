import { useEffect, useState, type ReactNode } from 'react';
import { Link } from 'react-router';
import { AnimatePresence, motion, useSpring, useTransform } from 'motion/react';
import { ArrowRight, BookOpen, Calculator, ExternalLink, MessageSquareText, Plus, Ruler, Users } from 'lucide-react';
import CopyButton from '@/components/CopyButton';
import FadeUp from '@/components/FadeUp';
import TiltCard from '@/components/three-d/TiltCard';
import Wireframe3D from '@/components/three-d/Wireframe3D';
import { Highlighted, SectionHeading, StepChecklist } from './kit';
import { GOLD, goldText, headingFont } from './style';
import type { Chapter, ChapterCalc, ChapterId, FaqItem, LinkGroup } from '@/lib/guides/ai-se-paise';

const rupees = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`;

/* --------------------------------- Chapter --------------------------------- */

const WIRE_SHAPES = ['octahedron', 'cube', 'torus'] as const;

export function ChapterSection({ chapter, index, storagePrefix, pitchLabel = 'Pitch DM', demo }: {
  chapter: Chapter;
  index: number;
  storagePrefix: string;
  pitchLabel?: string;
  /** Optional interactive demo shown between the lead and the steps. */
  demo?: ReactNode;
}) {
  const flip = index % 2 === 1;
  return (
    <section id={chapter.id} className="relative z-10 py-14 md:py-24 px-5 sm:px-6 overflow-hidden scroll-mt-16">
      <div aria-hidden="true" className={`absolute -z-10 pointer-events-none top-10 w-56 h-56 md:w-80 md:h-80 opacity-30 ${flip ? 'left-[-5rem]' : 'right-[-5rem]'}`}>
        <Wireframe3D shape={WIRE_SHAPES[index % WIRE_SHAPES.length]} color="245, 184, 0" accent="168, 85, 247" speed={0.9} className="w-full h-full" />
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="flex items-end gap-4 sm:gap-6 mb-5">
          <motion.span
            initial={{ opacity: 0, rotateY: -60, x: -30 }}
            whileInView={{ opacity: 1, rotateY: 0, x: 0 }}
            viewport={{ once: true, margin: '-60px 0px' }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformPerspective: 700, WebkitTextStroke: `1.5px hsl(var(${chapter.color}))`, ...headingFont }}
            className="text-7xl md:text-9xl font-black italic leading-[0.8] text-transparent select-none"
          >
            {chapter.num}
          </motion.span>
          <FadeUp>
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber-300 mb-1">{chapter.kicker}</div>
            <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight" style={headingFont}>
              {chapter.title} <span className="inline-block">{chapter.emoji}</span>
            </h2>
          </FadeUp>
        </div>

        <FadeUp>
          <p className="text-base md:text-lg text-white/75 max-w-3xl leading-relaxed">
            <Highlighted text={chapter.lead} />
          </p>
        </FadeUp>

        {demo && <FadeUp className="mt-7">{demo}</FadeUp>}

        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-4 md:gap-5 mt-7">
          <FadeUp>
            <StepChecklist steps={chapter.steps} storageKey={`${storagePrefix}-${chapter.id}`} />
          </FadeUp>

          <FadeUp delay={0.08}>
            <div className="space-y-4">
              <TiltCard max={6}>
                <div className="relative rounded-3xl p-[1.5px] overflow-hidden" style={{ background: GOLD }}>
                  <div className="rounded-[calc(1.5rem-1.5px)] bg-[hsl(var(--surface-card-dark))] p-5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[hsl(var(--success))]">💰 Aam rate</div>
                    <div className="text-3xl md:text-4xl font-black mt-1" style={{ ...goldText, ...headingFont }}>{chapter.rate.big}</div>
                    <p className="text-sm text-white/60 mt-2 leading-relaxed">{chapter.rate.text}</p>
                  </div>
                </div>
              </TiltCard>

              <div className="rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5">
                <h3 className="text-[11px] font-bold uppercase tracking-[0.16em] text-white/45 mb-3">Tools · kya karta hai</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-2">
                  {chapter.tools.map((t, i) => (
                    <motion.li
                      key={t.label}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20, delay: i * 0.04 }}
                    >
                      <a
                        href={t.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col h-full rounded-xl border border-[hsl(var(--neon-purple)/0.3)] bg-[hsl(var(--neon-purple)/0.06)] px-3 py-2.5 hover:border-amber-400 active:scale-95 transition-all"
                      >
                        <span className="flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-amber-200">
                          {t.label} <ExternalLink size={11} className="opacity-50" />
                        </span>
                        <span className="text-[12px] text-white/50 leading-snug">{t.does}</span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeUp>
        </div>

        <div className="grid md:grid-cols-3 gap-4 md:gap-5 mt-4 md:mt-5">
          <FadeUp>
            <div className="h-full rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5">
              <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/45 mb-2"><Users size={13} /> Clients kahan</h3>
              <p className="text-sm text-white/65 mb-3">{chapter.clients.text}</p>
              <div className="flex flex-wrap gap-2">
                {chapter.clients.links.map((l) => (
                  <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[12px] font-semibold text-amber-200 border border-amber-400/30 bg-amber-400/[0.06] hover:border-amber-400 transition-colors">
                    {l.label} <ExternalLink size={10} />
                  </a>
                ))}
              </div>
              {chapter.learn && (
                <div className="mt-4 pt-4 border-t border-white/[0.06]">
                  <h4 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/45 mb-2"><BookOpen size={13} /> Research</h4>
                  <ul className="space-y-1.5">
                    {chapter.learn.map((l) => (
                      <li key={l.label}>
                        <a href={l.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-[13px] text-[hsl(var(--neon-cyan))] hover:underline">
                          {l.label} <ExternalLink size={11} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </FadeUp>

          <FadeUp delay={0.06}>
            <div className="h-full rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5">
              <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white/45 mb-3"><Ruler size={13} /> Cheat sheet</h3>
              <dl className="space-y-2.5">
                {chapter.specs.map((s) => (
                  <div key={s.k} className="flex items-start justify-between gap-3 border-b border-dashed border-white/[0.08] pb-2 last:border-0 last:pb-0">
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-amber-300 shrink-0 pt-0.5">{s.k}</dt>
                    <dd className="text-sm text-white/80 text-right">{s.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </FadeUp>

          <FadeUp delay={0.12}>
            <div className="h-full flex flex-col rounded-3xl border border-[hsl(var(--neon-cyan)/0.3)] bg-[#0b0b14] p-5">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[hsl(var(--neon-cyan))]"><MessageSquareText size={13} /> {pitchLabel}</h3>
                <CopyButton text={chapter.dm} label="Copy" />
              </div>
              <p className="flex-1 font-mono text-[12.5px] leading-relaxed text-white/80 whitespace-pre-wrap">{chapter.dm}</p>
              <p className="text-[11px] text-white/35 mt-3">{'{brackets}'} mein apni details daalo.</p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Calculator -------------------------------- */

function formatQty(v: number, format: 'views' | 'count') {
  if (format === 'count') return String(v);
  if (v >= 100_000) return `${+(v / 100_000).toFixed(1)} lakh`;
  return `${Math.round(v / 1000)}K`;
}

function Slider({ label, value, display, min, max, step, onChange }: {
  label: string; value: number; display: string; min: number; max: number; step: number; onChange: (v: number) => void;
}) {
  return (
    <label className="block">
      <span className="flex items-center justify-between text-sm mb-2">
        <span className="text-white/60">{label}</span>
        <span className="font-mono font-bold text-white">{display}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-full appearance-none bg-white/10 cursor-pointer accent-amber-400"
        style={{ background: `linear-gradient(90deg, #F5B800 ${((value - min) / (max - min)) * 100}%, rgba(255,255,255,0.1) 0)` }}
      />
    </label>
  );
}

export function EarningsCalculator({ chapters, calculators, initialTab, layoutId }: {
  chapters: Chapter[];
  calculators: Record<ChapterId, ChapterCalc>;
  initialTab: ChapterId;
  /** Unique per page so the tab highlight animates only within this calculator. */
  layoutId: string;
}) {
  const [tab, setTab] = useState<ChapterId>(initialTab);
  const [values, setValues] = useState(() =>
    Object.fromEntries(Object.entries(calculators).map(([k, c]) => [k, { qty: c.qty.initial, rate: c.rate?.initial ?? 0 }])) as Record<ChapterId, { qty: number; rate: number }>,
  );
  const calc = calculators[tab];
  const v = values[tab];
  const monthly = calc.perUnit(v.qty, v.rate);
  const spring = useSpring(monthly, { stiffness: 90, damping: 20 });
  useEffect(() => { spring.set(monthly); }, [monthly, spring]);
  const monthlyText = useTransform(spring, (n) => rupees(n));
  const coins = Math.min(24, Math.max(1, Math.ceil(monthly / 4000)));
  const set = (patch: Partial<{ qty: number; rate: number }>) => setValues((all) => ({ ...all, [tab]: { ...all[tab], ...patch } }));

  return (
    <section id="calc" className="relative z-10 py-14 md:py-24 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-4xl mx-auto">
        <SectionHeading eyebrow="Earnings calculator" title="Kitna ban" accent="sakta hai?" gold description="Slider khiskao aur dekho mahine ka rough estimate. Sirf andaaza — guarantee nahi." />
        <FadeUp>
          <div className="rounded-3xl p-[1.5px] shimmer-border">
            <div className="rounded-[calc(1.5rem-1.5px)] bg-[hsl(var(--surface-card-dark))] p-5 md:p-8">
              <div role="tablist" aria-label="Service" className="grid grid-cols-3 gap-1 p-1 rounded-full bg-white/[0.04] border border-white/10 mb-7">
                {chapters.map((s) => {
                  const on = s.id === tab;
                  return (
                    <button key={s.id} role="tab" aria-selected={on} type="button" onClick={() => setTab(s.id)} className={`relative py-2 rounded-full text-[12px] sm:text-sm font-semibold transition-colors ${on ? 'text-black' : 'text-white/60 hover:text-white'}`}>
                      {on && <motion.span layoutId={layoutId} className="absolute inset-0 rounded-full" style={{ background: GOLD }} transition={{ type: 'spring', stiffness: 420, damping: 32 }} />}
                      <span className="relative">{s.emoji} {s.short}</span>
                    </button>
                  );
                })}
              </div>

              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-6">
                  <Slider label={calc.qty.label} value={v.qty} display={formatQty(v.qty, calc.qty.format)} min={calc.qty.min} max={calc.qty.max} step={calc.qty.step} onChange={(qty) => set({ qty })} />
                  {calc.rate && (
                    <Slider label={calc.rate.label} value={v.rate} display={rupees(v.rate)} min={calc.rate.min} max={calc.rate.max} step={calc.rate.step} onChange={(rate) => set({ rate })} />
                  )}
                  <p className="text-xs text-white/40 flex items-start gap-1.5"><Calculator size={13} className="shrink-0 mt-0.5" /> {calc.note}</p>
                </div>

                <div className="text-center rounded-2xl border border-amber-400/30 bg-amber-400/[0.05] p-6">
                  <div className="text-[11px] uppercase tracking-[0.18em] text-white/45">Har mahine (andaaza)</div>
                  <motion.div className="text-4xl sm:text-5xl font-black mt-2 tabular-nums" style={{ ...goldText, ...headingFont }}>{monthlyText}</motion.div>
                  <div className="text-sm text-white/50 mt-1">Saal bhar: {rupees(monthly * 12)}</div>
                  <div aria-hidden="true" className="flex flex-wrap justify-center gap-0.5 mt-4 min-h-[2.5rem]">
                    <AnimatePresence initial={false}>
                      {Array.from({ length: coins }, (_, i) => (
                        <motion.span key={i} initial={{ y: -20, opacity: 0, rotate: -90 }} animate={{ y: 0, opacity: 1, rotate: 0 }} exit={{ scale: 0, opacity: 0 }} transition={{ type: 'spring', stiffness: 400, damping: 18 }} className="text-lg">
                          🪙
                        </motion.span>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

/* ----------------------------------- FAQ ----------------------------------- */

export function FaqSection({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative z-10 py-14 md:py-24 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-3xl mx-auto">
        <SectionHeading eyebrow="Sawaal jawaab" title="Aapke" accent="sawaal" description="Comments mein jo sabse zyada pucha gaya." />
        <div className="space-y-3">
          {items.map((f, i) => {
            const on = open === i;
            return (
              <FadeUp key={f.q} delay={i * 0.04}>
                <div className={`rounded-2xl border transition-colors ${on ? 'border-amber-400/50 bg-amber-400/[0.04]' : 'border-white/10 bg-[hsl(var(--surface-card-dark))]'}`}>
                  <button type="button" onClick={() => setOpen(on ? null : i)} aria-expanded={on} className="w-full flex items-center justify-between gap-4 text-left px-5 py-4">
                    <span className="font-semibold text-white">{f.q}</span>
                    <motion.span animate={{ rotate: on ? 45 : 0 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${on ? 'text-black' : 'text-white/60 bg-white/[0.06]'}`} style={on ? { background: GOLD } : undefined}>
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

/* ----------------------------- Link directory ------------------------------ */

export function LinkDirectory({ groups, description }: { groups: LinkGroup[]; description: string }) {
  return (
    <section id="links" className="relative z-10 py-14 md:py-20 px-5 sm:px-6 scroll-mt-20">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow="Bookmark kar lo" title="Kaam ke" accent="links" gold description={description} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {groups.map((g, i) => (
            <FadeUp key={g.title} delay={i * 0.06} className="h-full">
              <TiltCard max={8} className="h-full">
                <div className="h-full rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 hover:border-amber-400/40 transition-colors">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-2xl">{g.emoji}</span>
                    <h3 className="font-bold text-white" style={headingFont}>{g.title}</h3>
                  </div>
                  <ul className="space-y-1">
                    {g.links.map((l) => (
                      <li key={l.label}>
                        {l.internal ? (
                          <Link to={l.url} className="group flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 -mx-2 text-sm text-white/75 hover:text-amber-200 hover:bg-white/[0.04] transition-colors">
                            {l.label} <ArrowRight size={13} className="opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                          </Link>
                        ) : (
                          <a href={l.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-2 rounded-lg px-2 py-1.5 -mx-2 text-sm text-white/75 hover:text-amber-200 hover:bg-white/[0.04] transition-colors">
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
