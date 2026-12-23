'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { BadgeCheck, Camera, Eye, Star } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { socialConfig } from '@/content/social.config';
import { SILK_EASE, SOFT_VIEWPORT } from '@/lib/motion';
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
  if (decimals > 0) {
    return value.toFixed(decimals);
  }
  return Math.round(value).toLocaleString('en-US');
}

/**
 * Editorial Social Proof & Customer Reviews section.
 * Renders animated visitor/order counts, a subtle live pulse, natural buyer
 * review photos (with tap-to-zoom lightbox), and verified quote cards.
 */
export function SocialProofSection() {
  const [liveCount, setLiveCount] = useState(socialConfig.liveVisitorsCount);
  const [lightboxReview, setLightboxReview] = useState<ReviewItem | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setLiveCount((curr) => {
        const delta = Math.random() > 0.5 ? 1 : -1;
        return Math.max(24, Math.min(68, curr + delta));
      });
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="reviews"
      className="relative z-10 mx-auto max-w-[1260px] px-4 py-12 sm:px-8 sm:py-16"
    >
      {/* People visited + stats strip */}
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

      {/* Reviews heading */}
      <div className="mt-14 flex flex-col justify-between gap-3 sm:mt-16 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
            {socialConfig.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.1] tracking-[-0.02em] text-[var(--ink)]">
            {socialConfig.title}
          </h2>
        </div>
        <p className="max-w-sm text-sm text-[var(--ink-soft)] sm:text-right">
          {socialConfig.subtitle}
        </p>
      </div>

      {/* Reviews grid with natural customer snapshots */}
      <div className="mt-7 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {socialConfig.reviews.map((review, index) => (
          <motion.article
            key={review.id}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SOFT_VIEWPORT}
            transition={{
              duration: 0.56,
              delay: Math.min(index * 0.06, 0.28),
              ease: SILK_EASE,
            }}
            className="flex flex-col justify-between overflow-hidden rounded-[22px] border border-[var(--border)] bg-white shadow-[0_8px_28px_rgba(45,25,32,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:shadow-[0_18px_40px_rgba(115,28,55,0.08)]"
          >
            <div>
              {/* Natural buyer photo snapshot (if present) */}
              {review.photo && (
                <button
                  type="button"
                  onClick={() => setLightboxReview(review)}
                  aria-label={`View customer photo from ${review.author}`}
                  className="group relative block aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[var(--surface-muted)]"
                >
                  <img
                    src={review.photo}
                    alt={`${review.giftName} shared by ${review.author}`}
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <span className="font-tag absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/92 px-2.5 py-1 text-[10.5px] font-semibold text-[var(--accent)] shadow-sm backdrop-blur-sm">
                    <Camera className="h-3 w-3" />
                    <span>Customer photo</span>
                  </span>
                </button>
              )}

              <div className="p-5 sm:p-6">
                {/* Rating + occasion pill */}
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-[var(--accent)]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="h-3.5 w-3.5 fill-[var(--accent)] text-[var(--accent)]"
                      />
                    ))}
                  </div>
                  <span className="font-tag rounded-full bg-[var(--surface-blush)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                    {review.dateLabel}
                  </span>
                </div>

                <p className="mt-4 text-[14px] leading-[1.68] text-[var(--ink)]">
                  “{review.quote}”
                </p>
              </div>
            </div>

            {/* Reviewer footer */}
            <div className="mx-5 mb-5 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4 sm:mx-6 sm:mb-6">
              <div className="flex min-w-0 items-center gap-3">
                <span
                  style={{ backgroundColor: review.avatarBg }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-[var(--accent)]"
                >
                  {review.initials}
                </span>
                <div className="min-w-0">
                  <p className="flex items-center gap-1 truncate text-sm font-semibold text-[var(--ink)]">
                    <span className="truncate">{review.author}</span>
                    <BadgeCheck
                      aria-label="Verified gift"
                      className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                    />
                  </p>
                  <p className="truncate text-[11.5px] text-[var(--ink-muted)]">
                    {review.location} · {review.giftName}
                  </p>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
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
              <div className="flex items-center justify-between">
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
