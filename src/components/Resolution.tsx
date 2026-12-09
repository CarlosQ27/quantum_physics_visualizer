import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowUp, PanelRightClose, PanelRightOpen } from 'lucide-react'
import type { ReadyProblem, Values } from '../problems/types'
import { ParameterControl } from './ParameterControl'
import { StageButtons, StageNavigation } from './StageNavigation'

export function Resolution({ problem }: { problem: ReadyProblem }) {
  const [current, selectStage] = useState(0)
  const [focused, setFocused] = useState(false)
  const [values, setValues] = useState<Values>(() => Object.fromEntries(
    problem.parameters.map(parameter => [parameter.id, parameter.initial]),
  ))
  const resolution = useRef<HTMLElement>(null)
  const header = useRef<HTMLDivElement>(null)
  const development = useRef<HTMLElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const visual = useRef<HTMLElement>(null)
  const math = useRef<HTMLHeadingElement>(null)
  const { title, Development, Visualization, parameterIds, layout } = problem.steps[current]
  const parameters = problem.parameters.filter(parameter => !parameterIds || parameterIds.includes(parameter.id))
  const update = useCallback((changes: Values) => setValues(previous => ({ ...previous, ...changes })), [])
  const navigation = { steps: problem.steps, current, onSelect: (index: number) => {
    selectStage(index)
    heading.current?.focus({ preventScroll: true })
    heading.current?.scrollIntoView?.({ block: 'nearest' })
  } }

  useEffect(() => {
    const workspace = resolution.current
    const toolbar = header.current
    const panel = development.current
    if (!workspace || !toolbar || !panel || typeof ResizeObserver === 'undefined') return
    const measure = () => {
      const height = toolbar.offsetHeight
      workspace.style.setProperty('--stage-bar-height', height + 'px')
      panel.toggleAttribute('data-sticky', panel.offsetHeight + height + 24 <= window.innerHeight)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(toolbar)
    observer.observe(panel)
    window.addEventListener('resize', measure)
    measure()
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  function jumpTo(target: HTMLElement | null) {
    target?.focus({ preventScroll: true })
    target?.scrollIntoView?.({ block: 'start' })
  }

  const controls = parameters.length > 0 && <fieldset className="parameter-panel"><legend>Parámetros</legend>
    {parameters.map(parameter => <ParameterControl key={parameter.id} parameter={parameter} value={values[parameter.id]}
      onChange={value => update({ [parameter.id]: value })} />)}
  </fieldset>

  return <section className="resolution" data-layout={layout} data-focus={focused || undefined} ref={resolution}>
    <div className="workspace-header" ref={header}>
      <h2>Resolución paso a paso</h2>
      <StageNavigation {...navigation} />
      <button type="button" className="secondary-button focus-toggle" aria-label="Modo de enfoque"
        aria-pressed={focused} onClick={() => setFocused(!focused)}>
        {focused ? <PanelRightOpen aria-hidden="true" /> : <PanelRightClose aria-hidden="true" />} Enfoque
      </button>
    </div>
    <div className="workspace-stage">
      <h3 ref={heading} tabIndex={-1} aria-live="polite">{current + 1}. {title}</h3>
      {layout === 'comparison' && controls}
    </div>
    <div className="resolution-columns">
      <section className="visual-panel" aria-label="Representación visual" ref={visual} tabIndex={-1}>
        {!focused && <button type="button" className="workspace-jump" onClick={() => jumpTo(math.current)}>
          Ir al desarrollo matemático <ArrowDown aria-hidden="true" />
        </button>}
        {layout !== 'comparison' && controls}
        <Visualization values={values} onChange={update} />
      </section>
      <section className="development" hidden={focused} ref={development}>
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
