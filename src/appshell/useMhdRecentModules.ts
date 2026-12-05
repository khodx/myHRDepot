import { useCallback, useState } from 'react';

import type { MhdNavItem } from './mhdNav';

export const MHD_RECENT_MODULES_STORAGE_KEY = 'mhd-recent-modules';
const MAX_RECENT_MODULES = 6;

function readRecent(): string[] {
  const stored = localStorage.getItem(MHD_RECENT_MODULES_STORAGE_KEY);
  if (stored === null) return [];
  const parsed: unknown = JSON.parse(stored);
  if (!Array.isArray(parsed) || !parsed.every((key) => typeof key === 'string')) {
    throw new Error(`Invalid recent modules in ${MHD_RECENT_MODULES_STORAGE_KEY}.`);
  }
  return parsed.slice(0, MAX_RECENT_MODULES);
}

export function useMhdRecentModules() {
  const [recent, setRecent] = useState<string[]>(readRecent);

  const record = useCallback((key: MhdNavItem['key']) => {
    setRecent((current) => {
      const next = [key, ...current.filter((recentKey) => recentKey !== key)].slice(
        0,
        MAX_RECENT_MODULES,
      );
      localStorage.setItem(MHD_RECENT_MODULES_STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { recent, record };
}
