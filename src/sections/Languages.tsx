import { spokenLanguages } from '../content/profile'
import type { Copy } from '../content/types'

export function Languages({ copy }: { copy: Copy['languages'] }) {
  return (
    <section aria-labelledby="languages-title" className="mt-6 border-t border-(--border) pt-4">
      <h3 id="languages-title">{copy.title}</h3>
      <dl className="mt-3 grid gap-4 sm:grid-cols-2">
        {spokenLanguages.map((language) => {
          const { name, proficiency, detail } = copy.items[language]

          return (
            <div key={language}>
              <dt className="font-semibold">{name}</dt>
              <dd className="mt-1 text-sm text-(--muted)">
                <p>{proficiency}</p>
                {detail && <p className="mt-1 max-w-[48ch]">{detail}</p>}
              </dd>
            </div>
          )
        })}
      </dl>
    </section>
  )
}
