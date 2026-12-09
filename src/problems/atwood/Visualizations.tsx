import { useEffect, useState } from 'react'
import type { ComponentProps } from 'react'
import { Grid2X2, MoveVertical, Pause, Play, RotateCcw } from 'lucide-react'
import { ParameterControl } from '../../components/ParameterControl'
import { plotCoordinates, plotFraction, ScientificFigure } from '../../components/ScientificFigure'
import type { ResolutionStep } from '../types'
import { Illustration, Pulley } from './Illustration'
import { TRAVEL_LIMIT } from './model'
import { format, parameters, stateFrom } from './parameters'

type Sample = ReturnType<typeof stateFrom>
type Props = ComponentProps<ResolutionStep['Visualization']>
type Mode = 'energy' | 'motion' | 'phase'

export function SetupView() {
  return <ScientificFigure kind="scheme" title="Configuración inicial"
    caption="La línea discontinua marca la altura inicial de los puntos de suspensión. La flecha +q indica el sentido descendente para la masa izquierda.">
    <Illustration />
  </ScientificFigure>
}

function Simulation({ sample, vectors, grid, onChange }: {
  sample: Sample; vectors: boolean; grid: boolean; onChange: Props['onChange']
}) {
  const { position } = sample.state
  const direction = position === 0 ? 'Las masas están a la misma altura.'
    : position > 0 ? 'La masa izquierda está más abajo.' : 'La masa derecha está más abajo.'
  return <ScientificFigure kind="simulation" title="Sistema de polea y masas"
    caption="Las flechas punteadas señalan el sentido de la velocidad. Las longitudes de τ y P son proporcionales a las fuerzas."
    actions={<div className="scene-options" role="group" aria-label="Capas de la simulación">
      <button type="button" aria-label="Vectores de fuerza" aria-pressed={vectors} onClick={() => onChange({ vectors: Number(!vectors) })}>
        <MoveVertical aria-hidden="true" /> Vectores
      </button>
      <button type="button" aria-pressed={grid} onClick={() => onChange({ grid: Number(!grid) })}>
        <Grid2X2 aria-hidden="true" /> Cuadrícula
      </button>
    </div>}>
    <Pulley sample={sample} vectors={vectors} grid={grid} label={`${direction} Desplazamiento de la masa izquierda: ${format(position)} m en el sentido descendente.`} />
    {vectors && <dl className="force-legend">
      <div className="weight-key"><dt>Peso P ↓</dt><dd>m₁ {format(sample.weights[0])} N · m₂ {format(sample.weights[1])} N</dd></div>
      <div className="tension-key"><dt>Tensión τ ↑</dt><dd>{format(sample.tension)} N en cada masa</dd></div>
    </dl>}
  </ScientificFigure>
}

function PhasePlot({ sample, onSelect }: { sample: Sample; onSelect: (progress: number) => void }) {
  const { motion, state } = sample
  const end = motion.at(motion.duration)
  const maxMomentum = Math.max(1, Math.ceil(Math.abs(end.momentum)))
  const x = (position: number) => 210 + 140 * position / TRAVEL_LIMIT
  const y = (momentum: number) => 96 - 62 * momentum / maxMomentum
  const equilibrium = motion.acceleration === 0

  return <ScientificFigure title="Espacio de fases" caption={equilibrium
    ? 'Las masas iguales permanecen en reposo. Toda la trayectoria se reduce al origen.'
    : 'Elige un valor de p en la gráfica o ajusta el control de tiempo para recorrer la trayectoria desde el origen.'}>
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
      {!equilibrium && <>
        <path className="plot-line phase-path" d={`M${x(0)} ${y(0)} Q${x(0)} ${y(end.momentum / 2)} ${x(end.position)} ${y(end.momentum)}`} />
        <path className="plot-line" d={`M${x(0)} ${y(0)} Q${x(0)} ${y(state.momentum / 2)} ${x(state.position)} ${y(state.momentum)}`} />
      </>}
      <path className="cursor-point" d={`M${x(state.position)} ${y(state.momentum) - 5}l5 5-5 5-5-5z`} />
      {!equilibrium && <rect className="plot-hit-area" x="64" y="28" width="292" height="136" onPointerDown={event => {
        if (event.button !== 0) return
        const point = plotCoordinates(event)
        if (!point) return
        const fraction = (point.y - y(0)) / (y(end.momentum) - y(0))
        onSelect(Math.round(Math.min(1, Math.max(0, fraction)) * 100))
      }} />}
    </svg>
    <div className="chart-legend">
      <span><i className="legend-diamond" /> t = {format(sample.time)} s</span>
      <span>q = {format(state.position)} m</span><span>p = {format(state.momentum)} kg·m/s</span>
    </div>
  </ScientificFigure>
}

function TimePlot({ sample, energy, onSelect }: { sample: Sample; energy: boolean; onSelect: (progress: number) => void }) {
  const { motion, time } = sample
  const end = motion.at(motion.duration)
  const limit = energy ? Math.max(1, Math.ceil(end.kinetic)) : TRAVEL_LIMIT
  const x = (t: number) => 56 + 298 * t / motion.duration
  const y = (v: number) => 93 - 61 * v / limit
  const cursor = x(time)
  const series = energy
    ? [{ end: end.kinetic, now: sample.state.kinetic, style: 'density-line' },
      { end: end.potential, now: sample.state.potential, style: 'potential-line' },
      { end: 0, now: sample.state.energy, style: 'total-line' }]
    : [{ end: end.position, now: sample.state.position, style: '' }]
  return <ScientificFigure title={energy ? 'Energías durante el recorrido' : 'Desplazamiento en el tiempo'}
    caption={energy ? 'T crece y V decrece en la misma magnitud. H permanece en cero. Selecciona un instante en la gráfica o con el control.'
      : 'q mide el desplazamiento de la masa izquierda, positivo hacia abajo. Selecciona un instante en la gráfica o con el control.'}>
    <svg viewBox="0 0 380 195" role="img" aria-label={energy ? 'Energía cinética, potencial y total en función del tiempo.' : 'Posición de la masa izquierda en función del tiempo.'}>
      <text x="12" y="19">{energy ? 'Energía (J)' : 'q (m)'}</text>
      {[-limit, 0, limit].map(v => <g key={v}>
        <path className={v === 0 ? 'plot-axis' : 'plot-grid'} d={`M56 ${y(v)}H354`} />
        <text x="50" y={y(v) + 4} textAnchor="end">{format(v)}</text>
      </g>)}
      {[0, motion.duration / 2, motion.duration].map(t => <g key={t}>
        <path className="plot-grid" d={`M${x(t)} 32V154`} />
        <text x={x(t)} y="173" textAnchor="middle">{format(t)}</text>
      </g>)}
      <path className="plot-axis" d="M56 32V154" />
      <path className="plot-cursor" d={`M${cursor} 32V154`} />
      {series.map(series => <g key={series.style} className={series.style}>
        <path className="plot-line" d={`M56 93 Q205 93 354 ${y(series.end)}`} />
        <circle className="series-point" cx={cursor} cy={y(series.now)} r="3.5" />
      </g>)}
      <text x="354" y="190" textAnchor="end">t (s)</text>
      <rect className="plot-hit-area" x="49" y="25" width="312" height="136" onPointerDown={event => {
        if (event.button !== 0) return
        const fraction = plotFraction(event, 56, 354)
        if (fraction !== null) onSelect(Math.round(fraction * 100))
      }} />
    </svg>
    <div className="chart-legend">
      <span><i className="legend-diamond" /> t = {format(time)} s</span>
      {energy ? <>
        <span data-tone="density"><i /> T {format(sample.state.kinetic)} J</span>
        <span data-tone="potential"><i /> V {format(sample.state.potential)} J</span>
        <span data-tone="energy"><i className="legend-dashed" /> H {format(sample.state.energy)} J</span>
      </> : <span data-tone="wave"><i /> q {format(sample.state.position)} m</span>}
    </div>
  </ScientificFigure>
}

function EnergyReadings({ sample }: { sample: Sample }) {
  const { state, motion } = sample
  const peak = motion.at(motion.duration).kinetic
  const items = [
    ['Cinética T', state.kinetic, 'density'],
    ['Potencial V', state.potential, 'potential'],
    ['Total H', state.energy, 'energy'],
  ] as const
  return <div className="energy-readings">
    <h5>Balance de energía</h5>
    <dl>{items.map(([label, value, tone]) => {
      const width = peak === 0 ? 0 : Math.min(50, 50 * Math.abs(value) / peak)
      return <div key={tone} data-tone={tone}><dt>{label}</dt>
        <div className="energy-track" aria-hidden="true"><span style={{ left: (value < 0 ? 50 - width : 50) + '%', width: width + '%' }} /></div>
        <dd>{format(value)} J</dd>
      </div>
    })}</dl>
    <p>{peak === 0 ? 'Las tres energías permanecen en cero.' : `Escala de −${format(peak)} a +${format(peak)} J. La marca central indica 0 J.`}</p>
  </div>
}

function AtwoodLab({ values, onChange, mode }: Props & { mode: Mode }) {
  const [startProgress, setStartProgress] = useState<number | null>(null)
  const sample = stateFrom(values)
  const { duration } = sample.motion
  const { position, velocity, momentum } = sample.state

  useEffect(() => {
    if (startProgress === null) return
    const previous = startProgress
    let frame: number
    let start: number | undefined
    function advance(now: number) {
      start ??= now
      const elapsedSeconds = (now - start) / 1000
      const progress = Math.min(100, previous + 100 * elapsedSeconds / duration)
      onChange({ progress })
      if (progress < 100) frame = requestAnimationFrame(advance)
      else setStartProgress(null)
    }
    frame = requestAnimationFrame(advance)
    return () => cancelAnimationFrame(frame)
  }, [duration, onChange, startProgress])

  function seek(progress: number) {
    setStartProgress(null)
    onChange({ progress })
  }

  function playPause() {
    if (startProgress !== null) {
      setStartProgress(null)
      return
    }
    if (values.progress === 100) onChange({ progress: 0 })
    setStartProgress(values.progress === 100 ? 0 : values.progress)
  }

  return <div className="atwood-lab">
    <div className="timeline">
      <div className="transport">
        <button type="button" className="primary-button" onClick={playPause}>
          {startProgress === null ? <><Play aria-hidden="true" /> Reproducir</> : <><Pause aria-hidden="true" /> Pausar</>}
        </button>
        <button type="button" className="icon-button reset-button" onClick={() => seek(0)} aria-label="Reiniciar" title="Reiniciar"><RotateCcw aria-hidden="true" /></button>
      </div>
      <ParameterControl parameter={parameters[2]} value={Math.round(values.progress)} onChange={seek} />
      <span className="time-code" title={sample.motion.reachesLimit ? 'Límite de recorrido de 1 m' : 'Límite de observación'}>
        {format(sample.time)} / {format(duration)} s
      </span>
    </div>
    <Simulation sample={sample} vectors={values.vectors !== 0} grid={values.grid === 1} onChange={onChange} />
    <dl className="atwood-readings">
      {([
        ['Posición q', position, 'm'], ['Aceleración a', sample.motion.acceleration, 'm/s²'],
        ['Velocidad q̇', velocity, 'm/s'], ['Momento p', momentum, 'kg·m/s'],
      ] as const).map(([label, value, unit]) => <div key={label}><dt>{label}</dt><dd>{format(value)} {unit}</dd></div>)}
    </dl>
    <div className="atwood-instruments">
      {mode === 'phase' ? <PhasePlot sample={sample} onSelect={seek} /> : <TimePlot sample={sample} energy={mode === 'energy'} onSelect={seek} />}
      {mode !== 'motion' && <EnergyReadings sample={sample} />}
    </div>
  </div>
}

export function EnergyView(props: Props) {
  return <AtwoodLab key={`${props.values.mass1}-${props.values.mass2}`} {...props} mode="energy" />
}
export function MotionView(props: Props) {
  return <AtwoodLab key={`${props.values.mass1}-${props.values.mass2}`} {...props} mode="motion" />
}
export function PhaseView(props: Props) {
  return <AtwoodLab key={`${props.values.mass1}-${props.values.mass2}`} {...props} mode="phase" />
}
