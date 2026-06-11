import { motion } from 'framer-motion'
import type { PageSticker } from '../../types/diary'

interface DraggableStickerProps {
  sticker: PageSticker
  onRemove?: () => void
}

export function DraggableSticker({ sticker, onRemove }: DraggableStickerProps) {
  return (
    <motion.div
      className="absolute cursor-pointer group"
      style={{
        left: `${sticker.position.x}%`,
        top: `${sticker.position.y}%`,
        transform: `rotate(${sticker.rotation}deg) scale(${sticker.scale})`,
        zIndex: sticker.zIndex,
      }}
      whileHover={{ scale: sticker.scale * 1.15 }}
      drag
      dragMomentum={false}
      onDragStart={(e: any) => {
        const ev = e as PointerEvent
        ev.stopPropagation()
      }}
    >
      <span className="text-2xl block pointer-events-none select-none">{sticker.emoji}</span>
      {onRemove && (
        <motion.button
          className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[8px] text-white opacity-0 group-hover:opacity-100 transition-opacity"
          onClick={e => { e.stopPropagation(); onRemove() }}
          whileHover={{ scale: 1.2 }}
        >
          ✕
        </motion.button>
      )}
    </motion.div>
  )
}
