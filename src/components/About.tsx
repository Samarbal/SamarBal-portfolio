import { useState, type CSSProperties } from 'react'
import { about, education, focusAreas, profile, profileLinks, type WorkArea } from '../content'
import { GitHubIcon, InstagramIcon, LinkedInIcon, MailIcon, UpworkIcon } from './Icons'
import { SectionHeading } from './SectionHeading'
import { siteConfig, usableEmail, usableLink } from '../site-config'

export function About({ onSelectArea }: { onSelectArea: (area: WorkArea) => void }) {
  const [photoOk, setPhotoOk] = useState(true)
  const email = usableEmail(siteConfig.email)
  const upwork = usableLink(siteConfig.upworkUrl)

  function showArea(area: WorkArea) {
    onSelectArea(area)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('projects')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container about-layout">
        <div className="portrait-orbit" data-reveal="">
          <span className="portrait-glow" aria-hidden="true" />
          <figure className="portrait-frame">
            {photoOk ? (
              <img
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                width="1080"
                height="1080"
                loading="lazy"
                decoding="async"
                onError={() => setPhotoOk(false)}
              />
            ) : (
              <div className="portrait-fallback" role="img" aria-label={profile.portrait.alt}>
                {profile.initials}
              </div>
            )}
          </figure>
        </div>
        <div data-reveal="" style={{ '--reveal-delay': '90ms' } as CSSProperties}>
          <SectionHeading index="02" label="About" titleId="about-title" compact>
            {about.lead}
          </SectionHeading>
          <p className="bio-support">{about.support}</p>
          <div className="focus-row">
            {focusAreas.map((item) => (
              <button key={item.area} type="button" className="focus-chip" onClick={() => showArea(item.area)}>
                {item.label}
              </button>
            ))}
          </div>
          <dl className="degree">
            <div>
              <dt>University</dt>
              <dd>{education.institution}</dd>
            </div>
            <div>
              <dt>Degree</dt>
              <dd>{education.degree}</dd>
            </div>
            <div>
              <dt>Expected graduation</dt>
              <dd>{education.graduation}</dd>
            </div>
          </dl>
          <div className="icon-row">
            <a className="icon-link" href={profileLinks.github} target="_blank" rel="noopener noreferrer">
              <GitHubIcon />
              <span className="sr-only">GitHub (opens in a new tab)</span>
            </a>
            <a className="icon-link" href={profileLinks.linkedIn} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon />
              <span className="sr-only">LinkedIn (opens in a new tab)</span>
            </a>
            <a className="icon-link" href={profileLinks.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)">
              <InstagramIcon />
              <span className="sr-only">Instagram (opens in a new tab)</span>
            </a>
            {upwork ? (
              <a className="icon-link" href={upwork} target="_blank" rel="noopener noreferrer">
                <UpworkIcon />
                <span className="sr-only">Upwork (opens in a new tab)</span>
              </a>
            ) : null}
            {email ? (
              <a className="icon-link" href={`mailto:${email}`}>
                <MailIcon />
                <span className="sr-only">Email</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
