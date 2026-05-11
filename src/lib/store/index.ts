/**
 * Global state management with Zustand
 * @module lib/store
 *
 * Centralized store for app-wide state that doesn't belong
 * to TanStack Query (server state).
 */

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

import type { User } from '@/types/user';

/**
 * App state interface
 */
interface AppState {
  // UI State
  readonly sidebarOpen: boolean;
  readonly theme: 'light' | 'dark' | 'system';
  readonly activeModal: string | null;

  // User State
  readonly currentUser: User | null;
  readonly isAuthenticated: boolean;

  // Actions
  readonly toggleSidebar: () => void;
  readonly setSidebarOpen: (open: boolean) => void;
  readonly setTheme: (theme: 'light' | 'dark' | 'system') => void;
  readonly setActiveModal: (modal: string | null) => void;
  readonly setCurrentUser: (user: User | null) => void;
  readonly setAuthenticated: (authenticated: boolean) => void;
  readonly logout: () => void;
}

/**
 * Global app store
 *
 * Uses Zustand with devtools and persistence middleware.
 * Only persists user-related state, not UI state.
 */
export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        // Initial state
        sidebarOpen: false,
        theme: 'system',
        activeModal: null,
        currentUser: null,
        isAuthenticated: false,

        // Actions
        toggleSidebar: () => {
          set((state) => ({ sidebarOpen: !state.sidebarOpen }));
        },

        setSidebarOpen: (open: boolean) => {
          set({ sidebarOpen: open });
        },

        setTheme: (theme: 'light' | 'dark' | 'system') => {
          set({ theme });
        },

        setActiveModal: (modal: string | null) => {
          set({ activeModal: modal });
        },

        setCurrentUser: (user: User | null) => {
          set({ currentUser: user });
        },

        setAuthenticated: (authenticated: boolean) => {
          set({ isAuthenticated: authenticated });
        },

        logout: () => {
          set({
            currentUser: null,
            isAuthenticated: false,
          });
          localStorage.removeItem('authToken');
        },
      }),
      {
        name: 'app-storage',
        partialize: (state) => ({
          currentUser: state.currentUser,
          isAuthenticated: state.isAuthenticated,
          theme: state.theme,
        }),
      }
    ),
    { name: 'AppStore' }
  )
);

/**
 * Selectors for performance optimization
 */
export const selectSidebarOpen = (state: AppState): boolean => state.sidebarOpen;
export const selectTheme = (state: AppState): 'light' | 'dark' | 'system' => state.theme;
export const selectCurrentUser = (state: AppState): User | null => state.currentUser;
export const selectIsAuthenticated = (state: AppState): boolean => state.isAuthenticated;
export const selectActiveModal = (state: AppState): string | null => state.activeModal;
