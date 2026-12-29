import type { ReactNode } from 'react'

export function ConceptualFigure({ children }: { children: ReactNode }) {
  return <figure className="visual-frame conceptual-figure">
    <div className="visual-viewport">{children}</div>
    <figcaption>Esquema conceptual</figcaption>
  </figure>
}
