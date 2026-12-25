import { useEffect, type RefObject } from 'react';

export interface CanvasEnv {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  /** CSS pixel size of the canvas (kept current on resize). */
  width: number;
  height: number;
  dpr: number;
  reduceMotion: boolean;
  /** Pointer in viewport coords plus window-normalized (-0.5 .. 0.5). */
  pointer: { clientX: number; clientY: number; nx: number; ny: number; active: boolean };
  /** Scroll position and a decaying velocity (px per frame, smoothed). */
  scroll: { y: number; velocity: number };
}

export interface CanvasScene {
  frame: (time: number) => void;
  resize?: () => void;
  /** Called on a click/tap that lands inside the canvas rect (canvas itself is pointer-none). */
  click?: (x: number, y: number) => void;
  dispose?: () => void;
}

/**
 * Runs a 2D-canvas animation with the safeguards every effect needs:
 * DPR scaling (capped at 2), ResizeObserver sizing, pausing when off-screen
 * or the tab is hidden, reduced-motion detection, and shared pointer/scroll
 * tracking. `create` is called once per mount and returns the scene.
 */
export function useCanvasLoop(
  ref: RefObject<HTMLCanvasElement | null>,
  create: (env: CanvasEnv) => CanvasScene,
): void {
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const env: CanvasEnv = {
      canvas,
      ctx,
      width: 1,
      height: 1,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
      reduceMotion,
      pointer: { clientX: -9999, clientY: -9999, nx: 0, ny: 0, active: false },
      scroll: { y: window.scrollY, velocity: 0 },
    };

    const applySize = () => {
      // Layout size, not getBoundingClientRect: entrance animations scale/tilt ancestors.
      env.width = Math.max(1, canvas.clientWidth);
      env.height = Math.max(1, canvas.clientHeight);
      canvas.width = Math.round(env.width * env.dpr);
      canvas.height = Math.round(env.height * env.dpr);
      ctx.setTransform(env.dpr, 0, 0, env.dpr, 0, 0);
    };
    applySize();

    const scene = create(env);

    const ro = new ResizeObserver(() => {
      applySize();
      scene.resize?.();
    });
    ro.observe(canvas);

    let onScreen = true;
    const io = new IntersectionObserver(
      (entries) => {
        onScreen = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '100px' },
    );
    io.observe(canvas);

    let tabVisible = document.visibilityState !== 'hidden';
    const onVisibility = () => {
      tabVisible = document.visibilityState !== 'hidden';
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onPointerMove = (e: PointerEvent) => {
      env.pointer.clientX = e.clientX;
      env.pointer.clientY = e.clientY;
      env.pointer.nx = e.clientX / window.innerWidth - 0.5;
      env.pointer.ny = e.clientY / window.innerHeight - 0.5;
      env.pointer.active = e.pointerType !== 'touch';
    };
    const onPointerLeave = () => {
      env.pointer.active = false;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    let lastScroll = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      env.scroll.velocity += (y - lastScroll) * 0.15;
      lastScroll = y;
      env.scroll.y = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const onClick = (e: MouseEvent) => {
      if (!scene.click) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) scene.click(x, y);
    };
    window.addEventListener('click', onClick);

    let raf = 0;
    const loop = (time: number) => {
      raf = requestAnimationFrame(loop);
      env.scroll.velocity *= 0.9;
      if (!onScreen || !tabVisible) return;
      scene.frame(time);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('click', onClick);
      scene.dispose?.();
    };
    // `create` is intentionally read once per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref]);
}

/** Rotate a point around the Y then X axes. */
export function rotate3D(
  x: number,
  y: number,
  z: number,
  cosY: number,
  sinY: number,
  cosX: number,
  sinX: number,
): [number, number, number] {
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;
  const y1 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;
  return [x1, y1, z2];
}
