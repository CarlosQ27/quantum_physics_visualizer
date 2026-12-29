import { useMemo } from 'react'
import { Color, DoubleSide } from 'three'
import { OrbitScene } from '../../components/OrbitScene'
import { SceneLabel } from '../../components/SceneLabel'
import type { timeEvolution } from './model'

export type SurfaceQuantity = 'real' | 'density'
type Evolution = ReturnType<typeof timeEvolution>

const width = 4.25
const depth = 3.15
const columns = 60
const rows = 72
const amber = new Color('#dbab64')
const steel = new Color('#597b95')
const deep = new Color('#2d485d')
const xAt = (u: number) => width * (u - 0.5)
const zAt = (s: number) => depth * (0.5 - s)
const yAt = (value: number, quantity: SurfaceQuantity) => value * (quantity === 'density' ? 0.76 : 0.91)
const frameDensity = { position: [4.4, 5.6, 9] as [number, number, number], target: [0, 0.88, 0] as [number, number, number], height: 5.0, minWidth: 5.85 }
const frameReal = { ...frameDensity, target: [0, 0.01, 0] as [number, number, number], height: 5.25 }

function surfaceData(evolution: Evolution, quantity: SurfaceQuantity) {
  const positions: number[] = []
  const colors: number[] = []
  const triangles: number[] = []
  const meshLines: number[] = []
  const color = new Color()
  for (let j = 0; j <= rows; j++) {
    const s = j / rows
    for (let i = 0; i <= columns; i++) {
      const u = i / columns
      const value = evolution.sample(u, s)[quantity]
      positions.push(xAt(u), yAt(value, quantity), zAt(s))
      if (quantity === 'density') color.copy(steel).lerp(amber, Math.min(1, value / 2.65))
      else if (value >= 0) color.copy(steel).lerp(amber, Math.min(1, value / 1.7))
      else color.copy(steel).lerp(deep, Math.min(1, -value / 1.7))
      colors.push(color.r, color.g, color.b)
      if (i < columns && j < rows) {
        const a = j * (columns + 1) + i
        const b = a + columns + 1
        triangles.push(a, a + 1, b, b, a + 1, b + 1)
      }
    }
  }
  function vertex(i: number, j: number) {
    const offset = 3 * (j * (columns + 1) + i)
    meshLines.push(positions[offset], positions[offset + 1], positions[offset + 2])
  }
  for (let j = 0; j <= rows; j += 3) {
    for (let i = 0; i < columns; i++) { vertex(i, j); vertex(i + 1, j) }
  }
  for (let i = 0; i <= columns; i += 2) {
    for (let j = 0; j < rows; j++) { vertex(i, j); vertex(i, j + 1) }
  }
  return {
    positions: new Float32Array(positions), colors: new Float32Array(colors),
    triangles: new Uint16Array(triangles), meshLines: new Float32Array(meshLines),
  }
}

function wireGrid() {
  const coordinates: number[] = []
  for (let i = 0; i <= 5; i++) {
    const x = xAt(i / 5)
    coordinates.push(x, -0.015, zAt(0), x, -0.015, zAt(1))
  }
  for (let i = 0; i <= 4; i++) {
    const z = zAt(i / 4)
    coordinates.push(xAt(0), -0.015, z, xAt(1), -0.015, z)
  }
  return new Float32Array(coordinates)
}
const grid = wireGrid()

function Trace({ points, color }: { points: Float32Array; color: string }) {
  return <lineSegments>
    <bufferGeometry><bufferAttribute attach="attributes-position" args={[points, 3]} /></bufferGeometry>
    <lineBasicMaterial color={color} toneMapped={false} />
  </lineSegments>
}

function Axes({ quantity }: { quantity: SurfaceQuantity }) {
  const top = yAt(quantity === 'density' ? 3 : 2, quantity)
  const bottom = quantity === 'density' ? 0 : yAt(-2, quantity)
  const axes = useMemo(() => new Float32Array([
    xAt(0), bottom, zAt(0), xAt(0), top, zAt(0),
    xAt(0), 0, zAt(0), xAt(1) + 0.15, 0, zAt(0),
    xAt(1), 0, zAt(0), xAt(1), 0, zAt(1) - 0.15,
  ]), [top, bottom])
  const ink = '#b8c5cc'
  return <>
    <Trace points={grid} color="#3d4951" />
    <Trace points={axes} color="#a0afb7" />
    <SceneLabel label={quantity === 'density' ? 'Lρ' : '√L Re Ψ'} position={[xAt(0) - 0.15, top + 0.18, zAt(0)]} color={ink} width={quantity === 'density' ? 0.56 : 1.10} />
    <SceneLabel label="x/L" position={[xAt(1) + 0.15, -0.22, zAt(0) + 0.13]} color={ink} width={0.73} />
    <SceneLabel label="t/T" position={[xAt(1) + 0.12, 0.15, zAt(1) - 0.32]} color={ink} width={0.73} />
    <SceneLabel label="0" position={[xAt(0) - 0.16, -0.16, zAt(0) + 0.08]} color={ink} width={0.48} />
    <SceneLabel label="1" position={[xAt(1) - 0.16, -0.16, zAt(0) + 0.08]} color={ink} width={0.48} />
  </>
}

function slice(evolution: Evolution, quantity: SurfaceQuantity, instant: number, from = 0, to = 1) {
  const points: number[] = []
  for (let i = 0; i <= columns; i++) {
    const u = from + (to - from) * i / columns
    const point = [xAt(u), yAt(evolution.sample(u, instant)[quantity], quantity) + 0.019, zAt(instant) + 0.006]
    if (i > 0) points.push(...point)
    if (i < columns) points.push(...point)
  }
  return new Float32Array(points)
}

function Surface({ evolution, quantity, instant, probe, interval }: {
  evolution: Evolution; quantity: SurfaceQuantity; instant: number; probe?: number; interval?: readonly [number, number]
}) {
  const { positions, colors, triangles, meshLines } = useMemo(() => surfaceData(evolution, quantity), [evolution, quantity])
  const profile = slice(evolution, quantity, instant)
  const intervalProfile = interval && slice(evolution, quantity, instant, ...interval)
  return <>
    <Axes quantity={quantity} />
    <mesh>
      <bufferGeometry>
        <bufferAttribute attach="index" args={[triangles, 1]} />
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <meshBasicMaterial vertexColors side={DoubleSide} toneMapped={false} polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={2} />
    </mesh>
    <lineSegments>
      <bufferGeometry><bufferAttribute attach="attributes-position" args={[meshLines, 3]} /></bufferGeometry>
      <lineBasicMaterial color="#101820" transparent opacity={0.74} depthWrite={false} toneMapped={false} />
    </lineSegments>
    <Trace points={profile} color={interval ? '#c4d4e1' : '#ffe2a1'} />
    {intervalProfile && <Trace points={intervalProfile} color="#ffe2a1" />}
    {probe !== undefined && <mesh position={[xAt(probe), yAt(evolution.sample(probe, instant)[quantity], quantity) + 0.045, zAt(instant)]}>
      <sphereGeometry args={[0.048, 12, 8]} />
      <meshBasicMaterial color="#fff1d5" toneMapped={false} />
    </mesh>}
  </>
}

export default function Surfaces({ evolution, quantity, instant, probe, interval, onUnavailable }: {
  evolution: Evolution; quantity: SurfaceQuantity; instant: number; probe?: number; interval?: readonly [number, number]
  onUnavailable: () => void
}) {
  const name = quantity === 'density' ? 'densidad de probabilidad' : 'parte real de la función de onda'
  return <OrbitScene frame={quantity === 'density' ? frameDensity : frameReal}
    onUnavailable={onUnavailable} description={`Superficie de la ${name}. El plano horizontal representa posición y tiempo. El trazo claro marca el instante seleccionado.${probe === undefined ? '' : ' El punto marca la posición de lectura.'}`}>
    <Surface evolution={evolution} quantity={quantity} instant={instant} probe={probe} interval={interval} />
  </OrbitScene>
}
