import type { SocialConfig } from '@/types/site';

/**
 * SOCIAL PROOF, VISITOR STATS & CUSTOMER REVIEWS
 *
 * Each review references a `giftId` so it renders both in the storefront
 * reviews section AND inside that specific gift's detail modal/page.
 * Replace these preview quotes with live data anytime without touching UI code.
 */
export const socialConfig: SocialConfig = {
  eyebrow: 'LOVED BY THOUSANDS',
  title: 'Notes from happy gifters',
  subtitle: 'Real impressions from people wrapping parcels all week long.',
  liveVisitorsLabel: 'browsing gifts right now',
  liveVisitorsCount: 42,
  stats: [
    {
      id: 'visitors',
      value: 14820,
      suffix: '+',
      label: 'People visited',
      sublabel: 'This gifting season',
    },
    {
      id: 'parcels',
      value: 2640,
      suffix: '+',
      label: 'Parcels wrapped',
      sublabel: 'Hand-tied with satin ribbon',
    },
    {
      id: 'rating',
      value: 4.9,
      suffix: '/5',
      decimals: 1,
      label: 'Average rating',
      sublabel: 'From verified gift orders',
    },
    {
      id: 'repeat',
      value: 98,
      suffix: '%',
      label: 'Would gift again',
      sublabel: 'Across flowers & keepsakes',
    },
  ],
  reviews: [
    {
      id: 'rev-1',
      giftId: 'gift-blush-hour-bouquet',
      author: 'Ananya Sharma',
      location: 'Mumbai',
      initials: 'AS',
      avatarBg: '#f9dfe7',
      rating: 5,
      dateLabel: 'Rose Day',
      occasionTag: 'Flowers',
      giftName: 'Blush Hour Bouquet',
      quote:
        'The parchment wrap and satin ribbon looked straight out of a magazine. She kept the bouquet on her desk all week and even saved the ribbon.',
    },
    {
      id: 'rev-2',
      giftId: 'gift-sweet-on-you-truffles',
      author: 'Daniel Brooks',
      location: 'London',
      initials: 'DB',
      avatarBg: '#f8e8d2',
      rating: 5,
      dateLabel: 'Chocolate Day',
      occasionTag: 'Treats',
      giftName: 'Sweet on You Truffles',
      quote:
        'Ordered the heart box thinking it was just pretty packaging, honestly did not expect the truffles to be that rich and fresh. Gone in two nights.',
    },
    {
      id: 'rev-3',
      giftId: 'gift-love-note-candle',
      author: 'Meera Nair',
      location: 'Bengaluru',
      initials: 'MN',
      avatarBg: '#e8e1f6',
      rating: 5,
      dateLabel: 'Promise Day',
      occasionTag: 'Keepsakes',
      giftName: 'Love Note Candle',
      quote:
        'Warm vanilla without being too sweet, and the lilac glass jar is genuinely lovely even after lighting it every evening. Felt so thoughtful.',
    },
    {
      id: 'rev-4',
      giftId: 'gift-parchment-memory-box',
      author: 'Kabir Mehta',
      location: 'New Delhi',
      initials: 'KM',
      avatarBg: '#f9dfe7',
      rating: 5,
      dateLabel: 'Valentine Week',
      occasionTag: 'Keepsakes',
      giftName: 'Parchment Memory Box',
      quote:
        'I wrote a short note on every scroll for each day of Valentine Week. Easily the most meaningful gift I have ever put together.',
    },
    {
      id: 'rev-5',
      giftId: 'gift-rosewater-bath-soak',
      author: 'Claire Bennett',
      location: 'Austin',
      initials: 'CB',
      avatarBg: '#f8e8d2',
      rating: 5,
      dateLabel: 'Hug Day',
      occasionTag: 'Keepsakes',
      giftName: 'Rosewater Bath Soak',
      quote:
        'Such a calm, grown-up take on Valentine gifting — nothing tacky or overly loud. Arrived neatly cushioned with a sweet handwritten card.',
    },
    {
      id: 'rev-6',
      giftId: 'gift-heirloom-heart-pendant',
      author: 'Rohan Verma',
      location: 'Pune',
      initials: 'RV',
      avatarBg: '#e8e1f6',
      rating: 5,
      dateLabel: '14 Feb',
      occasionTag: 'Keepsakes',
      giftName: 'Heirloom Heart Pendant',
      quote:
        'Dainty enough that she actually wears it every day. The unboxing alone felt like a whole moment — definitely bookmarking this for anniversaries.',
    },
  ],
};

export function getReviewsForGift(giftId: string) {
  return socialConfig.reviews.filter((review) => review.giftId === giftId);
}
