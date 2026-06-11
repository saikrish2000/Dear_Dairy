export interface KeychainPreset {
  id: string
  name: string
  emoji: string
  defaultAnimation: string
}

export const KEYCHAIN_PRESETS: KeychainPreset[] = [
  { id: 'heart', name: 'Heart', emoji: '❤️', defaultAnimation: 'pulse' },
  { id: 'star', name: 'Star', emoji: '⭐', defaultAnimation: 'sparkle' },
  { id: 'cat', name: 'Cat', emoji: '🐱', defaultAnimation: 'swing' },
  { id: 'panda', name: 'Panda', emoji: '🐼', defaultAnimation: 'bounce' },
  { id: 'flower', name: 'Flower', emoji: '🌸', defaultAnimation: 'swing' },
  { id: 'moon', name: 'Moon', emoji: '🌙', defaultAnimation: 'sparkle' },
  { id: 'teddy', name: 'Teddy Bear', emoji: '🧸', defaultAnimation: 'bounce' },
  { id: 'butterfly', name: 'Butterfly', emoji: '🦋', defaultAnimation: 'wiggle' },
  { id: 'lightning', name: 'Lightning', emoji: '⚡', defaultAnimation: 'pulse' },
  { id: 'gaming', name: 'Gaming', emoji: '🎮', defaultAnimation: 'wiggle' },
  { id: 'music', name: 'Music Note', emoji: '🎵', defaultAnimation: 'swing' },
  { id: 'crystal', name: 'Crystal', emoji: '💎', defaultAnimation: 'sparkle' },
  { id: 'key', name: 'Key', emoji: '🔑', defaultAnimation: 'swing' },
  { id: 'lock', name: 'Lock', emoji: '🔒', defaultAnimation: 'pulse' },
  { id: 'camera', name: 'Camera', emoji: '📷', defaultAnimation: 'bounce' },
]

export const STICKER_PACKS = [
  {
    id: 'travel',
    name: 'Travel',
    emojis: ['✈️', '🚂', '🚢', '🗺️', '🧳', '🌍', '🏔️', '🏖️', '🗼', '🏯'],
  },
  {
    id: 'study',
    name: 'Study',
    emojis: ['📚', '✏️', '📝', '🎓', '📖', '🔬', '🧪', '📐', '💡', '📊'],
  },
  {
    id: 'love',
    name: 'Love',
    emojis: ['❤️', '💕', '💗', '💖', '💝', '💘', '💑', '🥰', '😘', '💋'],
  },
  {
    id: 'productivity',
    name: 'Productivity',
    emojis: ['✅', '⭐', '🎯', '💪', '🔥', '📈', '🏆', '👑', '💎', '🚀'],
  },
  {
    id: 'nature',
    name: 'Nature',
    emojis: ['🌿', '🌺', '🌸', '🌻', '🍀', '🌲', '🍄', '🦋', '🐞', '🌈'],
  },
  {
    id: 'gaming',
    name: 'Gaming',
    emojis: ['🎮', '🕹️', '👾', '🎲', '♟️', '🏅', '💻', '📱', '⚡', '🔥'],
  },
  {
    id: 'cute',
    name: 'Cute',
    emojis: ['🐱', '🐶', '🐰', '🐼', '🦊', '🐸', '🐥', '🦄', '🐾', '🌸'],
  },
  {
    id: 'seasonal',
    name: 'Seasonal',
    emojis: ['🎄', '🎃', '🕯️', '❄️', '☀️', '🍁', '🌸', '🌊', '🍂', '🌺'],
  },
  {
    id: 'motivation',
    name: 'Motivation',
    emojis: ['💪', '🔥', '⭐', '🏆', '🎯', '🚀', '💎', '👑', '💯', '✨'],
  },
]

export const COVER_BACKGROUNDS = [
  { id: 'leather-red', name: 'Red Leather', class: 'bg-red-900', pattern: 'leather' },
  { id: 'leather-brown', name: 'Brown Leather', class: 'bg-amber-900', pattern: 'leather' },
  { id: 'leather-black', name: 'Black Leather', class: 'bg-gray-950', pattern: 'leather' },
  { id: 'leather-vintage', name: 'Vintage Leather', class: 'bg-yellow-900', pattern: 'leather' },
  { id: 'velvet-blue', name: 'Blue Velvet', class: 'bg-blue-900', pattern: 'velvet' },
  { id: 'velvet-purple', name: 'Purple Velvet', class: 'bg-purple-900', pattern: 'velvet' },
  { id: 'wood', name: 'Wood', class: 'bg-amber-800', pattern: 'wood' },
  { id: 'fabric', name: 'Fabric', class: 'bg-rose-800', pattern: 'fabric' },
  { id: 'nature-green', name: 'Nature', class: 'bg-emerald-800', pattern: 'nature' },
  { id: 'fantasy', name: 'Fantasy', class: 'bg-indigo-900', pattern: 'fantasy' },
  { id: 'minimal', name: 'Minimal', class: 'bg-gray-100 text-gray-900', pattern: 'minimal' },
  { id: 'modern', name: 'Modern', class: 'bg-slate-800', pattern: 'modern' },
  { id: 'anime', name: 'Anime', class: 'bg-pink-800', pattern: 'anime' },
  { id: 'ocean', name: 'Ocean', class: 'bg-cyan-800', pattern: 'ocean' },
  { id: 'sunset', name: 'Sunset', class: 'bg-gradient-to-br from-orange-600 to-purple-800', pattern: 'gradient' },
  { id: 'galaxy', name: 'Galaxy', class: 'bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-900', pattern: 'gradient' },
]

export const DIARY_TEMPLATES = [
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean and simple',
    cover: { background: 'minimal', titleFont: 'serif', titleColor: '#111827' },
  },
  {
    id: 'cute',
    name: 'Cute',
    description: 'Pink with flowers',
    cover: { background: 'anime', titleFont: 'cursive', titleColor: '#fce7f3' },
  },
  {
    id: 'professional',
    name: 'Professional',
    description: 'Brown leather, gold title',
    cover: { background: 'leather-brown', titleFont: 'serif', titleColor: '#fbbf24' },
  },
  {
    id: 'fantasy',
    name: 'Fantasy',
    description: 'Moon, stars, magic',
    cover: { background: 'fantasy', titleFont: 'fantasy', titleColor: '#c4b5fd' },
  },
  {
    id: 'nature',
    name: 'Nature',
    description: 'Forest colors',
    cover: { background: 'nature-green', titleFont: 'sans', titleColor: '#d1fae5' },
  },
  {
    id: 'gaming',
    name: 'Gaming',
    description: 'Neon RGB style',
    cover: { background: 'modern', titleFont: 'mono', titleColor: '#22d3ee' },
  },
  {
    id: 'travel',
    name: 'Travel',
    description: 'Maps and compass',
    cover: { background: 'ocean', titleFont: 'sans', titleColor: '#fef3c7' },
  },
]
