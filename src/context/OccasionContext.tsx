'use client';

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  DEFAULT_OCCASION_MODE,
  giftingOccasionDays,
  occasionPresets,
  valentineWeekDays,
} from '@/content/occasions.config';
import type { OccasionMode, OccasionPreset, WeekDayItem } from '@/types/site';

interface OccasionContextValue {
  mode: OccasionMode;
  preset: OccasionPreset;
  setMode: (mode: OccasionMode) => void;
  stripItems: WeekDayItem[];
  activeWeekDay: WeekDayItem | null;
  setActiveWeekDay: (day: WeekDayItem | null) => void;
}

const OccasionContext = createContext<OccasionContextValue | null>(null);

export function OccasionProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<OccasionMode>(DEFAULT_OCCASION_MODE);
  const [activeWeekDay, setActiveWeekDay] = useState<WeekDayItem | null>(
    giftingOccasionDays[0] ?? null,
  );

  const setMode = useCallback((nextMode: OccasionMode) => {
    setModeState(nextMode);
    if (nextMode === 'valentine-edition') {
      setActiveWeekDay(valentineWeekDays[0] ?? null);
    } else {
      setActiveWeekDay(giftingOccasionDays[0] ?? null);
    }
  }, []);

  const stripItems = useMemo(
    () => (mode === 'valentine-edition' ? valentineWeekDays : giftingOccasionDays),
    [mode],
  );

  const value = useMemo<OccasionContextValue>(
    () => ({
      mode,
      preset: occasionPresets[mode],
      setMode,
      stripItems,
      activeWeekDay,
      setActiveWeekDay,
    }),
    [mode, setMode, stripItems, activeWeekDay],
  );

  return (
    <OccasionContext.Provider value={value}>
      {children}
    </OccasionContext.Provider>
  );
}

export function useOccasion() {
  const ctx = useContext(OccasionContext);
  if (!ctx) {
    throw new Error('useOccasion must be used inside OccasionProvider');
  }
  return ctx;
}
