import { contactCopy, profile, profileLinks } from '../content'
import { siteConfig, usableEmail, usableLink, usablePhone, whatsAppUrl } from '../site-config'
import { ArrowIcon, WhatsAppIcon } from './Icons'

export function Contact() {
  const email = usableEmail(siteConfig.email)
  const phone = usablePhone(siteConfig.phone)
  const upwork = usableLink(siteConfig.upworkUrl)
  const cv = usableLink(siteConfig.cvUrl)
  const links: { label: string; href: string; external?: boolean; download?: boolean; ariaLabel?: string }[] = [
    { label: 'LinkedIn', href: profileLinks.linkedIn, external: true },
    { label: 'GitHub', href: profileLinks.github, external: true },
    { label: 'Instagram', href: profileLinks.instagram, external: true, ariaLabel: 'Instagram (opens in a new tab)' },
  ]
  if (phone) links.unshift({ label: 'Phone', href: `tel:${phone}` })
  if (email) links.unshift({ label: 'Email', href: `mailto:${email}` })
  if (upwork) links.push({ label: 'Upwork', href: upwork, external: true })
  if (cv) links.push({ label: 'Download CV', href: cv, download: cv.startsWith('/') })

  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-frame" data-reveal="">
          <div className="contact-panel">
            <p className="kicker">Contact</p>
            <h2 id="contact-title">
              {contactCopy.heading.replace('solid engineering.', '')}
              <span className="gradient-text">solid engineering.</span>
            </h2>
            <p className="contact-support">{contactCopy.supportingLine}</p>
            <p className="contact-copy">{contactCopy.text}</p>
            {email ? (
              <a className="btn btn-primary contact-cta" href={`mailto:${email}`}>
                Start a Conversation
                <ArrowIcon />
              </a>
            ) : null}
            <ul className="contact-links">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} {...(link.ariaLabel ? { 'aria-label': link.ariaLabel } : {})} {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...(link.download ? { download: true } : {})}>
                    {link.label}
                    {link.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                  </a>
                </li>
              ))}
              {phone ? (
                <li>
                  <a className="icon-link" href={whatsAppUrl(phone)} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon />
                    <span className="sr-only">WhatsApp (opens in a new tab)</span>
                  </a>
                </li>
              ) : null}
            </ul>
            <div className="footer-bar">
              <p>
                <strong>{profile.name}</strong>
                <span>{profile.footerNote}</span>
              </p>
              <a href="#top">Back to top</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
