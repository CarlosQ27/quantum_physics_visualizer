import { useId } from 'react'
import type { CSSProperties } from 'react'
import type { NumericParameter } from '../problems/types'

const formatNumber = new Intl.NumberFormat('es-CR', { maximumSignificantDigits: 12 })

interface Props {
  parameter: NumericParameter
  value: number
  onChange: (value: number) => void
}

export function ParameterControl({ parameter, value, onChange }: Props) {
  const id = useId()
  const format = (number: number) => [formatNumber.format(number), parameter.unit].filter(Boolean).join(' ')
  const progress = parameter.max === parameter.min ? 0 : (value - parameter.min) / (parameter.max - parameter.min) * 100
  return <div className="parameter-control" data-tone={parameter.id === 'mass1' ? 'mass1' : parameter.id === 'mass2' ? 'mass2' : undefined}>
    <div className="flex items-baseline justify-between gap-4">
      <label htmlFor={id}>{parameter.label}</label>
      <output htmlFor={id}>{format(value)}</output>
    </div>
    <input id={id} type="range" min={parameter.min} max={parameter.max} step={parameter.step}
      value={value} style={{ '--range-progress': progress + '%' } as CSSProperties} aria-valuetext={format(value)} onChange={event => onChange(event.currentTarget.valueAsNumber)} />
    <div className="range-bounds" aria-hidden="true"><span>{format(parameter.min)}</span><span>{format(parameter.max)}</span></div>
  </div>
}
