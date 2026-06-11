# UI Component Planning & Architecture Updates

## 📐 Layout Architecture Redesign

### Current Architecture

```
App.tsx
├── Layout.tsx (narrow sidebar)
│   ├── NAV_ITEMS (6 items)
│   └── Children
└── Pages (full-width content)
```

### Proposed New Architecture

```
App.tsx
├── Layout.tsx (UPDATED - triple layout)
│   ├── Sidebar.tsx (navigation - UNCHANGED)
│   ├── MainContent.tsx (flex-grow)
│   ├── RightPanel.tsx (NEW - customization)
│   └── MobileNav.tsx (bottom nav on mobile)
└── Pages
    ├── BookshelfDashboard.tsx
    ├── DiaryReader.tsx (REDESIGNED)
    ├── DiaryEditor.tsx (ENHANCED)
    └── ...others
```

---

## 🎯 Priority 1: Right Panel System

### New Component Structure

```
src/components/
├── rightpanel/
│   ├── RightPanel.tsx (wrapper)
│   ├── CustomizationPanel.tsx (main content)
│   ├── CoverSelector.tsx
│   ├── KeychainSelector.tsx
│   ├── DecorationsGrid.tsx
│   ├── LivePreview.tsx
│   └── styles/
│       └── rightpanel.css
```

### RightPanel.tsx (Main Wrapper)

```typescript
interface RightPanelProps {
  visible?: boolean;
  onClose?: () => void;
  page?: "reader" | "editor" | "covers" | "keychains";
}

// Features:
// - Slide in/out animation
// - Responsive hiding on mobile
// - Smooth transitions
// - Width: 300px desktop, full on mobile
// - Collapsible sections
// - Real-time preview sync
```

### CoverSelector.tsx (Sub-component)

```typescript
interface CoverSelectorProps {
  currentCover?: string;
  onSelect: (coverId: string) => void;
  covers: CoverOption[];
}

// Grid layout: 2 columns desktop, 1 mobile
// Each item shows:
// - Thumbnail (120x160px)
// - Cover name
// - Hover effect (scale + glow)
// - Selection indicator
// - Quick apply button
```

### KeychainSelector.tsx (Sub-component)

```typescript
interface KeychainSelectorProps {
  selected: Keychain[];
  available: Keychain[];
  onToggle: (keychain: Keychain) => void;
  maxSelectable?: number; // 5 recommended
}

// Grid layout: 5 columns
// Show:
// - Keychain emoji (large)
// - Name below
// - Lock indicator if not unlocked
// - Checkmark if selected
// - Unlock progress/badge
```

### Implementation Details

**Key Visual Features:**

```
RightPanel (300px)
├── Header (Close + Title) - 40px
├── Tabs (Backgrounds, Keychains, Decorations) - 48px
├── Content (scrollable) - flex-grow
│   ├── Cover Options (grid)
│   ├── Keychain Grid
│   └── Decorations Stickers
└── Footer (Save/Apply) - 50px
```

**Animations:**

- Slide in from right: `{x: 300} → {x: 0}`
- Tab switching: fade transition
- Item hover: scale 1.05 + shadow
- Selection: highlight + checkmark animation

---

## 🎯 Priority 1: Split-View Diary Reader

### New DiaryReader Layout

```
Current:
┌───────────────────────────┐
│   Diary Reader            │
│   (Full width)            │
└───────────────────────────┘

Proposed:
┌───────────────────┬─────────────────┐
│   Book Reader     │  Entry Details  │
│   (60%)           │  & Metadata     │
│                   │  (40%)          │
└───────────────────┴─────────────────┘

Mobile:
┌───────────────────┐
│   Book Reader     │
│   (Stacked)       │
├───────────────────┤
│  Entry Details    │
│  (Stacked)        │
└───────────────────┘
```

### Updated DiaryReader.tsx Structure

```typescript
export default function DiaryReader() {
  const [showDetails, setShowDetails] = useState(true)
  const [activeEntry, setActiveEntry] = useState<Entry | null>(null)

  return (
    <div className="min-h-screen grid md:grid-cols-3 gap-6 p-6">
      {/* Left: Navigation & Entry List */}
      <aside className="md:col-span-1 md:border-r border-white/10">
        <EntryList
          entries={entries}
          active={activeEntry?.id}
          onSelect={setActiveEntry}
        />
      </aside>

      {/* Center/Main: Book Reader */}
      <main className="md:col-span-1">
        <BookReader entry={activeEntry} />
      </main>

      {/* Right: Entry Metadata & Actions */}
      <aside className="md:col-span-1 space-y-4">
        <EntryMetadata entry={activeEntry} />
        <MoodSelector entry={activeEntry} />
        <TagsPanel entry={activeEntry} />
        <ActionsPanel entry={activeEntry} />
      </aside>
    </div>
  )
}
```

### EntryMetadata Component

```typescript
interface EntryMetadata {
  date: Date;
  mood: MoodType;
  tags: Tag[];
  wordCount: number;
  readTime: number;
  createdAt: Date;
  updatedAt: Date;
}

// Display:
// - Date (large, formatted: "June 10, 2026")
// - Day of week (secondary)
// - Mood emoji (large)
// - Mood label
// - Word count badge
// - Read time estimate
// - Creation date
// - Last modified
```

### EntryList Component (Left Sidebar)

```typescript
// Show:
// - Search/filter bar
// - Entry cards (compact)
// - Date grouping (Today, Yesterday, This Week, etc)
// - Mood emoji on each entry
// - Preview text (1-2 lines)
// - Date & time
// - Scroll to active entry
```

---

## 🎯 Priority 1: Enhanced Entry Card

### New EntryCard.tsx

```
┌─────────────────────────────────┐
│ 😊  June 10, 2026              │
│ 10:30 PM                        │
├─────────────────────────────────┤
│ Today was such a beautiful day! │
│ I woke up early, had my...     │  (preview text - 2 lines max)
├─────────────────────────────────┤
│ ❤️ 2 stickers  #gratitude       │  (metadata)
│ ~5 min read    256 words        │
└─────────────────────────────────┘
```

**Implementation:**

```typescript
interface EnhancedEntryCardProps {
  entry: Entry
  isActive?: boolean
  onSelect: (entry: Entry) => void
}

export function EnhancedEntryCard({
  entry,
  isActive,
  onSelect
}: EnhancedEntryCardProps) {
  const mood = getMoodEmoji(entry.mood)
  const preview = entry.content.substring(0, 100).trim()
  const wordCount = entry.content.split(/\s+/).length
  const readTime = Math.ceil(wordCount / 200)

  return (
    <motion.button
      onClick={() => onSelect(entry)}
      whileHover={{ scale: 1.02 }}
      className={`
        w-full p-4 rounded-lg border-2 transition-all
        ${isActive
          ? 'bg-white/10 border-gold/40 shadow-lg'
          : 'bg-white/5 border-white/10 hover:bg-white/8'
        }
      `}
    >
      {/* Header: Mood + Date */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-3xl">{mood}</span>
        <time className="text-xs text-gray-400">
          {formatDate(entry.createdAt)}
        </time>
      </div>

      {/* Time */}
      <p className="text-xs text-gray-500 mb-2">
        {formatTime(entry.createdAt)}
      </p>

      {/* Preview */}
      <p className="text-sm text-left line-clamp-2 text-gray-300 mb-3">
        {preview}...
      </p>

      {/* Metadata */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex gap-2">
          <span>❤️ {entry.stickers?.length || 0}</span>
          {entry.tags?.[0] && <span>#{entry.tags[0]}</span>}
        </div>
        <span>~{readTime} min</span>
      </div>
    </motion.button>
  )
}
```

---

## 🎯 Priority 2: Advanced Search Component

### AdvancedSearch.tsx

```
Search: "grateful"  [X] [filters ↓]

┌─────────────────────────────┐
│ Filters:                    │
│ ☑ Happy   ☐ Sad            │ (Moods)
│ ☑ Calm    ☐ Excited        │
│                             │
│ Date Range:                 │
│ [From: Jun 1] [To: Jun 10] │
│                             │
│ Tags:                       │
│ ☑ #gratitude ☐ #family    │
│                             │
│ [Reset] [Apply]            │
└─────────────────────────────┘

Results: 24 entries
```

**Structure:**

```typescript
export function AdvancedSearch() {
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    moods: [],
    dateRange: { from: null, to: null },
    tags: [],
  });

  // Sections:
  // 1. Search input bar
  // 2. Quick filter pills
  // 3. Advanced filter panel (modal/drawer)
  // 4. Filter visualizer
}
```

---

## 🎯 Priority 2: Time Capsule Component

### TimeCapsuleManager.tsx

```
Time Capsules
─────────────────────────────────

⏰ Open after 1 year
   June 10, 2027 at 10:30 PM
   "My Dream for Next Year"
   🔒 Locked
   [Remaining: 365 days]

⏰ Open after 5 years
   June 10, 2031
   "Letter to Future Self"
   🔒 Locked
   [Remaining: 1,826 days]

[+ Create New Capsule]
```

**Implementation:**

```typescript
interface TimeCapsuleProps {
  entryId: string
  createdAt: Date
  unlocksAt: Date
  title: string
}

export function TimeCapsule({
  createdAt,
  unlocksAt,
  title
}: TimeCapsuleProps) {
  const daysRemaining = calculateDaysUntil(unlocksAt)
  const isUnlocked = daysRemaining <= 0

  return (
    <div className="p-4 rounded-lg border border-white/10 bg-white/5">
      <div className="flex items-start gap-3">
        {/* Lock Icon */}
        <span className="text-2xl">
          {isUnlocked ? '🔓' : '🔒'}
        </span>

        {/* Content */}
        <div className="flex-1">
          <h4 className="font-semibold text-gold">{title}</h4>
          <p className="text-sm text-gray-400 mt-1">
            Open {formatDate(unlocksAt)}
          </p>
          {!isUnlocked && (
            <p className="text-xs text-gray-500 mt-2">
              Remaining: {daysRemaining} days
            </p>
          )}
        </div>

        {/* Progress */}
        <div className="text-right">
          <div className="text-2xl">⏰</div>
        </div>
      </div>

      {/* Progress bar */}
      {!isUnlocked && (
        <div className="mt-3 w-full h-1 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gold transition-all"
            style={{
              width: `${((now - createdAt) / (unlocksAt - createdAt)) * 100}%`
            }}
          />
        </div>
      )}
    </div>
  )
}
```

---

## 🎯 Priority 2: Enhanced Calendar View

### CalendarView Updates

```
Calendar
────────────────────────────────
         June 2026

Mo Tu We Th Fr Sa Su
                   1 😊
2  3  4  5  6  7  8
9  10 11 12 13 14 15
   😊  ☑️  ☑️
16 17 18 19 20 21 22
23 24 25 26 27 28 29
30

Legend:
😊 Happy    ☑️ Calm    ❤️ Grateful
```

**Features:**

```typescript
interface CalendarViewProps {
  year: number;
  month: number;
  entries: Entry[];
  onDateSelect: (date: Date) => void;
}

// Show:
// - Mood emoji on dates with entries
// - Color coding by primary mood
// - Hover: show entry count + preview
// - Click: select date and show entries
// - Navigation: prev/next month
// - Activity heatmap (darker = more entries)
```

---

## 🎯 Priority 2: Keychain Collection

### KeychainCollection.tsx

```
Your Keychains
───────────────────────────────

Unlocked: 3/8

❤️  ⭐  👑
(Heart) (Star) (Crown)

🔒  🔒  🔒  🔒  🔒
(Locked)

Progress: 3 unlocked
Next: Write 5 more entries → 🦋
```

**Structure:**

```typescript
export function KeychainCollection() {
  const keychains = useKeychains()
  const unlocked = keychains.filter(k => k.unlockedAt)
  const locked = keychains.filter(k => !k.unlockedAt)
  const progress = calculateUnlockProgress()

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="text-center">
        <p className="text-2xl font-bold text-gold">
          {unlocked.length}/{keychains.length}
        </p>
        <p className="text-gray-400">Keychains Unlocked</p>
      </div>

      {/* Unlocked Grid */}
      <div className="grid grid-cols-5 gap-4">
        {unlocked.map(k => (
          <KeychainItem
            key={k.id}
            keychain={k}
            unlocked
          />
        ))}
      </div>

      {/* Locked Grid */}
      <div className="grid grid-cols-5 gap-4 opacity-50">
        {locked.map(k => (
          <KeychainItem
            key={k.id}
            keychain={k}
            unlocked={false}
          />
        ))}
      </div>

      {/* Progress */}
      <div className="p-4 rounded-lg bg-white/5 border border-gold/20">
        <p className="text-sm text-gray-300 mb-2">
          {progress.nextMilestone}
        </p>
        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gold transition-all"
            style={{ width: `${progress.percentage}%` }}
          />
        </div>
      </div>
    </div>
  )
}
```

---

## 📁 Recommended Folder Structure Update

```
src/components/
├── rightpanel/              [NEW]
│   ├── RightPanel.tsx
│   ├── CustomizationPanel.tsx
│   ├── CoverSelector.tsx
│   ├── KeychainSelector.tsx
│   ├── DecorationsGrid.tsx
│   └── LivePreview.tsx
│
├── reader/                  [ENHANCED]
│   ├── BookReader.tsx       (existing)
│   ├── EntryCard.tsx        (update: enhanced)
│   ├── EntryList.tsx        [NEW]
│   ├── EntryMetadata.tsx    [NEW]
│   ├── MoodSelector.tsx     (move from editor)
│   └── TagsPanel.tsx        [NEW]
│
├── search/                  [NEW]
│   ├── AdvancedSearch.tsx
│   ├── FilterPanel.tsx
│   └── SearchResults.tsx
│
├── capsule/                 [NEW]
│   ├── TimeCapsuleManager.tsx
│   ├── TimeCapsule.tsx
│   └── CapsuleForm.tsx
│
├── keychain/                [NEW]
│   ├── KeychainCollection.tsx
│   ├── KeychainItem.tsx
│   └── KeychainProgress.tsx
│
└── ...other existing folders
```

---

## 🔄 Updated Routes (Proposed)

```typescript
// Current
/bookshelf
/diary/:id                    // Full-screen reader
/diary/:id/entry/:entryId    // Entry editor
/timeline
/moods
/search

// Proposed (Enhanced)
/bookshelf                   // Same
/diary/:id                   // Updated: split-view reader
/diary/:id/entry/:entryId   // Updated: split-view editor
/diary/:id/entry/:entryId/capsule  // New: time capsule creation
/timeline                    // Enhanced: better visualization
/mood-analytics              // Renamed: better organization
/search                      // Enhanced: advanced filtering
/keychains                   // New: keychain collection
/time-capsules              // New: capsule management
```

---

## 🎨 Styling Strategy

### New Classes to Add (Tailwind)

```css
/* Right panel animations */
.slide-in-right {
  @apply transition-all duration-300 ease-out;
  animation: slideInRight 0.3s ease-out;
}

/* Card hover effects */
.card-hover {
  @apply transition-all duration-200;
  &:hover {
    @apply scale-102 shadow-lg;
  }
}

/* Mood colors */
.mood-happy {
  @apply text-yellow-400;
}
.mood-sad {
  @apply text-blue-400;
}
.mood-calm {
  @apply text-green-400;
}
.mood-excited {
  @apply text-orange-400;
}

/* Selection states */
.selected-item {
  @apply bg-gold/20 border-gold/50 shadow-lg shadow-gold/20;
}
```

---

## 📊 State Management Updates (Zustand)

### New Store: useUIStore

```typescript
interface UIStore {
  // Right panel
  rightPanelOpen: boolean;
  rightPanelPage: "customization" | "settings";

  // Reader view
  showEntryDetails: boolean;
  splitViewEnabled: boolean;

  // Search
  advancedFiltersOpen: boolean;
  currentFilters: FilterState;

  // Actions
  toggleRightPanel: () => void;
  setRightPanelPage: (page) => void;
  // ... more
}
```

### Existing Stores to Enhance

```typescript
// diaryStore - add:
timeCapsules: TimeCapsule[]
keychains: Keychain[]
decorations: Decoration[]

// authStore - already good
// themeStore - already good
```

---

## 🎬 Animation Specifications

### Right Panel

- **Enter**: `translateX(300px) → 0` (0.3s, ease-out)
- **Exit**: `translateX(0) → 300px` (0.2s, ease-in)
- **Tab switch**: Fade (0.2s)

### Entry Cards

- **Hover**: Scale 1.02 + shadow (0.2s)
- **Click**: Scale 0.98 (0.1s)
- **Selection**: Highlight animation (0.3s)

### Time Capsule

- **Unlock**: Scale 1.1 + rotate (0.5s)
- **Progress bar**: Width animation (0.3s)

### Keychain

- **Unlock**: Rotate 360° + scale (0.6s)
- **Collection refresh**: Stagger animation (0.1s per item)

---

## ✅ Testing Checklist

After implementation:

- [ ] Right panel opens/closes smoothly
- [ ] Customizations update in real-time
- [ ] Split-view responsive on all breakpoints
- [ ] Entry cards display all metadata correctly
- [ ] Search filters work correctly
- [ ] Time capsules countdown correctly
- [ ] Keychains unlock with proper animation
- [ ] All animations at 60fps
- [ ] Mobile experience is smooth
- [ ] Accessibility standards met
