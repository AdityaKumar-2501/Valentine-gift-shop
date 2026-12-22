'use client';

import { motion } from 'framer-motion';
import { SILK_EASE } from '@/lib/motion';

interface RevealTextProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Editorial mask-reveal line animation.
 * Includes generous vertical padding so deep serif descenders (g, y, p, f)
 * are never clipped by the overflow mask.
 */
export function RevealText({ children, delay = 0, className }: RevealTextProps) {
  return (
    <span className="block overflow-hidden pt-[0.06em] pb-[0.24em] -mb-[0.2em]">
      <motion.span
        className={className ? `block ${className}` : 'block'}
        initial={{ y: '115%', opacity: 0.001 }}
        animate={{ y: '0%', opacity: 1 }}
        transition={{
          duration: 0.88,
          delay,
          ease: SILK_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}
