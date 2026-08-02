import { Github, Linkedin, Mail } from 'lucide-react'
import { navigation, personalInfo } from '../../data/portfolioData'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="header__monogram footer__monogram">{personalInfo.monogram}</span>
          <div>
            <p className="footer__name">{personalInfo.name}</p>
            <p className="footer__role">{personalInfo.role}</p>
          </div>
        </div>

        <nav className="footer__nav" aria-label="Navegación del pie de página">
          <ul>
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer__social">
          {personalInfo.email && (
            <a href={`mailto:${personalInfo.email}`} aria-label="Correo">
              <Mail size={17} />
            </a>
          )}
          {personalInfo.linkedin && (
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={17} />
            </a>
          )}
          {personalInfo.github && (
            <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={17} />
            </a>
          )}
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} {personalInfo.name}. Portafolio construido con React y Vite.
        </p>
      </div>
    </footer>
  )
}
