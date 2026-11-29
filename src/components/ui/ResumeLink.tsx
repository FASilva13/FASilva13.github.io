import { Download } from 'lucide-react'
import { profile } from '../../content/profile'
import type { Locale } from '../../content/types'

export function ResumeLink({ locale, label }: { locale: Locale; label: string }) {
  return (
    <a className="button secondary gap-2" href={profile.resumes[locale]} target="_blank" rel="noopener noreferrer">
      <Download size={16} aria-hidden="true" />
      {label}
    </a>
  )
}
