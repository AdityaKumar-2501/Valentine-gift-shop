import type { SocialConfig } from '@/types/site';

/**
 * SOCIAL PROOF, VISITOR STATS & CUSTOMER REVIEWS
 *
 * Each review references a `giftId` so it renders both in the storefront
 * reviews section AND inside that specific gift's detail modal/page.
 * Reviews with `photo` render authentic natural customer snapshots.
 */
export const socialConfig: SocialConfig = {
  eyebrow: 'LOVED BY THOUSANDS',
  title: 'Notes from happy gifters',
  subtitle: 'Real impressions and snapshots from people sharing parcels every day.',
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
      dateLabel: 'Birthday',
      occasionTag: 'Flowers',
      giftName: 'Blush Hour Bouquet',
      photo: '/images/reviews/review-bouquet.jpg',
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
      dateLabel: 'Anniversary',
      occasionTag: 'Treats',
      giftName: 'Sweet on You Truffles',
      photo: '/images/reviews/review-truffles.jpg',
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
      dateLabel: 'Housewarming',
      occasionTag: 'Keepsakes',
      giftName: 'Love Note Candle',
      photo: '/images/reviews/review-candle.jpg',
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
      dateLabel: 'Just Because',
      occasionTag: 'Keepsakes',
      giftName: 'Parchment Memory Box',
      quote:
        'I wrote a short note on every scroll for our weekend trip. Easily the most meaningful gift box I have ever put together.',
    },
    {
      id: 'rev-5',
      giftId: 'gift-rosewater-bath-soak',
      author: 'Claire Bennett',
      location: 'Austin',
      initials: 'CB',
      avatarBg: '#f8e8d2',
      rating: 5,
      dateLabel: 'Thank You',
      occasionTag: 'Keepsakes',
      giftName: 'Rosewater Bath Soak',
      quote:
        'Such a calm, grown-up take on gifting — nothing tacky or overly loud. Arrived neatly cushioned with a sweet handwritten card.',
    },
    {
      id: 'rev-6',
      giftId: 'gift-heirloom-heart-pendant',
      author: 'Rohan Verma',
      location: 'Pune',
      initials: 'RV',
      avatarBg: '#e8e1f6',
      rating: 5,
      dateLabel: 'Anniversary',
      occasionTag: 'Keepsakes',
      giftName: 'Heirloom Heart Pendant',
      quote:
        'Dainty enough that she actually wears it every day. The unboxing alone felt like a whole moment — definitely bookmarking this for every milestone.',
    },
  ],
};

export function getReviewsForGift(giftId: string) {
  return socialConfig.reviews.filter((review) => review.giftId === giftId);
}
