import { describe, expect, it } from 'vitest'
import { atwoodMotion, GRAVITY, MAX_MASS, MIN_MASS, OBSERVATION_LIMIT, TRAVEL_LIMIT } from './model'

describe('Modelo hamiltoniano de Atwood en unidades SI', () => {
  it('reproduce un caso analítico con 3 kg y 2 kg a los 0,5 s', () => {
    const motion = atwoodMotion(3, 2)
    expect(motion.totalMass).toBe(5)
    expect(motion.force).toBe(9.81)
    expect(motion.acceleration).toBeCloseTo(1.962, 12)
    const state = motion.at(0.5)
    expect(state.position).toBeCloseTo(0.24525, 12)
    expect(state.momentum).toBeCloseTo(4.905, 12)
    expect(state.velocity).toBeCloseTo(0.981, 12)
    expect(state.kinetic).toBeCloseTo(2.4059025, 12)
    expect(state.potential).toBeCloseTo(-2.4059025, 12)
  })

  it.each([MIN_MASS, 2, MAX_MASS])('conserva el estado de reposo para masas iguales de %s kg', mass => {
    const motion = atwoodMotion(mass, mass)
    expect(motion.duration).toBe(OBSERVATION_LIMIT)
    expect(motion.reachesLimit).toBe(false)
    expect(motion.acceleration).toBe(0)
    for (const time of [0, 1.5, OBSERVATION_LIMIT]) {
      expect(Object.values(motion.at(time)).every(value => value === 0)).toBe(true)
    }
  })

  it('intercambia el sentido del movimiento y conserva el recorrido y las energías', () => {
    const forward = atwoodMotion(MAX_MASS, MIN_MASS)
    const reverse = atwoodMotion(MIN_MASS, MAX_MASS)
    expect(forward.duration).toBe(reverse.duration)
    expect(forward.reachesLimit && reverse.reachesLimit).toBe(true)
    expect(forward.at(forward.duration).position).toBeCloseTo(TRAVEL_LIMIT, 12)
    expect(reverse.at(reverse.duration).position).toBeCloseTo(-TRAVEL_LIMIT, 12)
    const a = forward.at(0.25)
    const b = reverse.at(0.25)
    expect(a.position).toBe(-b.position)
    expect(a.momentum).toBe(-b.momentum)
    expect(a.velocity).toBe(-b.velocity)
    expect(a.kinetic).toBe(b.kinetic)
    expect(a.potential).toBe(b.potential)
  })

  it('detiene la observación a los 3 s si las masas son casi iguales', () => {
    const motion = atwoodMotion(2.01, 2)
    expect(motion.duration).toBe(OBSERVATION_LIMIT)
    expect(motion.reachesLimit).toBe(false)
    expect(motion.at(motion.duration).position).toBeLessThan(TRAVEL_LIMIT)
  })

  it('verifica la conservación y el equilibrio de fuerzas para todas las masas de los controles', () => {
    for (let mass1 = MIN_MASS; mass1 <= MAX_MASS; mass1 += 0.5) {
      for (let mass2 = MIN_MASS; mass2 <= MAX_MASS; mass2 += 0.5) {
        const motion = atwoodMotion(mass1, mass2)
        const tension = 2 * GRAVITY / (1 / mass1 + 1 / mass2)
        expect(motion.acceleration).toBeCloseTo(GRAVITY - tension / mass1, 12)
        expect(motion.acceleration).toBeCloseTo(tension / mass2 - GRAVITY, 12)
        expect(Math.abs(motion.acceleration)).toBeLessThan(GRAVITY)
        for (const fraction of [0, 0.25, 0.5, 0.75, 1]) {
          const state = motion.at(fraction * motion.duration)
          expect(Math.abs(state.position)).toBeLessThanOrEqual(TRAVEL_LIMIT + 1e-12)
          expect(Math.abs(state.energy)).toBeLessThan(1e-12)
          expect(state.kinetic).toBeGreaterThanOrEqual(0)
        }
      }
    }
  })

  it('rechaza masas y tiempos fuera del dominio', () => {
    for (const mass of [0, -1, MIN_MASS - 0.01, MAX_MASS + 0.01, NaN, Infinity]) {
      expect(() => atwoodMotion(mass, 1)).toThrow(RangeError)
      expect(() => atwoodMotion(1, mass)).toThrow(RangeError)
    }
    const motion = atwoodMotion(3, 2)
    for (const time of [-0.01, motion.duration + 0.01, NaN, Infinity]) {
      expect(() => motion.at(time)).toThrow(RangeError)
    }
  })
})
