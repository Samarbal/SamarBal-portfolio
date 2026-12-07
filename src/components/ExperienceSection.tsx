import { professionalExperience, specializedTraining } from '../content'
import { TimelineRow } from './TimelineRow'

export function ExperienceSection() {
  return <section className="m3-section experience-section" id="experience" aria-labelledby="experience-title">
    <div className="container">
      <p className="m3-eyebrow">03 / EXPERIENCE & PROFESSIONAL DEVELOPMENT</p>
      <h2 className="m3-section-title" id="experience-title">Learning through <span>building.</span></h2>
      <div className="timeline-list">{professionalExperience.map(entry => <TimelineRow key={entry.id} entry={entry} kind="PROFESSIONAL EXPERIENCE" />)}</div>
      <h3 className="m3-subheading">SPECIALIZED TRAINING</h3>
      <div className="timeline-list">{specializedTraining.map(entry => <TimelineRow key={entry.id} entry={entry} kind="TRAINING PROGRAM" />)}</div>
    </div>
  </section>
}
