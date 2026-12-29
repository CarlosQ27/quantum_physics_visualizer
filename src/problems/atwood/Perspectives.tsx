import { Component, lazy, Suspense, useCallback, useState, type ReactNode } from 'react'
import { Grid2X2, MoveVertical } from 'lucide-react'
import type { Values } from '../types'
import { Pulley } from './Illustration'
import { format, type stateFrom } from './parameters'

const Scene3D = lazy(() => import('./Scene3D'))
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

export function Perspectives({ sample, values, onChange }: {
  sample: ReturnType<typeof stateFrom>; values: Values; onChange: (changes: Values) => void
}) {
  const [available, setAvailable] = useState(supportsWebGL)
  const switchToPlate = useCallback(() => setAvailable(false), [])
  const requested = modes[values.perspective ?? 0]
  const mode = available ? requested : '2D'
  const vectors = values.vectors !== 0
  const grid = values.grid === 1

  return <figure className="visual-frame atwood-perspectives">
    <figcaption className="atwood-view-header">
      <strong>Máquina de Atwood</strong>
      <div className="atwood-mode" role="group" aria-label="Perspectiva de la máquina de Atwood">
        {[1, 2, 0].map(index => <button key={index} type="button" aria-pressed={mode === modes[index]}
          disabled={!available && index !== 1} onClick={() => onChange({ perspective: index })}>{modes[index]}</button>)}
      </div>
    </figcaption>
    <div className="atwood-views" data-dual={mode === 'Ambas' ? '' : undefined}>
      {mode !== '3D' && <section className="atwood-view atwood-view-plate" aria-label="Lámina científica">
        <div className="atwood-view-label"><h4>Lámina científica</h4><span>{vectors ? 'Fuerzas y coordenadas' : 'Coordenadas'}</span></div>
        <div className="atwood-view-body"><Pulley sample={sample} vectors={vectors} grid={grid} /></div>
        <div className="atwood-plate-tools">
          <div className="scene-options" role="group" aria-label="Capas de la lámina científica">
            <button type="button" aria-label="Vectores de fuerza" aria-pressed={vectors}
              onClick={() => onChange({ vectors: Number(!vectors) })}><MoveVertical aria-hidden="true" /> Vectores</button>
            <button type="button" aria-pressed={grid} onClick={() => onChange({ grid: Number(!grid) })}>
              <Grid2X2 aria-hidden="true" /> Cuadrícula
            </button>
          </div>
        </div>
      </section>}
      {mode !== '2D' && <section className="atwood-view atwood-view-scene" aria-label="Simulación 3D">
        <div className="atwood-view-label"><h4>Simulación 3D</h4><span>Vista ortográfica</span></div>
        <SceneBoundary onUnavailable={switchToPlate}>
          <Suspense fallback={<p className="atwood-view-body atwood-scene-loading" role="status">Cargando la simulación 3D…</p>}>
            <Scene3D position={sample.state.position} grid={grid} onUnavailable={switchToPlate} />
          </Suspense>
        </SceneBoundary>
      </section>}
    </div>
    {mode !== '3D' && vectors && <dl className="atwood-force-legend" aria-label="Magnitud de las fuerzas">
      <div className="weight-key"><dt>Pesos ↓</dt><dd>m₁ {format(sample.weights[0])} N · m₂ {format(sample.weights[1])} N</dd></div>
      <div className="tension-key"><dt>Tensión τ ↑</dt><dd>{format(sample.tension)} N en cada masa</dd></div>
    </dl>}
    {!available && requested !== '2D' && <p className="atwood-view-status" role="status">La simulación 3D no está disponible. Puedes seguir el movimiento en la lámina 2D.</p>}
  </figure>
}
