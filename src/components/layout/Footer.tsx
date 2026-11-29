import { profile } from '../../content/profile'
import type { Copy } from '../../content/types'

export function Footer({ copy }: { copy: Copy }) {
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <span>{profile.name} · {profile.role}</span>
        <a href="#home">{copy.backToTop}</a>
      </div>
    </footer>
  )
}
