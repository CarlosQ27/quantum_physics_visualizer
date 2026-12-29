import { useEffect, useState, type ComponentProps } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { ParameterControl } from '../../components/ParameterControl'
import type { ResolutionStep } from '../types'
import { Perspectives } from './Perspectives'
import { PhasePlot, TimePlot } from './Plots'
import { format, parameters, stateFrom } from './parameters'

type Props = ComponentProps<ResolutionStep['Visualization']>
type Mode = 'setup' | 'energy' | 'motion' | 'phase'

function AtwoodLab({ values, onChange, mode }: Props & { mode: Mode }) {
  const [playback, setPlayback] = useState<{ progress: number; mass1: number; mass2: number } | null>(null)
  const { mass1, mass2 } = values
  const startProgress = playback?.mass1 === mass1 && playback.mass2 === mass2 ? playback.progress : null
  if (playback && startProgress === null) setPlayback(null)
  const sample = stateFrom(values)
  const { duration } = sample.motion
  const { position, velocity, momentum } = sample.state

  useEffect(() => {
    if (startProgress === null) return
    const previous = startProgress
    let frame: number
    let start: number | undefined
    function advance(now: number) {
      start ??= now
      const elapsedSeconds = (now - start) / 1000
      const progress = Math.min(100, previous + 100 * elapsedSeconds / duration)
      onChange({ progress })
      if (progress < 100) frame = requestAnimationFrame(advance)
      else setPlayback(null)
    }
    frame = requestAnimationFrame(advance)
    return () => cancelAnimationFrame(frame)
  }, [duration, onChange, startProgress])

  function seek(progress: number) {
    setPlayback(null)
    onChange({ progress })
  }

  function playPause() {
    if (startProgress !== null) {
      setPlayback(null)
      return
    }
    if (values.progress === 100) onChange({ progress: 0 })
    setPlayback({ progress: values.progress === 100 ? 0 : values.progress, mass1, mass2 })
  }

  return <div className="atwood-lab">
    <Perspectives sample={sample} values={values} onChange={onChange} />
    <div className="timeline">
      <div className="transport">
        <button type="button" className="primary-button" onClick={playPause}>
          {startProgress === null ? <><Play aria-hidden="true" /> Reproducir</> : <><Pause aria-hidden="true" /> Pausar</>}
        </button>
        <button type="button" className="icon-button reset-button" onClick={() => seek(0)} aria-label="Reiniciar" title="Reiniciar"><RotateCcw aria-hidden="true" /></button>
      </div>
      <ParameterControl parameter={parameters[2]} value={Math.round(values.progress)} onChange={seek} />
      <span className="time-code" title={sample.motion.reachesLimit ? 'Límite de recorrido de 1 m' : 'Límite de observación'}>
        {format(sample.time)} / {format(duration)} s
      </span>
    </div>
    <dl className="atwood-readings">
      {([
        ['Posición q', position, 'm'], ['Aceleración a', sample.motion.acceleration, 'm/s²'],
        ['Velocidad q̇', velocity, 'm/s'], ['Momento p', momentum, 'kg·m/s'],
      ] as const).map(([label, value, unit]) => <div key={label}><dt>{label}</dt><dd>{format(value)} {unit}</dd></div>)}
    </dl>
    {mode === 'setup' && <p className="atwood-setup-note"><strong>Configuración inicial</strong> · En t = 0, los extremos de la cuerda están a la altura de la referencia q = 0.</p>}
    {mode === 'phase' && <PhasePlot sample={sample} onSelect={seek} />}
    {(mode === 'energy' || mode === 'motion') && <TimePlot sample={sample} energy={mode === 'energy'} onSelect={seek} />}
  </div>
}

export function SetupView(props: Props) {
  return <AtwoodLab {...props} mode="setup" />
}
export function EnergyView(props: Props) {
  return <AtwoodLab {...props} mode="energy" />
}
export function MotionView(props: Props) {
  return <AtwoodLab {...props} mode="motion" />
}
export function PhaseView(props: Props) {
  return <AtwoodLab {...props} mode="phase" />
}
