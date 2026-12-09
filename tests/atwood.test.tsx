import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { ProblemPage } from '../src/pages/ProblemPage'
import { atwood } from '../src/problems/atwood'

it('sincroniza la simulación, el desarrollo y la gráfica de Atwood al variar masas y tiempo', () => {
  const { container } = render(<ProblemPage problem={atwood} />)
  expect(screen.getByText('Configuración inicial')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
  expect(container.querySelector('math')).toBeTruthy()
  fireEvent.change(screen.getByRole('slider', { name: /tiempo transcurrido/i }), { target: { value: '100' } })
  expect(screen.getByRole('img', { name: /la masa izquierda está más abajo/i })).toBeTruthy()

  fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
  expect(screen.getByText(/la masa izquierda baja/i)).toBeTruthy()
  fireEvent.change(screen.getByRole('slider', { name: /masa izquierda/i }), { target: { value: '0.5' } })
  expect(screen.getByText(/la masa derecha baja/i)).toBeTruthy()
  expect(screen.getByRole('img', { name: /la masa derecha está más abajo/i })).toBeTruthy()
  expect(screen.getByRole('slider', { name: /tiempo transcurrido/i }).getAttribute('aria-valuetext')).toBe('100 %')

  fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
  expect(screen.getByRole('img', { name: /trayectoria de p en función de q.*q = -1 m/i })).toBeTruthy()
  fireEvent.change(screen.getByRole('slider', { name: /masa derecha/i }), { target: { value: '0.5' } })
  expect(screen.getByRole('img', { name: /q = 0 m, p = 0 kg·m\/s/i })).toBeTruthy()
  expect(screen.getByText(/toda la trayectoria se reduce al origen/i)).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Siguiente' }).hasAttribute('disabled')).toBe(true)
})

it('mantiene el mismo estado analítico al reproducir, pausar y reiniciar', () => {
  vi.useFakeTimers({ toFake: ['requestAnimationFrame', 'cancelAnimationFrame'] })
  try {
    render(<ProblemPage problem={atwood} />)
    fireEvent.click(screen.getByRole('button', { name: '4. Conservación y espacio de fases' }))
    const time = screen.getByRole('slider', { name: /tiempo transcurrido/i })
    fireEvent.click(screen.getByRole('button', { name: 'Reproducir' }))
    act(() => vi.advanceTimersByTime(416))
    const progress = Number(time.getAttribute('value'))
    expect(progress).toBeGreaterThan(30)
    expect(progress).toBeLessThan(50)
    expect(screen.getByRole('img', { name: /la masa izquierda está más abajo/i })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Pausar' }))
    act(() => vi.advanceTimersByTime(1000))
    expect(Number(time.getAttribute('value'))).toBe(progress)
    fireEvent.click(screen.getByRole('button', { name: 'Reiniciar' }))
    expect(time.getAttribute('aria-valuetext')).toBe('0 %')
    expect(screen.getByRole('img', { name: /punto seleccionado: q = 0 m, p = 0 kg/i })).toBeTruthy()
  } finally {
    vi.useRealTimers()
  }
})

it('mantiene las capas seleccionadas al cambiar masas y etapas', () => {
  const { container } = render(<ProblemPage problem={atwood} />)
  fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
  fireEvent.click(screen.getByRole('button', { name: 'Vectores de fuerza' }))
  fireEvent.click(screen.getByRole('button', { name: 'Cuadrícula' }))
  expect(container.querySelector('.force-vectors')).toBeNull()
  expect(container.querySelector('.apparatus-grid')).toBeTruthy()
  fireEvent.change(screen.getByRole('slider', { name: /masa izquierda/i }), { target: { value: '0.5' } })
  fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
  expect(screen.getByRole('button', { name: 'Vectores de fuerza' }).getAttribute('aria-pressed')).toBe('false')
  expect(screen.getByRole('button', { name: 'Cuadrícula' }).getAttribute('aria-pressed')).toBe('true')
  expect(container.querySelector('.force-vectors')).toBeNull()
  expect(container.querySelector('.apparatus-grid')).toBeTruthy()
})
