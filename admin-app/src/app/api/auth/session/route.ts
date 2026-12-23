import { NextResponse } from 'next/server';
import { getServerSession } from '@/lib/session';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getServerSession();
  if (!session) {
    return NextResponse.json({ authenticated: false, email: null });
  }
  return NextResponse.json({ authenticated: true, email: session.email });
}
