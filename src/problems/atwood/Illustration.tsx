import { useId } from 'react'
import { Diagram } from '../../components/Diagram'
import { GRAVITY, MAX_MASS, TRAVEL_LIMIT } from './model'
import type { stateFrom } from './parameters'

type Sample = ReturnType<typeof stateFrom>

export function Illustration() {
  return <Pulley label="Dos masas a la misma altura. El sentido positivo de q apunta hacia abajo a la izquierda." />
}

export function Pulley({ label, sample }: { label: string; sample?: Sample }) {
  const id = useId()
  const position = sample?.state.position ?? 0
  const velocity = sample?.state.velocity ?? 0
  const offset = 32 * position / TRAVEL_LIMIT
  const left = 101 + offset
  const right = 101 - offset
  const weights = sample?.weights ?? []
  const forceLength = (force: number) => 25 * force / (GRAVITY * MAX_MASS)
  const gravityMarker = id + '-peso'
  const tensionMarker = id + '-tension'
  const motionMarker = id + '-movimiento'
  const direction = Math.sign(velocity)

  return <Diagram palette="sand" label={label}>
    <defs>
      <marker id={gravityMarker} viewBox="0 0 6 6" markerWidth="5" markerHeight="5" refX="5" refY="3" orient="auto">
        <path className="force-weight" d="M0 0l6 3-6 3Z" />
      </marker>
      <marker id={tensionMarker} viewBox="0 0 6 6" markerWidth="5" markerHeight="5" refX="5" refY="3" orient="auto">
        <path className="force-tension" d="M0 0l6 3-6 3Z" />
      </marker>
      <marker id={motionMarker} viewBox="0 0 6 6" markerWidth="5" markerHeight="5" refX="5" refY="3" orient="auto">
        <path className="motion-arrow" d="M0 0l6 3-6 3Z" />
      </marker>
    </defs>
    <path className="pulley-support" d="M123 13h74m-61-7-8 7m23-7-8 7m23-7-8 7m23-7-8 7m23-7-8 7M160 13v34" />
    <circle className="pulley-wheel" cx="160" cy="48" r="26" />
    <g className="pulley-spokes" transform={`rotate(${-offset * 180 / (Math.PI * 28)} 160 48)`}>
      <circle cx="160" cy="48" r="19" />
      <path d="M160 29v38m-19-19h38m-32.5-13.5 27 27m0-27-27 27" />
    </g>
    <circle className="pulley-hub" cx="160" cy="48" r="5" />
    <path className="pulley-reference" d="M66 101h188" />
    <path className="pulley-rope" d={`M132 ${left}V48a28 28 0 0 1 56 0V${right}`} />
    <path className="pulley-coordinate" d="M34 84v34m-4-5 4 5 4-5" />
    <text className="pulley-math" x="34" y="76" textAnchor="middle">+q</text>
    {position !== 0 && <g className="pulley-displacement">
      <path d={`M61 101v${offset}m-4 0h8m-8 ${-offset}h8`} />
      <text x="55" y={101 + offset / 2 + (offset < 0 ? -4 : 10)} textAnchor="end">q</text>
    </g>}
    {[[132, left], [188, right]].map(([x, y], index) => {
      const outside = index === 0 ? -1 : 1
      const weight = weights[index]
      const forceX = x + outside * 17, tensionX = x - outside * 17
      const motionX = x + outside * 42
      return <g key={index}>
        <rect className={'pulley-mass mass-' + index} x={x - 20} y={y - 1} width="40" height="25" rx="3" />
        <text className="pulley-mass-label" x={x} y={y + 15} textAnchor="middle">{index === 0 ? 'm₁' : 'm₂'}</text>
        {sample && <>
          <path className="force-weight force-vector" d={`M${forceX} ${y + 9}v${forceLength(weight)}`} markerEnd={`url(#${gravityMarker})`} />
          <path className="force-tension force-vector" d={`M${tensionX} ${y + 9}v${-forceLength(sample.tension)}`} markerEnd={`url(#${tensionMarker})`} />
          {direction !== 0 && <path className="motion-arrow force-vector" d={`M${motionX} ${y + 10 + outside * direction * 10}v${-outside * direction * 20}`}
            markerEnd={`url(#${motionMarker})`} />}
        </>}
      </g>
    })}
  </Diagram>
}
