'use client';

import { motion } from 'framer-motion';
import { CURTAIN_EASE } from '@/lib/motion';
import { themeConfig } from '@/content/theme.config';

interface RibbonCurtainProps {
  tintColor?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Refined satin-ribbon unwrapping reveal.
 * Two softly tinted silk panels part outward from a central satin seam
 * whenever a visitor opens a gift detail view.
 */
export function RibbonCurtain({
  tintColor = '#f4dde4',
  children,
  className,
}: RibbonCurtainProps) {
  return (
    <div className={className ? `relative overflow-hidden ${className}` : 'relative overflow-hidden'}>
      <motion.div
        initial={{ scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.05, ease: CURTAIN_EASE }}
        className="h-full w-full"
      >
        {children}
      </motion.div>

      {themeConfig.motion.enableRibbonCurtain && (
        <>
          <motion.div
            aria-hidden="true"
            initial={{ x: '0%' }}
            animate={{ x: '-102%' }}
            transition={{ duration: 0.92, delay: 0.14, ease: CURTAIN_EASE }}
            style={{ backgroundColor: tintColor }}
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[50.5%] border-r-[5px] border-white/80 shadow-[inset_-18px_0_32px_rgba(115,28,55,0.08)]"
          />
          <motion.div
            aria-hidden="true"
            initial={{ x: '0%' }}
            animate={{ x: '102%' }}
            transition={{ duration: 0.92, delay: 0.14, ease: CURTAIN_EASE }}
            style={{ backgroundColor: tintColor }}
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[50.5%] border-l-[5px] border-white/80 shadow-[inset_18px_0_32px_rgba(115,28,55,0.08)]"
          />
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.42, delay: 0.1 }}
            className="pointer-events-none absolute top-1/2 left-1/2 z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--accent)] text-sm text-white shadow-lg"
          >
            ✦
          </motion.div>
        </>
      )}
    </div>
  );
}
