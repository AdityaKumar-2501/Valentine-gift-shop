'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { CatalogProvider } from '@/context/CatalogContext';
import { AuthProvider } from '@/context/AuthContext';
import { Toast } from '@/components/ui/Toast';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <CatalogProvider>
          {children}
          <Toast />
        </CatalogProvider>
      </AuthProvider>
    </MotionConfig>
  );
}
