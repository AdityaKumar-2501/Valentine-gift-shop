'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ImagePlus, Trash2, X } from 'lucide-react';
import {
  ADMIN_CURRENCY,
  categories,
  resolveImageUrl,
  type GiftItem,
  type GiftStatus,
} from '@/lib/admin-config';
import { compressImageFile } from '@/lib/image';

interface GiftFormModalProps {
  open: boolean;
  editingGift: GiftItem | null;
  saving: boolean;
  errorMessage?: string;
  onClose: () => void;
  onSave: (payload: Partial<GiftItem> & { id?: string }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export function GiftFormModal({
  open,
  editingGift,
  saving,
  errorMessage,
  onClose,
  onSave,
  onDelete,
}: GiftFormModalProps) {
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0].id);
  const [price, setPrice] = useState('');
  const [ordersCount, setOrdersCount] = useState('0');
  const [rating, setRating] = useState('4.9');
  const [reviewCount, setReviewCount] = useState('0');
  const [description, setDescription] = useState('');
  const [detailsText, setDetailsText] = useState('');
  const [image, setImage] = useState('/images/hero-parcel.jpg');
  const [imageLabel, setImageLabel] = useState('hero-parcel.jpg');
  const [status, setStatus] = useState<GiftStatus>('published');
  const [uploadError, setUploadError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (editingGift) {
      setName(editingGift.name);
      setCategoryId(editingGift.categoryId);
      setPrice(String(editingGift.price));
      setOrdersCount(String(editingGift.ordersCount ?? 0));
      setRating(String(editingGift.rating ?? 4.9));
      setReviewCount(String(editingGift.reviewCount ?? 0));
      setDescription(editingGift.description);
      setDetailsText(editingGift.details.join('\n'));
      setImage(editingGift.image);
      setImageLabel(
        editingGift.image.startsWith('data:')
          ? 'Uploaded product photo'
          : editingGift.image.split('/').pop() ?? editingGift.image,
      );
      setStatus(editingGift.status);
    } else {
      setName('');
      setCategoryId(categories[0].id);
      setPrice('');
      setOrdersCount('0');
      setRating('5.0');
      setReviewCount('0');
      setDescription('');
      setDetailsText('');
      setImage('/images/hero-parcel.jpg');
      setImageLabel('hero-parcel.jpg');
      setStatus('published');
    }
    setUploadError('');
    setConfirmDelete(false);
  }, [open, editingGift]);

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploadError('');
    try {
      const dataUrl = await compressImageFile(file);
      setImage(dataUrl);
      setImageLabel(file.name);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to load image.');
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    const numericPrice = Number(price);
    if (!name.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) return;

    await onSave({
      id: editingGift?.id,
      name: name.trim(),
      price: numericPrice,
      categoryId,
      ordersCount: Math.max(0, Number(ordersCount) || 0),
      rating: Math.min(5, Math.max(1, Number(rating) || 4.9)),
      reviewCount: Math.max(0, Number(reviewCount) || 0),
      shortDescription: description.trim().slice(0, 78),
      description: description.trim() || name.trim(),
      details: detailsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      image,
      status,
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#2d1920]/42 backdrop-blur-[4px]"
          />

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            className="relative z-10 max-h-[92dvh] w-full max-w-[560px] overflow-y-auto rounded-[24px] border border-[var(--border)] bg-white p-6 shadow-[0_32px_90px_rgba(45,25,32,0.22)] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
              <div>
                <h2 className="font-promo text-2xl font-bold text-[var(--ink)]">
                  {editingGift ? 'Edit gift' : 'Add gift'}
                </h2>
                <p className="mt-1 text-xs text-[var(--ink-soft)]">
                  Changes sync straight to your live storefront catalog.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--surface-blush)] text-[var(--accent)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--ink)]">
                  Gift name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 text-sm focus:border-[var(--accent)] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[var(--ink)]">
                    Category
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm focus:border-[var(--accent)] focus:bg-white focus:outline-none"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[var(--ink)]">
                    Price ({ADMIN_CURRENCY})
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 text-sm tabular-nums focus:border-[var(--accent)] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[var(--ink)]">
                    Orders
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={ordersCount}
                    onChange={(e) => setOrdersCount(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm tabular-nums focus:border-[var(--accent)] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--ink)]">
                    Rating
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    step="0.1"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm tabular-nums focus:border-[var(--accent)] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[var(--ink)]">
                    Reviews
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={reviewCount}
                    onChange={(e) => setReviewCount(e.target.value)}
                    className="mt-1.5 h-10 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-3 text-sm tabular-nums focus:border-[var(--accent)] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--ink)]">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-1.5 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm focus:border-[var(--accent)] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--ink)]">
                  Details (one per line)
                </label>
                <textarea
                  rows={2}
                  value={detailsText}
                  onChange={(e) => setDetailsText(e.target.value)}
                  className="mt-1.5 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm focus:border-[var(--accent)] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[var(--ink)]">
                  Product photo
                </span>
                <label className="mt-1.5 flex cursor-pointer items-center gap-3.5 rounded-[14px] border border-[var(--border)] bg-[var(--bg)] p-2.5 transition hover:bg-white">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface-blush)]">
                    {image ? (
                      <img
                        src={resolveImageUrl(image)}
                        alt="Preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[var(--accent)]">
                        <ImagePlus className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[var(--ink)]">
                      {imageLabel}
                    </p>
                    <p className="text-[11px] text-[var(--ink-muted)]">
                      Upload JPG, PNG, or WebP
                    </p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
                {uploadError && (
                  <p className="mt-1 text-xs text-[#9b1c36]">{uploadError}</p>
                )}
              </div>

              <div className="flex items-center justify-between rounded-[14px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3">
                <span className="text-xs font-semibold text-[var(--ink)]">
                  Publish to storefront
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setStatus((prev) =>
                      prev === 'published' ? 'draft' : 'published',
                    )
                  }
                  className={
                    status === 'published'
                      ? 'font-tag inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--success-bg)] px-3 py-1 text-xs font-semibold text-[var(--success-ink)]'
                      : 'font-tag inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--draft-bg)] px-3 py-1 text-xs font-semibold text-[var(--draft-ink)]'
                  }
                >
                  <span
                    className={
                      status === 'published'
                        ? 'h-1.5 w-1.5 rounded-full bg-[var(--success-ink)]'
                        : 'h-1.5 w-1.5 rounded-full bg-[var(--draft-ink)]'
                    }
                  />
                  <span>{status === 'published' ? 'Published' : 'Draft'}</span>
                </button>
              </div>
            </div>

            {errorMessage && (
              <div className="mt-5 rounded-[12px] border border-[#f5c6cf] bg-[#fce8ec] px-4 py-3 text-xs leading-relaxed font-medium text-[#9b1c36]">
                {errorMessage}
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
              <div>
                {editingGift && (
                  <button
                    type="button"
                    disabled={saving}
                    onClick={async () => {
                      if (!confirmDelete) {
                        setConfirmDelete(true);
                        return;
                      }
                      await onDelete(editingGift.id);
                    }}
                    className={
                      confirmDelete
                        ? 'font-tag inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-[#fce8ec] px-3.5 text-xs font-semibold text-[#9b1c36]'
                        : 'font-tag inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-[var(--ink-soft)] hover:bg-[#fce8ec] hover:text-[#9b1c36]'
                    }
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{confirmDelete ? 'Confirm delete' : 'Delete'}</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="font-tag h-10 cursor-pointer rounded-full border border-[var(--border-strong)] bg-white px-5 text-sm font-semibold text-[var(--accent)]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="font-tag inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(115,28,55,0.2)] disabled:opacity-60"
                >
                  <span>{saving ? 'Saving…' : 'Save gift'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.form>
        </div>
      )}
    </AnimatePresence>
  );
}
