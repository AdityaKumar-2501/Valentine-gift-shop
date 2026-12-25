'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, RotateCcw, ShoppingBag, Sparkles, Star } from 'lucide-react';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import { sectionsConfig } from '@/content/sections.config';
import { formatPrice } from '@/lib/format';
import { CURTAIN_EASE, SILK_EASE } from '@/lib/motion';
import type { GiftItem } from '@/types/catalog';

interface UnwrapShowcaseProps {
  gifts: GiftItem[];
  onOpenGift: (gift: GiftItem) => void;
}

const DESKTOP_SLOTS = [
  { startX: 60, startY: 56, endY: 12, endRotate: -2.4 },
  { startX: 20, startY: 42, endY: -8, endRotate: -0.8 },
  { startX: -20, startY: 42, endY: -8, endRotate: 0.8 },
  { startX: -60, startY: 56, endY: 12, endRotate: 2.4 },
];

const STICKY_TOP_PX = 74;
const FULL_REVEAL_AT = 0.75; // Full opacity & open curtains at 3/4 scroll, locked at 1

/**
 * UnwrapShowcase:
 * - Desktop (`lg:`): Luxury editorial satin-curtain unwrapping driven strictly by
 *   monotonic rAF CSS vars (`0 → 1` at 3/4 scroll, permanently locked at 1).
 *   Two silk panels with a burgundy ribbon seam and wax seal part sideways to
 *   reveal 4 crisp featured gift cards in a balanced 4-column showcase.
 * - Mobile & Tablet (`< lg`): Matching tactile satin-curtain card over the hero
 *   photograph — tap the seal (or button) to part the curtains and cascade the
 *   4 featured gifts into a clean 2×2 grid.
 */
export function UnwrapShowcase({ gifts, onOpenGift }: UnwrapShowcaseProps) {
  const { unwrapShowcase, hero } = sectionsConfig;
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
      const scrollable = Math.max(
        1,
        container.offsetHeight - window.innerHeight + STICKY_TOP_PX,
      );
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
    <section
      id="unwrap"
      className="relative z-10 mx-auto max-w-[1260px] scroll-mt-20 px-4 sm:px-8"
    >
      {/* ─── DESKTOP: Scroll-scrubbed Satin Curtain Reveal ─── */}
      <div ref={containerRef} className="relative hidden h-[175vh] lg:block">
        <div
          ref={stageRef}
          style={initialStageVars}
          className="sticky top-[74px] flex h-[calc(100vh-74px)] min-h-[650px] max-h-[820px] flex-col items-center justify-between overflow-hidden rounded-[28px] border border-[var(--border)] bg-gradient-to-b from-[#fff5f7] via-[#faedf0] to-[#f4e4eb] px-10 pt-10 pb-9 shadow-[0_24px_60px_rgba(115,28,55,0.06)] xl:px-14"
        >
          {/* Ambient radial glow inside the open box */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.75)_0%,transparent_66%)]"
          />

          {/* Section header */}
          <div className="relative z-30 shrink-0 text-center">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
              <span aria-hidden="true">✦</span>
              <span>{unwrapShowcase.eyebrow}</span>
            </p>
            <h2 className="font-promo mt-2 text-[clamp(2.2rem,3.4vw,2.95rem)] leading-[1.15] font-bold tracking-[-0.015em] text-[var(--ink)]">
              {unwrapShowcase.title}
            </h2>
            <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[var(--ink-soft)]">
              {unwrapShowcase.subtitle}
            </p>

            {/* Hairline scroll-progress indicator */}
            <div className="mx-auto mt-4 h-[3px] w-44 overflow-hidden rounded-full bg-white/80">
              <div
                style={{ transform: 'scaleX(var(--unwrap-op))' }}
                className="h-full w-full origin-left rounded-full bg-[var(--accent)] will-change-transform"
              />
            </div>
          </div>

          {/* Center unboxing frame with parting satin curtains & 4-col grid */}
          <div className="relative my-auto w-full max-w-[1060px] overflow-hidden rounded-[26px] border border-white/80 bg-white/55 px-7 py-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_20px_50px_rgba(115,28,55,0.08)] backdrop-blur-sm">
            {/* 4-column revealed product grid */}
            <div className="relative z-10 grid grid-cols-4 items-stretch gap-5 xl:gap-6">
              {showcaseItems.map((gift, idx) => {
                const spec = DESKTOP_SLOTS[idx % DESKTOP_SLOTS.length];
                const cardStyle: CSSProperties = {
                  opacity: 'var(--unwrap-op)',
                  transform: `translate3d(calc((1 - var(--unwrap-mv)) * ${spec.startX}%), calc((1 - var(--unwrap-mv)) * ${spec.startY}px + var(--unwrap-mv) * ${spec.endY}px), 0) rotate(calc(var(--unwrap-mv) * ${spec.endRotate}deg)) scale(calc(0.84 + var(--unwrap-mv) * 0.16))`,
                };

                return (
                  <div
                    key={gift.id}
                    style={cardStyle}
                    className="relative flex will-change-[transform,opacity] hover:z-30"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenGift(gift)}
                      className="group flex w-full cursor-pointer flex-col overflow-hidden rounded-[20px] border border-[var(--border)] bg-white text-left shadow-[0_14px_34px_rgba(45,25,32,0.09)] transition-all duration-300 ease-out hover:-translate-y-2 hover:scale-[1.025] hover:border-[var(--border-strong)] hover:shadow-[0_24px_50px_rgba(115,28,55,0.16)]"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface-muted)]">
                        <img
                          src={gift.image}
                          alt={gift.name}
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div className="pointer-events-none absolute top-2.5 left-2.5">
                          <CategoryBadge categoryId={gift.categoryId} floating />
                        </div>
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-sans text-[14px] leading-snug font-bold text-[var(--ink)]">
                              {gift.name}
                            </p>
                            <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)] opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                          </div>
                          <p className="font-sans mt-1 text-sm font-bold text-[var(--accent)] tabular-nums">
                            {formatPrice(gift.price)}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center gap-2 border-t border-[var(--border)] pt-2.5 text-[11.5px] text-[var(--ink-muted)] tabular-nums">
                          <span className="inline-flex items-center gap-1 font-medium text-[var(--ink)]">
                            <Star className="h-3 w-3 fill-[var(--accent)] text-[var(--accent)]" />
                            {(gift.rating ?? 4.9).toFixed(1)}
                          </span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <ShoppingBag className="h-3 w-3 text-[var(--accent)]/80" />
                            {(gift.ordersCount ?? 0).toLocaleString('en-US')}
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Left parting satin curtain panel */}
            <div
              aria-hidden="true"
              style={{
                transform: 'translate3d(calc(var(--unwrap-mv) * -102%), 0, 0)',
              }}
              className="pointer-events-none absolute inset-y-0 left-0 z-20 flex w-[50.4%] items-center justify-end overflow-hidden border-r-[6px] border-[var(--accent)]/88 bg-gradient-to-br from-[#fcf1f4] via-[#f7dfe7] to-[#efd0dc] shadow-[16px_0_40px_rgba(115,28,55,0.14)] will-change-transform"
            >
              <img
                src={hero.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-left opacity-28 mix-blend-multiply"
              />
              <div className="absolute inset-y-0 right-5 w-[1px] bg-white/70" />
              <div className="relative z-10 pr-10 text-right">
                <p className="font-tag text-[10.5px] font-semibold tracking-[0.2em] text-[var(--accent)]/80 uppercase">
                  Curated Parcel
                </p>
                <p className="font-script mt-1 text-4xl text-[var(--accent)]">
                  Unwrap
                </p>
              </div>
            </div>

            {/* Right parting satin curtain panel */}
            <div
              aria-hidden="true"
              style={{
                transform: 'translate3d(calc(var(--unwrap-mv) * 102%), 0, 0)',
              }}
              className="pointer-events-none absolute inset-y-0 right-0 z-20 flex w-[50.4%] items-center justify-start overflow-hidden border-l-[6px] border-[var(--accent)]/88 bg-gradient-to-bl from-[#fcf1f4] via-[#f7dfe7] to-[#efd0dc] shadow-[-16px_0_40px_rgba(115,28,55,0.14)] will-change-transform"
            >
              <img
                src={hero.image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover object-right opacity-28 mix-blend-multiply"
              />
              <div className="absolute inset-y-0 left-5 w-[1px] bg-white/70" />
              <div className="relative z-10 pl-10 text-left">
                <p className="font-tag text-[10.5px] font-semibold tracking-[0.2em] text-[var(--accent)]/80 uppercase">
                  4 Signatures
                </p>
                <p className="font-script mt-1 text-4xl text-[var(--accent)]">
                  the magic
                </p>
              </div>
            </div>

            {/* Center burgundy wax seal that gracefully fades as curtains part */}
            <div
              aria-hidden="true"
              style={{
                opacity: 'calc(1 - var(--unwrap-mv) * 1.4)',
                transform:
                  'translate(-50%, -50%) scale(calc(1 - var(--unwrap-mv) * 0.35))',
              }}
              className="pointer-events-none absolute top-1/2 left-1/2 z-30 flex h-20 w-20 flex-col items-center justify-center rounded-full border-4 border-white/90 bg-[var(--accent)] text-white shadow-[0_14px_34px_rgba(115,28,55,0.34)] will-change-[transform,opacity]"
            >
              <span className="font-script text-xl leading-none">P&amp;P</span>
              <span className="mt-0.5 text-[8px] font-semibold tracking-[0.18em] uppercase opacity-85">
                Scroll
              </span>
            </div>
          </div>

          <p className="font-tag relative z-30 text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)]/80 uppercase">
            {unwrapShowcase.ctaHint}
          </p>
        </div>
      </div>

      {/* ─── MOBILE & TABLET: Interactive Satin Curtain Reveal ─── */}
      <div className="overflow-hidden rounded-[22px] border border-[var(--border)] bg-gradient-to-b from-[#fff5f7] via-[#faedf0] to-[#f4e4eb] px-4 py-9 shadow-[0_18px_44px_rgba(115,28,55,0.06)] sm:rounded-[28px] sm:px-7 sm:py-11 lg:hidden">
        <div className="text-center">
          <p className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase sm:text-[11px]">
            <span aria-hidden="true">✦</span>
            <span>{unwrapShowcase.eyebrow}</span>
          </p>
          <h2 className="font-promo mt-2 text-[1.95rem] leading-[1.15] font-bold tracking-[-0.015em] text-[var(--ink)] sm:text-3xl">
            {unwrapShowcase.mobileTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-[13.5px] leading-relaxed text-[var(--ink-soft)] sm:text-sm">
            {unwrapShowcase.mobileSubtitle}
          </p>
        </div>

        {/* Interactive photographic parcel curtain container */}
        <div className="relative mt-6 overflow-hidden rounded-[22px] border border-white/85 bg-white/60 p-3 shadow-[0_14px_34px_rgba(115,28,55,0.08)] sm:mt-8 sm:p-4">
          {/* Revealed 2×2 gift grid */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {showcaseItems.map((gift, idx) => (
              <motion.button
                key={gift.id}
                type="button"
                onClick={() => onOpenGift(gift)}
                animate={
                  mobileOpened
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0.25, y: 12, scale: 0.96 }
                }
                transition={{
                  duration: 0.48,
                  delay: mobileOpened ? 0.22 + idx * 0.06 : 0,
                  ease: SILK_EASE,
                }}
                tabIndex={mobileOpened ? 0 : -1}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-[16px] border border-[var(--border)] bg-white text-left shadow-[0_8px_22px_rgba(45,25,32,0.06)] active:scale-[0.98]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface-muted)]">
                  <img
                    src={gift.image}
                    alt={gift.name}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute top-2 left-2">
                    <CategoryBadge
                      categoryId={gift.categoryId}
                      floating
                      className="px-2 py-0.5 text-[10px]"
                    />
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3">
                  <p className="font-sans text-[12.5px] leading-snug font-bold text-[var(--ink)] sm:text-[14px]">
                    {gift.name}
                  </p>
                  <div className="mt-1.5 flex items-center justify-between">
                    <span className="text-xs font-bold text-[var(--accent)] tabular-nums">
                      {formatPrice(gift.price)}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]/80" />
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Mobile left satin curtain panel */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ x: mobileOpened ? '-103%' : '0%' }}
            transition={{ duration: 0.72, ease: CURTAIN_EASE }}
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[50.6%] overflow-hidden border-r-[4px] border-[var(--accent)]/90 bg-[#f6dce5] shadow-[10px_0_26px_rgba(115,28,55,0.16)]"
          >
            <img
              src={hero.image}
              alt=""
              className="h-full w-full object-cover object-left opacity-45 mix-blend-multiply"
            />
          </motion.div>

          {/* Mobile right satin curtain panel */}
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ x: mobileOpened ? '103%' : '0%' }}
            transition={{ duration: 0.72, ease: CURTAIN_EASE }}
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-[50.6%] overflow-hidden border-l-[4px] border-[var(--accent)]/90 bg-[#f6dce5] shadow-[-10px_0_26px_rgba(115,28,55,0.16)]"
          >
            <img
              src={hero.image}
              alt=""
              className="h-full w-full object-cover object-right opacity-45 mix-blend-multiply"
            />
          </motion.div>

          {/* Center tappable wax seal overlay */}
          <AnimatePresence>
            {!mobileOpened && (
              <motion.button
                key="mobile-seal"
                type="button"
                onClick={() => setMobileOpened(true)}
                initial={{ opacity: 0, scale: 0.86 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.72 }}
                transition={{ duration: 0.34, ease: SILK_EASE }}
                aria-label={unwrapShowcase.mobileUnwrapLabel}
                className="absolute top-1/2 left-1/2 z-30 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-full border-4 border-white/95 bg-[var(--accent)] text-white shadow-[0_16px_38px_rgba(115,28,55,0.38)] active:scale-95"
              >
                <span className="font-script text-2xl leading-none">P&amp;P</span>
                <span className="font-tag mt-1 text-[9.5px] font-semibold tracking-[0.14em] uppercase">
                  Tap open
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* Clean action button beneath curtain container */}
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => setMobileOpened((prev) => !prev)}
            aria-expanded={mobileOpened}
            className="font-tag inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-6 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(115,28,55,0.2)] transition hover:bg-[var(--accent-hover)] active:scale-95"
          >
            {mobileOpened ? (
              <>
                <RotateCcw className="h-3.5 w-3.5" />
                <span>{unwrapShowcase.mobileRewrapLabel}</span>
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5" />
                <span>{unwrapShowcase.mobileUnwrapLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
