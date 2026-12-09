import type { Problem } from '../types'
import { Illustration } from './Illustration'

export const box = {
  id: 'caja-infinita',
  title: 'Partícula en una caja de potencial infinito',
  shortTitle: 'Partícula en una caja',
  discipline: 'quantum',
  priority: true,
  status: 'pending',
  description: 'Confinamiento cuántico y niveles de energía en un pozo unidimensional.',
  statement: 'Una partícula se mueve en una dimensión. El potencial es cero dentro de una caja de longitud L e infinito fuera de ella. ¿Qué estados estacionarios y valores de energía son compatibles con esas fronteras?',
  Illustration,
} satisfies Problem
