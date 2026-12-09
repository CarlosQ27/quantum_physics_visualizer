import type { NumericParameter, Values } from '../types'
import { atwoodMotion, GRAVITY, MAX_MASS, MIN_MASS } from './model'

export const parameters = [
  { id: 'mass1', label: 'Masa izquierda (m₁)', unit: 'kg', min: MIN_MASS, max: MAX_MASS, step: 0.5, initial: 3 },
  { id: 'mass2', label: 'Masa derecha (m₂)', unit: 'kg', min: MIN_MASS, max: MAX_MASS, step: 0.5, initial: 2 },
  { id: 'progress', label: 'Tiempo transcurrido (% del intervalo)', unit: '%', min: 0, max: 100, step: 1, initial: 0 },
] as const satisfies readonly NumericParameter[]

const numberFormat = new Intl.NumberFormat('es-CR', { maximumFractionDigits: 3 })
export const format = (value: number) => numberFormat.format(Math.abs(value) < 0.0005 ? 0 : value)

export function stateFrom(values: Values) {
  const motion = atwoodMotion(values.mass1, values.mass2)
  const time = motion.duration * (values.progress / 100)
  const weights = [values.mass1 * GRAVITY, values.mass2 * GRAVITY]
  const tension = values.mass1 * (GRAVITY - motion.acceleration)
  return { motion, time, state: motion.at(time), weights, tension }
}
