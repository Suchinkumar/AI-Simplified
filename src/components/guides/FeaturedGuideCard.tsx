import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Clapperboard, Sparkles } from 'lucide-react';
import CopyButton from '@/components/CopyButton';
import PipelineChain from '@/components/guides/PipelineChain';
import TiltCard from '@/components/three-d/TiltCard';
import Wireframe3D from '@/components/three-d/Wireframe3D';
import { GUIDE_PATH, guideMeta, prompts, skills } from '@/lib/guides/claude-video-studio';

export default function FeaturedGuideCard({ className = '' }: { className?: string }) {
  const navigate = useNavigate();
  const chips = [`${skills.length} skills`, `${prompts.length} copy-paste prompts`, 'Free tools', 'Folder layout'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 14 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1200 }}
      className={className}
    >
      <TiltCard max={5}>
        <div
          onClick={(e) => {
            // The whole card opens the guide; its own links and buttons keep their behaviour.
            if ((e.target as HTMLElement).closest('a, button')) return;
            navigate(GUIDE_PATH);
          }}
          className="group relative rounded-3xl p-[1.5px] shimmer-border shadow-[0_30px_90px_-30px_hsl(var(--neon-purple)/0.55)] cursor-pointer"
        >
          <div className="relative rounded-[calc(1.5rem-1.5px)] bg-[hsl(var(--surface-card-dark))] overflow-hidden">
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
              <div className="absolute -top-16 left-10 w-80 h-48 bg-[hsl(var(--neon-purple)/0.14)] rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-10 w-72 h-40 bg-[hsl(var(--neon-cyan)/0.08)] rounded-full blur-3xl" />
            </div>

            <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-8 p-6 sm:p-8 md:p-10 items-center">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest text-white" style={{ background: 'linear-gradient(135deg, hsl(var(--neon-pink)), hsl(var(--neon-purple)))' }}>
                    <Sparkles size={11} /> New guide
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-white/45">
                    <Clapperboard size={13} /> Video editing with AI
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3 leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                  {guideMeta.title.replace('Editing Studio', '')}
                  <span style={{ background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-cyan)))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    Editing Studio
                  </span>
                </h3>
                <p className="text-sm md:text-base text-white/55 leading-relaxed mb-5 max-w-xl">
                  How I turn Claude Code into a video editor: every skill and repo, install commands, the folder layout, and the exact prompts I use for my reels.
                </p>
                <div className="flex flex-wrap gap-2 mb-7">
                  {chips.map((c, i) => (
                    <motion.span
                      key={c}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ type: 'spring', stiffness: 300, damping: 18, delay: 0.3 + i * 0.07 }}
                      className="px-3 py-1 rounded-full text-xs text-white/70 border border-white/10 bg-white/[0.04]"
                    >
                      {c}
                    </motion.span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={GUIDE_PATH}
                    className="group/cta inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white text-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_28px_hsl(var(--neon-purple)/0.5)]"
                    style={{ background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-blue)))' }}
                  >
                    Open the guide
                    <ArrowRight size={16} className="transition-transform group-hover/cta:translate-x-1" />
                  </Link>
                  <CopyButton text={prompts[0].text} label="Copy starter prompt" size="md" />
                </div>
              </div>

              <div className="relative rounded-2xl border border-white/[0.08] bg-black/30 p-5 overflow-hidden">
                <div aria-hidden="true" className="absolute -right-12 -bottom-12 w-52 h-52 opacity-40 pointer-events-none">
                  <Wireframe3D shape="torus" color="168, 85, 247" accent="34, 211, 238" speed={1.1} className="w-full h-full" />
                </div>
                <PipelineChain compact className="relative" />
              </div>
            </div>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}
