import { siteContent } from '../content'

export function About() {
  return <section className="m3-section about-v2" id="about" aria-labelledby="about-title">
    <div className="container">
      <p className="m3-eyebrow">05 / ABOUT SAMAR</p>
      <div className="m3-split"><figure className="about-portrait"><img src={siteContent.portrait.src} alt={siteContent.portrait.alt} width="681" height="681" loading="lazy" decoding="async" /></figure><div className="about-bio"><h2 id="about-title">Curious by nature.<br />An engineer by approach.</h2><p className="about-lead">I’m Samar Balousha, an {siteContent.title} focused on applied AI and software development.</p><p>My work sits at the intersection of machine learning, intelligent applications, and backend engineering. I enjoy breaking complex problems into manageable parts and building useful systems.</p><p>Through technical projects, internships, and collaborative work, I’ve gained practical experience with AI applications, data, APIs, and software reliability.</p></div></div>
    </div>
  </section>
}
