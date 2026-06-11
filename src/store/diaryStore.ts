import { create } from 'zustand'
import type { Diary, DiaryEntry } from '../types/diary'
import {
  getAllDiaries, saveDiary, deleteDiary,
  getEntries, getEntry, saveEntry, getAllEntries,
} from '../lib/db'
import { encrypt, decrypt } from '../lib/crypto'

interface DiaryState {
  diaries: Diary[]
  entries: DiaryEntry[]
  currentDiary: Diary | null
  currentEntry: DiaryEntry | null
  loading: boolean
  searchQuery: string
  searchResults: { diary: Diary; entry: DiaryEntry; highlights: string[] }[]

  loadDiaries: () => Promise<void>
  loadEntries: (diaryId: string) => Promise<void>
  loadEntry: (id: string) => Promise<void>
  loadAllEntries: () => Promise<void>
  createDiary: (diary: Diary) => Promise<void>
  updateDiary: (diary: Diary) => Promise<void>
  removeDiary: (id: string) => Promise<void>
  createEntry: (entry: DiaryEntry) => Promise<void>
  updateEntry: (entry: DiaryEntry) => Promise<void>
  removeEntry: (id: string) => Promise<void>
  setCurrentDiary: (diary: Diary | null) => void
  setCurrentEntry: (entry: DiaryEntry | null) => void
  setSearchQuery: (query: string) => void
  search: () => Promise<void>
  getMoodEntries: (mood: string) => DiaryEntry[]
  getEntriesByDateRange: (start: number, end: number) => DiaryEntry[]
  getTrashedEntries: () => DiaryEntry[]
  restoreEntry: (id: string) => Promise<void>
}

async function encryptEntry(entry: DiaryEntry, diaryId: string): Promise<DiaryEntry> {
  const password = sessionStorage.getItem('mv_session_key') || 'default'
  return {
    ...entry,
    title: await encrypt(entry.title, password + diaryId),
    content: await encrypt(entry.content, password + diaryId),
  }
}

async function decryptEntry(entry: DiaryEntry, diaryId: string): Promise<DiaryEntry> {
  try {
    const password = sessionStorage.getItem('mv_session_key') || 'default'
    return {
      ...entry,
      title: await decrypt(entry.title, password + diaryId),
      content: await decrypt(entry.content, password + diaryId),
    }
  } catch {
    return entry
  }
}

export const useDiaryStore = create<DiaryState>((set, get) => ({
  diaries: [],
  entries: [],
  currentDiary: null,
  currentEntry: null,
  loading: false,
  searchQuery: '',
  searchResults: [],

  loadDiaries: async () => {
    set({ loading: true })
    const diaries = await getAllDiaries()
    set({ diaries, loading: false })
  },

  loadEntries: async (diaryId: string) => {
    set({ loading: true })
    const entries = await getEntries(diaryId)
    const decrypted = await Promise.all(entries.map(e => decryptEntry(e, diaryId)))
    set({ entries: decrypted.sort((a, b) => b.createdAt - a.createdAt), loading: false })
  },

  loadEntry: async (id: string) => {
    const entry = await getEntry(id)
    if (entry) {
      const decrypted = await decryptEntry(entry, entry.diaryId)
      set({ currentEntry: decrypted })
    }
  },

  createDiary: async (diary: Diary) => {
    await saveDiary(diary)
    set(state => ({ diaries: [...state.diaries, diary] }))
  },

  updateDiary: async (diary: Diary) => {
    await saveDiary(diary)
    set(state => ({
      diaries: state.diaries.map(d => d.id === diary.id ? diary : d),
      currentDiary: state.currentDiary?.id === diary.id ? diary : state.currentDiary,
    }))
  },

  removeDiary: async (id: string) => {
    await deleteDiary(id)
    set(state => ({
      diaries: state.diaries.filter(d => d.id !== id),
      currentDiary: state.currentDiary?.id === id ? null : state.currentDiary,
    }))
  },

  createEntry: async (entry: DiaryEntry) => {
    const encrypted = await encryptEntry(entry, entry.diaryId)
    await saveEntry(encrypted)
    set(state => ({ entries: [entry, ...state.entries] }))
    const diary = get().diaries.find(d => d.id === entry.diaryId)
    if (diary) {
      const updated = { ...diary, entryCount: diary.entryCount + 1, updatedAt: Date.now() }
      await saveDiary(updated)
      set(state => ({
        diaries: state.diaries.map(d => d.id === updated.id ? updated : d),
      }))
    }
  },

  updateEntry: async (entry: DiaryEntry) => {
    const encrypted = await encryptEntry(entry, entry.diaryId)
    await saveEntry(encrypted)
    set(state => ({
      entries: state.entries.map(e => e.id === entry.id ? entry : e),
      currentEntry: state.currentEntry?.id === entry.id ? entry : state.currentEntry,
    }))
    const diary = get().diaries.find(d => d.id === entry.diaryId)
    if (diary) {
      const updated = { ...diary, updatedAt: Date.now() }
      await saveDiary(updated)
      set(state => ({
        diaries: state.diaries.map(d => d.id === updated.id ? updated : d),
      }))
    }
  },

  removeEntry: async (id: string) => {
    const entry = get().entries.find(e => e.id === id)
    if (entry) {
      const updated = { ...entry, deleted: true, deletedAt: Date.now() }
      await saveEntry(updated)
      set(state => ({
        entries: state.entries.map(e => e.id === id ? updated : e),
      }))
    }
  },

  loadAllEntries: async () => {
    set({ loading: true })
    const allEntries = await getAllEntries()
    const decrypted = await Promise.all(allEntries.map(e => decryptEntry(e, e.diaryId)))
    set({ entries: decrypted.sort((a, b) => b.createdAt - a.createdAt), loading: false })
  },

  setCurrentDiary: (diary) => set({ currentDiary: diary }),
  setCurrentEntry: (entry) => set({ currentEntry: entry }),
  setSearchQuery: (query) => set({ searchQuery: query }),

  search: async () => {
    const { searchQuery, diaries } = get()
    if (!searchQuery.trim()) {
      set({ searchResults: [] })
      return
    }
    const q = searchQuery.toLowerCase()
    const allEntries = await getAllEntries()
    const results: { diary: Diary; entry: DiaryEntry; highlights: string[] }[] = []
    for (const entry of allEntries) {
      if (entry.deleted) continue
      const diary = diaries.find(d => d.id === entry.diaryId)
      if (!diary || diary.encrypted) continue
      const decrypted = await decryptEntry(entry, entry.diaryId)
      const highlights: string[] = []
      if (decrypted.title.toLowerCase().includes(q)) highlights.push('title')
      if (decrypted.content.toLowerCase().includes(q)) highlights.push('content')
      if (entry.tags.some(t => t.toLowerCase().includes(q))) highlights.push('tags')
      if (highlights.length > 0) {
        results.push({ diary, entry: decrypted, highlights })
      }
    }
    set({ searchResults: results })
  },

  getMoodEntries: (mood: string) => {
    return get().entries.filter(e => e.mood === mood && !e.deleted)
  },

  getEntriesByDateRange: (start: number, end: number) => {
    return get().entries.filter(e => e.createdAt >= start && e.createdAt <= end && !e.deleted)
  },

  getTrashedEntries: () => {
    return get().entries.filter(e => e.deleted)
  },

  restoreEntry: async (id: string) => {
    const entry = get().entries.find(e => e.id === id)
    if (entry) {
      const updated = { ...entry, deleted: false, deletedAt: undefined }
      await saveEntry(updated)
      set(state => ({
        entries: state.entries.map(e => e.id === id ? updated : e),
      }))
    }
  },
}))
