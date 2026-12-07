import { useEffect, useRef } from 'react'
import type { CaseStudy } from '../content'
import { CloseIcon } from './Icons'

export function CaseStudyDialog({ study, onClose }: { study: CaseStudy; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()
    const onCancel = (event: Event) => {
      event.preventDefault()
      onCloseRef.current()
    }
    dialog.addEventListener('cancel', onCancel)
    return () => {
      dialog.removeEventListener('cancel', onCancel)
      if (dialog.open) dialog.close()
    }
  }, [])

  const titleId = `case-${study.id}-title`

  return (
    <dialog
      ref={ref}
      className="case-study"
      aria-labelledby={titleId}
      onClick={(event) => {
        if (event.target === ref.current) onClose()
      }}
    >
      <button type="button" className="case-close" onClick={onClose} aria-label="Close case study">
        <CloseIcon />
      </button>
      <p className="kicker">
        {study.kicker}
        {study.status ? ` · ${study.status}` : ''}
      </p>
      <h2 id={titleId}>{study.title}</h2>
      {study.problem ? <p className="case-problem">{study.problem}</p> : null}
      {study.summary && study.summary !== study.problem ? <p>{study.summary}</p> : null}
      {study.contribution ? (
        <div className="case-block">
          <p className="kicker">Contribution</p>
          <p>{study.contribution}</p>
        </div>
      ) : null}
      {study.metrics.length > 0 ? (
        <dl className="metrics">
          {study.metrics.map((metric) => (
            <div key={metric.label}>
              <dt>{metric.label}</dt>
              <dd>{metric.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {study.technologies.length > 0 ? (
        <ul className="tags">
          {study.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      ) : null}
      {study.links.length > 0 ? (
        <div className="card-actions">
          {study.links.map((link) => (
            <a key={link.href} className="btn btn-secondary" href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ))}
        </div>
      ) : null}
    </dialog>
  )
}
