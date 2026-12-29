import { Component, Suspense, useCallback, useState, type ReactNode } from 'react'

const modes = ['Ambas', '2D', '3D'] as const

function supportsWebGL() {
  if (typeof WebGL2RenderingContext === 'undefined') return false
  try {
    const context = document.createElement('canvas').getContext('webgl2')
    context?.getExtension('WEBGL_lose_context')?.loseContext()
    return context !== null
  } catch {
    return false
  }
}

class SceneBoundary extends Component<{ onUnavailable: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { this.props.onUnavailable() }
  render() { return this.state.failed ? null : this.props.children }
}

interface Props {
  title: string
  label: string
  selection?: number
  onSelect: (selection: number) => void
  plate: ReactNode
  plateNote?: string
  scene: (onUnavailable: () => void) => ReactNode
  sceneTitle?: string
  sceneNote?: string
  sceneFooter?: ReactNode
  fallback?: string
  plateFooter?: ReactNode
  children?: ReactNode
}

export function PerspectiveFigure({ title, label, selection = 0, onSelect, plate, plateNote, scene,
  sceneTitle = 'Simulación 3D', sceneNote, sceneFooter, plateFooter, children,
  fallback = 'La simulación 3D no está disponible. Puedes seguir el movimiento en la lámina 2D.' }: Props) {
  const [available, setAvailable] = useState(supportsWebGL)
  const switchToPlate = useCallback(() => setAvailable(false), [])
  const requested = modes[selection] ?? 'Ambas'
  const mode = available ? requested : '2D'

  return <>
    <figure className="visual-frame perspective-figure">
      <figcaption className="perspective-header">
        <strong>{title}</strong>
        <div className="perspective-mode" role="group" aria-label={label}>
          {[1, 2, 0].map(index => <button key={index} type="button" aria-pressed={mode === modes[index]}
            disabled={!available && index !== 1} onClick={() => onSelect(index)}>{modes[index]}</button>)}
        </div>
      </figcaption>
      <div className="perspective-views" data-dual={mode === 'Ambas' ? '' : undefined}>
        {mode !== '3D' && <section className="perspective-view perspective-plate" aria-label="Lámina científica">
          <div className="perspective-label"><h4>Lámina científica</h4>{plateNote && <span>{plateNote}</span>}</div>
          {plate}
        </section>}
        {mode !== '2D' && <section className="perspective-view perspective-scene" aria-label={sceneTitle}>
          <div className="perspective-label"><h4>{sceneTitle}</h4>{sceneNote && <span>{sceneNote}</span>}</div>
          <SceneBoundary onUnavailable={switchToPlate}>
            <Suspense fallback={<p className="perspective-body perspective-loading" role="status">Cargando la vista 3D…</p>}>
              {scene(switchToPlate)}
            </Suspense>
          </SceneBoundary>
        </section>}
      </div>
      {mode !== '3D' && plateFooter}
      {mode !== '2D' && sceneFooter}
      {!available && requested !== '2D' && <p className="perspective-status" role="status">{fallback}</p>}
    </figure>
    {mode !== '3D' && children}
  </>
}
