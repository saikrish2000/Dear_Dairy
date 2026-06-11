# DearDairy - Implementation Sprint Plan

## 🎯 Current Status

### ✅ Already Built

- ✓ RightPanel component structure
- ✓ DiaryEditor with mood, tags, stickers, time capsules
- ✓ DiaryReader page layout
- ✓ Core styling & theme system

### 🚧 In Progress / Incomplete

- 🟡 RightPanel hooks to Layout/Pages
- 🟡 Split-view reader implementation
- 🟡 Enhanced entry cards
- 🟡 Advanced search features

### ❌ Not Yet Started

- Entry list sidebar
- Time capsule management UI
- Keychain collection
- Advanced calendar
- Settings refinements

---

## 📊 Feature Priority Matrix

### 🔥 CRITICAL (Week 1 - 3 days)

Must-have for MVP. High impact, low effort.

| Task                                   | Effort    | Impact     | Time    |
| -------------------------------------- | --------- | ---------- | ------- |
| **1. Wire RightPanel to Layout**       | 🟢 Easy   | ⭐⭐⭐⭐⭐ | 30 min  |
| **2. Add RightPanel toggle button**    | 🟢 Easy   | ⭐⭐⭐⭐   | 20 min  |
| **3. Create EnhancedEntryCard**        | 🟡 Medium | ⭐⭐⭐⭐⭐ | 45 min  |
| **4. Build EntryList sidebar**         | 🟡 Medium | ⭐⭐⭐⭐   | 1.5 hrs |
| **5. Refactor DiaryReader split-view** | 🟡 Medium | ⭐⭐⭐⭐⭐ | 2 hrs   |

### 📌 IMPORTANT (Week 2 - 3 days)

High value features. Medium effort.

| Task                                  | Effort    | Impact   | Time    |
| ------------------------------------- | --------- | -------- | ------- |
| **6. Advanced search with filters**   | 🟡 Medium | ⭐⭐⭐⭐ | 2 hrs   |
| **7. Time capsule visual management** | 🟡 Medium | ⭐⭐⭐   | 1.5 hrs |
| **8. Keychain collection UI**         | 🟡 Medium | ⭐⭐⭐   | 1.5 hrs |
| **9. Enhanced calendar view**         | 🟡 Medium | ⭐⭐⭐   | 2 hrs   |

### ✨ NICE-TO-HAVE (Week 3 - Polish)

Refinements & polish. Lower priority.

| Task                         | Effort    | Impact   | Time    |
| ---------------------------- | --------- | -------- | ------- |
| **10. Sticker drag-drop**    | 🔴 Hard   | ⭐⭐⭐   | 2 hrs   |
| **11. 3D page animations**   | 🔴 Hard   | ⭐⭐     | 1.5 hrs |
| **12. Mobile optimizations** | 🟡 Medium | ⭐⭐⭐⭐ | 1.5 hrs |

---

## 🚀 TASK 1: Wire RightPanel to Layout (30 min)

### Current State

- RightPanel component exists
- Not connected to any page

### What to Do

**Step 1:** Update `src/components/layout/Layout.tsx`

```typescript
import { RightPanel } from '../rightpanel'
import { useState } from 'react'

export function Layout({ children, hideNav = false }: LayoutProps) {
  const [rightPanelOpen, setRightPanelOpen] = useState(false)

  return (
    <div className="min-h-screen bg-midnight flex">
      {/* Existing sidebar code */}

      <div className={`flex-1 flex flex-col ${!hideNav ? 'md:ml-16' : ''}`}>
        {/* Add RightPanel */}
        <RightPanel
          isOpen={rightPanelOpen}
          onClose={() => setRightPanelOpen(false)}
        />

        {/* Main content */}
        {children}
      </div>
    </div>
  )
}

// Export setRightPanelOpen so children can use it
export const useRightPanel = () => {
  // Will need context for this
}
```

**Step 2:** Create context for RightPanel state

```typescript
// src/hooks/useRightPanel.ts
import { createContext, useContext, useState } from 'react'

interface RightPanelContextType {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  toggle: () => void
}

const RightPanelContext = createContext<RightPanelContextType | undefined>(undefined)

export function useRightPanel() {
  const context = useContext(RightPanelContext)
  if (!context) {
    throw new Error('useRightPanel must be used within RightPanelProvider')
  }
  return context
}

export function RightPanelProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const toggle = () => setIsOpen(!isOpen)

  return (
    <RightPanelContext.Provider value={{ isOpen, setIsOpen, toggle }}>
      {children}
    </RightPanelContext.Provider>
  )
}
```

### Test

```bash
npm run dev
# No visual change yet (panel is hidden)
```

---

## 🚀 TASK 2: Add Toggle Button (20 min)

### Add to DiaryReader Top Bar

```typescript
// In src/pages/DiaryReader.tsx header section
import { useRightPanel } from '../hooks/useRightPanel'

export default function DiaryReader() {
  const { toggle } = useRightPanel()

  return (
    <div>
      {/* Top bar with buttons */}
      <div className="flex items-center justify-between mb-8">
        <motion.button
          className="text-gray-500 hover:text-gray-300"
          onClick={() => navigate('/bookshelf')}
        >
          ← Bookshelf
        </motion.button>

        <div className="flex items-center gap-2">
          {/* NEW: Toggle button */}
          <button
            onClick={toggle}
            className="px-4 py-2 rounded-lg bg-gold/20 hover:bg-gold/30 text-gold border border-gold/30 transition-all"
          >
            🎨 Customize
          </button>

          <Button variant="primary" size="sm" onClick={handleCreateEntry}>
            ✦ New Entry
          </Button>
        </div>
      </div>
    </div>
  )
}
```

### Test

```bash
# Click "🎨 Customize" button
# Right panel should slide in from right
# Click again or backdrop to close
```

---

## 🚀 TASK 3: Enhanced Entry Card (45 min)

### File: `src/components/reader/EnhancedEntryCard.tsx`

```typescript
import { motion } from 'framer-motion'
import type { DiaryEntry } from '../../types/diary'

const MOOD_EMOJIS: Record<string, string> = {
  happy: '😊',
  sad: '😢',
  calm: '😌',
  excited: '🤩',
  angry: '😠',
  anxious: '😰',
  grateful: '🙏',
}

interface EnhancedEntryCardProps {
  entry: DiaryEntry
  isActive?: boolean
  onSelect: (entry: DiaryEntry) => void
}

export function EnhancedEntryCard({
  entry,
  isActive,
  onSelect,
}: EnhancedEntryCardProps) {
  const date = new Date(entry.createdAt)
  const dateStr = date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
  const timeStr = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  })

  const moodEmoji = MOOD_EMOJIS[entry.mood || 'happy'] || '📝'
  const preview = entry.title ||
    entry.content
      ?.replace(/<[^>]*>/g, '')
      .substring(0, 80)
      .trim() + '...'

  const wordCount = entry.content?.split(/\s+/).length || 0
  const readTime = Math.ceil(wordCount / 200) || 1

  return (
    <motion.button
      onClick={() => onSelect(entry)}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative w-full p-4 rounded-lg border-2 transition-all text-left
        ${
          isActive
            ? 'bg-white/10 border-gold/40 shadow-lg shadow-gold/10'
            : 'bg-white/5 border-white/10 hover:bg-white/8'
        }
      `}
    >
      {/* Header: Mood + Date */}
      <div className="flex items-start justify-between mb-2">
        <span className="text-3xl">{moodEmoji}</span>
        <time className="text-xs text-gray-400 font-mono">{dateStr}</time>
      </div>

      {/* Time */}
      <p className="text-xs text-gray-500 mb-2">{timeStr}</p>

      {/* Preview */}
      <p className="text-sm text-gray-300 line-clamp-2 mb-3">{preview}</p>

      {/* Metadata */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center gap-2">
          {entry.stickers?.length ? <span>✨ {entry.stickers.length}</span> : null}
          {entry.tags?.[0] ? <span className="text-gold/70">#{entry.tags[0]}</span> : null}
        </div>
        <span>~{readTime} min</span>
      </div>

      {/* Active indicator */}
      {isActive && (
        <motion.div
          layoutId="entry-active"
          className="absolute left-0 top-0 bottom-0 w-1 bg-gold rounded-r"
        />
      )}
    </motion.button>
  )
}
```

### Update Usage in BookReader

```typescript
// Import the new component
import { EnhancedEntryCard } from './EnhancedEntryCard'

// Replace old EntryCard with:
<EnhancedEntryCard
  entry={entry}
  isActive={activeEntry?.id === entry.id}
  onSelect={handleSelectEntry}
/>
```

### Test

```bash
# Should see mood emoji on entry cards
# Date/time display
# Preview text (2 lines)
# Sticker/tag counts
```

---

## 🚀 TASK 4: Entry List Sidebar (1.5 hrs)

### Create: `src/components/reader/EntryList.tsx`

```typescript
import { motion, AnimatePresence } from 'framer-motion'
import { EnhancedEntryCard } from './EnhancedEntryCard'
import type { DiaryEntry } from '../../types/diary'

interface EntryListProps {
  entries: DiaryEntry[]
  activeEntry?: DiaryEntry
  onSelect: (entry: DiaryEntry) => void
}

export function EntryList({
  entries,
  activeEntry,
  onSelect,
}: EntryListProps) {
  // Group entries by date
  const grouped = entries.reduce(
    (acc, entry) => {
      const date = new Date(entry.createdAt)
      const dateKey = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
      if (!acc[dateKey]) acc[dateKey] = []
      acc[dateKey].push(entry)
      return acc
    },
    {} as Record<string, DiaryEntry[]>
  )

  const dateKeys = Object.keys(grouped).sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  )

  return (
    <div className="h-full overflow-y-auto space-y-6 py-4">
      <AnimatePresence>
        {dateKeys.map((dateKey) => (
          <motion.div
            key={dateKey}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-2"
          >
            <p className="text-xs text-gray-500 uppercase px-4 font-semibold">
              {dateKey}
            </p>
            <div className="space-y-2 px-4">
              {grouped[dateKey].map((entry) => (
                <EnhancedEntryCard
                  key={entry.id}
                  entry={entry}
                  isActive={activeEntry?.id === entry.id}
                  onSelect={onSelect}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>

      {entries.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-sm">No entries yet</p>
          <p className="text-xs mt-1">Start writing to see them here</p>
        </div>
      )}
    </div>
  )
}
```

### Update DiaryReader to Use It

```typescript
import { EntryList } from '../components/reader/EntryList'

return (
  <div className="grid md:grid-cols-3 gap-6 min-h-screen">
    {/* LEFT: Entry List Sidebar */}
    <aside className="md:col-span-1 border-r border-white/10 overflow-hidden">
      <div className="p-4 border-b border-white/10">
        <h3 className="font-semibold text-gold">Entries</h3>
      </div>
      <EntryList
        entries={activeEntries}
        activeEntry={currentEntry}
        onSelect={handleSelectEntry}
      />
    </aside>

    {/* CENTER/RIGHT: Book Reader (your existing code) */}
    <div className="md:col-span-2">
      <BookReader {...bookReaderProps} />
    </div>
  </div>
)
```

---

## 🚀 TASK 5: Split-View Reader Refactor (2 hrs)

### Add Entry Metadata Panel

Create: `src/components/reader/EntryMetadata.tsx`

```typescript
import { motion } from 'framer-motion'
import type { DiaryEntry } from '../../types/diary'

const MOOD_LABELS = {
  happy: 'Happy',
  sad: 'Sad',
  calm: 'Calm',
  excited: 'Excited',
  angry: 'Angry',
  anxious: 'Anxious',
  grateful: 'Grateful',
}

interface EntryMetadataProps {
  entry: DiaryEntry
}

export function EntryMetadata({ entry }: EntryMetadataProps) {
  const date = new Date(entry.createdAt)
  const moodLabel = MOOD_LABELS[entry.mood as keyof typeof MOOD_LABELS] || 'Neutral'

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-4 p-4 rounded-lg bg-white/5 border border-white/10"
    >
      {/* Date & Time */}
      <div>
        <p className="text-xs text-gray-500 uppercase mb-1">Date</p>
        <p className="text-sm text-gray-200">
          {date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
          })}
        </p>
      </div>

      {/* Mood */}
      {entry.mood && (
        <div>
          <p className="text-xs text-gray-500 uppercase mb-2">Mood</p>
          <div className="flex items-center gap-2">
            <span className="text-2xl">
              {MOOD_LABELS[entry.mood as keyof typeof MOOD_LABELS] === 'Happy' && '😊'}
              {MOOD_LABELS[entry.mood as keyof typeof MOOD_LABELS] === 'Sad' && '😢'}
              {MOOD_LABELS[entry.mood as keyof typeof MOOD_LABELS] === 'Calm' && '😌'}
              {MOOD_LABELS[entry.mood as keyof typeof MOOD_LABELS] === 'Excited' && '🤩'}
              {MOOD_LABELS[entry.mood as keyof typeof MOOD_LABELS] === 'Angry' && '😠'}
              {MOOD_LABELS[entry.mood as keyof typeof MOOD_LABELS] === 'Anxious' && '😰'}
              {MOOD_LABELS[entry.mood as keyof typeof MOOD_LABELS] === 'Grateful' && '🙏'}
            </span>
            <span className="text-sm text-gray-200">{moodLabel}</span>
          </div>
        </div>
      )}

      {/* Tags */}
      {entry.tags && entry.tags.length > 0 && (
        <div>
          <p className="text-xs text-gray-500 uppercase mb-2">Tags</p>
          <div className="flex flex-wrap gap-2">
            {entry.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-1 rounded-full bg-gold/10 text-gold text-xs border border-gold/20"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Word Count */}
      <div>
        <p className="text-xs text-gray-500 uppercase mb-1">Words</p>
        <p className="text-sm text-gray-200">
          {entry.content?.split(/\s+/).length || 0} words
        </p>
      </div>

      {/* Time Capsule */}
      {entry.timeCapsule && (
        <div className="p-3 rounded-lg bg-gold/10 border border-gold/20">
          <p className="text-xs text-gold font-semibold">🔒 Time Capsule</p>
          <p className="text-xs text-gray-300 mt-1">
            Unlocks: {new Date(entry.timeCapsule.unlockDate).toLocaleDateString()}
          </p>
        </div>
      )}
    </motion.div>
  )
}
```

### Update DiaryReader Layout

```typescript
return (
  <div className="grid md:grid-cols-3 gap-6 min-h-screen p-6">
    {/* Left: Entry List */}
    <aside className="md:col-span-1">
      <EntryList entries={activeEntries} onSelect={handleSelectEntry} />
    </aside>

    {/* Center: Book Reader */}
    <main className="md:col-span-1">
      <BookReader entry={currentEntry} />
    </main>

    {/* Right: Metadata */}
    <aside className="md:col-span-1 space-y-4">
      {currentEntry && (
        <>
          <EntryMetadata entry={currentEntry} />
          <div className="p-4 rounded-lg bg-white/5 border border-white/10">
            <button className="w-full px-4 py-2 rounded-lg bg-gold/20 hover:bg-gold/30 text-gold transition-all">
              ✏️ Edit Entry
            </button>
          </div>
        </>
      )}
    </aside>
  </div>
)
```

---

## 📱 Weekly Schedule

### Week 1 (3 days)

```
Day 1: Tasks 1-2 (Wire RightPanel + Toggle) - 50 min
Day 2: Task 3-4 (Enhanced Card + EntryList) - 2.5 hrs
Day 3: Task 5 (Split-View Reader) - 2 hrs
       Test everything - 30 min
       Total: 5.5 hours

Current Build Status: MVP READY ✓
```

### Week 2 (3 days)

```
Day 1: Task 6 (Advanced Search) - 2 hrs
Day 2: Task 7-8 (Capsules + Keychain) - 3 hrs
Day 3: Task 9 (Enhanced Calendar) - 2 hrs
       Testing - 1 hr
       Total: 8 hours

Current Build Status: FULL FEATURED ✓
```

### Week 3 (2-3 days)

```
Day 1: Task 10-11 (Stickers + Animations) - 3.5 hrs
Day 2: Task 12 (Mobile Optimization) - 1.5 hrs
       Final testing & bug fixes - 2 hrs
       Total: 7 hours

Current Build Status: PRODUCTION READY ✓
```

---

## ✅ Testing Checklist Per Task

### After Task 1 (Wire RightPanel)

- [ ] No console errors
- [ ] Layout renders normally

### After Task 2 (Toggle Button)

- [ ] Button appears on DiaryReader
- [ ] Clicking opens/closes RightPanel
- [ ] Backdrop closes panel on mobile

### After Task 3 (Enhanced Card)

- [ ] Mood emoji displays
- [ ] Date/time shows
- [ ] Preview text displays (2 lines max)
- [ ] Sticker/tag counts visible
- [ ] Active state highlights correctly

### After Task 4 (EntryList)

- [ ] Entries grouped by date
- [ ] Dates in correct order (newest first)
- [ ] Cards clickable and selectable
- [ ] Scrolls when many entries

### After Task 5 (Split-View)

- [ ] Desktop: 3-column layout
- [ ] Mobile: Stacked layout
- [ ] Metadata displays correctly
- [ ] No layout shift when switching entries
- [ ] All animations smooth

---

## 🎯 How to Start RIGHT NOW

```bash
# 1. Create a feature branch
git checkout -b feature/sprint-implementation

# 2. Start with Task 1
# Edit: src/components/layout/Layout.tsx
# Add RightPanel import and state

# 3. Run dev server
npm run dev

# 4. Test in browser
# Verify no errors

# 5. Commit
git add .
git commit -m "feat: wire RightPanel to Layout"

# 6. Move to Task 2
# Add toggle button to DiaryReader

# Continue...
```

---

## 🚨 Common Issues & Fixes

### Issue: "RightPanel is not exported"

```
Solution: Check src/components/rightpanel/index.ts
Make sure it has: export { RightPanel } from './RightPanel'
```

### Issue: "useRightPanel not working"

```
Solution: Make sure RightPanelProvider wraps your App
Add to App.tsx or main.tsx
```

### Issue: Layout shift when panel opens

```
Solution: Use fixed/overflow-hidden on body
Add to Layout.tsx: className="overflow-hidden" on main container
```

### Issue: Entries not showing in list

```
Solution: Check DiaryEntry type matches your data
Verify entry.createdAt is a number (not string)
```

---

## 📞 Quick Commands

```bash
# Check TypeScript errors
npx tsc --noEmit

# Format code
npm run lint -- --fix

# Build for production
npm run build

# Preview build
npm run preview
```

---

## 🎉 End Goals

After completing this sprint, your app will have:

```
✅ Beautiful entry cards with mood/metadata
✅ Sidebar entry list with date grouping
✅ Split-view reader (book + details)
✅ Right customization panel
✅ Advanced search functionality
✅ Time capsule management
✅ Keychain collection system
✅ Enhanced calendar view
✅ Full mobile responsiveness
✅ Smooth animations throughout
```

This is the **complete transformation** from the original design to MemoryVault-like experience! 🚀
