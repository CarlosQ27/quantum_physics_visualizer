import { scaleLinear } from 'd3-scale'
import { area, line } from 'd3-shape'
import { WellDiagram } from './Illustration'
import { plotFraction, ScientificFigure } from '../../components/ScientificFigure'
import { NM, type stationaryState } from './model'
import { fmt } from './parameters'

type State = ReturnType<typeof stationaryState>
const x0 = 56, x1 = 377, y0 = 33
const xAt = scaleLinear([0, 1], [x0, x1])

export function ConfinementPlot({ length, potential = false }: { length: number; potential?: boolean }) {
  const title = potential ? 'Potencial por regiones' : 'Región de confinamiento'
  const caption = potential
    ? 'Las flechas representan barreras infinitas. El segmento horizontal fija el cero de energía dentro de la caja.'
    : 'La zona sombreada fuera de las paredes es inaccesible. El ancho del esquema representa L.'
  return <ScientificFigure title={title} caption={caption} kind="scheme">
    <WellDiagram variant={potential ? 'potential' : 'confinement'} length={length} />
  </ScientificFigure>
}

type Curve = (xM: number) => number
interface CurveProps {
  title: string
  caption: string
  axis: string
  lengthM: number
  peak: number
  curve: Curve
  secondary?: Curve
  positive?: boolean
  shade?: readonly [number, number]
  markers?: readonly number[]
  density?: boolean
  compact?: boolean
  allowed?: boolean
  revision?: string
  cursor?: { x: number; onSelect: (fraction: number) => void }
}

export function CurvePlot(props: CurveProps) {
  return <ScientificFigure title={props.title} caption={props.caption}><CurveChart {...props} /></ScientificFigure>
}

function CurveChart({ title, caption, axis, lengthM, peak, curve, secondary, positive, shade, markers, density,
  allowed, revision, cursor, compact }: CurveProps) {
  const top = compact ? 26 : y0
  const y1 = compact ? 96 : 151
  const minimum = positive ? 0 : -peak
  const yAt = scaleLinear([minimum, peak], [y1, top])
  const samples = (left: number, right: number) => Array.from({ length: 241 }, (_, i) => left + (right - left) * (i / 240))
  const position = (x: number) => xAt(x / lengthM)
  const trace = (fn: Curve) => line<number>().x(position).y(x => yAt(fn(x)))(samples(0, lengthM)) ?? undefined
  const shadedArea = shade && area<number>().x(position).y0(yAt(0)).y1(x => yAt(curve(x)))(samples(...shade))
  const ticks = positive ? [0, peak / 2, peak] : [minimum, 0, peak]
  const cursorX = cursor ? xAt(cursor.x / lengthM) : 0
  const cursorY = cursor ? yAt(curve(cursor.x)) : 0
  return <svg className={density ? "well-curve density-plot" : "well-curve"} viewBox={`0 0 400 ${y1 + 37}`} role="img" aria-label={title + '. ' + axis + ' frente a la posición de 0 a ' + fmt(lengthM / NM) + ' nm. ' + caption}>
      <text x="8" y="18">{axis}</text>
      {ticks.map(tick => <g key={tick}><path className="plot-grid" d={'M' + x0 + ' ' + yAt(tick) + 'H' + x1} />
        <text x={x0 - 6} y={yAt(tick) + 4} textAnchor="end">{fmt(tick)}</text></g>)}
      {[0, 0.5, 1].map(f => <g key={f}><path className="plot-grid" d={'M' + xAt(f) + ' ' + top + 'V' + y1} />
        <text x={xAt(f)} y={y1 + 18} textAnchor="middle">{fmt(f * lengthM / NM)}</text></g>)}
      <path className="plot-axis" d={'M' + x0 + ' ' + top + 'V' + y1 + 'M' + x0 + ' ' + yAt(0) + 'H' + x1} />
      <path className="well-barrier" d={`M${x0 - 8} ${top}h8V${y1}h-8zM${x1} ${top}h8V${y1}h-8z`} />
      <path className="well-edge" d={`M${x0} ${top}V${y1}M${x1} ${top}V${y1}`} />
      <g key={revision} className={revision ? 'plot-revision' : undefined}>
        {shadedArea && <path className="plot-area" d={shadedArea} />}
        {secondary && <path className="plot-secondary" d={trace(secondary)} />}
        <path className={allowed === false ? 'plot-line plot-rejected' : 'plot-line'} d={trace(curve)} />
        {markers?.map(x => <circle className="plot-marker" key={x} cx={xAt(x / lengthM)} cy={yAt(curve(x))} r="4.2" />)}
      </g>
      {cursor && <g><path className="plot-cursor" d={`M${cursorX} ${top}V${y1}`} />
        <path className="cursor-point" d={`M${cursorX} ${cursorY - 5}l5 5-5 5-5-5z`} /></g>}
      {cursor && <rect className="plot-hit-area" x={x0 - 7} y={top - 7} width={x1 - x0 + 14} height={y1 - top + 14}
        onPointerDown={event => {
          if (event.button !== 0) return
          const fraction = plotFraction(event, x0, x1)
          if (fraction !== null) cursor.onSelect(fraction)
        }} />}
      <text x={x1} y={y1 + 32} textAnchor="end">x (nm)</text>
  </svg>
}

export function StateCharts({ state, interval, cursor, profile, densityOnly = false }: {
  state: State; interval?: readonly [number, number]; cursor?: CurveProps['cursor']
  profile?: { wave: Curve; density: Curve; stationary: boolean }; densityOnly?: boolean
}) {
  const stationary = profile?.stationary ?? true
  const waveNote = stationary
    ? (state.nodes.length === 0 ? 'El estado fundamental carece de nodos interiores.'
      : `Los ${state.nodes.length} nodos interiores de este autoestado permanecen fijos.`)
    : 'Se muestra la parte real. Un cero de Re Ψ puede tener densidad distinta de cero.'
  const densityNote = interval ? 'El área sombreada mide la probabilidad en el intervalo elegido.'
    : 'El área bajo la densidad es uno.'
  return <div className="position-curves">
    {!densityOnly && <CurveChart title="Función de onda" caption={waveNote} compact
      axis="Re Ψ (nm⁻¹⁄²)" lengthM={state.lengthM} peak={state.amplitude * Math.sqrt(NM) * (stationary ? 1 : Math.SQRT2)}
      curve={profile?.wave ?? (x => state.wave(x) * Math.sqrt(NM))}
      markers={stationary ? state.nodes : undefined} cursor={cursor} />}
    <CurveChart title="Densidad de probabilidad" caption={densityNote} compact={!densityOnly}
      axis="ρ = |Ψ|² (nm⁻¹)" lengthM={state.lengthM} peak={state.amplitude ** 2 * NM * (stationary ? 1 : 2)} positive density
      curve={profile?.density ?? (x => state.density(x) * NM)} shade={interval ?? [0, state.lengthM]} cursor={cursor} />
  </div>
}

export function StatePlots(props: Parameters<typeof StateCharts>[0]) {
  return <ScientificFigure title="Función de onda y densidad"
    caption={props.profile?.stationary === false
      ? 'El corte temporal sincroniza las dos curvas. La parte real puede anularse con densidad distinta de cero.'
      : 'Las curvas comparten la posición. En un nodo del autoestado se anulan la función de onda y la densidad.'}>
    <StateCharts {...props} />
  </ScientificFigure>
}
