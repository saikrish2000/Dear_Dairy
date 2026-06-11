import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { CustomizationPanel } from './CustomizationPanel'

interface RightPanelProps {
  isOpen: boolean
  onClose: () => void
  diaryId?: string
}

export function RightPanel({ isOpen, onClose, diaryId }: RightPanelProps) {
  const [activeTab, setActiveTab] = useState<'covers' | 'keychains' | 'decorations'>('covers')

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop for mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: 360 }}
            animate={{ x: 0 }}
            exit={{ x: 360 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-80 bg-midnight border-l border-white/[0.04] z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/[0.04]">
              <h3 className="font-display text-lg font-semibold text-gold">Customize</h3>
              <button onClick={onClose} className="text-gray-600 hover:text-gray-300 md:hidden transition-colors">
                ✕
              </button>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 p-4 border-b border-white/[0.04]">
              {(['covers', 'keychains', 'decorations'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-[12px] text-xs font-medium transition-all ${
                    activeTab === tab
                      ? 'bg-gold/10 text-gold border border-gold/20'
                      : 'bg-white/[0.03] text-gray-600 hover:bg-white/[0.05] border border-transparent'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-4">
              <CustomizationPanel activeTab={activeTab} diaryId={diaryId} />
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-white/[0.04]">
              <button
                onClick={onClose}
                className="w-full px-4 py-2.5 rounded-[14px] bg-white/[0.03] hover:bg-white/[0.05] text-gray-400 hover:text-gray-200 transition-all text-sm font-medium"
              >
                Done
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
