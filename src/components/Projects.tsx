import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { explorations, graduationProject, projectFilters, projects, type CaseStudy, type ProjectFilter, type WorkProject } from '../content'
import { useCardTilt } from '../hooks/useCardTilt'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'
import { siteConfig, usableLink } from '../site-config'
import { AbstractVisual } from './AbstractVisual'
import { ArrowIcon } from './Icons'
import { CaseStudyDialog } from './CaseStudyDialog'
import { SectionHeading } from './SectionHeading'

const filterIds: Record<ProjectFilter, string> = {
  All: 'filter-all',
  'AI/RAG': 'filter-ai',
  Backend: 'filter-backend',
  Data: 'filter-data',
}

export function Projects({ area, onArea }: { area: ProjectFilter; onArea: (area: ProjectFilter) => void }) {
  const reduced = usePrefersReducedMotion()
  const [openId, setOpenId] = useState<string | null>(null)
  const [shownArea, setShownArea] = useState(area)
  const [leaving, setLeaving] = useState(false)
  const openerRef = useRef<HTMLElement | null>(null)
  const catalog = [...projects, ...explorations]
  const visible = shownArea === 'All' ? catalog : catalog.filter((project) => project.area === shownArea)
  const graduation = withConfiguredLinks(graduationProject)
  const openStudy = openId === graduation.id ? graduation : catalog.find((project) => project.id === openId)
  const featuredTilt = useCardTilt<HTMLElement>()

  useEffect(() => {
    if (area === shownArea) return
    if (reduced) {
      setShownArea(area)
      setLeaving(false)
      return
    }
    setLeaving(true)
    const timer = window.setTimeout(() => {
      setShownArea(area)
      setLeaving(false)
    }, 180)
    return () => window.clearTimeout(timer)
  }, [area, reduced, shownArea])

  function open(id: string, source: HTMLElement) {
    openerRef.current = source
    setOpenId(id)
  }

  function close() {
    setOpenId(null)
    openerRef.current?.focus()
  }

  function onFilterKey(event: KeyboardEvent<HTMLButtonElement>, filter: ProjectFilter) {
    const index = projectFilters.indexOf(filter)
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % projectFilters.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + projectFilters.length) % projectFilters.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = projectFilters.length - 1
    else return
    event.preventDefault()
    const value = projectFilters[next]
    onArea(value)
    document.getElementById(filterIds[value])?.focus()
  }

  const visuals = siteConfig.graduationVisuals.map((src) => usableLink(src)).filter((src) => src.length > 0)

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading index="03" label="Projects" titleId="projects-title" lede="A closer look at the problems, the systems, and the decisions behind the work.">
          Intelligence, <span className="gradient-text">put to work.</span>
        </SectionHeading>

        <div className="featured-shell" data-reveal="">
          <article className="featured" ref={featuredTilt}>
            <div className="featured-copy">
              <p className="kicker">{graduation.kicker}</p>
              <h3>{graduation.title}</h3>
              <p>{graduation.summary}</p>
              {graduation.technologies.length > 0 ? (
                <ul className="tags">
                  {graduation.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              ) : null}
              {graduation.metrics.length > 0 ? (
                <dl className="metrics">
                  {graduation.metrics.map((metric) => (
                    <div key={metric.label}>
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              <div className="featured-actions">
                <button type="button" className="btn btn-primary" onClick={(event) => open(graduation.id, event.currentTarget)}>
                  Case study
                  <ArrowIcon />
                </button>
                {graduation.links.map((link) => (
                  <a key={link.href} className="btn btn-secondary" href={link.href} target="_blank" rel="noopener noreferrer">
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ))}
              </div>
            </div>
            {visuals.length > 0 ? (
              <div className="signal-visual signal-gallery">
                {visuals.map((src) => (
                  <img key={src} src={src} alt="Visual from Explainable Deep Learning for Breast Mass Analysis" />
                ))}
              </div>
            ) : (
              <AbstractVisual variant="field" prefix="grad" />
            )}
          </article>
        </div>

        <div className="filters" role="tablist" aria-label="Filter projects">
          {projectFilters.map((filter) => (
            <button
              key={filter}
              id={filterIds[filter]}
              type="button"
              role="tab"
              aria-selected={area === filter}
              aria-controls="project-grid"
              tabIndex={area === filter ? 0 : -1}
              onClick={() => onArea(filter)}
              onKeyDown={(event) => onFilterKey(event, filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div
          className={leaving ? 'work-grid is-leaving' : 'work-grid'}
          id="project-grid"
          role="tabpanel"
          aria-labelledby={filterIds[area]}
        >
          {visible.map((project, index) => (
            <WorkCard key={project.id} project={project} index={index} onOpen={open} />
          ))}
        </div>
      </div>
      {openStudy ? <CaseStudyDialog study={openStudy} onClose={close} /> : null}
    </section>
  )
}

function WorkCard({
  project,
  index,
  onOpen,
}: {
  project: WorkProject
  index: number
  onOpen: (id: string, source: HTMLElement) => void
}) {
  const tiltRef = useCardTilt<HTMLElement>()
  const delay = `${Math.min(index, 5) * 70}ms`

  return (
    <div className="work-card-shell" data-reveal="" style={{ '--reveal-delay': delay } as CSSProperties}>
      <article className="work-card" id={`project-${project.id}`} ref={tiltRef}>
        <p className="kicker">
          {project.kicker}
          {project.status ? ` · ${project.status}` : ''}
        </p>
        <h3>{project.title}</h3>
        <p className="summary">{project.summary}</p>
        <div className="card-foot">
          {project.technologies.length > 0 ? (
            <ul className="tags">
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          ) : null}
          <div className="card-actions">
            <button type="button" className="link-btn" onClick={(event) => onOpen(project.id, event.currentTarget)}>
              Case study
              <ArrowIcon />
            </button>
            {project.links.map((link) => (
              <a key={link.href} className="text-link" href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>
      </article>
    </div>
  )
}

function withConfiguredLinks(study: CaseStudy): CaseStudy {
  const links = [
    usableLink(siteConfig.graduationRepository) ? { label: 'GitHub', href: usableLink(siteConfig.graduationRepository) } : null,
    usableLink(siteConfig.graduationDemo) ? { label: 'Demo', href: usableLink(siteConfig.graduationDemo) } : null,
  ].filter((link): link is { label: string; href: string } => link !== null)
  return { ...study, links }
}
