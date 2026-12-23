'use client';

import { useOccasion } from '@/context/OccasionContext';
import { siteConfig } from '@/content/site.config';

export function AnnouncementBar() {
  const { preset } = useOccasion();

  if (!siteConfig.announcement.enabled) return null;

  return (
    <div className="relative z-30 border-b border-[var(--border)] bg-[var(--surface-bar)] px-3 py-1.5 text-center sm:px-4 sm:py-2">
      <p className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[9.5px] font-semibold tracking-[0.15em] text-[var(--accent)] uppercase sm:gap-x-2.5 sm:text-[11px] sm:tracking-[0.18em]">
        <span aria-hidden="true" className="text-[9px]">
          ✦
        </span>
        <span>{preset.announcementPrimary}</span>
        <span aria-hidden="true" className="text-[var(--accent)]/45">
          /
        </span>
        <span>{preset.announcementSecondary}</span>
      </p>
    </div>
  );
}
