import { Diagram } from '../../components/Diagram'

export function Illustration() {
  return <Diagram palette="sand" label="Esquema de la máquina de Atwood con dos masas suspendidas de una cuerda que pasa por una polea.">
    <path d="M132 17h55m-48-5-5 5m15-5-5 5m15-5-5 5m15-5-5 5m15-5-5 5m15-5-5 5" opacity=".65" />
    <path d="M160 18v14" strokeWidth="2.4" />
    <circle cx="160" cy="54" r="23" fill="#f6e3c5" strokeWidth="2" /><circle cx="160" cy="54" r="17.5" opacity=".45" />
    <circle cx="160" cy="54" r="4.5" fill="currentColor" stroke="none" />
    <path d="M135 98V54a25 25 0 0 1 50 0v64" strokeWidth="2.2" />
    <rect x="119" y="98" width="32" height="27" rx="3" fill="#ebcba0" strokeWidth="1.8" />
    <rect x="166" y="118" width="38" height="31" rx="3" fill="#e1b580" strokeWidth="1.8" />
    <path d="M122 101h26m21 20h32" stroke="white" opacity=".6" />
    <g className="diagram-label"><text x="85" y="117">m₁</text><text x="212" y="139">m₂</text></g>
  </Diagram>
}
