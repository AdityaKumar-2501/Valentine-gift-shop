'use client';

import { useAuth } from '@/context/AuthContext';
import { AdminLogin } from '@/components/admin/AdminLogin';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export default function AdminPage() {
  const { session, hydrated } = useAuth();

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--bg)] text-sm text-[var(--ink-soft)]">
        Loading workspace…
      </div>
    );
  }

  return session ? <AdminDashboard /> : <AdminLogin />;
}
