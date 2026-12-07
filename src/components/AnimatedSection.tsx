import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EASE_SMOOTH } from '../lib/motion'

export default function AnimatedSection({ id, className, children }: { id: string; className: string; children: ReactNode }) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={className}
      initial={false}
      whileInView={reducedMotion ? undefined : { '--entry-offset': ['8px', '0px'] }}
      viewport={{ once: true }}
      transition={{ duration: 0.38, ease: EASE_SMOOTH }}
    >
      {children}
    </motion.section>
  )
}
