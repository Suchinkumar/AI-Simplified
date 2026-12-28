import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, IndianRupee, Youtube } from 'lucide-react';
import TiltCard from '@/components/three-d/TiltCard';
import type { Episode } from '@/lib/guides/ai-se-paise';

const GOLD = 'linear-gradient(135deg, #FFE27A 0%, #F5B800 45%, #FF9D00 100%)';

/** Resources card for one AI se Paise episode. */
export default function AiSePaiseCard({ episode, latest = false, className = '' }: { episode: Episode; latest?: boolean; className?: string }) {
  const navigate = useNavigate();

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
            if ((e.target as HTMLElement).closest('a, button')) return;
            navigate(episode.path);
          }}
          className="group relative rounded-3xl border border-amber-400/25 bg-[hsl(var(--surface-card-dark))] overflow-hidden cursor-pointer hover:border-amber-400/55 transition-colors shadow-[0_30px_90px_-40px_rgba(245,184,0,0.45)]"
        >
          <div aria-hidden="true" className="absolute -top-16 right-10 w-72 h-44 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative grid md:grid-cols-[1.4fr_1fr] gap-6 p-6 sm:p-8 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest text-black" style={{ background: GOLD }}>
                  <IndianRupee size={11} /> AI se Paise
                </span>
                {latest && (
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white" style={{ background: 'linear-gradient(135deg, hsl(var(--neon-pink)), hsl(var(--neon-purple)))' }}>
                    Naya
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 text-xs text-white/45">
                  <Youtube size={13} /> {episode.episode} · Hinglish
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                {episode.headline.lead}{' '}
                <span style={{ background: GOLD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{episode.headline.accent}</span>
              </h3>
              <p className="text-sm md:text-base text-white/55 leading-relaxed mb-6 max-w-xl">
                {episode.blurb} Step-by-step process, tools, honest earnings aur 30-day plan.
              </p>
              <Link
                to={episode.path}
                className="group/cta inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-black text-sm transition-transform hover:scale-105"
                style={{ background: GOLD }}
              >
                Pura process dekho
                <ArrowRight size={16} className="transition-transform group-hover/cta:translate-x-1" />
              </Link>
            </div>
            <ol className="grid grid-cols-3 md:grid-cols-1 gap-2">
              {episode.items.map((m, i) => (
                <motion.li
                  key={m.num}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex flex-col md:flex-row items-center gap-1 md:gap-3 rounded-2xl border border-white/10 bg-black/25 px-3 py-3 text-center md:text-left group-hover:border-white/15"
                >
                  <span className="text-xl">{m.emoji}</span>
                  <span className="font-mono text-[11px] text-amber-300">{m.num}</span>
                  <span className="text-[12px] md:text-sm font-semibold text-white leading-tight">{m.short}</span>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}
