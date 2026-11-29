import type { Locale } from './types'

export const profile = {
  name: 'Fernando Alves da Silva',
  professionalName: 'Fernando Silva',
  initials: 'FS',
  role: 'Senior BI Analyst',
  technologies: ['Google Cloud', 'BigQuery', 'Python', 'SQL'],
  resumes: {
    en: 'https://docs.google.com/document/d/1QvtzeX7QYglsajbtBQLxe5E4UTpv5Q9vKSu3W2GiVAI/export?format=pdf',
    'pt-BR': 'https://docs.google.com/document/d/1ThupXu8TYjWce535CfEZb1YORs5mH-IuwqV6lck1Nf8/export?format=pdf',
  } satisfies Record<Locale, string>,
  contacts: [
    { label: 'GitHub', href: 'https://github.com/FASilva13' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/xfernandosilva/' },
    { label: 'ferdi.asilva@gmail.com', href: 'mailto:ferdi.asilva@gmail.com' },
  ],
}

export type RoleId = 'tigabytes-senior' | 'tigabytes-mid' | 'destro-mid' | 'destro-trade' | 'destro-intern' | 'texs-support'

export type Role = { id: RoleId; title: string; start: string; end?: string; team?: string }

export const experience: { company: string; roles: Role[] }[] = [
  {
    company: 'Tigabytes',
    roles: [
      { id: 'tigabytes-senior', title: profile.role, team: 'Projects & Platforms', start: '2026-10' },
      { id: 'tigabytes-mid', title: 'Mid-level BI Analyst', start: '2022-07', end: '2026-10' },
    ],
  },
  {
    company: 'Grupo Destro',
    roles: [
      { id: 'destro-mid', title: 'Mid-level BI Analyst', start: '2020-12', end: '2022-07' },
      { id: 'destro-trade', title: 'Trade Marketing Assistant', start: '2019-03', end: '2020-11' },
      { id: 'destro-intern', title: 'IT Intern', start: '2018-12', end: '2019-03' },
    ],
  },
  {
    company: 'TEXS — Technologic Experience Systems',
    roles: [{ id: 'texs-support', title: 'Technical Support', start: '2018-08', end: '2018-12' }],
  },
]

export const certifications = {
  professional: ['Google Cloud Data Analytics Certificate'],
  badges: ['Build a Data Warehouse with BigQuery', 'Derive Insights from BigQuery Data'],
  courses: ['Foundations: Data, Data, Everywhere', 'O poder da narrativa: como visualizar dados na nuvem'],
} as const

export type CredentialGroup = keyof typeof certifications
export type EducationId = 'univesp' | 'usf'

export const education: { id: EducationId; institution: string; start: string; end: string; inProgress?: boolean }[] = [
  { id: 'univesp', institution: 'UNIVESP', start: '2026-06', end: '2030-06', inProgress: true },
  { id: 'usf', institution: 'Universidade São Francisco — USF', start: '2017', end: '2019' },
]
