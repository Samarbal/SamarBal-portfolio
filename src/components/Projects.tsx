import { useState } from 'react'
import { additionalWork, expertiseEvidence, featuredWork, type ExpertiseId } from '../content'
import { ProjectCard } from './ProjectCard'

export function Projects({ selectedExpertise }: { selectedExpertise: ExpertiseId | null }) {
  const [selectedProject, setSelectedProject] = useState(featuredWork[0].id)
  const relatedIds = selectedExpertise ? expertiseEvidence[selectedExpertise].projectIds : []
  const spotlight = featuredWork.find(project => project.id === selectedProject) ?? featuredWork[0]
  return <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
    <div className="container">
      <div className="work-intro"><div><p className="work-eyebrow">01 / SELECTED WORK</p><h2 id="projects-title">Intelligence,<br /><span>put to work.</span></h2></div><div><p>A closer look at the problems, the systems, and the decisions behind the work.</p><span>FEATURED PROJECTS / 01—04</span></div></div>
      <nav className="project-index" aria-label="Explore featured projects">
        {featuredWork.map(project => <button key={project.id} type="button" aria-pressed={selectedProject === project.id} onClick={() => setSelectedProject(project.id)} className={selectedProject === project.id ? 'is-selected' : undefined}>
          <span>{project.number}</span><strong>{project.title}</strong><span aria-hidden="true">↗</span>
        </button>)}
      </nav>
      <div className="project-spotlight" data-project-number={spotlight.number} aria-live="polite">
        <div className="project-spotlight-number" aria-hidden="true">{spotlight.number}</div>
        <div className="project-spotlight-copy">
          <p>{spotlight.category} / {spotlight.status ?? 'Featured project'}</p>
          <h3>{spotlight.title}</h3>
          <span>{spotlight.problem}</span>
          <a href={`#project-${spotlight.id}`}>Explore the engineering contribution <span aria-hidden="true">↗</span></a>
        </div>
      </div>
      <div className="featured-grid">{featuredWork.map(project => <ProjectCard key={project.id} project={project} selected={selectedProject === project.id} related={relatedIds.includes(project.id)} />)}</div>
      <div className="additional-work"><p className="work-eyebrow">ADDITIONAL WORK / SELECTED EXPLORATIONS</p><h3>Small experiments. Broader perspective.</h3><div className="additional-grid">{additionalWork.map(project => <article className={`additional-card${project.illustration ? ' additional-card-illustrated' : ''}`} key={project.id}>{project.illustration && <figure className="additional-visual"><img src={project.illustration.src} alt={project.illustration.alt} width="1672" height="940" loading="lazy" decoding="async" /><figcaption>{project.illustration.caption}</figcaption></figure>}<div className="additional-card-copy"><p>{project.category}</p><h4>{project.title}</h4><span>{project.description}</span>{project.link && <a href={project.link.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.title}: ${project.link.label} (opens in a new tab)`}>{project.link.label} ↗</a>}</div></article>)}</div></div>
    </div>
  </section>
}
