import { useEffect, useRef, useState } from 'react'
import { navigation, profile } from '../content'
import { ThemeToggle } from './ThemeToggle'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState<string>('top')
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const sections = navigation
      .map((item) => document.querySelector(item.href))
      .filter((item): item is Element => item !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-20% 0px -55% 0px', threshold: [0.05, 0.2, 0.45] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    return () => document.body.classList.remove('menu-open')
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#top" aria-label={`${profile.name}, back to top`}>
          <span className="wordmark-mark" aria-hidden="true">S</span>
          <span className="wordmark-name">{profile.name}</span>
        </a>
        <div className="header-actions">
          <nav className={menuOpen ? 'site-nav is-open' : 'site-nav'} id="primary-navigation" aria-label="Primary">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                aria-current={active === item.href.slice(1) ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
          <button
            className="menu-toggle"
            ref={menuButtonRef}
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-controls="primary-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
    </header>
  )
}
