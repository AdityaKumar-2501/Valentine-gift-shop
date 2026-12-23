import { NextResponse, type NextRequest } from 'next/server';
import { getServerSession } from '@/lib/session';

export const dynamic = 'force-dynamic';

function getStorefrontConfig() {
  const baseUrl = (
    process.env.STOREFRONT_API_URL ?? 'http://localhost:3000'
  ).replace(/\/$/, '');
  const secret = process.env.ADMIN_API_SECRET ?? '';
  return { baseUrl, secret };
}

async function requireSession() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  return null;
}

/**
 * Server-to-server proxy to the main storefront's protected `/api/catalog`.
 * The `ADMIN_API_SECRET` header is attached strictly on the server and never
 * exposed to the browser bundle.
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
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      {
        error:
          'Could not reach storefront API. Make sure the main site is running at ' +
          baseUrl,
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
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      { error: 'Failed to create gift on storefront.' },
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
    });
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      { error: 'Failed to update gift on storefront.' },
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
      },
    );
    const data = await res.json();
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      { error: 'Failed to delete gift on storefront.' },
      { status: 502 },
    );
  }
}
