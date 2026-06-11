import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { Select } from '../components/ui/Select'
import { useThemeStore } from '../store/themeStore'
import { useAuthStore } from '../store/authStore'

const FONT_OPTIONS = [
  { value: 'Inter', label: 'Inter' },
  { value: 'serif', label: 'Serif' },
  { value: 'mono', label: 'Mono' },
]

const LOCK_OPTIONS = [
  { value: '60000', label: '1 minute' },
  { value: '300000', label: '5 minutes' },
  { value: '600000', label: '10 minutes' },
  { value: '1800000', label: '30 minutes' },
  { value: '0', label: 'Never' },
]

export default function Settings() {
  const navigate = useNavigate()
  const { darkMode, toggleDarkMode, autoLockDuration, setAutoLockDuration, fontFamily, setFontFamily, fontSize, setFontSize } = useThemeStore()
  const { lock } = useAuthStore()

  return (
    <div className="min-h-screen animated-gradient p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <motion.h1
          className="font-display text-4xl md:text-5xl font-bold text-gold mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Settings
        </motion.h1>

        <div className="space-y-4">
          {/* Appearance */}
          <motion.div
            className="glass-card p-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="font-heading text-lg font-semibold text-gray-200 mb-4">Appearance</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Dark Mode</span>
                <button
                  onClick={toggleDarkMode}
                  className={`w-12 h-6 rounded-full transition-all ${darkMode ? 'bg-gold' : 'bg-white/10'}`}
                >
                  <motion.div
                    className="w-4 h-4 bg-white rounded-full shadow"
                    animate={{ x: darkMode ? 24 : 4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Font Family</span>
                <Select
                  value={fontFamily}
                  onChange={setFontFamily}
                  options={FONT_OPTIONS}
                  className="w-36"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Font Size</span>
                <div className="flex items-center gap-2">
                  <button onClick={() => setFontSize(Math.max(12, fontSize - 2))} className="text-gray-600 hover:text-gray-300 px-2 transition-colors">−</button>
                  <span className="text-gray-200 text-sm w-8 text-center font-medium">{fontSize}</span>
                  <button onClick={() => setFontSize(Math.min(24, fontSize + 2))} className="text-gray-600 hover:text-gray-300 px-2 transition-colors">+</button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Security */}
          <motion.div
            className="glass-card p-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h2 className="font-heading text-lg font-semibold text-gray-200 mb-4">Security</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Auto-Lock Duration</span>
                <Select
                  value={String(autoLockDuration)}
                  onChange={v => setAutoLockDuration(Number(v))}
                  options={LOCK_OPTIONS}
                  className="w-36"
                />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Lock Vault Now</span>
                <Button variant="secondary" size="sm" onClick={() => { lock(); navigate('/auth') }}>
                  🔒 Lock
                </Button>
              </div>
            </div>
          </motion.div>

          {/* About */}
          <motion.div
            className="glass-card p-6"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="font-heading text-lg font-semibold text-gray-200 mb-4">About</h2>
            <div className="space-y-2 text-sm text-gray-500">
              <p>Dear Diary — MemoryVault v1.0.0</p>
              <p>Built with React, TypeScript, Framer Motion & Tailwind CSS</p>
              <p>🔒 Encrypted with AES-256-GCM via Web Crypto API</p>
              <p>📁 All data stored locally in IndexedDB</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
