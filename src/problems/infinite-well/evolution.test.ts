import { describe, expect, it } from 'vitest'
import { ELECTRON_MASS, NM, PLANCK, stationaryState, timeEvolution } from './model'

describe('Evolución temporal en la caja infinita', () => {
  const first = stationaryState(1, NM, ELECTRON_MASS)

  it('conserva la densidad de un autoestado cuando la parte real se anula', () => {
    const evolution = timeEvolution(first)
    expect(evolution.period).toBe(PLANCK / first.energy)
    const quarter = evolution.sample(0.5, 0.25)
    expect(quarter.real).toBeCloseTo(0, 12)
    expect(quarter.imaginary).toBeCloseTo(-Math.SQRT2, 12)
    expect(quarter.density).toBeCloseTo(2, 12)
    expect(evolution.sample(0.5, 0).density).toBe(quarter.density)
  })

  it('reproduce la interferencia de n = 1, 2 y su desfase en medio periodo', () => {
    const evolution = timeEvolution(first, 2, 0.5, 0)
    const shifted = timeEvolution(first, 2, 0.5, Math.PI)
    const plus = (1 + Math.SQRT1_2) ** 2
    const minus = (1 - Math.SQRT1_2) ** 2
    expect(evolution.period / (PLANCK / first.energy)).toBeCloseTo(1 / 3, 12)
    expect(evolution.sample(0.25, 0).density).toBeCloseTo(plus, 12)
    expect(evolution.sample(0.25, 0.5).density).toBeCloseTo(minus, 12)
    expect(evolution.sample(0.75, 0).density).toBeCloseTo(minus, 12)
    expect(evolution.sample(0.25, 1).density).toBeCloseTo(plus, 12)
    expect(shifted.sample(0.25, 0).density).toBeCloseTo(minus, 12)
  })

  it('anula paredes y exterior, y conserva la norma cuando varían tiempo, peso, fase y escala', () => {
    for (const length of [0.5, 3]) {
      const state = stationaryState(6, length * NM, 4 * ELECTRON_MASS)
      for (const weight of [0, 0.37, 1]) {
        const evolution = timeEvolution(state, 5, weight, 0.73)
        expect(evolution.stationaryLevel).toBe(weight === 0 ? 6 : weight === 1 ? 5 : null)
        for (const instant of [0, 0.27, 0.5, 1]) {
          for (const position of [-0.1, 0, 1, 1.1]) {
            const { real, imaginary, density } = evolution.sample(position, instant)
            expect(Math.abs(real) + Math.abs(imaginary) + density).toBe(0)
          }
          let integral = 0
          for (let index = 0; index < 2048; index++) {
            integral += evolution.sample((index + 0.5) / 2048, instant).density / 2048
          }
          expect(integral).toBeCloseTo(1, 12)
        }
      }
    }
  })

  it('rechaza peso, fase o niveles inválidos', () => {
    expect(() => timeEvolution(first, 2, 1.01)).toThrow(RangeError)
    expect(() => timeEvolution(first, 2, -0.001)).toThrow(RangeError)
    expect(() => timeEvolution(first, 2, 0.5, Infinity)).toThrow(RangeError)
    expect(() => timeEvolution(first, 1, 0.5)).toThrow(RangeError)
    expect(() => timeEvolution(first, 0, 0.5)).toThrow(RangeError)
  })
})
