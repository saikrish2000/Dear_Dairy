import { motion } from 'framer-motion'
import type { Diary } from '../../types/diary'
import { COVER_BACKGROUNDS } from '../../types/keychain'
import { useState } from 'react'

interface BookProps {
  diary: Diary
  onClick: () => void
  index: number
}

const LEATHER_TEXTURES: Record<string, string> = {
  'leather-red': 'from-red-950 to-red-900',
  'leather-brown': 'from-amber-950 to-amber-900',
  'leather-black': 'from-gray-950 to-gray-900',
  'leather-vintage': 'from-yellow-950 to-yellow-900',
  'velvet-blue': 'from-blue-950 to-blue-900',
  'velvet-purple': 'from-purple-950 to-purple-900',
  'wood': 'from-amber-950 to-amber-900',
  'fabric': 'from-rose-950 to-rose-900',
  'nature-green': 'from-emerald-950 to-emerald-900',
  'fantasy': 'from-indigo-950 to-indigo-900',
  'minimal': 'from-gray-200 to-gray-100',
  'modern': 'from-slate-900 to-slate-800',
  'anime': 'from-pink-950 to-pink-900',
  'ocean': 'from-cyan-950 to-cyan-900',
  'sunset': 'from-orange-700 to-purple-900',
  'galaxy': 'from-indigo-950 via-purple-950 to-blue-950',
}

const FONT_STYLES: Record<string, string> = {
  serif: 'font-serif',
  sans: 'font-sans',
  mono: 'font-mono',
  cursive: 'font-["Cedarville_Cursive",cursive]',
  fantasy: 'font-["Cinzel",serif]',
}

export function Book({ diary, onClick, index }: BookProps) {
  const [hovered, setHovered] = useState(false)
  const cover = COVER_BACKGROUNDS.find(b => b.id === diary.cover.background) || COVER_BACKGROUNDS[0]
  const leatherColor = LEATHER_TEXTURES[diary.cover.background] || LEATHER_TEXTURES['leather-brown']

  return (
    <motion.div
      className="relative group cursor-pointer shrink-0"
      style={{ width: 180, height: 260 }}
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, type: 'spring', damping: 20 }}
    >
      {/* Book shadow */}
      <motion.div
        className="absolute -bottom-2 left-2 right-2 h-4 bg-black/40 blur-xl rounded-full"
        animate={hovered ? { scaleX: 1.1, y: 2, opacity: 0.6 } : { scaleX: 1, y: 0, opacity: 0.4 }}
      />

      {/* Book body */}
      <motion.div
        className="relative w-full h-full flex"
        animate={hovered ? { y: -8, rotateX: 4 } : { y: 0, rotateX: 0 }}
        transition={{ type: 'spring', damping: 15 }}
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Spine */}
        <div className={`w-4 bg-gradient-to-r ${leatherColor} rounded-l-lg flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='30' height='30' viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Cpath d='M15 0v30M0 15h30'/%3E%3C/g%3E%3C/svg%3E")`,
          }} />
          <div className="writing-vertical text-[9px] text-gold/70 font-medium tracking-widest truncate max-h-28 px-0.5">
            {diary.title}
          </div>
        </div>

        {/* Cover face */}
        <motion.div
          className={`relative flex-1 ${cover.class} rounded-r-lg overflow-hidden`}
          animate={{
            boxShadow: hovered
              ? '0 20px 40px rgba(0,0,0,0.5), 0 0 0 1px rgba(244,193,109,0.2)'
              : '0 4px 12px rgba(0,0,0,0.3)',
          }}
        >
          {/* Leather texture overlay */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.15'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />

          {/* Gold decorative corner borders */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-gold/30 rounded-tl-md" />
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-gold/30 rounded-tr-md" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-gold/30 rounded-bl-md" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-gold/30 rounded-br-md" />

          {/* Inner decorative border */}
          <div className="absolute inset-3 border border-gold/10 rounded-md" />

          {/* Favorite badge */}
          {diary.favorite && (
            <motion.div
              className="absolute top-4 right-4 text-sm z-20"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              ⭐
            </motion.div>
          )}

          {/* Decorations */}
          <div className="relative z-10 flex flex-wrap gap-1 mt-4 px-4">
            {diary.cover.decorations.slice(0, 3).map((dec) => (
              <span key={dec.id} className="text-base">{dec.content}</span>
            ))}
          </div>

          {/* Gold embossed title */}
          <div className="relative z-10 px-4 mt-auto mb-8">
            <h3
              className={`text-lg font-bold leading-tight text-center ${FONT_STYLES[diary.cover.titleFont] || 'font-serif'}`}
              style={{
                color: '#F4C16D',
                fontSize: `${Math.min(diary.cover.titleSize, 20)}px`,
                fontWeight: diary.cover.titleWeight,
                textShadow: '0 0 8px rgba(244,193,109,0.3), 0 2px 4px rgba(0,0,0,0.5)',
              }}
            >
              {diary.title}
            </h3>
          </div>

          {/* Keychain */}
          {diary.cover.keychains.length > 0 && (
            <motion.div
              className="absolute -right-3 top-1/2 -translate-y-1/2 z-30 text-xl"
              animate={hovered ? { rotate: [0, -15, 15, -10, 0], y: [0, -2, 2, 0] } : {}}
              transition={{ duration: 2, repeat: hovered ? Infinity : 0, ease: 'easeInOut' }}
              style={{ transformOrigin: 'top center' }}
            >
              {diary.cover.keychains[0].emoji}
            </motion.div>
          )}

          {/* Entry count */}
          <div className="absolute bottom-3 left-0 right-0 text-center text-[10px] text-gold/50 z-10 font-medium tracking-wider">
            {diary.entryCount} {diary.entryCount === 1 ? 'entry' : 'entries'}
          </div>

          {/* Spine shadow */}
          <div className="absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-r from-black/40 to-transparent pointer-events-none" />

          {/* Hover glow */}
          <motion.div
            className="absolute inset-0 rounded-r-lg pointer-events-none"
            animate={hovered ? { opacity: 1 } : { opacity: 0 }}
            style={{
              background: 'linear-gradient(135deg, rgba(244,193,109,0.1) 0%, transparent 50%, rgba(244,193,109,0.05) 100%)',
            }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
