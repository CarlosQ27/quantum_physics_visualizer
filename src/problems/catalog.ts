import { box } from './infinite-well'
import { atwood } from './atwood'
import type { ReadyProblem } from './types'

export const problems: readonly ReadyProblem[] = [box, atwood]
