import { useEffect, useState } from 'react'
import { About } from './components/About'
import { CommunitySection } from './components/CommunitySection'
import { Contact } from './components/Contact'
import { ExperienceSection } from './components/ExperienceSection'
import { Hero } from './components/Hero'
import { Highlights } from './components/Highlights'
import { Philosophy } from './components/Philosophy'
import { Projects } from './components/Projects'
import { RevealObserver } from './components/RevealObserver'
import { ScrollProgress } from './components/ScrollProgress'
import { SiteHeader } from './components/SiteHeader'
import { TechMarquee } from './components/TechMarquee'
import type { ProjectFilter } from './content'

function App() {
  const [area, setArea] = useState<ProjectFilter>('All')

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      document.documentElement.classList.add('theme-animate')
    })
    return () => {
      window.cancelAnimationFrame(frame)
      document.documentElement.classList.remove('theme-animate')
    }
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <ScrollProgress />
      <RevealObserver />
      <SiteHeader />
      <main id="main">
        <Hero />
        <About onSelectArea={setArea} />
        <Highlights />
        <TechMarquee />
        <Projects area={area} onArea={setArea} />
        <ExperienceSection />
        <CommunitySection />
        <Philosophy />
        <Contact />
      </main>
    </>
  )
}

export default App
