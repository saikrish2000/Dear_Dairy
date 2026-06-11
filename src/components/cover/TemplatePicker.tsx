import { motion } from 'framer-motion'
import { DIARY_TEMPLATES, COVER_BACKGROUNDS } from '../../types/keychain'

interface TemplatePickerProps {
  selected: string
  onSelect: (id: string) => void
}

export function TemplatePicker({ selected, onSelect }: TemplatePickerProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
      {DIARY_TEMPLATES.map((t, i) => {
        const bg = COVER_BACKGROUNDS.find(b => b.id === t.cover.background)
        return (
          <motion.button
            key={t.id}
            onClick={() => onSelect(t.id)}
            className={`relative p-4 rounded-xl border text-left transition-all ${
              selected === t.id
                ? 'border-gold bg-gold/10 shadow-lg shadow-gold/10'
                : 'border-white/10 bg-white/5 hover:border-white/20'
            }`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className={`h-16 rounded-lg mb-3 ${bg?.class || 'bg-gray-900'} relative overflow-hidden`}>
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-1 left-2 text-[10px] text-white/80 font-medium drop-shadow-md">
                {t.name}
              </div>
            </div>
            <h3 className="text-white font-medium text-xs mb-0.5">{t.name}</h3>
            <p className="text-gray-500 text-[10px]">{t.description}</p>
          </motion.button>
        )
      })}
    </div>
  )
}
