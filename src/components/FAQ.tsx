import { useState } from 'react'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { FAQ_ITEMS } from '../data/content'
import { CtaButton } from './ui/CtaButton'
import { SectionTag } from './ui/SectionTag'

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)

  return (
    <section id="faq" className="section section--black" aria-labelledby="faq-heading">
      <div className="container editorial-grid faq-layout">
        <header className="faq-heading">
          <SectionTag>06 / FAQ</SectionTag>
          <h2 id="faq-heading" tabIndex={-1}>Preguntas frecuentes.</h2>
          <div className="faq-motif" aria-hidden="true"><span /><span /><span /></div>
        </header>
        <div className="faq-list">
          {FAQ_ITEMS.map(({ id, question, answer, link }) => {
            const open = openId === id
            const buttonId = `faq-button-${id}`
            const panelId = `faq-panel-${id}`
            return (
              <div key={id} className="faq-item" data-open={open}>
                <h3>
                  <button type="button" id={buttonId} aria-expanded={open} aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : id)}>
                    <span>{question}</span>
                    {open ? <Minus size={21} aria-hidden="true" /> : <Plus size={21} aria-hidden="true" />}
                  </button>
                </h3>
                <div className="faq-panel" id={panelId} role="region" aria-labelledby={buttonId} inert={!open}>
                  <div className="faq-clip">
                    <div className="faq-answer">
                      <p>{answer}</p>
                      {link && <CtaButton href={link.href} variant="text" icon={<ArrowUpRight size={16} />}>{link.label}</CtaButton>}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
