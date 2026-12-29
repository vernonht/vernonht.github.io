# Figma Integration Guide

This guide explains how Figma designs map to the **Editorial Platform** portfolio codebase.

## Related Files

- `DESIGN_SYSTEM.md` — canonical Editorial tokens, typography, and component rules
- `docs/design/editorial-platform/SPEC.md` — approved design specification
- `docs/design/editorial-platform/reference-concept.html` — approved static reference
- `config/figma.config.ts` — component-to-file mappings and token metadata
- `src/styles/tokens.css` — runtime CSS custom properties

> **Important:** Do **not** commit `https://mcp.figma.com/.../capture.js` (or any Figma HTML-import capture script) into `index.html`. If you need Figma's html-to-design capture locally, inject it temporarily and remove it before committing. `index.html` must ship clean, with only fonts, meta tags, the pre-paint theme script, and the Vite entry script.

---

## Design Tokens

All color tokens are CSS custom properties in `src/styles/tokens.css`, switched via `data-theme` (`light` default, `dark` alternate) on `<html>`:

```css
:root,
[data-theme='light'] {
  --color-bg: #f6f4ee;
  --color-surface: #fcfbf8;
  --color-text: #181715;
  --color-text-light: #615d55;
  --color-border: #dcd8cd;
  --color-border-strong: #b9b3a4;
  --color-accent: #d94f2b;
  --color-accent-soft: #f8e3da;
  --color-sage: #dce5da;
  --color-on-accent: #ffffff;
}
```

### Typography

- Display headings: `'Fraunces', Georgia, serif`
- Body / UI: `'Space Grotesk', sans-serif`
- Labels / kickers: `'JetBrains Mono', monospace`

### Workflow

1. Update or prototype in Figma using the tokens above.
2. Map changes to CSS custom properties in `src/styles/tokens.css` and component styles in `src/styles/*.css`.
3. Update content in `src/data/portfolio.ts` and component markup in `src/components/`.
4. Verify with `npm run lint`, `npm run format:check`, and `npm run build` before opening a PR.
