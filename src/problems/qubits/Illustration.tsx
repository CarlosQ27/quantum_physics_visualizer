import { Diagram } from '../../components/Diagram'

export function Illustration() {
  return <Diagram palette="lilac" label="Esquema de una esfera de Bloch con un vector desde el centro hasta la superficie.">
    <circle cx="160" cy="85" r="52" fill="currentColor" fillOpacity=".045" />
    <path d="M108 85a52 16 0 0 1 104 0" strokeDasharray="3 4" opacity=".6" />
    <path d="M108 85a52 16 0 0 0 104 0" opacity=".85" />
    <ellipse cx="160" cy="85" rx="19" ry="52" transform="rotate(14 160 85)" opacity=".26" strokeDasharray="3 4" />
    <path className="diagram-axis" d="M160 143V17m-3 5 3-5 3 5M102 85h129m-5-3 5 3-5 3M160 85l-45 38m1-5-1 5 6-1" />
    <path d="M160 85l30-42m-8 4 8-4-1 9" strokeWidth="2.6" />
    <circle cx="160" cy="85" r="3" fill="currentColor" stroke="none" />
    <g className="diagram-label"><text x="168" y="23">z</text><text x="232" y="92">y</text><text x="103" y="134">x</text><text x="194" y="43">|ψ⟩</text></g>
  </Diagram>
}
