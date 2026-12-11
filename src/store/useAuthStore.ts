import { create } from 'zustand';

export type UserRole = 'BUYER' | 'SELLER';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
  role: UserRole;
  defaultHall?: string | null;
  createdAt?: string;
}

interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  hasHydrated: boolean;
  hydrate: () => void;
  login: (user: UserProfile, token: string) => void;
  logout: () => void;
  updateUser: (updates: Partial<UserProfile>) => void;
}

const STORAGE_KEY_USER = 'tradehive_auth_user';
const STORAGE_KEY_TOKEN = 'tradehive_auth_token';

export const useAuthStore = create<AuthState>((set) => {
  return {
    user: null,
    token: null,
    isAuthenticated: false,
    hasHydrated: false,

    hydrate: () => {
      if (typeof window === 'undefined') return;
      try {
        const storedUser = localStorage.getItem(STORAGE_KEY_USER);
        const storedToken = localStorage.getItem(STORAGE_KEY_TOKEN);
        if (!storedUser || !storedToken) {
          set({ hasHydrated: true });
          return;
        }

        const parsed: unknown = JSON.parse(storedUser);
        if (typeof parsed !== 'object' || parsed === null) {
          set({ hasHydrated: true });
          return;
        }
        const storedProfile = parsed as Record<string, unknown>;
        if (
          typeof storedProfile.id !== 'string'
          || typeof storedProfile.name !== 'string'
          || typeof storedProfile.email !== 'string'
        ) {
          set({ hasHydrated: true });
          return;
        }
        const role: UserRole = storedProfile.role === 'SELLER' || storedProfile.role === 'RUNNER'
          ? 'SELLER'
          : 'BUYER';
        const user: UserProfile = {
          id: storedProfile.id,
          name: storedProfile.name,
          email: storedProfile.email,
          role,
          ...(typeof storedProfile.phoneNumber === 'string' ? { phoneNumber: storedProfile.phoneNumber } : {}),
          ...(typeof storedProfile.defaultHall === 'string' || storedProfile.defaultHall === null
            ? { defaultHall: storedProfile.defaultHall }
            : {}),
          ...(typeof storedProfile.createdAt === 'string' ? { createdAt: storedProfile.createdAt } : {}),
        };
        set({
          user,
          token: storedToken,
          isAuthenticated: true,
          hasHydrated: true,
        });
      } catch (error) {
        console.warn('Failed to parse auth from storage', error);
        set({ hasHydrated: true });
      }
    },

    login: (user: UserProfile, token: string) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
        localStorage.setItem(STORAGE_KEY_TOKEN, token);
      }
      set({ user, token, isAuthenticated: true, hasHydrated: true });
    },

    logout: () => {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEY_USER);
        localStorage.removeItem(STORAGE_KEY_TOKEN);
      }
      set({ user: null, token: null, isAuthenticated: false, hasHydrated: true });
    },

    updateUser: (updates: Partial<UserProfile>) => {
      set((state) => {
        if (!state.user) return state;
        const updatedUser = { ...state.user, ...updates };
        if (typeof window !== 'undefined') {
          localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(updatedUser));
        }
        return { user: updatedUser };
      });
    },
  };
});
