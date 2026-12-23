'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Check,
  ExternalLink,
  Instagram,
  MessageCircle,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { RibbonCurtain } from '@/components/motion/RibbonCurtain';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useCatalog } from '@/context/CatalogContext';
import { getReviewsForGift } from '@/content/social.config';
import { sectionsConfig } from '@/content/sections.config';
import { siteConfig } from '@/content/site.config';
import { buildGiftOrderMessage, buildWhatsAppUrl } from '@/lib/contact';
import { formatPrice } from '@/lib/format';
import type { GiftItem } from '@/types/catalog';

interface GiftDetailContentProps {
  gift: GiftItem;
  onBack: () => void;
  showFullPageLink?: boolean;
}

export function GiftDetailContent({
  gift,
  onBack,
  showFullPageLink = false,
}: GiftDetailContentProps) {
  const { parcel, addToParcel, setParcelOpen } = useCatalog();
  const inParcel = parcel.some((item) => item.giftId === gift.id);
  const giftReviews = getReviewsForGift(gift.id);
  const whatsAppHref = buildWhatsAppUrl(buildGiftOrderMessage(gift));

  return (
    <div className="grid md:grid-cols-[46%_54%]">
      {/* Left studio image wrapped in satin RibbonCurtain */}
      <RibbonCurtain
        tintColor={gift.ribbonColor ?? '#f3dce3'}
        className="aspect-[4/3] w-full bg-[var(--surface-muted)] md:aspect-auto md:min-h-[460px]"
      >
        <img
          src={gift.image}
          alt={gift.name}
          className="h-full w-full object-cover object-center"
        />
      </RibbonCurtain>

      {/* Right editorial detail panel */}
      <div className="flex flex-col justify-between p-5 sm:p-8 lg:p-10">
        <div>
          <div className="flex items-center justify-between gap-3">
            <CategoryBadge categoryId={gift.categoryId} />
            {showFullPageLink && (
              <Link
                href={`/gifts/${gift.slug}`}
                className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-muted)] transition hover:text-[var(--accent)]"
              >
                <span>Open page</span>
                <ExternalLink className="h-3 w-3" />
              </Link>
            )}
          </div>

          <h2 className="font-sans mt-4 text-[clamp(1.65rem,2.8vw,2.15rem)] leading-[1.15] font-bold tracking-[-0.02em] text-[var(--ink)]">
            {gift.name}
          </h2>

          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <p className="font-sans text-xl font-bold text-[var(--accent)] tabular-nums">
              {formatPrice(gift.price)}
            </p>
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--surface-blush)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent)] tabular-nums">
              <Star className="h-3 w-3 fill-[var(--accent)] text-[var(--accent)]" />
              <span>{(gift.rating ?? 4.9).toFixed(1)}</span>
              {gift.reviewCount ? (
                <span className="opacity-75">({gift.reviewCount})</span>
              ) : null}
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-soft)] tabular-nums">
              <ShoppingBag className="h-3.5 w-3.5 text-[var(--accent)]/80" />
              <span>{(gift.ordersCount ?? 0).toLocaleString('en-US')} ordered</span>
            </span>
          </div>

          <p className="mt-4 text-[14.5px] leading-[1.68] text-[var(--ink-soft)]">
            {gift.description}
          </p>

          {gift.details && gift.details.length > 0 && (
            <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-4">
              {gift.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-2.5 text-sm text-[var(--ink-soft)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]/60"
                  />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Customer review for this specific gift */}
          {giftReviews.length > 0 && (
            <div className="mt-5 rounded-[16px] border border-[var(--border)] bg-[var(--bg)] p-4">
              {giftReviews.slice(0, 1).map((review) => (
                <div key={review.id} className="flex items-start gap-3.5">
                  {review.photo && (
                    <img
                      src={review.photo}
                      alt={`${gift.name} shared by ${review.author}`}
                      className="h-16 w-16 shrink-0 rounded-[12px] border border-[var(--border)] object-cover"
                    />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3 w-3 fill-[var(--accent)] text-[var(--accent)]"
                          />
                        ))}
                      </div>
                      <span className="text-[11px] font-medium text-[var(--accent)]">
                        {review.dateLabel}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--ink)]">
                      “{review.quote}”
                    </p>
                    <p className="mt-1.5 flex items-center gap-1 text-[11px] font-medium text-[var(--ink-muted)]">
                      <span className="text-[var(--ink)]">{review.author}</span>
                      <BadgeCheck className="h-3 w-3 text-[var(--accent)]" />
                      <span>· {review.location}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Direct checkout coming soon notice */}
          <p className="mt-4 rounded-[12px] border border-[var(--border)] bg-[var(--surface-blush)]/65 px-3.5 py-2.5 text-[11.5px] leading-relaxed text-[var(--accent)]">
            <strong>Website checkout coming soon.</strong> Save to your parcel or
            order directly on WhatsApp Business or Instagram DM.
          </p>
        </div>

        {/* Direct WhatsApp / Instagram ordering actions */}
        <div className="mt-5 space-y-2.5 pt-1">
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-medium text-white shadow-[0_8px_20px_rgba(115,28,55,0.2)] transition hover:bg-[var(--accent-hover)]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Order on WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-white px-5 text-sm font-medium text-[var(--accent)] transition hover:border-[var(--accent)]/40 hover:bg-[var(--surface-blush)]/45"
            >
              <Instagram className="h-4 w-4" />
              <span>DM on Instagram</span>
            </a>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <Button
              variant="soft"
              size="md"
              className="flex-1"
              onClick={() => {
                addToParcel(gift.id);
                setParcelOpen(true);
              }}
            >
              {inParcel ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Saved · add another</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="h-4 w-4" />
                  <span>Save to parcel list</span>
                </>
              )}
            </Button>

            <Button variant="ghost" size="md" onClick={onBack}>
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{sectionsConfig.catalog.detailBackLabel}</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface GiftDetailModalProps {
  gift: GiftItem | null;
  onClose: () => void;
}

export function GiftDetailModal({ gift, onClose }: GiftDetailModalProps) {
  return (
    <Modal
      open={Boolean(gift)}
      onClose={onClose}
      maxWidthClass="max-w-[920px]"
      ariaLabel={gift ? gift.name : 'Gift details'}
    >
      {gift && (
        <GiftDetailContent
          key={gift.id}
          gift={gift}
          onBack={onClose}
          showFullPageLink
        />
      )}
    </Modal>
  );
}
