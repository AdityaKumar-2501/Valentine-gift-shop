'use client';

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowRight, ImagePlus, Trash2, X } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { categoriesConfig } from '@/content/categories.config';
import { siteConfig } from '@/content/site.config';
import { compressImageFile } from '@/lib/image';
import { cn } from '@/lib/format';
import type { GiftItem, GiftStatus } from '@/types/catalog';

interface GiftFormModalProps {
  open: boolean;
  editingGift: GiftItem | null;
  onClose: () => void;
  onSave: (payload: {
    id?: string;
    name: string;
    price: number;
    categoryId: string;
    shortDescription: string;
    description: string;
    details: string[];
    image: string;
    status: GiftStatus;
  }) => void;
  onDelete?: (id: string) => void;
}

export function GiftFormModal({
  open,
  editingGift,
  onClose,
  onSave,
  onDelete,
}: GiftFormModalProps) {
  const [name, setName] = useState('');
  const [categoryId, setCategoryId] = useState(categoriesConfig[0]?.id ?? 'flowers');
  const [price, setPrice] = useState('');
  const [description, setDescription] = useState('');
  const [detailsText, setDetailsText] = useState('');
  const [image, setImage] = useState('');
  const [imageLabel, setImageLabel] = useState('');
  const [status, setStatus] = useState<GiftStatus>('published');
  const [uploadError, setUploadError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    if (!open) return;
    if (editingGift) {
      setName(editingGift.name);
      setCategoryId(editingGift.categoryId);
      setPrice(String(editingGift.price));
      setDescription(editingGift.description);
      setDetailsText(editingGift.details.join('\n'));
      setImage(editingGift.image);
      const basename = editingGift.image.startsWith('data:')
        ? 'Uploaded product photo'
        : editingGift.image.split('/').pop() ?? editingGift.image;
      setImageLabel(basename);
      setStatus(editingGift.status);
    } else {
      setName('');
      setCategoryId(categoriesConfig[0]?.id ?? 'flowers');
      setPrice('');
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
      setUploadError(
        err instanceof Error ? err.message : 'Unable to process image.',
      );
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const numericPrice = Number(price);
    if (!name.trim() || Number.isNaN(numericPrice) || numericPrice <= 0) return;

    const details = detailsText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    onSave({
      id: editingGift?.id,
      name: name.trim(),
      price: numericPrice,
      categoryId,
      shortDescription: description.trim().slice(0, 78),
      description: description.trim() || name.trim(),
      details,
      image: image || '/images/hero-parcel.jpg',
      status,
    });
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      maxWidthClass="max-w-[540px]"
      ariaLabel={editingGift ? 'Edit gift' : 'Add gift'}
    >
      <form onSubmit={handleSubmit} className="p-6 sm:p-8">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div>
            <h2 className="font-display text-[1.95rem] leading-tight text-[var(--ink)]">
              {editingGift ? 'Edit gift' : 'Add gift'}
            </h2>
            <p className="mt-1 text-xs text-[var(--ink-soft)]">
              {editingGift
                ? 'Update pricing, description, or visibility on the storefront.'
                : 'Create a new gift listing for the storefront catalog.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--surface-blush)] text-[var(--accent)] transition hover:bg-[var(--accent-soft)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Fields */}
        <div className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="gift-name"
              className="block text-xs font-semibold text-[var(--ink)]"
            >
              Gift name
            </label>
            <input
              id="gift-name"
              required
              maxLength={64}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Blush Hour Bouquet"
              className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 text-sm text-[var(--ink)] transition focus:border-[var(--accent)] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="gift-category"
                className="block text-xs font-semibold text-[var(--ink)]"
              >
                Category
              </label>
              <select
                id="gift-category"
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm text-[var(--ink)] transition focus:border-[var(--accent)] focus:bg-white focus:outline-none"
              >
                {categoriesConfig.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="gift-price"
                className="block text-xs font-semibold text-[var(--ink)]"
              >
                Price ({siteConfig.locale.currency})
              </label>
              <input
                id="gift-price"
                type="number"
                required
                min="1"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="48.00"
                className="mt-1.5 h-11 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 text-sm text-[var(--ink)] tabular-nums transition focus:border-[var(--accent)] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="gift-description"
              className="block text-xs font-semibold text-[var(--ink)]"
            >
              Description
            </label>
            <textarea
              id="gift-description"
              rows={3}
              required
              maxLength={320}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Write a warm, concise description shoppers will love."
              className="mt-1.5 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-sm text-[var(--ink)] transition focus:border-[var(--accent)] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="gift-details"
              className="block text-xs font-semibold text-[var(--ink)]"
            >
              Included details <span className="font-normal text-[var(--ink-muted)]">(one per line, optional)</span>
            </label>
            <textarea
              id="gift-details"
              rows={2}
              value={detailsText}
              onChange={(e) => setDetailsText(e.target.value)}
              placeholder={'12 seasonal garden roses\nComplimentary linen note card'}
              className="mt-1.5 w-full rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-sm text-[var(--ink)] transition focus:border-[var(--accent)] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Product photo preview + file upload */}
          <div>
            <span className="block text-xs font-semibold text-[var(--ink)]">
              Product photo
            </span>
            <label className="mt-1.5 flex cursor-pointer items-center gap-3.5 rounded-[14px] border border-[var(--border)] bg-[var(--bg)] p-2.5 transition hover:border-[var(--border-strong)] hover:bg-white">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[10px] border border-[var(--border)] bg-[var(--surface-blush)]">
                {image ? (
                  <img
                    src={image}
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
                  {imageLabel || 'Choose a product photo'}
                </p>
                <p className="text-[11px] text-[var(--ink-muted)]">
                  Click to upload JPG, PNG, or WebP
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
              <p className="mt-1.5 text-xs text-[#9b1c36]">{uploadError}</p>
            )}
          </div>

          {/* Publish toggle row */}
          <div className="flex items-center justify-between rounded-[14px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3">
            <span className="text-xs font-semibold text-[var(--ink)]">
              Publish to storefront
            </span>
            <button
              type="button"
              onClick={() =>
                setStatus((prev) => (prev === 'published' ? 'draft' : 'published'))
              }
              className={cn(
                'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition',
                status === 'published'
                  ? 'bg-[var(--success-bg)] text-[var(--success-ink)]'
                  : 'bg-[var(--draft-bg)] text-[var(--draft-ink)]',
              )}
            >
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
                  status === 'published'
                    ? 'bg-[var(--success-ink)]'
                    : 'bg-[var(--draft-ink)]',
                )}
              />
              <span>{status === 'published' ? 'Published' : 'Draft'}</span>
            </button>
          </div>
        </div>

        {/* Footer actions */}
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-5">
          <div>
            {editingGift && onDelete && (
              <Button
                type="button"
                variant={confirmDelete ? 'danger' : 'ghost'}
                size="sm"
                onClick={() => {
                  if (!confirmDelete) {
                    setConfirmDelete(true);
                    return;
                  }
                  onDelete(editingGift.id);
                  onClose();
                }}
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{confirmDelete ? 'Confirm delete' : 'Delete'}</span>
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              <span>Save gift</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
