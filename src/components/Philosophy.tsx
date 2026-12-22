import { philosophy, profile } from '../content'

export function Philosophy() {
  return (
    <section className="section philosophy" id="philosophy" aria-labelledby="philosophy-title">
      <div className="container" data-reveal="">
        <p className="kicker">
          <span className="kicker-index">06</span>
          Philosophy
        </p>
        <blockquote>
          <h2 id="philosophy-title">
            <span>{philosophy.line}</span>
            <span className="gradient-text">{philosophy.accent}</span>
          </h2>
        </blockquote>
        <p className="kicker philosophy-by">{profile.name}</p>
      </div>
    </section>
  )
}
