'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  ArrowUpRight,
  BadgeCheck,
  Camera,
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart,
  MessageCircle,
  Pause,
  Play,
  Quote,
  Star,
} from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { socialConfig } from '@/content/social.config';
import { siteConfig } from '@/content/site.config';
import { buildWhatsAppUrl } from '@/lib/contact';
import { cn } from '@/lib/format';
import { SILK_EASE, SOFT_VIEWPORT, TACTILE_SPRING } from '@/lib/motion';
import type { ReviewItem, SocialStat } from '@/types/site';

function CountUpStat({ stat }: { stat: SocialStat }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplay(formatStatNumber(stat.value, stat.decimals));
      return;
    }

    const duration = 1150;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = stat.value * eased;
      setDisplay(formatStatNumber(current, stat.decimals));
      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [inView, stat.value, stat.decimals]);

  return (
    <div ref={ref} className="flex flex-col items-start sm:items-center sm:text-center">
      <p className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] leading-none tracking-[-0.025em] text-[var(--ink)] tabular-nums">
        {display}
        <span className="text-[var(--accent)]">{stat.suffix}</span>
      </p>
      <p className="mt-2 text-xs font-semibold tracking-[0.06em] text-[var(--ink)] uppercase">
        {stat.label}
      </p>
      <p className="mt-0.5 text-xs text-[var(--ink-muted)]">{stat.sublabel}</p>
    </div>
  );
}

function formatStatNumber(value: number, decimals = 0): string {
  if (decimals > 0) return value.toFixed(decimals);
  return Math.round(value).toLocaleString('en-US');
}

const FILTER_OPTIONS = [
  { id: 'all', label: 'All notes' },
  { id: 'photos', label: 'With photos' },
  { id: 'Flowers', label: 'Flowers' },
  { id: 'Treats', label: 'Treats' },
  { id: 'Keepsakes', label: 'Keepsakes' },
];

// Deterministic starting "helpful" counts so cards feel lived-in
const BASE_HELPFUL: Record<string, number> = {
  'rev-1': 34,
  'rev-2': 28,
  'rev-3': 21,
  'rev-4': 19,
  'rev-5': 16,
  'rev-6': 24,
};

/**
 * Interactive Editorial Reviews Stage:
 *  - Animated count-up visitor & order stats strip
 *  - Filterable occasion tabs (`layoutId` sliding burgundy pill)
 *  - Featured "Love Note" spotlight card with tilted Polaroid photo,
 *    interactive Helpful ♥ reaction, and direct WhatsApp ordering shortcut
 *  - Horizontal snap-scrolling card deck synced with spotlight, arrows,
 *    progress bar, counter, pagination dots, and optional gentle auto-play
 */
export function SocialProofSection() {
  const [liveCount, setLiveCount] = useState(socialConfig.liveVisitorsCount);
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState<string>(
    socialConfig.reviews[0]?.id ?? '',
  );
  const [autoPlay, setAutoPlay] = useState(false);
  const [hoveredStage, setHoveredStage] = useState(false);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [lightboxReview, setLightboxReview] = useState<ReviewItem | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const trackRef = useRef<HTMLDivElement>(null);

  const filteredReviews = useMemo(() => {
    if (filter === 'all') return socialConfig.reviews;
    if (filter === 'photos') {
      return socialConfig.reviews.filter((review) => Boolean(review.photo));
    }
    return socialConfig.reviews.filter((review) => review.occasionTag === filter);
  }, [filter]);

  const activeIndex = useMemo(() => {
    const idx = filteredReviews.findIndex((r) => r.id === selectedId);
    return idx >= 0 ? idx : 0;
  }, [filteredReviews, selectedId]);

  const activeReview = filteredReviews[activeIndex] ?? filteredReviews[0];
  const totalReviews = filteredReviews.length;

  useEffect(() => {
    const id = window.setInterval(() => {
      setLiveCount((curr) => {
        const delta = Math.random() > 0.5 ? 1 : -1;
        return Math.max(24, Math.min(68, curr + delta));
      });
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  // Auto-cycle smoothly; pause only while hovering directly over the spotlight quote card
  useEffect(() => {
    if (!autoPlay || hoveredStage || totalReviews <= 1) return;
    const timer = window.setInterval(() => {
      const nextIdx = (activeIndex + 1) % totalReviews;
      const nextItem = filteredReviews[nextIdx];
      if (nextItem) {
        setSelectedId(nextItem.id);
        scrollToCard(nextIdx);
      }
    }, 3800);
    return () => window.clearInterval(timer);
  }, [autoPlay, hoveredStage, activeIndex, totalReviews, filteredReviews]);

  const syncScrollMetrics = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, track.scrollLeft / maxScroll)) : 1;
    setScrollProgress(ratio);
    setCanPrev(track.scrollLeft > 8);
    setCanNext(track.scrollLeft < maxScroll - 8);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        syncScrollMetrics();
      });
    };

    syncScrollMetrics();
    track.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      track.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [syncScrollMetrics, filteredReviews.length]);

  const scrollToCard = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const cards = track.querySelectorAll<HTMLElement>('[data-review-card]');
    const target = cards[index];
    if (!target) return;
    const offsetLeft = target.offsetLeft - track.offsetLeft;
    track.scrollTo({
      left: Math.max(0, offsetLeft - 12),
      behavior: 'smooth',
    });
  };

  const handleSelectIndex = (index: number) => {
    const clamped = (index + totalReviews) % totalReviews;
    const item = filteredReviews[clamped];
    if (!item) return;
    setSelectedId(item.id);
    scrollToCard(clamped);
  };

  const toggleLike = (reviewId: string) => {
    setLikedIds((prev) =>
      prev.includes(reviewId)
        ? prev.filter((id) => id !== reviewId)
        : [...prev, reviewId],
    );
  };

  const handleFilterChange = (nextFilter: string) => {
    setFilter(nextFilter);
    const nextList =
      nextFilter === 'all'
        ? socialConfig.reviews
        : nextFilter === 'photos'
          ? socialConfig.reviews.filter((r) => Boolean(r.photo))
          : socialConfig.reviews.filter((r) => r.occasionTag === nextFilter);
    if (nextList[0]) {
      setSelectedId(nextList[0].id);
    }
    trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };

  const activeLiked = activeReview ? likedIds.includes(activeReview.id) : false;
  const activeHelpfulCount = activeReview
    ? (BASE_HELPFUL[activeReview.id] ?? 18) + (activeLiked ? 1 : 0)
    : 0;

  return (
    <section
      id="reviews"
      className="relative z-10 mx-auto max-w-[1260px] px-4 py-12 sm:px-8 sm:py-16"
    >
      {/* Stats Strip */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SOFT_VIEWPORT}
        transition={{ duration: 0.65, ease: SILK_EASE }}
        className="overflow-hidden rounded-[24px] border border-[var(--border)] bg-white px-6 py-8 shadow-[0_14px_40px_rgba(115,28,55,0.04)] sm:rounded-[28px] sm:px-10 sm:py-10"
      >
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-5">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
            <span aria-hidden="true">✦</span>
            <span>{socialConfig.eyebrow}</span>
          </p>

          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-blush)]/75 px-3.5 py-1.5 text-xs font-medium text-[var(--accent)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            <Eye className="h-3.5 w-3.5" />
            <span className="tabular-nums">
              <strong>{liveCount}</strong> {socialConfig.liveVisitorsLabel}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-7 md:grid-cols-4">
          {socialConfig.stats.map((stat) => (
            <CountUpStat key={stat.id} stat={stat} />
          ))}
        </div>
      </motion.div>

      {/* Reviews Header + Filter Pills */}
      <div className="mt-14 flex flex-col justify-between gap-5 sm:mt-16 lg:flex-row lg:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
            ✦ Love Notes &amp; Snapshots
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
            {socialConfig.title}
          </h2>
          <p className="mt-2 max-w-md text-sm text-[var(--ink-soft)]">
            {socialConfig.subtitle}
          </p>
        </div>

        {/* Filter pills */}
        <div
          role="tablist"
          aria-label="Filter customer reviews"
          className="flex flex-wrap items-center gap-2"
        >
          {FILTER_OPTIONS.map((opt) => {
            const isActive = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleFilterChange(opt.id)}
                className={cn(
                  'font-tag relative inline-flex h-8 cursor-pointer items-center rounded-full px-3.5 text-xs font-semibold transition-colors',
                  isActive
                    ? 'text-white'
                    : 'border border-[var(--border)] bg-white text-[var(--ink-soft)] hover:text-[var(--accent)]',
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="reviews-filter-pill"
                    transition={TACTILE_SPRING}
                    className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-[0_6px_14px_rgba(115,28,55,0.2)]"
                  />
                )}
                <span className="relative z-10">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Interactive Love Note Spotlight Card */}
      {activeReview && (
        <div
          onMouseEnter={() => setHoveredStage(true)}
          onMouseLeave={() => setHoveredStage(false)}
          className="relative mt-7 overflow-hidden rounded-[26px] border border-[var(--border)] bg-gradient-to-br from-[#fff5f7] via-[#faedf0] to-[#f4eaf6] p-5 shadow-[0_20px_54px_rgba(115,28,55,0.08)] sm:mt-8 sm:rounded-[30px] sm:p-8 lg:p-10"
        >
          {/* Subtle decorative script watermark */}
          <Quote
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 right-5 h-28 w-28 rotate-12 text-[var(--accent)]/[0.06] sm:h-36 sm:w-36"
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeReview.id}
              initial={{ opacity: 0, y: 14, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.99 }}
              transition={{ duration: 0.36, ease: SILK_EASE }}
              className={cn(
                'relative z-10 grid items-center gap-6 sm:gap-9',
                activeReview.photo ? 'md:grid-cols-[40%_60%]' : 'grid-cols-1',
              )}
            >
              {/* Tilted Polaroid Snapshot (when photo exists) */}
              {activeReview.photo && (
                <button
                  type="button"
                  onClick={() => setLightboxReview(activeReview)}
                  className="group relative mx-auto w-full max-w-[360px] cursor-pointer rounded-[18px] bg-white p-2.5 pb-7 shadow-[0_20px_48px_rgba(45,25,32,0.16)] transition-all duration-500 ease-out hover:rotate-0 hover:scale-[1.02] md:-rotate-[2deg]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[12px] bg-[var(--surface-muted)]">
                    <img
                      src={activeReview.photo}
                      alt={`${activeReview.giftName} shared by ${activeReview.author}`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="font-tag absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[10px] font-semibold text-[var(--accent)] shadow-sm backdrop-blur-sm">
                      <Camera className="h-3 w-3" />
                      Tap to zoom
                    </span>
                  </div>
                  <p className="font-script mt-3 text-center text-base text-[var(--accent)]">
                    {activeReview.giftName}
                  </p>
                </button>
              )}

              {/* Editorial Note Copy */}
              <div className="flex flex-col justify-between">
                <div>
                  {/* Stars + Postage occasion stamp */}
                  <div className="flex flex-wrap items-center gap-3">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${activeReview.rating} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-[var(--accent)] text-[var(--accent)]"
                        />
                      ))}
                    </div>
                    <span className="font-tag rounded-full border border-[var(--accent)]/25 bg-white/90 px-3 py-0.5 text-[11px] font-semibold tracking-[0.06em] text-[var(--accent)] uppercase">
                      {activeReview.dateLabel} · {activeReview.occasionTag}
                    </span>
                  </div>

                  <blockquote className="mt-5 text-[clamp(1.15rem,2.1vw,1.5rem)] leading-[1.55] font-medium tracking-[-0.01em] text-[var(--ink)]">
                    “{activeReview.quote}”
                  </blockquote>
                </div>

                {/* Reviewer + Interactive Helpful ♥ + WhatsApp gift link */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-strong)]/70 pt-5">
                  <div className="flex items-center gap-3">
                    <span
                      style={{ backgroundColor: activeReview.avatarBg }}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-white text-sm font-bold text-[var(--accent)] shadow-sm"
                    >
                      {activeReview.initials}
                    </span>
                    <div>
                      <p className="flex items-center gap-1.5 text-sm font-bold text-[var(--ink)]">
                        <span>{activeReview.author}</span>
                        <BadgeCheck
                          aria-label="Verified gifter"
                          className="h-4 w-4 text-[var(--accent)]"
                        />
                      </p>
                      <p className="text-xs text-[var(--ink-soft)]">
                        {activeReview.location} · Ordered{' '}
                        <span className="font-semibold text-[var(--ink)]">
                          {activeReview.giftName}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {/* Interactive Helpful ♥ counter */}
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={() => toggleLike(activeReview.id)}
                      aria-pressed={activeLiked}
                      className={cn(
                        'font-tag inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors',
                        activeLiked
                          ? 'border-[var(--accent)] bg-[var(--accent)] text-white shadow-[0_6px_16px_rgba(115,28,55,0.2)]'
                          : 'border-[var(--border-strong)] bg-white/90 text-[var(--accent)] hover:bg-white',
                      )}
                    >
                      <Heart
                        className={cn(
                          'h-3.5 w-3.5 transition-transform',
                          activeLiked && 'scale-110 fill-white',
                        )}
                      />
                      <span className="tabular-nums">{activeHelpfulCount}</span>
                    </motion.button>

                    {/* Direct WhatsApp inquiry for this reviewed gift */}
                    <a
                      href={buildWhatsAppUrl(
                        `Hi ${siteConfig.brand.name}! I saw the review for "${activeReview.giftName}" and would love to order it.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-tag inline-flex h-9 items-center gap-1.5 rounded-full bg-white/90 px-4 text-xs font-semibold text-[var(--accent)] shadow-sm transition hover:bg-[var(--accent)] hover:text-white"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>Order this</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* Horizontal Deck Toolbar: Counter, Progress Bar, Autoplay & Arrows */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-tag text-xs font-semibold text-[var(--accent)] tabular-nums">
            {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(totalReviews).padStart(2, '0')}
          </span>
          <div className="h-[3px] w-24 overflow-hidden rounded-full bg-[var(--border)] sm:w-32">
            <div
              style={{
                transform: `scaleX(${Math.max(
                  1 / Math.max(1, totalReviews),
                  scrollProgress,
                )})`,
              }}
              className="h-full w-full origin-left rounded-full bg-[var(--accent)] transition-transform duration-150 ease-out"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              setHoveredStage(false);
              setAutoPlay((prev) => !prev);
            }}
            className="font-tag inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-white px-3 text-[11px] font-semibold text-[var(--accent)] transition hover:bg-[var(--surface-blush)]"
          >
            {autoPlay ? (
              <>
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--accent)]" />
                <Pause className="h-3 w-3" />
                <span>{hoveredStage ? 'Paused (hover)' : 'Pause'}</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" />
                <span>Auto-play</span>
              </>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => handleSelectIndex(activeIndex - 1)}
            disabled={!canPrev && activeIndex === 0}
            aria-label="Previous review"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--accent)] transition hover:bg-[var(--surface-blush)] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => handleSelectIndex(activeIndex + 1)}
            disabled={!canNext && activeIndex >= totalReviews - 1}
            aria-label="Next review"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--accent)] transition hover:bg-[var(--surface-blush)] disabled:cursor-not-allowed disabled:opacity-35"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Snap-Scrolling Selector Deck */}
      <div className="relative mt-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-12 bg-gradient-to-l from-[var(--bg)] to-transparent sm:block"
        />

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-3.5 overflow-x-auto pt-1 pb-4 [scrollbar-width:none] sm:gap-4 sm:pr-10 [&::-webkit-scrollbar]:hidden"
        >
          {filteredReviews.map((review, index) => {
            const isSelected = review.id === activeReview?.id;
            return (
              <button
                key={review.id}
                type="button"
                data-review-card="true"
                onClick={() => handleSelectIndex(index)}
                className={cn(
                  'group flex w-[78vw] max-w-[285px] shrink-0 cursor-pointer snap-start items-start gap-3 rounded-[18px] border p-4 text-left transition-all duration-300 sm:w-[290px] sm:max-w-none',
                  isSelected
                    ? 'border-[var(--accent)] bg-white shadow-[0_14px_34px_rgba(115,28,55,0.12)] ring-1 ring-[var(--accent)]/15'
                    : 'border-[var(--border)] bg-white/80 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:bg-white',
                )}
              >
                {review.photo ? (
                  <img
                    src={review.photo}
                    alt={review.giftName}
                    className="h-12 w-12 shrink-0 rounded-[11px] object-cover"
                  />
                ) : (
                  <span
                    style={{ backgroundColor: review.avatarBg }}
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[11px] text-xs font-bold text-[var(--accent)]"
                  >
                    {review.initials}
                  </span>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-[13px] font-bold text-[var(--ink)]">
                      {review.author}
                    </p>
                    <span className="inline-flex shrink-0 items-center gap-0.5 text-[11px] font-semibold text-[var(--accent)]">
                      <Star className="h-2.5 w-2.5 fill-[var(--accent)]" />
                      {review.rating}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-[12px] leading-snug text-[var(--ink-soft)]">
                    “{review.quote}”
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile/desktop pagination dots */}
        <div className="mt-2 flex items-center justify-center gap-1.5">
          {filteredReviews.map((review, index) => (
            <button
              key={review.id}
              type="button"
              aria-label={`View review ${index + 1}`}
              onClick={() => handleSelectIndex(index)}
              className={cn(
                'h-2 cursor-pointer rounded-full transition-all duration-300',
                index === activeIndex
                  ? 'w-6 bg-[var(--accent)]'
                  : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--accent)]/50',
              )}
            />
          ))}
        </div>
      </div>

      {/* Tap-to-zoom lightbox for customer photos */}
      <Modal
        open={Boolean(lightboxReview)}
        onClose={() => setLightboxReview(null)}
        maxWidthClass="max-w-xl"
        ariaLabel={
          lightboxReview
            ? `Customer photo by ${lightboxReview.author}`
            : 'Customer photo'
        }
      >
        {lightboxReview && (
          <div className="overflow-hidden">
            {lightboxReview.photo && (
              <img
                src={lightboxReview.photo}
                alt={`${lightboxReview.giftName} shared by ${lightboxReview.author}`}
                className="aspect-[4/3] w-full object-cover"
              />
            )}
            <div className="p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-[var(--ink)]">
                  {lightboxReview.author}{' '}
                  <span className="font-normal text-[var(--ink-muted)]">
                    · {lightboxReview.location}
                  </span>
                </p>
                <span className="font-tag rounded-full bg-[var(--surface-blush)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                  {lightboxReview.giftName}
                </span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-soft)]">
                “{lightboxReview.quote}”
              </p>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
