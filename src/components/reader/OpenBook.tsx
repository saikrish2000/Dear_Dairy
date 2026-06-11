import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface OpenBookProps {
  leftPage: ReactNode
  rightPage: ReactNode
  className?: string
}

function Ring() {
  return (
    <div
      className="rounded-full border-2 flex items-center justify-center"
      style={{
        width: 20,
        height: 20,
        borderColor: '#b0a090',
        background: 'linear-gradient(135deg, #d4c8b8 0%, #a89880 50%, #c8b8a8 100%)',
        boxShadow: 'inset 0 1px 2px rgba(255,255,255,0.5), 0 1px 3px rgba(0,0,0,0.3)',
      }}
    >
      <div
        className="rounded-full"
        style={{
          width: 6,
          height: 6,
          background: 'linear-gradient(135deg, #c8b8a8 0%, #908070 100%)',
          boxShadow: 'inset 0 1px 1px rgba(0,0,0,0.3)',
        }}
      />
    </div>
  )
}

export function OpenBook({ leftPage, rightPage, className = '' }: OpenBookProps) {
  return (
    <motion.div
      className={`relative mx-auto ${className}`}
      style={{ width: 1200, maxWidth: '100%', height: 800 }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="relative w-full h-full flex">
        {/* Left page */}
        <div
          className="flex-1 rounded-l-2xl overflow-hidden relative"
          style={{
            background: '#F7F1E8',
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
            boxShadow: 'inset -4px 0 8px rgba(0,0,0,0.05)',
          }}
        >
          <div className="p-8 h-full overflow-auto">
            {leftPage}
          </div>
          <div
            className="absolute right-0 top-0 bottom-0 w-4"
            style={{
              background: 'linear-gradient(to right, transparent, rgba(0,0,0,0.03))',
            }}
          />
        </div>

        {/* Rings center */}
        <div
          className="relative z-10 flex flex-col items-center justify-center gap-3 px-2"
          style={{
            background: 'linear-gradient(180deg, #3a2417 0%, #2a1a0f 100%)',
            width: 40,
            boxShadow: '0 0 10px rgba(0,0,0,0.3)',
          }}
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <Ring key={i} />
          ))}
        </div>

        {/* Right page */}
        <div
          className="flex-1 rounded-r-2xl overflow-hidden relative"
          style={{
            background: '#F7F1E8',
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E")`,
            boxShadow: 'inset 4px 0 8px rgba(0,0,0,0.05)',
          }}
        >
          <div className="p-8 h-full overflow-auto">
            {rightPage}
          </div>
          <div
            className="absolute left-0 top-0 bottom-0 w-4"
            style={{
              background: 'linear-gradient(to left, transparent, rgba(0,0,0,0.03))',
            }}
          />
        </div>
      </div>

      <div
        className="absolute -bottom-4 left-4 right-4 h-6 bg-black/20 blur-xl rounded-full"
      />
    </motion.div>
  )
}
