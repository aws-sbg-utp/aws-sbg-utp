type GridVariant = 'hero' | 'about' | 'closing'

export function GeometricGrid({ variant }: { variant: GridVariant }) {
  if (variant === 'about') {
    return (
      <div className="brand-plate">
        <picture>
          <source srcSet="/assets/branding/sbg/sbg-hexagonal-logo-utp-768-v2.webp" type="image/webp" />
          <img src="/assets/branding/sbg/sbg-hexagonal-logo-utp-768-v2.png" alt="Escudo hexagonal del AWS SBG UTP" width="768" height="768" loading="lazy" decoding="async" />
        </picture>
      </div>
    )
  }

  if (variant === 'closing') {
    return (
      <div className="brand-grid brand-grid--closing" aria-hidden="true">
        <span className="closing-grid-field" />
        <span className="closing-grid-circle" />
        <span className="closing-grid-team">
          <img src="/assets/icons/pixel/team/team-purple.svg" alt="" width="6880" height="3870" loading="lazy" decoding="async" />
        </span>
        <span className="closing-grid-base" />
        <span className="closing-grid-end" />
      </div>
    )
  }

  return (
    <div className="brand-grid brand-grid--hero" aria-hidden="true">
      <span className="hero-grid-field" />
      <span className="hero-grid-chip">
        <img src="/assets/branding/sbg/sbg-chip-grey-850.svg" alt="" width="3000" height="3000" />
      </span>
      <span className="hero-grid-notch" />
      <span className="hero-grid-base" />
      <span className="hero-grid-quarter" />
    </div>
  )
}
