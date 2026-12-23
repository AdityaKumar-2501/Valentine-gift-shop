import type { Metadata } from 'next';
import {
  DynaPuff,
  Fredoka,
  Pacifico,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';

const dynaPuff = DynaPuff({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-promo',
  display: 'swap',
});

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-tag',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-script',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Petal & Parcel — Private Admin Studio',
  description: 'Standalone catalog management workspace for Petal & Parcel.',
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${dynaPuff.variable} ${fredoka.variable} ${plusJakartaSans.variable} ${pacifico.variable}`}
    >
      <body className="antialiased">{children}</body>
    </html>
  );
}
