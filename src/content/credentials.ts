import analyticsImage from '../assets/credentials/data-analytics-certificate.png'
import warehouseImage from '../assets/credentials/bigquery-warehouse.png'
import insightsImage from '../assets/credentials/bigquery-insights.png'

export type Credential = {
  name: string
  issuer: string
  issuedOn: string
  image: string
  category: 'professional' | 'badges'
  type: 'validation'
  level: 'foundational' | 'intermediate'
  verificationUrl: string
}

export const primaryCredential: Credential = {
  name: 'Google Cloud Data Analytics Certificate',
  issuer: 'Google Cloud',
  issuedOn: '2026-04-05',
  image: analyticsImage,
  category: 'professional',
  type: 'validation',
  level: 'foundational',
  verificationUrl: 'https://www.credly.com/badges/ecb7d300-7493-4a24-88ad-f1bbd10af9bf/public_url',
}

export const skillBadges: Credential[] = [
  {
    name: 'Build a Data Warehouse with BigQuery Skill Badge',
    issuer: 'Google Cloud',
    issuedOn: '2026-10-04',
    image: warehouseImage,
    category: 'badges',
    type: 'validation',
    level: 'intermediate',
    verificationUrl: 'https://www.credly.com/badges/eefc156d-8269-468b-9cfe-8ff4357a200d/public_url',
  },
  {
    name: 'Derive Insights from BigQuery Data Skill Badge',
    issuer: 'Google Cloud',
    issuedOn: '2026-10-24',
    image: insightsImage,
    category: 'badges',
    type: 'validation',
    level: 'foundational',
    verificationUrl: 'https://www.credly.com/badges/e41d233e-7a23-44f6-8311-983216637eb5/public_url',
  },
]

export const additionalCourses = [
  { name: 'Foundations: Data, Data, Everywhere', language: 'en' },
  { name: 'O poder da narrativa: como visualizar dados na nuvem', language: 'pt-BR' },
] as const
