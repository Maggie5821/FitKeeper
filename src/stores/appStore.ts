import { create } from 'zustand';
import { STORAGE_KEYS } from '@/constants/storage';
import type { Role } from '@/types/rbac';
import { readJson, writeJson } from '@/utils/storage';

type ThemeMode = 'light' | 'dark' | 'system';

type AppPreference = {
  themeMode: ThemeMode;
  role: Role;
};

type AppStore = AppPreference & {
  setThemeMode: (themeMode: ThemeMode) => void;
  setRole: (role: Role) => void;
};

const DEFAULT_PREFERENCE: AppPreference = {
  themeMode: 'system',
  role: 'member',
};

const readPreference = (): AppPreference =>
  typeof window === 'undefined'
    ? DEFAULT_PREFERENCE
    : readJson<AppPreference>(STORAGE_KEYS.appPreference, DEFAULT_PREFERENCE);

const persistPreference = (preference: AppPreference): void => {
  writeJson(STORAGE_KEYS.appPreference, preference);
};

export const useAppStore = create<AppStore>((set, get) => ({
  ...readPreference(),
  setThemeMode: (themeMode) => {
    const nextPreference = { themeMode, role: get().role };
    persistPreference(nextPreference);
    set({ themeMode });
  },
  setRole: (role) => {
    const nextPreference = { themeMode: get().themeMode, role };
    persistPreference(nextPreference);
    set({ role });
  },
}));
