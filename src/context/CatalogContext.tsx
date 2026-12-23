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
  readStoredNote,
  readStoredParcel,
  writeStoredNote,
  writeStoredParcel,
} from '@/lib/storage';
import type { GiftItem, ParcelSelection } from '@/types/catalog';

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
  addToParcel: (giftId: string) => void;
  removeFromParcel: (giftId: string) => void;
  updateParcelQuantity: (giftId: string, delta: number) => void;
  clearParcel: () => void;
  setParcelNote: (note: string) => void;
  setParcelOpen: (open: boolean) => void;
}

const CatalogContext = createContext<CatalogContextValue | null>(null);

const initialSeed = (seedCatalog as GiftItem[]).filter(
  (gift) => gift.status === 'published',
);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [gifts, setGifts] = useState<GiftItem[]>(initialSeed);
  const [parcel, setParcel] = useState<ParcelSelection[]>([]);
  const [parcelNote, setParcelNoteState] = useState('');
  const [parcelOpen, setParcelOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    setParcel(readStoredParcel());
    setParcelNoteState(readStoredNote());
    setHydrated(true);

    // Fetch live published gifts edited via the standalone admin app
    fetch('/api/catalog', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { gifts?: GiftItem[] } | null) => {
        if (data?.gifts && Array.isArray(data.gifts)) {
          setGifts(data.gifts);
        }
      })
      .catch(() => {
        // Fallback smoothly to bundled catalog.seed.json
      });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    writeStoredParcel(parcel);
  }, [parcel, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    writeStoredNote(parcelNote);
  }, [parcelNote, hydrated]);

  const showToast = useCallback((message: string) => {
    setToast({ id: Date.now(), message });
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
      publishedGifts.find(
        (gift) => gift.id === idOrSlug || gift.slug === idOrSlug,
      ),
    [publishedGifts],
  );

  const addToParcel = useCallback(
    (giftId: string) => {
      const target = publishedGifts.find((gift) => gift.id === giftId);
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
        showToast(`Saved “${target.name}” to your parcel list`);
      }
    },
    [publishedGifts, showToast],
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
        const gift = publishedGifts.find((g) => g.id === item.giftId);
        return sum + (gift ? gift.price * item.quantity : 0);
      }, 0),
    [parcel, publishedGifts],
  );

  const value = useMemo<CatalogContextValue>(
    () => ({
      gifts: publishedGifts,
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
      addToParcel,
      removeFromParcel,
      updateParcelQuantity,
      clearParcel,
      setParcelNote,
      setParcelOpen,
    }),
    [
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
