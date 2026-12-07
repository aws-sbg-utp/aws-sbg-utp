import { ACTIVITIES } from '../data/content'
import AnimatedSection from './AnimatedSection'
import { PixelIcon } from './ui/PixelIcon'
import { SectionTag } from './ui/SectionTag'

export default function WhatWeDo() {
  return (
    <AnimatedSection id="que-hacemos" className="section">
      <div className="container">
        <header className="section-heading">
          <SectionTag>02 / ACTIVIDADES</SectionTag>
          <h2 id="que-hacemos-heading" tabIndex={-1}>¿Qué hacemos?</h2>
          <p className="intro">Exploramos tecnologías, llevamos los conceptos a la práctica y compartimos lo que aprendemos.</p>
        </header>
        <ol className="module-grid activity-grid" role="list">
          {ACTIVITIES.map((activity, index) => (
            <li key={activity.icon} className="activity-module" data-accent={activity.color}>
              <span className="module-index" aria-hidden="true">0{index + 1}</span>
              <PixelIcon name={activity.icon} color={activity.color} size={76} />
              <div>
                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </AnimatedSection>
  )
}
