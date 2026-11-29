import { ChartNoAxesCombined, Database, Layers3, Plug } from 'lucide-react'
import { Architecture } from '../components/ui/Architecture'
import { ResumeLink } from '../components/ui/ResumeLink'
import { profile } from '../content/profile'
import type { Copy, Locale } from '../content/types'

const flowIcons = [Plug, Layers3, Database, ChartNoAxesCombined]

export function Home({ copy, locale }: { copy: Copy; locale: Locale }) {
  return (
    <section id="home" tabIndex={-1} aria-labelledby="headline" className="hero">
      <div>
        <p className="eyebrow">{profile.name} <span aria-hidden="true">/</span> {profile.role}</p>
        <h1 id="headline">{copy.headline[0]} <span>{copy.headline[1]}</span></h1>
        <p className="hero-intro">{copy.intro}</p>
        <div className="flex flex-wrap gap-3">
          <a className="button primary" href="#projects">{copy.viewProjects}</a>
          <a className="button secondary" href="#experience">{copy.nav.experience}</a>
          <ResumeLink locale={locale} label={copy.downloadCv} />
        </div>
        <div className="hero-stack">
          <p className="caption">{copy.coreTechnologies}</p>
          <ul>{profile.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul>
        </div>
      </div>
      <Architecture caption={copy.flowTitle} steps={copy.flow} icons={flowIcons} />
    </section>
  )
}
