import type { ReactNode } from 'react'

export function SectionHeading({
  index,
  label,
  titleId,
  lede,
  compact = false,
  children,
}: {
  index: string
  label: string
  titleId: string
  lede?: string
  compact?: boolean
  children: ReactNode
}) {
  return (
    <header className={compact ? 'section-heading is-compact' : 'section-heading'} data-reveal="">
      <p className="kicker">
        <span className="kicker-index">{index}</span>
        {label}
      </p>
      <h2 id={titleId}>{children}</h2>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  )
}
