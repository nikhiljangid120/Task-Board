import { create } from 'zustand';
import { persist, createJSONStorage, StateStorage } from 'zustand/middleware';
import { AuthState } from './types';

// Custom storage that switches between localStorage and sessionStorage
const smartStorage: StateStorage = {
  getItem: (name: string): string | null => {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(name) || sessionStorage.getItem(name);
  },
  setItem: (name: string, value: string): void => {
    if (typeof window === 'undefined') return;
    try {
      const parsed = JSON.parse(value);
      // Access the inner state (zustand wraps it in { state: ... })
      // We assume the store structure is { state: { rememberMe: boolean, ... }, version: 0 }
      const rememberMe = parsed.state?.rememberMe;
      
      if (rememberMe) {
        localStorage.setItem(name, value);
        sessionStorage.removeItem(name);
      } else {
        sessionStorage.setItem(name, value);
        localStorage.removeItem(name);
      }
    } catch (e) {
      console.error('Error in smartStorage setItem', e);
      localStorage.setItem(name, value); // Fallback
    }
  },
  removeItem: (name: string): void => {
    if (typeof window === 'undefined') return;
    localStorage.removeItem(name);
    sessionStorage.removeItem(name);
  },
};

interface AuthStore extends AuthState {
  rememberMe: boolean;
  login: (email: string, rememberMe?: boolean) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      rememberMe: false, // Default
      login: (email: string, rememberMe = false) => set({ user: { email }, isAuthenticated: true, rememberMe }),
      logout: () => set({ user: null, isAuthenticated: false, rememberMe: false }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => smartStorage),
      partialize: (state) => ({ 
        user: state.user, 
        isAuthenticated: state.isAuthenticated,
        rememberMe: state.rememberMe
      }),
    }
  )
);
