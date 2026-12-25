'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { RevealText } from '@/components/motion/RevealText';
import { HeroInteractiveShowcase } from '@/components/motion/HeroInteractiveShowcase';
import { OccasionToggle } from '@/components/ui/OccasionToggle';
import { useOccasion } from '@/context/OccasionContext';
import { sectionsConfig } from '@/content/sections.config';
import { SILK_EASE } from '@/lib/motion';
import type { GiftItem } from '@/types/catalog';

interface HeroSectionProps {
  gifts: GiftItem[];
  onOpenGift?: (gift: GiftItem) => void;
}

export function HeroSection({ gifts, onOpenGift }: HeroSectionProps) {
  const { hero } = sectionsConfig;
  const { preset } = useOccasion();

  return (
    <section className="relative z-10 mx-auto max-w-[1260px] px-4 pt-3 pb-6 sm:px-8 sm:pt-5 sm:pb-12">
      <div className="grid overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--surface-blush)] shadow-[0_24px_60px_rgba(115,28,55,0.06)] sm:rounded-[28px] lg:min-h-[500px] lg:grid-cols-[44%_56%]">
        {/* Left editorial copy column */}
        <div className="flex flex-col justify-center px-6 py-9 sm:px-12 sm:py-16 lg:px-14">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: SILK_EASE }}
            className="flex flex-wrap items-center gap-3"
          >
            <OccasionToggle layoutGroupId="hero-occasion-pill" />
          </motion.div>

          <motion.p
            key={preset.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: SILK_EASE }}
            className="mt-5 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase"
          >
            <span aria-hidden="true" className="text-[10px]">
              ✦
            </span>
            <span>{preset.heroEyebrow}</span>
          </motion.p>

          <h1 className="font-promo mt-4 text-[clamp(2.2rem,8.4vw,4rem)] leading-[1.16] font-bold tracking-[-0.015em] text-[var(--ink)] sm:mt-5">
            <RevealText delay={0.08}>{hero.headlinePrimary}</RevealText>
            <RevealText
              delay={0.2}
              className="font-script mt-1 leading-[1.28] text-[var(--accent)]"
            >
              {hero.headlineAccent}
            </RevealText>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.34, ease: SILK_EASE }}
            className="mt-5 max-w-[34ch] text-[14.5px] leading-[1.62] text-[var(--ink-soft)] sm:mt-7 sm:text-[15.5px] sm:leading-[1.65]"
          >
            {preset.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, delay: 0.44, ease: SILK_EASE }}
            className="mt-6 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
          >
            <a
              href="#gifts"
              className="group inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-[14px] font-medium text-white shadow-[0_10px_24px_rgba(115,28,55,0.22)] transition-all duration-200 hover:bg-[var(--accent-hover)] hover:shadow-[0_14px_30px_rgba(115,28,55,0.28)] active:scale-[0.98] sm:h-12 sm:px-7 sm:text-[14.5px]"
            >
              <span>{hero.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href="#unwrap"
              className="text-center text-sm font-medium text-[var(--accent)]/85 underline-offset-4 transition hover:text-[var(--accent)] hover:underline sm:text-left"
            >
              <span className="lg:hidden">{sectionsConfig.unwrapShowcase.mobileTitle}</span>
              <span className="hidden lg:inline">{hero.secondaryLabel}</span>
            </a>
          </motion.div>
        </div>

        {/* Right interactive 3D tilt & shoppable lookbook showcase */}
        <HeroInteractiveShowcase
          image={hero.image}
          imageAlt={hero.imageAlt}
          badgeText={hero.imageBadge}
          gifts={gifts}
          onOpenGift={onOpenGift}
        />
      </div>
    </section>
  );
}
