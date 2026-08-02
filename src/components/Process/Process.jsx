import { processSteps } from '../../data/portfolioData'
import './Process.css'

export default function Process() {
  return (
    <section id="proceso" className="section">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Cómo trabajo</span>
          <h2 className="section-title">De la idea a la experiencia</h2>
          <p className="section-lede">
            Mi fortaleza está en transitar entre la investigación, el diseño y el desarrollo dentro de un mismo proceso,
            en lugar de quedarme en una sola etapa.
          </p>
        </div>

        <ol className="process">
          {processSteps.map((item) => (
            <li className="process__item reveal" key={item.step}>
              <span className="process__step">{item.step}</span>
              <h3 className="process__title">{item.title}</h3>
              <p className="process__desc">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
