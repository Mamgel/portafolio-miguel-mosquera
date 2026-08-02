import ProjectCard from '../ProjectCard/ProjectCard'
import './ProjectGrid.css'

export default function ProjectGrid({ projects, onOpenProject }) {
  const featured = projects.filter((p) => p.featured === 1)
  const secondary = projects.filter((p) => p.featured === 2)

  if (projects.length === 0) {
    return <p className="project-grid__empty">No hay proyectos para esta categoría todavía.</p>
  }

  return (
    <div className="project-grid-wrapper">
      {featured.length > 0 && (
        <div className="project-grid project-grid--primary">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} variant="primary" onOpen={onOpenProject} />
          ))}
        </div>
      )}

      {secondary.length > 0 && (
        <div className="project-grid__secondary">
          <h3 className="project-grid__secondary-title">Experiencias Multimedia</h3>
          <p className="project-grid__secondary-lede">
            Producción audiovisual, animación 3D y motion graphics como capacidades complementarias.
          </p>
          <div className="project-grid project-grid--secondary">
            {secondary.map((project) => (
              <ProjectCard key={project.id} project={project} variant="secondary" onOpen={onOpenProject} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
