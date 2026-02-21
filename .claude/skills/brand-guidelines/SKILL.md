---
name: brand-guidelines
description: Applies Kleidi's official brand colors, typography, and visual styling to frontend artifacts. Use for branding, visual identity, brand colors, typography, styling, or when company design standards apply. Keywords include kleidi, custody, visual formatting, styling, landing page.
license: MIT
metadata:
  author: Kleidi Wallet, Inc.
  version: "2.0.0"
---

# Kleidi Brand Styling

## Overview

Kleidi's visual identity is rooted in **science, mathematics, and technology**. The aesthetic draws from research papers, laboratory interfaces, technical schematics, and cryptographic notation. Every design decision should feel precise, measured, and intellectually rigorous — like a peer-reviewed publication or a well-documented proof.

## Design Philosophy

**Core Identity: Scientific Precision Meets Institutional Trust**

Kleidi handles institutional cryptocurrency custody. The visual language must communicate:

1. **Scientific Rigor** — Clean, structured layouts that resemble research documents and technical papers
2. **Mathematical Precision** — Exact spacing, systematic grids, measured typography
3. **Technical Authority** — Monospace accents, numbered systems, schematic visual elements
4. **Institutional Trust** — Restrained palette, generous whitespace, zero visual noise

The design should feel like opening a technical whitepaper from a world-class research lab — not a SaaS marketing page.

## Brand Guidelines

### Colors

**Primary Background Colors:**

- White: `#FFFFFF` — Primary page background
- Off-White: `#F9FAFB` — Subtle section backgrounds
- Light Gray: `#F3F4F6` — Card backgrounds, elevated surfaces
- Premium Gradient: `linear-gradient(135deg, #ffffff 0%, #f8f8f8 40%, #f0f0f0 100%)` — `.bg-premium`

**Text Colors:**

- Black: `#000000` — Headlines, CTAs
- Dark Gray: `#333333` / `text-primary` — Primary body text
- Medium Gray: `#777777` / `text-secondary` — Secondary text, descriptions
- Light Gray: `#9CA3AF` / `text-gray-400` — Muted labels, annotations, uppercase tags
- Gray-500: `#6B7280` / `text-gray-500` — Supporting body text on light backgrounds

**Accent Colors:**

- Black: `#000000` — Primary buttons, emphasis
- Gray Border: `#E5E7EB` — Dividers, card borders, tag outlines
- Gray-200: `#E5E7EB` — Section dividers, subtle borders

**Dark Section Colors (CTA blocks):**

- Near-Black: `#0a0a0a` — Dark section backgrounds
- Dark Gray: `#111827` — Gradient endpoint
- Dark Gradient: `from-gray-950 to-gray-900` — Dark CTA sections

**Semantic/Status Colors:**

- Success: `#10B981` — Green for success states
- Warning: `#F59E0B` — Amber for warnings
- Error: `#EF4444` — Red for errors
- Info: `#3B82F6` — Blue for informational states

### Typography

**Font Families:**

- **Display (Headings)**: Tomorrow — Geometric, technical, scientific aesthetic
  - Tailwind class: `font-tomorrow`
  - Fallback: sans-serif
  - Weights imported: 300 (Light), 500 (Medium)
- **Body (Content)**: Nunito Sans — Clean, readable, professional
  - Tailwind class: `font-sans` or `font-nunito-sans`
  - Fallback: sans-serif
  - Weights imported: 300 (Light), 400 (Regular), 600 (Semibold)

**CRITICAL: Light Weight (300) is the Primary Weight**

The defining typographic choice is the use of **light (300) weight** across nearly all text. This creates the scientific/technical paper aesthetic — thin, precise letterforms that feel like technical documentation, not marketing copy.

- Headlines: Tomorrow, weight 300 (`font-light`)
- Body text: Nunito Sans, weight 300 (`font-light`)
- Labels/tags: weight 300-400

**Letter Spacing:**

Letter spacing is a defining characteristic of the brand:

- `tracking-wider` (0.05em) — Standard for all Tomorrow headings
- `tracking-widest` (0.1em) — Uppercase labels, section tags, annotations
- `tracking-wide` (0.025em) — Subtle spacing on body text where emphasis is needed

**Type Scale:**

| Name    | Size         | Font        | Weight    | Tracking        | Use Case                          |
| ------- | ------------ | ----------- | --------- | --------------- | --------------------------------- |
| Hero    | 4xl-6xl      | Tomorrow    | Light 300 | tracking-wider  | Main headlines, hero titles       |
| H2      | 3xl-4xl      | Tomorrow    | Light 300 | tracking-wider  | Section titles                    |
| H3      | 2xl-3xl      | Tomorrow    | Light 300 | tracking-wider  | Card titles, subsection headings  |
| Label   | sm           | Tomorrow    | Light 300 | tracking-widest | Uppercase tags, annotations       |
| Body-lg | lg-xl        | Nunito Sans | Light 300 | default         | Lead paragraphs                   |
| Body    | base         | Nunito Sans | Light 300 | default         | Standard content                  |
| Body-sm | sm           | Nunito Sans | Regular 400| default        | Metadata, captions, fine print    |

**Heading Conventions:**

```html
<!-- Section label / annotation -->
<p class="text-sm tracking-widest uppercase text-gray-400 font-tomorrow font-light">
  Section Label
</p>

<!-- Primary heading -->
<h2 class="text-3xl md:text-4xl font-tomorrow font-light tracking-wider">
  Section Title
</h2>

<!-- Supporting text -->
<p class="text-lg font-light text-gray-500">
  Description text goes here.
</p>
```

### Visual Effects

**Shadows:**

- Subtle: `shadow-sm` — Minimal elevation
- Standard: `shadow-lg` — Cards, elevated elements
- Heavy: `shadow-2xl` — Featured images, hero elements
- Hover lift: `hover:shadow-xl` — Interactive cards

**Borders:**

- Standard: `border border-gray-200`
- Dividers: `border-t border-gray-200`
- Tag outlines: `border border-gray-200 rounded-full px-3 py-1`

**Gradient Dividers (signature element):**

Thin gradient lines that fade from transparent — a defining visual motif:

```html
<div class="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
```

**Border Radius:**

- Standard: `rounded-lg` (8px)
- Full/pills: `rounded-full` — Tags, badges, avatars
- Extra: `rounded-2xl` — Hero images, featured cards

**Background Patterns:**

- Dot pattern: `.bg-dot-pattern-hero` — Hero sections (radial dots at 28px spacing)
- Dot pattern (standard): `.bg-dot-pattern` — General sections (dots at 24px spacing)
- Glass effect: `.card-glass` — Elevated cards with backdrop blur

**Scroll Animations:**

- Entry: `opacity-0 translate-y-8` to `opacity-100 translate-y-0`
- Duration: `transition-all duration-700`
- Trigger: Intersection Observer for scroll-based reveal

### Numbered Systems

A key brand pattern — numbered sections that evoke scientific methodology:

```html
<div class="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center">
  <span class="font-tomorrow font-light text-lg">01</span>
</div>
```

Use numbered systems for defense layers, process steps, and feature lists. Creates systematic, methodical rigor.

### Tag Badges

Scientific annotation-style tags:

```html
<span class="border border-gray-200 rounded-full px-3 py-1 text-sm text-gray-500 font-light">
  Cryptography
</span>
```

## Layout & Spacing

### Standard Spacing

- Tight: 8px (`space-2`)
- Standard: 16px (`space-4`)
- Moderate: 24px (`space-6`)
- Large: 32px (`space-8`)
- Section: 64-80px (`py-16` / `py-20`)

### Container Widths

- Main content: `max-w-6xl mx-auto px-6`
- Narrow prose: `max-w-4xl mx-auto` — Blog content, focused reading
- Wide layout: `max-w-7xl mx-auto` — Full-width sections

### Grid Patterns

- 2-column: `grid grid-cols-1 md:grid-cols-2 gap-8` — Feature sections
- 3-column: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8` — Card grids
- Alternating: Left/right layouts that alternate per section

### Responsive Breakpoints

- Mobile: < 768px (default, single column)
- Tablet: `md:` 768px+
- Desktop: `lg:` 1024px+

## Technical Details

### CSS Classes (globals.css)

```css
.font-tomorrow { font-family: 'Tomorrow', sans-serif; }
.font-nunito-sans { font-family: 'Nunito Sans', sans-serif; }
.text-primary { color: #333; }
.text-secondary { color: #777; }

.card-glass {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid rgba(229, 231, 235, 0.5);
}

.bg-dot-pattern-hero {
  background-image: radial-gradient(circle, #d1d5db 1px, transparent 1px);
  background-size: 28px 28px;
  mask-image: radial-gradient(ellipse at center, black 40%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at center, black 40%, transparent 70%);
}

.bg-dot-pattern {
  background-image: radial-gradient(circle, #d1d5db 1px, transparent 1px);
  background-size: 24px 24px;
}

.bg-premium {
  background: linear-gradient(135deg, #ffffff 0%, #f8f8f8 40%, #f0f0f0 100%);
}
```

### Tailwind Configuration

Colors and fonts defined in `tailwind.config.ts`:

```typescript
colors: {
  'text-primary': '#333',
  'text-secondary': '#777',
  'black': '#000',
}
fontFamily: {
  sans: ['Nunito Sans', 'sans-serif'],
  'nunito-sans': ['Nunito Sans', 'sans-serif'],
  'tomorrow': ['Tomorrow', 'sans-serif'],
}
```

### Font Imports (globals.css)

```css
/* Tomorrow: weights 300, 500 */
@import url('https://fonts.googleapis.com/css2?family=Tomorrow:wght@300;500&display=swap');

/* Nunito Sans: weights 300, 400, 600 */
@import url('https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@300;400;600&display=swap');
```

## Key Design Principles

1. **Scientific Aesthetic** — Design like a research paper, not a marketing page
2. **Light Weight Typography** — Tomorrow Light (300) for headlines, Nunito Sans Light (300) for body
3. **Wide Letter Spacing** — `tracking-wider` and `tracking-widest` create technical precision
4. **Light Theme** — White backgrounds with dark text; dark sections only for CTAs
5. **Systematic Structure** — Numbered sections, labeled categories, organized grids
6. **Gradient Dividers** — Thin lines fading from transparent via gray to transparent
7. **Generous Whitespace** — Sections breathe with `py-16` to `py-20` padding
8. **Restrained Palette** — Black, white, and grays only; no accent colors in layouts
9. **Dot Patterns** — Subtle background texture evoking graph paper or coordinate grids
10. **Scroll Reveal** — Elements fade in from below on scroll with Intersection Observer

## Anti-Patterns

NEVER use these — they break the scientific/technical aesthetic:

- **Bold (700) headlines** — Always use Light (300) for Tomorrow headings
- **Orbitron font** — Deprecated; use Tomorrow exclusively
- **Nunito** (without "Sans") — Use Nunito Sans specifically
- **Purple/blue gradients** — Restrained grayscale palette only
- **Excessive color** — No accent colors beyond the grayscale spectrum
- **Marketing-style copy** — Keep language precise and technical
- **Generic stock photography** — Use SVG illustrations, schematics, diagrams
- **Dark mode globally** — Light theme is the brand; dark only for CTA blocks
- **Heavy shadows** — Keep shadows subtle and measured
- **Rounded corners larger than rounded-2xl** — Maintain geometric precision
