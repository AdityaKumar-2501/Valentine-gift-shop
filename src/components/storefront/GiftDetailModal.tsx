'use client';

import Link from 'next/link';
import { ArrowLeft, Check, ExternalLink, ShoppingBag } from 'lucide-react';
import { RibbonCurtain } from '@/components/motion/RibbonCurtain';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { useCatalog } from '@/context/CatalogContext';
import { sectionsConfig } from '@/content/sections.config';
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

  return (
    <div className="grid md:grid-cols-[48%_52%]">
      {/* Left studio image wrapped in satin RibbonCurtain */}
      <RibbonCurtain
        tintColor={gift.ribbonColor ?? '#f3dce3'}
        className="aspect-[4/3] w-full bg-[var(--surface-muted)] md:aspect-auto md:min-h-[420px]"
      >
        <img
          src={gift.image}
          alt={gift.name}
          className="h-full w-full object-cover object-center"
        />
      </RibbonCurtain>

      {/* Right editorial detail panel */}
      <div className="flex flex-col justify-between p-5 sm:p-9 lg:p-11">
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

          <h2 className="mt-4 font-display text-[clamp(2rem,3.4vw,2.65rem)] leading-[1.08] tracking-[-0.02em] text-[var(--ink)]">
            {gift.name}
          </h2>

          <p className="mt-2.5 text-xl font-semibold text-[var(--accent)] tabular-nums">
            {formatPrice(gift.price)}
          </p>

          <p className="mt-5 text-[15px] leading-[1.68] text-[var(--ink-soft)]">
            {gift.description}
          </p>

          {gift.details && gift.details.length > 0 && (
            <ul className="mt-6 space-y-2 border-t border-[var(--border)] pt-5">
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
        </div>

        <div className="mt-6 flex flex-col gap-2.5 pt-2 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <Button
            variant="primary"
            size="md"
            onClick={() => {
              addToParcel(gift.id);
              setParcelOpen(true);
            }}
          >
            {inParcel ? (
              <>
                <Check className="h-4 w-4" />
                <span>Add another</span>
              </>
            ) : (
              <>
                <ShoppingBag className="h-4 w-4" />
                <span>{sectionsConfig.catalog.detailAddLabel}</span>
              </>
            )}
          </Button>

          <Button variant="soft" size="md" onClick={onBack}>
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{sectionsConfig.catalog.detailBackLabel}</span>
          </Button>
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
      maxWidthClass="max-w-[860px]"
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
