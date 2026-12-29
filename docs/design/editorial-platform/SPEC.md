# Spec: Editorial Platform Overhaul — `portfolio-landing-page`

> **Terminology note (updated):** This workflow section is described in plain personal terms — _"How I work with AI tools & agents in development"_ — rather than using a company-specific methodology name or trademarked acronym. All references below use the updated naming (`AiWorkflow`, `#ai-workflow`).

- **Status:** Approved design direction (Concept 01 — Editorial Platform, with a personal AI workflow section and a product-agnostic hero blueprint)
- **Target repo:** `/Users/jianhao/Code/claude/portfolio-landing-page` (`origin` = `https://github.com/vernonht/vernonht.github.io.git` — this is the **live production repo** for `https://vernonht.github.io/`)
- **Feature branch:** `feat/editorial-platform-overhaul` (branched from `origin/main`)
- **Approved source design:** `/Users/jianhao/Code/portfolio-drafts/concept-1-editorial.html` (final state including an AI-assisted development workflow section and generic blueprint; commit `67c8932` in `portfolio-drafts`)

---

## 1. Goal & Non-Goals

### Goal

Overhaul the React + TypeScript + Vite portfolio into the approved **Editorial Platform** design — warm paper background, Fraunces/Space Grotesk/JetBrains Mono typography, vermilion accent, impact ledger, editorial case studies with screenshot lightbox, standalone **How I Work with AI** section (personal AI-assisted development workflow), **product-agnostic** hero architecture blueprint, Labs cards, Experience ledger, grouped Skills matrix, and working Contact section — while **saving the approved static design concept and this spec inside the repo** for long-term reference.

### Non-goals

- No deployment to production without explicit user approval (merging to `main` auto-deploys live `vernonht.github.io`).
- Do not discard or commit the user's unrelated uncommitted WIP on `main` (see §2).
- Do not break Google Analytics (`G-1W1Y24C3JE`) or `section_view` tracking.
- No fake contact form / no placeholder backend URL.

---

## 2. Repo Findings & Safety Constraints (Important)

### Current state on `main`

- Branch: `main` tracking `origin/main` (`HEAD 9d42fe8 Feat: Add theme`).
- Stack: React `^19.2.4`, Vite `^8.0.2`, TypeScript `^5.5.3` (`strict: true`, `noUnusedLocals: true`, `noUnusedParameters: true`, `include: ["src"]`).
- Styles: single global stylesheet `src/index.css` (~1,070 lines), CSS custom properties `--color-*` switched by `data-theme="light"|"dark"` on `<html>` and `data-palette` (`forest` | `blush` | `cobalt`).
- Libraries in use:
  - `aos` + `aos/dist/aos.css` initialized in `App.tsx`.
  - `markmap-lib` + `markmap-view` via lazy-loaded `src/components/Mindmap.tsx` (skill mindmap in `About.tsx`).
  - `react-ga4` via `src/components/GoogleAnalytics.tsx` and `src/hooks/useSectionAnalytics.ts` (keep both).
- Static assets already in repo (`public/images/`):
  - Logos: `external-logo/{oviato.jpg,jurifytepro.webp,Cerah-Future.jpg,Agridata.svg}`
  - Screenshots: 5 for `oviato/`, 4 for `jurifytepro/`, 4 for `cerah-future/` (filenames contain spaces, e.g. `/images/screenshots/oviato/oviato screenshot 1.png` — works at root `base: '/'`).
- CI/CD:
  - `.github/workflows/deploy.yml` deploys `dist/` to GitHub Pages **only on push to `main` or `workflow_dispatch`**.
  - `.github/workflows/test-deploy.yml` runs on PRs to `main`, but is **currently broken**: it runs `npm run prettier`, while `package.json` only defines `format` and `format:check`. **Fix this workflow** as part of the overhaul so PR CI actually passes.

### Uncommitted WIP on `main` (MUST NOT be lost or mixed into this branch)

`git status -sb` shows:

```
 M index.html                  # Figma capture script (https://mcp.figma.com/.../capture.js) + prettier formatting
 M src/components/About.tsx    # WIP animated SVG border around skill chips (uses <> fragment with key — also a React key anti-pattern)
 M src/index.css               # WIP matching .skills-list svg .line animation styles
?? card.html                   # untracked root HTML demo
```

### Required isolation procedure (Step 0)

1. Do **not** run `git checkout -b` from dirty `main` (that would carry the WIP files onto the new branch).
2. Stash tracked + untracked non-ignored WIP with a named, searchable message:
   ```sh
   cd /Users/jianhao/Code/claude/portfolio-landing-page
   git stash push -u -m "wip/pre-editorial-overhaul: svg skill borders, figma capture, card.html"
   git status --porcelain   # MUST be empty
   git stash list -n 1      # record exact stash ref for recovery notes
   ```
3. Branch cleanly from latest `origin/main`:
   ```sh
   git fetch origin main
   git checkout -b feat/editorial-platform-overhaul origin/main
   ```
4. Do **not** restore the stashed `index.html` (contains temporary Figma `capture.js`), `About.tsx`, or `src/index.css` WIP into the overhaul branch. They remain recoverable on `main` via `git stash list` / `git stash pop` after confirming with the user post-merge. (The Figma `capture.js` script must **never** ship to production.)

### Repo conventions to follow

- Prettier: `semi: false`, `singleQuote: true`, `trailingComma: 'es5'`, `printWidth: 100` (`.prettierrc`).
- ESLint flat config (`eslint.config.js`): `tseslint.recommended`, `react-hooks` recommended, `react-refresh/only-export-components` (only-export-components warns on non-component exports from `.tsx` files — put types in `src/types/` and constants/data in `src/data/` or `src/utils/`, not exported from component files unless constant).
- Global CSS class naming in `src/index.css` (no Tailwind dependency in this repo — do **not** add Tailwind just because the static reference uses none; keep vanilla CSS custom properties).

---

## 3. Saving the Design Concept Inside the Repo

Created on `feat/editorial-platform-overhaul` as its **first commit**, before refactoring runtime code:

```
docs/design/editorial-platform/
├── SPEC.md                      # copy of this spec (self-contained plan living in the repo)
├── reference-concept.html       # verbatim final concept-1-editorial.html from portfolio-drafts
└── screenshots/
    ├── desktop-light-hero.png
    ├── desktop-dark-hero.png
    ├── desktop-light-ai-workflow.png
    ├── desktop-dark-ai-workflow.png
    └── mobile-390-hero.png
```

Rules:

- `reference-concept.html` is saved **byte-for-byte** (no reformatting) and added to `.prettierignore` via line `docs/design/**/reference-concept.html` so `npm run format:check` stays green.
- Files under `docs/` are **not** bundled by Vite (`tsc` `include` is `src`, Vite only bundles `index.html` + `public/`), so reference files do not add weight to production `dist/`.
- Reference PNG screenshots are generated from the approved static HTML in Chrome headless at light/dark and 1440px/390px widths so implementers can visually diff the React port against them.

---

## 4. Design Specification

### 4.1 Theme tokens (`data-theme="light" | "dark"` on `<html>`)

Keep the repo's `--color-*` CSS custom property convention, mapped to the Editorial palette. Drop `data-palette` / `usePalette` entirely.

| Token                   | Light (default) | Dark      | Usage                                          |
| ----------------------- | --------------- | --------- | ---------------------------------------------- |
| `--color-bg`            | `#F6F4EE`       | `#161513` | Page warm paper background                     |
| `--color-surface`       | `#FCFBF8`       | `#1E1D1A` | Cards, portrait/profile frame                  |
| `--color-text`          | `#181715`       | `#F1EFE8` | Primary ink                                    |
| `--color-text-light`    | `#615D55`       | `#A8A296` | Muted body/captions                            |
| `--color-border`        | `#DCD8CD`       | `#33312C` | Hairline dividers                              |
| `--color-border-strong` | `#B9B3A4`       | `#4D4A42` | Card outlines, tag borders                     |
| `--color-accent`        | `#D94F2B`       | `#F0714C` | Vermilion accent (links, kickers, primary CTA) |
| `--color-accent-soft`   | `#F8E3DA`       | `#3A221B` | Tech tag fill, blueprint platform band         |
| `--color-sage`          | `#DCE5DA`       | `#253028` | Stamp badge, SVG accents                       |
| `--color-on-accent`     | `#FFFFFF`       | `#FFFFFF` | Text on vermilion                              |

Keep temporary alias mappings during transition (`--color-primary`, `--color-bg-alt`) only if an unmigrated component still references them, then remove once all sections are ported. Include `@media (prefers-reduced-motion: reduce)` disabling smooth scrolling and transitions.

### 4.2 Typography & Shape

- Load Google Fonts in `index.html` (`preconnect` + `display=swap`) with robust system fallbacks:
  - Display / headings / metrics: `'Fraunces', Georgia, serif` (weights 400–600, normal + italic; italic accent spans in accent color).
  - Body / UI: `'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif` (400–700).
  - Mono kickers, tags, labels: `'JetBrains Mono', ui-monospace, Menlo, monospace` (400–600; uppercase + letter-spacing `0.06em` for kickers).
- Radius: `4–8px` for cards/tags (editorial crispness, not oversized rounded pills except pill buttons/chips/stamp).
- Width: `.wrap` (or `.container` updated consistently) `max-width: 1180px`, `padding: 0 32px` (`0 20px` under 560px).
- Anchor offset: `section[id] { scroll-margin-top: 72px; }` so sticky header never covers section kickers.

### 4.3 Section Order & Mapping

Render in `App.tsx` in this exact order, keeping `GoogleAnalytics` and section view tracking:

| Order | Component                                                                     | DOM `id`                                                       | Kicker                                                           | GA `section_name`                                                          |
| ----- | ----------------------------------------------------------------------------- | -------------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------- |
| 1     | `Header`                                                                      | — (sticky top, height ~72px)                                   | Brand `JH` monogram + `Chu Jian Hao`                             | —                                                                          |
| 2     | `Hero` (includes `BlueprintCard`)                                             | `hero`                                                         | `Senior Software Engineer · Malaysia (GMT+8)` + green status dot | `Hero`                                                                     |
| 3     | `ImpactLedger`                                                                | — (part of hero block or `aria-label="Career impact metrics"`) | 4 metrics: `70%`, `7`, dynamic `{years}+`, `118+`                | —                                                                          |
| 4     | `CaseStudies` (replaces `Projects.tsx`)                                       | `work`                                                         | `01 / Selected Work`                                             | `Projects` (keep existing GA label or `Case Studies` — use `Case Studies`) |
| 5     | `AiWorkflow`                                                                  | `ai-workflow`                                                  | `02 / How I Work with AI`                                        | `AiWorkflow`                                                               |
| 6     | `Labs`                                                                        | `labs`                                                         | `03 / Labs & Open Source`                                        | `Labs`                                                                     |
| 7     | `Experience` (rewritten, includes Education banner)                           | `experience`                                                   | `04 / Experience`                                                | `Experience`                                                               |
| 8     | `Skills` (replaces `About.tsx` skills)                                        | `stack`                                                        | `05 / Capabilities`                                              | `Skills`                                                                   |
| 9     | `ContactCTA` (clean CTA card — replaces commented-out old `Contact.tsx` form) | `contact`                                                      | `06 / Contact`                                                   | `Contact`                                                                  |
| 10    | `Footer`                                                                      | `footer`                                                       | copyright + social links + `AI Workflow` anchor                  | `Contact/Footer`                                                           |

Header nav links (desktop): `Selected Work` (`#work`), `AI Workflow` (`#ai-workflow`), `Labs` (`#labs`), `Experience` (`#experience`), `Stack` (`#stack`), `Contact` (`#contact`) — plus theme toggle (`◐` / sun icon SVG) and `Let's talk` (`mailto:vernonht@gmail.com`) pill. All links point to real existing IDs (fixes current site's dead `#contact` link).

### 4.4 Hero (`Hero.tsx` + `BlueprintCard.tsx`)

- Two-column grid (`1.55fr` / `.85fr`, `align-items: end`), stacking to `1fr` below 920px.
- Left:
  - Eyebrow with green dot + `Senior Software Engineer · Malaysia (GMT+8)`.
  - Fraunces H1: `I build platforms & interfaces that let teams ` + italic accent `ship with confidence.`
  - Lead paragraph with dynamic years from `calculateYearsOfExperience(2017, 5)` (9+ in 2026).
  - CTAs: `Explore case studies →` (`#work`, accent pill), `GitHub ↗`, `LinkedIn ↗`.
- Right — **Profile card** with:
  - Stamp badge above card (`z-index` above frame): `Platform mindset · Full-stack hands`.
  - Top block: dark circular `JH` monogram + `Chu Jian Hao` / `Software Engineer · Malaysia`.
  - **Product-agnostic `BlueprintCard` SVG** — exact labels (no frameworks, vendors, or SaaS products):
    - Top row: `Web Apps` | `Micro-Frontends` | `Mobile Web`
    - Spine band (accent-soft): `Design Systems · CMS · Service Layer`
    - Integration row: `Synchronous APIs` | **`Event-Driven Architecture`** (highlighted with accent border)
    - Backend & data: `API Services` | `Caching` | `Data Stores`
    - Connected by accent vertical stems / bus lines exactly as in the approved `reference-concept.html`.
  - Bottom facts: `Now → Morningstar · Portfolio platforms`, `Before → Mindvalley · SOCAR · Jobstore`, `Degree → Info System Security · APU`.
  - Caption row: `Fig. 01 — App blueprint` + accent link `How I use AI ↓` → `#ai-workflow`.

### 4.5 Impact Ledger (`ImpactLedger.tsx`)

4-column hairline-ruled strip (2×2 below 920px):

1. `70%` — Fewer API requests — `Mindvalley · caching & deduplication (−50% traffic)`
2. `7` — Teams shipping independently — `Custom Storyblok CMS components`
3. `{years}+` — Years in production — `Fintech · mobility · media · recruitment`
4. `118+` — Tests in recent side builds — `91 locker system + 27 Go race-tested concurrency`

### 4.6 Case Studies (`CaseStudies.tsx` + `Lightbox.tsx`)

- Replaces `Projects.tsx` + card modal with editorial alternating case-study rows (`1.1fr / 1fr`, image left on odd, right on even; stacks below 920px).
- Category filter chips: `All work` (`all`), `Frontend & Web3` (`frontend`), `CMS & Platforms` (`cms`), `Full-stack & Backend` (`fullstack`). Items may carry multiple categories (e.g. JurifytePro & Cerah Future match `cms` and `fullstack`).
- 4 case studies (from approved draft):
  1. **Oviato** (`frontend`) — Oviato screenshots gallery; link `https://oviato.com/`.
  2. **JurifytePro** (`cms fullstack`) — JurifytePro gallery; link `https://jurifytepro.com/`.
  3. **Cerah Future** (`cms fullstack`) — Cerah Future gallery; **no external link** (confirmed — matches live repo `Projects.tsx`).
  4. **Agridata** (`fullstack`) — branded `Agridata.svg` logo panel (no screenshot button); label `Private / client platform`.
- Use **all existing screenshot arrays already in `public/images/`** (5 Oviato, 4 JurifytePro, 4 Cerah Future), upgrading the static draft's single-image lightbox to a full gallery lightbox like the current repo.
- **`Lightbox.tsx` accessibility requirements:**
  - `role="dialog"`, `aria-modal="true"`, `aria-label`, Escape to close, ArrowLeft/ArrowRight for gallery navigation (wrap-around), image counter `n / total`, close on backdrop click, body `overflow: hidden` while open (restored on cleanup/unmount), return focus to triggering thumbnail on close.
  - Inline SVG or text buttons for prev/next/close (no Font Awesome dependency).

### 4.7 How I Work with AI Section (`AiWorkflow.tsx`) — Kept Separate from App Blueprint

Exact content from approved `reference-concept.html` (`#ai-workflow`):

- Kicker `02 / How I Work with AI`, H2 `How I work with AI tools, clear guardrails, human-approved PRs.`
- Intro paragraph explaining that AI workflow instructions live in a **separate workflow repository** and proposes **PR changes** to the working repo gated by human approval.
- Two-column `.ai-workflow-layout` (`minmax(0, 1.32fr) minmax(0, .95fr)` — **`minmax(0, ...)` is required** so the `min-width: 620px` SVG scrolls inside its container on mobile rather than causing page-level overflow):
  - Left **two-repo SVG diagram** (`viewBox="0 0 800 376"` from approved draft, using theme CSS vars so it adapts to dark mode):
    - Repo A: `Workflow Repo` with `Skills`, `Docs`, `Guardrails`, `Jira (MCP server)`, `Confluence (MCP server)`, versioned-in-Git strip.
    - Repo B: `Working Code Repo` with `Application source` → `Pull Request` → `CI checks & merge`.
    - Middle lane: `Reads code` arrow from Repo B → Repo A; `PR changes` path from Repo A → **`Human Approvals`** accent gate → `Pull Request` in Repo B.
    - Legend row (Read-only context flow / Gated PR write path / Human sign-off required).
    - Wrap SVG in `overflow-x: auto` container with `min-width: 620px` on SVG + swipe hint visible on small screens (`← Swipe diagram horizontally to explore →`).
  - Right: 4 numbered steps (`01 Load skills, docs & guardrails`, `02 Pull tickets & specs via MCP`, `03 Read the real code repo`, `04 Human approval → PR changes`) + `Why separate repos?` callout box.

### 4.8 Labs (`Labs.tsx`)

2-column grid of 4 cards with inline SVG diagrams from the approved draft (locker state machine, Go VIP/FIFO queue, Laravel API card, Nuxt car racing card):

- `Package Locker Management` — Next.js 16, Prisma 7, PostgreSQL, Tailwind v4, TDD — repo `package_locker_mgmt_system_ee`, badge `91 tests`.
- `Queue Management System (QMS)` — Go, Goroutines, chi/v5, Gorilla WebSocket — repo `go-qms`, badge `27 tests · -race`.
- `Laravel 13 Employee API` — Laravel 13, PHP, REST, PHPUnit, Security — repo `laravel-13-vibe-code`, badge `21 tests passing`.
- `Canvas & WebGL Car Racing` — Nuxt 4, Vue 3, Canvas 2D, PixiJS, Tailwind v4 — live `https://vernonht.github.io/vue-car-racing/` + repo `vue-car-racing`, badge `Playable live`.
  Header links to `https://github.com/vernonht?tab=repositories`.

### 4.9 Experience (`Experience.tsx`)

- Editorial 3-column ledger rows (`200px | 1fr | 1.4fr`, stacking on mobile) from live repo data:
  - Morningstar — Software Engineer — Nov 2024 – Present (NuxtJs, Webpack MFE, Storybook, Playwright)
  - Mindvalley — Frontend Developer — Aug 2022 – Oct 2024 (NuxtJs, VueJs, Storyblok, GraphQL)
  - SOCAR Malaysia — Full Stack Engineer — Mar 2019 – May 2022 (NuxtJs, VueJs, Laravel, ExpressJs, NestJs, MiniApp)
  - Jobstore Group Berhad — Senior Software Engineer — May 2017 – Feb 2019 (VueJs, Laravel, jQuery, Bootstrap, Element-UI)
- Education banner: `Degree in Information System Security — Asia Pacific University of Technology & Innovation (APU / APIIT)` · `2013 — 2017`.

### 4.10 Skills (`Skills.tsx`, replaces `About.tsx`)

- 6-group clean tag grid (3 cols desktop → 1 col mobile) — **no markmap mindmap toggle and no animated SVG-border experiment**:
  - Frontend Architecture, Backend & APIs (includes `Event-Driven (Solace)`), Platform & Delivery (includes `AI-assisted development workflow` as link to `#ai-workflow`), Data & Storage, Testing & Quality, CI/CD & Delivery.

### 4.11 Contact CTA & Footer

- `#contact` dark ink card: `Have a hard platform problem? Let's build the thing.` + `Email vernonht@gmail.com ↗` (`mailto:`), `Copy email address` button (`navigator.clipboard` with `execCommand('copy')` fallback for non-secure contexts + inline confirmation state / toast), `Connect on LinkedIn ↗`.
- `Footer.tsx`: copyright year (dynamic), GitHub (`https://github.com/vernonht`), LinkedIn (`https://www.linkedin.com/in/chu-jian-hao-b39062122/`), Email links, `Footer` section analytics.

### 4.12 Responsive & Mobile Improvements over Static Draft

The static draft hid `.nav` below 920px without a replacement menu. In the React port:

- Implement an accessible **mobile menu toggle** below 920px (hamburger button with `aria-expanded` + `aria-controls`, collapsible nav panel closing on link click, Escape, and viewport resize >920px).
- Preserve `390px` mobile verification: `document.documentElement.scrollWidth <= window.innerWidth` (no page-level horizontal scroll).

---

## 5. Target Code Architecture & Dependency Decisions

### Target `src/` structure

```
src/
├── App.tsx                        # composes sections in §4.3 order + GoogleAnalytics
├── main.tsx                       # unchanged
├── index.css                      # entry CSS: imports tokens/base/components partials (or single organized stylesheet)
├── styles/                        # (optional but recommended) tokens.css, base.css, components.css imported by index.css
├── types/
│   └── portfolio.ts               # Project/CaseStudy, ExperienceItem, LabItem, SkillGroup, StepItem interfaces
├── data/
│   └── portfolio.ts               # SINGLE source of truth for all content (profile, metrics, caseStudies, aiWorkflowSteps, labs, experiences, education, skillGroups, links)
├── hooks/
│   ├── useTheme.ts                # replaces usePalette.ts — light|dark state, <html data-theme>, localStorage('jh-theme')
│   └── useSectionAnalytics.ts     # KEEP unchanged
├── utils/
│   ├── helpers.ts                 # KEEP calculateYearsOfExperience
│   └── clipboard.ts               # copyText(text) with secure-context + fallback handling
└── components/
    ├── Header.tsx                 # rewritten (mobile menu, theme toggle, AI Workflow link)
    ├── Hero.tsx                   # rewritten
    ├── BlueprintCard.tsx          # new (product-agnostic SVG blueprint)
    ├── ImpactLedger.tsx           # new
    ├── SectionHeading.tsx         # new (kicker + title)
    ├── CaseStudies.tsx            # replaces Projects.tsx (or keep filename Projects.tsx exporting CaseStudies — prefer rename for clarity)
    ├── Lightbox.tsx               # new (gallery modal)
    ├── AiWorkflow.tsx                  # new
    ├── Labs.tsx                   # new
    ├── Experience.tsx             # rewritten
    ├── Skills.tsx                 # replaces About.tsx
    ├── ContactCTA.tsx             # new (no fake backend form)
    ├── GoogleAnalytics.tsx        # KEEP unchanged
    └── Footer.tsx                 # rewritten
```

### Files to remove (once no longer imported)

- `src/components/Projects.tsx` (if replaced by `CaseStudies.tsx`), `src/components/About.tsx`, `src/components/Masonry.tsx`, `src/components/Mindmap.tsx`, old `src/components/Contact.tsx`.
- `src/components/animated/RevealCanvas.tsx`, `src/components/animated/TriangleCanvas.tsx`, and empty `animated/` directory.
- `src/hooks/usePalette.ts`, `src/hooks/useScrollFrame.ts` (verify zero imports with grep before deleting).
- Because `tsconfig.json` has `"include": ["src"]` and `noUnusedLocals: true`, `tsc` type-checks **unimported** `.ts`/`.tsx` files too — always delete obsolete files in the same commit that removes their last import so `npm run build` stays green after every step.

### Dependency changes

- **Remove:** `npm uninstall aos markmap-lib markmap-view` and `npm uninstall -D @types/aos`.
  - Rationale: Editorial design is calm, typographic, and anchor-driven; AOS `once: false` fade-up conflicts with immediate anchor readability and reduced-motion preferences. Markmap/d3 is large and only used by the mindmap. Removing them noticeably shrinks bundle size.
  - Also remove `import 'aos/dist/aos.css'` from `App.tsx` and all `data-aos*` attributes (use subtle CSS hover/theme transitions instead).
- **Remove from `index.html`:** Font Awesome CDN `<link>` (use inline SVGs / typographic arrows) and `/vite.svg` favicon (replace with inline `data:image/svg+xml` `JH` vermilion monogram favicon).
- **Keep:** `react`, `react-dom`, `react-ga4`. Keep `<meta>` description and title `Chu Jian Hao — Software Engineer · Platforms & Interfaces`.
- **Theme FOUC prevention:** add tiny inline `<script>` in `index.html` `<head>` before Vite bundle that reads `localStorage.getItem('jh-theme')` and sets `document.documentElement.dataset.theme = saved === 'dark' ? 'dark' : 'light'` (wrapped in try/catch). `useTheme` initializes from `document.documentElement.dataset.theme`. Default is always `'light'` (Editorial paper is the signature look).
- **Prettier ignore:** append `docs/design/**/reference-concept.html` to `.prettierignore`.

---

## 6. Implementation Steps (Branch `feat/editorial-platform-overhaul`)

Each step ends with a passing verification gate and its own focused commit. Do **not** merge to `main` without explicit user approval.

### Step 0 — Protect WIP & create branch (no commit on `main`)

- Stash dirty `main` WIP including untracked `card.html` with named message `wip/pre-editorial-overhaul: ...` (exact commands in §2).
- Confirm `git status --porcelain` is empty; create `feat/editorial-platform-overhaul` from `origin/main`.
- Confirm `node_modules` exists (`npm ci` if needed).

### Step 1 — Save design concept + spec in repo (`docs(design): save editorial platform concept and spec`)

- Copy approved `/Users/jianhao/Code/portfolio-drafts/concept-1-editorial.html` verbatim → `docs/design/editorial-platform/reference-concept.html`.
- Generate and save the 5 reference screenshots in `docs/design/editorial-platform/screenshots/` from that reference file.
- Copy this spec into `docs/design/editorial-platform/SPEC.md` (including §8 confirmed decisions).
- Add `docs/design/**/reference-concept.html` to `.prettierignore`.
- **Gate:** `npm run lint`, `npm run format:check`, `npm run build` all pass; runtime site unchanged at this commit.

### Step 2 — Foundation: tokens, fonts, theme hook & content model (`feat(theme): add editorial tokens, theme hook and content model`)

- Update `index.html` (title, meta description, monogram favicon, Google Fonts links, pre-paint theme script; remove Font Awesome link; verify no Figma `capture.js`).
- Rewrite `src/index.css` into editorial base/tokens (and section styles stubs as needed); create `src/types/portfolio.ts`, `src/data/portfolio.ts` (complete real content), `src/hooks/useTheme.ts`, `src/utils/clipboard.ts`.
- Port `Header.tsx` (theme toggle via `useTheme`, mobile menu, AI Workflow link) and temporarily remove `usePalette` prop usage from `App.tsx`.
- Keep remaining legacy sections compiling by providing temporary `--color-primary` aliases or deferring `App.tsx` full rewiring to Steps 3–5 with per-step build checks (delete `Masonry.tsx` / `About.tsx` only when unhooked from `App.tsx`).
- **Gate:** `npm run build` (`tsc` + Vite), `npm run lint`, `npm run format:check` pass. Commit `usePalette.ts` removal once nothing imports it.

### Step 3 — Hero, BlueprintCard, ImpactLedger & Lightbox (`feat(ui): add editorial hero, blueprint card, ledger and lightbox`)

- Build `SectionHeading.tsx`, `Hero.tsx`, `BlueprintCard.tsx`, `ImpactLedger.tsx`, `Lightbox.tsx` (full gallery + keyboard + focus return + scroll lock) and their CSS.
- Update `App.tsx` to render `Header`, `Hero`, `ImpactLedger`, `CaseStudies` (using `Lightbox` from Step 4 — or build `CaseStudies` + `Lightbox` together here so nothing is stubbed). Recommended: pull `CaseStudies.tsx` into Step 3 so `App.tsx` only ever renders finished components, and delete `Projects.tsx` in the same commit.
- Remove Hero's `RevealCanvas` / `TriangleCanvas` usage and delete `src/components/animated/*` + `src/hooks/useScrollFrame.ts` in this commit after grep confirms zero remaining imports.
- Wire `useSectionAnalytics` for `hero` (`Hero`) and `work` (`Case Studies`).
- **Gate:** `npm run build`, `npm run lint`, `npm run format:check` pass; smoke check header mobile menu, theme toggle persistence, case-study filter, and gallery lightbox in browser.

### Step 4 — AI Workflow & Labs sections (`feat(workflow): add AI workflow section and labs`)

- Build `AiWorkflow.tsx` (with inline two-repo SVG using theme CSS vars, `minmax(0, ...)` layout, `overflow-x` wrapper, legend, 4 steps, callout) and `Labs.tsx` (4 cards with inline SVG illustrations + real repo/demo links).
- Wire `useSectionAnalytics` (`ai-workflow` → `How I Work with AI`, `labs` → `Labs`). Add these sections to `App.tsx` in §4.3 order. Remove `Masonry.tsx` once unhooked from `App.tsx`.
- **Gate:** build/lint/format pass; verify light & dark SVG legibility, mobile horizontal swipe inside card with `document.documentElement.scrollWidth === window.innerWidth` at 390px viewport.

### Step 5 — Experience, Skills, Contact, cleanup, CI fix & docs (`feat(overhaul): complete editorial sections, clean legacy deps and docs`)

- Rewrite `Experience.tsx` (ledger + Education banner), create `Skills.tsx` (replacing `About.tsx`; `AI Agent Workflows` chip links to `#ai-workflow`), create `ContactCTA.tsx` (`id="contact"` with working mailto + copy email; **do not** use old Google Sheets placeholder form), rewrite `Footer.tsx`.
- Update `App.tsx` to final §4.3 composition; remove unused `About.tsx` and old `Contact.tsx`.
- Uninstall legacy deps: `npm uninstall aos markmap-lib markmap-view` and `npm uninstall -D @types/aos`; delete `usePalette.ts` if still present; grep `src` for `aos`, `markmap`, `data-aos`, `usePalette` (expect zero matches).
- **Fix `.github/workflows/test-deploy.yml`:** replace `npm run prettier` with `npm run format:check`.
- Update `README.md` (features, component tree, tech stack versions, removing markmap/AOS references) and rewrite/update `DESIGN_SYSTEM.md` (Editorial tokens table, Fraunces/Space Grotesk/JetBrains Mono typography, component rules, light/dark theme conventions — supersedes the old red/system-font Figma rules). Check `FIGMA_INTEGRATION.md` for references to removed tokens/palettes and update or note supersession.
- **Full verification gate (all must pass):**
  1. `npm run lint`
  2. `npm run format:check`
  3. `npm run build` (compare `dist/assets` JS size against pre-overhaul build — expect meaningful reduction from dropping markmap/d3 & AOS)
  4. `npm run preview` + headless Chrome/Playwright checks at 1440px, 768px, and 390px:
     - Visual parity vs `docs/design/editorial-platform/screenshots/` (hero light/dark, AI Workflow light/dark).
     - All nav links scroll to existing IDs below sticky header.
     - Lightbox opens, cycles all screenshots (5 Oviato, 4 Jurifyte, 4 Cerah), Esc/Arrow keys work, focus returns to trigger, scroll lock releases.
     - Theme toggles and persists across reload with no flash of wrong theme.
     - Copy email works and shows confirmation.
     - Zero browser console errors/warnings (React keys clean).
- Push feature branch to `origin` (`git push -u origin feat/editorial-platform-overhaul`) and open a PR into `main` so CI runs `test-deploy.yml`. **Stop before merging** and ask the user for go-ahead to deploy.

---

## 7. Rollout & Rollback Notes

- **Live site is untouched** by all pushes to `feat/editorial-platform-overhaul` and by opening a PR (`deploy.yml` only triggers on `main` push or manual dispatch).
- **Merging the PR = publishing live to `https://vernonht.github.io/`** via GitHub Actions Pages deployment. Get explicit confirmation from the user first.
- **Rollback:** revert the merge commit on `main` (or reset/redeploy prior known-good commit `9d42fe8` if needed) — GitHub Pages redeploys automatically from `deploy.yml`.
- **Pre-overhaul WIP:** preserved in the named git stash on this machine (`git stash list`). After the new design is live, ask the user whether any part of the old skill-border or `card.html` experiment is still wanted; do not blindly `git stash pop` onto overhauled files (`About.tsx` and `src/index.css` will have been replaced).

---

## 8. Confirmed Decisions (confirmed by user — do not change)

1. **Remove skill mindmap (`markmap`) & Masonry highlights — CONFIRMED.** Use Impact Ledger + Case Studies + 6-group Skills grid. Uninstall `markmap-lib` / `markmap-view` and delete `Masonry.tsx`, `Mindmap.tsx`, and old `About.tsx`.
2. **Remove AOS & hero canvas backgrounds — CONFIRMED.** Uninstall `aos` / `@types/aos`, remove `aos/dist/aos.css` and `data-aos*` attributes, delete `RevealCanvas.tsx`, `TriangleCanvas.tsx`, and `useScrollFrame.ts`. Use CSS transitions and `prefers-reduced-motion` support only.
3. **Cerah Future stays unlinked — CONFIRMED.** Do not add an external link to Cerah Future (matches current live `Projects.tsx` where `link` is commented out).
4. **Morningstar wording — DEFAULT.** Use `Morningstar` (Nov 2024 – Present) matching live `Experience.tsx`.
