import type { Problem } from '../types'
import { Illustration } from './Illustration'

export const qubits = {
  id: 'qubits-y-compuertas',
  title: 'Qubits y compuertas cuánticas',
  shortTitle: 'Qubits y compuertas',
  discipline: 'quantum',
  priority: false,
  status: 'pending',
  description: 'Estados de un qubit y transformaciones sobre la esfera de Bloch.',
  statement: 'Dado el estado puro de un qubit, ¿cómo cambia su representación en la esfera de Bloch al aplicar una compuerta unitaria de un solo qubit?',
  Illustration,
} satisfies Problem
