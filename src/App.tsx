import { useEffect, type MouseEvent } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import WhatWeDo from './components/WhatWeDo'
import LearningPath from './components/LearningPath'
import Community from './components/Community'
import Team from './components/Team'
import FAQ from './components/FAQ'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function App() {
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    })
    return () => window.cancelAnimationFrame(frame)
  }, [])

  function focusAnchor(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
    if (!link?.hash) return
    const target = document.getElementById(link.hash.slice(1))
    const heading = document.getElementById(`${link.hash.slice(1)}-heading`)
    window.requestAnimationFrame(() => (heading ?? target)?.focus({ preventScroll: true }))
  }

  return (
    <div id="inicio" tabIndex={-1} onClick={focusAnchor}>
      <a href="#main-content" className="skip-link">Saltar al contenido principal</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <WhatWeDo />
        <LearningPath />
        <Community />
        <Team />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
