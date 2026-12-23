'use client';

import { motion } from 'framer-motion';
import { useOccasion } from '@/context/OccasionContext';
import { occasionPresets } from '@/content/occasions.config';
import { cn } from '@/lib/format';
import { TACTILE_SPRING } from '@/lib/motion';
import type { OccasionMode } from '@/types/site';

interface OccasionToggleProps {
  layoutGroupId?: string;
  className?: string;
}

const MODES: OccasionMode[] = ['gifting', 'valentine-edition'];

/**
 * Sleek segmented edition toggle switching the storefront between
 * everyday `Gifting` (live now) and `Valentine Edition` (coming soon preview).
 */
export function OccasionToggle({
  layoutGroupId = 'occasion-toggle-pill',
  className,
}: OccasionToggleProps) {
  const { mode, setMode } = useOccasion();

  return (
    <div
      role="group"
      aria-label="Choose gifting edition"
      className={cn(
        'inline-flex items-center rounded-full border border-[var(--border-strong)] bg-white/85 p-1 shadow-[0_4px_16px_rgba(115,28,55,0.06)] backdrop-blur-sm',
        className,
      )}
    >
      {MODES.map((itemMode) => {
        const isActive = mode === itemMode;
        const preset = occasionPresets[itemMode];
        return (
          <button
            key={itemMode}
            type="button"
            onClick={() => setMode(itemMode)}
            aria-pressed={isActive}
            className={cn(
              'font-tag relative inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold tracking-[0.01em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] sm:px-4 sm:text-[12.5px]',
              isActive
                ? 'text-white'
                : 'text-[var(--ink-soft)] hover:text-[var(--accent)]',
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutGroupId}
                transition={TACTILE_SPRING}
                className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-[0_4px_12px_rgba(115,28,55,0.22)]"
              />
            )}
            <span className="relative z-10">{preset.toggleLabel}</span>
            {preset.badgeLabel && (
              <span
                className={cn(
                  'relative z-10 rounded-full px-1.5 py-0.5 text-[9px] font-bold tracking-[0.06em] uppercase',
                  isActive
                    ? 'bg-white/22 text-white'
                    : 'bg-[var(--surface-blush)] text-[var(--accent)]',
                )}
              >
                {preset.badgeLabel}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
