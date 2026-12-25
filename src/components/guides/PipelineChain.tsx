import { Fragment } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Clapperboard, Cpu, FileText, Puzzle, Sparkles, type LucideIcon } from 'lucide-react';
import { pipeline } from '@/lib/guides/claude-video-studio';

const KIND_STYLE: Record<(typeof pipeline)[number]['kind'], { icon: LucideIcon; color: string }> = {
  input: { icon: FileText, color: 'var(--neon-blue)' },
  claude: { icon: Sparkles, color: 'var(--neon-purple)' },
  step: { icon: Puzzle, color: 'var(--neon-cyan)' },
  output: { icon: Clapperboard, color: 'var(--neon-pink)' },
};

/** Animated "inputs → Claude → skills → tools → MP4" chain with packets flowing along the connectors. */
export default function PipelineChain({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div className={`flex flex-col items-stretch ${compact ? '' : 'lg:flex-row lg:items-center'} ${className}`}>
      {pipeline.map((node, i) => {
        const style = KIND_STYLE[node.kind];
        const Icon = node.kind === 'step' && i === 3 ? Cpu : style.icon;
        const isClaude = node.kind === 'claude';
        return (
          <Fragment key={node.label}>
            {i > 0 && (
              <>
                <div
                  aria-hidden="true"
                  className={`flow-y mx-auto w-[2px] ${compact ? 'h-4' : 'h-6 lg:hidden'} bg-gradient-to-b from-white/5 via-white/20 to-white/5`}
                  style={{ '--flow-delay': `${i * 0.35}s` } as React.CSSProperties}
                />
                {!compact && <div
                  aria-hidden="true"
                  className="flow-x hidden lg:block flex-1 min-w-4 h-[2px] bg-gradient-to-r from-white/5 via-white/20 to-white/5"
                  style={{ '--flow-delay': `${i * 0.35}s` } as React.CSSProperties}
                />}
              </>
            )}
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.6, rotateY: -50 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.15 + i * 0.12 }}
              style={{ transformPerspective: 600 }}
              className="relative shrink-0 self-center"
            >
              {isClaude && !reduce && (
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-xl"
                  style={{ border: `1px solid hsl(${style.color})` }}
                  animate={{ scale: [1, 1.35], opacity: [0.7, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                />
              )}
              <div
                className={`relative flex items-center gap-2 rounded-xl border font-semibold whitespace-nowrap ${compact ? 'px-2.5 py-1.5 text-[11px]' : 'px-3.5 py-2.5 text-sm'}`}
                style={{
                  color: isClaude ? 'white' : `hsl(${style.color})`,
                  background: isClaude
                    ? `linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-blue)))`
                    : `hsl(${style.color} / 0.08)`,
                  borderColor: isClaude ? 'transparent' : `hsl(${style.color} / 0.35)`,
                  boxShadow: isClaude ? '0 0 28px hsl(var(--neon-purple) / 0.45)' : undefined,
                }}
              >
                <Icon size={compact ? 12 : 15} />
                {node.label}
              </div>
            </motion.div>
          </Fragment>
        );
      })}
    </div>
  );
}
