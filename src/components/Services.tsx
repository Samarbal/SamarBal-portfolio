import { expertise, expertiseEvidence, featuredWork, type ExpertiseId } from '../content'

export function Services({ selectedExpertise, onSelect }: { selectedExpertise: ExpertiseId | null; onSelect: (id: ExpertiseId | null) => void }) {
  const evidence = selectedExpertise ? expertiseEvidence[selectedExpertise] : null
  return <section className="m3-section expertise-section" id="services" aria-labelledby="expertise-title">
    <div className="container">
      <p className="m3-eyebrow">02 / WHAT I BUILD</p>
      <div className="m3-split">
        <div className="m3-intro"><h2 id="expertise-title">From an idea<br />to a useful<br /><span>system.</span></h2><p>Applied AI, grounded in the problem. I connect intelligent features with the software people actually use.</p></div>
        <div className="capabilities">{expertise.map(item => <article className="capability" key={item.number}><div className="capability-heading"><span>{item.number}</span><h3><button type="button" aria-pressed={selectedExpertise === item.number} onClick={() => onSelect(selectedExpertise === item.number ? null : item.number)}>{item.title}<span aria-hidden="true">↗</span></button></h3></div><p>{item.description}</p></article>)}</div>
      </div>
      {evidence && <div className="expertise-evidence" aria-live="polite"><p className="m3-eyebrow">CONNECTED EVIDENCE / {selectedExpertise}</p><p>{evidence.note}</p>{evidence.projectIds.length > 0 && <ul>{evidence.projectIds.map(id => { const project = featuredWork.find(item => item.id === id); return project && <li key={id}><a href={`#project-${id}`}>{project.title} <span aria-hidden="true">↗</span></a></li> })}</ul>}</div>}
    </div>
  </section>
}
