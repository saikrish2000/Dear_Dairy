import { motion } from 'framer-motion'
import { useState } from 'react'

interface TagInputProps {
  tags: string[]
  onTagsChange: (tags: string[]) => void
}

export function TagInput({ tags, onTagsChange }: TagInputProps) {
  const [input, setInput] = useState('')

  const addTag = () => {
    const tag = input.trim().toLowerCase().replace(/[^a-z0-9]/g, '')
    if (tag && !tags.includes(tag)) {
      onTagsChange([...tags, tag])
    }
    setInput('')
  }

  const removeTag = (tag: string) => {
    onTagsChange(tags.filter(t => t !== tag))
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag, i) => (
          <motion.span
            key={tag}
            className="flex items-center gap-1 px-2.5 py-1 bg-white/10 rounded-lg text-xs text-gray-300"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.03 }}
          >
            #{tag}
            <button
              onClick={() => removeTag(tag)}
              className="text-gray-500 hover:text-red-400 ml-0.5"
            >
              ✕
            </button>
          </motion.span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addTag() } }}
          placeholder="Add tag..."
          className="flex-1 px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-white text-xs placeholder-gray-600 focus:outline-none focus:border-gold/50"
        />
        {input.trim() && (
          <motion.button
            onClick={addTag}
            className="px-3 py-1.5 bg-gold/20 text-gold rounded-lg text-xs"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            +
          </motion.button>
        )}
      </div>
    </div>
  )
}
