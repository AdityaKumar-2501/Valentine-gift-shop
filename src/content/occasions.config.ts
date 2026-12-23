import type { OccasionMode, OccasionPreset, WeekDayItem } from '@/types/site';

/**
 * OCCASION & VALENTINE WEEK CONFIGURATION
 *
 * Powers the live toggle between "The Valentine Week" (Feb 7–14) and
 * "14 Feb" across the announcement bar, hero, marquee, catalog, and footer.
 * Swap these presets to adapt the storefront for any season or festival week.
 */
export const DEFAULT_OCCASION_MODE: OccasionMode = 'valentine-week';

export const occasionPresets: Record<OccasionMode, OccasionPreset> = {
  'valentine-week': {
    id: 'valentine-week',
    toggleLabel: 'Valentine Week',
    announcementPrimary: 'THE VALENTINE WEEK',
    announcementSecondary: 'FEB 7–14 · EVERY DAY, A LITTLE GESTURE',
    heroEyebrow: 'THE VALENTINE WEEK · FEB 7–14',
    catalogEyebrow: 'CURATED FOR THE VALENTINE WEEK',
    catalogSubtitle: 'Flowers, treats & keepsakes for every day from Feb 7 to 14.',
    marqueeHighlight: 'Seven days of gifting',
    footerEyebrow: 'THE VALENTINE WEEK · FEB 7–14',
    dateLabel: '7–14 February',
    targetIsoDate: '2027-02-07T00:00:00',
  },
  'feb-14': {
    id: 'feb-14',
    toggleLabel: '14 Feb',
    announcementPrimary: 'VALENTINE’S DAY EDIT',
    announcementSecondary: 'FEBRUARY 14 · GIFTS FOR YOUR FAVORITE PEOPLE',
    heroEyebrow: 'THE FEBRUARY 14 COLLECTION',
    catalogEyebrow: 'MADE FOR FEBRUARY 14',
    catalogSubtitle: 'Flowers, treats & little things to keep for the big day.',
    marqueeHighlight: 'Made for February 14',
    footerEyebrow: 'MADE FOR FEBRUARY 14',
    dateLabel: '14 February',
    targetIsoDate: '2027-02-14T00:00:00',
  },
};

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
