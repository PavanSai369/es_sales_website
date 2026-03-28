# Design Handoff Notes

## Project Overview

**Project:** Aquatech Marketing Website
**Version:** 1.0
**Last Updated:** 2024
**Designer/Developer:** [Your Name]

---

## Design System

### Color Tokens

```css
:root {
  /* Primary Colors */
  --color-primary-50: #ecfeff;
  --color-primary-100: #cffafe;
  --color-primary-200: #a5f3fc;
  --color-primary-300: #67e8f9;
  --color-primary-400: #22d3ee;
  --color-primary-500: #06b6d4;
  --color-primary-600: #0891b2;  /* Main primary */
  --color-primary-700: #0e7490;
  --color-primary-800: #155e75;
  --color-primary-900: #164e63;
  
  /* Accent Colors (Orange) */
  --color-accent-50: #fff7ed;
  --color-accent-100: #ffedd5;
  --color-accent-200: #fed7aa;
  --color-accent-300: #fdba74;
  --color-accent-400: #fb923c;
  --color-accent-500: #f97316;  /* Main accent */
  --color-accent-600: #ea580c;
  --color-accent-700: #c2410c;
  --color-accent-800: #9a3412;
  --color-accent-900: #7c2d12;
  
  /* Neutral Colors */
  --color-neutral-50: #f8fafc;
  --color-neutral-100: #f1f5f9;
  --color-neutral-200: #e2e8f0;
  --color-neutral-300: #cbd5e1;
  --color-neutral-400: #94a3b8;
  --color-neutral-500: #64748b;
  --color-neutral-600: #475569;
  --color-neutral-700: #334155;
  --color-neutral-800: #1e293b;
  --color-neutral-900: #0f172a;
  
  /* Semantic Colors */
  --color-success: #22c55e;
  --color-warning: #eab308;
  --color-error: #ef4444;
  --color-info: #3b82f6;
  
  /* Background Colors */
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --bg-dark: #0f172a;
}
```

### Tailwind Config Classes

```javascript
// Primary: cyan-600 (#0891b2)
// Accent: orange-500 (#f97316)
// Background: white, slate-50
// Text: slate-900, slate-600
```

---

## Typography

### Font Families

**Headings:** Inter (Bold 700, Semibold 600)
- Source: Google Fonts
- Fallback: system-ui, -apple-system, sans-serif

**Body:** Inter (Regular 400, Medium 500)
- Source: Google Fonts
- Fallback: system-ui, -apple-system, sans-serif

### Font Loading

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

### Type Scale

| Element | Size (Mobile) | Size (Desktop) | Weight | Line Height |
|---------|---------------|----------------|--------|-------------|
| H1 | 36px / 2.25rem | 60px / 3.75rem | 700 | 1.1 |
| H2 | 30px / 1.875rem | 48px / 3rem | 700 | 1.2 |
| H3 | 24px / 1.5rem | 30px / 1.875rem | 600 | 1.3 |
| H4 | 20px / 1.25rem | 24px / 1.5rem | 600 | 1.4 |
| Body Large | 18px / 1.125rem | 20px / 1.25rem | 400 | 1.6 |
| Body | 16px / 1rem | 16px / 1rem | 400 | 1.6 |
| Small | 14px / 0.875rem | 14px / 0.875rem | 400 | 1.5 |
| Caption | 12px / 0.75rem | 12px / 0.75rem | 500 | 1.4 |

---

## Spacing System

Based on 4px grid:

| Token | Value | Usage |
|-------|-------|-------|
| space-1 | 4px | Tight spacing |
| space-2 | 8px | Icon gaps |
| space-3 | 12px | Small gaps |
| space-4 | 16px | Default gap |
| space-5 | 20px | Medium gap |
| space-6 | 24px | Section padding |
| space-8 | 32px | Large gap |
| space-10 | 40px | Section margins |
| space-12 | 48px | Between sections |
| space-16 | 64px | Desktop sections |
| space-20 | 80px | Large sections |
| space-24 | 96px | Hero padding |

---

## Breakpoints

| Name | Min Width | Container | Usage |
|------|-----------|-----------|-------|
| Mobile | 0px | 100% - 32px | Phones |
| sm | 640px | 608px | Large phones |
| md | 768px | 736px | Tablets |
| lg | 1024px | 992px | Small desktops |
| xl | 1280px | 1216px | Desktops |
| 2xl | 1536px | 1472px | Large screens |

---

## Component Specifications

### Buttons

#### Primary Button
```
Background: cyan-600 (#0891b2)
Text: white
Padding: 12px 24px (mobile), 14px 32px (desktop)
Border Radius: 8px
Font: 16px/600 Inter
Min Height: 48px (44px touch target + padding)
Hover: cyan-700 (#0e7490)
Focus: 2px cyan-400 ring
```

#### Secondary Button
```
Background: transparent
Border: 2px solid cyan-600
Text: cyan-600
Padding: 10px 22px
Border Radius: 8px
Hover: cyan-50 background
```

#### Accent Button
```
Background: orange-500 (#f97316)
Text: white
Same dimensions as primary
Hover: orange-600 (#ea580c)
```

### Cards

```
Background: white
Border: 1px solid slate-200
Border Radius: 12px
Padding: 24px (mobile), 32px (desktop)
Shadow: 0 1px 3px rgba(0,0,0,0.1)
Hover Shadow: 0 4px 12px rgba(0,0,0,0.1)
```

### Form Inputs

```
Height: 48px
Border: 1px solid slate-300
Border Radius: 8px
Padding: 12px 16px
Font: 16px Inter
Focus: 2px cyan-500 ring
Error: red-500 border, red-50 background
```

---

## Icon Specifications

### Icon Set
Using Heroicons (MIT License)
- Style: Outline (24px)
- Stroke: 1.5px

### Custom Icons Needed
- Water drop with sensor
- Alert bell with water
- Shield with checkmark
- Community people

### Icon Sizes
| Context | Size |
|---------|------|
| Navigation | 24px |
| Feature cards | 48px |
| Infographic | 64px |
| Hero decorative | 80px+ |

---

## Image Specifications

### Hero Image
- **Dimensions:** 1920x1080px (desktop), 768x1024px (mobile)
- **Format:** WebP with JPEG fallback
- **Content:** Rural family with clean water, natural lighting
- **Overlay:** Dark gradient (rgba(15,23,42,0.6)) for text readability

### Product Image
- **Dimensions:** 800x600px
- **Format:** WebP with PNG fallback (for transparency)
- **Content:** Water sensor device, clean background

### Testimonial Portraits
- **Dimensions:** 200x200px
- **Format:** WebP
- **Style:** Circular crop, natural photos

### Partner Logos
- **Dimensions:** 200x80px max
- **Format:** SVG preferred, PNG fallback
- **Style:** Monochrome or grayscale

---

## Animation Guidelines

### Transitions
```css
/* Default transition */
transition: all 150ms ease-in-out;

/* Button hover */
transition: background-color 150ms ease-in-out, transform 150ms ease-in-out;

/* Card hover */
transition: box-shadow 200ms ease-in-out, transform 200ms ease-in-out;
```

### Scroll Animations (Optional)
- Fade in from bottom: 20px offset, 400ms duration
- Stagger: 100ms between items
- Respect prefers-reduced-motion

### Hover States
- Buttons: Scale 1.02, color shift
- Cards: Lift shadow, subtle scale 1.01
- Links: Underline animation

---

## Export Specifications

### Images
| Type | Format | Quality |
|------|--------|---------|
| Photos | WebP | 80-85% |
| Logos | SVG | N/A |
| Icons | SVG | N/A |
| Favicons | PNG | 100% |

### Favicon Set
- favicon.ico (32x32)
- apple-touch-icon.png (180x180)
- favicon-32x32.png
- favicon-16x16.png
- site.webmanifest

### Social Images
- og-image.jpg (1200x630)
- twitter-card.jpg (1200x600)

---

## File Organization

```
public/
├── images/
│   ├── hero/
│   │   ├── hero-desktop.webp
│   │   └── hero-mobile.webp
│   ├── product/
│   │   └── sensor-device.webp
│   ├── testimonials/
│   │   ├── person-1.webp
│   │   ├── person-2.webp
│   │   └── person-3.webp
│   └── partners/
│       └── [partner-logos].svg
├── icons/
│   └── [icon-name].svg
└── favicon/
    └── [favicon-files]

src/
├── components/
│   ├── ui/           # Reusable components
│   ├── sections/     # Page sections
│   └── layout/       # Header, Footer
├── styles/
│   └── globals.css
└── assets/
    └── fonts/
```

---

## Development Notes

### Tech Stack
- React 18 + Vite
- Tailwind CSS 3.x
- TypeScript (optional)

### Build Commands
```bash
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview production build
```

### Environment Variables
```
VITE_GA_ID=G-XXXXXXXXXX
VITE_API_URL=https://api.aquatech.example
```

### Third-Party Services
- Analytics: Google Analytics 4
- Forms: Formspree or Netlify Forms
- CMS: Netlify CMS or Sanity (future)
- Hosting: Netlify or Vercel

---

## Quality Assurance

### Pre-Launch Checklist
- [ ] All links functional
- [ ] Forms tested
- [ ] Cross-browser tested
- [ ] Mobile responsive
- [ ] Images optimized
- [ ] Lighthouse scores met
- [ ] Analytics configured
- [ ] 404 page created
- [ ] Favicon installed
- [ ] SSL certificate active

### Post-Launch Monitoring
- Core Web Vitals (Search Console)
- Error tracking (Sentry)
- Uptime monitoring
- Form submission alerts
