// Figma MCP Configuration
// Metadata for mapping Figma designs to Editorial Platform React components

export const figmaConfig = {
  projectName: 'Portfolio Landing Page',
  designSystem: 'Editorial Platform',
  fileKey: '9W4njGh1dj62MaFaEuIOlC',

  // Component mappings from Figma to source code
  componentMappings: {
    Header: {
      source: 'src/components/Header.tsx',
      label: 'React',
      description: 'Sticky header with monogram, nav, mobile menu and theme toggle',
    },
    Hero: {
      source: 'src/components/Hero.tsx',
      label: 'React',
      description: 'Editorial hero headline, CTAs and profile/blueprint card',
    },
    BlueprintCard: {
      source: 'src/components/BlueprintCard.tsx',
      label: 'React',
      description: 'Product-agnostic SVG architecture blueprint',
    },
    ImpactLedger: {
      source: 'src/components/ImpactLedger.tsx',
      label: 'React',
      description: 'Four-column impact metrics strip',
    },
    CaseStudies: {
      source: 'src/components/CaseStudies.tsx',
      label: 'React',
      description: 'Filterable editorial case studies with screenshot gallery',
    },
    Lightbox: {
      source: 'src/components/Lightbox.tsx',
      label: 'React',
      description: 'Accessible screenshot gallery modal',
    },
    AiWorkflow: {
      source: 'src/components/AiWorkflow.tsx',
      label: 'React',
      description: 'AI-assisted development workflow diagram and steps',
    },
    Labs: {
      source: 'src/components/Labs.tsx',
      label: 'React',
      description: 'Labs and open-source side projects grid',
    },
    Experience: {
      source: 'src/components/Experience.tsx',
      label: 'React',
      description: 'Career experience ledger and education banner',
    },
    Skills: {
      source: 'src/components/Skills.tsx',
      label: 'React',
      description: 'Six-group capabilities grid',
    },
    ContactCTA: {
      source: 'src/components/ContactCTA.tsx',
      label: 'React',
      description: 'Contact call-to-action card with mailto and copy email',
    },
    Footer: {
      source: 'src/components/Footer.tsx',
      label: 'React',
      description: 'Footer with copyright and text links',
    },
  },

  // Design tokens mapping (mirrors src/styles/tokens.css)
  designTokens: {
    colors: {
      light: {
        bg: '#F6F4EE',
        surface: '#FCFBF8',
        text: '#181715',
        textLight: '#615D55',
        border: '#DCD8CD',
        borderStrong: '#B9B3A4',
        accent: '#D94F2B',
        accentSoft: '#F8E3DA',
        sage: '#DCE5DA',
        onAccent: '#FFFFFF',
      },
      dark: {
        bg: '#161513',
        surface: '#1E1D1A',
        text: '#F1EFE8',
        textLight: '#A8A296',
        border: '#33312C',
        borderStrong: '#4D4A42',
        accent: '#F0714C',
        accentSoft: '#3A221B',
        sage: '#253028',
        onAccent: '#FFFFFF',
      },
    },
    typography: {
      display: "'Fraunces', Georgia, serif",
      body: "'Space Grotesk', sans-serif",
      mono: "'JetBrains Mono', monospace",
      lineHeight: 1.6,
    },
    spacing: {
      xs: '4px',
      sm: '8px',
      md: '16px',
      lg: '24px',
      xl: '32px',
      section: '88px',
    },
  },

  // Motion conventions (CSS transitions, no AOS)
  transitions: {
    themeChange: 'background-color 0.25s ease, color 0.25s ease',
    interactiveHover: '0.15s ease',
  },

  // Responsive breakpoints (matches CSS media queries)
  breakpoints: {
    mobile: '0px',
    compact: '560px',
    desktop: '920px',
    maxWidth: '1180px',
  },

  // Asset paths
  assetPaths: {
    logos: '/images/external-logo/',
    screenshots: '/images/screenshots/',
    icons: 'Inline SVG for UI controls; Font Awesome 6.5.1 (CDN) for GitHub/LinkedIn brand icons',
  },

  bestPractices: {
    naming: 'Use React component names matching Figma component names',
    content: 'Keep copy and links in src/data/portfolio.ts with types in src/types/portfolio.ts',
    styling: 'Use CSS custom properties from src/styles/tokens.css (imported via src/index.css)',
    animations: 'Use CSS transitions with prefers-reduced-motion support',
    accessibility:
      'Ensure WCAG AA contrast (4.5:1 for body text), keyboard support and aria attributes',
  },
}
