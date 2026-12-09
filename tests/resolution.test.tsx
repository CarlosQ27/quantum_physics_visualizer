import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Equation } from '../src/components/Equation'
import { ProblemPage } from '../src/pages/ProblemPage'
import type { ReadyProblem } from '../src/problems/types'

const fixture: ReadyProblem = {
  id: 'prueba', title: 'Módulo de prueba', shortTitle: 'Prueba', discipline: 'classical',
  status: 'ready', priority: false, description: 'Datos de prueba.', statement: 'Enunciado de prueba.',
  Illustration: () => null,
  parameters: [{ id: 'x', label: 'Longitud', min: 0, max: 2, step: 0.5, initial: 1, unit: 'm' }],
  steps: [
    { id: 'a', title: 'Primera etapa',
      Development: ({ values }) => <p>Texto A {values.x}</p>,
      Visualization: ({ values }) => <p>Vista A {values.x}</p> },
    { id: 'b', title: 'Segunda etapa',
      Development: ({ values }) => <p>Texto B {values.x}</p>,
      Visualization: ({ values }) => <p>Vista B {values.x}</p> },
  ],
}

describe('Estructura de resolución', () => {
  it('sincroniza ambas columnas, conserva el parámetro entre etapas y respeta los extremos', () => {
    render(<ProblemPage problem={fixture} />)
    const previous = screen.getByRole('button', { name: 'Anterior' })
    const next = screen.getByRole('button', { name: 'Siguiente' })
    const range = screen.getByRole('slider', { name: 'Longitud' })
    expect(previous.hasAttribute('disabled')).toBe(true)
    expect(range.getAttribute('aria-valuetext')).toBe('1 m')
    for (const value of [0, 0.5, 2]) {
      fireEvent.change(range, { target: { value } })
      expect(screen.getByText('Texto A ' + value)).toBeTruthy()
      expect(screen.getByText('Vista A ' + value)).toBeTruthy()
    }
    fireEvent.click(next)
    expect(next.hasAttribute('disabled')).toBe(true)
    expect(screen.getByText('Texto B 2')).toBeTruthy()
    expect(screen.getByText('Vista B 2')).toBeTruthy()
    expect(screen.queryByText('Vista A 2')).toBeNull()
    fireEvent.click(previous)
    expect(screen.getByText('Vista A 2')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '2. Segunda etapa' }))
    expect(screen.getByRole('button', { current: 'step' }).textContent).toContain('Segunda etapa')
  })

  it('admite una etapa y un módulo sin parámetros', () => {
    render(<ProblemPage problem={{ ...fixture, steps: [fixture.steps[0]], parameters: [] }} />)
    expect(screen.getByRole('button', { name: 'Anterior' }).hasAttribute('disabled')).toBe(true)
    expect(screen.getByRole('button', { name: 'Siguiente' }).hasAttribute('disabled')).toBe(true)
    expect(screen.queryByRole('group', { name: 'Parámetros' })).toBeNull()
  })

  it('renderiza una ecuación con presentación visual y MathML accesible', () => {
    const { container, rerender } = render(<Equation tex="x_1" />)
    expect(container.querySelector('.katex-html')).toBeTruthy()
    expect(container.querySelector('math annotation')?.textContent).toBe('x_1')
    rerender(<Equation tex="x_2" />)
    expect(container.querySelector('math annotation')?.textContent).toBe('x_2')
  })
})

it('permite enfocar las visualizaciones y recuperar el desarrollo con los mismos parámetros', () => {
  render(<ProblemPage problem={fixture} />)
  const toggle = screen.getByRole('button', { name: 'Modo de enfoque' })
  fireEvent.click(toggle)
  expect(toggle.getAttribute('aria-pressed')).toBe('true')
  expect(screen.queryByRole('heading', { name: 'Desarrollo matemático' })).toBeNull()
  fireEvent.change(screen.getByRole('slider', { name: 'Longitud' }), { target: { value: '2' } })
  fireEvent.click(toggle)
  expect(toggle.getAttribute('aria-pressed')).toBe('false')
  expect(screen.getByRole('heading', { name: 'Desarrollo matemático' })).toBeTruthy()
  expect(screen.getByText('Texto A 2')).toBeTruthy()
})
