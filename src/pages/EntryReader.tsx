import { motion } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect } from 'react'
import { Button } from '../components/ui/button'
import { MOOD_EMOJIS } from '../types/diary'
import { useDiaryStore } from '../store/diaryStore'

export default function EntryReader() {
  const navigate = useNavigate()
  const { id, entryId } = useParams()
  const { diaries, loadDiaries, loadEntry, currentEntry } = useDiaryStore()

  useEffect(() => {
    loadDiaries()
    if (entryId) loadEntry(entryId)
  }, [entryId, loadDiaries, loadEntry])

  const diary = diaries.find(d => d.id === id)

  if (!currentEntry) {
    return (
      <div className="min-h-screen bg-midnight flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
      </div>
    )
  }

  const date = new Date(currentEntry.createdAt)

  return (
    <div className="min-h-screen animated-gradient p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-8">
          <motion.button
            className="text-gray-500 hover:text-gray-300 transition-colors flex items-center gap-2 text-sm"
            onClick={() => navigate(`/diary/${id}`)}
            whileHover={{ x: -3 }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
            {diary?.title || 'Back'}
          </motion.button>
          <Button variant="primary" size="sm" onClick={() => navigate(`/diary/${id}/entry/${entryId}/edit`)}>
            ✦ Edit
          </Button>
        </div>

        {/* Entry card — journal page */}
        <motion.div
          className="bg-paper paper-texture rounded-[24px] p-8 md:p-12 shadow-[0_8px_40px_rgba(0,0,0,0.4)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
        >
          {/* Mood */}
          {currentEntry.mood && (
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">{MOOD_EMOJIS[currentEntry.mood]}</span>
              <span className="text-sm text-gray-500 capitalize">{currentEntry.mood}</span>
            </div>
          )}

          {/* Tags */}
          {currentEntry.tags && currentEntry.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4">
              {currentEntry.tags.map(tag => (
                <span key={tag} className="px-3 py-1 bg-purple/5 border border-purple/10 rounded-full text-[11px] text-purple-light">
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {/* Time capsule badge */}
          {currentEntry.timeCapsule?.locked && (
            <div className="mb-4 px-4 py-2 bg-gold/5 border border-gold/10 rounded-[12px] flex items-center gap-2 text-xs text-gold-soft">
              🔒 Sealed until {new Date(currentEntry.timeCapsule.unlockDate).toLocaleDateString()}
            </div>
          )}

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-gray-300/50 to-transparent mb-6" />

          {/* Title */}
          <h1 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {currentEntry.title || 'Untitled'}
          </h1>

          {/* Date */}
          <p className="text-gray-500 text-sm mb-8 font-sans">
            {date.toLocaleDateString('en-US', {
              weekday: 'long', month: 'long', day: 'numeric', year: 'numeric'
            })} · {date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}
          </p>

          {/* Content */}
          <div
            className="font-journal text-[20px] md:text-[22px] text-gray-800 leading-[1.9] [&_img]:max-w-full [&_img]:h-auto [&_img]:rounded-[16px] [&_img]:my-6 [&_img]:mx-auto [&_img]:shadow-lg
              [&_h1]:font-heading [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-gray-900 [&_h1]:mb-4 [&_h1]:mt-8
              [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-gray-800 [&_h2]:mb-3 [&_h2]:mt-6
              [&_blockquote]:border-l-2 [&_blockquote]:border-purple/30 [&_blockquote]:pl-4 [&_blockquote]:text-gray-600 [&_blockquote]:italic [&_blockquote]:my-4 [&_blockquote]:font-sans [&_blockquote]:text-sm
              [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6
              [&_li]:mb-1.5 [&_hr]:border-gray-300 [&_hr]:my-8"
            dangerouslySetInnerHTML={{ __html: currentEntry.content }}
          />

          {/* Stickers */}
          {currentEntry.stickers && currentEntry.stickers.length > 0 && (
            <div className="relative mt-8 pt-8 border-t border-gray-200/50">
              <p className="text-xs text-gray-400 mb-3 font-sans">Stickers</p>
              <div className="flex flex-wrap gap-2">
                {currentEntry.stickers.map(s => (
                  <span key={s.id} className="text-2xl" title={s.pack}>
                    {s.emoji}
                  </span>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Bottom actions */}
        <div className="flex justify-between mt-8">
          <Button variant="ghost" onClick={() => navigate(`/diary/${id}`)}>
            ← Back to Diary
          </Button>
          <Button variant="primary" onClick={() => navigate(`/diary/${id}/entry/${entryId}/edit`)}>
            ✦ Edit Entry
          </Button>
        </div>
      </div>
    </div>
  )
}
