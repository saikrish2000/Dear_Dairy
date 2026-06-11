import { motion } from 'framer-motion'
import type { DiaryEntry } from '../../types/diary'
import { MOOD_EMOJIS } from '../../types/diary'

const MOOD_LABELS: Record<string, string> = {
  happy: 'Happy',
  sad: 'Sad',
  calm: 'Calm',
  excited: 'Excited',
  angry: 'Angry',
  anxious: 'Anxious',
  grateful: 'Grateful',
}

interface EntryMetadataProps {
  entry: DiaryEntry
}

export function EntryMetadata({ entry }: EntryMetadataProps) {
  const date = new Date(entry.createdAt)
  const moodLabel = MOOD_LABELS[entry.mood || ''] || 'Neutral'

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-4 p-4 rounded-[16px] bg-white/[0.03] border border-white/[0.06]"
    >
      <div>
        <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-1 font-medium">Date</p>
        <p className="text-sm text-gray-200">
          {date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
        <p className="text-xs text-gray-600 mt-1">
          {date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}
        </p>
      </div>

      {entry.mood && (
        <div>
          <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-2 font-medium">Mood</p>
          <div className="flex items-center gap-2">
            <span className="text-xl">{MOOD_EMOJIS[entry.mood] || ''}</span>
            <span className="text-sm text-gray-200 capitalize">{moodLabel}</span>
          </div>
        </div>
      )}

      {entry.tags && entry.tags.length > 0 && (
        <div>
          <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-2 font-medium">Tags</p>
          <div className="flex flex-wrap gap-1.5">
            {entry.tags.map(tag => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full bg-gold/5 text-gold-soft text-[11px] border border-gold/10"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-1 font-medium">Words</p>
        <p className="text-sm text-gray-200">
          {entry.content?.split(/\s+/).filter(Boolean).length || 0} words
        </p>
      </div>

      {entry.timeCapsule && (
        <div className="p-3 rounded-[12px] bg-gold/5 border border-gold/10">
          <p className="text-xs text-gold font-semibold">🔒 Time Capsule</p>
          <p className="text-[11px] text-gray-600 mt-1">
            Unlocks: {new Date(entry.timeCapsule.unlockDate).toLocaleDateString()}
          </p>
        </div>
      )}

      {entry.stickers && entry.stickers.length > 0 && (
        <div>
          <p className="text-[10px] text-gray-600 uppercase tracking-widest mb-2 font-medium">Stickers</p>
          <div className="flex flex-wrap gap-1">
            {entry.stickers.slice(0, 8).map(s => (
              <span key={s.id} className="text-lg">{s.emoji}</span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}
