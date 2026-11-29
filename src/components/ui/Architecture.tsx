import type { LucideIcon } from 'lucide-react'

type ArchitectureProps = {
  caption: string
  steps: readonly string[]
  icons?: readonly LucideIcon[]
}

export function Architecture({ caption, steps, icons }: ArchitectureProps) {
  return (
    <figure className={icons ? 'diagram diagram-hero' : 'diagram diagram-project'}>
      <figcaption>{caption}</figcaption>
      <ol>
        {steps.map((step, index) => {
          const Icon = icons?.[index]
          return (
            <li key={step}>
              <span className="diagram-node" aria-hidden="true">{Icon && <Icon size={17} />}</span>
              <span>{step}</span>
            </li>
          )
        })}
      </ol>
    </figure>
  )
}
