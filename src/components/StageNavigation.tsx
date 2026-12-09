import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { ResolutionStep } from '../problems/types'

interface Props {
  steps: readonly ResolutionStep[]
  current: number
  onSelect: (index: number) => void
}

export function StageNavigation({ steps, current, onSelect }: Props) {
  return <nav className={`stage-navigation${steps.length > 4 ? ' stage-navigation-long' : ''}`} aria-label="Etapas de resolución">
    <label className="stage-picker"><span className="sr-only">Ir a la etapa</span>
      <select value={current} onChange={event => onSelect(Number(event.currentTarget.value))}>
        {steps.map((step, index) => <option value={index} key={step.id}>{index + 1}. {step.title}</option>)}
      </select>
    </label>
    <ol>{steps.map((step, index) => <li key={step.id}>
      <button aria-current={index === current ? 'step' : undefined} aria-label={`${index + 1}. ${step.title}`} title={step.title} onClick={() => onSelect(index)}>
        <span className="step-number">{index + 1}</span>{' '}<span className="step-title">{step.title}</span>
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
