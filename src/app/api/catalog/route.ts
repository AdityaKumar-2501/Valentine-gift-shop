import { NextResponse, type NextRequest } from 'next/server';
import {
  getStorageMode,
  readCatalog,
  ReadOnlyCatalogError,
  writeCatalog,
} from '@/lib/catalog-server';
import { slugify } from '@/lib/format';
import type { GiftItem, GiftStatus } from '@/types/catalog';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
};

function isAuthorizedAdmin(request: NextRequest): boolean {
  const expected = (process.env.ADMIN_API_SECRET ?? '').trim();
  if (!expected || expected.length < 8) return false;
  const provided = (request.headers.get('x-admin-secret') ?? '').trim();
  return provided === expected;
}

function unauthorizedResponse() {
  const hasSecret = Boolean((process.env.ADMIN_API_SECRET ?? '').trim());
  return NextResponse.json(
    {
      error: hasSecret
        ? 'Unauthorized: ADMIN_API_SECRET in admin-app does not match the storefront.'
        : 'Server misconfiguration: ADMIN_API_SECRET is not set on the storefront project.',
    },
    { status: 401, headers: NO_STORE_HEADERS },
  );
}

function errorResponse(err: unknown, fallback: string) {
  if (err instanceof ReadOnlyCatalogError) {
    return NextResponse.json(
      { error: err.message, code: err.code },
      { status: 503, headers: NO_STORE_HEADERS },
    );
  }
  const message = err instanceof Error && err.message ? err.message : fallback;
  return NextResponse.json(
    { error: message },
    { status: 500, headers: NO_STORE_HEADERS },
  );
}

/**
 * GET /api/catalog
 * - Public visitors receive ONLY published gifts (drafts never leak).
 * - Requests carrying the valid `x-admin-secret` header receive ALL gifts.
 */
export async function GET(request: NextRequest) {
  try {
    const gifts = await readCatalog();
    const storageMode = getStorageMode();
    if (isAuthorizedAdmin(request)) {
      return NextResponse.json(
        { gifts, storageMode },
        { headers: NO_STORE_HEADERS },
      );
    }
    return NextResponse.json(
      { gifts: gifts.filter((gift) => gift.status === 'published') },
      { headers: NO_STORE_HEADERS },
    );
  } catch (err) {
    return errorResponse(err, 'Unable to load catalog.');
  }
}

/**
 * POST /api/catalog — Create a new gift item (admin secret required).
 */
export async function POST(request: NextRequest) {
  if (!isAuthorizedAdmin(request)) return unauthorizedResponse();

  try {
    const body = (await request.json()) as Partial<GiftItem>;
    const name = String(body.name ?? '').trim();
    const price = Number(body.price);

    if (!name || Number.isNaN(price) || price <= 0) {
      return NextResponse.json(
        { error: 'Gift name and a positive price are required.' },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    const gifts = await readCatalog();
    const id = `gift-${Date.now().toString(36)}`;
    const baseSlug = slugify(name) || id;
    const description = String(body.description ?? name).trim();

    const newGift: GiftItem = {
      id,
      slug: `${baseSlug}-${Date.now().toString(36).slice(-3)}`,
      name,
      price,
      categoryId: String(body.categoryId ?? 'flowers'),
      shortDescription:
        String(body.shortDescription ?? '').trim() || description.slice(0, 78),
      description,
      details: Array.isArray(body.details)
        ? body.details.map((d) => String(d).trim()).filter(Boolean)
        : [],
      image: String(body.image ?? '/images/hero-parcel.jpg'),
      status: body.status === 'draft' ? 'draft' : 'published',
      featured: Boolean(body.featured),
      ribbonColor: body.ribbonColor ?? '#f4d3de',
      ordersCount: Number(body.ordersCount ?? 0),
      rating: Number(body.rating ?? 5.0),
      reviewCount: Number(body.reviewCount ?? 0),
    };

    const nextGifts = [newGift, ...gifts];
    await writeCatalog(nextGifts);
    return NextResponse.json(
      { gift: newGift, gifts: nextGifts, storageMode: getStorageMode() },
      { status: 201, headers: NO_STORE_HEADERS },
    );
  } catch (err) {
    return errorResponse(err, 'Unable to create gift.');
  }
}

/**
 * PUT /api/catalog — Update an existing gift item or toggle status (admin secret required).
 */
export async function PUT(request: NextRequest) {
  if (!isAuthorizedAdmin(request)) return unauthorizedResponse();

  try {
    const body = (await request.json()) as Partial<GiftItem> & { id?: string };
    if (!body.id) {
      return NextResponse.json(
        { error: 'Gift id is required.' },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    const gifts = await readCatalog();
    const exists = gifts.some((gift) => gift.id === body.id);
    if (!exists) {
      return NextResponse.json(
        { error: 'Gift not found.' },
        { status: 404, headers: NO_STORE_HEADERS },
      );
    }

    const nextGifts = gifts.map((gift) => {
      if (gift.id !== body.id) return gift;
      const nextName =
        body.name !== undefined ? String(body.name).trim() || gift.name : gift.name;
      const nextDesc =
        body.description !== undefined
          ? String(body.description).trim()
          : gift.description;
      const nextPrice =
        body.price !== undefined && Number(body.price) > 0
          ? Number(body.price)
          : gift.price;
      const nextStatus: GiftStatus =
        body.status === 'draft' || body.status === 'published'
          ? body.status
          : gift.status;

      return {
        ...gift,
        name: nextName,
        price: nextPrice,
        categoryId: body.categoryId ?? gift.categoryId,
        description: nextDesc,
        shortDescription:
          body.shortDescription !== undefined
            ? String(body.shortDescription).trim() || nextDesc.slice(0, 78)
            : nextDesc.slice(0, 78),
        details: Array.isArray(body.details)
          ? body.details.map((d) => String(d).trim()).filter(Boolean)
          : gift.details,
        image: body.image || gift.image,
        status: nextStatus,
        featured:
          body.featured !== undefined ? Boolean(body.featured) : gift.featured,
        ordersCount:
          body.ordersCount !== undefined
            ? Number(body.ordersCount)
            : gift.ordersCount,
        rating: body.rating !== undefined ? Number(body.rating) : gift.rating,
        reviewCount:
          body.reviewCount !== undefined
            ? Number(body.reviewCount)
            : gift.reviewCount,
      };
    });

    await writeCatalog(nextGifts);
    return NextResponse.json(
      { gifts: nextGifts, storageMode: getStorageMode() },
      { headers: NO_STORE_HEADERS },
    );
  } catch (err) {
    return errorResponse(err, 'Unable to update gift.');
  }
}

/**
 * DELETE /api/catalog?id=<giftId> — Remove a gift item (admin secret required).
 */
export async function DELETE(request: NextRequest) {
  if (!isAuthorizedAdmin(request)) return unauthorizedResponse();

  try {
    const id = request.nextUrl.searchParams.get('id');
    if (!id) {
      return NextResponse.json(
        { error: 'Gift id is required.' },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    const gifts = await readCatalog();
    const nextGifts = gifts.filter((gift) => gift.id !== id);
    await writeCatalog(nextGifts);
    return NextResponse.json(
      { gifts: nextGifts, storageMode: getStorageMode() },
      { headers: NO_STORE_HEADERS },
    );
  } catch (err) {
    return errorResponse(err, 'Unable to delete gift.');
  }
}
