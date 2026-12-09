import { Diagram } from '../../components/Diagram'

export function Illustration() {
  return <Diagram palette="blue" label="Esquema de un circuito que aplica un oráculo y después un operador de difusión a un registro.">
    <path d="M57 65h207M57 87h207M57 109h207" strokeWidth="1.6" />
    <rect x="96" y="50" width="44" height="73" rx="4" fill="#d5e6f0" />
    <rect x="179" y="50" width="44" height="73" rx="4" fill="#c6ddea" />
    <g className="diagram-label" textAnchor="middle"><text x="118" y="93">O</text><text x="201" y="93">D</text></g>
    <path d="M95 131v5h129v-5" strokeDasharray="3 4" opacity=".6" />
  </Diagram>
}
