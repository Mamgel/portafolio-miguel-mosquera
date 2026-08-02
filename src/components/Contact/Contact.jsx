import { useState } from 'react'
import { Check, Copy, Download, Github, Linkedin, Mail, Phone } from 'lucide-react'
import { personalInfo } from '../../data/portfolioData'
import './Contact.css'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const hasAnyLink =
    personalInfo.email || personalInfo.phone || personalInfo.linkedin || personalInfo.github || personalInfo.cv

  const handleCopyEmail = async () => {
    if (!personalInfo.email) return
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Silencioso: si el navegador bloquea el portapapeles, el mailto sigue disponible
    }
  }

  // Solo para el enlace tel:, quitamos espacios y guiones del número
  const telHref = personalInfo.phone ? `tel:${personalInfo.phone.replace(/[\s-]/g, '')}` : null

  return (
    <section id="contacto" className="section">
      <div className="container contact">
        <div className="contact__intro">
          <div className="section-head reveal">
            <span className="eyebrow">Contacto</span>
            <h2 className="section-title">Hablemos de un proyecto</h2>
            <p className="section-lede">
              Abierto a conversar sobre proyectos de UX/UI, desarrollo web o experiencias interactivas.
            </p>
          </div>

          <div className="contact__actions reveal">
            {personalInfo.email && (
              <>
                <a href={`mailto:${personalInfo.email}`} className="btn btn-primary">
                  <Mail size={16} aria-hidden="true" />
                  {personalInfo.email}
                </a>
                <button type="button" className="btn btn-ghost" onClick={handleCopyEmail}>
                  {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                  {copied ? 'Correo copiado' : 'Copiar correo'}
                </button>
              </>
            )}

            {personalInfo.phone && (
              <a href={telHref} className="btn btn-ghost">
                <Phone size={16} aria-hidden="true" />
                {personalInfo.phone}
              </a>
            )}

            {personalInfo.linkedin && (
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Linkedin size={16} aria-hidden="true" />
                LinkedIn
              </a>
            )}

            {personalInfo.github && (
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <Github size={16} aria-hidden="true" />
                GitHub
              </a>
            )}

            {personalInfo.cv && (
              <a href={personalInfo.cv} download className="btn btn-ghost">
                <Download size={16} aria-hidden="true" />
                Descargar CV
              </a>
            )}
          </div>

          {!hasAnyLink && (
            <p className="contact__pending">
              Los datos de contacto se agregarán próximamente en <code>src/data/portfolioData.js</code>.
            </p>
          )}
        </div>

        {personalInfo.profileImage && (
          <div className="contact__photo reveal">
            <img src={personalInfo.profileImage} alt={personalInfo.name} loading="lazy" />
          </div>
        )}
      </div>
    </section>
  )
}
