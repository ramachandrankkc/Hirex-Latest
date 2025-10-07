# HireX Recruitment Portal - Design Guidelines

## Design Approach

**Selected Approach:** Design System-Based (Enterprise Productivity)

**Primary Inspiration:** Linear + Ant Design hybrid
- Linear's clean typography and modern minimalism for clarity
- Ant Design's robust enterprise patterns for data-heavy interfaces
- Professional, efficient aesthetic suitable for HR workflows

**Key Principles:**
- Clarity over decoration
- Efficient information density
- Trust-building professionalism
- Seamless multi-step workflows

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary):**
- Background: 222 15% 11% (rich dark)
- Surface: 222 13% 15% (elevated cards)
- Border: 222 13% 20% (subtle separation)
- Primary: 217 91% 60% (professional blue)
- Success: 142 71% 45% (form completion)
- Warning: 38 92% 50% (validation alerts)
- Text Primary: 210 40% 98%
- Text Secondary: 215 20% 65%

**Light Mode:**
- Background: 0 0% 100%
- Surface: 0 0% 98%
- Border: 220 13% 91%
- Primary: 217 91% 60% (consistent)
- Text Primary: 222 47% 11%
- Text Secondary: 215 16% 47%

### B. Typography

**Font Stack:**
- Primary: 'Inter' via Google Fonts CDN
- Monospace: 'JetBrains Mono' for IDs/codes

**Scale:**
- Hero/Page Titles: text-3xl font-semibold (30px)
- Section Headers: text-xl font-semibold (20px)
- Card Titles: text-lg font-medium (18px)
- Body: text-base (16px)
- Labels: text-sm font-medium (14px)
- Helper Text: text-xs text-muted (12px)

### C. Layout System

**Spacing Units:** Tailwind's 4, 6, 8, 12, 16, 24 scale
- Component padding: p-6
- Section gaps: space-y-8
- Card spacing: p-6 with gap-4 internal
- Form fields: space-y-6

**Container Strategy:**
- Dashboard: max-w-7xl mx-auto px-6
- Forms: max-w-4xl mx-auto px-6
- Modals: max-w-2xl

### D. Component Library

**Navigation:**
- Top bar: Fixed header with logo, navigation, user profile
- Breadcrumbs: Show form step progress with step numbers
- Sidebar (optional): Collapsible department/filter navigation

**Multi-Step Form Wizard:**
- Progress indicator: Horizontal step tracker with completed/active/upcoming states
- Step counter: "Step 3 of 6" prominently displayed
- Card-based steps: Each step in elevated card (shadow-lg)
- Navigation bar: Sticky bottom bar with Prev/Next/Save & Continue buttons clearly separated
- Field grouping: Related fields in subtle bordered sections

**Form Inputs:**
- Text fields: Consistent height (h-10), rounded-md, border focus states
- Dropdowns: Custom select with chevron icon, searchable for long lists
- Multi-select: Tag-based with chip removal
- Date pickers: Calendar overlay with range selection capability
- Textareas: Minimum 4 rows, resizable
- Number inputs: Stepper buttons for increment/decrement

**Dashboard Components:**
- Filter bar: Sticky top filters with clear/apply actions
- Search: Prominent global search with icon and keyboard shortcut hint
- Requisition cards: Grid layout (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
  - Status badge: Colored pill (Draft/Submitted/Approved with appropriate colors)
  - Quick actions: Icon buttons (Edit/View/Delete) visible on hover
  - Expandable details: Accordion-style inline expansion
- Summary widgets: 3-column stat cards with icons and trend indicators

**Data Display:**
- Tables: Zebra striping, sortable columns, row hover states
- Badges: Rounded-full for status, different variants for priority
- Empty states: Illustrated placeholder with actionable CTA
- Loading states: Skeleton screens matching content structure

**Buttons:**
- Primary: bg-primary text-white rounded-md px-4 py-2
- Secondary: border border-primary text-primary (outline)
- Danger: bg-red-600 for destructive actions
- Ghost: Transparent with hover background for tertiary actions
- Icon buttons: square with centered icon, subtle hover state

**Modals & Overlays:**
- Modal: Centered overlay with backdrop blur
- Toast notifications: Top-right positioned, auto-dismiss
- Confirmation dialogs: Clear action buttons with danger styling for destructive actions

### E. Animations

**Minimal, Purposeful Motion:**
- Page transitions: Simple fade (200ms)
- Card hover: Subtle lift with shadow (150ms)
- Button interactions: Quick scale feedback (100ms)
- Dropdown/Modal: Slide fade-in (200ms)
- Form validation: Shake animation for errors
- **No decorative animations** - focus on functional feedback

## Screen-Specific Guidelines

### Create Job Requisition
- Full-width wizard layout
- Progress bar spans full width above card
- Form fields: 2-column grid on desktop, stack on mobile
- Conditional fields: Smooth height transition when revealed
- Validation errors: Inline below field with red text and icon
- Draft indicator: Subtle "Last saved" timestamp in header

### Dashboard
- Header: Search + Create button + Filter toggle
- Filter panel: Collapsible sidebar or dropdown overlay
- Card grid: Responsive (1/2/3 columns)
- Quick stats: Sticky at top, 3-card layout
- Pagination: Bottom-centered with page size selector

### Profile Screen
- 2-column layout: Avatar/basic info left, detailed fields right
- Edit mode: Inline editing with clear save/cancel actions
- Form validation: Real-time with debounce
- Avatar upload: Drag-drop zone with preview

## Critical UI Patterns

**Conditional Logic Indicators:**
- Onsite vs Offshore: Toggle or segmented control at form start
- Dependent fields: Fade in with subtle highlight animation
- Step 6 visibility: Clear messaging when skipped for Offshore

**Draft Management:**
- Auto-save indicator: "Saving..." → "Saved" with checkmark
- Draft recovery: Banner at top with "Continue editing" CTA
- Data persistence: No data loss on navigation

**Validation Strategy:**
- Step validation: Only on final submit, not during navigation
- Error summary: Sticky card listing all errors with jump-to links
- Field-level: Red border + icon + message
- Success state: Green checkmark for completed steps

**Accessibility:**
- All dark mode inputs: Consistent background treatment
- Focus indicators: 2px blue ring (ring-2 ring-primary)
- ARIA labels: Descriptive for screen readers
- Keyboard navigation: Tab order follows visual flow

This design creates a professional, efficient HR tool that balances information density with visual clarity, ensuring smooth workflows for requisition management.