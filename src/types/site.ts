export interface SiteConfig {
  brand: {
    name: string;
    tagline: string;
    adminLabel: string;
    logoMark: 'blossom' | 'sparkle' | 'heart';
    defaultAdminEmail: string;
  };
  seo: {
    title: string;
    description: string;
    ogTitle: string;
  };
  locale: {
    language: string;
    currency: string;
    currencyLocale: string;
  };
  announcement: {
    enabled: boolean;
    primary: string;
    secondary: string;
  };
  navigation: {
    storefrontCta: string;
    storefrontHref: string;
    adminLinkLabel: string;
    parcelLabel: string;
    contactLabel: string;
    backToStorefront: string;
  };
  contact: {
    whatsappNumber: string;
    whatsappDisplay: string;
    instagramHandle: string;
    instagramUrl: string;
    email: string;
    hours: string;
    locationLabel: string;
    comingSoonBannerTitle: string;
    comingSoonBannerBody: string;
    whatsappCardTitle: string;
    whatsappCardBody: string;
    instagramCardTitle: string;
    instagramCardBody: string;
  };
  event: {
    dateLabel: string;
    targetIsoDate: string;
    footerNote: string;
  };
  parcel: {
    maxSuggestedItems: number;
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDescription: string;
    notePlaceholder: string;
    ctaLabel: string;
    confirmationTitle: string;
    confirmationMessage: string;
  };
  admin: {
    loginEyebrow: string;
    loginTitle: string;
    loginSubtitle: string;
    loginQuoteEyebrow: string;
    loginQuote: string;
    loginHint: string;
    dashboardEyebrow: string;
    dashboardTitle: string;
    dashboardSubtitle: string;
    addButtonLabel: string;
    infoBanner: string;
    heroImage: string;
  };
  footer: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    madeWithPrefix: string;
    companyName: string;
    copyright: string;
  };
}

export interface SectionsConfig {
  hero: {
    eyebrow: string;
    headlinePrimary: string;
    headlineAccent: string;
    description: string;
    ctaLabel: string;
    secondaryLabel: string;
    image: string;
    imageAlt: string;
    imageBadge: string;
  };
  marquee: {
    enabled: boolean;
    items: string[];
  };
  moods: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  unwrapShowcase: {
    enabled: boolean;
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaHint: string;
    mobileTitle: string;
    mobileSubtitle: string;
    mobileUnwrapLabel: string;
    mobileRewrapLabel: string;
  };
  catalog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    allLabel: string;
    cardCta: string;
    emptyTitle: string;
    emptySubtitle: string;
    detailBackLabel: string;
    detailAddLabel: string;
    detailAddedLabel: string;
  };
}

export type OccasionMode = 'gifting' | 'valentine-edition';

export interface OccasionPreset {
  id: OccasionMode;
  toggleLabel: string;
  badgeLabel?: string;
  isComingSoon?: boolean;
  announcementPrimary: string;
  announcementSecondary: string;
  heroEyebrow: string;
  heroDescription: string;
  catalogEyebrow: string;
  catalogSubtitle: string;
  marqueeHighlight: string;
  footerEyebrow: string;
  dateLabel: string;
  showCountdown: boolean;
  targetIsoDate: string;
}

export interface WeekDayItem {
  id: string;
  label: string;
  date: string;
  tagline: string;
  suggestedCategoryId: string;
}

export interface SocialStat {
  id: string;
  value: number;
  suffix: string;
  decimals?: number;
  label: string;
  sublabel: string;
}

export interface ReviewItem {
  id: string;
  giftId: string;
  author: string;
  location: string;
  initials: string;
  avatarBg: string;
  rating: number;
  dateLabel: string;
  occasionTag: string;
  giftName: string;
  quote: string;
  photo?: string;
}

export interface SocialConfig {
  eyebrow: string;
  title: string;
  subtitle: string;
  liveVisitorsLabel: string;
  liveVisitorsCount: number;
  stats: SocialStat[];
  reviews: ReviewItem[];
}

