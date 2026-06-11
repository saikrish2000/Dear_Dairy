import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { CalendarView } from '../components/timeline/CalendarView'
import { TimelineList } from '../components/timeline/TimelineList'
import { Button } from '../components/ui/button'
import { useDiaryStore } from '../store/diaryStore'
import { useNavigate } from 'react-router-dom'

export default function Timeline() {
  const navigate = useNavigate()
  const { diaries, entries, loadDiaries, loadAllEntries } = useDiaryStore()
  const [view, setView] = useState<'timeline' | 'calendar'>('timeline')

  useEffect(() => {
    loadDiaries()
    loadAllEntries()
  }, [loadDiaries, loadAllEntries])

  const handleSelectEntry = (id: string, diaryId: string) => {
    navigate(`/diary/${diaryId}/entry/${id}`)
  }

  return (
    <div className="min-h-screen animated-gradient p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex bg-white/[0.03] rounded-[14px] p-0.5 border border-white/[0.06]">
            <button
              onClick={() => setView('timeline')}
              className={`px-4 py-1.5 rounded-[12px] text-xs font-medium transition-all ${
                view === 'timeline' ? 'glass-card text-gold' : 'text-gray-600 hover:text-gray-400'
              }`}
            >
              Timeline
            </button>
            <button
              onClick={() => setView('calendar')}
              className={`px-4 py-1.5 rounded-[12px] text-xs font-medium transition-all ${
                view === 'calendar' ? 'glass-card text-gold' : 'text-gray-600 hover:text-gray-400'
              }`}
            >
              Calendar
            </button>
          </div>
        </div>

        <motion.h1
          className="font-display text-4xl md:text-5xl font-bold text-gold mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Your Timeline
        </motion.h1>

        {view === 'calendar' ? (
          <CalendarView
            entries={entries}
            onSelectDate={(dateStr) => {
              const dayEntries = entries.filter(e => {
                const entryDate = new Date(e.createdAt).toISOString().split('T')[0]
                return entryDate === dateStr && !e.deleted
              })
              if (dayEntries.length > 0) {
                navigate(`/diary/${dayEntries[0].diaryId}/entry/${dayEntries[0].id}`)
              }
            }}
          />
        ) : (
          entries.filter(e => !e.deleted).length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📅</div>
              <h3 className="font-heading text-xl text-white mb-2">No memories yet</h3>
              <p className="text-gray-500 mb-4">Start writing to build your timeline</p>
              <Button variant="primary" onClick={() => navigate('/bookshelf')}>
                Go to Bookshelf
              </Button>
            </div>
          ) : (
            <TimelineList
              entries={entries}
              diaries={diaries}
              onSelectEntry={handleSelectEntry}
            />
          )
        )}
      </div>
    </div>
  )
}
