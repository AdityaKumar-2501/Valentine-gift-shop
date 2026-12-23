import { siteConfig } from '@/content/site.config';
import { formatPrice } from '@/lib/format';
import type { GiftItem } from '@/types/catalog';

/**
 * Generates a pre-filled WhatsApp Business deep link for direct ordering.
 * Replace `siteConfig.contact.whatsappNumber` with your real business number.
 */
export function buildWhatsAppUrl(message: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildGiftOrderMessage(gift: GiftItem, note?: string): string {
  const lines = [
    `Hi ${siteConfig.brand.name}! I'd like to order this gift:`,
    `• ${gift.name} — ${formatPrice(gift.price)}`,
  ];
  if (note && note.trim()) {
    lines.push(`• Note for card: "${note.trim()}"`);
  }
  lines.push('Could you share availability and delivery details?');
  return lines.join('\n');
}

export function buildParcelOrderMessage(
  items: Array<{ gift: GiftItem; quantity: number }>,
  total: number,
  note?: string,
): string {
  const lines = [
    `Hi ${siteConfig.brand.name}! I'd like to order this curated parcel:`,
    ...items.map(
      ({ gift, quantity }) =>
        `• ${quantity} × ${gift.name} — ${formatPrice(gift.price * quantity)}`,
    ),
    `Estimated total: ${formatPrice(total)}`,
  ];
  if (note && note.trim()) {
    lines.push(`Handwritten note: "${note.trim()}"`);
  }
  lines.push('Please let me know how to confirm the order.');
  return lines.join('\n');
}
