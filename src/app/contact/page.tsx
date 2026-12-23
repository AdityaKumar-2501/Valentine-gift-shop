import type { Metadata } from 'next';
import { ContactClient } from '@/components/contact/ContactClient';
import { siteConfig } from '@/content/site.config';

export const metadata: Metadata = {
  title: `Contact Us — ${siteConfig.brand.name}`,
  description:
    'Order directly via WhatsApp Business or Instagram DM while online checkout is coming soon.',
};

export default function ContactPage() {
  return <ContactClient />;
}
