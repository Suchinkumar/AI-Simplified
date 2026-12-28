import { useCallback, useEffect, useState, type CSSProperties } from 'react';
import { fireBurst } from '@/components/three-d/ClickBurst3D';

export const GOLD = 'linear-gradient(135deg, #FFE27A 0%, #F5B800 45%, #FF9D00 100%)';

export const goldText: CSSProperties = {
  background: GOLD,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

export const gradientText = (from: string, to: string): CSSProperties => ({
  background: `linear-gradient(135deg, hsl(var(${from})), hsl(var(${to})))`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
});

export const headingFont: CSSProperties = { fontFamily: 'var(--font-heading)' };

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function burstFrom(el: Element | null, big = false) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  fireBurst({ x: r.left + r.width / 2, y: r.top + r.height / 2, big });
}

/** localStorage-backed state; starts from `initial` so SSR and first client render match. */
export function useStored<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      /* storage blocked (private mode / in-app browser) */
    }
  }, [key]);
  const save = useCallback(
    (next: T) => {
      setValue(next);
      try {
        if (next === null) localStorage.removeItem(key);
        else localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* storage blocked */
      }
    },
    [key],
  );
  return [value, save] as const;
}
