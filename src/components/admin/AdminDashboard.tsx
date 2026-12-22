'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Plus, RotateCcw } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { Button } from '@/components/ui/Button';
import { GiftTable } from '@/components/admin/GiftTable';
import { GiftFormModal } from '@/components/admin/GiftFormModal';
import { useAuth } from '@/context/AuthContext';
import { useCatalog } from '@/context/CatalogContext';
import { siteConfig } from '@/content/site.config';
import { SILK_EASE } from '@/lib/motion';
import type { GiftItem, GiftStatus } from '@/types/catalog';

export function AdminDashboard() {
  const { session, signOut } = useAuth();
  const {
    gifts,
    addGift,
    updateGift,
    deleteGift,
    toggleGiftStatus,
    resetCatalogToSeed,
  } = useCatalog();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingGift, setEditingGift] = useState<GiftItem | null>(null);

  const handleOpenAdd = () => {
    setEditingGift(null);
    setModalOpen(true);
  };

  const handleOpenEdit = (gift: GiftItem) => {
    setEditingGift(gift);
    setModalOpen(true);
  };

  const handleSave = (payload: {
    id?: string;
    name: string;
    price: number;
    categoryId: string;
    shortDescription: string;
    description: string;
    details: string[];
    image: string;
    status: GiftStatus;
  }) => {
    if (payload.id) {
      updateGift(payload.id, payload);
    } else {
      addGift(payload);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      {/* Admin top navigation bar */}
      <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]/92 backdrop-blur-md">
        <div className="mx-auto flex h-[74px] max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/">
            <BrandMark showAdminPill />
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            {session?.email && (
              <span className="hidden text-xs text-[var(--ink-muted)] md:inline">
                {session.email}
              </span>
            )}
            <Link
              href="/"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-soft)] transition hover:text-[var(--accent)] sm:text-sm"
            >
              <span>{siteConfig.navigation.backToStorefront}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Button variant="outline" size="sm" onClick={signOut}>
              Sign out
            </Button>
          </div>
        </div>
      </header>

      {/* Main dashboard content */}
      <main className="mx-auto max-w-[1160px] px-5 py-10 sm:px-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.52, ease: SILK_EASE }}
          className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
              ✦ {siteConfig.admin.dashboardEyebrow}
            </p>
            <h1 className="mt-2 font-display text-[clamp(2.2rem,4vw,3rem)] leading-tight tracking-[-0.02em] text-[var(--ink)]">
              {siteConfig.admin.dashboardTitle}
            </h1>
            <p className="mt-1.5 text-sm text-[var(--ink-soft)]">
              {siteConfig.admin.dashboardSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Button
              variant="ghost"
              size="sm"
              onClick={resetCatalogToSeed}
              title="Restore default catalog items"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset defaults</span>
            </Button>
            <Button variant="primary" onClick={handleOpenAdd}>
              <Plus className="h-4 w-4" />
              <span>{siteConfig.admin.addButtonLabel}</span>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, delay: 0.08, ease: SILK_EASE }}
          className="mt-8"
        >
          <GiftTable
            gifts={gifts}
            onEdit={handleOpenEdit}
            onToggleStatus={toggleGiftStatus}
          />
        </motion.div>

        {/* Bottom info banner matching design/Untitled.png */}
        <div className="mt-6 flex items-center gap-2.5 rounded-[14px] border border-[var(--border)] bg-[var(--surface-blush)]/75 px-5 py-3.5 text-xs font-medium text-[var(--accent)]">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
          />
          <span>{siteConfig.admin.infoBanner}</span>
        </div>
      </main>

      <GiftFormModal
        open={modalOpen}
        editingGift={editingGift}
        onClose={() => setModalOpen(false)}
        onSave={handleSave}
        onDelete={deleteGift}
      />
    </div>
  );
}
