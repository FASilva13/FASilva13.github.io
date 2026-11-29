import { useEffect, useRef, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { localeUrl } from '../../app/locales'
import { useTheme } from '../../app/theme'
import { profile } from '../../content/profile'
import type { Copy, Locale, SectionId } from '../../content/types'

const primary: SectionId[] = ['about', 'projects', 'skills', 'contact']

export function Header({ copy, locale }: { copy: Copy; locale: Locale }) {
  const { isLight, toggleTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const [hash, setHash] = useState(window.location.hash)
  const menu = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function updateHash() { setHash(window.location.hash) }
    window.addEventListener('hashchange', updateHash)
    return () => window.removeEventListener('hashchange', updateHash)
  }, [])

  const alternate = locale === 'en' ? 'pt-BR' : 'en'

  function navigate(event: React.MouseEvent<HTMLElement>) {
    if (!open) return
    const link = (event.target as HTMLElement).closest('a')
    if (!link?.hash) return
    setOpen(false)
    document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true })
  }

  return (
    <header className="header" onKeyDown={(event) => {
      if (event.key === 'Escape' && open) {
        setOpen(false)
        menu.current?.focus()
      }
    }}>
      <a className="skip-link" href="#main">{copy.skip}</a>
      <div className="shell header-inner">
        <a className="brand" href="#home" aria-label={profile.name}>
          <span className="monogram">{profile.initials}</span>
          <span>{profile.professionalName}</span>
        </a>
        <nav aria-label={copy.navigation} className="desktop-nav">
          {primary.map((id) => <a key={id} href={'#' + id}>{copy.nav[id]}</a>)}
        </nav>
        <div className="header-controls">
          <a className="language" href={localeUrl(alternate, hash)} hrefLang={alternate} lang={alternate}
            aria-label={alternate === 'en' ? 'Switch to English' : 'Mudar para português'}>
            {alternate === 'en' ? 'EN' : 'PT'}
          </a>
          <button className="icon-button" type="button" onClick={toggleTheme} aria-label={copy.theme} aria-pressed={isLight}>
            {isLight ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
          </button>
          <button ref={menu} className="icon-button menu-button" type="button" aria-label={copy.menu}
            aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" hidden={!open} className="shell mobile-nav" aria-label={copy.navigation} onClick={navigate}>
        {Object.entries(copy.nav).map(([id, label]) => <a key={id} href={'#' + id}>{label}</a>)}
      </nav>
    </header>
  )
}
