import { siteConfig } from '@/content/site.config';
import { cn } from '@/lib/format';

interface BrandMarkProps {
  showAdminPill?: boolean;
  className?: string;
}

function BlossomGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn('h-5 w-5 text-[var(--accent)]', className)}
    >
      <path
        d="M12 4.2c1.9 0 3.2 1.8 2.8 3.6 1.8-.4 3.6.9 3.6 2.8 0 1.6-1.2 2.9-2.8 3 1.2 1.4 1 3.6-.5 4.7-1.5 1.1-3.6.7-4.6-.9-1 1.6-3.1 2-4.6.9-1.5-1.1-1.7-3.3-.5-4.7-1.6-.1-2.8-1.4-2.8-3 0-1.9 1.8-3.2 3.6-2.8-.4-1.8.9-3.6 2.8-3.6Z"
        fill="currentColor"
      />
      <circle cx="12" cy="12" r="2.1" fill="#fffaf7" />
    </svg>
  );
}

export function BrandMark({ showAdminPill = false, className }: BrandMarkProps) {
  return (
    <span className={cn('inline-flex items-center gap-2 select-none sm:gap-2.5', className)}>
      <BlossomGlyph className="h-[18px] w-[18px] shrink-0 sm:h-5 sm:w-5" />
      <span className="font-promo text-[1.18rem] font-semibold leading-none tracking-[-0.01em] whitespace-nowrap text-[var(--ink)] sm:text-[1.42rem]">
        {siteConfig.brand.name}
      </span>
      {showAdminPill && (
        <span className="font-tag rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-semibold tracking-[0.02em] text-[var(--accent)] sm:px-2.5 sm:text-[11px]">
          {siteConfig.brand.adminLabel}
        </span>
      )}
    </span>
  );
}
