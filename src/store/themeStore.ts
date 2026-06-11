import { create } from 'zustand'
import { useAuthStore } from './authStore'

interface ThemeState {
  darkMode: boolean
  autoLockDuration: number
  fontFamily: string
  fontSize: number
  reducedMotion: boolean
  toggleDarkMode: () => void
  setAutoLockDuration: (duration: number) => void
  setFontFamily: (font: string) => void
  setFontSize: (size: number) => void
  setReducedMotion: (value: boolean) => void
}

export const useThemeStore = create<ThemeState>((set) => ({
  darkMode: window.matchMedia('(prefers-color-scheme: dark)').matches,
  autoLockDuration: 300000,
  fontFamily: 'Inter',
  fontSize: 16,
  reducedMotion: false,

  toggleDarkMode: () => set(state => {
    const newMode = !state.darkMode
    document.documentElement.classList.toggle('dark', newMode)
    return { darkMode: newMode }
  }),

  setAutoLockDuration: (duration) => {
    set({ autoLockDuration: duration })
    const { unlocked, startSessionTimer } = useAuthStore.getState()
    if (unlocked && duration > 0) startSessionTimer(duration)
  },
  setFontFamily: (font) => set({ fontFamily: font }),
  setFontSize: (size) => set({ fontSize: size }),
  setReducedMotion: (value) => set({ reducedMotion: value }),
}))
