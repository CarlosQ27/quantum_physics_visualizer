import type { ReadyProblem } from '../types'
import { Illustration } from './Illustration'
import * as lesson from './Development'
import * as view from './Visualizations'
import { parameters } from './parameters'

export const box = {
  id: 'caja-infinita',
  title: 'Partícula en una caja de potencial infinito',
  shortTitle: 'Partícula en una caja',
  discipline: 'quantum',
  priority: true,
  status: 'ready',
  description: 'Confinamiento cuántico y niveles de energía en un pozo unidimensional.',
  statement: 'Una partícula de masa m está confinada en una caja unidimensional de longitud L, con paredes de potencial infinito en x = 0 y x = L. ¿Qué estados estacionarios, funciones de onda normalizadas y niveles de energía permite la ecuación de Schrödinger independiente del tiempo?',
  Illustration,
  illustrationPlacement: 'catalog',
  parameters,
  steps: [
    { id: 'planteamiento', title: 'Planteamiento', parameterIds: ['length'], Development: lesson.Setup, Visualization: view.SetupView },
    { id: 'potencial', title: 'Potencial por regiones', parameterIds: [], Development: lesson.Potential, Visualization: view.PotentialView },
    { id: 'schrodinger', title: 'Ecuación de Schrödinger', parameterIds: [], Development: lesson.Schrodinger, Visualization: view.CurvatureView },
    { id: 'solucion-general', title: 'Solución general', parameterIds: ['a', 'b'], Development: lesson.GeneralSolution, Visualization: view.GeneralView },
    { id: 'frontera-izquierda', title: 'Primera frontera', parameterIds: ['b'], Development: lesson.FirstBoundary, Visualization: view.FirstBoundaryView },
    { id: 'frontera-derecha', title: 'Segunda frontera', parameterIds: [], Development: lesson.SecondBoundary, Visualization: view.SecondBoundaryView },
    { id: 'energia', layout: 'comparison', title: 'Cuantización de la energía', parameterIds: ['n', 'length', 'mass'], Development: lesson.Energy, Visualization: view.EnergyView },
    { id: 'normalizacion', title: 'Normalización', parameterIds: ['n', 'scale'], Development: lesson.Normalization, Visualization: view.NormalizationView },
    { id: 'interpretacion', layout: 'comparison', title: 'Interpretación física', parameterIds: ['n'], Development: lesson.Interpretation, Visualization: view.InterpretationView },
    { id: 'exploracion', layout: 'comparison', title: 'Exploración del resultado', parameterIds: ['n', 'length', 'mass'], Development: lesson.Exploration, Visualization: view.ExplorationView },
  ],
} satisfies ReadyProblem
