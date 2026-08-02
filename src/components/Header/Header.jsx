import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { navigation, personalInfo } from '../../data/portfolioData'
import { useActiveSection } from '../../hooks/useActiveSection'
import ThemeToggle from '../ThemeToggle/ThemeToggle'
import './Header.css'

const sectionIds = navigation.map((item) => item.id)

export default function Header({ theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeSection = useActiveSection(sectionIds)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleNavClick = () => setIsOpen(false)

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#inicio" className="header__brand" onClick={handleNavClick}>
          <span className="header__monogram">{personalInfo.monogram}</span>
          <span className="header__name">{personalInfo.name}</span>
        </a>

        <nav className="header__nav header__nav--desktop" aria-label="Navegación principal">
          <ul>
            {navigation.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className={activeSection === item.id ? 'is-active' : ''}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          {personalInfo.cv && (
            <a href={personalInfo.cv} download className="btn btn-ghost btn-sm header__cv">
              <Download size={14} aria-hidden="true" />
              CV
            </a>
          )}
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="header__menu-btn"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-nav"
        className={`header__nav--mobile ${isOpen ? 'is-open' : ''}`}
        aria-label="Navegación móvil"
      >
        <ul>
          {navigation.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={handleNavClick} className={activeSection === item.id ? 'is-active' : ''}>
                {item.label}
              </a>
            </li>
          ))}
          {personalInfo.cv && (
            <li>
              <a href={personalInfo.cv} download onClick={handleNavClick} className="header__cv-mobile">
                Descargar CV
              </a>
            </li>
          )}
        </ul>
      </nav>
    </header>
  )
}
