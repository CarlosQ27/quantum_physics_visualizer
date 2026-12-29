import type { NumericParameter, Values } from '../types'
import { ELECTRON_MASS, NM, squaredNorm, stationaryState, timeEvolution, trialWave } from './model'

export const MAX_LEVEL = 6
export const TRIAL_PHASE = 1.5
export const parameters = [
  { id: 'n', label: 'Número cuántico n', min: 1, max: MAX_LEVEL, step: 1, initial: 1 },
  { id: 'length', label: 'Longitud L', unit: 'nm', min: 0.5, max: 3, step: 0.05, initial: 1 },
  { id: 'mass', label: 'Masa m', unit: 'mₑ', min: 0.5, max: 4, step: 0.1, initial: 1 },
  { id: 'a', label: 'Coeficiente A del seno', unit: 'nm⁻¹⁄²', min: -1.5, max: 1.5, step: 0.05, initial: 1 },
  { id: 'b', label: 'Coeficiente B del coseno', unit: 'nm⁻¹⁄²', min: -1.5, max: 1.5, step: 0.05, initial: 0.5 },
  { id: 'phase', label: 'Fase en la pared kL', unit: 'π rad', min: 0, max: MAX_LEVEL, step: 0.01, initial: TRIAL_PHASE },
  { id: 'scale', label: 'Amplitud relativa a la normalizada', min: 0, max: 1.5, step: 0.01, initial: 0.7 },
  { id: 'left', label: 'Inicio del intervalo a', unit: '% de L', min: 0, max: 100, step: 1, initial: 0 },
  { id: 'right', label: 'Fin del intervalo b', unit: '% de L', min: 0, max: 100, step: 1, initial: 50 },
] as const satisfies readonly NumericParameter[]

export function stateFrom(values: Values) {
  return stationaryState(values.n, values.length * NM, values.mass * ELECTRON_MASS)
}

export function trialFrom(values: Values, a = values.a, b = values.b, phaseRatio = TRIAL_PHASE) {
  const length = values.length * NM
  const wave = (x: number) => trialWave(x, length, phaseRatio, a / Math.sqrt(NM), b / Math.sqrt(NM))
  return { wave, left: wave(0), right: wave(length) }
}

export function normalizationFrom(values: Values) {
  const state = stateFrom(values)
  const amplitude = values.scale * state.amplitude
  return { state, amplitude, integral: squaredNorm(amplitude, state.lengthM) }
}

export function intervalFrom(values: Values) {
  const state = stateFrom(values)
  const left = (values.left / 100) * state.lengthM
  const right = (values.right / 100) * state.lengthM
  return { state, left, right, probability: state.probability(left, right) }
}

const numberFormat = new Intl.NumberFormat('es-CR', { maximumSignificantDigits: 4 })
export function fmt(value: number) {
  return numberFormat.format(value === 0 ? 0 : value)
}

// KaTeX interpreta la coma decimal entre llaves sin añadir espacio de puntuación.
export function texNum(value: number) {
  return fmt(value).replace(/\s/g, '').replace(',', '{,}')
}

export function explorationFrom(values: Values, state = stateFrom(values)) {
  const mixing = values.mix === 1
  const preferred = values.secondLevel ?? 2
  const secondLevel = preferred === state.n ? (state.n === 1 ? 2 : 1) : preferred
  const weight = mixing ? (values.weight ?? 50) / 100 : 0
  const phase = values.relativePhase ?? 0
  const evolution = timeEvolution(state, secondLevel, weight, phase * Math.PI / 180)
  return { evolution, mixing, secondLevel, weight, phase }
}
