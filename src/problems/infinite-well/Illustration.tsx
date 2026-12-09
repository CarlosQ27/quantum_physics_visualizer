import { useId } from 'react'
import { trialWave } from './model'
import { fmt } from './parameters'

type Variant = 'preview' | 'confinement' | 'potential'
const left = 62, right = 338, baseline = 120

export function Illustration() {
  return <WellDiagram variant="preview" />
}

export function WellDiagram({ variant, length = 1 }: { variant: Variant; length?: number }) {
  const hatch = useId()
  const measured = variant !== 'preview'
  const potential = variant === 'potential'
  const wave = Array.from({ length: 97 }, (_, index) => {
    const fraction = index / 96
    const x = left + (right - left) * fraction
    const y = baseline - 54 * trialWave(fraction, 1, 1, 1, 0)
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`
  }).join(' ')

  return <svg className="well-scene" viewBox="0 0 400 174" role="img"
    aria-label={measured
      ? `${potential ? 'Potencial por regiones' : 'Región de confinamiento'}. Paredes en 0 y ${fmt(length)} nm.`
      : 'Esquema del primer modo entre las paredes de la caja. Se muestra la amplitud relativa.'}>
    <defs><pattern id={hatch} width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <path className="wall-hatch" d="M0 0v8" />
    </pattern></defs>
    <path className="well-exterior" d="M26 30H62v90H26zM338 30h36v90h-36z" />
    <path fill={`url(#${hatch})`} d="M26 30H62v90H26zM338 30h36v90h-36z" />
    {variant === 'confinement' && <rect className="well-interior" x={left} y="30" width={right - left} height="90" />}
    <path className="plot-grid" d="M131 30v90m69-90v90m69-90v90M62 60h276m-276 30h276" />
    <path className="plot-axis" d="M26 120h348" />
    <path className="plot-wall" d="M62 30v90m276-90v90" />
    {potential ? <>
      <text x="26" y="19">V(x) (eV)</text>
      <path className="plot-line" d="M62 35v85h276V35M57 41l5-6 5 6m266 0 5-6 5 6" />
      <text x="43" y="57" textAnchor="middle">∞</text><text x="357" y="57" textAnchor="middle">∞</text>
      <text x="200" y="109" textAnchor="middle">V(x) = 0</text>
    </> : measured ? <>
      <text x="200" y="66" textAnchor="middle">Región accesible</text>
      <path className="plot-measure" d="M72 89h256m-250-4-6 4 6 4m244-8 6 4-6 4" />
      <text x="200" y="108" textAnchor="middle">L = {fmt(length)} nm</text>
    </> : <>
      <path className="wave-area" d={wave + 'H62Z'} />
      <path className="plot-line" d={wave} />
      <text className="wave-label" x="200" y="54" textAnchor="middle">ψ₁ · amplitud relativa</text>
      <circle className="plot-marker" cx={left} cy={baseline} r="3.6" />
      <circle className="plot-marker" cx={right} cy={baseline} r="3.6" />
    </>}
    <text x={left} y="140" textAnchor="middle">0</text>
    <text x={right} y="140" textAnchor="middle">{measured ? 'L = ' + fmt(length) : 'L'}</text>
    <text x="200" y="163" textAnchor="middle">ψ(0) = ψ(L) = 0</text>
    <text x="374" y="163" textAnchor="end">{measured ? 'x (nm)' : 'x'}</text>
  </svg>
}
