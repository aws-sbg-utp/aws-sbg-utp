// Social links configuration
export const SOCIAL_LINKS = {
  whatsapp: 'https://chat.whatsapp.com/Gfa9nvt3lcn64qkplNHimA',
  meetup: 'https://www.meetup.com/aws-sbg-at-technological-university-of-pereira/',
  instagram: 'https://www.instagram.com/aws.sbg.utp',
  github: 'https://github.com/aws-sbg-utp',
  youtube: 'https://www.youtube.com/@aws-sbg-utp',
  linkedin: 'https://www.linkedin.com/company/146555980/',
  email: 'aws.utp.sbg@gmail.com',
} as const

export const NAV_ITEMS = [
  { label: 'Nosotros', href: '#sobre-el-grupo' },
  { label: 'Actividades', href: '#que-hacemos' },
  { label: 'Cómo unirte', href: '#como-unirte' },
  { label: 'Comunidad', href: '#canales' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'FAQ', href: '#faq' },
] as const

export const AWS_RESOURCES = {
  groups: { label: 'Student Builder Groups', href: 'https://builder.aws.com/community/student-builder-groups' },
  builderCenter: { label: 'AWS Builder Center', href: 'https://builder.aws.com/' },
  skillBuilder: { label: 'AWS Skill Builder', href: 'https://skillbuilder.aws/' },
  rewards: { label: 'Student Rewards', href: 'https://builder.aws.com/student-rewards' },
} as const

export const ACTIVITIES = [
  {
    title: 'Charlas y sesiones técnicas',
    description: 'Exploramos servicios de AWS, conceptos de computación en la nube y sus aplicaciones en áreas como inteligencia artificial, seguridad, datos y desarrollo de software.',
    icon: 'speaker',
    color: 'purple',
  },
  {
    title: 'Talleres y proyectos',
    description: 'Aprendemos haciendo. Realizamos ejercicios prácticos, demostraciones y actividades que nos permiten experimentar con tecnologías AWS y aplicarlas a problemas reales.',
    icon: 'bolt',
    color: 'mint',
  },
  {
    title: 'Aprendizaje en comunidad',
    description: 'Compartimos recursos, resolvemos dudas, intercambiamos experiencias y participamos en encuentros con otras comunidades y profesionales de tecnología.',
    icon: 'team',
    color: 'magenta',
  },
] as const

export const JOIN_STEPS = [
  {
    title: 'Únete en Meetup',
    description: 'Encuentra nuestro grupo, consulta las próximas actividades y regístrate en los eventos que te interesen.',
    icon: 'key',
    action: { label: 'Ir a Meetup', href: SOCIAL_LINKS.meetup },
  },
  {
    title: 'Entra al grupo de WhatsApp',
    description: 'Mantente al día con las novedades, comparte recursos y conversa con otros miembros de la comunidad.',
    icon: 'bracket-smile',
    action: { label: 'Unirme al grupo', href: SOCIAL_LINKS.whatsapp },
  },
  {
    title: 'Participa en nuestras actividades',
    description: 'Acompáñanos en una charla, un taller o un encuentro. Pregunta, experimenta y comparte lo que aprendas.',
    icon: 'trophy',
  },
] as const

export const CHANNELS = [
  { id: 'meetup', label: 'Meetup', description: 'Eventos e inscripciones.' },
  { id: 'whatsapp', label: 'WhatsApp', description: 'Conversaciones y novedades.' },
  { id: 'instagram', label: 'Instagram', description: 'Anuncios y momentos de la comunidad.' },
  { id: 'linkedin', label: 'LinkedIn', description: 'Noticias y conexiones profesionales.' },
  { id: 'github', label: 'GitHub', description: 'Código, proyectos y recursos.' },
  { id: 'youtube', label: 'YouTube', description: 'Videos y contenido de la comunidad.' },
] as const

interface FaqItem {
  id: string
  question: string
  answer: string
  link?: { label: string; href: string }
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'participacion',
    question: '¿Quién puede formar parte del SBG UTP?',
    answer: 'La comunidad está dirigida a estudiantes de la UTP mayores de edad, sin importar su carrera, facultad o semestre. Algunos de nuestros eventos también pueden estar abiertos a otros públicos, según las condiciones de cada actividad.',
  },
  {
    id: 'costo',
    question: '¿Participar tiene algún costo?',
    answer: 'Unirte a la comunidad es gratuito. Nuestras charlas, talleres y actividades de aprendizaje se ofrecen sin costo de participación.',
  },
  {
    id: 'experiencia',
    question: '¿Necesito conocimientos previos sobre AWS?',
    answer: 'No. Puedes comenzar sin experiencia en computación en la nube. Organizamos actividades con diferentes niveles de profundidad, tanto para quienes están empezando como para quienes quieren ampliar sus conocimientos.',
  },
  {
    id: 'cuenta',
    question: '¿Necesito una cuenta de AWS o una tarjeta de crédito?',
    answer: 'Depende de la actividad. Muchas sesiones y recursos de aprendizaje no requieren una cuenta de servicios de AWS. Si un taller necesita configuraciones adicionales, lo indicaremos previamente. El uso de servicios desde una cuenta personal puede generar costos.',
  },
  {
    id: 'modalidad',
    question: '¿Las actividades son presenciales o virtuales?',
    answer: 'Realizamos encuentros virtuales y presenciales. La modalidad, fecha, lugar y requisitos de cada actividad se anuncian en Meetup y en nuestros canales oficiales.',
  },
  {
    id: 'beneficios',
    question: '¿Existen beneficios de AWS para estudiantes?',
    answer: 'Sí. AWS ofrece recursos de formación y programas como Student Rewards en AWS Builder Center, donde los estudiantes elegibles pueden acceder a recompensas al verificar su condición y cumplir los requisitos correspondientes.',
    link: { label: 'Conoce AWS Student Rewards', href: AWS_RESOURCES.rewards.href },
  },
  {
    id: 'colaboracion',
    question: '¿Cómo puedo colaborar con la comunidad?',
    answer: 'Puedes participar en las actividades, proponer temas, compartir tus conocimientos o ayudarnos con nuevas iniciativas. Si tienes alguna idea, ponte en contacto con nuestro equipo.',
  },
]

// Team members (Official English titles preserved)
export interface TeamMemberLink {
  label: string
  url: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  photoSrc: string
  photoAlt: string
  links?: TeamMemberLink[]
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'juan-jose-jaramillo',
    name: 'Juan Jose Jaramillo Tamayo',
    role: 'Leader',
    photoSrc: '/assets/photos/team/juanjose.webp',
    photoAlt: 'Fotografía de Juan Jose Jaramillo Tamayo',
  },
  {
    id: 'isabella-fernandez',
    name: 'Isabella Fernández Colorado',
    role: 'Partnerships & Resources Lead',
    photoSrc: '/assets/photos/team/isabella.webp',
    photoAlt: 'Fotografía de Isabella Fernández Colorado',
  },
  {
    id: 'juan-manuel-rojas',
    name: 'Juan Manuel Rojas Muñoz',
    role: 'Director of Marketing',
    photoSrc: '/assets/photos/team/juanmanuel.webp',
    photoAlt: 'Fotografía de Juan Manuel Rojas Muñoz',
  },
  {
    id: 'nohora-camila-cardozo',
    name: 'Nohora Camila Cardozo Cardenas',
    role: 'Technical Lead',
    photoSrc: '/assets/photos/team/nohora.webp',
    photoAlt: 'Fotografía de Nohora Camila Cardozo Cardenas',
  },
  {
    id: 'andres-felipe-soto',
    name: 'Andres Felipe Soto Valencia',
    role: 'General Coordinator',
    photoSrc: '/assets/photos/team/felipe.webp',
    photoAlt: 'Fotografía de Andres Felipe Soto Valencia',
  },
  {
    id: 'manuela-ruiz',
    name: 'Manuela Ruiz Hoyos',
    role: 'Director of Events and Logistics',
    photoSrc: '/assets/photos/team/manuela.webp',
    photoAlt: 'Fotografía de Manuela Ruiz Hoyos',
  },
]
