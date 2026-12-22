import type { SiteConfig } from '@/types/site';

/**
 * SINGLE SOURCE OF TRUTH — SITE & BRAND CONFIGURATION
 *
 * Edit this file (along with categories.config.ts, sections.config.ts,
 * theme.config.ts, and catalog.seed.json) to turn this entire storefront
 * into a new brand, holiday, or product line without touching UI code.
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
    title: 'Petal & Parcel — The Valentine Edit',
    description:
      'Flowers, sweet treats, and keepsakes for the people who make your heart do that thing.',
    ogTitle: 'Petal & Parcel · Little gifts. Big feelings.',
  },
  locale: {
    language: 'en',
    currency: 'USD',
    currencyLocale: 'en-US',
  },
  announcement: {
    enabled: true,
    primary: 'THE VALENTINE EDIT',
    secondary: 'GIFTS FOR YOUR FAVORITE PEOPLE',
  },
  navigation: {
    storefrontCta: 'Browse gifts',
    storefrontHref: '#gifts',
    adminLinkLabel: 'Admin',
    parcelLabel: 'Your parcel',
    backToStorefront: 'View storefront',
  },
  event: {
    dateLabel: '14 February',
    targetIsoDate: '2027-02-14T00:00:00',
    footerNote: 'Same-week gift wrapping available on all curated parcels.',
  },
  parcel: {
    maxSuggestedItems: 3,
    title: 'Your Valentine Parcel',
    subtitle: 'Pair up to three favorites into one satin-wrapped keepsake box.',
    emptyTitle: 'Your parcel is waiting',
    emptyDescription:
      'Select any gift from the collection to build a custom ribbon-tied parcel.',
    notePlaceholder: 'Add a short handwritten note (included free)…',
    ctaLabel: 'Reserve this parcel',
    confirmationTitle: 'Parcel thoughtfully wrapped',
    confirmationMessage:
      'Your selection and handwritten note are saved locally. Ready to gift or share.',
  },
  admin: {
    loginEyebrow: 'PRIVATE WORKSPACE',
    loginTitle: 'Admin sign-in',
    loginSubtitle: 'Sign in to manage the Petal & Parcel gift catalog.',
    loginQuoteEyebrow: 'THE VALENTINE EDIT',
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
    eyebrow: 'MADE FOR FEBRUARY 14',
    headingLine1: 'Say it with something',
    headingLine2: 'they will keep.',
    description:
      'Every Petal & Parcel order arrives wrapped in crisp linen paper, finished with a hand-tied burgundy satin ribbon and your handwritten note.',
    copyright: '© 2026 Petal & Parcel. Curated with care.',
  },
};
