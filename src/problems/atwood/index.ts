import type { ReadyProblem } from '../types'
import * as lesson from './Development'
import { Illustration } from './Illustration'
import { parameters } from './parameters'
import * as view from './Visualizations'

export const atwood = {
  id: 'maquina-de-atwood',
  title: 'Máquina de Atwood',
  shortTitle: 'Máquina de Atwood',
  discipline: 'classical',
  priority: true,
  status: 'ready',
  description: 'Descripción hamiltoniana del movimiento de dos masas acopladas mediante una cuerda y una polea ideal.',
  statement: 'Dos masas cuelgan de los extremos de una cuerda ideal, inextensible, que pasa por una polea ideal. ¿Cómo describen la posición y el momento conjugado la evolución del sistema bajo la gravedad?',
  Illustration,
  illustrationPlacement: 'catalog',
  parameters,
  steps: [
    { id: 'modelo', layout: 'comparison', title: 'Modelo y coordenada', parameterIds: ['mass1', 'mass2'], Development: lesson.Setup, Visualization: view.SetupView },
    { id: 'hamiltoniano', layout: 'comparison', title: 'Energía y hamiltoniano', parameterIds: ['mass1', 'mass2'], Development: lesson.Hamiltonian, Visualization: view.EnergyView },
    { id: 'movimiento', layout: 'comparison', title: 'Ecuaciones de Hamilton', parameterIds: ['mass1', 'mass2'], Development: lesson.Motion, Visualization: view.MotionView },
    { id: 'conservacion', layout: 'comparison', title: 'Conservación y espacio de fases', parameterIds: ['mass1', 'mass2'], Development: lesson.Conservation, Visualization: view.PhaseView },
  ],
} satisfies ReadyProblem
