import { Activity, ScanLine } from 'lucide-react'
import type { Values } from '../types'
import { Illustration, Pulley } from './Illustration'
import { TRAVEL_LIMIT } from './model'
import { format, stateFrom } from './parameters'

type Sample = ReturnType<typeof stateFrom>
type Props = { values: Values }

function Readings({ items }: { items: readonly (readonly [string, number, string])[] }) {
  return <dl className="atwood-readings">{items.map(([label, value, unit]) => <div key={label}>
    <dt>{label}</dt><dd>{format(value)} {unit}</dd>
  </div>)}</dl>
}

export function SetupView() {
  return <figure className="atwood-figure">
    <figcaption><span className="figure-kind"><ScanLine /> Esquema conceptual</span><strong>Configuración inicial</strong></figcaption>
    <Illustration />
    <p>La línea discontinua marca la altura inicial de los puntos de suspensión de las masas. La flecha indica el sentido positivo de q.</p>
  </figure>
}

function TimeReading({ motion, time }: Sample) {
  return <p>Instante: <strong>{format(time)} s</strong> de {format(motion.duration)} s.
    {' '}{motion.reachesLimit ? 'El intervalo termina en el límite de recorrido de la visualización.' : 'El intervalo termina al cumplirse el tiempo de observación.'}</p>
}

function Simulation({ sample }: { sample: Sample }) {
  const { position } = sample.state
  const direction = position === 0 ? 'Las masas están a la misma altura.'
    : position > 0 ? 'La masa izquierda está más abajo.' : 'La masa derecha está más abajo.'
  return <figure className="atwood-figure">
    <figcaption><span className="figure-kind"><Activity /> Simulación analítica</span><strong>Movimiento de las masas</strong></figcaption>
    <Pulley position={position} label={`${direction} Desplazamiento de la masa izquierda: ${format(position)} m en el sentido descendente.`} />
    <TimeReading {...sample} />
  </figure>
}

function EnergyReadings({ state }: Pick<Sample, 'state'>) {
  return <Readings items={[
    ['Energía cinética T', state.kinetic, 'J'], ['Energía potencial V', state.potential, 'J'],
    ['Energía total H', state.energy, 'J'],
  ]} />
}

export function EnergyView({ values }: Props) {
  const sample = stateFrom(values)
  return <><Simulation sample={sample} /><EnergyReadings state={sample.state} /></>
}

export function MotionView({ values }: Props) {
  const sample = stateFrom(values)
  const { position, velocity, momentum } = sample.state
  return <><Simulation sample={sample} /><Readings items={[
    ['Posición q', position, 'm'], ['Velocidad q̇', velocity, 'm/s'], ['Momento p', momentum, 'kg·m/s'],
  ]} /></>
}

export function PhaseView({ values }: Props) {
  const sample = stateFrom(values)
  const { motion, state } = sample
  const end = motion.at(motion.duration)
  const maxMomentum = Math.max(1, Math.ceil(Math.abs(end.momentum)))
  const x = (position: number) => 210 + 140 * position / TRAVEL_LIMIT
  const y = (momentum: number) => 96 - 62 * momentum / maxMomentum
  const equilibrium = motion.acceleration === 0

  return <>
    <figure className="atwood-figure">
      <figcaption><span className="figure-kind"><Activity /> Gráfica calculada</span><strong>Trayectoria en el espacio de fases</strong></figcaption>
      <svg viewBox="0 0 380 195" role="img" aria-label={`Trayectoria de p en función de q. Punto seleccionado: q = ${format(state.position)} m, p = ${format(state.momentum)} kg·m/s.`}>
        <text x="12" y="19">p (kg·m/s)</text>
        {[-maxMomentum, 0, maxMomentum].map(p => <g key={p}>
          <path className={p === 0 ? 'plot-axis' : 'plot-grid'} d={`M70 ${y(p)}H350`} />
          <text x="62" y={y(p) + 5} textAnchor="end">{format(p)}</text>
        </g>)}
        {[-TRAVEL_LIMIT, 0, TRAVEL_LIMIT].map(q => <g key={q}>
          <path className={q === 0 ? 'plot-axis' : 'plot-grid'} d={`M${x(q)} 34V158`} />
          <text x={x(q)} y="176" textAnchor="middle">{format(q)}</text>
        </g>)}
        <text x="350" y="190" textAnchor="end">q (m)</text>
        {/* El punto de control reproduce q cuadrático y p lineal en el tiempo. */}
        {!equilibrium && <path className="plot-line" d={`M${x(0)} ${y(0)} Q${x(0)} ${y(end.momentum / 2)} ${x(end.position)} ${y(end.momentum)}`} />}
        <circle className="plot-marker" cx={x(state.position)} cy={y(state.momentum)} r="5" />
      </svg>
      <p>{equilibrium ? 'Las masas iguales permanecen en reposo. Toda la trayectoria se reduce al origen.'
        : 'La curva parte del origen. El círculo marca el estado en el instante seleccionado.'}</p>
      <TimeReading {...sample} />
    </figure>
    <EnergyReadings state={state} />
  </>
}
