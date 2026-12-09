import { describe, expect, it } from 'vitest'
import { allowedMode, ELECTRON_MASS, energyJ, JOULES_PER_EV, NM, squaredNorm, stationaryState, trialWave } from './model'
import { MAX_LEVEL, parameters, stateFrom } from './parameters'

const defaults = Object.fromEntries(parameters.map(p => [p.id, p.initial]))
const modes = Array.from({ length: MAX_LEVEL }, (_, i) => i + 1)
function integrate(f: (x: number) => number, left: number, right: number, count = 4096) {
  const width = (right - left) / count
  let sum = 0
  for (let i = 0; i < count; i++) sum += f(left + (i + 0.5) * width)
  return sum * width
}

describe('Modelo de la caja en unidades SI', () => {
  it('convierte los controles y reproduce la escala del electrón y el ejemplo 7.8 de OpenStax', () => {
    const state = stateFrom(defaults)
    expect(state.lengthM).toBe(1e-9)
    expect(state.massKg).toBe(ELECTRON_MASS)
    expect(state.energy / JOULES_PER_EV).toBeCloseTo(0.37603016, 7)
    expect(state.wave(NM / 2) * Math.sqrt(NM)).toBeCloseTo(Math.SQRT2, 12)
    expect(state.density(NM / 2) * NM).toBeCloseTo(2, 12)
    const mev = energyJ(1, 1e-14, 1.67e-27) / JOULES_PER_EV / 1e6
    expect(Math.abs(mev / 2.05 - 1)).toBeLessThan(0.01)
  })

  it.each(modes)('comprueba fronteras, nodos y norma para n = %i en los extremos de L y m', n => {
    for (const length of [0.5, 1, 3]) for (const mass of [0.5, 1, 4]) {
      const state = stateFrom({ ...defaults, n, length, mass })
      const { lengthM, wave, nodes, amplitude, density } = state
      for (const x of [-lengthM, 0, lengthM, 2 * lengthM]) expect(wave(x)).toBe(0)
      expect(nodes).toHaveLength(n - 1)
      nodes.forEach((x, i) => {
        expect(x / lengthM).toBeCloseTo((i + 1) / n, 12)
        expect(Math.abs(wave(x) / amplitude)).toBeLessThan(1e-12)
      })
      for (let i = 0; i < n; i++) {
        expect(wave(lengthM * (i + 0.5) / n) / amplitude).toBeCloseTo((-1) ** i, 12)
      }
      expect(integrate(density, 0, lengthM)).toBeCloseTo(1, 12)
      expect(state.energy).toBeGreaterThan(0)
    }
  })

  it('verifica independientemente las tres leyes de escala de la energía', () => {
    const e1 = energyJ(1, NM, ELECTRON_MASS)
    for (const n of modes) expect(energyJ(n, NM, ELECTRON_MASS) / e1).toBeCloseTo(n ** 2, 12)
    expect(energyJ(1, 2 * NM, ELECTRON_MASS) / e1).toBeCloseTo(1 / 4, 12)
    expect(energyJ(1, NM, 3 * ELECTRON_MASS) / e1).toBeCloseTo(1 / 3, 12)
  })

  it('evalúa candidatas a ambos lados de un valor permitido y excluye la función nula', () => {
    for (const ratio of [0, 0.01, 0.99, 1.01, 5.99]) expect(allowedMode(ratio)).toBeNull()
    for (const n of modes) {
      expect(allowedMode(n)).toBe(n)
      expect(trialWave(NM, NM, n, 2, 0)).toBe(0)
    }
    expect(trialWave(NM, NM, 0.99, 2, 0)).toBeGreaterThan(0)
    expect(trialWave(NM, NM, 1.01, 2, 0)).toBeLessThan(0)
    expect(trialWave(NM / 3, NM, 0, 1, 0)).toBe(0)
    expect(trialWave(0, NM, 0.3, 3, -2)).toBe(-2)
  })

  it('contrasta la norma de la candidata con la integral de la curva', () => {
    const state = stateFrom(defaults)
    for (const factor of [0, 0.7, 1, 1.5]) {
      const area = squaredNorm(factor * state.amplitude, state.lengthM)
      expect(area).toBeCloseTo(factor ** 2, 12)
      expect(integrate(x => (factor * state.wave(x)) ** 2, 0, state.lengthM)).toBeCloseTo(area, 12)
    }
  })

  it.each(modes)('valida probabilidades por integración independiente para n = %i', n => {
    const { lengthM, probability, density } = stateFrom({ ...defaults, n, length: 2.7 })
    expect(probability(0, lengthM)).toBe(1)
    expect(probability(lengthM, lengthM)).toBe(0)
    expect(probability(0, lengthM / 2)).toBeCloseTo(0.5, 12)
    for (const a of [0, 0.01, 0.25, 0.68, 0.99, 1]) {
      for (const b of [a, (1 + a) / 2, 1]) {
        const p = probability(a * lengthM, b * lengthM)
        expect(p).toBeGreaterThanOrEqual(0)
        expect(p).toBeLessThanOrEqual(1)
        expect(Math.abs(p - integrate(density, a * lengthM, b * lengthM))).toBeLessThan(2e-7)
      }
    }
    if (n === 1) expect(probability(0, lengthM / 4)).toBeCloseTo(1 / 4 - 1 / (2 * Math.PI), 12)
  })

  it('rechaza números cuánticos, magnitudes e intervalos fuera del dominio', () => {
    for (const n of [-1, 0, 1.1, NaN, Infinity]) expect(() => stationaryState(n, NM, ELECTRON_MASS)).toThrow(RangeError)
    for (const invalid of [-1, 0, NaN, Infinity]) {
      expect(() => stationaryState(1, invalid, ELECTRON_MASS)).toThrow(RangeError)
      expect(() => stationaryState(1, NM, invalid)).toThrow(RangeError)
    }
    const { probability } = stateFrom(defaults)
    for (const [a, b] of [[-NM, 0], [NM, 0], [0, 2 * NM], [NaN, NM]]) {
      expect(() => probability(a, b)).toThrow(RangeError)
    }
  })
})
