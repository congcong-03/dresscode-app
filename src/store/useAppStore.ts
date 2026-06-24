import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ThemeName } from '../theme';

type Language = 'zh' | 'en';

interface AppState {
  theme: ThemeName;
  language: Language;
  setTheme: (theme: ThemeName) => void;
  setLanguage: (language: Language) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      theme: 'white',
      language: 'zh',
      setTheme: (theme: ThemeName) => set({ theme }),
      setLanguage: (language: Language) => set({ language }),
    }),
    {
      name: 'wardrobe-app-settings',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
