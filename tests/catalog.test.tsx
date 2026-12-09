import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from '../src/App'
import { problemLink, readRoute } from '../src/app/navigation'
import { ProblemPage } from '../src/pages/ProblemPage'
import { problems } from '../src/problems/catalog'

describe('Catálogo y enlaces permanentes', () => {
  it('resuelve el inicio con y sin fragmento y reconoce rutas desconocidas', () => {
    expect(readRoute('')).toEqual({ page: 'catalog' })
    expect(readRoute('#/')).toEqual({ page: 'catalog' })
    expect(readRoute('#/proyecto')).toEqual({ page: 'project' })
    expect(readRoute('#/problemas/desconocido')).toEqual({ page: 'missing' })
  })

  it('asigna un enlace único a cada módulo', () => {
    expect(problems.map(p => p.id)).toEqual(['caja-infinita', 'maquina-de-atwood'])
    for (const problem of problems) {
      expect(readRoute(problemLink(problem.id))).toEqual({ page: 'problem', problem })
    }
  })

  it.each(['qubits-y-compuertas', 'algoritmo-de-grover', 'delta-de-dirac'])('retira el enlace de %s', id => {
    expect(readRoute(problemLink(id))).toEqual({ page: 'missing' })
  })

  it('filtra el catálogo por disciplina y recupera la lista completa', () => {
    render(<App />)
    const cards = () => screen.getAllByRole('link', { name: /^Ver ficha de / })
    expect(cards()).toHaveLength(2)
    fireEvent.click(screen.getByRole('button', { name: 'Cuántica' }))
    expect(cards()).toHaveLength(1)
    expect(cards()[0].getAttribute('href')).toBe('#/problemas/caja-infinita')
    fireEvent.click(screen.getByRole('button', { name: 'Clásica' }))
    expect(cards()).toHaveLength(1)
    expect(cards()[0].getAttribute('href')).toBe('#/problemas/maquina-de-atwood')
    expect(screen.queryByRole('button', { name: 'Física matemática' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: 'Todos' }))
    expect(cards()).toHaveLength(2)
  })

  it.each(problems)('$title muestra su enunciado y su resolución', problem => {
    render(<ProblemPage problem={problem} />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(problem.title)
    expect(screen.getByText(problem.statement)).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Resolución paso a paso' })).toBeTruthy()
    expect(screen.queryByText(/resolución pendiente/i)).toBeNull()
  })
})
