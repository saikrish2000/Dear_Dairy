import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface PhotoFrameProps {
  children: ReactNode
  className?: string
  rotation?: number
}

export function PhotoFrame({ children, className = '', rotation }: PhotoFrameProps) {
  const rot = rotation ?? (Math.random() * 4 - 2)

  return (
    <motion.div
      className={`relative inline-block ${className}`}
      style={{ transform: `rotate(${rot}deg)` }}
      whileHover={{ scale: 1.02, rotate: 0 }}
      transition={{ type: 'spring', damping: 15 }}
    >
      {/* Tape top-left */}
      <div
        className="absolute -top-2 -left-2 w-8 h-8 z-10 opacity-80"
        style={{
          background: 'linear-gradient(135deg, #f5f5dc 0%, #e8e0c8 50%, #f5f5dc 100%)',
          transform: 'rotate(-15deg)',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }}
      />
      {/* Tape top-right */}
      <div
        className="absolute -top-2 -right-2 w-8 h-8 z-10 opacity-80"
        style={{
          background: 'linear-gradient(135deg, #f5f5dc 0%, #e8e0c8 50%, #f5f5dc 100%)',
          transform: 'rotate(15deg)',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
        }}
      />
      {/* Frame */}
      <div
        className="relative overflow-hidden"
        style={{
          boxShadow: '0 4px 20px rgba(0,0,0,0.3), 0 0 0 2px rgba(255,255,255,0.1), 0 0 0 4px rgba(0,0,0,0.2)',
          borderRadius: 4,
        }}
      >
        {children}
      </div>
    </motion.div>
  )
}
