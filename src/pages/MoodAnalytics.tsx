import { motion } from 'framer-motion'
import { useEffect } from 'react'
import { useDiaryStore } from '../store/diaryStore'
import { MoodChart } from '../components/mood/MoodChart'
import { MOOD_EMOJIS } from '../types/diary'

export default function MoodAnalytics() {
  const { entries, loadDiaries, loadAllEntries } = useDiaryStore()

  useEffect(() => {
    loadDiaries()
    loadAllEntries()
  }, [loadDiaries, loadAllEntries])

  const moodCounts: Record<string, number> = {}
  entries.filter(e => !e.deleted && e.mood).forEach(e => {
    moodCounts[e.mood!] = (moodCounts[e.mood!] || 0) + 1
  })
  const total = Object.values(moodCounts).reduce((a, b) => a + b, 0)
  const maxCount = Math.max(...Object.values(moodCounts), 1)
  const sortedMoods = Object.entries(moodCounts).sort(([, a], [, b]) => b - a)

  const moodColors: Record<string, string> = {
    happy: '#22c55e', calm: '#3b82f6', excited: '#a855f7',
    sad: '#6366f1', angry: '#ef4444', anxious: '#f59e0b', grateful: '#ec4899',
  }

  const weekEntries = entries.filter(e => !e.deleted && e.createdAt > Date.now() - 7 * 24 * 60 * 60 * 1000)

  return (
    <div className="min-h-screen animated-gradient p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <motion.h1
          className="font-display text-4xl md:text-5xl font-bold text-gold mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Mood Analytics
        </motion.h1>

        {total === 0 ? (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="font-heading text-xl text-white mb-2">No mood data yet</h3>
            <p className="text-gray-500">Add moods to your entries to see analytics</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mood Chart */}
            <motion.div
              className="md:col-span-2 glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="font-heading text-lg font-semibold text-gray-200 mb-4">Mood Trend (Last 30 Days)</h2>
              <MoodChart entries={entries} days={30} />
            </motion.div>

            {/* Mood Distribution */}
            <motion.div
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="font-heading text-lg font-semibold text-gray-200 mb-4">Distribution</h2>
              <div className="space-y-3">
                {sortedMoods.map(([mood, count], i) => (
                  <motion.div
                    key={mood}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <span className="text-xl w-8">{MOOD_EMOJIS[mood] || ''}</span>
                    <span className="text-sm text-gray-500 w-20 capitalize">{mood}</span>
                    <div className="flex-1 h-6 bg-white/[0.03] rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          width: `${(count / maxCount) * 100}%`,
                          backgroundColor: moodColors[mood] || '#c9a85c',
                        }}
                        initial={{ width: 0 }}
                        animate={{ width: `${(count / maxCount) * 100}%` }}
                        transition={{ duration: 0.8, delay: i * 0.1 }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-8 text-right">{count}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Summary */}
            <motion.div
              className="glass-card p-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="font-heading text-lg font-semibold text-gray-200 mb-4">Summary</h2>
              <div className="space-y-3">
                <div className="bg-white/[0.03] rounded-[16px] p-4">
                  <p className="text-gray-600 text-xs">Total entries with mood</p>
                  <p className="text-2xl font-bold text-white">{total}</p>
                </div>
                {sortedMoods[0] && (
                  <div className="bg-white/[0.03] rounded-[16px] p-4">
                    <p className="text-gray-600 text-xs">Most common mood</p>
                    <p className="text-xl font-bold text-white flex items-center gap-2 mt-1">
                      <span>{MOOD_EMOJIS[sortedMoods[0][0]]}</span>
                      <span className="capitalize">{sortedMoods[0][0]}</span>
                      <span className="text-xs text-gray-600 font-normal">({sortedMoods[0][1]} entries)</span>
                    </p>
                  </div>
                )}
                <div className="bg-white/[0.03] rounded-[16px] p-4">
                  <p className="text-gray-600 text-xs">This week</p>
                  <p className="text-xl font-bold text-white">{weekEntries.length} entries</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}
