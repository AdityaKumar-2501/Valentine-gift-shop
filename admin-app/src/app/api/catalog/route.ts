import { NextResponse, type NextRequest } from 'next/server';
import { getServerSession } from '@/lib/session';

export const dynamic = 'force-dynamic';

function getStorefrontConfig() {
  const baseUrl = (
    process.env.STOREFRONT_API_URL ?? 'http://localhost:3000'
  )
    .trim()
    .replace(/\/$/, '');
  const secret = (process.env.ADMIN_API_SECRET ?? '').trim();
  return { baseUrl, secret };
}

async function requireSession() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json(
      { error: 'Session expired. Please sign in again.' },
      { status: 401 },
    );
  }
  return null;
}

async function parseUpstreamResponse(res: Response) {
  const raw = await res.text();
  try {
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return {
      error: `Storefront API returned HTTP ${res.status} (non-JSON response). Check STOREFRONT_API_URL and storefront deployment logs.`,
    };
  }
}

/**
 * Server-to-server proxy to the main storefront's protected `/api/catalog`.
 * `ADMIN_API_SECRET` is attached strictly server-side and never sent to browsers.
 */
export async function GET() {
  const authError = await requireSession();
  if (authError) return authError;

  const { baseUrl, secret } = getStorefrontConfig();
  try {
    const res = await fetch(`${baseUrl}/api/catalog`, {
      cache: 'no-store',
      headers: { 'x-admin-secret': secret },
    });
    const data = await parseUpstreamResponse(res);
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      {
        error: `Could not reach storefront API at ${baseUrl}. Verify STOREFRONT_API_URL is correct and the storefront is running.`,
      },
      { status: 502 },
    );
  }
}

export async function POST(request: NextRequest) {
  const authError = await requireSession();
  if (authError) return authError;

  const { baseUrl, secret } = getStorefrontConfig();
  try {
    const body = await request.text();
    const res = await fetch(`${baseUrl}/api/catalog`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-secret': secret,
      },
      body,
      cache: 'no-store',
    });
    const data = await parseUpstreamResponse(res);
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      { error: `Failed to reach storefront API at ${baseUrl} to create gift.` },
      { status: 502 },
    );
  }
}

export async function PUT(request: NextRequest) {
  const authError = await requireSession();
  if (authError) return authError;

  const { baseUrl, secret } = getStorefrontConfig();
  try {
    const body = await request.text();
    const res = await fetch(`${baseUrl}/api/catalog`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-secret': secret,
      },
      body,
      cache: 'no-store',
    });
    const data = await parseUpstreamResponse(res);
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      { error: `Failed to reach storefront API at ${baseUrl} to update gift.` },
      { status: 502 },
    );
  }
}

export async function DELETE(request: NextRequest) {
  const authError = await requireSession();
  if (authError) return authError;

  const { baseUrl, secret } = getStorefrontConfig();
  const id = request.nextUrl.searchParams.get('id') ?? '';
  try {
    const res = await fetch(
      `${baseUrl}/api/catalog?id=${encodeURIComponent(id)}`,
      {
        method: 'DELETE',
        headers: { 'x-admin-secret': secret },
        cache: 'no-store',
      },
    );
    const data = await parseUpstreamResponse(res);
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      { error: `Failed to reach storefront API at ${baseUrl} to delete gift.` },
      { status: 502 },
    );
  }
}
