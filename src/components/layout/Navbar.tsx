'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowDown, ShoppingBag } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { useCatalog } from '@/context/CatalogContext';
import { siteConfig } from '@/content/site.config';
import { cn } from '@/lib/format';

export function Navbar() {
  const { parcelCount, setParcelOpen } = useCatalog();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-30 transition-all duration-300',
        scrolled
          ? 'border-b border-[var(--border)] bg-[var(--bg)]/88 backdrop-blur-md'
          : 'border-b border-transparent bg-[var(--bg)]/95',
      )}
    >
      <div className="mx-auto flex h-[64px] max-w-[1260px] items-center justify-between gap-2 px-4 sm:h-[74px] sm:gap-4 sm:px-8">
        <Link
          href="/"
          className="min-w-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          <BrandMark />
        </Link>

        <nav className="flex shrink-0 items-center gap-1.5 sm:gap-3" aria-label="Primary">
          <Link
            href="/admin"
            className="hidden rounded-full px-3.5 py-2 text-xs font-medium tracking-[0.02em] text-[var(--ink-soft)] transition hover:bg-[var(--surface-blush)]/70 hover:text-[var(--accent)] sm:inline-flex"
          >
            {siteConfig.navigation.adminLinkLabel}
          </Link>

          <button
            type="button"
            onClick={() => setParcelOpen(true)}
            aria-label={`Open ${siteConfig.navigation.parcelLabel}`}
            className="relative inline-flex h-9 w-9 cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-white/85 text-sm font-medium text-[var(--ink)] transition hover:border-[var(--border-strong)] hover:bg-white sm:h-10 sm:w-auto sm:px-3.5"
          >
            <ShoppingBag className="h-4 w-4 text-[var(--accent)]" />
            <span className="hidden sm:inline">{siteConfig.navigation.parcelLabel}</span>
            {parcelCount > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[var(--accent)] px-1 text-[10px] font-semibold text-white sm:static sm:h-5 sm:min-w-5 sm:px-1.5 sm:text-[11px]">
                {parcelCount}
              </span>
            )}
          </button>

          <a
            href={siteConfig.navigation.storefrontHref}
            className="inline-flex h-9 items-center gap-1 rounded-full border border-[var(--border-strong)] bg-white px-3 text-[13px] font-medium whitespace-nowrap text-[var(--accent)] shadow-[0_2px_10px_rgba(45,25,32,0.03)] transition hover:border-[var(--accent)]/40 hover:bg-[var(--surface-blush)]/40 sm:h-10 sm:gap-1.5 sm:px-5 sm:text-sm"
          >
            <span className="sm:hidden">Gifts</span>
            <span className="hidden sm:inline">{siteConfig.navigation.storefrontCta}</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </nav>
      </div>
    </header>
  );
}
