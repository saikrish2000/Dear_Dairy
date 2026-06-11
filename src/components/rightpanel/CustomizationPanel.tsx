import { useEffect, useState } from 'react'
import { CoverSelector } from './CoverSelector'
import { KeychainSelector } from './KeychainSelector'
import { useDiaryStore } from '../../store/diaryStore'
import { COVER_BACKGROUNDS } from '../../types/keychain'

interface CustomizationPanelProps {
  activeTab: 'covers' | 'keychains' | 'decorations'
  diaryId?: string
}

export function CustomizationPanel({ activeTab, diaryId }: CustomizationPanelProps) {
  const { diaries } = useDiaryStore()
  const [selectedBg, setSelectedBg] = useState('leather-brown')

  useEffect(() => {
    if (diaryId) {
      const diary = diaries.find(d => d.id === diaryId)
      if (diary) {
        setSelectedBg(diary.cover.background)
      }
    }
  }, [diaryId, diaries])

  const covers = COVER_BACKGROUNDS.map(bg => ({
    id: bg.id,
    name: bg.name,
    class: bg.class,
    isSelected: bg.id === selectedBg,
  }))

  const keychains = [
    { id: 'heart', emoji: '❤️', name: 'Heart', unlocked: true },
    { id: 'star', emoji: '⭐', name: 'Star', unlocked: true },
    { id: 'crown', emoji: '👑', name: 'Crown', unlocked: false },
    { id: 'butterfly', emoji: '🦋', name: 'Butterfly', unlocked: false },
    { id: 'moon', emoji: '🌙', name: 'Moon', unlocked: true },
    { id: 'diamond', emoji: '💎', name: 'Diamond', unlocked: false },
    { id: 'key', emoji: '🗝️', name: 'Key', unlocked: true },
    { id: 'sparkle', emoji: '✨', name: 'Sparkle', unlocked: false },
  ]

  return (
    <div className="space-y-4">
      {activeTab === 'covers' && (
        <CoverSelector covers={covers} selectedId={selectedBg} onSelect={setSelectedBg} />
      )}
      {activeTab === 'keychains' && (
        <KeychainSelector keychains={keychains} />
      )}
      {activeTab === 'decorations' && (
        <div className="text-center text-gray-600 py-12">
          <div className="text-3xl mb-3">🎨</div>
          <p className="text-sm">Decorations coming soon</p>
        </div>
      )}
    </div>
  )
}
