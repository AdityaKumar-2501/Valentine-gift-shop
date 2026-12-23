'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { CatalogProvider } from '@/context/CatalogContext';
import { OccasionProvider } from '@/context/OccasionContext';
import { Toast } from '@/components/ui/Toast';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <OccasionProvider>
        <CatalogProvider>
          {children}
          <Toast />
        </CatalogProvider>
      </OccasionProvider>
    </MotionConfig>
  );
}
