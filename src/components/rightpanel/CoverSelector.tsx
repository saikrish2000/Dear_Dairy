import { motion } from 'framer-motion'

interface CoverItem {
  id: string
  name: string
  class: string
  isSelected: boolean
}

interface CoverSelectorProps {
  covers: CoverItem[]
  selectedId: string
  onSelect: (id: string) => void
}

export function CoverSelector({ covers, selectedId, onSelect }: CoverSelectorProps) {
  return (
    <div>
      <p className="text-xs text-gray-500 uppercase tracking-widest mb-3 font-medium">Cover Background</p>
      <div className="grid grid-cols-2 gap-3">
        {covers.map(cover => (
          <motion.button
            key={cover.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(cover.id)}
            className={`p-3 rounded-[16px] border-2 transition-all ${
              cover.id === selectedId
                ? 'border-gold/50 shadow-lg shadow-gold/10'
                : 'border-white/[0.04] hover:border-white/[0.08]'
            }`}
          >
            <div
              className={`w-full aspect-[3/4] rounded-[12px] mb-2 ${cover.class} relative overflow-hidden`}
            >
              <div className="absolute inset-0 bg-black/20" />
            </div>
            <p className="text-xs text-gray-400 text-center truncate">{cover.name}</p>
          </motion.button>
        ))}
      </div>
    </div>
  )
}
