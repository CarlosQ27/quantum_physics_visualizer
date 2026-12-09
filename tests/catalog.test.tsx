import { render, screen, within } from '@testing-library/react'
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

  it('muestra los dos problemas directamente en el catálogo', () => {
    render(<App />)
    const catalog = screen.getByRole('list', { name: 'Problemas del catálogo' })
    expect(within(catalog).getAllByRole('link').map(link => link.getAttribute('href'))).toEqual(problems.map(problem => problemLink(problem.id)))
    expect(screen.queryByRole('group', { name: 'Filtrar por disciplina' })).toBeNull()
  })

  it.each(problems)('$title muestra su enunciado y su resolución', problem => {
    render(<ProblemPage problem={problem} />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(problem.title)
    expect(screen.getByText(problem.statement)).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Resolución paso a paso' })).toBeTruthy()
    expect(screen.queryByText(/resolución pendiente/i)).toBeNull()
  })
})
