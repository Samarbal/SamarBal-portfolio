import type { TimelineEntry } from '../content'

export function TimelineRow({ entry, kind }: { entry: TimelineEntry; kind?: string }) {
  return <article className="timeline-row">
    <div className="timeline-meta"><time>{entry.period}</time>{kind && <span>{kind}</span>}</div>
    <div className="timeline-copy"><h3>{entry.title}</h3><p className="timeline-org">{entry.organization}</p>{entry.description && <p className="timeline-description">{entry.description}</p>}</div>
  </article>
}
