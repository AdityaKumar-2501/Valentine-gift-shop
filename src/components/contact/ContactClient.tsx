'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FloatingPetals } from '@/components/motion/FloatingPetals';
import { ParcelDrawer } from '@/components/storefront/ParcelDrawer';
import { useCatalog } from '@/context/CatalogContext';
import { siteConfig } from '@/content/site.config';
import { buildGiftOrderMessage, buildWhatsAppUrl } from '@/lib/contact';
import { formatPrice } from '@/lib/format';
import { SILK_EASE } from '@/lib/motion';

export function ContactClient() {
  const { publishedGifts } = useCatalog();
  const [selectedGiftId, setSelectedGiftId] = useState(
    publishedGifts[0]?.id ?? '',
  );
  const [customNote, setCustomNote] = useState('');

  const selectedGift = useMemo(
    () =>
      publishedGifts.find((gift) => gift.id === selectedGiftId) ??
      publishedGifts[0],
    [publishedGifts, selectedGiftId],
  );

  const generalWhatsApp = buildWhatsAppUrl(
    `Hi ${siteConfig.brand.name}! I'd love to know more about your Valentine Week gift collection.`,
  );

  const inquiryWhatsApp = selectedGift
    ? buildWhatsAppUrl(buildGiftOrderMessage(selectedGift, customNote))
    : generalWhatsApp;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg)]">
      <FloatingPetals />
      <AnnouncementBar />
      <Navbar />

      <main className="relative z-10 mx-auto max-w-[1160px] px-4 py-10 sm:px-8 sm:py-14">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ink-soft)] transition hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to storefront</span>
        </Link>

        {/* Page hero heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: SILK_EASE }}
          className="mt-6 max-w-2xl"
        >
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
            <span aria-hidden="true">✦</span>
            <span>REACH {siteConfig.brand.name}</span>
          </p>
          <h1 className="font-promo mt-3 text-[clamp(2.15rem,4.6vw,3.4rem)] leading-[1.16] font-bold tracking-[-0.015em] text-[var(--ink)]">
            Order directly,{' '}
            <span className="font-script font-normal text-[var(--accent)]">
              with a real human.
            </span>
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-[var(--ink-soft)]">
            {siteConfig.contact.comingSoonBannerBody}
          </p>
        </motion.div>

        {/* Website checkout coming soon notice */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: SILK_EASE }}
          className="mt-8 flex flex-col gap-3 rounded-[20px] border border-[var(--border-strong)] bg-[var(--surface-blush)]/80 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
        >
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[var(--accent)] shadow-sm">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-[var(--ink)]">
                {siteConfig.contact.comingSoonBannerTitle}
              </p>
              <p className="mt-0.5 text-xs text-[var(--ink-soft)]">
                Tap WhatsApp Business or Instagram below to confirm your parcel in
                minutes.
              </p>
            </div>
          </div>
          <span className="self-start rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-[var(--accent)] uppercase sm:self-center">
            Coming soon
          </span>
        </motion.div>

        {/* Primary ordering channels: WhatsApp Business & Instagram */}
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {/* WhatsApp Business Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.14, ease: SILK_EASE }}
            className="flex flex-col justify-between rounded-[26px] border border-[var(--border)] bg-white p-7 shadow-[0_14px_40px_rgba(45,25,32,0.04)] sm:p-9"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e7f6ee] text-[#1d6b42]">
                  <MessageCircle className="h-6 w-6" />
                </span>
                <span className="rounded-full bg-[#e7f6ee] px-3 py-1 text-[11px] font-semibold text-[#1d6b42]">
                  Fastest reply
                </span>
              </div>

              <h2 className="mt-6 font-display text-[1.9rem] leading-tight text-[var(--ink)]">
                {siteConfig.contact.whatsappCardTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-soft)]">
                {siteConfig.contact.whatsappCardBody}
              </p>

              <p className="mt-5 text-sm font-semibold text-[var(--ink)]">
                {siteConfig.contact.whatsappDisplay}
              </p>
            </div>

            <a
              href={generalWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-medium text-white shadow-[0_10px_24px_rgba(115,28,55,0.2)] transition hover:bg-[var(--accent-hover)]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp Business</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Instagram Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: SILK_EASE }}
            className="flex flex-col justify-between rounded-[26px] border border-[var(--border)] bg-white p-7 shadow-[0_14px_40px_rgba(45,25,32,0.04)] sm:p-9"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--surface-blush)] text-[var(--accent)]">
                  <Instagram className="h-6 w-6" />
                </span>
                <span className="rounded-full bg-[var(--surface-blush)] px-3 py-1 text-[11px] font-semibold text-[var(--accent)]">
                  Daily drops
                </span>
              </div>

              <h2 className="mt-6 font-display text-[1.9rem] leading-tight text-[var(--ink)]">
                {siteConfig.contact.instagramCardTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-soft)]">
                {siteConfig.contact.instagramCardBody}
              </p>

              <p className="mt-5 text-sm font-semibold text-[var(--ink)]">
                {siteConfig.contact.instagramHandle}
              </p>
            </div>

            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-blush)]/65 px-6 text-sm font-medium text-[var(--accent)] transition hover:border-[var(--accent)]/40 hover:bg-[var(--accent-soft)]"
            >
              <Instagram className="h-4 w-4" />
              <span>Open Instagram Page</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>

        {/* Ready-made WhatsApp inquiry composer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: SILK_EASE }}
          className="mt-10 grid gap-8 rounded-[26px] border border-[var(--border)] bg-white p-6 sm:p-9 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
              QUICK ORDER NOTE
            </p>
            <h2 className="mt-2 font-display text-[1.9rem] leading-tight text-[var(--ink)]">
              Build a WhatsApp inquiry
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-soft)]">
              Choose a gift and an optional note for the linen card — we’ll
              pre-fill your WhatsApp message automatically.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="inquiry-gift"
                  className="block text-xs font-semibold text-[var(--ink)]"
                >
                  Choose gift
                </label>
                <select
                  id="inquiry-gift"
                  value={selectedGift?.id ?? ''}
                  onChange={(e) => setSelectedGiftId(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:bg-white focus:outline-none"
                >
                  {publishedGifts.map((gift) => (
                    <option key={gift.id} value={gift.id}>
                      {gift.name} — {formatPrice(gift.price)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="inquiry-note"
                  className="block text-xs font-semibold text-[var(--ink)]"
                >
                  Card note (optional)
                </label>
                <textarea
                  id="inquiry-note"
                  rows={3}
                  value={customNote}
                  onChange={(e) => setCustomNote(e.target.value)}
                  placeholder="Write a short message for the recipient…"
                  className="mt-1.5 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:bg-white focus:outline-none"
                />
              </div>

              <a
                href={inquiryWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[var(--accent)] px-6 text-sm font-medium text-white shadow-[0_8px_20px_rgba(115,28,55,0.18)] transition hover:bg-[var(--accent-hover)]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send inquiry on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right studio info column */}
          <div className="flex flex-col justify-between rounded-[20px] border border-[var(--border)] bg-[var(--surface-blush)]/65 p-6">
            <div>
              <h3 className="font-display text-xl text-[var(--ink)]">
                How ordering works
              </h3>
              <ol className="mt-4 space-y-4 text-sm text-[var(--ink-soft)]">
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-[var(--accent)]">
                    1
                  </span>
                  <span>
                    <strong className="text-[var(--ink)]">Browse & shortlist</strong>{' '}
                    gifts, order counts, and reviews right here on the website.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-[var(--accent)]">
                    2
                  </span>
                  <span>
                    <strong className="text-[var(--ink)]">Message us</strong> on
                    WhatsApp Business or Instagram DM with your picks.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-semibold text-[var(--accent)]">
                    3
                  </span>
                  <span>
                    <strong className="text-[var(--ink)]">Wrap & deliver</strong>{' '}
                    once confirmed — ribbon-tied with your handwritten note.
                  </span>
                </li>
              </ol>
            </div>

            <div className="mt-7 space-y-2.5 border-t border-[var(--border-strong)]/70 pt-5 text-xs text-[var(--ink-soft)]">
              <p className="flex items-center gap-2">
                <Clock className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{siteConfig.contact.hours}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{siteConfig.contact.locationLabel}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[var(--accent)]" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-[var(--accent)] hover:underline"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />
      <ParcelDrawer />
    </div>
  );
}
