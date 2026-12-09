import { Diagram } from '../../components/Diagram'

export function Illustration() {
  return <Diagram palette="rose" label="Representación simbólica de un impulso en el origen mediante una flecha vertical.">
    <path className="diagram-axis" d="M49 119h220m-5-3 5 3-5 3M160 129v-9" />
    <path d="M67 118h188" strokeWidth="2.5" />
    <path d="M160 118V42m-7 11 7-11 7 11" strokeWidth="3" />
    <g className="diagram-label"><text x="151" y="141">0</text><text x="271" y="126">x</text><text x="177" y="50">δ(x)</text></g>
  </Diagram>
}
