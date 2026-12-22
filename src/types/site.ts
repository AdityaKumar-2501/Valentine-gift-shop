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
    backToStorefront: string;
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
