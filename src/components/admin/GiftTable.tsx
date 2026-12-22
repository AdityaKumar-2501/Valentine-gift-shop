'use client';

import { ArrowUpRight } from 'lucide-react';
import { CategoryBadge } from '@/components/ui/CategoryBadge';
import { cn, formatPrice } from '@/lib/format';
import type { GiftItem } from '@/types/catalog';

interface GiftTableProps {
  gifts: GiftItem[];
  onEdit: (gift: GiftItem) => void;
  onToggleStatus: (id: string) => void;
}

export function GiftTable({ gifts, onEdit, onToggleStatus }: GiftTableProps) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-[var(--border)] bg-white shadow-[0_10px_34px_rgba(45,25,32,0.03)] sm:rounded-[22px]">
      {/* Card heading */}
      <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4 sm:px-6">
        <h2 className="font-display text-lg text-[var(--ink)]">All gifts</h2>
        <span className="text-xs font-medium text-[var(--ink-muted)]">
          {gifts.length} {gifts.length === 1 ? 'gift' : 'gifts'}
        </span>
      </div>

      {/* Mobile card list (no horizontal scroll needed) */}
      <div className="divide-y divide-[var(--border)] md:hidden">
        {gifts.map((gift) => {
          const isPublished = gift.status === 'published';
          return (
            <div key={gift.id} className="space-y-3 p-4">
              <div className="flex items-start gap-3">
                <img
                  src={gift.image}
                  alt={gift.name}
                  className="h-14 w-14 shrink-0 rounded-[12px] border border-[var(--border)] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-sm font-semibold text-[var(--ink)]">
                      {gift.name}
                    </p>
                    <span className="shrink-0 text-sm font-semibold text-[var(--accent)] tabular-nums">
                      {formatPrice(gift.price)}
                    </span>
                  </div>
                  <p className="mt-0.5 line-clamp-2 text-xs text-[var(--ink-soft)]">
                    {gift.shortDescription}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CategoryBadge categoryId={gift.categoryId} />
                  <button
                    type="button"
                    onClick={() => onToggleStatus(gift.id)}
                    className={cn(
                      'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-medium',
                      isPublished
                        ? 'bg-[var(--success-bg)] text-[var(--success-ink)]'
                        : 'bg-[var(--draft-bg)] text-[var(--draft-ink)]',
                    )}
                  >
                    <span
                      className={cn(
                        'h-1.5 w-1.5 rounded-full',
                        isPublished
                          ? 'bg-[var(--success-ink)]'
                          : 'bg-[var(--draft-ink)]',
                      )}
                    />
                    <span>{isPublished ? 'Published' : 'Draft'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onEdit(gift)}
                  className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-white px-3.5 text-xs font-medium text-[var(--accent)]"
                >
                  <span>Edit</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop table view */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[660px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[var(--border)] bg-[var(--bg)]/60 text-[10.5px] font-semibold tracking-[0.14em] text-[var(--ink-muted)] uppercase">
              <th className="px-6 py-3">Gift</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-6 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border)]">
            {gifts.map((gift) => {
              const isPublished = gift.status === 'published';
              return (
                <tr
                  key={gift.id}
                  className="transition-colors hover:bg-[var(--surface-blush)]/28"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3.5">
                      <img
                        src={gift.image}
                        alt={gift.name}
                        className="h-12 w-12 shrink-0 rounded-[12px] border border-[var(--border)] object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[var(--ink)]">
                          {gift.name}
                        </p>
                        <p className="mt-0.5 max-w-[300px] truncate text-xs text-[var(--ink-soft)]">
                          {gift.shortDescription}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <CategoryBadge categoryId={gift.categoryId} />
                  </td>

                  <td className="px-4 py-4 text-sm font-medium text-[var(--ink)] tabular-nums">
                    {formatPrice(gift.price)}
                  </td>

                  <td className="px-4 py-4">
                    <button
                      type="button"
                      onClick={() => onToggleStatus(gift.id)}
                      title="Click to toggle visibility"
                      className={cn(
                        'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition hover:brightness-95',
                        isPublished
                          ? 'bg-[var(--success-bg)] text-[var(--success-ink)]'
                          : 'bg-[var(--draft-bg)] text-[var(--draft-ink)]',
                      )}
                    >
                      <span
                        className={cn(
                          'h-1.5 w-1.5 rounded-full',
                          isPublished
                            ? 'bg-[var(--success-ink)]'
                            : 'bg-[var(--draft-ink)]',
                        )}
                      />
                      <span>{isPublished ? 'Published' : 'Draft'}</span>
                    </button>
                  </td>

                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => onEdit(gift)}
                      className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-white px-3.5 text-xs font-medium text-[var(--accent)] transition hover:border-[var(--accent)]/40 hover:bg-[var(--surface-blush)]/45"
                    >
                      <span>Edit</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
