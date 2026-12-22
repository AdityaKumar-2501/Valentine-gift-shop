'use client';

import { use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingPetals } from '@/components/motion/FloatingPetals';
import { GiftDetailContent } from '@/components/storefront/GiftDetailModal';
import { ParcelDrawer } from '@/components/storefront/ParcelDrawer';
import { Button } from '@/components/ui/Button';
import { useCatalog } from '@/context/CatalogContext';

export default function GiftDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const { getGiftByIdOrSlug, hydrated } = useCatalog();
  const gift = getGiftByIdOrSlug(slug);

  return (
    <div className="relative min-h-screen bg-[var(--bg)]">
      <FloatingPetals />
      <AnnouncementBar />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-[1040px] px-5 py-10 sm:px-8 sm:py-16">
        {gift ? (
          <div className="overflow-hidden rounded-[28px] border border-[var(--border)] bg-white shadow-[0_24px_70px_rgba(115,28,55,0.07)]">
            <GiftDetailContent gift={gift} onBack={() => router.push('/#gifts')} />
          </div>
        ) : hydrated ? (
          <div className="rounded-[28px] border border-[var(--border)] bg-white px-8 py-20 text-center">
            <h1 className="font-display text-4xl text-[var(--ink)]">
              Gift not found
            </h1>
            <p className="mt-3 text-sm text-[var(--ink-soft)]">
              This gift may have been removed or moved to draft in the catalog.
            </p>
            <Link href="/#gifts" className="mt-6 inline-block">
              <Button variant="primary">Back to storefront</Button>
            </Link>
          </div>
        ) : null}
      </main>

      <Footer />
      <ParcelDrawer />
    </div>
  );
}
