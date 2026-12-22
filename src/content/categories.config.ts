import type { Category } from '@/types/catalog';

/**
 * CATEGORY CONFIGURATION
 *
 * Add, remove, or recolor categories here. The storefront filter pills,
 * mood cards, catalog badges, and Admin form dropdown all update automatically.
 */
export const categoriesConfig: Category[] = [
  {
    id: 'flowers',
    label: 'Flowers',
    description: 'Garden roses, ranunculus & soft seasonal stems.',
    badgeBg: '#f9dfe7',
    badgeText: '#6f1d35',
    surfaceTint: '#f9ecf0',
    moodTitle: 'The Romantic',
    moodSubtitle: 'Still smiles at hand-tied roses and a handwritten card.',
  },
  {
    id: 'treats',
    label: 'Treats',
    description: 'Small-batch truffles & rich cacao confections.',
    badgeBg: '#f8e8d2',
    badgeText: '#6f1d35',
    surfaceTint: '#fbf3e8',
    moodTitle: 'The Sweet Tooth',
    moodSubtitle: 'Promises “just one truffle” and quietly reaches for three.',
  },
  {
    id: 'keepsakes',
    label: 'Keepsakes',
    description: 'Candles, bath rituals & heirloom treasures to keep.',
    badgeBg: '#e8e1f6',
    badgeText: '#5e2144',
    surfaceTint: '#f2eef9',
    moodTitle: 'The Collector',
    moodSubtitle: 'Treasures quiet evenings, soft glow, and lasting little things.',
  },
];

export function getCategoryById(id: string): Category | undefined {
  return categoriesConfig.find((category) => category.id === id);
}
