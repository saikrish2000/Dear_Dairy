import { motion } from 'framer-motion'

interface MoodSelectorProps {
  selected: string | null
  onSelect: (mood: string | null) => void
}

const MOODS = [
  { id: 'happy', emoji: '😊', label: 'Happy', color: '#22c55e' },
  { id: 'calm', emoji: '😌', label: 'Calm', color: '#3b82f6' },
  { id: 'excited', emoji: '🤩', label: 'Excited', color: '#a855f7' },
  { id: 'sad', emoji: '😔', label: 'Sad', color: '#6366f1' },
  { id: 'angry', emoji: '😡', label: 'Angry', color: '#ef4444' },
  { id: 'anxious', emoji: '😰', label: 'Anxious', color: '#f59e0b' },
  { id: 'grateful', emoji: '🙏', label: 'Grateful', color: '#ec4899' },
]

export function MoodSelector({ selected, onSelect }: MoodSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      {MOODS.map(mood => (
        <motion.button
          key={mood.id}
          onClick={() => onSelect(selected === mood.id ? null : mood.id)}
          className={`relative p-2 rounded-xl transition-all ${
            selected === mood.id
              ? 'bg-gold/20 scale-110'
              : 'hover:bg-white/5'
          }`}
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          title={mood.label}
        >
          <span className="text-xl block">{mood.emoji}</span>
          {selected === mood.id && (
            <motion.div
              className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
              style={{ backgroundColor: mood.color }}
              layoutId="moodIndicator"
            />
          )}
        </motion.button>
      ))}
      {selected && (
        <motion.button
          onClick={() => onSelect(null)}
          className="text-gray-500 hover:text-gray-300 text-xs px-2"
          whileHover={{ scale: 1.1 }}
        >
          ✕
        </motion.button>
      )}
    </div>
  )
}
