import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react'
import { SOCIAL_LINKS } from '../data/content'
import { EASE_SMOOTH } from '../lib/motion'
import { CtaButton } from './ui/CtaButton'
import { GeometricGrid } from './ui/GeometricGrid'
import { SectionTag } from './ui/SectionTag'

export default function Hero() {
  const reducedMotion = useReducedMotion()
  const enter = (delay: number) => reducedMotion ? {} : {
    initial: { y: 8 },
    animate: { y: 0 },
    transition: { duration: 0.4, delay, ease: EASE_SMOOTH },
  }

  return (
    <section className="hero section" aria-labelledby="hero-heading">
      <div className="container editorial-grid">
        <div className="hero-copy">
          <motion.div {...enter(0)}><SectionTag>AWS STUDENT BUILDER GROUP · UTP</SectionTag></motion.div>
          <motion.h1 {...enter(0.03)} id="hero-heading">
            <span>Aprende sobre <span className="hero-phrase">la nube.</span></span>
            <span className="hero-purple">Construye con AWS.</span>
          </motion.h1>
          <motion.p {...enter(0.06)} className="intro">
            Somos una comunidad de estudiantes de la Universidad Tecnológica de Pereira que aprende, experimenta y comparte conocimiento sobre computación en la nube y tecnologías AWS.
          </motion.p>
          <motion.div {...enter(0.09)} className="actions">
            <CtaButton href="#como-unirte" icon={<ArrowDown size={17} />}>Únete a la comunidad</CtaButton>
            <CtaButton href={SOCIAL_LINKS.meetup} variant="secondary" icon={<ArrowUpRight size={17} />}>Explora nuestros eventos</CtaButton>
          </motion.div>
          <ul className="hero-meta">
            <li><MapPin size={15} aria-hidden="true" /> Pereira, Colombia</li>
            <li>De estudiantes para estudiantes</li>
          </ul>
        </div>
        <motion.div {...enter(0.06)} className="hero-art">
          <GeometricGrid variant="hero" />
        </motion.div>
      </div>
    </section>
  )
}
