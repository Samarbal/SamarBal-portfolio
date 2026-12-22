import type { CSSProperties } from 'react'
import { highlights } from '../content'
import { CountUp } from './CountUp'

export function Highlights() {
  return (
    <section className="highlights-band" aria-label="Portfolio highlights">
      <div className="container">
        <ul className="highlights">
          {highlights.map((item, index) => (
            <li
              key={item.id}
              className="highlight"
              data-reveal=""
              style={{ '--reveal-delay': `${index * 80}ms` } as CSSProperties}
            >
              <p className="highlight-value">
                <CountUp value={item.value} />
              </p>
              <p className="highlight-label">{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
