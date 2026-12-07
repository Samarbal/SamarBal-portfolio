import { useState } from 'react'
import { About } from './components/About'
import { CommunitySection } from './components/CommunitySection'
import { Contact } from './components/Contact'
import { ExperienceSection } from './components/ExperienceSection'
import { Hero } from './components/Hero'
import { Philosophy } from './components/Philosophy'
import { Projects } from './components/Projects'
import { SiteHeader } from './components/SiteHeader'
import type { ProjectFilter } from './content'

function App() {
  const [area, setArea] = useState<ProjectFilter>('All')

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <About onSelectArea={setArea} />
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
