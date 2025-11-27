import { useState } from 'react'
import { useI18n } from '../i18nCore'
import { useTheme } from '../themeCore'

function useLinks(t: (k: string) => string) {
  return [
    { href: '#home', label: t('nav_home') },
    { href: '#about', label: t('nav_bio') },
    { href: '#showreel', label: t('nav_showreel') },
    { href: '#gallery', label: t('nav_gallery') },
    { href: '#credits', label: t('nav_credits') },
    { href: '#media', label: t('nav_media') },
    { href: '#contact', label: t('nav_contact') }
  ]
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { t, setLocale } = useI18n()
  const { theme, toggle } = useTheme()
  const links = useLinks(t)

  return (
    <header className="nav">
      <button aria-label="menu" className={`menu-btn ${open ? 'active' : ''}`} onClick={() => setOpen(!open)}>
        <span />
        <span />
        <span />
      </button>
      <a className="brand" href="#home">{t('brand')}</a>
      <div className="nav-actions">
        <button className="lang" onClick={() => setLocale('it')} aria-label="Italiano" title="Italiano"><span className="fi fi-it" /></button>
        <button className="lang" onClick={() => setLocale('en')} aria-label="English" title="English"><span className="fi fi-gb" /></button>
        <button className="theme" onClick={toggle} aria-label="theme">{theme === 'dark' ? '🌙' : '☀️'}</button>
      </div>
      <nav className="nav-links">
        {links.map(l => (
          <a key={l.href} href={l.href}>{l.label}</a>
        ))}
      </nav>
      <div className={`nav-sheet ${open ? 'open' : ''}`}>
        <div className="nav-backdrop" onClick={() => setOpen(false)} />
        <div className="nav-panel">
          <button className="sheet-close" onClick={() => setOpen(false)} aria-label="close">×</button>
          <div className="sheet-list">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}