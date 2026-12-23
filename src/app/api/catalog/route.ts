import { NextResponse, type NextRequest } from 'next/server';
import { readCatalogFromDisk, writeCatalogToDisk } from '@/lib/catalog-server';
import { slugify } from '@/lib/format';
import type { GiftItem, GiftStatus } from '@/types/catalog';

export const dynamic = 'force-dynamic';

function isAuthorizedAdmin(request: NextRequest): boolean {
  const expected = process.env.ADMIN_API_SECRET;
  if (!expected || expected.length < 8) return false;
  const provided = request.headers.get('x-admin-secret');
  return provided === expected;
}

function unauthorizedResponse() {
  return NextResponse.json(
    { error: 'Unauthorized. Valid admin secret required.' },
    { status: 401 },
  );
}

/**
 * GET /api/catalog
 * - Public storefront visitors receive ONLY published gifts (drafts never leak).
 * - Requests carrying the valid `x-admin-secret` header receive ALL gifts.
 */
export async function GET(request: NextRequest) {
  try {
    const gifts = await readCatalogFromDisk();
    if (isAuthorizedAdmin(request)) {
      return NextResponse.json({ gifts });
    }
    return NextResponse.json({
      gifts: gifts.filter((gift) => gift.status === 'published'),
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to load catalog.' },
      { status: 500 },
    );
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
        { status: 400 },
      );
    }

    const gifts = await readCatalogFromDisk();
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
    await writeCatalogToDisk(nextGifts);
    return NextResponse.json({ gift: newGift, gifts: nextGifts }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Unable to create gift.' },
      { status: 500 },
    );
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
      return NextResponse.json({ error: 'Gift id is required.' }, { status: 400 });
    }

    const gifts = await readCatalogFromDisk();
    const exists = gifts.some((gift) => gift.id === body.id);
    if (!exists) {
      return NextResponse.json({ error: 'Gift not found.' }, { status: 404 });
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

    await writeCatalogToDisk(nextGifts);
    return NextResponse.json({ gifts: nextGifts });
  } catch {
    return NextResponse.json(
      { error: 'Unable to update gift.' },
      { status: 500 },
    );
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
      return NextResponse.json({ error: 'Gift id is required.' }, { status: 400 });
    }

    const gifts = await readCatalogFromDisk();
    const nextGifts = gifts.filter((gift) => gift.id !== id);
    await writeCatalogToDisk(nextGifts);
    return NextResponse.json({ gifts: nextGifts });
  } catch {
    return NextResponse.json(
      { error: 'Unable to delete gift.' },
      { status: 500 },
    );
  }
}
