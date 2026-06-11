import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

interface PageTurnProps {
  children: React.ReactNode
  pageKey: string | number
  direction: 'left' | 'right'
}

export function PageTurn({ children, pageKey, direction }: PageTurnProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pageKey}
        className="relative w-full h-full"
        initial={{
          opacity: 0,
          rotateY: direction === 'right' ? -90 : 90,
          transformOrigin: direction === 'right' ? 'left center' : 'right center',
        }}
        animate={{
          opacity: 1,
          rotateY: 0,
        }}
        exit={{
          opacity: 0,
          rotateY: direction === 'right' ? 90 : -90,
          transformOrigin: direction === 'right' ? 'right center' : 'left center',
        }}
        transition={{
          type: 'spring',
          damping: 20,
          stiffness: 200,
          mass: 0.8,
        }}
        style={{
          perspective: '2000px',
          transformStyle: 'preserve-3d',
          backfaceVisibility: 'hidden',
        }}
        onAnimationStart={() => setIsAnimating(true)}
        onAnimationComplete={() => setIsAnimating(false)}
      >
        {/* Page shadow */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            boxShadow: isAnimating
              ? 'inset 10px 0 30px rgba(0,0,0,0.3), inset -10px 0 30px rgba(0,0,0,0.1)'
              : 'inset 0 0 20px rgba(0,0,0,0.05)',
          }}
        />
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
