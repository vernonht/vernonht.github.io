# Chu Jian Hao — Portfolio (Editorial Platform)

Personal portfolio of **Chu Jian Hao**, built with **React 19, TypeScript, and Vite** and deployed to [vernonht.github.io](https://vernonht.github.io/).

The site uses the **Editorial Platform** design system: warm paper background, Fraunces + Space Grotesk + JetBrains Mono typography, vermilion accent, hairline dividers, a product-agnostic architecture blueprint, and a dedicated **How I Work with AI** section describing how AI tools and agents are used in development.

## Design Reference

The approved static concept and the full overhaul spec are preserved in the repo:

- `docs/design/editorial-platform/SPEC.md` — design specification and implementation plan
- `docs/design/editorial-platform/reference-concept.html` — verbatim approved static HTML reference
- `docs/design/editorial-platform/screenshots/` — light/dark desktop and mobile reference renders
- `DESIGN_SYSTEM.md` — tokens, typography, and component conventions

## Sections

| Section                       | Anchor         | What it shows                                                                                                                      |
| ----------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Hero + Architecture Blueprint | `#hero`        | Positioning, CTAs, product-agnostic architecture blueprint SVG                                                                     |
| Impact Ledger                 | —              | Quantified impact metrics (70% API reduction, 7 teams, dynamic years of experience)                                                |
| Selected Work (Case Studies)  | `#work`        | Filterable case studies with full screenshot gallery lightbox                                                                      |
| How I work with AI            | `#ai-workflow` | Two-repo diagram of working with AI tools and agents (skills, docs, guardrails, Jira/Confluence MCP, human approvals → PR changes) |
| Labs & Open Source            | `#labs`        | Side projects with verifiable test counts and repo/demo links                                                                      |
| Experience                    | `#experience`  | Career ledger (Morningstar, Mindvalley, SOCAR, Jobstore) and APU education                                                         |
| Capabilities                  | `#stack`       | Six-group skills matrix (with link from AI Agent Workflows chip to `#ai-workflow`)                                                 |
| Contact                       | `#contact`     | Working mailto, copy-email with fallback, and LinkedIn CTA (no placeholder form)                                                   |

## Tech Stack

- **React 19** + **TypeScript 5.5** (`strict` mode)
- **Vite 8** for bundling and dev server
- **CSS custom properties** (`src/styles/tokens.css`) with `data-theme="light" | "dark"` — light is the default signature theme, persisted in `localStorage` under `jh-theme` with a pre-paint script to avoid theme flash
- **react-ga4** (`GoogleAnalytics.tsx` + `useSectionAnalytics.ts`) for pageview and `section_view` tracking
- **Inline SVG** for diagrams and UI controls, plus **Font Awesome 6** (CDN) for GitHub/LinkedIn brand icons in the hero

## Project Structure

```
src/
├── App.tsx                        # Section composition + GoogleAnalytics
├── main.tsx                       # Entry point
├── index.css                      # CSS entry importing src/styles/*.css partials
├── data/
│   └── portfolio.ts               # Single source of truth for content (edit copy/links here)
├── types/
│   └── portfolio.ts               # Content TypeScript interfaces
├── styles/
│   ├── tokens.css                 # Light/dark design tokens
│   ├── base.css                   # Reset, typography, buttons, chips, tags, shared section rules
│   ├── header.css                 # Sticky header + accessible mobile menu
│   ├── hero.css                   # Hero + architecture blueprint + impact ledger
│   ├── work.css                   # Case studies + lightbox
│   ├── ai-workflow.css              # AI workflow diagram + steps
│   ├── labs.css                   # Labs cards
│   └── experience.css             # Experience, education, skills, contact CTA, footer
├── hooks/
│   ├── useTheme.ts                # Light/dark theme state and persistence
│   └── useSectionAnalytics.ts     # IntersectionObserver section_view analytics
├── utils/
│   ├── helpers.ts                 # calculateYearsOfExperience
│   └── clipboard.ts               # Clipboard copy with non-secure-context fallback
└── components/                    # Section components + BlueprintCard, Lightbox, SectionHeading, TextParts
```

## Getting Started

Requires **Node.js 20.19+** (CI uses Node 20.x).

```bash
npm ci
npm run dev
```

## Scripts

| Command                | Description                                                 |
| ---------------------- | ----------------------------------------------------------- |
| `npm run dev`          | Start Vite dev server with HMR                              |
| `npm run build`        | Type-check (`tsc`) and build production bundle into `dist/` |
| `npm run preview`      | Preview production build locally                            |
| `npm run lint`         | Run ESLint across TypeScript files                          |
| `npm run format`       | Format all supported files with Prettier                    |
| `npm run format:check` | Check Prettier formatting (also run in PR CI)               |

## Deployment

Deployment is automated via `.github/workflows/deploy.yml` to **GitHub Pages** on pushes to `main` (`base: '/'`). Pull requests run `.github/workflows/test-deploy.yml` (`lint`, `format:check`, `build`).

> **Note:** Merging to `main` publishes directly to `https://vernonht.github.io/`. To preview non-destructively, run `npm run preview` locally or open a preview build without merging.
