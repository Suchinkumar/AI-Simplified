import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, IndianRupee, Youtube } from 'lucide-react';
import TiltCard from '@/components/three-d/TiltCard';
import { episodes } from '@/lib/guides/ai-se-paise';

const GOLD = 'linear-gradient(135deg, #FFE27A 0%, #F5B800 45%, #FF9D00 100%)';

/** Resources card for the AI se Paise series: the newest episode up top, every episode listed. */
export default function AiSePaiseCard({ className = '' }: { className?: string }) {
  const navigate = useNavigate();
  const [latest] = episodes;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 14 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1200 }}
      className={className}
    >
      <TiltCard max={4}>
        <div
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('a, button')) return;
            navigate(latest.path);
          }}
          className="group relative rounded-3xl border border-amber-400/25 bg-[hsl(var(--surface-card-dark))] overflow-hidden cursor-pointer hover:border-amber-400/55 transition-colors shadow-[0_30px_90px_-40px_rgba(245,184,0,0.45)]"
        >
          <div aria-hidden="true" className="absolute -top-16 right-10 w-72 h-44 bg-amber-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative grid md:grid-cols-[1.3fr_1fr] gap-6 p-6 sm:p-8 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest text-black" style={{ background: GOLD }}>
                  <IndianRupee size={11} /> AI se Paise series
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-white/45">
                  <Youtube size={13} /> Naya: {latest.episode} · Hinglish
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 leading-tight" style={{ fontFamily: 'var(--font-heading)' }}>
                <span className="mr-2">{latest.emoji}</span>
                <span style={{ background: GOLD, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{latest.title}</span>
              </h3>
              <p className="text-sm md:text-base text-white/55 leading-relaxed mb-6 max-w-xl">{latest.blurb} Step-by-step process, tools, rates aur 30-day plan.</p>
              <Link
                to={latest.path}
                className="group/cta inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold text-black text-sm transition-transform hover:scale-105"
                style={{ background: GOLD }}
              >
                Pura process dekho
                <ArrowRight size={16} className="transition-transform group-hover/cta:translate-x-1" />
              </Link>
            </div>
            <ol className="space-y-2">
              {episodes.map((e, i) => (
                <motion.li key={e.path} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 + i * 0.08 }}>
                  <Link
                    to={e.path}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 hover:border-amber-400/50 hover:bg-amber-400/[0.04] transition-colors"
                  >
                    <span className="text-2xl">{e.emoji}</span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-widest text-amber-300">{e.episode}</span>
                      <span className="block text-sm font-semibold text-white leading-snug truncate">{e.title}</span>
                    </span>
                    <ArrowRight size={15} className="text-white/35 shrink-0" />
                  </Link>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </TiltCard>
    </motion.div>
  );
}
