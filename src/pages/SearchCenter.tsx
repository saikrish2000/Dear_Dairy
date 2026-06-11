import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDiaryStore } from '../store/diaryStore'

export default function SearchCenter() {
  const navigate = useNavigate()
  const { diaries, entries, loadDiaries, loadAllEntries } = useDiaryStore()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<{ diary: any; entry: any }[]>([])

  useEffect(() => {
    loadDiaries()
    loadAllEntries()
  }, [loadDiaries, loadAllEntries])

  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }
    const q = query.toLowerCase()
    const filtered = entries
      .filter(e => !e.deleted &&
        (e.title.toLowerCase().includes(q) || e.content.toLowerCase().includes(q))
      )
      .map(e => ({
        diary: diaries.find(d => d.id === e.diaryId),
        entry: e,
      }))
      .filter(r => r.diary)
    setResults(filtered)
  }, [query, entries, diaries])

  return (
    <div className="min-h-screen animated-gradient p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <motion.h1
          className="font-display text-4xl md:text-5xl font-bold text-gold mb-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Search
        </motion.h1>

        <motion.div
          className="relative mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search across all diaries..."
            autoFocus
            className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/[0.06] rounded-[16px] text-white placeholder-gray-700 focus:outline-none focus:border-purple/40 focus:ring-2 focus:ring-purple/15 transition-all text-lg"
          />
        </motion.div>

        {results.length > 0 ? (
          <div className="space-y-3">
            {results.slice(0, 50).map((r, i) => (
              <motion.div
                key={r.entry.id}
                className="glass-card p-4 cursor-pointer hover:border-white/[0.12] transition-all"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
                onClick={() => navigate(`/diary/${r.entry.diaryId}/entry/${r.entry.id}`)}
                whileHover={{ x: 4 }}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-purple-light/60">{r.diary?.title}</span>
                  <span className="text-xs text-gray-700">
                    {new Date(r.entry.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-white font-medium">{r.entry.title || 'Untitled'}</p>
                <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                  {r.entry.content.replace(/<[^>]*>/g, '').slice(0, 200)}
                </p>
              </motion.div>
            ))}
          </div>
        ) : query.trim() ? (
          <div className="text-center py-12">
            <p className="text-gray-600">No results found for "{query}"</p>
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-gray-600">Search through all your diary entries</p>
          </div>
        )}
      </div>
    </div>
  )
}
