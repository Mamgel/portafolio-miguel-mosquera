import { filterCategories } from '../../data/portfolioData'
import './ProjectFilters.css'

export default function ProjectFilters({ active, onChange }) {
  return (
    <div className="project-filters" role="group" aria-label="Filtrar proyectos por categoría">
      {filterCategories.map((category) => (
        <button
          key={category}
          type="button"
          className={`project-filters__chip ${active === category ? 'is-active' : ''}`}
          aria-pressed={active === category}
          onClick={() => onChange(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
