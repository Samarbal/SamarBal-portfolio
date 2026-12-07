import type { PortfolioProject } from '../content'
import { ConceptPreview } from './ConceptPreview'

export function ProjectCard({ project, selected, related }: { project: PortfolioProject; selected?: boolean; related?: boolean }) {
  return <article id={`project-${project.id}`} className={`featured-project featured-${project.number}`} data-selected={selected || undefined} data-related={related || undefined}>
    {project.designPreview ? <figure className="project-design-preview"><div className="project-design-frame"><img src={project.designPreview.src} alt={project.designPreview.alt} width="2000" height="880" loading="lazy" decoding="async" /></div><figcaption>{project.designPreview.caption} <a href={project.designPreview.src} target="_blank" rel="noopener noreferrer">View full-size preview ↗</a></figcaption></figure> : project.preview && <ConceptPreview kind={project.preview} number={project.number} />}
    <div className="featured-details">
      <p className="featured-meta">{project.number} / {project.category}</p>
      {related && <p className="featured-relationship">Related to selected expertise</p>}
      <h3>{project.title}</h3>
      {project.status && <p className="featured-status">{project.status}</p>}
      <p className="featured-problem">{project.problem}</p>
      <p className="featured-summary">{project.summary}</p>
      <div className="featured-contribution"><p>MY ENGINEERING CONTRIBUTION</p><span>{project.contribution}</span></div>
      {project.technologies && project.technologies.length > 0 && <div className="featured-stack"><span>STACK</span><ul>{project.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul></div>}
      {project.links && project.links.length > 0 && <div className="featured-links">{project.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${project.title}: ${link.label} (opens in a new tab)`}>{link.label} ↗</a>)}</div>}
    </div>
  </article>
}
