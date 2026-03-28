# Image and Video Guidance

## Image Assets Overview

| Image | Location | Dimensions | Format | Alt Text |
|-------|----------|------------|--------|----------|
| Hero Background | `/images/hero-bg.jpg` | 1920×1080 | JPEG/WebP | "A happy rural family enjoying clean, safe drinking water together" |
| Product Device | `/images/product-device.jpg` | 800×600 | JPEG/WebP | "Aquatech water monitoring sensor device - compact, durable design with LED indicator" |
| About Community | `/images/about-community.jpg` | 1200×800 | JPEG/WebP | "Community members gathering for water safety training with Aquatech staff" |
| Testimonial 1 | `/images/testimonial-1.jpg` | 200×200 | JPEG/WebP | "Portrait of Priya Sharma, mother of three from Rajpur Village" |
| Testimonial 2 | `/images/testimonial-2.jpg` | 200×200 | JPEG/WebP | "Portrait of Joseph Mwangi, Program Director at CleanWater Initiative Kenya" |
| Testimonial 3 | `/images/testimonial-3.jpg` | 200×200 | JPEG/WebP | "Portrait of Dr. Maria Santos, Public Health Officer at Rural Health Alliance" |

---

## Image Specifications

### Hero Background
- **Purpose:** Main landing visual, emotional connection
- **Subject:** Rural family drinking/enjoying clean water
- **Style:** Authentic, documentary-style photography
- **Lighting:** Natural, warm (golden hour preferred)
- **Composition:** Center-weighted, space for text overlay
- **Diversity:** Represent various regions (South Asia, Africa, Latin America)
- **Dimensions:** 
  - Desktop: 1920×1080px
  - Mobile: 768×1024px
- **Overlay:** Dark gradient applied in CSS (60-80% opacity)

### Product Device
- **Purpose:** Showcase the water monitoring sensor
- **Subject:** The actual Aquatech device
- **Style:** Clean product photography
- **Background:** Light/white, minimal
- **Props:** Optional water container, installation context
- **Angle:** 3/4 view showing LED and main features
- **Dimensions:** 800×600px

### About/Community Image
- **Purpose:** Show community impact and training
- **Subject:** Local training session or community gathering
- **Style:** Documentary, candid
- **Setting:** Village community center or outdoor gathering
- **People:** Mix of ages, genders, trainers and participants
- **Mood:** Engaged, hopeful, educational
- **Dimensions:** 1200×800px

### Testimonial Portraits
- **Purpose:** Humanize customer stories
- **Style:** Natural, professional headshots
- **Background:** Soft focus, contextual
- **Expression:** Warm, trustworthy smiles
- **Framing:** Shoulders up, eye contact
- **Dimensions:** 200×200px (square crop)

---

## Video Specifications

### Explainer Video (60 seconds)

**Thumbnail:**
- Image: Smiling family near clean water source
- Play button overlay (centered, white with drop shadow)
- Caption: "Watch: How Aquatech Works (60 sec)"
- Dimensions: 1280×720px

**Video Script Outline:**

```
[0:00-0:10] PROBLEM STATEMENT
Visual: Rural water source, family looking concerned
Narration: "For millions of rural families, unsafe water is a daily risk. Contamination can happen without warning."

[0:10-0:25] PRODUCT INTRODUCTION
Visual: Close-up of Aquatech device being installed
Narration: "Aquatech changes that. Our affordable sensor monitors your water 24/7. When contamination is detected..."

[0:25-0:35] ALERT DEMONSTRATION
Visual: Phone receiving SMS alert, family responding
Narration: "...you get an instant alert on your phone—even a basic SMS phone works."

[0:35-0:50] COMMUNITY IMPACT
Visual: Happy families, community gathering, health workers
Narration: "Families like the Sharmas now have peace of mind. Communities report fewer waterborne illnesses. Local partners provide training and support."

[0:50-0:60] CALL TO ACTION
Visual: Logo, website, contact information
Narration: "Safe, clean drinking water at low cost. Join thousands of protected families. Request your demo today at aquatech.example."
```

**Technical Specs:**
- Resolution: 1920×1080 (1080p)
- Format: MP4 (H.264)
- Frame rate: 30fps
- Audio: Clear narration, subtle background music
- Captions: Required (burn-in or SRT file)
- File size: Target <15MB for web

**Transcript (for accessibility):**
Full transcript must be provided for screen readers and SEO. Include in description or separate link.

---

## Partner Logos

**Placeholder Partners:**
- UNICEF
- World Health Organization (WHO)
- Water.org
- Red Cross
- USAID
- Gates Foundation

**Logo Specifications:**
- Format: SVG (preferred) or PNG with transparency
- Max dimensions: 200×80px
- Style: Monochrome/grayscale for consistency
- Arrangement: 6-column grid on desktop, 3-column on mobile

---

## Icon Set

Using Heroicons (MIT License) - Outline style, 24px

**Feature Icons:**
- Instant Alerts: `bell` icon
- Low-Cost Design: `currency-dollar` icon
- Rural Durability: `shield-check` icon
- Community Trust: `user-group` icon

**How It Works Icons:**
- Detect: `magnifying-glass` icon
- Alert: `device-phone-mobile` icon
- Act: `check-circle` icon

**Contact Icons:**
- Phone: `phone` icon
- Email: `envelope` icon
- WhatsApp: Custom WhatsApp logo

---

## Image Optimization Guidelines

### Formats
1. **WebP** - Primary format (85% quality)
2. **AVIF** - Best compression (future-ready)
3. **JPEG** - Fallback (80% quality)

### Responsive Images
```html
<picture>
  <source 
    srcset="hero-mobile.webp" 
    media="(max-width: 768px)"
    type="image/webp"
  />
  <source 
    srcset="hero-desktop.webp" 
    type="image/webp"
  />
  <img 
    src="hero-desktop.jpg" 
    alt="Description"
    loading="eager"
    fetchpriority="high"
  />
</picture>
```

### Lazy Loading
- Hero image: `loading="eager"` + `fetchpriority="high"`
- Below-fold images: `loading="lazy"` + `decoding="async"`

### File Size Targets
- Hero: <200KB
- Product images: <100KB
- Testimonial portraits: <30KB
- Icons: <5KB (SVG)

---

## Stock Photo Resources (Free/Licensed)

If original photography is not available:

1. **Unsplash** (unsplash.com) - Free, high-quality
2. **Pexels** (pexels.com) - Free, diverse
3. **Water.org Media Kit** - If partnership exists
4. **UNICEF Photo Library** - With permission

**Search Terms:**
- "rural family clean water"
- "village water source"
- "community health training"
- "water testing developing world"
- "family drinking water africa asia"

---

## Social Media Images

### Open Graph Image
- Dimensions: 1200×630px
- Content: Logo, tagline, product image
- File: `/images/og-image.jpg`

### Twitter Card
- Dimensions: 1200×600px
- Content: Similar to OG, optimized for Twitter
- File: `/images/twitter-card.jpg`

---

## Alt Text Best Practices

1. **Be descriptive:** Describe the image content, not just "image of water"
2. **Be concise:** 125 characters or less
3. **Include context:** Who, what, where relevant to the content
4. **Skip "image of":** Screen readers already announce it's an image
5. **Decorative images:** Use empty alt="" if purely decorative

**Examples:**
- ✅ "A happy rural family enjoying clean, safe drinking water together"
- ❌ "Image of family"
- ✅ "Aquatech water monitoring sensor device - compact, durable design"
- ❌ "Product photo"
