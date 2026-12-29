import { lazy, useMemo, type ReactNode } from 'react'
import type { ComponentProps } from 'react'
import { Check, CircleDashed } from 'lucide-react'
import { PerspectiveFigure } from '../../components/PerspectiveFigure'
import { ParameterControl } from '../../components/ParameterControl'
import type { ResolutionStep, Values } from '../types'
import { allowedMode, NM, stationaryState, timeEvolution, trialWave } from './model'
import { ConfinementPlot, CurvePlot, StateCharts, StatePlots } from './Plots'
import { EnergyPlate, EnergySelector } from './EnergyPlate'
import type { SurfaceQuantity } from './Surfaces'
import { explorationFrom, fmt, intervalFrom, MAX_LEVEL, normalizationFrom, parameters, stateFrom, trialFrom } from './parameters'

type Props = ComponentProps<ResolutionStep['Visualization']>
type ReadOnlyProps = { values: Values }
type Evolution = ReturnType<typeof timeEvolution>

const Surfaces = lazy(() => import('./Surfaces'))
const FALLBACK = 'La vista 3D no está disponible. La lámina 2D y los controles siguen activos.'
const clean = (value: number) => Math.abs(value) < 1e-12 ? 0 : value

function WellPerspectives({ values, onChange, evolution, quantity, plate, plateNote, sceneNote, children, probe, interval }: Props & {
  evolution: Evolution; quantity: SurfaceQuantity; plate: ReactNode; plateNote: string; sceneNote: string; children?: ReactNode
  probe?: number; interval?: readonly [number, number]
}) {
  return <PerspectiveFigure title="Caja de potencial infinito" label="Perspectiva de la caja de potencial infinito"
    selection={values.perspective} onSelect={perspective => onChange({ perspective })}
    plate={plate} plateNote={plateNote} sceneTitle="Superficie 3D" sceneNote={sceneNote}
    scene={onUnavailable => <Surfaces evolution={evolution} quantity={quantity} instant={(values.instant ?? 0) / 100}
      probe={probe} interval={interval} onUnavailable={onUnavailable} />}
    sceneFooter={<p className="well-perspective-note">El plano representa x/L y t/T. La altura indica {quantity === 'density' ? 'Lρ' : '√L Re Ψ'}. El perfil claro marca el instante{probe === undefined ? '.' : ' y el punto marca la lectura en x.'} La partícula está confinada a la dirección x.</p>}
    fallback={FALLBACK}>
    {children}
  </PerspectiveFigure>
}

function TemporalControls({ values, onChange, evolution }: Props & { evolution: Evolution }) {
  const instant = values.instant ?? 0
  return <div className="well-temporal-controls">
    <label className="well-select">
      Magnitud de la superficie
      <select value={values.surface === 1 ? 'wave' : 'density'} onChange={event => onChange({ surface: event.target.value === 'wave' ? 1 : 0 })}>
        <option value="density">Densidad Lρ</option>
        <option value="wave">Parte real √L Re Ψ</option>
      </select>
    </label>
    <ParameterControl parameter={{ id: 'instant', label: 'Instante del corte temporal', unit: '% de T', min: 0, max: 100, step: 1, initial: 0 }}
      value={instant} onChange={next => onChange({ instant: next })} />
    <span className="well-time-code">{fmt(instant * evolution.period * 1e13)} fs</span>
  </div>
}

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
  const state = stateFrom(values)
  const evolution = timeEvolution(state)
  return <div className="well-dual-lab well-energy-lab">
    <WellPerspectives values={values} onChange={onChange} evolution={evolution} quantity={values.surface === 1 ? 'real' : 'density'}
      sceneNote="Estado estacionario" plateNote="Niveles y modos permitidos"
      plate={<>
        <div className="perspective-body"><EnergyPlate state={state} /></div>
        <EnergySelector state={state} onSelect={n => onChange({ n })} />
      </>} />
    <TemporalControls values={values} onChange={onChange} evolution={evolution} />
    <p className="well-stage-note">Las ondas se desplazan hasta su nivel de energía y se dibujan con amplitud relativa. En un autoestado la densidad permanece constante aunque cambie la fase.</p>
  </div>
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
  return <div className="well-dual-lab">
    <fieldset className="interval-controls"><legend>Intervalo de posición</legend>
      <ParameterControl parameter={{ ...start, max: values.right }} value={values.left} onChange={left => onChange({ left })} />
      <ParameterControl parameter={{ ...end, min: values.left }} value={values.right} onChange={right => onChange({ right })} />
    </fieldset>
    <WellPerspectives values={values} onChange={onChange} evolution={timeEvolution(state)} quantity="density"
      sceneNote="Densidad estacionaria" plateNote="Probabilidad por intervalos" interval={[left / state.lengthM, right / state.lengthM]}
      plate={<div className="perspective-body well-interval-plate"><StateCharts state={state} interval={[left, right]} densityOnly /></div>} />
    <div className="well-probability"><span>P({fmt(left / NM)} ≤ x ≤ {fmt(right / NM)} nm)</span><strong>{fmt(probability * 100)} %</strong></div>
  </div>
}

function MixtureControls({ values, onChange, first, second, mixing }: Props & {
  first: number; second: number; mixing: boolean
}) {
  return <div className="well-mixture">
    <div className="perspective-mode" role="group" aria-label="Tipo de estado cuántico">
      <button type="button" aria-pressed={!mixing} onClick={() => onChange({ mix: 0 })}>Estacionario</button>
      <button type="button" aria-pressed={mixing} onClick={() => onChange({ mix: 1 })}>Superposición</button>
    </div>
    {mixing && <div className="well-mix-parameters">
      <label className="well-select">
        Segundo nivel
        <select value={second} onChange={event => onChange({ secondLevel: Number(event.target.value) })}>
          {Array.from({ length: MAX_LEVEL }, (_, index) => index + 1).filter(n => n !== first)
            .map(n => <option key={n} value={n}>n = {n}</option>)}
        </select>
      </label>
      <ParameterControl parameter={{ id: 'weight', label: 'Peso del segundo nivel', min: 0, max: 100, step: 1, initial: 50, unit: '%' }}
        value={values.weight ?? 50} onChange={weight => onChange({ weight })} />
      <ParameterControl parameter={{ id: 'relativePhase', label: 'Fase relativa inicial', min: 0, max: 360, step: 1, initial: 0, unit: '°' }}
        value={values.relativePhase ?? 0} onChange={relativePhase => onChange({ relativePhase })} />
    </div>}
  </div>
}

export function ExplorationView({ values, onChange }: Props) {
  const { n, length, mass, mix, secondLevel, weight, relativePhase } = values
  const state = useMemo(() => stateFrom({ n, length, mass }), [n, length, mass])
  const lab = useMemo(() => explorationFrom({ mix, secondLevel, weight, relativePhase }, state), [mix, secondLevel, weight, relativePhase, state])
  const { stationaryLevel } = lab.evolution
  const probeState = stationaryLevel !== null && stationaryLevel !== n
    ? stationaryState(stationaryLevel, state.lengthM, state.massKg) : state
  const nodes = stationaryLevel === null ? [] : probeState.nodes
  const fraction = values.probe ?? 0.25
  const instant = (values.instant ?? 0) / 100
  const x = fraction * state.lengthM
  const atNode = (node: number) => Math.abs(x - node) <= Number.EPSILON * state.lengthM
  const read = lab.evolution.sample(fraction, instant)
  const profile = {
    stationary: stationaryLevel !== null,
    wave: (position: number) => lab.evolution.sample(position / state.lengthM, instant).real / Math.sqrt(length),
    density: (position: number) => lab.evolution.sample(position / state.lengthM, instant).density / length,
  }

  function selectPosition(next: number) {
    const node = nodes.find(node => Math.abs(node / state.lengthM - next) <= 0.0025)
    onChange({ probe: node === undefined ? Math.round(next * 1000) / 1000 : node / state.lengthM })
  }

  return <div className="well-dual-lab well-explorer">
    <MixtureControls values={values} onChange={onChange} first={n} second={lab.secondLevel} mixing={lab.mixing} />
    <WellPerspectives values={values} onChange={onChange} evolution={lab.evolution} quantity={values.surface === 1 ? 'real' : 'density'}
      sceneNote={stationaryLevel === null ? 'Superposición' : 'Estado estacionario'} probe={fraction}
      plateNote={lab.mixing ? `Estados n = ${n}, ${lab.secondLevel}` : 'Niveles y funciones de onda'}
      plate={<>
        <div className="perspective-body"><EnergyPlate state={state} companion={lab.mixing ? lab.secondLevel : undefined} /></div>
        <EnergySelector state={state} companion={lab.mixing ? lab.secondLevel : undefined} onSelect={n => onChange({ n })} />
      </>} />
    <TemporalControls values={values} onChange={onChange} evolution={lab.evolution} />
    <div className="position-probe">
      <ParameterControl parameter={{ id: 'probe', label: 'Posición de lectura x', min: 0,
        max: length, step: 'any', initial: 0, unit: 'nm' }}
        value={Number((x / NM).toPrecision(5))} onChange={nm => onChange({ probe: nm / length })} />
      <dl className="probe-values">
        <div data-tone="wave"><dt>Parte real Re Ψ</dt><dd>{fmt(clean(read.real / Math.sqrt(length)))} nm⁻¹⁄²</dd></div>
        <div data-tone="density"><dt>Densidad |Ψ|²</dt><dd>{fmt(clean(read.density / length))} nm⁻¹</dd></div>
      </dl>
      {nodes.length > 0 && <div className="node-selector" role="group" aria-label="Saltar a un nodo interior">
        <span>Nodos interiores</span>
        {nodes.map((node, index) => <button key={index} type="button" aria-pressed={atNode(node)}
          aria-label={`Nodo ${index + 1}, x = ${fmt(node / NM)} nm`}
          onClick={() => onChange({ probe: node / state.lengthM })}>{fmt(node / NM)} nm</button>)}
      </div>}
    </div>
    <div className="well-curves">
      <StatePlots state={probeState} profile={profile} cursor={{ x, onSelect: selectPosition }} />
    </div>
  </div>
}
