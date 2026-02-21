---
name: frontend-design
description: Create distinctive, production-grade frontend interfaces with high design quality. Use when building web components, pages, landing pages, or styling any web UI. Generates creative, polished code avoiding generic AI aesthetics. Keywords include frontend, UI design, React, Tailwind, components, landing page, crypto custody.
license: MIT
metadata:
  author: Kleidi Wallet, Inc.
  version: "2.0.0"
---

This skill guides creation of distinctive, production-grade frontend interfaces that avoid generic "AI slop" aesthetics. Implement real working code with exceptional attention to aesthetic details and creative choices.

The user provides frontend requirements: a component, page, application, or interface to build. They may include context about the purpose, audience, or technical constraints.

## Kleidi Design Philosophy

Kleidi is a **cryptocurrency custody platform** with a **scientific, technical aesthetic**. The design language communicates institutional rigor through visual precision:

- **Scientific Precision**: Layouts that feel like research papers and technical documents
- **Mathematical Structure**: Systematic grids, numbered sections, measured spacing
- **Technical Authority**: Light-weight typography, wide letter-spacing, monospace accents
- **Restrained Palette**: Grayscale only — black, white, and grays convey seriousness
- **Generous Whitespace**: Content breathes like a well-typeset academic publication

### Core Aesthetic Pillars

1. **Light Canvas**: Clean white/light gray backgrounds (`.bg-premium` gradient for hero areas)
2. **Typography as Science**: Tomorrow Light (300) with `tracking-wider` for headlines; Nunito Sans Light (300) for body
3. **Strategic Black**: Black for CTAs and primary emphasis only
4. **Systematic Structure**: Numbered sections, gradient dividers, labeled categories
5. **Institutional Trust**: Design that says "peer-reviewed, mathematically verified, audited"

## Design Thinking

Before coding, understand the context and commit to a clear aesthetic direction:

- **Purpose**: What problem does this interface solve? Security education? Lead generation? Technical documentation?
- **Audience**: Protocol treasury managers, institutional crypto holders, security researchers
- **Tone**: Scientific, precise, authoritative — like reading a Nature paper, not a SaaS landing page
- **Constraints**: Next.js 14, Tailwind CSS, React 18, TypeScript

Then implement working code (React/TypeScript/Tailwind) that is:

- Production-grade and functional
- Visually precise with the scientific/technical aesthetic
- Cohesive with Kleidi's established design patterns
- Accessible and responsive

## Kleidi Brand Colors

**Backgrounds:**

- White: `#FFFFFF` — Primary background
- Off-White: `#F9FAFB` — Subtle section alternation
- Light Gray: `#F3F4F6` — Cards, elevated surfaces
- Premium Gradient: `linear-gradient(135deg, #ffffff 0%, #f8f8f8 40%, #f0f0f0 100%)`

**Text:**

- Black: `#000000` — Headlines, CTAs
- Dark Gray: `#333333` / `text-primary` — Primary body text
- Medium Gray: `#777777` / `text-secondary` — Secondary text
- Gray-500: `#6B7280` — Supporting descriptions
- Light Gray: `#9CA3AF` — Muted labels, annotations

**Accents:**

- Black: `#000000` — Primary CTAs only
- Gray Border: `#E5E7EB` — Dividers, borders, tag outlines

**Dark Sections (CTA blocks only):**

- Dark Gradient: `from-gray-950 to-[#1a1a2e]`

**Semantic:**

- Success: `#10B981`
- Warning: `#F59E0B`
- Error: `#EF4444`
- Info: `#3B82F6`

## Typography

**Display Font: Tomorrow**

- Use for: Headings, hero text, section titles, labels
- Style: Geometric, technical, scientific
- Weight: **Light (300)** — this is critical to the brand identity
- Letter spacing: `tracking-wider` for headings, `tracking-widest` for uppercase labels
- Tailwind: `font-tomorrow font-light tracking-wider`

**Body Font: Nunito Sans**

- Use for: Body text, descriptions, metadata, content
- Style: Clean, readable, professional
- Weight: **Light (300)** for most text, Regular (400) for small metadata
- Tailwind: `font-light` (inherits Nunito Sans from `font-sans`)

**Type Scale:**

```
Hero:    text-4xl md:text-6xl / font-tomorrow font-light tracking-wider
H2:      text-3xl md:text-4xl / font-tomorrow font-light tracking-wider
H3:      text-2xl md:text-3xl / font-tomorrow font-light tracking-wider
Label:   text-sm uppercase / font-tomorrow font-light tracking-widest text-gray-400
Body-lg: text-lg / font-light text-gray-500
Body:    text-base / font-light text-text-primary
Body-sm: text-sm / text-text-secondary
```

## Frontend Aesthetics Guidelines

### Layout Excellence

- **Container widths**: `max-w-6xl mx-auto px-6` for main content
- **Section padding**: `py-16 md:py-20` for major sections
- **Narrow prose**: `max-w-4xl mx-auto` for blog/reading content
- **Responsive**: Mobile-first, `md:` for tablet, `lg:` for desktop

### Component Patterns

- **Cards**: `rounded-lg shadow-lg` or `.card-glass` with hover lift
- **Buttons**: Black bg, white text, `rounded-lg`, `hover:bg-gray-800`, `transition-all duration-300`
- **Gradient dividers**: `h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent`
- **Tag badges**: `border border-gray-200 rounded-full px-3 py-1 text-sm font-light`
- **Numbered circles**: `w-12 h-12 rounded-full border-2 border-gray-300` with Tomorrow font number inside

### Animation & Motion

- **Scroll reveal**: Intersection Observer triggering `opacity-0 translate-y-8` to `opacity-100 translate-y-0`
- **Duration**: `transition-all duration-700` for scroll animations, `duration-300` for hover
- **Hover transitions**: `hover:shadow-xl` for cards, `hover:bg-gray-800` for buttons
- **Entry animation**: Elements start invisible and translate up on scroll

### Visual Effects

- **Dot pattern background**: `.bg-dot-pattern-hero` for hero sections (graph-paper texture)
- **Glass morphism**: `.card-glass` — `bg-white/80 backdrop-blur-sm border-gray-200/50`
- **Gradient dividers**: Thin `h-px` lines fading from transparent (signature element)
- **Premium background**: `.bg-premium` gradient for subtle page-level depth

## What to AVOID

NEVER use these — they break the scientific/technical aesthetic:

- **Bold (700) weight on Tomorrow** — always Light (300)
- **Orbitron font** — deprecated, use Tomorrow
- **Nunito** (without "Sans") — use Nunito Sans specifically
- **Purple/blue gradients** — grayscale only
- **Colorful accent palettes** — restrained grays, no brand colors beyond black
- **Overused AI-generated illustrations** — prefer SVG schematics, diagrams
- **Generic stock photography** — prefer technical illustrations
- **Cookie-cutter hero sections** — each page should have unique structure
- **Dark mode globally** — light theme is the brand; dark only for CTA sections
- **Marketing-style superlatives** — keep copy precise and technical
- **Heavy drop shadows** — subtle elevation only
- **font-bold on headings** — the brand uses font-light exclusively for Tomorrow

## Creative Freedom Within the System

Kleidi's design system is a foundation for scientific elegance:

- **Experiment with grids**: Asymmetric layouts, alternating left/right content
- **Push the whitespace**: Let designs breathe like a well-typeset thesis
- **Typography as hero**: Large, light-weight headlines with wide tracking command attention through restraint
- **Visual hierarchy**: Guide the eye with size, spacing, and grayscale contrast
- **Systematic patterns**: Numbered lists, categorized tags, structured data presentation
- **Precision over decoration**: Every element should serve a purpose

The goal is **interfaces that feel like opening a research publication** from a world-class institution. Kleidi handles cryptocurrency custody - the design must convey:

- **Scientific Rigor**: Precise, structured, methodical
- **Mathematical Certainty**: Systematic, proven, verified
- **Technical Authority**: Expert, cutting-edge, authoritative
- **Institutional Trust**: Established, reliable, audited

Remember: The restraint IS the design. Light weights, wide spacing, generous whitespace, and grayscale palette create distinction through discipline, not decoration.
