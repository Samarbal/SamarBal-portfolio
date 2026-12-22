import type { CSSProperties } from 'react'
import { community } from '../content'
import { SectionHeading } from './SectionHeading'

export function CommunitySection() {
  return (
    <section className="section" id="community" aria-labelledby="community-title">
      <div className="container">
        <SectionHeading index="05" label="Community" titleId="community-title" lede="Mentoring, community, and shared learning.">
          Engineering is a <span className="gradient-text">team effort.</span>
        </SectionHeading>
        <ul className="badge-grid">
          {community.map((item, index) => (
            <li
              className="badge"
              key={item.id}
              data-reveal=""
              style={{ '--reveal-delay': `${index * 70}ms` } as CSSProperties}
            >
              <h3>{item.title}</h3>
              {item.organization ? <p className="badge-org">{item.organization}</p> : null}
              {item.detail ? <p>{item.detail}</p> : null}
              {item.period ? <p className="kicker">{item.period}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
