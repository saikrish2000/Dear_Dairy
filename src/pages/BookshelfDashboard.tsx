import { useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bookshelf } from '../components/bookshelf/Bookshelf'
import { SpeedDial } from '../components/layout/SpeedDial'
import { FileText, BookOpen, Mic, Image, Clock } from 'lucide-react'
import { useDiaryStore } from '../store/diaryStore'

export default function BookshelfDashboard() {
  const navigate = useNavigate()
  const { diaries, loadDiaries, setCurrentDiary } = useDiaryStore()

  useEffect(() => {
    loadDiaries()
  }, [loadDiaries])

  const handleSelectDiary = useCallback((diary: any) => {
    setCurrentDiary(diary)
    navigate(`/diary/${diary.id}`)
  }, [navigate, setCurrentDiary])

  const handleCreateDiary = useCallback(() => {
    navigate('/diary/new')
  }, [navigate])

  const handleSearch = useCallback((query: string) => {
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`)
    }
  }, [navigate])

  const speedDialActions = [
    { icon: FileText, label: 'New Entry', onClick: () => navigate('/diary/new') },
    { icon: BookOpen, label: 'New Page', onClick: () => {} },
    { icon: Mic, label: 'Voice Note', onClick: () => {} },
    { icon: Image, label: 'Upload Image', onClick: () => {} },
    { icon: Clock, label: 'Time Capsule', onClick: () => {} },
  ]

  return (
    <>
      <Bookshelf
        diaries={diaries}
        onSelectDiary={handleSelectDiary}
        onCreateDiary={handleCreateDiary}
        onSearch={handleSearch}
      />
      <SpeedDial actions={speedDialActions} />
    </>
  )
}
