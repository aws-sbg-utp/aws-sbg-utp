type PixelName = 'bolt' | 'bracket-smile' | 'clock' | 'double-bracket-smile' | 'drop' | 'key' | 'key-alt' | 'ladder' | 'speaker' | 'team' | 'trophy'
type PixelColor = 'amber' | 'blue' | 'grey-850' | 'magenta' | 'mint' | 'purple' | 'white'

interface PixelIconProps {
  name: PixelName
  color: PixelColor
  size?: number
  alt?: string
  className?: string
}

export function PixelIcon({ name, color, size = 72, alt = '', className = '' }: PixelIconProps) {
  return (
    <img
      src={`/assets/icons/pixel/${name}/${name}-${color}.svg`}
      width={size}
      height={size}
      alt={alt}
      className={`pixel-icon ${className}`}
    />
  )
}
