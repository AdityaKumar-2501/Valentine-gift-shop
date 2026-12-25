'use client';

import { useState, type PointerEvent as ReactPointerEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { categoriesConfig } from '@/content/categories.config';
import { sectionsConfig } from '@/content/sections.config';
import { SILK_EASE, SOFT_VIEWPORT } from '@/lib/motion';
import type { Category } from '@/types/catalog';

interface MoodStripProps {
  onSelectCategory: (categoryId: string) => void;
}

function MoodCard({
  category,
  index,
  onSelect,
}: {
  category: Category;
  index: number;
  onSelect: () => void;
}) {
  const [spot, setSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onPointerMove={handleMove}
      onPointerLeave={() => setSpot((curr) => ({ ...curr, active: false }))}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SOFT_VIEWPORT}
      transition={{ duration: 0.65, delay: index * 0.09, ease: SILK_EASE }}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.985 }}
      style={{ backgroundColor: category.surfaceTint }}
      className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--border)] p-5 text-left transition-shadow duration-300 hover:border-[var(--border-strong)] hover:shadow-[0_18px_40px_rgba(115,28,55,0.09)] sm:rounded-[24px] sm:p-7"
    >
      {/* Subtle sunlit spotlight glow following cursor (desktop hover) */}
      <span
        aria-hidden="true"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,0.68), transparent 70%)`,
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
      />

      {/* Quiet corner stationery ornament */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-3 -bottom-5 font-display text-[5.5rem] leading-none text-[var(--accent)]/[0.06] transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-12"
      >
        ✦
      </span>

      <div className="relative z-10 flex items-center justify-between">
        <span
          style={{
            backgroundColor: category.badgeBg,
            color: category.badgeText,
          }}
          className="font-tag rounded-full px-3 py-1 text-[11.5px] font-semibold"
        >
          {category.label}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[var(--accent)] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[var(--accent)] group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>

      <div className="relative z-10 mt-6 sm:mt-10">
        <h3 className="font-display text-[1.35rem] leading-tight font-semibold text-[var(--ink)] sm:text-[1.58rem]">
          {category.moodTitle}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
          {category.moodSubtitle}
        </p>
      </div>
    </motion.button>
  );
}

export function MoodStrip({ onSelectCategory }: MoodStripProps) {
  const { moods } = sectionsConfig;

  const handleChoose = (categoryId: string) => {
    onSelectCategory(categoryId);
    const el = document.getElementById('gifts');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="relative z-10 mx-auto max-w-[1260px] px-4 py-10 sm:px-8 sm:py-16">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
            {moods.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
            {moods.title}
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-soft)] sm:text-right">
          {moods.subtitle}
        </p>
      </div>

      <div className="mt-6 grid gap-3.5 sm:mt-8 sm:gap-5 md:grid-cols-3">
        {categoriesConfig.map((category, index) => (
          <MoodCard
            key={category.id}
            category={category}
            index={index}
            onSelect={() => handleChoose(category.id)}
          />
        ))}
      </div>
    </section>
  );
}

