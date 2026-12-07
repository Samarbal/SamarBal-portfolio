import { contact, siteContent, urls } from '../content'

export function Contact() {
  return <section className="contact-v2" id="contact" aria-labelledby="contact-title">
    <div className="container">
      <p className="contact-v2-eyebrow">07 / LET’S CONNECT</p>
      <h2 id="contact-title">{contact.heading}</h2>
      <div className="contact-v2-main">
        <div><h3>{contact.supportingLine}</h3><p>{contact.text}</p></div>
        <div className="contact-v2-email"><strong>Email</strong><span>Professional address pending confirmation</span></div>
      </div>
      <div className="contact-v2-destinations">
        <div className="contact-v2-identity"><strong>{siteContent.name}</strong><span>{siteContent.title}</span></div>
        <div><a href={urls.linkedIn} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><small>PROFESSIONAL PROFILE</small></div>
        <div><a href={urls.githubProfile} target="_blank" rel="noopener noreferrer">GitHub ↗</a><small>CODE & PROJECTS</small></div>
        <div><span>Résumé</span><small>FILE PENDING</small></div>
      </div>
    </div>
  </section>
}
