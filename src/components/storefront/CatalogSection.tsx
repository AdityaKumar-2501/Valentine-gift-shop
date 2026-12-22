'use client';

import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GiftCard } from '@/components/storefront/GiftCard';
import { categoriesConfig } from '@/content/categories.config';
import { sectionsConfig } from '@/content/sections.config';
import { cn } from '@/lib/format';
import { TACTILE_SPRING } from '@/lib/motion';
import type { GiftItem } from '@/types/catalog';

interface CatalogSectionProps {
  gifts: GiftItem[];
  activeCategory: string;
  onCategoryChange: (categoryId: string) => void;
  onOpenGift: (gift: GiftItem) => void;
}

export function CatalogSection({
  gifts,
  activeCategory,
  onCategoryChange,
  onOpenGift,
}: CatalogSectionProps) {
  const { catalog } = sectionsConfig;

  const filteredGifts = useMemo(() => {
    if (activeCategory === 'all') return gifts;
    return gifts.filter((gift) => gift.categoryId === activeCategory);
  }, [gifts, activeCategory]);

  const filterTabs = useMemo(
    () => [
      {
        id: 'all',
        label: catalog.allLabel,
        badgeBg: '#faedf0',
        badgeText: '#6f1d35',
      },
      ...categoriesConfig.map((category) => ({
        id: category.id,
        label: category.label,
        badgeBg: category.badgeBg,
        badgeText: category.badgeText,
      })),
    ],
    [catalog.allLabel],
  );

  return (
    <section
      id="gifts"
      className="relative z-10 mx-auto max-w-[1260px] scroll-mt-20 px-4 pt-10 pb-12 sm:scroll-mt-24 sm:px-8 sm:pt-14 sm:pb-20"
    >
      {/* Header row matching reference design */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
            {catalog.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-[clamp(2.25rem,4vw,3rem)] leading-[1.06] tracking-[-0.02em] text-[var(--ink)]">
            {catalog.title}
          </h2>
        </div>
        <p className="text-sm text-[var(--ink-soft)] sm:pb-1">{catalog.subtitle}</p>
      </div>

      {/* Category filter pills with shared animated layout indicator */}
      <div
        role="tablist"
        aria-label="Filter gifts by category"
        className="mt-5 flex flex-wrap items-center gap-2 sm:mt-7 sm:gap-2.5"
      >
        {filterTabs.map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onCategoryChange(tab.id)}
              style={
                !isActive
                  ? { backgroundColor: tab.badgeBg, color: tab.badgeText }
                  : undefined
              }
              className={cn(
                'relative inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
                isActive
                  ? 'text-white'
                  : 'hover:brightness-[0.97]',
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="active-category-pill"
                  transition={TACTILE_SPRING}
                  className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-[0_6px_16px_rgba(115,28,55,0.22)]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Responsive 3-column gift grid */}
      <div className="mt-6 sm:mt-8">
        {filteredGifts.length > 0 ? (
          <motion.div
            layout
            className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredGifts.map((gift, idx) => (
                <GiftCard
                  key={gift.id}
                  gift={gift}
                  index={idx}
                  onOpen={onOpenGift}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="rounded-[24px] border border-dashed border-[var(--border-strong)] bg-white/70 px-6 py-16 text-center">
            <h3 className="font-display text-2xl text-[var(--ink)]">
              {catalog.emptyTitle}
            </h3>
            <p className="mt-2 text-sm text-[var(--ink-soft)]">
              {catalog.emptySubtitle}
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
