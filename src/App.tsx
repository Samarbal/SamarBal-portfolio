import { useEffect, useState } from 'react'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Services } from './components/Services'
import { About } from './components/About'
import { ExperienceSection } from './components/ExperienceSection'
import { CommunitySection } from './components/CommunitySection'
import { EducationSection } from './components/EducationSection'
import { Contact } from './components/Contact'
import { SiteHeader } from './components/SiteHeader'
import { siteContent, type ExpertiseId } from './content'

function App() {
  const [selectedExpertise, setSelectedExpertise] = useState<ExpertiseId | null>(null)
  useEffect(() => {
    let frame = 0
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const distance = document.documentElement.scrollHeight - window.innerHeight
        document.documentElement.style.setProperty('--page-progress', String(distance > 0 ? window.scrollY / distance : 0))
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return
    const sections = document.querySelectorAll('.content-section, .m3-section, .education-section, .contact-v2')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('section-revealed')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.06 })
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div id="top" />
      <SiteHeader />
      <main id="main">
        <Hero />
        <Projects selectedExpertise={selectedExpertise} />
        <Services selectedExpertise={selectedExpertise} onSelect={setSelectedExpertise} />
        <ExperienceSection />
        <CommunitySection />
        <About />
        <EducationSection />
        <Contact />
      </main>
      <footer className="site-footer container">
        <span>{siteContent.name}</span>
        <span>{siteContent.footerNote}</span>
      </footer>
    </>
  )
}

export default App
