'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Lock,
  Plus,
  RefreshCw,
} from 'lucide-react';
import { GiftFormModal } from '@/components/GiftFormModal';
import {
  categories,
  formatPrice,
  resolveImageUrl,
  STOREFRONT_PUBLIC_URL,
  type GiftItem,
} from '@/lib/admin-config';

export function AdminPortal() {
  const [checking, setChecking] = useState(true);
  const [email, setEmail] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [gifts, setGifts] = useState<GiftItem[]>([]);
  const [loadingGifts, setLoadingGifts] = useState(false);
  const [apiError, setApiError] = useState('');
  const [notice, setNotice] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingGift, setEditingGift] = useState<GiftItem | null>(null);
  const [saving, setSaving] = useState(false);

  const flash = useCallback((msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(''), 3200);
  }, []);

  const fetchGifts = useCallback(async () => {
    setLoadingGifts(true);
    setApiError('');
    try {
      const res = await fetch('/api/catalog', { cache: 'no-store' });
      const data = (await res.json()) as { gifts?: GiftItem[]; error?: string };
      if (!res.ok) {
        setApiError(data.error ?? 'Failed to load catalog.');
        return;
      }
      setGifts(data.gifts ?? []);
    } catch {
      setApiError('Unable to reach the admin proxy API.');
    } finally {
      setLoadingGifts(false);
    }
  }, []);

  useEffect(() => {
    fetch('/api/auth/session', { cache: 'no-store' })
      .then((res) => res.json())
      .then((data: { authenticated?: boolean; email?: string | null }) => {
        if (data.authenticated && data.email) {
          setEmail(data.email);
          void fetchGifts();
        }
      })
      .finally(() => setChecking(false));
  }, [fetchGifts]);

  const handleLogin = async (event: FormEvent) => {
    event.preventDefault();
    setLoggingIn(true);
    setLoginError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = (await res.json()) as { email?: string; error?: string };
      if (!res.ok) {
        setLoginError(data.error ?? 'Sign-in failed.');
        return;
      }
      setEmail(data.email ?? loginEmail);
      await fetchGifts();
    } catch {
      setLoginError('Network error while signing in.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    setEmail('');
    setGifts([]);
  };

  const handleSaveGift = async (payload: Partial<GiftItem> & { id?: string }) => {
    setSaving(true);
    setApiError('');
    try {
      const method = payload.id ? 'PUT' : 'POST';
      const res = await fetch('/api/catalog', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { gifts?: GiftItem[]; error?: string };
      if (!res.ok) {
        setApiError(data.error ?? 'Save failed.');
        return;
      }
      if (data.gifts) setGifts(data.gifts);
      setModalOpen(false);
      flash(payload.id ? 'Gift updated on live storefront' : 'New gift added to storefront');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleStatus = async (gift: GiftItem) => {
    setApiError('');
    const nextStatus = gift.status === 'published' ? 'draft' : 'published';
    try {
      const res = await fetch('/api/catalog', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: gift.id, status: nextStatus }),
      });
      const data = (await res.json()) as { gifts?: GiftItem[]; error?: string };
      if (!res.ok) {
        setApiError(data.error ?? 'Could not update gift visibility.');
        return;
      }
      if (data.gifts) {
        setGifts(data.gifts);
        flash(
          nextStatus === 'published'
            ? `“${gift.name}” published`
            : `“${gift.name}” moved to draft`,
        );
      }
    } catch {
      setApiError('Network error while updating gift visibility.');
    }
  };

  const handleDelete = async (id: string) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/catalog?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = (await res.json()) as { gifts?: GiftItem[]; error?: string };
      if (!res.ok) {
        setApiError(data.error ?? 'Delete failed.');
        return;
      }
      if (data.gifts) setGifts(data.gifts);
      setModalOpen(false);
      flash('Gift deleted from storefront');
    } finally {
      setSaving(false);
    }
  };

  if (checking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] text-sm text-[var(--ink-soft)]">
        Checking workspace session…
      </div>
    );
  }

  if (!email) {
    return (
      <div className="flex min-h-screen flex-col bg-[var(--bg)]">
        <header className="border-b border-[var(--border)] bg-[var(--bg)]/90">
          <div className="mx-auto flex h-[72px] max-w-[1160px] items-center justify-between px-5 sm:px-8">
            <span className="inline-flex items-center gap-2.5">
              <span className="font-promo text-xl font-semibold text-[var(--ink)]">
                Petal &amp; Parcel
              </span>
              <span className="font-tag rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                Private Admin
              </span>
            </span>
            <a
              href={STOREFRONT_PUBLIC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-soft)] hover:text-[var(--accent)]"
            >
              <span>Open storefront</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </header>

        <main className="flex flex-1 items-center justify-center px-5 py-12">
          <div className="grid w-full max-w-[900px] overflow-hidden rounded-[26px] border border-[var(--border)] bg-white shadow-[0_24px_70px_rgba(115,28,55,0.08)] md:grid-cols-[46%_54%]">
            <div className="relative min-h-[240px] bg-[var(--surface-blush)]">
              <img
                src={resolveImageUrl('/images/hero-parcel.jpg')}
                alt="Petal & Parcel"
                className="h-full w-full object-cover"
              />
              <div className="absolute right-5 bottom-5 left-5 rounded-[18px] bg-white/94 px-5 py-4 shadow-lg backdrop-blur-md">
                <p className="font-tag text-[10px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                  STANDALONE HOST
                </p>
                <p className="font-script mt-1 text-xl text-[var(--ink)]">
                  Good gifts, thoughtfully chosen.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center px-8 py-10 sm:px-12 sm:py-14">
              <p className="font-tag inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
                <Lock className="h-3 w-3" />
                <span>Private Workspace</span>
              </p>
              <h1 className="font-promo mt-2 text-3xl font-bold text-[var(--ink)]">
                Admin sign-in
              </h1>
              <p className="mt-2 text-sm text-[var(--ink-soft)]">
                Sign in with your server credentials to manage the live storefront
                catalog.
              </p>

              <form onSubmit={handleLogin} className="mt-7 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[var(--ink)]">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="admin@petalandparcel.com"
                    className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 text-sm focus:border-[var(--accent)] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--ink)]">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 text-sm focus:border-[var(--accent)] focus:bg-white focus:outline-none"
                  />
                </div>

                {loginError && (
                  <p className="rounded-[10px] bg-[#fce8ec] px-3 py-2 text-xs font-medium text-[#9b1c36]">
                    {loginError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loggingIn}
                  className="font-tag mt-2 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--accent)] text-sm font-semibold text-white shadow-[0_8px_22px_rgba(115,28,55,0.2)] disabled:opacity-60"
                >
                  <span>{loggingIn ? 'Signing in…' : 'Sign in'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--bg)]">
      <header className="sticky top-0 z-20 border-b border-[var(--border)] bg-[var(--bg)]/92 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8">
          <span className="inline-flex items-center gap-2.5">
            <span className="font-promo text-xl font-semibold text-[var(--ink)]">
              Petal &amp; Parcel
            </span>
            <span className="font-tag rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
              Admin
            </span>
          </span>

          <div className="flex items-center gap-3 sm:gap-4">
            <span className="hidden text-xs text-[var(--ink-muted)] md:inline">
              {email}
            </span>
            <a
              href={STOREFRONT_PUBLIC_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink-soft)] hover:text-[var(--accent)] sm:text-sm"
            >
              <span>View storefront</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="font-tag h-8 cursor-pointer rounded-full border border-[var(--border-strong)] bg-white px-3.5 text-xs font-semibold text-[var(--accent)]"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1160px] px-5 py-10 sm:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-tag text-[11px] font-semibold tracking-[0.16em] text-[var(--accent)] uppercase">
              ✦ Connected to {STOREFRONT_PUBLIC_URL}
            </p>
            <h1 className="font-promo mt-2 text-3xl font-bold text-[var(--ink)] sm:text-4xl">
              Gift catalog
            </h1>
            <p className="mt-1.5 text-sm text-[var(--ink-soft)]">
              Manage the live gifts, prices, order counts, and visibility shown on
              your public storefront.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => void fetchGifts()}
              className="font-tag inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-white px-4 text-xs font-semibold text-[var(--accent)]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setEditingGift(null);
                setModalOpen(true);
              }}
              className="font-tag inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(115,28,55,0.2)]"
            >
              <Plus className="h-4 w-4" />
              <span>Add gift</span>
            </button>
          </div>
        </div>

        {apiError && (
          <div className="mt-6 rounded-[14px] border border-[#f5c6cf] bg-[#fce8ec] px-4 py-3 text-xs font-medium text-[#9b1c36]">
            {apiError}
          </div>
        )}

        <div className="mt-7 overflow-hidden rounded-[22px] border border-[var(--border)] bg-white shadow-[0_10px_34px_rgba(45,25,32,0.03)]">
          <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
            <h2 className="font-tag text-base font-semibold text-[var(--ink)]">
              All gifts
            </h2>
            <span className="text-xs font-medium text-[var(--ink-muted)]">
              {loadingGifts ? 'Loading…' : `${gifts.length} gifts`}
            </span>
          </div>

          <div className="divide-y divide-[var(--border)]">
            {gifts.map((gift) => {
              const cat = categories.find((c) => c.id === gift.categoryId);
              const isPublished = gift.status === 'published';
              return (
                <div
                  key={gift.id}
                  className="flex flex-col justify-between gap-4 px-5 py-4 transition hover:bg-[var(--surface-blush)]/25 sm:flex-row sm:items-center sm:px-6"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <img
                      src={resolveImageUrl(gift.image)}
                      alt={gift.name}
                      className="h-12 w-12 shrink-0 rounded-[12px] border border-[var(--border)] object-cover"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[var(--ink)]">
                        {gift.name}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[var(--ink-soft)]">
                        {formatPrice(gift.price)} · {gift.ordersCount ?? 0} ordered ·{' '}
                        {cat?.label ?? gift.categoryId}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => void handleToggleStatus(gift)}
                      className={
                        isPublished
                          ? 'font-tag inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--success-bg)] px-3 py-1 text-xs font-semibold text-[var(--success-ink)]'
                          : 'font-tag inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--draft-bg)] px-3 py-1 text-xs font-semibold text-[var(--draft-ink)]'
                      }
                    >
                      <span
                        className={
                          isPublished
                            ? 'h-1.5 w-1.5 rounded-full bg-[var(--success-ink)]'
                            : 'h-1.5 w-1.5 rounded-full bg-[var(--draft-ink)]'
                        }
                      />
                      <span>{isPublished ? 'Published' : 'Draft'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setEditingGift(gift);
                        setModalOpen(true);
                      }}
                      className="font-tag inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-white px-3.5 text-xs font-semibold text-[var(--accent)] hover:bg-[var(--surface-blush)]/45"
                    >
                      <span>Edit</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-5 rounded-[14px] border border-[var(--border)] bg-[var(--surface-blush)]/75 px-5 py-3.5 text-xs font-medium text-[var(--accent)]">
          ● This app is hosted separately from the public storefront. Visitors on
          the main website see zero admin links and cannot access draft gifts.
        </div>
      </main>

      <GiftFormModal
        open={modalOpen}
        editingGift={editingGift}
        saving={saving}
        errorMessage={apiError}
        onClose={() => {
          setApiError('');
          setModalOpen(false);
        }}
        onSave={handleSaveGift}
        onDelete={handleDelete}
      />

      {notice && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold text-white shadow-xl">
          {notice}
        </div>
      )}
    </div>
  );
}
