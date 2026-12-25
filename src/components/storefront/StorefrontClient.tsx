'use client';

import { useState } from 'react';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingPetals } from '@/components/motion/FloatingPetals';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import { MarqueeBand } from '@/components/motion/MarqueeBand';
import { HeroSection } from '@/components/storefront/HeroSection';
import { MoodStrip } from '@/components/storefront/MoodStrip';
import { UnwrapShowcase } from '@/components/storefront/UnwrapShowcase';
import { CatalogSection } from '@/components/storefront/CatalogSection';
import { SocialProofSection } from '@/components/storefront/SocialProofSection';
import { GiftDetailModal } from '@/components/storefront/GiftDetailModal';
import { ParcelDrawer } from '@/components/storefront/ParcelDrawer';
import { useCatalog } from '@/context/CatalogContext';
import { useOccasion } from '@/context/OccasionContext';
import { sectionsConfig } from '@/content/sections.config';
import type { GiftItem } from '@/types/catalog';

export function StorefrontClient() {
  const { publishedGifts } = useCatalog();
  const { preset } = useOccasion();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);

  const featuredGifts = publishedGifts.filter((gift) => gift.featured);
  const unwrapGifts =
    featuredGifts.length >= 4 ? featuredGifts : publishedGifts.slice(0, 4);

  const marqueeItems = [
    ...sectionsConfig.marquee.items.slice(0, -1),
    preset.marqueeHighlight,
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg)]">
      <ScrollProgress />
      <FloatingPetals />
      <AnnouncementBar />
      <Navbar />

      <main className="relative z-10">
        <HeroSection gifts={publishedGifts} onOpenGift={setSelectedGift} />
        {sectionsConfig.marquee.enabled && (
          <MarqueeBand items={marqueeItems} />
        )}
        <MoodStrip onSelectCategory={setActiveCategory} />
        <UnwrapShowcase gifts={unwrapGifts} onOpenGift={setSelectedGift} />
        <CatalogSection
          gifts={publishedGifts}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onOpenGift={setSelectedGift}
        />
        <SocialProofSection />
      </main>

      <Footer />

      <GiftDetailModal
        gift={selectedGift}
        onClose={() => setSelectedGift(null)}
      />
      <ParcelDrawer />
    </div>
  );
}
