import type { Problem } from '../types'
import { Illustration } from './Illustration'

export const grover = {
  id: 'algoritmo-de-grover',
  title: 'Algoritmo de Grover',
  shortTitle: 'Algoritmo de Grover',
  discipline: 'quantum',
  priority: false,
  status: 'pending',
  description: 'Búsqueda cuántica mediante la amplificación de amplitudes.',
  statement: 'En un conjunto con un único elemento marcado, ¿cómo modifican el oráculo y el operador de difusión la probabilidad de encontrar ese elemento al medir?',
  Illustration,
} satisfies Problem
