import { ArrowUpRight } from 'lucide-react'
import { SOCIAL_LINKS } from '../data/content'
import AnimatedSection from './AnimatedSection'
import { CtaButton } from './ui/CtaButton'
import { GeometricGrid } from './ui/GeometricGrid'
import { SectionTag } from './ui/SectionTag'

export default function FinalCTA() {
  return (
    <AnimatedSection id="unete" className="section section--purple closing-section">
      <div className="container editorial-grid closing-layout">
        <div className="closing-copy">
          <SectionTag>AWS SBG UTP</SectionTag>
          <h2 id="unete-heading" tabIndex={-1}>Construyamos juntos.</h2>
          <p className="intro">Siempre hay algo nuevo por aprender y alguien con quien compartirlo. Nos vemos en nuestro próximo encuentro.</p>
          <div className="actions">
            <CtaButton href={SOCIAL_LINKS.meetup} variant="dark" icon={<ArrowUpRight size={17} />}>Ver próximos eventos</CtaButton>
            <CtaButton href={SOCIAL_LINKS.whatsapp} variant="secondary" icon={<ArrowUpRight size={17} />}>Unirme a WhatsApp</CtaButton>
          </div>
        </div>
        <div className="closing-art"><GeometricGrid variant="closing" /></div>
      </div>
    </AnimatedSection>
  )
}
