export type Theme = 'light' | 'dark'

export type CaseCategory = 'frontend' | 'cms' | 'fullstack'

export interface NavLink {
  label: string
  href: string
}

export interface RichTextPart {
  text: string
  bold?: boolean
  code?: boolean
}

export interface CaseFilterOption {
  id: 'all' | CaseCategory
  label: string
}

export interface ExternalLink {
  label: string
  href: string
}

export interface CaseStudy {
  id: string
  numberLabel: string
  title: string
  description: string
  categories: CaseCategory[]
  facts: Array<{ label: string; value: string }>
  tech: string[]
  screenshotAlt: string
  screenshots: string[]
  logoUrl?: string
  logoCaption?: string
  mediaCaptionLeft: string
  mediaCaptionRight: string
  lightboxLabel: string
  lightboxCaption: string
  link?: ExternalLink
  metaNote?: string
}

export interface StepItem {
  number: string
  title: string
  body: RichTextPart[]
}

export interface LabItem {
  id: string
  meta: string
  badge: string
  title: string
  description: RichTextPart[]
  tech: string[]
  links: ExternalLink[]
  visual: 'locker' | 'queue' | null
}

export interface ExperienceItem {
  id: string
  period: string
  title: string
  company: string
  industry: string
  highlights: RichTextPart[][]
  tech: string[]
}

export interface EducationInfo {
  degree: string
  institution: string
  period: string
}

export interface SkillItem {
  label: string
  href?: string
}

export interface SkillGroup {
  id: string
  title: string
  skills: SkillItem[]
}
