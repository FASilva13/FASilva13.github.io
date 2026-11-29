import type { Locale } from '../../content/types'

export function DateLabel({ value, locale }: { value: string; locale: Locale }) {
  const exactDay = value.length === 10
  const label = value.length === 4
    ? value
    : new Intl.DateTimeFormat(locale, {
      day: exactDay ? 'numeric' : undefined,
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date((exactDay ? value : value + '-01') + 'T00:00:00Z'))

  return <time dateTime={value}>{label}</time>
}
