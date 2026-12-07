import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_ITEMS, SOCIAL_LINKS } from '../data/content'
import { CtaButton } from './ui/CtaButton'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<string>()
  const headerRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    let frame = 0
    function updateActive() {
      const line = (headerRef.current?.offsetHeight ?? 0) + 40
      const current = NAV_ITEMS.find(({ href }) => {
        const rect = document.getElementById(href.slice(1))?.getBoundingClientRect()
        return rect && rect.top <= line && rect.bottom > line
      })
      setActive(current?.href)
    }
    function schedule() {
      window.cancelAnimationFrame(frame)
      frame = window.requestAnimationFrame(updateActive)
    }
    function closeOnDesktop() {
      if (desktop.matches) {
        if (panelRef.current?.contains(document.activeElement) || document.activeElement === toggleRef.current) {
          headerRef.current?.querySelector<HTMLAnchorElement>('.site-brand')?.focus()
        }
        setOpen(false)
      }
      schedule()
    }

    const resize = new ResizeObserver(schedule)
    const main = document.getElementById('main-content')
    if (main) resize.observe(main)
    updateActive()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    desktop.addEventListener('change', closeOnDesktop)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      desktop.removeEventListener('change', closeOnDesktop)
      resize.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function onEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape' || event.defaultPrevented) return
      setOpen(false)
      toggleRef.current?.focus()
    }
    function onOutside(event: PointerEvent) {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('keydown', onEscape)
    document.addEventListener('pointerdown', onOutside)
    return () => {
      document.removeEventListener('keydown', onEscape)
      document.removeEventListener('pointerdown', onOutside)
    }
  }, [open])

  const links = NAV_ITEMS.map(({ href, label }) => (
    <a key={href} href={href} aria-current={active === href ? 'location' : undefined} onClick={() => setOpen(false)}>
      {label}
    </a>
  ))

  return (
    <header
      className="site-header"
      ref={headerRef}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <div className="container navbar">
        <a href="#inicio" className="site-brand" onClick={() => setOpen(false)}>
          <img src="/assets/branding/sbg/sbg-chip-purple.svg" width="34" height="34" alt="" />
          <span>AWS SBG UTP</span>
        </a>
        <nav className="nav-desktop" aria-label="Navegación principal">{links}</nav>
        <div className="nav-action">
          <CtaButton href={SOCIAL_LINKS.meetup} icon={<ArrowUpRight size={17} />}>Ver eventos</CtaButton>
        </div>
        <button className="nav-toggle" type="button" ref={toggleRef} onClick={() => setOpen(!open)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      <div className="nav-mobile" id="mobile-navigation" ref={panelRef} hidden={!open}>
        <div className="container">
          <nav aria-label="Navegación móvil">{links}</nav>
          <div className="nav-mobile-action" onClick={() => { setOpen(false); toggleRef.current?.focus() }}>
            <CtaButton href={SOCIAL_LINKS.meetup} icon={<ArrowUpRight size={17} />}>Ver eventos</CtaButton>
          </div>
        </div>
      </div>
    </header>
  )
}
