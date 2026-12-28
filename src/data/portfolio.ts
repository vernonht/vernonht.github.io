import type {
  CaseFilterOption,
  CaseStudy,
  EducationInfo,
  ExperienceItem,
  LabItem,
  NavLink,
  SkillGroup,
  StepItem,
} from '../types/portfolio'

export const PROFILE = {
  name: 'Chu Jian Hao',
  shortName: 'Jian Hao',
  monogram: 'JH',
  role: 'Software Engineer',
  location: 'Malaysia',
  timezone: 'GMT+8',
  email: 'vernonht@gmail.com',
  github: 'https://github.com/vernonht',
  githubRepos: 'https://github.com/vernonht?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/chu-jian-hao-b39062122/',
} as const

export const NAV_LINKS: NavLink[] = [
  { label: 'Selected Work', href: '#work' },
  { label: 'AI Workflow', href: '#ai-workflow' },
  { label: 'Labs', href: '#labs' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
]

export const CASE_FILTERS: CaseFilterOption[] = [
  { id: 'all', label: 'All work' },
  { id: 'frontend', label: 'Frontend & Web3' },
  { id: 'cms', label: 'CMS & Platforms' },
  { id: 'fullstack', label: 'Full-stack & Backend' },
]

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'oviato',
    numberLabel: 'Case 01 · Web3 / Fintech UX',
    title: 'Oviato',
    description:
      'Passkey-native wallet infrastructure built for social distribution. Explores modern WebAuthn authentication patterns that replace seed-phrase friction with familiar, secure device credentials.',
    categories: ['frontend'],
    facts: [
      { label: 'Focus', value: 'Passkey auth & wallet UX' },
      { label: 'Stack', value: 'Next.js, Zustand, Shadcn/ui' },
    ],
    tech: ['Next.js', 'React / Vite', 'Zustand', 'TailwindCSS', 'Shadcn/ui'],
    screenshotAlt: 'Oviato application screenshot',
    screenshots: [
      '/images/screenshots/oviato/oviato screenshot 1.png',
      '/images/screenshots/oviato/oviato screenshot 2.png',
      '/images/screenshots/oviato/oviato screenshot 3.png',
      '/images/screenshots/oviato/oviato screenshot 4.png',
      '/images/screenshots/oviato/oviato screenshot 5.png',
    ],
    mediaCaptionLeft: 'Product interface',
    mediaCaptionRight: 'Click to enlarge',
    lightboxLabel: 'Oviato screenshots',
    lightboxCaption: 'Oviato — Passkey-native wallet infrastructure interface',
    link: { label: 'Visit oviato.com ↗', href: 'https://oviato.com/' },
  },
  {
    id: 'jurifytepro',
    numberLabel: 'Case 02 · Legal Tech SaaS',
    title: 'JurifytePro',
    description:
      'A CMS platform empowering legal service and conveyancing operations — centralizing business expansion, management workflows, and internal controls for law firms.',
    categories: ['cms', 'fullstack'],
    facts: [
      { label: 'Domain', value: 'Conveyancing & legal ops' },
      { label: 'Stack', value: 'Next.js, MongoDB, Ant Design' },
    ],
    tech: ['Next.js', 'Context API', 'MongoDB', 'TailwindCSS', 'Antd'],
    screenshotAlt: 'JurifytePro CMS dashboard screenshot',
    screenshots: [
      '/images/screenshots/jurifytepro/jurifytepro screenshot 1.png',
      '/images/screenshots/jurifytepro/jurifytepro screenshot 2.png',
      '/images/screenshots/jurifytepro/jurifytepro screenshot 3.png',
      '/images/screenshots/jurifytepro/jurifytepro screenshot 4.png',
    ],
    mediaCaptionLeft: 'Operations dashboard',
    mediaCaptionRight: 'Click to enlarge',
    lightboxLabel: 'JurifytePro screenshots',
    lightboxCaption: 'JurifytePro — Legal operations and conveyancing CMS',
    link: { label: 'Visit jurifytepro.com ↗', href: 'https://jurifytepro.com/' },
  },
  {
    id: 'cerah-future',
    numberLabel: 'Case 03 · EdTech Platform',
    title: 'Cerah Future',
    description:
      'Digitizes higher-education services: tracks student records end-to-end and automates the admissions pipeline for education providers.',
    categories: ['cms', 'fullstack'],
    facts: [
      { label: 'Domain', value: 'Admissions automation' },
      { label: 'Stack', value: 'Laravel, Vue, Inertia.js' },
    ],
    tech: ['Laravel 8+', 'Vue', 'MySQL', 'Inertia.js'],
    screenshotAlt: 'Cerah Future platform screenshot',
    screenshots: [
      '/images/screenshots/cerah-future/cf screenshot 1.png',
      '/images/screenshots/cerah-future/cf screenshot 2.png',
      '/images/screenshots/cerah-future/cf screenshot 3.png',
      '/images/screenshots/cerah-future/cf screenshot 4.png',
    ],
    mediaCaptionLeft: 'Admissions platform',
    mediaCaptionRight: 'Click to enlarge',
    lightboxLabel: 'Cerah Future screenshots',
    lightboxCaption: 'Cerah Future — Higher education and admissions platform',
  },
  {
    id: 'agridata',
    numberLabel: 'Case 04 · AgTech & Fintech',
    title: 'Agridata',
    description:
      'A platform helping farmers manage agricultural operations and monitor crops — translating field activity into credit scores so smallholders can qualify for financing.',
    categories: ['fullstack'],
    facts: [
      { label: 'Domain', value: 'Farm ops → credit scoring' },
      { label: 'Stack', value: 'NestJS, PostgreSQL' },
    ],
    tech: ['NestJS', 'PostgreSQL', 'TypeScript'],
    screenshotAlt: 'Agridata logo',
    screenshots: [],
    logoUrl: '/images/external-logo/Agridata.svg',
    logoCaption: 'Agri-operations · Credit scoring · Loan readiness',
    mediaCaptionLeft: 'Platform identity',
    mediaCaptionRight: 'AgTech',
    lightboxLabel: 'Agridata logo',
    lightboxCaption: '',
    metaNote: 'Private / client platform',
  },
]

export const AI_WORKFLOW_STEPS: StepItem[] = [
  {
    number: '01',
    title: 'Load skills, docs & guardrails',
    body: [
      {
        text: 'Agent sessions start in the workflow repo — reusable skills, team documentation, and guardrail rules are versioned in one place.',
      },
    ],
  },
  {
    number: '02',
    title: 'Pull tickets & specs via MCP',
    body: [
      { text: 'MCP integrations connect directly to ' },
      { text: 'Jira', bold: true },
      { text: ' for tickets and ' },
      { text: 'Confluence', bold: true },
      { text: ' for specs and engineering context.' },
    ],
  },
  {
    number: '03',
    title: 'Read the real code repo',
    body: [
      {
        text: 'The agent reads the actual working codebase — existing conventions, types, and tests — without adding AI scaffolding to the app repo.',
      },
    ],
  },
  {
    number: '04',
    title: 'Human approval → PR changes',
    body: [
      { text: 'Proposed diffs pass a ' },
      { text: 'human approval', bold: true },
      { text: ' checkpoint before being raised as a ' },
      { text: 'Pull Request', bold: true },
      {
        text: ' against the working code repo, where CI and review run as normal.',
      },
    ],
  },
]

export const LABS: LabItem[] = [
  {
    id: 'locker',
    meta: 'TypeScript · Next.js 16',
    badge: '91 tests',
    title: 'Package Locker Management',
    description: [
      {
        text: 'Spec-driven, test-first parcel locker system with PostgreSQL + Prisma 7, strict locker state machines, DB-configured storage fees, and two-factor pickup.',
      },
    ],
    tech: ['Next.js 16', 'Prisma 7', 'PostgreSQL', 'Tailwind v4', 'TDD'],
    links: [
      {
        label: 'Source ↗',
        href: 'https://github.com/vernonht/package_locker_mgmt_system_ee',
      },
    ],
    visual: 'locker',
  },
  {
    id: 'qms',
    meta: 'Go · Concurrency',
    badge: '27 tests · -race',
    title: 'Queue Management System (QMS)',
    description: [
      {
        text: 'Thread-safe priority queue (VIP before normal, order return on bot interruption) with worker goroutines, ',
      },
      { text: 'sync/atomic', code: true },
      { text: ' IDs, and WebSocket state fan-out — zero polling.' },
    ],
    tech: ['Go', 'Goroutines', 'chi/v5', 'Gorilla WebSocket'],
    links: [{ label: 'Source ↗', href: 'https://github.com/vernonht/go-qms' }],
    visual: 'queue',
  },
  {
    id: 'laravel-api',
    meta: 'PHP · REST API',
    badge: '21 tests passing',
    title: 'Laravel 13 Employee API',
    description: [
      {
        text: 'Security-hardened employee CRUD API: token auth with constant-time comparison, pagination, multi-field filtering/sorting, soft deletes, factories, and a full audit-to-18-commit refactor.',
      },
    ],
    tech: ['Laravel 13', 'PHP', 'REST', 'PHPUnit', 'Security'],
    links: [
      {
        label: 'Source ↗',
        href: 'https://github.com/vernonht/laravel-13-vibe-code',
      },
    ],
    visual: null,
  },
  {
    id: 'racing',
    meta: 'Nuxt 4 · Graphics',
    badge: 'Playable live',
    title: 'Canvas & WebGL Car Racing',
    description: [
      {
        text: 'A lane-dodging browser game built with Nuxt 4 and Tailwind v4 — implemented twice: first in Canvas 2D, then rebuilt with PixiJS (WebGL/WebGPU). Configurable lanes, speed, and difficulty.',
      },
    ],
    tech: ['Nuxt 4', 'Vue 3', 'Canvas 2D', 'PixiJS', 'Tailwind v4'],
    links: [
      { label: 'Play live ↗', href: 'https://vernonht.github.io/vue-car-racing/' },
      { label: 'Source ↗', href: 'https://github.com/vernonht/vue-car-racing' },
    ],
    visual: null,
  },
]

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'morningstar',
    period: 'Nov 2024 — Present',
    title: 'Software Engineer',
    company: 'Morningstar',
    industry: 'Financial services & investment research',
    highlights: [
      [
        {
          text: 'Contributing to portfolio management platforms used by financial professionals.',
        },
      ],
      [
        { text: 'Supporting a large-scale ' },
        { text: 'Vue.js migration', bold: true },
        { text: ', improving maintainability and scalability.' },
      ],
      [
        { text: 'Working within micro-frontend architecture using ' },
        { text: 'Webpack Module Federation', bold: true },
        { text: '.' },
      ],
    ],
    tech: ['Nuxt.js', 'Webpack MFE', 'Storybook', 'Playwright'],
  },
  {
    id: 'mindvalley',
    period: 'Aug 2022 — Oct 2024',
    title: 'Frontend Developer',
    company: 'Mindvalley',
    industry: 'Digital education & media',
    highlights: [
      [
        { text: 'Developed custom ' },
        { text: 'Storyblok CMS components', bold: true },
        { text: ' enabling 7 teams to ship independently.' },
      ],
      [
        { text: 'Refactored API service layers, ' },
        { text: 'cutting API requests by 70% and traffic by 50%', bold: true },
        { text: '.' },
      ],
      [{ text: 'Reduced technical debt through code reviews and refactoring initiatives.' }],
    ],
    tech: ['Nuxt.js', 'Vue.js', 'Storyblok', 'GraphQL'],
  },
  {
    id: 'socar',
    period: 'Mar 2019 — May 2022',
    title: 'Full Stack Engineer',
    company: 'SOCAR Malaysia',
    industry: 'Mobility & car-sharing',
    highlights: [
      [{ text: 'Built internal operations admin panel streamlining daily workflows.' }],
      [
        { text: 'Implemented a ' },
        { text: 'localization platform in NestJS', bold: true },
        { text: ' for multi-language regional support.' },
      ],
      [{ text: 'Delivered features across web, backend, and MiniApp ecosystems.' }],
    ],
    tech: ['Nuxt.js', 'Vue.js', 'Laravel', 'NestJS', 'Express.js'],
  },
  {
    id: 'jobstore',
    period: 'May 2017 — Feb 2019',
    title: 'Senior Software Engineer',
    company: 'Jobstore Group Berhad',
    industry: 'Recruitment & HR tech',
    highlights: [
      [{ text: 'Developed web applications using Vue.js and modern JavaScript.' }],
      [{ text: 'Built RESTful APIs with Laravel.' }],
      [{ text: 'Worked with component libraries including Bootstrap 4 and Element-UI.' }],
    ],
    tech: ['Vue.js', 'Laravel', 'jQuery', 'Bootstrap'],
  },
]

export const EDUCATION: EducationInfo = {
  degree: 'Degree in Information System Security',
  institution: 'Asia Pacific University of Technology & Innovation (APU / APIIT)',
  period: '2013 — 2017',
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Architecture',
    skills: [
      { label: 'Vue.js' },
      { label: 'Nuxt.js' },
      { label: 'React' },
      { label: 'Next.js' },
      { label: 'TypeScript' },
      { label: 'Webpack Module Federation' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    skills: [
      { label: 'Node.js' },
      { label: 'NestJS' },
      { label: 'Express.js' },
      { label: 'Laravel' },
      { label: 'GraphQL' },
      { label: 'REST APIs' },
      { label: 'Event-Driven (Solace)' },
      { label: 'Go' },
    ],
  },
  {
    id: 'platform',
    title: 'Platform & Delivery',
    skills: [
      { label: 'Storyblok' },
      { label: 'Design Systems' },
      { label: 'Localization Platforms' },
      { label: 'Micro-Frontends' },
      { label: 'AI Agent Workflows', href: '#ai-workflow' },
    ],
  },
  {
    id: 'data',
    title: 'Data & Storage',
    skills: [
      { label: 'PostgreSQL' },
      { label: 'MySQL' },
      { label: 'MongoDB' },
      { label: 'Redis' },
      { label: 'Prisma' },
    ],
  },
  {
    id: 'testing',
    title: 'Testing & Quality',
    skills: [
      { label: 'Playwright' },
      { label: 'Cypress' },
      { label: 'PHPUnit' },
      { label: 'Go testing / -race' },
      { label: 'E2E Automation' },
    ],
  },
  {
    id: 'cicd',
    title: 'CI/CD & Delivery',
    skills: [
      { label: 'GitHub Actions' },
      { label: 'Harness' },
      { label: 'AWS Amplify' },
      { label: 'GCP Cloud Build' },
      { label: 'Git' },
    ],
  },
]
