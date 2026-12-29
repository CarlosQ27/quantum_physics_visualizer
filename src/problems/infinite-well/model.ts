// CODATA 2022. El modelo recibe metros y kilogramos y devuelve magnitudes del SI.
export const PLANCK = 6.62607015e-34
export const HBAR = PLANCK / (2 * Math.PI)
export const ELECTRON_MASS = 9.1093837139e-31
export const JOULES_PER_EV = 1.602176634e-19
export const NM = 1e-9

function positive(value: number, name: string) {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(name + ' debe ser finita y positiva.')
}

function sinPi(turns: number) {
  return Number.isInteger(turns) ? 0 : Math.sin(Math.PI * turns)
}

export function waveNumber(n: number, lengthM: number) {
  if (!Number.isSafeInteger(n) || n < 1) throw new RangeError('El número cuántico debe ser un entero positivo.')
  positive(lengthM, 'La longitud')
  return n * Math.PI / lengthM
}

export function energyJ(n: number, lengthM: number, massKg: number) {
  positive(massKg, 'La masa')
  return (HBAR * waveNumber(n, lengthM)) ** 2 / (2 * massKg)
}

// Candidata interior A sen(kx) + B cos(kx). phaseRatio es el cociente kL/π.
export function trialWave(xM: number, lengthM: number, phaseRatio: number, a: number, b: number) {
  positive(lengthM, 'La longitud')
  const phase = phaseRatio * (xM / lengthM)
  return a * sinPi(phase) + b * Math.cos(Math.PI * phase)
}

export function allowedMode(phaseRatio: number) {
  return Number.isSafeInteger(phaseRatio) && phaseRatio > 0 ? phaseRatio : null
}

export function squaredNorm(amplitude: number, lengthM: number) {
  positive(lengthM, 'La longitud')
  return amplitude ** 2 * lengthM / 2
}

export function stationaryState(n: number, lengthM: number, massKg: number) {
  const energy = energyJ(n, lengthM, massKg)
  const k = waveNumber(n, lengthM)
  const amplitude = Math.sqrt(2 / lengthM)
  const nodes = Array.from({ length: n - 1 }, (_, index) => ((index + 1) / n) * lengthM)
  function wave(xM: number) {
    if (xM <= 0 || xM >= lengthM) return 0
    return amplitude * sinPi(n * (xM / lengthM))
  }
  function density(xM: number) {
    return wave(xM) ** 2
  }
  function probability(leftM: number, rightM: number) {
    if (!(0 <= leftM && leftM <= rightM && rightM <= lengthM)) {
      throw new RangeError('El intervalo debe satisfacer 0 ≤ a ≤ b ≤ L.')
    }
    const a = leftM / lengthM
    const b = rightM / lengthM
    const area = (b - a) - (sinPi(2 * n * b) - sinPi(2 * n * a)) / (2 * n * Math.PI)
    // Corrige únicamente el redondeo en los extremos del rango de probabilidad.
    return Math.max(0, Math.min(1, area))
  }
  return { n, lengthM, massKg, k, amplitude, energy, nodes, wave, density, probability }
}

type Eigenstate = ReturnType<typeof stationaryState>

export function timeEvolution(first: Eigenstate, secondLevel = first.n, weight = 0, phase = 0) {
  if (!Number.isFinite(weight) || weight < 0 || weight > 1 || !Number.isFinite(phase)) {
    throw new RangeError('El peso debe estar entre 0 y 1 y la fase debe ser finita.')
  }
  if (weight > 0 && first.n === secondLevel) {
    throw new RangeError('Elige dos niveles distintos para la superposición.')
  }

  const second = weight === 0 ? first : stationaryState(secondLevel, first.lengthM, first.massKg)
  const stationaryLevel = weight === 0 ? first.n : weight === 1 ? second.n : null
  const period = PLANCK / (weight === 0 ? first.energy : weight === 1 ? second.energy
    : Math.abs(second.energy - first.energy))
  const firstWeight = Math.sqrt(1 - weight)
  const secondWeight = Math.sqrt(weight)
  const firstFrequency = 2 * Math.PI * (first.energy * period / PLANCK)
  const secondFrequency = 2 * Math.PI * (second.energy * period / PLANCK)
  const rootLength = Math.sqrt(first.lengthM)

  // u = x/L y s = t/T. Las salidas son √L Re Ψ, √L Im Ψ y L|Ψ|².
  function sample(u: number, s: number) {
    const x = u * first.lengthM
    const a = firstWeight * first.wave(x) * rootLength
    const b = secondWeight * second.wave(x) * rootLength
    const angleA = -firstFrequency * s
    const angleB = phase - secondFrequency * s
    const real = a * Math.cos(angleA) + b * Math.cos(angleB)
    const imaginary = a * Math.sin(angleA) + b * Math.sin(angleB)
    const density = stationaryLevel === null ? real ** 2 + imaginary ** 2 : a ** 2 + b ** 2
    return { real, imaginary, density }
  }

  return { sample, period, stationaryLevel }
}
