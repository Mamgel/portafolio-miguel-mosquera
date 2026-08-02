import { skillsGroups } from '../../data/portfolioData'
import './Skills.css'

export default function Skills() {
  return (
    <section id="habilidades" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Habilidades</span>
          <h2 className="section-title">Diseño y desarrollo, en el mismo proceso</h2>
        </div>

        <div className="skills-grid">
          {skillsGroups.map((group) => (
            <div className="skills-group reveal" key={group.title}>
              <h3 className="skills-group__title">{group.title}</h3>
              <ul className="skills-group__list">
                {group.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
