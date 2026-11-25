# Design Direction: Muhammad Irfan Setiawan Portfolio

## Design Read
Reading this as: Personal software engineer portfolio for recruiters and engineering managers, in an Architectural Liquid Glass language anchored by Irfan's own graduation and fieldwork photography, dial **ENERGY 3 / RHYTHM 3 / MOTION 3**.

## Three Dials
- **ENERGY 3**: Confident editorial presence with interactive 3D portrait switcher, real product screenshots, and tactile liquid-glass chrome.
- **RHYTHM 3**: Asymmetric hero, editorial graduation showcase in About, full-width interactive Alir spotlight followed by screenshot-led project grid, interactive skill inspector, scroll-progress timeline in Experience, dual academic cards, live GitHub grid, and split contact studio.
- **MOTION 3**: Spring-morphing Dynamic Island navbar with Live Activity feedback, cursor-tracking 3D tilt and specular sheen, sliding `layoutId` tab indicators, scroll-linked hero parallax, and scroll-filled Experience timeline rail. All non-essential motion respects `prefers-reduced-motion: reduce`.

## Palette (R-29, derived from Irfan's photos)
- **Light Canvas**: `#EDF2F8` (cool architectural mist, avoiding sterile flat white) with scroll-reactive soft Cobalt (`#2563EB`) and warm Champagne Amber (`#D97706`) ambient washes.
- **Dark Canvas**: `#070B12` (deep obsidian matching escalator shadow tone) with subtle Cobalt and Silver-Slate depth washes.
- **Core Accent**: Cobalt Blue (`#2563EB` primary buttons, `#1D4ED8` light links, `#60A5FA` dark links).
- **Semantic Accents**: Emerald (`#047857` / `#34D399`) for verified status, GPA, and WhatsApp; Amber (`#B45309` / `#FBBF24`) for transferable F&B experience and engineering challenge labels.

## Glassmorphism Policy (R-10 Compliance, Opsi 1A)
- True `backdrop-filter: blur(...) saturate(180%)` Liquid Glass is focused on **2 floating interactive layers**:
  1. The floating **Dynamic Island Navbar** (and its expanded mobile/activity pill).
  2. The **Case Study Modal** overlay and hero specular caption glass.
- Content cards use layered porcelain/obsidian elevated surfaces with 1px specular top-rim highlights and cursor-tracking edge sheen so text remains WCAG AA (>= 4.5:1) and mobile scrolling stays smooth.

## Typography (R-06)
- `Plus Jakarta Sans`: Clean geometric-humanist sans originating in Indonesia, matching Irfan's Semarang roots and sharp modern UI craft.
- `JetBrains Mono`: Reserved for technical indices, stack tags, GPA, dates, and repository metadata.
