import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { navigation, siteContent, type SectionId } from '../content'

const destinations: Record<SectionId, { number: string; detail: string; x: number; y: number }> = {
  projects: { number: '01', detail: 'Selected work', x: 82, y: 29 },
  services: { number: '02', detail: 'What I build', x: 49, y: 13 },
  experience: { number: '03', detail: 'Professional path', x: 79, y: 77 },
  about: { number: '04', detail: 'The engineer', x: 21, y: 77 },
  contact: { number: '05', detail: 'Start a conversation', x: 18, y: 29 },
}
const orbitOrder: SectionId[] = ['services', 'projects', 'experience', 'about', 'contact']
const orbitNavigation = orbitOrder.map((id) => ({ ...navigation.find((item) => item.href === `#${id}`)!, id }))

export function Hero() {
  const [active, setActive] = useState<SectionId>('projects')
  const [interacting, setInteracting] = useState<SectionId | null>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<number | null>(null)
  const selected = interacting ?? active

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const sections = navigation.map(({ href }) => document.querySelector(href)).filter((element): element is Element => element !== null)
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(visible.target.id as SectionId)
    }, { rootMargin: '-22% 0px -48% 0px', threshold: [0, 0.25, 0.5, 0.75] })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => () => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
  }, [])

  function moveOrbit(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const stage = stageRef.current
    if (!stage) return
    const bounds = stage.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(() => {
      stage.style.setProperty('--orbit-x', `${(x * 20).toFixed(1)}px`)
      stage.style.setProperty('--orbit-y', `${(y * 20).toFixed(1)}px`)
    })
  }

  function resetOrbit() {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current)
    stageRef.current?.style.setProperty('--orbit-x', '0px')
    stageRef.current?.style.setProperty('--orbit-y', '0px')
    setInteracting(null)
  }

  return (
    <section className="hero container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">{siteContent.title}</p>
        <h1 id="hero-title">{siteContent.headlineLead} <span>{siteContent.headlineHighlight}</span></h1>
        <p className="hero-intro">{siteContent.introduction}</p>
        <div className="hero-actions">
          <a className="button button-primary" href={siteContent.primaryCta.href}>{siteContent.primaryCta.label}<span aria-hidden="true">↗</span></a>
          <a className="button button-secondary" href={siteContent.secondaryCta.href}>{siteContent.secondaryCta.label}<span aria-hidden="true">↗</span></a>
        </div>
      </div>

      <div className="orbit" aria-label="Explore portfolio sections">
        <div className="orbit-stage" ref={stageRef} onPointerMove={moveOrbit} onPointerLeave={resetOrbit}>
          <svg className="orbit-diagram" viewBox="0 0 500 500" aria-hidden="true" focusable="false">
            <circle className="orbit-track orbit-track-outer" cx="250" cy="250" r="198" />
            <circle className="orbit-track orbit-track-inner" cx="250" cy="250" r="150" />
            <path className="orbit-arc" d="M 74 159 A 198 198 0 0 1 418 145" />
            {orbitNavigation.map(({ href, id }) => {
              const point = destinations[id]
              return <line key={href} className={`orbit-spoke orbit-spoke-${id}${selected === id ? ' is-active' : ''}`} x1="250" y1="250" x2={point.x * 5} y2={point.y * 5} />
            })}
          </svg>
          <div className="orbit-core" aria-hidden="true">
            <span className="orbit-core-mark">SAMAR</span>
            <span className="orbit-core-caption">{destinations[selected].detail}</span>
          </div>
          <nav className="orbit-nodes" aria-label="Orbital section navigation">
            {orbitNavigation.map(({ label, href, id }) => {
              const point = destinations[id]
              return <a key={href} className={`orbit-node orbit-node-${id}${selected === id ? ' is-active' : ''}`}
                href={href} style={{ '--node-x': `${point.x}%`, '--node-y': `${point.y}%` } as CSSProperties}
                onPointerEnter={() => setInteracting(id)} onPointerLeave={() => setInteracting(null)}
                onFocus={() => setInteracting(id)} onBlur={() => setInteracting(null)}
                onClick={() => setActive(id)} aria-current={active === id ? 'location' : undefined}>
                <span className="orbit-node-ring"><span className="orbit-node-index">{point.number}</span><span className="orbit-node-sphere" /></span>
                <span className="orbit-node-text"><strong>{label}</strong></span>
              </a>
            })}
          </nav>
        </div>
        <p className="orbit-footnote"><span>EXPLORE THE SYSTEM</span><span>{destinations[selected].detail} ↗</span></p>
      </div>
    </section>
  )
}
