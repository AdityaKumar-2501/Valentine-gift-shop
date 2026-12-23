export type GiftStatus = 'published' | 'draft';

export interface Category {
  id: string;
  label: string;
  badgeBg: string;
  badgeText: string;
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
  ordersCount?: number;
  rating?: number;
  reviewCount?: number;
}

export const categories: Category[] = [
  { id: 'flowers', label: 'Flowers', badgeBg: '#f9dfe7', badgeText: '#6f1d35' },
  { id: 'treats', label: 'Treats', badgeBg: '#f8e8d2', badgeText: '#6f1d35' },
  { id: 'keepsakes', label: 'Keepsakes', badgeBg: '#e8e1f6', badgeText: '#5e2144' },
];

export const ADMIN_CURRENCY = 'USD';
export const ADMIN_LOCALE = 'en-US';
export const STOREFRONT_PUBLIC_URL = (
  process.env.NEXT_PUBLIC_STOREFRONT_URL ?? 'http://localhost:3000'
).replace(/\/$/, '');

export function resolveImageUrl(image: string): string {
  if (!image) return `${STOREFRONT_PUBLIC_URL}/images/hero-parcel.jpg`;
  if (image.startsWith('data:') || /^https?:\/\//i.test(image)) return image;
  return `${STOREFRONT_PUBLIC_URL}${image.startsWith('/') ? '' : '/'}${image}`;
}

export function formatPrice(amount: number): string {
  return new Intl.NumberFormat(ADMIN_LOCALE, {
    style: 'currency',
    currency: ADMIN_CURRENCY,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}
