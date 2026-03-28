'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark' | 'contrast';

interface Toast {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}

interface UIStore {
  sidebarOpen: boolean;
  activeModal: string | null;
  toasts: Toast[];
  isMobile: boolean;
  theme: ThemeMode;
  toggleSidebar: () => void;
  openModal: (name: string) => void;
  closeModal: () => void;
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  setIsMobile: (isMobile: boolean) => void;
  setTheme: (theme: ThemeMode) => void;
  initializeTheme: () => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set, get) => ({
      sidebarOpen: false,
      activeModal: null,
      toasts: [],
      isMobile: false,
      theme: 'light',

      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

      openModal: (name) => set({ activeModal: name }),

      closeModal: () => set({ activeModal: null }),

      addToast: (toast) =>
        set((state) => ({
          toasts: [...state.toasts, { ...toast, id: crypto.randomUUID() }],
        })),

      removeToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((t) => t.id !== id),
        })),

      setIsMobile: (isMobile) => set({ isMobile }),

      setTheme: (theme) => set({ theme }),

      initializeTheme: () => {
        if (typeof window === 'undefined') {
          return;
        }

        const currentTheme = get().theme;

        if (currentTheme !== 'light') {
          return;
        }

        if (window.matchMedia('(prefers-contrast: more)').matches) {
          set({ theme: 'contrast' });
          return;
        }

        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
          set({ theme: 'dark' });
        }
      },
    }),
    {
      name: 'agroveles-ui',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        theme: state.theme,
      }),
    }
  )
);
