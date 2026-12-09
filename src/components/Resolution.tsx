import { useState } from 'react'
import type { ReadyProblem, Values } from '../problems/types'
import { ParameterControl } from './ParameterControl'
import { StageButtons, StageNavigation } from './StageNavigation'

export function Resolution({ problem }: { problem: ReadyProblem }) {
  const [current, selectStage] = useState(0)
  const [values, setValues] = useState<Values>(() => Object.fromEntries(
    problem.parameters.map(parameter => [parameter.id, parameter.initial]),
  ))
  const { title, Development, Visualization } = problem.steps[current]
  const navigation = { steps: problem.steps, current, onSelect: selectStage }

  return <section className="resolution">
    <h2>Resolución paso a paso</h2>
    <StageNavigation {...navigation} />
    <h3 aria-live="polite">{current + 1}. {title}</h3>
    <div className="resolution-columns">
      <section className="panel"><h4>Desarrollo matemático</h4><Development values={values} /></section>
      <section className="panel"><h4>Representación visual</h4><Visualization values={values} /></section>
    </div>
    {problem.parameters.length > 0 && <fieldset className="panel parameter-panel"><legend>Parámetros</legend>
      {problem.parameters.map(parameter => <ParameterControl key={parameter.id} parameter={parameter} value={values[parameter.id]}
        onChange={value => setValues(previous => ({ ...previous, [parameter.id]: value }))} />)}
    </fieldset>}
    <StageButtons {...navigation} />
  </section>
}
