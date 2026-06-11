import { motion, AnimatePresence } from 'framer-motion'
import { EnhancedEntryCard } from './EnhancedEntryCard'
import type { DiaryEntry } from '../../types/diary'

interface EntryListProps {
  entries: DiaryEntry[]
  activeEntry?: DiaryEntry | null
  onSelect: (entry: DiaryEntry) => void
  onView?: (entry: DiaryEntry) => void
}

export function EntryList({ entries, activeEntry, onSelect, onView }: EntryListProps) {
  const grouped = entries.reduce(
    (acc, entry) => {
      const date = new Date(entry.createdAt)
      const dateKey = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
      if (!acc[dateKey]) acc[dateKey] = []
      acc[dateKey].push(entry)
      return acc
    },
    {} as Record<string, DiaryEntry[]>,
  )

  const dateKeys = Object.keys(grouped).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime(),
  )

  const handleSelect = (entry: DiaryEntry) => {
    onSelect(entry)
    if (onView) onView(entry)
  }

  return (
    <div className="h-full overflow-y-auto space-y-6 py-4">
      <AnimatePresence>
        {dateKeys.map(dateKey => (
          <motion.div
            key={dateKey}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-2"
          >
            <p className="text-[11px] text-gray-600 uppercase px-4 font-semibold tracking-wider">
              {dateKey}
            </p>
            <div className="space-y-2 px-4">
              {grouped[dateKey].map(entry => (
                <EnhancedEntryCard
                  key={entry.id}
                  entry={entry}
                  isActive={activeEntry?.id === entry.id}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {entries.length === 0 && (
        <div className="text-center py-12 text-gray-600">
          <p className="text-sm">No entries yet</p>
          <p className="text-xs mt-1 text-gray-600">Start writing to see them here</p>
        </div>
      )}
    </div>
  )
}
