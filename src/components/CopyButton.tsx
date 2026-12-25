import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Clipboard API is blocked on insecure origins and some in-app browsers.
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }
}

export default function CopyButton({
  text,
  label = 'Copy',
  className = '',
  size = 'sm',
}: {
  text: string;
  label?: string;
  className?: string;
  size?: 'sm' | 'md';
}) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = async () => {
    const ok = await copyText(text);
    setState(ok ? 'copied' : 'failed');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState('idle'), 1800);
  };

  const pad = size === 'md' ? 'px-4 py-2 text-sm' : 'px-3 py-1.5 text-xs';
  const copied = state === 'copied';

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileTap={{ scale: 0.92 }}
      aria-label={copied ? 'Copied' : `${label} to clipboard`}
      className={
        `relative inline-flex items-center gap-1.5 rounded-lg border font-semibold transition-colors duration-200 shrink-0 ${pad} ` +
        (copied
          ? 'border-[hsl(var(--success)/0.5)] bg-[hsl(var(--success)/0.12)] text-[hsl(var(--success))]'
          : 'border-[hsl(var(--neon-purple)/0.35)] bg-[hsl(var(--neon-purple)/0.1)] text-white/85 hover:bg-[hsl(var(--neon-purple)/0.2)] hover:border-[hsl(var(--neon-purple)/0.6)]') +
        ` ${className}`
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={state}
          initial={{ opacity: 0, y: 6, scale: 0.6 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.6 }}
          transition={{ duration: 0.16 }}
          className="inline-flex items-center gap-1.5"
        >
          {copied ? <Check size={size === 'md' ? 15 : 13} /> : <Copy size={size === 'md' ? 15 : 13} />}
          {copied ? 'Copied!' : state === 'failed' ? 'Select & copy' : label}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
