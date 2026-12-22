'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { categoriesConfig } from '@/content/categories.config';
import { sectionsConfig } from '@/content/sections.config';
import { SILK_EASE, SOFT_VIEWPORT } from '@/lib/motion';

interface MoodStripProps {
  onSelectCategory: (categoryId: string) => void;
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
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
            {moods.title}
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-soft)] sm:text-right">
          {moods.subtitle}
        </p>
      </div>

      <div className="mt-6 grid gap-3.5 sm:mt-8 sm:gap-5 md:grid-cols-3">
        {categoriesConfig.map((category, index) => (
          <motion.button
            key={category.id}
            type="button"
            onClick={() => handleChoose(category.id)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={SOFT_VIEWPORT}
            transition={{ duration: 0.65, delay: index * 0.09, ease: SILK_EASE }}
            whileHover={{ y: -5 }}
            style={{ backgroundColor: category.surfaceTint }}
            className="group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--border)] p-5 text-left transition-shadow duration-300 hover:shadow-[0_18px_40px_rgba(115,28,55,0.09)] sm:rounded-[24px] sm:p-7"
          >
            <div className="flex items-center justify-between">
              <span
                style={{
                  backgroundColor: category.badgeBg,
                  color: category.badgeText,
                }}
                className="rounded-full px-3 py-1 text-[11.5px] font-medium"
              >
                {category.label}
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-[var(--accent)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-white">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-6 sm:mt-10">
              <h3 className="font-display text-[1.45rem] leading-tight text-[var(--ink)] sm:text-[1.7rem]">
                {category.moodTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-soft)]">
                {category.moodSubtitle}
              </p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
