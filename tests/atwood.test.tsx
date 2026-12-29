import { act, fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import { ProblemPage } from '../src/pages/ProblemPage'
import { atwood } from '../src/problems/atwood'

// La prueba de integración observa el contrato con la escena sin depender de una GPU.
vi.mock('../src/problems/atwood/Scene3D', () => ({
  default: ({ position, onUnavailable }: { position: number; onUnavailable: () => void }) => <>
    <output aria-label="Posición en la escena de prueba">{position}</output>
    <button type="button" onClick={onUnavailable}>Simular pérdida de contexto</button>
  </>,
}))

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

it('activa la lámina cuando el navegador carece de WebGL 2', () => {
  vi.stubGlobal('WebGL2RenderingContext', undefined)
  try {
    render(<ProblemPage problem={atwood} />)
    expect(screen.getByRole('button', { name: '2D' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('button', { name: '3D' }).hasAttribute('disabled')).toBe(true)
    expect(screen.getByRole('button', { name: 'Ambas' }).hasAttribute('disabled')).toBe(true)
    expect(screen.getByText(/puedes seguir el movimiento en la lámina 2D/i).getAttribute('role')).toBe('status')
    fireEvent.change(screen.getByRole('slider', { name: /tiempo transcurrido/i }), { target: { value: '100' } })
    expect(screen.getByRole('img', { name: /la masa izquierda está más abajo/i })).toBeTruthy()
  } finally {
    vi.unstubAllGlobals()
  }
})

it('comparte el recorrido al alternar perspectivas y recupera la lámina si falla la escena', async () => {
  vi.stubGlobal('WebGL2RenderingContext', class {})
  const getContext = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({ getExtension: () => null } as unknown as WebGL2RenderingContext)
  try {
    render(<ProblemPage problem={atwood} />)
    await screen.findByLabelText('Posición en la escena de prueba')
    expect(screen.getByRole('button', { name: 'Ambas' }).getAttribute('aria-pressed')).toBe('true')
    const time = screen.getByRole('slider', { name: /tiempo transcurrido/i })
    fireEvent.change(time, { target: { value: '100' } })
    expect(Number(screen.getByLabelText('Posición en la escena de prueba').textContent)).toBeCloseTo(1, 12)
    expect(screen.getByRole('img', { name: /la masa izquierda está más abajo/i })).toBeTruthy()

    fireEvent.click(screen.getByRole('button', { name: '2D' }))
    expect(screen.queryByRole('region', { name: 'Simulación 3D' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: '3D' }))
    expect(screen.queryByRole('region', { name: 'Lámina científica' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Siguiente' }))
    expect(screen.getByRole('button', { name: '3D' }).getAttribute('aria-pressed')).toBe('true')
    expect(Number((await screen.findByLabelText('Posición en la escena de prueba')).textContent)).toBeCloseTo(1, 12)

    fireEvent.click(screen.getByRole('button', { name: 'Simular pérdida de contexto' }))
    expect(screen.getByRole('button', { name: '2D' }).getAttribute('aria-pressed')).toBe('true')
    expect(screen.getByRole('img', { name: /la masa izquierda está más abajo/i })).toBeTruthy()
    expect(screen.getByRole('slider', { name: /tiempo transcurrido/i }).getAttribute('aria-valuetext')).toBe('100 %')
  } finally {
    getContext.mockRestore()
    vi.unstubAllGlobals()
  }
})
