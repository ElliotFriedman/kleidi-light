Always spawn Opus subagents.

# Kleidi Policy Engine Demo

Standalone Next.js 14 demo site for the Kleidi Policy Engine UI. Pure presentation layer with hardcoded mock data — no backend, no wallet connection, no functionality. Built for demoing to fund managers.

## Stack

- Next.js 14, React 18, TypeScript
- TailwindCSS with Kleidi brand system (Tomorrow + Nunito Sans fonts)
- No external dependencies beyond UI

## Brand Guidelines

See `.claude/skills/brand-guidelines/` for the full Kleidi visual identity spec. Key points:
- **Light weight (300)** typography everywhere — Tomorrow Light for headings, Nunito Sans Light for body
- **Grayscale palette** — black, white, grays only
- **Wide letter spacing** — `tracking-wider` and `tracking-widest`
- **Gradient dividers** — thin lines fading from transparent via gray
- **Scientific/technical aesthetic** — like a research paper, not marketing

## Architecture

```
src/
├── pages/              # 6 demo screens
│   ├── index.tsx       # Dashboard
│   ├── policies/       # Policy Builder (7 categories)
│   ├── operators/      # Operator Management
│   ├── addresses/      # Address Book
│   ├── activity/       # Transaction Feed
│   └── templates/      # Policy Templates
├── components/
│   └── PolicyEngine/
│       ├── PolicyEngineLayout.tsx   # Sidebar + header wrapper
│       ├── PolicyEngineSidebar.tsx  # Left nav with numbered items
│       └── shared.tsx              # All shared primitives
├── lib/utils.ts        # cn() utility
└── styles/globals.css  # Light theme, brand fonts
```

## Key Commands

```bash
yarn dev          # Dev server
yarn build        # Production build
yarn type-check   # TypeScript verification
```

## Design Decisions

- Sidebar is `sticky top-0 h-screen` — stays pinned while content scrolls
- Header bar is also sticky
- PolicyToggle: h-7 w-12 track, h-5 w-5 ball, 4px symmetric padding
- PolicyInput: explicit `bg-white`, compact `py-1.5`
- No `withClientOnly` wrapper — standard SSR
- Google Fonts loaded via `_document.tsx` link tag (not CSS @import)
