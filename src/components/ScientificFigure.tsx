import type { PointerEvent, ReactNode } from 'react'
import { Activity, ScanLine } from 'lucide-react'

const labels = { plot: 'Gráfica calculada', scheme: 'Esquema conceptual', simulation: 'Simulación analítica' }

export function ScientificFigure({ title, caption, kind = 'plot', children }: {
  title: string; caption: string; kind?: keyof typeof labels; children: ReactNode
}) {
  const Icon = kind === 'scheme' ? ScanLine : Activity
  return <figure className="scientific-figure">
    <figcaption><span className="figure-kind"><Icon aria-hidden="true" />{labels[kind]}</span>
      <strong>{title}</strong></figcaption>
    {children}
    <p>{caption}</p>
  </figure>
}

export function plotFraction(event: PointerEvent<SVGRectElement>, left: number, right: number) {
  const matrix = event.currentTarget.getScreenCTM()
  if (!matrix) return null
  const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(matrix.inverse())
  return Math.min(1, Math.max(0, (point.x - left) / (right - left)))
}
