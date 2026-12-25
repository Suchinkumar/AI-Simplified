import { motion } from 'motion/react';
import { ArrowLeft, Home } from 'lucide-react';
import FloatingShapes3D from '@/components/three-d/FloatingShapes3D';
import SpinShape3D from '@/components/three-d/SpinShape3D';
import { Link } from '../router';

/**
 * 404 Not Found page. The layout (header/footer) is handled by RootLayout in App.tsx.
 */
export default function NotFoundPage() {
  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-24 pb-16">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-[520px] h-[360px] bg-[hsl(var(--neon-purple)/0.09)] rounded-full blur-3xl" />
        <FloatingShapes3D className="absolute inset-0 w-full h-full" />
      </div>

      <div className="relative max-w-2xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.6, rotateX: 60 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ type: 'spring', stiffness: 120, damping: 14 }}
          style={{ transformPerspective: 900 }}
        >
          <SpinShape3D shape="icosa" color="168, 85, 247" accent="236, 72, 153" className="mx-auto w-60 h-60 md:w-72 md:h-72" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-7xl md:text-8xl font-bold tracking-tight mb-3"
          style={{
            fontFamily: 'var(--font-heading)',
            background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-cyan)), hsl(var(--neon-pink)))',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          404
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-2xl font-semibold text-white mb-3"
        >
          Lost in 3D space
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38 }}
          className="text-white/55 mb-9"
        >
          This page doesn't exist or has moved. Spin the shape for a bit, or head back home.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.46 }}
          className="flex flex-wrap justify-center gap-3"
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-white text-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_28px_hsl(var(--neon-purple)/0.5)]"
            style={{ background: 'linear-gradient(135deg, hsl(var(--neon-purple)), hsl(var(--neon-blue)))' }}
          >
            <Home size={16} /> Go home
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-sm text-white/80 border border-white/15 hover:bg-white/[0.06] hover:border-white/30 transition-all"
          >
            <ArrowLeft size={16} /> Go back
          </button>
        </motion.div>
      </div>
    </main>
  );
}
