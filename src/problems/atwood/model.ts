export const GRAVITY = 9.81
export const MIN_MASS = 0.5
export const MAX_MASS = 5
export const TRAVEL_LIMIT = 1
export const OBSERVATION_LIMIT = 3

export function atwoodMotion(mass1: number, mass2: number) {
  if (![mass1, mass2].every(mass => mass >= MIN_MASS && mass <= MAX_MASS)) {
    throw new RangeError('Cada masa debe estar entre 0,5 y 5 kg.')
  }

  const totalMass = mass1 + mass2
  const force = (mass1 - mass2) * GRAVITY
  const acceleration = force / totalMass
  const contactTime = acceleration === 0 ? Infinity : Math.sqrt(2 * TRAVEL_LIMIT / Math.abs(acceleration))
  const duration = Math.min(OBSERVATION_LIMIT, contactTime)

  function at(time: number) {
    if (!(time >= 0 && time <= duration)) {
      throw new RangeError('El tiempo está fuera del intervalo de observación.')
    }

    const position = acceleration * time ** 2 / 2
    const momentum = force * time
    const velocity = momentum / totalMass
    const kinetic = momentum ** 2 / (2 * totalMass)
    const potential = -force * position

    return { position, momentum, velocity, kinetic, potential, energy: kinetic + potential }
  }

  return { totalMass, force, acceleration, duration, reachesLimit: contactTime <= OBSERVATION_LIMIT, at }
}
