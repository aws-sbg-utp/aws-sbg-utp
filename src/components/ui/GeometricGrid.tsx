import { PixelIcon } from './PixelIcon'

type GridVariant = 'hero' | 'about' | 'closing'

export function GeometricGrid({ variant }: { variant: GridVariant }) {
  const about = variant === 'about'
  const hero = variant === 'hero'

  return (
    <div className={`brand-grid brand-grid--${variant}`} aria-hidden={about ? undefined : true}>
      <span className="grid-orbit" aria-hidden="true" />
      <span className="grid-chip">
        {about ? (
          <picture>
            <source srcSet="/assets/branding/sbg/sbg-hexagonal-logo-utp-768-v1.webp" type="image/webp" />
            <img src="/assets/branding/sbg/sbg-hexagonal-logo-utp.png" alt="Escudo hexagonal del AWS SBG UTP" width="1254" height="1254" loading="lazy" decoding="async" />
          </picture>
        ) : (
          <img src={`/assets/branding/sbg/sbg-chip-${hero ? 'grey-850' : 'purple'}.svg`} alt="" width="300" height="300" loading={hero ? undefined : 'lazy'} />
        )}
      </span>
      <span className="grid-quarter" aria-hidden="true" />
      <span className="grid-square" aria-hidden="true" />
      <span className="grid-lines" aria-hidden="true" />
      <span className="grid-mark" aria-hidden="true">
        {hero && <PixelIcon name="double-bracket-smile" color="purple" />}
      </span>
      {hero && (
        <span className="grid-aws">
          <img src="/assets/branding/aws/aws-logo-white.svg" width="72" height="43" alt="" />
        </span>
      )}
    </div>
  )
}
