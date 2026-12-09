import { useId } from 'react'
import { GRAVITY, MAX_MASS, TRAVEL_LIMIT } from './model'
import type { stateFrom } from './parameters'

type Sample = ReturnType<typeof stateFrom>
const center = 260, axle = 77, ropeRadius = 54, rest = 147, massHeight = 34

export function Illustration() {
  return <Pulley label="Esquema conceptual. Dos masas a la misma altura. El sentido positivo de q apunta hacia abajo a la izquierda." />
}

export function Pulley({ label, sample, vectors = false, grid = false }: {
  label: string; sample?: Sample; vectors?: boolean; grid?: boolean
}) {
  const id = useId()
  const offset = 35 * (sample?.state.position ?? 0) / TRAVEL_LIMIT
  const left = rest + offset, right = rest - offset
  const forceLength = (force: number) => 44 * force / (GRAVITY * MAX_MASS)
  const direction = Math.sign(sample?.state.velocity ?? 0)
  const marks = ['weight', 'tension', 'direction'] as const

  return <svg className="pulley-scene" viewBox={sample ? '32 7 456 254' : '0 0 520 264'} role="img" aria-label={label}>
    <defs>
      <pattern id={id + '-grid'} width="20" height="20" patternUnits="userSpaceOnUse">
        <path className="plot-grid" d="M20 0H0V20" />
      </pattern>
      {marks.map(mark => <marker key={mark} id={id + '-' + mark} viewBox="0 0 6 6" markerWidth="4"
        markerHeight="4" refX="5.2" refY="3" orient="auto">
        <path className={'arrow-' + mark} d="M0 0l6 3-6 3z" />
      </marker>)}
    </defs>
    {grid && <rect className="apparatus-grid" width="520" height="264" fill={`url(#${id}-grid)`} />}
    <path className="pulley-reference" d="M42 147H478" />
    <path className="pulley-support" d="M197 13h126v10H197zM245 23v46h30V23m-65-10v10m100-10v10" />
    <circle className="pulley-wheel" cx={center} cy={axle} r="51" />
    <circle className="pulley-rim" cx={center} cy={axle} r="44" />
    <g className="pulley-spokes" transform={`rotate(${-offset * 180 / (Math.PI * ropeRadius)} ${center} ${axle})`}>
      {[0, 90, 180, 270].map(angle => <rect key={angle} x="251" y="45" width="18" height="20" rx="7"
        transform={`rotate(${angle} ${center} ${axle})`} />)}
    </g>
    <circle className="pulley-hub" cx={center} cy={axle} r="10" />
    <circle className="pulley-pin" cx={center} cy={axle} r="3" />
    <path className="pulley-rope" d={`M${center - ropeRadius} ${left}V${axle}a${ropeRadius} ${ropeRadius} 0 0 1 ${2 * ropeRadius} 0V${right}`} />
    <path className="pulley-coordinate" d="M49 158v31" markerEnd={`url(#${id}-direction)`} />
    <text className="pulley-math" x="49" y="142" textAnchor="middle">+q</text>
    {offset !== 0 && <g className="pulley-displacement">
      <path d={`M148 ${rest}v${offset}m-4 0h8m-8 ${-offset}h8`} />
      {Math.abs(offset) >= 9 && <text x="140" y={rest + offset / 2 + 4} textAnchor="end">q</text>}
    </g>}
    {[{ x: center - ropeRadius, y: left, side: -1, label: 'm₁' }, { x: center + ropeRadius, y: right, side: 1, label: 'm₂' }]
      .map(({ x, y, side, label: massLabel }, index) => {
        const massCenter = y + massHeight / 2
        const forceX = x + side * 104
        const weightY = sample ? massCenter + forceLength(sample.weights[index]) : massCenter
        const tensionY = sample ? massCenter - forceLength(sample.tension) : massCenter
        const movement = -side * direction
        return <g key={massLabel}>
          <rect className={'pulley-mass mass-' + index} x={x - 32} y={y} width="64" height={massHeight} rx="6" />
          <text className="pulley-mass-label" x={x} y={massCenter + 5} textAnchor="middle">{massLabel}</text>
          {sample && movement !== 0 && <path className="motion-vector"
            d={`M${x + side * 45} ${massCenter - movement * 7}v${movement * 18}`}
            markerEnd={`url(#${id}-direction)`} />}
          {sample && vectors && <g className="force-vectors">
            <path className="force-guide" d={`M${x + side * 33} ${massCenter}H${forceX - side * 12}`} />
            <path className="tension-vector" d={`M${forceX - side * 12} ${massCenter}V${tensionY}`} markerEnd={`url(#${id}-tension)`} />
            <path className="weight-vector" d={`M${forceX + side * 12} ${massCenter}V${weightY}`} markerEnd={`url(#${id}-weight)`} />
            <text className="arrow-tension" x={forceX - side * 12} y={tensionY - 6} textAnchor="middle">τ</text>
            <text className="arrow-weight" x={forceX + side * 12} y={weightY + 13} textAnchor="middle">P</text>
          </g>}
        </g>
      })}
  </svg>
}
