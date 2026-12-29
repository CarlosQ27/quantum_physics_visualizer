import { ArrowRight } from 'lucide-react'
import { problemLink } from '../app/navigation'
import { ConceptualFigure } from '../components/ConceptualFigure'
import { DisciplineLabel } from '../components/ProblemLabels'
import { problems } from '../problems/catalog'

export function Catalog() {
  return <article className="catalog">
    <header className="catalog-intro">
      <h1>Visualizador de Física</h1>
      <p>Resuelve problemas de mecánica clásica y cuántica paso a paso. Ajusta los parámetros y observa cómo cambian las gráficas y la simulación.</p>
    </header>
    <section aria-labelledby="catalog-heading">
      <h2 id="catalog-heading" className="section-heading">Problemas</h2>
      <ul className="module-grid" aria-label="Problemas del catálogo">
        {problems.map(problem => <li className="module-entry" key={problem.id}>
          <ConceptualFigure><problem.Illustration /></ConceptualFigure>
          <div className="module-body">
            <DisciplineLabel discipline={problem.discipline} />
            <h3><a className="module-link" href={problemLink(problem.id)}>{problem.title}</a></h3>
            <p>{problem.description}</p>
            <div className="module-meta"><span>{problem.steps.length} etapas</span><ArrowRight aria-hidden="true" /></div>
          </div>
        </li>)}
      </ul>
    </section>
  </article>
}
