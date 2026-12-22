'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { siteConfig } from '@/content/site.config';
import { getDaysUntil } from '@/lib/format';

export function Footer() {
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    setDaysLeft(getDaysUntil(siteConfig.event.targetIsoDate));
  }, []);

  return (
    <footer className="relative z-10 mx-auto max-w-[1260px] px-4 pt-6 pb-8 sm:px-8 sm:pt-10 sm:pb-12">
      <div className="overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--surface-blush)] px-5 py-9 sm:rounded-[28px] sm:px-12 sm:py-16">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
              <span aria-hidden="true">✦</span>
              <span>{siteConfig.footer.eyebrow}</span>
              {daysLeft !== null && daysLeft > 0 && (
                <>
                  <span aria-hidden="true" className="opacity-45">
                    ·
                  </span>
                  <span>{daysLeft} days to go</span>
                </>
              )}
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.5rem)] leading-[1.04] tracking-[-0.02em] text-[var(--ink)]">
              {siteConfig.footer.headingLine1}{' '}
              <span className="text-[var(--accent)] italic">
                {siteConfig.footer.headingLine2}
              </span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[var(--ink-soft)]">
              {siteConfig.footer.description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-4 lg:items-end">
            <a
              href={siteConfig.navigation.storefrontHref}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--accent)] px-7 text-sm font-medium text-white shadow-[0_8px_22px_rgba(115,28,55,0.2)] transition hover:bg-[var(--accent-hover)]"
            >
              <span>{siteConfig.navigation.storefrontCta}</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="text-xs text-[var(--ink-soft)]">{siteConfig.event.footerNote}</p>
          </div>
        </div>

        <div className="mt-9 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-strong)]/80 pt-5 sm:mt-12 sm:flex-row sm:items-center sm:pt-6">
          <BrandMark />
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--ink-soft)]">
            <span>{siteConfig.footer.copyright}</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 font-medium text-[var(--accent)] transition hover:underline"
            >
              <span>{siteConfig.navigation.adminLinkLabel} workspace</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
