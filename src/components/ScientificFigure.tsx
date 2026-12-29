import { useState, type PointerEvent, type ReactNode } from 'react'
import { Activity, Maximize2, Minimize2, ScanLine } from 'lucide-react'

const labels = { plot: 'Gráfica calculada', scheme: 'Esquema conceptual', simulation: 'Simulación analítica' }

export function ScientificFigure({ title, caption, kind = 'plot', children, actions }: {
  title: string; caption: string; kind?: keyof typeof labels; children: ReactNode; actions?: ReactNode
}) {
  const [expanded, setExpanded] = useState(false)
  const Icon = kind === 'scheme' ? ScanLine : Activity
  const Resize = expanded ? Minimize2 : Maximize2
  return <figure className={`visual-frame scientific-figure figure-${kind}`} data-expanded={expanded || undefined}>
    <figcaption className="figure-header"><div>
      <strong>{title}</strong><span className="figure-kind"><Icon aria-hidden="true" />{labels[kind]}</span>
    </div><div className="figure-actions">
      {actions}
      <button type="button" className="icon-button figure-resize" aria-pressed={expanded}
        aria-label={`Ampliar ${title}`} title={expanded ? 'Restaurar tamaño' : 'Ampliar'}
        onClick={() => setExpanded(!expanded)}><Resize aria-hidden="true" /></button>
    </div></figcaption>
    <div className="visual-viewport figure-content" tabIndex={expanded ? 0 : undefined} role={expanded ? 'region' : undefined}
      aria-label={expanded ? `Vista ampliada de ${title}` : undefined}>{children}</div>
    <p>{caption}</p>
  </figure>
}

export function plotCoordinates(event: PointerEvent<SVGRectElement>) {
  const matrix = event.currentTarget.getScreenCTM()
  return matrix ? new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse()) : null
}

export function plotFraction(event: PointerEvent<SVGRectElement>, left: number, right: number) {
  const point = plotCoordinates(event)
  return point ? Math.min(1, Math.max(0, (point.x - left) / (right - left))) : null
}
