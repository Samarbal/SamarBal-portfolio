import { profile } from '../content'
import { siteConfig, usableLink } from '../site-config'
import { AbstractVisual } from './AbstractVisual'
import { ArrowIcon } from './Icons'
import { RoleRotator } from './RoleRotator'

export function Hero() {
  const cv = usableLink(siteConfig.cvUrl)
  return (
    <section className="hero container" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="kicker">
          <span className="kicker-index">01</span>
          {profile.title}
        </p>
        <h1 id="hero-title">
          Beyond
          <br />
          <span className="gradient-text">the Code.</span>
        </h1>
        <RoleRotator />
        <p className="hero-intro">{profile.introduction}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projects">
            See my work
            <ArrowIcon />
          </a>
          {cv ? (
            <a className="btn btn-secondary" href={cv} {...(cv.startsWith('/') ? { download: true } : { target: '_blank', rel: 'noopener noreferrer' })}>
              Download CV
            </a>
          ) : null}
        </div>
      </div>
      <div className="hero-visual">
        <AbstractVisual variant="waves" prefix="hero" />
      </div>
    </section>
  )
}
