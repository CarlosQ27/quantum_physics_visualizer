import { WellDiagram } from './Illustration'
import { plotFraction, ScientificFigure } from '../../components/ScientificFigure'
import { energyJ, JOULES_PER_EV, NM, type stationaryState } from './model'
import { fmt, MAX_LEVEL } from './parameters'

type State = ReturnType<typeof stationaryState>
const x0 = 56, x1 = 377, y0 = 33
const xAt = (fraction: number) => x0 + fraction * (x1 - x0)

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
  const yAt = (v: number) => y1 - (v - minimum) / (peak - minimum) * (y1 - top)
  function line(fn: Curve, left: number, right: number) {
    return Array.from({ length: 241 }, (_, i) => {
      const x = left + (right - left) * i / 240
      return (i === 0 ? 'M' : 'L') + xAt(x / lengthM).toFixed(2) + ' ' + yAt(fn(x)).toFixed(2)
    }).join(' ')
  }
  const ticks = positive ? [0, peak / 2, peak] : [minimum, 0, peak]
  const cursorX = cursor ? xAt(cursor.x / lengthM) : 0
  const cursorY = cursor ? yAt(curve(cursor.x)) : 0
  return <svg className={density ? "density-plot" : undefined} viewBox={`0 0 400 ${y1 + 37}`} role="img" aria-label={title + '. ' + axis + ' frente a la posición de 0 a ' + fmt(lengthM / NM) + ' nm. ' + caption}>
      <text x="8" y="18">{axis}</text>
      {ticks.map(tick => <g key={tick}><path className="plot-grid" d={'M' + x0 + ' ' + yAt(tick) + 'H' + x1} />
        <text x={x0 - 6} y={yAt(tick) + 4} textAnchor="end">{fmt(tick)}</text></g>)}
      {[0, 0.5, 1].map(f => <g key={f}><path className="plot-grid" d={'M' + xAt(f) + ' ' + top + 'V' + y1} />
        <text x={xAt(f)} y={y1 + 18} textAnchor="middle">{fmt(f * lengthM / NM)}</text></g>)}
      <path className="plot-axis" d={'M' + x0 + ' ' + top + 'V' + y1 + 'M' + x0 + ' ' + yAt(0) + 'H' + x1} />
      <path className="plot-wall" d={`M${x0} ${top}V${y1}M${x1} ${top}V${y1}`} />
      <g key={revision} className={revision ? 'plot-revision' : undefined}>
        {shade && <path className="plot-area" d={line(curve, ...shade) + ' L' + xAt(shade[1] / lengthM) + ' ' + yAt(0) + ' H' + xAt(shade[0] / lengthM) + ' Z'} />}
        {secondary && <path className="plot-secondary" d={line(secondary, 0, lengthM)} />}
        <path className={allowed === false ? 'plot-line plot-rejected' : 'plot-line'} d={line(curve, 0, lengthM)} />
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

export function StatePlots({ state, interval, cursor }: {
  state: State; interval?: readonly [number, number]; cursor?: CurveProps['cursor']
}) {
  const revision = cursor ? `${state.n}-${state.lengthM}` : undefined
  const waveNote = state.nodes.length === 0 ? 'El estado fundamental carece de nodos interiores.'
    : `La amplitud cambia de signo en cada uno de sus ${state.nodes.length} nodos interiores.`
  const densityNote = interval ? 'El área sombreada mide la probabilidad en el intervalo elegido.'
    : 'El área bajo la densidad es uno.'
  return <ScientificFigure title="Función de onda y densidad" caption={waveNote + ' ' + densityNote}>
    <div className="position-curves">
      <CurveChart title="Función de onda" caption={waveNote} compact
        axis="Función de onda · ψₙ (nm⁻¹⁄²)" lengthM={state.lengthM} peak={state.amplitude * Math.sqrt(NM)}
        curve={x => state.wave(x) * Math.sqrt(NM)} markers={state.nodes} cursor={cursor} revision={revision} />
      <CurveChart title="Densidad de probabilidad" caption={densityNote} compact
        axis="Densidad · |ψₙ|² (nm⁻¹)" lengthM={state.lengthM} peak={state.amplitude ** 2 * NM} positive density
        curve={x => state.density(x) * NM} shade={interval ?? [0, state.lengthM]} cursor={cursor} revision={revision} />
    </div>
  </ScientificFigure>
}

export function EnergyPlot({ state, onSelect }: { state: State; onSelect: (level: number) => void }) {
  const levels = Array.from({ length: MAX_LEVEL }, (_, i) => energyJ(i + 1, state.lengthM, state.massKg) / JOULES_PER_EV)
  const largest = levels[levels.length - 1]
  const power = 10 ** Math.floor(Math.log10(largest))
  const top = Math.ceil(largest / power * 2) * power / 2
  const yAt = (ev: number) => 201 - (ev / top) * 168
  const caption = 'Cada trazo es una energía permitida. El punto marca el nivel seleccionado (n = ' + state.n + ', E = ' + fmt(state.energy / JOULES_PER_EV) + ' eV). La escala vertical se ajusta al cambiar L o m.'
  return <ScientificFigure title="Niveles de energía" caption={caption}>
    <svg className="energy-plot" viewBox="0 0 245 230" role="img" aria-label={'Primeros seis niveles de energía. ' + caption}>
      <text x="12" y="20">E (eV)</text>
      {[0, top / 2, top].map(ev => <g key={ev}><path className="plot-grid" d={`M60 ${yAt(ev)}H223`} />
        <text x="54" y={yAt(ev) + 4} textAnchor="end">{fmt(ev)}</text></g>)}
      <path className="plot-axis" d="M60 33V201H223" />
      {levels.map((energy, i) => {
        const x = 72 + i * 27
        return <g key={i} className={state.n === i + 1 ? 'energy-selected' : 'energy-level'}>
          <path d={`M${x - 10} ${yAt(energy)}h20`} />
          {state.n === i + 1 && <circle cx={x} cy={yAt(energy)} r="4" />}
          <text x={x} y="221" textAnchor="middle">{i + 1}</text>
        </g>
      })}
      <text x="229" y="221">n</text>
    </svg>
    <div className="energy-selector" role="group" aria-label="Elegir nivel de energía">
      {levels.map((energy, index) => <button key={index} type="button" aria-pressed={state.n === index + 1}
        aria-label={`Nivel ${index + 1}, ${fmt(energy)} eV`} onClick={() => onSelect(index + 1)}>{index + 1}</button>)}
    </div>
  </ScientificFigure>
}
