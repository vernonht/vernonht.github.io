# Editorial Platform Design System

This document defines the design tokens, typography, layout rules, and component conventions for Chu Jian Hao's portfolio. It supersedes earlier palette/theme presets (`forest`, `blush`, `cobalt`) and AOS-based styling.

---

## 1. Design Principles

1. **Editorial clarity over decoration** — generous whitespace, hairline rules (`1px solid var(--color-border)`), and typographic hierarchy instead of heavy shadows or gradients.
2. **Warm paper, not pure white** — light theme is warm paper (`#F6F4EE`) with ink text (`#181715`); dark theme is warm charcoal (`#161513`) with warm off-white text (`#F1EFE8`).
3. **Architecture before frameworks** — the hero blueprint shows generic architectural concepts (patterns, protocols, data flows), while specific frameworks and tools belong in Skills and Experience.
4. **Verifiable content** — metrics and case studies come from real projects (`src/data/portfolio.ts`).

---

## 2. Color Tokens

Tokens live in `src/styles/tokens.css` and switch via `data-theme` on `<html>`:

| CSS Variable            | Light     | Dark      | Usage                                                   |
| ----------------------- | --------- | --------- | ------------------------------------------------------- |
| `--color-bg`            | `#F6F4EE` | `#161513` | Page background                                         |
| `--color-surface`       | `#FCFBF8` | `#1E1D1A` | Cards, diagram boxes                                    |
| `--color-text`          | `#181715` | `#F1EFE8` | Primary text (high contrast, WCAG AAA on `--color-bg`)  |
| `--color-text-light`    | `#615D55` | `#A8A296` | Secondary text, captions (AA+ contrast on `--color-bg`) |
| `--color-border`        | `#DCD8CD` | `#33312C` | Hairline dividers                                       |
| `--color-border-strong` | `#B9B3A4` | `#4D4A42` | Card/tag borders                                        |
| `--color-accent`        | `#D94F2B` | `#F0714C` | Vermilion accent — kickers, CTAs, highlighted borders   |
| `--color-accent-soft`   | `#F8E3DA` | `#3A221B` | Tech tag fill, blueprint spine band                     |
| `--color-sage`          | `#DCE5DA` | `#253028` | Stamp badge, SVG state fills                            |
| `--color-on-accent`     | `#FFFFFF` | `#FFFFFF` | Text/icons placed on `--color-accent` fills             |

**Contrast rule:** `--color-accent` is intended for large display text (kickers/labels at semibold/mono), borders, icons, and buttons — use `--color-text` for body copy. Primary buttons use inverted ink (`background: var(--color-text); color: var(--color-bg)`); accent buttons use `background: var(--color-accent); color: #FFFFFF`.

### Theme Switching

- Light is the default signature theme.
- `index.html` contains a tiny inline pre-paint script reading `localStorage.getItem('jh-theme')` and setting `<html data-theme>` before first paint (prevents flash of wrong theme).
- `src/hooks/useTheme.ts` manages runtime state and persists to `localStorage`.

---

## 3. Typography

Fonts are loaded via Google Fonts in `index.html` with local system fallbacks (works offline and in `file://`):

| Role                | Family                        | Weights                         | Usage                                                    |
| ------------------- | ----------------------------- | ------------------------------- | -------------------------------------------------------- |
| Display / editorial | `'Fraunces', Georgia, serif`  | 400, 500, 600 (normal + italic) | H1, H2 section titles, case study titles, metric numbers |
| Body / UI           | `'Space Grotesk', sans-serif` | 400–700                         | Body copy, nav, cards, buttons                           |
| Mono / labels       | `'JetBrains Mono', monospace` | 400–600                         | Section kickers (`.mono`), tags, captions, table labels  |

### Scale & Rules

- H1: `clamp(44px, 6.2vw, 78px)`, `line-height: 1.04`, `letter-spacing: -0.03em`, weight 500. Accent phrase uses `<em>` (italic + `var(--color-accent)`).
- Section H2 (`.section-title`): `clamp(32px, 4vw, 46px)`, `line-height: 1.12`, weight 500.
- Kickers: uppercase JetBrains Mono, `font-size: 12px`, `letter-spacing: 0.06em`, colored `var(--color-accent)` with numbering like `01 / Selected Work`.

---

## 4. Layout, Spacing & Shape

- Container: `.wrap` — `max-width: 1180px`, horizontal padding `32px` (`20px` under `560px`).
- Section rhythm: `88px` vertical padding (`section.block`), separated by `1px` `--color-border` bottom borders.
- Sticky header: height `72px`. All anchored sections use `section[id] { scroll-margin-top: 72px; }` so anchor jumps never land behind the header.
- Grid rule: **always use `minmax(0, ...)` for fractional grid columns** (e.g. `minmax(0, 1.32fr)`) and `min-width: 0` on cards containing scrollable SVGs — prevents inner content from forcing page-level horizontal overflow on mobile.
- Border radius: `4px–6px` for cards/tags/frames; `999px` for pill buttons, filter chips, and badges.

---

## 5. Components & Conventions

Content is centralized in `src/data/portfolio.ts` with types in `src/types/portfolio.ts` — update copy, links, and tags there rather than hardcoding inside components.

### Interactive Patterns

- **Filter chips (`CaseStudies`):** buttons with `aria-pressed` and `.chip.active` state. Filter by category IDs (`all`, `frontend`, `cms`, `fullstack`).
- **Lightbox gallery (`Lightbox`):**
  - Mounted conditionally so state resets on each open.
  - `role="dialog"`, `aria-modal="true"`, `aria-label`.
  - `Escape` closes; `ArrowLeft`/`ArrowRight` cycle with wrap-around.
  - Focus moves to Close on mount, is trapped inside dialog on `Tab`, and returns to the triggering element on unmount.
  - Locks `document.body.style.overflow` while open and restores it on cleanup.
- **Mobile menu (`Header`):**
  - Hamburger button shown at `≤920px` with `aria-expanded` and `aria-controls="mobile-nav"`.
  - Closes on link click, `Escape`, and resize above `920px`.
- **Copy email (`ContactCTA`):** uses `src/utils/clipboard.ts` (Clipboard API with `execCommand` fallback) and shows `Copied ✓` feedback for 2 seconds.

### Motion & Accessibility

- No AOS or scroll-jacking animations. Use subtle CSS transitions (`0.15s–0.25s`).
- `@media (prefers-reduced-motion: reduce)` disables smooth scroll and transitions.

---

## 6. SVG Diagram Rules

Two inline SVG diagrams are part of the design system:

- **`BlueprintCard`** (hero, product-agnostic): `Web Apps` / `Micro-Frontends` / `Mobile Web` → `Design Systems · CMS · Service Layer` → `Synchronous APIs` / `Event-Driven Architecture` → `API Services` / `Caching` / `Data Stores`. Never put framework or vendor names in this diagram.
- **`AI workflow` diagram** (AI workflow section): two repo boxes (`Workflow Repo` and `Working Code Repo`) with a read-only arrow from code repo to the workflow repo and a gated PR write path through `Human Approvals`.

Rules for both:

1. Use CSS variables for fills/strokes (`var(--color-bg)`, `var(--color-surface)`, `var(--color-text)`, `var(--color-text-light)`, `var(--color-border-strong)`, `var(--color-accent)`, `var(--color-accent-soft)`) so diagrams adapt to dark mode automatically.
2. Keep font families explicit inside SVG (`JetBrains Mono, monospace` or `Space Grotesk, sans-serif`) and verify every label fits inside its box (only lane captions between boxes sit outside rects).
3. The AI workflow diagram lives inside `.diagram-scroll` (`overflow-x: auto`) with `min-width: 620px` on the SVG and a mobile swipe hint so text never shrinks to illegible sizes on phones.

---

## 7. Icons

- UI controls and diagrams use inline SVG so they inherit `currentColor` cleanly.
- Social brand icons in the hero (GitHub and LinkedIn) use Font Awesome 6.5.1 (`fa-brands fa-github`, `fa-brands fa-linkedin`) loaded via cdnjs stylesheet in `index.html`.

## 8. Figma Notes

`config/figma.config.ts` maps Figma components to the React components above. See `FIGMA_INTEGRATION.md` for workflow notes — never commit the Figma HTML capture script into `index.html`.
