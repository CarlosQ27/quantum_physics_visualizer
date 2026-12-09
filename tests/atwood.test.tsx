import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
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
