import { useSyncExternalStore } from 'react';

export interface AccountPreferences {
  compactDashboard: boolean;
  showOrderSpend: boolean;
}

export const DEFAULT_ACCOUNT_PREFERENCES: AccountPreferences = {
  compactDashboard: false,
  showOrderSpend: true,
};

const STORAGE_KEY = 'tradehive_account_preferences';
const listeners = new Set<() => void>();
let savedPreferences = DEFAULT_ACCOUNT_PREFERENCES;
let hasLoadedPreferences = false;

export function readAccountPreferences(): AccountPreferences {
  if (typeof window === 'undefined') return DEFAULT_ACCOUNT_PREFERENCES;

  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) return DEFAULT_ACCOUNT_PREFERENCES;

  try {
    const parsed: unknown = JSON.parse(saved);
    if (typeof parsed !== 'object' || parsed === null) return DEFAULT_ACCOUNT_PREFERENCES;
    const values = parsed as Record<string, unknown>;
    return {
      compactDashboard: typeof values.compactDashboard === 'boolean'
        ? values.compactDashboard
        : DEFAULT_ACCOUNT_PREFERENCES.compactDashboard,
      showOrderSpend: typeof values.showOrderSpend === 'boolean'
        ? values.showOrderSpend
        : DEFAULT_ACCOUNT_PREFERENCES.showOrderSpend,
    };
  } catch (error) {
    console.warn('Could not read saved account preferences', error);
    return DEFAULT_ACCOUNT_PREFERENCES;
  }
}

export function saveAccountPreferences(preferences: AccountPreferences): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
  savedPreferences = preferences;
  hasLoadedPreferences = true;
  listeners.forEach((listener) => listener());
}

function getSnapshot(): AccountPreferences {
  if (typeof window === 'undefined') return DEFAULT_ACCOUNT_PREFERENCES;
  if (!hasLoadedPreferences) {
    savedPreferences = readAccountPreferences();
    hasLoadedPreferences = true;
  }
  return savedPreferences;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const handleStorage = () => {
    savedPreferences = readAccountPreferences();
    hasLoadedPreferences = true;
    listeners.forEach((currentListener) => currentListener());
  };
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', handleStorage);
  }

  return () => {
    listeners.delete(listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', handleStorage);
    }
  };
}

export function useAccountPreferences(): AccountPreferences {
  return useSyncExternalStore(subscribe, getSnapshot, () => DEFAULT_ACCOUNT_PREFERENCES);
}
