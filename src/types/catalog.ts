export type GiftStatus = 'published' | 'draft';

export interface Category {
  id: string;
  label: string;
  description: string;
  badgeBg: string;
  badgeText: string;
  surfaceTint: string;
  moodTitle: string;
  moodSubtitle: string;
}

export interface GiftItem {
  id: string;
  slug: string;
  name: string;
  price: number;
  categoryId: string;
  shortDescription: string;
  description: string;
  details: string[];
  image: string;
  status: GiftStatus;
  featured?: boolean;
  ribbonColor?: string;
}

export interface ParcelSelection {
  giftId: string;
  quantity: number;
}
