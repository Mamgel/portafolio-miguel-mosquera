import { ArrowUpRight, Clapperboard, Code2, Gamepad2, Palette } from 'lucide-react'
import './ProjectCard.css'

const CATEGORY_ICON = {
  'UX/UI': Palette,
  Desarrollo: Code2,
  'UX/UI + Desarrollo': Gamepad2,
  'Experiencias Multimedia': Clapperboard,
}

const CATEGORY_SLUG = {
  'UX/UI': 'uxui',
  Desarrollo: 'dev',
  'UX/UI + Desarrollo': 'hybrid',
  'Experiencias Multimedia': 'multimedia',
}

export default function ProjectCard({ project, variant = 'primary', onOpen }) {
  const Icon = CATEGORY_ICON[project.filterCategory] ?? Code2
  const artSlug = CATEGORY_SLUG[project.filterCategory] ?? 'dev'

  return (
    <article className={`project-card project-card--${variant} reveal`}>
      <button type="button" className="project-card__trigger" onClick={() => onOpen(project)}>
        <div className={`project-card__art project-card__art--${artSlug}`}>
          <Icon size={variant === 'primary' ? 30 : 22} aria-hidden="true" />
        </div>

        <div className="project-card__body">
          <div className="project-card__meta">
            <span className="project-card__year">{project.year}</span>
            <span className="project-card__category">{project.category}</span>
          </div>

          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__desc">{project.description}</p>

          <div className="project-card__tags">
            {project.tags.slice(0, variant === 'primary' ? 5 : 3).map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          <span className="project-card__cta">
            Ver caso de estudio
            <ArrowUpRight size={14} aria-hidden="true" />
          </span>
        </div>
      </button>
    </article>
  )
}
