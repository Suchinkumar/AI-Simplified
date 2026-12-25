import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { Helmet } from '@dr.pogodin/react-helmet';
import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring } from 'motion/react';
import {
  ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Code2, Download, ExternalLink, FileCode2,
  Folder, Github, Instagram, KeyRound, RefreshCw, ShieldCheck, Sparkles, Terminal, Wrench, Youtube,
} from 'lucide-react';
import CopyButton from '@/components/CopyButton';
import FadeUp from '@/components/FadeUp';
import FloatingShapes3D from '@/components/three-d/FloatingShapes3D';
import PipelineChain from '@/components/guides/PipelineChain';
import Helix3D from '@/components/three-d/Helix3D';
import TiltCard from '@/components/three-d/TiltCard';
import WaveGrid3D from '@/components/three-d/WaveGrid3D';
import Wireframe3D from '@/components/three-d/Wireframe3D';
import {
  GUIDE_HANDOUT_PATH, GUIDE_PATH, folderTree, goodToKnow, guideMeta, prompts, skills, tools, toolsFootnote, workflowSteps,
} from '@/lib/guides/claude-video-studio';
import { useJsonLdSiteUrl } from '@/lib/json-ld-site-url-context';
import { siteMeta, siteOgImageUrl } from '@/lib/site-meta';

const YOUTUBE_URL = 'https://www.youtube.com/@AI_Simplified67';
const INSTAGRAM_URL = 'https://instagram.com/aisimplifiedworld';

const SECTIONS = [
  { id: 'workflow', label: 'How it works' },
  { id: 'skills', label: 'Skills' },
  { id: 'tools', label: 'Tools' },
  { id: 'folders', label: 'Folders' },
  { id: 'prompts', label: 'Prompts' },
  { id: 'tips', label: 'Good to know' },
];

/** Smooth-scroll same-page section links (the site doesn't set global smooth scrolling, so route changes stay instant). */
function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.history.replaceState(window.history.state, '', `#${id}`);
}

const gradientText = (from: string, to: string): React.CSSProperties => ({
  background: `linear-gradient(135deg, hsl(var(${from})), hsl(var(${to})))`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
});

function SectionHeading({ eyebrow, title, accent, description, color = '--neon-cyan' }: {
  eyebrow: string; title: string; accent: string; description?: string; color?: string;
}) {
  return (
    <FadeUp className="text-center mb-12 md:mb-14">
      <span className="text-xs font-semibold uppercase tracking-[0.2em]" style={{ color: `hsl(var(${color}))` }}>{eyebrow}</span>
      <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-4" style={{ fontFamily: 'var(--font-heading)' }}>
        {title} <span style={gradientText(color, color === '--neon-purple' ? '--neon-cyan' : '--neon-purple')}>{accent}</span>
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
      style={{ scaleX, background: 'linear-gradient(90deg, hsl(var(--neon-purple)), hsl(var(--neon-cyan)), hsl(var(--neon-pink)))' }}
    />
  );
}

function SideNav() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label="On this page" className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-3">
      {SECTIONS.map((s) => {
        const on = active === s.id;
        return (
          <a key={s.id} href={`#${s.id}`} onClick={(e) => scrollToSection(e, s.id)} className="group flex items-center justify-end gap-3">
            <span className={`text-xs font-medium transition-all duration-300 ${on ? 'text-white opacity-100 translate-x-0' : 'text-white/40 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`}>
              {s.label}
            </span>
            <span className="relative flex items-center justify-center w-3 h-3">
              {on && (
                <motion.span
                  layoutId="guide-nav-dot"
                  className="absolute inset-0 rounded-full"
                  style={{ background: 'hsl(var(--neon-cyan))', boxShadow: '0 0 12px hsl(var(--neon-cyan))' }}
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span className={`w-1.5 h-1.5 rounded-full ${on ? 'bg-transparent' : 'bg-white/25 group-hover:bg-white/60'}`} />
            </span>
          </a>
        );
      })}
    </nav>
  );
}

function Hero() {
  const stats = [
    { value: String(skills.length), label: 'skills' },
    { value: String(tools.length), label: 'tools' },
    { value: '1', label: 'paid piece' },
    { value: String(prompts.length), label: 'ready prompts' },
  ];
  return (
    <section className="relative z-10 pt-28 md:pt-36 pb-16 px-6 overflow-hidden">
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none inset-0">
        <div className="absolute top-10 left-1/4 w-[520px] h-[360px] bg-[hsl(var(--neon-purple)/0.09)] rounded-full blur-3xl" />
        <div className="absolute top-40 right-1/4 w-[380px] h-[280px] bg-[hsl(var(--neon-cyan)/0.06)] rounded-full blur-3xl" />
        <FloatingShapes3D className="absolute inset-0 w-full h-full" count={9} />
      </div>
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none right-[-6rem] top-20 w-72 h-72 md:w-[28rem] md:h-[28rem] opacity-50">
        <Wireframe3D shape="knot" color="168, 85, 247" accent="34, 211, 238" speed={0.9} className="w-full h-full" />
      </div>
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none left-[-4rem] bottom-0 w-48 h-[26rem] opacity-35 hidden md:block">
        <Helix3D color="34, 211, 238" accent="236, 72, 153" className="w-full h-full" />
      </div>

      <div className="max-w-5xl mx-auto text-center">
        <motion.nav
          aria-label="Breadcrumb"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-1.5 text-xs text-white/40 mb-6"
        >
          <Link to="/resources" className="hover:text-white transition-colors">Resources</Link>
          <ChevronRight size={12} />
          <span className="text-white/70">Guides</span>
        </motion.nav>

        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[hsl(var(--neon-pink)/0.35)] bg-[hsl(var(--neon-pink)/0.08)] text-[hsl(var(--neon-pink))] text-xs sm:text-sm font-medium mb-6"
        >
          <Sparkles size={14} />
          {guideMeta.eyebrow}
        </motion.span>

        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.05]" style={{ fontFamily: 'var(--font-heading)' }}>
          {['My', 'Claude', 'Code'].map((w, i) => (
            <motion.span
              key={w}
              initial={{ opacity: 0, y: 40, rotateX: -70 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.08 }}
              style={{ transformPerspective: 800, display: 'inline-block' }}
              className="text-white mr-[0.25em]"
            >
              {w}
            </motion.span>
          ))}
          <br className="hidden sm:block" />
          <motion.span
            initial={{ opacity: 0, y: 40, rotateX: -70 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.38 }}
            style={{ ...gradientText('--neon-purple', '--neon-cyan'), transformPerspective: 800, display: 'inline-block' }}
          >
            Editing Studio
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-base md:text-lg text-white/60 max-w-2xl mx-auto mb-9 leading-relaxed"
        >
          {guideMeta.lede}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.62 }}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          <a
            href="#prompts"
            onClick={(e) => scrollToSection(e, 'prompts')}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_28px_hsl(var(--neon-purple)/0.5)]"
            style={{ background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-blue)))' }}
          >
            Get the prompts
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={GUIDE_HANDOUT_PATH}
            download="claude-code-video-studio.html"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-white/85 border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/30 transition-all"
          >
            <Download size={16} />
            Download the handout
          </a>
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto mb-14">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.75 + i * 0.07 }}
              className="rounded-2xl border border-white/10 bg-white/[0.03] py-3 backdrop-blur-sm"
            >
              <div className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>{s.value}</div>
              <div className="text-[11px] uppercase tracking-wider text-white/45">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark)/0.7)] backdrop-blur-md p-5 md:p-7">
          <div className="text-[11px] uppercase tracking-[0.2em] text-white/40 mb-5 text-center">The whole studio, in one line</div>
          <PipelineChain />
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 22 });

  return (
    <section id="workflow" className="relative z-10 py-20 md:py-28 px-6 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="How it works"
          title="Script in,"
          accent="MP4 out"
          description="Six steps from a text file to a finished reel. You do the first two; Claude and the tools do the rest."
        />
        <div ref={ref} className="relative">
          <div aria-hidden="true" className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-white/[0.07] rounded-full" />
          <motion.div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[2px] origin-top rounded-full"
            style={{ x: '-50%', scaleY: fill, background: 'linear-gradient(180deg, hsl(var(--neon-purple)), hsl(var(--neon-cyan)), hsl(var(--neon-pink)))', boxShadow: '0 0 12px hsl(var(--neon-purple) / 0.6)' }}
          />
          <ol className="space-y-8 md:space-y-12">
            {workflowSteps.map((step, i) => {
              const right = i % 2 === 1;
              return (
                <li key={step.title} className="relative pl-14 md:pl-0 md:grid md:grid-cols-2 md:gap-14">
                  <motion.div
                    initial={{ scale: 0.4, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: '-35% 0px -35% 0px' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                    className="absolute left-5 md:left-1/2 top-4 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white z-10"
                    style={{ x: '-50%', background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-cyan)))', boxShadow: '0 0 0 6px hsl(var(--surface-midnight)), 0 0 24px hsl(var(--neon-purple) / 0.55)' }}
                  >
                    {i + 1}
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: right ? 60 : -60, rotateY: right ? -18 : 18 }}
                    whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformPerspective: 1000 }}
                    className={right ? 'md:col-start-2' : 'md:col-start-1 md:text-right'}
                  >
                    <TiltCard max={8}>
                      <div className="rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 md:p-6 hover:border-[hsl(var(--neon-purple)/0.4)] transition-colors">
                        <div className="text-[11px] uppercase tracking-[0.18em] text-[hsl(var(--neon-cyan))] mb-1.5">Step {i + 1}</div>
                        <h3 className="text-lg md:text-xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-heading)' }}>{step.title}</h3>
                        <p className="text-sm text-white/55 leading-relaxed">{step.body}</p>
                      </div>
                    </TiltCard>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="relative z-10 py-20 md:py-28 px-6 overflow-hidden scroll-mt-20">
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none left-[-6rem] top-1/3 w-64 h-64 md:w-80 md:h-80 opacity-40">
        <Wireframe3D shape="icosahedron" color="34, 211, 238" accent="168, 85, 247" speed={1.2} className="w-full h-full" />
      </div>
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="The skill rack"
          title="Skills that turn Claude into"
          accent="an editor"
          color="--neon-purple"
          description="Each skill is made by a different developer. Install the ones you need; links go to the original repos."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, i) => {
            const working = skill.status === 'working';
            return (
              <FadeUp key={skill.name} delay={(i % 3) * 0.08} className="h-full">
                <TiltCard max={10} className="h-full">
                  <article className="group h-full flex flex-col rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 hover:border-[hsl(var(--neon-purple)/0.45)] hover:shadow-[0_0_40px_hsl(var(--neon-purple)/0.12)] transition-all duration-300 overflow-hidden">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 bg-[hsl(var(--neon-purple)/0.15)] text-[hsl(var(--neon-purple))] group-hover:rotate-12 transition-transform duration-300">
                          <Code2 size={17} />
                        </div>
                        <h3 className="font-mono font-bold text-white truncate">{skill.name}</h3>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border shrink-0 ${
                          working
                            ? 'text-[hsl(var(--success))] bg-[hsl(var(--success)/0.1)] border-[hsl(var(--success)/0.3)]'
                            : 'text-amber-300 bg-amber-300/10 border-amber-300/30'
                        }`}
                      >
                        <span className="relative flex w-1.5 h-1.5">
                          <span className={`absolute inset-0 rounded-full animate-ping ${working ? 'bg-[hsl(var(--success))]' : 'bg-amber-300'}`} />
                          <span className={`relative w-1.5 h-1.5 rounded-full ${working ? 'bg-[hsl(var(--success))]' : 'bg-amber-300'}`} />
                        </span>
                        {working ? 'Working' : 'Needs one install'}
                      </span>
                    </div>

                    {skill.repo ? (
                      <a
                        href={skill.repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-[hsl(var(--neon-cyan))] transition-colors mb-3 break-all"
                      >
                        <Github size={12} className="shrink-0" />
                        {skill.repo.label}
                      </a>
                    ) : (
                      <span className="text-xs text-white/40 mb-3">{skill.repoNote}</span>
                    )}

                    <p className="text-sm text-white/60 leading-relaxed mb-4 flex-1">{skill.description}</p>

                    {skill.commands.length > 0 && (
                      <div className="space-y-2">
                        {skill.commands.map((cmd) => (
                          <div key={cmd} className="flex items-center gap-2 rounded-xl bg-black/40 border border-white/[0.07] pl-3 pr-1.5 py-1.5">
                            <Terminal size={12} className="text-[hsl(var(--neon-cyan))] shrink-0" />
                            <code className="flex-1 min-w-0 text-[12px] text-white/80 font-mono overflow-x-auto whitespace-nowrap [scrollbar-width:none]">{cmd}</code>
                            <CopyButton text={cmd} />
                          </div>
                        ))}
                      </div>
                    )}
                    {skill.note && <p className="text-xs text-white/40 mt-3">{skill.note}</p>}
                  </article>
                </TiltCard>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Tools() {
  const meterRef = useRef<HTMLDivElement>(null);
  const meterIn = useInView(meterRef, { once: true, margin: '-60px' });

  return (
    <section id="tools" className="relative z-10 py-20 md:py-28 px-6 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Under the hood"
          title="The tools that make"
          accent="the pixels"
          color="--neon-blue"
          description="Claude plans and writes code. These do the actual rendering, encoding and mixing."
        />

        <FadeUp className="rounded-3xl border border-white/10 bg-[hsl(var(--surface-card-dark))] overflow-hidden">
          <div className="hidden md:grid grid-cols-[1.1fr_2fr_auto] gap-6 px-6 py-3 text-[11px] uppercase tracking-[0.18em] text-white/35 border-b border-white/[0.07]">
            <span>Tool</span><span>Its job</span><span className="text-right w-36">Cost</span>
          </div>
          <ul>
            {tools.map((tool, i) => (
              <motion.li
                key={tool.name}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="group grid grid-cols-[1fr_auto] md:grid-cols-[1.1fr_2fr_auto] gap-x-6 gap-y-1 px-5 md:px-6 py-4 border-b border-white/[0.05] last:border-b-0 hover:bg-white/[0.025] transition-colors"
              >
                <a href={tool.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-white group-hover:text-[hsl(var(--neon-cyan))] transition-colors">
                  {tool.name}
                  <ExternalLink size={12} className="opacity-40" />
                </a>
                <span className="md:col-start-3 md:row-start-1 justify-self-end md:w-36 md:text-right">
                  <span
                    className={`inline-flex px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                      tool.free
                        ? 'text-[hsl(var(--success))] bg-[hsl(var(--success)/0.1)] border-[hsl(var(--success)/0.25)]'
                        : 'text-[hsl(var(--neon-pink))] bg-[hsl(var(--neon-pink)/0.1)] border-[hsl(var(--neon-pink)/0.3)]'
                    }`}
                  >
                    {tool.cost}
                  </span>
                </span>
                <span className="col-span-2 md:col-span-1 md:col-start-2 md:row-start-1 text-sm text-white/55">{tool.job}</span>
              </motion.li>
            ))}
          </ul>
        </FadeUp>

        <FadeUp className="mt-8">
          <div ref={meterRef} className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <div className="flex gap-1.5 shrink-0" aria-hidden="true">
              {tools.map((tool, i) => (
                <motion.span
                  key={tool.name}
                  initial={{ scaleY: 0.2, opacity: 0.2 }}
                  animate={meterIn ? { scaleY: 1, opacity: 1 } : undefined}
                  transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.1 + i * 0.1 }}
                  className="w-6 h-8 rounded-md origin-bottom"
                  style={{
                    background: tool.free ? 'hsl(var(--success) / 0.75)' : 'hsl(var(--neon-pink))',
                    boxShadow: tool.free ? undefined : '0 0 16px hsl(var(--neon-pink) / 0.6)',
                  }}
                />
              ))}
            </div>
            <p className="text-sm text-white/55 text-center sm:text-left">{toolsFootnote}</p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

function FolderTree() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const reduce = useReducedMotion();

  return (
    <section id="folders" className="relative z-10 py-20 md:py-28 px-6 overflow-hidden scroll-mt-20">
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none right-[-5rem] top-1/4 w-60 h-60 md:w-72 md:h-72 opacity-40">
        <Wireframe3D shape="cube" color="236, 72, 153" accent="34, 211, 238" speed={0.8} className="w-full h-full" />
      </div>
      <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_1.35fr] gap-10 lg:gap-14 items-center">
        <FadeUp>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[hsl(var(--neon-pink))]">Folder layout</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-5" style={{ fontFamily: 'var(--font-heading)' }}>
            Give Claude <span style={gradientText('--neon-pink', '--neon-purple')}>a tidy desk</span>
          </h2>
          <p className="text-white/55 leading-relaxed mb-4">
            Claude works best when every input has an obvious home. Create these folders once, drop your files in, and open
            Claude Code inside <code className="font-mono text-white/80">video/</code>.
          </p>
          <p className="text-white/55 leading-relaxed">
            Claude writes <code className="font-mono text-white/80">beats.js</code> and <code className="font-mono text-white/80">world.js</code> itself.
            You only bring the script and the references.
          </p>
        </FadeUp>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40, rotateX: 18, rotateY: -12 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0, rotateY: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformPerspective: 1200 }}
        >
          <TiltCard max={6}>
            <div className="rounded-2xl border border-white/10 bg-[#0b0b14] shadow-[0_30px_80px_-20px_hsl(var(--neon-purple)/0.35)] overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.07] bg-white/[0.02]">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 text-xs text-white/40 font-mono">~/video</span>
              </div>
              <pre className="p-5 text-[12px] sm:text-[13px] leading-7 font-mono overflow-x-auto">
                {folderTree.map((line, i) => (
                  <motion.div
                    key={line.prefix + line.name}
                    initial={reduce ? false : { opacity: 0, x: -14 }}
                    animate={inView ? { opacity: 1, x: 0 } : undefined}
                    transition={{ duration: 0.35, delay: 0.25 + i * 0.09 }}
                    className="whitespace-pre flex items-center"
                  >
                    <span className="text-white/25">{line.prefix}</span>
                    {line.folder ? (
                      <Folder size={13} className="mr-1.5 text-[hsl(var(--neon-cyan))] shrink-0" />
                    ) : (
                      <FileCode2 size={13} className="mr-1.5 text-[hsl(var(--neon-purple))] shrink-0" />
                    )}
                    <span className={line.folder ? 'text-[hsl(var(--neon-cyan))]' : 'text-white/85'}>{line.name}</span>
                    {line.comment && <span className="text-white/30 ml-3"># {line.comment}</span>}
                  </motion.div>
                ))}
                <span className="inline-block w-2 h-4 bg-[hsl(var(--neon-cyan))] align-middle caret-blink" aria-hidden="true" />
              </pre>
            </div>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  );
}

function Prompts() {
  const [activeId, setActiveId] = useState(prompts[0].id);
  const active = prompts.find((p) => p.id === activeId) ?? prompts[0];
  const panelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(panelRef, { once: true, margin: '-120px' });
  const reduce = useReducedMotion();
  // Full text on first paint (SSR, no-JS, reduced motion); typed out once in view and on every tab switch.
  const [typed, setTyped] = useState(active.text.length);
  const typingKey = inView ? activeId : null;

  useEffect(() => {
    if (!typingKey || reduce) {
      setTyped(active.text.length);
      return;
    }
    setTyped(0);
    const total = active.text.length;
    const step = Math.max(2, Math.ceil(total / 70));
    const id = setInterval(() => {
      setTyped((n) => {
        const next = Math.min(total, n + step);
        if (next >= total) clearInterval(id);
        return next;
      });
    }, 16);
    return () => clearInterval(id);
  }, [typingKey, reduce, active.text.length]);

  const done = typed >= active.text.length;
  const allPrompts = prompts.map((p) => `# ${p.label}\n${p.text}`).join('\n\n');

  return (
    <section id="prompts" className="relative z-10 py-20 md:py-28 px-6 overflow-hidden scroll-mt-20">
      <div aria-hidden="true" className="absolute -z-10 pointer-events-none inset-x-0 bottom-0 h-[45%] opacity-50">
        <WaveGrid3D color="168, 85, 247" accent="34, 211, 238" className="w-full h-full" />
      </div>
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          eyebrow="Copy & paste"
          title="The"
          accent="prompts"
          color="--neon-purple"
          description="Start with the starter reel prompt. The others cover the jobs I use each skill for. Swap the file names for yours."
        />

        <FadeUp>
          <div role="tablist" aria-label="Prompts" className="flex gap-2 overflow-x-auto pb-2 mb-5 -mx-6 px-6 md:mx-0 md:px-0 md:flex-wrap md:justify-center [scrollbar-width:none]">
            {prompts.map((p) => {
              const on = p.id === activeId;
              return (
                <button
                  key={p.id}
                  role="tab"
                  aria-selected={on}
                  aria-controls="prompt-panel"
                  onClick={() => {
                    if (inView && !reduce && p.id !== activeId) setTyped(0);
                    setActiveId(p.id);
                  }}
                  className={`relative shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${on ? 'text-white' : 'text-white/50 hover:text-white/85'}`}
                >
                  {on && (
                    <motion.span
                      layoutId="prompt-tab"
                      className="absolute inset-0 rounded-full"
                      style={{ background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-blue)))', boxShadow: '0 0 20px hsl(var(--neon-purple) / 0.45)' }}
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative">{p.label}</span>
                </button>
              );
            })}
          </div>

          <div ref={panelRef} className="relative rounded-3xl p-[1.5px] shimmer-border">
            <div id="prompt-panel" role="tabpanel" className="rounded-[calc(1.5rem-1.5px)] bg-[#0b0b14] overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/[0.07] bg-white/[0.02]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="min-w-0"
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-white">{active.label}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono text-[hsl(var(--neon-cyan))] bg-[hsl(var(--neon-cyan)/0.1)] border border-[hsl(var(--neon-cyan)/0.25)]">{active.skill}</span>
                    </div>
                    <p className="text-xs text-white/45 mt-0.5">{active.description}</p>
                  </motion.div>
                </AnimatePresence>
                <CopyButton text={active.text} label="Copy prompt" size="md" />
              </div>
              <div className="relative p-5 md:p-7">
                <span className="absolute left-5 md:left-7 top-5 md:top-7 text-[hsl(var(--neon-purple))] font-mono text-sm select-none" aria-hidden="true">&gt;</span>
                <p className="pl-5 font-mono text-[13px] md:text-[15px] leading-relaxed whitespace-pre-wrap text-white/90 min-h-[10rem]">
                  {active.text.slice(0, typed)}
                  {!done && <span className="inline-block w-2 h-4 -mb-0.5 bg-[hsl(var(--neon-cyan))] caret-blink" aria-hidden="true" />}
                  <span className="text-transparent select-none" aria-hidden="true">{active.text.slice(typed)}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <CopyButton text={allPrompts} label={`Copy all ${prompts.length} prompts`} size="md" />
          </div>
        </FadeUp>
      </div>
    </section>
  );
}

const TIP_ICONS = [Code2, RefreshCw, ShieldCheck, KeyRound];

function GoodToKnow() {
  return (
    <section id="tips" className="relative z-10 py-20 md:py-28 px-6 scroll-mt-20">
      <div className="max-w-5xl mx-auto">
        <SectionHeading eyebrow="Before you start" title="Good" accent="to know" color="--neon-cyan" />
        <div className="grid sm:grid-cols-2 gap-4">
          {goodToKnow.map((tip, i) => {
            const Icon = TIP_ICONS[i % TIP_ICONS.length];
            return (
              <FadeUp key={tip} delay={i * 0.08}>
                <TiltCard max={8}>
                  <div className="flex gap-4 rounded-2xl border border-white/10 bg-[hsl(var(--surface-card-dark))] p-5 hover:border-[hsl(var(--neon-cyan)/0.4)] transition-colors">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-[hsl(var(--neon-cyan)/0.12)] text-[hsl(var(--neon-cyan))]">
                      <Icon size={18} />
                    </div>
                    <p className="text-sm text-white/65 leading-relaxed">{tip}</p>
                  </div>
                </TiltCard>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ClosingCta() {
  return (
    <section className="relative z-10 pb-28 px-6">
      <FadeUp className="max-w-3xl mx-auto">
        <div className="relative rounded-3xl border border-[hsl(var(--neon-purple)/0.25)] bg-[hsl(var(--surface-card-dark))] p-8 md:p-12 text-center overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-80 h-40 bg-[hsl(var(--neon-purple)/0.12)] rounded-full blur-3xl" />
          </div>
          <div className="relative">
            <CheckCircle2 size={34} className="mx-auto mb-4 text-[hsl(var(--success))]" />
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
              Made by <span style={gradientText('--neon-purple', '--neon-cyan')}>@AI_Simplified67</span>
            </h2>
            <p className="text-white/55 mb-8 max-w-md mx-auto">Follow for more AI workflows, explained simply.</p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-red-600 text-white text-sm font-semibold hover:bg-red-500 hover:scale-105 transition-all">
                <Youtube size={16} /> YouTube
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-white text-sm font-semibold hover:scale-105 transition-all" style={{ background: 'linear-gradient(135deg, hsl(var(--neon-pink)), hsl(var(--neon-purple)))' }}>
                <Instagram size={16} /> Instagram
              </a>
              <a href={GUIDE_HANDOUT_PATH} download="claude-code-video-studio.html" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 text-white/85 text-sm font-semibold hover:bg-white/[0.06] transition-all">
                <Download size={16} /> Handout
              </a>
            </div>
            <Link to="/resources" className="inline-flex items-center gap-1.5 mt-8 text-sm text-white/45 hover:text-white transition-colors">
              <ArrowLeft size={14} /> Back to all resources
            </Link>
            <p className="text-xs text-white/30 mt-6 flex items-center justify-center gap-1.5">
              <Wrench size={12} /> Skills and repos belong to their creators; links go to their original pages.
            </p>
          </div>
        </div>
      </FadeUp>
    </section>
  );
}

export default function ClaudeVideoStudioPage() {
  const siteUrl = useJsonLdSiteUrl();
  const ogImage = siteOgImageUrl(siteUrl);
  const url = `${siteUrl}${GUIDE_PATH}`;
  const title = 'Claude Code Video Editing Setup Guide — AI Simplified';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HowTo',
        '@id': `${url}#howto`,
        name: guideMeta.shortTitle,
        description: guideMeta.description,
        url,
        image: ogImage,
        author: { '@id': `${siteUrl}/#organization` },
        tool: tools.map((t) => ({ '@type': 'HowToTool', name: t.name })),
        step: workflowSteps.map((s, i) => ({
          '@type': 'HowToStep',
          position: i + 1,
          name: s.title,
          text: s.body,
          url: `${url}#workflow`,
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Resources', item: `${siteUrl}/resources` },
          { '@type': 'ListItem', position: 3, name: guideMeta.shortTitle, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={guideMeta.description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={guideMeta.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:width" content={String(siteMeta.ogImageWidth)} />
        <meta property="og:image:height" content={String(siteMeta.ogImageHeight)} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={guideMeta.description} />
        <meta name="twitter:image" content={ogImage} />
        <script type="application/ld+json">{JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
      </Helmet>

      <ReadingProgress />
      <SideNav />

      <main className="relative min-h-screen overflow-x-hidden">
        <Hero />
        <Workflow />
        <Skills />
        <Tools />
        <FolderTree />
        <Prompts />
        <GoodToKnow />
        <ClosingCta />
      </main>
    </>
  );
}
