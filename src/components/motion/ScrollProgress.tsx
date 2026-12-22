'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import { themeConfig } from '@/content/theme.config';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  if (!themeConfig.motion.enableScrollProgress) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-[var(--accent)]"
    />
  );
}
