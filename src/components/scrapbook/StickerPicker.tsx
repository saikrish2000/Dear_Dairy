import { motion } from 'framer-motion'
import { useState } from 'react'
import { STICKER_PACKS } from '../../types/keychain'

interface StickerPickerProps {
  onSelect: (emoji: string, pack: string) => void
}

export function StickerPicker({ onSelect }: StickerPickerProps) {
  const [activePack, setActivePack] = useState(STICKER_PACKS[0].id)

  const currentPack = STICKER_PACKS.find(p => p.id === activePack) || STICKER_PACKS[0]

  return (
    <div className="space-y-3">
      {/* Pack tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-thin">
        {STICKER_PACKS.map(pack => (
          <motion.button
            key={pack.id}
            onClick={() => setActivePack(pack.id)}
            className={`px-3 py-1.5 rounded-lg text-xs whitespace-nowrap transition-all ${
              activePack === pack.id
                ? 'bg-gold/20 text-gold'
                : 'bg-white/5 text-gray-400 hover:text-gray-200'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {pack.name}
          </motion.button>
        ))}
      </div>

      {/* Sticker grid */}
      <motion.div
        className="grid grid-cols-5 gap-2"
        key={activePack}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {currentPack.emojis.map((emoji, i) => (
          <motion.button
            key={`${emoji}-${i}`}
            onClick={() => onSelect(emoji, currentPack.id)}
            className="p-2 bg-white/5 border border-white/10 rounded-lg hover:border-gold/50 hover:bg-gold/10 transition-all text-xl"
            whileHover={{ scale: 1.2, rotate: Math.random() * 10 - 5 }}
            whileTap={{ scale: 0.9 }}
          >
            {emoji}
          </motion.button>
        ))}
      </motion.div>
    </div>
  )
}
