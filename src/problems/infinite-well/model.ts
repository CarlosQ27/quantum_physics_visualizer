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
