import { ArrowUpRight, Mail } from 'lucide-react'
import { CHANNELS, SOCIAL_LINKS } from '../data/content'
import { SectionTag } from './ui/SectionTag'
import { SocialIcon } from './ui/SocialIcon'

export default function Community() {
  return (
    <section id="canales" className="section section--black" aria-labelledby="canales-heading">
      <div className="container">
        <header className="section-heading">
          <SectionTag>04 / COMUNIDAD</SectionTag>
          <h2 id="canales-heading" tabIndex={-1}>Sigamos en contacto.</h2>
          <p className="intro">Encuéntranos en nuestros canales oficiales y mantente al día con lo que hacemos.</p>
        </header>
        <ul className="channel-grid" role="list">
          {CHANNELS.map((channel) => (
            <li key={channel.id}>
              <a className="channel" href={SOCIAL_LINKS[channel.id]} target="_blank" rel="noopener noreferrer">
                <span className="channel-mark"><SocialIcon channel={channel.id} /></span>
                <div>
                  <h3>{channel.label}</h3>
                  <p>{channel.description}</p>
                </div>
                <ArrowUpRight size={19} className="channel-arrow" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <div className="contact-strip">
          <h3>¿Tienes alguna pregunta o propuesta?</h3>
          <a href={`mailto:${SOCIAL_LINKS.email}`}><Mail size={18} aria-hidden="true" />{SOCIAL_LINKS.email}</a>
        </div>
      </div>
    </section>
  )
}
