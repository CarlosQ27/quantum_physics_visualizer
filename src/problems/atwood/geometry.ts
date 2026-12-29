export const ROPE_RADIUS = 0.72
export const AXLE_HEIGHT = 1.75
export const MASSES = [
  { label: 'm₁', x: -ROPE_RADIUS, width: 0.88, height: 0.72, depth: 0.62, color: '#b18a51' },
  { label: 'm₂', x: ROPE_RADIUS, width: 0.76, height: 0.65, depth: 0.60, color: '#7297ad' },
] as const

// El plano de la cuerda usa metros y el eje vertical apunta hacia arriba.
export function apparatusAt(position: number) {
  return {
    attachments: [-position, position] as const,
    rotation: position / ROPE_RADIUS,
  }
}
