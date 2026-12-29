import { expect, it } from 'vitest'
import { apparatusAt, AXLE_HEIGHT, ROPE_RADIUS } from './geometry'
import { TRAVEL_LIMIT } from './model'

it.each([-TRAVEL_LIMIT, -0.25, 0, 0.25, TRAVEL_LIMIT])(
  'conserva la longitud de la cuerda y el giro sin deslizamiento para q = %s m',
  position => {
    const { attachments, rotation } = apparatusAt(position)
    const [leftLength, rightLength] = attachments.map(height => AXLE_HEIGHT - height)
    expect(leftLength).toBeGreaterThan(0)
    expect(rightLength).toBeGreaterThan(0)
    expect(leftLength - AXLE_HEIGHT).toBeCloseTo(position, 12)
    expect(rightLength - AXLE_HEIGHT).toBeCloseTo(-position, 12)
    expect(leftLength + rightLength + Math.PI * ROPE_RADIUS).toBeCloseTo(2 * AXLE_HEIGHT + Math.PI * ROPE_RADIUS, 12)
    expect(rotation * ROPE_RADIUS).toBeCloseTo(position, 12)
  },
)
