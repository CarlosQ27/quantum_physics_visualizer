import { scaleLinear } from 'd3-scale'
import { line } from 'd3-shape'
import { energyJ, JOULES_PER_EV, trialWave, type stationaryState } from './model'
import { fmt, MAX_LEVEL } from './parameters'

type State = ReturnType<typeof stationaryState>
const fractions = Array.from({ length: 121 }, (_, index) => index / 120)
const subscripts = '₀₁₂₃₄₅₆₇₈₉'

const energiesOf = (state: State) => Array.from({ length: MAX_LEVEL }, (_, i) =>
  energyJ(i + 1, state.lengthM, state.massKg) / JOULES_PER_EV)

export function EnergyPlate({ state, companion }: { state: State; companion?: number }) {
  const levels = energiesOf(state)
  const start = Math.max(1, Math.min(MAX_LEVEL - 2, state.n - 1))
  const defaults = [start, start + 1, start + 2]
  const shown = !companion || defaults.includes(companion) ? defaults
    : [state.n, companion, defaults.find(n => n !== state.n)!].sort((a, b) => a - b)
  const left = 104, right = 398, top = 25, bottom = 337
  const x = scaleLinear([0, 1], [left, right])
  const y = scaleLinear([levels[shown[0] - 1], levels[shown[2] - 1]], [285, 80])
  const levelGap = (index: number) => Math.abs(y(levels[shown[index] - 1]) - y(levels[shown[index + 1] - 1]))
  const amplitude = Math.min(23, 0.43 * Math.min(levelGap(0), levelGap(1)))
  const selected = `n = ${state.n}, E = ${fmt(state.energy / JOULES_PER_EV)} eV`
  return <svg className="well-level-plate" viewBox="0 0 480 377" role="img"
    aria-label={`Primeros seis niveles disponibles. Lámina de los niveles ${shown.join(', ')}. Nivel seleccionado: ${selected}. Las ondas están desplazadas a la altura de su energía.`}>
    <path className="well-barrier" d={`M${left - 20} ${top}H${left}V${bottom}H${left - 20}zM${right} ${top}h20V${bottom}H${right}z`} />
    <path className="well-edge" d={`M${left} ${top}V${bottom}H${right}V${top}`} />
    <path className="well-plate-arrow" d={`M58 ${bottom - 10}V49m-5 7 5-7 5 7`} />
    <text x="58" y="36" textAnchor="middle">E</text>
    {shown.map((n, index) => {
      const energy = levels[n - 1]
      const base = y(energy)
      const trace = line<number>().x(x).y(u => base - amplitude * trialWave(u, 1, n, 1, 0))
      return <g key={n} data-level={n} className={n === state.n ? 'well-level-selected' : undefined}>
        <title>{`Nivel ${n}, ${fmt(energy)} eV`}</title>
        <path className="well-level-guide" d={`M${left} ${base}H${right}`} />
        <path className={`well-level-wave well-level-tone-${index}`} d={trace(fractions) ?? undefined} />
        <text className={`well-level-name well-level-tone-${index}`} x={right + 11} y={base} dy=".34em">E{subscripts[n]}</text>
        {(n === state.n || n === companion) && <path className={n === state.n ? 'well-level-notch' : 'well-level-notch companion'}
          d={`M${right + 40} ${base}h10`} />}
      </g>
    })}
    <text x={left} y="365" textAnchor="middle">0</text>
    <text x={(left + right) / 2} y="365" textAnchor="middle">x</text>
    <text x={right} y="365" textAnchor="middle">L</text>
  </svg>
}

export function EnergySelector({ state, onSelect, companion }: {
  state: State; onSelect: (level: number) => void; companion?: number
}) {
  const levels = energiesOf(state)
  return <div className="well-level-tools">
    <div className="energy-selector" role="group" aria-label="Elegir nivel de energía">
      {levels.map((energy, index) => <button key={index} type="button" aria-pressed={state.n === index + 1}
        data-companion={companion === index + 1 || undefined} aria-label={`Nivel ${index + 1}, ${fmt(energy)} eV`}
        onClick={() => onSelect(index + 1)}>{index + 1}</button>)}
    </div>
  </div>
}
