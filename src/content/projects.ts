import dashboardScreenshot from '../assets/screenshot-dashboard.png'
import type { ProjectId } from './types'

type ProjectBase = {
  title: string
  technologies: string[]
}

type PlannedProject = ProjectBase & {
  id: Exclude<ProjectId, 'ecommerce'>
  status: 'planned'
  repository?: string
}

type PublishedProject = ProjectBase & {
  id: 'ecommerce'
  status: 'published'
  repository: string
  dashboard: string
  screenshot: { src: string; width: number; height: number }
}

export type Project = PlannedProject | PublishedProject

export const projects: Project[] = [
  {
    id: 'ecommerce',
    title: 'E-commerce Data Pipeline',
    status: 'published',
    technologies: ['Python', 'SQL', 'Google BigQuery', 'Pandas', 'Looker Studio', 'ETL'],
    repository: 'https://github.com/FASilva13/ecommerce-data',
    dashboard: 'https://datastudio.google.com/reporting/2ca31b0c-8bec-4407-8831-50f9711a8588',
    screenshot: { src: dashboardScreenshot, width: 1088, height: 817 },
  },
  { id: 'pipeline', title: 'Data Engineering Pipeline', status: 'planned', technologies: ['Python', 'Cloud Storage', 'BigQuery'] },
  { id: 'warehouse', title: 'Modern Data Warehouse', status: 'planned', technologies: ['BigQuery', 'dbt', 'SQL'] },
  { id: 'integration', title: 'Enterprise Systems Integration', status: 'planned', technologies: ['Cloud Run', 'Pub/Sub', 'REST APIs'] },
  { id: 'revenue', title: 'SaaS Revenue Analytics', status: 'planned', technologies: ['SQL', 'dbt', 'Looker Studio'] },
  { id: 'financial-ai', title: 'AI Financial Analyst', status: 'planned', technologies: ['Python', 'BigQuery', 'Vertex AI'] },
  { id: 'cloud', title: 'Cloud Infrastructure', status: 'planned', technologies: ['Terraform', 'Google Cloud', 'GitHub Actions'] },
]
