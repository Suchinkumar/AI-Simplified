import { useRef, useState } from 'react';
import { useCanvasLoop } from '@/lib/use-canvas-loop';
import { getSolid, parseRgb, type SolidKind } from '@/lib/solids';
import { drawSolid, spawnSparks, stepSparks, type Spark } from './draw-solid';

/**
 * A big solid 3D object you can play with:
 * - drag (mouse or finger) to spin it; it keeps spinning with momentum
 * - tap / click to blow it apart into its faces, which spring back together
 * - glows when hovered
 * Horizontal drags spin it; vertical swipes on touch still scroll the page.
 */
export default function SpinShape3D({
  shape = 'icosa',
  color = '168, 85, 247',
  accent = '34, 211, 238',
  className = '',
  hint = true,
}: {
  shape?: SolidKind;
  color?: string;
  accent?: string;
  className?: string;
  hint?: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [grabbing, setGrabbing] = useState(false);
  const [played, setPlayed] = useState(false);
  const input = useRef({ down: false, lastX: 0, lastY: 0, moved: 0, dragVy: 0, dragVx: 0, hover: false, tap: 0 });

  useCanvasLoop(ref, (env) => {
    const solid = getSolid(shape);
    const rgb = parseRgb(color);
    const acc = parseRgb(accent);
    let rotY = 0.6;
    let rotX = -0.4;
    let velY = 0.01;
    let velX = 0.004;
    let explode = 0;
    let explodeV = 0;
    let glow = 0;
    let lastTap = 0;
    let sparks: Spark[] = [];

    return {
      frame: (t) => {
        const { ctx, width, height, reduceMotion } = env;
        const st = input.current;
        ctx.clearRect(0, 0, width, height);

        if (st.down) {
          velY = st.dragVy;
          velX = st.dragVx;
          st.dragVy *= 0.5;
          st.dragVx *= 0.5;
        } else {
          const idle = reduceMotion ? 0.002 : 0.008;
          velY += (Math.sign(velY || 1) * idle - velY) * 0.02;
          velX += (0.003 - velX) * 0.02;
        }
        rotY += velY;
        rotX += velX;

        if (st.tap !== lastTap) {
          lastTap = st.tap;
          explodeV += 0.16;
          spawnSparks(sparks, width / 2, height / 2, 40, [rgb, acc, [255, 255, 255]], 1.4);
        }
        // Spring the faces back together.
        explodeV += -explode * 0.06;
        explodeV *= 0.86;
        explode = Math.max(0, explode + explodeV);

        glow += ((st.hover || st.down ? 1 : 0) - glow) * 0.1;

        const size = Math.min(width, height) * 0.3;
        const bob = reduceMotion ? 0 : Math.sin(t * 0.0012) * size * 0.04;

        // Floor shadow.
        const sh = ctx.createRadialGradient(width / 2, height * 0.86, 0, width / 2, height * 0.86, size * 1.2);
        sh.addColorStop(0, `rgba(${color}, ${0.28 + glow * 0.2})`);
        sh.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sh;
        ctx.beginPath();
        ctx.ellipse(width / 2, height * 0.86, size * 1.2, size * 0.22, 0, 0, Math.PI * 2);
        ctx.fill();

        // Halo.
        const halo = ctx.createRadialGradient(width / 2, height / 2, size * 0.2, width / 2, height / 2, size * 1.7);
        halo.addColorStop(0, `rgba(${accent}, ${0.1 + glow * 0.12})`);
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, width, height);

        drawSolid({ ctx, solid, x: width / 2, y: height / 2 + bob, size, rotY, rotX, rgb, accent: acc, explode, glow });
        if (sparks.length) sparks = stepSparks(ctx, sparks);
      },
    };
  });

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const st = input.current;
    st.down = true;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    st.moved = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
    setGrabbing(true);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const st = input.current;
    if (!st.down) return;
    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.lastY;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    st.moved += Math.abs(dx) + Math.abs(dy);
    st.dragVy = dx * 0.012;
    st.dragVx = dy * 0.012;
  };
  const onPointerUp = () => {
    const st = input.current;
    if (!st.down) return;
    st.down = false;
    if (st.moved < 6) st.tap += 1;
    setGrabbing(false);
    setPlayed(true);
  };

  const positioned = /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className);

  return (
    <div className={`${positioned ? '' : 'relative '}${className}`}>
      <canvas
        ref={ref}
        aria-label="Interactive 3D shape: drag to spin, tap to explode"
        role="img"
        className="w-full h-full select-none"
        style={{ cursor: grabbing ? 'grabbing' : 'grab', touchAction: 'pan-y' }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerEnter={() => (input.current.hover = true)}
        onPointerLeave={() => (input.current.hover = false)}
      />
      {hint && (
        <div
          className={`pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full text-[11px] font-medium text-white/70 border border-white/10 bg-black/40 backdrop-blur-sm transition-opacity duration-700 ${played ? 'opacity-0' : 'opacity-100'}`}
        >
          Drag to spin · tap to explode
        </div>
      )}
    </div>
  );
}
