'use client';

import type { CSSProperties } from 'react';
import { themeConfig } from '@/content/theme.config';

type PetalKind = 'sakura' | 'rose';

interface PetalSpec {
  id: number;
  kind: PetalKind;
  offset: string;
  size: number;
  duration: string;
  delay: string;
  sway: string;
  opacity: number;
  fromColor: string;
  toColor: string;
  strokeColor: string;
  mobileEdge?: boolean;
}

/**
 * Calm cherry blossom (sakura) & rose petal shower confined strictly to the
 * left and right side margins so the central storefront content stays clean.
 * Gently staggered infinite CSS loops keep a few petals falling continuously.
 */
const LEFT_PETALS: PetalSpec[] = [
  { id: 1, kind: 'sakura', offset: '18%', size: 19, duration: '17s', delay: '-2s', sway: '18px', opacity: 0.72, fromColor: '#ffe1ec', toColor: '#f08db2', strokeColor: 'rgba(196,86,125,0.26)', mobileEdge: true },
  { id: 2, kind: 'rose', offset: '52%', size: 20, duration: '21s', delay: '-9s', sway: '-14px', opacity: 0.66, fromColor: '#f8acc4', toColor: '#c84d74', strokeColor: 'rgba(130,36,64,0.2)' },
  { id: 3, kind: 'sakura', offset: '30%', size: 16, duration: '19s', delay: '-14s', sway: '16px', opacity: 0.6, fromColor: '#ffe6f0', toColor: '#ee99b9', strokeColor: 'rgba(196,86,125,0.22)' },
  { id: 4, kind: 'rose', offset: '64%', size: 17, duration: '23s', delay: '-5s', sway: '-18px', opacity: 0.64, fromColor: '#f7b2c7', toColor: '#c44b71', strokeColor: 'rgba(130,36,64,0.2)' },
  { id: 5, kind: 'sakura', offset: '10%', size: 15, duration: '20s', delay: '-17s', sway: '14px', opacity: 0.56, fromColor: '#ffe5ef', toColor: '#ee94b6', strokeColor: 'rgba(196,86,125,0.22)' },
];

const RIGHT_PETALS: PetalSpec[] = [
  { id: 6, kind: 'rose', offset: '22%', size: 20, duration: '18s', delay: '-4s', sway: '-18px', opacity: 0.7, fromColor: '#f8a6bf', toColor: '#bf436a', strokeColor: 'rgba(130,36,64,0.22)', mobileEdge: true },
  { id: 7, kind: 'sakura', offset: '56%', size: 18, duration: '22s', delay: '-11s', sway: '16px', opacity: 0.66, fromColor: '#ffe2ed', toColor: '#f194b7', strokeColor: 'rgba(196,86,125,0.26)' },
  { id: 8, kind: 'rose', offset: '36%', size: 16, duration: '20s', delay: '-16s', sway: '-14px', opacity: 0.6, fromColor: '#f9b5ca', toColor: '#ce5379', strokeColor: 'rgba(130,36,64,0.2)' },
  { id: 9, kind: 'sakura', offset: '68%', size: 19, duration: '16.5s', delay: '-7s', sway: '14px', opacity: 0.68, fromColor: '#ffe4ef', toColor: '#eb88ac', strokeColor: 'rgba(196,86,125,0.26)' },
  { id: 10, kind: 'rose', offset: '12%', size: 15, duration: '24s', delay: '-1s', sway: '-16px', opacity: 0.56, fromColor: '#fab8cb', toColor: '#cf5a7f', strokeColor: 'rgba(130,36,64,0.18)' },
];

function PetalSvg({ petal }: { petal: PetalSpec }) {
  const gradId = `petal-grad-${petal.id}`;

  if (petal.kind === 'sakura') {
    return (
      <svg
        width={petal.size}
        height={petal.size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="drop-shadow-[0_2px_4px_rgba(115,28,55,0.12)]"
      >
        <defs>
          <linearGradient id={gradId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor={petal.fromColor} />
            <stop offset="100%" stopColor={petal.toColor} />
          </linearGradient>
        </defs>
        <path
          d="M12 22C8.2 19.6 3.5 14.8 3.6 9.1C3.7 5.2 6.6 2.3 9.7 3.2C10.9 3.6 11.6 4.7 12 5.6C12.4 4.7 13.1 3.6 14.3 3.2C17.4 2.3 20.3 5.2 20.4 9.1C20.5 14.8 15.8 19.6 12 22Z"
          fill={`url(#${gradId})`}
          stroke={petal.strokeColor}
          strokeWidth="0.65"
        />
      </svg>
    );
  }

  return (
    <svg
      width={petal.size}
      height={petal.size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-[0_2px_4px_rgba(115,28,55,0.14)]"
    >
      <defs>
        <linearGradient id={gradId} x1="20%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor={petal.fromColor} />
          <stop offset="100%" stopColor={petal.toColor} />
        </linearGradient>
      </defs>
      <path
        d="M12.6 2.2C17.6 3.6 20.8 8.3 19.6 13.8C18.5 18.8 13.7 21.8 9.2 21.6C5.6 21.4 3.4 18.2 4.1 13.5C4.8 8.4 8.2 3.1 12.6 2.2Z"
        fill={`url(#${gradId})`}
        stroke={petal.strokeColor}
        strokeWidth="0.65"
      />
      <path
        d="M12 4.5C14.2 8.2 14.5 13.2 11.2 19.2"
        stroke="rgba(255,250,247,0.5)"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PetalRail({
  side,
  petals,
}: {
  side: 'left' | 'right';
  petals: PetalSpec[];
}) {
  return (
    <div
      className={
        side === 'left'
          ? 'fixed inset-y-0 left-0 w-7 overflow-hidden sm:w-12 lg:w-[max(3.5rem,calc((100vw-1260px)/2))]'
          : 'fixed inset-y-0 right-0 w-7 overflow-hidden sm:w-12 lg:w-[max(3.5rem,calc((100vw-1260px)/2))]'
      }
    >
      {petals.map((petal) => {
        const style = {
          [side]: petal.offset,
          '--petal-duration': petal.duration,
          '--petal-delay': petal.delay,
          '--petal-sway': petal.sway,
          '--petal-opacity': petal.opacity,
        } as CSSProperties;

        return (
          <span
            key={petal.id}
            style={style}
            className={
              petal.mobileEdge
                ? 'animate-petal absolute -top-12 opacity-45 lg:opacity-100'
                : 'animate-petal absolute -top-12 hidden lg:block'
            }
          >
            <PetalSvg petal={petal} />
          </span>
        );
      })}
    </div>
  );
}

export function FloatingPetals() {
  if (!themeConfig.motion.enableFloatingPetals) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[25] [perspective:600px]"
    >
      <PetalRail side="left" petals={LEFT_PETALS} />
      <PetalRail side="right" petals={RIGHT_PETALS} />
    </div>
  );
}
