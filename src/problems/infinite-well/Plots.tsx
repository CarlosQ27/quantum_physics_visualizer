import type { ReactNode } from 'react'
import { Activity, ScanLine } from 'lucide-react'
import { energyJ, JOULES_PER_EV, NM, type stationaryState } from './model'
import { fmt, MAX_LEVEL } from './parameters'

type State = ReturnType<typeof stationaryState>
const x0 = 56, x1 = 377, y0 = 33, y1 = 151
const xAt = (fraction: number) => x0 + fraction * (x1 - x0)

function Figure({ title, caption, conceptual, children }: {
  title: string; caption: string; conceptual?: boolean; children: ReactNode
}) {
  const Icon = conceptual ? ScanLine : Activity
  return <figure className="well-figure">
    <figcaption><span className="figure-kind"><Icon aria-hidden="true" />{conceptual ? 'Esquema conceptual' : 'Gráfica calculada'}</span>
      <strong>{title}</strong></figcaption>
    {children}
    <p>{caption}</p>
  </figure>
}

export function ConfinementPlot({ length, potential = false }: { length: number; potential?: boolean }) {
  const title = potential ? 'Potencial por regiones' : 'Región de confinamiento'
  const caption = potential
    ? 'Las flechas representan barreras infinitas. El segmento horizontal fija el cero de energía dentro de la caja.'
    : 'Las paredes delimitan las posiciones accesibles. La distancia entre ellas es la longitud L.'
  return <Figure title={title} caption={caption} conceptual>
    <svg role="img" aria-label={title + '. Paredes en 0 y ' + fmt(length) + ' nm; región interior entre ellas.'} viewBox="0 0 400 171">
      <rect x="20" y="26" width="65" height="96" className="well-exterior" />
      <rect x="315" y="26" width="65" height="96" className="well-exterior" />
      <rect x="85" y="26" width="230" height="96" className="well-interior" />
      <path d="M24 121H383" className="plot-axis" />
      {potential ? <>
        <text x="19" y="19">V(x) (eV)</text>
        <path className="plot-line" d="M85 36V121H315V36M80 42l5-7 5 7m220 0 5-7 5 7" />
        <text x="51" y="65" textAnchor="middle">∞</text><text x="349" y="65" textAnchor="middle">∞</text>
        <text x="200" y="110" textAnchor="middle">V(x) = 0</text>
      </> : <>
        <path className="plot-line" d="M85 27v94m230-94v94" />
        <text x="200" y="61" textAnchor="middle">Interior accesible</text>
        <path className="plot-measure" d="M91 83H309M97 79l-7 4 7 4m206-8 7 4-7 4" />
        <text x="200" y="105" textAnchor="middle">L = {fmt(length)} nm</text>
      </>}
      <text x="85" y="143" textAnchor="middle">0</text><text x="315" y="143" textAnchor="middle">L = {fmt(length)}</text>
      <text x="384" y="163" textAnchor="end">x (nm)</text>
    </svg>
  </Figure>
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
}

export function CurvePlot({ title, caption, axis, lengthM, peak, curve, secondary, positive, shade, markers, density }: CurveProps) {
  const minimum = positive ? 0 : -peak
  const yAt = (v: number) => y1 - (v - minimum) / (peak - minimum) * (y1 - y0)
  function line(fn: Curve, left: number, right: number) {
    return Array.from({ length: 241 }, (_, i) => {
      const x = left + (right - left) * i / 240
      return (i === 0 ? 'M' : 'L') + xAt(x / lengthM).toFixed(2) + ' ' + yAt(fn(x)).toFixed(2)
    }).join(' ')
  }
  const ticks = positive ? [0, peak / 2, peak] : [minimum, 0, peak]
  return <Figure title={title} caption={caption}>
    <svg viewBox="0 0 400 195" role="img" aria-label={title + '. ' + axis + ' frente a la posición de 0 a ' + fmt(lengthM / NM) + ' nm. ' + caption}>
      <text x="8" y="18">{axis}</text>
      {ticks.map(tick => <g key={tick}><path className="plot-grid" d={'M' + x0 + ' ' + yAt(tick) + 'H' + x1} />
        <text x={x0 - 6} y={yAt(tick) + 4} textAnchor="end">{fmt(tick)}</text></g>)}
      {[0, 0.5, 1].map(f => <g key={f}><path className="plot-grid" d={'M' + xAt(f) + ' ' + y0 + 'V' + y1} />
        <text x={xAt(f)} y="169" textAnchor="middle">{fmt(f * lengthM / NM)}</text></g>)}
      <path className="plot-axis" d={'M' + x0 + ' ' + y0 + 'V' + y1 + 'M' + x0 + ' ' + yAt(0) + 'H' + x1} />
      {shade && <path className="plot-area" d={line(curve, ...shade) + ' L' + xAt(shade[1] / lengthM) + ' ' + yAt(0) + ' H' + xAt(shade[0] / lengthM) + ' Z'} />}
      {secondary && <path className="plot-secondary" d={line(secondary, 0, lengthM)} />}
      <path className={'plot-line' + (density ? ' density-line' : '')} d={line(curve, 0, lengthM)} />
      {markers?.map(x => <circle className="plot-marker" key={x} cx={xAt(x / lengthM)} cy={yAt(curve(x))} r="4.2" />)}
      <text x={x1} y="189" textAnchor="end">x (nm)</text>
    </svg>
  </Figure>
}

export function StatePlots({ state, interval }: { state: State; interval?: readonly [number, number] }) {
  return <>
    <CurvePlot title="Función de onda" caption={state.nodes.length === 0
      ? 'El estado fundamental carece de nodos interiores.'
      : 'Los círculos marcan los nodos interiores (' + state.nodes.length + '). La amplitud cambia de signo al cruzar cada nodo.'}
      axis="ψₙ (nm⁻¹⁄²)" lengthM={state.lengthM} peak={state.amplitude * Math.sqrt(NM)}
      curve={x => state.wave(x) * Math.sqrt(NM)} markers={state.nodes} />
    <CurvePlot title="Densidad de probabilidad" caption={interval
      ? 'El área sombreada es la probabilidad de medir una posición en el intervalo elegido.'
      : 'La densidad es positiva o cero. El área bajo la curva completa vale uno.'}
      axis="|ψₙ|² (nm⁻¹)" lengthM={state.lengthM} peak={state.amplitude ** 2 * NM} positive density
      curve={x => state.density(x) * NM} shade={interval ?? [0, state.lengthM]} />
  </>
}

export function EnergyPlot({ state }: { state: State }) {
  const levels = Array.from({ length: MAX_LEVEL }, (_, i) => energyJ(i + 1, state.lengthM, state.massKg) / JOULES_PER_EV)
  const largest = levels[levels.length - 1]
  const power = 10 ** Math.floor(Math.log10(largest))
  const top = Math.ceil(largest / power * 2) * power / 2
  const yAt = (ev: number) => y1 - (ev / top) * (y1 - y0)
  const caption = 'Cada trazo es una energía permitida. El punto marca el nivel seleccionado (n = ' + state.n + ', E = ' + fmt(state.energy / JOULES_PER_EV) + ' eV). La escala vertical se ajusta al cambiar L o m.'
  return <Figure title="Niveles de energía" caption={caption}>
    <svg viewBox="0 0 400 195" role="img" aria-label={'Primeros seis niveles de energía. ' + caption}>
      <text x="8" y="18">E (eV)</text>
      {[0, top / 2, top].map(ev => <g key={ev}><path className="plot-grid" d={'M' + x0 + ' ' + yAt(ev) + 'H' + x1} />
        <text x={x0 - 7} y={yAt(ev) + 4} textAnchor="end">{fmt(ev)}</text></g>)}
      <path className="plot-axis" d={'M' + x0 + ' ' + y0 + 'V' + y1 + 'H' + x1} />
      {levels.map((energy, i) => {
        const x = xAt((i + 0.5) / levels.length)
        return <g key={i} className={state.n === i + 1 ? 'energy-selected' : 'energy-level'}>
          <path d={'M' + (x - 17) + ' ' + yAt(energy) + 'h34'} />
          {state.n === i + 1 && <circle cx={x} cy={yAt(energy)} r="4" />}
          <text x={x} y="170" textAnchor="middle">{i + 1}</text>
        </g>
      })}
      <text x={x1} y="189" textAnchor="end">Número cuántico n</text>
    </svg>
  </Figure>
}
