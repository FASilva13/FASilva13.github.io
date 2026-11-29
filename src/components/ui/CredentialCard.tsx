import { ExternalLink } from 'lucide-react'
import type { Credential } from '../../content/credentials'
import type { Copy, Locale } from '../../content/types'
import { DateLabel } from './DateLabel'

type Props = { credential: Credential; copy: Copy; locale: Locale; featured?: boolean }

export function CredentialCard({ credential, copy, locale, featured = false }: Props) {
  const Heading = featured ? 'h3' : 'h4'

  return (
    <article className={featured ? 'credential-card credential-featured' : 'credential-card'}>
      <img className="credential-image" src={credential.image} width="100" height="100" alt="" loading="lazy" />
      <div className="credential-info">
        {featured && <p className="caption">{copy.credentialGroups[credential.category]}</p>}
        <Heading lang="en">{credential.name}</Heading>
        <p className="credential-meta">{credential.issuer} · <DateLabel value={credential.issuedOn} locale={locale} /></p>
        <p className="credential-meta">{copy.credentialTypes[credential.type]} · {copy.credentialLevels[credential.level]}</p>
        <a className="button secondary gap-2" href={credential.verificationUrl} target="_blank" rel="noopener noreferrer">
          {copy.verifyCredential}<ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}
