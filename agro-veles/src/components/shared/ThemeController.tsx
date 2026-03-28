'use client';

import { useEffect } from 'react';
import { useUIStore } from '@/stores';

export function ThemeController() {
  const theme = useUIStore((state) => state.theme);
  const initializeTheme = useUIStore((state) => state.initializeTheme);

  useEffect(() => {
    initializeTheme();
  }, [initializeTheme]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme === 'light' ? 'light' : 'dark';
  }, [theme]);

  return null;
}
