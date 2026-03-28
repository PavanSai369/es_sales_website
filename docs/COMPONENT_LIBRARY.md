# Aquatech UI Component Library

## Overview

This document describes the reusable UI components built for the Aquatech website. All components are built with React, TypeScript, and Tailwind CSS.

---

## Button Component

**File:** `src/components/ui/Button.tsx`

### Usage

```tsx
import Button from './components/ui/Button';

// Primary button
<Button variant="primary" size="md">Request a Demo</Button>

// Secondary button
<Button variant="secondary">Learn More</Button>

// Accent button
<Button variant="accent" size="lg">Buy Now</Button>

// Outline button (for dark backgrounds)
<Button variant="outline">Watch Video</Button>

// As a link
<Button variant="primary" href="#contact">Contact Us</Button>

// Full width
<Button variant="primary" fullWidth>Submit</Button>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'primary' \| 'secondary' \| 'accent' \| 'outline'` | `'primary'` | Visual style |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Button size |
| `fullWidth` | `boolean` | `false` | Full width button |
| `href` | `string` | - | Renders as anchor tag |
| `children` | `ReactNode` | - | Button content |

### Accessibility
- Minimum height of 48px for touch targets
- Focus ring visible on keyboard navigation
- Disabled state with reduced opacity

---

## Card Component

**File:** `src/components/ui/Card.tsx`

### Basic Card

```tsx
import { Card } from './components/ui/Card';

<Card padding="md" hover>
  <h3>Card Title</h3>
  <p>Card content goes here.</p>
</Card>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `padding` | `'none' \| 'sm' \| 'md' \| 'lg'` | `'md'` | Internal padding |
| `hover` | `boolean` | `false` | Hover animation |
| `className` | `string` | `''` | Additional classes |

---

## Feature Card

**File:** `src/components/ui/Card.tsx`

```tsx
import { FeatureCard } from './components/ui/Card';

<FeatureCard
  icon={<BellIcon />}
  title="Instant Alerts"
  description="Real-time SMS notifications when water quality changes."
/>
```

### Props

| Prop | Type | Description |
|------|------|-------------|
| `icon` | `ReactNode` | Icon element (48px recommended) |
| `title` | `string` | Feature title |
| `description` | `string` | Feature description |

---

## Testimonial Card

**File:** `src/components/ui/Card.tsx`

```tsx
import { TestimonialCard } from './components/ui/Card';

<TestimonialCard
  quote="Before Aquatech, we never knew if our water was safe..."
  name="Priya Sharma"
  role="Mother of three"
  organization="Rajpur Village, India"
  image="/images/testimonial-1.jpg"
/>
```

### Props

| Prop | Type | Description |
|------|------|-------------|
| `quote` | `string` | Testimonial text |
| `name` | `string` | Person's name |
| `role` | `string` | Person's role/title |
| `organization` | `string` | Optional organization |
| `image` | `string` | Portrait image URL |

---

## Pricing Card

**File:** `src/components/ui/Card.tsx`

```tsx
import { PricingCard } from './components/ui/Card';

<PricingCard
  title="Home Sensor"
  price="$29"
  period="one-time"
  features={[
    "Single water source monitoring",
    "SMS alerts included",
    "2-year warranty"
  ]}
  cta="Buy Now"
  ctaHref="#contact"
  highlighted={false}
/>

// Highlighted (featured) plan
<PricingCard
  title="Community Pack"
  price="$199"
  period="10 devices"
  features={[...]}
  cta="Buy Now"
  highlighted={true}
  badge="Best Value"
/>
```

### Props

| Prop | Type | Description |
|------|------|-------------|
| `title` | `string` | Plan name |
| `price` | `string` | Price display |
| `period` | `string` | Billing period |
| `features` | `string[]` | Feature list |
| `cta` | `string` | CTA button text |
| `ctaHref` | `string` | CTA link |
| `highlighted` | `boolean` | Featured styling |
| `badge` | `string` | Optional badge text |

---

## Input Components

**File:** `src/components/ui/Input.tsx`

### Text Input

```tsx
import { Input } from './components/ui/Input';

<Input
  label="Email"
  type="email"
  id="email"
  required
  placeholder="your@email.com"
  error="Please enter a valid email"
  helperText="We'll never share your email"
/>
```

### Textarea

```tsx
import { Textarea } from './components/ui/Input';

<Textarea
  label="Message"
  id="message"
  required
  rows={4}
  placeholder="Tell us about your needs..."
/>
```

### Select

```tsx
import { Select } from './components/ui/Input';

<Select
  label="I'm interested in"
  id="interest"
  required
  options={[
    { value: '', label: 'Select your interest' },
    { value: 'demo', label: 'Request a Demo' },
    { value: 'buy', label: 'Buy Devices' },
  ]}
/>
```

### Common Props

| Prop | Type | Description |
|------|------|-------------|
| `label` | `string` | Label text |
| `id` | `string` | Input ID (auto-generated from label if not provided) |
| `error` | `string` | Error message |
| `helperText` | `string` | Helper text below input |
| `required` | `boolean` | Required field indicator |

### Accessibility
- Labels properly associated with inputs
- Error messages announced to screen readers
- Minimum height of 48px for touch targets
- Clear focus states

---

## Section Components

### Hero Section
**File:** `src/components/Hero.tsx`

Features:
- Full-screen hero with background image
- Video thumbnail with modal
- Primary and secondary CTAs
- Trust badge
- Scroll indicator

### Features Section
**File:** `src/components/Features.tsx`

Features:
- 4-column grid (responsive)
- Icon + title + description cards
- Product image showcase

### How It Works
**File:** `src/components/HowItWorks.tsx`

Features:
- 3-step process visualization
- Mobile: vertical timeline
- Desktop: horizontal with connectors
- Visual flow diagram

### Testimonials
**File:** `src/components/Testimonials.tsx`

Features:
- 3-column grid
- Quote + attribution + photo
- Impact statistics banner

### Pricing
**File:** `src/components/Pricing.tsx`

Features:
- 3 pricing tiers
- Highlighted "Best Value" tier
- Feature checkmarks
- Trust badge

### Contact
**File:** `src/components/Contact.tsx`

Features:
- Two-column layout
- Contact info with icons
- Form with validation
- Success state

---

## Layout Components

### Header
**File:** `src/components/Header.tsx`

Features:
- Fixed/sticky positioning
- Transparent → solid on scroll
- Mobile hamburger menu
- Skip-to-content link
- Persistent CTA button

### Footer
**File:** `src/components/Footer.tsx`

Features:
- 4-column layout
- Quick links
- Social media icons
- Contact information
- Copyright

---

## Color Tokens (Tailwind)

```
Primary: cyan-600 (#0891b2)
Accent: orange-500 (#f97316)
Background: white, slate-50
Text Primary: slate-900
Text Secondary: slate-600
Success: green-500
Error: red-500
```

---

## Spacing Scale

Based on Tailwind's default spacing:
- Tight: 4px (space-1)
- Small: 8px (space-2)
- Medium: 16px (space-4)
- Large: 24px (space-6)
- Section: 64px (space-16)

---

## Breakpoints

```
Mobile: 0-639px
Tablet: 640-1023px (sm, md)
Desktop: 1024px+ (lg, xl, 2xl)
```
