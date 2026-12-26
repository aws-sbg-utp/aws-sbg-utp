import { useEffect, useRef, useState, type FocusEvent } from 'react'
import { SectionTag } from './ui/SectionTag'

export default function BarranqueroEasterEgg() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  function closeAndRestoreFocus() {
    setOpen(false)
    triggerRef.current?.focus()
  }

  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    if (open && !(event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget))) {
      setOpen(false)
    }
  }

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus({ preventScroll: true })
    panelRef.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') closeAndRestoreFocus()
    }
    function handleOutside(event: PointerEvent) {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('keydown', handleEscape)
    document.addEventListener('pointerdown', handleOutside)
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.removeEventListener('pointerdown', handleOutside)
    }
  }, [open])

  return (
    <div className="barranquero" ref={rootRef} onBlur={handleBlur}>
      <button ref={triggerRef} className="bird-trigger" type="button" aria-label="Explorar el barranquero"
        aria-haspopup="dialog" aria-expanded={open} aria-controls="barranquero-panel" onClick={() => setOpen(!open)}>
        <img src="/assets/illustrations/barranquero-160.webp" alt="" width="46" height="46" loading="lazy" />
      </button>
      <div className="bird-panel" ref={panelRef} id="barranquero-panel" role="dialog" aria-labelledby="barranquero-title" hidden={!open}>
        <SectionTag>MISIÓN SECUNDARIA COMPLETADA</SectionTag>
        <h3 id="barranquero-title">El guardián de la nube.</h3>
        <p>Dicen que un barranquero protege en secreto a los builders de la UTP.</p>
        <p>No tiene certificaciones de AWS, pero lleva toda su vida entre las nubes.</p>
        <p className="bird-achievement">Achievement unlocked: Secret Builder</p>
        <button className="cta cta--secondary" ref={closeRef} type="button" onClick={closeAndRestoreFocus}>Guardar el secreto</button>
      </div>
    </div>
  )
}
