import { motion } from 'framer-motion'
import { useState, useCallback } from 'react'
import type { DiaryEntry } from '../../types/diary'
import { PageTurn } from './PageTurn'
import { EntryCard } from './EntryCard'
import { COVER_BACKGROUNDS } from '../../types/keychain'

interface BookReaderProps {
  entries: DiaryEntry[]
  coverBackground: string
  paperStyle: string
  diaryTitle: string
  onSelectEntry: (entry: DiaryEntry) => void
  onCreateEntry: () => void
}

export function BookReader({
  entries,
  coverBackground,
  paperStyle,
  diaryTitle,
  onSelectEntry,
  onCreateEntry,
}: BookReaderProps) {
  const [page, setPage] = useState(0)
  const [direction, setDirection] = useState<'left' | 'right'>('right')

  const bg = COVER_BACKGROUNDS.find(b => b.id === coverBackground) || COVER_BACKGROUNDS[0]
  const totalPages = Math.max(1, Math.ceil(entries.length / 2))

  const goNext = useCallback(() => {
    if (page < totalPages - 1) {
      setDirection('right')
      setPage(p => p + 1)
    }
  }, [page, totalPages])

  const goPrev = useCallback(() => {
    if (page > 0) {
      setDirection('left')
      setPage(p => p - 1)
    }
  }, [page])

  const leftEntry = entries[page * 2]
  const rightEntry = entries[page * 2 + 1]

  return (
    <div className="relative">
      {/* Book spread container */}
      <motion.div
        className="relative mx-auto max-w-4xl"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{ type: 'spring', damping: 20, stiffness: 150 }}
        style={{ perspective: '2000px', transformStyle: 'preserve-3d' }}
      >
        {/* Book */}
        <div className="relative flex rounded-lg overflow-hidden shadow-2xl" style={{ minHeight: '400px' }}>
          {/* Left page */}
          <div className="flex-1 bg-white dark:bg-gray-50 relative">
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }} />

            <PageTurn pageKey={`left-${page}`} direction={direction}>
              {leftEntry ? (
                <EntryCard
                  entry={leftEntry}
                  index={page * 2}
                  onClick={() => onSelectEntry(leftEntry)}
                  paperStyle={paperStyle}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                  <div className="text-4xl mb-3 opacity-30">📝</div>
                  <button
                    onClick={onCreateEntry}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-sm transition-colors"
                  >
                    + Write here
                  </button>
                </div>
              )}
            </PageTurn>

            {/* Page edge shadow (left) */}
            <div className="absolute right-0 top-0 bottom-0 w-4 bg-gradient-to-l from-black/5 to-transparent pointer-events-none" />
          </div>

          {/* Spine */}
          <div className={`w-8 bg-gradient-to-b ${bg.class} flex items-center justify-center relative`}>
            <div className="absolute inset-0 bg-black/20" />
            <div className="writing-vertical text-[9px] text-white/60 font-medium tracking-widest relative z-10">
              {diaryTitle}
            </div>
            {/* Spine bumps */}
            <div className="absolute left-0 right-0 top-4 flex justify-center">
              <div className="w-1 h-1 rounded-full bg-white/20" />
            </div>
            <div className="absolute left-0 right-0 bottom-4 flex justify-center">
              <div className="w-1 h-1 rounded-full bg-white/20" />
            </div>
          </div>

          {/* Right page */}
          <div className="flex-1 bg-white dark:bg-gray-50 relative">
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
              }} />

            <PageTurn pageKey={`right-${page}`} direction={direction}>
              {rightEntry ? (
                <EntryCard
                  entry={rightEntry}
                  index={page * 2 + 1}
                  onClick={() => onSelectEntry(rightEntry)}
                  paperStyle={paperStyle}
                />
              ) : (
                <div className="flex flex-col items-center justify-center h-full p-8 text-center">
                  <div className="text-4xl mb-3 opacity-30">📝</div>
                  <button
                    onClick={onCreateEntry}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 text-sm transition-colors"
                  >
                    + Write here
                  </button>
                </div>
              )}
            </PageTurn>

            {/* Page edge shadow (right) */}
            <div className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-black/5 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Gold top and bottom edges */}
        <div className="absolute -top-1 left-8 right-8 h-1 bg-gradient-to-r from-gold/30 via-gold/10 to-gold/30 rounded-full pointer-events-none" />
        <div className="absolute -bottom-1 left-8 right-8 h-1 bg-gradient-to-r from-gold/30 via-gold/10 to-gold/30 rounded-full pointer-events-none" />
      </motion.div>

      {/* Navigation */}
      <div className="flex items-center justify-center gap-6 mt-8">
        <motion.button
          onClick={goPrev}
          className={`px-6 py-2 rounded-xl text-sm font-medium transition-all ${
            page === 0
              ? 'text-gray-600 cursor-not-allowed'
              : 'text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10'
          }`}
          whileHover={page > 0 ? { scale: 1.05 } : {}}
          whileTap={page > 0 ? { scale: 0.95 } : {}}
          disabled={page === 0}
        >
          ← Previous
        </motion.button>

        {/* Page dots */}
        <div className="flex items-center gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <motion.button
              key={i}
              onClick={() => {
                setDirection(i > page ? 'right' : 'left')
                setPage(i)
              }}
              className={`w-2 h-2 rounded-full transition-all ${
                i === page ? 'bg-gold w-6' : 'bg-white/20 hover:bg-white/40'
              }`}
              whileHover={{ scale: 1.2 }}
            />
          ))}
        </div>

        <motion.button
          onClick={goNext}
          className={`px-6 py-2 rounded-xl text-sm font-medium transition-all ${
            page >= totalPages - 1
              ? 'text-gray-600 cursor-not-allowed'
              : 'text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10'
          }`}
          whileHover={page < totalPages - 1 ? { scale: 1.05 } : {}}
          whileTap={page < totalPages - 1 ? { scale: 0.95 } : {}}
          disabled={page >= totalPages - 1}
        >
          Next →
        </motion.button>
      </div>

      {/* Page info */}
      <p className="text-center text-xs text-gray-600 mt-3">
        Page {page + 1} of {totalPages} · {entries.length} entries
      </p>
    </div>
  )
}
