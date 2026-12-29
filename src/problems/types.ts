import type { ComponentType } from 'react'

export const disciplineNames = {
  quantum: 'Mecánica cuántica',
  classical: 'Mecánica clásica',
} as const

export type Discipline = keyof typeof disciplineNames
export type Values = Readonly<Record<string, number>>

export interface NumericParameter {
  id: string
  label: string
  unit?: string
  min: number
  max: number
  step: number | 'any'
  initial: number
}

export interface ResolutionStep {
  id: string
  title: string
  layout?: 'comparison'
  parameterIds?: readonly string[]
  Development: ComponentType<{ values: Values }>
  Visualization: ComponentType<{ values: Values; onChange: (changes: Values) => void }>
}

interface ProblemMetadata {
  id: string
  title: string
  shortTitle: string
  discipline: Discipline
  priority: boolean
  description: string
  statement: string
  Illustration: ComponentType
  illustrationPlacement?: 'catalog'
}

export interface ReadyProblem extends ProblemMetadata {
  status: 'ready'
  steps: readonly [ResolutionStep, ...ResolutionStep[]]
  parameters: readonly NumericParameter[]
}

export type Problem = (ProblemMetadata & { status: 'pending' }) | ReadyProblem
