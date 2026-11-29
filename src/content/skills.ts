export const skills = {
  development: ['Python', 'SQL', 'JavaScript', 'Apps Script'],
  cloud: ['Google Cloud', 'BigQuery', 'Cloud Run', 'Cloud Scheduler', 'Pub/Sub', 'Secret Manager', 'Cloud SQL'],
  engineering: ['ETL/ELT', 'Data Pipelines', 'Data Ingestion', 'Data Modeling', 'Data Warehousing', 'Data Validation', 'SQL Optimization'],
  analytics: ['Looker Studio', 'Power BI', 'SAP Business Objects', 'Financial Analytics', 'Commercial Analytics', 'Looker', 'SaaS Metrics'],
  integration: ['REST APIs', 'HubSpot', 'NetSuite', 'Neogrid', 'Accera', 'Mtrix', 'OAuth 2.0', 'SuiteQL'],
  tools: ['DB2', 'Jenkins', 'Google Sheets', 'Excel'],
  learning: ['dbt', 'Advanced Analytics Engineering'],
} as const

export type SkillGroup = keyof typeof skills
export type Skill = (typeof skills)[SkillGroup][number]
