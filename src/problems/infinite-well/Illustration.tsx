import { Diagram } from '../../components/Diagram'
import { trialWave } from './model'

export function Illustration() {
  return <Diagram palette="mint" label="Esquema conceptual de una onda entre dos paredes en las posiciones cero y L.">
    <path className="diagram-axis" d="M34 113H289m-5-3 5 3-5 3M77 130V26m-3 6 3-6 3 6" />
    <path d="M72 45h7v69h159V45h7v73H72z" fill="currentColor" opacity=".14" stroke="none" />
    <path d="M79 46v67h159V46" strokeWidth="2.5" />
    <path d="M79 113C106 84 132 58 158.5 58S211 84 238 113" fill="currentColor" fillOpacity=".12" strokeWidth="2.8" />
    <path d="M159 58v55" strokeDasharray="3 5" opacity=".4" />
    <g className="diagram-label"><text x="65" y="137">0</text><text x="235" y="137">L</text><text x="290" y="128">x</text><text x="86" y="39">ψ</text></g>
  </Diagram>
}

export function ModesPreview() {
  const start = 46, span = 372
  const modes = [3, 2, 1].map((n, index) => {
    const baseline = 74 + 85 * index
    const path = Array.from({ length: 97 }, (_, i) => {
      const fraction = i / 96
      const y = baseline - 29 * trialWave(fraction, 1, n, 1, 0)
      return `${i === 0 ? 'M' : 'L'}${(start + span * fraction).toFixed(2)} ${y.toFixed(2)}`
    }).join(' ')
    return { n, baseline, path }
  })
  return <figure className="hero-modes">
    <svg viewBox="0 0 493 291" role="img" aria-label="Tres perfiles estacionarios de una caja infinita. Los estados n igual a uno, dos y tres tienen cero, uno y dos nodos interiores, respectivamente.">
      {[0, .25, .5, .75, 1].map(f => <path key={f} className={f === 0 || f === 1 ? 'hero-wall' : 'hero-grid'} d={`M${start + span * f} 18V266`} />)}
      {modes.map(({ n, baseline, path }) => <g key={n} className={'mode mode-' + n}>
        <path className="hero-grid" d={`M${start} ${baseline}h${span}`} />
        <path className="mode-area" d={`${path}H${start}Z`} />
        <path className="mode-line" d={path} />
        {Array.from({ length: n + 1 }, (_, i) => <circle key={i} cx={start + span * i / n} cy={baseline} r="3.4" />)}
        <text x="435" y={baseline + 5}>n = {n}</text>
      </g>)}
      <text x={start} y="285" textAnchor="middle">0</text>
      <text x={start + span} y="285" textAnchor="middle">1</text>
      <text x={start + span / 2} y="285" textAnchor="middle">Posición relativa x/L</text>
    </svg>
    <figcaption>Modos estacionarios calculados <span>·</span> Amplitud relativa</figcaption>
  </figure>
}
