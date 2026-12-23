import { promises as fs } from 'node:fs';
import path from 'node:path';
import type { GiftItem } from '@/types/catalog';

/**
 * Server-side catalog persistence adapter.
 *
 * Reads/writes `src/content/catalog.seed.json` so the independently hosted
 * `admin-app/` can manage live storefront content with zero database setup.
 *
 * For serverless production hosting (e.g. Vercel / Netlify), replace only the
 * two functions below with Supabase, Postgres, MongoDB, or Upstash KV calls.
 */
const CATALOG_FILE_PATH = path.join(
  process.cwd(),
  'src',
  'content',
  'catalog.seed.json',
);

export async function readCatalogFromDisk(): Promise<GiftItem[]> {
  const raw = await fs.readFile(CATALOG_FILE_PATH, 'utf8');
  return JSON.parse(raw) as GiftItem[];
}

export async function writeCatalogToDisk(gifts: GiftItem[]): Promise<void> {
  const serialized = JSON.stringify(gifts, null, 2) + '\n';
  await fs.writeFile(CATALOG_FILE_PATH, serialized, 'utf8');
}
