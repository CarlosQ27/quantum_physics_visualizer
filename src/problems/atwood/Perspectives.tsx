import { lazy } from 'react'
import { Grid2X2, MoveVertical } from 'lucide-react'
import { PerspectiveFigure } from '../../components/PerspectiveFigure'
import type { Values } from '../types'
import { Pulley } from './Illustration'
import { format, type stateFrom } from './parameters'

const Scene3D = lazy(() => import('./Scene3D'))

export function Perspectives({ sample, values, onChange }: {
  sample: ReturnType<typeof stateFrom>; values: Values; onChange: (changes: Values) => void
}) {
  const vectors = values.vectors !== 0
  const grid = values.grid === 1

  return <PerspectiveFigure title="Máquina de Atwood" label="Perspectiva de la máquina de Atwood"
    selection={values.perspective} onSelect={perspective => onChange({ perspective })}
    plateNote={vectors ? 'Fuerzas y coordenadas' : 'Coordenadas'} sceneNote="Vista ortográfica"
    plate={<>
      <div className="perspective-body"><Pulley sample={sample} vectors={vectors} grid={grid} /></div>
      <div className="atwood-plate-tools">
        <div className="scene-options" role="group" aria-label="Capas de la lámina científica">
          <button type="button" aria-label="Vectores de fuerza" aria-pressed={vectors}
            onClick={() => onChange({ vectors: Number(!vectors) })}><MoveVertical aria-hidden="true" /> Vectores</button>
          <button type="button" aria-pressed={grid} onClick={() => onChange({ grid: Number(!grid) })}>
            <Grid2X2 aria-hidden="true" /> Cuadrícula
          </button>
        </div>
      </div>
    </>}
    scene={onUnavailable => <Scene3D position={sample.state.position} grid={grid} onUnavailable={onUnavailable} />}
    plateFooter={vectors && <dl className="atwood-force-legend" aria-label="Magnitud de las fuerzas">
      <div className="weight-key"><dt>Pesos ↓</dt><dd>m₁ {format(sample.weights[0])} N · m₂ {format(sample.weights[1])} N</dd></div>
      <div className="tension-key"><dt>Tensión τ ↑</dt><dd>{format(sample.tension)} N en cada masa</dd></div>
    </dl>}
  />
}
