import { BrainCircuit, ChartNoAxesCombined, Cloud, Database, GitBranch, Network, Workflow } from 'lucide-react'
import { Architecture } from '../components/ui/Architecture'
import { Section } from '../components/ui/Section'
import { projects } from '../content/projects'
import type { Project } from '../content/projects'
import type { Copy, ProjectId } from '../content/types'

const icons = { pipeline: Workflow, warehouse: Database, integration: Network, revenue: ChartNoAxesCombined, 'financial-ai': BrainCircuit, cloud: Cloud } satisfies Record<Exclude<ProjectId, 'ecommerce'>, typeof Workflow>

const published = projects.filter((project) => project.status === 'published')
const planned = projects.filter((project) => project.status === 'planned')
const priority = planned.slice(0, 3)
const remaining = planned.slice(3)

function TechnologyTags({ project, label }: { project: Project; label: string }) {
  return (
    <ul className="tags" aria-label={label}>
      {project.technologies.map((technology) => <li className="tag" key={technology}>{technology}</li>)}
    </ul>
  )
}

function ProjectCard({ project, copy }: { project: (typeof planned)[number]; copy: Copy }) {
  const Icon = icons[project.id]
  const content = copy.projects[project.id]

  return (
    <article className="project-card">
      <div className="project-heading">
        <span className="project-icon"><Icon size={19} aria-hidden="true" /></span>
        <span className="status"><span className="dot" />{copy.statuses[project.status]}</span>
      </div>
      <h4 lang="en">{project.title}</h4>
      <p>{content.description}</p>
      <Architecture caption={copy.architecture} steps={content.architecture} />
      <TechnologyTags project={project} label={copy.technologies} />
      <div className="repository">
        <GitBranch size={15} aria-hidden="true" />
        {project.repository
          ? <a href={project.repository} aria-label={copy.repository + ' · ' + project.title}>{copy.repository}</a>
          : <span>{copy.pendingRepository}</span>}
      </div>
    </article>
  )
}

function PublishedProject({ project, copy }: { project: (typeof published)[number]; copy: Copy }) {
  const content = copy.projects[project.id]

  return (
    <article className="published-project">
      <div className="published-overview">
        <div>
          <div className="published-meta">
            <p className="caption">{content.category}</p>
            <span className="status status-published"><span className="dot" />{copy.statuses[project.status]}</span>
          </div>
          <h3 lang="en">{project.title}</h3>
          <p className="published-description">{content.description}</p>
          <TechnologyTags project={project} label={copy.publishedTechnologies} />
          <div className="published-actions">
            <a className="button secondary" href={project.repository}><GitBranch size={16} aria-hidden="true" />{copy.repository}</a>
            <a className="button primary" href={project.dashboard}><ChartNoAxesCombined size={16} aria-hidden="true" />{copy.dashboard}</a>
          </div>
        </div>
        <figure className="dashboard-preview">
          <img {...project.screenshot} alt={content.screenshotAlt} loading="lazy" decoding="async" />
          <figcaption>{copy.dashboardPreview}</figcaption>
        </figure>
      </div>
      <Architecture caption={copy.publishedArchitecture} steps={content.architecture} />
      <h4>{copy.features}</h4>
      <ul className="published-features">
        {content.features.map((feature) => <li key={feature}>{feature}</li>)}
      </ul>
    </article>
  )
}

export function Projects({ copy }: { copy: Copy }) {
  return (
    <Section id="projects" title={copy.nav.projects}>
      {published.map((project) => <PublishedProject key={project.id} project={project} copy={copy} />)}
      <h3 className="catalog-title">{copy.moreProjects}</h3>
      <p className="section-intro">{copy.projectsIntro}</p>
      <div className="project-grid">
        {priority.map((project) => <ProjectCard key={project.id} project={project} copy={copy} />)}
      </div>
      <div className="project-grid project-catalog">
        {remaining.map((project) => <ProjectCard key={project.id} project={project} copy={copy} />)}
      </div>
    </Section>
  )
}
