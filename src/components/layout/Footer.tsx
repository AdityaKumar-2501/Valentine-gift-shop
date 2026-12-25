'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  Heart,
  Instagram,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { useOccasion } from '@/context/OccasionContext';
import { siteConfig } from '@/content/site.config';
import { buildWhatsAppUrl } from '@/lib/contact';
import { getDaysUntil } from '@/lib/format';
import { SILK_EASE, SOFT_VIEWPORT } from '@/lib/motion';

export function Footer() {
  const { preset } = useOccasion();
  const [daysLeft, setDaysLeft] = useState<number | null>(null);

  useEffect(() => {
    setDaysLeft(getDaysUntil(preset.targetIsoDate));
  }, [preset.targetIsoDate]);

  const generalWhatsApp = buildWhatsAppUrl(
    `Hi ${siteConfig.brand.name}! I'd love to browse your Valentine Week gifts and place an order.`,
  );

  return (
    <footer className="relative z-10 mx-auto max-w-[1260px] px-4 pt-8 pb-10 sm:px-8 sm:pt-14 sm:pb-14">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SOFT_VIEWPORT}
        transition={{ duration: 0.72, ease: SILK_EASE }}
        className="overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface-blush)] px-6 py-11 sm:rounded-[30px] sm:px-12 sm:py-16 lg:px-16 lg:py-20"
      >
        {/* Top CTA band */}
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--border-strong)]/80 pb-12 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="inline-flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
              <span aria-hidden="true">✦</span>
              <span>{preset.footerEyebrow}</span>
              {preset.showCountdown && daysLeft !== null && daysLeft > 0 && (
                <>
                  <span aria-hidden="true" className="opacity-45">
                    ·
                  </span>
                  <span>{daysLeft} days to go</span>
                </>
              )}
            </p>
            <h2 className="font-promo mt-4 text-[clamp(2rem,4.6vw,3.3rem)] leading-[1.14] font-bold tracking-[-0.015em] text-[var(--ink)]">
              {siteConfig.footer.headingLine1}{' '}
              <span className="font-script font-normal text-[var(--accent)]">
                {siteConfig.footer.headingLine2}
              </span>
            </h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[var(--ink-soft)]">
              {siteConfig.footer.description}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3.5 lg:items-end">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/#gifts"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-[var(--accent)] px-7 text-sm font-medium text-white shadow-[0_8px_22px_rgba(115,28,55,0.2)] transition hover:bg-[var(--accent-hover)]"
              >
                <span>{siteConfig.navigation.storefrontCta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-white/90 px-6 text-sm font-medium text-[var(--accent)] transition hover:border-[var(--accent)]/40 hover:bg-white"
              >
                <span>{siteConfig.navigation.contactLabel}</span>
              </Link>
            </div>
            <p className="text-xs text-[var(--ink-soft)]">
              {siteConfig.event.footerNote}
            </p>
          </div>
        </div>

        {/* Expanded 4-column info grid */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_1fr_1.1fr] lg:py-14">
          {/* Column 1: Brand + Social */}
          <div>
            <BrandMark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--ink-soft)]">
              {siteConfig.brand.tagline} Direct website purchasing is coming
              soon — for now, order smoothly through WhatsApp Business or
              Instagram DM.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <a
                href={generalWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order on WhatsApp Business"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--accent)] transition hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit our Instagram page"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--accent)] transition hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                aria-label="Email us"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] bg-white text-[var(--accent)] transition hover:-translate-y-0.5 hover:bg-[var(--accent)] hover:text-white"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-soft)]">
              <li>
                <Link href="/" className="transition hover:text-[var(--accent)]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#gifts" className="transition hover:text-[var(--accent)]">
                  Gift catalog
                </Link>
              </li>
              <li>
                <Link href="/#unwrap" className="transition hover:text-[var(--accent)]">
                  Inside the parcel
                </Link>
              </li>
              <li>
                <Link href="/#reviews" className="transition hover:text-[var(--accent)]">
                  Customer reviews
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition hover:text-[var(--accent)]">
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Ordering */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
              How to order
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-soft)]">
              <li>
                <a
                  href={generalWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] transition hover:text-[var(--accent)]"
                >
                  <span>WhatsApp Business</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] transition hover:text-[var(--accent)]"
                >
                  <span>Instagram DM</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li className="pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-[var(--accent)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                  Online checkout coming soon
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Reach us */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[var(--ink-soft)]">
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{siteConfig.contact.whatsappDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{siteConfig.contact.instagramHandle}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                <span>{siteConfig.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom signature bar with Made with love + company name */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border-strong)]/80 pt-7 text-xs text-[var(--ink-soft)] sm:flex-row sm:items-center">
          <p className="inline-flex flex-wrap items-center gap-1.5 text-[13px] font-medium text-[var(--ink)]">
            <span>{siteConfig.footer.madeWithPrefix}</span>
            <Heart
              aria-hidden="true"
              className="h-3.5 w-3.5 fill-[var(--accent)] text-[var(--accent)]"
            />
            <span>by</span>
            <span className="font-script text-[17px] font-normal text-[var(--accent)]">
              {siteConfig.footer.companyName}
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{siteConfig.footer.copyright}</span>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
