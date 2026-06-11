import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface StickyNoteProps {
  children: ReactNode
  color?: string
  rotation?: number
  className?: string
}

const STICKY_COLORS = [
  '#FEF3C7', // yellow
  '#FCE4EC', // pink
  '#E8F5E9', // green
  '#E3F2FD', // blue
  '#F3E5F5', // purple
  '#FFF3E0', // orange
]

export function StickyNote({
  children,
  color,
  rotation,
  className = '',
}: StickyNoteProps) {
  const bg = color || STICKY_COLORS[Math.floor(Math.random() * STICKY_COLORS.length)]
  const rot = rotation ?? (Math.random() * 6 - 3)

  return (
    <motion.div
      className={`relative p-4 rounded-sm shadow-lg ${className}`}
      style={{
        background: bg,
        transform: `rotate(${rot}deg)`,
        transformOrigin: 'top left',
        fontFamily: '"Caveat", cursive',
        color: '#1a1a2e',
        minWidth: 120,
        minHeight: 100,
        boxShadow: '2px 3px 10px rgba(0,0,0,0.15), 0 0 0 1px rgba(0,0,0,0.05)',
      }}
      whileHover={{ scale: 1.05, rotate: 0 }}
      transition={{ type: 'spring', damping: 15 }}
    >
      {/* Fold shadow */}
      <div
        className="absolute top-0 right-0 w-4 h-4"
        style={{
          background: 'linear-gradient(135deg, transparent 50%, rgba(0,0,0,0.08) 50%)',
        }}
      />
      {children}
    </motion.div>
  )
}
