# MemoryVault Diary — Complete Production Blueprint

> Generated: June 2026
> Stack: React 19 + TypeScript + Tailwind CSS v4 + Framer Motion + Zustand + IndexedDB

---

## Table of Contents

1. [Product Research](#phase-1--product-research)
2. [Visual Research](#phase-2--visual-research)
3. [Mood Boards](#phase-3--mood-boards)
4. [UX Design](#phase-4--ux-design)
5. [Feature Spec](#phase-5--feature-specification)
6. [Screen Inventory](#phase-6--screen-inventory)
7. [Design System](#phase-7--design-system)
8. [Component Library](#phase-8--component-library)
9. [High Fidelity UI](#phase-9--high-fidelity-ui)
10. [Animation System](#phase-10--animation-system)
11. [Asset Strategy](#phase-11--asset-strategy)
12. [Development Architecture](#phase-12--development-architecture)

---

# Phase 1 — Product Research

## Competitive Analysis

| Feature | Day One | Milanote | GoodNotes | Apple Journal | Obsidian | MemoryVault |
|---|---|---|---|---|---|---|
| **Physical book aesthetic** | ✗ | ✗ | ✓ (notebook) | ✗ | ✗ | ✓✓ |
| **Scrapbook / stickers** | ✗ | ✓✓ | ✗ | ✗ | ✗ | ✓✓ |
| **Mood tracking** | ✓ | ✗ | ✗ | ✓ | ✗ | ✓✓ |
| **Time capsules** | ✗ | ✗ | ✗ | ✗ | ✗ | ✓✓ |
| **Encryption** | ✓ | ✗ | ✗ | ✓ (on device) | ✗ (plugin) | ✓✓ |
| **Offline-first** | ✓ | ✓ | ✓ | ✓ | ✓ | ✓✓ |
| **Custom covers** | ✓ | ✗ | ✓ (notebooks) | ✗ | ✗ | ✓✓ |
| **Keychains / charms** | ✗ | ✗ | ✗ | ✗ | ✗ | ✓✓ |
| **Open source** | ✗ | ✗ | ✗ | ✗ | ✓ (core) | ✓ |

## Key Insight

No existing app combines **physical book aesthetics + scrapbook creativity + mood/time vault + privacy-first encryption**. MemoryVault fills this white space. The closest competitor is Day One (journaling UX) but it lacks visual customization and physical book metaphor.

---

# Phase 2 — Visual Research

## Reference Categories

### Bookshelves
- Dark wood libraries with warm spotlighting
- Books of varied heights and colors
- Shelf shadow depth (gradient beneath each shelf)
- Decorative objects between books (candles, plants, frames)

### Leather Journals
- Embossed covers with gold foil text
- Raised spine bands
- Ribbon bookmarks
- Deckled (rough-cut) paper edges
- Corner metal protectors

### Open Books
- Ring-bound or spiral notebooks
- Paper stack visible from side (page depth)
- Spine curvature when open
- Page curl shadows at edges

### Cover Designs
- Centered title with ornamental border
- Corner filigree ornaments
- Keychain/dangle charms from spine
- Color-coded by theme/genre

### Stickers (6 Categories)
| Category | Elements | Format |
|---|---|---|
| Cute | Cat, Dog, Panda, Bear, Bunny | SVG |
| Nature | Flower, Leaf, Tree, Butterfly, Bird | SVG |
| Fantasy | Moon, Star, Crystal, Wand, Magic | SVG |
| Travel | Map, Compass, Ticket, Plane, Passport | SVG |
| Productivity | Task, Checklist, Goal, Study, Work | SVG |
| Gaming | Controller, Pixel, RPG, Fantasy Crest | SVG |

---

# Phase 3 — Mood Boards

## Direction 1: Dark Academia
- **Palette**: Wood `#3A2417`, Paper `#EEDDC3`, Gold `#F4C16D`, Deep Navy `#080814`
- **Fonts**: Playfair Display (headings), Cormorant Garamond (titles), Inter (body)
- **Textures**: Vintage paper grain, leather grain, wood grain
- **Lighting**: Warm candlelight, spot-lit books, soft amber glow
- **Vibe**: Scholarly, mysterious, cozy, intellectual

## Direction 2: Luxury Leather Journal
- **Palette**: Midnight `#080814`, Purple `#7C3AED`, Gold `#F4C16D`, Leather `#5A3B26`
- **Fonts**: Cormorant Garamond (titles), Inter (body), Caveat (notes)
- **Textures**: Fine leather grain, gold foil, silk bookmark
- **Lighting**: Focused desk lamp, warm spotlight on book
- **Vibe**: Premium, exclusive, elegant, sophisticated

## Direction 3: Fantasy Memory Vault
- **Palette**: Deep Indigo `#080814`, Purple `#9F67FF`, Silver `#C084FC`, Glow `#FFD89B`
- **Fonts**: Playfair Display (display), Cormorant Garamond (titles)
- **Textures**: Stardust sparkle, crystal facets, magical glow
- **Lighting**: Moonlit, bioluminescent, ethereal blue
- **Vibe**: Magical, enchanting, wondrous, nostalgic

## Direction 4: Scrapbook Creator
- **Palette**: Paper `#F7F1E8`, Rose `#F4B3B3`, Gold `#FFD89B`, Ink `#26263A`
- **Fonts**: Caveat (handwritten), Inter (body), Playfair (headings)
- **Textures**: Washi tape, torn paper, fabric, string
- **Lighting**: Bright natural window light
- **Vibe**: Creative, playful, personal, handmade

## Direction 5: Cozy Reading Room
- **Palette**: Warm Navy `#20203A`, Candlelight `#FFD89B`, Wood `#5A3B26`, Leather `#3A2417`
- **Fonts**: Inter (body), Cormorant Garamond (titles), Caveat (notes)
- **Textures**: Soft fabric, wool blanket, wood grain, paper
- **Lighting**: Fireplace warm, low ambient, cozy corners
- **Vibe**: Comfortable, safe, warm, intimate

**Current implementation**: Primarily Direction 2 (Luxury Leather) with elements of Dark Academia.

---

# Phase 4 — UX Design

## Personas

### Elena — The Creative Writer (Primary)
- **Age**: 28
- **Occupation**: Freelance writer
- **Needs**: Beautiful writing environment, privacy, aesthetic covers
- **Pain points**: Day One feels cold, Milanote feels unorganized
- **Goal**: A digital journal that feels like a real leather book

### Marcus — The Busy Professional
- **Age**: 35
- **Occupation**: Product manager
- **Needs**: Quick capture, backup, search, mood tracking
- **Pain points**: No time for complex tools
- **Goal**: 30-second journaling with auto-save and encryption

### Priya — The Creative Student
- **Age**: 22
- **Occupation**: University student
- **Needs**: Stickers, customization, scrapbook, mood analytics
- **Pain points**: Apple Journal lacks stickers, GoodNotes has no mood
- **Goal**: A fun, personalized diary that tracks emotions

### David — The Sentimental Archivist
- **Age**: 45
- **Occupation**: Retired teacher
- **Needs**: Time capsules, long-form entries, photo journals, reliability
- **Pain points**: Evernote is too corporate, no emotional connection
- **Goal**: Leave memory capsules for family, preserve life stories

## User Flows

### Flow 1: Create First Diary
```
Welcome → Auth (set password) → Bookshelf (empty) → Create Diary →
  Choose title → Choose cover color → Customize decorations →
  Add keychain → Save → View on Bookshelf
```

### Flow 2: Write Entry
```
Bookshelf → Open Diary → Open Book → New Entry →
  Write content → Add mood → Add stickers → Save →
  See entry appear in reader
```

### Flow 3: Create Time Capsule
```
Entries → Time Capsule → Set unlock date →
  Write sealed message → Lock → Calendar entry created →
  Countdown begins
```

### Flow 4: Mood Check-in
```
Open Diary → Write Entry → Select Mood → Save →
  Mood chart updates → Timeline shows color-coded day
```

## Site Map

```
/                          Welcome / Landing
/auth                      Auth (Password Setup / Unlock)
/bookshelf                 Bookshelf Dashboard
  /diary/new               Create Diary
  /diary/:id               Diary Reader
    /entry/:id             Entry View
    /entry/new             New Entry
    /entry/:id/edit        Edit Entry
  /diary/:id/cover         Cover Designer
/timeline                  Timeline Calendar
/moods                     Mood Analytics
/search                    Search Center
/time-capsules             Time Capsule Manager
/backup                    Backup & Restore
/settings                  Settings
/trash                     Trash / Recycle Bin
```

---

# Phase 5 — Feature Specification

## Priority Classification

| Priority | Label | Definition |
|---|---|---|
| P0 | Critical | Must have for MVP |
| P1 | Important | Should have for v1 |
| P2 | Nice-to-have | Future release |

## P0 Features

| Feature | Spec Summary |
|---|---|
| **Bookshelf** | Grid of diary books on wooden shelves. Sort, search, filter by favorites. |
| **Diary Reader** | Open book view with rings, paper texture, page curl shadows. Split left/right pages. |
| **Diary Editor** | Rich text contenteditable with formatting toolbar. Title, body, stickers. |
| **Auth / Encryption** | Master password with AES-GCM Web Crypto. Session-lock after inactivity. |
| **Offline / PWA** | Full offline via IndexedDB + service worker. Installable. |
| **Cover Designer** | Canvas with real-time preview. Background, stickers, keychains, title text. |

## P1 Features

| Feature | Spec Summary |
|---|---|
| **Sticker System** | SVG sticker grid, drag-to-place on pages. 6 categories, 50+ stickers. |
| **Keychains** | Emoji/SVG charms on book covers. Swing animation on hover. 15+ types. |
| **Mood Analytics** | 30-day mood chart with colored bars. Average score. Trend line. |
| **Timeline Calendar** | Month view with mood-colored dots on days. Entry preview on click. |
| **Search** | Full-text search across all entries. Results with highlights. |
| **Time Capsules** | Lock entries until a future date. Countdown display. Gift animation on unlock. |
| **Backup / Restore** | Export all data as JSON. Restore via file upload. |

## P2 Features

| Feature | Spec Summary |
|---|---|
| **Templates** | Pre-designed diary templates (Minimal, Cute, Professional, Fantasy, etc.) |
| **Voice Notes** | Record and attach voice memos to entries. |
| **Photo Journals** | Grid-based photo-first entries. |
| **Memory Replay** | "On this day" widget showing past entries. |
| **Tags / Collections** | Tag entries and view by collection. |
| **Trash Recovery** | Soft-delete entries, restore from trash. |

---

# Phase 6 — Screen Inventory

| # | Screen | Route | Layout | Key Components |
|---|---|---|---|---|
| 1 | Welcome | `/` | Full-bleed | AnimatedBackground, GradientText, CTA button |
| 2 | Auth | `/auth` | Centered card | Password input, unlock button, error state |
| 3 | Bookshelf | `/bookshelf` | Sidebar + content | ShelfRow, Book, SearchBar, SortSelect |
| 4 | Create Diary | `/diary/new` | Focus (no sidebar) | Title input, cover picker, keychain selector |
| 5 | Diary Reader | `/diary/:id` | Sidebar + 3-col | OpenBook, EntryList, EntryMetadata |
| 6 | Entry View | `/diary/:id/entry/:eid` | Focus | OpenBook (single page), metadata panel |
| 7 | Entry Editor | `/diary/:id/entry/:eid/edit` | Focus | ContentEditable, toolbar, mood selector |
| 8 | Cover Designer | `/diary/:id/cover` | Focus (3-panel) | CoverCanvas, AssetsPanel, PropertiesPanel |
| 9 | Timeline | `/timeline` | Sidebar + content | CalendarView, TimelineList |
| 10 | Mood Analytics | `/moods` | Sidebar + content | MoodChart, stats cards, trend |
| 11 | Search Center | `/search` | Sidebar + content | SearchInput, filters, result cards |
| 12 | Time Capsules | `/time-capsules` | Sidebar + content | Capsule cards, lock/unlock, countdown |
| 13 | Backup | `/backup` | Sidebar + content | Export button, storage gauge, import |
| 14 | Settings | `/settings` | Sidebar + content | Theme toggle, font size, auto-lock, about |
| 15 | Trash | `/trash` | Sidebar + content | Trashed entries, restore, empty |
| 16 | Cover Designer Page | `/diary/:id/cover` | Focus (empty) | Full cover editing experience |

---

# Phase 7 — Design System

## Color Tokens

```css
/* Backgrounds */
--color-midnight: #080814;
--color-surface: #111122;
--color-card: #18182d;
--color-elevated: #20203a;

/* Brand */
--color-purple-500: #a855f7;
--color-purple-600: #9333ea;
--color-purple-700: #7c3aed;
--color-purple-800: #6d28d9;

/* Accents */
--color-gold: #f4c16d;
--color-gold-soft: #ffd89b;
--color-gold-dark: #c9943a;
--color-rose-gold: #f4b3b3;

/* Paper */
--color-paper: #f7f1e8;
--color-paper-vintage: #eeddc3;
--color-paper-dark: #26263a;

/* Wood */
--color-wood: #3a2417;
--color-wood-light: #5c3a21;

/* Leather */
--color-leather-brown: #5a3b26;
--color-leather-purple: #4b2a72;
--color-leather-blue: #224c73;
```

## Typography Scale

```css
--font-display: "Playfair Display", serif;
--font-heading: "Cormorant Garamond", serif;
--font-sans: "Inter", system-ui, sans-serif;
--font-journal: "Caveat", cursive;
--font-mono: "JetBrains Mono", monospace;
```

| Token | Size | Line Height | Weight | Font |
|---|---|---|---|---|
| `text-display` | 4xl-5xl | 1.1 | 700 | Playfair Display |
| `text-h1` | 3xl-4xl | 1.2 | 700 | Cormorant Garamond |
| `text-h2` | 2xl-3xl | 1.25 | 600 | Cormorant Garamond |
| `text-h3` | xl-2xl | 1.3 | 600 | Cormorant Garamond |
| `text-body` | sm-base | 1.6 | 400 | Inter |
| `text-journal` | lg-xl | 1.5 | 400 | Caveat |
| `text-caption` | xs-sm | 1.4 | 400 | Inter |
| `text-mono` | xs-sm | 1.4 | 400 | JetBrains Mono |

## Spacing Scale (8px grid)

| Token | Pixels |
|---|---|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-5` | 20px |
| `space-6` | 24px |
| `space-8` | 32px |
| `space-10` | 40px |
| `space-12` | 48px |
| `space-16` | 64px |

## Border Radius

| Token | Value | Usage |
|---|---|---|
| `--radius-sm` | 0.5rem | Badges, tags |
| `--radius-md` | 0.75rem | Buttons, inputs |
| `--radius-lg` | 1rem | Cards, modals |
| `--radius-xl` | 1.5rem | Panels, containers |
| `--radius-2xl` | 2rem | Sidebar, large panels |
| `--radius-full` | 9999px | Avatars, rings |

## Shadow System

```css
--shadow-sm: 0 2px 8px rgba(0,0,0,0.2);
--shadow-md: 0 4px 16px rgba(0,0,0,0.25);
--shadow-lg: 0 8px 32px rgba(0,0,0,0.3);
--shadow-xl: 0 20px 60px rgba(0,0,0,0.4);
--shadow-glow-purple: 0 0 30px rgba(124,58,237,0.3);
--shadow-glow-gold: 0 0 30px rgba(244,193,109,0.3);
--shadow-inner: inset 0 2px 4px rgba(0,0,0,0.1);
```

---

# Phase 8 — Component Library

## Component Inventory

| Component | Category | Variants | States |
|---|---|---|---|
| `Button` | Input | primary, secondary, ghost, outline, link | default, hover, active, disabled, focus |
| `Input` | Input | default, search, with-icon | default, focus, error, disabled |
| `Select` | Input | default, mood | default, focus, open |
| `Card` | Layout | default, glow, hover | default, hover |
| `Badge` | Display | new, favorite, locked, capsule, important | default |
| `Tab` | Navigation | all, diary, timeline, mood, search, settings | active, inactive, hover |
| `Modal` | Overlay | default, fullscreen | open, closed |
| `Book` | Complex | 16 color variants | default, hover |
| `Bookshelf` | Complex | with-books, empty | default |
| `ShelfRow` | Layout | default | default |
| `OpenBook` | Complex | default, single-page | default, open |
| `BookReader` | Complex | with-entries, empty | default |
| `CoverCanvas` | Complex | sm, md, lg | default, hover |
| `StickyNote` | Display | 6 color variants | default, hover |
| `PhotoFrame` | Display | default, with-tape | default, hover |
| `SpeedDial` | Navigation | default | closed, open |
| `MoodChart` | Chart | 30-day, 7-day | default, hover-bar |
| `CalendarView` | Complex | month, year | default, day-click |
| `TimeCapsuleCard` | Display | locked, unlocked | default, hover |
| `KeychainSelector` | Complex | grid | default, selected |
| `StickerGrid` | Complex | 6 categories | default, selected |
| `Avatar` | Display | sm, md, lg | default |
| `SearchInput` | Input | default, with-filters | default, focus, has-results |
| `Tooltip` | Overlay | default | visible, hidden |
| `Toast` | Feedback | success, error, info | enter, exit |
| `Pagination` | Navigation | default | default |

## Component Specifications (Key Examples)

### Button
```
Props:
  variant: 'primary' | 'secondary' | 'ghost' | 'outline' | 'link'
  size: 'sm' | 'md' | 'lg' | 'xl' | 'icon' | 'icon-sm'
  className?: string

Primary (default):
  bg-gradient-to-r from-purple-600 to-purple-800
  text-white
  shadow-lg shadow-purple-500/25
  rounded-[14px] (md) / rounded-[12px] (sm)
  hover:shadow-purple-500/40 hover:from-purple-700 hover:to-purple-900
  transition-all duration-200

Ghost:
  text-gray-400 hover:text-purple-300
  hover:bg-purple-500/10

Outline:
  border border-white/10
  bg-white/[0.04]
  hover:border-purple-400/30 hover:bg-white/[0.08]
```

### Card
```
Props:
  children: ReactNode
  className?: string
  glow?: boolean
  hover?: boolean

Container:
  rounded-3xl
  border border-white/10
  bg-[#111122]
  shadow-2xl
  p-6
  whileHover: { y: -2, boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }
```

### Book
```
Props:
  diary: Diary
  onClick: () => void
  index: number

Container:
  width: 180px
  height: 260px
  perspective-1000

Cover:
  background based on diary.cover.background (gradient)
  leather texture overlay (SVG noise)
  gold corner ornaments (top/bottom left/right)
  gold inner border (inset-3, border-gold/10)
  gold embossed title (text-gold + text-shadow)
  keychain dangle (absolute positioned, swing animation)

Spine:
  width: 16px
  gradient matching cover
  vertical title text (gold/70)
  rounded-l-lg

Animations:
  whileHover: { y: -8, rotateX: 4 }
  keychain: rotation oscillation on hover
  shadow: scaleX growth on hover
```

---

# Phase 9 — High Fidelity UI

## Layout Grid Spec

### Desktop (>1024px)
```
┌──────────────────────────────────────────────────────────┐
│ Sidebar(280px) │       Main Content (flex-1)            │
│                │  ┌─────────────────────────────────┐   │
│  Logo          │  │  Bookshelf / Reader / Analytics │   │
│  Nav Items     │  │                                 │   │
│  (8-9 items)   │  │  12-column grid within          │   │
│                │  │                                 │   │
│  Customize     │  │                                 │   │
└────────────────┴────────────────────────────────────┘
```

### Tablet (768-1024px)
```
┌────────────────────────────────────┐
│ Mini Sidebar(72px) │ Main Content  │
│                    │               │
│ Icons only         │ Content       │
│                    │               │
└────────────────────┴───────────────┘
```

### Mobile (<768px)
```
┌────────────────────┐
│  Content (full)    │
│                    │
│                    │
├────────────────────┤
│ Bottom Nav (5 items│
└────────────────────┘
```

## Bookshelf Dashboard (Key Screen)

```
┌──────────────────────────────────────────────────────┐
│ Sidebar          │  My Bookshelf              [New] │
│                  │  3 diaries on your shelf          │
│ [Logo]           │                                    │
│ ▌Bookshelf       │  [🔍 Search diaries...] [Sort v]   │
│  Timeline        │                                    │
│  Calendar        │  ┌─────────────────────────┐      │
│  Search          │  │  WOOD SHELF             │      │
│ ▌Analytics       │  │  [Book][Book][Book]     │      │
│  Time Capsules   │  │                         │      │
│  Templates       │  └─────────────────────────┘      │
│  Settings        │  ── shelf shadow ──               │
│                  │                                    │
│ ───────────────  │  ┌─────────────────────────┐      │
│  Customize       │  │  WOOD SHELF             │      │
└──────────────────┘  │  [Book]                 │
                      │                         │
                      └─────────────────────────┘
                      ── shelf shadow ──
```

## Diary Reader (Key Screen)

```
┌──────────────────────────────────────────────────────────┐
│ ← Bookshelf    Diary Title          [🎨] [Cover] [+New] │
├─────────┬──────────────────────────────────┬────────────┤
│Entries  │    OPEN BOOK (1200×800)          │ Entry Meta │
│         │                                    │           │
│ Today   │ ┌──────┬──── ── ── ┬──────┐       │ Mood: 😊  │
│ Entry 1 │ │ Left │ ⭕⭕⭕ │ Right│       │ Tags: ... │
│ Entry 2 │ │ Page │ ⭕⭕⭕ │ Page │       │ Date      │
│ Entry 3 │ │      │ rings  │      │       │           │
│         │ │ text │        │ list │       │ [Read]    │
│         │ │ photo│        │ note │       │ [Edit]    │
│         │ └──────┴────────┴──────┘       │           │
│         │    book shadow                  │           │
└─────────┴──────────────────────────────────┴────────────┘
```

---

# Phase 10 — Animation System

## Motion Configuration

All animations use Framer Motion with these base configurations:

### Timing Tokens
```typescript
const TIMING = {
  fast: { duration: 0.15 },
  normal: { duration: 0.3 },
  slow: { duration: 0.5 },
  luxury: { duration: 0.8 },
}
```

### Easing Tokens
```typescript
const EASING = {
  standard: [0.22, 0.61, 0.36, 1] as const,
  spring: { type: 'spring' as const, damping: 20, stiffness: 200 },
  springSoft: { type: 'spring' as const, damping: 15, stiffness: 150 },
  springBouncy: { type: 'spring' as const, damping: 12, stiffness: 180 },
}
```

## Animation Specifications

### Book Hover (Bookshelf)
```tsx
<motion.div
  whileHover={{ y: -8, rotateX: 4 }}
  transition={{ type: 'spring', damping: 15 }}
>
```

### Keychain Swing
```tsx
<motion.div
  animate={hovered ? { rotate: [0, -15, 15, -10, 0] } : {}}
  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
  style={{ transformOrigin: 'top center' }}
>
```

### Page Entrance
```tsx
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ type: 'spring', damping: 20 }}
>
```

### SpeedDial Expand
```tsx
// Parent
<motion.div animate={open ? 'open' : 'closed'} variants={{
  open: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
  closed: { transition: { staggerChildren: 0.03, staggerDirection: -1 } }
}}>
// Children
<motion.button variants={{
  open: { opacity: 1, x: 0, scale: 1 },
  closed: { opacity: 0, x: 20, scale: 0.8 }
}}>
```

### Card Hover
```tsx
<motion.div whileHover={{ y: -4, boxShadow: '0 20px 40px rgba(124,58,237,0.25)' }}>
```

### Page Turn (Future)
```tsx
<motion.div
  style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
  animate={{ rotateY: isFlipped ? -180 : 0 }}
  transition={{ duration: 0.8, ease: [0.22, 0.61, 0.36, 1] }}
>
```

---

# Phase 11 — Asset Strategy

| Element | Format | Implementation | Notes |
|---|---|---|---|
| Leather texture | CSS + SVG noise | `background-image: url("data:image/svg+xml,...")` | Zero network, CSS-generated |
| Paper texture | CSS + SVG noise | Same pattern as leather | 0.03 opacity fractal noise |
| Wood texture | CSS gradient | `bg-gradient-to-b from-[#4a2c1a] to-[#2a1a0f]` | Multi-stop gradient |
| Gold foil effect | CSS | `text-shadow: 0 0 8px rgba(244,193,109,0.3)` | CSS-only glow |
| Book covers | CSS gradients | `from-{color}-950 to-{color}-900` | 16 color variants |
| Stickers | Inline SVG | React components in `components/scrapbook/stickers/` | Scalable, colorable |
| Icons | Lucide React | `npm install lucide-react` | Already in use |
| Keychain charms | Emoji → SVG | Currently emoji, future inline SVG | Graceful fallback |
| Photographs | User-uploaded | Stored in IndexedDB as base64 | No external hosting |
| Book background images | WebP | `public/textures/*.webp` | Only if CSS isn't sufficient |

**Recommendation**: Keep 100% CSS-generated textures. Each texture is a small SVG data URI inside the CSS, meaning zero HTTP requests for the entire visual experience.

If photographic-quality leather is desired:
```
public/
  textures/
    leather-dark.webp    (4KB, grayscale noise pattern)
    leather-purple.webp  (4KB, purple-tinted noise)
    leather-brown.webp   (4KB, brown-tinted noise)
    paper-texture.webp   (2KB, beige noise)
    wood-grain.webp      (3KB, brown wood grain)
```

---

# Phase 12 — Development Architecture

## Folder Structure

```
src/
  components/
    backgrounds/       # AnimatedBackground, Particles, Sparkles, TextEffects
    bookshelf/         # Book, Bookshelf, ShelfRow
    cover/             # CoverCanvas, KeychainSelector, TemplatePicker, StickerGrid
    editor/            # MoodSelector, TagInput, TimeCapsuleForm
    layout/            # Layout, Sidebar, SpeedDial, TopNav, BottomToolbar
    mood/              # MoodChart
    reader/            # OpenBook, BookReader, EntryList, EntryMetadata, EntryCard, PageTurn
    rightpanel/        # RightPanel, CustomizationPanel, CoverSelector, KeychainSelector
    scrapbook/         # StickyNote, PhotoFrame, StickerPicker, DraggableSticker
    timeline/          # CalendarView, TimelineList
    ui/                # Card, Button, Input, Select, Badge, Tabs, Modal, Tooltip, etc.
  hooks/               # useRightPanel, useAutoSave
  lib/                 # db (IndexedDB), crypto (AES-GCM), utils
  pages/               # All route pages
  store/               # authStore (Zustand), diaryStore (Zustand), themeStore (Zustand)
  types/               # diary.ts, keychain.ts (TypeScript interfaces)
```

## State Management (Zustand)

### authStore
```typescript
interface AuthState {
  isSetup: boolean
  unlocked: boolean
  loading: boolean
  error: string | null
  checkSetup: () => Promise<void>
  setupPassword: (pw: string) => Promise<void>
  unlock: (pw: string) => Promise<void>
  lock: () => void
  startSessionTimer: (duration: number) => void
}
```

### diaryStore
```typescript
interface DiaryState {
  diaries: Diary[]
  entries: DiaryEntry[]
  currentDiary: Diary | null
  currentEntry: DiaryEntry | null
  loading: boolean
  searchQuery: string
  searchResults: SearchResult[]
  loadDiaries: () => Promise<void>
  loadEntries: (diaryId: string) => Promise<void>
  createDiary: (diary: Diary) => Promise<void>
  updateDiary: (diary: Diary) => Promise<void>
  createEntry: (entry: DiaryEntry) => Promise<void>
  updateEntry: (entry: DiaryEntry) => Promise<void>
  removeEntry: (id: string) => Promise<void>
  search: () => Promise<void>
}
```

## IndexedDB Schema

| Store | Key Path | Indexes |
|---|---|---|
| `diaries` | `id` | — |
| `entries` | `id` | `diaryId` |
| `settings` | `key` | — |

## Encryption Architecture

```
User Password
    ↓ SHA-256
Master Hash (stored in IndexedDB)
    ↓
Session Key (stored in sessionStorage, cleared on lock)
    ↓ AES-GCM
Each entry title + content encrypted individually
    ↓
Stored as ciphertext in IndexedDB
```

## Performance Strategy

1. **Virtual scrolling** for entry lists (react-window)
2. **Lazy loading** for route components (React.lazy + Suspense)
3. **Debounced search** (300ms)
4. **RequestAnimationFrame** for particle animations
5. **CSS transforms** (GPU-accelerated) for all animations
6. **Preconnect** to Google Fonts
7. **Service worker** caching for static assets
8. **IndexedDB** for all user data (no server)

## PWA Configuration

```json
{
  "name": "MemoryVault Diary",
  "short_name": "MemoryVault",
  "display": "standalone",
  "start_url": "/",
  "background_color": "#080814",
  "theme_color": "#7C3AED",
  "icons": [
    { "src": "/icons/icon-192.svg", "sizes": "192x192", "type": "image/svg+xml" },
    { "src": "/icons/icon-512.svg", "sizes": "512x512", "type": "image/svg+xml" }
  ]
}
```

---

## Implementation Checklist

- [x] Phase 7: Design System (colors, typography, shadows)
- [x] Phase 8: Component Library (Button, Card, Book, Bookshelf, OpenBook, StickyNote, PhotoFrame)
- [x] Phase 12: Architecture (folder structure, state, encryption, PWA)
- [ ] Phase 9: Cover Designer (Canvas + Assets + Properties)
- [ ] Phase 9: Sticker Grid (SVG categories)
- [ ] Phase 9: Time Capsule Cards
- [ ] Phase 9: Top Navigation
- [ ] Phase 9: Bottom Toolbar
- [ ] Phase 8: Badges component
- [ ] Phase 8: Component Panel (left showcase)
- [ ] Phase 10: Page Turn animation
- [ ] Phase 11: Texture WebP assets (if needed)

---

## Sprint Plan

| Sprint | Duration | Focus | Deliverables |
|---|---|---|---|
| Sprint 1 | 3 days | Design System + Layout | ✅ Colors, typography, sidebar, layout grid |
| Sprint 2 | 3 days | Bookshelf + Books | ✅ ShelfRow, Book, gold emboss, keychains |
| Sprint 3 | 3 days | Reader + Open Book | ✅ OpenBook, rings, paper texture |
| Sprint 4 | 3 days | Cover Designer | Canvas, Assets Panel, Properties Panel |
| Sprint 5 | 2 days | Stickers + Scrapbook | StickerGrid, StickyNote, PhotoFrame |
| Sprint 6 | 2 days | Time Capsules + Top Nav | Capsule cards, search bar, toolbar |
| Sprint 7 | 2 days | Mood + Timeline | MoodChart, CalendarView |
| Sprint 8 | 2 days | Animations + Polish | Page turn, transitions, hover effects |
| Sprint 9 | 2 days | Testing + PWA | Build verification, lighthouse audit |
