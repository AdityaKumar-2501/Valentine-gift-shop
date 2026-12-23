import type { OccasionMode, OccasionPreset, WeekDayItem } from '@/types/site';

/**
 * EDITION CONFIGURATION
 *
 * `gifting` is the default live edition for year-round thoughtful gifting.
 * `valentine-edition` stays built-in and ready to flip live (remove `isComingSoon`)
 * whenever February arrives.
 */
export const DEFAULT_OCCASION_MODE: OccasionMode = 'gifting';

export const occasionPresets: Record<OccasionMode, OccasionPreset> = {
  gifting: {
    id: 'gifting',
    toggleLabel: 'Gifting',
    announcementPrimary: 'CURATED GIFTING EDIT',
    announcementSecondary: 'BIRTHDAYS · ANNIVERSARIES · JUST BECAUSE',
    heroEyebrow: 'THE GIFTING COLLECTION',
    heroDescription:
      'Flowers, sweet treats, and keepsakes thoughtfully wrapped for every occasion worth celebrating.',
    catalogEyebrow: 'MADE FOR EVERY OCCASION',
    catalogSubtitle:
      'Timeless gifts wrapped with satin ribbon — order directly on WhatsApp or Instagram.',
    marqueeHighlight: 'Made for every occasion',
    footerEyebrow: 'THOUGHTFUL GIFTING STUDIO',
    dateLabel: 'All Year',
    showCountdown: false,
    targetIsoDate: '2027-02-07T00:00:00',
  },
  'valentine-edition': {
    id: 'valentine-edition',
    toggleLabel: 'Valentine Edition',
    badgeLabel: 'Soon',
    isComingSoon: true,
    announcementPrimary: 'VALENTINE EDITION · COMING SOON',
    announcementSecondary: 'FEB 7–14 · PREVIEW THE VALENTINE WEEK',
    heroEyebrow: 'VALENTINE EDITION · COMING SOON',
    heroDescription:
      'A sneak peek at our upcoming Feb 7–14 Valentine Week edit — reserve early favorites via WhatsApp or Instagram.',
    catalogEyebrow: 'VALENTINE EDITION PREVIEW',
    catalogSubtitle: 'Flowers, treats & keepsakes for every day from Feb 7 to 14.',
    marqueeHighlight: 'Valentine Edition coming soon',
    footerEyebrow: 'VALENTINE EDITION · FEB 7–14',
    dateLabel: '7–14 February',
    showCountdown: true,
    targetIsoDate: '2027-02-07T00:00:00',
  },
};

export const giftingOccasionDays: WeekDayItem[] = [
  {
    id: 'birthdays',
    label: 'Birthdays',
    date: 'Popular',
    tagline: 'Bright blooms, sweet boxes, and lasting keepsakes for their day.',
    suggestedCategoryId: 'all',
  },
  {
    id: 'anniversaries',
    label: 'Anniversaries',
    date: 'Classic',
    tagline: 'Romantic stems and heirloom pieces wrapped like a memory.',
    suggestedCategoryId: 'flowers',
  },
  {
    id: 'thank-you',
    label: 'Thank You',
    date: 'Warm',
    tagline: 'Small-batch truffles and calm scents that say it effortlessly.',
    suggestedCategoryId: 'treats',
  },
  {
    id: 'housewarming',
    label: 'Housewarming',
    date: 'Home',
    tagline: 'Hand-poured candles and bath rituals for slow evenings.',
    suggestedCategoryId: 'keepsakes',
  },
  {
    id: 'just-because',
    label: 'Just Because',
    date: 'Any day',
    tagline: 'The best surprises never wait for a calendar date.',
    suggestedCategoryId: 'all',
  },
];

export const valentineWeekDays: WeekDayItem[] = [
  {
    id: 'rose-day',
    label: 'Rose Day',
    date: '7 Feb',
    tagline: 'Start the week with hand-tied garden roses.',
    suggestedCategoryId: 'flowers',
  },
  {
    id: 'propose-day',
    label: 'Propose Day',
    date: '8 Feb',
    tagline: 'A keepsake made for the question you have been saving.',
    suggestedCategoryId: 'keepsakes',
  },
  {
    id: 'chocolate-day',
    label: 'Chocolate Day',
    date: '9 Feb',
    tagline: 'Small-batch dark truffles they will not want to share.',
    suggestedCategoryId: 'treats',
  },
  {
    id: 'teddy-day',
    label: 'Teddy Day',
    date: '10 Feb',
    tagline: 'Soft comfort gifts made for slow, cosy evenings.',
    suggestedCategoryId: 'keepsakes',
  },
  {
    id: 'promise-day',
    label: 'Promise Day',
    date: '11 Feb',
    tagline: 'Handwritten notes and heirloom pieces meant to last.',
    suggestedCategoryId: 'keepsakes',
  },
  {
    id: 'hug-day',
    label: 'Hug Day',
    date: '12 Feb',
    tagline: 'Warm scents, soft petals, and quiet moments together.',
    suggestedCategoryId: 'keepsakes',
  },
  {
    id: 'kiss-day',
    label: 'Kiss Day',
    date: '13 Feb',
    tagline: 'Sweet boxes and evening candles before the grand finale.',
    suggestedCategoryId: 'treats',
  },
  {
    id: 'valentines-day',
    label: 'Valentine’s Day',
    date: '14 Feb',
    tagline: 'Everything wrapped together for the day itself.',
    suggestedCategoryId: 'all',
  },
];
