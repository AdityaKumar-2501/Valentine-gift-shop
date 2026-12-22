'use client';

import type { CSSProperties } from 'react';
import { themeConfig } from '@/content/theme.config';

interface PetalSpec {
  left: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
  color: string;
}

const PETALS: PetalSpec[] = [
  { left: '6%', size: 14, duration: '21s', delay: '-4s', sway: '46px', opacity: 0.32, color: '#f1c2d0' },
  { left: '19%', size: 10, duration: '25s', delay: '-11s', sway: '-38px', opacity: 0.24, color: '#e9c8d5' },
  { left: '34%', size: 12, duration: '19s', delay: '-2s', sway: '34px', opacity: 0.28, color: '#f5d2dc' },
  { left: '53%', size: 15, duration: '24s', delay: '-15s', sway: '-50px', opacity: 0.26, color: '#e9dce8' },
  { left: '72%', size: 11, duration: '20s', delay: '-8s', sway: '42px', opacity: 0.3, color: '#f2c7d4' },
  { left: '86%', size: 16, duration: '27s', delay: '-18s', sway: '-44px', opacity: 0.22, color: '#f7d9c9' },
  { left: '94%', size: 10, duration: '22s', delay: '-6s', sway: '-30px', opacity: 0.26, color: '#f1c2d0' },
];

export function FloatingPetals() {
  if (!themeConfig.motion.enableFloatingPetals) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {PETALS.map((petal, index) => {
        const style = {
          left: petal.left,
          width: `${petal.size}px`,
          height: `${petal.size * 0.72}px`,
          backgroundColor: petal.color,
          '--petal-duration': petal.duration,
          '--petal-delay': petal.delay,
          '--petal-sway': petal.sway,
          '--petal-opacity': petal.opacity,
        } as CSSProperties;

        return (
          <span
            key={index}
            style={style}
            className="animate-petal absolute -top-10 rounded-[70%_30%_70%_30%] blur-[0.4px]"
          />
        );
      })}
    </div>
  );
}
