import { useEffect, useRef, useState } from 'react'
import { navigation, siteContent, type SectionId } from '../content'
import { ThemeToggle } from './ThemeToggle'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<SectionId | null>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const sections = navigation.map(item => document.querySelector(item.href)).filter((item): item is Element => item !== null)
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id as SectionId)
    }, { rootMargin: '-15% 0px -55% 0px', threshold: [0, .25, .5] })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])
  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }}>
      <div className="container header-inner">
        <a className="wordmark" href="#top" aria-label={`${siteContent.name}, back to top`}>
          <span className="wordmark-mark" aria-hidden="true">SB<span>.</span></span>
          <span className="wordmark-name">{siteContent.name}</span>
        </a>
        <div className="header-actions">
          <nav className={`site-nav${menuOpen ? ' is-open' : ''}`} id="primary-navigation" aria-label="Primary navigation">
            {navigation.map((item) => <a key={item.href} href={item.href} aria-current={activeSection === item.href.slice(1) ? 'location' : undefined} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
          </nav>
          <ThemeToggle />
          <button className="menu-toggle" ref={menuButtonRef} type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-controls="primary-navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}
