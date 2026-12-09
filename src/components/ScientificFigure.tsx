import type { PointerEvent, ReactNode } from 'react'
import { Activity, ScanLine } from 'lucide-react'

const labels = { plot: 'Gráfica calculada', scheme: 'Esquema conceptual', simulation: 'Simulación analítica' }

export function ScientificFigure({ title, caption, kind = 'plot', children, actions }: {
  title: string; caption: string; kind?: keyof typeof labels; children: ReactNode; actions?: ReactNode
}) {
  const Icon = kind === 'scheme' ? ScanLine : Activity
  return <figure className={`scientific-figure figure-${kind}`}>
    <figcaption className="figure-header"><div>
      <strong>{title}</strong><span className="figure-kind"><Icon aria-hidden="true" />{labels[kind]}</span>
    </div>{actions}</figcaption>
    {children}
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
