'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Gift, RotateCcw } from 'lucide-react';
import { sectionsConfig } from '@/content/sections.config';
import { formatPrice } from '@/lib/format';
import { SILK_EASE } from '@/lib/motion';
import type { GiftItem } from '@/types/catalog';

interface UnwrapShowcaseProps {
  gifts: GiftItem[];
  onOpenGift: (gift: GiftItem) => void;
}

/**
 * Per-column choreography offsets (starting tucked near the box center,
 * settling cleanly into a true 4-column responsive CSS grid with zero overlap).
 */
const CARD_CHOREOGRAPHY = [
  { startX: 86, startY: 160, endY: 12, endRotate: -3.2 },
  { startX: 28, startY: 150, endY: -4, endRotate: -1 },
  { startX: -28, startY: 150, endY: -4, endRotate: 1 },
  { startX: -86, startY: 160, endY: 12, endRotate: 3.2 },
];

const STICKY_TOP_PX = 74;
const FULL_REVEAL_AT = 0.75; // 3/4 of scroll => full visibility (1) and settled grid

/**
 * UnwrapShowcase:
 * - Desktop (`lg:`): Scroll-scrubbed keepsake box where cards rise monotonically
 *   from opacity 0 to 1 at 3/4 scroll and stay hard-clamped at 1.
 * - Mobile & Tablet (`< lg`): Honest, tactile "Tap to unwrap" interactive box
 *   that opens to reveal the 4 signature pieces in a crisp 2×2 grid.
 */
export function UnwrapShowcase({ gifts, onOpenGift }: UnwrapShowcaseProps) {
  const { unwrapShowcase } = sectionsConfig;
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [mobileOpened, setMobileOpened] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rafId: number | null = null;

    const applyProgress = (p: number) => {
      const linear = Math.max(0, Math.min(1, p / FULL_REVEAL_AT));
      const easedMove = 1 - Math.pow(1 - linear, 3);
      stage.style.setProperty('--unwrap-p', p.toFixed(4));
      stage.style.setProperty('--unwrap-op', linear.toFixed(4));
      stage.style.setProperty('--unwrap-mv', easedMove.toFixed(4));
    };

    const update = () => {
      rafId = null;
      if (reducedMotion.matches) {
        applyProgress(1);
        return;
      }
      const rect = container.getBoundingClientRect();
      const scrollable = Math.max(1, container.offsetHeight - window.innerHeight + STICKY_TOP_PX);
      const raw = (STICKY_TOP_PX - rect.top) / scrollable;
      const clamped = Math.max(0, Math.min(1, raw));
      applyProgress(clamped);
    };

    const onScrollOrResize = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  const showcaseItems = gifts.slice(0, 4);

  if (!unwrapShowcase.enabled || showcaseItems.length === 0) return null;

  const initialStageVars = {
    '--unwrap-p': '0',
    '--unwrap-op': '0',
    '--unwrap-mv': '0',
  } as CSSProperties;

  return (
    <section id="unwrap" className="relative z-10 mx-auto max-w-[1260px] scroll-mt-20 px-4 sm:px-8">
      {/* Desktop scroll-scrubbed stage */}
      <div ref={containerRef} className="relative hidden h-[175vh] lg:block">
        <div
          ref={stageRef}
          style={initialStageVars}
          className="sticky top-[74px] flex h-[calc(100vh-74px)] min-h-[700px] max-h-[860px] flex-col items-center justify-between overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--surface-blush)]/75 px-8 pt-10 pb-8 xl:px-12"
        >
          {/* Header block — cleanly separated above the card row */}
          <div className="relative z-30 shrink-0 text-center">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
              <span aria-hidden="true">✦</span>
              <span>{unwrapShowcase.eyebrow}</span>
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,3.4vw,3rem)] leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
              {unwrapShowcase.title}
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[var(--ink-soft)]">
              {unwrapShowcase.subtitle}
            </p>
          </div>

          {/* Dedicated responsive 4-column grid zone between header & box */}
          <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1000px] grid-cols-4 items-center gap-5 pt-6 pb-8 xl:gap-6">
            {showcaseItems.map((gift, idx) => {
              const spec = CARD_CHOREOGRAPHY[idx % CARD_CHOREOGRAPHY.length];
              const cardStyle: CSSProperties = {
                opacity: 'var(--unwrap-op)',
                transform: `translate3d(calc((1 - var(--unwrap-mv)) * ${spec.startX}%), calc((1 - var(--unwrap-mv)) * ${spec.startY}px + var(--unwrap-mv) * ${spec.endY}px), 0) rotate(calc(var(--unwrap-mv) * ${spec.endRotate}deg)) scale(calc(0.72 + var(--unwrap-mv) * 0.28))`,
              };

              return (
                <div
                  key={gift.id}
                  style={cardStyle}
                  className="relative will-change-[transform,opacity] hover:z-30"
                >
                  <button
                    type="button"
                    onClick={() => onOpenGift(gift)}
                    className="group block w-full cursor-pointer overflow-hidden rounded-[20px] border border-[var(--border)] bg-white text-left shadow-[0_18px_40px_rgba(45,25,32,0.11)] transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.025] hover:border-[var(--border-strong)] hover:shadow-[0_24px_52px_rgba(115,28,55,0.18)]"
                  >
                    <div className="aspect-[16/11] w-full overflow-hidden bg-[var(--surface-muted)]">
                      <img
                        src={gift.image}
                        alt={gift.name}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-start justify-between gap-2 px-4 py-3.5">
                      <div className="min-w-0">
                        <p className="font-sans text-[13.5px] leading-[1.32] font-bold text-[var(--ink)]">
                          {gift.name}
                        </p>
                        <p className="mt-1 text-xs font-semibold text-[var(--accent)] tabular-nums">
                          {formatPrice(gift.price)}
                        </p>
                      </div>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)] opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                    </div>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Minimalist architectural keepsake box anchored at bottom */}
          <div className="relative z-20 flex shrink-0 flex-col items-center">
            <div
              aria-hidden="true"
              style={{
                transform: 'scale(calc(0.96 + var(--unwrap-mv) * 0.04))',
              }}
              className="pointer-events-none flex flex-col items-center"
            >
              {/* Lifting Lid */}
              <div
                style={{
                  transform:
                    'translate3d(calc(var(--unwrap-mv) * -22px), calc(var(--unwrap-mv) * -26px), 0) rotate(calc(var(--unwrap-mv) * -9deg))',
                }}
                className="relative z-20 -mb-1 flex h-9 w-[224px] items-center justify-center rounded-[11px] border border-[#e3c7d0] bg-[#f8e7ec] shadow-[0_10px_22px_rgba(115,28,55,0.12)]"
              >
                <div className="h-full w-5 bg-[var(--accent)]/90" />
                <div className="absolute -top-4 flex items-center justify-center gap-0.5">
                  <span className="h-5 w-8 -rotate-12 rounded-[50%_50%_18%_50%] bg-[var(--accent)] shadow-sm" />
                  <span className="h-3.5 w-3.5 rounded-full bg-[#591329] shadow-sm" />
                  <span className="h-5 w-8 rotate-12 rounded-[50%_50%_50%_18%] bg-[var(--accent)] shadow-sm" />
                </div>
              </div>

              {/* Base Box */}
              <div className="relative flex h-[86px] w-[206px] items-end justify-center overflow-hidden rounded-b-[16px] border border-[#e4ccd3] bg-[#fffaf7] shadow-[0_18px_40px_rgba(115,28,55,0.13)]">
                <div className="h-full w-5 bg-[var(--accent)]/90" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-4 bg-gradient-to-b from-[var(--accent)]/12 to-transparent" />
              </div>
            </div>

            <p className="mt-5 text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)]/80 uppercase">
              {unwrapShowcase.ctaHint}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet interactive "Tap to unwrap" keepsake box */}
      <div className="overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--surface-blush)]/75 px-4 py-9 sm:rounded-[26px] sm:px-8 sm:py-11 lg:hidden">
        <div className="text-center">
          <p className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase sm:text-[11px]">
            <span aria-hidden="true">✦</span>
            <span>{unwrapShowcase.eyebrow}</span>
          </p>
          <h2 className="mt-2 font-display text-[1.95rem] leading-[1.12] tracking-[-0.02em] text-[var(--ink)] sm:text-3xl">
            {unwrapShowcase.mobileTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-relaxed text-[var(--ink-soft)] sm:text-sm">
            {unwrapShowcase.mobileSubtitle}
          </p>
        </div>

        {/* Revealed 2×2 gift grid */}
        <AnimatePresence initial={false}>
          {mobileOpened && (
            <motion.div
              key="mobile-gifts"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.48, ease: SILK_EASE }}
              className="overflow-hidden"
            >
              <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-4">
                {showcaseItems.map((gift, idx) => (
                  <motion.button
                    key={gift.id}
                    type="button"
                    onClick={() => onOpenGift(gift)}
                    initial={{ opacity: 0, y: 22, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.95 }}
                    transition={{
                      duration: 0.42,
                      delay: idx * 0.06,
                      ease: SILK_EASE,
                    }}
                    className="group flex cursor-pointer flex-col overflow-hidden rounded-[16px] border border-[var(--border)] bg-white text-left shadow-[0_10px_24px_rgba(45,25,32,0.07)] active:scale-[0.98]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--surface-muted)]">
                      <img
                        src={gift.image}
                        alt={gift.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-3">
                      <p className="font-sans text-[13px] leading-snug font-bold text-[var(--ink)] sm:text-[14px]">
                        {gift.name}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between">
                        <span className="text-xs font-semibold text-[var(--accent)] tabular-nums">
                          {formatPrice(gift.price)}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]/75" />
                      </div>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tactile interactive keepsake box button */}
        <div className="mt-7 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setMobileOpened((prev) => !prev)}
            aria-expanded={mobileOpened}
            aria-label={
              mobileOpened
                ? unwrapShowcase.mobileRewrapLabel
                : unwrapShowcase.mobileUnwrapLabel
            }
            className="group flex cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
          >
            {/* Lid */}
            <motion.div
              animate={
                mobileOpened
                  ? { y: -18, x: -16, rotate: -9 }
                  : { y: [0, -4, 0], x: 0, rotate: 0 }
              }
              transition={
                mobileOpened
                  ? { duration: 0.45, ease: SILK_EASE }
                  : { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
              }
              className="relative z-20 -mb-1 flex h-8 w-[178px] items-center justify-center rounded-[10px] border border-[#e3c7d0] bg-[#f8e7ec] shadow-[0_8px_18px_rgba(115,28,55,0.11)]"
            >
              <div className="h-full w-4 bg-[var(--accent)]/90" />
              <div className="absolute -top-3.5 flex items-center justify-center gap-0.5">
                <span className="h-4 w-7 -rotate-12 rounded-[50%_50%_18%_50%] bg-[var(--accent)] shadow-sm" />
                <span className="h-3 w-3 rounded-full bg-[#591329] shadow-sm" />
                <span className="h-4 w-7 rotate-12 rounded-[50%_50%_50%_18%] bg-[var(--accent)] shadow-sm" />
              </div>
            </motion.div>

            {/* Box base */}
            <div className="relative flex h-[68px] w-[162px] items-end justify-center overflow-hidden rounded-b-[14px] border border-[#e4ccd3] bg-[#fffaf7] shadow-[0_14px_30px_rgba(115,28,55,0.12)] transition-transform duration-200 group-active:scale-95">
              <div className="h-full w-4 bg-[var(--accent)]/90" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-[var(--accent)]/12 to-transparent" />
            </div>

            <span className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-xs font-medium text-white shadow-[0_8px_20px_rgba(115,28,55,0.2)] transition group-hover:bg-[var(--accent-hover)]">
              {mobileOpened ? (
                <>
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{unwrapShowcase.mobileRewrapLabel}</span>
                </>
              ) : (
                <>
                  <Gift className="h-3.5 w-3.5" />
                  <span>{unwrapShowcase.mobileUnwrapLabel}</span>
                </>
              )}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

