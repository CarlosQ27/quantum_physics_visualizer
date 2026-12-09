import type { Problem } from '../types'
import { Illustration } from './Illustration'

export const atwood = {
  id: 'maquina-de-atwood',
  title: 'Máquina de Atwood',
  shortTitle: 'Máquina de Atwood',
  discipline: 'classical',
  priority: true,
  status: 'pending',
  description: 'Descripción hamiltoniana del movimiento de dos masas acopladas mediante una cuerda y una polea ideal.',
  statement: 'Dos masas cuelgan de los extremos de una cuerda ideal, inextensible, que pasa por una polea ideal. ¿Cómo describen la posición y el momento conjugado la evolución del sistema bajo la gravedad?',
  Illustration,
} satisfies Problem
