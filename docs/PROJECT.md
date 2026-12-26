# Visión y Alcance del Proyecto: AWS SBG — UTP

## 1. Propósito de la Comunidad

El **AWS Student Builder Group (SBG)** de la **Universidad Tecnológica de Pereira (UTP)** es una comunidad estudiantil académica y técnica orientada a:
- **Aprender**: Brindar fundamentos y conceptos prácticos sobre computación en la nube y los servicios de Amazon Web Services (AWS).
- **Construir**: Fomentar el desarrollo de proyectos reales, arquitecturas en la nube y soluciones de software creadas por estudiantes.
- **Conectar**: Vincular a los estudiantes con la comunidad tecnológica local, profesionales del sector y el ecosistema global de AWS.

---

## 2. Audiencia y Enfoque

- **Audiencia principal**: Estudiantes universitarios de pregrado y posgrado de la UTP (Ingeniería de Sistemas, Electrónica, Industrial y afines), sin importar su semestre ni nivel previo de experiencia técnica.
- **Tono editorial**: Profesional, técnico, motivador, comunitario y formal sin ser rígido.

---

## 3. Canales Oficiales Confirmados

Los canales propios del grupo son los siguientes. El sitio también enlaza a recursos oficiales de AWS.

| Canal | Propósito | Enlace Oficial |
|---|---|---|
| **Meetup** | Gestión de eventos, charlas presenciales/virtuales y control de asistencia | [Meetup AWS SBG UTP](https://www.meetup.com/aws-sbg-at-technological-university-of-pereira/) |
| **WhatsApp** | Comunicación directa y avisos de la comunidad | [Chat WhatsApp](https://chat.whatsapp.com/Gfa9nvt3lcn64qkplNHimA) |
| **Instagram** | Difusión de convocatorias y actividades | [@aws.sbg.utp](https://www.instagram.com/aws.sbg.utp) |
| **LinkedIn** | Publicaciones institucionales y networking profesional | [LinkedIn Empresa](https://www.linkedin.com/company/146555980/) |
| **GitHub** | Proyectos y repositorios de código abierto de la comunidad | [GitHub Org](https://github.com/aws-sbg-utp) |
| **YouTube** | Grabaciones de sesiones y talleres técnicos | [@aws-sbg-utp](https://www.youtube.com/@aws-sbg-utp) |
| **Correo** | Contacto formal y convenios académicos | `aws.utp.sbg@gmail.com` |

---

## 4. Recursos oficiales de AWS

- [Student Builder Groups](https://builder.aws.com/community/student-builder-groups)
- [AWS Builder Center](https://builder.aws.com/)
- [AWS Skill Builder](https://skillbuilder.aws/)
- [Student Rewards](https://builder.aws.com/student-rewards)

## 5. Mantener el contenido

- **Equipo.** Edita `TEAM_MEMBERS` en `src/data/content.ts`. Conserva el orden confirmado y los identificadores estables. Guarda fotos autorizadas en `public/assets/photos/team/` y actualiza juntos `photoSrc` y `photoAlt`. Comprueba el recorte 4:5 en móvil y escritorio.
- **Canales y eventos.** Edita `SOCIAL_LINKS` para actualizar los destinos reutilizados en navegación, hero, pasos de incorporación, canales, cierre y pie. Los eventos se consultan en Meetup. Verifica los enlaces sin enviar mensajes ni formularios.
- **FAQ.** Edita `FAQ_ITEMS`, conserva sus IDs únicos y prueba el acordeón y cualquier enlace adicional por teclado.
- **Textos de sección.** Consulta el componente correspondiente en `src/components/` para títulos y copy de presentación. Conserva el nombre oficial, los fragmentos de navegación y el aviso de comunidad estudiantil independiente.
- **Recursos gráficos.** Conserva los originales y sigue la [guía de diseño y assets](DESIGN.md). Los originales y variantes no publicadas viven en `design-kit/assets/`. Verifica referencias directas, de datos, generadas por componentes y de metadatos.

Valida el cambio con el [flujo del proyecto](WORKFLOW.md) antes de solicitar su integración.
