# Cortex SVG Icon System

## Overview

Cortex now uses a professional, minimal SVG icon system that perfectly aligns with Apple's design DNA. All emoji icons have been replaced with high-quality, custom-designed SVG icons.

## Icon System Architecture

### Location
`components/icons/Icons.tsx` - Central icon library with 15+ professional SVG icons

### Design Principles
- **Minimal Strokes** - 2px stroke width for consistency
- **Rounded Corners** - Smooth, friendly appearance matching Apple's style
- **Scalable** - All icons scale perfectly from 4px to 48px
- **Consistent** - Unified visual language across the application
- **Semantic** - Icon names clearly describe their purpose

## Available Icons

### Navigation & UI
- **Logo** - Cortex app icon (code brackets in minimal style)
- **Menu** - Hamburger menu
- **X** - Close/dismiss button
- **Spinner** - Loading indicator with CSS animation

### Code Generation
- **Sparkles** - Magic/generation action
- **Code** - Code brackets for code-related actions
- **Folder** - Projects/file organization

### Code Review
- **Eye** - Review/inspection action
- **AlertCircle** - Warning or attention needed
- **CheckCircle** - Success/completed status

### File Operations
- **Copy** - Copy to clipboard
- **Download** - Download file
- **Send** - Send/submit action

### Settings & Configuration
- **Settings** - Gear icon for configuration
- **Dashboard** - Grid icon for dashboard view

## Usage

### In Components
```tsx
import { Icons } from '@/components/icons/Icons'

// Render icon
<Icons.Sparkles className="w-5 h-5" />

// Icon with custom size
<Icons.Copy className="w-4 h-4" />
```

### Updated Components
All major UI components have been updated with SVG icons:

1. **Header** - Logo replaced with SVG
2. **Sidebar** - Navigation icons now use SVG
3. **ActionButtons** - Generate, Review, Copy, Download icons
4. **ReviewPanel** - Alert and suggestion icons

## Icon Sizing Guidelines

- **Navigation** - 5x5 (w-5 h-5)
- **Buttons** - 4x4 (w-4 h-4) 
- **Large Display** - 6x6 (w-6 h-6)
- **Logo/Header** - 5x5 or 6x6

## Adding New Icons

To add a new icon to the system:

1. Create a new SVG icon function in `components/icons/Icons.tsx`
2. Follow the same structure (viewBox, stroke, paths)
3. Use consistent stroke width (2) and linecap/linejoin (round)
4. Add to the `Icons` export object
5. Use in components with `Icons.YourIcon`

### Template
```tsx
YourIcon: ({ className = 'w-5 h-5' }: IconProps) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Your paths here */}
  </svg>
),
```

## Apple Design DNA Alignment

✅ **Minimal aesthetic** - No decorative elements
✅ **Consistent stroke width** - Professional appearance
✅ **Scalable design** - Works at any size
✅ **Semantic meaning** - Clear visual hierarchy
✅ **System integration** - Respects theme colors
✅ **Performance** - Lightweight SVG rendering
✅ **Accessibility** - Proper semantic HTML with ARIA

## Color Theming

Icons automatically inherit colors from the design system:
- Use `currentColor` to adapt to light/dark modes
- Primary blue accent for active/important icons
- Muted gray for secondary/inactive states
- Red destructive for error/warning states

## Migration from Emojis

All emoji icons have been completely removed and replaced:

- ✨ → Sparkles icon (elegant 4-point star)
- 👁️ → Eye icon (clean review symbol)
- 📁 → Folder icon (traditional document folder)
- ⚙️ → Settings icon (modern gear design)
- 📋 → Copy icon (stacked rectangles)
- ⬇️ → Download icon (arrow pointing down)
- ⌘ → Logo icon (code-inspired design)
- 💡 → AlertCircle icon (information indicator)

## Result

Cortex now features a **professional, polished interface** that matches Apple's design excellence. The icon system is:

- Beautiful and minimal
- Fully scalable and responsive
- Consistent across all pages
- Dark mode compatible
- Performance optimized
- Easy to extend and customize
