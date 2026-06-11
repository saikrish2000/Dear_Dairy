import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface StickerCategory {
  id: string
  name: string
  stickers: { id: string; svg: string; label: string }[]
}

const STICKER_CATEGORIES: StickerCategory[] = [
  {
    id: 'cute',
    name: 'Cute',
    stickers: [
      { id: 'cat', svg: '🐱', label: 'Cat' },
      { id: 'dog', svg: '🐶', label: 'Dog' },
      { id: 'panda', svg: '🐼', label: 'Panda' },
      { id: 'bear', svg: '🧸', label: 'Bear' },
      { id: 'bunny', svg: '🐰', label: 'Bunny' },
      { id: 'fox', svg: '🦊', label: 'Fox' },
    ],
  },
  {
    id: 'nature',
    name: 'Nature',
    stickers: [
      { id: 'flower', svg: '🌸', label: 'Flower' },
      { id: 'leaf', svg: '🍀', label: 'Leaf' },
      { id: 'tree', svg: '🌲', label: 'Tree' },
      { id: 'butterfly', svg: '🦋', label: 'Butterfly' },
      { id: 'bird', svg: '🐦', label: 'Bird' },
      { id: 'rainbow', svg: '🌈', label: 'Rainbow' },
    ],
  },
  {
    id: 'fantasy',
    name: 'Fantasy',
    stickers: [
      { id: 'moon', svg: '🌙', label: 'Moon' },
      { id: 'star', svg: '⭐', label: 'Star' },
      { id: 'crystal', svg: '💎', label: 'Crystal' },
      { id: 'wand', svg: '🪄', label: 'Wand' },
      { id: 'sparkles', svg: '✨', label: 'Sparkles' },
      { id: 'unicorn', svg: '🦄', label: 'Unicorn' },
    ],
  },
  {
    id: 'travel',
    name: 'Travel',
    stickers: [
      { id: 'map', svg: '🗺️', label: 'Map' },
      { id: 'compass', svg: '🧭', label: 'Compass' },
      { id: 'ticket', svg: '🎟️', label: 'Ticket' },
      { id: 'plane', svg: '✈️', label: 'Plane' },
      { id: 'passport', svg: '🛂', label: 'Passport' },
      { id: 'camera', svg: '📷', label: 'Camera' },
    ],
  },
  {
    id: 'productivity',
    name: 'Productivity',
    stickers: [
      { id: 'check', svg: '✅', label: 'Done' },
      { id: 'goal', svg: '🎯', label: 'Goal' },
      { id: 'study', svg: '📚', label: 'Study' },
      { id: 'work', svg: '💼', label: 'Work' },
      { id: 'idea', svg: '💡', label: 'Idea' },
      { id: 'rocket', svg: '🚀', label: 'Rocket' },
    ],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    stickers: [
      { id: 'controller', svg: '🎮', label: 'Controller' },
      { id: 'dice', svg: '🎲', label: 'Dice' },
      { id: 'sword', svg: '⚔️', label: 'Sword' },
      { id: 'shield', svg: '🛡️', label: 'Shield' },
      { id: 'crown', svg: '👑', label: 'Crown' },
      { id: 'treasure', svg: '💎', label: 'Treasure' },
    ],
  },
]

interface StickerPanelProps {
  onSelectSticker: (sticker: { id: string; svg: string }) => void
}

export function StickerPanel({ onSelectSticker }: StickerPanelProps) {
  const [activeCategory, setActiveCategory] = useState(STICKER_CATEGORIES[0].id)
  const [searchQuery, setSearchQuery] = useState('')

  const currentCategory = STICKER_CATEGORIES.find(c => c.id === activeCategory) || STICKER_CATEGORIES[0]
  const filteredStickers = currentCategory.stickers.filter(s =>
    s.label.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="rounded-3xl border border-white/10 bg-[#111122] shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-white/5">
        <h3 className="font-heading text-gold font-bold text-lg">Stickers</h3>
        <div className="relative mt-2">
          <input
            type="text"
            placeholder="Search stickers..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full px-3 py-1.5 bg-white/[0.03] border border-white/[0.06] rounded-xl text-xs text-white placeholder-gray-600 focus:outline-none focus:border-purple-500/40 transition-all"
          />
        </div>
      </div>

      {/* Category tabs */}
      <div className="flex gap-1 p-3 border-b border-white/5 overflow-x-auto scrollbar-thin">
        {STICKER_CATEGORIES.map(cat => (
          <motion.button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`relative px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              activeCategory === cat.id
                ? 'bg-purple-500/15 text-purple-300 border border-purple-500/30'
                : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {cat.name}
          </motion.button>
        ))}
      </div>

      {/* Sticker grid */}
      <div className="p-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-4 gap-3"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
          >
            {filteredStickers.map((sticker) => (
              <motion.button
                key={sticker.id}
                onClick={() => onSelectSticker({ id: sticker.id, svg: sticker.svg })}
                className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-purple-500/10 border border-transparent hover:border-purple-500/20 transition-all"
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                title={sticker.label}
              >
                <span className="text-2xl">{sticker.svg}</span>
                <span className="text-[9px] text-gray-600 truncate w-full text-center">{sticker.label}</span>
              </motion.button>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
