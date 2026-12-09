import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ProblemPage } from '../src/pages/ProblemPage'
import { box } from '../src/problems/infinite-well'

function stage(title: string) {
  fireEvent.click(screen.getByRole('button', { name: new RegExp('^\\d+\\. ' + title + '$') }))
}
function change(name: string, value: number) {
  fireEvent.change(screen.getByRole('slider', { name }), { target: { value: String(value) } })
}
function trace(name: RegExp) {
  return screen.getByRole('img', { name }).querySelector('.plot-line')!.getAttribute('d')
}

describe('Recorrido de la caja infinita', () => {
  it('conserva coeficientes y distingue ambas fronteras y la solución trivial', () => {
    render(<ProblemPage problem={box} />)
    stage('Solución general')
    const original = trace(/^Combinación de seno/)
    change('Coeficiente A del seno', -0.5)
    change('Coeficiente B del coseno', -1)
    expect(trace(/^Combinación de seno/)).not.toBe(original)
    stage('Primera frontera')
    expect(screen.getByText('Incumple la primera frontera')).toBeTruthy()
    expect(screen.getByText('ψ(0) = -1 nm⁻¹⁄².')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Aplicar B = 0' }))
    expect(screen.getByText('Cumple la primera frontera')).toBeTruthy()
    stage('Segunda frontera')
    expect(screen.getByText('Candidata no permitida')).toBeTruthy()
    change('Fase en la pared kL', 0)
    expect(screen.getByText('Solución trivial')).toBeTruthy()
    change('Fase en la pared kL', 3.99)
    expect(screen.getByText('Candidata no permitida')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Elegir kL = 4π' }))
    expect(screen.getByText('Forma permitida · n = 4')).toBeTruthy()
    change('Fase en la pared kL', 4.01)
    stage('Cuantización de la energía')
    expect(screen.getByRole('slider', { name: 'Número cuántico n' }).getAttribute('aria-valuetext')).toBe('4')
    stage('Segunda frontera')
    fireEvent.click(screen.getByRole('button', { name: 'Elegir kL = 4π' }))
    stage('Cuantización de la energía')
    change('Número cuántico n', 2)
    stage('Segunda frontera')
    expect(screen.getByText('Forma permitida · n = 4')).toBeTruthy()
    expect(screen.getByText(/el nivel seleccionado para las etapas siguientes es n = 2/i)).toBeTruthy()
  })

  it('refleja la norma, los extremos del intervalo y el área efectiva en las dos columnas', () => {
    render(<ProblemPage problem={box} />)
    stage('Normalización')
    change('Amplitud relativa a la normalizada', 0.5)
    expect(screen.getByText(/Integral de \|ψ\|² = 0[,.]25/)).toBeTruthy()
    expect(screen.getByText(/la integral vale 0[,.]25/)).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Aplicar la amplitud normalizada' }))
    expect(screen.getByText('Función normalizada')).toBeTruthy()
    stage('Interpretación física')
    const area = () => screen.getByRole('img', { name: /^Densidad de probabilidad/ }).querySelector('.plot-area')!.getAttribute('d')
    const initial = area()
    change('Fin del intervalo b', 25)
    expect(screen.getByText(/^9[,.]085 %$/)).toBeTruthy()
    expect(screen.getByText(/al 9[,.]085 % de probabilidad/)).toBeTruthy()
    expect(area()).not.toBe(initial)
    change('Inicio del intervalo a', 25)
    expect(screen.getByText('0 %')).toBeTruthy()
    expect(screen.getByRole('slider', { name: 'Fin del intervalo b' }).getAttribute('min')).toBe('25')
    change('Inicio del intervalo a', 0)
    change('Fin del intervalo b', 100)
    expect(screen.getByText('100 %')).toBeTruthy()
  })

  it('sincroniza ecuaciones, energía, nodos, escalas y curvas en la exploración', () => {
    const { container } = render(<ProblemPage problem={box} />)
    stage('Exploración del resultado')
    change('Número cuántico n', 3)
    change('Longitud L', 2)
    const wave = screen.getByRole('img', { name: /^Función de onda/ })
    expect(wave.querySelectorAll('circle')).toHaveLength(2)
    expect(within(wave).getByText('2')).toBeTruthy()
    const path = trace(/^Función de onda/)
    change('Masa m', 2)
    expect(trace(/^Función de onda/)).toBe(path)
    expect(screen.getByText(/^0[,.]423 eV$/)).toBeTruthy()
    expect(screen.getByRole('img', { name: /seis niveles.*n = 3, E = 0[,.]423 eV/ })).toBeTruthy()
    const equations = Array.from(container.querySelectorAll('math annotation'), e => e.textContent).join(' ')
    expect(equations).toMatch(/psi_\{3\}.*4(?:\{,\}|\.)712/)
    expect(equations).toMatch(/E_\{3\}.*0(?:\{,\}|\.)423/)
    expect(container.querySelector('.energy-selected text')?.textContent).toBe('3')
    expect(screen.getByRole('button', { name: 'Siguiente' }).hasAttribute('disabled')).toBe(true)
  })
})
