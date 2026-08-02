import { ArrowDown, Github, Linkedin } from 'lucide-react'
import { heroContent, personalInfo } from '../../data/portfolioData'
import './Hero.css'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">{heroContent.eyebrow}</span>
          <h1 className="hero__title">{heroContent.title}</h1>
          <p className="hero__subtitle">{heroContent.subtitle}</p>

          <div className="hero__actions">
            <a href="#proyectos" className="btn btn-primary">
              Ver proyectos
              <ArrowDown size={15} aria-hidden="true" />
            </a>
            {personalInfo.github && (
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Github size={16} aria-hidden="true" />
                GitHub
              </a>
            )}
            {personalInfo.linkedin && (
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn
              </a>
            )}
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="hero__dotgrid" />

          <svg className="hero__connector" viewBox="0 0 420 420" fill="none">
            <path
              className="hero__connector-path"
              d="M96 300 C 150 260, 170 200, 230 150 S 320 90, 350 70"
              strokeLinecap="round"
              strokeDasharray="6 10"
            />
            <circle className="hero__node" cx="96" cy="300" r="4" />
            <circle className="hero__node" cx="350" cy="70" r="4" />
          </svg>

          <div className="hero__panel">
            <div className="hero__panel-bar">
              <span />
              <span />
              <span />
            </div>
            <div className="hero__panel-block hero__panel-block--lg" />
            <div className="hero__panel-line" style={{ width: '70%' }} />
            <div className="hero__panel-line" style={{ width: '45%' }} />
            <div className="hero__panel-cta" />
          </div>

          <div className="hero__code">
            <p>
              <span className="tk-kw">export default</span> <span className="tk-fn">Experience</span>()
            </p>
            <p>&nbsp;&nbsp;ux: <span className="tk-str">'design'</span>,</p>
            <p>&nbsp;&nbsp;dev: <span className="tk-str">'build'</span></p>
          </div>
        </div>
      </div>
    </section>
  )
}
