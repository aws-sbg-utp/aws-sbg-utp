import type { ReactNode } from 'react'

export function SectionTag({ children }: { children: ReactNode }) {
  return <span className="section-tag">{children}</span>
}
