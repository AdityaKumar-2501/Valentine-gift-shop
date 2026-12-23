import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { GiftItem } from '@/types/catalog';
import bundledSeed from '@/content/catalog.seed.json';

/**
 * Server-side catalog persistence adapter.
 *
 * Priority order:
 * 1. Cloud KV (Upstash Redis / Vercel KV via REST API) when env vars are set:
 *    - UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN
 *    - or KV_REST_API_URL + KV_REST_API_TOKEN
 *    Zero extra npm dependencies; works reliably on Vercel serverless.
 * 2. Local JSON file (`src/content/catalog.seed.json`) for local development.
 */
const CATALOG_FILE_PATH = path.join(
  process.cwd(),
  'src',
  'content',
  'catalog.seed.json',
);
const REDIS_CATALOG_KEY = 'petal_parcel_catalog_v1';

function getRedisConfig(): { url: string; token: string } | null {
  const url = (
    process.env.UPSTASH_REDIS_REST_URL ??
    process.env.KV_REST_API_URL ??
    ''
  )
    .trim()
    .replace(/\/$/, '');
  const token = (
    process.env.UPSTASH_REDIS_REST_TOKEN ??
    process.env.KV_REST_API_TOKEN ??
    ''
  ).trim();

  if (!url || !token) return null;
  return { url, token };
}

export class ReadOnlyCatalogError extends Error {
  code = 'READ_ONLY_FS' as const;
  constructor() {
    super(
      'Cannot save edits on a read-only server filesystem (Vercel). Connect Upstash Redis (UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN) to your main storefront project in Vercel and redeploy.',
    );
  }
}

export async function readCatalog(): Promise<GiftItem[]> {
  const redis = getRedisConfig();

  if (redis) {
    const res = await fetch(`${redis.url}/get/${REDIS_CATALOG_KEY}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${redis.token}` },
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`Redis read failed (${res.status}).`);
    }

    const data = (await res.json()) as { result?: string | null };
    if (data.result) {
      const parsed = JSON.parse(data.result) as GiftItem[];
      if (Array.isArray(parsed)) return parsed;
    }

    // Seed Redis on first read so existing products appear immediately.
    const initial = bundledSeed as GiftItem[];
    await writeCatalog(initial);
    return initial;
  }

  try {
    const raw = await fs.readFile(CATALOG_FILE_PATH, 'utf8');
    return JSON.parse(raw) as GiftItem[];
  } catch {
    return bundledSeed as GiftItem[];
  }
}

export async function writeCatalog(gifts: GiftItem[]): Promise<void> {
  const redis = getRedisConfig();

  if (redis) {
    const res = await fetch(`${redis.url}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${redis.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(['SET', REDIS_CATALOG_KEY, JSON.stringify(gifts)]),
      cache: 'no-store',
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(
        `Redis write failed (${res.status})${detail ? `: ${detail}` : '.'}`,
      );
    }
    return;
  }

  try {
    const serialized = JSON.stringify(gifts, null, 2) + '\n';
    await fs.writeFile(CATALOG_FILE_PATH, serialized, 'utf8');
  } catch (err) {
    const code = (err as NodeJS.ErrnoException)?.code;
    if (code === 'EROFS' || code === 'EACCES' || code === 'EPERM' || process.env.VERCEL) {
      throw new ReadOnlyCatalogError();
    }
    throw err;
  }
}

export function getStorageMode(): 'redis' | 'local-file' {
  return getRedisConfig() ? 'redis' : 'local-file';
}
