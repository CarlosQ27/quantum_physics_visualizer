import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import { ThemeControl } from '../src/components/ThemeControl'

it('aplica y conserva una preferencia de tema, y permite volver al sistema', () => {
  try {
    const first = render(<ThemeControl />)
    const selector = () => screen.getByRole<HTMLSelectElement>('combobox', { name: 'Tema de la interfaz' })
    expect(selector().value).toBe('system')
    fireEvent.change(selector(), { target: { value: 'dark' } })
    expect(document.documentElement.dataset.theme).toBe('dark')
    first.unmount()
    render(<ThemeControl />)
    expect(selector().value).toBe('dark')
    fireEvent.change(selector(), { target: { value: 'light' } })
    expect(document.documentElement.dataset.theme).toBe('light')
    fireEvent.change(selector(), { target: { value: 'system' } })
    expect(localStorage.getItem('visualizador-tema')).toBe('system')
  } finally {
    localStorage.removeItem('visualizador-tema')
    delete document.documentElement.dataset.theme
  }
})
