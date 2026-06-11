import { motion } from 'framer-motion'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../components/ui/button'
import { DIARY_TEMPLATES, COVER_BACKGROUNDS } from '../types/keychain'
import { useDiaryStore } from '../store/diaryStore'
import type { Diary, DiaryCover } from '../types/diary'

const steps = ['Template', 'Details', 'Cover', 'Review']

export default function CreateDiary() {
  const navigate = useNavigate()
  const { createDiary } = useDiaryStore()
  const [step, setStep] = useState(0)
  const [selectedTemplate, setSelectedTemplate] = useState(DIARY_TEMPLATES[0])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [selectedBg, setSelectedBg] = useState(COVER_BACKGROUNDS[0])

  const handleCreate = async () => {
    const cover: DiaryCover = {
      background: selectedBg.id,
      title: title || 'My Diary',
      titleFont: selectedTemplate.cover.titleFont,
      titleSize: 24,
      titleWeight: 700,
      titleColor: selectedTemplate.cover.titleColor,
      titlePosition: { x: 50, y: 50 },
      decorations: [],
      keychains: [],
    }
    const diary: Diary = {
      id: crypto.randomUUID(),
      title: title || 'My Diary',
      description,
      cover,
      theme: selectedTemplate.id,
      paperStyle: 'lined',
      createdAt: Date.now(),
      updatedAt: Date.now(),
      encrypted: true,
      favorite: false,
      lastOpened: Date.now(),
      entryCount: 0,
    }
    await createDiary(diary)
    navigate(`/diary/${diary.id}`)
  }

  return (
    <div className="min-h-screen animated-gradient p-6 md:p-10">
      <div className="max-w-3xl mx-auto">
        <motion.button
          className="text-gray-500 hover:text-gray-300 transition-colors mb-6 flex items-center gap-2"
          onClick={() => navigate('/bookshelf')}
          whileHover={{ x: -3 }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </motion.button>

        <motion.h1
          className="font-display text-4xl md:text-5xl font-bold text-gold mb-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Create New Diary
        </motion.h1>

        {/* Steps indicator */}
        <div className="flex items-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all ${
                i <= step ? 'bg-gold text-midnight' : 'bg-white/[0.03] text-gray-600'
              }`}>
                {i + 1}
              </div>
              <span className={`text-sm ${i <= step ? 'text-gold' : 'text-gray-700'}`}>{s}</span>
              {i < steps.length - 1 && <div className={`w-8 h-px ${i < step ? 'bg-gold/50' : 'bg-white/[0.04]'}`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Template */}
        {step === 0 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="font-heading text-xl font-semibold text-gray-200 mb-4">Choose a Template</h2>
            <p className="text-gray-500 mb-6">Start with a pre-designed template or customize later</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {DIARY_TEMPLATES.map(t => (
                <motion.button
                  key={t.id}
                  onClick={() => setSelectedTemplate(t)}
                  className={`p-4 rounded-[16px] border text-left transition-all ${
                    selectedTemplate.id === t.id
                      ? 'border-gold/40 bg-gold/5 shadow-lg shadow-gold/5'
                      : 'border-white/[0.04] bg-white/[0.02] hover:bg-white/[0.03]'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="text-2xl mb-2">
                    {t.id === 'minimal' ? '⬛' : t.id === 'cute' ? '🌸' : t.id === 'professional' ? '📕' :
                     t.id === 'fantasy' ? '🌙' : t.id === 'nature' ? '🌿' : t.id === 'gaming' ? '🎮' : '🗺️'}
                  </div>
                  <h3 className="text-gray-200 font-medium text-sm">{t.name}</h3>
                  <p className="text-gray-600 text-xs mt-1">{t.description}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2: Details */}
        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="font-heading text-xl font-semibold text-gray-200 mb-4">Diary Details</h2>
            <p className="text-gray-500 mb-6">Give your diary a name and description</p>
            <div className="space-y-4">
              <div>
                <label className="text-sm text-gray-500 mb-1 block">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="My Secret Diary"
                  className="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-[14px] text-white placeholder-gray-700 focus:outline-none focus:border-purple/40 focus:ring-2 focus:ring-purple/15 transition-all"
                />
              </div>
              <div>
                <label className="text-sm text-gray-500 mb-1 block">Description (optional)</label>
                <textarea
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="A short note about this diary..."
                  rows={3}
                  className="w-full px-4 py-3 bg-white/[0.03] border border-white/[0.06] rounded-[14px] text-white placeholder-gray-700 focus:outline-none focus:border-purple/40 focus:ring-2 focus:ring-purple/15 transition-all resize-none"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 3: Cover */}
        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="font-heading text-xl font-semibold text-gray-200 mb-4">Choose Cover Style</h2>
            <p className="text-gray-500 mb-6">Pick a background for your diary cover</p>
            <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
              {COVER_BACKGROUNDS.map(bg => (
                <motion.button
                  key={bg.id}
                  onClick={() => setSelectedBg(bg)}
                  className={`h-20 rounded-[16px] border-2 transition-all ${
                    selectedBg.id === bg.id ? 'border-gold/50 scale-105 shadow-lg shadow-gold/10' : 'border-white/[0.04]'
                  } ${bg.class} relative overflow-hidden`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="absolute inset-0 bg-black/20" />
                  <span className="absolute bottom-1 left-1 text-[9px] text-white/80 font-medium drop-shadow-md">
                    {bg.name}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 4: Review */}
        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            <h2 className="font-heading text-xl font-semibold text-gray-200 mb-4">Review & Create</h2>
            <p className="text-gray-500 mb-6">Preview your diary before creating</p>
            <div className="glass-card p-6">
              <div className={`h-48 ${selectedBg.class} rounded-[16px] mb-4 flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20" />
                <h3 className="font-display text-2xl font-bold text-white relative z-10 drop-shadow-lg">
                  {title || 'My Diary'}
                </h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Template</span>
                  <span className="text-gray-200">{selectedTemplate.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Cover</span>
                  <span className="text-gray-200">{selectedBg.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Description</span>
                  <span className="text-gray-200">{description || 'None'}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-8">
          <Button
            variant="ghost"
            onClick={() => step > 0 ? setStep(step - 1) : navigate(-1)}
          >
            {step === 0 ? 'Cancel' : 'Back'}
          </Button>
          {step < steps.length - 1 ? (
            <Button variant="primary" onClick={() => setStep(step + 1)}>
              Continue
            </Button>
          ) : (
            <Button variant="primary" onClick={handleCreate}>
              ✦ Create Diary
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
