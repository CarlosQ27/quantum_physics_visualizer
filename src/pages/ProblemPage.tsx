import { ConceptualFigure } from '../components/ConceptualFigure'
import { DisciplineLabel } from '../components/ProblemLabels'
import { Resolution } from '../components/Resolution'
import type { ReadyProblem } from '../problems/types'

export function ProblemPage({ problem }: { problem: ReadyProblem }) {
  return <article className="problem-page">
    <nav className="breadcrumb" aria-label="Ruta de navegación">
      <a href="#/">Catálogo</a><span aria-hidden="true">/</span><DisciplineLabel discipline={problem.discipline} />
    </nav>
    <header className="problem-intro" data-illustration={problem.illustrationPlacement}>
      <div><h1>{problem.title}</h1>
        <section className="statement" aria-label="Enunciado del problema"><p>{problem.statement}</p></section>
      </div>
      {problem.illustrationPlacement !== 'catalog' && <ConceptualFigure><problem.Illustration /></ConceptualFigure>}
    </header>
    <Resolution problem={problem} />
  </article>
}
