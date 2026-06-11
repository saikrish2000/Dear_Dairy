import { openDB, type IDBPDatabase } from 'idb'
import type { Diary, DiaryEntry } from '../types/diary'

const DB_NAME = 'memoryvault'
const DB_VERSION = 1

let dbInstance: IDBPDatabase | null = null

export async function getDB(): Promise<IDBPDatabase> {
  if (dbInstance) return dbInstance
  dbInstance = await openDB(DB_NAME, DB_VERSION, {
    upgrade(db) {
      if (!db.objectStoreNames.contains('diaries')) {
        const diaryStore = db.createObjectStore('diaries', { keyPath: 'id' })
        diaryStore.createIndex('updatedAt', 'updatedAt')
        diaryStore.createIndex('favorite', 'favorite')
        diaryStore.createIndex('title', 'title')
      }
      if (!db.objectStoreNames.contains('entries')) {
        const entryStore = db.createObjectStore('entries', { keyPath: 'id' })
        entryStore.createIndex('diaryId', 'diaryId')
        entryStore.createIndex('createdAt', 'createdAt')
        entryStore.createIndex('mood', 'mood')
      }
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' })
      }
    },
  })
  return dbInstance
}

export async function getAllDiaries(): Promise<Diary[]> {
  const db = await getDB()
  return db.getAll('diaries')
}

export async function getDiary(id: string): Promise<Diary | undefined> {
  const db = await getDB()
  return db.get('diaries', id)
}

export async function saveDiary(diary: Diary): Promise<void> {
  const db = await getDB()
  await db.put('diaries', diary)
}

export async function deleteDiary(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('diaries', id)
  const tx = db.transaction('entries', 'readwrite')
  let cursor = await tx.store.index('diaryId').openCursor(id)
  while (cursor) {
    await cursor.delete()
    cursor = await cursor.continue()
  }
  await tx.done
}

export async function getEntries(diaryId: string): Promise<DiaryEntry[]> {
  const db = await getDB()
  return db.getAllFromIndex('entries', 'diaryId', diaryId)
}

export async function getEntry(id: string): Promise<DiaryEntry | undefined> {
  const db = await getDB()
  return db.get('entries', id)
}

export async function saveEntry(entry: DiaryEntry): Promise<void> {
  const db = await getDB()
  await db.put('entries', entry)
}

export async function deleteEntry(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('entries', id)
}

export async function getAllEntries(): Promise<DiaryEntry[]> {
  const db = await getDB()
  return db.getAll('entries')
}

export async function getSetting(key: string): Promise<any> {
  const db = await getDB()
  const result = await db.get('settings', key)
  return result?.value
}

export async function setSetting(key: string, value: any): Promise<void> {
  const db = await getDB()
  await db.put('settings', { key, value })
}

export async function exportBackup(): Promise<any> {
  const db = await getDB()
  const diaries = await db.getAll('diaries')
  const entries = await db.getAll('entries')
  const settings = await db.getAll('settings')
  return { diaries, entries, settings, version: DB_VERSION, exportedAt: Date.now() }
}

export async function importBackup(data: any): Promise<void> {
  const db = await getDB()
  const tx = db.transaction(['diaries', 'entries', 'settings'], 'readwrite')
  if (data.diaries) {
    for (const diary of data.diaries) {
      await tx.objectStore('diaries').put(diary)
    }
  }
  if (data.entries) {
    for (const entry of data.entries) {
      await tx.objectStore('entries').put(entry)
    }
  }
  if (data.settings) {
    for (const setting of data.settings) {
      await tx.objectStore('settings').put(setting)
    }
  }
  await tx.done
}
