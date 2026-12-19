import { techStack } from '../content'

export function TechMarquee() {
  return (
    <section className="marquee-band" aria-label="Tools and technologies">
      <div className="marquee" tabIndex={0}>
        <div className="marquee-track">
          <MarqueeCopy />
          <MarqueeCopy hidden />
        </div>
      </div>
    </section>
  )
}

function MarqueeCopy({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="marquee-copy" aria-hidden={hidden || undefined}>
      {techStack.map((item) => (
        <li key={`${hidden ? 'dup-' : ''}${item}`}>{item}</li>
      ))}
    </ul>
  )
}
