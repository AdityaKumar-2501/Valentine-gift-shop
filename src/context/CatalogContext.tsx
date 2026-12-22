'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import seedCatalog from '@/content/catalog.seed.json';
import {
  readStoredGifts,
  readStoredNote,
  readStoredParcel,
  writeStoredGifts,
  writeStoredNote,
  writeStoredParcel,
} from '@/lib/storage';
import { slugify } from '@/lib/format';
import type { GiftItem, GiftStatus, ParcelSelection } from '@/types/catalog';

interface GiftInput {
  name: string;
  price: number;
  categoryId: string;
  shortDescription: string;
  description: string;
  details: string[];
  image: string;
  status: GiftStatus;
  featured?: boolean;
}

interface ToastState {
  id: number;
  message: string;
}

interface CatalogContextValue {
  gifts: GiftItem[];
  publishedGifts: GiftItem[];
  hydrated: boolean;
  parcel: ParcelSelection[];
  parcelNote: string;
  parcelOpen: boolean;
  parcelCount: number;
  parcelTotal: number;
  toast: ToastState | null;
  showToast: (message: string) => void;
  dismissToast: () => void;
  getGiftByIdOrSlug: (idOrSlug: string) => GiftItem | undefined;
  addGift: (input: GiftInput) => GiftItem;
  updateGift: (id: string, input: Partial<GiftInput>) => void;
  deleteGift: (id: string) => void;
  toggleGiftStatus: (id: string) => void;
  resetCatalogToSeed: () => void;
  addToParcel: (giftId: string) => void;
  removeFromParcel: (giftId: string) => void;
  updateParcelQuantity: (giftId: string, delta: number) => void;
  clearParcel: () => void;
  setParcelNote: (note: string) => void;
  setParcelOpen: (open: boolean) => void;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

const initialSeed = seedCatalog as GiftItem[];

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [gifts, setGifts] = useState<GiftItem[]>(initialSeed);
  const [parcel, setParcel] = useState<ParcelSelection[]>([]);
  const [parcelNote, setParcelNoteState] = useState('');
  const [parcelOpen, setParcelOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    const storedGifts = readStoredGifts();
    if (storedGifts && storedGifts.length > 0) {
      setGifts(storedGifts);
    }
    setParcel(readStoredParcel());
    setParcelNoteState(readStoredNote());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeStoredGifts(gifts);
  }, [gifts, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStoredParcel(parcel);
  }, [parcel, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStoredNote(parcelNote);
  }, [parcelNote, hydrated]);

  const showToast = useCallback((message: string) => {
    const id = Date.now();
    setToast({ id, message });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast((current) => (current?.id === toast.id ? null : current));
    }, 3400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const publishedGifts = useMemo(
    () => gifts.filter((gift) => gift.status === 'published'),
    [gifts],
  );

  const getGiftByIdOrSlug = useCallback(
    (idOrSlug: string) =>
      gifts.find((gift) => gift.id === idOrSlug || gift.slug === idOrSlug),
    [gifts],
  );

  const addGift = useCallback(
    (input: GiftInput): GiftItem => {
      const id = `gift-${Date.now().toString(36)}`;
      const baseSlug = slugify(input.name) || id;
      const newGift: GiftItem = {
        id,
        slug: `${baseSlug}-${Date.now().toString(36).slice(-3)}`,
        name: input.name.trim(),
        price: Number(input.price),
        categoryId: input.categoryId,
        shortDescription:
          input.shortDescription.trim() || input.description.trim().slice(0, 72),
        description: input.description.trim(),
        details: input.details.filter(Boolean),
        image: input.image || '/images/hero-parcel.jpg',
        status: input.status,
        featured: input.featured ?? false,
      };
      setGifts((prev) => [newGift, ...prev]);
      showToast(`Added “${newGift.name}” to the catalog`);
      return newGift;
    },
    [showToast],
  );

  const updateGift = useCallback(
    (id: string, input: Partial<GiftInput>) => {
      setGifts((prev) =>
        prev.map((gift) => {
          if (gift.id !== id) return gift;
          const nextName = input.name?.trim() ?? gift.name;
          const nextDesc = input.description?.trim() ?? gift.description;
          return {
            ...gift,
            ...input,
            name: nextName,
            description: nextDesc,
            shortDescription:
              input.shortDescription !== undefined
                ? input.shortDescription.trim() || nextDesc.slice(0, 72)
                : gift.shortDescription,
            price: input.price !== undefined ? Number(input.price) : gift.price,
          };
        }),
      );
      showToast('Gift changes saved');
    },
    [showToast],
  );

  const deleteGift = useCallback(
    (id: string) => {
      setGifts((prev) => prev.filter((gift) => gift.id !== id));
      setParcel((prev) => prev.filter((item) => item.giftId !== id));
      showToast('Gift removed from catalog');
    },
    [showToast],
  );

  const toggleGiftStatus = useCallback(
    (id: string) => {
      let nextStatus: GiftStatus = 'published';
      setGifts((prev) =>
        prev.map((gift) => {
          if (gift.id !== id) return gift;
          nextStatus = gift.status === 'published' ? 'draft' : 'published';
          return { ...gift, status: nextStatus };
        }),
      );
      showToast(
        nextStatus === 'published'
          ? 'Gift published to storefront'
          : 'Gift moved to draft',
      );
    },
    [showToast],
  );

  const resetCatalogToSeed = useCallback(() => {
    setGifts(initialSeed);
    showToast('Catalog restored to default collection');
  }, [showToast]);

  const addToParcel = useCallback(
    (giftId: string) => {
      const target = gifts.find((gift) => gift.id === giftId);
      setParcel((prev) => {
        const existing = prev.find((item) => item.giftId === giftId);
        if (existing) {
          return prev.map((item) =>
            item.giftId === giftId
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
        }
        return [...prev, { giftId, quantity: 1 }];
      });
      if (target) {
        showToast(`Added “${target.name}” to your parcel`);
      }
    },
    [gifts, showToast],
  );

  const removeFromParcel = useCallback((giftId: string) => {
    setParcel((prev) => prev.filter((item) => item.giftId !== giftId));
  }, []);

  const updateParcelQuantity = useCallback((giftId: string, delta: number) => {
    setParcel((prev) =>
      prev
        .map((item) =>
          item.giftId === giftId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const clearParcel = useCallback(() => {
    setParcel([]);
    setParcelNoteState('');
  }, []);

  const setParcelNote = useCallback((note: string) => {
    setParcelNoteState(note);
  }, []);

  const parcelCount = useMemo(
    () => parcel.reduce((sum, item) => sum + item.quantity, 0),
    [parcel],
  );

  const parcelTotal = useMemo(
    () =>
      parcel.reduce((sum, item) => {
        const gift = gifts.find((g) => g.id === item.giftId);
        return sum + (gift ? gift.price * item.quantity : 0);
      }, 0),
    [parcel, gifts],
  );

  const value = useMemo<CatalogContextValue>(
    () => ({
      gifts,
      publishedGifts,
      hydrated,
      parcel,
      parcelNote,
      parcelOpen,
      parcelCount,
      parcelTotal,
      toast,
      showToast,
      dismissToast,
      getGiftByIdOrSlug,
      addGift,
      updateGift,
      deleteGift,
      toggleGiftStatus,
      resetCatalogToSeed,
      addToParcel,
      removeFromParcel,
      updateParcelQuantity,
      clearParcel,
      setParcelNote,
      setParcelOpen,
    }),
    [
      gifts,
      publishedGifts,
      hydrated,
      parcel,
      parcelNote,
      parcelOpen,
      parcelCount,
      parcelTotal,
      toast,
      showToast,
      dismissToast,
      getGiftByIdOrSlug,
      addGift,
      updateGift,
      deleteGift,
      toggleGiftStatus,
      resetCatalogToSeed,
      addToParcel,
      removeFromParcel,
      updateParcelQuantity,
      clearParcel,
      setParcelNote,
    ],
  );

  return (
    <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
  );
}

export function useCatalog() {
  const ctx = useContext(CatalogContext);
  if (!ctx) {
    throw new Error('useCatalog must be used inside CatalogProvider');
  }
  return ctx;
}
