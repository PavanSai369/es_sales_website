# Figma Design Specifications

Since Figma files cannot be generated programmatically, this document provides complete specifications for recreating the design in Figma.

---

## Design System Setup

### Color Styles

Create the following color styles in Figma:

```
Primary/
├── primary-50:  #ECFEFF
├── primary-100: #CFFAFE
├── primary-200: #A5F3FC
├── primary-300: #67E8F9
├── primary-400: #22D3EE
├── primary-500: #06B6D4
├── primary-600: #0891B2 ← Main Primary
├── primary-700: #0E7490
├── primary-800: #155E75
├── primary-900: #164E63

Accent/
├── accent-50:  #FFF7ED
├── accent-100: #FFEDD5
├── accent-200: #FED7AA
├── accent-300: #FDBA74
├── accent-400: #FB923C
├── accent-500: #F97316 ← Main Accent
├── accent-600: #EA580C
├── accent-700: #C2410C

Neutral/
├── neutral-50:  #F8FAFC ← Light BG
├── neutral-100: #F1F5F9
├── neutral-200: #E2E8F0
├── neutral-300: #CBD5E1
├── neutral-400: #94A3B8
├── neutral-500: #64748B
├── neutral-600: #475569 ← Body Text
├── neutral-700: #334155
├── neutral-800: #1E293B
├── neutral-900: #0F172A ← Headings

Semantic/
├── success: #22C55E
├── warning: #EAB308
├── error:   #EF4444
├── info:    #3B82F6
```

### Typography Styles

**Font Family:** Inter (Google Fonts)

```
Headings/
├── H1: Inter Bold 60px / Line Height 1.1
├── H1-Mobile: Inter Bold 36px / Line Height 1.1
├── H2: Inter Bold 48px / Line Height 1.2
├── H2-Mobile: Inter Bold 30px / Line Height 1.2
├── H3: Inter Semibold 30px / Line Height 1.3
├── H3-Mobile: Inter Semibold 24px / Line Height 1.3
├── H4: Inter Semibold 24px / Line Height 1.4

Body/
├── Body Large: Inter Regular 20px / Line Height 1.6
├── Body: Inter Regular 16px / Line Height 1.6
├── Body Small: Inter Regular 14px / Line Height 1.5
├── Caption: Inter Medium 12px / Line Height 1.4

Labels/
├── Button: Inter Semibold 16px
├── Label: Inter Medium 14px
├── Overline: Inter Semibold 12px / Uppercase / Tracking 0.1em
```

### Spacing Grid

Use 8px grid system. Key spacing values:
- 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 80px, 96px

### Corner Radius

- Small (inputs, badges): 8px
- Medium (cards, buttons): 12px
- Large (sections): 16px / 24px
- Full (avatars, pills): 9999px

---

## Frame Sizes

### Desktop (1440×900 base)
- Container max-width: 1280px
- Side padding: 80px

### Tablet (768×1024)
- Container: Full width
- Side padding: 32px

### Mobile (360×800)
- Container: Full width
- Side padding: 16px

---

## Component Specifications

### Button - Primary

**Desktop:**
```
Width: Auto (min 120px)
Height: 48px
Padding: 14px 32px
Background: primary-600
Text: White, Button style
Border Radius: 8px
Shadow: 0 1px 2px rgba(0,0,0,0.05)

Hover State:
├── Background: primary-700
├── Shadow: 0 4px 12px rgba(0,0,0,0.1)

Focus State:
├── Ring: 2px primary-400
├── Ring Offset: 2px

Disabled State:
├── Opacity: 50%
```

**Mobile:**
```
Height: 48px
Padding: 12px 24px
```

### Button - Secondary

```
Background: White
Border: 2px solid primary-600
Text: primary-600
Other specs same as Primary

Hover:
├── Background: primary-50
```

### Button - Accent

```
Background: accent-500
Text: White

Hover:
├── Background: accent-600
```

### Card

```
Background: White
Border: 1px solid neutral-200
Border Radius: 12px
Padding: 32px (desktop), 24px (mobile)
Shadow: 0 1px 3px rgba(0,0,0,0.1)

Hover (if interactive):
├── Shadow: 0 4px 12px rgba(0,0,0,0.1)
├── Transform: translateY(-4px)
```

### Feature Card

```
Layout: Vertical center
Icon Container: 64px circle, primary-100 bg
Icon: 32px, primary-600 color
Title: H3 style, center aligned
Description: Body style, neutral-600, center
Spacing: 16px between elements
```

### Testimonial Card

```
Quote Icon: 32px, primary-500
Quote Text: Body Large, italic, neutral-700
Avatar: 56px circle with 2px primary-100 border
Name: Body, Semibold, neutral-900
Role: Body Small, neutral-600
Org: Body Small, primary-600
```

### Input Field

```
Height: 48px
Padding: 12px 16px
Border: 1px solid neutral-300
Border Radius: 8px
Background: White
Text: Body style

Focus:
├── Border: primary-500
├── Ring: 2px primary-500 (inner)

Error:
├── Border: error
├── Background: red-50
```

---

## Page Layouts

### Hero Section (Desktop)

```
┌────────────────────────────────────────────────────────────┐
│ [Full-width background image with dark overlay]            │
│                                                            │
│            ┌──────────────────────────────────┐            │
│            │ [Trust badge - pill shape]       │            │
│            └──────────────────────────────────┘            │
│                                                            │
│     Safe, clean drinking water at low cost.                │
│              [H1, white, center]                           │
│                                                            │
│     Affordable sensors that detect contamination...        │
│              [Body Large, white/90, center]                │
│                                                            │
│        [Request Demo]  [Watch Video]                       │
│        [Accent btn]    [Outline btn]                       │
│                                                            │
│            ┌──────────────────────────────────┐            │
│            │                                  │            │
│            │    [Video Thumbnail]             │            │
│            │       [Play button]              │            │
│            │                                  │            │
│            └──────────────────────────────────┘            │
│                                                            │
│                      [Scroll indicator]                    │
└────────────────────────────────────────────────────────────┘
```

### Hero Section (Mobile)

```
┌────────────────────────────┐
│ [Background + overlay]     │
│                            │
│    [Trust badge]           │
│                            │
│  Safe, clean drinking      │
│  water at low cost.        │
│  [H1-Mobile, center]       │
│                            │
│  Affordable sensors...     │
│  [Body, center]            │
│                            │
│    [Request Demo]          │
│    [Full-width btn]        │
│                            │
│    [Watch Video]           │
│    [Full-width btn]        │
│                            │
│   ┌──────────────────┐     │
│   │ [Video thumb]    │     │
│   └──────────────────┘     │
│                            │
│         ↓                  │
└────────────────────────────┘
```

### Features Section (Desktop)

```
┌────────────────────────────────────────────────────────────┐
│                     [Overline: Features]                   │
│                     [H2: Everything You Need]              │
│                     [Subtext]                              │
│                                                            │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐       │
│  │ [Icon]  │  │ [Icon]  │  │ [Icon]  │  │ [Icon]  │       │
│  │ Title   │  │ Title   │  │ Title   │  │ Title   │       │
│  │ Desc    │  │ Desc    │  │ Desc    │  │ Desc    │       │
│  └─────────┘  └─────────┘  └─────────┘  └─────────┘       │
│                                                            │
│                    [Product Image]                         │
│                  [Simple to install]                       │
└────────────────────────────────────────────────────────────┘
```

### Features Section (Mobile)

```
┌────────────────────────────┐
│  [Overline]                │
│  [H2-Mobile]               │
│  [Subtext]                 │
│                            │
│  ┌──────────────────────┐  │
│  │     [Icon]           │  │
│  │     Title            │  │
│  │     Description      │  │
│  └──────────────────────┘  │
│                            │
│  ┌──────────────────────┐  │
│  │     [Icon]           │  │
│  │     Title            │  │
│  │     Description      │  │
│  └──────────────────────┘  │
│                            │
│  [... 2 more cards]        │
└────────────────────────────┘
```

### Pricing Section

```
Desktop: 3-column grid with middle card elevated
Mobile: Stack vertically, featured card first

Featured card has:
├── Border: 2px primary-500
├── Background: primary-50/50
├── Badge: "Best Value" pill at top
```

---

## Component States

### Buttons
- Default
- Hover
- Focus
- Active
- Disabled

### Inputs
- Default
- Focus
- Filled
- Error
- Disabled

### Cards
- Default
- Hover (if interactive)

### Links
- Default
- Hover
- Focus
- Visited

---

## Animation Specs

For prototyping in Figma:

### Hover Transitions
- Duration: 150ms
- Easing: Ease-in-out

### Page Transitions
- Duration: 300ms
- Easing: Ease-out

### Scroll Animations
- Trigger: On scroll into view
- Effect: Fade up 20px
- Duration: 400ms
- Stagger: 100ms between items

---

## Export Settings

### Images
- Format: PNG or JPG
- Scale: 1x, 2x, 3x

### Icons
- Format: SVG
- Stroke width: 1.5px

### Assets for Development
- Use "Mark for Export" on all components
- Include design tokens in handoff

---

## Figma Organization

### Pages
1. 🎨 Design System
2. 📱 Mobile (360px)
3. 📱 Tablet (768px)
4. 🖥️ Desktop (1440px)
5. 🧩 Components
6. 📝 Annotations

### Layers Naming
- Use BEM-style: `section/component/element--modifier`
- Example: `hero/cta/button--primary`

### Auto Layout
- Use auto layout for all responsive components
- Set proper constraints for resize behavior
