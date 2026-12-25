'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Plus, ShoppingBag, Star } from 'lucide-react';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import { useCatalog } from '@/context/CatalogContext';
import { sectionsConfig } from '@/content/sections.config';
import { formatPrice } from '@/lib/format';
import { SILK_EASE } from '@/lib/motion';
import type { GiftItem } from '@/types/catalog';

interface GiftCardProps {
  gift: GiftItem;
  index?: number;
  onOpen: (gift: GiftItem) => void;
}

export function GiftCard({ gift, index = 0, onOpen }: GiftCardProps) {
  const { parcel, addToParcel } = useCatalog();
  const inParcel = parcel.some((item) => item.giftId === gift.id);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: 12 }}
      transition={{ duration: 0.52, delay: Math.min(index * 0.05, 0.25), ease: SILK_EASE }}
      className="group relative flex flex-col overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--surface)] shadow-[0_6px_24px_rgba(45,25,32,0.03)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--border-strong)] hover:shadow-[0_20px_48px_rgba(115,28,55,0.1)] active:scale-[0.988]"
    >
      {/* Full-bleed editorial image frame */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--surface-muted)]">
        <button
          type="button"
          onClick={() => onOpen(gift)}
          aria-label={`View ${gift.name}`}
          className="block h-full w-full cursor-pointer"
        >
          <img
            src={gift.image}
            alt={gift.name}
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
          {/* Subtle satin light sheen sweeping softly across photo on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/22 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />
        </button>

        <div className="pointer-events-none absolute top-3.5 left-3.5">
          <CategoryBadge categoryId={gift.categoryId} floating />
        </div>

        {/* Subtle quick-add to parcel button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            addToParcel(gift.id);
          }}
          aria-label={
            inParcel
              ? `${gift.name} added to parcel, add another`
              : `Add ${gift.name} to parcel`
          }
          className="absolute right-3 bottom-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[var(--accent)] opacity-100 shadow-[0_8px_20px_rgba(45,25,32,0.14)] backdrop-blur-sm transition-all duration-250 hover:bg-[var(--accent)] hover:text-white focus-visible:opacity-100 sm:right-3.5 sm:bottom-3.5 sm:opacity-0 sm:group-hover:opacity-100"
        >
          {inParcel ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </button>
      </div>

      {/* Card metadata */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-sans text-[1.08rem] leading-snug font-bold tracking-[-0.015em] text-[var(--ink)]">
            <button
              type="button"
              onClick={() => onOpen(gift)}
              className="cursor-pointer text-left transition-colors hover:text-[var(--accent)]"
            >
              {gift.name}
            </button>
          </h3>
          <span className="font-sans shrink-0 text-[15px] font-bold text-[var(--accent)] tabular-nums">
            {formatPrice(gift.price)}
          </span>
        </div>

        <p className="mt-2 line-clamp-2 flex-1 text-[13.5px] leading-relaxed text-[var(--ink-soft)]">
          {gift.shortDescription}
        </p>

        {/* Per-item orders count & review rating */}
        <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] text-[var(--ink-muted)]">
          <span className="inline-flex items-center gap-1 font-medium text-[var(--ink)] tabular-nums">
            <Star className="h-3 w-3 fill-[var(--accent)] text-[var(--accent)]" />
            <span>{(gift.rating ?? 4.9).toFixed(1)}</span>
            {gift.reviewCount ? (
              <span className="font-normal text-[var(--ink-muted)]">
                ({gift.reviewCount})
              </span>
            ) : null}
          </span>
          <span aria-hidden="true" className="opacity-45">
            ·
          </span>
          <span className="inline-flex items-center gap-1 tabular-nums">
            <ShoppingBag className="h-3 w-3 text-[var(--accent)]/80" />
            <span>{(gift.ordersCount ?? 0).toLocaleString('en-US')} ordered</span>
          </span>
        </div>

        <div className="mt-3.5 border-t border-[var(--border)] pt-3.5">
          <button
            type="button"
            onClick={() => onOpen(gift)}
            className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
          >
            <span>{sectionsConfig.catalog.cardCta}</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
