import { motion } from 'framer-motion'
import { useState, useMemo } from 'react'
import type { DiaryEntry } from '../../types/diary'

interface CalendarViewProps {
  entries: DiaryEntry[]
  onSelectDate: (date: string) => void
}

export function CalendarView({ entries, onSelectDate }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const firstDayOfWeek = new Date(year, month, 1).getDay()

  const entriesByDate = useMemo(() => {
    const map: Record<string, DiaryEntry[]> = {}
    entries.filter(e => !e.deleted).forEach(entry => {
      const key = new Date(entry.createdAt).toISOString().split('T')[0]
      if (!map[key]) map[key] = []
      map[key].push(entry)
    })
    return map
  }, [entries])

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  const goPrevMonth = () => setCurrentDate(new Date(year, month - 1, 1))
  const goNextMonth = () => setCurrentDate(new Date(year, month + 1, 1))

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  return (
    <motion.div
      className="bg-[#111122] border border-white/10 rounded-3xl p-5 shadow-2xl"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <motion.button
          onClick={goPrevMonth}
          className="text-gray-400 hover:text-gold transition-colors p-1"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          ←
        </motion.button>
        <h3 className="text-gold font-heading font-bold text-lg" style={{ textShadow: '0 0 8px rgba(244,193,109,0.2)' }}>{monthName}</h3>
        <motion.button
          onClick={goNextMonth}
          className="text-gray-400 hover:text-gold transition-colors p-1"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          →
        </motion.button>
      </div>

      {/* Weekday headers - 7 columns */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="text-center text-[10px] text-gray-500 font-medium py-1">
            {day}
          </div>
        ))}
      </div>

      {/* Days grid - 7 columns */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} className="h-8" />
        ))}

        {days.map((day, i) => {
          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
          const dayEntries = entriesByDate[dateStr] || []
          const hasEntries = dayEntries.length > 0
          const today = new Date()
          const isToday = today.getDate() === day && today.getMonth() === month && today.getFullYear() === year

          return (
            <motion.button
              key={day}
              onClick={() => onSelectDate(dateStr)}
              className={`h-8 rounded-lg text-xs flex flex-col items-center justify-center relative transition-all ${
                isToday ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30' : hasEntries ? 'text-white' : 'text-gray-600'
              } hover:bg-white/10`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.01 }}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className={isToday ? 'font-bold' : ''}>{day}</span>
              {hasEntries && (
                <div className="flex gap-0.5 mt-0.5">
                  {dayEntries.slice(0, 3).map((e, j) => (
                    <div
                      key={j}
                      className="w-1 h-1 rounded-full"
                      style={{
                        backgroundColor: e.mood === 'happy' ? '#F4C16D' : e.mood === 'calm' ? '#6EE7B7' :
                                         e.mood === 'excited' ? '#C084FC' : e.mood === 'sad' ? '#60A5FA' :
                                         e.mood === 'angry' ? '#EF4444' : e.mood === 'anxious' ? '#FB923C' :
                                         e.mood === 'grateful' ? '#A78BFA' : '#7C3AED'
                      }}
                    />
                  ))}
                  {dayEntries.length > 3 && (
                    <span className="text-[6px] text-gray-500">+{dayEntries.length - 3}</span>
                  )}
                </div>
              )}
            </motion.button>
          )
        })}
      </div>
    </motion.div>
  )
}
