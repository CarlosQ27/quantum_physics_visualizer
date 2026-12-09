import type { ReactNode } from 'react'

interface Props {
  palette: string
  label: string
  children: ReactNode
}

export function Diagram({ palette, label, children }: Props) {
  return <div className={'diagram diagram-' + palette}>
    <svg viewBox="0 0 320 170" role="img" aria-label={label} fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  </div>
}
