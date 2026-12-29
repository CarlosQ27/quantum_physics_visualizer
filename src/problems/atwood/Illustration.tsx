import { useId } from 'react'
import { apparatusAt, AXLE_HEIGHT, MASSES, ROPE_RADIUS } from './geometry'
import { GRAVITY, MAX_MASS } from './model'
import { format, parameters, stateFrom } from './parameters'

type Sample = ReturnType<typeof stateFrom>

const units = 60
const center = 245
const rest = 191
const axle = rest - AXLE_HEIGHT * units
const radius = ROPE_RADIUS * units
const forceLength = (force: number) => 65 * force / (MAX_MASS * GRAVITY)
const initialSample = stateFrom(Object.fromEntries(parameters.map(parameter => [parameter.id, parameter.initial])))

export function Illustration() {
  return <Pulley sample={initialSample} />
}

export function Pulley({ sample, vectors = false, grid = false }: {
  sample: Sample; vectors?: boolean; grid?: boolean
}) {
  const id = useId()
  const { position } = sample.state
  const { attachments, rotation } = apparatusAt(position)
  const [left, right] = attachments.map(height => rest - height * units)
  const direction = position === 0 ? 'Las masas están a la misma altura.'
    : position > 0 ? 'La masa izquierda está más abajo.' : 'La masa derecha está más abajo.'
  const label = `Lámina científica. ${direction} Desplazamiento descendente de la masa izquierda: ${format(position)} m.`

  return <svg className="pulley-scene" viewBox="0 0 480 372" role="img" aria-label={label}>
    <defs>
      <pattern id={id + '-grid'} width="18" height="18" patternUnits="userSpaceOnUse">
        <path className="plot-grid" d="M18 0H0V18" />
      </pattern>
      {['coordinate', 'weight', 'tension'].map(mark => <marker key={mark} id={id + '-' + mark}
        markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="10" refX="8" refY="5" orient="auto">
        <path className={'arrow-' + mark} d="M2 0.5L8 5 2 9.5" />
      </marker>)}
    </defs>
    {grid && <rect className="apparatus-grid" width="480" height="372" fill={`url(#${id}-grid)`} />}
    <path className="pulley-reference" d={`M114 ${rest}H${center - radius - 11}`} />
    <path className="pulley-support" d={`M148 26H342M${center} 26V${axle - radius}`} />
    <circle className="pulley-wheel" cx={center} cy={axle} r={radius - 1.1} />
    <circle className="pulley-rim" cx={center} cy={axle} r={radius - 6} />
    <g className="pulley-spokes" transform={`rotate(${-rotation * 180 / Math.PI} ${center} ${axle})`}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map(angle =>
        <path key={angle} d={`M${center} ${axle - 12}V${axle - radius + 9}`}
          transform={`rotate(${angle} ${center} ${axle})`} />)}
    </g>
    <circle className="pulley-hub" cx={center} cy={axle} r="7" />
    <circle className="pulley-pin" cx={center} cy={axle} r="2" />
    <path className="pulley-rope" d={`M${center - radius} ${left}V${axle}a${radius} ${radius} 0 0 1 ${2 * radius} 0V${right}`} />
    <path className="pulley-coordinate" d={`M114 ${rest}V${rest + 101}`} />
    <text className="pulley-origin" x="101" y={rest + 4} textAnchor="end">q=0</text>
    <path className="arrow-coordinate" d={`M114 ${rest + 32}v55`} markerEnd={`url(#${id}-coordinate)`} />
    <text className="coordinate-label" x="103" y={rest + 88} textAnchor="end">q</text>
    {MASSES.map(({ x, label: massLabel, width, height }, index) => {
      const cx = center + x * units
      const top = rest - attachments[index] * units
      const bottom = top + height * units
      const tensionTip = top - forceLength(sample.tension)
      const weightTip = bottom + forceLength(sample.weights[index])
      const leftMass = index === 0
      return <g key={massLabel}>
        <rect className="pulley-mass" x={cx - width * units / 2} y={top} width={width * units} height={height * units} />
        <text className="pulley-mass-label" x={cx} y={(top + bottom) / 2} dy=".34em" textAnchor="middle">{massLabel}</text>
        {vectors && <g className="force-vectors">
          <path className="arrow-tension" d={`M${cx} ${top}V${tensionTip}`} markerEnd={`url(#${id}-tension)`} />
          <path className="arrow-weight" d={`M${cx} ${bottom}V${weightTip}`} markerEnd={`url(#${id}-weight)`} />
          <text className="tension-label" x={cx + (leftMass ? -9 : 9)} y={tensionTip - 1} textAnchor={leftMass ? 'end' : 'start'}>τ</text>
          <text className="weight-label" x={cx + (leftMass ? -9 : 9)} y={weightTip + 5} textAnchor={leftMass ? 'end' : 'start'}>{massLabel}g</text>
        </g>}
      </g>
    })}
  </svg>
}
