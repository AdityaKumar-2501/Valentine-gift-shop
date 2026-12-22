import type { Metadata } from 'next';
import { DM_Sans, Fraunces } from 'next/font/google';
import { Providers } from '@/components/Providers';
import { siteConfig } from '@/content/site.config';
import { themeConfig } from '@/content/theme.config';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

export const metadata: Metadata = {
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  openGraph: {
    title: siteConfig.seo.ogTitle,
    description: siteConfig.seo.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const c = themeConfig.colors;
  const themeStyle = {
    '--bg': c.background,
    '--surface': c.surface,
    '--surface-blush': c.surfaceBlush,
    '--surface-bar': c.surfaceAnnouncement,
    '--surface-muted': c.surfaceMuted,
    '--ink': c.ink,
    '--ink-soft': c.inkSoft,
    '--ink-muted': c.inkMuted,
    '--accent': c.accent,
    '--accent-hover': c.accentHover,
    '--accent-soft': c.accentSoft,
    '--border': c.border,
    '--border-strong': c.borderStrong,
    '--success-bg': c.successBg,
    '--success-ink': c.successInk,
    '--draft-bg': c.draftBg,
    '--draft-ink': c.draftInk,
  } as React.CSSProperties;

  return (
    <html
      lang={siteConfig.locale.language}
      className={`${fraunces.variable} ${dmSans.variable}`}
      style={themeStyle}
    >
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
