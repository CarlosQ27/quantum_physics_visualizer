import { useCallback, useRef, useState } from 'react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import type { ReadyProblem, Values } from '../problems/types'
import { ParameterControl } from './ParameterControl'
import { StageButtons, StageNavigation } from './StageNavigation'

export function Resolution({ problem }: { problem: ReadyProblem }) {
  const [current, selectStage] = useState(0)
  const [values, setValues] = useState<Values>(() => Object.fromEntries(
    problem.parameters.map(parameter => [parameter.id, parameter.initial]),
  ))
  const heading = useRef<HTMLHeadingElement>(null)
  const visual = useRef<HTMLElement>(null)
  const math = useRef<HTMLHeadingElement>(null)
  const { title, Development, Visualization, parameterIds } = problem.steps[current]
  const parameters = problem.parameters.filter(parameter => !parameterIds || parameterIds.includes(parameter.id))
  const update = useCallback((changes: Values) => setValues(previous => ({ ...previous, ...changes })), [])
  const navigation = { steps: problem.steps, current, onSelect: (index: number) => {
    selectStage(index)
    heading.current?.focus({ preventScroll: true })
    heading.current?.scrollIntoView?.({ block: 'nearest' })
  } }

  function jumpTo(target: HTMLElement | null) {
    target?.focus({ preventScroll: true })
    target?.scrollIntoView?.({ block: 'start' })
  }

  return <section className="resolution">
    <div className="workspace-header"><h2>Resolución paso a paso</h2><StageNavigation {...navigation} /></div>
    <h3 ref={heading} tabIndex={-1} aria-live="polite">{current + 1}. {title}</h3>
    <div className="resolution-columns">
      <section className="visual-panel" aria-label="Representación visual" ref={visual} tabIndex={-1}>
        <button type="button" className="workspace-jump" onClick={() => jumpTo(math.current)}>
          Ir al desarrollo matemático <ArrowDown aria-hidden="true" />
        </button>
        {parameters.length > 0 && <fieldset className="parameter-panel"><legend>Parámetros</legend>
          {parameters.map(parameter => <ParameterControl key={parameter.id} parameter={parameter} value={values[parameter.id]}
            onChange={value => update({ [parameter.id]: value })} />)}
        </fieldset>}
        <Visualization values={values} onChange={update} />
      </section>
      <section className="development">
        <div className="development-header">
          <h4 ref={math} tabIndex={-1}>Desarrollo matemático</h4>
          <button type="button" className="workspace-jump" onClick={() => jumpTo(visual.current)}>
            Volver a la visualización <ArrowUp aria-hidden="true" />
          </button>
        </div>
        <Development values={values} />
      </section>
    </div>
    <StageButtons {...navigation} />
  </section>
}
