import { RoundedBox } from '@react-three/drei'
import { OrbitScene } from '../../components/OrbitScene'
import { DoubleSide } from 'three'
import { SceneLabel, useLabelTexture } from '../../components/SceneLabel'
import { apparatusAt, AXLE_HEIGHT, MASSES, ROPE_RADIUS } from './geometry'

const ropeDepth = 0.22
const ropeThickness = 0.025
const ropeColor = '#d5cbb6'
const frame = {
  target: [0, 0.60, 0] as [number, number, number],
  position: [3.1, 2.64, 8] as [number, number, number],
  height: 5.55,
}
const baseHeight = -1.89

function MassLabel({ label, height, depth }: { label: string; height: number; depth: number }) {
  const map = useLabelTexture(label, '#171b1d')
  return <mesh position={[0, -height / 2, depth / 2 + 0.002]}>
    <planeGeometry args={[0.70, 0.35]} />
    <meshBasicMaterial map={map} transparent depthWrite={false} toneMapped={false} />
  </mesh>
}

function Wheel({ rotation }: { rotation: number }) {
  return <group position={[0, AXLE_HEIGHT, 0]}>
    <group rotation={[0, 0, rotation]}>
      <mesh position={[0, 0, ropeDepth]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[ROPE_RADIUS - ropeThickness, ROPE_RADIUS - ropeThickness, 0.20, 64]} />
        <meshStandardMaterial color="#47565b" roughness={0.57} metalness={0.22} />
      </mesh>
      {[{ z: 0.11, radius: 0.76 }, { z: 0.33, radius: 0.713 }].map(({ z, radius }) => <group key={z} position={[0, 0, z]}>
        <mesh>
          <ringGeometry args={[0.55, radius, 64]} />
          <meshStandardMaterial color="#738387" roughness={0.47} metalness={0.30} side={DoubleSide} />
        </mesh>
        <mesh>
          <torusGeometry args={[radius - 0.016, 0.016, 12, 64]} />
          <meshStandardMaterial color="#94a3a5" roughness={0.45} metalness={0.32} />
        </mesh>
        <mesh>
          <torusGeometry args={[0.55, 0.014, 10, 64]} />
          <meshStandardMaterial color="#afb8b5" roughness={0.49} metalness={0.26} />
        </mesh>
      </group>)}
      <mesh position={[0, 0, 0.345]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.544, 0.544, 0.035, 64]} />
        <meshStandardMaterial color="#303c40" roughness={0.67} />
      </mesh>
      {Array.from({ length: 6 }, (_, index) => <group key={index} rotation={[0, 0, index * Math.PI / 3]}>
        <RoundedBox position={[0, 0.35, 0.371]} args={[0.05, 0.25, 0.031]} radius={0.008} smoothness={2}>
          <meshStandardMaterial color="#9da9aa" roughness={0.45} metalness={0.23} />
        </RoundedBox>
      </group>)}
    </group>
    <mesh position={[0, 0, 0.39]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.185, 0.185, 0.083, 36]} />
      <meshStandardMaterial color="#b3bcba" roughness={0.50} metalness={0.25} />
    </mesh>
    <mesh position={[0, 0, 0.441]}>
      <circleGeometry args={[0.135, 36]} />
      <meshStandardMaterial color="#929f9e" roughness={0.53} metalness={0.25} />
    </mesh>
  </group>
}

function Coordinate({ x, direction, label, color }: {
  x: number; direction: 1 | -1; label: string; color: string
}) {
  return <group position={[x, -0.52, 0.52]}>
    <group rotation={[0, 0, direction === 1 ? 0 : Math.PI]}>
      <mesh>
        <cylinderGeometry args={[0.021, 0.021, 0.66, 10]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.37, 0]}>
        <coneGeometry args={[0.076, 0.145, 4]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
    </group>
    <SceneLabel position={[0, direction * 0.61, 0]} label={label} color={color} width={0.67} />
  </group>
}

function Apparatus({ position, grid }: { position: number; grid: boolean }) {
  const { attachments, rotation } = apparatusAt(position)

  return <>
    <hemisphereLight args={['#f1f3ef', '#626974', 1.75]} />
    <directionalLight color="#fff2da" position={[-3, 6, 5]} intensity={2.05} />
    <directionalLight color="#c9deef" position={[4, 3, -3]} intensity={0.75} />
    <RoundedBox position={[0, 3.08, -0.29]} args={[1.82, 0.235, 0.95]} radius={0.016} smoothness={2}>
      <meshStandardMaterial color="#778487" roughness={0.62} metalness={0.24} />
    </RoundedBox>
    <RoundedBox position={[0, 2.44, -0.24]} args={[0.29, 1.1, 0.31]} radius={0.014} smoothness={2}>
      <meshStandardMaterial color="#626f73" roughness={0.64} metalness={0.22} />
    </RoundedBox>
    <mesh position={[0, AXLE_HEIGHT, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.16, 0.16, 0.49, 32]} />
      <meshStandardMaterial color="#68787d" roughness={0.56} metalness={0.28} />
    </mesh>
    <Wheel rotation={rotation} />
    <mesh position={[0, AXLE_HEIGHT, ropeDepth]}>
      <torusGeometry args={[ROPE_RADIUS, ropeThickness, 10, 64, Math.PI]} />
      <meshStandardMaterial color={ropeColor} roughness={0.93} />
    </mesh>
    {MASSES.map(({ label, x, width, height, depth, color }, index) => {
      const top = attachments[index]
      return <group key={label} position={[x, top, ropeDepth]}>
        <mesh position={[0, (AXLE_HEIGHT - top) / 2, 0]}>
          <cylinderGeometry args={[ropeThickness, ropeThickness, AXLE_HEIGHT - top, 12]} />
          <meshStandardMaterial color={ropeColor} roughness={0.93} />
        </mesh>
        <RoundedBox position={[0, -height / 2, 0]} args={[width, height, depth]} radius={0.018} smoothness={2}>
          <meshStandardMaterial color={color} roughness={0.68} metalness={0.12} />
        </RoundedBox>
        <MassLabel label={label} height={height} depth={depth} />
      </group>
    })}
    <RoundedBox position={[0, baseHeight - 0.085, 0.04]} args={[4.25, 0.17, 1.62]} radius={0.012} smoothness={2}>
      <meshStandardMaterial color="#383f43" roughness={0.82} metalness={0.12} />
    </RoundedBox>
    {grid && <gridHelper args={[1.55, 10, '#64727a', '#535f66']} position={[0, baseHeight + 0.004, 0.04]} scale={[2.7, 1, 1]} />}
    <Coordinate x={-1.65} direction={-1} label="q" color="#d6a45c" />
    <Coordinate x={1.65} direction={1} label="−q" color="#82a6c5" />
  </>
}

export default function Scene3D({ position, grid, onUnavailable }: {
  position: number; grid: boolean; onUnavailable: () => void
}) {
  return <OrbitScene frame={frame} onUnavailable={onUnavailable}>
    <Apparatus position={position} grid={grid} />
  </OrbitScene>
}
