import type { ReactNode } from 'react'
import type { SectionId } from '../../content/types'

export function Section({ id, title, children }: { id: SectionId; title: string; children: ReactNode }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={id + '-title'} className="section">
      <h2 id={id + '-title'}>{title}</h2>
      {children}
    </section>
  )
}
