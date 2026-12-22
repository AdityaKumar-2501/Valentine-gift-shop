import type { GiftItem, ParcelSelection } from '@/types/catalog';

const STORAGE_KEYS = {
  gifts: 'petal_parcel_catalog_v1',
  parcel: 'petal_parcel_bag_v1',
  note: 'petal_parcel_note_v1',
  auth: 'petal_parcel_admin_session_v1',
} as const;

function safeRead<T>(key: string): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function safeWrite<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage quota exceeded or unavailable; fail silently for preview.
  }
}

export function readStoredGifts(): GiftItem[] | null {
  return safeRead<GiftItem[]>(STORAGE_KEYS.gifts);
}

export function writeStoredGifts(gifts: GiftItem[]): void {
  safeWrite(STORAGE_KEYS.gifts, gifts);
}

export function readStoredParcel(): ParcelSelection[] {
  return safeRead<ParcelSelection[]>(STORAGE_KEYS.parcel) ?? [];
}

export function writeStoredParcel(parcel: ParcelSelection[]): void {
  safeWrite(STORAGE_KEYS.parcel, parcel);
}

export function readStoredNote(): string {
  return safeRead<string>(STORAGE_KEYS.note) ?? '';
}

export function writeStoredNote(note: string): void {
  safeWrite(STORAGE_KEYS.note, note);
}

export interface AdminSession {
  email: string;
  signedInAt: string;
}

export function readAdminSession(): AdminSession | null {
  return safeRead<AdminSession>(STORAGE_KEYS.auth);
}

export function writeAdminSession(session: AdminSession | null): void {
  if (typeof window === 'undefined') return;
  if (!session) {
    window.localStorage.removeItem(STORAGE_KEYS.auth);
    return;
  }
  safeWrite(STORAGE_KEYS.auth, session);
}
