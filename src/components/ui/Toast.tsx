'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useCatalog } from '@/context/CatalogContext';
import { SILK_EASE } from '@/lib/motion';

export function Toast() {
  const { toast, dismissToast } = useCatalog();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-0 bottom-6 left-0 z-[60] flex justify-center px-4"
    >
      <AnimatePresence mode="wait">
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.32, ease: SILK_EASE }}
            className="pointer-events-auto inline-flex items-center gap-2.5 rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[#fffaf7] shadow-[0_14px_34px_rgba(45,25,32,0.26)]"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--accent)] text-white">
              <Check className="h-3 w-3" />
            </span>
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="ml-1 cursor-pointer rounded-full p-0.5 text-white/60 transition hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
