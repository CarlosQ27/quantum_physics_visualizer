import { Diagram } from '../../components/Diagram'
import { TRAVEL_LIMIT } from './model'

export function Illustration() {
  return <Pulley position={0} label="Dos masas a la misma altura. El sentido positivo de q apunta hacia abajo a la izquierda." />
}

export function Pulley({ position, label }: { position: number; label: string }) {
  const offset = 27 * position / TRAVEL_LIMIT
  const left = 110 + offset
  const right = 110 - offset

  return <Diagram palette="sand" label={label}>
    <path d="M132 17h55m-48-5-5 5m15-5-5 5m15-5-5 5m15-5-5 5m15-5-5 5m15-5-5 5" opacity=".65" />
    <path d="M160 18v14" strokeWidth="2.4" />
    <circle cx="160" cy="54" r="23" fill="#f6e3c5" strokeWidth="2" /><circle cx="160" cy="54" r="17.5" opacity=".45" />
    <circle cx="160" cy="54" r="4.5" fill="currentColor" stroke="none" />
    <path d="M115 110h90" strokeDasharray="4 4" opacity=".6" />
    <path d="M67 90v38m-5-6 5 6 5-6" />
    <path d={`M135 ${left}V54a25 25 0 0 1 50 0V${right}`} strokeWidth="2.2" />
    <rect x="119" y={left} width="32" height="25" rx="3" fill="#ebcba0" strokeWidth="1.8" />
    <rect x="169" y={right} width="32" height="25" rx="3" fill="#e1b580" strokeWidth="1.8" />
    <g className="diagram-label" textAnchor="middle"><text x="67" y="82">+q</text><text x="135" y={left + 18}>m₁</text><text x="185" y={right + 18}>m₂</text></g>
    <text className="diagram-label" x="210" y="115">q = 0</text>
  </Diagram>
}
