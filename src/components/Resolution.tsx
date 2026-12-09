import { useCallback, useRef, useState } from 'react'
import type { ReadyProblem, Values } from '../problems/types'
import { ParameterControl } from './ParameterControl'
import { StageButtons, StageNavigation } from './StageNavigation'

export function Resolution({ problem }: { problem: ReadyProblem }) {
  const [current, selectStage] = useState(0)
  const [values, setValues] = useState<Values>(() => Object.fromEntries(
    problem.parameters.map(parameter => [parameter.id, parameter.initial]),
  ))
  const heading = useRef<HTMLHeadingElement>(null)
  const { title, Development, Visualization, parameterIds } = problem.steps[current]
  const parameters = problem.parameters.filter(parameter => !parameterIds || parameterIds.includes(parameter.id))
  const update = useCallback((changes: Values) => setValues(previous => ({ ...previous, ...changes })), [])
  const navigation = { steps: problem.steps, current, onSelect: (index: number) => {
    selectStage(index)
    heading.current?.focus({ preventScroll: true })
    heading.current?.scrollIntoView?.({ block: 'start' })
  } }

  return <section className="resolution">
    <h2>Resolución paso a paso</h2>
    <StageNavigation {...navigation} />
    <h3 ref={heading} tabIndex={-1} aria-live="polite">{current + 1}. {title}</h3>
    <div className="resolution-columns">
      <section className="panel development"><h4>Desarrollo matemático</h4><Development values={values} /></section>
      <section className="panel visual-panel"><h4>Representación visual</h4>
        {parameters.length > 0 && <fieldset className="parameter-panel"><legend>Parámetros</legend>
          {parameters.map(parameter => <ParameterControl key={parameter.id} parameter={parameter} value={values[parameter.id]}
            onChange={value => update({ [parameter.id]: value })} />)}
        </fieldset>}
        <Visualization values={values} onChange={update} />
      </section>
    </div>
    <StageButtons {...navigation} />
  </section>
}
