import type { Variants, Transition } from 'framer-motion';

/**
 * EDITORIAL MOTION LANGUAGE
 *
 * Weighted, silk-like easing inspired by unwrapping heavy satin ribbon.
 * Avoids bouncy cartoon springs in favor of calm, tactile luxury movement.
 */
export const SILK_EASE = [0.22, 1, 0.36, 1] as const;

export const CURTAIN_EASE = [0.72, 0, 0.24, 1] as const;

export const TACTILE_SPRING: Transition = {
  type: 'spring',
  stiffness: 380,
  damping: 32,
  mass: 0.8,
};

export const SOFT_VIEWPORT = {
  once: true,
  amount: 0.16,
} as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.72,
      delay,
      ease: SILK_EASE,
    },
  }),
};

export const scaleRevealVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 18 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      duration: 0.75,
      delay,
      ease: SILK_EASE,
    },
  }),
};

export const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.06,
    },
  },
};
