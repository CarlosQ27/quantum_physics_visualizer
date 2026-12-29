import { scaleLinear } from 'd3-scale'
import { line } from 'd3-shape'
import { plotCoordinates, ScientificFigure } from '../../components/ScientificFigure'
import { TRAVEL_LIMIT } from './model'
import { format, type stateFrom } from './parameters'

type Sample = ReturnType<typeof stateFrom>
type Motion = Sample['motion']
type Point = ReturnType<Motion['at']> & { time: number }
type SelectProgress = (progress: number) => void

const frame = { left: 47, right: 390, top: 29, bottom: 143, width: 420, height: 181 }
const progressAt = (fraction: number) => Math.round(100 * Math.max(0, Math.min(1, fraction)))

function trajectory(motion: Motion, until = motion.duration): Point[] {
  return Array.from({ length: 65 }, (_, index) => {
    const time = until * (index / 64)
    return { time, ...motion.at(time) }
  })
}

function PlotAxes({ x, y, horizontal, vertical, timeAxis = false }: {
  x: ReturnType<typeof scaleLinear<number, number>>
  y: ReturnType<typeof scaleLinear<number, number>>
  horizontal: string
  vertical: string
  timeAxis?: boolean
}) {
  return <g aria-hidden="true">
    <text className="atwood-axis-label" x={frame.left} y="18">{vertical}</text>
    {y.ticks(4).map(value => <g key={value}>
      <path className={value === 0 ? 'plot-axis' : 'plot-grid'} d={`M${frame.left} ${y(value)}H${frame.right}`} />
      <text x={frame.left - 7} y={y(value)} dy=".33em" textAnchor="end">{format(value)}</text>
    </g>)}
    {x.ticks(5).map(value => <g key={value}>
      <path className={value === 0 ? 'plot-axis' : 'plot-grid'} d={`M${x(value)} ${frame.top}V${frame.bottom}`} />
      <text x={x(value)} y={frame.bottom + 16} textAnchor="middle">{format(value)}</text>
    </g>)}
    {timeAxis && <path className="plot-axis" d={`M${frame.left} ${frame.bottom}H${frame.right}`} />}
    <text className="atwood-axis-label" x={frame.right} y="175" textAnchor="end">{horizontal}</text>
  </g>
}

export function PhasePlot({ sample, onSelect }: { sample: Sample; onSelect: SelectProgress }) {
  const { motion, state, time } = sample
  const end = motion.at(motion.duration)
  const limit = Math.max(1, Math.abs(end.momentum) * 1.12)
  const x = scaleLinear([-TRAVEL_LIMIT * 1.06, TRAVEL_LIMIT * 1.06], [frame.left, frame.right])
  const y = scaleLinear([-limit, limit], [frame.bottom, frame.top]).nice(4)
  const equilibrium = motion.acceleration === 0
  const trace = line<Point>().x(point => x(point.position)).y(point => y(point.momentum))
  const label = `Trayectoria de p en función de q. Punto seleccionado: q = ${format(state.position)} m, p = ${format(state.momentum)} kg·m/s.`

  return <ScientificFigure title="Espacio de fases" caption={equilibrium
    ? 'Las masas iguales permanecen en reposo. Toda la trayectoria se reduce al origen.'
    : 'Elige un valor de p en la gráfica o ajusta el control de tiempo para recorrer la trayectoria desde el origen.'}>
    <svg className="atwood-plot" viewBox={`0 0 ${frame.width} ${frame.height}`} role="img" aria-label={label}>
      <PlotAxes x={x} y={y} horizontal="q (m)" vertical="p (kg·m/s)" />
      {!equilibrium && <>
        <path className="plot-line phase-path" d={trace(trajectory(motion)) ?? undefined} />
        <path className="plot-line" d={trace(trajectory(motion, time)) ?? undefined} />
        <path className="plot-cursor" d={`M${x(0)} ${y(state.momentum)}H${x(state.position)}V${y(0)}`} />
      </>}
      <path className="cursor-point" d={`M${x(state.position)} ${y(state.momentum) - 5}l5 5-5 5-5-5z`} />
      {!equilibrium && <rect className="plot-hit-area" x={frame.left} y={frame.top}
        width={frame.right - frame.left} height={frame.bottom - frame.top} onPointerDown={event => {
          if (event.button !== 0) return
          const point = plotCoordinates(event)
          if (point) onSelect(progressAt(y.invert(point.y) / end.momentum))
        }} />}
    </svg>
    <div className="chart-legend"><span><i className="legend-diamond" /> Instante seleccionado</span></div>
    <EnergyReadings sample={sample} />
  </ScientificFigure>
}

const energySeries = [
  { key: 'kinetic', style: 'density-line' },
  { key: 'potential', style: 'potential-line' },
  { key: 'energy', style: 'total-line' },
] as const
const positionSeries = [{ key: 'position', style: '' }] as const

export function TimePlot({ sample, energy, onSelect }: { sample: Sample; energy: boolean; onSelect: SelectProgress }) {
  const { motion, time, state } = sample
  const end = motion.at(motion.duration)
  const limit = energy ? Math.max(1, end.kinetic * 1.05) : TRAVEL_LIMIT * 1.08
  const x = scaleLinear([0, motion.duration], [frame.left, frame.right])
  const y = scaleLinear([-limit, limit], [frame.bottom, frame.top])
  if (energy) y.nice(4)
  const series = energy ? energySeries : positionSeries
  const cursor = x(time)
  const points = trajectory(motion)

  return <ScientificFigure title={energy ? 'Energías durante el recorrido' : 'Desplazamiento en el tiempo'}
    caption={energy ? 'T aumenta lo que V disminuye y H permanece en cero. Selecciona un instante en la gráfica.'
      : 'q mide el desplazamiento de la masa izquierda, positivo hacia abajo. Selecciona un instante en la gráfica o con el control.'}>
    <svg className="atwood-plot" viewBox={`0 0 ${frame.width} ${frame.height}`} role="img"
      aria-label={energy ? 'Energía cinética, potencial y total en función del tiempo.'
        : `Posición de la masa izquierda en función del tiempo. Instante seleccionado: ${format(time)} s, q = ${format(state.position)} m.`}>
      <PlotAxes x={x} y={y} horizontal="t (s)" vertical={energy ? 'Energía (J)' : 'q (m)'} timeAxis />
      <path className="plot-cursor" d={`M${cursor} ${frame.top}V${frame.bottom}`} />
      {series.map(({ key, style }) => {
        const trace = line<Point>().x(point => x(point.time)).y(point => y(point[key]))
        return <g key={key} className={style}>
          <path className="plot-line" d={trace(points) ?? undefined} />
          <circle className="series-point" cx={cursor} cy={y(state[key])} r="3.5" />
        </g>
      })}
      <rect className="plot-hit-area" x={frame.left} y={frame.top} width={frame.right - frame.left}
        height={frame.bottom - frame.top} onPointerDown={event => {
          if (event.button !== 0) return
          const point = plotCoordinates(event)
          if (point) onSelect(progressAt(x.invert(point.x) / motion.duration))
        }} />
    </svg>
    {energy && <EnergyReadings sample={sample} />}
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
  return <div className="energy-readings" role="group" aria-label="Balance de energía">
    <dl>{items.map(([label, value, tone]) => {
      const width = peak === 0 ? 0 : Math.min(50, 50 * Math.abs(value) / peak)
      return <div key={tone} data-tone={tone}><dt>{label}</dt>
        <div className="energy-track" aria-hidden="true"><span style={{ left: (value < 0 ? 50 - width : 50) + '%', width: width + '%' }} /></div>
        <dd>{format(value)} J</dd>
      </div>
    })}</dl>
    <p>{peak === 0 ? 'Las tres energías permanecen en cero.' : `Escala ±${format(peak)} J · centro en 0 J.`}</p>
  </div>
}
