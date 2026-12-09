import { useState } from 'react'
import type { ComponentProps } from 'react'
import { Check, CircleDashed } from 'lucide-react'
import { ParameterControl } from '../../components/ParameterControl'
import type { ResolutionStep, Values } from '../types'
import { allowedMode, NM, trialWave } from './model'
import { ConfinementPlot, CurvePlot, EnergyPlot, StatePlots } from './Plots'
import { fmt, intervalFrom, MAX_LEVEL, normalizationFrom, parameters, stateFrom, trialFrom } from './parameters'

type Props = ComponentProps<ResolutionStep['Visualization']>
type ReadOnlyProps = { values: Values }

function BoundaryReading({ satisfied, title, detail }: { satisfied: boolean; title: string; detail: string }) {
  const Icon = satisfied ? Check : CircleDashed
  return <div className={'well-reading' + (satisfied ? ' satisfied' : '')} role="status">
    <Icon aria-hidden="true" /><div><strong>{title}</strong><p>{detail}</p></div>
  </div>
}

export function SetupView({ values }: ReadOnlyProps) {
  return <ConfinementPlot length={values.length} />
}

export function PotentialView({ values }: ReadOnlyProps) {
  return <ConfinementPlot length={values.length} potential />
}

export function CurvatureView({ values }: ReadOnlyProps) {
  const lengthM = values.length * NM
  const curve = (x: number) => trialWave(x, lengthM, 2, 1 / Math.sqrt(NM), 0) * Math.sqrt(NM)
  return <CurvePlot title="Amplitud y curvatura" axis="ψ, ψ″/k² (nm⁻¹⁄²)" peak={1} lengthM={lengthM}
    curve={curve} secondary={x => -curve(x)}
    caption="La línea continua muestra un seno de prueba con kL = 2π. La discontinua muestra ψ″/k². Donde la onda es positiva, se curva hacia abajo." />
}

export function GeneralView({ values }: ReadOnlyProps) {
  const trial = trialFrom(values)
  return <CurvePlot title="Combinación de seno y coseno" axis="ψ candidata (nm⁻¹⁄²)" peak={2.2} lengthM={values.length * NM}
    curve={x => trial.wave(x) * Math.sqrt(NM)} caption="La curva es una solución de prueba en el interior. Su altura y su pendiente en el origen dependen de B y A, respectivamente." />
}

export function FirstBoundaryView({ values, onChange }: Props) {
  const trial = trialFrom(values)
  const satisfied = values.b === 0
  return <>
    <CurvePlot title="Amplitud en la pared izquierda" axis="ψ candidata (nm⁻¹⁄²)" peak={2.2} lengthM={values.length * NM}
      curve={x => trial.wave(x) * Math.sqrt(NM)} markers={[0]} allowed={satisfied} caption="El círculo marca ψ(0). Para cumplir la primera condición, debe quedar sobre el eje horizontal de amplitud cero." />
    <BoundaryReading satisfied={satisfied} title={satisfied ? 'Cumple la primera frontera' : 'Incumple la primera frontera'}
      detail={'ψ(0) = ' + fmt(trial.left * Math.sqrt(NM)) + ' nm⁻¹⁄².'} />
    <button className="secondary-button" onClick={() => onChange({ b: 0 })}>Aplicar B = 0</button>
  </>
}

export function SecondBoundaryView({ values, onChange }: Props) {
  const phaseControl = parameters.find(p => p.id === 'phase')!
  const mode = allowedMode(values.phase)
  const trial = trialFrom(values, 1, 0, values.phase)
  const lengthM = values.length * NM
  const detail = values.phase === 0 ? 'La candidata vale cero en toda la caja y su norma es cero.'
    : 'ψ(L) = ' + fmt(trial.right * Math.sqrt(NM)) + ' nm⁻¹⁄². ' + (mode
      ? 'La forma satisface las dos paredes. El nivel seleccionado para las etapas siguientes es n = ' + values.n + '.'
      : 'El extremo derecho queda fuera de la línea de amplitud cero.')
  function setPhase(phase: number) {
    const n = allowedMode(phase)
    onChange(n ? { phase, n } : { phase })
  }
  return <>
    <ParameterControl parameter={phaseControl} value={values.phase} onChange={setPhase} />
    <CurvePlot title="Ajuste de la onda entre las paredes" axis="ψ candidata (nm⁻¹⁄²)" peak={1} lengthM={lengthM}
      curve={x => trial.wave(x) * Math.sqrt(NM)} markers={[0, lengthM]} allowed={mode !== null}
      secondary={x => trialWave(x, lengthM, values.n, 1, 0)}
      caption={`Fijamos A = 1 nm⁻¹⁄² y B = 0. La línea discontinua muestra la forma permitida para n = ${values.n}. Los círculos indican la amplitud de la candidata en cada pared.`} />
    <BoundaryReading satisfied={mode !== null} title={mode ? 'Forma permitida · n = ' + mode
      : values.phase === 0 ? 'Solución trivial' : 'Candidata no permitida'} detail={detail} />
    <fieldset className="phase-presets"><legend>Elegir un nivel para las etapas siguientes</legend>
      {Array.from({ length: MAX_LEVEL }, (_, i) => <button key={i} aria-pressed={mode === i + 1}
        aria-label={'Elegir kL = ' + (i + 1) + 'π'} onClick={() => setPhase(i + 1)}>{i === 0 ? '' : i + 1}π</button>)}
    </fieldset>
  </>
}

export function EnergyView({ values, onChange }: Props) {
  return <EnergyPlot state={stateFrom(values)} onSelect={n => onChange({ n })} />
}

export function NormalizationView({ values, onChange }: Props) {
  const { state, integral } = normalizationFrom(values)
  return <>
    <CurvePlot title="Área bajo la densidad candidata" axis="|ψ|² (nm⁻¹)" lengthM={state.lengthM} peak={2.25 * state.amplitude ** 2 * NM} positive density
      curve={x => values.scale ** 2 * state.density(x) * NM} secondary={x => state.density(x) * NM} shade={[0, state.lengthM]}
      caption="El área sombreada representa la integral de |ψ|² para la candidata. La curva discontinua es la referencia normalizada. Con amplitud relativa 1, ambas se superponen." />
    <BoundaryReading satisfied={values.scale === 1} title={values.scale === 1 ? 'Función normalizada' : 'Candidata sin normalizar'}
      detail={'Integral de |ψ|² = ' + fmt(integral) + ' (sin unidades).'} />
    <button className="secondary-button" onClick={() => onChange({ scale: 1 })}>Aplicar la amplitud normalizada</button>
  </>
}

export function InterpretationView({ values, onChange }: Props) {
  const { state, left, right, probability } = intervalFrom(values)
  const start = parameters.find(p => p.id === 'left')!
  const end = parameters.find(p => p.id === 'right')!
  return <>
    <fieldset className="interval-controls"><legend>Intervalo de posición</legend>
      <ParameterControl parameter={{ ...start, max: values.right }} value={values.left} onChange={left => onChange({ left })} />
      <ParameterControl parameter={{ ...end, min: values.left }} value={values.right} onChange={right => onChange({ right })} />
    </fieldset>
    <div className="well-probability"><span>P({fmt(left / NM)} ≤ x ≤ {fmt(right / NM)} nm)</span><strong>{fmt(probability * 100)} %</strong></div>
    <StatePlots state={state} interval={[left, right]} />
  </>
}

export function ExplorationView({ values, onChange }: Props) {
  const [fraction, setFraction] = useState(0.25)
  const state = stateFrom(values)
  const x = fraction * state.lengthM
  const atNode = (node: number) => Math.abs(x - node) <= Number.EPSILON * state.lengthM
  const wave = state.nodes.some(atNode) ? 0 : state.wave(x) * Math.sqrt(NM)

  function selectPosition(next: number) {
    const node = state.nodes.find(node => Math.abs(node / state.lengthM - next) <= 0.0025)
    setFraction(node === undefined ? Math.round(next * 1000) / 1000 : node / state.lengthM)
  }

  return <div className="well-explorer">
    <div className="position-probe">
      <ParameterControl parameter={{ id: 'probe', label: 'Posición de lectura x', min: 0,
        max: values.length, step: 'any', initial: 0, unit: 'nm' }}
        value={Number((x / NM).toPrecision(5))} onChange={nm => setFraction(nm / values.length)} />
      <dl className="probe-values">
        <div data-tone="wave"><dt>Amplitud ψₙ(x)</dt><dd>{fmt(wave)} nm⁻¹⁄²</dd></div>
        <div data-tone="density"><dt>Densidad |ψₙ(x)|²</dt><dd>{fmt(wave ** 2)} nm⁻¹</dd></div>
      </dl>
      <p className="probe-help">Selecciona una posición en cualquiera de las dos curvas o con el control.</p>
      {state.nodes.length > 0 && <div className="node-selector" role="group" aria-label="Saltar a un nodo interior">
        <span>Nodos interiores</span>
        {state.nodes.map((node, index) => <button key={index} type="button" aria-pressed={atNode(node)}
          aria-label={`Nodo ${index + 1}, x = ${fmt(node / NM)} nm`}
          onClick={() => setFraction(node / state.lengthM)}>{fmt(node / NM)} nm</button>)}
      </div>}
    </div>
    <div className="well-instruments">
      <div className="well-curves"><StatePlots state={state} cursor={{ x, onSelect: selectPosition }} /></div>
      <EnergyPlot state={state} onSelect={n => onChange({ n })} />
    </div>
  </div>
}
