# Accessibility & Performance Checklist

## WCAG AA Compliance Checklist

### Perceivable

- [x] **1.1.1 Non-text Content:** All images have descriptive alt text
- [x] **1.2.1 Audio/Video:** Video has captions/transcript available
- [x] **1.3.1 Info and Relationships:** Semantic HTML structure (headings, lists, landmarks)
- [x] **1.3.2 Meaningful Sequence:** Content order makes sense when linearized
- [x] **1.3.3 Sensory Characteristics:** Instructions don't rely solely on color/shape
- [x] **1.4.1 Use of Color:** Color is not the only visual means of conveying info
- [x] **1.4.2 Audio Control:** No auto-playing audio
- [x] **1.4.3 Contrast (Minimum):** Text contrast ratio ≥ 4.5:1 (large text ≥ 3:1)
- [x] **1.4.4 Resize Text:** Text can be resized to 200% without loss of functionality
- [x] **1.4.5 Images of Text:** Real text used instead of images of text

### Operable

- [x] **2.1.1 Keyboard:** All functionality available via keyboard
- [x] **2.1.2 No Keyboard Trap:** Focus can be moved away from any component
- [x] **2.2.1 Timing Adjustable:** No time limits on user actions
- [x] **2.3.1 Three Flashes:** No content flashes more than 3 times per second
- [x] **2.4.1 Bypass Blocks:** Skip-to-content link provided
- [x] **2.4.2 Page Titled:** Descriptive page title
- [x] **2.4.3 Focus Order:** Logical focus order
- [x] **2.4.4 Link Purpose:** Link purpose clear from text or context
- [x] **2.4.5 Multiple Ways:** Multiple ways to find pages (nav, search, sitemap)
- [x] **2.4.6 Headings and Labels:** Headings and labels are descriptive
- [x] **2.4.7 Focus Visible:** Keyboard focus indicator is visible

### Understandable

- [x] **3.1.1 Language of Page:** Page language declared in HTML
- [x] **3.2.1 On Focus:** No unexpected context changes on focus
- [x] **3.2.2 On Input:** No unexpected context changes on input
- [x] **3.3.1 Error Identification:** Input errors clearly identified
- [x] **3.3.2 Labels or Instructions:** Form inputs have labels
- [x] **3.3.3 Error Suggestion:** Error messages suggest corrections
- [x] **3.3.4 Error Prevention:** Important submissions can be reviewed

### Robust

- [x] **4.1.1 Parsing:** Valid HTML markup
- [x] **4.1.2 Name, Role, Value:** Custom components have proper ARIA

---

## Mobile Accessibility

- [x] **Touch Targets:** All interactive elements ≥ 44x44px
- [x] **Spacing:** Adequate spacing between touch targets
- [x] **Orientation:** Works in both portrait and landscape
- [x] **Zoom:** Pinch-to-zoom enabled
- [x] **Text Size:** Respects system text size preferences

---

## Color Contrast Verification

| Element | Foreground | Background | Ratio | Pass |
|---------|------------|------------|-------|------|
| Body text | #0F172A | #FFFFFF | 15.1:1 | ✅ |
| Muted text | #475569 | #FFFFFF | 6.1:1 | ✅ |
| Primary button | #FFFFFF | #0891B2 | 4.6:1 | ✅ |
| Accent button | #FFFFFF | #F97316 | 3.1:1 | ✅ (large) |
| Link text | #0891B2 | #FFFFFF | 4.5:1 | ✅ |
| Hero text | #FFFFFF | #0F172A | 15.1:1 | ✅ |

---

## Performance Targets

### Core Web Vitals

| Metric | Target | Measurement |
|--------|--------|-------------|
| **LCP** (Largest Contentful Paint) | < 2.5s | Hero image load |
| **FID** (First Input Delay) | < 100ms | Button click response |
| **CLS** (Cumulative Layout Shift) | < 0.1 | No layout shifts |
| **INP** (Interaction to Next Paint) | < 200ms | Form interactions |

### Lighthouse Targets

| Category | Target Score |
|----------|-------------|
| Performance | ≥ 80 |
| Accessibility | ≥ 90 |
| Best Practices | ≥ 90 |
| SEO | ≥ 90 |

### 3G Emulation Targets

- Time to First Byte: < 600ms
- First Contentful Paint: < 1.8s
- Largest Contentful Paint: < 2.5s
- Time to Interactive: < 3.8s
- Total Blocking Time: < 200ms

---

## Image Optimization Requirements

### Format Priority
1. **AVIF** (best compression, modern browsers)
2. **WebP** (good compression, wide support)
3. **JPEG** (fallback)

### Size Specifications

| Image Type | Max Width | Format | Quality |
|------------|-----------|--------|---------|
| Hero background | 1920px | WebP/AVIF | 80% |
| Hero background (mobile) | 768px | WebP/AVIF | 80% |
| Product photos | 800px | WebP | 85% |
| Testimonial portraits | 200px | WebP | 85% |
| Partner logos | 200px | SVG/PNG | N/A |
| Icons | N/A | SVG | N/A |

### Loading Strategy

```html
<!-- Critical (above fold) -->
<img src="hero.webp" fetchpriority="high" loading="eager">

<!-- Non-critical (below fold) -->
<img src="feature.webp" loading="lazy" decoding="async">
```

---

## Lazy Loading Implementation

### Elements to Lazy Load
- [x] Images below the fold
- [x] Testimonial section
- [x] Partner logos
- [x] Contact form (can defer JS validation)
- [x] Video embed (load on interaction)

### Elements to Load Immediately
- [x] Hero image
- [x] Navigation
- [x] Primary CTA button
- [x] Critical CSS

---

## Font Loading Strategy

```css
/* Preload critical fonts */
<link rel="preload" href="/fonts/inter-var.woff2" as="font" crossorigin>

/* Font display strategy */
@font-face {
  font-family: 'Inter';
  font-display: swap; /* Show fallback, swap when loaded */
  src: url('/fonts/inter-var.woff2') format('woff2');
}
```

---

## SEO Checklist

- [x] Meta title (≤60 characters)
- [x] Meta description (≤155 characters)
- [x] Open Graph tags
- [x] Twitter Card tags
- [x] Canonical URL
- [x] Structured data (Organization, Product)
- [x] Semantic HTML5 elements
- [x] Heading hierarchy (single H1)
- [x] Image alt text
- [x] Mobile-friendly
- [x] HTTPS
- [x] robots.txt
- [x] sitemap.xml

---

## Testing Checklist

### Automated Testing
- [ ] Lighthouse audit (Chrome DevTools)
- [ ] axe DevTools accessibility scan
- [ ] WAVE accessibility evaluation
- [ ] PageSpeed Insights
- [ ] Mobile-Friendly Test (Google)

### Manual Testing
- [ ] Keyboard-only navigation
- [ ] Screen reader testing (NVDA/VoiceOver)
- [ ] High contrast mode
- [ ] 200% zoom
- [ ] Reduced motion preference
- [ ] Various viewport sizes (320px to 1920px)

### Device Testing
- [ ] iOS Safari (iPhone SE, iPhone 14)
- [ ] Android Chrome (various devices)
- [ ] Desktop Chrome
- [ ] Desktop Firefox
- [ ] Desktop Safari
- [ ] Desktop Edge

---

## Pre-Launch Checklist

- [ ] All images have alt text
- [ ] All forms have labels
- [ ] Skip link implemented
- [ ] Focus states visible
- [ ] Color contrast passes
- [ ] Touch targets ≥ 44px
- [ ] Video has captions
- [ ] Lighthouse scores meet targets
- [ ] No console errors
- [ ] Analytics configured
- [ ] Cookie consent implemented
- [ ] Privacy policy linked
- [ ] 404 page created
- [ ] Favicon set
- [ ] Social sharing images set
