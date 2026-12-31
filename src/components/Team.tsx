import { ArrowUpRight } from 'lucide-react'
import { TEAM_MEMBERS } from '../data/content'
import { SectionTag } from './ui/SectionTag'

export default function Team() {
  return (
    <section id="equipo" className="section" aria-labelledby="equipo-heading">
      <div className="container">
        <header className="section-heading">
          <SectionTag>05 / EQUIPO</SectionTag>
          <h2 id="equipo-heading" tabIndex={-1}>Las personas detrás del SBG UTP.</h2>
          <p className="intro">Somos estudiantes de la UTP que trabajamos juntos para organizar actividades, compartir conocimiento y hacer crecer nuestra comunidad.</p>
        </header>
        <ul className="team-grid" role="list">
          {TEAM_MEMBERS.map((member) => (
            <li key={member.id} className="team-profile">
              <div className="team-photo">
                <img src={member.photoSrc} alt={member.photoAlt} width="400" height="500" loading="lazy" decoding="async" data-member={member.id}
                  draggable={false} onDragStart={(event) => event.preventDefault()} onContextMenu={(event) => event.preventDefault()} />
              </div>
              <h3>{member.name}</h3>
              <div>
                <p className="team-role">{member.role}</p>
                {member.links?.filter((link) => link.url.trim()).map((link) => (
                  <a key={link.url} className="member-link" href={link.url} target="_blank" rel="noopener noreferrer" aria-label={`${link.label} de ${member.name}`}>
                    {link.label}<ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
