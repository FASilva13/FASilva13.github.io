import { en } from '../content/locales/en'
import { ptBR } from '../content/locales/pt-BR'
import type { Copy, Locale } from '../content/types'

export const copyByLocale: Record<Locale, Copy> = { en, 'pt-BR': ptBR }

export function localeUrl(locale: Locale, hash: string) {
  return import.meta.env.BASE_URL + (locale === 'pt-BR' ? 'pt-br/' : '') + hash
}
