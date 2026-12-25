import { motion } from 'motion/react';

export default function FadeUp({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  // 3D flip-in: content swings up from a tilted plane as it enters the viewport.
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 22, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
      style={{ transformPerspective: 1000, transformOrigin: '50% 100%' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
