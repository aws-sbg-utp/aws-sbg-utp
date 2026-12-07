import { ArrowUpRight } from 'lucide-react'
import { AWS_RESOURCES } from '../data/content'
import AnimatedSection from './AnimatedSection'
import { CtaButton } from './ui/CtaButton'
import { GeometricGrid } from './ui/GeometricGrid'
import { SectionTag } from './ui/SectionTag'

export default function About() {
  return (
    <AnimatedSection id="sobre-el-grupo" className="section section--black">
      <div className="container editorial-grid about-layout">
        <div className="about-copy">
          <SectionTag>01 / NOSOTROS</SectionTag>
          <h2 id="sobre-el-grupo-heading" tabIndex={-1}>Una comunidad hecha por estudiantes.</h2>
          <p className="intro">El AWS Student Builder Group UTP es una comunidad estudiantil que busca acercar las tecnologías de la nube a nuestra universidad mediante el aprendizaje práctico y el intercambio de conocimientos.</p>
          <p>Nos reunimos para explorar nuevas tecnologías, desarrollar habilidades, construir proyectos y aprender de las experiencias de otros estudiantes y profesionales.</p>
          <div className="global-program">
            <img src="/assets/branding/aws/aws-logo-rgb-rev.svg" width="56" height="34" alt="Amazon Web Services" loading="lazy" />
            <div>
              <h3>Parte de una comunidad global</h3>
              <p>Formamos parte de AWS Student Builder Groups, un programa respaldado por Amazon Web Services que conecta comunidades estudiantiles alrededor del mundo.</p>
              <CtaButton href={AWS_RESOURCES.groups.href} variant="text" icon={<ArrowUpRight size={16} />}>Conoce el programa</CtaButton>
            </div>
          </div>
        </div>
        <div className="about-art"><GeometricGrid variant="about" /></div>
      </div>
    </AnimatedSection>
  )
}
