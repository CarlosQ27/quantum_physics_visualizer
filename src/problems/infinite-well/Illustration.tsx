import { Diagram } from '../../components/Diagram'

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
