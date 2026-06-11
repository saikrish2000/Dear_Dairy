export interface DiaryCover {
  background: string
  customImage?: string
  title: string
  titleFont: string
  titleSize: number
  titleWeight: number
  titleColor: string
  titlePosition: { x: number; y: number }
  decorations: Decoration[]
  keychains: Keychain[]
}

export interface Decoration {
  id: string
  type: 'emoji' | 'sticker' | 'symbol' | 'frame' | 'badge'
  content: string
  position: { x: number; y: number }
  rotation: number
  scale: number
  zIndex: number
}

export interface Keychain {
  id: string
  type: string
  emoji: string
  position: { x: number; y: number }
  rotation: number
  scale: number
  zIndex: number
  animation: 'swing' | 'bounce' | 'wiggle' | 'sparkle' | 'pulse' | 'none'
}

export interface DiaryEntry {
  id: string
  diaryId: string
  title: string
  content: string
  createdAt: number
  updatedAt: number
  mood: string | null
  tags: string[]
  stickers: PageSticker[]
  timeCapsule?: {
    unlockDate: number
    locked: boolean
  }
  deleted: boolean
  deletedAt?: number
}

export interface PageSticker {
  id: string
  pack: string
  emoji: string
  position: { x: number; y: number }
  rotation: number
  scale: number
  zIndex: number
}

export interface Diary {
  id: string
  title: string
  description: string
  cover: DiaryCover
  theme: string
  paperStyle: string
  createdAt: number
  updatedAt: number
  encrypted: boolean
  favorite: boolean
  lastOpened: number
  entryCount: number
  template?: string
}

export type PaperStyle = 'lined' | 'blank' | 'vintage' | 'bullet' | 'grid' | 'dark' | 'sketchbook'
export type Mood = 'happy' | 'calm' | 'excited' | 'sad' | 'angry' | 'anxious' | 'grateful'
export type SortOption = 'updated' | 'created' | 'title' | 'lastOpened'

export const MOOD_EMOJIS: Record<string, string> = {
  happy: '😊',
  calm: '😌',
  excited: '🤩',
  sad: '😔',
  angry: '😡',
  anxious: '😰',
  grateful: '🙏',
}

export const PAPER_STYLES: Record<string, string> = {
  lined: 'bg-white bg-[linear-gradient(transparent,transparent_23px,#e5e7eb_23px,#e5e7eb_24px)] bg-[size:100%_24px]',
  blank: 'bg-white',
  vintage: 'bg-amber-50 bg-[linear-gradient(transparent,transparent_23px,#d97706_23px,#d97706_24px)] bg-[size:100%_24px] bg-opacity-50',
  bullet: 'bg-white bg-[radial-gradient(circle,#d1d5db_1px,transparent_1px)] bg-[size:20px_20px]',
  grid: 'bg-white bg-[linear-gradient(rgba(0,0,0,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,.05)_1px,transparent_1px)] bg-[size:20px_20px]',
  dark: 'bg-gray-900 bg-[linear-gradient(transparent,transparent_23px,#374151_23px,#374151_24px)] bg-[size:100%_24px]',
  sketchbook: 'bg-white bg-[radial-gradient(ellipse_at_top,#f3e8ff,transparent)]',
}
