import type { Problem } from '../types'
import { Illustration } from './Illustration'

export const delta = {
  id: 'delta-de-dirac',
  title: 'Función delta de Dirac',
  shortTitle: 'Delta de Dirac',
  discipline: 'mathematics',
  priority: false,
  status: 'pending',
  description: 'Representación de una contribución puntual mediante la distribución delta de Dirac.',
  statement: '¿Cómo se caracteriza una contribución localizada en un punto mediante la acción de la distribución delta de Dirac sobre una función de prueba?',
  Illustration,
} satisfies Problem
