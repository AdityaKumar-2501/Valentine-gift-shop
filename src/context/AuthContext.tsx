'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  readAdminSession,
  writeAdminSession,
  type AdminSession,
} from '@/lib/storage';
import { siteConfig } from '@/content/site.config';

interface AuthContextValue {
  session: AdminSession | null;
  hydrated: boolean;
  signIn: (email: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setSession(readAdminSession());
    setHydrated(true);
  }, []);

  const signIn = useCallback((email: string) => {
    const cleanEmail = email.trim() || siteConfig.brand.defaultAdminEmail;
    const nextSession: AdminSession = {
      email: cleanEmail,
      signedInAt: new Date().toISOString(),
    };
    setSession(nextSession);
    writeAdminSession(nextSession);
  }, []);

  const signOut = useCallback(() => {
    setSession(null);
    writeAdminSession(null);
  }, []);

  const value = useMemo(
    () => ({ session, hydrated, signIn, signOut }),
    [session, hydrated, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
