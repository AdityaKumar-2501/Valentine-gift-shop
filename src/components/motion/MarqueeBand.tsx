'use client';

interface MarqueeBandProps {
  items: string[];
}

/**
 * Editorial satin-ribbon ticker inspired by the original HTML marquee band,
 * upgraded with high-contrast burgundy silk styling, expressive serif type,
 * delicate stitched borders, and smooth pause-on-hover motion.
 */
export function MarqueeBand({ items }: MarqueeBandProps) {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="relative z-20 my-5 overflow-x-clip py-3 sm:my-10 sm:py-5">
      <div
        aria-label="Collection highlights"
        className="-mx-4 -rotate-[1deg] bg-[var(--accent)] py-2.5 shadow-[0_14px_34px_rgba(115,28,55,0.22)] sm:-rotate-[1.35deg] sm:py-5"
      >
        {/* Subtle satin-stitch hairlines */}
        <div className="border-y border-white/18 py-2 sm:py-3">
          <div className="animate-marquee items-center">
            {repeated.map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex shrink-0 items-center gap-5 px-3 sm:gap-9 sm:px-5"
              >
                <span
                  className={
                    idx % 2 === 0
                      ? 'font-display text-[1.18rem] font-normal tracking-[-0.01em] text-[#fffaf7] sm:text-[1.95rem]'
                      : 'font-display text-[1.18rem] font-normal tracking-[-0.01em] text-[#f9dce6] italic sm:text-[1.95rem]'
                  }
                >
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="text-xs text-[#f4b6c9] sm:text-base"
                >
                  ♥
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
