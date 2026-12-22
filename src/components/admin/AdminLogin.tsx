'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/context/AuthContext';
import { siteConfig } from '@/content/site.config';
import { SILK_EASE } from '@/lib/motion';

export function AdminLogin() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState(siteConfig.brand.defaultAdminEmail);
  const [password, setPassword] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    signIn(email);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)]">
      {/* Admin top chrome */}
      <header className="border-b border-[var(--border)] bg-[var(--bg)]/90">
        <div className="mx-auto flex h-[74px] max-w-[1200px] items-center justify-between px-5 sm:px-8">
          <Link href="/">
            <BrandMark showAdminPill />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ink-soft)] transition hover:text-[var(--accent)]"
          >
            <span>{siteConfig.navigation.backToStorefront}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </header>

      {/* Centered split sign-in card matching design/Untitled.png */}
      <main className="flex flex-1 items-center justify-center px-5 py-12 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: SILK_EASE }}
          className="grid w-full max-w-[920px] overflow-hidden rounded-[28px] border border-[var(--border)] bg-white shadow-[0_24px_70px_rgba(115,28,55,0.08)] md:grid-cols-[46%_54%]"
        >
          {/* Left full-bleed photo with editorial quote badge */}
          <div className="relative min-h-[260px] overflow-hidden bg-[var(--surface-blush)] md:min-h-[500px]">
            <img
              src={siteConfig.admin.heroImage}
              alt="Petal & Parcel curated Valentine gift box"
              className="h-full w-full object-cover object-center"
            />
            <div className="absolute right-5 bottom-5 left-5 rounded-[18px] bg-white/94 px-5 py-4 shadow-[0_12px_30px_rgba(45,25,32,0.14)] backdrop-blur-md">
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
                {siteConfig.admin.loginQuoteEyebrow}
              </p>
              <p className="mt-1 font-display text-[1.45rem] leading-snug text-[var(--ink)] italic">
                {siteConfig.admin.loginQuote}
              </p>
            </div>
          </div>

          {/* Right sign-in form */}
          <div className="flex flex-col justify-center px-8 py-10 sm:px-12 sm:py-14">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[var(--accent)] uppercase">
              {siteConfig.admin.loginEyebrow}
            </p>
            <h1 className="mt-2 font-display text-[2.4rem] leading-tight tracking-[-0.02em] text-[var(--ink)]">
              {siteConfig.admin.loginTitle}
            </h1>
            <p className="mt-2 text-sm text-[var(--ink-soft)]">
              {siteConfig.admin.loginSubtitle}
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-semibold text-[var(--ink)]"
                >
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@petalandparcel.com"
                  className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition focus:border-[var(--accent)] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-semibold text-[var(--ink)]"
                >
                  Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] transition focus:border-[var(--accent)] focus:bg-white focus:outline-none"
                />
              </div>

              <Button type="submit" size="lg" className="mt-2 w-full">
                <span>Sign in</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <p className="mt-5 text-center text-xs text-[var(--ink-muted)]">
              {siteConfig.admin.loginHint}
            </p>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
