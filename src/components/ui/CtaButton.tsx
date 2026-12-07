import type { ReactNode } from 'react'

interface CtaButtonProps {
  href: string
  variant?: 'primary' | 'secondary' | 'dark' | 'text'
  icon?: ReactNode
  children: ReactNode
  className?: string
}

export function CtaButton({ href, variant = 'primary', icon, children, className = '' }: CtaButtonProps) {
  const external = href.startsWith('https://')

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`cta cta--${variant} ${className}`}
    >
      <span>{children}</span>
      {icon && <span className="cta-icon" aria-hidden="true">{icon}</span>}
    </a>
  )
}
