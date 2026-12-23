import type { ParcelSelection } from '@/types/catalog';

const STORAGE_KEYS = {
  parcel: 'petal_parcel_bag_v1',
  note: 'petal_parcel_note_v1',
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
    // Storage quota exceeded or unavailable.
  }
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
