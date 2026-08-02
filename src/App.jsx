import { useMemo, useState } from 'react'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import ProjectFilters from './components/ProjectFilters/ProjectFilters'
import ProjectGrid from './components/ProjectGrid/ProjectGrid'
import ProjectModal from './components/ProjectModal/ProjectModal'
import Process from './components/Process/Process'
import Skills from './components/Skills/Skills'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import { projects } from './data/portfolioData'
import { useTheme } from './hooks/useTheme'
import { useScrollReveal } from './hooks/useScrollReveal'

export default function App() {
  const { theme, toggleTheme } = useTheme()
  const [activeFilter, setActiveFilter] = useState('Todos')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'Todos') return projects
    return projects.filter((project) => project.filterCategory === activeFilter)
  }, [activeFilter])

  useScrollReveal([activeFilter, theme])

  return (
    <>
      <a href="#main-content" className="skip-link">
        Saltar al contenido
      </a>

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />

        <section id="proyectos" className="section">
          <div className="container">
            <div className="section-head reveal">
              <span className="eyebrow">Proyectos</span>
              <h2 className="section-title">Proyectos destacados</h2>
              <p className="section-lede">
                Una selección de proyectos académicos que combinan investigación, diseño de interfaces y desarrollo.
              </p>
            </div>

            <ProjectFilters active={activeFilter} onChange={setActiveFilter} />
            <ProjectGrid projects={filteredProjects} onOpenProject={setSelectedProject} />
          </div>
        </section>

        <Process />
        <Skills />
        <About />
        <Contact />
      </main>

      <Footer />

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </>
  )
}
