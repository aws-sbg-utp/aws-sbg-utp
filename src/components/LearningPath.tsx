import { ArrowUpRight } from 'lucide-react'
import { JOIN_STEPS } from '../data/content'
import { CtaButton } from './ui/CtaButton'
import { PixelIcon } from './ui/PixelIcon'
import { SectionTag } from './ui/SectionTag'

export default function LearningPath() {
  return (
    <section id="como-unirte" className="section section--purple join-section" aria-labelledby="como-unirte-heading">
      <div className="container editorial-grid join-layout">
        <header className="section-heading">
          <SectionTag>03 / EMPIEZA AQUÍ</SectionTag>
          <h2 id="como-unirte-heading" tabIndex={-1}>Sé parte de la comunidad.</h2>
          <p className="intro">No necesitas experiencia previa con AWS. Si eres estudiante y tienes ganas de aprender, este espacio también es para ti.</p>
        </header>
        <ol className="step-grid" role="list">
          {JOIN_STEPS.map((step, index) => (
            <li key={step.icon} className="step-module">
              <div className="step-mark">
                <span aria-hidden="true">0{index + 1}</span>
                <PixelIcon name={step.icon} color="grey-850" size={56} />
              </div>
              <div className="step-copy">
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                {'action' in step && (
                  <CtaButton href={step.action.href} variant="text" icon={<ArrowUpRight size={17} />}>{step.action.label}</CtaButton>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
