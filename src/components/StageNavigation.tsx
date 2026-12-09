import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ResolutionStep } from '../problems/types'

interface Props {
  steps: readonly ResolutionStep[]
  current: number
  onSelect: (index: number) => void
}

export function StageNavigation({ steps, current, onSelect }: Props) {
  return <nav className="stage-navigation" aria-label="Etapas de resolución">
    <ol>{steps.map((step, index) => <li key={step.id}>
      <button aria-current={index === current ? 'step' : undefined} onClick={() => onSelect(index)}>
        <span>{index + 1}.</span> {step.title}
      </button>
    </li>)}</ol>
  </nav>
}

export function StageButtons({ steps, current, onSelect }: Props) {
  return <div className="stage-buttons">
    <button className="secondary-button" disabled={current === 0} onClick={() => onSelect(current - 1)}><ArrowLeft /> Anterior</button>
    <span>Etapa {current + 1} de {steps.length}</span>
    <button className="primary-button" disabled={current === steps.length - 1} onClick={() => onSelect(current + 1)}>Siguiente <ArrowRight /></button>
  </div>
}
