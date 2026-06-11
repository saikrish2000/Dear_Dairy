import { motion } from 'framer-motion'
import type { DiaryEntry } from '../../types/diary'
import { MOOD_EMOJIS } from '../../types/diary'

interface EnhancedEntryCardProps {
  entry: DiaryEntry
  isActive?: boolean
  onSelect: (entry: DiaryEntry) => void
}

export function EnhancedEntryCard({ entry, isActive, onSelect }: EnhancedEntryCardProps) {
  const date = new Date(entry.createdAt)
  const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  const timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
  const moodEmoji = MOOD_EMOJIS[entry.mood || ''] || '📝'
  const preview =
    entry.title ||
    entry.content
      ?.replace(/<[^>]*>/g, '')
      .substring(0, 80)
      .trim() + '...'
  const wordCount = entry.content?.split(/\s+/).filter(Boolean).length || 0
  const readTime = Math.ceil(wordCount / 200) || 1

  return (
    <motion.button
      onClick={() => onSelect(entry)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`relative w-full p-4 rounded-[14px] border-2 transition-all text-left ${
        isActive
          ? 'bg-gold/5 border-gold/30 shadow-lg shadow-gold/10'
          : 'bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.05]'
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-2xl">{moodEmoji}</span>
        <time className="text-[11px] text-gray-600 font-mono">{dateStr}</time>
      </div>
      <p className="text-[11px] text-gray-600 mb-2">{timeStr}</p>
      <p className="text-sm text-gray-300 line-clamp-2 mb-3 leading-relaxed text-left">
        {preview}
      </p>
      <div className="flex items-center justify-between text-[11px] text-gray-600">
        <div className="flex items-center gap-2">
          {entry.stickers?.length ? <span>✨ {entry.stickers.length}</span> : null}
          {entry.tags?.[0] ? <span className="text-gold/70">#{entry.tags[0]}</span> : null}
        </div>
        <span>~{readTime} min</span>
      </div>
      {isActive && (
        <motion.div
          layoutId="entry-active"
          className="absolute left-0 top-0 bottom-0 w-1 bg-gold rounded-r"
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        />
      )}
    </motion.button>
  )
}
