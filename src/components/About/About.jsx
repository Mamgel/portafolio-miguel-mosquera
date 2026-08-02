import { aboutContent, personalInfo } from '../../data/portfolioData'
import './About.css'

export default function About() {
  return (
    <section id="sobre-mi" className="section">
      <div className="container about">
        <div className="section-head reveal">
          <span className="eyebrow">Sobre mí</span>
          <h2 className="section-title">{personalInfo.name}</h2>
        </div>

        <div className="about__content reveal">
          {aboutContent.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
