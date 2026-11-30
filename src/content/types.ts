import type { Credential } from './credentials'
import type { EducationId, RoleId, SpokenLanguage } from './profile'
import type { Skill, SkillGroup } from './skills'

export type Locale = 'en' | 'pt-BR'
export type SectionId = 'home' | 'about' | 'experience' | 'projects' | 'skills' | 'certifications' | 'education' | 'contact'
export type ProjectId = 'ecommerce' | 'pipeline' | 'warehouse' | 'integration' | 'revenue' | 'financial-ai' | 'cloud'
export type ProjectStatus = 'planned' | 'published'
export type LocalizedProject = { description: string; architecture: readonly string[] }
type PublishedProjectCopy = LocalizedProject & { category: string; screenshotAlt: string; features: readonly string[] }

export type Copy = {
  nav: Record<SectionId, string>
  skip: string
  navigation: string
  menu: string
  theme: string
  headline: [string, string]
  intro: string
  viewProjects: string
  coreTechnologies: string
  flowTitle: string
  flow: [string, string, string, string]
  about: string[]
  current: string
  location: string
  present: string
  responsibilities: Record<RoleId, string[]>
  projectsIntro: string
  statuses: Record<ProjectStatus, string>
  architecture: string
  publishedArchitecture: string
  publishedTechnologies: string
  dashboard: string
  dashboardPreview: string
  features: string
  technologies: string
  pendingRepository: string
  repository: string
  backToTop: string
  credentialGroups: Record<Credential['category'] | 'courses', string>
  credentialTypes: Record<Credential['type'], string>
  credentialLevels: Record<Credential['level'], string>
  verifyCredential: string
  programs: Record<EducationId, string>
  languages: {
    title: string
    items: Record<SpokenLanguage, { name: string; proficiency: string; detail?: string }>
  }
  inProgress: string
  expected: string
  contact: string
  downloadCv: string
  skillLabels: Partial<Record<Skill, string>>
  skillGroups: Record<SkillGroup, string>
  moreProjects: string
  projects: Record<Exclude<ProjectId, 'ecommerce'>, LocalizedProject> & { ecommerce: PublishedProjectCopy }
}
