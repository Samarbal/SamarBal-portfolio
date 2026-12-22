import type { CSSProperties } from 'react'
import { experience } from '../content'
import { SectionHeading } from './SectionHeading'

export function ExperienceSection() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading index="04" label="Experience" titleId="experience-title">
          Learning through <span className="gradient-text">building.</span>
        </SectionHeading>
        <ol className="timeline">
          {experience.map((entry, index) => (
            <li
              className="timeline-item"
              key={entry.id}
              data-reveal=""
              style={{ '--reveal-delay': `${index * 80}ms` } as CSSProperties}
            >
              <span className="timeline-mark" aria-hidden="true" />
              <div>
                <h3>{entry.role}</h3>
                <p className="kicker timeline-meta">
                  {entry.organization}
                  <span aria-hidden="true"> · </span>
                  <span>{entry.period}</span>
                </p>
                <p className="impact">{entry.impact}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
