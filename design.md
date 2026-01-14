# The Bridge - Mobile App Design Plan

## Design Philosophy

**"Organic Tech"** — A high-end, minimalist aesthetic that blends natural warmth with cutting-edge technology. The app should feel like a **bespoke gallery** for AI tools, not a utilitarian dashboard.

**Mobile-First Orientation:** Portrait (9:16), optimized for one-handed usage with bottom-heavy navigation and accessible tap targets.

**Apple Human Interface Guidelines (HIG) Compliance:** The app must feel like a first-party iOS app with native gestures, familiar patterns, and smooth transitions.

---

## Color Palette (Organic Tech Theme)

| Token | Light Mode | Dark Mode | Usage |
|-------|-----------|-----------|-------|
| `background` | `#F9F7F4` (Warm Parchment) | `#1A1A1A` (Deep Charcoal) | Screen background |
| `surface` | `#FFFFFF` (Pure White) | `#2A2A2A` (Elevated Charcoal) | Card surfaces |
| `foreground` | `#2C2C2C` (Ink Black) | `#E8E6E3` (Soft White) | Primary text |
| `muted` | `#7A7A7A` (Stone Gray) | `#9A9A9A` (Light Gray) | Secondary text |
| `primary` | `#6B8E7F` (Sage Green) | `#8FAA9E` (Light Sage) | Accent/CTA |
| `border` | `#E0DDD8` (Subtle Beige) | `#3A3A3A` (Dark Border) | Dividers |
| `premium` | `#D4AF37` (Gold) | `#FFD700` (Bright Gold) | Premium vault indicator |

---

## Screen List

### 1. **Home Screen (Main Library)**
**Primary Content:**
- **The Concierge (AMA Bar):** A prominent search input at the top with a subtle glow effect
- **The Library Grid:** A vertically scrollable grid of tool cards (2 columns on mobile)
- **Filter Tabs:** Horizontal scrollable tabs: "All", "Core Library", "Premium Vault"
- **Tool Cards:** Minimalist cards with tool name, category icon, and brief description

**Functionality:**
- Fuzzy search that filters cards in real-time with staggered spring animations
- Tap a card to view tool details (opens detail modal/screen)
- Pull-to-refresh to reload library
- Premium cards have a subtle holographic shimmer effect

**Key User Flow:**
1. User opens app → sees onboarding tour (first time only)
2. User types in search bar → cards filter with smooth animations
3. User taps a card → detail modal appears
4. User swipes down to dismiss modal

---

### 2. **Tool Detail Modal**
**Primary Content:**
- **Tool Name & Icon:** Large, centered at top
- **Description:** Rich text description of the tool
- **Category Tags:** Pill-shaped tags (e.g., "Image Generation", "Writing")
- **External Link Button:** "Visit Tool" CTA button
- **Premium Badge:** Gold badge for premium tools

**Functionality:**
- Modal slides up from bottom with spring animation
- Swipe down to dismiss
- "Visit Tool" opens external link in browser

---

### 3. **Onboarding Tour (Overlay)**
**Primary Content:**
- **Step 1:** "Welcome to The Bridge" — Introduces the app's purpose
- **Step 2:** "The Concierge" — Explains the search bar with an animated example
- **Step 3:** "The Library" — Highlights the tool grid and premium vault

**Functionality:**
- Semi-transparent overlay with spotlight effect on featured elements
- "Next" and "Skip" buttons at bottom
- Stores completion state in AsyncStorage (won't show again)

---

## Key User Flows

### Flow 1: First-Time User Experience
1. User opens app for the first time
2. Onboarding tour overlay appears (3 steps)
3. User taps "Next" through each step or "Skip" to exit
4. Tour dismisses → user sees full library

### Flow 2: Search and Discover
1. User taps search bar at top
2. Keyboard appears, user types "image generation"
3. Cards filter in real-time with staggered fade-in animations
4. User taps a filtered card
5. Detail modal slides up
6. User reads details, taps "Visit Tool"
7. External browser opens

### Flow 3: Browse Premium Vault
1. User taps "Premium Vault" filter tab
2. Grid filters to show only premium tools (gold shimmer effect)
3. User scrolls through premium cards
4. User taps a premium card → detail modal appears

---

## Component Architecture

### Core Components
1. **SearchBar** (`components/SearchBar.tsx`)
   - Fuzzy search input with Fuse.js
   - Emits search query to parent
   - Animated focus state

2. **ToolCard** (`components/ToolCard.tsx`)
   - Displays tool name, icon, category
   - Pressable with scale animation
   - Conditional premium shimmer overlay

3. **HolographicCard** (`components/HolographicCard.tsx`)
   - Premium card variant with gradient shimmer
   - Reacts to scroll position for parallax effect

4. **ToolDetailModal** (`components/ToolDetailModal.tsx`)
   - Bottom sheet modal with tool details
   - Swipe-to-dismiss gesture

5. **OnboardingTour** (`components/OnboardingTour.tsx`)
   - Multi-step overlay with spotlight
   - Stores completion in AsyncStorage

6. **FilterTabs** (`components/FilterTabs.tsx`)
   - Horizontal scrollable tabs
   - Active tab indicator with slide animation

---

## Animation Strategy

**Principles:**
- **Subtle, not bouncy:** Use `withTiming` with easing curves, not aggressive springs
- **Staggered reveals:** Cards fade in with 50ms delay between each
- **Haptic feedback:** Light haptic on card tap, medium on filter change

**Key Animations:**
1. **Card Filter Animation:** Fade out filtered cards (200ms), fade in matching cards with stagger (250ms)
2. **Modal Slide-Up:** TranslateY from bottom with spring (damping: 20, stiffness: 90)
3. **Holographic Shimmer:** Continuous gradient animation on premium cards (2s loop)
4. **Search Bar Focus:** Scale up slightly (1.02) with border glow

---

## Data Structure

**Tool Schema:**
```typescript
interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  isPremium: boolean;
  type: 'core' | 'google' | 'gpt' | 'claude';
  url: string;
  icon?: string; // Optional icon URL
}
```

**Storage:**
- Local JSON file (`data/tools.json`) with 950+ tools
- AsyncStorage for onboarding completion state
- No backend required (local-first app)

---

## Technical Constraints

1. **No Web3/Blockchain:** This is a discovery app, not a crypto app
2. **No User Auth:** No login required, all data is local
3. **No Backend:** All data is stored locally in JSON
4. **Responsive:** Must work on all mobile screen sizes (iPhone SE to iPhone 15 Pro Max)
5. **Performance:** Smooth 60fps scrolling with 950+ cards (use FlatList with virtualization)

---

## Success Metrics

- **Aesthetic:** App looks like a high-end gallery, not a generic tool list
- **Performance:** Smooth animations, no jank during search/filter
- **Usability:** Search is intuitive, cards are easy to tap, modal is easy to dismiss
- **Completeness:** All 950+ tools are included with accurate data
