import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { Plus, FileText } from 'lucide-react'

interface Action {
  icon: typeof FileText
  label: string
  onClick: () => void
}

interface SpeedDialProps {
  actions: Action[]
}

export function SpeedDial({ actions }: SpeedDialProps) {
  const [open, setOpen] = useState(false)

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && actions.map((action, i) => (
          <motion.button
            key={action.label}
            className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-[#111122] border border-white/10 shadow-2xl text-white hover:bg-purple-500/20 hover:border-purple-500/30 transition-all"
            initial={{ opacity: 0, x: 20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.8 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => {
              action.onClick()
              setOpen(false)
            }}
            whileHover={{ x: -4 }}
            whileTap={{ scale: 0.95 }}
          >
            <action.icon className="w-4 h-4 text-gold" strokeWidth={1.8} />
            <span className="text-sm font-medium whitespace-nowrap">{action.label}</span>
          </motion.button>
        ))}
      </AnimatePresence>

      <motion.button
        className="w-14 h-14 rounded-full bg-linear-to-br from-purple-600 to-purple-800 shadow-2xl shadow-purple-500/30 flex items-center justify-center border border-purple-400/30"
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        animate={open ? { rotate: 45 } : { rotate: 0 }}
      >
        <Plus className="w-6 h-6 text-white" strokeWidth={2.5} />
      </motion.button>
    </div>
  )
}
