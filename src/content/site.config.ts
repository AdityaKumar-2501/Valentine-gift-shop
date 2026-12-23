import type { SiteConfig } from '@/types/site';

/**
 * SINGLE SOURCE OF TRUTH — SITE & BRAND CONFIGURATION
 *
 * Edit this file (along with categories.config.ts, sections.config.ts,
 * occasions.config.ts, social.config.ts, theme.config.ts, and catalog.seed.json)
 * to turn this entire storefront into a new brand, holiday, or product line
 * without touching UI code.
 */
export const siteConfig: SiteConfig = {
  brand: {
    name: 'Petal & Parcel',
    tagline: 'Thoughtfully wrapped gifts for the people you love.',
    adminLabel: 'Admin',
    logoMark: 'blossom',
    defaultAdminEmail: 'admin@petalandparcel.com',
  },
  seo: {
    title: 'Petal & Parcel — The Valentine Week Edit',
    description:
      'Flowers, sweet treats, and keepsakes to browse online and order directly via WhatsApp Business or Instagram.',
    ogTitle: 'Petal & Parcel · Little gifts. Big feelings.',
  },
  locale: {
    language: 'en',
    currency: 'USD',
    currencyLocale: 'en-US',
  },
  announcement: {
    enabled: true,
    primary: 'THE VALENTINE WEEK',
    secondary: 'ORDER VIA WHATSAPP OR INSTAGRAM · CHECKOUT COMING SOON',
  },
  navigation: {
    storefrontCta: 'Browse gifts',
    storefrontHref: '/#gifts',
    adminLinkLabel: 'Admin',
    parcelLabel: 'Saved parcel',
    contactLabel: 'Contact us',
    backToStorefront: 'View storefront',
  },
  contact: {
    whatsappNumber: '919876543210',
    whatsappDisplay: '+91 98765 43210',
    instagramHandle: '@petalandparcel',
    instagramUrl: 'https://instagram.com/petalandparcel',
    email: 'hello@petalandparcel.com',
    hours: 'Daily, 10:00 AM – 8:00 PM IST',
    locationLabel: 'Mumbai & Pan-India Parcel Delivery',
    comingSoonBannerTitle: 'Direct website purchasing is coming soon',
    comingSoonBannerBody:
      'Browse our full collection here, check order counts and customer notes, then place your order directly through our WhatsApp Business or Instagram account.',
    whatsappCardTitle: 'Order on WhatsApp Business',
    whatsappCardBody:
      'Fastest way to confirm availability, customize your handwritten note, and lock your delivery date.',
    instagramCardTitle: 'Message us on Instagram',
    instagramCardBody:
      'Explore unboxing reels, daily Valentine Week drops, and send us a DM to reserve any parcel.',
  },
  event: {
    dateLabel: '7–14 February',
    targetIsoDate: '2027-02-07T00:00:00',
    footerNote: 'Same-week satin gift wrapping available on all curated parcels.',
  },
  parcel: {
    maxSuggestedItems: 3,
    title: 'Your Saved Parcel',
    subtitle:
      'Build your wishlist here, then send it straight to WhatsApp or Instagram to order.',
    emptyTitle: 'Your parcel list is empty',
    emptyDescription:
      'Save any gift from the catalog to send a single ready-made order message.',
    notePlaceholder: 'Add a short handwritten note (included free)…',
    ctaLabel: 'Order parcel on WhatsApp',
    confirmationTitle: 'Order summary ready',
    confirmationMessage:
      'Website checkout is coming soon. Send your saved list on WhatsApp Business or Instagram DM to confirm.',
  },
  admin: {
    loginEyebrow: 'PRIVATE WORKSPACE',
    loginTitle: 'Admin sign-in',
    loginSubtitle: 'Sign in to manage the Petal & Parcel gift catalog.',
    loginQuoteEyebrow: 'THE VALENTINE WEEK',
    loginQuote: 'Good gifts, thoughtfully chosen.',
    loginHint: 'Preview workspace: enter any email and password to continue.',
    dashboardEyebrow: 'SHOP MANAGEMENT',
    dashboardTitle: 'Gift catalog',
    dashboardSubtitle: 'Add or edit the gifts that appear in your storefront.',
    addButtonLabel: 'Add gift',
    infoBanner:
      "Published gifts are visible to everyone. Shoppers don't need an account.",
    heroImage: '/images/hero-parcel.jpg',
  },
  footer: {
    eyebrow: 'THE VALENTINE WEEK',
    headingLine1: 'Say it with something',
    headingLine2: 'they will keep.',
    description:
      'Every Petal & Parcel order arrives wrapped in crisp linen paper, finished with a hand-tied burgundy satin ribbon and your handwritten note.',
    madeWithPrefix: 'Made with',
    companyName: 'Petal & Parcel Studio',
    copyright: '© 2026 Petal & Parcel Studio. All rights reserved.',
  },
};
