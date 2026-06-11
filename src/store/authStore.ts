import { create } from 'zustand'
import { hashPassword, verifyPassword } from '../lib/crypto'
import { getSetting, setSetting } from '../lib/db'
import { useThemeStore } from './themeStore'

function setupSessionTimer(duration: number, lockFn: () => void): { timer: ReturnType<typeof setTimeout>; cleanup: () => void } {
  let timer = setTimeout(() => lockFn(), duration)
  const resetTimer = () => {
    clearTimeout(timer)
    timer = setTimeout(() => lockFn(), duration)
  }
  const events = ['click', 'keydown', 'mousemove', 'touchstart', 'scroll']
  events.forEach(e => document.addEventListener(e, resetTimer))
  return {
    timer,
    cleanup: () => {
      clearTimeout(timer)
      events.forEach(e => document.removeEventListener(e, resetTimer))
    },
  }
}

async function deriveSessionKey(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password + ':mv_session')
  const hash = await crypto.subtle.digest('SHA-256', data)
  return btoa(String.fromCharCode(...new Uint8Array(hash)))
}

interface AuthState {
  isSetup: boolean
  unlocked: boolean
  loading: boolean
  error: string | null
  sessionTimer: ReturnType<typeof setTimeout> | null
  checkSetup: () => Promise<void>
  setupPassword: (password: string) => Promise<void>
  unlock: (password: string) => Promise<void>
  lock: () => void
  startSessionTimer: (duration: number) => void
  clearError: () => void
  _sessionCleanup: (() => void) | null
}

export const useAuthStore = create<AuthState>((set, get) => ({
  isSetup: false,
  unlocked: false,
  loading: true,
  error: null,
  sessionTimer: null,
  _sessionCleanup: null,

  checkSetup: async () => {
    try {
      const hash = await getSetting('masterPasswordHash')
      set({ isSetup: !!hash, loading: false })
    } catch {
      set({ loading: false })
    }
  },

  setupPassword: async (password: string) => {
    try {
      const hash = await hashPassword(password)
      await setSetting('masterPasswordHash', hash)
      const sessionKey = await deriveSessionKey(password)
      sessionStorage.setItem('mv_session_key', sessionKey)
      sessionStorage.setItem('mv_session', 'unlocked')
      set({ isSetup: true, unlocked: true, error: null })
      get().startSessionTimer(useThemeStore.getState().autoLockDuration || 300000)
    } catch {
      set({ error: 'Failed to setup password' })
    }
  },

  unlock: async (password: string) => {
    try {
      const hash = await getSetting('masterPasswordHash')
      if (!hash) {
        set({ error: 'No password set' })
        return
      }
      const valid = await verifyPassword(password, hash)
      if (!valid) {
        set({ error: 'Incorrect password' })
        return
      }
      const sessionKey = await deriveSessionKey(password)
      sessionStorage.setItem('mv_session_key', sessionKey)
      sessionStorage.setItem('mv_session', 'unlocked')
      set({ unlocked: true, error: null })
      get().startSessionTimer(useThemeStore.getState().autoLockDuration || 300000)
    } catch {
      set({ error: 'Failed to unlock' })
    }
  },

  lock: () => {
    const { sessionTimer, _sessionCleanup } = get()
    if (_sessionCleanup) _sessionCleanup()
    if (sessionTimer) clearTimeout(sessionTimer)
    sessionStorage.removeItem('mv_session')
    sessionStorage.removeItem('mv_session_key')
    set({ unlocked: false, sessionTimer: null, _sessionCleanup: null })
  },

  startSessionTimer: (duration: number) => {
    const { sessionTimer, _sessionCleanup, lock } = get()
    if (_sessionCleanup) _sessionCleanup()
    if (sessionTimer) clearTimeout(sessionTimer)
    const { timer, cleanup } = setupSessionTimer(duration, lock)
    set({ sessionTimer: timer, _sessionCleanup: cleanup })
  },

  clearError: () => set({ error: null }),
}))
