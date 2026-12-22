import type { SectionsConfig } from '@/types/site';

/**
 * STOREFRONT SECTIONS COPY
 *
 * Swap any headline, subheadline, badge, or ticker phrase here without
 * editing layout or animation components.
 */
export const sectionsConfig: SectionsConfig = {
  hero: {
    eyebrow: 'THE VALENTINE COLLECTION',
    headlinePrimary: 'Little gifts.',
    headlineAccent: 'Big feelings.',
    description:
      'Flowers, sweet treats, and keepsakes for the people who make your heart do that thing.',
    ctaLabel: 'Explore the collection',
    secondaryLabel: 'Scroll to unwrap',
    image: '/images/hero-parcel.jpg',
    imageAlt:
      'Cream gift box wrapped in a lush deep burgundy satin ribbon surrounded by pink garden roses and a cream envelope',
    imageBadge: 'PICKED WITH LOVE',
  },
  marquee: {
    enabled: true,
    items: [
      'Hand-tied botanicals',
      'Small-batch truffles',
      'Satin-wrapped parcels',
      'Handwritten notes',
      'Heirloom keepsakes',
      'Made for February 14',
    ],
  },
  moods: {
    eyebrow: 'CURATED BY FEELING',
    title: 'Who are you spoiling?',
    subtitle: 'Pick a mood and we will guide you straight to their corner of the shop.',
  },
  unwrapShowcase: {
    enabled: true,
    eyebrow: 'INSIDE THE PARCEL',
    title: 'Scroll to unwrap',
    subtitle:
      'Every box is layered like a love letter — lift the ribbon to preview our signature favorites.',
    ctaHint: 'Click any piece to peek inside',
    mobileTitle: 'Tap to unwrap',
    mobileSubtitle:
      'Open our signature keepsake box to reveal four favorites tucked inside.',
    mobileUnwrapLabel: 'Open the parcel',
    mobileRewrapLabel: 'Close box',
  },
  catalog: {
    eyebrow: 'MADE FOR FEBRUARY 14',
    title: 'Find their kind of gift',
    subtitle: 'Flowers, treats & little things to keep.',
    allLabel: 'All gifts',
    cardCta: 'View gift',
    emptyTitle: 'Nothing in this edit yet',
    emptySubtitle: 'Try exploring another category or add a new gift in the admin workspace.',
    detailBackLabel: 'Back to gifts',
    detailAddLabel: 'Add to parcel',
    detailAddedLabel: 'In your parcel',
  },
};
