import { useEffect, useLayoutEffect, useRef, type ComponentRef, type KeyboardEvent, type ReactNode, type RefObject } from 'react'
import { Canvas, invalidate, useThree } from '@react-three/fiber'
import { OrbitControls, OrthographicCamera } from '@react-three/drei'
import { Minus, Plus, RotateCcw } from 'lucide-react'
import { OrthographicCamera as ThreeCamera, Vector3 } from 'three'

const vertical = new Vector3(0, 1, 0)

interface CameraFrame {
  target: [number, number, number]
  position: [number, number, number]
  height: number
  minWidth?: number
}

function applyFrame(orbit: ComponentRef<typeof OrbitControls>, frame: CameraFrame) {
  const camera = orbit.object
  if (!(camera instanceof ThreeCamera)) return
  const damping = orbit.enableDamping
  orbit.enableDamping = false
  orbit.update()
  camera.position.set(...frame.position)
  camera.zoom = 1
  orbit.target.set(...frame.target)
  camera.updateProjectionMatrix()
  orbit.update()
  orbit.saveState()
  orbit.reset()
  orbit.enableDamping = damping
  invalidate()
}

export function OrbitScene({ frame, onUnavailable, children, description }: {
  frame: CameraFrame; onUnavailable: () => void; children: ReactNode; description?: string
}) {
  const controls = useRef<ComponentRef<typeof OrbitControls>>(null)

  function zoom(factor: number) {
    const orbit = controls.current
    if (!orbit || !(orbit.object instanceof ThreeCamera)) return
    const camera = orbit.object
    camera.zoom = Math.min(2.35, Math.max(0.72, camera.zoom * factor))
    camera.updateProjectionMatrix()
    orbit.update()
    invalidate()
  }

  function restoreCamera() {
    const orbit = controls.current
    if (orbit) applyFrame(orbit, frame)
  }

  function handleKey(event: KeyboardEvent<HTMLDivElement>) {
    const orbit = controls.current
    if (!orbit || event.target !== event.currentTarget) return
    if (event.key === '+' || event.key === '-') {
      zoom(event.key === '+' ? 1.2 : 1 / 1.2)
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      const angle = event.key === 'ArrowLeft' ? 0.16 : -0.16
      orbit.object.position.sub(orbit.target).applyAxisAngle(vertical, angle).add(orbit.target)
      orbit.update()
    } else {
      return
    }
    event.preventDefault()
  }

  return <>
    <div className="orbit-canvas perspective-body" tabIndex={0} role="group" onKeyDown={handleKey}
      aria-description={description} aria-label="Cámara del modelo 3D. Gira con las flechas izquierda y derecha, y usa más y menos para cambiar el zoom.">
      <Canvas frameloop="demand" dpr={[1, 1.65]}>
        <CameraRig controls={controls} onUnavailable={onUnavailable} frame={frame} />
        {children}
      </Canvas>
    </div>
    <div className="orbit-tools" role="group" aria-label="Controles de la cámara">
      <span>Arrastra para girar</span>
      <button type="button" className="icon-button" aria-label="Reducir zoom" title="Reducir zoom" onClick={() => zoom(1 / 1.2)}><Minus aria-hidden="true" /></button>
      <button type="button" className="icon-button" aria-label="Aumentar zoom" title="Aumentar zoom" onClick={() => zoom(1.2)}><Plus aria-hidden="true" /></button>
      <button type="button" className="icon-button" aria-label="Restaurar cámara" title="Restaurar cámara" onClick={restoreCamera}><RotateCcw aria-hidden="true" /></button>
    </div>
  </>
}

function CameraRig({ controls, onUnavailable, frame }: {
  controls: RefObject<ComponentRef<typeof OrbitControls> | null>
  onUnavailable: () => void
  frame: CameraFrame
}) {
  const { width, height } = useThree(state => state.size)
  const camera = useThree(state => state.camera)
  useLayoutEffect(() => {
    const orbit = controls.current
    if (orbit?.object === camera) applyFrame(orbit, frame)
  }, [camera, controls, frame])

  const canvas = useThree(state => state.gl.domElement)
  useEffect(() => {
    function handleContextLoss(event: Event) {
      event.preventDefault()
      onUnavailable()
    }
    canvas.addEventListener('webglcontextlost', handleContextLoss)
    return () => canvas.removeEventListener('webglcontextlost', handleContextLoss)
  }, [canvas, onUnavailable])

  const aspect = Math.max(1, width) / Math.max(1, height)
  const halfHeight = Math.max(frame.height, (frame.minWidth ?? 0) / aspect) / 2
  const halfWidth = halfHeight * aspect
  return <>
    <OrthographicCamera makeDefault manual position={frame.position} left={-halfWidth} right={halfWidth}
      top={halfHeight} bottom={-halfHeight} near={0.1} far={60} />
    <OrbitControls ref={controls} target={frame.target} enablePan={false}
      minPolarAngle={0.39} maxPolarAngle={Math.PI * 0.58} minZoom={0.72} maxZoom={2.35} />
  </>
}
