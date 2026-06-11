import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useParams } from 'react-router-dom'
import { useState, useEffect, useRef, useCallback } from 'react'
import { Button } from '../components/ui/button'
import { MoodSelector } from '../components/editor/MoodSelector'
import { TagInput } from '../components/editor/TagInput'
import { TimeCapsuleForm } from '../components/editor/TimeCapsuleForm'
import { StickerPicker } from '../components/scrapbook/StickerPicker'
import { DraggableSticker } from '../components/scrapbook/DraggableSticker'
import { Tooltip, TooltipTrigger, TooltipContent } from '../components/ui/tooltip'
import { BottomToolbar } from '../components/ui/BottomToolbar'
import { toast } from 'sonner'
import { useDiaryStore } from '../store/diaryStore'
import { useAutoSave } from '../hooks/useAutoSave'
import type { DiaryEntry, PageSticker } from '../types/diary'

export default function DiaryEditor() {
  const navigate = useNavigate()
  const { id, entryId } = useParams()
  const { loadDiaries, createEntry, updateEntry, loadEntry, currentEntry } = useDiaryStore()
  const editorRef = useRef<HTMLDivElement>(null)
  const imageInputRef = useRef<HTMLInputElement>(null)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [moodState, setMoodState] = useState<string | null>(null)
  const [tags, setTags] = useState<string[]>([])
  const [stickers, setStickers] = useState<PageSticker[]>([])
  const [showStickers, setShowStickers] = useState(false)
  const [showTimeCapsule, setShowTimeCapsule] = useState(false)
  const [timeCapsule, setTimeCapsule] = useState<{ unlockDate: number; locked: boolean } | undefined>()
  const [saved, setSaved] = useState(true)

  const isEditing = !!entryId

  useEffect(() => {
    loadDiaries()
    if (entryId) loadEntry(entryId)
  }, [entryId, loadDiaries, loadEntry])

  useEffect(() => {
    if (currentEntry && entryId) {
      setTitle(currentEntry.title)
      setContent(currentEntry.content)
      setMoodState(currentEntry.mood)
      setTags(currentEntry.tags)
      setStickers(currentEntry.stickers)
      setTimeCapsule(currentEntry.timeCapsule)
      if (editorRef.current) {
        editorRef.current.innerHTML = currentEntry.content
      }
    }
  }, [currentEntry, entryId])

  const handleSave = useCallback(async () => {
    if (!id) return
    const entry: DiaryEntry = {
      id: entryId || crypto.randomUUID(),
      diaryId: id,
      title,
      content,
      createdAt: currentEntry?.createdAt || Date.now(),
      updatedAt: Date.now(),
      mood: moodState,
      tags,
      stickers,
      timeCapsule,
      deleted: false,
    }
    if (isEditing) {
      await updateEntry(entry)
    } else {
      await createEntry(entry)
    }
    setSaved(true)
    toast.success(isEditing ? 'Entry saved to your journal' : 'New page written')
  }, [id, entryId, title, content, moodState, tags, stickers, timeCapsule, currentEntry, isEditing, createEntry, updateEntry])

  useAutoSave({ title, content, mood: moodState, tags, stickers, timeCapsule }, handleSave, 2000)

  useEffect(() => {
    setSaved(false)
  }, [title, content, moodState, tags, stickers, timeCapsule])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (!file.type.startsWith('image/')) return
    if (file.size > 10 * 1024 * 1024) return
    const reader = new FileReader()
    reader.onload = () => {
      const img = `<img src="${reader.result}" alt="${file.name}" style="max-width:100%;height:auto;border-radius:16px;margin:20px 0;display:block" />`
      if (editorRef.current) {
        const sel = window.getSelection()
        if (sel?.rangeCount) {
          const range = sel.getRangeAt(0)
          range.deleteContents()
          const div = document.createElement('div')
          div.innerHTML = img
          range.insertNode(div.firstChild!)
          setContent(editorRef.current.innerHTML)
        } else {
          document.execCommand('insertHTML', false, img)
          setContent(editorRef.current!.innerHTML)
        }
        editorRef.current.focus()
      }
    }
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  const handleStickerAdd = (emoji: string, pack: string) => {
    setStickers(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        pack,
        emoji,
        position: { x: 20 + Math.random() * 60, y: 20 + Math.random() * 50 },
        rotation: Math.random() * 20 - 10,
        scale: 0.8 + Math.random() * 0.5,
        zIndex: prev.length + 1,
      },
    ])
  }

  const handleStickerRemove = (id: string) => {
    setStickers(prev => prev.filter(s => s.id !== id))
  }

  return (
    <div className="min-h-screen bg-midnight flex flex-col">
      {/* Top bar */}
      <div className="border-b border-white/[0.04] px-4 md:px-6 py-3 flex items-center justify-between bg-midnight/95 backdrop-blur-2xl sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <motion.button
            className="text-gray-500 hover:text-gray-300 transition-colors"
            onClick={() => navigate(`/diary/${id}`)}
            whileHover={{ x: -3 }}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </motion.button>
          <div className="flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${saved ? 'bg-green-500/70' : 'bg-gold/70'}`} />
            <span className="text-[11px] text-gray-600">{saved ? 'Saved' : 'Saving...'}</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger>
              <Button variant="ghost" size="icon-sm" onClick={() => setShowStickers(!showStickers)}>
                🧸
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="text-xs">Stickers</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger>
              <Button variant="ghost" size="icon-sm" onClick={() => setShowTimeCapsule(!showTimeCapsule)}>
                🔒
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" className="text-xs">Time Capsule</TooltipContent>
          </Tooltip>
          <div className="ml-2">
            <Button variant="primary" size="sm" onClick={handleSave}>
              ✦ Save
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Editor area */}
        <div className="flex-1 max-w-3xl mx-auto w-full p-4 md:p-8">
          {/* Mood */}
          <motion.div
            className="mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <MoodSelector selected={moodState} onSelect={setMoodState} />
          </motion.div>

          {/* Time capsule */}
          <AnimatePresence>
            {showTimeCapsule && (
              <div className="mb-4">
                <TimeCapsuleForm
                  onSchedule={(date) => {
                    setTimeCapsule({ unlockDate: date, locked: true })
                    setShowTimeCapsule(false)
                  }}
                  onCancel={() => setShowTimeCapsule(false)}
                  scheduledDate={timeCapsule?.unlockDate}
                />
              </div>
            )}
          </AnimatePresence>

          {timeCapsule && timeCapsule.locked && (
            <div className="mb-4 px-4 py-3 bg-purple/5 border border-purple/10 rounded-[16px] flex items-center justify-between">
              <span className="text-xs text-purple-light">🔒 Sealed until {new Date(timeCapsule.unlockDate).toLocaleDateString()}</span>
              <button
                onClick={() => setTimeCapsule(undefined)}
                className="text-xs text-gray-600 hover:text-red-400 transition-colors"
              >
                Remove
              </button>
            </div>
          )}

          {/* Tags */}
          <div className="mb-4">
            <TagInput tags={tags} onTagsChange={setTags} />
          </div>

          {/* Title */}
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Entry Title..."
            dir="ltr"
            className="font-heading text-3xl md:text-4xl font-bold text-gold bg-transparent border-none outline-none placeholder-gray-800 mb-4 w-full"
          />

          {/* Stickers on page */}
          <div className="relative mb-4" style={{ minHeight: stickers.length > 0 ? '80px' : '0' }}>
            {stickers.map(sticker => (
              <DraggableSticker
                key={sticker.id}
                sticker={sticker}
                onRemove={() => handleStickerRemove(sticker.id)}
              />
            ))}
          </div>

          {/* Sticker picker */}
          <AnimatePresence>
            {showStickers && (
              <motion.div
                className="mb-4 bg-white/[0.03] border border-white/[0.06] rounded-[16px] p-4"
                initial={{ opacity: 0, y: -10, height: 0 }}
                animate={{ opacity: 1, y: 0, height: 'auto' }}
                exit={{ opacity: 0, y: -10, height: 0 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm text-gray-300 font-medium">Stickers</h3>
                  <button onClick={() => setShowStickers(false)} className="text-gray-600 hover:text-gray-300 text-xs">✕</button>
                </div>
                <StickerPicker onSelect={handleStickerAdd} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Formatting toolbar */}
          <BottomToolbar className="mb-4" />

          {/* Hidden image input */}
          <input
            ref={imageInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
          />

          {/* Rich text editor — journal paper */}
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            dir="ltr"
            className="font-journal text-[18px] md:text-[20px] text-gray-800 leading-[1.9] focus:outline-none min-h-[400px] px-6 py-6 rounded-[16px] bg-paper paper-texture
              [&_h1]:font-heading [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-gray-900 [&_h1]:mb-4
              [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-gray-800 [&_h2]:mb-3
              [&_blockquote]:border-l-2 [&_blockquote]:border-purple/30 [&_blockquote]:pl-4 [&_blockquote]:text-gray-600 [&_blockquote]:italic [&_blockquote]:my-4 [&_blockquote]:font-sans [&_blockquote]:text-sm
              [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6
              [&_li]:mb-1.5 [&_hr]:border-gray-200 [&_hr]:my-8"
            onInput={() => {
              if (editorRef.current) {
                setContent(editorRef.current.innerHTML)
              }
            }}
          />
        </div>
      </div>
    </div>
  )
}
