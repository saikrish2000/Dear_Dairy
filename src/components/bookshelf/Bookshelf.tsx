import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import type { Diary, SortOption } from '../../types/diary'
import { Book } from './Book'
import { Button } from '../ui/button'
import { Select } from '../ui/Select'

interface BookshelfProps {
  diaries: Diary[]
  onSelectDiary: (diary: Diary) => void
  onCreateDiary: () => void
  onSearch: (query: string) => void
}

const SORT_OPTIONS = [
  { value: 'lastOpened', label: 'Recently Opened' },
  { value: 'updated', label: 'Recently Updated' },
  { value: 'created', label: 'Recently Created' },
  { value: 'title', label: 'Title' },
]

function ShelfRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {/* Shelf board */}
      <div className="relative bg-gradient-to-b from-[#4a2c1a] to-[#2a1a0f] rounded-lg overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.08'%3E%3Cpath d='M20 0v40M0 20h40'/%3E%3C/g%3E%3C/svg%3E")`,
        }} />
        <div className="flex items-end gap-6 p-8 pb-4 min-h-[320px]">
          {children}
        </div>
      </div>
      {/* Shelf lip */}
      <div className="h-2 bg-gradient-to-b from-[#5c3a21] to-[#3a2417] rounded-b-lg shadow-lg" />
      {/* Shelf shadow */}
      <div className="h-6 bg-gradient-to-b from-black/20 to-transparent rounded-b-lg" />
    </div>
  )
}

export function Bookshelf({ diaries, onSelectDiary, onCreateDiary, onSearch }: BookshelfProps) {
  const [sortBy, setSortBy] = useState<SortOption>('lastOpened')
  const [filterFav, setFilterFav] = useState(false)
  const [searchInput, setSearchInput] = useState('')

  const sorted = [...diaries]
    .filter(d => !filterFav || d.favorite)
    .sort((a, b) => {
      switch (sortBy) {
        case 'updated': return b.updatedAt - a.updatedAt
        case 'created': return b.createdAt - a.createdAt
        case 'title': return a.title.localeCompare(b.title)
        case 'lastOpened': return b.lastOpened - a.lastOpened
        default: return 0
      }
    })

  const handleSearch = (val: string) => {
    setSearchInput(val)
    onSearch(val)
  }

  // Split into rows of 3
  const rows: Diary[][] = []
  for (let i = 0; i < sorted.length; i += 3) {
    rows.push(sorted.slice(i, i + 3))
  }

  return (
    <div className="min-h-full bg-[#080814] p-6 md:p-10">
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <div>
            <motion.h1
              className="font-display text-4xl md:text-5xl text-gold font-bold tracking-wide"
              style={{ textShadow: '0 0 8px rgba(244,193,109,0.3)' }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
            >
              My Bookshelf
            </motion.h1>
            <motion.p
              className="text-gray-500 mt-2 font-heading italic text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {diaries.length} {diaries.length === 1 ? 'diary' : 'diaries'} on your shelf
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Button variant="primary" size="md" onClick={onCreateDiary}>
              ✦ New Diary
            </Button>
          </motion.div>
        </motion.div>

        {/* Toolbar */}
        <motion.div
          className="flex flex-col md:flex-row items-start md:items-center gap-4 mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="relative flex-1 w-full md:max-w-md">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search diaries..."
              value={searchInput}
              onChange={e => handleSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-[16px] text-white placeholder-gray-700 focus:outline-none focus:border-purple-500/40 focus:ring-2 focus:ring-purple-500/15 transition-all text-sm"
            />
          </div>

          <div className="flex items-center gap-3">
            <Select
              value={sortBy}
              onChange={v => setSortBy(v as SortOption)}
              options={SORT_OPTIONS}
              className="w-44"
            />

            <button
              onClick={() => setFilterFav(!filterFav)}
              className={`px-4 py-2.5 rounded-[14px] text-sm transition-all ${
                filterFav
                  ? 'bg-gold/10 text-gold border border-gold/20 shadow-lg shadow-gold/10'
                  : 'bg-white/[0.03] text-gray-500 border border-white/[0.06] hover:bg-white/[0.05]'
              }`}
            >
              ⭐ Favorites
            </button>
          </div>
        </motion.div>

        {/* Bookshelf with physical shelves */}
        {sorted.length === 0 ? (
          <motion.div
            className="flex flex-col items-center justify-center py-32 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <motion.div
              className="text-8xl mb-6"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
            >
              📚
            </motion.div>
            <h3 className="font-heading text-2xl text-gold mb-2">Your bookshelf is empty</h3>
            <p className="text-gray-500 mb-6 max-w-md text-sm leading-relaxed">
              Start your journaling journey by creating your first diary. Each diary is a unique, encrypted space for your memories.
            </p>
            <Button variant="primary" size="lg" onClick={onCreateDiary}>
              ✦ Create Your First Diary
            </Button>
          </motion.div>
        ) : (
          <div className="space-y-10">
            <AnimatePresence mode="popLayout">
              {rows.map((row, rowIndex) => (
                <motion.div
                  key={`row-${rowIndex}`}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: rowIndex * 0.15 }}
                >
                  <ShelfRow>
                    {row.map((diary, i) => (
                      <Book
                        key={diary.id}
                        diary={diary}
                        onClick={() => onSelectDiary(diary)}
                        index={i}
                      />
                    ))}
                  </ShelfRow>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  )
}
