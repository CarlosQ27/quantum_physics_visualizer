import { box } from './infinite-well'
import { atwood } from './atwood'
import { qubits } from './qubits'
import { grover } from './grover'
import { delta } from './dirac-delta'
import type { Problem } from './types'

export const problems: readonly Problem[] = [box, atwood, qubits, grover, delta]
