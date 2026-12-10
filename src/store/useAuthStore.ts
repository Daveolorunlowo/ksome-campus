import { create } from 'zustand';

export type UserRole = 'BUYER' | 'SELLER';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
  role: UserRole;
  defaultHall?: string;
}

interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (user: UserProfile, token: string) => void;
  logout: () => void;
  updateUser: (updates: Partial<UserProfile>) => void;
}

const STORAGE_KEY_USER = 'tradehive_auth_user';
const STORAGE_KEY_TOKEN = 'tradehive_auth_token';

export const useAuthStore = create<AuthState>((set) => {
  let initialUser: UserProfile | null = null;
  let initialToken: string | null = null;

  if (typeof window !== 'undefined') {
    try {
      const storedUser = localStorage.getItem(STORAGE_KEY_USER);
      const storedToken = localStorage.getItem(STORAGE_KEY_TOKEN);
      if (storedUser && storedToken) {
        const parsed = JSON.parse(storedUser);
        let normalizedRole: UserRole = 'BUYER';
        if (parsed.role === 'SELLER' || parsed.role === 'RUNNER') {
          normalizedRole = 'SELLER';
        } else if (parsed.role === 'BUYER' || parsed.role === 'STUDENT') {
          normalizedRole = 'BUYER';
        }
        initialUser = { ...parsed, role: normalizedRole };
        initialToken = storedToken;
      }
    } catch (e) {
      console.warn('Failed to parse auth from storage', e);
    }
  }

  return {
    user: initialUser,
    token: initialToken,
    isAuthenticated: !!initialToken,

    login: (user: UserProfile, token: string) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
        localStorage.setItem(STORAGE_KEY_TOKEN, token);
      }
      set({ user, token, isAuthenticated: true });
    },

    logout: () => {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(STORAGE_KEY_USER);
        localStorage.removeItem(STORAGE_KEY_TOKEN);
      }
      set({ user: null, token: null, isAuthenticated: false });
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
