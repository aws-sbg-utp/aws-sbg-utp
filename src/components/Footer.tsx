import { Mail } from 'lucide-react'
import { AWS_RESOURCES, CHANNELS, NAV_ITEMS, SOCIAL_LINKS } from '../data/content'
import BarranqueroEasterEgg from './BarranqueroEasterEgg'
import { SocialIcon } from './ui/SocialIcon'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-identity">
            <div className="footer-brand">
              <img src="/assets/branding/sbg/sbg-chip-purple.svg" width="40" height="40" alt="" loading="lazy" />
              <strong>AWS Student Builder Group UTP</strong>
            </div>
            <p>De estudiantes para estudiantes.</p>
            <p>Universidad Tecnológica de Pereira</p>
            <div className="footer-location"><span>Pereira, Colombia</span><BarranqueroEasterEgg /></div>
            <img className="footer-aws" src="/assets/branding/aws/aws-logo-white.svg" width="46" height="28" alt="Amazon Web Services" loading="lazy" />
          </div>
          <nav aria-label="Explora">
            <h2>Explora</h2>
            <ul role="list">
              {NAV_ITEMS.map(({ href, label }) => <li key={href}><a href={href}>{label}</a></li>)}
            </ul>
          </nav>
          <nav aria-label="Recursos AWS">
            <h2>Recursos AWS</h2>
            <ul role="list">
              {Object.values(AWS_RESOURCES).map(({ href, label }) => (
                <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="footer-socials">
          <ul aria-label="Redes y contacto" role="list">
            {CHANNELS.map(({ id, label }) => (
              <li key={id}><a href={SOCIAL_LINKS[id]} aria-label={label} target="_blank" rel="noopener noreferrer"><SocialIcon channel={id} /></a></li>
            ))}
            <li><a href={`mailto:${SOCIAL_LINKS.email}`} aria-label="Correo electrónico"><Mail size={22} aria-hidden="true" /></a></li>
          </ul>
        </div>
        <div className="footer-bottom">
          <p>© {currentYear} AWS Student Builder Group UTP.</p>
          <p>Comunidad estudiantil independiente respaldada por el programa AWS Student Builder Groups.</p>
        </div>
      </div>
    </footer>
  )
}
