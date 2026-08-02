import { useEffect, useRef } from 'react'
import { ExternalLink, Figma, Github, Play, X } from 'lucide-react'
import './ProjectModal.css'

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null)
  const dialogRef = useRef(null)

  useEffect(() => {
    closeBtnRef.current?.focus()
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  if (!project) return null

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  const { links = {} } = project

  return (
    <div className="project-modal__backdrop" onMouseDown={handleBackdropClick}>
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        ref={dialogRef}
      >
        <button type="button" className="project-modal__close" onClick={onClose} ref={closeBtnRef} aria-label="Cerrar caso de estudio">
          <X size={18} />
        </button>

        <header className="project-modal__header">
          <div className="project-modal__meta">
            <span>{project.year}</span>
            <span>·</span>
            <span>{project.type}</span>
            <span>·</span>
            <span>{project.category}</span>
          </div>
          <h2 id="project-modal-title" className="project-modal__title">
            {project.title}
          </h2>
          <div className="project-modal__tags">
            {project.tags.map((tag) => (
              <span className="tag tag-accent" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="project-modal__body">
          <section className="project-modal__block">
            <h3>Contexto</h3>
            <p>{project.description}</p>
          </section>

          {project.problem && (
            <section className="project-modal__block">
              <h3>Problema</h3>
              <p>{project.problem}</p>
            </section>
          )}

          {project.objective && (
            <section className="project-modal__block">
              <h3>Objetivo</h3>
              <p>{project.objective}</p>
            </section>
          )}

          <section className="project-modal__block">
            <h3>Mi rol</h3>
            <p>{project.role}</p>
          </section>

          {project.process && (
            <section className="project-modal__block">
              <h3>Proceso</h3>
              <ol className="project-modal__process">
                {project.process.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>
          )}

          {project.contribution && (
            <section className="project-modal__block">
              <h3>Mi contribución</h3>
              <ul className="project-modal__list">
                {project.contribution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {project.teamNote && <p className="project-modal__team-note">{project.teamNote}</p>}
            </section>
          )}

          {project.team && project.team.length > 1 && (
            <section className="project-modal__block">
              <h3>Equipo</h3>
              <p className="project-modal__team">{project.team.join(' · ')}</p>
            </section>
          )}

          <section className="project-modal__block">
            <h3>Herramientas</h3>
            <div className="project-modal__tags">
              {project.tools.map((tool) => (
                <span className="tag" key={tool}>
                  {tool}
                </span>
              ))}
            </div>
          </section>

          {project.result && (
            <section className="project-modal__block">
              <h3>Resultado</h3>
              <p>{project.result}</p>
            </section>
          )}

          <section className="project-modal__block">
            <h3>Evidencias</h3>
            <div className="project-modal__links">
              {links.repository && (
                <a href={links.repository} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                  <Github size={14} aria-hidden="true" />
                  Repositorio
                </a>
              )}
              {links.demo && (
                <a href={links.demo} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                  {links.demo.includes('figma.com') ? <Figma size={14} aria-hidden="true" /> : <ExternalLink size={14} aria-hidden="true" />}
                  {links.demoLabel ?? 'Ver demo'}
                </a>
              )}
              {links.video && (
                <a href={links.video} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm">
                  <Play size={14} aria-hidden="true" />
                  Ver video
                </a>
              )}

              {!links.repository && links.repositoryFallback && (
                <span className="project-modal__fallback">{links.repositoryFallback}</span>
              )}
              {!links.demo && links.demoFallback && <span className="project-modal__fallback">{links.demoFallback}</span>}
              {!links.video && links.videoFallback && <span className="project-modal__fallback">{links.videoFallback}</span>}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
