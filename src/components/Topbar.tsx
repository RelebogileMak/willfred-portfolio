import { useState } from 'react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import { hasResume, navItems } from '../content'
import type { Theme } from '../hooks/useTheme'

type TopbarProps = {
  readonly theme: Theme
  readonly onToggleTheme: () => void
}

export function Topbar({ theme, onToggleTheme }: Readonly<TopbarProps>) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="topbar" id="top">
      <a className="mobile-brand" href="#top">WM<span>.</span></a>
      <button className="menu-button" type="button" aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen((open) => !open)}>
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
        <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
      </button>
      <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`} id="site-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
        ))}
        {hasResume && <a href="/resume.pdf" className="resume-link">Resume <ArrowUpRight size={15} /></a>}
      </nav>
      <button className="theme-toggle" type="button" onClick={onToggleTheme} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}>
        {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
        <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
      </button>
    </header>
  )
}
