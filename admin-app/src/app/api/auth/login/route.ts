import { NextResponse, type NextRequest } from 'next/server';
import { createSessionToken, SESSION_COOKIE_NAME } from '@/lib/session';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const expectedEmail = (
      process.env.ADMIN_EMAIL ?? 'admin@petalandparcel.com'
    )
      .trim()
      .toLowerCase();
    const expectedPassword = process.env.ADMIN_PASSWORD ?? 'petal-admin-2026';

    const email = String(body.email ?? '').trim().toLowerCase();
    const password = String(body.password ?? '');

    if (email !== expectedEmail || password !== expectedPassword) {
      return NextResponse.json(
        { error: 'Invalid email or password.' },
        { status: 401 },
      );
    }

    const token = createSessionToken(email);
    const response = NextResponse.json({ email });
    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24 * 7,
    });
    return response;
  } catch {
    return NextResponse.json(
      { error: 'Unable to sign in.' },
      { status: 500 },
    );
  }
}
