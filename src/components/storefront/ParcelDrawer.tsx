'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Instagram,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useCatalog } from '@/context/CatalogContext';
import { siteConfig } from '@/content/site.config';
import { buildParcelOrderMessage, buildWhatsAppUrl } from '@/lib/contact';
import { formatPrice } from '@/lib/format';
import { SILK_EASE } from '@/lib/motion';

export function ParcelDrawer() {
  const {
    gifts,
    parcel,
    parcelNote,
    parcelOpen,
    parcelCount,
    parcelTotal,
    setParcelOpen,
    updateParcelQuantity,
    removeFromParcel,
    setParcelNote,
    showToast,
  } = useCatalog();
  const [copied, setCopied] = useState(false);

  const enrichedItems = parcel
    .map((selection) => {
      const gift = gifts.find((g) => g.id === selection.giftId);
      return gift ? { gift, quantity: selection.quantity } : null;
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const target = siteConfig.parcel.maxSuggestedItems;
  const fillPercent = Math.min(100, Math.round((parcelCount / target) * 100));

  const orderMessage = buildParcelOrderMessage(
    enrichedItems,
    parcelTotal,
    parcelNote,
  );
  const whatsAppHref = buildWhatsAppUrl(orderMessage);

  const handleCopyForInstagram = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage);
      setCopied(true);
      showToast('Order note copied — paste it in Instagram DM!');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast('Could not copy automatically — please use WhatsApp instead.');
    }
  };

  return (
    <AnimatePresence>
      {parcelOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={siteConfig.parcel.title}
          className="fixed inset-0 z-50 flex justify-end"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setParcelOpen(false)}
            className="absolute inset-0 bg-[#2d1920]/38 backdrop-blur-[3px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.42, ease: SILK_EASE }}
            className="relative z-10 flex h-full w-full max-w-[440px] flex-col border-l border-[var(--border)] bg-[var(--bg)] shadow-[-24px_0_70px_rgba(45,25,32,0.16)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between border-b border-[var(--border)] px-6 py-5">
              <div>
                <h2 className="font-display text-2xl text-[var(--ink)]">
                  {siteConfig.parcel.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-soft)]">
                  {siteConfig.parcel.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setParcelOpen(false)}
                aria-label="Close parcel drawer"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-[var(--surface-blush)] text-[var(--accent)] transition hover:bg-[var(--accent-soft)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Ribbon fill meter */}
            {enrichedItems.length > 0 && (
              <div className="border-b border-[var(--border)] bg-[var(--surface-blush)]/45 px-6 py-3.5">
                <div className="flex items-center justify-between text-xs font-medium text-[var(--accent)]">
                  <span>
                    {parcelCount >= target
                      ? 'Signature keepsake box complete'
                      : `${parcelCount} of ${target} favorites tucked inside`}
                  </span>
                  <span>{fillPercent}%</span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${fillPercent}%` }}
                    transition={{ duration: 0.5, ease: SILK_EASE }}
                    className="h-full rounded-full bg-[var(--accent)]"
                  />
                </div>
              </div>
            )}

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {enrichedItems.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--surface-blush)] text-[var(--accent)]">
                    <ShoppingBag className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-[var(--ink)]">
                    {siteConfig.parcel.emptyTitle}
                  </h3>
                  <p className="mt-2 max-w-[26ch] text-sm leading-relaxed text-[var(--ink-soft)]">
                    {siteConfig.parcel.emptyDescription}
                  </p>
                  <Button
                    variant="soft"
                    className="mt-6"
                    onClick={() => setParcelOpen(false)}
                  >
                    Explore gifts
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence initial={false}>
                    {enrichedItems.map(({ gift, quantity }) => (
                      <motion.div
                        key={gift.id}
                        layout
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        className="flex gap-3.5 rounded-[18px] border border-[var(--border)] bg-white p-3"
                      >
                        <img
                          src={gift.image}
                          alt={gift.name}
                          className="h-20 w-20 shrink-0 rounded-[12px] object-cover"
                        />
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-sans truncate text-sm font-bold text-[var(--ink)]">
                              {gift.name}
                            </p>
                            <button
                              type="button"
                              onClick={() => removeFromParcel(gift.id)}
                              aria-label={`Remove ${gift.name}`}
                              className="cursor-pointer rounded-md p-1 text-[var(--ink-muted)] transition hover:bg-[#fce8ec] hover:text-[#9b1c36]"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="flex items-center justify-between pt-2">
                            <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg)] p-0.5">
                              <button
                                type="button"
                                onClick={() => updateParcelQuantity(gift.id, -1)}
                                aria-label="Decrease quantity"
                                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[var(--ink)] transition hover:bg-[var(--surface-blush)]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="min-w-6 text-center text-xs font-semibold tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateParcelQuantity(gift.id, 1)}
                                aria-label="Increase quantity"
                                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[var(--ink)] transition hover:bg-[var(--surface-blush)]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <span className="text-sm font-semibold text-[var(--accent)] tabular-nums">
                              {formatPrice(gift.price * quantity)}
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>

                  {/* Handwritten love note card */}
                  <div className="pt-2">
                    <label
                      htmlFor="parcel-note"
                      className="font-script block text-lg text-[var(--accent)]"
                    >
                      Send a love note
                    </label>
                    <textarea
                      id="parcel-note"
                      rows={3}
                      value={parcelNote}
                      onChange={(e) => setParcelNote(e.target.value)}
                      placeholder={siteConfig.parcel.notePlaceholder}
                      className="mt-2 w-full rounded-[16px] border border-[var(--border)] bg-white px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer — direct WhatsApp Business & Instagram DM ordering */}
            {enrichedItems.length > 0 && (
              <div className="border-t border-[var(--border)] bg-white px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[var(--ink-soft)]">
                    Estimated total
                  </span>
                  <span className="font-sans text-xl font-bold text-[var(--ink)] tabular-nums">
                    {formatPrice(parcelTotal)}
                  </span>
                </div>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--ink-muted)]">
                  Online checkout is coming soon. Send this list directly to our
                  WhatsApp Business or Instagram DM to confirm your order.
                </p>

                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-medium text-white shadow-[0_8px_22px_rgba(115,28,55,0.2)] transition hover:bg-[var(--accent-hover)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{siteConfig.parcel.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <div className="mt-2.5 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyForInstagram}
                    className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-xs font-medium text-[var(--accent)] transition hover:bg-[var(--surface-blush)]/60"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy for DM</span>
                      </>
                    )}
                  </button>

                  <a
                    href={siteConfig.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--surface-blush)]/55 px-3 text-xs font-medium text-[var(--accent)] transition hover:bg-[var(--accent-soft)]"
                  >
                    <Instagram className="h-3.5 w-3.5" />
                    <span>Open Instagram</span>
                  </a>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
