import { motion } from 'framer-motion'
import { KEYCHAIN_PRESETS } from '../../types/keychain'

interface KeychainSelectorProps {
  onSelect: (keychain: typeof KEYCHAIN_PRESETS[0]) => void
}

export function KeychainSelector({ onSelect }: KeychainSelectorProps) {
  return (
    <div className="grid grid-cols-5 gap-2">
      {KEYCHAIN_PRESETS.map((kc, i) => (
        <motion.button
          key={kc.id}
          onClick={() => onSelect(kc)}
          className="p-2 bg-white/5 border border-white/10 rounded-xl hover:border-gold/50 hover:bg-gold/10 transition-all text-center group"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.03 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <div className="text-xl mb-1">{kc.emoji}</div>
          <div className="text-[9px] text-gray-500 group-hover:text-gray-300 truncate">{kc.name}</div>
        </motion.button>
      ))}
    </div>
  )
}
