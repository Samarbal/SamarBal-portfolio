interface SectionHeadingProps {
  number: string
  eyebrow: string
  title: string
  description?: string
  id: string
}

export function SectionHeading({ number, eyebrow, title, description, id }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className="section-eyebrow"><span>{number}</span> / {eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}
