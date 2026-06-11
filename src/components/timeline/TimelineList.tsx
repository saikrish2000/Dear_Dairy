import { motion } from 'framer-motion'
import type { DiaryEntry } from '../../types/diary'
import { MOOD_EMOJIS } from '../../types/diary'

interface TimelineListProps {
  entries: DiaryEntry[]
  diaries: { id: string; title: string }[]
  onSelectEntry: (id: string, diaryId: string) => void
}

export function TimelineList({ entries, diaries, onSelectEntry }: TimelineListProps) {
  const sorted = [...entries].filter(e => !e.deleted).sort((a, b) => b.createdAt - a.createdAt)

  const groupedByDate: Record<string, DiaryEntry[]> = {}
  sorted.forEach(entry => {
    const key = new Date(entry.createdAt).toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    })
    if (!groupedByDate[key]) groupedByDate[key] = []
    groupedByDate[key].push(entry)
  })

  return (
    <div className="space-y-6">
      {Object.entries(groupedByDate).map(([dateLabel, dateEntries]) => (
        <div key={dateLabel}>
          <h3 className="text-xs text-gray-500 font-medium mb-3">{dateLabel}</h3>
          <div className="space-y-2">
            {dateEntries.map((entry, i) => {
              const diary = diaries.find(d => d.id === entry.diaryId)
              return (
                <motion.div
                  key={entry.id}
                  className="bg-white/5 border border-white/10 rounded-xl p-3 cursor-pointer hover:border-white/20 transition-all"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => onSelectEntry(entry.id, entry.diaryId)}
                  whileHover={{ x: 3 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 text-center">
                      <span className="text-lg">{entry.mood ? MOOD_EMOJIS[entry.mood] || '' : '📄'}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{entry.title || 'Untitled'}</p>
                      <p className="text-gray-500 text-xs truncate">{diary?.title || 'Unknown diary'}</p>
                    </div>
                    <span className="text-[10px] text-gray-600">
                      {new Date(entry.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
