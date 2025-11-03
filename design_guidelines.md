# Design Guidelines: Secure Learning Platform

## Design Approach

**Hybrid Productivity System** - Drawing from modern development tools and educational platforms:
- **Primary References**: VS Code (editor experience), Linear (clean productivity UI), GitHub (developer-focused clarity), Codecademy (learning pathways)
- **Foundation**: Clean, functional design prioritizing readability, learning efficiency, and developer familiarity
- **Key Principle**: Remove visual friction from the learning experience - every design decision supports comprehension and progress

---

## Typography System

### Font Families
- **Primary (UI/Content)**: Inter or System UI stack (-apple-system, BlinkMacSystemFont, "Segoe UI")
- **Code/Monospace**: JetBrains Mono or Fira Code (via Google Fonts CDN)

### Type Scale & Hierarchy
- **Page Titles**: text-3xl font-bold (lesson titles, dashboard headers)
- **Section Headers**: text-xl font-semibold (module names, section breaks)
- **Subsection Headers**: text-lg font-medium (practice questions, examples)
- **Body Text**: text-base leading-relaxed (lesson explanations, descriptions)
- **Code Inline**: text-sm font-mono (inline code snippets, variables)
- **Code Blocks**: text-sm font-mono leading-relaxed (editor content, examples)
- **UI Labels**: text-sm font-medium (form labels, button text)
- **Metadata/Secondary**: text-sm text-gray-600 (timestamps, completion %, helper text)

---

## Layout System

### Spacing Primitives
**Standardized Tailwind Units: 2, 4, 6, 8, 12, 16**
- Tight spacing: p-2, gap-2 (tags, compact lists)
- Standard spacing: p-4, gap-4 (cards, form fields, button padding)
- Section spacing: p-6, gap-6 (panel padding, card groups)
- Large spacing: p-8, gap-8 (main content areas, dashboard sections)
- Extra spacing: p-12, py-16 (page padding, major section breaks)

### Grid & Container Strategy
- **App Container**: max-w-screen-2xl mx-auto (for dashboard, lesson pages)
- **Content Width**: max-w-4xl (for lesson text content, optimal reading)
- **Dashboard Layouts**: CSS Grid with defined columns
  - Sidebar + Main: `grid-cols-[280px_1fr]` on desktop
  - Admin tables: `grid-cols-12` with responsive column spans
- **Lesson Grid**: `grid-cols-1 lg:grid-cols-2` (content left, editor right)
- **Card Grids**: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` (lesson cards, metrics)

---

## Component Library

### Navigation Components

**Sidebar Navigation** (Student/Admin)
- Fixed left sidebar, full height, 280px wide on desktop
- Collapsible accordion for modules (1-50 lessons grouped)
- Active lesson indicator with subtle accent (border-l-2)
- Progress indicators per module (e.g., "15/20 completed")
- Compact lesson items: py-2 px-4, hover states, checkmark icons for completed

**Top Header**
- Sticky header, h-16, horizontal layout
- Logo/brand left, user profile menu right
- Breadcrumb navigation for lesson context (Module > Lesson Title)
- Day/night mode toggle icon button

### Lesson Page Layout

**Split-View Structure**
- Desktop: Two-column grid `grid-cols-1 lg:grid-cols-2 gap-8`
- Left Panel (Content):
  - Lesson title + metadata (difficulty, time estimate, tags)
  - Learning objectives list
  - Explanation text with clear subsections
  - Code examples in syntax-highlighted blocks
  - Practice questions section
  - Project description
  - Navigation: Previous/Next lesson buttons
- Right Panel (Interactive):
  - Monaco editor with language selector tabs
  - Run/Reset/Save button toolbar
  - Console output area below editor
  - Auto-grader feedback panel (collapsible)

**Mobile**: Stack vertically, editor follows content with sticky toolbar

### Monaco Editor Integration

**Editor Container**
- Border: border border-gray-300, rounded-lg
- Min-height: min-h-[400px] adjustable with resize handle
- Toolbar above editor: bg-gray-100, h-12, flex justify-between
- Language tabs: pill-style active/inactive states
- Action buttons: Run (primary), Reset (secondary), Save (ghost)

**Console/Output Area**
- Below editor, border-t
- Background: bg-gray-900 (terminal aesthetic)
- Text: text-green-400 font-mono text-sm (success), text-red-400 (errors)
- Max-height: max-h-64 overflow-y-auto
- Clear console button in top-right

### Dashboard Components

**Student Dashboard**
- Hero stats row: Grid of metric cards (lessons completed, current streak, total time)
  - Each card: p-6, rounded-lg border, icon + large number + label
- Progress visualization: Linear progress bars per module
- Recent activity timeline: Vertical list with timestamps
- Suggested next lessons: Card grid with thumbnails, titles, difficulty badges

**Admin Dashboard**
- Tab navigation: Lessons | Users | Metrics | Settings
- Data tables with pagination: striped rows, hover states, sortable headers
- Action buttons per row: Edit (ghost), Delete (danger outline)
- Metrics export button: prominent in header
- Lesson CMS: Form with markdown editor (split preview), metadata fields

### Forms & Input Components

**Text Inputs**
- Height: h-12 for text/email/password
- Padding: px-4
- Border: border border-gray-300 rounded-lg
- Focus state: ring-2 ring-blue-500

**Buttons**
- Primary: px-6 py-3 rounded-lg font-medium
- Secondary: border variant with bg-transparent
- Small: px-4 py-2 text-sm
- Icon buttons: w-10 h-10 rounded-full (profile menu, settings)

**Practice Questions**
- Multiple choice: Radio buttons with custom styling, full-width clickable labels
- Code fill-in: Monaco mini-editor or textarea with monospace font
- Auto-grader results: Success/failure badges, expandable test case details

### Cards & Containers

**Lesson Card** (Module overview, dashboard)
- Border: border border-gray-200 rounded-lg
- Padding: p-6
- Hover: hover:shadow-lg transition-shadow
- Content: Icon top-left, title, description snippet, metadata footer
- Progress indicator: Bottom border or circular progress

**Module Accordion**
- Collapsible header: flex justify-between items-center, p-4
- Expanded content: pl-8 (indented lesson list)
- Chevron icon rotation on expand

**Metrics Card**
- Icon + stat layout: flex items-center gap-4
- Large number: text-4xl font-bold
- Label below: text-sm text-gray-600
- Optional trend indicator: small arrow icon + percentage

### Modal & Overlay Patterns

**Admin Lesson Editor Modal**
- Full-screen overlay: fixed inset-0 bg-black/50
- Modal content: max-w-4xl mx-auto my-8, bg-white rounded-xl
- Header with close button
- Scrollable content area
- Footer with Cancel/Save buttons

**Confirmation Dialogs**
- Centered modal: max-w-md
- Icon (warning/info), title, message, action buttons

### Feedback & Status

**Toast Notifications**
- Fixed bottom-right, stacked vertically
- Success/error/info variants
- Auto-dismiss after 5s, manual close button

**Loading States**
- Skeleton loaders for lesson content, cards
- Spinner for code execution (inside Run button)
- Progress indicators for long operations

**Badges**
- Difficulty levels: Pill-shaped, rounded-full px-3 py-1 text-xs
- Completion status: Checkmark icon + "Completed" text
- Tags: Rounded, smaller text, border variant

---

## Responsive Breakpoints

- **Mobile**: Base (< 768px) - Single column, stacked layouts, collapsed sidebar (hamburger menu)
- **Tablet**: md (768px+) - Two-column grids where appropriate, visible sidebar
- **Desktop**: lg (1024px+) - Full split-view, expanded sidebar, multi-column dashboards
- **Wide**: xl (1280px+) - Max container width, generous spacing

---

## Accessibility & Interaction

- **Keyboard Navigation**: Full lesson/module navigation via arrow keys, tab through forms
- **Focus Indicators**: ring-2 ring-offset-2 for all interactive elements
- **Skip Links**: "Skip to content" for screen readers
- **ARIA Labels**: Proper labeling for icons, buttons, dynamic content
- **Color Contrast**: WCAG AA minimum for all text (not specifying colors, but ensure sufficient contrast)

---

## Animation & Transitions (Minimal)

- **Hover States**: transition-colors duration-200 for buttons, links
- **Panel Slides**: Sidebar expand/collapse, accordion open/close (transform translate)
- **NO animations**: Code execution, page transitions, loading spinners (functional only)
- **Focus**: Instant, no animation

---

## Image Strategy

**No Hero Images** - This is a functional learning application, not a marketing site.

**Functional Images Only**:
- User avatars: Circular, 40px (header), 32px (sidebar)
- Lesson thumbnails: Optional illustration/diagram if it aids comprehension (max 200px square)
- Admin placeholder: Empty state illustrations for zero-data states
- Icons: Use Heroicons or Lucide React consistently throughout

---

## Special Considerations

**Code Syntax Highlighting**: Monaco provides default VS Code themes - use "vs-dark" for dark mode, "vs-light" for light mode

**Progress Visualization**: Linear progress bars (h-2 rounded-full) with percentage labels, not circular/fancy

**Lesson Content Formatting**: Clear visual separation between explanation text, code examples (bg-gray-50 p-4), practice questions (border-l-4), and projects (bg-blue-50 p-6)

**Admin CMS**: Form-heavy interface - prioritize clarity, label-input proximity, inline validation feedback

**Mobile Editor**: Consider bottom sheet or full-screen modal for code editing on small screens for better usability