'use client';

import { useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { GiftCard } from '@/components/storefront/GiftCard';
import { OccasionToggle } from '@/components/ui/OccasionToggle';
import { useOccasion } from '@/context/OccasionContext';
import { categoriesConfig } from '@/content/categories.config';
import { sectionsConfig } from '@/content/sections.config';
import { cn } from '@/lib/format';
import { SILK_EASE, TACTILE_SPRING } from '@/lib/motion';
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
  const { preset, stripItems, activeWeekDay, setActiveWeekDay } = useOccasion();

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
      className="relative z-10 mx-auto max-w-[1260px] scroll-mt-20 px-4 pt-10 pb-12 sm:scroll-mt-24 sm:px-8 sm:pt-14 sm:pb-16"
    >
      {/* Header row with reactive Gifting / Valentine Edition toggle */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
            {preset.catalogEyebrow}
          </p>
          <h2 className="mt-2 font-display text-[clamp(2.1rem,4vw,3rem)] leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
            {catalog.title}
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-soft)]">
            {activeWeekDay
              ? `${activeWeekDay.label} — ${activeWeekDay.tagline}`
              : preset.catalogSubtitle}
          </p>
        </div>

        <OccasionToggle
          layoutGroupId="catalog-occasion-pill"
          className="self-start sm:self-end"
        />
      </div>

      {/* Coming Soon banner when previewing Valentine Edition */}
      <AnimatePresence initial={false}>
        {preset.isComingSoon && (
          <motion.div
            key="valentine-coming-soon"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: SILK_EASE }}
            className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-[var(--border-strong)] bg-[var(--surface-blush)]/85 px-4 py-3 text-xs text-[var(--accent)] sm:px-5"
          >
            <span className="inline-flex items-center gap-2 font-medium">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>
                <strong>Valentine Edition is coming soon (Feb 7–14).</strong>{' '}
                Preview the days below or message us on WhatsApp to pre-book.
              </span>
            </span>
            <span className="font-tag rounded-full bg-white px-2.5 py-0.5 text-[10.5px] font-semibold tracking-[0.06em] uppercase">
              Preview
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Occasion / Valentine Week pill strip */}
      <div className="mt-5 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {stripItems.map((day) => {
          const selected = activeWeekDay?.id === day.id;
          return (
            <button
              key={day.id}
              type="button"
              onClick={() => {
                setActiveWeekDay(day);
                onCategoryChange(day.suggestedCategoryId);
              }}
              className={cn(
                'font-tag inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all duration-200',
                selected
                  ? 'border-[var(--accent)] bg-[var(--surface-blush)] text-[var(--accent)] shadow-[0_4px_14px_rgba(115,28,55,0.08)]'
                  : 'border-[var(--border)] bg-white text-[var(--ink-soft)] hover:border-[var(--border-strong)] hover:text-[var(--accent)]',
              )}
            >
              <span>{day.label}</span>
              <span className="text-[10.5px] font-medium opacity-65">
                {day.date}
              </span>
            </button>
          );
        })}
      </div>

      {/* Category filter pills with shared animated layout indicator */}
      <div
        role="tablist"
        aria-label="Filter gifts by category"
        className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-2.5"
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
                'font-tag relative inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-[13px] font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]',
                isActive ? 'text-white' : 'hover:brightness-[0.97]',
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
