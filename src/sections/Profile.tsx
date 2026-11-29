import { Award, GraduationCap, MapPin } from 'lucide-react'
import { ResumeLink } from '../components/ui/ResumeLink'
import { Section } from '../components/ui/Section'
import { certifications, education, experience, profile } from '../content/profile'
import type { CredentialGroup } from '../content/profile'
import { skills } from '../content/skills'
import type { SkillGroup } from '../content/skills'
import type { Copy, Locale } from '../content/types'

type LocalizedSection = { copy: Copy; locale: Locale }

function DateLabel({ value, locale }: { value: string; locale: Locale }) {
  const label = value.length === 4
    ? value
    : new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
      new Date(value + '-01T00:00:00Z'),
    )
  return <time dateTime={value}>{label}</time>
}

export function About({ copy }: { copy: Copy }) {
  return (
    <Section id="about" title={copy.nav.about}>
      <div className="about-copy section-intro profile-prose">
        {copy.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
    </Section>
  )
}

export function Experience({ copy, locale }: LocalizedSection) {
  return (
    <Section id="experience" title={copy.nav.experience}>
      <ol className="timeline">
        {experience.map(({ company, roles }) => (
          <li className="timeline-entry" key={company}>
            <h3 className="timeline-company">{company}</h3>
            <ol className="timeline-roles">
              {roles.map(({ id, title, start, end, team }) => {
                const dates = <><DateLabel value={start} locale={locale} /> – {end ? <DateLabel value={end} locale={locale} /> : copy.present}</>
                const responsibilities = (
                  <ul className="responsibilities">
                    {copy.responsibilities[id].map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )

                return (
                  <li key={id}>
                    {end ? (
                      <details className="past-role">
                        <summary><strong>{title}</strong> <span className="role-dates">{dates}</span></summary>
                        {responsibilities}
                      </details>
                    ) : (
                      <div className="current-role">
                        <span className="caption">{copy.current}</span>
                        <h4>{title}</h4>
                        <p className="role-dates">{dates}{team && <> · {team}</>}</p>
                        {responsibilities}
                      </div>
                    )}
                  </li>
                )
              })}
            </ol>
          </li>
        ))}
      </ol>
    </Section>
  )
}

export function Skills({ copy }: { copy: Copy }) {
  const professionalGroups = (Object.keys(skills) as SkillGroup[]).filter((group) => group !== 'learning')
  return (
    <Section id="skills" title={copy.nav.skills}>
      <div className="skill-grid">
        {professionalGroups.map((group) => (
          <div className="skill-group" key={group}>
            <h3>{copy.skillGroups[group]}</h3>
            <ul>{skills[group].map((skill) => <li key={skill}>{copy.skillLabels[skill] ?? skill}</li>)}</ul>
          </div>
        ))}
      </div>
      <div className="skill-group learning-group">
        <h3>{copy.skillGroups.learning}</h3>
        <ul>{skills.learning.map((skill) => <li key={skill}>{copy.skillLabels[skill] ?? skill}</li>)}</ul>
      </div>
    </Section>
  )
}

export function Credentials({ copy, locale }: LocalizedSection) {
  return (
    <div className="credentials">
      <Section id="certifications" title={copy.nav.certifications}>
        <div className="profile-records">
          {(Object.keys(certifications) as CredentialGroup[]).map((group) => (
            <div className="record" key={group}>
              <Award size={19} className="record-icon" aria-hidden="true" />
              <div>
                <h3>{copy.credentialGroups[group]}</h3>
                <ul>{certifications[group].map((name) => <li key={name}>{name}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </Section>
      <Section id="education" title={copy.nav.education}>
        <ul className="profile-records">
          {education.map(({ id, institution, start, end, inProgress }) => (
            <li className="record" key={id}>
              <GraduationCap size={19} className="record-icon" aria-hidden="true" />
              <div>
                <h3>{copy.programs[id]}</h3>
                <p>{institution}</p>
                <p className="role-dates"><DateLabel value={start} locale={locale} /> – <DateLabel value={end} locale={locale} />{inProgress && <> ({copy.expected})</>}</p>
                {inProgress && <p className="education-status">{copy.inProgress}</p>}
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}

export function Contact({ copy, locale }: LocalizedSection) {
  return (
    <Section id="contact" title={copy.nav.contact}>
      <p className="section-intro">{copy.contact}</p>
      <p className="contact-location"><MapPin size={16} aria-hidden="true" />{copy.location}</p>
      <ul className="tags">
        {profile.contacts.map(({ label, href }) => <li key={href}><a className="button secondary" href={href}>{label}</a></li>)}
        <li><ResumeLink locale={locale} label={copy.downloadCv} /></li>
      </ul>
    </Section>
  )
}
