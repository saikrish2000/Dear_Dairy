import { motion } from 'framer-motion'

interface KeychainItem {
  id: string
  emoji: string
  name: string
  unlocked: boolean
}

interface KeychainSelectorProps {
  keychains: KeychainItem[]
}

export function KeychainSelector({ keychains }: KeychainSelectorProps) {
  const unlocked = keychains.filter(k => k.unlocked)
  const locked = keychains.filter(k => !k.unlocked)

  return (
    <div>
      <p className="text-xs text-gray-500 uppercase tracking-widest mb-3 font-medium">Available</p>
      <div className="grid grid-cols-4 gap-3 mb-6">
        {unlocked.map(keychain => (
          <motion.button
            key={keychain.id}
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.9 }}
            className="text-center p-2 bg-white/[0.03] rounded-[12px] border border-white/[0.04] hover:border-gold/20 hover:bg-gold/5 transition-all"
          >
            <div className="text-2xl mb-1">{keychain.emoji}</div>
            <p className="text-[10px] text-gray-500 truncate">{keychain.name}</p>
          </motion.button>
        ))}
      </div>

      {locked.length > 0 && (
        <div>
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-3 font-medium">Locked</p>
          <div className="grid grid-cols-4 gap-3 opacity-50">
            {locked.map(keychain => (
              <div key={keychain.id} className="text-center p-2">
                <div className="text-2xl mb-1">🔒</div>
                <p className="text-[10px] text-gray-600 truncate">{keychain.name}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
