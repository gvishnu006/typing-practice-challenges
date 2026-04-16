import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useSettingsStore = create(
  persist(
    (set) => ({
      theme: 'dark', // 'dark' | 'light'
      soundEnabled: true,
      volume: 0.5,
      accentColor: '#00d4ff', // Default cyan
      fontSize: 'medium', // 'small' | 'medium' | 'large'
      focusMode: false,
      keyboardLayout: 'qwerty',

      // Actions
      setTheme: (theme) => set({ theme }),
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      setVolume: (volume) => set({ volume }),
      setAccentColor: (accentColor) => set({ accentColor }),
      setFontSize: (fontSize) => set({ fontSize }),
      toggleFocusMode: () => set((state) => ({ focusMode: !state.focusMode })),
      setKeyboardLayout: (keyboardLayout) => set({ keyboardLayout }),
    }),
    {
      name: 'typestrike-settings-storage',
    }
  )
);
